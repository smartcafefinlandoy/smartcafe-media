/* ==========================================================================
   Smart Café Finland Oy — Shared Lumi v2.0 Brain, Voice & Recommender
   Single source of truth for /, /app/, and /store/ — 100% in-house vanilla JS.
   ========================================================================== */
(function (root) {
  "use strict";
  if (typeof root.LUMI_LIVE_ENDPOINT !== "string" || !root.LUMI_LIVE_ENDPOINT) {
    root.LUMI_LIVE_ENDPOINT = "https://smartcafe-lumi-api.vercel.app/api/lumi-chat";
  }
  if (typeof root.LUMI_TICKET_ENDPOINT !== "string" || !root.LUMI_TICKET_ENDPOINT) {
    root.LUMI_TICKET_ENDPOINT = "https://smartcafe-lumi-api.vercel.app/api/lumi-ticket";
  }

  var MENU = [
    {"id": "pk", "en": "Pink Iced Latte", "fi": "Pink Jäälatte", "den": "Smooth, berry-inspired pink latte in our signature style.", "dfi": "Pehmeä, marjaisa pink latte raikkaassa studio-tyylissä.", "price": null, "multi": false},
    {"id": "01", "en": "Espresso", "fi": "Espresso", "den": "Full-bodied espresso with a smooth crema — a classic from the Smart Café Coffee Collection.", "dfi": "Täyteläinen espresso ja pehmeä crema – klassikko Smart Café Finland Oy:n omasta kahvivalikoimasta.", "price": 2.49, "open": 1.99, "multi": false},
    {"id": "02", "en": "Americano", "fi": "Americano", "den": "Espresso character, a longer coffee moment. Black, hot or over ice.", "dfi": "Espresson luonne, pidempi kahvihetki. Mustana kuumana tai jäillä.", "price": 2.79, "open": 2.29, "multi": true},
    {"id": "03", "en": "Café au Lait", "fi": "Maitokahvi", "den": "A gentle combination of coffee and milk for your everyday break.", "dfi": "Kahvin ja maidon lempeä yhdistelmä arjen taukoon.", "price": 3.19, "open": 2.69, "multi": false},
    {"id": "04", "en": "Southeast Asian White Coffee", "fi": "Kaakkoisaasialainen valkoinen kahvi", "den": "A mellow white-coffee flavour profile inspired by Southeast Asian coffee traditions.", "dfi": "Valkoisen kahvin pehmeä makumaailma. Kaakkois-Aasian kahviperinteestä inspiroitunut vaihtoehto.", "price": 3.49, "open": 2.99, "multi": false},
    {"id": "05", "en": "Americano Latte", "fi": "Americano Latte", "den": "A mellow meeting of a longer coffee and milk.", "dfi": "Pitkän kahvin ja maidon pehmeä kohtaaminen.", "price": 3.29, "open": 2.79, "multi": true},
    {"id": "06", "en": "Cappuccino", "fi": "Cappuccino", "den": "Espresso, milk and airy milk foam in a classic combination.", "dfi": "Espressoa, maitoa ja ilmavaa maitovaahtoa klassiseen tapaan.", "price": 3.29, "open": 2.79, "multi": true},
    {"id": "07", "en": "Dry Cappuccino", "fi": "Kuiva cappuccino", "den": "A foam-forward cappuccino with a light, airy texture.", "dfi": "Vaahtopainotteinen cappuccino sinulle, joka pidät ilmavasta rakenteesta.", "price": 3.29, "open": 2.79, "multi": false},
    {"id": "08", "en": "Wet Cappuccino", "fi": "Märkä cappuccino", "den": "A milk-forward cappuccino with a smooth, full texture.", "dfi": "Maitopainotteinen cappuccino, jonka suutuntuma on pehmeä ja täyteläinen.", "price": 3.29, "open": 2.79, "multi": false},
    {"id": "09", "en": "Flat White", "fi": "Flat White", "den": "Espresso flavour and finely textured milk foam in a balanced cup.", "dfi": "Espresson maku ja hienojakoinen maitovaahto tasapainoisessa kupissa.", "price": 3.49, "open": 2.99, "multi": true},
    {"id": "10", "en": "Italian Latte", "fi": "Italialainen latte", "den": "A smooth classic of espresso and milk, also planned over ice.", "dfi": "Espresson ja maidon pehmeä klassikko. Myös jäillä suunniteltuun valikoimaan.", "price": 3.49, "open": 2.99, "multi": true},
    {"id": "11", "en": "Caramel Latte", "fi": "Karamellilatte", "den": "A mellow latte with sweet caramel flavour.", "dfi": "Latten pehmeyttä ja karamellin makeaa makua.", "price": 3.69, "open": 3.19, "multi": true},
    {"id": "12", "en": "Vanilla Latte", "fi": "Vaniljalatte", "den": "A gentle milk coffee with a rounded vanilla flavour.", "dfi": "Maitokahvin lempeys kohtaa vaniljan pyöreän makumaailman.", "price": 3.69, "open": 3.19, "multi": true},
    {"id": "13", "en": "Hazelnut Latte", "fi": "Hasselpähkinälatte", "den": "A soft latte base with a hazelnut flavour note.", "dfi": "Latten pehmeä pohja, hasselpähkinäinen makuvivahde.", "price": 3.69, "open": 3.19, "multi": true},
    {"id": "14", "en": "Caramel Sea Salt Latte", "fi": "Suolakaramellilatte", "den": "Sweet caramel and a salty note in a smooth latte.", "dfi": "Makean karamellin ja suolaisen vivahteen yhdistelmä lattejuomassa.", "price": 3.89, "open": 3.39, "multi": true},
    {"id": "15", "en": "Mocha", "fi": "Mokka", "den": "A rich meeting of coffee and chocolate.", "dfi": "Kahvin ja suklaan täyteläinen kohtaaminen.", "price": 3.79, "open": 3.29, "multi": true},
    {"id": "16", "en": "Caramel Macchiato", "fi": "Karamellimacchiato", "den": "Layers of espresso, milk and caramel flavour.", "dfi": "Espresson, maidon ja karamellin kerroksellinen makumaailma.", "price": 3.79, "open": 3.29, "multi": true},
    {"id": "17", "en": "Middle Eastern Mocaccino", "fi": "Lähi-idän mocaccino", "den": "A mocaccino inspired by Middle Eastern flavours. The recipe will be confirmed before launch.", "dfi": "Mocaccino Lähi-idän makumaailmasta inspiroituneena. Resepti tarkentuu ennen avausta.", "price": 3.79, "open": 3.29, "multi": false},
    {"id": "18", "en": "Caramel Sea Salt Mocha", "fi": "Suolakaramellimokka", "den": "Chocolate mocha, sweet caramel and a salty note.", "dfi": "Suklaista mokkaa, karamellin makeutta ja suolaista vivahdetta.", "price": 3.99, "open": 3.49, "multi": true},
    {"id": "19", "en": "Japanese Green Tea Coffee", "fi": "Japanilainen vihreä tee -kahvi", "den": "A planned combination of green tea and coffee. The recipe will be confirmed before launch.", "dfi": "Vihreän teen ja kahvin suunniteltu yhdistelmä. Resepti vahvistetaan ennen avausta.", "price": 3.99, "open": 3.49, "multi": false},
    {"id": "20", "en": "Hazelnut Matcha Latte", "fi": "Hasselpähkinä-matchalatte", "den": "Green matcha flavour and a hazelnut note with the softness of milk.", "dfi": "Matchan vihreä makumaailma ja hasselpähkinäinen vivahde maidon pehmeydessä.", "price": 3.99, "open": 3.49, "multi": true},
    {"id": "21", "en": "Matcha Latte", "fi": "Matchalatte", "den": "The green character of matcha with the softness of milk. A classic matcha latte planned hot or iced.", "dfi": "Matchan vihreä makumaailma ja maidon pehmeys. Klassinen matchalatte kuumana tai jäillä suunniteltuun valikoimaan.", "price": 3.99, "open": 3.49, "multi": true},
    {"id": "22", "en": "Strawberry Matcha Latte", "fi": "Mansikka-matchalatte", "den": "Strawberry notes, a soft milk base and green matcha. A new planned flavour.", "dfi": "Mansikan marjaisuutta, pehmeää maitopohjaa ja vihreää matchaa. Uusi suunniteltu makuvaihtoehto.", "price": 3.99, "open": 3.49, "multi": true},
    {"id": "23", "en": "Mango Matcha Latte", "fi": "Mango-matchalatte", "den": "Fruity mango flavour meets the green character of matcha. A new planned flavour.", "dfi": "Mangon hedelmäinen makumaailma kohtaa matchan vihreän luonteen. Uusi suunniteltu makuvaihtoehto.", "price": 3.99, "open": 3.49, "multi": true},
    {"id": "24", "en": "Vanilla Matcha Latte", "fi": "Vanilja-matchalatte", "den": "Rounded vanilla flavour and a mellow matcha latte. A new planned flavour.", "dfi": "Vaniljan pyöreä maku ja pehmeä matchalatte. Uusi suunniteltu makuvaihtoehto.", "price": 3.99, "open": 3.49, "multi": true},
    {"id": "25", "en": "Coconut Matcha Latte", "fi": "Kookos-matchalatte", "den": "A matcha latte inspired by coconut flavour. The milk or plant-based composition will be confirmed with the recipe.", "dfi": "Kookoksen makumaailmasta inspiroitunut matchalatte. Maidon tai kasvipohjan koostumus vahvistetaan reseptin mukana.", "price": 3.99, "open": 3.49, "multi": true},
    {"id": "26", "en": "Caramel Matcha Latte", "fi": "Karamelli-matchalatte", "den": "A sweet caramel note with green matcha flavour. A new planned flavour.", "dfi": "Karamellin makea vivahde ja matchan vihreä makumaailma. Uusi suunniteltu makuvaihtoehto.", "price": 3.99, "open": 3.49, "multi": true},
    {"id": "27", "en": "Hazelnut Milk", "fi": "Hasselpähkinämaito", "den": "A milk-based hazelnut-flavoured option without coffee.", "dfi": "Maitopohjainen, hasselpähkinän makuinen vaihtoehto ilman kahvia.", "price": 2.79, "open": 2.29, "multi": false},
    {"id": "28", "en": "Caramel Sea Salt Chocolate", "fi": "Suolakaramellikaakao", "den": "Rich cocoa with the sweet-and-salty flavour of salted caramel.", "dfi": "Kaakaon täyteläisyys ja suolakaramellin makean suolainen vivahde.", "price": 3.49, "open": 2.99, "multi": true},
    {"id": "29", "en": "Hazelnut Milk Chocolate", "fi": "Hasselpähkinäkaakao", "den": "Chocolate cocoa with a hazelnut flavour.", "dfi": "Suklainen kaakao ja hasselpähkinäinen makumaailma.", "price": 3.49, "open": 2.99, "multi": true},
    {"id": "30", "en": "Milk Chocolate", "fi": "Maitokaakao", "den": "Smooth milk-based cocoa. Your own moment without coffee.", "dfi": "Pehmeä, maitopohjainen kaakao. Oma hetki ilman kahvia.", "price": 3.29, "open": 2.79, "multi": true}
  ];

  var WELLNESS = {
    "pk":{"s":"light","c":"free","oat":true,"caffFree":true},
    "01":{"s":"zero","c":"high","oat":false,"zero":true},
    "02":{"s":"zero","c":"high","oat":false,"zero":true},
    "03":{"s":"zero","c":"mid","oat":true,"zero":true},
    "04":{"s":"light","c":"mid","oat":true},
    "05":{"s":"zero","c":"mid","oat":true,"zero":true},
    "06":{"s":"zero","c":"mid","oat":true,"zero":true},
    "07":{"s":"zero","c":"mid","oat":true,"zero":true},
    "08":{"s":"zero","c":"mid","oat":true,"zero":true},
    "09":{"s":"zero","c":"high","oat":true,"zero":true},
    "10":{"s":"zero","c":"mid","oat":true,"zero":true},
    "11":{"s":"sweet","c":"mid","oat":true},
    "12":{"s":"sweet","c":"mid","oat":true},
    "13":{"s":"sweet","c":"mid","oat":true},
    "14":{"s":"sweet","c":"mid","oat":true},
    "15":{"s":"sweet","c":"mid","oat":true},
    "16":{"s":"sweet","c":"mid","oat":true},
    "17":{"s":"sweet","c":"mid","oat":true},
    "18":{"s":"sweet","c":"mid","oat":true},
    "19":{"s":"sweet","c":"mid","oat":true},
    "20":{"s":"light","c":"mid","oat":true},
    "21":{"s":"light","c":"low","oat":true},
    "22":{"s":"sweet","c":"low","oat":true},
    "23":{"s":"sweet","c":"low","oat":true},
    "24":{"s":"sweet","c":"low","oat":true},
    "25":{"s":"light","c":"mid","oat":true},
    "26":{"s":"sweet","c":"low","oat":true},
    "27":{"s":"sweet","c":"free","oat":true,"caffFree":true},
    "28":{"s":"sweet","c":"free","oat":true,"caffFree":true},
    "29":{"s":"sweet","c":"free","oat":true,"caffFree":true},
    "30":{"s":"sweet","c":"free","oat":true,"caffFree":true}
  };

  var BAGS = [
    {
      id: "metallic-duo-250",
      en: "Metallic Duo Edition · 250 g",
      fi: "Metallic Duo Edition · 250 g",
      den: "Signature matte-black 100% Arabica pouch — balanced medium roast for everyday filter or espresso.",
      dfi: "Mattamusta 100 % Arabica -nimikkopussi — tasapainoinen keskipaahto arjen suodatin- tai espressohetkiin.",
      weight: "250 g",
      price: 13.90,
      stripeUrl: "https://buy.stripe.com/dRm00igwV5xJ7Pd6vZ5sA00",
      tag: "daily"
    },
    {
      id: "nordic-turquoise-250",
      en: "Nordic Turquoise · 250 g",
      fi: "Nordic Turquoise · 250 g",
      den: "Crisp, clean Nordic-style 100% Arabica in a matte-black Turquoise Lumi pouch.",
      dfi: "Raikas, puhdas pohjoismainen 100 % Arabica mattamustassa Turquoise Lumi -pussissa.",
      weight: "250 g",
      price: 12.90,
      stripeUrl: "https://buy.stripe.com/5kQ7sK3K9aS3fhFdYr5sA01",
      tag: "bright"
    },
    {
      id: "sakura-pink-250",
      en: "Sakura Pink · 250 g",
      fi: "Sakura Pink · 250 g",
      den: "Smooth, rounded 100% Arabica with gentle sweetness in a matte-black Sakura Pink Lumi pouch.",
      dfi: "Pehmeä, pyöreä 100 % Arabica hienovaraisella makeudella mattamustassa Sakura Pink Lumi -pussissa.",
      weight: "250 g",
      price: 12.90,
      stripeUrl: "https://buy.stripe.com/eVq5kCgwVbW7d9x9Ib5sA02",
      tag: "smooth"
    },
    {
      id: "lumi-duo-reserve-500",
      en: "Lumi Duo Reserve · 500 g",
      fi: "Lumi Duo Reserve · 500 g",
      den: "Double-size 500 g matte-black pouch for households and daily coffee lovers.",
      dfi: "Isompi 500 g mattamusta pussi koteihin ja päivittäiseen kahvinautintoon.",
      weight: "500 g",
      price: 14.90,
      stripeUrl: "https://buy.stripe.com/4gM8wObcB6BN0mL07B5sA03",
      tag: "home500"
    },
    {
      id: "office-blend-1kg",
      en: "Office Blend · 1 kg",
      fi: "Office Blend · 1 kg",
      den: "1 kg matte-black 100% Arabica pouch built for offices, studios and teams.",
      dfi: "1 kg mattamusta 100 % Arabica -pussi toimistoihin, studioihin ja tiimeille.",
      weight: "1 kg",
      price: 34.90,
      stripeUrl: "https://buy.stripe.com/7sY00i80paS3d9x8E75sA04",
      tag: "office"
    },
    {
      id: "nordic-trio-box",
      en: "Nordic Trio Discovery Box · 3 × 250 g",
      fi: "Nordic Trio Discovery Box · 3 × 250 g",
      den: "Try all three 250 g matte-black editions together — ideal for tasting or gifting.",
      dfi: "Kokeile kaikkia kolmea 250 g mattamustaa versiota yhdessä — täydellinen maisteluun tai lahjaksi.",
      weight: "3 × 250 g",
      price: 34.90,
      stripeUrl: "https://buy.stripe.com/8x2dR81C14tFd9xbQj5sA05",
      tag: "trio"
    }
  ];

  var BOXES = [
    { code: "S", en: "Small (S)", fi: "Small (S)", dims: "220 × 160 × 90 mm" },
    { code: "M", en: "Medium (M)", fi: "Medium (M)", dims: "310 × 230 × 125 mm" },
    { code: "L", en: "Large (L / B2B)", fi: "Large (L / B2B)", dims: "420 × 320 × 240 mm" }
  ];

  /* ---------- Unicode/Nordic-safe word boundary helpers ---------- */
  var W_START = "(?:^|[^a-z0-9äöåéèêëüïõ_])";
  var W_END = "(?:[^a-z0-9äöåéèêëüïõ_]|$)";

  function hasWord(q, altPattern) {
    return new RegExp(W_START + "(?:" + altPattern + ")" + W_END, "i").test(q);
  }

  function hasStem(q, stemPattern) {
    return new RegExp(W_START + "(?:" + stemPattern + ")[a-z0-9äöåéèêëüïõ]*", "i").test(q);
  }

  /* ---------- Language Detection (EN / FI with Finnish stem support) ---------- */
  function detectLang(query, pageLang) {
    var q = String(query || "").trim().toLowerCase();
    var fallback = pageLang === "fi" ? "fi" : "en";
    if (!q) return fallback;
    if (/(in finnish|suomeksi|suomea|puhu suomea)/i.test(q)) return "fi";
    if (/(in english|englanniksi|speak english)/i.test(q)) return "en";
    if (/[äöå]/i.test(q)) return "fi";
    if (hasWord(q, "mikä|mitä|mitkä|minkä|missä|miten|kuinka|onko|saako|voinko|voimmeko|haluan|suosittele|kerro|ovat|myytte|kiitos|moi|hei|terve|ilman|saksaan|suomeen|kotiin|lahjaksi|paypalilla|kortilla")) {
      return "fi";
    }
    if (hasStem(q, "kahvi|juoma|kaura|jääjuom|toimit|hinta|sokerit|kofeiinit|lahja|puss|laatik|kuppi|kupit|kupp|maino|näyt|maksutav|maksaa|valmist|aineks|allergeen|toimist|spons|kumppan|euroop|maailmanlaaj|suodatinjauhat|kokopap|karamellilat|vaniljalat|mansikkalat")) {
      return "fi";
    }
    if (hasWord(q, "what|where|how|can|do you|tell me|want|recommend|iced|coffee|drink|drinks|oat|vegan|ship|shipping|price|prices|delivery|thank|thanks|hello|hi|hey|menu|cold|sweet|matcha|bag|bags|box|boxes|cup|cups|payment|payments|paypal|brew|brewing|advertise|screens|office|founder|ingredients|allergens|sizes|size")) {
      return "en";
    }
    return fallback;
  }

  /* ---------- Drink Metadata Helpers ---------- */
  function byId(id) {
    for (var i = 0; i < MENU.length; i++) {
      if (MENU[i].id === id) return MENU[i];
    }
    return null;
  }

  function formatEuro(n, fi) {
    if (n == null) return "";
    return fi ? n.toFixed(2).replace(".", ",") + " €" : "€" + n.toFixed(2);
  }

  function drinkTags(d) {
    var n = (d.en + " " + d.fi + " " + d.den + " " + d.dfi).toLowerCase();
    var w = WELLNESS[d.id] || {};
    var hasCoffee = /espresso|americano|cappuccino|latte|flat white|mocha|mocaccino|macchiato|coffee|au lait/.test(n) && !/matcha|strawberry latte|mango latte|chai/.test(n) && d.id !== "pk" && !w.caffFree;
    var sweet = /caramel|vanilla|hazelnut|mocha|chocolate|strawberry|mango|coconut|pink|white coffee|macchiato/.test(n);
    var fruity = /strawberry|mango|pink|berry|coconut/.test(n);
    var creamy = /latte|cappuccino|flat white|au lait|mocha|chocolate|matcha|milk|pink|chai/.test(n);
    var bold = /espresso|americano|flat white|dry cappuccino/.test(n);
    return {
      iced: !!(d.multi || d.id === "pk"),
      hot: d.id !== "pk",
      oat: !!w.oat,
      noMilk: !w.oat,
      zeroSugar: !!(w.zero || !sweet),
      caffFree: !!w.caffFree || d.id === "pk",
      lowCaff: w.c === "low" || !!w.caffFree,
      noCoffee: !hasCoffee,
      matcha: /matcha|green tea/.test(n),
      chocolate: /chocolate|mocha|mocaccino|cocoa|kaakao|suklaa/.test(n),
      caramel: /caramel|karamelli/.test(n),
      vanilla: /vanilla|vanilja/.test(n),
      hazelnut: /hazelnut|hassel/.test(n),
      strawberry: /strawberry|mansikka/.test(n),
      mango: /mango/.test(n),
      coconut: /coconut|kookos/.test(n),
      chai: /chai/.test(n),
      sweet: sweet,
      fruity: fruity,
      creamy: creamy,
      bold: bold,
      classic: hasCoffee && !sweet && !/matcha|green tea|chai/.test(n),
      hay: n
    };
  }

  function drinkIngredients(d, lang) {
    var n = (d.en || "").toLowerCase();
    var fi = lang === "fi";
    var parts = [];
    if (/espresso|americano|cappuccino|latte|flat white|mocha|mocaccino|macchiato|coffee|au lait/.test(n) && !/matcha|strawberry latte|mango latte|chai/.test(n) && d.id !== "pk") {
      parts.push(fi ? "Tuore espresso" : "Freshly brewed espresso");
    }
    if (/green tea coffee/.test(n)) parts.push(fi ? "Vihreä tee -uute" : "Green tea infusion");
    if (/matcha/.test(n)) parts.push(fi ? "Matcha-vihreä tee" : "Matcha green tea");
    if (/chai/.test(n)) parts.push(fi ? "Mausteinen chai-tee" : "Spiced chai tea");
    if (/pink iced/.test(n)) parts.push(fi ? "Marjainen pink-juomapohja" : "Berry-inspired pink latte base");
    if (/chocolate|mocha|mocaccino/.test(n)) parts.push(fi ? "Kaakao / suklaapohja" : "Cocoa / chocolate base");
    if (WELLNESS[d.id] && WELLNESS[d.id].oat) parts.push(fi ? "Maito tai kaurajuoma" : "Dairy milk or oat drink");
    else if (d.id === "02") parts.push(fi ? "Suodatettu vesi" : "Filtered water");
    if (/caramel/.test(n)) parts.push(fi ? "Karamellisiirappi" : "Caramel flavouring");
    if (/sea salt/.test(n)) parts.push(fi ? "Ripaus merisuolaa" : "Hint of sea salt");
    if (/vanilla/.test(n)) parts.push(fi ? "Vaniljasiirappi" : "Vanilla flavouring");
    if (/hazelnut/.test(n)) parts.push(fi ? "Hasselpähkinämakusiirappi" : "Hazelnut flavouring");
    if (/strawberry/.test(n)) parts.push(fi ? "Mansikkasose / -maku" : "Strawberry flavouring");
    if (/mango/.test(n)) parts.push(fi ? "Mangomaku" : "Mango flavouring");
    if (/coconut/.test(n)) parts.push(fi ? "Kookosmaku" : "Coconut flavouring");
    if (d.multi || d.id === "pk") parts.push(fi ? "Jäät (jääjuomissa)" : "Ice (for iced serves)");
    return parts.join(" · ");
  }

  function drinkAllergens(d, lang) {
    var n = (d.en || "").toLowerCase();
    var fi = lang === "fi";
    var w = WELLNESS[d.id] || { oat: false };
    var notes = [];
    if (w.oat) {
      notes.push(fi
        ? "Maito (valinnainen kaurajuoma saatavilla — kauraystävällinen)"
        : "Milk (oat drink option available — oat-friendly)");
    } else {
      notes.push(fi ? "Ei lisättyä maitoa vakiona" : "No added milk by default");
    }
    if (/hazelnut/.test(n)) {
      notes.push(fi ? "Hasselpähkinämakusiirappi (tarkista pähkinäallergeenit ennen avausta)" : "Hazelnut flavouring (check nut allergen chart before launch)");
    }
    if (/chocolate|mocha|mocaccino/.test(n)) {
      notes.push(fi ? "Kaakaopohja voi sisältää maitoa tai soijaa" : "Chocolate base may contain milk or soy");
    }
    return notes.join(". ") + ".";
  }

  function serveLabel(d, lang) {
    var fi = lang === "fi";
    if (d.id === "pk") return fi ? "Kirkas jääkuppi" : "Clear iced cup";
    if (d.multi) return fi ? "Paperinen kuumakuppi tai kirkas jääkuppi" : "Paper hot cup or clear iced cup";
    return fi ? "Mattavalkoinen paperikuppi" : "Matte-white paper hot cup";
  }

  /* Find a specific named drink inside a question (handles EN & FI inflections like karamellilatten) */
  function findNamedDrink(q) {
    var best = null;
    var bestScore = 0;
    for (var i = 0; i < MENU.length; i++) {
      var d = MENU[i];
      var en = d.en.toLowerCase();
      var fi = d.fi.toLowerCase();
      var score = 0;
      if (q.indexOf(en) !== -1) score = Math.max(score, en.length + 10);
      if (q.indexOf(fi) !== -1) score = Math.max(score, fi.length + 10);
      /* Inflected Finnish stem e.g. karamellilatten -> karamellilatte */
      if (fi.length >= 6 && q.indexOf(fi.slice(0, fi.length - 1)) !== -1) {
        score = Math.max(score, fi.length + 6);
      }
      if (en.length >= 6 && q.indexOf(en.slice(0, en.length - 1)) !== -1) {
        score = Math.max(score, en.length + 4);
      }
      if (score > bestScore) {
        bestScore = score;
        best = d;
      }
    }
    return best;
  }

  function matchDrinks(query, chipId) {
    var q = String(query || "").toLowerCase().trim();
    var ids = [];
    if (chipId === "oat-iced") {
      return { kind: "oat-iced", ids: ["pk", "22", "11", "10", "09", "21"] };
    }
    if (chipId === "zero-sugar") {
      return { kind: "zero-sugar", ids: ["01", "02", "09", "06", "10", "03"] };
    }
    if (chipId === "caff-free") {
      return { kind: "caff-free", ids: ["pk", "23", "24", "26", "27", "28", "29"] };
    }

    var named = findNamedDrink(q);
    if (named) {
      ids.push(named.id);
    }

    var wantIced = hasWord(q, "iced|cold|refreshing|chill|summer") || hasStem(q, "jää|kylm|raik|kesä");
    var wantOat = hasWord(q, "oat|vegan|dairy-free|plant") || hasStem(q, "kaura|vegaan|maidot");
    var wantMatcha = hasStem(q, "matcha") || hasWord(q, "green tea") || hasStem(q, "vihreä");
    var wantChoc = hasWord(q, "chocolate|mocha|mocaccino|cocoa") || hasStem(q, "suklaa|kaakao|mokka");
    var wantCaramel = hasStem(q, "caramel|karamelli");
    var wantVanilla = hasStem(q, "vanilla|vanilja");
    var wantHazelnut = hasStem(q, "hazelnut|hassel");
    var wantFruit = hasWord(q, "strawberry|mango|coconut|pink|berry|fruity") || hasStem(q, "mansik|mango|kookos|marj");
    var wantCaffFree = hasWord(q, "decaf|caffeine-free|no caffeine|without coffee|no coffee") || hasStem(q, "kofeiinit|ilman kahvia|ilman kofeiinia");
    var wantZero = hasWord(q, "zero sugar|sugar-free|no sugar|unsweetened|black") || hasStem(q, "sokerit|ilman sokeria|mustana");
    var wantClassic = hasWord(q, "espresso|americano|cappuccino|flat white|strong|bold") || hasStem(q, "vahva|klassik");

    if (wantIced || wantOat || wantMatcha || wantChoc || wantCaramel || wantVanilla || wantHazelnut || wantFruit || wantCaffFree || wantZero || wantClassic) {
      for (var i = 0; i < MENU.length; i++) {
        var d = MENU[i];
        var tg = drinkTags(d);
        var sc = 0;
        if (wantIced && tg.iced) sc += 2;
        if (wantOat && tg.oat) sc += 2;
        if (wantMatcha && tg.matcha) sc += 4;
        if (wantChoc && tg.chocolate) sc += 4;
        if (wantCaramel && tg.caramel) sc += 4;
        if (wantVanilla && tg.vanilla) sc += 4;
        if (wantHazelnut && tg.hazelnut) sc += 4;
        if (wantFruit && tg.fruity) sc += 4;
        if (wantCaffFree && tg.caffFree) sc += 4;
        if (wantZero && tg.zeroSugar) sc += 3;
        if (wantClassic && tg.classic) sc += 3;
        if (sc >= 3 && ids.indexOf(d.id) === -1) ids.push(d.id);
      }
    }

    return { kind: ids.length ? "matched" : "featured", ids: ids.slice(0, 6) };
  }

  /* ---------- Interactive 1-Tap Drink & Bean Recommender ---------- */
  function getRecommenderSteps(lang) {
    var fi = lang === "fi";
    return [
      {
        key: "mode",
        title: fi ? "1/4 · Mitä tekee mieli?" : "1/4 · What are you in the mood for?",
        options: [
          { value: "hot", label: fi ? "Kuuma juoma" : "Hot drink" },
          { value: "iced", label: fi ? "Jääjuoma" : "Iced drink" },
          { value: "home", label: fi ? "Kahvipussi kotiin" : "Coffee bags for home" }
        ]
      },
      {
        key: "taste",
        title: fi ? "2/4 · Makuprofiili" : "2/4 · Flavour profile",
        options: [
          { value: "classic", label: fi ? "Klassinen kahvi" : "Classic coffee" },
          { value: "caramel", label: fi ? "Makea & karamelli" : "Sweet & caramel" },
          { value: "chocolate", label: fi ? "Suklaa & mokka" : "Chocolate & mocha" },
          { value: "matcha", label: fi ? "Matcha" : "Matcha" },
          { value: "fruity", label: fi ? "Marjaisa / hedelmäinen" : "Fruity & berry" }
        ]
      },
      {
        key: "milk",
        title: fi ? "3/4 · Maito tai kaurajuoma" : "3/4 · Milk preference",
        options: [
          { value: "oat", label: fi ? "Kaurajuoma" : "Oat drink" },
          { value: "dairy", label: fi ? "Maito" : "Dairy milk" },
          { value: "none", label: fi ? "Ei maitoa" : "No milk" }
        ]
      },
      {
        key: "caffeine",
        title: fi ? "4/4 · Kofeiini" : "4/4 · Caffeine",
        options: [
          { value: "regular", label: fi ? "Normaali" : "Regular" },
          { value: "low", label: fi ? "Vähemmän / kofeiiniton" : "Less or caffeine-free" }
        ]
      }
    ];
  }

  function getHomeBagStep(lang) {
    var fi = lang === "fi";
    return {
      key: "bagUse",
      title: fi ? "2/2 · Millaiseen käyttöön?" : "2/2 · How will you brew it?",
      options: [
        { value: "trio", label: fi ? "Maistelu / lahja (3 × 250 g)" : "Tasting or gift (3 × 250 g)" },
        { value: "daily", label: fi ? "Arjen kahvi (250 g)" : "Everyday cup (250 g)" },
        { value: "home500", label: fi ? "Kotiin isompi (500 g)" : "Home reserve (500 g)" },
        { value: "office", label: fi ? "Toimisto / tiimi (1 kg)" : "Office or team (1 kg)" }
      ]
    };
  }

  function recommend(prefs, lang) {
    var fi = lang === "fi";
    prefs = prefs || {};
    if (prefs.mode === "home") {
      var bagMap = {
        trio: ["nordic-trio-box", "metallic-duo-250", "sakura-pink-250"],
        daily: ["metallic-duo-250", "nordic-turquoise-250", "sakura-pink-250"],
        home500: ["lumi-duo-reserve-500", "nordic-trio-box"],
        office: ["office-blend-1kg", "lumi-duo-reserve-500"]
      };
      var bagIds = bagMap[prefs.bagUse] || ["nordic-trio-box", "metallic-duo-250", "lumi-duo-reserve-500"];
      var bags = bagIds.map(function (id) {
        for (var i = 0; i < BAGS.length; i++) if (BAGS[i].id === id) return BAGS[i];
        return null;
      }).filter(Boolean);
      var topBag = bags[0];
      return {
        kind: "bags",
        bags: bags,
        drinks: [],
        text: fi
          ? "Suositukseni kotiin on " + topBag.fi + " — 100 % Arabica mattamustassa pussissa (kokopapu tai suodatinjauhatus). Napauta nähdäksesi pussin kaupassa."
          : "My top pick for home is " + topBag.en + " — 100% Arabica in a matte-black pouch (whole bean or filter ground). Tap to view it in the store."
      };
    }

    var scored = MENU.map(function (d) {
      var tg = drinkTags(d);
      var s = 0;
      if (prefs.mode === "iced") s += tg.iced ? 5 : -6;
      if (prefs.mode === "hot") s += tg.hot ? 4 : -6;

      if (prefs.taste === "classic") s += tg.classic ? 6 : 0;
      else if (prefs.taste === "caramel") s += tg.caramel ? 7 : (tg.vanilla ? 3 : 0);
      else if (prefs.taste === "chocolate") s += tg.chocolate ? 7 : 0;
      else if (prefs.taste === "matcha") s += tg.matcha ? 8 : 0;
      else if (prefs.taste === "fruity") s += tg.fruity ? 7 : 0;

      if (prefs.milk === "none") s += tg.noMilk ? 6 : -4;
      else if (prefs.milk === "oat") s += tg.oat ? 4 : -2;
      else if (prefs.milk === "dairy") s += tg.oat ? 3 : 0;

      if (prefs.caffeine === "low") s += tg.caffFree ? 6 : (tg.lowCaff ? 4 : -4);
      else if (prefs.caffeine === "regular") s += !tg.caffFree ? 3 : 0;

      return { d: d, s: s };
    }).sort(function (a, b) { return b.s - a.s; });

    var picks = scored.slice(0, 3).map(function (x) { return x.d; });
    var top = picks[0];
    var topName = fi ? top.fi : top.en;
    var pairBag = prefs.taste === "fruity" || prefs.taste === "caramel"
      ? BAGS[2]
      : prefs.taste === "classic" ? BAGS[1] : BAGS[0];

    return {
      kind: "drinks",
      drinks: picks,
      bags: [pairBag],
      text: fi
        ? "Suosittelen sinulle: " + topName + " (" + serveLabel(top, "fi") + "). Napauta kuppia nähdäksesi ainekset ja allergeenit, tai kokeile kotiin " + pairBag.fi + "."
        : "My top pick for you is " + topName + " (" + serveLabel(top, "en") + "). Tap any cup for ingredients and allergens, or pair it at home with " + pairBag.en + "."
    };
  }


  /* PR #38: final public-reply guard. Never echo blocked brand or confidential terms. */
  /* Structural guards only: literal confidential terms are enforced at build/CI time, never shipped in client JS. */
  var PUBLIC_BLOCKLIST = [
    /lumi\s+ai/i,
    /ai\s+barista/i,
    /\bFI\d{2}(?:\s?\d{4}){3}\s?\d{2}\b/i,
    /\b\d{4}\s\d{4}\s\d{4}\s\d{2,4}\b/,
    /\b[A-Z]{2}\d{2}(?:\s?[A-Z0-9]{4}){3,7}(?:\s?[A-Z0-9]{1,4})?\b/,
    /[a-z0-9._%+-]+@gmail\.com/i
  ];

  function containsBlockedTerm(text) {
    var s = String(text == null ? "" : text);
    for (var i = 0; i < PUBLIC_BLOCKLIST.length; i++) {
      if (PUBLIC_BLOCKLIST[i].test(s)) return true;
    }
    return false;
  }

  function safePublicText(text, lang) {
    var s = String(text == null ? "" : text);
    if (!containsBlockedTerm(s)) return s;
    return lang === "fi"
      ? "Autan mielelläni Smart Cafén asioissa. Asiakaspalvelu: info@smartcafe.fi tai WhatsApp +358 41 312 7330."
      : "I'm happy to help with Smart Café. Customer service: info@smartcafe.fi or WhatsApp +358 41 312 7330.";
  }

  function guardAnswer(res) {
    if (!res || typeof res !== "object") return res;
    var lang = res.lang === "fi" ? "fi" : "en";
    if (res.text) res.text = safePublicText(res.text, lang);
    if (res.text) {
      try {
        var cleaned = cleanSpeechText(res.text);
        res.audioKey = neuralKeyFor(cleaned, lang);
      } catch (e) { res.audioKey = null; }
    }
    if (res.actions && res.actions.length) {
      res.actions = res.actions.filter(function (a) {
        return a && !containsBlockedTerm(a.label) && !containsBlockedTerm(a.href);
      });
    }
    return res;
  }

  /* ======================================================================
     PR #42 — Lumi Brain v1: Tier 1 client-side hybrid NLU (in-house, no network)
     Knowledge: lumi_knowledge_v1 (30 drinks, 6 store products, commerce/VAT, EN+FI)
     Pipeline: normalise -> typo/puhekieli map -> cluster + drink/SKU match ->
               multi-turn context carry -> KB-only answer -> legacy engine fallback
     ====================================================================== */
  var KB1 = {"intro":{"en":"Hi, I'm Lumi from Smart Café, from the happiest country in the world, Finland.","fi":"Hei, olen Lumi Smart Cafésta, maailman onnellisimmasta maasta, Suomesta."},"followOn":{"en":"We can help with our menu, coffee bags, shipping, VAT questions, gifts, and Scan & Brew with Live Lumi.","fi":"Autamme mielellämme menun, kahvipussien, toimituksen, ALV-kysymysten, lahjojen ja Scan & Brew with Live Lumi -hetken kanssa."},"menu":{"summary":{"en":"Our planned menu has 30 drinks in six categories: Classic coffees, Milk coffees, Flavoured lattes, Premium coffees, Matcha and green tea, and Milk and chocolate. Hot drinks are served in Smart Café paper cups and iced drinks in Smart Café clear plastic cups.","fi":"Suunnitellussa menussamme on 30 juomaa kuudessa kategoriassa: peruskahvit, maitokahvit, maustetut lattet, premiumkahvit, matcha ja vihreä tee sekä maito ja suklaa. Kuumat juomat tarjoillaan Smart Café -paperikupeissa ja jääjuomat Smart Café -kirkkaissa muovikupeissa."},"milk":{"en":"Yes — both regular dairy milk and oat milk are available. Oat milk is the plant-based option for our milk drinks. Espresso and Americano have no added milk by default. Final recipes and allergens will be confirmed before launch.","fi":"Kyllä — sekä tavallinen maito että kauramaito ovat saatavilla. Kauramaito on kasvipohjainen vaihtoehto maitoa sisältäviin juomiimme. Espressossa ja Americanossa ei ole lisättyä maitoa vakiona. Lopulliset reseptit ja allergeenit vahvistetaan ennen avausta."},"allergens":{"en":"Each drink card in our menu shows the planned allergens. Full verified allergens and nutrition (EU 1169/2011) are confirmed before launch. Drinks are prepared on shared equipment, so we cannot give an allergen-free guarantee. For allergen questions, contact us at info@smartcafe.fi or on WhatsApp at +358 41 312 7330.","fi":"Jokainen juomakortti menussamme näyttää suunnitellut allergeenit. Lopulliset allergeenit ja ravintoarvot (EU 1169/2011) vahvistetaan ennen avausta. Juomat valmistetaan samoilla laitteilla, joten emme voi taata allergeenittomuutta. Allergeenikysymykset: info@smartcafe.fi tai WhatsApp +358 41 312 7330."},"prices":{"en":"Menu prices on smartcafe.fi are indicative regular / planned opening prices incl. 13.5% VAT, confirmed before opening.","fi":"Menun hinnat smartcafe.fi-sivustolla ovat suuntaa antavia normaali- / suunniteltuja avaushintoja sis. ALV 13,5 %, ja ne vahvistetaan ennen avausta."}},"cups":{"mug":{"en":"We serve hot drinks in Smart Café paper cups and iced drinks in Smart Café clear plastic cups, made for easy grab-and-go.","fi":"Tarjoilemme kuumat juomat Smart Café -paperikupeissa ja jääjuomat Smart Café -kirkkaissa muovikupeissa, jotka sopivat helposti mukaan otettaviksi."},"size":{"en":"Exact ml cup size confirmed before launch.","fi":"Tarkka ml-koko vahvistetaan ennen avausta."}},"foam":{"en":"Our 3D Edible Foam Printing is available on hot foam drinks — add Turquoise Lumi or Pink Lumi, your logo, or a custom photo, printed right onto the foam.","fi":"Syötävä 3D-vaahtotulostuksemme on saatavilla kuumiin maitovaahtojuomiin — lisää turkoosi Lumi tai pinkki Lumi, oma logo tai kuva, joka tulostetaan suoraan vaahtoon."},"drinks":[{"id":"01","name":{"en":"Espresso","fi":"Espresso"},"cat":{"en":"Classic coffees","fi":"Peruskahvit"},"desc":{"en":"Full-bodied espresso with a smooth crema — a classic from the Smart Café Coffee Collection.","fi":"Täyteläinen espresso ja pehmeä crema – klassikko Smart Café Finland Oy:n omasta kahvivalikoimasta."},"serve":{"en":"Hot only","fi":"Vain kuuma"},"hot":true,"iced":false,"cups":{"en":"Hot only: Smart Café paper cup (exact ml size confirmed before launch)","fi":"Vain kuuma: Smart Café -kartonkikuppi (tarkka ml-koko vahvistetaan ennen avausta)"},"milkBased":false,"milk":{"en":"No added milk by default.","fi":"Ei lisättyä maitoa vakiona."},"ing":{"en":"Planned base: freshly ground coffee, filtered water. The full ingredient list is confirmed before launch.","fi":"Suunniteltu pohja: vastajauhettu kahvi, suodatettu vesi. Lopullinen ainesosaluettelo vahvistetaan ennen avausta."},"alg":{"en":"EU 1169/2011: Full verified allergens & nutrition are confirmed before launch. Prepared on shared equipment — no allergen-free guarantee.","fi":"EU 1169/2011: Lopulliset allergeenit ja ravintoarvot vahvistetaan ennen avausta. Valmistetaan samoilla laitteilla — allergeenittomuutta ei taata."},"cal":{"en":"Nutrition and calories are confirmed before launch; see smartcafe.fi.","fi":"Ravintoarvot ja kalorit vahvistetaan ennen avausta; katso smartcafe.fi."},"price":2.49,"open":1.99,"foam":{"en":"3D Edible Foam Printing is available on hot foam drinks; eligibility for this drink is confirmed before launch.","fi":"Syötävä 3D-vaahtotulostus on saatavilla kuumiin maitovaahtojuomiin; tämän juoman saatavuus vahvistetaan ennen avausta."}},{"id":"02","name":{"en":"Americano","fi":"Americano"},"cat":{"en":"Classic coffees","fi":"Peruskahvit"},"desc":{"en":"Espresso character, a longer coffee moment. Black, hot or over ice.","fi":"Espresson luonne, pidempi kahvihetki. Mustana kuumana tai jäillä."},"serve":{"en":"Hot or iced","fi":"Kuuma tai jääjuoma"},"hot":true,"iced":true,"cups":{"en":"Hot: Smart Café paper cup · Iced: Smart Café clear plastic cup (exact ml size confirmed before launch)","fi":"Kuuma: Smart Café -kartonkikuppi · Jääjuoma: Smart Café -kirkas muovikuppi (tarkka ml-koko vahvistetaan ennen avausta)"},"milkBased":false,"milk":{"en":"No added milk by default.","fi":"Ei lisättyä maitoa vakiona."},"ing":{"en":"Planned base: freshly ground coffee, water / ice (iced option). The full ingredient list is confirmed before launch.","fi":"Suunniteltu pohja: vastajauhettu kahvi, vesi / jää (jääjuomavaihtoehto). Lopullinen ainesosaluettelo vahvistetaan ennen avausta."},"alg":{"en":"EU 1169/2011: Full verified allergens & nutrition are confirmed before launch. Prepared on shared equipment — no allergen-free guarantee.","fi":"EU 1169/2011: Lopulliset allergeenit ja ravintoarvot vahvistetaan ennen avausta. Valmistetaan samoilla laitteilla — allergeenittomuutta ei taata."},"cal":{"en":"Nutrition and calories are confirmed before launch; see smartcafe.fi.","fi":"Ravintoarvot ja kalorit vahvistetaan ennen avausta; katso smartcafe.fi."},"price":2.79,"open":2.29,"foam":{"en":"3D Edible Foam Printing is available on hot foam drinks; eligibility for this drink is confirmed before launch.","fi":"Syötävä 3D-vaahtotulostus on saatavilla kuumiin maitovaahtojuomiin; tämän juoman saatavuus vahvistetaan ennen avausta."}},{"id":"03","name":{"en":"Café au Lait","fi":"Maitokahvi"},"cat":{"en":"Classic coffees","fi":"Peruskahvit"},"desc":{"en":"A gentle combination of coffee and milk for your everyday break.","fi":"Kahvin ja maidon lempeä yhdistelmä arjen taukoon."},"serve":{"en":"Hot only","fi":"Vain kuuma"},"hot":true,"iced":false,"cups":{"en":"Hot only: Smart Café paper cup (exact ml size confirmed before launch)","fi":"Vain kuuma: Smart Café -kartonkikuppi (tarkka ml-koko vahvistetaan ennen avausta)"},"milkBased":true,"milk":{"en":"Regular dairy milk or oat milk (plant-based option).","fi":"Tavallinen maito tai kauramaito (kasvipohjainen vaihtoehto)."},"ing":{"en":"Planned base: freshly ground coffee, milk or plant-based alternative, filtered water. The full ingredient list is confirmed before launch.","fi":"Suunniteltu pohja: vastajauhettu kahvi, maito tai kasvipohjainen vaihtoehto, suodatettu vesi. Lopullinen ainesosaluettelo vahvistetaan ennen avausta."},"alg":{"en":"Milk (dairy option). EU 1169/2011: Full verified allergens & nutrition are confirmed before launch. Prepared on shared equipment — no allergen-free guarantee.","fi":"Maito (maitovaihtoehto). EU 1169/2011: Lopulliset allergeenit ja ravintoarvot vahvistetaan ennen avausta. Valmistetaan samoilla laitteilla — allergeenittomuutta ei taata."},"cal":{"en":"Nutrition and calories are confirmed before launch; see smartcafe.fi.","fi":"Ravintoarvot ja kalorit vahvistetaan ennen avausta; katso smartcafe.fi."},"price":3.19,"open":2.69,"foam":{"en":"3D Edible Foam Printing is available on hot foam drinks; eligibility for this drink is confirmed before launch.","fi":"Syötävä 3D-vaahtotulostus on saatavilla kuumiin maitovaahtojuomiin; tämän juoman saatavuus vahvistetaan ennen avausta."}},{"id":"04","name":{"en":"Southeast Asian White Coffee","fi":"Kaakkoisaasialainen valkoinen kahvi"},"cat":{"en":"Classic coffees","fi":"Peruskahvit"},"desc":{"en":"A mellow white-coffee flavour profile inspired by Southeast Asian coffee traditions.","fi":"Valkoisen kahvin pehmeä makumaailma. Kaakkois-Aasian kahviperinteestä inspiroitunut vaihtoehto."},"serve":{"en":"Hot only","fi":"Vain kuuma"},"hot":true,"iced":false,"cups":{"en":"Hot only: Smart Café paper cup (exact ml size confirmed before launch)","fi":"Vain kuuma: Smart Café -kartonkikuppi (tarkka ml-koko vahvistetaan ennen avausta)"},"milkBased":true,"milk":{"en":"Regular dairy milk or oat milk (plant-based option).","fi":"Tavallinen maito tai kauramaito (kasvipohjainen vaihtoehto)."},"ing":{"en":"Planned base: freshly ground coffee, milk or plant-based alternative, filtered water. The full ingredient list is confirmed before launch.","fi":"Suunniteltu pohja: vastajauhettu kahvi, maito tai kasvipohjainen vaihtoehto, suodatettu vesi. Lopullinen ainesosaluettelo vahvistetaan ennen avausta."},"alg":{"en":"Milk (dairy option). EU 1169/2011: Full verified allergens & nutrition are confirmed before launch. Prepared on shared equipment — no allergen-free guarantee.","fi":"Maito (maitovaihtoehto). EU 1169/2011: Lopulliset allergeenit ja ravintoarvot vahvistetaan ennen avausta. Valmistetaan samoilla laitteilla — allergeenittomuutta ei taata."},"cal":{"en":"Nutrition and calories are confirmed before launch; see smartcafe.fi.","fi":"Ravintoarvot ja kalorit vahvistetaan ennen avausta; katso smartcafe.fi."},"price":3.49,"open":2.99,"foam":{"en":"3D Edible Foam Printing is available on hot foam drinks; eligibility for this drink is confirmed before launch.","fi":"Syötävä 3D-vaahtotulostus on saatavilla kuumiin maitovaahtojuomiin; tämän juoman saatavuus vahvistetaan ennen avausta."}},{"id":"05","name":{"en":"Americano Latte","fi":"Americano Latte"},"cat":{"en":"Milk coffees","fi":"Maitokahvit"},"desc":{"en":"A mellow meeting of a longer coffee and milk.","fi":"Pitkän kahvin ja maidon pehmeä kohtaaminen."},"serve":{"en":"Hot or iced","fi":"Kuuma tai jääjuoma"},"hot":true,"iced":true,"cups":{"en":"Hot: Smart Café paper cup · Iced: Smart Café clear plastic cup (exact ml size confirmed before launch)","fi":"Kuuma: Smart Café -kartonkikuppi · Jääjuoma: Smart Café -kirkas muovikuppi (tarkka ml-koko vahvistetaan ennen avausta)"},"milkBased":true,"milk":{"en":"Regular dairy milk or oat milk (plant-based option).","fi":"Tavallinen maito tai kauramaito (kasvipohjainen vaihtoehto)."},"ing":{"en":"Planned base: freshly ground coffee, milk or plant-based alternative, water / ice (iced option). The full ingredient list is confirmed before launch.","fi":"Suunniteltu pohja: vastajauhettu kahvi, maito tai kasvipohjainen vaihtoehto, vesi / jää (jääjuomavaihtoehto). Lopullinen ainesosaluettelo vahvistetaan ennen avausta."},"alg":{"en":"Milk (dairy option). EU 1169/2011: Full verified allergens & nutrition are confirmed before launch. Prepared on shared equipment — no allergen-free guarantee.","fi":"Maito (maitovaihtoehto). EU 1169/2011: Lopulliset allergeenit ja ravintoarvot vahvistetaan ennen avausta. Valmistetaan samoilla laitteilla — allergeenittomuutta ei taata."},"cal":{"en":"Nutrition and calories are confirmed before launch; see smartcafe.fi.","fi":"Ravintoarvot ja kalorit vahvistetaan ennen avausta; katso smartcafe.fi."},"price":3.29,"open":2.79,"foam":{"en":"3D Edible Foam Printing is available on hot foam drinks; eligibility for this drink is confirmed before launch.","fi":"Syötävä 3D-vaahtotulostus on saatavilla kuumiin maitovaahtojuomiin; tämän juoman saatavuus vahvistetaan ennen avausta."}},{"id":"06","name":{"en":"Cappuccino","fi":"Cappuccino"},"cat":{"en":"Milk coffees","fi":"Maitokahvit"},"desc":{"en":"Espresso, milk and airy milk foam in a classic combination.","fi":"Espressoa, maitoa ja ilmavaa maitovaahtoa klassiseen tapaan."},"serve":{"en":"Hot or iced","fi":"Kuuma tai jääjuoma"},"hot":true,"iced":true,"cups":{"en":"Hot: Smart Café paper cup · Iced: Smart Café clear plastic cup (exact ml size confirmed before launch)","fi":"Kuuma: Smart Café -kartonkikuppi · Jääjuoma: Smart Café -kirkas muovikuppi (tarkka ml-koko vahvistetaan ennen avausta)"},"milkBased":true,"milk":{"en":"Regular dairy milk or oat milk (plant-based option).","fi":"Tavallinen maito tai kauramaito (kasvipohjainen vaihtoehto)."},"ing":{"en":"Planned base: freshly ground coffee, milk or plant-based alternative, water / ice (iced option). The full ingredient list is confirmed before launch.","fi":"Suunniteltu pohja: vastajauhettu kahvi, maito tai kasvipohjainen vaihtoehto, vesi / jää (jääjuomavaihtoehto). Lopullinen ainesosaluettelo vahvistetaan ennen avausta."},"alg":{"en":"Milk (dairy option). EU 1169/2011: Full verified allergens & nutrition are confirmed before launch. Prepared on shared equipment — no allergen-free guarantee.","fi":"Maito (maitovaihtoehto). EU 1169/2011: Lopulliset allergeenit ja ravintoarvot vahvistetaan ennen avausta. Valmistetaan samoilla laitteilla — allergeenittomuutta ei taata."},"cal":{"en":"Nutrition and calories are confirmed before launch; see smartcafe.fi.","fi":"Ravintoarvot ja kalorit vahvistetaan ennen avausta; katso smartcafe.fi."},"price":3.29,"open":2.79,"foam":{"en":"3D Edible Foam Printing is available on hot foam drinks; eligibility for this drink is confirmed before launch.","fi":"Syötävä 3D-vaahtotulostus on saatavilla kuumiin maitovaahtojuomiin; tämän juoman saatavuus vahvistetaan ennen avausta."}},{"id":"07","name":{"en":"Dry Cappuccino","fi":"Kuiva cappuccino"},"cat":{"en":"Milk coffees","fi":"Maitokahvit"},"desc":{"en":"A foam-forward cappuccino with a light, airy texture.","fi":"Vaahtopainotteinen cappuccino sinulle, joka pidät ilmavasta rakenteesta."},"serve":{"en":"Hot only","fi":"Vain kuuma"},"hot":true,"iced":false,"cups":{"en":"Hot only: Smart Café paper cup (exact ml size confirmed before launch)","fi":"Vain kuuma: Smart Café -kartonkikuppi (tarkka ml-koko vahvistetaan ennen avausta)"},"milkBased":true,"milk":{"en":"Regular dairy milk or oat milk (plant-based option).","fi":"Tavallinen maito tai kauramaito (kasvipohjainen vaihtoehto)."},"ing":{"en":"Planned base: freshly ground coffee, milk or plant-based alternative, filtered water. The full ingredient list is confirmed before launch.","fi":"Suunniteltu pohja: vastajauhettu kahvi, maito tai kasvipohjainen vaihtoehto, suodatettu vesi. Lopullinen ainesosaluettelo vahvistetaan ennen avausta."},"alg":{"en":"Milk (dairy option). EU 1169/2011: Full verified allergens & nutrition are confirmed before launch. Prepared on shared equipment — no allergen-free guarantee.","fi":"Maito (maitovaihtoehto). EU 1169/2011: Lopulliset allergeenit ja ravintoarvot vahvistetaan ennen avausta. Valmistetaan samoilla laitteilla — allergeenittomuutta ei taata."},"cal":{"en":"Nutrition and calories are confirmed before launch; see smartcafe.fi.","fi":"Ravintoarvot ja kalorit vahvistetaan ennen avausta; katso smartcafe.fi."},"price":3.29,"open":2.79,"foam":{"en":"3D Edible Foam Printing is available on hot foam drinks; eligibility for this drink is confirmed before launch.","fi":"Syötävä 3D-vaahtotulostus on saatavilla kuumiin maitovaahtojuomiin; tämän juoman saatavuus vahvistetaan ennen avausta."}},{"id":"08","name":{"en":"Wet Cappuccino","fi":"Märkä cappuccino"},"cat":{"en":"Milk coffees","fi":"Maitokahvit"},"desc":{"en":"A milk-forward cappuccino with a smooth, full texture.","fi":"Maitopainotteinen cappuccino, jonka suutuntuma on pehmeä ja täyteläinen."},"serve":{"en":"Hot only","fi":"Vain kuuma"},"hot":true,"iced":false,"cups":{"en":"Hot only: Smart Café paper cup (exact ml size confirmed before launch)","fi":"Vain kuuma: Smart Café -kartonkikuppi (tarkka ml-koko vahvistetaan ennen avausta)"},"milkBased":true,"milk":{"en":"Regular dairy milk or oat milk (plant-based option).","fi":"Tavallinen maito tai kauramaito (kasvipohjainen vaihtoehto)."},"ing":{"en":"Planned base: freshly ground coffee, milk or plant-based alternative, filtered water. The full ingredient list is confirmed before launch.","fi":"Suunniteltu pohja: vastajauhettu kahvi, maito tai kasvipohjainen vaihtoehto, suodatettu vesi. Lopullinen ainesosaluettelo vahvistetaan ennen avausta."},"alg":{"en":"Milk (dairy option). EU 1169/2011: Full verified allergens & nutrition are confirmed before launch. Prepared on shared equipment — no allergen-free guarantee.","fi":"Maito (maitovaihtoehto). EU 1169/2011: Lopulliset allergeenit ja ravintoarvot vahvistetaan ennen avausta. Valmistetaan samoilla laitteilla — allergeenittomuutta ei taata."},"cal":{"en":"Nutrition and calories are confirmed before launch; see smartcafe.fi.","fi":"Ravintoarvot ja kalorit vahvistetaan ennen avausta; katso smartcafe.fi."},"price":3.29,"open":2.79,"foam":{"en":"3D Edible Foam Printing is available on hot foam drinks; eligibility for this drink is confirmed before launch.","fi":"Syötävä 3D-vaahtotulostus on saatavilla kuumiin maitovaahtojuomiin; tämän juoman saatavuus vahvistetaan ennen avausta."}},{"id":"09","name":{"en":"Flat White","fi":"Flat White"},"cat":{"en":"Milk coffees","fi":"Maitokahvit"},"desc":{"en":"Espresso flavour and finely textured milk foam in a balanced cup.","fi":"Espresson maku ja hienojakoinen maitovaahto tasapainoisessa kupissa."},"serve":{"en":"Hot or iced","fi":"Kuuma tai jääjuoma"},"hot":true,"iced":true,"cups":{"en":"Hot: Smart Café paper cup · Iced: Smart Café clear plastic cup (exact ml size confirmed before launch)","fi":"Kuuma: Smart Café -kartonkikuppi · Jääjuoma: Smart Café -kirkas muovikuppi (tarkka ml-koko vahvistetaan ennen avausta)"},"milkBased":true,"milk":{"en":"Regular dairy milk or oat milk (plant-based option).","fi":"Tavallinen maito tai kauramaito (kasvipohjainen vaihtoehto)."},"ing":{"en":"Planned base: freshly ground coffee, milk or plant-based alternative, water / ice (iced option). The full ingredient list is confirmed before launch.","fi":"Suunniteltu pohja: vastajauhettu kahvi, maito tai kasvipohjainen vaihtoehto, vesi / jää (jääjuomavaihtoehto). Lopullinen ainesosaluettelo vahvistetaan ennen avausta."},"alg":{"en":"Milk (dairy option). EU 1169/2011: Full verified allergens & nutrition are confirmed before launch. Prepared on shared equipment — no allergen-free guarantee.","fi":"Maito (maitovaihtoehto). EU 1169/2011: Lopulliset allergeenit ja ravintoarvot vahvistetaan ennen avausta. Valmistetaan samoilla laitteilla — allergeenittomuutta ei taata."},"cal":{"en":"Nutrition and calories are confirmed before launch; see smartcafe.fi.","fi":"Ravintoarvot ja kalorit vahvistetaan ennen avausta; katso smartcafe.fi."},"price":3.49,"open":2.99,"foam":{"en":"3D Edible Foam Printing is available on hot foam drinks; eligibility for this drink is confirmed before launch.","fi":"Syötävä 3D-vaahtotulostus on saatavilla kuumiin maitovaahtojuomiin; tämän juoman saatavuus vahvistetaan ennen avausta."}},{"id":"10","name":{"en":"Italian Latte","fi":"Italialainen latte"},"cat":{"en":"Milk coffees","fi":"Maitokahvit"},"desc":{"en":"A smooth classic of espresso and milk, also planned over ice.","fi":"Espresson ja maidon pehmeä klassikko. Myös jäillä suunniteltuun valikoimaan."},"serve":{"en":"Hot or iced","fi":"Kuuma tai jääjuoma"},"hot":true,"iced":true,"cups":{"en":"Hot: Smart Café paper cup · Iced: Smart Café clear plastic cup (exact ml size confirmed before launch)","fi":"Kuuma: Smart Café -kartonkikuppi · Jääjuoma: Smart Café -kirkas muovikuppi (tarkka ml-koko vahvistetaan ennen avausta)"},"milkBased":true,"milk":{"en":"Regular dairy milk or oat milk (plant-based option).","fi":"Tavallinen maito tai kauramaito (kasvipohjainen vaihtoehto)."},"ing":{"en":"Planned base: freshly ground coffee, milk or plant-based alternative, water / ice (iced option). The full ingredient list is confirmed before launch.","fi":"Suunniteltu pohja: vastajauhettu kahvi, maito tai kasvipohjainen vaihtoehto, vesi / jää (jääjuomavaihtoehto). Lopullinen ainesosaluettelo vahvistetaan ennen avausta."},"alg":{"en":"Milk (dairy option). EU 1169/2011: Full verified allergens & nutrition are confirmed before launch. Prepared on shared equipment — no allergen-free guarantee.","fi":"Maito (maitovaihtoehto). EU 1169/2011: Lopulliset allergeenit ja ravintoarvot vahvistetaan ennen avausta. Valmistetaan samoilla laitteilla — allergeenittomuutta ei taata."},"cal":{"en":"Nutrition and calories are confirmed before launch; see smartcafe.fi.","fi":"Ravintoarvot ja kalorit vahvistetaan ennen avausta; katso smartcafe.fi."},"price":3.49,"open":2.99,"foam":{"en":"3D Edible Foam Printing is available on hot foam drinks; eligibility for this drink is confirmed before launch.","fi":"Syötävä 3D-vaahtotulostus on saatavilla kuumiin maitovaahtojuomiin; tämän juoman saatavuus vahvistetaan ennen avausta."}},{"id":"11","name":{"en":"Caramel Latte","fi":"Karamellilatte"},"cat":{"en":"Flavoured lattes","fi":"Maustetut lattet"},"desc":{"en":"A mellow latte with sweet caramel flavour.","fi":"Latten pehmeyttä ja karamellin makeaa makua."},"serve":{"en":"Hot or iced","fi":"Kuuma tai jääjuoma"},"hot":true,"iced":true,"cups":{"en":"Hot: Smart Café paper cup · Iced: Smart Café clear plastic cup (exact ml size confirmed before launch)","fi":"Kuuma: Smart Café -kartonkikuppi · Jääjuoma: Smart Café -kirkas muovikuppi (tarkka ml-koko vahvistetaan ennen avausta)"},"milkBased":true,"milk":{"en":"Regular dairy milk or oat milk (plant-based option).","fi":"Tavallinen maito tai kauramaito (kasvipohjainen vaihtoehto)."},"ing":{"en":"Planned base: freshly ground coffee, milk or plant-based alternative, flavour syrup / seasoning, water / ice (iced option). The full ingredient list is confirmed before launch.","fi":"Suunniteltu pohja: vastajauhettu kahvi, maito tai kasvipohjainen vaihtoehto, makusiirappi / mauste, vesi / jää (jääjuomavaihtoehto). Lopullinen ainesosaluettelo vahvistetaan ennen avausta."},"alg":{"en":"Milk (dairy option). EU 1169/2011: Full verified allergens & nutrition are confirmed before launch. Prepared on shared equipment — no allergen-free guarantee.","fi":"Maito (maitovaihtoehto). EU 1169/2011: Lopulliset allergeenit ja ravintoarvot vahvistetaan ennen avausta. Valmistetaan samoilla laitteilla — allergeenittomuutta ei taata."},"cal":{"en":"Nutrition and calories are confirmed before launch; see smartcafe.fi.","fi":"Ravintoarvot ja kalorit vahvistetaan ennen avausta; katso smartcafe.fi."},"price":3.69,"open":3.19,"foam":{"en":"3D Edible Foam Printing is available on hot foam drinks; eligibility for this drink is confirmed before launch.","fi":"Syötävä 3D-vaahtotulostus on saatavilla kuumiin maitovaahtojuomiin; tämän juoman saatavuus vahvistetaan ennen avausta."}},{"id":"12","name":{"en":"Vanilla Latte","fi":"Vaniljalatte"},"cat":{"en":"Flavoured lattes","fi":"Maustetut lattet"},"desc":{"en":"A gentle milk coffee with a rounded vanilla flavour.","fi":"Maitokahvin lempeys kohtaa vaniljan pyöreän makumaailman."},"serve":{"en":"Hot or iced","fi":"Kuuma tai jääjuoma"},"hot":true,"iced":true,"cups":{"en":"Hot: Smart Café paper cup · Iced: Smart Café clear plastic cup (exact ml size confirmed before launch)","fi":"Kuuma: Smart Café -kartonkikuppi · Jääjuoma: Smart Café -kirkas muovikuppi (tarkka ml-koko vahvistetaan ennen avausta)"},"milkBased":true,"milk":{"en":"Regular dairy milk or oat milk (plant-based option).","fi":"Tavallinen maito tai kauramaito (kasvipohjainen vaihtoehto)."},"ing":{"en":"Planned base: freshly ground coffee, milk or plant-based alternative, flavour syrup / seasoning, water / ice (iced option). The full ingredient list is confirmed before launch.","fi":"Suunniteltu pohja: vastajauhettu kahvi, maito tai kasvipohjainen vaihtoehto, makusiirappi / mauste, vesi / jää (jääjuomavaihtoehto). Lopullinen ainesosaluettelo vahvistetaan ennen avausta."},"alg":{"en":"Milk (dairy option). EU 1169/2011: Full verified allergens & nutrition are confirmed before launch. Prepared on shared equipment — no allergen-free guarantee.","fi":"Maito (maitovaihtoehto). EU 1169/2011: Lopulliset allergeenit ja ravintoarvot vahvistetaan ennen avausta. Valmistetaan samoilla laitteilla — allergeenittomuutta ei taata."},"cal":{"en":"Nutrition and calories are confirmed before launch; see smartcafe.fi.","fi":"Ravintoarvot ja kalorit vahvistetaan ennen avausta; katso smartcafe.fi."},"price":3.69,"open":3.19,"foam":{"en":"3D Edible Foam Printing is available on hot foam drinks; eligibility for this drink is confirmed before launch.","fi":"Syötävä 3D-vaahtotulostus on saatavilla kuumiin maitovaahtojuomiin; tämän juoman saatavuus vahvistetaan ennen avausta."}},{"id":"13","name":{"en":"Hazelnut Latte","fi":"Hasselpähkinälatte"},"cat":{"en":"Flavoured lattes","fi":"Maustetut lattet"},"desc":{"en":"A soft latte base with a hazelnut flavour note.","fi":"Latten pehmeä pohja, hasselpähkinäinen makuvivahde."},"serve":{"en":"Hot or iced","fi":"Kuuma tai jääjuoma"},"hot":true,"iced":true,"cups":{"en":"Hot: Smart Café paper cup · Iced: Smart Café clear plastic cup (exact ml size confirmed before launch)","fi":"Kuuma: Smart Café -kartonkikuppi · Jääjuoma: Smart Café -kirkas muovikuppi (tarkka ml-koko vahvistetaan ennen avausta)"},"milkBased":true,"milk":{"en":"Regular dairy milk or oat milk (plant-based option).","fi":"Tavallinen maito tai kauramaito (kasvipohjainen vaihtoehto)."},"ing":{"en":"Planned base: freshly ground coffee, milk or plant-based alternative, flavour syrup / seasoning, water / ice (iced option). The full ingredient list is confirmed before launch.","fi":"Suunniteltu pohja: vastajauhettu kahvi, maito tai kasvipohjainen vaihtoehto, makusiirappi / mauste, vesi / jää (jääjuomavaihtoehto). Lopullinen ainesosaluettelo vahvistetaan ennen avausta."},"alg":{"en":"Milk (dairy option) · Tree nuts / hazelnut flavouring (verify final spec). EU 1169/2011: Full verified allergens & nutrition are confirmed before launch. Prepared on shared equipment — no allergen-free guarantee.","fi":"Maito (maitovaihtoehto) · Pähkinät / hasselpähkinäaromi (vahvistetaan ennen avausta). EU 1169/2011: Lopulliset allergeenit ja ravintoarvot vahvistetaan ennen avausta. Valmistetaan samoilla laitteilla — allergeenittomuutta ei taata."},"cal":{"en":"Nutrition and calories are confirmed before launch; see smartcafe.fi.","fi":"Ravintoarvot ja kalorit vahvistetaan ennen avausta; katso smartcafe.fi."},"price":3.69,"open":3.19,"foam":{"en":"3D Edible Foam Printing is available on hot foam drinks; eligibility for this drink is confirmed before launch.","fi":"Syötävä 3D-vaahtotulostus on saatavilla kuumiin maitovaahtojuomiin; tämän juoman saatavuus vahvistetaan ennen avausta."}},{"id":"14","name":{"en":"Caramel Sea Salt Latte","fi":"Suolakaramellilatte"},"cat":{"en":"Flavoured lattes","fi":"Maustetut lattet"},"desc":{"en":"Sweet caramel and a salty note in a smooth latte.","fi":"Makean karamellin ja suolaisen vivahteen yhdistelmä lattejuomassa."},"serve":{"en":"Hot or iced","fi":"Kuuma tai jääjuoma"},"hot":true,"iced":true,"cups":{"en":"Hot: Smart Café paper cup · Iced: Smart Café clear plastic cup (exact ml size confirmed before launch)","fi":"Kuuma: Smart Café -kartonkikuppi · Jääjuoma: Smart Café -kirkas muovikuppi (tarkka ml-koko vahvistetaan ennen avausta)"},"milkBased":true,"milk":{"en":"Regular dairy milk or oat milk (plant-based option).","fi":"Tavallinen maito tai kauramaito (kasvipohjainen vaihtoehto)."},"ing":{"en":"Planned base: freshly ground coffee, milk or plant-based alternative, flavour syrup / seasoning, water / ice (iced option). The full ingredient list is confirmed before launch.","fi":"Suunniteltu pohja: vastajauhettu kahvi, maito tai kasvipohjainen vaihtoehto, makusiirappi / mauste, vesi / jää (jääjuomavaihtoehto). Lopullinen ainesosaluettelo vahvistetaan ennen avausta."},"alg":{"en":"Milk (dairy option). EU 1169/2011: Full verified allergens & nutrition are confirmed before launch. Prepared on shared equipment — no allergen-free guarantee.","fi":"Maito (maitovaihtoehto). EU 1169/2011: Lopulliset allergeenit ja ravintoarvot vahvistetaan ennen avausta. Valmistetaan samoilla laitteilla — allergeenittomuutta ei taata."},"cal":{"en":"Nutrition and calories are confirmed before launch; see smartcafe.fi.","fi":"Ravintoarvot ja kalorit vahvistetaan ennen avausta; katso smartcafe.fi."},"price":3.89,"open":3.39,"foam":{"en":"3D Edible Foam Printing is available on hot foam drinks; eligibility for this drink is confirmed before launch.","fi":"Syötävä 3D-vaahtotulostus on saatavilla kuumiin maitovaahtojuomiin; tämän juoman saatavuus vahvistetaan ennen avausta."}},{"id":"15","name":{"en":"Mocha","fi":"Mokka"},"cat":{"en":"Premium coffees","fi":"Premiumkahvit"},"desc":{"en":"A rich meeting of coffee and chocolate.","fi":"Kahvin ja suklaan täyteläinen kohtaaminen."},"serve":{"en":"Hot or iced","fi":"Kuuma tai jääjuoma"},"hot":true,"iced":true,"cups":{"en":"Hot: Smart Café paper cup · Iced: Smart Café clear plastic cup (exact ml size confirmed before launch)","fi":"Kuuma: Smart Café -kartonkikuppi · Jääjuoma: Smart Café -kirkas muovikuppi (tarkka ml-koko vahvistetaan ennen avausta)"},"milkBased":true,"milk":{"en":"Regular dairy milk or oat milk (plant-based option).","fi":"Tavallinen maito tai kauramaito (kasvipohjainen vaihtoehto)."},"ing":{"en":"Planned base: freshly ground coffee, cocoa / chocolate blend, milk or plant-based alternative, water / ice (iced option). The full ingredient list is confirmed before launch.","fi":"Suunniteltu pohja: vastajauhettu kahvi, kaakao / suklaasekoitus, maito tai kasvipohjainen vaihtoehto, vesi / jää (jääjuomavaihtoehto). Lopullinen ainesosaluettelo vahvistetaan ennen avausta."},"alg":{"en":"Milk (dairy option) · May contain milk / soy traces. EU 1169/2011: Full verified allergens & nutrition are confirmed before launch. Prepared on shared equipment — no allergen-free guarantee.","fi":"Maito (maitovaihtoehto) · Saattaa sisältää jäämiä maidosta / soijasta. EU 1169/2011: Lopulliset allergeenit ja ravintoarvot vahvistetaan ennen avausta. Valmistetaan samoilla laitteilla — allergeenittomuutta ei taata."},"cal":{"en":"Nutrition and calories are confirmed before launch; see smartcafe.fi.","fi":"Ravintoarvot ja kalorit vahvistetaan ennen avausta; katso smartcafe.fi."},"price":3.79,"open":3.29,"foam":{"en":"3D Edible Foam Printing is available on hot foam drinks; eligibility for this drink is confirmed before launch.","fi":"Syötävä 3D-vaahtotulostus on saatavilla kuumiin maitovaahtojuomiin; tämän juoman saatavuus vahvistetaan ennen avausta."}},{"id":"16","name":{"en":"Caramel Macchiato","fi":"Karamellimacchiato"},"cat":{"en":"Premium coffees","fi":"Premiumkahvit"},"desc":{"en":"Layers of espresso, milk and caramel flavour.","fi":"Espresson, maidon ja karamellin kerroksellinen makumaailma."},"serve":{"en":"Hot or iced","fi":"Kuuma tai jääjuoma"},"hot":true,"iced":true,"cups":{"en":"Hot: Smart Café paper cup · Iced: Smart Café clear plastic cup (exact ml size confirmed before launch)","fi":"Kuuma: Smart Café -kartonkikuppi · Jääjuoma: Smart Café -kirkas muovikuppi (tarkka ml-koko vahvistetaan ennen avausta)"},"milkBased":true,"milk":{"en":"Regular dairy milk or oat milk (plant-based option).","fi":"Tavallinen maito tai kauramaito (kasvipohjainen vaihtoehto)."},"ing":{"en":"Planned base: freshly ground coffee, milk or plant-based alternative, flavour syrup / seasoning, water / ice (iced option). The full ingredient list is confirmed before launch.","fi":"Suunniteltu pohja: vastajauhettu kahvi, maito tai kasvipohjainen vaihtoehto, makusiirappi / mauste, vesi / jää (jääjuomavaihtoehto). Lopullinen ainesosaluettelo vahvistetaan ennen avausta."},"alg":{"en":"Milk (dairy option). EU 1169/2011: Full verified allergens & nutrition are confirmed before launch. Prepared on shared equipment — no allergen-free guarantee.","fi":"Maito (maitovaihtoehto). EU 1169/2011: Lopulliset allergeenit ja ravintoarvot vahvistetaan ennen avausta. Valmistetaan samoilla laitteilla — allergeenittomuutta ei taata."},"cal":{"en":"Nutrition and calories are confirmed before launch; see smartcafe.fi.","fi":"Ravintoarvot ja kalorit vahvistetaan ennen avausta; katso smartcafe.fi."},"price":3.79,"open":3.29,"foam":{"en":"3D Edible Foam Printing is available on hot foam drinks; eligibility for this drink is confirmed before launch.","fi":"Syötävä 3D-vaahtotulostus on saatavilla kuumiin maitovaahtojuomiin; tämän juoman saatavuus vahvistetaan ennen avausta."}},{"id":"17","name":{"en":"Middle Eastern Mocaccino","fi":"Lähi-idän mocaccino"},"cat":{"en":"Premium coffees","fi":"Premiumkahvit"},"desc":{"en":"A mocaccino inspired by Middle Eastern flavours. The recipe will be confirmed before launch.","fi":"Mocaccino Lähi-idän makumaailmasta inspiroituneena. Resepti tarkentuu ennen avausta."},"serve":{"en":"Hot only","fi":"Vain kuuma"},"hot":true,"iced":false,"cups":{"en":"Hot only: Smart Café paper cup (exact ml size confirmed before launch)","fi":"Vain kuuma: Smart Café -kartonkikuppi (tarkka ml-koko vahvistetaan ennen avausta)"},"milkBased":true,"milk":{"en":"Regular dairy milk or oat milk (plant-based option).","fi":"Tavallinen maito tai kauramaito (kasvipohjainen vaihtoehto)."},"ing":{"en":"Planned base: freshly ground coffee, cocoa / chocolate blend, milk or plant-based alternative, filtered water. The full ingredient list is confirmed before launch.","fi":"Suunniteltu pohja: vastajauhettu kahvi, kaakao / suklaasekoitus, maito tai kasvipohjainen vaihtoehto, suodatettu vesi. Lopullinen ainesosaluettelo vahvistetaan ennen avausta."},"alg":{"en":"Milk (dairy option) · May contain milk / soy traces. EU 1169/2011: Full verified allergens & nutrition are confirmed before launch. Prepared on shared equipment — no allergen-free guarantee.","fi":"Maito (maitovaihtoehto) · Saattaa sisältää jäämiä maidosta / soijasta. EU 1169/2011: Lopulliset allergeenit ja ravintoarvot vahvistetaan ennen avausta. Valmistetaan samoilla laitteilla — allergeenittomuutta ei taata."},"cal":{"en":"Nutrition and calories are confirmed before launch; see smartcafe.fi.","fi":"Ravintoarvot ja kalorit vahvistetaan ennen avausta; katso smartcafe.fi."},"price":3.79,"open":3.29,"foam":{"en":"3D Edible Foam Printing is available on hot foam drinks; eligibility for this drink is confirmed before launch.","fi":"Syötävä 3D-vaahtotulostus on saatavilla kuumiin maitovaahtojuomiin; tämän juoman saatavuus vahvistetaan ennen avausta."}},{"id":"18","name":{"en":"Caramel Sea Salt Mocha","fi":"Suolakaramellimokka"},"cat":{"en":"Premium coffees","fi":"Premiumkahvit"},"desc":{"en":"Chocolate mocha, sweet caramel and a salty note.","fi":"Suklaista mokkaa, karamellin makeutta ja suolaista vivahdetta."},"serve":{"en":"Hot or iced","fi":"Kuuma tai jääjuoma"},"hot":true,"iced":true,"cups":{"en":"Hot: Smart Café paper cup · Iced: Smart Café clear plastic cup (exact ml size confirmed before launch)","fi":"Kuuma: Smart Café -kartonkikuppi · Jääjuoma: Smart Café -kirkas muovikuppi (tarkka ml-koko vahvistetaan ennen avausta)"},"milkBased":true,"milk":{"en":"Regular dairy milk or oat milk (plant-based option).","fi":"Tavallinen maito tai kauramaito (kasvipohjainen vaihtoehto)."},"ing":{"en":"Planned base: freshly ground coffee, cocoa / chocolate blend, milk or plant-based alternative, flavour syrup / seasoning, water / ice (iced option). The full ingredient list is confirmed before launch.","fi":"Suunniteltu pohja: vastajauhettu kahvi, kaakao / suklaasekoitus, maito tai kasvipohjainen vaihtoehto, makusiirappi / mauste, vesi / jää (jääjuomavaihtoehto). Lopullinen ainesosaluettelo vahvistetaan ennen avausta."},"alg":{"en":"Milk (dairy option) · May contain milk / soy traces. EU 1169/2011: Full verified allergens & nutrition are confirmed before launch. Prepared on shared equipment — no allergen-free guarantee.","fi":"Maito (maitovaihtoehto) · Saattaa sisältää jäämiä maidosta / soijasta. EU 1169/2011: Lopulliset allergeenit ja ravintoarvot vahvistetaan ennen avausta. Valmistetaan samoilla laitteilla — allergeenittomuutta ei taata."},"cal":{"en":"Nutrition and calories are confirmed before launch; see smartcafe.fi.","fi":"Ravintoarvot ja kalorit vahvistetaan ennen avausta; katso smartcafe.fi."},"price":3.99,"open":3.49,"foam":{"en":"3D Edible Foam Printing is available on hot foam drinks; eligibility for this drink is confirmed before launch.","fi":"Syötävä 3D-vaahtotulostus on saatavilla kuumiin maitovaahtojuomiin; tämän juoman saatavuus vahvistetaan ennen avausta."}},{"id":"19","name":{"en":"Japanese Green Tea Coffee","fi":"Japanilainen vihreä tee -kahvi"},"cat":{"en":"Matcha and green tea","fi":"Matcha ja vihreä tee"},"desc":{"en":"A planned combination of green tea and coffee. The recipe will be confirmed before launch.","fi":"Vihreän teen ja kahvin suunniteltu yhdistelmä. Resepti vahvistetaan ennen avausta."},"serve":{"en":"Hot only","fi":"Vain kuuma"},"hot":true,"iced":false,"cups":{"en":"Hot only: Smart Café paper cup (exact ml size confirmed before launch)","fi":"Vain kuuma: Smart Café -kartonkikuppi (tarkka ml-koko vahvistetaan ennen avausta)"},"milkBased":true,"milk":{"en":"Regular dairy milk or oat milk (plant-based option).","fi":"Tavallinen maito tai kauramaito (kasvipohjainen vaihtoehto)."},"ing":{"en":"Planned base: matcha / green tea blend, milk or plant-based alternative, filtered water. The full ingredient list is confirmed before launch.","fi":"Suunniteltu pohja: matcha / vihreä tee -sekoitus, maito tai kasvipohjainen vaihtoehto, suodatettu vesi. Lopullinen ainesosaluettelo vahvistetaan ennen avausta."},"alg":{"en":"Milk (dairy option). EU 1169/2011: Full verified allergens & nutrition are confirmed before launch. Prepared on shared equipment — no allergen-free guarantee.","fi":"Maito (maitovaihtoehto). EU 1169/2011: Lopulliset allergeenit ja ravintoarvot vahvistetaan ennen avausta. Valmistetaan samoilla laitteilla — allergeenittomuutta ei taata."},"cal":{"en":"Nutrition and calories are confirmed before launch; see smartcafe.fi.","fi":"Ravintoarvot ja kalorit vahvistetaan ennen avausta; katso smartcafe.fi."},"price":3.99,"open":3.49,"foam":{"en":"3D Edible Foam Printing is available on hot foam drinks; eligibility for this drink is confirmed before launch.","fi":"Syötävä 3D-vaahtotulostus on saatavilla kuumiin maitovaahtojuomiin; tämän juoman saatavuus vahvistetaan ennen avausta."}},{"id":"20","name":{"en":"Hazelnut Matcha Latte","fi":"Hasselpähkinä-matchalatte"},"cat":{"en":"Matcha and green tea","fi":"Matcha ja vihreä tee"},"desc":{"en":"Green matcha flavour and a hazelnut note with the softness of milk.","fi":"Matchan vihreä makumaailma ja hasselpähkinäinen vivahde maidon pehmeydessä."},"serve":{"en":"Hot or iced","fi":"Kuuma tai jääjuoma"},"hot":true,"iced":true,"cups":{"en":"Hot: Smart Café paper cup · Iced: Smart Café clear plastic cup (exact ml size confirmed before launch)","fi":"Kuuma: Smart Café -kartonkikuppi · Jääjuoma: Smart Café -kirkas muovikuppi (tarkka ml-koko vahvistetaan ennen avausta)"},"milkBased":true,"milk":{"en":"Regular dairy milk or oat milk (plant-based option).","fi":"Tavallinen maito tai kauramaito (kasvipohjainen vaihtoehto)."},"ing":{"en":"Planned base: matcha / green tea blend, milk or plant-based alternative, flavour syrup / seasoning, water / ice (iced option). The full ingredient list is confirmed before launch.","fi":"Suunniteltu pohja: matcha / vihreä tee -sekoitus, maito tai kasvipohjainen vaihtoehto, makusiirappi / mauste, vesi / jää (jääjuomavaihtoehto). Lopullinen ainesosaluettelo vahvistetaan ennen avausta."},"alg":{"en":"Milk (dairy option) · Tree nuts / hazelnut flavouring (verify final spec). EU 1169/2011: Full verified allergens & nutrition are confirmed before launch. Prepared on shared equipment — no allergen-free guarantee.","fi":"Maito (maitovaihtoehto) · Pähkinät / hasselpähkinäaromi (vahvistetaan ennen avausta). EU 1169/2011: Lopulliset allergeenit ja ravintoarvot vahvistetaan ennen avausta. Valmistetaan samoilla laitteilla — allergeenittomuutta ei taata."},"cal":{"en":"Nutrition and calories are confirmed before launch; see smartcafe.fi.","fi":"Ravintoarvot ja kalorit vahvistetaan ennen avausta; katso smartcafe.fi."},"price":3.99,"open":3.49,"foam":{"en":"3D Edible Foam Printing is available on hot foam drinks; eligibility for this drink is confirmed before launch.","fi":"Syötävä 3D-vaahtotulostus on saatavilla kuumiin maitovaahtojuomiin; tämän juoman saatavuus vahvistetaan ennen avausta."}},{"id":"21","name":{"en":"Matcha Latte","fi":"Matchalatte"},"cat":{"en":"Matcha and green tea","fi":"Matcha ja vihreä tee"},"desc":{"en":"The green character of matcha with the softness of milk. A classic matcha latte planned hot or iced.","fi":"Matchan vihreä makumaailma ja maidon pehmeys. Klassinen matchalatte kuumana tai jäillä suunniteltuun valikoimaan."},"serve":{"en":"Hot or iced","fi":"Kuuma tai jääjuoma"},"hot":true,"iced":true,"cups":{"en":"Hot: Smart Café paper cup · Iced: Smart Café clear plastic cup (exact ml size confirmed before launch)","fi":"Kuuma: Smart Café -kartonkikuppi · Jääjuoma: Smart Café -kirkas muovikuppi (tarkka ml-koko vahvistetaan ennen avausta)"},"milkBased":true,"milk":{"en":"Regular dairy milk or oat milk (plant-based option).","fi":"Tavallinen maito tai kauramaito (kasvipohjainen vaihtoehto)."},"ing":{"en":"Planned base: matcha / green tea blend, milk or plant-based alternative, water / ice (iced option). The full ingredient list is confirmed before launch.","fi":"Suunniteltu pohja: matcha / vihreä tee -sekoitus, maito tai kasvipohjainen vaihtoehto, vesi / jää (jääjuomavaihtoehto). Lopullinen ainesosaluettelo vahvistetaan ennen avausta."},"alg":{"en":"Milk (dairy option). EU 1169/2011: Full verified allergens & nutrition are confirmed before launch. Prepared on shared equipment — no allergen-free guarantee.","fi":"Maito (maitovaihtoehto). EU 1169/2011: Lopulliset allergeenit ja ravintoarvot vahvistetaan ennen avausta. Valmistetaan samoilla laitteilla — allergeenittomuutta ei taata."},"cal":{"en":"Nutrition and calories are confirmed before launch; see smartcafe.fi.","fi":"Ravintoarvot ja kalorit vahvistetaan ennen avausta; katso smartcafe.fi."},"price":3.99,"open":3.49,"foam":{"en":"3D Edible Foam Printing is available on hot foam drinks; eligibility for this drink is confirmed before launch.","fi":"Syötävä 3D-vaahtotulostus on saatavilla kuumiin maitovaahtojuomiin; tämän juoman saatavuus vahvistetaan ennen avausta."}},{"id":"22","name":{"en":"Strawberry Matcha Latte","fi":"Mansikka-matchalatte"},"cat":{"en":"Matcha and green tea","fi":"Matcha ja vihreä tee"},"desc":{"en":"Strawberry notes, a soft milk base and green matcha. A new planned flavour.","fi":"Mansikan marjaisuutta, pehmeää maitopohjaa ja vihreää matchaa. Uusi suunniteltu makuvaihtoehto."},"serve":{"en":"Hot or iced","fi":"Kuuma tai jääjuoma"},"hot":true,"iced":true,"cups":{"en":"Hot: Smart Café paper cup · Iced: Smart Café clear plastic cup (exact ml size confirmed before launch)","fi":"Kuuma: Smart Café -kartonkikuppi · Jääjuoma: Smart Café -kirkas muovikuppi (tarkka ml-koko vahvistetaan ennen avausta)"},"milkBased":true,"milk":{"en":"Regular dairy milk or oat milk (plant-based option).","fi":"Tavallinen maito tai kauramaito (kasvipohjainen vaihtoehto)."},"ing":{"en":"Planned base: matcha / green tea blend, milk or plant-based alternative, flavour syrup / seasoning, water / ice (iced option). The full ingredient list is confirmed before launch.","fi":"Suunniteltu pohja: matcha / vihreä tee -sekoitus, maito tai kasvipohjainen vaihtoehto, makusiirappi / mauste, vesi / jää (jääjuomavaihtoehto). Lopullinen ainesosaluettelo vahvistetaan ennen avausta."},"alg":{"en":"Milk (dairy option). EU 1169/2011: Full verified allergens & nutrition are confirmed before launch. Prepared on shared equipment — no allergen-free guarantee.","fi":"Maito (maitovaihtoehto). EU 1169/2011: Lopulliset allergeenit ja ravintoarvot vahvistetaan ennen avausta. Valmistetaan samoilla laitteilla — allergeenittomuutta ei taata."},"cal":{"en":"Nutrition and calories are confirmed before launch; see smartcafe.fi.","fi":"Ravintoarvot ja kalorit vahvistetaan ennen avausta; katso smartcafe.fi."},"price":3.99,"open":3.49,"foam":{"en":"3D Edible Foam Printing is available on hot foam drinks; eligibility for this drink is confirmed before launch.","fi":"Syötävä 3D-vaahtotulostus on saatavilla kuumiin maitovaahtojuomiin; tämän juoman saatavuus vahvistetaan ennen avausta."}},{"id":"23","name":{"en":"Mango Matcha Latte","fi":"Mango-matchalatte"},"cat":{"en":"Matcha and green tea","fi":"Matcha ja vihreä tee"},"desc":{"en":"Fruity mango flavour meets the green character of matcha. A new planned flavour.","fi":"Mangon hedelmäinen makumaailma kohtaa matchan vihreän luonteen. Uusi suunniteltu makuvaihtoehto."},"serve":{"en":"Hot or iced","fi":"Kuuma tai jääjuoma"},"hot":true,"iced":true,"cups":{"en":"Hot: Smart Café paper cup · Iced: Smart Café clear plastic cup (exact ml size confirmed before launch)","fi":"Kuuma: Smart Café -kartonkikuppi · Jääjuoma: Smart Café -kirkas muovikuppi (tarkka ml-koko vahvistetaan ennen avausta)"},"milkBased":true,"milk":{"en":"Regular dairy milk or oat milk (plant-based option).","fi":"Tavallinen maito tai kauramaito (kasvipohjainen vaihtoehto)."},"ing":{"en":"Planned base: matcha / green tea blend, milk or plant-based alternative, flavour syrup / seasoning, water / ice (iced option). The full ingredient list is confirmed before launch.","fi":"Suunniteltu pohja: matcha / vihreä tee -sekoitus, maito tai kasvipohjainen vaihtoehto, makusiirappi / mauste, vesi / jää (jääjuomavaihtoehto). Lopullinen ainesosaluettelo vahvistetaan ennen avausta."},"alg":{"en":"Milk (dairy option). EU 1169/2011: Full verified allergens & nutrition are confirmed before launch. Prepared on shared equipment — no allergen-free guarantee.","fi":"Maito (maitovaihtoehto). EU 1169/2011: Lopulliset allergeenit ja ravintoarvot vahvistetaan ennen avausta. Valmistetaan samoilla laitteilla — allergeenittomuutta ei taata."},"cal":{"en":"Nutrition and calories are confirmed before launch; see smartcafe.fi.","fi":"Ravintoarvot ja kalorit vahvistetaan ennen avausta; katso smartcafe.fi."},"price":3.99,"open":3.49,"foam":{"en":"3D Edible Foam Printing is available on hot foam drinks; eligibility for this drink is confirmed before launch.","fi":"Syötävä 3D-vaahtotulostus on saatavilla kuumiin maitovaahtojuomiin; tämän juoman saatavuus vahvistetaan ennen avausta."}},{"id":"24","name":{"en":"Vanilla Matcha Latte","fi":"Vanilja-matchalatte"},"cat":{"en":"Matcha and green tea","fi":"Matcha ja vihreä tee"},"desc":{"en":"Rounded vanilla flavour and a mellow matcha latte. A new planned flavour.","fi":"Vaniljan pyöreä maku ja pehmeä matchalatte. Uusi suunniteltu makuvaihtoehto."},"serve":{"en":"Hot or iced","fi":"Kuuma tai jääjuoma"},"hot":true,"iced":true,"cups":{"en":"Hot: Smart Café paper cup · Iced: Smart Café clear plastic cup (exact ml size confirmed before launch)","fi":"Kuuma: Smart Café -kartonkikuppi · Jääjuoma: Smart Café -kirkas muovikuppi (tarkka ml-koko vahvistetaan ennen avausta)"},"milkBased":true,"milk":{"en":"Regular dairy milk or oat milk (plant-based option).","fi":"Tavallinen maito tai kauramaito (kasvipohjainen vaihtoehto)."},"ing":{"en":"Planned base: matcha / green tea blend, milk or plant-based alternative, flavour syrup / seasoning, water / ice (iced option). The full ingredient list is confirmed before launch.","fi":"Suunniteltu pohja: matcha / vihreä tee -sekoitus, maito tai kasvipohjainen vaihtoehto, makusiirappi / mauste, vesi / jää (jääjuomavaihtoehto). Lopullinen ainesosaluettelo vahvistetaan ennen avausta."},"alg":{"en":"Milk (dairy option). EU 1169/2011: Full verified allergens & nutrition are confirmed before launch. Prepared on shared equipment — no allergen-free guarantee.","fi":"Maito (maitovaihtoehto). EU 1169/2011: Lopulliset allergeenit ja ravintoarvot vahvistetaan ennen avausta. Valmistetaan samoilla laitteilla — allergeenittomuutta ei taata."},"cal":{"en":"Nutrition and calories are confirmed before launch; see smartcafe.fi.","fi":"Ravintoarvot ja kalorit vahvistetaan ennen avausta; katso smartcafe.fi."},"price":3.99,"open":3.49,"foam":{"en":"3D Edible Foam Printing is available on hot foam drinks; eligibility for this drink is confirmed before launch.","fi":"Syötävä 3D-vaahtotulostus on saatavilla kuumiin maitovaahtojuomiin; tämän juoman saatavuus vahvistetaan ennen avausta."}},{"id":"25","name":{"en":"Coconut Matcha Latte","fi":"Kookos-matchalatte"},"cat":{"en":"Matcha and green tea","fi":"Matcha ja vihreä tee"},"desc":{"en":"A matcha latte inspired by coconut flavour. The milk or plant-based composition will be confirmed with the recipe.","fi":"Kookoksen makumaailmasta inspiroitunut matchalatte. Maidon tai kasvipohjan koostumus vahvistetaan reseptin mukana."},"serve":{"en":"Hot or iced","fi":"Kuuma tai jääjuoma"},"hot":true,"iced":true,"cups":{"en":"Hot: Smart Café paper cup · Iced: Smart Café clear plastic cup (exact ml size confirmed before launch)","fi":"Kuuma: Smart Café -kartonkikuppi · Jääjuoma: Smart Café -kirkas muovikuppi (tarkka ml-koko vahvistetaan ennen avausta)"},"milkBased":true,"milk":{"en":"Regular dairy milk or oat milk (plant-based option).","fi":"Tavallinen maito tai kauramaito (kasvipohjainen vaihtoehto)."},"ing":{"en":"Planned base: matcha / green tea blend, milk or plant-based alternative, flavour syrup / seasoning, water / ice (iced option). The full ingredient list is confirmed before launch.","fi":"Suunniteltu pohja: matcha / vihreä tee -sekoitus, maito tai kasvipohjainen vaihtoehto, makusiirappi / mauste, vesi / jää (jääjuomavaihtoehto). Lopullinen ainesosaluettelo vahvistetaan ennen avausta."},"alg":{"en":"Milk (dairy option). EU 1169/2011: Full verified allergens & nutrition are confirmed before launch. Prepared on shared equipment — no allergen-free guarantee.","fi":"Maito (maitovaihtoehto). EU 1169/2011: Lopulliset allergeenit ja ravintoarvot vahvistetaan ennen avausta. Valmistetaan samoilla laitteilla — allergeenittomuutta ei taata."},"cal":{"en":"Nutrition and calories are confirmed before launch; see smartcafe.fi.","fi":"Ravintoarvot ja kalorit vahvistetaan ennen avausta; katso smartcafe.fi."},"price":3.99,"open":3.49,"foam":{"en":"3D Edible Foam Printing is available on hot foam drinks; eligibility for this drink is confirmed before launch.","fi":"Syötävä 3D-vaahtotulostus on saatavilla kuumiin maitovaahtojuomiin; tämän juoman saatavuus vahvistetaan ennen avausta."}},{"id":"26","name":{"en":"Caramel Matcha Latte","fi":"Karamelli-matchalatte"},"cat":{"en":"Matcha and green tea","fi":"Matcha ja vihreä tee"},"desc":{"en":"A sweet caramel note with green matcha flavour. A new planned flavour.","fi":"Karamellin makea vivahde ja matchan vihreä makumaailma. Uusi suunniteltu makuvaihtoehto."},"serve":{"en":"Hot or iced","fi":"Kuuma tai jääjuoma"},"hot":true,"iced":true,"cups":{"en":"Hot: Smart Café paper cup · Iced: Smart Café clear plastic cup (exact ml size confirmed before launch)","fi":"Kuuma: Smart Café -kartonkikuppi · Jääjuoma: Smart Café -kirkas muovikuppi (tarkka ml-koko vahvistetaan ennen avausta)"},"milkBased":true,"milk":{"en":"Regular dairy milk or oat milk (plant-based option).","fi":"Tavallinen maito tai kauramaito (kasvipohjainen vaihtoehto)."},"ing":{"en":"Planned base: matcha / green tea blend, milk or plant-based alternative, flavour syrup / seasoning, water / ice (iced option). The full ingredient list is confirmed before launch.","fi":"Suunniteltu pohja: matcha / vihreä tee -sekoitus, maito tai kasvipohjainen vaihtoehto, makusiirappi / mauste, vesi / jää (jääjuomavaihtoehto). Lopullinen ainesosaluettelo vahvistetaan ennen avausta."},"alg":{"en":"Milk (dairy option). EU 1169/2011: Full verified allergens & nutrition are confirmed before launch. Prepared on shared equipment — no allergen-free guarantee.","fi":"Maito (maitovaihtoehto). EU 1169/2011: Lopulliset allergeenit ja ravintoarvot vahvistetaan ennen avausta. Valmistetaan samoilla laitteilla — allergeenittomuutta ei taata."},"cal":{"en":"Nutrition and calories are confirmed before launch; see smartcafe.fi.","fi":"Ravintoarvot ja kalorit vahvistetaan ennen avausta; katso smartcafe.fi."},"price":3.99,"open":3.49,"foam":{"en":"3D Edible Foam Printing is available on hot foam drinks; eligibility for this drink is confirmed before launch.","fi":"Syötävä 3D-vaahtotulostus on saatavilla kuumiin maitovaahtojuomiin; tämän juoman saatavuus vahvistetaan ennen avausta."}},{"id":"27","name":{"en":"Hazelnut Milk","fi":"Hasselpähkinämaito"},"cat":{"en":"Milk and chocolate","fi":"Maito ja suklaa"},"desc":{"en":"A milk-based hazelnut-flavoured option without coffee.","fi":"Maitopohjainen, hasselpähkinän makuinen vaihtoehto ilman kahvia."},"serve":{"en":"Hot only","fi":"Vain kuuma"},"hot":true,"iced":false,"cups":{"en":"Hot only: Smart Café paper cup (exact ml size confirmed before launch)","fi":"Vain kuuma: Smart Café -kartonkikuppi (tarkka ml-koko vahvistetaan ennen avausta)"},"milkBased":true,"milk":{"en":"Regular dairy milk or oat milk (plant-based option).","fi":"Tavallinen maito tai kauramaito (kasvipohjainen vaihtoehto)."},"ing":{"en":"Planned base: milk or plant-based alternative, flavour syrup / seasoning, filtered water. The full ingredient list is confirmed before launch.","fi":"Suunniteltu pohja: maito tai kasvipohjainen vaihtoehto, makusiirappi / mauste, suodatettu vesi. Lopullinen ainesosaluettelo vahvistetaan ennen avausta."},"alg":{"en":"Milk (dairy option) · Tree nuts / hazelnut flavouring (verify final spec). EU 1169/2011: Full verified allergens & nutrition are confirmed before launch. Prepared on shared equipment — no allergen-free guarantee.","fi":"Maito (maitovaihtoehto) · Pähkinät / hasselpähkinäaromi (vahvistetaan ennen avausta). EU 1169/2011: Lopulliset allergeenit ja ravintoarvot vahvistetaan ennen avausta. Valmistetaan samoilla laitteilla — allergeenittomuutta ei taata."},"cal":{"en":"Nutrition and calories are confirmed before launch; see smartcafe.fi.","fi":"Ravintoarvot ja kalorit vahvistetaan ennen avausta; katso smartcafe.fi."},"price":2.79,"open":2.29,"foam":{"en":"3D Edible Foam Printing is available on hot foam drinks; eligibility for this drink is confirmed before launch.","fi":"Syötävä 3D-vaahtotulostus on saatavilla kuumiin maitovaahtojuomiin; tämän juoman saatavuus vahvistetaan ennen avausta."}},{"id":"28","name":{"en":"Caramel Sea Salt Chocolate","fi":"Suolakaramellikaakao"},"cat":{"en":"Milk and chocolate","fi":"Maito ja suklaa"},"desc":{"en":"Rich cocoa with the sweet-and-salty flavour of salted caramel.","fi":"Kaakaon täyteläisyys ja suolakaramellin makean suolainen vivahde."},"serve":{"en":"Hot or iced","fi":"Kuuma tai jääjuoma"},"hot":true,"iced":true,"cups":{"en":"Hot: Smart Café paper cup · Iced: Smart Café clear plastic cup (exact ml size confirmed before launch)","fi":"Kuuma: Smart Café -kartonkikuppi · Jääjuoma: Smart Café -kirkas muovikuppi (tarkka ml-koko vahvistetaan ennen avausta)"},"milkBased":true,"milk":{"en":"Regular dairy milk or oat milk (plant-based option).","fi":"Tavallinen maito tai kauramaito (kasvipohjainen vaihtoehto)."},"ing":{"en":"Planned base: cocoa / chocolate blend, milk or plant-based alternative, flavour syrup / seasoning, water / ice (iced option). The full ingredient list is confirmed before launch.","fi":"Suunniteltu pohja: kaakao / suklaasekoitus, maito tai kasvipohjainen vaihtoehto, makusiirappi / mauste, vesi / jää (jääjuomavaihtoehto). Lopullinen ainesosaluettelo vahvistetaan ennen avausta."},"alg":{"en":"Milk (dairy option) · May contain milk / soy traces. EU 1169/2011: Full verified allergens & nutrition are confirmed before launch. Prepared on shared equipment — no allergen-free guarantee.","fi":"Maito (maitovaihtoehto) · Saattaa sisältää jäämiä maidosta / soijasta. EU 1169/2011: Lopulliset allergeenit ja ravintoarvot vahvistetaan ennen avausta. Valmistetaan samoilla laitteilla — allergeenittomuutta ei taata."},"cal":{"en":"Nutrition and calories are confirmed before launch; see smartcafe.fi.","fi":"Ravintoarvot ja kalorit vahvistetaan ennen avausta; katso smartcafe.fi."},"price":3.49,"open":2.99,"foam":{"en":"3D Edible Foam Printing is available on hot foam drinks; eligibility for this drink is confirmed before launch.","fi":"Syötävä 3D-vaahtotulostus on saatavilla kuumiin maitovaahtojuomiin; tämän juoman saatavuus vahvistetaan ennen avausta."}},{"id":"29","name":{"en":"Hazelnut Milk Chocolate","fi":"Hasselpähkinäkaakao"},"cat":{"en":"Milk and chocolate","fi":"Maito ja suklaa"},"desc":{"en":"Chocolate cocoa with a hazelnut flavour.","fi":"Suklainen kaakao ja hasselpähkinäinen makumaailma."},"serve":{"en":"Hot or iced","fi":"Kuuma tai jääjuoma"},"hot":true,"iced":true,"cups":{"en":"Hot: Smart Café paper cup · Iced: Smart Café clear plastic cup (exact ml size confirmed before launch)","fi":"Kuuma: Smart Café -kartonkikuppi · Jääjuoma: Smart Café -kirkas muovikuppi (tarkka ml-koko vahvistetaan ennen avausta)"},"milkBased":true,"milk":{"en":"Regular dairy milk or oat milk (plant-based option).","fi":"Tavallinen maito tai kauramaito (kasvipohjainen vaihtoehto)."},"ing":{"en":"Planned base: cocoa / chocolate blend, milk or plant-based alternative, flavour syrup / seasoning, water / ice (iced option). The full ingredient list is confirmed before launch.","fi":"Suunniteltu pohja: kaakao / suklaasekoitus, maito tai kasvipohjainen vaihtoehto, makusiirappi / mauste, vesi / jää (jääjuomavaihtoehto). Lopullinen ainesosaluettelo vahvistetaan ennen avausta."},"alg":{"en":"Milk (dairy option) · Tree nuts / hazelnut flavouring (verify final spec) · May contain milk / soy traces. EU 1169/2011: Full verified allergens & nutrition are confirmed before launch. Prepared on shared equipment — no allergen-free guarantee.","fi":"Maito (maitovaihtoehto) · Pähkinät / hasselpähkinäaromi (vahvistetaan ennen avausta) · Saattaa sisältää jäämiä maidosta / soijasta. EU 1169/2011: Lopulliset allergeenit ja ravintoarvot vahvistetaan ennen avausta. Valmistetaan samoilla laitteilla — allergeenittomuutta ei taata."},"cal":{"en":"Nutrition and calories are confirmed before launch; see smartcafe.fi.","fi":"Ravintoarvot ja kalorit vahvistetaan ennen avausta; katso smartcafe.fi."},"price":3.49,"open":2.99,"foam":{"en":"3D Edible Foam Printing is available on hot foam drinks; eligibility for this drink is confirmed before launch.","fi":"Syötävä 3D-vaahtotulostus on saatavilla kuumiin maitovaahtojuomiin; tämän juoman saatavuus vahvistetaan ennen avausta."}},{"id":"30","name":{"en":"Milk Chocolate","fi":"Maitokaakao"},"cat":{"en":"Milk and chocolate","fi":"Maito ja suklaa"},"desc":{"en":"Smooth milk-based cocoa. Your own moment without coffee.","fi":"Pehmeä, maitopohjainen kaakao. Oma hetki ilman kahvia."},"serve":{"en":"Hot or iced","fi":"Kuuma tai jääjuoma"},"hot":true,"iced":true,"cups":{"en":"Hot: Smart Café paper cup · Iced: Smart Café clear plastic cup (exact ml size confirmed before launch)","fi":"Kuuma: Smart Café -kartonkikuppi · Jääjuoma: Smart Café -kirkas muovikuppi (tarkka ml-koko vahvistetaan ennen avausta)"},"milkBased":true,"milk":{"en":"Regular dairy milk or oat milk (plant-based option).","fi":"Tavallinen maito tai kauramaito (kasvipohjainen vaihtoehto)."},"ing":{"en":"Planned base: cocoa / chocolate blend, milk or plant-based alternative, water / ice (iced option). The full ingredient list is confirmed before launch.","fi":"Suunniteltu pohja: kaakao / suklaasekoitus, maito tai kasvipohjainen vaihtoehto, vesi / jää (jääjuomavaihtoehto). Lopullinen ainesosaluettelo vahvistetaan ennen avausta."},"alg":{"en":"Milk (dairy option) · May contain milk / soy traces. EU 1169/2011: Full verified allergens & nutrition are confirmed before launch. Prepared on shared equipment — no allergen-free guarantee.","fi":"Maito (maitovaihtoehto) · Saattaa sisältää jäämiä maidosta / soijasta. EU 1169/2011: Lopulliset allergeenit ja ravintoarvot vahvistetaan ennen avausta. Valmistetaan samoilla laitteilla — allergeenittomuutta ei taata."},"cal":{"en":"Nutrition and calories are confirmed before launch; see smartcafe.fi.","fi":"Ravintoarvot ja kalorit vahvistetaan ennen avausta; katso smartcafe.fi."},"price":3.29,"open":2.79,"foam":{"en":"3D Edible Foam Printing is available on hot foam drinks; eligibility for this drink is confirmed before launch.","fi":"Syötävä 3D-vaahtotulostus on saatavilla kuumiin maitovaahtojuomiin; tämän juoman saatavuus vahvistetaan ennen avausta."}}],"store":{"summary":{"en":"Our Online Store has five coffee bags — Metallic Duo Edition 250 g, Nordic Turquoise 250 g, Sakura Pink 250 g, Lumi Duo Reserve 500 g and Office Blend 1 kg — plus the Nordic Trio Discovery Box (3 × 250 g). All are 100% roasted Arabica coffee in 100% matte charcoal-black pouches, as whole bean or filter ground.","fi":"Verkkokaupassamme on viisi kahvipussia — Metallic Duo Edition 250 g, Nordic Turquoise 250 g, Sakura Pink 250 g, Lumi Duo Reserve 500 g ja Office Blend 1 kg — sekä Nordic Trio Discovery Box (3 × 250 g). Kaikki ovat 100 % paahdettua Arabica-kahvia 100 % mattamustissa pusseissa, kokopapuina tai suodatinjauhatuksena."},"grind":{"en":"Choose Whole Bean if you grind the coffee yourself. Choose Filter Ground if you'd like it already ground for filter brewing. Both are available on our bags and on the Nordic Trio Discovery Box.","fi":"Valitse Kokopapu, jos jauhat kahvin itse. Valitse Suodatinjauhatus, jos haluat kahvia, joka on jo jauhettu suodatinjauhatuksena. Molemmat ovat saatavana kahvipusseihimme ja Nordic Trio Discovery Boxiin."},"labels":{"en":"In the app, tap a pouch to turn it (3D · Tap to spin). The front shows the edition design on a matte charcoal-black pouch. The back label shows SMART CAFÉ FINLAND OY, the edition name, roast, notes, spec, brew methods, storage, net weight and smartcafe.fi.","fi":"Napauta sovelluksessa pussia kääntääksesi sen (3D · Pyöritä). Etupuolella näkyy erän design mattamustassa pussissa. Takapuolen etiketissä näkyvät SMART CAFÉ FINLAND OY, erän nimi, paahto, maku, alkuperä, valmistustavat, säilytys, nettopaino ja smartcafe.fi."},"gift":{"en":"Yes. In your pre-order, turn on Gift from Finland to mark it as a gift sent from Finland. You can add a short gift message if you like. The store adds Lumi's greeting: “Terveisiä Suomesta! A warm coffee gift from Finland, with love from Lumi.” The app includes a digital Lumi greeting. The Nordic Trio Discovery Box (3 × 250 g) is a lovely gift set.","fi":"Kyllä. Laita ennakkotilauksessa päälle Lahja Suomesta, niin merkitsemme sen Suomesta lähetettäväksi lahjaksi. Voit lisätä lyhyen lahjaviestin, jos haluat. Kauppa lisää Lumin tervehdyksen: ”Terveisiä Suomesta! Lämmin kahvilahja Suomesta, rakkaudella Lumilta.” Sovelluksessa mukana on digitaalinen Lumi-tervehdys. Nordic Trio Discovery Box (3 × 250 g) on ihana lahjasetti."},"preorder":{"en":"Reserve your bags with no obligation and no payment. We confirm price, delivery and payment with you by email before anything is ordered. Until online payment opens, pre-order reservations are free of charge and without obligation.","fi":"Varaa pussisi ilman sitoumusta ja ilman maksua. Vahvistamme hinnan, toimituksen ja maksutavan kanssasi sähköpostitse ennen kuin mitään tilataan. Kunnes verkkomaksu avautuu, ennakkotilausvaraukset ovat maksuttomia ja sitoumuksettomia."},"scan":{"en":"Scan the code on your Smart Café box with your phone camera. Lumi greets you face to face on smartcafe.fi and guides you step by step, for a hot paper cup or an iced clear cup, in English or Finnish.","fi":"Skannaa Smart Café -laatikon koodi puhelimesi kameralla. Lumi tervehtii sinua kasvokkain smartcafe.fi-sivustolla ja opastaa vaihe vaiheelta kuumaan kahviin paperikupissa tai jääkahviin kirkkaassa kupissa, suomeksi tai englanniksi."},"best":{"en":"When you choose Worldwide Express, we highlight Best Value Worldwide on the Nordic Trio Discovery Box (3 × 250 g), Lumi Duo Reserve (500 g) and Office Blend (1 kg).","fi":"Kun valitset Worldwide Expressin, korostamme merkinnällä Paras kansainvälinen valinta nämä: Nordic Trio Discovery Box (3 × 250 g), Lumi Duo Reserve (500 g) ja Office Blend (1 kg)."},"vatFiEu":{"en":"Prices for Finland and the EU include 13.5% Finnish VAT (ALV 13,5 %).","fi":"Suomen ja EU:n hinnat sisältävät 13,5 %:n arvonlisäveron (ALV 13,5 %)."},"vatOut":{"en":"Worldwide Express orders outside the EU are shown as 0% Finnish VAT · Tax-Free Export. Any local import duties or taxes are handled at destination.","fi":"EU:n ulkopuolelle menevät Worldwide Express -tilaukset näytetään muodossa ALV 0 % · Veroton vienti EU:n ulkopuolelle. Mahdolliset paikalliset tullit tai verot hoidetaan kohdemaassa."},"vatNote":{"en":"Price confirmed with the pre-order.","fi":"Hinta vahvistetaan ennakkotilauksen yhteydessä."},"shipRegions":[{"en":"Finland: est. 1–2 days","fi":"Suomi: arviolta 1–2 päivää"},{"en":"Nordics & EU: est. 2–4 days","fi":"Pohjoismaat & EU: arviolta 2–4 päivää"},{"en":"Worldwide Express: est. 3–5 days from Helsinki","fi":"Worldwide Express: arviolta 3–5 päivää Helsingistä"}],"couriersLabel":{"en":"Tracked door-to-door from Helsinki:","fi":"Seurattu toimitus ovelta ovelle Helsingistä:"},"couriers":["UPS Express Saver","Posti EMS","PostNord","Matkahuolto"],"courierNote":{"en":"The store does not say which courier is used for each country. Shipping cost and delivery time are confirmed with the pre-order.","fi":"Kauppa ei kerro, mikä kuljetusyhtiö hoitaa minkäkin maan. Toimituskulut ja toimitusaika vahvistetaan ennakkotilauksen yhteydessä."},"boxesName":{"en":"Smart Café Matte-Black Shipping Boxes","fi":"Smart Café mattamustat lähetyslaatikot"},"boxSizes":[{"code":"S","name":{"en":"Small (S)","fi":"Pieni (S)"},"dim":"220 × 160 × 90 mm","cap":{"en":"for 1–2 × 250 g","fi":"1–2 × 250 g pussille"}},{"code":"M","name":{"en":"Medium (M)","fi":"Keskikoko (M)"},"dim":"310 × 230 × 125 mm","cap":{"en":"for 4–6 × 250 g or 2 × 500 g (or the Nordic Trio Discovery Box)","fi":"4–6 × 250 g tai 2 × 500 g (tai Nordic Trio Discovery Box)"}},{"code":"L","name":{"en":"Large (L / B2B)","fi":"Suuri (L / B2B)"},"dim":"420 × 320 × 240 mm","cap":{"en":"for 10–12 × 250 g or 6 × 1 kg","fi":"10–12 × 250 g tai 6 × 1 kg"}}],"boxEditions":{"t":{"en":"Turquoise Lumi Edition: the matte-black shipping boxes shown with the Turquoise theme.","fi":"Turquoise Lumi Edition: mattamustat lähetyslaatikot, jotka näkyvät turkoosin teeman kanssa."},"p":{"en":"Pink Lumi Edition: the matte-black shipping boxes shown with the Sakura Pink theme.","fi":"Pink Lumi Edition: mattamustat lähetyslaatikot, jotka näkyvät Sakura Pink -teeman kanssa."}},"boxNote":{"en":"Choose the box size for your pre-order. Shipping cost and delivery time are confirmed with the pre-order.","fi":"Valitse lähetyslaatikon koko ennakkotilaustasi varten. Toimituskulut ja toimitusaika vahvistetaan ennakkotilauksen yhteydessä."}},"skus":[{"id":"metallic-duo-edition-250g","name":{"en":"Metallic Duo Edition — 250 g","fi":"Metallic Duo Edition — 250 g"},"desc":{"en":"Smart Café’s official flagship 100% Arabica roast in our signature Metallic Duo Edition packaging. Available as whole beans or filter grind.","fi":"Smart Cafén virallinen 100 % Arabica -lippulaivapaahto tunnusomaisessa Metallic Duo Edition -pakkauksessa. Saatavana kokonaisina papuina tai suodatinjauhatuksena."},"price":{"en":"Price confirmed with the pre-order","fi":"Hinta vahvistetaan ennakkotilauksen yhteydessä"},"best":false,"back":{"edition":"METALLIC DUO EDITION","roast":{"en":"Nordic Medium Roast","fi":"Pohjoismainen keskipaahto"},"notes":{"en":"Cocoa · Toasted Hazelnut · Clean Finish","fi":"Kaakao · Paahdettu hasselpähkinä · Puhdas jälkimaku"},"brew":{"en":"Filter · Espresso · Press","fi":"Suodatin · Espresso · Pressopannu"}}},{"id":"nordic-turquoise-250g","name":{"en":"Nordic Turquoise — 250 g","fi":"Nordic Turquoise — 250 g"},"desc":{"en":"Smart Café's balanced everyday roast crafted for home brewers and coffee lovers. 100% Arabica, available as whole beans or filter grind. Matte charcoal-black metallic pouch with Nordic Turquoise foil accents.","fi":"Smart Cafén tasapainoinen päivittäinen paahto kotikahvin ystäville. 100 % Arabica, saatavana kokonaisina papuina tai suodatinjauhatuksena. Mattamusta metallinhohtoinen pussi, jossa Nordic Turquoise -folioyksityiskohdat."},"price":{"en":"Price confirmed with the pre-order","fi":"Hinta vahvistetaan ennakkotilauksen yhteydessä"},"best":false,"back":{"edition":"NORDIC TURQUOISE","roast":{"en":"Balanced Nordic Roast","fi":"Tasapainoinen pohjoismainen paahto"},"notes":{"en":"Smooth Caramel · Milk Chocolate · Crisp","fi":"Pehmeä karamelli · Maitosuklaa · Raikas"},"brew":{"en":"Filter · Pour-Over · Espresso","fi":"Suodatin · Pour-Over · Espresso"}}},{"id":"sakura-pink-250g","name":{"en":"Sakura Pink — 250 g","fi":"Sakura Pink — 250 g"},"desc":{"en":"A soft, aromatic 100% Arabica edition designed for gifting and quiet Nordic coffee moments. Whole beans or filter grind. Matte charcoal-black metallic pouch with Sakura Pink foil accents.","fi":"Pehmeä ja aromaattinen 100 % Arabica -erä lahjaksi ja rauhallisiin kahvihetkiin. Kokonaiset pavut tai suodatinjauhatus. Mattamusta metallinhohtoinen pussi, jossa Sakura Pink -folioyksityiskohdat."},"price":{"en":"Price confirmed with the pre-order","fi":"Hinta vahvistetaan ennakkotilauksen yhteydessä"},"best":false,"back":{"edition":"SAKURA PINK EDITION","roast":{"en":"Aromatic Light-Medium","fi":"Aromaattinen vaalea keskipaahto"},"notes":{"en":"Soft Berry · Floral Sweetness · Silky","fi":"Pehmeä marja · Kukkainen makeus · Silkkinen"},"brew":{"en":"Filter · Iced Latte · Pour-Over","fi":"Suodatin · Jäälatte · Pour-Over"}}},{"id":"lumi-duo-reserve-500g","name":{"en":"Lumi Duo Reserve — 500 g","fi":"Lumi Duo Reserve — 500 g"},"desc":{"en":"A larger 500 g coffee bag built for households, weekend hosting, and memorable gifts. 100% Arabica, whole beans or filter grind.","fi":"Suurempi 500 g kahvipakkaus kotiin, vieraille ja lahjaksi. 100 % Arabica, kokonaiset pavut tai suodatinjauhatus."},"price":{"en":"Price confirmed with the pre-order","fi":"Hinta vahvistetaan ennakkotilauksen yhteydessä"},"best":true,"back":{"edition":"LUMI DUO RESERVE","roast":{"en":"Nordic Medium Reserve","fi":"Pohjoismainen keskipaahto Reserve"},"notes":{"en":"Rich Cocoa · Roasted Almond · Velvet","fi":"Täyteläinen kaakao · Paahdettu manteli · Samettinen"},"brew":{"en":"Filter · Espresso · Moka","fi":"Suodatin · Espresso · Mokka"}}},{"id":"office-blend-1kg","name":{"en":"Office Blend — 1 kg","fi":"Office Blend — 1 kg"},"desc":{"en":"1 kg roasted coffee crafted for workplaces, studios, and partner lounges. Available as whole beans or filter grind. For office inquiries, email info@smartcafe.fi.","fi":"1 kg kahvipakkaus työpaikoille, studioille ja kumppanitiloihin. Saatavana papuina tai suodatinjauhatuksena. Toimistotiedustelut: info@smartcafe.fi."},"price":{"en":"Price confirmed with the pre-order","fi":"Hinta vahvistetaan ennakkotilauksen yhteydessä"},"best":true,"back":{"edition":"OFFICE BLEND","roast":{"en":"Smooth All-Day Roast","fi":"Pehmeä toimistopaahto"},"notes":{"en":"Smooth Chocolate · Low Acidity · Balanced","fi":"Pehmeä suklaa · Matala hapokkuus · Tasapainoinen"},"brew":{"en":"Automatic · Filter · Espresso","fi":"Automaatti · Suodatin · Espresso"}}},{"id":"nordic-trio-discovery-box","name":{"en":"Nordic Trio Discovery Box — 3 × 250 g","fi":"Nordic Trio Discovery Box — 3 × 250 g"},"desc":{"en":"Discover all three 250 g editions in one gift: Metallic Duo Edition, Nordic Turquoise and Sakura Pink. Three 100% matte charcoal-black pouches, packed in our matte-black Medium shipping box (310×230×125 mm).","fi":"Tutustu kaikkiin kolmeen 250 g:n erään yhdessä lahjassa: Metallic Duo Edition, Nordic Turquoise ja Sakura Pink. Kolme 100 % mattamustaa pussia pakattuna mattamustaan keskikokoiseen lähetyslaatikkoomme (310×230×125 mm)."},"price":{"en":"Price confirmed with the pre-order","fi":"Hinta vahvistetaan ennakkotilauksen yhteydessä"},"best":true,"contents":{"en":["Metallic Duo Edition · 250 g","Nordic Turquoise · 250 g","Sakura Pink · 250 g","Medium box 310×230×125 mm"],"fi":["Metallic Duo Edition · 250 g","Nordic Turquoise · 250 g","Sakura Pink · 250 g","Keskikokoinen laatikko 310×230×125 mm"]},"back":{"edition":"NORDIC TRIO DISCOVERY","roast":{"en":"3 × 250 g Complete Collection","fi":"3 × 250 g täydellinen kokoelma"},"notes":{"en":"Metallic Duo · Nordic Turquoise · Sakura Pink","fi":"Metallic Duo · Nordic Turquoise · Sakura Pink"},"brew":{"en":"Whole Bean or Filter Ground · Worldwide","fi":"Kokopapu tai suodatinjauhatus · Maailmanlaajuinen"}}}],"cs":{"general":{"en":"Of course — we help with customer service requests, orders, shipping and returns. Contact us at info@smartcafe.fi or on WhatsApp at +358 41 312 7330.","fi":"Totta kai — autamme asiakaspalvelupyynnöissä, tilauksissa, toimituksissa ja palautuksissa. Ota yhteyttä: info@smartcafe.fi tai WhatsApp +358 41 312 7330."},"orders_refunds_shipping":{"en":"We're happy to help with orders, shipping updates, cancellations and refunds. A pre-order reservation is not a purchase and does not bind you. When online sales open, consumers have a 14-day right of withdrawal under EU and Finnish consumer law for distance contracts. Please email info@smartcafe.fi or message us on WhatsApp at +358 41 312 7330, and our team will look into it.","fi":"Autamme mielellämme tilauksissa, toimituspäivityksissä, peruutuksissa ja hyvityksissä. Ennakkotilausvaraus ei ole ostos eikä sido sinua. Kun verkkomyynti avautuu, kuluttajalla on EU:n ja Suomen kuluttajansuojalain mukainen 14 päivän peruuttamisoikeus etäsopimuksissa. Kirjoita osoitteeseen info@smartcafe.fi tai WhatsAppissa numeroon +358 41 312 7330, niin tiimimme selvittää asian."},"escalation":{"en":"We're sorry this needs a closer look. Please contact our team at info@smartcafe.fi or on WhatsApp at +358 41 312 7330, and we'll help you from there.","fi":"Olemme pahoillamme, että tämä tarvitsee tarkemman selvityksen. Ota yhteyttä tiimiimme osoitteessa info@smartcafe.fi tai WhatsAppissa numerossa +358 41 312 7330, niin autamme siitä eteenpäin."},"b2b_office_corporate":{"en":"Smart Café brings a compact (about 2.5 m²), 24/7 specialty coffee station with 30+ fresh drinks to offices, campuses, hotels and venues. For office and corporate coffee, our Office Blend 1 kg pouch is made for workplaces, studios and teams, and it ships in our Large (L / B2B) matte-black box. Tell us about your office or company at info@smartcafe.fi or on WhatsApp at +358 41 312 7330.","fi":"Smart Café tuo kompaktin (noin 2,5 m²) 24/7-kahvipisteen yli 30 tuoreella juomalla toimistoihin, kampuksille, hotelleihin ja kohteisiin. Toimisto- ja yrityskahviin Office Blend 1 kg -pussimme on tehty työpaikoille, studioille ja tiimeille, ja se toimitetaan suuressa (L / B2B) mattamustassa laatikossamme. Kerro toimistostasi tai yrityksestäsi: info@smartcafe.fi tai WhatsApp +358 41 312 7330."},"sourcing_question":{"en":"Our coffee bags are 100% roasted Arabica coffee. Roast level & exact origin profile confirmed on the final approved product label before launch. If you'd like more detail, email us at info@smartcafe.fi.","fi":"Kahvipussimme ovat 100 % paahdettua Arabica-kahvia. Paahtoaste ja tarkka alkuperäprofiili vahvistetaan lopullisessa hyväksytyssä tuotetietoselosteessa ennen myynnin avausta. Jos haluat lisätietoja, kirjoita meille: info@smartcafe.fi."}},"com":{"preorder":{"en":"Until online payment opens, pre-order reservations are free of charge and without obligation. We confirm price, delivery and payment by email before anything is ordered.","fi":"Kunnes verkkomaksu avautuu, ennakkovaraukset ovat maksuttomia ja sitoumuksettomia. Vahvistamme hinnan, toimituksen ja maksun sähköpostitse ennen kuin mitään tilataan."},"bagPrice":{"en":"Price confirmed with the pre-order. We don't quote a euro amount for coffee bags in chat.","fi":"Hinta vahvistetaan ennakkotilauksen yhteydessä. Emme ilmoita kahvipusseille euromäärää chatissa."},"shipCost":{"en":"Shipping cost and delivery time are confirmed with the pre-order.","fi":"Toimituskulut ja toimitusaika vahvistetaan ennakkotilauksen yhteydessä."},"vatB2b":{"en":"B2B services and merchandise that are not food follow the 25.5% VAT rate. We only mention this if you ask about B2B services or merchandise, and our team confirms quotes.","fi":"B2B-palveluihin ja oheistuotteisiin, jotka eivät ole elintarvikkeita, sovelletaan 25,5 %:n ALV-kantaa. Mainitsemme tämän vain, jos kysyt B2B-palveluista tai oheistuotteista, ja tiimimme vahvistaa tarjoukset."},"vatEuB2b":{"en":"For EU business buyers with a valid VAT ID, 0% reverse charge can apply. Our team handles invoicing at info@smartcafe.fi; we don't issue invoices in chat.","fi":"EU:n yritysostajille, joilla on voimassa oleva ALV-tunniste, voidaan soveltaa 0 %:n käännettyä verovelvollisuutta. Tiimimme hoitaa laskutuksen osoitteessa info@smartcafe.fi; emme tee laskuja chatissa."},"payNow":{"en":"Until online payment opens, pre-order reservations are free of charge and without obligation. Nothing is charged.","fi":"Kunnes verkkomaksu avautuu, ennakkotilausvaraukset ovat maksuttomia ja sitoumuksettomia. Mitään ei veloiteta."},"languages":{"en":"Our website, app, store and Lumi are available in English and Finnish.","fi":"Verkkosivumme, sovelluksemme, kauppamme ja Lumi ovat saatavilla englanniksi ja suomeksi."}},"clusters":[{"id":"greeting_intro","en":["hi","hello","hey lumi","who are you","who r u","introduce yourself","what's your name"],"fi":["hei","moi","terve","kuka olet","kukas sä oot","esittele itsesi","mikä sun nimi on"],"typos":["helo","hii","moi moi","heii"]},{"id":"oat_milk","en":["oat milk","oat drink","oat latte","plant milk","dairy-free milk","do you have oat"],"fi":["kauramaito","kaurajuoma","kauramaitoa","kasvimaito","onks kauramaitoo","saako kauramaidolla"],"typos":["oatmlk","oat mik","otmilk","kauramatia","kauramaitoo","kaura maito","kauramaiito"]},{"id":"dairy_milk","en":["regular milk","dairy milk","cow's milk","normal milk","which milk"],"fi":["tavallinen maito","maito","lehmänmaito","mikä maito"],"typos":["diary milk","maitoo","maitoa"]},{"id":"allergens","en":["allergens","allergy","allergic","nuts","nut-free","soy","lactose","gluten","which drinks contain milk"],"fi":["allergeenit","allergia","allerginen","pähkinät","pähkinätön","soija","laktoosi","gluteeni","missä juomissa on maitoa"],"typos":["alergen","alergens","alergiat","pahkinaton","pähkinätön?"]},{"id":"dietary_combo","en":["iced oat milk drink, nut-free?","oat milk and no nuts","vegan iced latte","dairy-free and nut-free"],"fi":["jääjuoma kauramaidolla, pähkinätön?","kauramaitoa ja ei pähkinöitä","vegaaninen jäälatte","maidoton ja pähkinätön"],"typos":["nut free","nutfree","pahkinaton"]},{"id":"espresso","en":["espresso","shot","black coffee","strong coffee"],"fi":["espresso","espressoa","musta kahvi","vahva kahvi"],"typos":["espreso","expresso","expreso","espresso?","espresoo"]},{"id":"menu_drinks","en":["menu","drinks","what do you have","what can I order","latte","matcha","iced coffee","cold coffee"],"fi":["menu","lista","juomat","mitä teillä on","mitä voin tilata","latte","matcha","jääkahvi","kylmä kahvi"],"typos":["menyy","macha","matca","late","juoma t"]},{"id":"cups","en":["cup","cups","mug","mugs","what cup","takeaway cup"],"fi":["kuppi","kupit","muki","mukit","millainen kuppi","mukaan otettava kuppi"],"typos":["cupp","kupi","mugg"]},{"id":"foam_print","en":["foam print","3d print","print on foam","picture on latte","logo on coffee"],"fi":["vaahtoprintti","vaahtotulostus","kuva vaahtoon","logo kahviin"],"typos":["foamprint","3d foam","vaahto printti"]},{"id":"store_bags","en":["coffee bags","beans","buy coffee","pouches","ground coffee","whole bean","discovery box","gift box"],"fi":["kahvipussit","pavut","ostaa kahvia","pussit","jauhettu kahvi","kokopapu","discovery box","lahjalaatikko"],"typos":["cofee bags","coffe","kahvipusi","kahvipusit"]},{"id":"pink_edition","en":["the pink one","pink bag","sakura","pink edition"],"fi":["se vaaleanpunainen","pinkki pussi","vaaleanpunainen","sakura"],"typos":["pnk","vaaleenpunainen","sakra"]},{"id":"turquoise_edition","en":["the turquoise one","turquoise bag","blue-green one"],"fi":["se turkoosi","turkoosi pussi","turkoosi"],"typos":["turqoise","turkos","turkoosii"]},{"id":"shipping","en":["shipping","delivery","how long","track","where is my parcel","courier","ship to"],"fi":["toimitus","lähetys","kuinka kauan","seuranta","missä pakettini on","kuljetus","toimitatteko"],"typos":["shiping","delivry","toimtus","paketi"]},{"id":"vat_price","en":["vat","tax","price","how much","cost","customs","duties"],"fi":["alv","vero","hinta","paljonko","maksaa","tulli","tullit"],"typos":["vatt","prise","paljonks","paljoko","hintaa"]},{"id":"gift","en":["gift","present","send as a gift","gift message"],"fi":["lahja","lahjaksi","lähettää lahjana","lahjaviesti"],"typos":["gitf","lahjaa"]},{"id":"scan_and_brew","en":["scan","qr","brew","how to make","scan and brew"],"fi":["skannaa","qr","valmista","miten teen","skannaa ja valmista"],"typos":["scann","skanaa","q r"]},{"id":"refund_order_problem","en":["refund","cancel","return","damaged","broken","wrong order","complaint","money back"],"fi":["hyvitys","peruutus","palautus","rikki","vahingoittunut","väärä tilaus","valitus","rahat takaisin"],"typos":["refnd","refundd","hyvtyis","rikki:","complain"]},{"id":"b2b_office","en":["office coffee","company","workplace","venue","hotel","bulk","1 kg","sponsorship","event"],"fi":["toimistokahvi","yritys","työpaikka","kohde","hotelli","iso määrä","1 kg","sponsorointi","tapahtuma"],"typos":["ofice","compny","toimisto kahvi","yritykselle"]},{"id":"contact","en":["contact","customer service","talk to a person","phone","email","whatsapp"],"fi":["yhteystiedot","asiakaspalvelu","puhua ihmiselle","puhelin","sähköposti","whatsapp"],"typos":["contakt","asiakas palvelu","whatsap"]}]};

  var kb1Ctx = { topic: null, lang: null, drinkId: null, skuId: null };

  function kb1Strip(s) {
    s = String(s == null ? "" : s).toLowerCase();
    try { s = s.normalize("NFD").replace(/[\u0300-\u036f]/g, ""); } catch (e) { s = s.replace(/[éèêë]/g, "e"); }
    s = s.replace(/[\u2018\u2019\u02bc]/g, "'");
    s = s.replace(/[^a-z0-9äöå' ]+/g, " ");
    return s.replace(/\s+/g, " ").trim();
  }

  var KB1_PHRASES = [
    ["oat milk", ["oatmlk", "oat mik", "otmilk", "oatmilk", "oat mlk"]],
    ["kauramaito", ["kauramatia", "kauramaitoo", "kaura maito", "kauramaiito"]],
    ["espresso", ["espreso", "expresso", "expreso", "espresoo", "espresoa"]],
    ["matcha", ["macha", "matca"]],
    ["latte", ["late"]],
    ["coffee bags", ["cofee bags", "coffe bags", "cofee bag"]],
    ["coffee", ["cofee", "coffe", "coffie"]],
    ["kahvipussit", ["kahvipusi", "kahvipusit"]],
    ["menu", ["menyy"]],
    ["shipping", ["shiping", "shippng"]],
    ["delivery", ["delivry", "deliveri"]],
    ["toimitus", ["toimtus"]],
    ["price", ["prise"]],
    ["paljonko", ["paljonks", "paljoko", "paljos", "paljonkohan"]],
    ["refund", ["refnd", "refundd"]],
    ["scan", ["scann"]],
    ["skannaa", ["skanaa"]],
    ["gift", ["gitf"]],
    ["contact", ["contakt"]],
    ["whatsapp", ["whatsap", "watsapp"]],
    ["office", ["ofice"]],
    ["company", ["compny"]],
    ["turquoise", ["turqoise", "turqouise"]],
    ["onko", ["onks"]],
    ["teilla", ["teil"]],
    ["you", ["u"]],
    ["are", ["r"]],
    ["your", ["ur"]]
  ];

  function kb1Norm(q) {
    var s = " " + kb1Strip(q) + " ";
    for (var i = 0; i < KB1_PHRASES.length; i++) {
      var canon = KB1_PHRASES[i][0], vars = KB1_PHRASES[i][1];
      for (var j = 0; j < vars.length; j++) {
        var v = " " + vars[j] + " ";
        while (s.indexOf(v) !== -1) s = s.replace(v, " " + canon + " ");
      }
    }
    return s.replace(/\s+/g, " ").trim();
  }

  function kb1Lev(a, b) {
    if (a === b) return 0;
    var m = a.length, n = b.length;
    if (!m) return n;
    if (!n) return m;
    var prev = [], cur = [], i, j;
    for (j = 0; j <= n; j++) prev[j] = j;
    for (i = 1; i <= m; i++) {
      cur[0] = i;
      for (j = 1; j <= n; j++) {
        var cost = a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1;
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost);
      }
      for (j = 0; j <= n; j++) prev[j] = cur[j];
    }
    return prev[n];
  }

  function kb1Has(q, phrase) {
    var p = kb1Strip(phrase);
    if (!p) return false;
    return (" " + q + " ").indexOf(" " + p + " ") !== -1;
  }

  function kb1HasPrefix(q, stem) {
    var p = kb1Strip(stem);
    if (!p) return false;
    return (" " + q).indexOf(" " + p) !== -1;
  }

  function kb1Any(q, list) {
    for (var i = 0; i < list.length; i++) if (kb1Has(q, list[i])) return true;
    return false;
  }

  function kb1AnyPrefix(q, list) {
    for (var i = 0; i < list.length; i++) if (kb1HasPrefix(q, list[i])) return true;
    return false;
  }

  function kb1AnyInside(q, list) {
    for (var i = 0; i < list.length; i++) if (q.indexOf(kb1Strip(list[i])) !== -1) return true;
    return false;
  }

  function kb1Cluster(id) {
    for (var i = 0; i < KB1.clusters.length; i++) if (KB1.clusters[i].id === id) return KB1.clusters[i];
    return null;
  }

  /* Cluster hit: exact phrase, listed typo, or fuzzy token match for single-word phrases (>= 5 chars). */
  function kb1ClusterHit(q, id) {
    var c = kb1Cluster(id);
    if (!c) return false;
    var phrases = (c.en || []).concat(c.fi || []).concat(c.typos || []);
    for (var i = 0; i < phrases.length; i++) {
      if (kb1Has(q, phrases[i])) return true;
    }
    var tokens = q.split(" ");
    for (var p = 0; p < phrases.length; p++) {
      var ph = kb1Strip(phrases[p]);
      if (ph.indexOf(" ") !== -1 || ph.length < 5) continue;
      var tol = ph.length >= 8 ? 2 : 1;
      for (var t = 0; t < tokens.length; t++) {
        var tk = tokens[t];
        if (Math.abs(tk.length - ph.length) > tol) continue;
        if (kb1Lev(tk, ph) <= tol) return true;
      }
    }
    return false;
  }

  /* Named drink: longest name contained in the question, then fuzzy on longer names. */
  function kb1FindDrink(q) {
    var best = null, bestLen = 0;
    var padded = " " + q + " ";
    for (var i = 0; i < KB1.drinks.length; i++) {
      var d = KB1.drinks[i];
      var names = [kb1Strip(d.name.en), kb1Strip(d.name.fi)];
      for (var n = 0; n < names.length; n++) {
        var nm = names[n];
        if (!nm || nm.length < 4) continue;
        var hit = padded.indexOf(" " + nm + " ") !== -1;
        if (!hit && nm.length >= 5) {
          var stems = [nm.slice(0, nm.length - 1)];
          if (/tte$/.test(nm)) stems.push(nm.slice(0, nm.length - 3) + "te");
          for (var st = 0; st < stems.length && !hit; st++) {
            var ix = padded.indexOf(" " + stems[st]);
            if (ix !== -1) {
              var tail = padded.slice(ix + 1 + stems[st].length).split(" ")[0];
              hit = tail.length <= stems[st].length + 6;
            }
          }
        }
        if (!hit && nm.indexOf(" ") !== -1) hit = padded.indexOf(" " + nm) !== -1;
        if (hit && nm.length > bestLen) { best = d; bestLen = nm.length; }
      }
    }
    if (best) return best;
    var tokens = q.split(" ");
    var bestScore = 99;
    for (var a = 0; a < KB1.drinks.length; a++) {
      var dd = KB1.drinks[a];
      var nms = [kb1Strip(dd.name.en), kb1Strip(dd.name.fi)];
      for (var b = 0; b < nms.length; b++) {
        var name = nms[b];
        if (name.length < 8) continue;
        var wc = name.split(" ").length;
        for (var s = 0; s + wc <= tokens.length; s++) {
          var win = tokens.slice(s, s + wc).join(" ");
          var dist = kb1Lev(win, name);
          if (dist <= (name.length >= 12 ? 2 : 1) && dist < bestScore) { bestScore = dist; best = dd; }
        }
      }
    }
    return best;
  }

  function kb1Sku(id) {
    for (var i = 0; i < KB1.skus.length; i++) if (KB1.skus[i].id === id) return KB1.skus[i];
    return null;
  }

  var KB1_RETIRED = ["chai latte", "chai", "strawberry latte", "mansikkalatte", "mango latte", "mangolatte", "coconut latte", "kookoslatte", "vanilla macchiato", "vaniljamacchiato", "hazelnut macchiato", "hasselpahkinamacchiato", "hot chocolate", "iced chocolate", "jaakaakao", "vanilla hot chocolate", "vaniljakaakao", "pink iced latte", "pink jaalatte", "cafe mocha", "mokkakahvi"];

  function kb1Retired(q) {
    for (var i = 0; i < KB1_RETIRED.length; i++) {
      var nm = KB1_RETIRED[i];
      if (kb1Has(q, nm)) return true;
      if (nm.indexOf(" ") === -1 && nm.length >= 6 && kb1HasPrefix(q, nm.slice(0, nm.length - 1))) return true;
    }
    return false;
  }

  function kb1RetiredAnswer(lang) {
    var names = KB1.drinks.map(function (d) { return d.name[lang]; }).join(", ");
    return lang === "fi"
      ? "Tämä juoma ei kuulu suunniteltuun 30 juoman menuumme. " + KB1.menu.summary.fi + " Menu: " + names + "."
      : "That drink is not part of our planned 30-drink menu. " + KB1.menu.summary.en + " Menu: " + names + ".";
  }

  function kb1FindSku(q) {
    var map = [
      ["nordic-trio-discovery-box", ["nordic trio", "discovery box", "trio box"]],
      ["office-blend-1kg", ["office blend"]],
      ["lumi-duo-reserve-500g", ["lumi duo reserve", "duo reserve"]],
      ["metallic-duo-edition-250g", ["metallic duo"]],
      ["nordic-turquoise-250g", ["nordic turquoise"]],
      ["sakura-pink-250g", ["sakura pink", "sakura"]]
    ];
    for (var i = 0; i < map.length; i++) {
      if (kb1Any(q, map[i][1])) return kb1Sku(map[i][0]);
    }
    return null;
  }

  function kb1Price(n, fi) {
    return fi ? n.toFixed(2) + " €" : "€" + n.toFixed(2);
  }

  function kb1DrinkAnswer(d, lang) {
    var fi = lang === "fi";
    if (fi) {
      return d.name.fi + " on yksi 30 suunnitellusta juomastamme, kategoriassa " + d.cat.fi + ". " + d.desc.fi +
        " Tarjoilu: " + d.serve.fi.toLowerCase() + ". " + d.cups.fi + ". " + d.milk.fi +
        " Allergeenit: " + d.alg.fi + " Suuntaa antava hinta: " + kb1Price(d.price, true) + " normaali / " +
        kb1Price(d.open, true) + " suunniteltu avaushinta, sis. ALV 13,5 %, vahvistetaan ennen avausta.";
    }
    return d.name.en + " is one of our 30 planned drinks, in " + d.cat.en + ". " + d.desc.en +
      " Serving: " + d.serve.en.toLowerCase() + ". " + d.cups.en + ". " + d.milk.en +
      " Allergens: " + d.alg.en + " Indicative price: " + kb1Price(d.price, false) + " regular / " +
      kb1Price(d.open, false) + " planned opening, incl. 13.5% VAT, confirmed before opening.";
  }

  function kb1DrinkPriceAnswer(d, lang) {
    var fi = lang === "fi";
    if (fi) {
      var cup = d.hot && d.iced
        ? "Smart Café -kartonkikuppi (paperikuppi) kuumana tai Smart Café -kirkas muovikuppi jääjuomana"
        : (d.hot ? "Smart Café -kartonkikuppi (paperikuppi), vain kuumana" : "Smart Café -kirkas muovikuppi");
      return d.name.fi + ": suuntaa antava hinta on " + kb1Price(d.price, true) + " normaali / " + kb1Price(d.open, true) +
        " suunniteltu avaushinta, sis. ALV 13,5 %, ja se vahvistetaan ennen avausta. Kuppi: " + cup + ".";
    }
    return "Our " + d.name.en + " has an indicative price of " + kb1Price(d.price, false) + " regular / " + kb1Price(d.open, false) +
      " planned opening, incl. 13.5% VAT, confirmed before opening. It is served " +
      (d.hot && d.iced ? "hot in a Smart Café paper cup or iced in a Smart Café clear plastic cup" : (d.hot ? "hot in a Smart Café paper cup" : "iced in a Smart Café clear plastic cup")) + ".";
  }

  function kb1SkuAnswer(s, lang, followUp) {
    var fi = lang === "fi";
    var grind = fi ? "Kokopapu tai Suodatinjauhatus" : "Whole Bean or Filter Ground";
    if (followUp && s.id === "sakura-pink-250g") {
      return fi
        ? "Vaaleanpunainen on Sakura Pink — 250 g: pehmeä ja aromaattinen 100 % Arabica -erä lahjaksi, mattamustassa metallinhohtoisessa pussissa, jossa on Sakura Pink -folioyksityiskohdat. " + grind + ". " + s.price.fi + ": https://smartcafe.fi/store/."
        : "The pink one is Sakura Pink — 250 g: a soft, aromatic 100% Arabica edition designed for gifting, in a matte charcoal-black metallic pouch with Sakura Pink foil accents. " + grind + ". " + s.price.en + " at https://smartcafe.fi/store/.";
    }
    var txt = s.name[lang] + ": " + s.desc[lang] + (fi ? " Jauhatus: " : " Grind: ") + grind + ". " + s.price[lang] + ".";
    if (s.id === "nordic-trio-discovery-box" && s.back) {
      txt += fi
        ? " Takapuolen etiketti: " + s.back.edition + " — paahto " + s.back.roast.fi + "; maku " + s.back.notes.fi + "; valmistus " + s.back.brew.fi + "."
        : " Back label: " + s.back.edition + " — roast " + s.back.roast.en + "; notes " + s.back.notes.en + "; brew " + s.back.brew.en + ".";
    }
    return txt;
  }

  function kb1BoxesAnswer(lang) {
    var fi = lang === "fi";
    var b = KB1.store.boxSizes;
    if (fi) {
      return "Mattamustia lähetyslaatikoitamme on kolmea kokoa: " + b[0].name.fi + " " + b[0].dim + " " + b[0].cap.fi + ", " +
        b[1].name.fi + " " + b[1].dim + " " + b[1].cap.fi + " ja " + b[2].name.fi + " " + b[2].dim + " " + b[2].cap.fi + ".";
    }
    return "Our matte-black shipping boxes come in three sizes: " + b[0].name.en + " " + b[0].dim + " " + b[0].cap.en + ", " +
      b[1].name.en + " " + b[1].dim + " " + b[1].cap.en + ", and " + b[2].name.en + " " + b[2].dim + " " + b[2].cap.en + ".";
  }

  function kb1ShippingAnswer(lang) {
    var fi = lang === "fi";
    var r = KB1.store.shipRegions;
    var list = KB1.store.couriers.join(", ");
    if (fi) return "Arviomme ovat: " + r[0].fi + "; " + r[1].fi + "; " + r[2].fi + ". " + KB1.store.couriersLabel.fi + " " + list + ". " + KB1.store.courierNote.fi;
    return "Here are our estimates: " + r[0].en + "; " + r[1].en + "; " + r[2].en + ". " + KB1.store.couriersLabel.en + " " + list + ". " + KB1.store.courierNote.en;
  }

  function kb1VatAnswer(lang) {
    var s = KB1.store;
    return s.vatFiEu[lang] + " " + s.vatOut[lang] + " " + s.vatNote[lang];
  }

  function kb1Result(lang, topic, text, extra) {
    var res = { lang: lang, topic: topic, ids: [], bags: [], text: text, brain: "kb1" };
    if (extra) for (var k in extra) if (Object.prototype.hasOwnProperty.call(extra, k)) res[k] = extra[k];
    return res;
  }

  function kb1Lang(raw, pageLang) {
    var q = kb1Norm(raw);
    if (kb1Any(q, ["in finnish", "suomeksi", "suomea"])) return "fi";
    if (kb1Any(q, ["in english", "englanniksi"])) return "en";
    if (/[äöå]/.test(String(raw).toLowerCase())) return "fi";
    var fiHits = 0, enHits = 0;
    var fiWords = ["moi", "hei", "terve", "onko", "onks", "mita", "mitka", "mika", "missa", "miten", "kuinka", "paljonko", "teilla", "kahvi", "kahvia", "maito", "maitoa", "kauramaito", "juoma", "juomat", "juomia", "pussi", "pussit", "pusseja", "kahvipusseja", "toimitus", "laatikko", "laatikot", "laatikkonne", "kuppi", "kupit", "muki", "mukeista", "kerro", "haluan", "voinko", "voiko", "saako", "enta", "olen", "olet", "ovat", "maksaa", "hinta", "alv", "lahja", "lahjana", "suomesta", "paketti", "pakettini", "tilauksestani", "toimistollemme", "yrityksellemme", "rikki", "oon", "hyvityksen", "sisaltaa", "painettu", "vaahtoon", "valmista", "skannaa", "esittele", "itsesi", "pinkki", "vaaleanpunainen", "turkoosi", "kiitos", "ja", "on"];
    var enWords = ["the", "you", "your", "do", "does", "is", "are", "what", "which", "where", "how", "can", "have", "has", "i", "my", "me", "we", "a", "an", "of", "and", "or", "to", "in", "for", "with", "about", "tell", "hi", "hello", "hey", "please", "much", "price", "milk", "oat", "coffee", "drink", "drinks", "bag", "bags", "box", "boxes", "cup", "cups", "shipping", "delivery", "gift", "refund", "order", "parcel", "vat", "who", "introduce", "yourself"];
    var toks = q.split(" ");
    for (var i = 0; i < toks.length; i++) {
      if (fiWords.indexOf(toks[i]) !== -1) fiHits++;
      if (enWords.indexOf(toks[i]) !== -1) enHits++;
    }
    if (fiHits > enHits) return "fi";
    if (enHits > fiHits) return "en";
    var d = detectLang(raw, pageLang);
    if (d === "fi") return "fi";
    if (fiHits === 0 && enHits === 0 && pageLang === "fi") return "fi";
    return "en";
  }

  function kb1Route(raw, opts) {
    opts = opts || {};
    var pageLang = opts.lang === "fi" ? "fi" : "en";
    var q = kb1Norm(raw);
    if (!q) return null;
    var lang = kb1Lang(raw, pageLang);
    var fi = lang === "fi";
    var prevTopic = kb1Ctx.topic;

    var drink = kb1FindDrink(q);
    var sku = kb1FindSku(q);
    var priceAsk = kb1Any(q, ["how much", "price", "prices", "cost", "costs", "paljonko", "hinta", "maksaa", "hintaa"]);
    var wantsStore = kb1ClusterHit(q, "store_bags") || kb1AnyPrefix(q, ["kahvipuss", "puss", "coffee bag", "pouch", "bean", "pre order", "preorder", "ennakkotila"]);
    var damaged = kb1AnyPrefix(q, ["damag", "broken", "rikki", "vahingoitt", "wrong order", "vaara tilaus", "complaint", "valitus", "annoyed", "pettyn"]);
    var refundish = kb1AnyPrefix(q, ["refund", "cancel", "return", "money back", "hyvity", "peruut", "palaut", "rahat takaisin", "withdrawal"]);
    var parcel = kb1AnyPrefix(q, ["parcel", "paketti", "pakettini", "where is my order", "track"]);

    var out = null;

    var shipAsk = kb1AnyPrefix(q, ["ship", "deliver", "courier", "toimit", "kuljet", "abroad", "ulkoma", "worldwide", "international"]);
    var vatAsk = kb1Any(q, ["vat", "alv", "tax", "taxes", "vero", "verot"]) || kb1AnyPrefix(q, ["arvonlisa", "veroton"]);

    /* Retired menu names -> current 30-drink menu (never recommend a drink that is not on the menu) */
    if (!drink && kb1Retired(q)) {
      out = kb1Result(lang, "menu", kb1RetiredAnswer(lang));
    }

    /* Languages */
    if (!out && kb1AnyPrefix(q, ["language", "languages", "kieli"])) {
      out = kb1Result(lang, "languages", KB1.com.languages[lang]);
    }

    /* Multi-part: shipping + VAT */
    if (!out && vatAsk && shipAsk) {
      out = kb1Result(lang, "vat", kb1VatAnswer(lang) + " " + kb1ShippingAnswer(lang));
    }
    var boxWord = kb1AnyPrefix(q, ["box", "boxes", "packaging"]) || kb1AnyInside(q, ["laatik"]);
    if (!out && shipAsk && !boxWord && !drink && !damaged && !refundish && !parcel) {
      var shipTxt = kb1ShippingAnswer(lang);
      if (wantsStore) shipTxt = KB1.store.summary[lang] + " " + shipTxt;
      out = kb1Result(lang, "shipping", shipTxt, wantsStore ? { bags: BAGS.slice() } : null);
    }

    /* Multi-turn follow-up: "what about the pink one?" / "entä se vaaleanpunainen?" */
    var followUp = /^(and|what about|how about|enta|entas)\b/.test(q) || kb1Any(q, ["the pink one", "pink one", "se vaaleanpunainen", "the turquoise one", "turquoise one", "se turkoosi"]);
    if (followUp && !drink && (prevTopic === "store" || prevTopic === "sku")) {
      var pink = kb1AnyPrefix(q, ["pink", "vaaleanpunai", "vaaleenpunai", "sakura", "pnk"]);
      var turq = kb1AnyPrefix(q, ["turq", "turkoo", "turkos"]);
      if (pink || turq) {
        var s1 = kb1Sku(pink ? "sakura-pink-250g" : "nordic-turquoise-250g");
        out = kb1Result(lang, "sku", kb1SkuAnswer(s1, lang, pink));
        kb1Ctx.skuId = s1.id;
      }
    }

    if (!out && damaged) {
      out = kb1Result(lang, "support-handoff", KB1.cs.escalation[lang]);
    }

    if (!out && (refundish || parcel)) {
      out = kb1Result(lang, "orders-refunds", KB1.cs.orders_refunds_shipping[lang]);
    }

    if (!out && kb1AnyPrefix(q, ["roast", "paaht", "origin", "alkupera", "coffee come from", "beans come from", "mista kahvinne", "mista kahvi"])) {
      out = kb1Result(lang, "sourcing", KB1.cs.sourcing_question[lang]);
    }

    var allergenAsk = kb1ClusterHit(q, "allergens") || kb1ClusterHit(q, "dietary_combo") || kb1AnyPrefix(q, ["allergen", "allerg", "nut", "pahkin", "gluten", "gluteen", "soy", "soija", "lactose", "laktoos"]);
    if (!out && allergenAsk) {
      var nutAsk = kb1AnyPrefix(q, ["nut", "pahkin"]);
      if (drink && !nutAsk) {
        out = kb1Result(lang, "ingredients", kb1DrinkAnswer(drink, lang), { ids: [drink.id] });
      } else if (nutAsk && kb1AnyPrefix(q, ["oat", "kaura", "iced", "jaa", "vegan", "vegaan", "dairy", "maito"])) {
        out = kb1Result(lang, "allergens", fi
          ? "Monet maitoa sisältävät juomamme on suunniteltu kuumana tai jääjuomana, ja kauramaito on saatavilla kasvipohjaisena vaihtoehtona tavallisen maidon rinnalla. Pähkinättömyydestä: lopulliset allergeenit vahvistetaan ennen avausta, ja juomat valmistetaan samoilla laitteilla, joten emme voi taata allergeenittomuutta. Kysy meiltä: info@smartcafe.fi tai WhatsApp +358 41 312 7330."
          : "Many of our milk drinks are planned hot or iced, and oat milk is available as the plant-based option alongside regular dairy milk. For nut-free needs: full verified allergens are confirmed before launch, and drinks are prepared on shared equipment, so we cannot give an allergen-free guarantee. Please check with us at info@smartcafe.fi or on WhatsApp at +358 41 312 7330.");
      } else {
        out = kb1Result(lang, "allergens", KB1.menu.allergens[lang] + " " + KB1.menu.milk[lang]);
      }
    }

    if (!out && (kb1ClusterHit(q, "foam_print") || (kb1AnyPrefix(q, ["foam", "vaahto"]) && kb1AnyPrefix(q, ["print", "tulost", "kuva", "logo", "picture", "photo"])))) {
      out = kb1Result(lang, "foam-print", KB1.foam[lang]);
    }

    if (!out && !drink && (kb1ClusterHit(q, "oat_milk") || kb1ClusterHit(q, "dairy_milk") || kb1AnyPrefix(q, ["oat", "kaura", "milk", "maito", "maidon", "dairy"]))) {
      out = kb1Result(lang, "milk", KB1.menu.milk[lang]);
    }

    if (!out && drink) {
      out = priceAsk
        ? kb1Result(lang, "drink-price", kb1DrinkPriceAnswer(drink, lang), { ids: [drink.id] })
        : kb1Result(lang, "drink", kb1DrinkAnswer(drink, lang), { ids: [drink.id] });
      kb1Ctx.drinkId = drink.id;
    }

    if (!out && kb1AnyPrefix(q, ["calorie", "kalori", "nutrition", "ravinto"])) {
      out = kb1Result(lang, "nutrition", fi
        ? "Ravintoarvot ja kalorit vahvistetaan ennen avausta. Kysy meiltä: info@smartcafe.fi tai WhatsApp +358 41 312 7330."
        : "Nutrition and calories are confirmed before launch. Questions: info@smartcafe.fi or WhatsApp +358 41 312 7330.");
    }

    if (!out && (kb1ClusterHit(q, "cups") || kb1AnyPrefix(q, ["mug", "muki", "mukei"]))) {
      out = kb1Result(lang, "cups", KB1.cups.mug[lang] + " " + KB1.cups.size[lang]);
    }

    if (!out && kb1AnyPrefix(q, ["label", "etiket", "back of", "takapuol", "printed on", "painettu"])) {
      out = kb1Result(lang, "labels", KB1.store.labels[lang]);
    }

    var boxAsk = kb1AnyPrefix(q, ["shipping box", "box", "boxes", "packaging"]) || kb1AnyInside(q, ["laatik"]);
    if (!out && boxAsk && kb1AnyPrefix(q, ["theme", "teema", "edition", "turq", "turkoo", "pink"])) {
      out = kb1Result(lang, "box-editions", KB1.store.boxEditions.t[lang] + " " + KB1.store.boxEditions.p[lang]);
    }
    if (!out && boxAsk && !sku) {
      out = kb1Result(lang, "boxes", kb1BoxesAnswer(lang));
    }

    if (!out && (kb1ClusterHit(q, "gift") || kb1AnyPrefix(q, ["gift", "lahja"]))) {
      out = kb1Result(lang, "gift", KB1.store.gift[lang]);
    }

    if (!out && (kb1ClusterHit(q, "scan_and_brew") || kb1AnyPrefix(q, ["scan", "skann", "qr"]))) {
      out = kb1Result(lang, "scan-brew", KB1.store.scan[lang]);
    }

    if (!out && (kb1Any(q, ["vat", "alv", "tax", "taxes", "vero", "verot"]) || kb1AnyPrefix(q, ["arvonlisa", "veroton"]))) {
      var vtxt = kb1VatAnswer(lang);
      if (kb1AnyPrefix(q, ["merch", "oheistuote", "service", "palvelu"])) vtxt += " " + KB1.com.vatB2b[lang];
      if (kb1AnyPrefix(q, ["vat id", "vat number", "alv tunniste", "reverse", "kaannetty"])) vtxt += " " + KB1.com.vatEuB2b[lang];
      out = kb1Result(lang, "vat", vtxt);
    }

    if (!out && sku) {
      out = kb1Result(lang, "sku", kb1SkuAnswer(sku, lang, false));
      kb1Ctx.skuId = sku.id;
    }

    if (!out && (kb1ClusterHit(q, "b2b_office") || kb1AnyPrefix(q, ["office", "toimisto", "company", "yrityk", "workplace", "tyopaik", "corporate"]))) {
      if (!kb1AnyPrefix(q, ["advertise", "advertising", "screen", "maino", "naytt"])) {
        out = kb1Result(lang, "b2b", KB1.cs.b2b_office_corporate[lang], { openB2B: true });
      }
    }

    if (!out && wantsStore) {
      out = kb1Result(lang, "store", KB1.store.summary[lang] + " " + KB1.store.grind[lang], { bags: BAGS.slice() });
    }

    if (!out && (kb1ClusterHit(q, "shipping") || kb1AnyPrefix(q, ["ship", "deliver", "courier", "toimit", "lahet", "kuljet"]))) {
      out = kb1Result(lang, "shipping", kb1ShippingAnswer(lang));
    }

    if (!out && (kb1ClusterHit(q, "contact") || kb1AnyPrefix(q, ["customer service", "asiakaspalvel", "contact", "yhteystied"]))) {
      out = kb1Result(lang, "support", KB1.cs.general[lang]);
    }

    if (!out && kb1ClusterHit(q, "greeting_intro")) {
      var rest = q.replace(/\b(hi|hello|hey|helo|hii|heii|lumi|pink|pinkki|turquoise|turkoosi|moi|hei|terve|who are you|who are|kuka olet|introduce yourself|introduce|yourself|esittele itsesi|esittele|esitella|itsesi|can you|voitko|please)\b/g, " ").replace(/\s+/g, " ").trim();
      if (!rest) {
        out = kb1Result(lang, "intro", KB1.intro[lang] + " " + KB1.followOn[lang]);
      }
    }

    if (!out && kb1Any(q, ["menu", "what drinks", "which drinks", "drink list", "mita juomia", "juomalista", "mita teilla on", "what do you have", "what can i order", "mita voin tilata"])) {
      out = kb1Result(lang, "menu", KB1.menu.summary[lang]);
    }

    if (out) {
      kb1Ctx.topic = out.topic;
      kb1Ctx.lang = lang;
      return out;
    }
    return null;
  }

  function kb1GuardLegacy(res) {
    if (!res || !res.text) return res;
    var t = kb1Strip(res.text);
    if (!kb1Retired(t)) return res;
    var lg = res.lang === "fi" ? "fi" : "en";
    var ids = (res.ids || []).filter(function (id) {
      var d = byId(id);
      return d && !kb1Retired(kb1Strip(d.en + " " + d.fi));
    });
    return kb1Result(lg, "menu", kb1RetiredAnswer(lg), { ids: ids });
  }

  function kb1RememberLegacy(res) {
    if (!res || !res.topic) return;
    var t = res.topic;
    if (t === "store" || t === "bags") kb1Ctx.topic = "store";
    else if (t === "fallback" || t === "greeting" || t === "thanks") { /* keep previous context */ }
    else kb1Ctx.topic = t;
  }

  /* ---------- Main Unified Answer Engine ---------- */
  function fallbackChips(lang) {
    var fi = lang === "fi";
    return [
      { id: "recommend", label: fi ? "Suosittele juomaa" : "Recommend a drink" },
      { id: "bags", label: fi ? "Kahvipussit" : "Coffee bags" },
      { id: "payments", label: fi ? "Maksutavat ja toimitus" : "Payments & shipping" }
    ];
  }

  function answer(query, opts) {
    opts = opts || {};
    var pageLang = opts.lang === "fi" ? "fi" : "en";
    var chipId = opts.chipId || "";
    var raw = String(query || "").trim();
    var q = raw.toLowerCase();
    var lang = chipId ? pageLang : detectLang(raw, pageLang);
    var fi = lang === "fi";

    /* Milk & oat-milk questions — before location, because Finnish "Missä" is also a location stem. */
    if (
      !chipId && (
        hasWord(q, "milk|oat milk|oat drink|oat|dairy") ||
        hasStem(q, "maito|maidon|maitoa|kauramait|kaurajuom|kaura")
      )
    ) {
      var milkEn = "Pink Iced Latte, Café au Lait, Southeast Asian White Coffee, Americano Latte, Cappuccino, Dry Cappuccino, Wet Cappuccino, Flat White, Italian Latte, Caramel Latte, Vanilla Latte, Hazelnut Latte, Caramel Sea Salt Latte, Mocha, Caramel Macchiato, Middle Eastern Mocaccino, Caramel Sea Salt Mocha, Japanese Green Tea Coffee, Hazelnut Matcha Latte, Matcha Latte, Strawberry Matcha Latte, Mango Matcha Latte, Vanilla Matcha Latte, Coconut Matcha Latte, Caramel Matcha Latte, Hazelnut Milk, Caramel Sea Salt Chocolate, Hazelnut Milk Chocolate, and Milk Chocolate";
      var milkFi = "Pink Jäälatte, Maitokahvi, Kaakkoisaasialainen valkoinen kahvi, Americano Latte, Cappuccino, Kuiva cappuccino, Märkä cappuccino, Flat White, Italialainen latte, Karamellilatte, Vaniljalatte, Hasselpähkinälatte, Suolakaramellilatte, Mokka, Karamellimacchiato, Lähi-idän mocaccino, Suolakaramellimokka, Japanilainen vihreä tee -kahvi, Hasselpähkinä-matchalatte, Matchalatte, Mansikka-matchalatte, Mango-matchalatte, Vanilja-matchalatte, Kookos-matchalatte, Karamelli-matchalatte, Hasselpähkinämaito, Suolakaramellikaakao, Hasselpähkinäkaakao ja Maitokaakao";
      return {
        lang: lang,
        topic: "milk",
        ids: [],
        bags: [],
        text: fi
          ? "Kyllä — sekä tavallinen maito että kauramaito ovat saatavilla. Maitopohjaiset juomat, joissa on oletuksena maitoa: " + milkFi + ". Kauramaito on kasvipohjainen vaihtoehto näihin maitoa sisältäviin juomiin. Espressossa ja Americanossa ei ole lisättyä maitoa vakiona. Lopulliset reseptit ja allergeenit vahvistetaan ennen avausta. Maito- ja allergeenikysymykset: info@smartcafe.fi tai WhatsApp +358 41 312 7330."
          : "Yes — both regular dairy milk and oat milk are available. Milk-based drinks that contain dairy milk by default: " + milkEn + ". Oat milk is available as a plant-based option for these milk drinks. Espresso and Americano have no added milk by default. Final recipes and allergens will be confirmed before launch. Milk and allergen questions: info@smartcafe.fi or WhatsApp +358 41 312 7330."
      };
    }


    /* PR #38 customer-service requests — before payments/store/location so support asks are specific. */
    var contactEn = " You can reach us at info@smartcafe.fi or on WhatsApp at +358 41 312 7330.";
    var contactFi = " Saat meidät kiinni osoitteesta info@smartcafe.fi tai WhatsAppissa numerosta +358 41 312 7330.";

    if (
      !chipId && (
        hasWord(q, "customer service|customer support|call support|calling support|human help|speak to a person|talk to a person|talk to someone|human agent|support team") ||
        hasStem(q, "asiakaspalvel|asiakastuk|ihmisen kanssa|oikea ihminen")
      )
    ) {
      return guardAnswer({
        lang: lang,
        topic: "support",
        ids: [],
        bags: [],
        text: fi
          ? "Totta kai — autan asiakaspalvelupyynnöissä, tilauksissa, toimituksissa ja palautuksissa." + contactFi
          : "Of course — I can help with customer service, orders, shipping and returns." + contactEn
      });
    }

    if (
      !chipId &&
      !(hasWord(q, "cancel|cancellation|refund|refunds|return|returns") || hasStem(q, "peruut|hyvity|palaut")) && (
        hasWord(q, "order help|my order|order status|pre-order|preorder|pre order|where is my order|track my order") ||
        hasStem(q, "tilauksen tila|ennakkotilau|missä tilaukseni|tilaukseni")
      )
    ) {
      return guardAnswer({
        lang: lang,
        topic: "order",
        ids: [],
        bags: [],
        text: fi
          ? "Ennakkotilausvaraukset ovat tällä hetkellä maksuttomia ja sitoumuksettomia, koska verkkomaksu ei ole vielä auki. Kerro tilauksestasi, niin autamme tarkistamaan sen." + contactFi
          : "Pre-order reservations are currently free and without obligation, because online checkout is not open yet. Tell us about your order and we will help check it." + contactEn
      });
    }

    if (
      !chipId && (
        hasWord(q, "refund|refunds|return|returns|cancellation|cancel|cancel my order|cancel order|withdrawal") ||
        hasStem(q, "hyvity|palautu|palautus|peruutus|peruuttam|peruuta|peruuttaa")
      )
    ) {
      return guardAnswer({
        lang: lang,
        topic: "refund",
        ids: [],
        bags: [],
        text: fi
          ? "Autamme mielellämme peruutuksissa, palautuksissa ja hyvityksissä. Kun EU:n kuluttajan 14 päivän peruuttamisoikeus soveltuu etämyyntiin, voit yleensä peruuttaa ostoksen 14 päivän kuluessa. Verkkomaksu ei ole vielä auki, ja ennakkotilausvaraukset ovat maksuttomia ja sitoumuksettomia." + contactFi
          : "We are happy to help with cancellations, returns and refunds. Where the EU consumer 14-day right of withdrawal applies to a distance purchase, you can generally withdraw within 14 days. Online checkout is not open yet, and pre-order reservations are free and without obligation." + contactEn
      });
    }

    if (
      !chipId && (
        hasWord(q, "event|events|sponsorship|sponsorships|sponsor|partnership|partnerships") ||
        hasStem(q, "tapahtum|spons|kumppanu|yhteistyö")
      )
    ) {
      var eventFi = fi;
      if (!/[äöå]/i.test(q) && !hasStem(q, "tapahtum|haluamme|kumppanu|yhteistyö|sponsoro") && (pageLang === "en" || hasWord(q, "we|want|event|events|partnership|partnerships|inquiry|sponsor"))) {
        eventFi = false;
      }
      if (/[äöå]/i.test(q) || hasStem(q, "tapahtum|haluamme|kumppanuust|yhteistyö")) eventFi = true;
      return guardAnswer({
        lang: eventFi ? "fi" : "en",
        topic: "events",
        ids: [],
        bags: [],
        openB2B: true,
        actions: [
          {
            label: eventFi ? "Tapahtuma- tai sponsorointitiedustelu" : "Event or sponsorship inquiry",
            href: "mailto:info@smartcafe.fi?subject=" + encodeURIComponent(eventFi ? "Tiedustelu: tapahtuma tai sponsorointi" : "Event or sponsorship inquiry — Smart Café")
          }
        ],
        text: eventFi
          ? "Tapahtumat, sponsoroinnit ja kumppanuudet onnistuvat — kerro tilaisuudesta, niin ohjaamme pyynnön eteenpäin." + contactFi
          : "Events, sponsorships and partnerships are welcome — tell us about the occasion and we will route your request." + contactEn
      });
    }

    /* 1. Recommender trigger */
    if (
      chipId === "recommend" ||
      hasWord(q, "recommend|recommendation|suggest|surprise me|what should i get|help me choose") ||
      hasStem(q, "suosittel|mitä suosittelet|en osaa päättää")
    ) {
      return {
        lang: lang,
        topic: "recommend",
        openRecommender: true,
        ids: [],
        bags: [],
        text: fi
          ? "Autan sinua löytämään sopivan juoman tai kahvipussin muutamalla napautuksella! Valitse alta, tekeekö mieli kuumaa juomaa, jääjuomaa vai kahvipussia kotiin."
          : "I can match you with the right drink or coffee bag in a few taps! Pick below whether you want a hot drink, an iced drink, or coffee bags for home."
      };
    }

    /* 2. Payments & PayPal (unified PR #27 methods — zero Epassi/Edenred/Smartum/Pivo, no Google Pay for walk-up) */
    if (
      chipId === "payments" ||
      hasWord(q, "pay|payment|payments|paytrail|stripe|paypal|mobilepay|apple pay|google pay|contactless|visa|mastercard|card|cards|epassi|edenred|smartum|pivo|checkout|maksaa|kortilla|lähimaksu") ||
      hasStem(q, "maksutav|maksu|paypal|lähimaks")
    ) {
      return {
        lang: lang,
        topic: "payments",
        ids: [],
        bags: [],
        text: fi
          ? "Kaupan Stripe-kassa hyväksyy kortit (Visa ja Mastercard), Apple Payn, Google Payn, Linkin, Klarnan, MobilePayn, Revolut Payn ja PayPalin."
          : "The store's Stripe checkout accepts cards (Visa & Mastercard), Apple Pay, Google Pay, Link, Klarna, MobilePay, Revolut Pay and PayPal."
      };
    }

    /* 3. Shipping Boxes (checked BEFORE general shipping!) */
    if (
      chipId === "boxes" ||
      hasWord(q, "shipping box|shipping boxes|lumi box|lumi boxes|box sizes|box size|packaging") ||
      hasStem(q, "toimituslaatik|postituslaatik|laatik")
    ) {
      return {
        lang: lang,
        topic: "boxes",
        ids: [],
        bags: [],
        text: fi
          ? "Mattamustat toimituslaatikkomme ovat saatavilla Turquoise Lumi Edition- ja Pink Lumi Edition -versioina kolmessa koossa: Small (S) 220 × 160 × 90 mm, Medium (M) 310 × 230 × 125 mm ja Large (L / B2B) 420 × 320 × 240 mm. Jokaisessa laatikossa on myös Scan & Brew -QR-kortti, josta saat valmistusvinkit Lumilta. Toimituslaatikoista ja toimituksista: info@smartcafe.fi tai WhatsApp +358 41 312 7330."
          : "Our matte-black shipping boxes come in Turquoise Lumi Edition and Pink Lumi Edition in three sizes: Small (S) 220 × 160 × 90 mm, Medium (M) 310 × 230 × 125 mm, and Large (L / B2B) 420 × 320 × 240 mm. Every box also includes a Scan & Brew QR card that opens Lumi for brewing tips. For shipping boxes and delivery questions: info@smartcafe.fi or WhatsApp +358 41 312 7330."
      };
    }

    /* 4. Cup Sizes (checked BEFORE shipping & drink match — word boundaries prevent "cups"->"ups" and "ovat"->"vat") */
    if (
      hasWord(q, "cup size|cup sizes|sizes|size") && (hasWord(q, "cup|cups|drink|drinks") || hasStem(q, "kup|juom")) ||
      hasStem(q, "kuppikok|minkä kokois") && (hasStem(q, "kup") || hasWord(q, "cup|cups")) ||
      /what sizes? do the cups|minkä kokoisia kupit/i.test(q)
    ) {
      return {
        lang: lang,
        topic: "cups",
        ids: [],
        bags: [],
        text: fi
          ? "Kuumat juomat tarjoillaan mattavalkoisissa paperikupeissa ja jääjuomat kirkkaissa muovisissa jääkupeissa — tukevasti arkeen ilman keraamisia mukeja. Tarkat millilitrakoot, lopulliset reseptit ja allergeenit vahvistetaan ennen avausta."
          : "Hot drinks are served in matte-white paper hot cups and iced drinks in clear plastic iced cups — built for grab-and-go with zero ceramic mugs. Exact millilitre cup sizes, final recipes and allergens will be confirmed before launch."
      };
    }

    /* 5. Ingredients & Allergens (names exact ingredients & allergens when a drink is mentioned!) */
    if (
      hasWord(q, "ingredient|ingredients|allergen|allergens|allergy|allergies|gluten|nut|nuts|dairy|soy") ||
      hasStem(q, "aineks|allergeen|allergia|gluteen|pähkin|sisältä")
    ) {
      var targetDrink = findNamedDrink(q);
      if (targetDrink) {
        var dName = fi ? targetDrink.fi : targetDrink.en;
        var ing = drinkIngredients(targetDrink, lang);
        var alg = drinkAllergens(targetDrink, lang);
        var srv = serveLabel(targetDrink, lang);
        return {
          lang: lang,
          topic: "ingredients",
          ids: [targetDrink.id],
          bags: [],
          text: fi
            ? dName + " (" + srv + ") — Ainekset: " + ing + ". Allergeenit: " + alg + " Lopulliset reseptit ja allergeenit vahvistetaan ennen avausta."
            : dName + " (" + srv + ") — Ingredients: " + ing + ". Allergens: " + alg + " Final recipes and allergens will be confirmed before launch."
        };
      }
      return {
        lang: lang,
        topic: "ingredients",
        ids: [],
        bags: [],
        text: fi
          ? "Kaikkien 30 suunnitellun juomamme ainekset ja allergeenit (maito / kaurajuomavaihtoehto, hasselpähkinämakusiirappi, kaakaopohja) näkyvät suoraan Menu-kortissa ennen tilausta. Sekä tavallinen maito että kauramaito ovat saatavilla. Kysy minkä tahansa juoman nimellä, niin kerron tarkemmat tiedot — lopulliset tiedot vahvistetaan ennen avausta. Allergeenikysymykset: info@smartcafe.fi tai WhatsApp +358 41 312 7330."
          : "Ingredients and allergens for all 30 planned drinks (dairy milk with oat-drink option, hazelnut flavouring, cocoa base) are shown on each drink card in our Menu. Both regular dairy milk and oat milk are available. Ask about any drink by name and I'll read them out — final recipes and allergens will be confirmed before launch. Allergen questions: info@smartcafe.fi or WhatsApp +358 41 312 7330."
      };
    }

    /* 6. Coffee Bags / Store (supports Finnish inflections: pussi, pussit, pusseja!) */
    if (
      chipId === "bags" ||
      hasWord(q, "bag|bags|pouch|pouches|bean|beans|whole bean|filter ground|store|shop|merch|subscription|waitlist") ||
      hasStem(q, "kahvipuss|puss|kokopap|suodatinjauhat|kahvikaup|paahto|kuukausitilau") ||
      /nordic trio|metallic duo|lumi duo reserve|office blend/i.test(q)
    ) {
      return {
        lang: lang,
        topic: "store",
        ids: [],
        bags: BAGS.slice(),
        text: fi
          ? "Valikoimassamme on 5 mattamustaa 100 % Arabica -kahvipussia — Metallic Duo Edition 250 g, Nordic Turquoise 250 g, Sakura Pink 250 g, Lumi Duo Reserve 500 g ja Office Blend 1 kg — sekä Nordic Trio Discovery Box (3 × 250 g). Valitse kokopapu tai suodatinjauhatus, tai liity maksuttomalle kuukausitilauksen jonotuslistalle ennakkotilauksessa."
          : "We offer 5 matte-black 100% Arabica coffee pouches — Metallic Duo Edition 250 g, Nordic Turquoise 250 g, Sakura Pink 250 g, Lumi Duo Reserve 500 g and Office Blend 1 kg — plus the Nordic Trio Discovery Box (3 × 250 g). Choose whole bean or filter ground, or join the free monthly subscription waitlist via pre-order."
      };
    }

    /* 7. Brewing Guide (checked BEFORE drink matching so "Miten valmistan kahvin?" never scores as a drink!) */
    if (
      chipId === "brew" ||
      hasWord(q, "brew|brewing|pour-over|pour over|french press|recipe|recipes|grind|scan") ||
      hasStem(q, "valmist|keitt|pressopann|suodatin|skannaa")
    ) {
      return {
        lang: lang,
        topic: "brew",
        ids: [],
        bags: [],
        text: fi
          ? "Avaa Smart Café -sovelluksen Barista / Valmistus -välilehti saadaksesi pussikohtaiset valmistusohjeet (suodatin, pour-over, espresso ja pressopannu) 100 % Arabica -paahdoillemme — tai skannaa Lumi-toimituslaatikkosi QR-kortti."
          : "Open the Barista / Brew tab in the Smart Café app for bag-specific brewing recipes (filter, pour-over, espresso and French press) tuned for our 100% Arabica roasts — or scan the QR card inside your Lumi shipping box."
      };
    }

    /* 8. B2B Venue & Screen-Ad Fast-Track (public contact details ONLY) */
    if (
      chipId === "b2b" ||
      hasWord(q, "b2b|office|offices|venue|venues|hotel|hotels|campus|host|partner|partnership|advertise|advertising|sponsor|sponsorship|screen|screens|ads|ad") ||
      hasStem(q, "toimist|hotell|kampus|kumppan|maino|näyt|spons|tiloihimme|yrityk")
    ) {
      var isAds = hasWord(q, "advertise|advertising|sponsor|sponsorship|screen|screens|ads|ad") || hasStem(q, "maino|näyt|spons");
      return {
        lang: lang,
        topic: "b2b",
        openB2B: true,
        ids: [],
        bags: [],
        actions: [
          {
            label: fi ? "Smart Café tiloihimme" : "Host a Smart Café",
            href: "mailto:info@smartcafe.fi?subject=" + encodeURIComponent(fi ? "Tiedustelu: Smart Café tiloihimme" : "Venue inquiry — Host a Smart Café")
          },
          {
            label: fi ? "Mainosta näytöillä" : "Advertise on screens",
            href: "mailto:info@smartcafe.fi?subject=" + encodeURIComponent(fi ? "Tiedustelu: Näyttömainonta" : "Screen-ad inquiry — Smart Café")
          }
        ],
        text: isAds
          ? (fi
              ? "Näyttömainonta ja sponsorointi Smart Café -pisteidemme näytöillä onnistuvat helposti: ota yhteyttä osoitteeseen info@smartcafe.fi tai numeroon +358 41 312 7330 (myös WhatsApp). Valitse alta valmis sähköpostipohja."
              : "Screen advertising and sponsorship on our Smart Café kiosk displays are easy to arrange: reach us at info@smartcafe.fi or +358 41 312 7330 (also on WhatsApp). Use the quick action below to open a pre-filled inquiry.")
          : (fi
              ? "Smart Café tuo kompaktin (~2,5 m²) 24/7-kahvipisteen yli 30 tuoreella juomalla toimistoihin, kampuksille, hotelleihin ja kohteisiin — ja tarjoaa myös näyttömainontaa. Ota yhteyttä: info@smartcafe.fi tai +358 41 312 7330 (WhatsApp)."
              : "Smart Café brings a compact (~2.5 m²), 24/7 specialty coffee station with 30+ fresh drinks to offices, campuses, hotels and venues — plus on-screen advertising. Reach us at info@smartcafe.fi or +358 41 312 7330 (WhatsApp).")
      };
    }

    /* 9. Worldwide Shipping, VAT & Export Readiness (strict word boundaries — never matches "ovat" or "cups"!) */
    if (
      chipId === "shipping" ||
      hasWord(q, "ship|ships|shipping|deliver|delivery|worldwide|international|customs|export|eori|vat|alv|dhl|posti|ups|fedex|germany|eu|europe|abroad") ||
      hasStem(q, "toimit|tulli|vienti|saksaan|euroop|maailmanlaaj|ulkomai")
    ) {
      return {
        lang: lang,
        topic: "shipping",
        ids: [],
        bags: [],
        text: fi
          ? "Suunnittelemme toimituksia Suomeen, Pohjoismaihin ja EU:hun (13,5 % Suomen elintarvike-/kahvi-ALV; oheistuotteissa 25,5 % ALV) sekä maailmanlaajuisesti EU:n ulkopuolelle (0 % vienti-ALV; vastaanottaja vastaa paikallisista tuontitulleista ja veroista). Vientivalmius on rakennettu suoraan kauppamme ennakkotilaukseen. Toimituskysymykset: info@smartcafe.fi tai WhatsApp +358 41 312 7330."
          : "We plan deliveries across Finland, the Nordics & EU (13.5% Finnish food and packaged-coffee VAT included; 25.5% VAT on merch) and worldwide outside the EU (0% Finnish export VAT; recipient pays local import duties and taxes). Export readiness is built into our store pre-order flow. Shipping questions: info@smartcafe.fi or WhatsApp +358 41 312 7330."
      };
    }

    /* 10. Identity ("What is Lumi?" / "Who is the founder?") */
    if (
      hasWord(q, "who are you|what is lumi|about lumi|founder|owner|who built|who made|who owns|company|smart cafe") ||
      hasStem(q, "kuka olet|mikä on lumi|perustaj|omistaj|yritys")
    ) {
      return {
        lang: lang,
        topic: "identity",
        ids: [],
        bags: [],
        text: fi
          ? "Olen Lumi, Smart Café Finland Oy:n virallinen opas (Y-tunnus 3657319-3, Helsinki) — mukana Nordic Turquoise- ja Sakura Pink -versioina auttamassa 30 juomamme, mattamustien kahvipussien, toimituslaatikoiden, maksutapojen ja kumppanuuksien kanssa."
          : "I'm Lumi, the official guide for Smart Café Finland Oy (Business ID 3657319-3, Helsinki) — here in Nordic Turquoise and Sakura Pink to help with our 30 planned drinks, matte-black coffee pouches, shipping boxes, payments and partnerships."
      };
    }

    /* 11. Location / Opening / Walk-up Kiosk (NO Google Pay for walk-up!) */
    if (
      hasWord(q, "where|location|locations|helsinki|open|opening|launch|hours|24/7|kiosk|walk-up|walk up|refund|contact|support|email|phone") ||
      hasStem(q, "missä|sijaint|avau|aukiolo|yhteys|tuki|palautu|sähköpost|puhelin")
    ) {
      return {
        lang: lang,
        topic: "location",
        ids: [],
        bags: [],
        text: fi
          ? "Smart Café Finland Oy valmistautuu avaamaan Helsingin seudulla. Pisteillämme maksat nopeasti lähimaksulla (Apple Pay, MobilePay ja lähimaksukortit) ilman sovelluspakkoa. Tuki ja yhteydenotot: info@smartcafe.fi tai +358 41 312 7330."
          : "Smart Café Finland Oy is preparing to launch in the Helsinki region. At our kiosks, simply tap Apple Pay, MobilePay or a contactless card — no app required. Support and contact: info@smartcafe.fi or +358 41 312 7330."
      };
    }

    /* 12. Drink matching */
    var dm = matchDrinks(q, chipId);
    if (dm.ids.length) {
      var names = dm.ids.slice(0, 3).map(function (id) {
        var d = byId(id);
        return d ? (fi ? d.fi : d.en) : "";
      }).filter(Boolean).join(", ");
      return {
        lang: lang,
        topic: "drinks",
        ids: dm.ids,
        bags: [],
        text: fi
          ? "Tässä sinulle sopivia vaihtoehtoja 30 juoman valikoimastamme: " + names + ". Kuumat juomat tarjoillaan mattavalkoisissa paperikupeissa ja jääjuomat kirkkaissa jääkupeissa. Napauta mitä tahansa kuppia nähdäksesi ainekset ja allergeenit."
          : "Here are great matches from our 30-drink menu: " + names + ". Hot drinks are served in matte-white paper hot cups and iced drinks in clear iced cups. Tap any cup to view ingredients and allergens."
      };
    }

    /* 13. Greeting / Thanks */
    if (hasWord(q, "hi|hello|hey|hei|moi|terve|huomenta")) {
      return {
        lang: lang,
        topic: "greeting",
        ids: [],
        bags: [],
        chips: fallbackChips(lang),
        text: fi
          ? "Hei, olen Lumi Smart Cafésta, maailman onnellisimmasta maasta, Suomesta. Kysy minulta 30 juomastamme, kahvipusseista, toimituslaatikoista, maksutavoista tai pyydä minua suosittelemaan juomaa!"
          : "Hi, I'm Lumi from Smart Café, from the happiest country in the world, Finland. Ask me about our 30 planned drinks, matte-black coffee pouches, shipping boxes, payments, or let me recommend a drink for you!"
      };
    }
    if (hasWord(q, "thank|thanks|kiitos|kiitti")) {
      return {
        lang: lang,
        topic: "thanks",
        ids: [],
        bags: [],
        text: fi
          ? "Ole hyvä! Kerro vain, jos haluat suosituksen juomasta, kahvipusseista tai toimituksista."
          : "You're welcome! Let me know anytime if you'd like a drink recommendation, coffee bag info, or shipping details."
      };
    }

    /* 14. Smart Fallback (never generic-only: always includes 3 tap chips) */
    return {
      lang: lang,
      topic: "fallback",
      ids: [],
      bags: [],
      chips: fallbackChips(lang),
      text: fi
        ? "Autan mielelläni! Kokeile jotakin alla olevista pikavalinnoista — voin suositella juomaa, kertoa kahvipusseistamme tai käydä läpi maksutavat ja toimitukset."
        : "I'd love to help! Try one of the quick options below — I can recommend a drink, show our coffee bags, or share payments and shipping details."
    };
  }

  /* ---------- Unified Voice & Speech Recognition Helpers ---------- */
  /* Microphone (speech-to-text) capability probe. Voice OUTPUT never uses the browser speech engine. */
  var _srSupport = null;
  function hasSpeechRecognition() {
    if (_srSupport !== null) return _srSupport;
    try {
      var SR = root.SpeechRecognition || root.webkitSpeechRecognition;
      if (typeof SR !== "function") {
        _srSupport = false;
        return false;
      }
      var probe = new SR();
      _srSupport = !!(probe && typeof probe.start === "function");
      try { if (probe.abort) probe.abort(); } catch (e) {}
    } catch (e) {
      _srSupport = false;
    }
    return _srSupport;
  }

  function resetSpeechProbe() {
    _srSupport = null;
  }

  /* Voice output uses only the pre-rendered natural adult voice clips (no browser speech engine). */
  function hasNeuralVoice() {
    try { return typeof root.Audio === "function"; } catch (e) { return false; }
  }

  /* Neural voice clips: pre-rendered natural adult voices served same-origin from /audio/lumi/. */
  var NEURAL_CLIPS = {"12ey7oibj5t":"kb2-price-01","2aq71o4ou9g":"kb2-price-02","1phldtmu8ga":"kb2-price-03","2b70xoy2bnd":"kb2-price-04","qd8e8z1hn3":"kb2-price-05","lvo5tnjfkt":"kb2-price-06","6pmuhed7no":"kb2-price-07","1upknfrr7y1":"kb2-price-08","174iiqb06zi":"kb2-price-09","11sssa3thub":"kb2-price-10","c6aa0f9vhl":"kb2-price-11","15yz95x9x5k":"kb2-price-12","1tq26fchu6g":"kb2-price-13","ibwy8hn0gu":"kb2-price-14","1j6trvdw0yn":"kb2-price-15","27w1kpki89d":"kb2-price-16","1u9ku6xxnkk":"kb2-price-17","3cnnlqglde":"kb2-price-18","17q307nd98i":"kb2-price-19","2ashjv2s44":"kb2-price-20","1iadnifz3tz":"kb2-paylive-01","oqluq3q0pw":"kb2-paylive-02","olha1pjn30":"kb2-paylive-03","1k0pd1abjgy":"kb2-paylive-04","2e81rq9vraq":"kb2-paylive-05","1qs316rsyph":"kb2-paylive-06","1gect2lkzvn":"kb2-paylive-07","dnayfmffzn":"kb2-paylive-08","16jjxi9wi1n":"kb2-paylive-09","115fmvykw2c":"kb2-paylive-10","1jnd7omu667":"kb2-paylive-11","1doeu823wns":"kb2-paylive-12","1tc8isk95gt":"kb2-paylive-13","fgrqr4rol6":"kb2-paylive-14","mew2kpfgev":"kb2-pay8-01","ymkur1xl3j":"kb2-pay8-02","25zdksesh48":"kb2-pay8-03","23id5kt5h90":"kb2-pay8-04","1716b0brqwh":"kb2-greeting-01","vmrv1hvtb1":"kb2-greeting-02","1ll3c0nsg9":"kb2-cups-01","ml80uued0u":"kb2-cups-02","28wuksuypi0":"kb2-payments-01","1t97carbzop":"kb2-payments-02","l9udxzzer3":"kb2-store-products-01","2fskkxtfab4":"kb2-store-products-02","26w3a0jyt4":"kb2-shipping-posti-01","if4jsf5h3b":"kb2-shipping-posti-02","43as77bnny":"kb2-returns-kkv-01","1f0ytsxk1kt":"kb2-returns-kkv-02","2b5w379w0wf":"kb2-contact-hours-01","scysskz7yy":"kb2-contact-hours-02","hg93mko6jl":"kb2-allergens-01","16llrpkgk2n":"kb2-allergens-02","20xyayfctdv":"kb2-nutrition-01","r0k97970rv":"kb2-nutrition-02","qvraspto76":"kb2-locations-01","24yd7vrk4f0":"kb2-locations-02","1qq0mwiptgk":"kb2-walk-up-01","2d1eb0ry2w2":"kb2-walk-up-02","26yi8bci8pw":"kb2-matcha-01","271c2ch1aa3":"kb2-matcha-02","2771npruuu1":"kb2-iced-drinks-01","18zrjfqz334":"kb2-iced-drinks-02","t0sscsxt41":"kb2-espresso-price-01","sesiyp9sq1":"kb2-espresso-price-02","i1ole61g2r":"kb2-themes-01","22uklpnqtv1":"kb2-themes-02","1rorbtd29py":"kb2-social-media-01","r4lnflu1le":"kb2-social-media-02","1falxj47wrz":"kb2-barista-01","hk8wyql4uj":"kb2-barista-02","n2k2dhb4si":"kb2-gifts-01","pvye64tvzs":"kb2-gifts-02","1zbenssoev1":"kb2-subscriptions-01","1n3h5mamn2m":"kb2-subscriptions-02","q7g7x0hyqz":"kb2-storage-01","eky2id0sx8":"kb2-storage-02","1jcc7p6ptxc":"kb2-coffee-origin-01","1hbg7xyvu3z":"kb2-coffee-origin-02","52o0exlniz":"kb2-grinding-01","17ze95hf2yb":"kb2-grinding-02","2ayctc5a1mt":"kb2-vat-01","20ro1g62okz":"kb2-vat-02","2bf5ypwro5q":"kb2-shipping-boxes-01","n886vzibz2":"kb2-shipping-boxes-02","8o1gh3l33l":"kb2-company-address-01","1qz5sr2a1u0":"kb2-company-address-02","aydxs2j48z":"kb2-thanks-01","1xnrg9q5dz4":"kb2-thanks-02","2dsgjov3qcd":"kb2-preorder-01","1vuhrfzy7wm":"kb2-preorder-02","1ydzfh86t3n":"kb2-store-metallic-duo-edition-250g-01","17ith8f7ssz":"kb2-store-metallic-duo-edition-250g-02","29l9bvtsmqe":"kb2-store-nordic-turquoise-250g-01","vjnn1sfhpn":"kb2-store-nordic-turquoise-250g-02","22vbl6utu6d":"kb2-store-sakura-pink-250g-01","96ojdtq203":"kb2-store-sakura-pink-250g-02","12mcrnfg82b":"kb2-store-lumi-duo-reserve-500g-01","2gj2p4l5q7k":"kb2-store-lumi-duo-reserve-500g-02","1wla2psdcwt":"kb2-store-office-blend-1kg-01","wlgtl4d2vl":"kb2-store-office-blend-1kg-02","8vjw5xbjd4":"kb2-store-nordic-trio-discovery-box-01","h4njo7bk1h":"kb2-store-nordic-trio-discovery-box-02","tcefoq2oaw":"kb2-combo-01","2fb6378m44v":"kb2-combo-02","1j9n808h1wu":"kb2-combo-03","zkls6opvyy":"kb2-combo-04","1oo1aauzzhn":"kb2-combo-05","kl8kcncngt":"kb2-combo-06","1i69uwye4tq":"kb2-combo-07","2qtng6t6lp":"kb2-combo-08","zk7muuz52p":"kb2-combo-09","2cl6uockcet":"kb2-combo-10","1syustjmznx":"kb2-combo-11","1tmvuip08gq":"kb2-combo-12","1jd1ugoglpa":"kb2-combo-13","219qm0mnh4":"kb2-combo-14","eaz0z5sfpl":"kb2-combo-15","1jdlp3acbc5":"kb2-combo-16","1mxgepad4dj":"kb2-combo-17","1fiwqu42ult":"kb2-combo-18","anc6xyy60j":"kb2-combo-19","2e98vkipfo8":"kb2-combo-20","1g1u1bhv0uw":"kb2-combo-21","2ebbm4cmzxn":"kb2-combo-22","k7f90z1sww":"kb2-combo-23","b7tw9l47ly":"kb2-combo-24","2gij3cwxkoo":"kb2-combo-25","11nm1jubix2":"kb2-combo-26","2bdex7hk3ik":"kb2-combo-27","11l5bx713sq":"kb2-combo-28","kx5nkfvuub":"kb2-combo-29","5uq7dz1hqm":"kb2-combo-30","19pe6d1rmfo":"kb2-combo-31","63tzu429hs":"kb2-combo-32","txrlljz0bg":"kb2-combo-33","1opj4zlxm3s":"kb2-combo-34","sgfsyoatbt":"kb2-combo-35","db457gg40x":"kb2-combo-36","2an0uwo38aj":"kb2-combo-37","1pj5oyuuiuw":"kb2-combo-38","28pui3r33sr":"kb2-combo-39","6vwdy0jnov":"kb2-combo-40","27a9rmkon1v":"kb2-combo-41","28kqxuj4tcy":"kb2-combo-42","2h4jjslu3k":"kb2-combo-43","1c3f4wbrt15":"kb2-combo-44","1fkuojmomdp":"kb2-combo-45","uxf17yvy3t":"kb2-combo-46","123uy1sexu9":"kb2-combo-47","scn32ywfgz":"kb2-combo-48","1adkwinjkg0":"kb2-combo-49","d7bj6nk72s":"kb2-combo-50","13fghdwmwmp":"kb2-combo-51","vorbepyqw1":"kb2-combo-52","2brjcbjifca":"kb2-handoff-01","16ys9vis5vr":"kb2-handoff-02","ubeclkqbgh":"kb2-handoff-03","k0jdll71qx":"kb2-handoff-04","1qlmduzz80a":"kb2-handoff-05","1tljzutkg3b":"kb2-handoff-06","p9imcdy61a":"kb2-handoff-07","22wrhj9f2ks":"kb2-handoff-08","1j2122eubrz":"kb2-handoff-09","18ko1c8181m":"kb2-handoff-10","1fd12iqdu4t":"kb2-handoff-11","2086nqjy2dc":"kb2-handoff-12","1rh8v15c4hy":"kb2-handoff-13","tr7vt6mp6q":"kb2-handoff-14","1b3pktplz4n":"kb2-handoff-15","gytvm6ew33":"kb2-handoff-16","22tmbowbi04":"kb2-routing-01","h2yj3nmqss":"kb2-routing-02","1f40j165hxz":"kb2-handoff-17","2d1v431oijz":"kb2-handoff-18","17ojhjymvw7":"kb2-handoff-19","2fnfwq00gof":"kb2-handoff-20","271ia3ma7jp":"kb2-handoff-21","1wf3avz4omd":"kb2-handoff-22","1wy5yqyvu2v":"kb2-combo-53","r8j3ib59ih":"kb2-combo-54","1a40s74vnxn":"kb2-combo-55","6e9z8ujgwi":"kb2-combo-56","1oksqresfaw":"intro","1aqwbz7e9j2":"intro","1tqvyybw4mf":"fallback","a7l28woni0":"milk","rnrsg11zoi":"support","75m43dbqg9":"order","167x024xh7d":"refund","2cgfnw6ndkl":"events","1m9pufj2ed6":"events","1uo7czm5wd9":"recommend","14prxkotn9u":"recommend","x5dh0zt0pu":"payments","1ujs1w1vfru":"payments","1mi5mdeubhj":"boxes","r10njp3r1a":"boxes","zw399cdl83":"cups","1v3zuke48ux":"fallback","s6w0fdf9kw":"ingredients-01","14en8yixh2l":"ingredients-01","2fjivsyjvxs":"store","2cmpm5vh1ac":"store","1e1lom5xqhe":"brew","wnmfaexcnr":"brew","ucpwya8vaq":"b2b","101aqi6sdig":"b2b-02","bbm80tdo0z":"b2b","1l2ygl0k9wm":"shipping","17bbbvv0f4k":"shipping","23mdefif33d":"identity","249oc1kdckm":"location","imcl2f8coj":"location","ocjux4u9vy":"greeting","1yetvksero6":"greeting","tovp08jubx":"thanks","z7jgg5zdis":"thanks","288eml9fa0z":"drinks-01","2gl4e5s4b29":"drinks-01","251zv69wmuy":"drinks-02","1815xl6dn4b":"drinks-03","25cdkkixhh6":"drinks-04","2a4mygolcj8":"drinks-05","1f1ipptko26":"drinks-02","1hqfsj4ec25":"drinks-06","1cygzvi3k4z":"drinks-07","1spmddpmkrb":"drinks-08","2aqwsr9u3w5":"drinks-09","ya1glve5y6":"drinks-03","x9yd3pxws8":"drinks-10","28qa3h6ey3i":"drinks-11","yi8ddlzg4c":"drinks-12","19f7do2ol2e":"drinks-04","2a5hprz8bmo":"drinks-13","188ev9szo3a":"drinks-05","1gypatcddcy":"drinks-14","1sjeo6hgrj7":"drinks-06","1kbt50vw5p4":"drinks-15","qkdhi4gcn5":"drinks-16","1gbqxadhbc7":"drinks-17","26a9ampca3n":"drinks-18","1vo3rkjn99j":"drinks-19","10k6bo0vk83":"drinks-20","1dmyfjf0gnm":"drinks-21","nc4uxatf9a":"drinks-07","481phlnnq7":"drinks-22","1yep71u1c28":"drinks-08","21boli7maom":"drinks-23","u62tyxx1pl":"drinks-24","p3pnjbgj52":"drinks-25","24oqmijromv":"drinks-09","1490f5mksd1":"drinks-26","1vt0xxdfoao":"drinks-27","ykvna4pkk":"drinks-28","rbzdo0a7nb":"drinks-29","1dwobc2kf0h":"drinks-10","1xr0zba8hs8":"drinks-30","1jjegfjp0qx":"drinks-31","25qdijk0965":"drinks-32","uulfxce5jq":"drinks-33","a0ynap5fur":"drinks-34","1hqbuwtpgks":"drinks-11","24g05ecuizx":"drinks-12","1mu7orqafrk":"milk","154nmcbb74d":"drinks-13","130l0g0r6rl":"drinks-14","1ob2u8qp9u0":"drinks-15","1ehmrlb0xrv":"drinks-16","1zl5zfex7iy":"drinks-17","vm0tnuc3kq":"drinks-18","2bnc9575m62":"drinks-19","1zwxx8teu1m":"drinks-20","v7gnwxpjta":"drinks-21","icfnsj30x9":"drinks-22","85b7vleee6":"drinks-23","nw28xy8jmy":"drinks-24","2bxpoha50o6":"drinks-25","1f46emzo0ts":"drinks-26","9w2z6yetl":"drinks-27","12cggcuxr17":"drinks-28","1eiu67ib3vv":"drinks-29","1osoamy17x4":"drinks-30","1ja4atl4zb4":"drinks-35","joxbd8ke4o":"drinks-31","ye04ep4hac":"drinks-36","1e0jmhalpni":"drinks-32","bhcftjfp2k":"drinks-37","vsx0aoer06":"drinks-33","ha2tvtmimx":"drinks-38","i6p5kddpm4":"drinks-34","20quxmpnfe9":"drinks-39","266igc020ih":"drinks-40","b851i5r7yc":"drinks-35","289o6qsquh":"drinks-41","1moyx87o5ag":"drinks-36","1b19d3c6hj0":"drinks-42","21mili8ci64":"drinks-37","yayk5wuffs":"drinks-43","1v37x5gbl9w":"drinks-38","hsd57yhzzi":"drinks-44","c402a3srvd":"drinks-39","1hwyz3b1iam":"drinks-45","2d8fjn0v5x0":"drinks-40","1qyhx0l0dag":"drinks-46","20cbpwf5jt6":"drinks-41","28i8b60phzh":"drinks-47","233rmzsut5c":"drinks-42","2bct58l0myk":"drinks-48","w8f9jttzl3":"drinks-43","1pz3tbiiivt":"drinks-49","1jrjdy76mpr":"drinks-44","9or19jhmc8":"drinks-50","158el4zkqhz":"drinks-45","1g5cy8dfytv":"drinks-51","1a71kvtfgo0":"drinks-46","23robz932pf":"drinks-52","2e7h0y4s63k":"drinks-47","cxymp2tybr":"drinks-53","2c3voc9v2b0":"drinks-48","t7128hppwy":"drinks-54","3d7w5a2t69":"drinks-49","116m39apeio":"drinks-55","278gzdw3a85":"drinks-50","261rkz9v05n":"drinks-56","1ob1ukuu70n":"drinks-51","1mgqgpe4nzh":"drinks-57","1o29wkt1swm":"drinks-52","106gs7ev9j5":"drinks-58","1wjh5xneh4s":"drinks-53","paiilri34u":"drinks-59","qrp06opx1r":"drinks-54","1znab4z14h8":"drinks-60","10llseklwsn":"drinks-55","251yj9kfnh5":"drinks-61","18zs5mng8d8":"drinks-56","1sc781zn6p":"drinks-62","2d13mmpu04h":"drinks-57","wc5ul5w69v":"drinks-63","12xyq1qb2e4":"drinks-58","1g91p15kh70":"drinks-64","7oofu6n32d":"drinks-59","nztrux2m12":"drinks-65","yogxjhn6ui":"drinks-60","e47p2uzem8":"drinks-66","257mab872zb":"drinks-67","1rhcctawx6o":"drinks-68","4y4w6riccq":"drinks-69","1ix84tadxpu":"drinks-70","19c0wzptrrl":"drinks-71","11kc8o4ox8p":"drinks-72","1ivgbdofx4k":"drinks-73","8g8qyp7es3":"drinks-74","znwkrklk8w":"drinks-75","2974my6ut0z":"drinks-76","21aa6bj7vem":"drinks-77","1ltyplywo9z":"drinks-78","1g1fsfyw4rt":"drinks-79","libsf64ehi":"drinks-80","26wl42kf850":"drinks-61","ws7b6dup7t":"drinks-81","13vxfce735s":"drinks-82","honiklmlbv":"drinks-62","24giexu8rru":"drinks-83","99b68pqi02":"drinks-84","nwg1703lk7":"drinks-63","12unmip2hbf":"drinks-85","27jf18h38b4":"drinks-64","1n2lofo8ub6":"drinks-86","1cbm0kzwpar":"drinks-65","25l3o3clbcu":"drinks-87","24nj25sktst":"drinks-88","1xeo7znq29e":"drinks-89","lfekts8meg":"drinks-90","14y9ro7ibag":"drinks-66","2esht0tmd8b":"drinks-91","1v36z1vcp4p":"drinks-67","1uxhkox27v9":"drinks-92","1pekv7rj5q0":"drinks-93","18nwn4xq02i":"drinks-94","24c1g98z6i":"drinks-68","i872kdeoxo":"drinks-95","1dtswhlwpgh":"drinks-96","20jakjugzo3":"drinks-69","1w6ieanilga":"drinks-97","jbac1oi2b6":"drinks-98","24n8kkgr21c":"drinks-99","in7cnw1edp":"drinks-70","65ybtozie5":"drinks-100","nm8qndilfz":"drinks-101","15tvy5peo8w":"drinks-71","20xrdn2fyei":"drinks-72","2cq8wof3rz7":"drinks-73","akvb5uxrwh":"drinks-74","1wh3d7o15zc":"drinks-102","wnmncgpzj1":"drinks-75","ct50fcd75x":"drinks-76","45meqvnlh2":"drinks-77","2ee8eoadmg1":"drinks-78","1dzyurxp8j1":"drinks-79","ftxxe1123i":"drinks-103","14q5fbw36g3":"drinks-80","wtlqqe24gi":"drinks-104","1c6zp98zoo8":"drinks-105","ggzwucf8u3":"drinks-81","z835xe1v01":"drinks-106","13vfz9f6ppf":"drinks-107","1zgxt5agb7n":"drinks-82","qo3t27pgp8":"drinks-108","1lh1d3ep9kj":"drinks-83","1cspkqpfbrk":"drinks-109","ain6b52rgs":"drinks-110","ny9pcq0el3":"drinks-111","1oq5fa70yts":"drinks-112","l3faxwrgjb":"drinks-84","ejoj75ptp4":"drinks-113","hmki9bqozb":"drinks-85","26qsluropu1":"drinks-114","2t6gc9hq6k":"drinks-115","269l8mllx28":"drinks-116","1eoq04xli4o":"drinks-86","145b2m5ymy8":"drinks-117","2f6uscip6xs":"drinks-118","1dqtpkyboad":"drinks-119","s170bswe04":"drinks-87","v4bxya2xjz":"drinks-120","zcbr7dpgiz":"drinks-121","1kdv9y066nj":"drinks-88","131l1lky9m8":"drinks-89","fqms1r1wi6":"drinks-90","2exe2xbpbrw":"drinks-91","1tbjezotpc5":"drinks-92","tpnmmhjutp":"drinks-93","6rqlp611g0":"drinks-94","1g50d8pqgie":"drinks-95","1jso2v5mdx5":"drinks-96","usj6a2m0q5":"drinks-97","k7mpon04xt":"drinks-98","1b7iysp2v1j":"drinks-99","tkwclvmg9x":"drinks-100","sso3dzxtwl":"drinks-122","wobj9am68h":"drinks-101","1ztlvwsv0jk":"drinks-123","1b9bf4c8c2c":"drinks-124","3q2fz3iwjs":"drinks-102","ze8ykr3nrk":"drinks-125","1kgfy3yxshm":"drinks-126","1afncdc7s0y":"drinks-103","19hbkzk0l7p":"drinks-127","1sf2alz1isf":"drinks-128","23899napc4q":"drinks-104","1sxy8sto7gw":"drinks-129","e2ugu2j4aj":"drinks-105","23ze22vxztd":"drinks-130","2u0gjdhmmh":"drinks-131","29eybbzvv5u":"drinks-132","x8g2k30a5k":"drinks-133","18cq8oysp50":"drinks-134","29addaii35h":"drinks-135","pyltb1nyyq":"drinks-106","9png1u6mp0":"drinks-136","kuricnys3u":"drinks-107","sy6ey59lx6":"drinks-137","24xhlajapn1":"drinks-138","t8r5gmpds5":"drinks-139","1zxperkllj8":"drinks-108","2fh5wry8jtb":"drinks-140","jzfqclf2hl":"drinks-141","7h9kirpajy":"drinks-142","11ji1konztd":"drinks-109","21ft344tzf5":"drinks-143","1cbj60x1tqe":"drinks-144","1ur9if72b20":"drinks-145","1fvpnleira7":"drinks-110","14fv4pchhvz":"drinks-111","gnwnuem5n1":"drinks-112","1577v9yyd4p":"drinks-113","19fnwgo0828":"drinks-114","5ckw1udgh0":"drinks-115","zuteowt9ms":"drinks-116","f39wd3sa0e":"drinks-117","19kye4xf73z":"drinks-118","1lyx3cpguip":"drinks-119","j90aypn9yw":"drinks-120","1g3ejy5fj8h":"drinks-121","26oh0ycvmd6":"drinks-146","26ngis73p6y":"drinks-122","mca87u50uh":"drinks-147","fc68ct133e":"drinks-148","1oo8qze0j40":"drinks-123","ei08xcxai1":"drinks-149","j6rbpif0r1":"drinks-150","26v0f8tpvso":"drinks-124","1hw7kovrohs":"drinks-151","1fh0k5h23o9":"drinks-152","1h4z9wftavv":"drinks-125","1xppmv3wzee":"drinks-153","1j326xr1pcr":"drinks-126","3uubqtl58y":"drinks-154","k34bpe3jn8":"drinks-155","1c54zpte3fv":"drinks-127","1qsc59w8a76":"drinks-128","224n2xfqt0o":"drinks-129","10qpcjexwap":"drinks-156","1vkprfdgoq6":"drinks-130","m5fop33wtv":"drinks-131","23b57izd0lr":"drinks-157","1qav6ft1nk5":"drinks-132","1n2awsqmp1j":"drinks-158","1dry8jrfcgc":"drinks-159","1mfu6h9qr0y":"drinks-133","1d66f2k0uo7":"drinks-160","1gljiymlvsk":"drinks-161","2fyz3wdpjos":"drinks-134","m9lgltdoav":"drinks-162","10kqmernri6":"drinks-163","1zyvyqubipl":"drinks-164","b8h0jrfe24":"drinks-135","1c0en7fa52a":"drinks-165","i7n4z0nyhj":"drinks-136","1ye9a2lrdsr":"drinks-166","1db4qr723y9":"drinks-167","21zaucbc0sg":"drinks-137","1s4pqnfqpv0":"drinks-168","1na0xghmsbh":"drinks-138","yonzfp64o4":"drinks-139","mfvbknrjvw":"drinks-140","29r0389tx6o":"drinks-141","kmmdqd9kdc":"drinks-142","uq024ogxmy":"drinks-143","gsimz8n59b":"drinks-144","dd302toi4k":"drinks-145","hip1m9myuj":"drinks-169","w58wrn7o8y":"drinks-146","9ik7txb3q1":"drinks-170","1fgyngkv51o":"drinks-171","1bq2g4aob9r":"drinks-147","6qvumx9fvb":"drinks-172","7dwuryzcyb":"drinks-148","10vvqybvk72":"drinks-173","z26psw8sau":"drinks-149","21zoh4un7p6":"drinks-174","1bn7ppz6naq":"drinks-150","ea1uogcq62":"drinks-175","i5icayr1qi":"drinks-151","jf45ia4uf2":"drinks-176","ljru27skni":"drinks-152","1qii1r9g2cn":"drinks-177","uk129297oi":"drinks-153","26ncvwaku2v":"drinks-178","1wg254w11lt":"drinks-154","ks2lkyf2l0":"drinks-179","23t0vtyuo60":"drinks-155","dvjcneb3w8":"drinks-180","qmsyizuqtb":"drinks-156","hxwkmr3xhh":"drinks-181","xbtwr8rx1t":"drinks-157","2dfe10xet41":"drinks-182","16qebw02yl4":"drinks-158","3k4mejdo5z":"drinks-183","24n70me6j69":"drinks-159","1i7h9mue6vw":"drinks-184","t6b6hawkc":"drinks-160","16suvyiv5qd":"drinks-185","1yyh7h0swgk":"drinks-161","2ajz0a8kxr7":"drinks-186","n159hmhhse":"drinks-162","nxl1duw520":"drinks-187","1y6hvc3gidx":"drinks-163","fz2g11pqkx":"drinks-188","2d2hnmrwjl8":"drinks-164","k6n4ug32at":"drinks-189","1fptweedvfs":"drinks-165","1end1lj2fls":"drinks-190","1dtvo87sjyz":"drinks-166","v6pmr2tcnw":"drinks-191","qd06dhhfb7":"drinks-167","2eb7o6ybxi5":"drinks-192","tovl401wlr":"drinks-193","2fpeinttpm7":"drinks-168","2b6pqn0m4qz":"drinks-194","nrjenpk6uc":"drinks-169","4x9rw90ev7":"drinks-195","25978x570yc":"drinks-170","bivi0il6mm":"drinks-171","1b89en3dypk":"drinks-196","1jc8ioa3xtm":"drinks-172","n8snhkkrsw":"drinks-197","if7jx4qznb":"drinks-173","261xstlpcg6":"drinks-174","20178q1axqh":"drinks-175","29fn1ud26lf":"drinks-198","17v71w33l8v":"drinks-176","ban90vcii8":"drinks-199","2881uhh6ofa":"drinks-200","s5lo82k2ra":"drinks-201","kb3mjj0wnt":"drinks-202","cra0rt40k0":"drinks-177","10a4iwoaedu":"drinks-203","1dyk21yove8":"drinks-204","i29wa9i6ej":"drinks-178","295a6o6znta":"drinks-205","1x4arg026vj":"drinks-179","1wm8kcxutnw":"drinks-206","13bmyey3od9":"drinks-180","86ajn2f3fn":"drinks-181","9c4un0vimq":"drinks-207","2gmbksfsycv":"drinks-182","l8f4y3fz71":"drinks-208","cadsj532qn":"drinks-183","1n6t7kaxami":"drinks-209","1lnlalb0po3":"drinks-184","582goehlob":"drinks-210","1f2wuh4os45":"drinks-185","2e2xf71r37i":"drinks-211","c535xvk29v":"drinks-186","1ybhxcb1g7l":"drinks-187","rtce599eh0":"drinks-188","1q0l9mfd5bv":"drinks-212","ncbh0b0bj2":"drinks-189","u4ggte5qjw":"drinks-213","pm03jtf4dl":"drinks-190","1aublyjqduy":"drinks-214","c4wfm9ax0e":"drinks-215","1di86tjug3t":"drinks-191","2xm6kquuww":"drinks-216","ro0as7kosk":"drinks-192","wsfflp9iqn":"drinks-217","nbnjpdgyxy":"drinks-193","zhuuqn07vj":"drinks-194","twr81l4715":"drinks-218","5i92y7q1zz":"drinks-195","4cl46in0he":"drinks-219","10p6zkx83y2":"drinks-196","2ekub9acy3v":"drinks-220","sr5y5ihc6m":"drinks-197","18l0fbo5gwd":"drinks-221","1fwdpauo9c0":"drinks-198","1c3ntz46zi9":"drinks-222","1r3kk8rbf88":"drinks-199","1z2qgg4jbdq":"drinks-200","ql8mbsrdr9":"drinks-201","1oofyycaxw":"drinks-223","1e5kj8dmrn9":"drinks-202","1py83rrpqun":"drinks-224","16mkgovkfrb":"drinks-225","km3std544d":"drinks-203","ze7zkmeypn":"drinks-226","1wwq2jkyr67":"drinks-227","r0jvxz1j5m":"drinks-204","2a9q6fotl23":"drinks-228","4yhc8bbcbi":"drinks-205","2c6iy1wcpqk":"drinks-229","2109ehu82sl":"drinks-206","2c5nhmwp5vw":"drinks-230","1m6dskqn6zt":"drinks-231","2adjkx1lehw":"drinks-232","2d0bjmjkx7n":"drinks-233","una2htz413":"drinks-234","1avumr12iap":"drinks-235","1ykkmqsvqpz":"drinks-236","1ds27t3fj15":"drinks-207","287ehh78sv":"drinks-237","qow9fdbvg2":"drinks-208","bpf36tw5rx":"drinks-238","18qd924t0rk":"drinks-239","2c31vkdfnyd":"drinks-209","jndz4l93vi":"drinks-240","1rw6m5zr83v":"drinks-241","v9vky91c4w":"drinks-242","6g1txqaj6x":"drinks-243","pduppetm63":"drinks-210","rpfjk9q9qn":"drinks-211","v88r5g7kyx":"drinks-212","tl4s5lrnzb":"drinks-213","292w9jgzwsa":"drinks-214","w08rbe1sy3":"drinks-215","1avqhz066q5":"drinks-216","181vx12nx2q":"drinks-217","2b608bhjr17":"drinks-218","1soqjlbod9u":"drinks-219","dotuipgs1e":"drinks-220","74nfdw07oo":"drinks-244","2apt2lh24lh":"drinks-245","13864ubdyn2":"drinks-246","258j8g9wa59":"drinks-247","kxc1cluha9":"drinks-248","rbvo10o0au":"drinks-249","1ragp1qbo19":"drinks-221","khu0b6oe23":"drinks-250","90bkmled4p":"drinks-251","11hzd2geqch":"drinks-222","21y7xxdrtr4":"drinks-252","17m7nrprrbv":"drinks-223","ifqnqm07bd":"drinks-253","19s5jhykwdr":"drinks-254","u9globh6sq":"drinks-224","okct9zt1p0":"drinks-255","2c2cpe7n1hs":"drinks-225","532qd0jn99":"drinks-256","2g5ue9bsz7v":"drinks-257","1mk9cwujyqx":"drinks-258","1guzsxa3ks6":"drinks-226","aohoe1sk4u":"drinks-227","1ah00ni7ki1":"drinks-228","klela1vwia":"drinks-229","k01i296s19":"drinks-230","1ihnnts9f30":"drinks-259","1wyzlghsy17":"drinks-260","20534ybz0dm":"drinks-231","14v5bqqye4s":"drinks-261","27fo5m6pvr0":"drinks-262","i5ngas7omy":"drinks-232","1xu9b3rnymb":"drinks-263","zh9adj21e6":"drinks-233","1crwoworp2s":"drinks-264","baevo969qc":"drinks-265","1bkjs8qyraz":"drinks-266","232fwj9ltsq":"drinks-267","24tc5j6c65m":"drinks-234","1bmp55hiyxl":"drinks-268","qi4o66j11l":"drinks-235","4mxyqsy3vm":"drinks-269","1dfwyjhc8u6":"drinks-270","257y1yvqsq4":"drinks-236","pwift90lxn":"drinks-271","y9mjl4e75e":"drinks-272","1awmf14f8nf":"drinks-237","1uj8lk4tb2w":"drinks-238","lxpedrb9bl":"drinks-239","1in176mj4ng":"drinks-240","6qwk4goap4":"drinks-241","2517zybh2ob":"drinks-242","tfelgk5y0j":"drinks-243","kg0big03z1":"drinks-244","6c3xjdorvu":"drinks-245","171j1hfq6y2":"drinks-246","21b7df2glut":"drinks-273","1b2ozeglko5":"drinks-274","20p4clgts1o":"drinks-247","huvku1tvaf":"drinks-275","pymj1txns8":"drinks-276","1zjw1eyfce3":"drinks-248","12djydjhxac":"drinks-277","27dugg2nb1e":"drinks-249","x2nk2svbll":"drinks-278","1w608k42q1m":"drinks-279","29f397khp8l":"drinks-280","2ee1up8003f":"drinks-281","1756rdsb92a":"drinks-250","1avsxgsb60b":"drinks-282","1quizhlvcui":"drinks-251","o9prqov7u4":"drinks-283","2amkv3qzgsx":"drinks-284","cqag738c9r":"drinks-252","22w6adckfvw":"drinks-285","1u8bn0o4p63":"drinks-286","1i1z4jhvadk":"drinks-253","2fnb5teutul":"drinks-254","1nruu257mie":"drinks-255","1x1fzqw27q0":"drinks-256","1o8cxfgr6j6":"drinks-257","zvu2qcgpsn":"drinks-258","r7i8yk2vv9":"drinks-259","l3f1no57de":"drinks-260","1n6r04j8fdg":"drinks-287","1ght3zlvjff":"drinks-288","2dxh7urva3v":"drinks-261","q9ghd16mnc":"drinks-289","14b9vueaumi":"drinks-262","1tsdv8imufq":"drinks-290","zu4bt53t6v":"drinks-263","254t68jhavw":"drinks-291","8p1ghjzsc5":"drinks-264","uzc7q8jupu":"drinks-265","1ucldl9f43c":"drinks-292","2a40h9txatz":"drinks-266","58zttbyxdg":"drinks-293","7l4c8gnuss":"drinks-267","2gid7i6wjyd":"drinks-294","1qbkdrlbpsg":"drinks-268","gwj7exr0c1":"drinks-295","y7880a3vo1":"drinks-269","1tfe7c2subv":"drinks-296","1bk64uskttp":"drinks-270","o66seazaz1":"drinks-271","d5xrztdcqg":"drinks-272","24yz08z8nbz":"drinks-297","2bazkr8yc3t":"drinks-273","k8p8sg68xi":"drinks-298","2d5niljo7hc":"drinks-274","izccrrbhtx":"drinks-299","18z3fru311w":"drinks-300","2f5kgvtfuhq":"drinks-275","vihysw1a6d":"drinks-301","1k768i8s4ie":"drinks-276","1vcup509mva":"drinks-277","zrifuil2cb":"drinks-278","2apm8sqlvrz":"drinks-279","265d44qaye5":"drinks-302","jfzpcjh85y":"drinks-280","mmm3rrtqj":"drinks-303","2262tm2nd60":"drinks-281","gawxeomy2q":"drinks-304","25w77yxy2ru":"drinks-305","wmfy41ccq3":"drinks-282","vqn3k83mco":"drinks-306","1cuxnz4izkg":"drinks-283","99r9n3uybq":"drinks-307","8efpwr2ura":"drinks-284","1hena640qa0":"drinks-308","2znvo1q0e8":"drinks-285","sfcbh3lc5v":"drinks-309","263yjyw3cxj":"drinks-286","s0vgbkv0bx":"drinks-310","2gmql2ek4rf":"drinks-287","8dheh8n94":"drinks-311","28qnp0gpjrt":"drinks-288","jl3h8tec5s":"drinks-312","2chvo910s3s":"drinks-289","130c3dc8knq":"drinks-313","1rmizjb3srq":"drinks-290","29kz4c8f5g8":"drinks-314","lj5bqdhqp5":"drinks-291","1ha4ispq9mg":"drinks-315","1xjr8npu74s":"drinks-292","1zvdpbtiu78":"drinks-316","1eorg8fu69r":"drinks-293","107q9s4upby":"drinks-317","vqh9nl4kmg":"drinks-294","22ob3a2nc5f":"drinks-318","73rbn3lva9":"drinks-295","1j6u14k4ft0":"drinks-319","2iavtl9k9o":"drinks-296","1i4gvigfxia":"drinks-320","7fem30i35x":"drinks-297","167h0w8iu25":"drinks-321","2coi0pqufzt":"drinks-298","1e5qkxuj8gd":"drinks-322","12eg24bw5f6":"drinks-299","2a2wufntqc0":"drinks-300","cvloab0c9t":"drinks-323","is4ferns7e":"drinks-301","1qs1o468jsh":"drinks-324","20kkuegzxzq":"drinks-302","xnzs5ifia5":"drinks-325","1atgl31u2vj":"drinks-303","1vpoqo65pho":"drinks-304","1lyso3j15do":"drinks-326","22pmjqqbgco":"drinks-327","23hs1c8mp0x":"drinks-305","27mvzf8xlv0":"drinks-328","70fj3gwldb":"drinks-306","15jwdyjvwry":"drinks-329","2c1442fvgai":"drinks-307","h9sq7n9dgp":"drinks-330","14f5iknm55g":"drinks-308","ukdhdq8lfs":"drinks-331","1kzsl3vpgt5":"drinks-309","28v9hdoldmv":"drinks-332","yovlt23nei":"drinks-310","yjyox2uz3p":"drinks-333","k2ccod79bl":"drinks-311","y1n50fk6rv":"drinks-334","10rt90j1ktf":"drinks-312","1xf40nqh7rd":"drinks-335","1jhpy999ags":"drinks-313","1ldxiq2hzhi":"drinks-336","1xv9wr4mbjd":"drinks-314","mdqwdsljf7":"drinks-337","1p1jurc61hw":"drinks-315","29y9zyej056":"drinks-338","2gcqsocy35x":"drinks-316","xir7meryre":"drinks-339","gd8zdflsab":"drinks-317","1qykrbo2e7m":"drinks-340","1yn3weenbyu":"drinks-318","1q1b2gdh7ir":"drinks-341","5z7wmeck7y":"drinks-319","dompvpw9ot":"drinks-342","2gd0xihj4cg":"drinks-320","2vxwdllflz":"drinks-343","1hvt1b537w4":"drinks-321","b9lzljtnxo":"ingredients-02","ppf09mp1ay":"ingredients-02","1axkz87kwl8":"ingredients-03","hf0pcgzmjt":"ingredients-03","27fdn1vwzx3":"ingredients-04","13o2kj21l4w":"ingredients-04","1zvetwp15gs":"ingredients-05","2944pwhmcci":"ingredients-06","1q3924k4wrr":"ingredients-05","zybztzwlhm":"ingredients-07","26ae8aecfhp":"ingredients-06","23ygh9g1uo5":"ingredients-08","1wv09wlrng8":"ingredients-07","21tx5z8ifey":"ingredients-09","12ehar2n2wl":"ingredients-08","1vp7kutzdcb":"ingredients-10","21xaxv84r77":"ingredients-09","lnvw1excfj":"ingredients-11","2b0b4d59iss":"ingredients-10","6um93jm48j":"ingredients-12","mmk0qs96rp":"ingredients-11","1tq9n4fnw4c":"ingredients-13","nb76g07ibi":"ingredients-12","21ruglozxe5":"ingredients-14","15wwlywra6h":"ingredients-13","1ur2acttr8n":"ingredients-15","24fa1yatvk8":"ingredients-14","987wllbcc5":"ingredients-16","2fnrfg6jxn0":"ingredients-15","3o381id1bl":"ingredients-17","78jr2pa3wi":"ingredients-16","7zmdbc5r36":"ingredients-18","21opm7kn8yl":"ingredients-17","169e9lkuhni":"ingredients-19","22ejtd5898e":"ingredients-18","16zbo0w6vwr":"ingredients-20","3evrohl10q":"ingredients-19","d9hzz3tx2d":"ingredients-21","ngibqffigs":"ingredients-20","soidhuqpx4":"ingredients-22","1m6b29glmm2":"ingredients-21","bqqya94itx":"ingredients-23","lc64k2njly":"ingredients-22","26mincyvkpj":"ingredients-24","1j64cy6sboe":"ingredients-23","glkvx5nkem":"ingredients-25","1ysoc6t42eo":"ingredients-24","1h6pmg92r4t":"ingredients-26","dcqd050q5e":"ingredients-25","cqrk30ypro":"ingredients-27","4djkjg5ueb":"ingredients-26","2cnyzrbmv3v":"ingredients-28","1vhbq7a1l7a":"ingredients-27","vlvzzgzi2t":"ingredients-29","itgya3ei3m":"ingredients-28","gi7xdodqzw":"ingredients-30","x9ogokcf99":"ingredients-29","2esgi73m2nr":"ingredients-31","mx7tw6wsuy":"ingredients-30","1458tw8ytlv":"ingredients-32","1v260p75630":"ingredients-31","184ing9v4j5":"drinks-344","1rb90s15c9j":"drinks-345","zjhb77ggrm":"drinks-346","2fkbg2lbh8w":"drinks-347","7vxbbybjxa":"drinks-348","wgycbc5xgz":"drinks-349","s5hwnn5ddz":"drinks-350","8ss9ep7qq4":"drinks-351","1zv1vhreyod":"drinks-352","moycvy0cpk":"drinks-353","u7p920eom4":"drinks-354","28ornm2aqlk":"drinks-355","zf6d691rvk":"drinks-356","1eihc4n9y5c":"drinks-357","2bxqx088m4o":"drinks-358","1yl2k1dsuef":"drinks-359","1qjjxx3j2lo":"drinks-360","150yzyg6kia":"support","1l1pnq1fd7v":"order","2d7y9s8nq7y":"refund","r44qpf9h5k":"b2b-02","9odla7ls6a":"identity","21sscrva6r7":"drinks-322","yd7njpnt2k":"drinks-323","1izilxfsd1o":"drinks-324","1s7vi80do5r":"drinks-325","hc4147hsnx":"drinks-326","12br4svcre1":"drinks-327","23emmllbvht":"drinks-328","2f5eqwdbi4h":"drinks-329","2730untra8q":"drinks-330","dphc2dog48":"drinks-331","1bwgbgfj94i":"drinks-332","cu4zajlt7p":"drinks-333","h7izi0y3a8":"drinks-334","dpaka36uo":"drinks-335","g1g880u85y":"drinks-336","24z1n77odlq":"drinks-337","pb8w03wxv6":"drinks-338","2gdpxm5z3n":"drinks-339","1gzdhsi2fgg":"cups","aqub8dusuj":"ingredients-32","19114ovn94a":"drinks-340","1hpwv539was":"drinks-341","106tt5zo19v":"drinks-342","17xpp3r5frs":"drinks-343","1yhu8ep0j9k":"drinks-344","17x4dkxrfut":"drinks-345","rkltnjhzca":"drinks-346","1ojgz553bpa":"drinks-347","1pb6yohn712":"drinks-348","xqm7wjmxvf":"drinks-349","1nt5z9tqtvn":"drinks-350","bbnndii3u1":"drinks-351","1e07598qx7l":"drinks-352","78fjzx7hk2":"drinks-353","sketl30drm":"drinks-354","219x4uh77zw":"drinks-355","26r95hvfxe5":"drinks-356","6hhxhqkroo":"drinks-357","21zo7uo6ywd":"drinks-358","21phzzshw9a":"drinks-359","bek3bulo3v":"drinks-360","qlnbi92zeu":"recommend-result-01","1dm3tq31lvj":"recommend-result-02","1ncqmglx2wa":"recommend-result-03","ac6i33opgs":"recommend-result-04","c4ocawl0mq":"recommend-result-05","1cxwr58357h":"recommend-result-06","1n2aa6k1es8":"recommend-result-07","1phvi1tvr50":"recommend-result-08","y1ww4ua0v3":"recommend-result-09","204z1f8owsc":"recommend-result-10","18tsxako5lc":"recommend-result-11","1zzbtripu15":"recommend-result-12","z3q663f6qz":"recommend-result-13","17n6ok0sepz":"recommend-result-14","26pkjtr5ybw":"recommend-result-15","4m2iquw4yj":"recommend-result-16","rp1xp61ur1":"recommend-result-17","17bl9dm6l6d":"recommend-result-18","13fep1m9ft8":"recommend-result-19","298oxj145xi":"recommend-result-20","23j07zeh2e0":"recommend-result-21","hsyqu5xhwy":"recommend-result-22","28sgy5wgiuo":"recommend-result-23","2bk30k1rno0":"recommend-result-24","1qk7rj1grse":"recommend-result-25","661lgztq1c":"recommend-result-26","cweymtc7n7":"recommend-result-27","x2rkatakho":"recommend-result-28","17bovr3jwmp":"recommend-result-01","1v1iezb6nss":"recommend-result-02","1l6gdvcoweb":"recommend-result-03","1tikobangnw":"recommend-result-04","nwpu6eznk8":"recommend-result-05","tkana0d9n6":"recommend-result-06","79400m16fb":"recommend-result-07","2b05t38x72l":"recommend-result-08","17l3jowroet":"recommend-result-09","1jambtcusaf":"recommend-result-10","bw1jnql7v2":"recommend-result-11","ilwtihlgyb":"recommend-result-12","103xo9r5qm":"recommend-result-13","rij1r6im97":"recommend-result-14","1cunmexnwrd":"recommend-result-15","o4s5e5me6u":"recommend-result-16","2f4po5eps":"recommend-result-17","n7vuo4txh5":"recommend-result-18","24yuqlery75":"recommend-result-19","2olo0is8ni":"recommend-result-20","s7ppq0m7z4":"recommend-result-21","1vvyx62pcf5":"recommend-result-22","19v3611f1xp":"recommend-result-23","g3dg99bwma":"recommend-result-24","29ga5wayrhy":"recommend-result-25","1cpy5tkgcjk":"recommend-result-26","fkv33myzgb":"recommend-result-27","1wrsb5p36sa":"recommend-result-28","2bjn4ygi6ik":"safe-fallback","16htih2l2m0":"safe-fallback","1sexlr0rrf8":"kb1-intro-01","kn1xuskyce":"kb1-intro-02","17pru4mkjb5":"kb1-cups-01","1nq1bbim3nl":"kb1-cups-02","nuwjwkl4kk":"kb1-milk-01","f786ri5ou8":"kb1-milk-02","29gutqz20u":"kb1-allergens-01","12zmikmai1i":"kb1-allergens-02","19mwi47kkq7":"kb1-foam-print-01","2cxc314v176":"kb1-foam-print-02","e0e4typ05y":"kb1-drink-01","lg8qbpjbad":"kb1-drink-02","1i6p6m7njqa":"kb1-drink-price-01","j0onfk9v9o":"kb1-drink-price-02","1fhdcnp7dn":"kb1-sourcing-01","26q2otj7weg":"kb1-sourcing-02","1eica4zsugn":"kb1-store-01","k278cgh6rv":"kb1-store-02","74ti66hb43":"kb1-orders-refunds-01","uqhrfmjkfs":"kb1-orders-refunds-02","f0mgwc2aoo":"kb1-sku-01","1n0erhnqxht":"kb1-sku-02","cjz2myiov3":"kb1-b2b-01","99rl7galwm":"kb1-b2b-02","2319k369343":"kb1-labels-01","1zidm6u6q04":"kb1-labels-02","te1s2sxhpw":"kb1-boxes-01","bo4ws4ueuk":"kb1-boxes-02","tos6x3qrxw":"kb1-box-editions-01","10di8edj2p3":"kb1-box-editions-02","oob8r85j91":"kb1-gift-01","1awq50iyfx6":"kb1-gift-02","19e9f1tkhuk":"kb1-vat-01","vj22by70xs":"kb1-vat-02","9e7hb4wbmo":"kb1-shipping-01","1yuu2tojygd":"kb1-shipping-02","2cqjo4p4m5d":"kb1-scan-brew-01","4x8qn4lgfa":"kb1-scan-brew-02","1ve0nfdjfrz":"kb1-allergens-03","mwm1ozh1c5":"kb1-allergens-04","2g5rp2z8zvm":"kb1-support-handoff-01","1crduay3vbi":"kb1-support-handoff-02","77lzlsbi9a":"kb1-sku-03","1f4o340xfjt":"kb1-sku-04","uaq0iwrwu":"kb1-support-01","zno50381f2":"kb1-menu-01","1mj2az1k4tc":"kb1-menu-02","11rj6e6i3ge":"kb1-languages-01","8x3ev9zct5":"kb1-languages-02","1g24v43b6x2":"kb1-nutrition-01","isy0qzmuqf":"kb1-drink-03","1y1fsu0lv1b":"kb1-drink-04","1fq3nujysmg":"kb1-drinks-01","191aps27pso":"kb1-menu-03","1a2lrhgp8ql":"kb1-drinks-02","o6s4gao80u":"kb1-sku-05","sskl0y9qnu":"kb1-sku-06","1m5wl70l878":"kb1-support-02","26y74przikm":"kb1-drink-05","1b6nducum8y":"kb1-drink-06","1giavps3yne":"kb1-drink-07","2dwntd07ugj":"kb1-drink-08","1wbxs7eyafa":"kb1-drink-09","285rjg7uhyl":"kb1-drink-10","8dblgez6k3":"kb1-drink-11","sqgg11hd4l":"kb1-drink-12","gl32damxgi":"kb1-drink-13","14iyynndptp":"kb1-drink-14","ube81hwlq2":"kb1-drink-15","1r1avwry8jm":"kb1-drink-16","11cklsf5d5g":"kb1-drink-17","941hj8fl3x":"kb1-drink-18","1xed0uvit30":"kb1-drink-19","1yjy74tju1y":"kb1-drink-20","etnxv8ziay":"kb1-drink-21","2a5lwt54omm":"kb1-drink-22","21ytrbzt9gb":"kb1-drink-23","23axgbrijfa":"kb1-drink-24","zcr4d2bte":"kb1-drink-25","2eqbqliu9k8":"kb1-drink-26","1hyd3vjz9l5":"kb1-drink-27","1gx6j17ocm4":"kb1-drink-28","10pn96mqnru":"kb1-drink-29","i40mziykx5":"kb1-drink-30","2ckkurk8bis":"kb1-drink-31","1w9a13gaheh":"kb1-drink-32","13yntgo5zqn":"kb1-drink-33","1qst9l02glr":"kb1-drink-34","2gcpez0tt74":"kb1-drink-35","4q1ej8kw7p":"kb1-drink-36","1bhknve7btq":"kb1-drink-37","4neae1eapa":"kb1-drink-38","2du23qpb7jn":"kb1-drink-39","1lynusuf474":"kb1-drink-40","132yiksmccv":"kb1-drink-41","1n7ottthe00":"kb1-drink-42","1h5jvo5ylu2":"kb1-drink-43","ki68yle7fd":"kb1-drink-44","dn72iis6g5":"kb1-drink-45","1ebnwywww4s":"kb1-drink-46","19ufv3nt3d4":"kb1-drink-47","otwolc49me":"kb1-drink-48","2e032id7dzm":"kb1-drink-49","lobh9j42go":"kb1-drink-50","28z8vn05bjp":"kb1-drink-51","1dbbva42fn5":"kb1-drink-52","1wnhb2v6trj":"kb1-drink-53","1pu9w5lev04":"kb1-drink-54","220q2b77a9b":"kb1-drink-55","1ugt0pino88":"kb1-drink-56","15otfmisg0w":"kb1-drink-57","2byet9vioe4":"kb1-drink-58","1l3qtku2qyf":"kb1-drink-59","28x8cp3crz":"kb1-drink-60","8vnjtbvnvx":"kb1-menu-04","195o8kr07h8":"kb1-drinks-03","bvr9fduhw8":"kb1-drinks-04","f3iw5ij7ot":"kb1-drinks-05","1c2rldk4up1":"kb1-drinks-06","24n0mrg1446":"kb1-drinks-07","1qj37cneq0w":"kb1-drinks-08","1hmihzb221p":"kb1-drinks-09","uv1atq76c":"kb1-drinks-10","1l9d5odli3u":"kb1-drinks-11","bm8cym644u":"kb1-drinks-12","2dlrz2mzvw6":"kb1-drinks-13","jorufpxzqa":"kb1-drinks-14","1hots1jmjtx":"kb1-drinks-15","18d3eoufwjo":"kb1-drinks-16","19ksuh0ud9q":"kb1-drinks-17","ukvhhtp89k":"kb1-drinks-18","1tjalrefxnd":"kb1-drinks-19","jsc4jtlbuc":"kb1-drinks-20","4vgky6ulyx":"kb1-drinks-21","22elqsc6lnx":"kb1-drink-price-03","1qa7t5n0ywk":"kb1-drink-price-04","28wh2ps1ln1":"kb1-drink-price-05","1sgfwws0db2":"kb1-drink-price-06","1fri1dl609d":"kb1-drink-price-07","lj11pm9tza":"kb1-drink-price-08","13q2jdtz6ki":"kb1-drink-price-09","q2npvxvvnh":"kb1-drink-price-10","yzsfsx293u":"kb1-drink-price-11","c606zvy7g7":"kb1-drink-price-12","vr8p3r4a89":"kb1-drink-price-13","shv29tw0cd":"kb1-drink-price-14","dysombb9fn":"kb1-drink-price-15","1wpi0xob94l":"kb1-drink-price-16","abzo1ycbjp":"kb1-drink-price-17","1lkqjrhnfgf":"kb1-drink-price-18","rrfcm3t6e4":"kb1-drink-price-19","ravr7tkno1":"kb1-drink-price-20","1texrtrshgd":"kb1-drink-price-21","22zuw7n4c9p":"kb1-drink-price-22","11zg0h8b2gl":"kb1-drink-price-23","19uqoidvm13":"kb1-drink-price-24","8ngfg0587":"kb1-drink-price-25","3wh95zp2jp":"kb1-drink-price-26","b9fcpuke9r":"kb1-drink-price-27","u5w6iz2c04":"kb1-drink-price-28","hpi51huetg":"kb1-drink-price-29","1i0gvtukk0t":"kb1-drink-price-30","l7ax9lakgf":"kb1-drink-price-31","1h0kn5mcryw":"kb1-drink-price-32","6adzrjxafh":"kb1-drink-price-33","8hypvadj9":"kb1-drink-price-34","4d9i5xcj01":"kb1-drink-price-35","2ggitku2xrx":"kb1-drink-price-36","x0h9zq2idd":"kb1-drink-price-37","13qir8k66xe":"kb1-drink-price-38","11gsi4q49bn":"kb1-drink-price-39","1f2inh8srf":"kb1-drink-price-40","13jt7zxs0in":"kb1-drink-price-41","1yz5f4hs8gk":"kb1-drink-price-42","1cmwklyowj3":"kb1-drink-price-43","1cd12ouvkcn":"kb1-drink-price-44","ry4yue53kp":"kb1-drink-price-45","45614idifn":"kb1-drink-price-46","26xztfjbdlh":"kb1-drink-price-47","2fqg1haby7w":"kb1-drink-price-48","28m8s03jjq2":"kb1-drink-price-49","1xpcssz9arq":"kb1-drink-price-50","l0z1fzn3q3":"kb1-drink-price-51","rpeor9r3dh":"kb1-drink-price-52","1neeviuuoy0":"kb1-drink-price-53","6rt0h8r7un":"kb1-drink-price-54","et5ubvy482":"kb1-drink-price-55","13aicw7142o":"kb1-drink-price-56","1fq1y7l4udu":"kb1-drink-price-57","fyz35owwsg":"kb1-drink-price-58","270vylu0y4g":"kb1-drink-price-59","xtt8ottomc":"kb1-drink-price-60","15goww26nd8":"kb1-sku-07","22qo2defup2":"kb1-sku-08","uhoox56x5m":"kb1-sku-09","l64hc58cb5":"kb1-sku-10","1nr729w5s9t":"kb1-sku-11","5bqwcshn5i":"kb1-sku-12","1ztagyyhu6v":"kb1-sku-13","8i9kir23fi":"kb1-sku-14","h4xqjo1gvk":"kb1-ingredients-01","139b9dl7tpi":"kb1-ingredients-02","2dqu2uq3bkx":"kb1-ingredients-03","1revqw658c7":"kb1-ingredients-04","kx5l2t6luh":"kb1-ingredients-05","1xfnxpiy5rv":"kb1-ingredients-06","12iptd4spz8":"kb1-ingredients-07","48pl5leqit":"kb1-ingredients-08","s4oa91cqf6":"kb1-ingredients-09","1stglnui3rj":"kb1-ingredients-10","jlpwa977k9":"kb1-ingredients-11","11uki2z5wt8":"kb1-ingredients-12","1cagtk79a2j":"kb1-ingredients-13","1jpxj1jgo8t":"kb1-drinks-22","hjrqbpz426":"kb1-drinks-23","1sx7kpc4iof":"kb1-drinks-24","kpxob0t3z8":"kb1-drinks-25","mcpkpl1cxo":"kb1-drinks-26","8b8guvrg8i":"kb1-drinks-27","qovja6pmt1":"kb1-drinks-28","2gi146tufcw":"kb1-drinks-29","6byhehf6kj":"kb1-drinks-30","1rr0qgjqqby":"kb1-drinks-31","a5wvwxjjmm":"kb1-drinks-32","287lxecpi34":"kb1-drinks-33","1h6s5iwsokn":"kb1-drinks-34","jqwr6s05n2":"kb1-drinks-35","219odwfknqc":"kb1-drinks-36","4lgo2yp4ug":"kb1-drinks-37","20irmggbrfv":"kb1-drinks-38","iwf6n5cshh":"kb1-drinks-39","11jjlij04gh":"kb1-drinks-40","az4j8smxzz":"kb1-drinks-41","1g2rzvwh4o":"kb1-drinks-42","ybswincgdg":"kb1-drinks-43","2cywtip0ch3":"kb1-drinks-44","2a5opv78iys":"kb1-drinks-45","zltprpmqnq":"kb1-drinks-46","2salptncqq":"kb1-drinks-47","166h05yucyn":"kb1-drinks-48","16sl6tse8ni":"kb1-drinks-49","1kvly7cgr2d":"kb1-drinks-50","1ul59bh115z":"kb1-drinks-51","2fwwpxojj7d":"kb1-drinks-52","f9hy17j46l":"kb1-drinks-53","4t9v2w5171":"kb1-drinks-54","saumud9q80":"kb1-drinks-55","2aa0p5iiby2":"kb1-drinks-56","1fb0bpjhj0g":"kb1-drinks-57","ixgcxe16m7":"kb1-drinks-58","1ql96nkfzr":"kb1-drinks-59","1xrfsdl22fa":"kb1-drinks-60","1jfu205ratk":"kb1-drinks-61","p0fpjn6sw0":"kb1-drinks-62","f6jnrpntg6":"kb1-drinks-63","1ifvemp5nnt":"kb1-drinks-64","1iknnugudts":"kb1-drinks-65","3rigp1pugo":"kb1-drinks-66","1m01do7ni7o":"kb1-drinks-67","26nhndq8g8r":"kb1-drinks-68","1u8z2tu4i7z":"kb1-drinks-69","19ui006ozf":"kb1-drinks-70","bdqtadggni":"kb1-drinks-71","2db1eqyt7jp":"kb1-drinks-72","35jwknmxuz":"kb1-drinks-73","2qxzevw5vm":"kb1-drinks-74","plbh745sp0":"kb1-drinks-75","2cefyueqpid":"kb1-drinks-76","2df24kkfm3k":"kb1-drinks-77","8znh4ss7gi":"kb1-drinks-78","1sgga4zc6vd":"kb1-drinks-79","3gvw8qpil9":"kb1-drinks-80","3gxlibdjnn":"kb1-drinks-81","27dtnt5ifp3":"kb1-drinks-82","ny380vm8qc":"kb1-drinks-83","6wxsqx9es6":"kb1-drinks-84","m59oh1233k":"kb1-drinks-85","ws2ewn5p66":"kb1-drinks-86","65qmdc604a":"kb1-drinks-87","128mdtfvgq0":"kb1-drinks-88","1uzw3wn71ag":"kb1-drinks-89","1nly99xgkn5":"kb1-drinks-90","6u6428fv8a":"kb1-drinks-91","1h10e0dyaof":"kb1-drinks-92","6u0rjfqgb6":"kb1-drinks-93","26rgmi0tcmg":"kb1-drinks-94","1xrhy1c2sqm":"kb1-drinks-95","fzw6y4291y":"kb1-drinks-96","8wa56h6kkd":"kb1-drinks-97","1p5fgcyp72h":"kb1-drinks-98","1iayzn720il":"kb1-drinks-99","1uq1wjmm6m6":"kb1-drinks-100","76sd0uz62":"kb1-drinks-101","2dnup6a2xo0":"kb1-drinks-102","1jprf7n2s3e":"kb1-drinks-103","1a1xgvpbvhf":"kb1-drinks-104","xqn45ruuq3":"kb1-drinks-105","qo4j8hzk48":"kb1-drinks-106","17d1646fwuv":"kb1-drinks-107","2fkm0yjztbr":"kb1-drinks-108","287zxb6oqft":"kb1-drinks-109","oze3pa0sdb":"kb1-drinks-110","13wqbihl7y1":"kb1-drinks-111","1y75ida6qr9":"kb1-drinks-112","q8atvd1eg3":"kb1-drinks-113","1ttxcxib2eo":"kb1-drinks-114","jdegnbgz9x":"kb1-drinks-115","1sfywmfwx96":"kb1-drinks-116","gavn0y8rru":"kb1-drinks-117","1c3mek861z1":"kb1-drinks-118","2fzigwmdlkx":"kb1-drinks-119","si7ckj0akt":"kb1-drinks-120","1l89mfog3xv":"kb1-drinks-121","726davj885":"kb1-drinks-122","via8gl992r":"kb1-drinks-123","lgffbyvhbg":"kb1-drinks-124","143dk0pdg2x":"kb1-drinks-125","2acwv76oe6n":"kb1-drinks-126","m6j3fok5e2":"kb1-drinks-127","23m36lkklf8":"kb1-drinks-128","25jap7i9rtn":"kb1-drinks-129","162ty776j0s":"kb1-drinks-130","m2u5k52qjx":"kb1-drinks-131","1ptxoytka9q":"kb1-drinks-132","5z3b1w7o0q":"kb1-drinks-133","1pb96t4gv5u":"kb1-drinks-134","tdpwio2wqo":"kb1-drinks-135","18jdm1c0e2v":"kb1-drinks-136","1svwi4hlzff":"kb1-drinks-137","1h6oyw0av05":"kb1-drinks-138","28qzcv9ozba":"kb1-drinks-139","1psfdswasy7":"kb1-drinks-140","2k1pxtg7c0":"kb1-drinks-141","oy5ebst31c":"kb1-nutrition-02","6mek89k1cg":"kb1-ingredients-14","1f8trwjrmw":"kb1-ingredients-15","1dped5bdc3c":"kb1-ingredients-16","5out7v18l5":"kb1-ingredients-17","13ggoywqkln":"kb1-ingredients-18","arc8mp8d9q":"kb1-ingredients-19","2ca8hv5ikpc":"kb1-ingredients-20","1vnx9rvfusz":"kb1-ingredients-21","1l1j7kdt7no":"kb1-ingredients-22","1j56hq7mp8e":"kb1-ingredients-23","2mip9ss62r":"kb1-ingredients-24","vhzsi6xbgg":"kb1-ingredients-25","8shm12py0j":"kb1-ingredients-26","p712hi5woq":"kb1-ingredients-27","thecp85r9l":"kb1-ingredients-28","9ss9xwvw4h":"kb1-drinks-142","2amni3spi2n":"kb1-drinks-143","ujwj8a7nm4":"kb1-drinks-144","cm1zze1y6x":"kb1-drinks-145","1u9hari5rk4":"kb1-drinks-146","u27x0cxdpm":"kb1-drinks-147","270rgw4vqtx":"kb1-drinks-148","1xjzswnqj8o":"kb1-drinks-149","bb8cyx99go":"kb1-drinks-150","1mzdmivtuq8":"kb1-drinks-151","2c0vqrvkfiw":"kb1-drinks-152","17p23nlccmt":"kb1-drinks-153","1p8avkg1ryv":"kb1-drinks-154","1ujxelfd3o3":"kb1-drinks-155","1bdlimm5oj":"kb1-drinks-156","1sg996yll5r":"kb1-drinks-157","1yljkwdltsk":"kb1-drinks-158","1icb08w6qp4":"kb1-drinks-159","1i8brqjuqve":"kb1-drinks-160","6uo8cz8n1u":"kb1-drinks-161","1vptbmrlf6w":"kb1-drinks-162","1dmkriavodl":"kb1-drinks-163","2d70yt8czoi":"kb1-drinks-164","yvcny7r97y":"kb1-drinks-165","wsf88u1ae6":"kb1-drinks-166","v7b0llzjdv":"kb1-drinks-167","1m86j5ovstb":"kb1-drinks-168","1v5lxtz1ge2":"kb1-drinks-169","1lxlp5c5jg5":"kb1-drinks-170","1t20qjaz0yq":"kb1-drinks-171","213b5s05jkj":"kb1-drinks-172","1h0oh9ffk47":"kb1-drinks-173","wp3scstl5o":"kb1-drinks-174","2drkdw6kst8":"kb1-drinks-175","2efq5yv3ygv":"kb1-drinks-176","2f204qyd5mv":"kb1-drinks-177","14n0eb4hl3g":"kb1-drinks-178","1oabt0ome7g":"kb1-drinks-179","6knkwpqfp8":"kb1-drinks-180","zcrw6x8y93":"kb1-drinks-181","1y709o2ezpz":"kb1-drinks-182","4gjspyq6nv":"kb1-drinks-183","13qa9sjx2ue":"kb1-drinks-184","24fltwcqv0s":"kb1-drinks-185","17mb9pyyqvs":"kb1-drinks-186","1shtk4k0ufe":"kb1-drinks-187","1lbbpwt980c":"kb1-drinks-188","1sv068ht42p":"kb1-drinks-189","eu0l4deo22":"kb1-drinks-190","871n2tg7n2":"kb1-drinks-191","1n12las7o8o":"kb1-drinks-192","1uq50h3707x":"kb1-drinks-193","11z87rpxyny":"kb1-drinks-194","2gf2tlzuuu2":"kb1-drinks-195","1vqpn8kav49":"kb1-drinks-196","1vpkxfwuq1r":"kb1-drinks-197","1yzyczfggzf":"kb1-drinks-198","thom1xxep2":"kb1-drinks-199","h6pkn0hapk":"kb1-drinks-200","qogrzcuj8s":"kb1-drinks-201","82jciz41kp":"kb1-drinks-202","1mxp7kk1qnf":"kb1-drinks-203","1md2uqt0ctf":"kb1-drinks-204","26o69qrnr20":"kb1-drinks-205","1tojb81es5r":"kb1-drinks-206","1a7czssweva":"kb1-drinks-207","om00evld64":"kb1-drinks-208","1qfia8npi26":"kb1-drinks-209","r79fphpimm":"kb1-drinks-210","1jmbafy3h4y":"kb1-drinks-211","465llocsvu":"kb1-drinks-212","dymlugmaef":"kb1-drinks-213","139wp2y667j":"kb1-drinks-214","zzs5e6w2hn":"kb1-drinks-215","p9fv8rmkir":"kb1-drinks-216","1y5tj4kjvql":"kb1-drinks-217","1yliy4cfroq":"kb1-drinks-218","1e8juy9ogor":"kb1-drinks-219","22qad41lgx7":"kb1-drinks-220","h9j6tethx5":"kb1-drinks-221","21vj8btu1at":"kb1-drinks-222","5yj79t5x5e":"kb1-drinks-223","1jl1skayvhs":"kb1-drinks-224","7wbz0z2fx5":"kb1-drinks-225","lvd1uim0d1":"kb1-drinks-226","14ppup59k6m":"kb1-drinks-227","f4eelijpa5":"kb1-drinks-228","n8fn4xxjoq":"kb1-drinks-229","1tokswqg61c":"kb1-drinks-230","1aqjkciqoqn":"kb1-drinks-231","7qoo4gq412":"kb1-drinks-232","6ietdg2neo":"kb1-drinks-233","1hiocaaqqd6":"kb1-drinks-234","2fm3sgmc4cw":"kb1-drinks-235","1rhvdqn4261":"kb1-drinks-236","192a016zo1":"kb1-drinks-237","2c6693fysii":"kb1-drinks-238","g61o2gl99y":"kb1-drinks-239","22dgx2zs4gk":"kb1-drinks-240","afurg78xb":"kb1-drinks-241","1gg76lo7k4w":"kb1-drinks-242","8hgm28ab65":"kb1-drinks-243","3bxtdg2k8v":"kb1-drinks-244","1z5gzl536ng":"kb1-drinks-245","k6415huf7u":"kb1-drinks-246","1zp3mis37tm":"kb1-drinks-247","17fxhjxn6m3":"kb1-drinks-248","4zaicm84aw":"kb1-drinks-249","fvoe90i760":"kb1-drinks-250","28aqr4adih":"kb1-drinks-251","14yb9uxf7ur":"kb1-drinks-252","28dps9cd22a":"kb1-drinks-253","2ayoc34tad3":"kb1-drinks-254","1xh25nyqnm1":"kb1-drinks-255","tttzjot76x":"kb1-drinks-256","p6nrw9g3l8":"kb1-drinks-257","1wid7wmty8x":"kb1-drinks-258","fe83lsz6jl":"kb1-drinks-259","29qqm28das8":"kb1-drinks-260","1030dnqf0os":"kb1-drinks-261","ygx1q62bl2":"kb1-drinks-262","196vpmb4ury":"kb1-drinks-263","x277c7ktmv":"kb1-drinks-264","27opmullp6g":"kb1-drinks-265","w07ndd8ekx":"kb1-drinks-266","gil4bqlcuh":"kb1-drinks-267","2wi2elsmtz":"kb1-drinks-268","67oa4zongy":"kb1-drinks-269","27m0ndqzj0r":"kb1-recommend-result-01","qlgtvycj2l":"kb1-recommend-result-02","qxkdcu1jdd":"kb1-recommend-result-03","h8v8au4lw4":"kb1-recommend-result-04","2bhb1za6iti":"kb1-recommend-result-05","7990ln4gpb":"kb1-recommend-result-06","2fofe9f1pq8":"kb1-recommend-result-07","1k4q5guynbn":"kb1-recommend-result-08","4v8en461tq":"kb1-recommend-result-09","166yq1z667w":"kb1-recommend-result-10","1g7og6xrenc":"kb1-recommend-result-11","1qqvdtqwqby":"kb1-recommend-result-12","46pu7hwa4r":"kb1-recommend-result-13","1k1px8rrqus":"kb1-recommend-result-14","1otn0fkawj9":"kb1-recommend-result-15","1o0lofl07cy":"kb1-recommend-result-16"};

  function neuralHash(str) {
    var h1 = 0xdeadbeef, h2 = 0x41c6ce57;
    for (var i = 0; i < str.length; i++) {
      var ch = str.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36);
  }

  /* Guided concierge replies (triage chips, FAQ answers, concierge welcome): pre-rendered neural clips guide-*.mp3 */
  var GUIDED_NEURAL_CLIPS = {
    "en\nDrink Finder: pick Hot or Iced and Espresso, Oat, or Matcha below. Open any drink straight in the /app/ customizer.": "guide-drink-finder",
    "en\nOur Coffee Store offers 6 matte-black 100% Arabica editions (€12.90–€34.90, incl. 13.5% VAT) packed in matte-black S, M, or L boxes. Checkout directly via Stripe or open /store/.": "guide-coffee-store",
    "en\nB2B & Venue Partnership: we bring 24/7 self-automated specialty coffee and office coffee to venues across Helsinki and Finland. Send your details below and our 24/7 team will follow up quickly.": "guide-b2b-venue",
    "en\nOrder & Pre-Order Support: Finland and EU prices include 13.5% Finnish VAT, checkout runs securely via Stripe, and consumer orders include 14-day KKV withdrawal rights. Need help with an order? Reach our 24/7 team below.": "guide-order-support",
    "en\nQuick FAQ: 24/7 availability, 100% Arabica freshly ground per cup, regular dairy and oat milk, Helsinki launch, and Turquoise & Pink Lumi.": "guide-faq",
    "en\nSmart Café is built for 24/7 self-automated specialty coffee in Helsinki and Finland — always open when you need it.": "guide-faq-1",
    "en\n100% Arabica coffee freshly ground per cup, with 30 planned hot and iced drinks.": "guide-faq-2",
    "en\nBoth regular dairy milk and plant-based oat milk are available across our milk drinks.": "guide-faq-3",
    "en\nAll 6 matte-black coffee editions (€12.90–€34.90) include 13.5% Finnish VAT (ALV 13,5 %) with secure Stripe checkout.": "guide-faq-4",
    "en\nSwitch anytime between Nordic Turquoise (adult male voice) and Sakura Pink (adult female voice) with live captions in English and Finnish.": "guide-faq-5",
    "fi\nJuomavalitsin: valitse kuuma tai jääjuoma sekä espresso, kaura tai matcha alta. Löydät kaikki 30 juomaa ja räätälöinnin /app/-näkymästä.": "guide-drink-finder",
    "fi\nKahvikaupassa on 6 mattamustaa 100 % Arabica -tuotetta (12,90–34,90 €, sis. ALV 13,5 %) sekä mattamustat S-, M- ja L-lähetyslaatikot. Osta suoraan Stripellä tai avaa /store/.": "guide-coffee-store",
    "fi\nYritykset & sijainnit: rakennamme 24/7-itsepalvelukahviloita ja toimistokahviratkaisuja Helsinkiin ja Suomeen. Jätä lyhyt viesti alla, niin 24/7-tiimimme palaa sinulle nopeasti.": "guide-b2b-venue",
    "fi\nTilaus- ja ennakkotilaustuki: hinnat Suomessa ja EU:ssa sisältävät 13,5 % ALV:n, maksu hoituu turvallisesti Stripellä ja kuluttajakaupassa pätee KKV:n 14 päivän peruuttamisoikeus. Tarvitsetko apua tilaukseen? Lähetä viesti alta.": "guide-order-support",
    "fi\nUsein kysytyt kysymykset: 24/7-aukiolo, 100 % Arabica vastajauhettuna kuppiin, tavallinen maito ja kauramaito, Helsingin avaus sekä Turquoise & Pink Lumi.": "guide-faq",
    "fi\nSmart Café on 24/7-itsepalvelukahvila Helsingissä ja Suomessa — aina auki kun tarvitset kahvia.": "guide-faq-1",
    "fi\n100 % Arabica -kahvi jauhetaan tuoreena jokaiseen kuppiin, ja suunnitellussa menussa on 30 kuumaa ja jääjuomaa.": "guide-faq-2",
    "fi\nMaitojuomiin on saatavilla sekä tavallinen maito että kasvipohjainen kauramaito.": "guide-faq-3",
    "fi\nKaikki 6 mattamustaa kahvierää (12,90–34,90 €) sisältävät 13,5 % arvonlisäveron ja turvallisen Stripe-maksun.": "guide-faq-4",
    "fi\nVaihda milloin tahansa Nordic Turquoise (aikuinen miesääni) ja Sakura Pink (aikuinen naisääni) -tilojen välillä suomeksi tai englanniksi.": "guide-faq-5",
    "en\nHi, I'm Lumi from Smart Café, from the happiest country in the world, Finland. Pick a topic above or ask anything below.": "guide-welcome",
    "fi\nHei, olen Lumi Smart Cafésta, maailman onnellisimmasta maasta, Suomesta. Valitse aihe yltä tai kirjoita kysymyksesi alle.": "guide-welcome"
  };

  function neuralKeyFor(text, lang) {
    var raw = String(text || "");
    var k = neuralHash(lang + "\n" + raw);
    if (Object.prototype.hasOwnProperty.call(NEURAL_CLIPS, k)) return NEURAL_CLIPS[k];
    var gk = lang + "\n" + raw.replace(/\s+/g, " ").trim();
    if (Object.prototype.hasOwnProperty.call(GUIDED_NEURAL_CLIPS, gk)) return GUIDED_NEURAL_CLIPS[gk];
    return null;
  }

  function neuralBase() {
    try {
      var scripts = document.getElementsByTagName("script");
      for (var i = scripts.length - 1; i >= 0; i--) {
        var src = scripts[i].src || "";
        var m = src.match(/^(.*\/)lumi-brain\.js(?:[?#].*)?$/);
        if (m) return m[1];
      }
    } catch (e) {}
    return "/";
  }

  var neuralEl = null;
  var neuralUnlocked = false;
  var neuralToken = 0;
  var neuralSilentUrl = null;

  function silentWavUrl() {
    if (neuralSilentUrl) return neuralSilentUrl;
    try {
      var n = 800, buf = new ArrayBuffer(44 + n * 2), v = new DataView(buf);
      function ws(o, s) { for (var i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); }
      ws(0, "RIFF"); v.setUint32(4, 36 + n * 2, true); ws(8, "WAVE"); ws(12, "fmt ");
      v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
      v.setUint32(24, 8000, true); v.setUint32(28, 16000, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true);
      ws(36, "data"); v.setUint32(40, n * 2, true);
      neuralSilentUrl = root.URL.createObjectURL(new Blob([buf], { type: "audio/wav" }));
    } catch (e) { neuralSilentUrl = null; }
    return neuralSilentUrl;
  }

  function neuralElement() {
    if (neuralEl || typeof root.Audio !== "function") return neuralEl;
    try {
      neuralEl = new root.Audio();
      neuralEl.preload = "auto";
      neuralEl.setAttribute("playsinline", "");
      neuralEl.playsInline = true;
    } catch (e) { neuralEl = null; }
    return neuralEl;
  }

  /* Call inside a user tap so later playback (after speech recognition) is allowed on iPhone Safari. */
  function unlockNeuralAudio() {
    var el = neuralElement();
    if (neuralUnlocked && pendingGreeting && !neuralActive) { flushPendingGreeting(); return; }
    if (!el || neuralUnlocked || neuralActive) return;
    var silent = silentWavUrl();
    if (!silent) return;
    try {
      el.src = silent;
      var p = el.play();
      neuralUnlocked = true;
      if (p && p.then) {
        p.then(function () {
          if (!neuralActive && el.src === silent) { try { el.pause(); } catch (e) {} }
          if (pendingGreeting && !neuralActive) flushPendingGreeting();
        }).catch(function () { neuralUnlocked = false; });
      } else if (pendingGreeting && !neuralActive) {
        flushPendingGreeting();
      }
    } catch (e) { neuralUnlocked = false; }
  }

  var neuralActive = false;

  function stopNeural() {
    neuralToken++;
    if (!neuralEl) { neuralActive = false; return; }
    neuralEl.onplaying = null;
    neuralEl.onended = null;
    neuralEl.onerror = null;
    if (neuralActive) {
      try { neuralEl.pause(); } catch (e) {}
      try { neuralEl.currentTime = 0; } catch (e) {}
    }
    neuralActive = false;
  }

  function installNeuralUnlock() {
    if (!root.document || !root.document.addEventListener) return;
    var h = function () { unlockNeuralAudio(); };
    ["pointerdown", "touchend", "mousedown", "keydown", "click"].forEach(function (ev) {
      root.document.addEventListener(ev, h, true);
    });
  }
  installNeuralUnlock();


  /* ---------- Real-Time Synchronized Lip-Sync Engine (audio-envelope neural playback) ---------- */
  var lipSync = (function () {
    var st = {
      speaking: false,
      viseme: "closed",
      open: 0,
      rafId: 0,
      decayTimer: null,
      audioEl: null,
      token: 0,
      decodeCtx: null,
      envCache: {},
      envOrder: [],
      smooth: 0,
      lastBoundaryAt: 0
    };

    var HOP = 0.025; /* 25 ms envelope frames */
    var SILENCE_REL = 0.10; /* below 10% of the clip's loud reference = pause/silence -> closed smile */

    function applyToDom(viseme, open, speaking) {
      st.viseme = viseme;
      st.open = open;
      if (typeof document === "undefined") return;
      try {
        var o = Math.max(0, Math.min(1, Number(open) || 0));
        var os = o.toFixed(3);
        document.documentElement.setAttribute("data-lumi-mouth", viseme);
        document.documentElement.style.setProperty("--lumi-mouth-open", os);
        document.documentElement.style.setProperty("--lumi-mouth", os);
        var hosts = document.querySelectorAll("#llAvatarFrame, #lfAvatar, .scv9-lumi-body, #lumiFab, [data-lumi-avatar], .sc-lumi-lipsync-host");
        for (var i = 0; i < hosts.length; i++) {
          hosts[i].setAttribute("data-lumi-mouth", viseme);
          hosts[i].style.setProperty("--lumi-mouth-open", os);
          hosts[i].style.setProperty("--lumi-mouth", os);
        }
        var panel = document.getElementById("lumiPanel");
        if (panel) panel.style.setProperty("--lumi-mouth", os);
        if (typeof CustomEvent === "function") {
          window.dispatchEvent(new CustomEvent("sc:lumilipsync", { detail: { viseme: viseme, open: o, speaking: speaking } }));
        }
      } catch (e) {}
    }

    function visemeForOpen(o) {
      if (o < 0.08) return "closed";
      if (o < 0.34) return "small";
      if (o < 0.62) return "mid";
      return "wide";
    }

    function setOpen(o, speaking) {
      var v = visemeForOpen(o);
      applyToDom(v, v === "closed" ? 0 : o, speaking);
    }

    function clearTimers() {
      if (st.rafId && typeof cancelAnimationFrame === "function") {
        try { cancelAnimationFrame(st.rafId); } catch (e) {}
      }
      st.rafId = 0;
      if (st.decayTimer) {
        clearTimeout(st.decayTimer);
        st.decayTimer = null;
      }
    }

    function stop() {
      st.token++;
      clearTimers();
      st.speaking = false;
      st.audioEl = null;
      st.smooth = 0;
      applyToDom("closed", 0, false);
    }

    /* Decode the same-origin clip once and build a 25 ms RMS envelope.
       The <audio> element itself is never routed through Web Audio, so playback always stays audible. */
    function buildEnvelope(buf) {
      var data = buf.getChannelData(0);
      var sr = buf.sampleRate || 24000;
      var hop = Math.max(1, Math.round(sr * HOP));
      var n = Math.ceil(data.length / hop);
      var env = new Float32Array(n);
      var sorted = [];
      for (var f = 0; f < n; f++) {
        var s = f * hop, e = Math.min(data.length, s + hop), sum = 0;
        for (var i = s; i < e; i++) sum += data[i] * data[i];
        env[f] = Math.sqrt(sum / Math.max(1, e - s));
        sorted.push(env[f]);
      }
      sorted.sort(function (a, b) { return a - b; });
      var ref = sorted[Math.floor(sorted.length * 0.92)] || sorted[sorted.length - 1] || 0;
      return { env: env, ref: ref, hopSec: HOP };
    }

    function loadEnvelope(url) {
      if (!url) return Promise.resolve(null);
      if (st.envCache[url]) return Promise.resolve(st.envCache[url]);
      var AC = root.AudioContext || root.webkitAudioContext;
      if (!AC || typeof root.fetch !== "function") return Promise.resolve(null);
      if (!st.decodeCtx) {
        try { st.decodeCtx = new AC(); } catch (e) { st.decodeCtx = null; }
      }
      if (!st.decodeCtx) return Promise.resolve(null);
      return root.fetch(url, { credentials: "same-origin" }).then(function (r) {
        if (!r.ok) throw new Error("clip");
        return r.arrayBuffer();
      }).then(function (ab) {
        return new Promise(function (resolve, reject) {
          var p = st.decodeCtx.decodeAudioData(ab, resolve, reject);
          if (p && p.then) p.then(resolve, reject);
        });
      }).then(function (buf) {
        var built = buildEnvelope(buf);
        st.envCache[url] = built;
        st.envOrder.push(url);
        if (st.envOrder.length > 12) { delete st.envCache[st.envOrder.shift()]; }
        return built;
      }).catch(function () { return null; });
    }

    function envAt(built, t) {
      var x = t / built.hopSec;
      var i = Math.floor(x);
      if (i < 0 || i >= built.env.length) return 0;
      var a = built.env[i];
      var b = i + 1 < built.env.length ? built.env[i + 1] : a;
      return a + (b - a) * (x - i);
    }

    function startAudio(audioEl, text) {
      stop();
      var token = st.token;
      st.speaking = true;
      st.audioEl = audioEl;
      var url = "";
      try { url = audioEl.currentSrc || audioEl.src || ""; } catch (e) {}
      var built = null;
      var decoded = false;
      loadEnvelope(url).then(function (b) {
        if (token !== st.token) return;
        built = b;
        decoded = true;
      });
      if (typeof requestAnimationFrame !== "function") return;
      var tick = function () {
        if (token !== st.token || !st.speaking) return;
        if (!audioEl || audioEl.paused || audioEl.ended || audioEl.muted || audioEl.volume === 0) {
          stop();
          return;
        }
        var t = audioEl.currentTime || 0;
        var target = 0;
        if (built && built.ref > 0) {
          var rel = envAt(built, t) / built.ref;
          if (rel >= SILENCE_REL) target = Math.min(1, Math.pow((rel - SILENCE_REL) / (1 - SILENCE_REL), 0.8));
        } else if (decoded) {
          /* Envelope unavailable: syllable cadence strictly bound to audio.currentTime while playing */
          var phase = (t * 4.2) % 1;
          var beat = Math.sin(phase * Math.PI);
          target = beat > 0.35 ? (beat - 0.35) / 0.65 * 0.8 : 0;
        }
        /* Fast attack, slightly slower release; snap shut on silence */
        if (target <= 0) st.smooth = 0;
        else if (target > st.smooth) st.smooth = st.smooth + (target - st.smooth) * 0.65;
        else st.smooth = st.smooth + (target - st.smooth) * 0.45;
        setOpen(st.smooth, true);
        st.rafId = requestAnimationFrame(tick);
      };
      st.rafId = requestAnimationFrame(tick);
    }

    /* Legacy word-boundary mouth driver (unused: playback is clip-only). */
    function startSpeech(text) {
      stop();
      st.speaking = true;
      st.lastBoundaryAt = 0;
      applyToDom("closed", 0, true);
    }

    function onBoundary(ev, text) {
      if (!st.speaking) return;
      st.lastBoundaryAt = Date.now();
      var idx = ev && typeof ev.charIndex === "number" ? ev.charIndex : -1;
      var word = idx >= 0 ? String(text || "").slice(idx).split(/\s+/)[0] : "";
      var vowels = (word.match(/[aeiouyäöå]/gi) || []).length;
      var peak = Math.min(0.95, 0.55 + Math.min(3, vowels) * 0.12);
      setOpen(peak, true);
      if (st.decayTimer) clearTimeout(st.decayTimer);
      var hold = Math.max(120, Math.min(240, 90 + word.length * 14));
      var dtk = st.token;
      st.decayTimer = setTimeout(function () {
        if (dtk !== st.token) return;
        st.decayTimer = null;
        if (st.speaking) applyToDom("closed", 0, true);
      }, hold);
      var tk = st.token;
      setTimeout(function () {
        if (st.speaking && tk === st.token && st.decayTimer) setOpen(peak * 0.45, true);
      }, Math.round(hold * 0.55));
    }

    return {
      getState: function () { return { speaking: st.speaking, viseme: st.viseme, open: st.open }; },
      setViseme: function (v) { if (v === "closed") applyToDom("closed", 0, st.speaking); },
      startSpeech: startSpeech,
      onBoundary: onBoundary,
      startAudio: startAudio,
      stop: stop
    };
  })();

  function stopSpeech() {
    lipSync.stop();
    stopNeural();
    pendingGreeting = null;
  }


  /* PR #34: clean speech text — strip markdown/symbols/emoji and never speak banned Lumi labels */
  function cleanSpeechText(text) {
    var s = String(text == null ? "" : text);
    s = s.replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1");
    s = s.replace(/https?:\/\/\S+/g, "");
    s = s.replace(/[*_~`#>|]+/g, " ");
    s = s.replace(/\b(?:Lumi\s+AI|AI\s+Barista|Talking\s+AI)\b/gi, "Lumi");
    s = s.replace(/[\u2190-\u21FF\u2300-\u27BF\u2B00-\u2BFF\uFE0F\u200D]|[\uD800-\uDBFF][\uDC00-\uDFFF]/g, " ");
    s = s.replace(/\s+([,.!?;:])/g, "$1");
    s = s.replace(/\s{2,}/g, " ").trim();
    return s;
  }

  /* Natural-clip playback only. When no exact clip exists for an answer (dynamic or
     unmapped text), Lumi stays silent and the answer remains visible as text, captions
     and guided chips. No browser speech engine is ever used. */
  function speakSilent(opts) {
    lipSync.stop();
    if (opts && opts.onEnd) {
      try { root.setTimeout(function () { opts.onEnd(); }, 0); } catch (e) { opts.onEnd(); }
    }
    return false;
  }

  var GREETING_TEXTS = [
    "Hi, I'm Lumi from Smart Café, from the happiest country in the world, Finland.",
    "Hei, olen Lumi Smart Cafésta, maailman onnellisimmasta maasta, Suomesta."
  ];
  function isGreetingText(text) {
    var t = String(text || "").trim();
    for (var i = 0; i < GREETING_TEXTS.length; i++) if (GREETING_TEXTS[i] === t) return true;
    return false;
  }

  var pendingGreeting = null;
  var lastGreetingAt = 0;
  var lastGreetingKey = "";

  function speak(text, opts) {
    opts = opts || {};
    stopSpeech();
    var lang = opts.lang === "fi" ? "fi" : "en";
    var side = opts.side === "pink" ? "pink" : "turquoise";
    text = cleanSpeechText(text);
    text = safePublicText(text, lang);
    if (!text) {
      if (opts.onEnd) opts.onEnd();
      return false;
    }
    var greeting = isGreetingText(text);
    if (greeting) {
      var gk = lang + ":" + side;
      var now = Date.now();
      /* Never double-fire the welcome greeting for the same slot */
      if (!opts.__afterUnlock && gk === lastGreetingKey && now - lastGreetingAt < 1500) {
        if (opts.onEnd) { try { root.setTimeout(function () { opts.onEnd(); }, 0); } catch (e) {} }
        return false;
      }
      lastGreetingKey = gk;
      lastGreetingAt = now;
      /* Ready gate: wait until the user's tap has unlocked audio, then play once */
      if (!neuralUnlocked && !opts.__afterUnlock) {
        pendingGreeting = { text: text, opts: opts, at: now };
        return true;
      }
    }
    var key = null;
    try { key = neuralKeyFor(text, lang); } catch (e) { key = null; }
    var el = key ? neuralElement() : null;
    if (!el) return speakSilent(opts);

    var token = ++neuralToken;
    var started = false;
    var settled = false;
    function fallback() {
      if (settled || token !== neuralToken) return;
      settled = true;
      stopNeural();
      if (greeting && !started && !neuralUnlocked) {
        /* Autoplay blocked before unlock: hold the greeting until the next user gesture */
        pendingGreeting = { text: text, opts: opts, at: Date.now() };
        return;
      }
      speakSilent(opts);
    }
    try {
      neuralActive = true;
      el.onplaying = function () {
        if (token !== neuralToken || started) return;
        started = true;
        neuralUnlocked = true;
        lipSync.startAudio(el, text);
        if (opts.onStart) opts.onStart();
      };
      el.onpause = function () { if (token === neuralToken) lipSync.stop(); };
      el.onended = function () {
        if (token !== neuralToken || settled) return;
        settled = true;
        neuralActive = false;
        lipSync.stop();
        if (opts.onEnd) opts.onEnd();
      };
      el.onerror = function () {
        if (token !== neuralToken || settled) return;
        if (started) {
          settled = true;
          neuralActive = false;
          lipSync.stop();
          if (opts.onEnd) opts.onEnd();
        } else {
          fallback();
        }
      };
      el.src = neuralBase() + "audio/lumi/" + lang + "/" + side + "/" + key + ".mp3";
      try { el.currentTime = 0; } catch (e) {}
      var p = el.play();
      if (p && p.catch) {
        p.catch(function () {
          if (token !== neuralToken || settled || started) return;
          fallback();
        });
      }
      return true;
    } catch (e) {
      fallback();
      return true;
    }
  }

  function flushPendingGreeting() {
    var pg = pendingGreeting;
    if (!pg) return;
    pendingGreeting = null;
    if (Date.now() - pg.at > 20000) { if (pg.opts && pg.opts.onEnd) { try { pg.opts.onEnd(); } catch (e) {} } return; }
    var o = {};
    for (var k in pg.opts) if (Object.prototype.hasOwnProperty.call(pg.opts, k)) o[k] = pg.opts[k];
    o.__afterUnlock = true;
    speak(pg.text, o);
  }

  /* Barge-in: any customer tap, typing, chip tap or speech start stops Lumi's clip immediately. */
  function bargeIn() {
    if (!neuralActive && !pendingGreeting) return false;
    stopSpeech();
    try {
      if (typeof root.CustomEvent === "function") root.dispatchEvent(new root.CustomEvent("sc:lumibargein"));
    } catch (e) {}
    return true;
  }

  function installBargeIn() {
    if (!root.document || !root.document.addEventListener) return;
    var onTap = function (ev) {
      root.__scLumiPointerHeld = true;
      if (!neuralActive) return;
      var t = ev && ev.target;
      /* The control that starts the greeting is handled by its own click flow */
      try { if (t && t.closest && t.closest("#llStartBtn, #lfStart, .ll-start-btn, .lf-start-btn")) return; } catch (e) {}
      bargeIn();
    };
    root.document.addEventListener("pointerdown", onTap, true);
    root.document.addEventListener("touchstart", onTap, true);
    root.document.addEventListener("input", function () { if (neuralActive) bargeIn(); }, true);
    root.document.addEventListener("submit", function () { if (neuralActive) bargeIn(); }, true);
  }
  installBargeIn();
  if (root.document && root.document.addEventListener) {
    var releaseHeld = function () { root.__scLumiPointerHeld = false; };
    ["pointerup", "pointercancel", "touchend", "touchcancel"].forEach(function (ev) {
      root.document.addEventListener(ev, releaseHeld, true);
    });
  }


  /* ---------- 24/7 Digiklinikka-style Lumi Digital Concierge (v2.3.0) ---------- */
  var CONCIERGE_TRIAGE = [
    { id: "drink-finder", en: "Drink Finder", fi: "Juomavalitsin" },
    { id: "coffee-store", en: "Coffee Store & Boxes", fi: "Kahvikauppa & laatikot" },
    { id: "b2b-venue", en: "B2B / Venue Partnership", fi: "Yritykset & sijainnit" },
    { id: "order-support", en: "Order / Pre-Order Support", fi: "Tilaus- ja ennakkotilaustuki" },
    { id: "faq", en: "FAQ", fi: "UKK" }
  ];

  var CONCIERGE_FAQ = {
    en: [
      { q: "Opening hours & Helsinki launch", a: "Smart Café is built for 24/7 self-automated specialty coffee in Helsinki and Finland — always open when you need it." },
      { q: "Beans & freshness", a: "100% Arabica coffee freshly ground per cup, with 30 planned hot and iced drinks." },
      { q: "Milk & oat options", a: "Both regular dairy milk and plant-based oat milk are available across our milk drinks." },
      { q: "Coffee Store pricing & VAT", a: "All 6 matte-black coffee editions (€12.90–€34.90) include 13.5% Finnish VAT (ALV 13,5 %) with secure Stripe checkout." },
      { q: "Turquoise & Pink Lumi", a: "Switch anytime between Nordic Turquoise (adult male voice) and Sakura Pink (adult female voice) with live captions in English and Finnish." }
    ],
    fi: [
      { q: "Aukioloajat ja Helsingin avaus", a: "Smart Café on 24/7-itsepalvelukahvila Helsingissä ja Suomessa — aina auki kun tarvitset kahvia." },
      { q: "Pavut ja tuoreus", a: "100 % Arabica -kahvi jauhetaan tuoreena jokaiseen kuppiin, ja suunnitellussa menussa on 30 kuumaa ja jääjuomaa." },
      { q: "Maito- ja kauravaihtoehdot", a: "Maitojuomiin on saatavilla sekä tavallinen maito että kasvipohjainen kauramaito." },
      { q: "Kahvikaupan hinnat ja ALV", a: "Kaikki 6 mattamustaa kahvierää (12,90–34,90 €) sisältävät 13,5 % arvonlisäveron ja turvallisen Stripe-maksun." },
      { q: "Turquoise & Pink Lumi", a: "Vaihda milloin tahansa Nordic Turquoise (aikuinen miesääni) ja Sakura Pink (aikuinen naisääni) -tilojen välillä suomeksi tai englanniksi." }
    ]
  };

  function conciergeFilterDrinks(opts) {
    opts = opts || {};
    var temp = opts.temp || "all";
    var style = opts.style || "all";
    var out = [];
    for (var i = 0; i < MENU.length; i++) {
      var d = MENU[i];
      var w = WELLNESS[d.id] || {};
      if (temp === "iced" && !(d.multi || d.id === "pk" || /iced|jää|cold|kylmä/i.test(d.en + " " + d.fi))) continue;
      if (temp === "hot" && d.id === "pk") continue;
      if (style === "espresso" && !/espresso|americano|cappuccino|latte|macchiato|mocha|flat white|cortado|ristretto/i.test(d.en)) continue;
      if (style === "oat" && !w.oat) continue;
      if (style === "matcha" && !/matcha|green tea|tea|tee/i.test(d.en + " " + d.fi)) continue;
      out.push(d);
    }
    return out.slice(0, 6);
  }

  function conciergeTriage(chipId, lang) {
    var l = lang === "fi" ? "fi" : "en";
    if (chipId === "drink-finder") {
      return {
        id: chipId,
        mode: "drink-finder",
        lang: l,
        text: l === "fi"
          ? "Juomavalitsin: valitse kuuma tai jääjuoma sekä espresso, kaura tai matcha alta. Löydät kaikki 30 juomaa ja räätälöinnin /app/-näkymästä."
          : "Drink Finder: pick Hot or Iced and Espresso, Oat, or Matcha below. Open any drink straight in the /app/ customizer.",
        drinks: conciergeFilterDrinks({ temp: "all", style: "all" })
      };
    }
    if (chipId === "coffee-store") {
      return {
        id: chipId,
        mode: "coffee-store",
        lang: l,
        text: l === "fi"
          ? "Kahvikaupassa on 6 mattamustaa 100 % Arabica -tuotetta (12,90–34,90 €, sis. ALV 13,5 %) sekä mattamustat S-, M- ja L-lähetyslaatikot. Osta suoraan Stripellä tai avaa /store/."
          : "Our Coffee Store offers 6 matte-black 100% Arabica editions (€12.90–€34.90, incl. 13.5% VAT) packed in matte-black S, M, or L boxes. Checkout directly via Stripe or open /store/.",
        bags: BAGS.slice(),
        boxes: BOXES.slice()
      };
    }
    if (chipId === "b2b-venue") {
      return {
        id: chipId,
        mode: "escalate",
        escalateTopic: "b2b",
        lang: l,
        text: l === "fi"
          ? "Yritykset & sijainnit: rakennamme 24/7-itsepalvelukahviloita ja toimistokahviratkaisuja Helsinkiin ja Suomeen. Jätä lyhyt viesti alla, niin 24/7-tiimimme palaa sinulle nopeasti."
          : "B2B & Venue Partnership: we bring 24/7 self-automated specialty coffee and office coffee to venues across Helsinki and Finland. Send your details below and our 24/7 team will follow up quickly."
      };
    }
    if (chipId === "order-support") {
      return {
        id: chipId,
        mode: "escalate",
        escalateTopic: "order",
        lang: l,
        text: l === "fi"
          ? "Tilaus- ja ennakkotilaustuki: hinnat Suomessa ja EU:ssa sisältävät 13,5 % ALV:n, maksu hoituu turvallisesti Stripellä ja kuluttajakaupassa pätee KKV:n 14 päivän peruuttamisoikeus. Tarvitsetko apua tilaukseen? Lähetä viesti alta."
          : "Order & Pre-Order Support: Finland and EU prices include 13.5% Finnish VAT, checkout runs securely via Stripe, and consumer orders include 14-day KKV withdrawal rights. Need help with an order? Reach our 24/7 team below."
      };
    }
    return {
      id: "faq",
      mode: "faq",
      lang: l,
      text: l === "fi"
        ? "Usein kysytyt kysymykset: 24/7-aukiolo, 100 % Arabica vastajauhettuna kuppiin, tavallinen maito ja kauramaito, Helsingin avaus sekä Turquoise & Pink Lumi."
        : "Quick FAQ: 24/7 availability, 100% Arabica freshly ground per cup, regular dairy and oat milk, Helsinki launch, and Turquoise & Pink Lumi.",
      faqItems: CONCIERGE_FAQ[l]
    };
  }

  function buildEscalationLinks(opts) {
    opts = opts || {};
    var l = opts.lang === "fi" ? "fi" : "en";
    var name = String(opts.name || "").trim();
    var email = String(opts.email || "").trim();
    var topicMap = {
      drink: l === "fi" ? "Juoma & räätälöinti" : "Drink & Menu",
      order: l === "fi" ? "Tilaus- ja ennakkotilaustuki" : "Order / Pre-Order Support",
      b2b: l === "fi" ? "Yritykset & sijainnit (B2B)" : "B2B / Venue Partnership",
      general: l === "fi" ? "Yleinen kysymys" : "General Inquiry"
    };
    var topicLabel = topicMap[opts.topic] || topicMap.general;
    var msg = String(opts.message || "").trim();
    var subject = "[Smart Café 24/7 Concierge] " + topicLabel + (name ? " — " + name : "");
    var lines = [
      (l === "fi" ? "Aihe: " : "Topic: ") + topicLabel,
      (l === "fi" ? "Nimi: " : "Name: ") + (name || "-"),
      (l === "fi" ? "Sähköposti: " : "Email: ") + (email || "-"),
      "",
      (l === "fi" ? "Viesti:" : "Message:"),
      msg || "-"
    ];
    var summary = lines.join("\n");
    return {
      emailTo: "info@smartcafe.fi",
      subject: subject,
      summary: summary,
      mailto: "mailto:info@smartcafe.fi?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(summary),
      whatsapp: "https://wa.me/358413127330?text=" + encodeURIComponent(subject + "\n\n" + summary)
    };
  }

  function enrichConciergeReply(query, res) {
    if (!res || !res.text) return res;
    var q = String(query || "").toLowerCase();
    var l = res.lang === "fi" ? "fi" : "en";
    var matchedBag = null;
    if (/nordics*trio|discoverys*box|trios*box/i.test(q)) matchedBag = BAGS[5];
    else if (/offices*blend|1s*kg/i.test(q)) matchedBag = BAGS[4];
    else if (/duos*reserve|500s*g/i.test(q)) matchedBag = BAGS[3];
    else if (/sakuras*pink/i.test(q)) matchedBag = BAGS[2];
    else if (/nordics*turquoise/i.test(q)) matchedBag = BAGS[1];
    else if (/metallics*duo/i.test(q)) matchedBag = BAGS[0];
    if (matchedBag && res.text.indexOf(formatEuro(matchedBag.price, l === "fi")) === -1) {
      var priceStr = formatEuro(matchedBag.price, l === "fi");
      var extra = l === "fi"
        ? " " + matchedBag.fi + " maksaa " + priceStr + " (sis. ALV 13,5 %) ja on saatavilla suoraan /store/-kaupasta."
        : " " + matchedBag.en + " is " + priceStr + " (incl. 13.5% VAT) and available directly in /store/.";
      res.text = res.text + extra;
      res.bags = [matchedBag];
    }
    return res;
  }

  root.SCLumiBrain = {
    version: "2.3.0",
    MENU: MENU,
    WELLNESS: WELLNESS,
    BAGS: BAGS,
    BOXES: BOXES,
    byId: byId,
    formatEuro: formatEuro,
    drinkTags: drinkTags,
    drinkIngredients: drinkIngredients,
    drinkAllergens: drinkAllergens,
    serveLabel: serveLabel,
    detectLang: detectLang,
    matchDrinks: matchDrinks,
    answer: function (query, opts) {
      opts = opts || {};
      var kbRes = null;
      if (!opts.chipId) {
        try { kbRes = kb1Route(query, opts); } catch (e) { kbRes = null; }
      }
      if (kbRes) return guardAnswer(enrichConciergeReply(query, kbRes));
      var legacy = answer(query, opts);
      try { legacy = kb1GuardLegacy(legacy); } catch (e) {}
      kb1RememberLegacy(legacy);
      return guardAnswer(enrichConciergeReply(query, legacy));
    },
    resetContext: function () { kb1Ctx = { topic: null, lang: null, drinkId: null, skuId: null }; },
    getRecommenderSteps: getRecommenderSteps,
    getHomeBagStep: getHomeBagStep,
    recommend: recommend,
    hasSpeechRecognition: hasSpeechRecognition,
    resetSpeechProbe: resetSpeechProbe,
    hasNeuralVoice: hasNeuralVoice,
    bargeIn: bargeIn,
    isAudioUnlocked: function () { return neuralUnlocked; },
    speak: speak,
    stopSpeech: stopSpeech,
    lipSync: lipSync,
    unlockNeuralAudio: unlockNeuralAudio,
    neuralKeyFor: function (text, lang) { return neuralKeyFor(cleanSpeechText(text), lang === "fi" ? "fi" : "en"); },
    CONCIERGE: {
      TRIAGE_CHIPS: CONCIERGE_TRIAGE,
      FAQ: CONCIERGE_FAQ,
      triage: conciergeTriage,
      filterDrinks: conciergeFilterDrinks,
      buildEscalation: buildEscalationLinks
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
