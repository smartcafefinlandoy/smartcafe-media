/* Smart Café Store — pre-order reservations on static hosting. No external calls. */
(function () {
  "use strict";

  /* Payment configuration hook.
     When the live PayPal Business checkout link is ready, set PAYPAL_CHECKOUT_URL
     (one link for the cart) and/or a per-product link in PAYPAL_SKU_LINKS.
     The primary button then becomes a live PayPal checkout button. */
  var PAYPAL_CHECKOUT_URL = "";
  var PAYPAL_SKU_LINKS = {
    "metallic-duo-edition-250g": "",
    "nordic-turquoise-250g": "",
    "sakura-pink-250g": "",
    "lumi-duo-reserve-500g": "",
    "office-blend-1kg": "",
    "nordic-trio-discovery-box": ""
  };

  var VAT_RATE = 13.5; /* Finnish packaged-coffee VAT, included in prices */
  var SELLER_EMAIL = "info@smartcafe.fi";
  var CART_KEY = "sc-store-preorder";
  var BOX_KEY = "sc-store-ship-box";
  var BOX_SIZES = {
    S: { label: "boxSizeS", dim: "220 × 160 × 90 mm" },
    M: { label: "boxSizeM", dim: "310 × 230 × 125 mm" },
    L: { label: "boxSizeL", dim: "420 × 320 × 240 mm" }
  };
  var BOX_ORDER = ["S", "M", "L"];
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
  function postiShipCents(reg, size) {
    var r = POSTI_RATES[reg || region] || POSTI_RATES.fi;
    var sz = size || "S";
    return r[sz] || r.S;
  }
  /* Each SKU's live region-locked Stripe Payment Link charges the Posti rate of the
     box matched to that product size (sku.defaultBox). The bag always follows it. */
  var SKU_DEFAULT_BOX = {
    "metallic-duo-edition-250g": "S",
    "nordic-turquoise-250g": "S",
    "sakura-pink-250g": "S",
    "lumi-duo-reserve-500g": "M",
    "nordic-trio-discovery-box": "M",
    "office-blend-1kg": "L"
  };
  function skuDefaultBox(id) { return SKU_DEFAULT_BOX[id] || "S"; }
  function bagShipGroups() { return cartSkuGroups(); }
  /* One-payment basket, delivery rule (a): ONE parcel per order, charged at the
     LARGEST box size in the basket, using the existing Posti S / M / L rates. */
  function bagParcelBox() {
    var rank = { S: 1, M: 2, L: 3 };
    var box = "S";
    bagShipGroups().forEach(function (g) { var b = skuDefaultBox(g.id); if (rank[b] > rank[box]) box = b; });
    return box;
  }
  function bagShipCents() {
    return postiShipCents(region, bagParcelBox());
  }
  function bagShipSizeLabel() {
    return bagParcelBox();
  }
  function stripeUrlFor(p, reg) {
    var map = p && POSTI_STRIPE_URLS[p.id];
    if (map) return map[reg || region] || map.fi || p.stripeUrl;
    return p ? p.stripeUrl : "";
  }
  var boxChoice = "M";
  var shipBox = null;
  var REGION_KEY = "sc-store-region";
  var COUNTRY_KEY = "sc-store-country";
  var MAX_QTY = 10;

  var IMG = {
    duo: "assets/bag-metallic-duo-edition-250g.webp",
    turq: "assets/bag-metallic-turquoise-250g.webp",
    pink: "assets/bag-metallic-pink-250g.webp",
    duo500: "assets/bag-metallic-duo-500g.webp",
    office: "assets/bag-office-blend-1kg.webp"
  };

  var BUNDLE = {
    id: "nordic-trio-discovery-box", priceCents: 3490, stripeUrl: "https://buy.stripe.com/dRmdR8dkJe4f3yX7A35sA0m",
    bundle: true,
    accent: "duo",
    imgs: [IMG.turq, IMG.duo, IMG.pink],
    img: IMG.duo,
    name: { en: "Nordic Trio Discovery Box — 3 × 250 g", fi: "Nordic Trio Discovery Box — 3 × 250 g" },
    badge: { en: "Featured bundle · Gift set", fi: "Suositeltu paketti · Lahjasetti" },
    contents: {
      en: ["Metallic Duo Edition · 250 g", "Nordic Turquoise · 250 g", "Sakura Pink · 250 g", "Medium box 310×230×125 mm"],
      fi: ["Metallic Duo Edition · 250 g", "Nordic Turquoise · 250 g", "Sakura Pink · 250 g", "Keskikokoinen laatikko 310×230×125 mm"]
    },
    weight: { en: "3 × 250 g (net weight confirmed on final labels)", fi: "3 × 250 g (nettopaino vahvistetaan lopullisissa etiketeissä)" },
    desc: {
      en: "Discover all three 250 g editions in one gift: Metallic Duo Edition, Nordic Turquoise and Sakura Pink. Three 100% matte charcoal-black pouches, packed in our matte-black Medium shipping box (310×230×125 mm).",
      fi: "Tutustu kaikkiin kolmeen 250 g:n erään yhdessä lahjassa: Metallic Duo Edition, Nordic Turquoise ja Sakura Pink. Kolme 100 % mattamustaa pussia pakattuna mattamustaan keskikokoiseen lähetyslaatikkoomme (310×230×125 mm)."
    }
  };

  var PRODUCTS = [
    {
      id: "metallic-duo-edition-250g", priceCents: 1390, stripeUrl: "https://buy.stripe.com/00w7sKcgFgcnd9xcUn5sA06", accent: "duo", img: IMG.duo,
      name: { en: "Metallic Duo Edition — 250 g", fi: "Metallic Duo Edition — 250 g" },
      badge: { en: "Flagship · 250 g", fi: "Lippulaiva · 250 g" },
      alt: { en: "Matte charcoal-black metallic coffee pouch, Metallic Duo Edition 250 g", fi: "Mattamusta metallinhohtoinen kahvipussi, Metallic Duo Edition 250 g" },
      weight: { en: "250 g (net weight confirmed on final label)", fi: "250 g (nettopaino vahvistetaan lopullisessa etiketissä)" },
      desc: {
        en: "Smart Café’s official flagship 100% Arabica roast in our signature Metallic Duo Edition packaging. Available as whole beans or filter grind.",
        fi: "Smart Cafén virallinen 100 % Arabica -lippulaivapaahto tunnusomaisessa Metallic Duo Edition -pakkauksessa. Saatavana kokonaisina papuina tai suodatinjauhatuksena."
      }
    },
    {
      id: "nordic-turquoise-250g", priceCents: 1290, stripeUrl: "https://buy.stripe.com/bJe8wO4Od5xJedB2fJ5sA0a", accent: "turq", img: IMG.turq,
      name: { en: "Nordic Turquoise — 250 g", fi: "Nordic Turquoise — 250 g" },
      badge: { en: "Signature · 250 g", fi: "Tunnusomainen · 250 g" },
      alt: { en: "Matte charcoal-black metallic coffee pouch with Nordic Turquoise foil accents", fi: "Mattamusta metallinhohtoinen kahvipussi, jossa Nordic Turquoise -folioyksityiskohdat" },
      weight: { en: "250 g (net weight confirmed on final label)", fi: "250 g (nettopaino vahvistetaan lopullisessa etiketissä)" },
      desc: {
        en: "Smart Café's balanced everyday roast crafted for home brewers and coffee lovers. 100% Arabica, available as whole beans or filter grind. Matte charcoal-black metallic pouch with Nordic Turquoise foil accents.",
        fi: "Smart Cafén tasapainoinen päivittäinen paahto kotikahvin ystäville. 100 % Arabica, saatavana kokonaisina papuina tai suodatinjauhatuksena. Mattamusta metallinhohtoinen pussi, jossa Nordic Turquoise -folioyksityiskohdat."
      }
    },
    {
      id: "sakura-pink-250g", priceCents: 1290, stripeUrl: "https://buy.stripe.com/eVqbJ04Od2lxfhFaMf5sA0e", accent: "pink", img: IMG.pink,
      name: { en: "Sakura Pink — 250 g", fi: "Sakura Pink — 250 g" },
      badge: { en: "Gift edition · 250 g", fi: "Lahjaerä · 250 g" },
      alt: { en: "Matte charcoal-black metallic coffee pouch with Sakura Pink foil accents", fi: "Mattamusta metallinhohtoinen kahvipussi, jossa Sakura Pink -folioyksityiskohdat" },
      weight: { en: "250 g (net weight confirmed on final label)", fi: "250 g (nettopaino vahvistetaan lopullisessa etiketissä)" },
      desc: {
        en: "A soft, aromatic 100% Arabica edition designed for gifting and quiet Nordic coffee moments. Whole beans or filter grind. Matte charcoal-black metallic pouch with Sakura Pink foil accents.",
        fi: "Pehmeä ja aromaattinen 100 % Arabica -erä lahjaksi ja rauhallisiin kahvihetkiin. Kokonaiset pavut tai suodatinjauhatus. Mattamusta metallinhohtoinen pussi, jossa Sakura Pink -folioyksityiskohdat."
      }
    },
    {
      id: "lumi-duo-reserve-500g", priceCents: 1490, stripeUrl: "https://buy.stripe.com/14A5kC1C1gcn8ThaMf5sA0i", accent: "duo", img: IMG.duo500, portrait: true,
      name: { en: "Lumi Duo Reserve — 500 g", fi: "Lumi Duo Reserve — 500 g" },
      badge: { en: "Home & Gifts · 500 g", fi: "Koti & Lahjat · 500 g" },
      alt: { en: "Matte charcoal-black Metallic Duo Edition coffee pouch, 500 g", fi: "Mattamusta Metallic Duo Edition -kahvipussi, 500 g" },
      weight: { en: "500 g (net weight confirmed on final label)", fi: "500 g (nettopaino vahvistetaan lopullisessa etiketissä)" },
      desc: {
        en: "A larger 500 g coffee bag built for households, weekend hosting, and memorable gifts. 100% Arabica, whole beans or filter grind.",
        fi: "Suurempi 500 g kahvipakkaus kotiin, vieraille ja lahjaksi. 100 % Arabica, kokonaiset pavut tai suodatinjauhatus."
      }
    },
    {
      id: "office-blend-1kg", priceCents: 3490, stripeUrl: "https://buy.stripe.com/dRmcN4dkJ5xJedB4nR5sA0q", accent: "duo", img: IMG.office, portrait: true,
      name: { en: "Office Blend — 1 kg", fi: "Office Blend — 1 kg" },
      badge: { en: "Offices & B2B · 1 kg", fi: "Toimistot & B2B · 1 kg" },
      alt: { en: "Matte charcoal-black Metallic Duo Edition coffee pouch, Office Blend 1 kg", fi: "Mattamusta Metallic Duo Edition -kahvipussi, Office Blend 1 kg" },
      weight: { en: "1 kg (1 000 g · net weight confirmed on final label)", fi: "1 kg (1 000 g · nettopaino vahvistetaan lopullisessa etiketissä)" },
      desc: {
        en: "1 kg roasted coffee crafted for workplaces, studios, and partner lounges. Available as whole beans or filter grind. For office inquiries, email info@smartcafe.fi.",
        fi: "1 kg kahvipakkaus työpaikoille, studioille ja kumppanitiloihin. Saatavana papuina tai suodatinjauhatuksena. Toimistotiedustelut: info@smartcafe.fi."
      }
    }
  ];

  var ALL = [BUNDLE].concat(PRODUCTS);

  var GRINDS = {
    beans: { en: "Whole Bean", fi: "Kokopapu" },
    filter: { en: "Filter Ground", fi: "Suodatinjauhatus" }
  };

  var REGIONS = ["fi", "baltics", "eu1", "eu2"];

  /* Official Posti Parcel EU delivery zones (all 27 EU member states, VAT-inclusive). */
  var COUNTRIES = [
    { code: "fi", zone: "fi", en: "Finland", fi: "Suomi" },
    { code: "ee", zone: "baltics", en: "Estonia", fi: "Viro" },
    { code: "lv", zone: "baltics", en: "Latvia", fi: "Latvia" },
    { code: "lt", zone: "baltics", en: "Lithuania", fi: "Liettua" },
    { code: "se", zone: "eu1", en: "Sweden", fi: "Ruotsi" },
    { code: "dk", zone: "eu1", en: "Denmark", fi: "Tanska" },
    { code: "de", zone: "eu1", en: "Germany", fi: "Saksa" },
    { code: "nl", zone: "eu1", en: "Netherlands", fi: "Alankomaat" },
    { code: "be", zone: "eu1", en: "Belgium", fi: "Belgia" },
    { code: "lu", zone: "eu1", en: "Luxembourg", fi: "Luxemburg" },
    { code: "at", zone: "eu1", en: "Austria", fi: "Itävalta" },
    { code: "pl", zone: "eu1", en: "Poland", fi: "Puola" },
    { code: "cz", zone: "eu1", en: "Czechia", fi: "Tšekki" },
    { code: "sk", zone: "eu1", en: "Slovakia", fi: "Slovakia" },
    { code: "fr", zone: "eu1", en: "France", fi: "Ranska" },
    { code: "es", zone: "eu2", en: "Spain", fi: "Espanja" },
    { code: "pt", zone: "eu2", en: "Portugal", fi: "Portugali" },
    { code: "it", zone: "eu2", en: "Italy", fi: "Italia" },
    { code: "ie", zone: "eu2", en: "Ireland", fi: "Irlanti" },
    { code: "gr", zone: "eu2", en: "Greece", fi: "Kreikka" },
    { code: "cy", zone: "eu2", en: "Cyprus", fi: "Kypros" },
    { code: "mt", zone: "eu2", en: "Malta", fi: "Malta" },
    { code: "hr", zone: "eu2", en: "Croatia", fi: "Kroatia" },
    { code: "si", zone: "eu2", en: "Slovenia", fi: "Slovenia" },
    { code: "hu", zone: "eu2", en: "Hungary", fi: "Unkari" },
    { code: "ro", zone: "eu2", en: "Romania", fi: "Romania" },
    { code: "bg", zone: "eu2", en: "Bulgaria", fi: "Bulgaria" }
  ];
  function countryInfo(code) { for (var i = 0; i < COUNTRIES.length; i++) if (COUNTRIES[i].code === code) return COUNTRIES[i]; return null; }
  function countryLabel(code) { var c = countryInfo(code); return c ? (c[lang] || c.en) : ""; }
  function zoneOf(code) { var c = countryInfo(code); return c ? c.zone : ""; }
  function defaultCountryFor(reg) { return reg === "fi" ? "fi" : reg === "baltics" ? "ee" : reg === "eu1" ? "se" : "es"; }
  function saveCountry() { try { localStorage.setItem(COUNTRY_KEY, country); } catch (e) {} }
  function renderCountrySelect() {
    var sel = $("fCountry");
    if (!sel) return;
    sel.innerHTML = '<option value="">' + esc(t("chooseCountry")) + '</option>' + COUNTRIES.map(function (c) {
      return '<option value="' + c.code + '">' + esc((c[lang] || c.en)) + '</option>';
    }).join("");
    sel.value = countryInfo(country) ? country : "";
  }
  function setRegionValue(reg) {
    region = REGIONS.indexOf(reg) >= 0 ? reg : "fi";
    try { localStorage.setItem(REGION_KEY, region); } catch (e) {}
    try { window.dispatchEvent(new CustomEvent("sc:store-region-change", { detail: { region: region } })); } catch (e) {}
  }

  var T = {
    en: {
      title: "Smart Café Store · Coffee bags · Smart Café Finland Oy",
      skip: "Skip to content", backHome: "smartcafe.fi", askLumi: "Kysy Lumilta", askLumi: "Ask Lumi", cartLabel: "Bag",
      eyebrow: "Smart Café Coffee Bags · From Finland to the world",
      heroTitle: "Five coffee bags. Three sizes. One 100% Arabica coffee.",
      heroLead: "100% matte charcoal-black pouches in 250 g, 500 g and 1 kg. Choose whole bean or filter ground and buy your bags securely with Stripe — for Finland, the Nordics & EU, and worldwide.",
      heroNote: "Prices are shown in euros. Prices for Finland and the EU include 13.5% Finnish VAT (ALV 13,5 %).",
      productsTitle: "Coffee bags",
      vat: "incl. 13.5% Finnish VAT (ALV 13,5 %)",
      vatWorld: "Finnish VAT 13.5% applies to Finland & EU orders",
      grind: "Grind", qty: "Quantity", dec: "Decrease quantity", inc: "Increase quantity",
      add: "Add to bag", added: "Added ✓", addBundle: "Add Discovery Box",
      specs: "Product details, ingredients & allergens",
      sDesc: "Description", sIng: "Ingredients", sAll: "Allergens", sWeight: "Net weight", sStore: "Storage", sRoast: "Roast & origin", sContents: "Contents",
      vIng: "100% roasted Arabica coffee",
      vAll: "None — naturally free of major allergens. Exact allergen statement confirmed on the final approved label.",
      vStore: "Store in a cool, dry place away from direct light. Keep sealed after opening. Best before printed on bag.",
      vRoast: "Roast level & exact origin profile confirmed on the final approved product label before launch.",
      brewEyebrow: "Scan & Brew with Live Lumi",
      brewTitle: "Every box opens a face-to-face moment with Lumi",
      brewText: "Scan the code on your Smart Café box with your phone camera and Lumi greets you face to face on smartcafe.fi, guiding you step by step to brew your coffee — a hot paper cup or an iced clear cup.",
      brewHot: "Hot · paper cup", brewIced: "Iced · clear cup", brewLang: "English & Finnish",
      shipTitle: "Posti shipping region", regionFi: "Finland", regionBaltics: "Baltics (EE/LV/LT)", regionEu1: "EU Zone 1", regionEu2: "EU Zone 2",
      noteFi: "Official Posti Parcel delivery in Finland (1–3 business days): S €8.90 · M €10.90 · L €16.90 (VAT incl.). Added and paid directly inside Stripe Checkout.",
      noteBaltics: "Official Posti Parcel delivery to Estonia, Latvia & Lithuania (2–5 business days): S €12.90 · M €15.90 · L €18.90 (VAT incl.). Added and paid directly inside Stripe Checkout.",
      noteEu1: "Official Posti Parcel delivery to EU Zone 1 (SE, DK, DE, NL, BE, LU, AT, PL, CZ, SK, FR · 3–6 business days): S €21.90 · M €22.90 · L €31.90 (VAT incl.). Added and paid directly inside Stripe Checkout.",
      noteEu2: "Official Posti Parcel delivery to EU Zone 2 (ES, PT, IT, IE, GR, CY, MT, HR, SI, HU, RO, BG · 4–8 business days): S €25.90 · M €26.90 · L €39.90 (VAT incl.). Added and paid directly inside Stripe Checkout.",
      vatFi: "Prices and Posti shipping include VAT (coffee ALV 13.5%).",
      vatEu: "EU orders and Posti shipping include VAT (coffee ALV 13.5%).",
      vatWorldNote: "Official Posti Parcel delivery across all 27 EU member states.",
      transitFi: "Finland · Posti 1–3 days", transitBaltics: "Baltics · Posti 2–5 days", transitEu1: "EU Zone 1 · Posti 3–6 days", transitEu2: "EU Zone 2 · Posti 4–8 days",
      boxTitle: "Our 3 shipping box sizes",
      boxS: "Small S: 220×160×90 mm", boxSCap: "for 1–2 × 250 g",
      boxM: "Medium M: 310×230×125 mm", boxMCap: "for 4–6 × 250 g or 2 × 500 g",
      boxL: "Large L / B2B: 420×320×240 mm", boxLCap: "for 10–12 × 250 g or 6 × 1 kg",
      boxPick: "Your shipping box is matched automatically to your coffee size and charged at Stripe Checkout.",
      boxSizeS: "Small (S)", boxSizeM: "Medium (M)", boxSizeL: "Large (L / B2B)",
      boxGroup: "Choose shipping box size", boxSelected: "Selected", boxTap: "Tap to choose",
      boxItem: "Matte-Black Shipping Box", boxLine: "Shipping box", boxChange: "Change box size", boxRemove: "Remove",
      boxPrice: "Official Posti shipping included at Stripe Checkout",
      boxAlt: "Smart Café matte-black shipping boxes in three sizes: Small S, Medium M and Large L / B2B",
      trayTitle: "Your bag", empty: "Nothing yet. Choose a coffee bag or the Discovery Box above.", remove: "Remove", clearBag: "Clear bag", closeBag: "Close bag", bagQty: "Quantity in bag",
      bItems: "Items", bBags: "Coffee bags", bPrice: "Price", bVatRate: "VAT rate", bVat: "VAT", bRegion: "Shipping region", bShipping: "Posti shipping", bTotal: "Total",
      tbd: "Confirmed with the pre-order", vatIncludedTbd: "13.5% included in the confirmed price", vatWorldTbd: "Confirmed with the pre-order (destination rules apply)",
      giftTitle: "Gift from Finland", giftSub: "Mark this bag as a gift sent from Finland",
      giftMsgLabel: "Gift message (optional)",
      lumiGreet: "Lumi’s greeting: “Terveisiä Suomesta! A warm coffee gift from Finland, with love from Lumi.”",
      formTitle: "Questions about your order",
      formLead: "You can pay securely with Stripe from your bag. If you prefer to ask us first, send your details by email to info@smartcafe.fi or WhatsApp +358 41 312 7330.",
      fName: "Name", fEmail: "Email", fCountry: "Country", fCity: "Delivery city", fPost: "Postal code",
      privacyNote: "Your details are used only to answer your order question. Payment is completed on Stripe Checkout.",
      reserveBtn: "Send order question", paypalBtn: "Pay with PayPal",
      eName: "Please enter your name.", eEmail: "Please enter a valid email address.", eCountry: "Please choose the delivery country.", eCity: "Please enter your delivery city.",
      ePost: "Please enter your postal code.", ePostFi: "Please enter a 5-digit Finnish postal code.", eTray: "Please add at least one coffee bag or the Discovery Box to your bag.",
      confirmTitle: "Your order question summary",
      confirmLead: "This email question does not place an order and does not charge you. To buy, use Pay with Stripe in your bag. Send the summary by email, or copy it and send it later.",
      sendEmail: "Send by email", copyBtn: "Copy order question", copied: "Summary copied.", copyFail: "Copying failed — please select the summary text and copy it manually.",
      subject: "Order question · Smart Café coffee bags",
      mHead: "Order question — Smart Café Finland Oy", mName: "Name", mEmail: "Email", mCountry: "Country", mCity: "Delivery city", mPost: "Postal code",
      mRegion: "Shipping region", mTransit: "Estimated transit",
      mItems: "Items", mBags: "Coffee bags total", mPrice: "Price",
      mVatIncl: "VAT: incl. 13.5% Finnish VAT (ALV 13,5 %)", mVatWorld: "VAT: 0% Finnish VAT · Tax-free export outside the EU. Destination customs duties and import VAT may apply.",
      mGift: "Gift from Finland: yes", mGiftMsg: "Gift message",
      mNote: "This is an order question, not a payment. Nothing has been charged by this email.",
      payTitle: "Payment methods", payLead: "Pay securely with Stripe checkout. These payment methods are available:", payFiTitle: "Finland & Nordics", payWorldTitle: "Worldwide", payPaytrailDesc: "Finnish online banks, MobilePay, Apple Pay, Visa and Mastercard", payWalkupName: "Walk-up contactless", payWalkupDesc: "Apple Pay, MobilePay and contactless cards at our kiosks", payStripeDesc: "Global Visa and Mastercard, Apple Pay and Google Pay", payPaypalDesc: "International checkout", payPending: "Checkout activation pending", payCards: "Cards (Visa & Mastercard)", payPaypal: "Opens as soon as PayPal Business checkout verification is complete", payNext: "Checkout activation pending",
      payNote: "Payment is completed securely on Stripe Checkout.",
      legalTitle: "Seller information & consumer rights", sellerTitle: "Seller", bid: "Business ID", finland: "Finland",
      wdTitle: "14-day right of withdrawal",
      wdText: "Consumers have a 14-day right of withdrawal from receiving the goods. For hygiene reasons, the right of withdrawal does not apply to sealed coffee bags that have been unsealed after delivery. This does not affect your rights if goods are faulty or damaged.",
      wdLink: "Withdrawal request", wdSubject: "Withdrawal request",
      privTitle: "Privacy",
      privText: "The details you enter (name, email, country, delivery city and postal code) are used only to answer your order question. This page does not send your details to any server; the summary is created in your browser and sent only if you choose to email it. Payment details are entered on Stripe Checkout.",
      privLink: "Privacy Policy on smartcafe.fi",
      countryFi: "Finland",
      courierLabel: "Tracked door-to-door from Helsinki:",
      vatChipStd: "13.5% Finnish VAT (ALV 13,5 %)",
      vatExport: "0% Finnish VAT · Tax-Free Export",
      vatExportNote: "0% Finnish VAT (tax-free export outside the EU). Any local import duties or taxes are handled at destination.",
      heroNoteWorld: "Prices are shown in euros. 0% Finnish VAT (tax-free export outside the EU). Any local import duties or taxes are handled at destination.",
      bestWorld: "Best Value Worldwide",
      mVatExport: "VAT: 0% Finnish VAT · Tax-Free Export. Any local import duties or taxes are handled at destination.",
      exportSave: "Save ~11.9% with 0% Finnish VAT (tax-free export outside the EU)",
      recipientPays: "Recipient handles any local import duties or taxes at destination",
      mExportSave: "Export saving: Save ~11.9% with 0% Finnish VAT (tax-free export outside the EU)",
      mRecipient: "Recipient handles any local import duties or taxes at destination",
      subTitle: "Join monthly coffee subscription & gift-subscription waitlist",
      subSub: "Optional — we let you know by email when monthly deliveries open",
      subKindLabel: "Which monthly option interests you?",
      subPersonal: "Personal monthly delivery",
      subGift: "Monthly gift subscription",
      mSub: "Monthly coffee subscription & gift-subscription waitlist: yes",
      mSubKind: "Waitlist preference",
      chooseCountry: "Choose delivery country",

      buyNow: "Buy Now",
      payStripe: "Pay with Stripe",
      stripeLive: "Stripe — Live now",
      packBack: "View back of package",
      packFront: "View front of package",
      packBackAria: "back of package",
      lineTotal: "Line total",
      subtotal: "Subtotal",
      checkoutShip: "Official Posti S / M / L shipping for your selected region is added and paid directly inside Stripe Checkout (VAT included).",
      checkoutQty: "Stripe Checkout lets you set the quantity from 1 to 20 for each coffee.",
      checkoutEmpty: "Add a coffee bag or the Discovery Box to pay with Stripe.",
      checkoutMulti: "Each coffee has its own Stripe Checkout. Open one checkout per coffee.",
      checkoutVatFi: "Prices include 13.5% Finnish VAT (ALV 13,5 %).",
      checkoutVatExport: "Orders delivered outside the EU are sold with 0% Finnish VAT (tax-free export). Any import VAT, duties or carrier fees in the destination country are paid by the recipient.",
      checkoutWithdraw: "Consumers have a 14-day right of withdrawal from receiving the goods. Sealed coffee bags that have been unsealed after delivery are excluded for hygiene reasons.",
      orderSuccess: "Thank you. If your Stripe payment was completed, your order confirmation is sent by Stripe.",
      backRoast: "Confirmed on final label",
      backNotes: "Confirmed on final label",
      backOrigin: "100% roasted Arabica coffee",
      bExportSave: "Export saving", bImport: "Import duties & taxes"
    },
    fi: {
      title: "Smart Café Kauppa · Kahvipussit · Smart Café Finland Oy",
      skip: "Siirry sisältöön", backHome: "smartcafe.fi", cartLabel: "Kassi",
      eyebrow: "Smart Café -kahvipussit · Suomesta maailmalle",
      heroTitle: "Viisi kahvipussia. Kolme kokoa. Yksi 100 % Arabica -kahvi.",
      heroLead: "100 % mattamustat pussit koossa 250 g, 500 g ja 1 kg. Valitse kokopapu tai suodatinjauhatus ja osta pussisi turvallisesti Stripellä — Suomeen, Pohjoismaihin ja EU:hun sekä maailmanlaajuisesti.",
      heroNote: "Hinnat näytetään euroina. Suomen ja EU:n hinnat sisältävät 13,5 %:n arvonlisäveron (ALV 13,5 %).",
      productsTitle: "Kahvipussit",
      vat: "sis. ALV 13,5 %",
      vatWorld: "Suomen ALV 13,5 % koskee Suomen ja EU:n tilauksia",
      grind: "Jauhatus", qty: "Määrä", dec: "Vähennä määrää", inc: "Lisää määrää",
      add: "Lisää kassiin", added: "Lisätty ✓", addBundle: "Lisää Discovery Box",
      specs: "Tuotetiedot, ainesosat ja allergeenit",
      sDesc: "Kuvaus", sIng: "Ainesosat", sAll: "Allergeenit", sWeight: "Nettopaino", sStore: "Säilytys", sRoast: "Paahto ja alkuperä", sContents: "Sisältö",
      vIng: "100 % paahdettu Arabica-kahvi",
      vAll: "Ei allergeeneja — luonnostaan allergeeniton. Lopullinen allergeenimerkintä vahvistetaan hyväksytyssä pakkausmerkinnässä.",
      vStore: "Säilytä kuivassa, viileässä ja valolta suojattuna. Sulje huolellisesti avaamisen jälkeen. Parasta ennen merkitty pussiin.",
      vRoast: "Paahtoaste ja tarkka alkuperäprofiili vahvistetaan lopullisessa hyväksytyssä tuotetietoselosteessa ennen myynnin avausta.",
      brewEyebrow: "Skannaa ja valmista Live Lumin kanssa",
      brewTitle: "Jokainen laatikko avaa kasvokkaisen hetken Lumin kanssa",
      brewText: "Skannaa Smart Café -laatikon koodi puhelimesi kameralla, niin Lumi tervehtii sinua kasvokkain smartcafe.fi-sivustolla ja opastaa kahvin valmistuksessa vaihe vaiheelta — kuumana paperikupissa tai jääkylmänä kirkkaassa kupissa.",
      brewHot: "Kuuma · paperikuppi", brewIced: "Jääkahvi · kirkas kuppi", brewLang: "Suomi & englanti",
      shipTitle: "Postin toimitusalue", regionFi: "Suomi", regionBaltics: "Baltia (EE/LV/LT)", regionEu1: "EU-vyöhyke 1", regionEu2: "EU-vyöhyke 2",
      noteFi: "Virallinen Postin pakettitoimitus Suomessa (1–3 arkipäivää): S 8,90 € · M 10,90 € · L 16,90 € (sis. ALV). Lisätään ja maksetaan suoraan Stripe-kassalla.",
      noteBaltics: "Virallinen Postin pakettitoimitus Viroon, Latviaan ja Liettuaan (2–5 arkipäivää): S 12,90 € · M 15,90 € · L 18,90 € (sis. ALV). Lisätään ja maksetaan suoraan Stripe-kassalla.",
      noteEu1: "Virallinen Postin pakettitoimitus EU-vyöhykkeelle 1 (SE, DK, DE, NL, BE, LU, AT, PL, CZ, SK, FR · 3–6 arkipäivää): S 21,90 € · M 22,90 € · L 31,90 € (sis. ALV). Lisätään ja maksetaan suoraan Stripe-kassalla.",
      noteEu2: "Virallinen Postin pakettitoimitus EU-vyöhykkeelle 2 (ES, PT, IT, IE, GR, CY, MT, HR, SI, HU, RO, BG · 4–8 arkipäivää): S 25,90 € · M 26,90 € · L 39,90 € (sis. ALV). Lisätään ja maksetaan suoraan Stripe-kassalla.",
      vatFi: "Hinnat ja Posti-toimitus sisältävät arvonlisäveron (kahvi ALV 13,5 %).",
      vatEu: "EU-tilaukset ja Posti-toimitus sisältävät arvonlisäveron (kahvi ALV 13,5 %).",
      vatWorldNote: "Virallinen Postin pakettitoimitus kaikkiin 27 EU-maahan.",
      transitFi: "Suomi · Posti 1–3 pv", transitBaltics: "Baltia · Posti 2–5 pv", transitEu1: "EU-vyöhyke 1 · Posti 3–6 pv", transitEu2: "EU-vyöhyke 2 · Posti 4–8 pv",
      boxTitle: "Kolme lähetyslaatikkokokoa",
      boxS: "Pieni S: 220×160×90 mm", boxSCap: "1–2 × 250 g",
      boxM: "Keskikoko M: 310×230×125 mm", boxMCap: "4–6 × 250 g tai 2 × 500 g",
      boxL: "Suuri L / B2B: 420×320×240 mm", boxLCap: "10–12 × 250 g tai 6 × 1 kg",
      boxPick: "Lähetyslaatikko valitaan automaattisesti kahvikoon mukaan ja maksetaan Stripe-kassalla.",
      boxSizeS: "Pieni (S)", boxSizeM: "Keskikoko (M)", boxSizeL: "Suuri (L / B2B)",
      boxGroup: "Valitse lähetyslaatikon koko", boxSelected: "Valittu", boxTap: "Napauta valitaksesi",
      boxItem: "Mattamusta lähetyslaatikko", boxLine: "Lähetyslaatikko", boxChange: "Vaihda laatikon koko", boxRemove: "Poista",
      boxPrice: "Virallinen Posti-toimitus sisältyy Stripe-kassalla",
      boxAlt: "Smart Cafén mattamustat lähetyslaatikot kolmessa koossa: pieni S, keskikoko M ja suuri L / B2B",
      trayTitle: "Kassisi", empty: "Ei vielä mitään. Valitse kahvipussi tai Discovery Box yllä.", remove: "Poista", clearBag: "Tyhjennä kassi", closeBag: "Sulje kassi", bagQty: "Määrä kassissa",
      bItems: "Tuotteita", bBags: "Kahvipusseja", bPrice: "Hinta", bVatRate: "ALV-kanta", bVat: "ALV", bRegion: "Toimitusalue", bShipping: "Posti-toimitus", bTotal: "Yhteensä",
      tbd: "Vahvistetaan ennakkotilauksen yhteydessä", vatIncludedTbd: "13,5 % sisältyy vahvistettavaan hintaan", vatWorldTbd: "Vahvistetaan ennakkotilauksen yhteydessä (kohdemaan säännöt)",
      giftTitle: "Lahja Suomesta", giftSub: "Merkitse tämä kassi Suomesta lähetettäväksi lahjaksi",
      giftMsgLabel: "Lahjaviesti (valinnainen)",
      lumiGreet: "Lumin tervehdys: ”Terveisiä Suomesta! Lämmin kahvilahja Suomesta, rakkaudella Lumilta.”",
      formTitle: "Kysyttävää tilauksesta",
      formLead: "Voit maksaa turvallisesti Stripellä kassistasi. Jos haluat ensin kysyä meiltä, lähetä tietosi sähköpostitse osoitteeseen info@smartcafe.fi tai WhatsAppilla numeroon +358 41 312 7330.",
      fName: "Nimi", fEmail: "Sähköposti", fCountry: "Maa", fCity: "Toimituskaupunki", fPost: "Postinumero",
      privacyNote: "Tietojasi käytetään vain tilauskysymykseesi vastaamiseen. Maksu tehdään Stripe-kassalla.",
      reserveBtn: "Lähetä tilauskysymys", paypalBtn: "Maksa PayPalilla",
      eName: "Anna nimesi.", eEmail: "Anna kelvollinen sähköpostiosoite.", eCountry: "Valitse toimitusmaa.", eCity: "Anna toimituskaupunki.",
      ePost: "Anna postinumero.", ePostFi: "Anna 5-numeroinen suomalainen postinumero.", eTray: "Lisää vähintään yksi kahvipussi tai Discovery Box kassiin.",
      confirmTitle: "Tilauskysymyksesi yhteenveto",
      confirmLead: "Tämä sähköpostikysymys ei tee tilausta eikä veloita sinua. Ostaaksesi käytä kassissa olevaa Maksa Stripella -painiketta. Lähetä yhteenveto sähköpostitse tai kopioi se ja lähetä myöhemmin.",
      sendEmail: "Lähetä sähköpostitse", copyBtn: "Kopioi tilauskysymys", copied: "Yhteenveto kopioitu.", copyFail: "Kopiointi epäonnistui — valitse yhteenvetoteksti ja kopioi se itse.",
      subject: "Tilauskysymys · Smart Café -kahvipussit",
      mHead: "Tilauskysymys — Smart Café Finland Oy", mName: "Nimi", mEmail: "Sähköposti", mCountry: "Maa", mCity: "Toimituskaupunki", mPost: "Postinumero",
      mRegion: "Toimitusalue", mTransit: "Arvioitu kuljetusaika",
      mItems: "Tuotteet", mBags: "Kahvipusseja yhteensä", mPrice: "Hinta",
      mVatIncl: "ALV: sis. ALV 13,5 %", mVatWorld: "ALV: ALV 0 % · Veroton vienti EU:n ulkopuolelle. Kohdemaan tullit ja tuonnin arvonlisävero voivat tulla maksettaviksi.",
      mGift: "Lahja Suomesta: kyllä", mGiftMsg: "Lahjaviesti",
      mNote: "Tämä on tilauskysymys, ei maksu. Tämä sähköposti ei ole veloittanut mitään.",
      payTitle: "Maksutavat", payLead: "Maksa turvallisesti Stripe-kassalla. Käytettävissä ovat nämä maksutavat:", payFiTitle: "Suomi ja Pohjoismaat", payWorldTitle: "Maailmanlaajuisesti", payPaytrailDesc: "Suomalaiset verkkomaksut, MobilePay, Apple Pay, Visa ja Mastercard", payWalkupName: "Lähimaksu kioskilla", payWalkupDesc: "Apple Pay, MobilePay ja lähimaksukortit kioskeillamme", payStripeDesc: "Kansainväliset Visa- ja Mastercard-kortit, Apple Pay ja Google Pay", payPaypalDesc: "Kansainvälinen verkkomaksu", payPending: "Kassan käyttöönotto kesken", payCards: "Kortit (Visa ja Mastercard)", payPaypal: "Avautuu heti, kun PayPal Business -kassan vahvistus on valmis", payNext: "Kassan käyttöönotto kesken",
      payNote: "Maksu viimeistellään turvallisesti Stripe-kassalla.",
      legalTitle: "Myyjän tiedot ja kuluttajan oikeudet", sellerTitle: "Myyjä", bid: "Y-tunnus", finland: "Suomi",
      wdTitle: "14 päivän peruuttamisoikeus",
      wdText: "Kuluttajalla on 14 päivän peruuttamisoikeus tavaran vastaanottamisesta. Hygieniasyistä peruuttamisoikeus ei koske sinetöityjä kahvipusseja, joiden sinetti on avattu toimituksen jälkeen. Tämä ei rajoita oikeuksiasi, jos tuote on virheellinen tai vaurioitunut.",
      wdLink: "Peruuttamispyyntö", wdSubject: "Peruuttamispyyntö",
      privTitle: "Tietosuoja",
      privText: "Antamiasi tietoja (nimi, sähköposti, maa, toimituskaupunki ja postinumero) käytetään vain tilauskysymykseesi vastaamiseen. Tämä sivu ei lähetä tietojasi millekään palvelimelle; yhteenveto luodaan selaimessasi ja lähetetään vain, jos päätät lähettää sen sähköpostitse. Maksutiedot annetaan Stripe-kassalla.",
      privLink: "Tietosuojaseloste smartcafe.fi-sivustolla",
      countryFi: "Suomi",
      courierLabel: "Seurattu toimitus ovelta ovelle Helsingistä:",
      vatChipStd: "ALV 13,5 %",
      vatExport: "ALV 0 % · Veroton vienti EU:n ulkopuolelle",
      vatExportNote: "Suomen ALV 0 % (veroton vienti EU:n ulkopuolelle). Mahdolliset paikalliset tullit tai verot hoidetaan kohdemaassa.",
      heroNoteWorld: "Hinnat näytetään euroina. Suomen ALV 0 % (veroton vienti EU:n ulkopuolelle). Mahdolliset paikalliset tullit tai verot hoidetaan kohdemaassa.",
      bestWorld: "Paras kansainvälinen valinta",
      mVatExport: "ALV: ALV 0 % · Veroton vienti EU:n ulkopuolelle. Mahdolliset paikalliset tullit tai verot hoidetaan kohdemaassa.",
      exportSave: "Säästä ~11,9 % verottomalla viennillä (Suomen ALV 0 % EU:n ulkopuolelle)",
      recipientPays: "Vastaanottaja vastaa mahdollisista paikallisista tulleista ja veroista kohdemaassa",
      mExportSave: "Vientisäästö: Säästä ~11,9 % verottomalla viennillä (Suomen ALV 0 % EU:n ulkopuolelle)",
      mRecipient: "Vastaanottaja vastaa mahdollisista paikallisista tulleista ja veroista kohdemaassa",
      subTitle: "Liity kuukausittaisen kahvitilauksen ja lahjatilauksen jonotuslistalle",
      subSub: "Valinnainen — ilmoitamme sähköpostitse, kun kuukausitoimitukset avautuvat",
      subKindLabel: "Mikä kuukausivaihtoehto kiinnostaa sinua?",
      subPersonal: "Henkilökohtainen kuukausitoimitus",
      subGift: "Kuukausittainen lahjatilaus",
      mSub: "Kuukausittaisen kahvitilauksen ja lahjatilauksen jonotuslista: kyllä",
      mSubKind: "Jonotuslistan toive",
      chooseCountry: "Valitse toimitusmaa",
      buyNow: "Osta nyt",
      payStripe: "Maksa Stripella",
      stripeLive: "Stripe — Käytössä nyt",
      packBack: "Näytä pakkauksen takapuoli",
      packFront: "Näytä pakkauksen etupuoli",
      packBackAria: "pakkauksen takapuoli",
      lineTotal: "Rivin summa",
      subtotal: "Välisumma",
      checkoutShip: "Valitsemasi alueen virallinen Postin S / M / L -toimitus lisätään ja maksetaan suoraan Stripe-kassalla (sis. ALV).",
      checkoutQty: "Stripe-kassalla voit valita kunkin kahvin määräksi 1–20.",
      checkoutEmpty: "Lisää kahvipussi tai Discovery Box, jotta voit maksaa Stripellä.",
      checkoutMulti: "Jokaisella kahvilla on oma Stripe-kassa. Avaa yksi kassa kutakin kahvia kohden.",
      checkoutVatFi: "Hinnat sisältävät 13,5 %:n arvonlisäveron (ALV 13,5 %).",
      checkoutVatExport: "EU:n ulkopuolelle toimitettavat tilaukset myydään Suomen ALV:llä 0 % (veroton vienti). Kohdemaan mahdolliset tuontiverot, tullit ja kuljetusyhtiön maksut maksaa vastaanottaja.",
      checkoutWithdraw: "Kuluttajalla on 14 päivän peruuttamisoikeus tavaran vastaanottamisesta. Hygieniasyistä peruuttamisoikeus ei koske sinetöityjä kahvipusseja, joiden sinetti on avattu toimituksen jälkeen.",
      orderSuccess: "Kiitos. Jos Stripe-maksusi valmistui, Stripe lähettää tilausvahvistuksen.",
      backRoast: "Vahvistetaan lopullisessa etiketissä",
      backNotes: "Vahvistetaan lopullisessa etiketissä",
      backOrigin: "100 % paahdettu Arabica-kahvi",
      bExportSave: "Vientisäästö", bImport: "Tullit ja verot"
    }
  };

  var lang = "en";
  var region = "fi";
  var cart = [];
  var picks = {};
  var gift = false;
  var sub = false;
  var country = "fi";
  var lastSummary = "";
  var lastData = null;

  function $(id) { return document.getElementById(id); }
  var SC_G = window.SC_I18N_GLOBAL;
  if (SC_G) SC_G.extendStoreI18n(T, GRINDS);
  function t(k) { return (T[lang] && T[lang][k]) || T.en[k] || k; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function product(id) { for (var i = 0; i < ALL.length; i++) if (ALL[i].id === id) return ALL[i]; return null; }
  function isWorld() { return region === "world"; }
  var BEST_WORLD = { "nordic-trio-discovery-box": 1, "lumi-duo-reserve-500g": 1, "office-blend-1kg": 1 };
  function cardVat() { return isWorld() ? t("vatExport") : t("vat"); }
  function bestPill(p) {
    if (!isWorld() || !BEST_WORLD[p.id]) return "";
    return '<span class="best-value">' + esc(t("bestWorld")) + '</span>';
  }
  function markBest(el, p) { el.classList.toggle("best-world", !!(isWorld() && BEST_WORLD[p.id])); }

  function readLang() {
    if (SC_G) return SC_G.getLang();
    var v = "";
    try { v = localStorage.getItem("sc-lang") || localStorage.getItem("smartcafe_lang") || ""; } catch (e) {}
    if (v === "fi" || v === "en") return v;
    return (navigator.language || "").toLowerCase().indexOf("fi") === 0 ? "fi" : "en";
  }
  function saveLang(v) { try { localStorage.setItem("sc-lang", v); localStorage.setItem("smartcafe_lang", v); } catch (e) {} }
  function loadCart() {
    try {
      var raw = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
      if (Array.isArray(raw)) cart = raw.filter(function (l) { return l && product(l.id) && GRINDS[l.grind] && l.qty > 0; })
        .map(function (l) { return { id: l.id, grind: l.grind, qty: Math.min(MAX_QTY, Math.max(1, parseInt(l.qty, 10) || 1)) }; });
    } catch (e) { cart = []; }
    try { var r = localStorage.getItem(REGION_KEY); if (REGIONS.indexOf(r) >= 0) region = r; } catch (e) {}
    var c = null;
    try { c = localStorage.getItem(COUNTRY_KEY); } catch (e) {}
    if (c && countryInfo(c) && zoneOf(c) === region) country = c;
    else country = defaultCountryFor(region);
  }
  function saveCart() { try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) {} }
  function loadShipBox() {
    /* Ignore (and clear) any stale showcase box choice saved by earlier visits:
       the showcase carousel is for browsing only and never changes Posti shipping. */
    shipBox = null;
    try { localStorage.removeItem(BOX_KEY); } catch (e) {}
  }
  function saveShipBox() { try { if (shipBox) localStorage.setItem(BOX_KEY, JSON.stringify(shipBox)); else localStorage.removeItem(BOX_KEY); } catch (e) {} }
  function boxSizeLabel(size) { return t(BOX_SIZES[size].label); }
  function boxItemName(size) { return t("boxItem") + " — " + boxSizeLabel(size) + " · " + BOX_SIZES[size].dim; }
  function hasAnything() { return cart.length > 0 || !!shipBox; }
  function syncBoxChoice() {
    var group = $("storeBoxPicker");
    if (group) group.setAttribute("aria-label", t("boxGroup"));
    document.querySelectorAll("#storeBoxPicker .box-option").forEach(function (el) {
      var sz = el.getAttribute("data-box-size");
      var on = sz === boxChoice;
      el.classList.toggle("is-selected", on);
      el.setAttribute("aria-checked", on ? "true" : "false");
      var pill = el.querySelector(".box-sel-pill"); if (pill) pill.hidden = !on;
      var hint = el.querySelector(".box-tap-hint"); if (hint) hint.hidden = on;
      var rateEl = el.querySelector(".box-opt-rate");
      if (!rateEl) {
        rateEl = document.createElement("span");
        rateEl.className = "box-opt-rate";
        var cap = el.querySelector(".box-opt-cap");
        if (cap && cap.parentNode) cap.insertAdjacentElement("afterend", rateEl);
        else el.appendChild(rateEl);
      }
      rateEl.textContent = "Posti " + money(postiShipCents(region, sz));
    });
    syncBoxStatus();
  }
  function chooseBox(size, focus) {
    if (!BOX_SIZES[size]) return;
    boxChoice = size;
    syncBoxChoice();
    renderTray();
    if (focus) { var el = document.querySelector('#storeBoxPicker .box-option[data-box-size="' + size + '"]'); if (el) el.focus(); }
  }
  function boxShowcaseStatusText() {
    var size = BOX_SIZES[boxChoice] ? boxChoice : "M";
    var fi = lang === "fi";
    var names = fi
      ? { S: "Pieni laatikko (S)", M: "Keskikokoinen laatikko (M)", L: "Suuri laatikko (L)" }
      : { S: "Small box (S)", M: "Medium box (M)", L: "Large box (L)" };
    var ships = fi
      ? { S: "250 g pusseille", M: "500 g & Nordic Trio", L: "1 kg / B2B" }
      : { S: "Ships 250 g pouches", M: "Ships 500 g & Nordic Trio", L: "Ships 1 kg / B2B" };
    var regions = fi
      ? { fi: "Suomi", baltics: "Baltia", eu1: "EU-vyöhyke 1", eu2: "EU-vyöhyke 2" }
      : { fi: "Finland", baltics: "Baltics", eu1: "EU Zone 1", eu2: "EU Zone 2" };
    var reg = regions[region] ? region : "fi";
    return names[size] + " · " + BOX_SIZES[size].dim + " · " + ships[size] + " · Posti " + regions[reg] + " " + money(postiShipCents(reg, size));
  }
  function syncBoxStatus() {
    var st = $("storeBoxStatus");
    if (st) st.textContent = boxShowcaseStatusText();
  }
  function renderTrayBox() {
    var host = $("trayShipBox");
    if (!host) return;
    if (!shipBox) { host.hidden = true; host.innerHTML = ""; return; }
    host.hidden = false;
    host.innerHTML = '<div class="tray-box-head"><span class="tray-box-kicker">' + esc(t("boxLine")) + '</span>' +
        '<button type="button" class="rm" data-box-rm="1">' + esc(t("boxRemove")) + '</button></div>' +
      '<b class="tray-box-name">' + esc(boxItemName(shipBox.size)) + '</b>' +
      '<small class="tray-box-meta">× ' + shipBox.qty + ' · ' + esc(t("boxPrice")) + '</small>' +
      '<div class="tray-box-change"><span class="tray-box-change-label" id="trayBoxChangeLabel">' + esc(t("boxChange")) + '</span>' +
        '<div class="tray-box-sizes" role="radiogroup" aria-labelledby="trayBoxChangeLabel">' +
          BOX_ORDER.map(function (s) {
            var on = shipBox.size === s;
            return '<button type="button" class="tray-box-size' + (on ? " is-selected" : "") + '" role="radio" aria-checked="' + (on ? "true" : "false") + '" data-box-tray-size="' + s + '">' + esc(boxSizeLabel(s)) + '</button>';
          }).join("") +
        '</div></div>';
  }

  function totalItems() { return cart.reduce(function (s, l) { return s + l.qty; }, 0); }
  function totalBags() { return cart.reduce(function (s, l) { return s + l.qty * (product(l.id).bundle ? 3 : 1); }, 0); }
  function regionName() { return t(region === "fi" ? "regionFi" : region === "baltics" ? "regionBaltics" : region === "eu1" ? "regionEu1" : "regionEu2"); }
  function transitText() { return t(region === "fi" ? "transitFi" : region === "baltics" ? "transitBaltics" : region === "eu1" ? "transitEu1" : "transitEu2"); }


  var flippedPacks = {};
  var POUCH_BACKS = {
    "metallic-duo-edition-250g": { edition: "METALLIC DUO EDITION", net: "250 g" },
    "nordic-turquoise-250g": { edition: "NORDIC TURQUOISE", net: "250 g" },
    "sakura-pink-250g": { edition: "SAKURA PINK EDITION", net: "250 g" },
    "lumi-duo-reserve-500g": { edition: "LUMI DUO RESERVE", net: "500 g" },
    "office-blend-1kg": { edition: "OFFICE BLEND", net: "1 kg" },
    "nordic-trio-discovery-box": { edition: "NORDIC TRIO DISCOVERY", net: "3 × 250 g" }
  };

  function money(cents) {
    var euros = (Math.round(cents) / 100).toFixed(2);
    if (lang === "fi") return euros.replace(".", ",") + " €";
    return "€" + euros;
  }
  function buyLabel(p) { return t("buyNow") + " — " + money(p.priceCents); }
  function buyLink(p, extraClass) {
    return '<a class="btn primary stripe-buy' + (extraClass ? " " + extraClass : "") + '" data-stripe-sku="' + esc(p.id) + '" href="' + esc(stripeUrlFor(p)) + '" target="_blank" rel="noopener noreferrer">' + esc(buyLabel(p)) + '</a>';
  }
  function pouchBackHtml(p) {
    var b = POUCH_BACKS[p.id] || POUCH_BACKS["metallic-duo-edition-250g"];
    var storeNote = lang === "fi" ? "Säilytä viileässä ja kuivassa. Parasta ennen pussissa." : "Store cool & dry. Best before printed on bag.";
    var roastL = lang === "fi" ? "Paahto" : "Roast";
    var notesL = lang === "fi" ? "Maku" : "Notes";
    var originL = lang === "fi" ? "Alkuperä" : "Spec";
    var brewL = lang === "fi" ? "Valmistus" : "Brew";
    var brewV = lang === "fi" ? "Kokopapu tai suodatinjauhatus" : "Whole bean or filter ground";
    return '<div class="pouch-face pouch-face-back accent-' + (p.accent || "duo") + '" aria-hidden="' + (flippedPacks[p.id] ? "false" : "true") + '">' +
      '<div class="pouch-back-bag">' +
        '<span class="pouch-back-foil-top" aria-hidden="true"></span>' +
        '<span class="pouch-back-seal" aria-hidden="true"></span>' +
        '<span class="pouch-back-valve" aria-hidden="true"></span>' +
        '<div class="pouch-back-label">' +
          '<div class="pouch-back-brand">SMART CAFÉ FINLAND OY</div>' +
          '<div class="pouch-back-ed">' + esc(b.edition) + '</div>' +
          '<div class="pouch-back-divider" aria-hidden="true"></div>' +
          '<div class="pouch-back-row"><span>' + roastL + '</span><strong>' + esc(t("backRoast")) + '</strong></div>' +
          '<div class="pouch-back-row"><span>' + notesL + '</span><strong>' + esc(t("backNotes")) + '</strong></div>' +
          '<div class="pouch-back-row"><span>' + originL + '</span><strong>' + esc(t("backOrigin")) + '</strong></div>' +
          '<div class="pouch-back-row"><span>' + brewL + '</span><strong>' + esc(brewV) + '</strong></div>' +
          '<div class="pouch-back-storage">' + esc(storeNote) + '</div>' +
          '<div class="pouch-back-foot"><span class="pouch-back-net">' + esc(b.net) + '</span><span class="pouch-back-url">smartcafe.fi</span></div>' +
        '</div>' +
        '<span class="pouch-back-foil-bot" aria-hidden="true"></span>' +
      '</div></div>';
  }
  function mediaFlip(p, frontHtml, extraClass) {
    var on = !!flippedPacks[p.id];
    var label = on ? t("packFront") : t("packBack");
    return '<div class="card-media pouch-flip' + (extraClass ? " " + extraClass : "") + (on ? " is-flipped" : "") + '" data-pack="' + esc(p.id) + '">' +
      '<div class="pouch-flip-inner">' +
        '<div class="pouch-face pouch-face-front">' + frontHtml + '</div>' +
        pouchBackHtml(p) +
      '</div>' +
      '<button type="button" class="pack-toggle" data-pack-toggle="' + esc(p.id) + '" aria-pressed="' + (on ? "true" : "false") + '">' + esc(label) + '</button>' +
    '</div>';
  }
  function cartSkuGroups() {
    var order = [];
    var map = {};
    cart.forEach(function (l) {
      if (!map[l.id]) { map[l.id] = 0; order.push(l.id); }
      map[l.id] += l.qty;
    });
    return order.map(function (id) { return { id: id, qty: map[id], product: product(id) }; });
  }
  function cartSubtotalCents() {
    return cart.reduce(function (sum, l) { return sum + product(l.id).priceCents * l.qty; }, 0);
  }
  function renderStripeCheckout() {
    var host = $("stripeCheckout");
    if (!host) return;
    var groups = cartSkuGroups();
    var html = '<h3 class="stripe-checkout-title">' + esc(t("payStripe")) + '</h3>';
    html += '<p class="stripe-note">' + esc(isWorld() ? t("checkoutVatExport") : t("checkoutVatFi")) + '</p>';
    html += '<p class="stripe-note">' + esc(t("checkoutShip")) + '</p>';
    html += '<p class="stripe-note">' + esc(t("checkoutWithdraw")) + '</p>';
    if (!groups.length) {
      html += '<p class="stripe-note" id="stripeEmpty">' + esc(t("checkoutEmpty")) + '</p>';
    } else {
      html += '<p class="stripe-note">' + esc(t("checkoutQty")) + '</p>';
      if (groups.length > 1) html += '<p class="stripe-note">' + esc(t("checkoutMulti")) + '</p>';
      html += '<div class="stripe-pay-list">' + groups.map(function (g) {
        var p = g.product;
        var shipC = postiShipCents(region, skuDefaultBox(p.id));
        var label = t("payStripe") + " — " + (p.name[lang] || p.name.en) + " · " + money(p.priceCents * g.qty) + " + Posti " + money(shipC);
        return '<a class="btn primary stripe-pay" data-stripe-sku="' + esc(p.id) + '" data-stripe-qty="' + g.qty + '" href="' + esc(stripeUrlFor(p)) + '" target="_blank" rel="noopener noreferrer">' + esc(label) + '</a>';
      }).join("") + '</div>';
    }
    host.innerHTML = html;
  }

  function controls(p) {
    var pick = picks[p.id] || (picks[p.id] = { grind: "beans", qty: 1 });
    var vatShort = isWorld() ? t("vatExport") : (lang === "fi" ? "sis. ALV 13,5 %" : "VAT included");
    return '<div class="price-row"><p class="price" data-price-sku="' + esc(p.id) + '">' + esc(money(p.priceCents)) + '</p><span class="price-vat-inline">' + esc(vatShort) + '</span></div>' +
      '<p class="vat">' + esc(cardVat()) + '</p>' +
      '<div><span class="opt-label" id="gl-' + p.id + '">' + esc(t("grind")) + '</span>' +
      '<div class="opts" role="group" aria-labelledby="gl-' + p.id + '">' +
        ["beans", "filter"].map(function (g) {
          return '<button type="button" class="opt" data-grind="' + g + '" aria-pressed="' + (pick.grind === g) + '">' + esc((GRINDS[g][lang] || GRINDS[g].en)) + '</button>';
        }).join("") +
      '</div></div>' +
      '<div class="buy-row"><div><span class="opt-label">' + esc(t("qty")) + '</span>' +
        '<div class="qty"><button type="button" data-q="-1" aria-label="' + esc(t("dec")) + '">−</button><output aria-live="polite">' + pick.qty + '</output><button type="button" data-q="1" aria-label="' + esc(t("inc")) + '">+</button></div></div>' +
        '<div class="buy-actions">' + buyLink(p) + '<button type="button" class="btn ghost add" data-add>' + esc(p.bundle ? t("addBundle") : t("add")) + '</button></div></div>';
  }

  function specs(p) {
    return '<details class="specs"><summary>' + esc(t("specs")) + '</summary><dl>' +
      (p.bundle ? '<dt>' + esc(t("sContents")) + '</dt><dd>' + esc((p.contents[lang] || p.contents.en).join(" · ")) + '</dd>' : '') +
      '<dt>' + esc(t("sDesc")) + '</dt><dd>' + esc((p.desc[lang] || p.desc.en)) + '</dd>' +
      '<dt>' + esc(t("sIng")) + '</dt><dd>' + esc(t("vIng")) + '</dd>' +
      '<dt>' + esc(t("sAll")) + '</dt><dd>' + esc(t("vAll")) + '</dd>' +
      '<dt>' + esc(t("sWeight")) + '</dt><dd>' + esc((p.weight[lang] || p.weight.en)) + '</dd>' +
      '<dt>' + esc(t("sStore")) + '</dt><dd>' + esc(t("vStore")) + '</dd>' +
      '<dt>' + esc(t("sRoast")) + '</dt><dd>' + esc(t("vRoast")) + '</dd>' +
      '<dt>' + esc(t("bVatRate")) + '</dt><dd>' + esc(cardVat()) + '</dd>' +
      '</dl></details>';
  }

  function renderBundle() {
    var b = BUNDLE;
    $("bundleCard").innerHTML =
      mediaFlip(b, '<div class="bundle-media-front">' + b.imgs.map(function (src) { return '<img src="' + src + '" alt="" width="960" height="720" loading="eager" decoding="async">'; }).join("") + '</div>', "bundle-media") +
      '<div class="card-body">' +
        '<span class="badge">' + esc((b.badge[lang] || b.badge.en)) + '</span>' + bestPill(b) +
        '<h3 id="bundleName">' + esc((b.name[lang] || b.name.en)) + '</h3>' +
        '<p class="desc">' + esc((b.desc[lang] || b.desc.en)) + '</p>' +
        '<ul class="bundle-contents">' + (b.contents[lang] || b.contents.en).map(function (c) { return '<li>' + esc(c) + '</li>'; }).join("") + '</ul>' +
        controls(b) + specs(b) +
      '</div>';
    $("bundleCard").setAttribute("data-id", b.id);
    $("bundleCard").classList.add("card");
    markBest($("bundleCard"), b);
  }

  function renderProducts() {
    renderBundle();
    $("productGrid").innerHTML = PRODUCTS.map(function (p) {
      return '<article class="glass card ' + p.accent + '" data-id="' + p.id + '">' +
        mediaFlip(p, '<img src="' + p.img + '" alt="' + esc((p.alt[lang] || p.alt.en)) + '" loading="eager" decoding="async">', p.portrait ? "portrait" : "") +
        '<div class="card-body">' +
          '<span class="badge">' + esc((p.badge[lang] || p.badge.en)) + '</span>' + bestPill(p) +
          '<h3>' + esc((p.name[lang] || p.name.en)) + '</h3>' +
          '<p class="desc">' + esc((p.desc[lang] || p.desc.en)) + '</p>' +
          controls(p) + specs(p) +
        '</div></article>';
    }).join("");
    $("productGrid").querySelectorAll(".card").forEach(function (el) { var p = product(el.getAttribute("data-id")); if (p) markBest(el, p); });
  }

  function renderRegion() {
    document.querySelectorAll("[data-region]").forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-region") === region ? "true" : "false"); });
    $("regionNote").textContent = t(region === "fi" ? "noteFi" : region === "baltics" ? "noteBaltics" : region === "eu1" ? "noteEu1" : "noteEu2");
    $("regionVat").textContent = isWorld() ? t("vatExportNote") : t(region === "fi" ? "vatFi" : "vatEu");
    $("regionVat").classList.toggle("vat-export", isWorld());
    if ($("heroVatChip")) {
      $("heroVatChip").textContent = isWorld() ? t("vatExport") : t("vatChipStd");
      $("heroVatChip").classList.toggle("vat-export", isWorld());
    }
    if ($("heroNote")) $("heroNote").textContent = isWorld() ? t("heroNoteWorld") : t("heroNote");
    if ($("exportSave")) {
      $("exportSave").hidden = !isWorld();
      $("exportSavePct").textContent = t("exportSave");
      $("exportSaveDap").textContent = t("recipientPays");
    }
    $("transitBadge").textContent = transitText();
    $("trayTransit").textContent = transitText();
    $("boxImg").alt = t("boxAlt");
    syncBoxChoice();
  }

  function bagLineHtml(l, i) {
    var p = product(l.id);
    return '<div class="line" data-i="' + i + '"><img src="' + p.img + '" alt="" width="56" height="56">' +
      '<div class="line-main"><b>' + esc((p.name[lang] || p.name.en)) + '</b><small>' + esc((GRINDS[l.grind][lang] || GRINDS[l.grind].en)) + ' · ' + esc(t("qty")) + ': ' + l.qty + ' · ' + esc(t("lineTotal")) + ': ' + esc(money(p.priceCents * l.qty)) + '</small>' +
      '<div class="line-controls">' +
        '<div class="qty bag-qty" role="group" aria-label="' + esc(t("bagQty")) + '">' +
          '<button type="button" data-tray-dec="' + i + '" aria-label="' + esc(t("dec")) + '">−</button>' +
          '<output aria-live="polite">' + l.qty + '</output>' +
          '<button type="button" data-tray-inc="' + i + '" aria-label="' + esc(t("inc")) + '">+</button>' +
        '</div>' +
        '<button type="button" class="rm" data-rm="' + i + '">' + esc(t("remove")) + '</button>' +
      '</div></div></div>';
  }
  function syncTrayClear() {
    var tray = document.querySelector(".tray");
    if (!tray) return;
    var btn = $("trayClearBag");
    if (!btn) {
      btn = document.createElement("button");
      btn.type = "button";
      btn.id = "trayClearBag";
      btn.className = "bag-clear";
      btn.setAttribute("data-bag-clear", "1");
      var title = $("preorderTitle");
      if (title && title.parentNode === tray) title.insertAdjacentElement("afterend", btn);
      else tray.insertBefore(btn, tray.firstChild);
    }
    btn.textContent = t("clearBag");
    btn.hidden = !hasAnything();
  }
  function ensureBagDrawer() {
    if ($("bagDrawer")) return;
    var d = document.createElement("div");
    d.id = "bagDrawer";
    d.className = "bag-drawer";
    d.hidden = true;
    d.innerHTML = '<div class="bag-drawer-backdrop" data-bag-close="1"></div>' +
      '<div class="bag-drawer-panel" role="dialog" aria-modal="true" aria-labelledby="bagDrawerTitle">' +
        '<div class="bag-drawer-head">' +
          '<h2 id="bagDrawerTitle"></h2>' +
          '<button type="button" class="bag-drawer-close" data-bag-close="1"></button>' +
        '</div>' +
        '<div class="bag-drawer-tools"><button type="button" class="bag-clear" id="bagDrawerClear" data-bag-clear="1"></button></div>' +
        '<div id="bagDrawerLines" class="tray-lines"></div>' +
        '<div id="bagDrawerBox" class="tray-box" hidden></div>' +
        '<dl class="breakdown" id="bagDrawerSummary"></dl>' +
        '<p class="bag-drawer-ship" id="bagDrawerShip"></p>' +
        '<button type="button" class="btn primary bag-drawer-checkout" id="bagDrawerCheckout" data-bag-checkout="1"></button>' +
      '</div>';
    document.body.appendChild(d);
  }
  function renderBagDrawer() {
    ensureBagDrawer();
    var drawer = $("bagDrawer");
    $("bagDrawerTitle").textContent = t("trayTitle");
    var closeBtn = drawer.querySelector(".bag-drawer-close");
    closeBtn.textContent = "×";
    closeBtn.setAttribute("aria-label", t("closeBag"));
    var clear = $("bagDrawerClear");
    clear.textContent = t("clearBag");
    clear.hidden = !hasAnything();
    var lines = $("bagDrawerLines");
    if (!cart.length) {
      lines.innerHTML = shipBox ? "" : '<p class="empty" id="bagDrawerEmpty">' + esc(t("empty")) + "</p>";
    } else {
      lines.innerHTML = cart.map(function (l, i) { return bagLineHtml(l, i); }).join("");
    }
    var boxHost = $("bagDrawerBox");
    if (!shipBox) { boxHost.hidden = true; boxHost.innerHTML = ""; }
    else {
      boxHost.hidden = false;
      boxHost.innerHTML = '<div class="tray-box-head"><span class="tray-box-kicker">' + esc(t("boxLine")) + '</span>' +
        '<button type="button" class="rm" data-box-rm="1">' + esc(t("boxRemove")) + '</button></div>' +
        '<b class="tray-box-name">' + esc(boxItemName(shipBox.size)) + '</b>' +
        '<small class="tray-box-meta">× ' + shipBox.qty + ' · ' + esc(t("boxPrice")) + '</small>';
    }
    var src = $("breakdown");
    $("bagDrawerSummary").innerHTML = src ? src.innerHTML.replace(/\sid="[^"]*"/g, "") : "";
    $("bagDrawerShip").textContent = t("checkoutShip");
    var co = $("bagDrawerCheckout");
    co.textContent = lang === "fi" ? "Maksa" : "Checkout";
    co.hidden = !cart.length;
  }
  function openBagDrawer() {
    ensureBagDrawer();
    renderBagDrawer();
    $("bagDrawer").hidden = false;
    document.body.classList.add("bag-drawer-open");
    var closeBtn = $("bagDrawer").querySelector(".bag-drawer-close");
    if (closeBtn) closeBtn.focus();
  }
  function closeBagDrawer() {
    var d = $("bagDrawer");
    if (!d || d.hidden) return;
    d.hidden = true;
    document.body.classList.remove("bag-drawer-open");
    var badge = $("cartBadge");
    if (badge) badge.focus();
  }
  function clearBag() {
    cart = [];
    shipBox = null;
    saveCart();
    saveShipBox();
    renderTray();
    if ($("confirm") && !$("confirm").hidden) refreshSummary();
  }
  function changeTrayQty(index, delta) {
    var line = cart[index];
    if (!line) return;
    if (delta < 0 && line.qty <= 1) cart.splice(index, 1);
    else line.qty = Math.min(MAX_QTY, Math.max(1, line.qty + delta));
    saveCart();
    renderTray();
    if ($("confirm") && !$("confirm").hidden) refreshSummary();
  }

  function renderTray() {
    var box = $("trayLines");
    renderTrayBox();
    if (!cart.length) {
      box.innerHTML = shipBox ? '' : '<p class="empty">' + esc(t("empty")) + '</p>';
    } else {
      box.innerHTML = cart.map(function (l, i) { return bagLineHtml(l, i); }).join("");
    }
    syncTrayClear();
    $("cartCount").textContent = String(totalItems() + (shipBox ? shipBox.qty : 0));
    var vatPct = isWorld() ? (lang === "fi" ? "0 %" : "0%") : (lang === "fi" ? "13,5 %" : "13.5%");
    $("breakdown").innerHTML =
      '<dt>' + esc(t("bItems")) + '</dt><dd id="bdItems">' + (totalItems() + (shipBox ? shipBox.qty : 0)) + '</dd>' +
      '<dt>' + esc(t("bBags")) + '</dt><dd id="bdBags">' + totalBags() + '</dd>' +
      '<dt>' + esc(t("bRegion")) + '</dt><dd id="bdRegion">' + esc(regionName()) + '</dd>' +
      '<dt>' + esc(t("subtotal")) + '</dt><dd id="bdSubtotal">' + esc(money(cartSubtotalCents())) + '</dd>' +
      '<dt>' + esc(t("bShipping")) + ' (' + esc(bagShipSizeLabel()) + ')</dt><dd id="bdShipping">' + esc(cart.length ? money(bagShipCents()) : "—") + '</dd>' +
      '<dt>' + esc(t("bVatRate")) + '</dt><dd id="bdVatRate">' + vatPct + '</dd>' +
      '<dt>' + esc(t("bVat")) + '</dt><dd id="bdVat">' + esc(t("vat")) + '</dd>' +
      '<dt class="total">' + esc(t("bTotal")) + '</dt><dd class="total" id="bdTotal">' + esc(money(cartSubtotalCents() + (cart.length ? bagShipCents() : 0))) + ' · ' + esc(t("vat")) + '</dd>';
    renderStripeCheckout();
    updatePrimaryButton();
    if ($("bagDrawer")) renderBagDrawer();
    if (window.SCBagCheckout) window.SCBagCheckout.refresh();
  }

  function renderSub() {
    $("subToggle").checked = sub;
    $("subFields").hidden = !sub;
  }
  function subKind() {
    var el = document.querySelector('input[name="subKind"]:checked');
    return el && el.value === "gift" ? "gift" : "personal";
  }

  function renderGift() {
    $("giftToggle").checked = gift;
    $("giftFields").hidden = !gift;
    $("lumiGreet").textContent = t("lumiGreet");
  }

  function paypalLink() {
    if (PAYPAL_CHECKOUT_URL) return PAYPAL_CHECKOUT_URL;
    if (cart.length) {
      var ids = cart.map(function (l) { return l.id; }).filter(function (v, i, a) { return a.indexOf(v) === i; });
      if (ids.length === 1 && PAYPAL_SKU_LINKS[ids[0]]) return PAYPAL_SKU_LINKS[ids[0]];
    }
    return "";
  }
  function updatePrimaryButton() {
    var link = paypalLink();
    var btn = $("reserveBtn");
    btn.textContent = link ? t("paypalBtn") : t("reserveBtn");
    btn.setAttribute("data-paypal", link ? "1" : "0");
  }

  function applyLang() {
    document.documentElement.lang = lang;
    document.title = t("title");
    document.querySelectorAll("[data-t]").forEach(function (el) { el.innerHTML = esc(t(el.getAttribute("data-t"))); });
    document.querySelectorAll("[data-lang]").forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-lang") === lang ? "true" : "false"); });
    $("withdrawLink").href = "mailto:" + SELLER_EMAIL + "?subject=" + encodeURIComponent(t("wdSubject"));
    renderCountrySelect();
    renderProducts();
    renderRegion();
    renderTray();
    syncBoxChoice();
    renderGift();
    renderSub();
    if (!$("confirm").hidden && lastSummary) refreshSummary();
    var okBanner = $("orderSuccess");
    if (okBanner && !okBanner.hidden) okBanner.textContent = t("orderSuccess");
    clearErrors();
  }

  function setErr(inputId, errId, key) {
    var e = $(errId);
    if (key) {
      e.textContent = t(key); e.hidden = false;
      if (inputId) $(inputId).setAttribute("aria-invalid", "true");
    } else {
      e.hidden = true; e.textContent = "";
      if (inputId) $(inputId).removeAttribute("aria-invalid");
    }
  }
  function clearErrors() { ["Name", "Email", "Country", "City", "Post"].forEach(function (k) { setErr("f" + k, "e" + k); }); setErr(null, "eTray"); }

  function buildSummary(d) {
    var lines = [t("mHead"), "", t("mName") + ": " + d.name, t("mEmail") + ": " + d.email, t("mCountry") + ": " + d.country, t("mCity") + ": " + d.city, t("mPost") + ": " + d.postal,
      t("mRegion") + ": " + regionName(), t("mTransit") + ": " + transitText(), "", t("mItems") + ":"];
    cart.forEach(function (l) { lines.push("- " + (product(l.id).name[lang] || product(l.id).name.en) + " · " + (GRINDS[l.grind][lang] || GRINDS[l.grind].en) + " × " + l.qty); });
    if (shipBox) lines.push("- " + boxItemName(shipBox.size) + " × " + shipBox.qty);
    lines.push(t("mBags") + ": " + totalBags(), t("mPrice") + ": " + money(cartSubtotalCents()), isWorld() ? t("mVatExport") : t("mVatIncl"));
    if (isWorld()) lines.push(t("mExportSave"), t("mRecipient"));
    if (gift) {
      lines.push("", t("mGift"), t("lumiGreet"));
      var msg = $("giftMsg").value.trim();
      if (msg) lines.push(t("mGiftMsg") + ": " + msg);
    }
    if (sub) {
      lines.push("", t("mSub"), t("mSubKind") + ": " + t(subKind() === "gift" ? "subGift" : "subPersonal"));
    }
    lines.push("", t("mNote"));
    return lines.join("\n");
  }
  function refreshSummary() {
    if (!lastData) return;
    lastSummary = buildSummary(lastData);
    $("summaryText").textContent = lastSummary;
    $("mailtoBtn").href = "mailto:" + SELLER_EMAIL + "?subject=" + encodeURIComponent(t("subject")) + "&body=" + encodeURIComponent(lastSummary);
  }

  function onSubmit(ev) {
    ev.preventDefault();
    var link = paypalLink();
    if (link) { window.location.href = link; return; }
    clearErrors();
    var d = {
      name: $("fName").value.trim(),
      email: $("fEmail").value.trim(),
      country: countryLabel($("fCountry").value),
      city: $("fCity").value.trim(),
      postal: $("fPost").value.trim()
    };
    var ok = true, first = null;
    if (d.name.length < 2) { setErr("fName", "eName", "eName"); ok = false; first = first || "fName"; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email)) { setErr("fEmail", "eEmail", "eEmail"); ok = false; first = first || "fEmail"; }
    if (!$("fCountry").value || !countryInfo($("fCountry").value)) { setErr("fCountry", "eCountry", "eCountry"); ok = false; first = first || "fCountry"; }
    if (d.city.length < 2) { setErr("fCity", "eCity", "eCity"); ok = false; first = first || "fCity"; }
    var finland = $("fCountry").value === "fi";
    if (finland ? !/^[0-9]{5}$/.test(d.postal) : !/^[A-Za-z0-9][A-Za-z0-9 \-]{1,11}$/.test(d.postal)) {
      setErr("fPost", "ePost", finland ? "ePostFi" : "ePost"); ok = false; first = first || "fPost";
    }
    if (!hasAnything()) { setErr(null, "eTray", "eTray"); ok = false; }
    if (!ok) { if (first) $(first).focus(); else $("products").scrollIntoView(); return; }
    lastData = d;
    refreshSummary();
    var c = $("confirm");
    c.hidden = false;
    $("copyStatus").textContent = "";
    c.focus({ preventScroll: true });
    c.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function copySummary() {
    var done = function () { $("copyStatus").textContent = t("copied"); };
    var fail = function () {
      try {
        var ta = document.createElement("textarea");
        ta.value = lastSummary; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0"; ta.style.fontSize = "16px";
        document.body.appendChild(ta); ta.select();
        var ok = document.execCommand("copy");
        document.body.removeChild(ta);
        if (ok) done(); else $("copyStatus").textContent = t("copyFail");
      } catch (e) { $("copyStatus").textContent = t("copyFail"); }
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(lastSummary).then(done, fail);
    else fail();
  }

  document.addEventListener("click", function (ev) {
    if (ev.target && ev.target.closest) {
      var badge = ev.target.closest("#cartBadge");
      if (badge) { ev.preventDefault(); if (window.SCBagCheckout) window.SCBagCheckout.openBag(); else openBagDrawer(); return; }
      if (ev.target.closest("[data-bag-close]")) { closeBagDrawer(); return; }
      if (ev.target.closest("[data-bag-clear]")) { clearBag(); return; }
      if (ev.target.closest("[data-bag-checkout]")) {
        closeBagDrawer();
        var pay = $("stripeCheckout") || $("preorder");
        if (pay) pay.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
      var dec = ev.target.closest("[data-tray-dec]");
      if (dec) { changeTrayQty(parseInt(dec.getAttribute("data-tray-dec"), 10), -1); return; }
      var inc = ev.target.closest("[data-tray-inc]");
      if (inc) { changeTrayQty(parseInt(inc.getAttribute("data-tray-inc"), 10), 1); return; }
    }
    if (ev.target && ev.target.closest) {
      var packBtn = ev.target.closest("[data-pack-toggle]");
      if (packBtn) {
        var pid = packBtn.getAttribute("data-pack-toggle");
        flippedPacks[pid] = !flippedPacks[pid];
        var wrap = packBtn.closest(".pouch-flip");
        if (wrap) {
          var on = !!flippedPacks[pid];
          wrap.classList.toggle("is-flipped", on);
          packBtn.setAttribute("aria-pressed", on ? "true" : "false");
          packBtn.textContent = on ? t("packFront") : t("packBack");
          var back = wrap.querySelector(".pouch-face-back");
          if (back) back.setAttribute("aria-hidden", on ? "false" : "true");
        }
        return;
      }
      var bo = ev.target.closest("#storeBoxPicker .box-option");
      if (bo) { chooseBox(bo.getAttribute("data-box-size")); return; }
      var tb = ev.target.closest("[data-box-tray-size]");
      if (tb && shipBox) { shipBox.size = tb.getAttribute("data-box-tray-size"); boxChoice = shipBox.size; saveShipBox(); syncBoxChoice(); renderTray(); if (!$("confirm").hidden) refreshSummary(); return; }
      if (ev.target.closest("[data-box-rm]")) { shipBox = null; saveShipBox(); renderTray(); if (!$("confirm").hidden) refreshSummary(); return; }
    }
    var lb = ev.target.closest("[data-lang]");
    if (lb) { lang = lb.getAttribute("data-lang") === "fi" ? "fi" : "en"; saveLang(lang); applyLang(); return; }
    var rb = ev.target.closest("[data-region]");
    if (rb) {
      var next = rb.getAttribute("data-region");
      if (REGIONS.indexOf(next) < 0) return;
      setRegionValue(next);
      if (zoneOf(country) !== next) { country = defaultCountryFor(next); saveCountry(); }
      renderCountrySelect();
      renderProducts(); renderRegion(); renderTray();
      if (!$("confirm").hidden) refreshSummary();
      return;
    }
    var card = ev.target.closest(".card");
    if (card) {
      var id = card.getAttribute("data-id");
      var pick = picks[id] || (picks[id] = { grind: "beans", qty: 1 });
      var g = ev.target.closest("[data-grind]");
      if (g) { pick.grind = g.getAttribute("data-grind"); card.querySelectorAll("[data-grind]").forEach(function (b) { b.setAttribute("aria-pressed", b === g ? "true" : "false"); }); return; }
      var q = ev.target.closest("[data-q]");
      if (q) { pick.qty = Math.min(MAX_QTY, Math.max(1, pick.qty + parseInt(q.getAttribute("data-q"), 10))); card.querySelector("output").textContent = String(pick.qty); return; }
      var add = ev.target.closest("[data-add]");
      if (add) {
        var ex = null;
        cart.forEach(function (l) { if (l.id === id && l.grind === pick.grind) ex = l; });
        if (ex) ex.qty = Math.min(MAX_QTY, ex.qty + pick.qty); else cart.push({ id: id, grind: pick.grind, qty: pick.qty });
        saveCart(); renderTray();
        var p = product(id);
        add.textContent = t("added");
        setTimeout(function () { add.textContent = p.bundle ? t("addBundle") : t("add"); }, 1400);
        return;
      }
    }
    var rm = ev.target.closest("[data-rm]");
    if (rm) { cart.splice(parseInt(rm.getAttribute("data-rm"), 10), 1); saveCart(); renderTray(); if ($("confirm") && !$("confirm").hidden) refreshSummary(); }
  });

  $("giftToggle").addEventListener("change", function () { gift = $("giftToggle").checked; renderGift(); if (!$("confirm").hidden) refreshSummary(); });
  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape") closeBagDrawer();
    var bo = ev.target && ev.target.closest && ev.target.closest("#storeBoxPicker .box-option");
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
  $("giftMsg").addEventListener("input", function () { if (!$("confirm").hidden) refreshSummary(); });
  $("fCountry").addEventListener("change", function () {
    var code = $("fCountry").value;
    setErr("fCountry", "eCountry");
    if (!countryInfo(code)) { country = ""; saveCountry(); return; }
    country = code;
    saveCountry();
    setRegionValue(zoneOf(code));
    renderProducts(); renderRegion(); renderTray();
    if (!$("confirm").hidden) refreshSummary();
  });
  $("subToggle").addEventListener("change", function () { sub = $("subToggle").checked; renderSub(); if (!$("confirm").hidden) refreshSummary(); });
  document.querySelectorAll('input[name="subKind"]').forEach(function (r) {
    r.addEventListener("change", function () { if (!$("confirm").hidden) refreshSummary(); });
  });
  $("reserveForm").addEventListener("submit", onSubmit);
  $("copyBtn").addEventListener("click", copySummary);


  /* Shared Cherry Blossom (Pink) / Nordic Turquoise theme persistence across smartcafe.fi, /store/ & /app/ */
  var storePetalsBuilt = false;
  function renderStorePetals(isPink) {
    var host = $("storePetals");
    if (!host) return;
    /* Build once; Turquoise hides .petals via CSS, so toggling never rebuilds petal DOM. */
    if (storePetalsBuilt && host.childNodes.length) return;
    storePetalsBuilt = true;
    var svg = '<svg viewBox="0 0 32 32" fill="currentColor"><path d="M16 3c2.8 4.2 3.2 8.4 0 13-3.2-4.6-2.8-8.8 0-13zm0 13c4.8-1.2 8.8.6 11 4.8-4.6 1.6-8.6.4-11-4.8zm0 0c-4.8-1.2-8.8.6-11 4.8 4.6 1.6 8.6.4 11-4.8zm0 0c1.8 4.6.8 8.8-2.8 12.2C11.4 24.2 12.2 20 16 16zm0 0c-1.8 4.6-.8 8.8 2.8 12.2C20.6 24.2 19.8 20 16 16z"/></svg>';
    var shades = ["#FF88B7", "#FFA8CC", "#FFD0E3", "#FF6FA5"];
    var html = "";
    for (var i = 0; i < 16; i++) {
      var x = (i * 6.0 + 2.5) % 94;
      var sz = 13 + (i % 4) * 4;
      var dur = 11 + (i % 5) * 1.5;
      var del = -(i * 0.85);
      var sw = (i % 2 === 0 ? 1 : -1) * (16 + (i % 3) * 7);
      var op = (0.55 + (i % 4) * 0.09).toFixed(2);
      html += '<span class="petal" style="--x:' + x.toFixed(1) + "%;--sz:" + sz + "px;--dur:" + dur.toFixed(1) + "s;--del:" + del.toFixed(2) + "s;--sw:" + sw + "px;--op:" + op + ";--petal-col:" + shades[i % shades.length] + '">' + svg + "</span>";
    }
    host.innerHTML = html;
  }

  function markThemeSwitch() {
    var root = document.documentElement;
    root.setAttribute("data-theme-switching", "");
    clearTimeout(markThemeSwitch.t);
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        markThemeSwitch.t = setTimeout(function () { root.removeAttribute("data-theme-switching"); }, 0);
      });
    });
  }

  function applyStoreTheme(theme) {
    var t = theme === "pink" ? "pink" : "turquoise";
    if (t !== document.documentElement.getAttribute("data-theme")) markThemeSwitch();
    document.documentElement.setAttribute("data-theme", t);
    try {
      localStorage.setItem("sc-theme-v5", t);
      localStorage.setItem("smartcafe_theme", t);
    } catch (e) {}
    document.querySelectorAll("[data-store-theme]").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-store-theme") === t ? "true" : "false");
    });
    renderStorePetals(t === "pink");
    syncStoreBoxImg();
  }
  /* Pink Lumi Edition shipping boxes in Pink mode; original board in Turquoise mode */
  function syncStoreBoxImg() {
    var img = $("boxImg");
    if (!img) return;
    var next = document.documentElement.getAttribute("data-theme") === "pink"
      ? "assets/shipping-boxes-3-sizes-pink.webp"
      : "assets/shipping-boxes-3-sizes.webp";
    if (img.getAttribute("src") !== next) img.setAttribute("src", next);
  }
  document.querySelectorAll("[data-store-theme]").forEach(function (b) {
    b.addEventListener("click", function () { applyStoreTheme(b.getAttribute("data-store-theme")); });
  });
  var initTheme = "turquoise";
  try { initTheme = localStorage.getItem("sc-theme-v5") || localStorage.getItem("smartcafe_theme") || "turquoise"; } catch (e) {}
  applyStoreTheme(initTheme);
  (function preloadLumiThemes() {
    var run = function () {
      ["../app/assets/lumi/lumi-pink.webp", "../app/assets/lumi/lumi-turquoise.webp", "assets/shipping-boxes-3-sizes-pink.webp", "assets/shipping-boxes-3-sizes.webp"].forEach(function (src) {
        var im = new Image();
        im.src = src;
        if (im.decode) im.decode().catch(function () {});
      });
    };
    if (window.requestIdleCallback) requestIdleCallback(run, { timeout: 1200 });
    else setTimeout(run, 400);
  })();
  syncStoreBoxImg();
  if (window.MutationObserver) {
    new MutationObserver(function () { syncStoreBoxImg(); })
      .observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  }

  window.addEventListener("sc:langchange", function (ev) {
    var next = (ev && ev.detail && ev.detail.lang) || (SC_G ? SC_G.getLang() : "en");
    if (lang !== next) {
      lang = next;
      applyLang();
    }
  });
  lang = readLang();
  window.addEventListener("sc:sheet-region-change", function (ev) {
    var next = ev && ev.detail && ev.detail.region;
    if (next && REGIONS.indexOf(next) >= 0 && next !== region) {
      region = next;
      try { localStorage.setItem(REGION_KEY, region); } catch (e) {}
      country = defaultCountryFor(region);
      saveCountry();
      renderCountrySelect();
      renderProducts();
      renderRegion();
      renderTray();
    }
  });
  window.SCBagAdapter = {
    lang: function () { return lang; },
    money: money,
    country: function () { return country; },
    setCountry: function (code) {
      if (!countryInfo(code)) return;
      country = code;
      saveCountry();
      setRegionValue(zoneOf(code));
      renderCountrySelect();
      renderProducts();
      renderRegion();
      renderTray();
    },
    countries: function () { return COUNTRIES; },
    lines: function () {
      return cart.map(function (l, i) {
        var p = product(l.id);
        return {
          index: i,
          id: l.id,
          name: (p.name[lang] || p.name.en),
          img: p.img,
          qty: Math.min(MAX_QTY, l.qty),
          priceCents: p.priceCents,
          grind: l.grind,
          meta: (GRINDS[l.grind][lang] || GRINDS[l.grind].en)
        };
      });
    },
    setQty: function (index, qty) {
      var line = cart[index];
      if (!line) return;
      line.qty = Math.min(MAX_QTY, Math.max(1, parseInt(qty, 10) || 1));
      saveCart();
      renderTray();
    },
    remove: function (index) {
      if (!cart[index]) return;
      cart.splice(index, 1);
      saveCart();
      renderTray();
    },
    subtotalCents: cartSubtotalCents,
    delivery: function () {
      if (!cart.length) return { cents: null, text: "—", note: t("checkoutShip") };
      return { cents: bagShipCents(), text: money(bagShipCents()), note: t("checkoutShip") };
    },
    stripeGroups: function () {
      return cartSkuGroups().map(function (g) {
        var p = g.product;
        return {
          id: p.id,
          name: (p.name[lang] || p.name.en),
          qty: g.qty,
          lineCents: p.priceCents * g.qty,
          url: stripeUrlFor(p)
        };
      });
    }
  };

  loadCart();
  loadShipBox();
  applyLang();
  (function showOrderSuccess() {
    var el = $("orderSuccess");
    if (!el) return;
    var q = "";
    try { var sp = new URLSearchParams(window.location.search); q = sp.get("checkout") || sp.get("order") || ""; } catch (e) {}
    if (q === "success") { el.hidden = false; el.textContent = t("orderSuccess"); }
  })();
})();


/* PR #32: Keep Store Ask Lumi corner launcher synced with theme and language */
(function () {
  function syncStoreCorner() {
    var btn = document.getElementById("scv9LumiCorner");
    var img = document.getElementById("storeLumiCornerImg");
    var tag = document.getElementById("storeLumiCornerTag");
    if (!btn) return;
    var isPink = document.documentElement.getAttribute("data-theme") === "pink";
    btn.classList.toggle("scv9-turq", !isPink);
    if (img) img.src = isPink ? "../app/assets/lumi/lumi-pink.webp" : "../app/assets/lumi/lumi-turquoise.webp";
    var isFi = (document.documentElement.getAttribute("lang") || "").toLowerCase().indexOf("fi") === 0;
    var lbl = isFi ? "Kysy Lumilta" : "Ask Lumi";
    btn.setAttribute("aria-label", lbl);
    if (tag) tag.textContent = lbl;
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", syncStoreCorner);
  else syncStoreCorner();
  new MutationObserver(syncStoreCorner).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "lang"] });
})();


/* SCTL-85: on mobile, keep the sticky checkout below the scrolling content so it cannot cover language-card copy. */
(function splitStoreScroll() {
  function apply() {
    var mobile = window.matchMedia("(max-width: 768px)").matches;
    var existing = document.querySelector(".store-scroll");
    if (!mobile) {
      document.documentElement.classList.remove("sc-store-split");
      return;
    }
    if (!existing) {
      var main = document.getElementById("main");
      var bar = document.getElementById("storeStickyBar");
      if (!main || !bar) return;
      var scroller = document.createElement("div");
      scroller.className = "store-scroll";
      var node = main;
      var moving = [];
      while (node && node !== bar) {
        moving.push(node);
        node = node.nextSibling;
      }
      moving.forEach(function (n) { scroller.appendChild(n); });
      var footer = document.querySelector("body > footer.foot");
      if (footer) scroller.appendChild(footer);
      document.body.insertBefore(scroller, bar);
    }
    document.documentElement.classList.add("sc-store-split");
  }
  apply();
  window.addEventListener("resize", apply);
})();

(function storeThemeLabel() {
  function sync() {
    var btn = document.querySelector('[data-store-theme="turquoise"]');
    if (!btn) return;
    var lang = document.documentElement.lang || "en";
    btn.textContent = lang.indexOf("fi") === 0 ? "Turkoosi" : "Turquoise";
  }
  sync();
  document.addEventListener("click", function () { setTimeout(sync, 0); });
})();
