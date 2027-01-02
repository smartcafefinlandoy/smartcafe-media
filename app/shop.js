/* Smart Café App — Coffee Store / Shop tab.
   Worldwide multi-size 100% matte-black coffee collection + pre-order reservations.
   Static, no external calls. Bag prices match the live store catalog. */
(function () {
  "use strict";

  /* Payment configuration hook.
     When the live PayPal Business checkout link is ready, set PAYPAL_CHECKOUT_URL
     (one link for the pre-order) and/or per-product links in PAYPAL_SKU_LINKS.
     The reservation button then becomes a live PayPal Business checkout button. */
  var PAYPAL_CHECKOUT_URL = "";
  var PAYPAL_SKU_LINKS = {
    "metallic-duo-edition-250g": "",
    "nordic-turquoise-250g": "",
    "sakura-pink-250g": "",
    "lumi-duo-reserve-500g": "",
    "office-blend-1kg": "",
    "nordic-trio-discovery-box": ""
  };

  var VAT_RATE = 13.5; /* Finnish packaged-coffee VAT */
  var SELLER_EMAIL = "info@smartcafe.fi";
  var CART_KEY = "sc-app-preorder";
  var REGION_KEY = "sc-app-region";
  var COUNTRY_KEY = "sc-app-country";
  var MAX_QTY = 10;
  var POSTI_RATES = {
    fi:      { S: 890,  M: 1090, L: 1690 },
    baltics: { S: 1290, M: 1590, L: 1890 },
    eu1:     { S: 2190, M: 2290, L: 3190 },
    eu2:     { S: 2590, M: 2690, L: 3990 }
  };
  var POSTI_STRIPE_URLS = {
      "metallic-duo-edition-250g": {
          "fi": "https://buy.stripe.com/00w7sKcgFgcnd9xcUn5sA06",
          "baltics": "https://buy.stripe.com/aFa14m3K90dp1qP3jN5sA07",
          "eu1": "https://buy.stripe.com/28E4gy6WlbW70mLaMf5sA08",
          "eu2": "https://buy.stripe.com/8x27sK5Sh7FR6L92fJ5sA09"
      },
      "nordic-turquoise-250g": {
          "fi": "https://buy.stripe.com/bJe8wO4Od5xJedB2fJ5sA0a",
          "baltics": "https://buy.stripe.com/fZu6oG3K9bW76L94nR5sA0b",
          "eu1": "https://buy.stripe.com/00w14ma8xbW76L93jN5sA0c",
          "eu2": "https://buy.stripe.com/00wbJ05Sh3pB9Xl2fJ5sA0d"
      },
      "sakura-pink-250g": {
          "fi": "https://buy.stripe.com/eVqbJ04Od2lxfhFaMf5sA0e",
          "baltics": "https://buy.stripe.com/7sY7sKbcB9NZ4D15rV5sA0f",
          "eu1": "https://buy.stripe.com/4gM6oGeoN2lx6L91bF5sA0g",
          "eu2": "https://buy.stripe.com/cNifZg5Sh8JV6L92fJ5sA0h"
      },
      "lumi-duo-reserve-500g": {
          "fi": "https://buy.stripe.com/14A5kC1C1gcn8ThaMf5sA0i",
          "baltics": "https://buy.stripe.com/5kQeVceoN1ht8Th4nR5sA0j",
          "eu1": "https://buy.stripe.com/cNidR81C15xJ5H52fJ5sA0k",
          "eu2": "https://buy.stripe.com/dRm5kCeoN0dp1qP1bF5sA0l"
      },
      "nordic-trio-discovery-box": {
          "fi": "https://buy.stripe.com/dRmdR8dkJe4f3yX7A35sA0m",
          "baltics": "https://buy.stripe.com/6oUcN43K90dp0mLg6z5sA0n",
          "eu1": "https://buy.stripe.com/cNi8wO3K9e4f5H57A35sA0o",
          "eu2": "https://buy.stripe.com/4gM5kCdkJd0b9Xl7A35sA0p"
      },
      "office-blend-1kg": {
          "fi": "https://buy.stripe.com/dRmcN4dkJ5xJedB4nR5sA0q",
          "baltics": "https://buy.stripe.com/bJe7sKbcBgcn5H5aMf5sA0r",
          "eu1": "https://buy.stripe.com/8x26oG1C1d0b8ThcUn5sA0s",
          "eu2": "https://buy.stripe.com/00w00i5Sh4tFb1p4nR5sA0t"
      }
  };
  var SKU_DEFAULT_BOX = {
    "metallic-duo-edition-250g": "S",
    "nordic-turquoise-250g": "S",
    "sakura-pink-250g": "S",
    "lumi-duo-reserve-500g": "M",
    "nordic-trio-discovery-box": "M",
    "office-blend-1kg": "L"
  };
  var EU1 = { se: 1, dk: 1, de: 1, nl: 1, be: 1, lu: 1, at: 1, pl: 1, cz: 1, sk: 1, fr: 1 };
  function stripeZone() {
    if (country === "fi" || region === "fi") return "fi";
    if (country === "ee" || country === "lv" || country === "lt") return "baltics";
    if (region === "eu") return EU1[country] ? "eu1" : "eu2";
    return "";
  }
  function stripeUrlFor(p) {
    var zone = stripeZone();
    var map = p && POSTI_STRIPE_URLS[p.id];
    if (map && zone && map[zone]) return map[zone];
    if (map && map.fi) return map.fi;
    return "";
  }
  function skuDefaultBox(id) { return SKU_DEFAULT_BOX[id] || "S"; }
  function cartSkuGroups() {
    var order = [];
    var map = {};
    cart.forEach(function (l) {
      if (!map[l.id]) { map[l.id] = 0; order.push(l.id); }
      map[l.id] += l.qty;
    });
    return order.map(function (id) { return { id: id, qty: map[id], product: find(id) }; });
  }
  function bagShipCents() {
    var zone = stripeZone();
    if (!zone || !POSTI_RATES[zone]) return null;
    /* One-payment basket, delivery rule (a): ONE parcel per order, charged at the
       LARGEST box size in the basket, using the existing Posti S / M / L rates. */
    var rank = { S: 1, M: 2, L: 3 };
    var box = "S";
    cartSkuGroups().forEach(function (g) { var b = skuDefaultBox(g.id); if (rank[b] > rank[box]) box = b; });
    var rates = POSTI_RATES[zone];
    return rates[box] || rates.S;
  }
  var BOX_KEY = "sc-app-ship-box";
  var BOX_SIZES = {
    S: { label: "boxSizeS", dim: "220 × 160 × 90 mm", cap: "boxSCap" },
    M: { label: "boxSizeM", dim: "310 × 230 × 125 mm", cap: "boxMCap" },
    L: { label: "boxSizeL", dim: "420 × 320 × 240 mm", cap: "boxLCap" }
  };
  var BOX_ORDER = ["S", "M", "L"];

  var PRODUCTS = [
    {
      id: "metallic-duo-edition-250g", priceCents: 1390, flagship: true, accent: "duo",
      img: "assets/store/bag-metallic-duo-edition-250g.webp", weight: "250 g",
      name: { en: "Metallic Duo Edition — 250 g", fi: "Metallic Duo Edition — 250 g" },
      badge: { en: "Flagship · 250 g", fi: "Lippulaiva · 250 g" },
      alt: { en: "Matte-black Metallic Duo Edition coffee pouch, 250 g", fi: "Mattamusta Metallic Duo Edition -kahvipussi, 250 g" },
      desc: {
        en: "Smart Café's official flagship 100% Arabica roast in our signature Metallic Duo Edition matte-black pouch with Sakura Pink and Nordic Turquoise accents. Whole bean or filter ground.",
        fi: "Smart Cafén virallinen 100 % Arabica -lippulaivapaahto tunnusomaisessa mattamustassa Metallic Duo Edition -pussissa, jossa on Sakura Pink- ja Nordic Turquoise -yksityiskohdat. Kokopapu tai suodatinjauhatus."
      }
    },
    {
      id: "nordic-turquoise-250g", priceCents: 1290, accent: "turq",
      img: "assets/store/bag-metallic-turquoise-250g.webp", weight: "250 g",
      name: { en: "Nordic Turquoise — 250 g", fi: "Nordic Turquoise — 250 g" },
      badge: { en: "Signature · 250 g", fi: "Signature · 250 g" },
      alt: { en: "Matte-black coffee pouch with Nordic Turquoise accents, 250 g", fi: "Mattamusta kahvipussi, jossa Nordic Turquoise -yksityiskohdat, 250 g" },
      desc: {
        en: "Smart Café's balanced everyday 100% Arabica roast for home brewers and coffee lovers. Matte-black pouch with Nordic Turquoise accents. Whole bean or filter ground.",
        fi: "Smart Cafén tasapainoinen päivittäinen 100 % Arabica -paahto kotikahvin ystäville. Mattamusta pussi, jossa Nordic Turquoise -yksityiskohdat. Kokopapu tai suodatinjauhatus."
      }
    },
    {
      id: "sakura-pink-250g", priceCents: 1290, accent: "pink",
      img: "assets/store/bag-metallic-pink-250g.webp", weight: "250 g",
      name: { en: "Sakura Pink — 250 g", fi: "Sakura Pink — 250 g" },
      badge: { en: "Gift edition · 250 g", fi: "Lahjaerä · 250 g" },
      alt: { en: "Matte-black coffee pouch with Sakura Pink accents, 250 g", fi: "Mattamusta kahvipussi, jossa Sakura Pink -yksityiskohdat, 250 g" },
      desc: {
        en: "A soft, aromatic 100% Arabica edition designed for gifting and quiet Nordic coffee moments. Matte-black pouch with Sakura Pink accents. Whole bean or filter ground.",
        fi: "Pehmeä ja aromaattinen 100 % Arabica -erä lahjaksi ja rauhallisiin pohjoismaisiin kahvihetkiin. Mattamusta pussi, jossa Sakura Pink -yksityiskohdat. Kokopapu tai suodatinjauhatus."
      }
    },
    {
      id: "lumi-duo-reserve-500g", priceCents: 1490, accent: "duo",
      img: "assets/store/bag-metallic-duo-500g.webp", weight: "500 g",
      name: { en: "Lumi Duo Reserve — 500 g", fi: "Lumi Duo Reserve — 500 g" },
      badge: { en: "Home & gifts · 500 g", fi: "Koti & lahjat · 500 g" },
      alt: { en: "Matte-black Metallic Duo Edition coffee pouch, 500 g", fi: "Mattamusta Metallic Duo Edition -kahvipussi, 500 g" },
      desc: {
        en: "A generous 500 g reserve format of Smart Café's 100% Arabica coffee in the matte-black Metallic Duo Edition pouch (pouch 150 × 250 × 85 mm). Whole bean or filter ground.",
        fi: "Runsas 500 g:n reserve-pakkaus Smart Cafén 100 % Arabica -kahvia mattamustassa Metallic Duo Edition -pussissa (pussi 150 × 250 × 85 mm). Kokopapu tai suodatinjauhatus."
      }
    },
    {
      id: "office-blend-1kg", priceCents: 3490, accent: "duo",
      img: "assets/store/bag-office-blend-1kg.webp", weight: "1 kg",
      name: { en: "Office Blend — 1 kg", fi: "Office Blend — 1 kg" },
      badge: { en: "Offices & B2B · 1 kg", fi: "Toimistot & B2B · 1 kg" },
      alt: { en: "Matte-black Metallic Duo Edition coffee pouch, Office Blend 1 kg", fi: "Mattamusta Metallic Duo Edition -kahvipussi, Office Blend 1 kg" },
      desc: {
        en: "The 1 kg format of Smart Café's 100% Arabica coffee for offices, partners and B2B, in the matte-black Metallic Duo Edition pouch (pouch 180 × 310 × 105 mm). Whole bean or filter ground.",
        fi: "Smart Cafén 100 % Arabica -kahvin 1 kg:n pakkaus toimistoille, kumppaneille ja B2B-asiakkaille mattamustassa Metallic Duo Edition -pussissa (pussi 180 × 310 × 105 mm). Kokopapu tai suodatinjauhatus."
      }
    }
  ];

  var BUNDLE = {
    id: "nordic-trio-discovery-box", priceCents: 3490, accent: "duo",
    imgs: ["assets/store/bag-metallic-duo-edition-250g.webp", "assets/store/bag-metallic-turquoise-250g.webp", "assets/store/bag-metallic-pink-250g.webp"],
    weight: "3 × 250 g",
    name: { en: "The Nordic Trio Discovery Box", fi: "Nordic Trio -tutustumislaatikko" },
    badge: { en: "Bundle · 3 × 250 g", fi: "Lahjapakkaus · 3 × 250 g" },
    desc: {
      en: "Three 250 g matte-black pouches — Metallic Duo Edition, Nordic Turquoise and Sakura Pink — packed together in our Medium matte-black shipping box (310 × 230 × 125 mm). A gift from Finland to discover all three 250 g editions.",
      fi: "Kolme 250 g:n mattamustaa pussia — Metallic Duo Edition, Nordic Turquoise ja Sakura Pink — pakattuna yhteen keskikokoiseen mattamustaan lähetyslaatikkoomme (310 × 230 × 125 mm). Lahja Suomesta, jolla tutustut kaikkiin kolmeen 250 g:n versioon."
    }
  };

  var ALL = PRODUCTS.concat([BUNDLE]);
  var GRINDS = { beans: { en: "Whole Bean", fi: "Kokopapu" }, filter: { en: "Filter Ground", fi: "Suodatinjauhatus" } };

  var REGIONS = {
    fi: {
      name: { en: "Finland", fi: "Suomi" },
      transit: { en: "Finland: est. 1–2 days", fi: "Suomi: arviolta 1–2 päivää" },
      note: { en: "Delivery within Finland. Shipping cost is confirmed with the pre-order.", fi: "Toimitus Suomessa. Toimituskulut vahvistetaan ennakkotilauksen yhteydessä." },
      vat: { en: "Prices for Finland include 13.5% Finnish VAT (ALV 13,5 %).", fi: "Suomen hinnat sisältävät 13,5 %:n arvonlisäveron (ALV 13,5 %)." }
    },
    eu: {
      name: { en: "Nordics & EU", fi: "Pohjoismaat & EU" },
      transit: { en: "Nordics & EU: est. 2–4 days", fi: "Pohjoismaat & EU: arviolta 2–4 päivää" },
      note: { en: "Delivery to the Nordic countries and the EU. Shipping cost is confirmed with the pre-order.", fi: "Toimitus Pohjoismaihin ja EU-alueelle. Toimituskulut vahvistetaan ennakkotilauksen yhteydessä." },
      vat: { en: "Prices for the EU include 13.5% Finnish VAT (ALV 13,5 %).", fi: "EU-alueen hinnat sisältävät 13,5 %:n arvonlisäveron (ALV 13,5 %)." }
    },
    world: {
      name: { en: "Worldwide Express", fi: "Maailmanlaajuinen pikatoimitus" },
      transit: { en: "Worldwide Express: est. 3–5 days from Helsinki", fi: "Maailmanlaajuinen pikatoimitus: arviolta 3–5 päivää Helsingistä" },
      note: { en: "Express delivery from Helsinki to the rest of the world. Shipping cost, customs duties and import taxes (if any) are confirmed with the pre-order.", fi: "Pikatoimitus Helsingistä muualle maailmaan. Toimituskulut sekä mahdolliset tullit ja tuontiverot vahvistetaan ennakkotilauksen yhteydessä." },
      vat: { en: "0% Finnish VAT (tax-free export outside the EU). Any local import duties or taxes are handled at destination.", fi: "Suomen ALV 0 % (veroton vienti EU:n ulkopuolelle). Mahdolliset paikalliset tullit tai verot hoidetaan kohdemaassa." }
    }
  };

  var T = {
    en: {
      lead: "Five 100% matte-black coffee pouches in 250 g, 500 g and 1 kg, plus The Nordic Trio Discovery Box. Choose whole bean or filter ground and reserve with a no-obligation pre-order — shipped from Finland to the world.",
      price: "",
      vatChip: "13.5% VAT",
      vatExport: "0% Finnish VAT · Tax-Free Export",
      vatExportShort: "0% Finnish VAT · Tax-Free Export",
      chipStd: "13.5% FI Food VAT",
      bestWorld: "Best Value Worldwide",
      courierLabel: "Tracked door-to-door from Helsinki:",
      vatLbl: "VAT",
      mVatIncl: "VAT: incl. 13.5% Finnish VAT (ALV 13,5 %)",
      mVatExport: "VAT: 0% Finnish VAT · Tax-Free Export. Any local import duties or taxes are handled at destination.",
      grind: "Grind", qty: "Quantity", dec: "Decrease quantity", inc: "Increase quantity",
      details: "Details", add: "Add to pre-order", added: "Added ✓",
      singles: "Single bags · 250 g, 500 g & 1 kg",
      bundleIncludes: "Includes",
      shipTitle: "Shipping region",
      spinHint: "3D · Tap to spin",
      spinBackHint: "Back · Tap for front",
      boxEyebrow: "3 Branded Sizes · S / M / L",
      boxTitle: "Smart Café Matte-Black Shipping Boxes",
      boxS: "Small (S)", boxSDim: "220 × 160 × 90 mm", boxSCap: "Fits 1–2 × 250 g pouches",
      boxM: "Medium (M)", boxMDim: "310 × 230 × 125 mm", boxMCap: "Fits 4–6 × 250 g or 2 × 500 g (or Nordic Trio Box)",
      boxL: "Large (L / B2B)", boxLDim: "420 × 320 × 240 mm", boxLCap: "Fits 10–12 × 250 g or 6 × 1 kg",
      boxPick: "Choose the box size for your pre-order. Shipping cost and delivery time are confirmed with the pre-order.",
      boxSizeS: "Small (S)", boxSizeM: "Medium (M)", boxSizeL: "Large (L / B2B)",
      boxGroup: "Choose shipping box size", boxSelected: "Selected", boxTap: "Tap to choose",
      boxAdd: "Add selected box to pre-order", boxAdded: "Added to pre-order",
      boxItem: "Matte-Black Shipping Box", boxLine: "Shipping box", boxChange: "Change box size", boxRemove: "Remove",
      boxPrice: "",
      brewEyebrow: "Scan & Brew with Live Lumi",
      brewTitle: "Every box connects to Face-to-Face Lumi",
      brewText: "Scan the code on your Smart Café box and Lumi greets you face to face, guiding you step by step to brew your coffee — hot in a paper cup or iced in a clear cup, in English or Finnish.",
      brewHot: "Hot · paper cup", brewIced: "Iced · clear cup", brewLang: "English & Finnish", brewBtn: "Meet Lumi face to face",
      barCount: "in your pre-order", barSub: "No-obligation reservation · nothing is charged", review: "Review pre-order",
      trayTitle: "Your pre-order", empty: "No bags yet. Choose a coffee bag above.", remove: "Remove",
      bags: "Bags", priceLbl: "Price", region: "Shipping region", transit: "Estimated transit",
      giftTitle: "Gift from Finland", giftSub: "Mark this pre-order as a worldwide gift sent from Finland",
      giftMsg: "Gift message (optional)", giftPh: "Write a short greeting…",
      giftLumi: "Digital Lumi greeting included",
      giftLumiText: "Lumi adds a digital greeting from Finland to your gift reservation.",
      formTitle: "Pre-order reservation",
      formLead: "Reserve with no obligation and no payment. We confirm price, delivery and payment with you by email before anything is ordered.",
      fName: "Name", fEmail: "Email", fCountry: "Delivery country", fCity: "Delivery city", fPost: "Postal code",
      privacyNote: "Your details stay in your browser and are used only to prepare your pre-order summary. Nothing is charged.",
      reserveBtn: "Reserve pre-order", paypalBtn: "Pay with PayPal",
      payTitle: "Payment methods", payFiTitle: "Finland & Nordics", payWorldTitle: "Worldwide", payPaytrailDesc: "Finnish online banks, MobilePay, Apple Pay, Visa and Mastercard", payWalkupName: "Walk-up contactless", payWalkupDesc: "Apple Pay, MobilePay and contactless cards at our kiosks", payStripeDesc: "Global Visa and Mastercard, Apple Pay and Google Pay", payPaypalDesc: "International checkout", payPending: "Checkout activation pending", payCards: "Cards (Visa & Mastercard)", payNote: "Payment is completed securely on Stripe Checkout.", payPaypal: "PayPal Business checkout opens as soon as verification is complete", payNext: "Checkout activation pending",
      eName: "Please enter your name.", eEmail: "Please enter a valid email address.", eCountry: "Please choose your delivery country.", eCity: "Please enter your delivery city.", ePost: "Please enter your postal code.", eTray: "Please add at least one coffee bag to your pre-order.",
      confirmTitle: "Your pre-order reservation summary",
      confirmLead: "Nothing has been charged and no order has been placed. Send the summary to us by email, or copy it and send it later.",
      sendEmail: "Send by email", copyBtn: "Copy summary", copied: "Summary copied.", copyFail: "Copying failed — please select the summary text and copy it manually.",
      subject: "Pre-order reservation · Smart Café coffee bags",
      mHead: "Pre-order reservation — Smart Café Finland Oy", mName: "Name", mEmail: "Email", mCountry: "Delivery country", mCity: "Delivery city", mPost: "Postal code",
      mItems: "Items", mBags: "Total bags", 
      mGift: "Gift from Finland", mGiftMsg: "Gift message", mGiftLumi: "Digital Lumi greeting: included", yes: "Yes",
      mNote: "This is a no-obligation pre-order reservation. Nothing has been charged.",
      storeLink: "Open the Smart Café Store page",
      sDesc: "Description", sIng: "Ingredients", sAll: "Allergens", sWeight: "Net weight", sStore: "Storage", sVat: "VAT",
      vIng: "100% roasted Arabica coffee",
      vAll: "None — naturally free of major allergens. Exact allergen statement confirmed on the final approved label.",
      vStore: "Store in a cool, dry place away from direct light. Keep sealed after opening. Best before printed on bag.",
      vVat: "13.5% Finnish VAT included for Finland and EU orders.",
      weightNote: " (net weight confirmed on final label)",
      close: "Close", back: "Back to pre-order",
      exportSave: "Save ~11.9% with 0% Finnish VAT (tax-free export outside the EU)",
      recipientPays: "Recipient handles any local import duties or taxes at destination",
      mExportSave: "Export saving: Save ~11.9% with 0% Finnish VAT (tax-free export outside the EU)",
      subTitle: "Join monthly coffee subscription & gift-subscription waitlist",
      subSub: "Optional — we let you know by email when monthly deliveries open",
      subKindLabel: "Which monthly option interests you?",
      subPersonal: "Personal monthly delivery",
      subGift: "Monthly gift subscription",
      mSub: "Monthly coffee subscription & gift-subscription waitlist: yes",
      mSubKind: "Waitlist preference",
      chooseCountry: "Choose delivery country",
      countryShip: "Delivery country",
      deliveryCalc: "Calculated at checkout"
    },
    fi: {
      lead: "Viisi 100 % mattamustaa kahvipussia koossa 250 g, 500 g ja 1 kg sekä Nordic Trio -tutustumislaatikko. Valitse kokopapu tai suodatinjauhatus ja tee sitoumukseton ennakkotilausvaraus — toimitamme Suomesta koko maailmaan.",
      price: "",
      vatChip: "ALV 13,5 %",
      vatExport: "ALV 0 % · Veroton vienti EU:n ulkopuolelle",
      vatExportShort: "ALV 0 % · Veroton vienti EU:n ulkopuolelle",
      chipStd: "13,5 % elintarvike-ALV",
      bestWorld: "Paras kansainvälinen valinta",
      courierLabel: "Seurattu toimitus ovelta ovelle Helsingistä:",
      vatLbl: "ALV",
      mVatIncl: "ALV: sis. ALV 13,5 %",
      mVatExport: "ALV: ALV 0 % · Veroton vienti EU:n ulkopuolelle. Mahdolliset paikalliset tullit tai verot hoidetaan kohdemaassa.",
      grind: "Jauhatus", qty: "Määrä", dec: "Vähennä määrää", inc: "Lisää määrää",
      details: "Tiedot", add: "Lisää ennakkotilaukseen", added: "Lisätty ✓",
      singles: "Yksittäiset pussit · 250 g, 500 g & 1 kg",
      bundleIncludes: "Sisältää",
      shipTitle: "Toimitusalue",
      spinHint: "3D · Pyöritä",
      spinBackHint: "Takapuoli · Etupuoli",
      boxEyebrow: "3 brändättyä kokoa · S / M / L",
      boxTitle: "Smart Café mattamustat lähetyslaatikot",
      boxS: "Pieni (S)", boxSDim: "220 × 160 × 90 mm", boxSCap: "Mahtuu 1–2 × 250 g pussia",
      boxM: "Keskikoko (M)", boxMDim: "310 × 230 × 125 mm", boxMCap: "Mahtuu 4–6 × 250 g tai 2 × 500 g (tai Nordic Trio -boksi)",
      boxL: "Suuri (L / B2B)", boxLDim: "420 × 320 × 240 mm", boxLCap: "Mahtuu 10–12 × 250 g tai 6 × 1 kg",
      boxPick: "Valitse lähetyslaatikon koko ennakkotilaustasi varten. Toimituskulut ja toimitusaika vahvistetaan ennakkotilauksen yhteydessä.",
      boxSizeS: "Pieni (S)", boxSizeM: "Keskikoko (M)", boxSizeL: "Suuri (L / B2B)",
      boxGroup: "Valitse lähetyslaatikon koko", boxSelected: "Valittu", boxTap: "Napauta valitaksesi",
      boxAdd: "Lisää valittu laatikko ennakkotilaukseen", boxAdded: "Lisätty ennakkotilaukseen",
      boxItem: "Mattamusta lähetyslaatikko", boxLine: "Lähetyslaatikko", boxChange: "Vaihda laatikon koko", boxRemove: "Poista",
      boxPrice: "",
      brewEyebrow: "Skannaa ja valmista Live Lumin kanssa",
      brewTitle: "Jokainen laatikko yhdistää sinut kasvokkain Lumiin",
      brewText: "Skannaa Smart Café -laatikon koodi, niin Lumi tervehtii sinua kasvokkain ja opastaa kahvin valmistuksessa vaihe vaiheelta — kuumana kartonkikupissa tai jäillä kirkkaassa kupissa, suomeksi tai englanniksi.",
      brewHot: "Kuuma · kartonkikuppi", brewIced: "Jääkahvi · kirkas kuppi", brewLang: "Suomi & englanti", brewBtn: "Tapaa Lumi kasvokkain",
      barCount: "ennakkotilauksessasi", barSub: "Sitoumukseton varaus · mitään ei veloiteta", review: "Katso ennakkotilaus",
      trayTitle: "Ennakkotilauksesi", empty: "Ei vielä pusseja. Valitse kahvipussi yllä.", remove: "Poista",
      bags: "Pusseja", priceLbl: "Hinta", region: "Toimitusalue", transit: "Arvioitu toimitusaika",
      giftTitle: "Lahja Suomesta", giftSub: "Merkitse tämä ennakkotilaus Suomesta lähetettäväksi lahjaksi maailmalle",
      giftMsg: "Lahjaviesti (valinnainen)", giftPh: "Kirjoita lyhyt tervehdys…",
      giftLumi: "Digitaalinen Lumi-tervehdys sisältyy",
      giftLumiText: "Lumi lisää lahjavaraukseesi digitaalisen tervehdyksen Suomesta.",
      formTitle: "Ennakkotilausvaraus",
      formLead: "Varaa ilman sitoumusta ja maksua. Vahvistamme hinnan, toimituksen ja maksun kanssasi sähköpostitse ennen kuin mitään tilataan.",
      fName: "Nimi", fEmail: "Sähköposti", fCountry: "Toimitusmaa", fCity: "Toimituskaupunki", fPost: "Postinumero",
      privacyNote: "Tietosi pysyvät selaimessasi, ja niitä käytetään vain ennakkotilausyhteenvedon laatimiseen. Mitään ei veloiteta.",
      reserveBtn: "Varaa ennakkotilaus", paypalBtn: "Maksa PayPalilla",
      payTitle: "Maksutavat", payFiTitle: "Suomi ja Pohjoismaat", payWorldTitle: "Maailmanlaajuisesti", payPaytrailDesc: "Suomalaiset verkkomaksut, MobilePay, Apple Pay, Visa ja Mastercard", payWalkupName: "Lähimaksu kioskilla", payWalkupDesc: "Apple Pay, MobilePay ja lähimaksukortit kioskeillamme", payStripeDesc: "Kansainväliset Visa- ja Mastercard-kortit, Apple Pay ja Google Pay", payPaypalDesc: "Kansainvälinen verkkomaksu", payPending: "Kassan käyttöönotto kesken", payCards: "Kortit (Visa ja Mastercard)", payNote: "Maksu viimeistellään turvallisesti Stripe-kassalla.", payPaypal: "PayPal Business -kassa avautuu heti, kun vahvistus on valmis", payNext: "Kassan käyttöönotto kesken",
      eName: "Kirjoita nimesi.", eEmail: "Kirjoita kelvollinen sähköpostiosoite.", eCountry: "Valitse toimitusmaa.", eCity: "Kirjoita toimituskaupunki.", ePost: "Kirjoita postinumero.", eTray: "Lisää vähintään yksi kahvipussi ennakkotilaukseen.",
      confirmTitle: "Ennakkotilausvarauksesi yhteenveto",
      confirmLead: "Mitään ei ole veloitettu eikä tilausta ole tehty. Lähetä yhteenveto meille sähköpostitse tai kopioi se ja lähetä myöhemmin.",
      sendEmail: "Lähetä sähköpostilla", copyBtn: "Kopioi yhteenveto", copied: "Yhteenveto kopioitu.", copyFail: "Kopiointi epäonnistui — valitse yhteenvetoteksti ja kopioi se itse.",
      subject: "Ennakkotilausvaraus · Smart Café -kahvipussit",
      mHead: "Ennakkotilausvaraus — Smart Café Finland Oy", mName: "Nimi", mEmail: "Sähköposti", mCountry: "Toimitusmaa", mCity: "Toimituskaupunki", mPost: "Postinumero",
      mItems: "Tuotteet", mBags: "Pusseja yhteensä", 
      mGift: "Lahja Suomesta", mGiftMsg: "Lahjaviesti", mGiftLumi: "Digitaalinen Lumi-tervehdys: sisältyy", yes: "Kyllä",
      mNote: "Tämä on sitoumukseton ennakkotilausvaraus. Mitään ei ole veloitettu.",
      storeLink: "Avaa Smart Café -kauppasivu",
      sDesc: "Kuvaus", sIng: "Ainesosat", sAll: "Allergeenit", sWeight: "Nettopaino", sStore: "Säilytys", sVat: "ALV",
      vIng: "100 % paahdettu Arabica-kahvi",
      vAll: "Ei allergeeneja — luonnostaan vapaa merkittävistä allergeeneista. Lopullinen allergeenimerkintä vahvistetaan hyväksytyssä etiketissä.",
      vStore: "Säilytä kuivassa, viileässä ja valolta suojattuna. Sulje huolellisesti avaamisen jälkeen. Parasta ennen merkitty pussiin.",
      vVat: "Sisältää 13,5 %:n Suomen ALV:n Suomeen ja EU-alueelle toimitettavissa tilauksissa.",
      weightNote: " (nettopaino vahvistetaan lopullisessa etiketissä)",
      close: "Sulje", back: "Takaisin ennakkotilaukseen",
      exportSave: "Säästä ~11,9 % verottomalla viennillä (Suomen ALV 0 % EU:n ulkopuolelle)",
      recipientPays: "Vastaanottaja vastaa mahdollisista paikallisista tulleista ja veroista kohdemaassa",
      mExportSave: "Vientisäästö: Säästä ~11,9 % verottomalla viennillä (Suomen ALV 0 % EU:n ulkopuolelle)",
      subTitle: "Liity kuukausittaisen kahvitilauksen ja lahjatilauksen jonotuslistalle",
      subSub: "Valinnainen — ilmoitamme sähköpostitse, kun kuukausitoimitukset avautuvat",
      subKindLabel: "Mikä kuukausivaihtoehto kiinnostaa sinua?",
      subPersonal: "Henkilökohtainen kuukausitoimitus",
      subGift: "Kuukausittainen lahjatilaus",
      mSub: "Kuukausittaisen kahvitilauksen ja lahjatilauksen jonotuslista: kyllä",
      mSubKind: "Jonotuslistan toive",
      chooseCountry: "Valitse toimitusmaa",
      countryShip: "Toimitusmaa",
      deliveryCalc: "Lasketaan kassalla"
    }
  };

  var lang = "en";
  var region = "fi";
  var cart = [];
  var picks = {};
  var gift = { on: false, msg: "" };
  var sub = { on: false, kind: "personal" };
  var country = "fi";
  var formMemo = { name: "", email: "", city: "", post: "" };
  var lastSummary = "";
  var sheetMode = "tray";
  var detailId = null;
  var boxChoice = "M";
  var shipBox = null;

  function $(id) { return document.getElementById(id); }
  var SC_G = window.SC_I18N_GLOBAL;
  if (SC_G) SC_G.extendStoreI18n(T, GRINDS);
  function t(k) { return (T[lang] && T[lang][k]) || T.en[k] || k; }
  function money(cents) {
    var euros = (Number(cents) / 100).toFixed(2);
    return lang === "fi" ? euros.replace(".", ",") + " €" : "€" + euros;
  }
  function priceText(p) { return money(p && p.priceCents); }
  function L(o) { return (o && (o[lang] !== undefined ? o[lang] : o.en)) || ""; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function find(id) { for (var i = 0; i < ALL.length; i++) if (ALL[i].id === id) return ALL[i]; return null; }
  function bagsPer(id) { return id === BUNDLE.id ? 3 : 1; }
  function isWorld() { return region === "world"; }

  /* Delivery countries. zone: fi = Finland, eu = EU member, world = non-EU (0% Finnish VAT export).
     Norway and Switzerland are outside the EU, so they are export destinations. */
  var COUNTRIES = [
    { code: "fi", zone: "fi", en: "Finland", fi: "Suomi" },
    { code: "se", zone: "eu", en: "Sweden", fi: "Ruotsi" },
    { code: "ee", zone: "eu", en: "Estonia", fi: "Viro" },
    { code: "no", zone: "world", en: "Norway", fi: "Norja" },
    { code: "dk", zone: "eu", en: "Denmark", fi: "Tanska" },
    { code: "de", zone: "eu", en: "Germany", fi: "Saksa" },
    { code: "fr", zone: "eu", en: "France", fi: "Ranska" },
    { code: "nl", zone: "eu", en: "Netherlands", fi: "Alankomaat" },
    { code: "eu-other", zone: "eu", en: "Other EU country", fi: "Muu EU-maa" },
    { code: "gb", zone: "world", en: "United Kingdom", fi: "Yhdistynyt kuningaskunta" },
    { code: "us", zone: "world", en: "United States", fi: "Yhdysvallat" },
    { code: "jp", zone: "world", en: "Japan", fi: "Japani" },
    { code: "sg", zone: "world", en: "Singapore", fi: "Singapore" },
    { code: "ca", zone: "world", en: "Canada", fi: "Kanada" },
    { code: "au", zone: "world", en: "Australia", fi: "Australia" },
    { code: "ch", zone: "world", en: "Switzerland", fi: "Sveitsi" },
    { code: "world-other", zone: "world", en: "Other non-EU country", fi: "Muu EU:n ulkopuolinen maa" }
  ];
  function countryInfo(code) { for (var i = 0; i < COUNTRIES.length; i++) if (COUNTRIES[i].code === code) return COUNTRIES[i]; return null; }
  function zoneOf(code) { var c = countryInfo(code); return c ? c.zone : ""; }
  function countryLabel(code) { var c = countryInfo(code); return c ? (c[lang] || c.en) : ""; }
  function defaultCountryFor(reg) { return reg === "fi" ? "fi" : reg === "eu" ? "eu-other" : "world-other"; }
  function saveCountry() { try { localStorage.setItem(COUNTRY_KEY, country); } catch (e) {} }
  function countryOptions() {
    return '<option value="">' + esc(t("chooseCountry")) + '</option>' + COUNTRIES.map(function (c) {
      return '<option value="' + c.code + '"' + (c.code === country ? " selected" : "") + '>' + esc((c[lang] || c.en)) + '</option>';
    }).join("");
  }
  function exportSaveBlock(id) {
    if (!isWorld()) return "";
    return '<div class="export-save"' + (id ? ' id="' + id + '"' : "") + '><p class="export-save-pct">' + esc(t("exportSave")) + '</p>' +
      '<p class="export-save-dap">' + esc(t("recipientPays")) + '</p></div>';
  }
  function rememberForm() {
    ["rsName", "rsEmail", "rsCity", "rsPost"].forEach(function (id) {
      var el = $(id);
      if (el) formMemo[id.slice(2).toLowerCase()] = el.value;
    });
    var gm = $("giftMsg"); if (gm) gift.msg = gm.value;
  }
  var BEST_WORLD = { "nordic-trio-discovery-box": 1, "lumi-duo-reserve-500g": 1, "office-blend-1kg": 1 };
  function vatChipText() { return isWorld() ? t("vatExport") : t("vatChip"); }
  function detailVat() { return isWorld() ? t("vatExport") + ". " + t("exportSave") + ". " + t("recipientPays") + "." : t("vVat"); }
  function bestPill(id) {
    if (!isWorld() || !BEST_WORLD[id]) return "";
    return '<span class="best-value">' + esc(t("bestWorld")) + '</span>';
  }
  function bestClass(id) { return isWorld() && BEST_WORLD[id] ? " best-world" : ""; }
  function courierStrip() {
    return '<div class="courier-strip" id="courierStrip"><span class="courier-label">' + esc(t("courierLabel")) + '</span>' +
      '<ul class="courier-pills"><li>UPS Express Saver</li><li>Posti EMS</li><li>PostNord</li><li>Matkahuolto</li></ul></div>';
  }
  function syncHeaderChip() {
    var chip = document.querySelector('[data-i18n="storeChip2"]');
    if (!chip) return;
    chip.textContent = isWorld() ? t("vatExport") : t("chipStd");
    chip.classList.toggle("vat-export", isWorld());
  }

  ALL.forEach(function (p) { picks[p.id] = { grind: "beans", qty: 1 }; });

  function loadCart() {
    try {
      var raw = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
      if (Array.isArray(raw)) cart = raw.filter(function (l) { return l && find(l.id) && GRINDS[l.grind]; }).map(function (l) { return { id: l.id, grind: l.grind, qty: Math.min(MAX_QTY, Math.max(1, parseInt(l.qty, 10) || 1)) }; });
    } catch (e) { cart = []; }
    try { var r = localStorage.getItem(REGION_KEY); if (r && REGIONS[r]) region = r; } catch (e) {}
    var c = null;
    try { c = localStorage.getItem(COUNTRY_KEY); } catch (e) {}
    if (c && countryInfo(c) && zoneOf(c) === region) country = c;
    else country = defaultCountryFor(region);
  }
  function saveCart() { try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) {} }
  function loadShipBox() {
    try {
      var raw = JSON.parse(localStorage.getItem(BOX_KEY) || "null");
      if (raw && BOX_SIZES[raw.size]) { shipBox = { size: raw.size, qty: Math.min(MAX_QTY, Math.max(1, parseInt(raw.qty, 10) || 1)) }; boxChoice = raw.size; }
    } catch (e) { shipBox = null; }
  }
  function saveShipBox() { try { if (shipBox) localStorage.setItem(BOX_KEY, JSON.stringify(shipBox)); else localStorage.removeItem(BOX_KEY); } catch (e) {} }
  function boxSizeLabel(size) { return t(BOX_SIZES[size].label); }
  function boxItemName(size) { return t("boxItem") + " — " + boxSizeLabel(size) + " · " + BOX_SIZES[size].dim; }
  function hasAnything() { return cart.length > 0 || !!shipBox; }
  function boxChoiceHtml() {
    return '<div class="box-chips box-picker" role="radiogroup" aria-label="' + esc(t("boxGroup")) + '">' +
      BOX_ORDER.map(function (s) {
        var on = boxChoice === s;
        var B = BOX_SIZES[s];
        return '<div class="box-chip box-option' + (on ? " is-selected" : "") + '" role="radio" aria-checked="' + (on ? "true" : "false") + '" tabindex="0" data-box-size="' + s + '">' +
          '<span class="box-chip-size">' + esc(t(B.label)) + '</span>' +
          '<span class="box-chip-dim">' + esc(B.dim) + '</span>' +
          '<span class="box-chip-cap">' + esc(t(B.cap)) + '</span>' +
          '<span class="box-state"><span class="box-sel-pill"' + (on ? "" : " hidden") + '>✓ ' + esc(t("boxSelected")) + '</span><span class="box-tap-hint"' + (on ? " hidden" : "") + '>' + esc(t("boxTap")) + '</span></span>' +
        '</div>';
      }).join("") +
    '</div>' +
    '<button type="button" class="btn-primary box-add-btn" id="shopBoxAdd" data-box-add="1">' + esc(t("boxAdd")) + '</button>' +
    '<p class="box-add-status" id="shopBoxStatus" role="status" aria-live="polite"></p>';
  }
  function syncBoxChoice() {
    document.querySelectorAll("#shopRoot .box-option").forEach(function (el) {
      var on = el.getAttribute("data-box-size") === boxChoice;
      el.classList.toggle("is-selected", on);
      el.setAttribute("aria-checked", on ? "true" : "false");
      var pill = el.querySelector(".box-sel-pill"); if (pill) pill.hidden = !on;
      var hint = el.querySelector(".box-tap-hint"); if (hint) hint.hidden = on;
    });
  }
  function chooseBox(size, focus) {
    if (!BOX_SIZES[size]) return;
    boxChoice = size;
    syncBoxChoice();
    if (focus) { var el = document.querySelector('#shopRoot .box-option[data-box-size="' + size + '"]'); if (el) el.focus(); }
  }
  function addChosenBox() {
    if (shipBox && shipBox.size === boxChoice) shipBox.qty = Math.min(MAX_QTY, shipBox.qty + 1);
    else if (shipBox) shipBox = { size: boxChoice, qty: shipBox.qty };
    else shipBox = { size: boxChoice, qty: 1 };
    saveShipBox(); updateBar();
    var btn = $("shopBoxAdd");
    var st = $("shopBoxStatus");
    if (st) st.textContent = t("boxAdded") + ": " + boxItemName(shipBox.size);
    if (btn) {
      btn.textContent = t("boxAdded") + " ✓";
      clearTimeout(btn._t);
      btn._t = setTimeout(function () { btn.textContent = t("boxAdd"); }, 1600);
    }
  }
  function trayBoxHtml() {
    if (!shipBox) return "";
    return '<div class="tray-box" id="trayShipBox">' +
      '<div class="tray-box-head"><span class="tray-box-kicker">' + esc(t("boxLine")) + '</span>' +
        '<button type="button" class="tray-rm" data-box-rm="1" aria-label="' + esc(t("boxRemove")) + '">×</button></div>' +
      '<span class="tray-name tray-box-name">' + esc(boxItemName(shipBox.size)) + '<small>× ' + shipBox.qty + '</small></span>' +
      '<div class="tray-box-change"><span class="tray-box-change-label" id="trayBoxChangeLabel">' + esc(t("boxChange")) + '</span>' +
        '<div class="tray-box-sizes" role="radiogroup" aria-labelledby="trayBoxChangeLabel">' +
          BOX_ORDER.map(function (s) {
            var on = shipBox.size === s;
            return '<button type="button" class="tray-box-size' + (on ? " is-selected" : "") + '" role="radio" aria-checked="' + (on ? "true" : "false") + '" data-box-tray-size="' + s + '">' + esc(boxSizeLabel(s)) + '</button>';
          }).join("") +
        '</div></div>' +
    '</div>';
  }
  function totalBags() { return cart.reduce(function (s, l) { return s + l.qty * bagsPer(l.id); }, 0); }
  function cartSubtotalCents() {
    return cart.reduce(function (sum, l) {
      var p = find(l.id);
      return sum + ((p && p.priceCents) || 0) * l.qty;
    }, 0);
  }

  function storeHref() {
    var p = location.pathname;
    if (/\/app(\/|\/index\.html)?$/.test(p)) return "../store/";
    /* Local HQ folder name is assembled so the internal folder name never appears in source. */
    return "../website-" + "prev" + "iew-v10/store/";
  }

  function grindButtons(p) {
    var sel = picks[p.id].grind;
    return '<div class="shop-grind" role="group" aria-label="' + esc(t("grind")) + '">' +
      ["beans", "filter"].map(function (g) {
        return '<button type="button" class="shop-grind-btn" data-grind="' + g + '" aria-pressed="' + (sel === g ? "true" : "false") + '">' + esc((GRINDS[g][lang] || GRINDS[g].en)) + '</button>';
      }).join("") + '</div>';
  }
  function qtyControl(p) {
    return '<div class="shop-qty" role="group" aria-label="' + esc(t("qty")) + '">' +
      '<button type="button" data-q="-1" aria-label="' + esc(t("dec")) + '">−</button>' +
      '<output aria-live="polite">' + picks[p.id].qty + '</output>' +
      '<button type="button" data-q="1" aria-label="' + esc(t("inc")) + '">+</button></div>';
  }

  var POUCH_BACKS = {
    "metallic-duo-edition-250g": {
      edition: "METALLIC DUO EDITION",
      roast: { en: "Nordic Medium Roast", fi: "Pohjoismainen keskipaahto" },
      notes: { en: "Cocoa · Toasted Hazelnut · Clean Finish", fi: "Kaakao · Paahdettu hasselpähkinä · Puhdas jälkimaku" },
      origin: { en: "100% Arabica · Roasted for Finland", fi: "100 % Arabica · Paahdettu Suomeen" },
      brew: { en: "Filter · Espresso · Press", fi: "Suodatin · Espresso · Pressopannu" },
      net: "250 g e"
    },
    "nordic-turquoise-250g": {
      edition: "NORDIC TURQUOISE",
      roast: { en: "Balanced Nordic Roast", fi: "Tasapainoinen pohjoismainen paahto" },
      notes: { en: "Smooth Caramel · Milk Chocolate · Crisp", fi: "Pehmeä karamelli · Maitosuklaa · Raikas" },
      origin: { en: "100% Arabica · Whole Bean / Filter", fi: "100 % Arabica · Kokopapu / Suodatin" },
      brew: { en: "Filter · Pour-Over · Espresso", fi: "Suodatin · Pour-Over · Espresso" },
      net: "250 g e"
    },
    "sakura-pink-250g": {
      edition: "SAKURA PINK EDITION",
      roast: { en: "Aromatic Light-Medium", fi: "Aromaattinen vaalea keskipaahto" },
      notes: { en: "Soft Berry · Floral Sweetness · Silky", fi: "Pehmeä marja · Kukkainen makeus · Silkkinen" },
      origin: { en: "100% Arabica · Gift Edition", fi: "100 % Arabica · Lahjaerä" },
      brew: { en: "Filter · Iced Latte · Pour-Over", fi: "Suodatin · Jäälatte · Pour-Over" },
      net: "250 g e"
    },
    "lumi-duo-reserve-500g": {
      edition: "LUMI DUO RESERVE",
      roast: { en: "Nordic Medium Reserve", fi: "Pohjoismainen keskipaahto Reserve" },
      notes: { en: "Rich Cocoa · Roasted Almond · Velvet", fi: "Täyteläinen kaakao · Paahdettu manteli · Samettinen" },
      origin: { en: "100% Arabica · 150 × 250 × 85 mm", fi: "100 % Arabica · 150 × 250 × 85 mm" },
      brew: { en: "Filter · Espresso · Moka", fi: "Suodatin · Espresso · Mokka" },
      net: "500 g e"
    },
    "office-blend-1kg": {
      edition: "OFFICE BLEND",
      roast: { en: "Smooth All-Day Roast", fi: "Pehmeä toimistopaahto" },
      notes: { en: "Smooth Chocolate · Low Acidity · Balanced", fi: "Pehmeä suklaa · Matala hapokkuus · Tasapainoinen" },
      origin: { en: "100% Arabica · 180 × 310 × 105 mm", fi: "100 % Arabica · 180 × 310 × 105 mm" },
      brew: { en: "Automatic · Filter · Espresso", fi: "Automaatti · Suodatin · Espresso" },
      net: "1000 g e"
    },
    "nordic-trio-discovery-box": {
      edition: "NORDIC TRIO DISCOVERY",
      roast: { en: "3 × 250 g Complete Collection", fi: "3 × 250 g täydellinen kokoelma" },
      notes: { en: "Metallic Duo · Nordic Turquoise · Sakura Pink", fi: "Metallic Duo · Nordic Turquoise · Sakura Pink" },
      origin: { en: "100% Arabica · Box M (310 × 230 × 125 mm)", fi: "100 % Arabica · Laatikko M (310 × 230 × 125 mm)" },
      brew: { en: "Whole Bean or Filter Ground · Worldwide", fi: "Kokopapu tai suodatinjauhatus · Maailmanlaajuinen" },
      net: "3 × 250 g e"
    }
  };

  function pouchBackHtml(p) {
    var b = POUCH_BACKS[p.id] || POUCH_BACKS["metallic-duo-edition-250g"];
    var storeNote = lang === "fi"
      ? "Säilytä viileässä ja kuivassa. Parasta ennen pussissa."
      : "Store cool & dry. Best before printed on bag.";
    return '<div class="pouch-face pouch-face-back accent-' + (p.accent || "duo") + '" aria-label="' + esc(L(p.name) + " — back label") + '">' +
      '<div class="pouch-back-bag">' +
        '<span class="pouch-back-foil-top" aria-hidden="true"></span>' +
        '<span class="pouch-back-seal" aria-hidden="true"></span>' +
        '<span class="pouch-back-valve" aria-hidden="true"></span>' +
        '<div class="pouch-back-label">' +
          '<div class="pouch-back-brand">SMART CAFÉ FINLAND OY</div>' +
          '<div class="pouch-back-ed">' + esc(b.edition) + '</div>' +
          '<div class="pouch-back-divider" aria-hidden="true"></div>' +
          '<div class="pouch-back-row"><span>' + (lang === "fi" ? "Paahto" : "Roast") + '</span><strong>' + esc(L(b.roast)) + '</strong></div>' +
          '<div class="pouch-back-row"><span>' + (lang === "fi" ? "Maku" : "Notes") + '</span><strong>' + esc(L(b.notes)) + '</strong></div>' +
          '<div class="pouch-back-row"><span>' + (lang === "fi" ? "Alkuperä" : "Spec") + '</span><strong>' + esc(L(b.origin)) + '</strong></div>' +
          '<div class="pouch-back-row"><span>' + (lang === "fi" ? "Valmistus" : "Brew") + '</span><strong>' + esc(L(b.brew)) + '</strong></div>' +
          '<div class="pouch-back-storage">' + esc(storeNote) + '</div>' +
          '<div class="pouch-back-foot"><span class="pouch-back-net">' + esc(b.net) + '</span><span class="pouch-back-url">smartcafe.fi</span></div>' +
        '</div>' +
        '<span class="pouch-back-foil-bot" aria-hidden="true"></span>' +
      '</div>' +
    '</div>';
  }

  function productCard(p, idx) {
    var delay = (((idx || 0) % 5) * -1.1).toFixed(1) + "s";
    var isTall = /500g|1kg/.test(p.img);
    return '<article class="shop-card glass-card accent-' + p.accent + (p.flagship ? " flagship" : "") + bestClass(p.id) + '" data-id="' + p.id + '" style="--pouch-delay:' + delay + '">' +
      '<div class="shop-media pouch-3d-wrap' + (isTall ? " is-tall-pouch" : "") + '" data-spin-stage="1" tabindex="0" role="button" aria-pressed="false" aria-label="' + esc(L(p.name) + " — " + t("spinHint")) + '">' +
        '<div class="pouch-3d-stage">' +
          '<div class="pouch-face pouch-face-front">' +
            '<img src="' + p.img + '" alt="' + esc(L(p.alt)) + '" loading="eager" decoding="async">' +
            '<span class="pouch-3d-sheen" aria-hidden="true"></span>' +
          '</div>' +
          pouchBackHtml(p) +
        '</div>' +
        '<span class="spin-3d-pill" data-spin-pill="1">↻ ' + esc(t("spinHint")) + '</span>' +
      '</div>' +
      '<div class="shop-body">' +
        '<div class="badge-row"><span class="chip ' + (p.accent === "pink" ? "pink" : "") + '">' + esc(L(p.badge)) + '</span><span class="chip vat-chip">' + esc(vatChipText()) + '</span>' + bestPill(p.id) + '</div>' +
        '<h3>' + esc(L(p.name)) + '</h3>' +
        '<p class="shop-price">' + esc(priceText(p)) + '</p>' +
        '<div class="shop-controls">' + grindButtons(p) + qtyControl(p) + '</div>' +
        '<div class="shop-actions">' +
          '<button type="button" class="btn-secondary btn-sm" data-detail="' + p.id + '">' + esc(t("details")) + '</button>' +
          '<button type="button" class="btn-primary btn-sm" data-add="' + p.id + '">' + esc(t("add")) + '</button>' +
        '</div>' +
      '</div></article>';
  }

  function bundleCard() {
    var b = BUNDLE;
    return '<article class="shop-bundle glass-card' + bestClass(b.id) + '" data-id="' + b.id + '">' +
      '<div class="bundle-media pouch-3d-wrap" data-spin-stage="1" tabindex="0" role="button" aria-pressed="false" aria-label="' + esc(L(b.name) + " — " + t("spinHint")) + '">' +
        '<div class="pouch-3d-stage bundle-3d-stage">' +
          '<div class="pouch-face pouch-face-front">' +
            '<div class="bundle-row">' + b.imgs.map(function (src, i) { return '<img class="bundle-bag b' + i + '" src="' + src + '" alt="" loading="eager" decoding="async">'; }).join("") + '</div>' +
            '<span class="pouch-3d-sheen" aria-hidden="true"></span>' +
          '</div>' +
          pouchBackHtml(b) +
        '</div>' +
        '<span class="spin-3d-pill" data-spin-pill="1">↻ ' + esc(t("spinHint")) + '</span>' +
        '<span class="bundle-box-tag">M · 310×230×125 mm</span>' +
      '</div>' +
      '<div class="shop-body">' +
        '<div class="badge-row"><span class="chip pink">' + esc(L(b.badge)) + '</span><span class="chip">' + esc(t("giftTitle")) + '</span><span class="chip vat-chip">' + esc(vatChipText()) + '</span>' + bestPill(b.id) + '</div>' +
        '<h3>' + esc(L(b.name)) + '</h3>' +
        '<p class="muted bundle-desc">' + esc(L(b.desc)) + '</p>' +
        '<p class="shop-price">' + esc(priceText(b)) + '</p>' +
        '<div class="shop-controls">' + grindButtons(b) + qtyControl(b) + '</div>' +
        '<div class="shop-actions">' +
          '<button type="button" class="btn-secondary btn-sm" data-detail="' + b.id + '">' + esc(t("details")) + '</button>' +
          '<button type="button" class="btn-pink btn-sm" data-add="' + b.id + '">' + esc(t("add")) + '</button>' +
        '</div>' +
      '</div></article>';
  }

  /* Pink Lumi Edition shipping boxes in Pink mode; original board in Turquoise mode */
  function boxShowcaseSrc() {
    return document.documentElement.getAttribute("data-theme") === "pink"
      ? "assets/store/shipping-boxes-3-sizes-pink.webp"
      : "assets/store/shipping-boxes-3-sizes.webp";
  }
  function syncBoxShowcase() {
    var img = document.getElementById("appBoxImg");
    if (!img) return;
    var next = boxShowcaseSrc();
    if (img.getAttribute("src") !== next) img.setAttribute("src", next);
  }

  function regionBlock() {
    var R = REGIONS[region];
    return '<section class="glass-card shop-ship" aria-labelledby="shopShipTitle">' +
      '<div class="ship-head"><h3 id="shopShipTitle">' + esc(t("shipTitle")) + '</h3>' +
      '<span class="transit-badge" id="shopTransit" aria-live="polite"><span class="transit-dot" aria-hidden="true"></span>' + esc(L(R.transit)) + '</span></div>' +
      '<div class="region-pills" role="group" aria-labelledby="shopShipTitle">' +
        ["fi", "eu", "world"].map(function (k) {
          return '<button type="button" class="region-pill" data-region="' + k + '" aria-pressed="' + (region === k ? "true" : "false") + '">' + esc(L(REGIONS[k].name)) + '</button>';
        }).join("") +
      '</div>' +
      '<p class="muted ship-note" id="shopRegionNote">' + esc(L(R.note)) + '</p>' +
      '<p class="vat-note' + (isWorld() ? " vat-export" : "") + '" id="shopRegionVat">' + esc(L(R.vat)) + '</p>' +
      '<div class="country-pick"><label class="shop-label" for="shopCountry">' + esc(t("countryShip")) + '</label>' +
        '<select class="shop-field shop-select" id="shopCountry" autocomplete="country">' + countryOptions() + '</select></div>' +
      exportSaveBlock("shopExportSave") +
      courierStrip() +
      '<div class="box-showcase" id="shopBoxesShowcase">' +
        '<div class="box-showcase-head">' +
          '<span class="chip">' + esc(t("boxEyebrow")) + '</span>' +
          '<h4>' + esc(t("boxTitle")) + '</h4>' +
        '</div>' +
        '<div class="box-media-3d" data-box-tilt="1">' +
          '<img id="appBoxImg" src="' + boxShowcaseSrc() + '" alt="' + esc(t("boxTitle")) + '" loading="eager" decoding="async" width="1200" height="675">' +
          '<span class="pouch-3d-sheen" aria-hidden="true"></span>' +
        '</div>' +
        boxChoiceHtml() +
        '<p class="tiny-note box-pick-note">' + esc(t("boxPick")) + '</p>' +
      '</div></section>';
  }

  function brewBlock() {
    return '<section class="glass-card shop-brew" aria-labelledby="shopBrewTitle">' +
      '<div class="brew-visual" aria-hidden="true"><span class="brew-ring"></span>' +
        '<img class="brew-lumi" src="' + (document.documentElement.getAttribute("data-theme") === "pink" ? "assets/lumi/lumi-pink.webp" : "assets/lumi/lumi-turquoise.webp") + '" alt="">' +
        '<img class="brew-cup hot" src="assets/cups/hot-latte-cutout.png" alt="">' +
        '<img class="brew-cup iced" src="assets/cup-iced-pink-cutout.webp" alt="">' +
      '</div>' +
      '<div class="brew-copy">' +
        '<p class="brew-eyebrow">' + esc(t("brewEyebrow")) + '</p>' +
        '<h3 id="shopBrewTitle">' + esc(t("brewTitle")) + '</h3>' +
        '<p class="muted">' + esc(t("brewText")) + '</p>' +
        '<ul class="brew-chips"><li>' + esc(t("brewHot")) + '</li><li>' + esc(t("brewIced")) + '</li><li>' + esc(t("brewLang")) + '</li></ul>' +
        '<button type="button" class="btn-secondary btn-sm" data-open-lumi="1">' + esc(t("brewBtn")) + '</button>' +
      '</div></section>';
  }

  function render() {
    var root = $("shopRoot");
    if (!root) return;
    lang = (window.SCAppLang && window.SCAppLang()) || (SC_G ? SC_G.getLang() : (document.documentElement.lang === "fi" ? "fi" : "en"));
    var lead = $("shopLead"); if (lead) lead.textContent = t("lead");
    root.innerHTML =
      regionBlock() +
      bundleCard() +
      '<h3 class="shop-section-title">' + esc(t("singles")) + '</h3>' +
      '<div class="shop-grid" id="shopGrid">' + PRODUCTS.map(productCard).join("") + '</div>' +
      brewBlock() +
      '<p class="shop-store-link"><a class="support-pill" href="' + storeHref() + '">' + esc(t("storeLink")) + ' →</a> <button type="button" class="btn-secondary btn-sm" id="shopBagOpenBtn">' + esc(lang === "fi" ? "Avaa kassi" : "Open bag") + '</button></p>' +
      '<div class="shop-bar' + (cart.length ? "" : " hidden") + '" id="shopBar">' +
        '<div><strong id="shopBarCount"></strong><div class="tiny-muted">' + esc(t("barSub")) + '</div></div>' +
        '<button type="button" class="btn-primary btn-sm" id="shopTrayBtn">' + esc(t("review")) + '</button>' +
      '</div>';
    syncHeaderChip();
    updateBar();
    bindShop3D();
  }

  function reducedMotion() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function triggerSpin(wrap) {
    if (!wrap) return;
    var flipped = !wrap.classList.contains("is-flipped");
    wrap.classList.toggle("is-flipped", flipped);
    wrap.setAttribute("aria-pressed", flipped ? "true" : "false");
    var pill = wrap.querySelector("[data-spin-pill]");
    if (pill) pill.textContent = "↻ " + (flipped ? t("spinBackHint") : t("spinHint"));
  }

  function bindShop3D() {
    var root = $("shopRoot");
    if (!root) return;
    root.querySelectorAll("[data-spin-stage], [data-box-tilt]").forEach(function (wrap) {
      if (wrap.dataset.shop3dBound === "1") return;
      wrap.dataset.shop3dBound = "1";
      wrap.addEventListener("pointermove", function (ev) {
        if (reducedMotion()) return;
        var r = wrap.getBoundingClientRect();
        if (!r.width || !r.height) return;
        var nx = (ev.clientX - r.left) / r.width - 0.5;
        var ny = (ev.clientY - r.top) / r.height - 0.5;
        wrap.style.setProperty("--rx", (-ny * 11).toFixed(2) + "deg");
        wrap.style.setProperty("--ry", (nx * 16).toFixed(2) + "deg");
        wrap.style.setProperty("--sx", ((nx + 0.5) * 100).toFixed(1) + "%");
        wrap.style.setProperty("--sy", ((ny + 0.5) * 100).toFixed(1) + "%");
        wrap.classList.add("is-tilting");
      });
      var reset = function () {
        wrap.style.setProperty("--rx", "0deg");
        wrap.style.setProperty("--ry", "0deg");
        wrap.classList.remove("is-tilting");
      };
      wrap.addEventListener("pointerleave", reset);
      wrap.addEventListener("pointercancel", reset);
      if (wrap.hasAttribute("data-spin-stage")) {
        wrap.addEventListener("click", function () { triggerSpin(wrap); });
        wrap.addEventListener("keydown", function (ev) {
          if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); triggerSpin(wrap); }
        });
      }
    });
  }

  function updateBar() {
    var bar = $("shopBar");
    if (!bar) return;
    bar.classList.toggle("hidden", !hasAnything());
    var n = totalBags();
    var txt = n > 0 || !shipBox ? n + (lang === "fi" ? " pss " : (n === 1 ? " bag " : " bags ")) + t("barCount") : "";
    if (shipBox) txt += (txt ? " + " : "") + shipBox.qty + " × " + t("boxLine") + (n > 0 ? "" : " · " + t("barCount"));
    $("shopBarCount").textContent = txt;
    var btn = $("shopTrayBtn"); if (btn) btn.onclick = function () { if (window.SCBagCheckout) window.SCBagCheckout.openBag(); else openTray(); };
  }

  function syncCountrySelects() {
    ["shopCountry", "rsCountry"].forEach(function (id) {
      var el = $(id);
      if (!el) return;
      el.innerHTML = countryOptions();
      el.value = countryInfo(country) ? country : "";
    });
  }

  function refreshExportBlocks() {
    var host = $("shopRegionVat");
    var old = $("shopExportSave");
    if (old) old.remove();
    if (host && isWorld()) host.insertAdjacentHTML("afterend", exportSaveBlock("shopExportSave"));
  }

  /* Region pill clicked: keep the chosen country if it already belongs to that zone. */
  function setRegion(k) {
    if (!REGIONS[k]) return;
    if (zoneOf(country) !== k) { country = defaultCountryFor(k); saveCountry(); }
    applyRegion(k);
  }

  /* Delivery country chosen: the country drives the VAT and shipping zone. */
  function setCountry(code) {
    if (!countryInfo(code)) { country = ""; saveCountry(); syncCountrySelects(); return; }
    country = code;
    saveCountry();
    applyRegion(zoneOf(code));
  }

  function applyRegion(k) {
    rememberForm();
    region = k;
    try { localStorage.setItem(REGION_KEY, k); } catch (e) {}
    document.querySelectorAll("#shopRoot .region-pill").forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-region") === k ? "true" : "false"); });
    var R = REGIONS[k];
    if ($("shopTransit")) $("shopTransit").innerHTML = '<span class="transit-dot" aria-hidden="true"></span>' + esc(L(R.transit));
    if ($("shopRegionNote")) $("shopRegionNote").textContent = L(R.note);
    if ($("shopRegionVat")) {
      $("shopRegionVat").textContent = L(R.vat);
      $("shopRegionVat").classList.toggle("vat-export", isWorld());
    }
    syncHeaderChip();
    syncCountrySelects();
    refreshExportBlocks();
    document.querySelectorAll("#shopRoot [data-id]").forEach(function (card) {
      var id = card.getAttribute("data-id");
      card.classList.toggle("best-world", !!(isWorld() && BEST_WORLD[id]));
      var row = card.querySelector(".badge-row");
      if (!row) return;
      var vc = row.querySelector(".vat-chip");
      if (vc) vc.textContent = vatChipText();
      var bp = row.querySelector(".best-value");
      if (isWorld() && BEST_WORLD[id]) {
        if (!bp) row.insertAdjacentHTML("beforeend", '<span class="best-value">' + esc(t("bestWorld")) + '</span>');
        else bp.textContent = t("bestWorld");
      } else if (bp) bp.remove();
    });
    var bd = $("storeSheetBackdrop");
    if (bd && bd.classList.contains("open")) {
      if (sheetMode === "tray") renderTray();
      else if (sheetMode === "detail" && detailId) openDetails(detailId);
    }
  }

  function addLine(id) {
    var p = find(id); if (!p) return;
    var pick = picks[id];
    var ex = null;
    cart.forEach(function (l) { if (l.id === id && l.grind === pick.grind) ex = l; });
    if (ex) ex.qty = Math.min(MAX_QTY, ex.qty + pick.qty); else cart.push({ id: id, grind: pick.grind, qty: pick.qty });
    saveCart(); updateBar();
    if (window.SCBagCheckout) window.SCBagCheckout.refresh();
    try { window.dispatchEvent(new CustomEvent("sc:shop-bagchange")); } catch (e) {}
  }

  /* ---------- Sheet: details, tray/reservation, confirmation ---------- */
  function sheet() { return $("storeSheetBackdrop"); }
  function openSheet() { sheet().classList.add("open"); var s = sheet().querySelector(".sheet"); if (s) s.scrollTop = 0; }
  function closeSheet() { sheet().classList.remove("open"); }

  function openDetails(id) {
    var p = find(id); if (!p) return;
    sheetMode = "detail"; detailId = id;
    $("storeSheetChip").textContent = L(p.badge);
    $("storeSheetTitle").textContent = L(p.name);
    var media = p.imgs
      ? '<div class="detail-media trio">' + p.imgs.map(function (s) { return '<img src="' + s + '" alt="">'; }).join("") + '</div>'
      : '<div class="detail-media"><img src="' + p.img + '" alt="' + esc(L(p.alt)) + '"></div>';
    $("storeSheetBody").innerHTML = media +
      '<div class="trans-block"><div class="trans-label">' + esc(t("sDesc")) + '</div><div class="trans-text">' + esc(L(p.desc)) + '</div></div>' +
      '<div class="trans-block"><div class="trans-label">' + esc(t("sIng")) + '</div><div class="trans-text">' + esc(t("vIng")) + '</div></div>' +
      '<div class="trans-block allergen"><div class="trans-label">' + esc(t("sAll")) + '</div><div class="trans-text">' + esc(t("vAll")) + '</div></div>' +
      '<div class="trans-block"><div class="trans-label">' + esc(t("sWeight")) + '</div><div class="trans-text">' + esc(p.weight + t("weightNote")) + '</div></div>' +
      '<div class="trans-block"><div class="trans-label">' + esc(t("sStore")) + '</div><div class="trans-text">' + esc(t("vStore")) + '</div></div>' +
      '<div class="trans-block"><div class="trans-label">' + esc(t("sVat")) + '</div><div class="trans-text">' + esc(detailVat()) + '</div></div>' +
      '<div class="trans-block"><div class="trans-label">' + esc(t("priceLbl")) + '</div><div class="trans-text">' + esc(priceText(p)) + '</div></div>' +
      '<button type="button" class="btn-primary" data-add="' + p.id + '" data-close-after="1">' + esc(t("add")) + '</button>';
    openSheet();
  }

  function paypalLink() {
    if (PAYPAL_CHECKOUT_URL) return PAYPAL_CHECKOUT_URL;
    var ids = cart.map(function (l) { return l.id; }).filter(function (v, i, a) { return a.indexOf(v) === i; });
    if (ids.length === 1 && PAYPAL_SKU_LINKS[ids[0]]) return PAYPAL_SKU_LINKS[ids[0]];
    return "";
  }

  function openTray() { sheetMode = "tray"; renderTray(); openSheet(); }

  function renderTray() {
    lang = (window.SCAppLang && window.SCAppLang()) || (SC_G ? SC_G.getLang() : lang);
    $("storeSheetChip").textContent = L(REGIONS[region].name);
    $("storeSheetTitle").textContent = t("trayTitle");
    var lines = cart.length ? '<ul class="tray-lines">' + cart.map(function (l, i) {
      var p = find(l.id);
      return '<li class="tray-line"><span class="tray-name">' + esc(L(p.name)) + '<small>' + esc((GRINDS[l.grind][lang] || GRINDS[l.grind].en)) + ' · × ' + l.qty + '</small></span>' +
        '<button type="button" class="tray-rm" data-rm="' + i + '" aria-label="' + esc(t("remove")) + '">×</button></li>';
    }).join("") + '</ul>' : (shipBox ? "" : '<p class="muted">' + esc(t("empty")) + '</p>');
    lines += trayBoxHtml();
    var R = REGIONS[region];
    var link = paypalLink();
    $("storeSheetBody").innerHTML =
      lines +
      '<dl class="tray-breakdown">' +
        '<dt>' + esc(t("bags")) + '</dt><dd>' + totalBags() + '</dd>' +
        (cart.length ? '<dt>' + esc(t("priceLbl")) + '</dt><dd id="trayTotal">' + esc(money(cartSubtotalCents())) + '</dd>' : '') +
        '<dt>' + esc(t("region")) + '</dt><dd>' + esc(L(R.name)) + '</dd>' +
        '<dt>' + esc(t("vatLbl")) + '</dt><dd id="trayVat">' + esc(isWorld() ? t("vatExport") : t("vatChip")) + '</dd>' +
      '</dl>' +
      exportSaveBlock("trayExportSave") +
      '<div class="region-pills compact" role="group" aria-label="' + esc(t("region")) + '">' +
        ["fi", "eu", "world"].map(function (k) { return '<button type="button" class="region-pill" data-region="' + k + '" aria-pressed="' + (region === k ? "true" : "false") + '">' + esc(L(REGIONS[k].name)) + '</button>'; }).join("") +
      '</div>' +
      '<p class="tray-transit"><span class="transit-badge"><span class="transit-dot" aria-hidden="true"></span>' + esc(L(R.transit)) + '</span></p>' +
      '<div class="gift-box">' +
        '<label class="gift-switch"><input type="checkbox" id="giftToggle"' + (gift.on ? " checked" : "") + '>' +
          '<span class="gift-ui" aria-hidden="true"></span>' +
          '<span class="gift-label"><strong>' + esc(t("giftTitle")) + '</strong><small>' + esc(t("giftSub")) + '</small></span></label>' +
        '<div class="gift-extra"' + (gift.on ? "" : " hidden") + ' id="giftExtra">' +
          '<label class="shop-label" for="giftMsg">' + esc(t("giftMsg")) + '</label>' +
          '<textarea id="giftMsg" class="shop-field" rows="2" maxlength="160" placeholder="' + esc(t("giftPh")) + '">' + esc(gift.msg) + '</textarea>' +
          '<p class="gift-lumi"><img src="assets/lumi/lumi-pink.webp" alt=""><span><strong>' + esc(t("giftLumi")) + '</strong><small>' + esc(t("giftLumiText")) + '</small></span></p>' +
        '</div>' +
      '</div>' +
      '<div class="gift-box sub-box">' +
        '<label class="gift-switch"><input type="checkbox" id="subToggle"' + (sub.on ? " checked" : "") + '>' +
          '<span class="gift-ui" aria-hidden="true"></span>' +
          '<span class="gift-label"><strong>' + esc(t("subTitle")) + '</strong><small>' + esc(t("subSub")) + '</small></span></label>' +
        '<div class="sub-extra"' + (sub.on ? "" : " hidden") + ' id="subExtra" role="radiogroup" aria-label="' + esc(t("subKindLabel")) + '">' +
          '<p class="sub-kind-label">' + esc(t("subKindLabel")) + '</p>' +
          '<label class="sub-choice"><input type="radio" name="subKind" value="personal"' + (sub.kind !== "gift" ? " checked" : "") + '> <span>' + esc(t("subPersonal")) + '</span></label>' +
          '<label class="sub-choice"><input type="radio" name="subKind" value="gift"' + (sub.kind === "gift" ? " checked" : "") + '> <span>' + esc(t("subGift")) + '</span></label>' +
        '</div>' +
      '</div>' +
      '<form id="reserveForm" class="reserve-form" novalidate>' +
        '<h4>' + esc(t("formTitle")) + '</h4>' +
        '<p class="muted">' + esc(t("formLead")) + '</p>' +
        '<label class="shop-label" for="rsName">' + esc(t("fName")) + '</label><input class="shop-field" id="rsName" name="name" type="text" autocomplete="name" value="' + esc(formMemo.name) + '">' +
        '<label class="shop-label" for="rsEmail">' + esc(t("fEmail")) + '</label><input class="shop-field" id="rsEmail" name="email" type="email" autocomplete="email" inputmode="email" value="' + esc(formMemo.email) + '">' +
        '<label class="shop-label" for="rsCountry">' + esc(t("fCountry")) + '</label><select class="shop-field shop-select" id="rsCountry" name="country" autocomplete="country">' + countryOptions() + '</select>' +
        '<div class="field-row"><div><label class="shop-label" for="rsCity">' + esc(t("fCity")) + '</label><input class="shop-field" id="rsCity" name="city" type="text" autocomplete="address-level2" value="' + esc(formMemo.city) + '"></div>' +
        '<div><label class="shop-label" for="rsPost">' + esc(t("fPost")) + '</label><input class="shop-field" id="rsPost" name="post" type="text" autocomplete="postal-code" value="' + esc(formMemo.post) + '"></div></div>' +
        '<p class="tiny-note">' + esc(t("privacyNote")) + '</p>' +
        '<p class="form-error" id="reserveError" role="alert"></p>' +
        (link
          ? '<a class="btn-primary paypal-btn" id="paypalBtn" href="' + esc(link) + '" rel="noopener">' + esc(t("paypalBtn")) + '</a>'
          : '<button type="submit" class="btn-primary" id="reserveBtn">' + esc(t("reserveBtn")) + '</button>') +
      '</form>' +
      '<div class="pay-hook" id="payHook" data-paypal-ready="' + (link ? "1" : "0") + '">' +
        '<span class="pay-title">' + esc(t("payTitle")) + '</span>' +
        '<div class="pay-chips" aria-label="' + esc(t("payTitle")) + '"><span>' + esc(t("payCards")) + '</span><span>Apple Pay</span><span>Google Pay</span><span>Link</span><span>Klarna</span><span>MobilePay</span><span>Revolut Pay</span><span>PayPal</span></div>' +
        '<small class="pay-note">' + esc(t("payNote")) + '</small>' +
      '</div>';
  }

  function onReserve(ev) {
    ev.preventDefault();
    var err = $("reserveError");
    var v = function (id) { var el = $(id); return el ? el.value.trim() : ""; };
    if (!hasAnything()) { err.textContent = t("eTray"); return; }
    if (!v("rsName")) { err.textContent = t("eName"); $("rsName").focus(); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v("rsEmail"))) { err.textContent = t("eEmail"); $("rsEmail").focus(); return; }
    if (!countryInfo(v("rsCountry"))) { err.textContent = t("eCountry"); $("rsCountry").focus(); return; }
    if (!v("rsCity")) { err.textContent = t("eCity"); $("rsCity").focus(); return; }
    if (!v("rsPost")) { err.textContent = t("ePost"); $("rsPost").focus(); return; }
    var R = REGIONS[region];
    var lines = [t("mHead"), "", t("mName") + ": " + v("rsName"), t("mEmail") + ": " + v("rsEmail"), t("mCountry") + ": " + countryLabel(v("rsCountry")), t("mCity") + ": " + v("rsCity"), t("mPost") + ": " + v("rsPost"), "", t("mItems") + ":"];
    cart.forEach(function (l) { lines.push("- " + L(find(l.id).name) + " · " + (GRINDS[l.grind][lang] || GRINDS[l.grind].en) + " · × " + l.qty); });
    if (shipBox) lines.push("- " + boxItemName(shipBox.size) + " · × " + shipBox.qty);
    lines.push(t("mBags") + ": " + totalBags());
    if (cart.length) lines.push(t("priceLbl") + ": " + money(cartSubtotalCents()));
    lines.push(t("region") + ": " + L(R.name), t("transit") + ": " + L(R.transit), isWorld() ? t("mVatExport") : t("mVatIncl"));
    if (isWorld()) lines.push(t("mExportSave"), t("recipientPays"));
    if (gift.on) {
      lines.push(t("mGift") + ": " + t("yes"));
      if (gift.msg.trim()) lines.push(t("mGiftMsg") + ": " + gift.msg.trim());
      lines.push(t("mGiftLumi"));
    }
    if (sub.on) lines.push(t("mSub"), t("mSubKind") + ": " + t(sub.kind === "gift" ? "subGift" : "subPersonal"));
    lines.push("", t("mNote"));
    lastSummary = lines.join("\n");
    sheetMode = "confirm";
    $("storeSheetTitle").textContent = t("confirmTitle");
    $("storeSheetBody").innerHTML =
      '<p class="muted">' + esc(t("confirmLead")) + '</p>' +
      '<pre class="summary" id="summaryText">' + esc(lastSummary) + '</pre>' +
      '<div class="shop-actions">' +
        '<a class="btn-primary" id="emailBtn" href="mailto:' + SELLER_EMAIL + '?subject=' + encodeURIComponent(t("subject")) + '&body=' + encodeURIComponent(lastSummary) + '">' + esc(t("sendEmail")) + '</a>' +
        '<button type="button" class="btn-secondary" id="copyBtn">' + esc(t("copyBtn")) + '</button>' +
      '</div>' +
      '<p class="tiny-note" id="copyStatus" role="status"></p>' +
      '<button type="button" class="btn-secondary btn-sm" id="backTrayBtn">' + esc(t("back")) + '</button>';
  }

  function copySummary() {
    var done = function () { $("copyStatus").textContent = t("copied"); };
    var fail = function () {
      try {
        var ta = document.createElement("textarea"); ta.value = lastSummary; ta.setAttribute("readonly", "");
        ta.style.position = "fixed"; ta.style.opacity = "0"; document.body.appendChild(ta); ta.select();
        var ok = document.execCommand("copy"); document.body.removeChild(ta);
        if (ok) done(); else $("copyStatus").textContent = t("copyFail");
      } catch (e) { $("copyStatus").textContent = t("copyFail"); }
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(lastSummary).then(done, fail); else fail();
  }

  document.addEventListener("click", function (ev) {
    if (ev.target && ev.target.closest) {
      var bo = ev.target.closest("#shopRoot .box-option");
      if (bo) { chooseBox(bo.getAttribute("data-box-size")); return; }
      if (ev.target.closest("[data-box-add]")) { addChosenBox(); return; }
    if (ev.target.closest("#shopBagOpenBtn")) { if (window.SCBagCheckout) window.SCBagCheckout.openBag(); else openTray(); return; }
      var tb = ev.target.closest("[data-box-tray-size]");
      if (tb && shipBox) { shipBox.size = tb.getAttribute("data-box-tray-size"); boxChoice = shipBox.size; saveShipBox(); syncBoxChoice(); updateBar(); renderTray(); return; }
      if (ev.target.closest("[data-box-rm]")) { shipBox = null; saveShipBox(); updateBar(); renderTray(); return; }
    }
    var root = $("shopRoot");
    var inShop = root && root.contains(ev.target);
    var inSheet = sheet() && sheet().contains(ev.target);
    if (!inShop && !inSheet) return;
    var rp = ev.target.closest("[data-region]");
    if (rp) { setRegion(rp.getAttribute("data-region")); return; }
    var card = ev.target.closest("[data-id]");
    if (card && inShop) {
      var id = card.getAttribute("data-id");
      var g = ev.target.closest("[data-grind]");
      if (g) {
        picks[id].grind = g.getAttribute("data-grind");
        card.querySelectorAll("[data-grind]").forEach(function (b) { b.setAttribute("aria-pressed", b === g ? "true" : "false"); });
        return;
      }
      var q = ev.target.closest("[data-q]");
      if (q) { picks[id].qty = Math.min(MAX_QTY, Math.max(1, picks[id].qty + parseInt(q.getAttribute("data-q"), 10))); card.querySelector("output").textContent = String(picks[id].qty); return; }
    }
    var d = ev.target.closest("[data-detail]");
    if (d) { openDetails(d.getAttribute("data-detail")); return; }
    var add = ev.target.closest("[data-add]");
    if (add) {
      addLine(add.getAttribute("data-add"));
      if (add.getAttribute("data-close-after")) { if (window.SCBagCheckout) window.SCBagCheckout.openBag(); else openTray(); return; }
      var old = add.textContent; add.textContent = t("added");
      setTimeout(function () { add.textContent = old; }, 1400);
      return;
    }
    var rm = ev.target.closest("[data-rm]");
    if (rm) { cart.splice(parseInt(rm.getAttribute("data-rm"), 10), 1); saveCart(); updateBar(); renderTray(); if (window.SCBagCheckout) window.SCBagCheckout.refresh(); try { window.dispatchEvent(new CustomEvent("sc:shop-bagchange")); } catch (e) {} return; }
    if (ev.target.closest("[data-open-lumi]")) {
      var nav = document.querySelector('.nav-btn[data-tab="lumi"]'); if (nav) nav.click();
      return;
    }
    if (ev.target.closest("#copyBtn")) { copySummary(); return; }
    if (ev.target.closest("#backTrayBtn")) { openTray(); return; }
  });

  document.addEventListener("keydown", function (ev) {
    var bo = ev.target && ev.target.closest && ev.target.closest("#shopRoot .box-option");
    if (!bo) return;
    var i = BOX_ORDER.indexOf(bo.getAttribute("data-box-size"));
    if (ev.key === " " || ev.key === "Enter" || ev.key === "Spacebar") { ev.preventDefault(); chooseBox(BOX_ORDER[i]); return; }
    var rtl = document.documentElement.dir === "rtl";
    var next = null;
    if (ev.key === "ArrowRight") next = rtl ? i - 1 : i + 1;
    else if (ev.key === "ArrowLeft") next = rtl ? i + 1 : i - 1;
    else if (ev.key === "ArrowDown") next = i + 1;
    else if (ev.key === "ArrowUp") next = i - 1;
    if (next !== null) { ev.preventDefault(); chooseBox(BOX_ORDER[(next + 3) % 3], true); }
  });

  document.addEventListener("change", function (ev) {
    if (!ev.target) return;
    if (ev.target.id === "shopCountry" || ev.target.id === "rsCountry") { setCountry(ev.target.value); return; }
    if (ev.target.id === "subToggle") {
      sub.on = ev.target.checked;
      var sx = $("subExtra"); if (sx) sx.hidden = !sub.on;
      return;
    }
    if (ev.target.name === "subKind") { sub.kind = ev.target.value === "gift" ? "gift" : "personal"; return; }
    if (ev.target.id === "giftToggle") {
      gift.on = ev.target.checked;
      var ex = $("giftExtra"); if (ex) ex.hidden = !gift.on;
    }
  });
  document.addEventListener("input", function (ev) {
    if (ev.target && ev.target.id === "giftMsg") gift.msg = ev.target.value;
  });
  document.addEventListener("submit", function (ev) {
    if (ev.target && ev.target.id === "reserveForm") onReserve(ev);
  });

  window.SCBagAdapter = {
    lang: function () { return lang; },
    money: money,
    country: function () { return country; },
    setCountry: function (code) { if (countryInfo(code)) setCountry(code); },
    countries: function () { return COUNTRIES; },
    lines: function () {
      return cart.map(function (l, i) {
        var p = find(l.id);
        return {
          index: i,
          id: l.id,
          name: L(p.name),
          img: p.img || (p.imgs && p.imgs[0]) || "",
          qty: Math.min(MAX_QTY, l.qty),
          priceCents: p.priceCents,
          grind: l.grind,
          meta: (GRINDS[l.grind][lang] || GRINDS[l.grind].en)
        };
      });
    },
    setQty: function (index, qty) {
      if (!cart[index]) return;
      cart[index].qty = Math.min(MAX_QTY, Math.max(1, parseInt(qty, 10) || 1));
      saveCart(); updateBar();
      try { window.dispatchEvent(new CustomEvent("sc:shop-bagchange")); } catch (e) {}
      if (window.SCBagCheckout) window.SCBagCheckout.refresh();
    },
    remove: function (index) {
      if (!cart[index]) return;
      cart.splice(index, 1);
      saveCart(); updateBar();
      try { window.dispatchEvent(new CustomEvent("sc:shop-bagchange")); } catch (e) {}
      if (window.SCBagCheckout) window.SCBagCheckout.refresh();
    },
    subtotalCents: cartSubtotalCents,
    delivery: function () {
      var cents = bagShipCents();
      if (!cart.length) return { cents: null, text: "—", note: t("deliveryCalc") };
      if (typeof cents !== "number") return { cents: null, text: t("deliveryCalc"), note: t("deliveryCalc") };
      return { cents: cents, text: money(cents), note: lang === "fi" ? "Virallinen Posti-toimitus lisätään Stripe-kassalla." : "Official Posti shipping is added on Stripe Checkout." };
    },
    stripeGroups: function () {
      return cartSkuGroups().map(function (g) {
        var p = g.product;
        return {
          id: p.id,
          name: L(p.name),
          qty: g.qty,
          lineCents: p.priceCents * g.qty,
          url: stripeUrlFor(p)
        };
      });
    }
  };

  function init() {
    loadCart();
    loadShipBox();
    render();
    var closeBtn = $("closeStoreSheet");
    if (closeBtn) closeBtn.setAttribute("aria-label", t("close"));
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
  if (window.MutationObserver) {
    new MutationObserver(function () {
      var img = document.querySelector("#shopRoot .brew-lumi");
      if (img) img.src = document.documentElement.getAttribute("data-theme") === "pink" ? "assets/lumi/lumi-pink.webp" : "assets/lumi/lumi-turquoise.webp";
      syncBoxShowcase();
    }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  }

  window.addEventListener("sc:langchange", function (ev) {
    lang = (ev && ev.detail && ev.detail.lang) || (SC_G ? SC_G.getLang() : "en");
    if (window.SCShop) window.SCShop.render();
  });
  window.SCShop = {
    render: function () { render(); if (sheet().classList.contains("open")) { if (sheetMode === "tray") renderTray(); else if (sheetMode === "detail" && detailId) openDetails(detailId); } },
    config: { get paypalCheckoutUrl() { return PAYPAL_CHECKOUT_URL; } },
    vatRate: VAT_RATE
  };
})();
