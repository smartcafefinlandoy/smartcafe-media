/* ==========================================================================
   Smart Café Finland Oy — Shared Lumi v2.0 Brain, Voice & Recommender
   Single source of truth for /, /app/, and /store/ — 100% in-house vanilla JS.
   ========================================================================== */
(function (root) {
  "use strict";

  var MENU = [
    {"id":"pk","en":"Pink Iced Latte","fi":"Pink Jäälatte","den":"Smooth, berry-inspired pink latte in our signature style.","dfi":"Pehmeä, marjaisa pink latte raikkaassa studio-tyylissä.","price":null,"multi":false},
    {"id":"01","en":"Espresso","fi":"Espresso","den":"Full-bodied espresso with a smooth crema — a classic from the Smart Café Coffee Collection.","dfi":"Täyteläinen espresso ja pehmeä crema – klassikko Smart Café Finland Oy:n omasta kahvivalikoimasta.","price":2.49,"open":1.99,"multi":false},
    {"id":"02","en":"Americano","fi":"Americano","den":"Espresso character, a longer coffee moment. Black, hot or over ice.","dfi":"Espresson luonne, pidempi kahvihetki. Mustana kuumana tai jäillä.","price":2.79,"open":2.29,"multi":true},
    {"id":"03","en":"Café au Lait","fi":"Maitokahvi","den":"A gentle combination of coffee and milk for your everyday break.","dfi":"Kahvin ja maidon lempeä yhdistelmä arjen taukoon.","price":3.19,"open":2.69,"multi":false},
    {"id":"04","en":"Southeast Asian White Coffee","fi":"Kaakkoisaasialainen valkoinen kahvi","den":"A mellow white-coffee flavour profile inspired by Southeast Asian coffee traditions.","dfi":"Valkoisen kahvin pehmeä makumaailma. Kaakkois-Aasian kahviperinteestä inspiroitunut vaihtoehto.","price":3.49,"open":2.99,"multi":false},
    {"id":"05","en":"Americano Latte","fi":"Americano Latte","den":"A mellow meeting of a longer coffee and milk.","dfi":"Pitkän kahvin ja maidon pehmeä kohtaaminen.","price":3.29,"open":2.79,"multi":true},
    {"id":"06","en":"Cappuccino","fi":"Cappuccino","den":"Espresso, milk and airy milk foam in a classic combination.","dfi":"Espressoa, maitoa ja ilmavaa maitovaahtoa klassiseen tapaan.","price":3.29,"open":2.79,"multi":true},
    {"id":"07","en":"Dry Cappuccino","fi":"Kuiva cappuccino","den":"A foam-forward cappuccino with a light, airy texture.","dfi":"Vaahtopainotteinen cappuccino sinulle, joka pidät ilmavasta rakenteesta.","price":3.29,"open":2.79,"multi":false},
    {"id":"08","en":"Wet Cappuccino","fi":"Märkä cappuccino","den":"A milk-forward cappuccino with a smooth, full texture.","dfi":"Maitopainotteinen cappuccino, jonka suutuntuma on pehmeä ja täyteläinen.","price":3.29,"open":2.79,"multi":false},
    {"id":"09","en":"Flat White","fi":"Flat White","den":"Espresso flavour and finely textured milk foam in a balanced cup.","dfi":"Espresson maku ja hienojakoinen maitovaahto tasapainoisessa kupissa.","price":3.49,"open":2.99,"multi":true},
    {"id":"10","en":"Italian Latte","fi":"Italialainen latte","den":"A smooth classic of espresso and milk, also planned over ice.","dfi":"Espresson ja maidon pehmeä klassikko. Myös jäillä suunniteltuun valikoimaan.","price":3.49,"open":2.99,"multi":true},
    {"id":"11","en":"Caramel Latte","fi":"Karamellilatte","den":"A mellow latte with sweet caramel flavour.","dfi":"Latten pehmeyttä ja karamellin makeaa makua.","price":3.69,"open":3.19,"multi":true},
    {"id":"12","en":"Vanilla Latte","fi":"Vaniljalatte","den":"A gentle milk coffee with a rounded vanilla flavour.","dfi":"Maitokahvin lempeys kohtaa vaniljan pyöreän makumaailman.","price":3.69,"open":3.19,"multi":true},
    {"id":"13","en":"Hazelnut Latte","fi":"Hasselpähkinälatte","den":"A soft latte base with a hazelnut flavour note.","dfi":"Latten pehmeä pohja, hasselpähkinäinen makuvivahde.","price":3.69,"open":3.19,"multi":true},
    {"id":"14","en":"Caramel Sea Salt Latte","fi":"Suolakaramellilatte","den":"Sweet caramel and a salty note in a smooth latte.","dfi":"Makean karamellin ja suolaisen vivahteen yhdistelmä pehmeässä lattessa.","price":3.79,"open":3.29,"multi":true},
    {"id":"15","en":"Café Mocha","fi":"Mokkakahvi","den":"A balanced meeting of espresso, milk and cocoa flavour.","dfi":"Espresson, maidon ja kaakaon maun tasapainoinen kohtaaminen.","price":3.79,"open":3.29,"multi":true},
    {"id":"16","en":"Mocaccino","fi":"Mocaccino","den":"A cappuccino-style cocoa coffee with airy milk foam.","dfi":"Cappuccinomainen suklaakahvi ilmavalla maitovaahdolla.","price":3.79,"open":3.29,"multi":false},
    {"id":"17","en":"Caramel Macchiato","fi":"Karamellimacchiato","den":"Layered milk, espresso and caramel flavour — hot or over ice.","dfi":"Kerroksellinen maito, espresso ja karamellin maku – kuumana tai jäillä.","price":3.79,"open":3.29,"multi":true},
    {"id":"18","en":"Vanilla Macchiato","fi":"Vaniljamacchiato","den":"A layered milk coffee with a soft vanilla note.","dfi":"Kerroksellinen maitokahvi vaniljan pehmeällä vivahteella.","price":3.79,"open":3.29,"multi":true},
    {"id":"19","en":"Hazelnut Macchiato","fi":"Hasselpähkinämacchiato","den":"A layered milk coffee with a hazelnut flavour note.","dfi":"Kerroksellinen maitokahvi hasselpähkinäisellä makuvivahteella.","price":3.79,"open":3.29,"multi":false},
    {"id":"20","en":"Green Tea Coffee","fi":"Vihreä tee -kahvi","den":"A fusion of coffee and green tea flavour for curious palates.","dfi":"Kahvin ja vihreän teen maun yhdistelmä uteliaalle makupaletille.","price":3.89,"open":3.39,"multi":true},
    {"id":"21","en":"Matcha Latte","fi":"Matcha Latte","den":"Green-tea matcha and milk in a smooth cup, also over ice.","dfi":"Vihreän teen matcha ja maito pehmeässä kupissa – myös jäillä.","price":3.89,"open":3.39,"multi":true},
    {"id":"22","en":"Strawberry Matcha Latte","fi":"Mansikka-Matcha Latte","den":"Matcha, milk and strawberry flavour — a colourful favourite over ice.","dfi":"Matchaa, maitoa ja mansikan makua – värikäs suosikki erityisesti jäillä.","price":4.19,"open":3.69,"multi":true},
    {"id":"23","en":"Strawberry Latte","fi":"Mansikkalatte","den":"A fruity, milk-based strawberry drink without coffee.","dfi":"Marjainen, maitopohjainen mansikkajuoma ilman kahvia.","price":3.69,"open":3.19,"multi":true},
    {"id":"24","en":"Mango Latte","fi":"Mangolatte","den":"A soft mango-flavoured milk drink — refreshing over ice.","dfi":"Pehmeä mangonmakuinen maitojuoma – raikas vaihtoehto jäillä.","price":3.69,"open":3.19,"multi":true},
    {"id":"25","en":"Coconut Latte","fi":"Kookoslatte","den":"A silky coconut-flavoured latte with a gentle tropical note.","dfi":"Samettinen kookoksenmakuinen latte lempeällä trooppisella vivahteella.","price":3.79,"open":3.29,"multi":true},
    {"id":"26","en":"Hot Chocolate","fi":"Kaakao","den":"Rich, comforting hot cocoa for cosy breaks.","dfi":"Täyteläinen, lämmittävä kaakao rauhallisiin taukoihin.","price":3.29,"open":2.79,"multi":false},
    {"id":"27","en":"Iced Chocolate","fi":"Jääkaakao","den":"Chilled cocoa over ice for warm days.","dfi":"Viileä kaakao jäillä lämpimiin päiviin.","price":3.49,"open":2.99,"multi":true},
    {"id":"28","en":"Vanilla Hot Chocolate","fi":"Vaniljakaakao","den":"Rich hot chocolate rounded with a soft vanilla note.","dfi":"Täyteläinen kaakao pehmeällä vaniljan vivahteella.","price":3.59,"open":3.09,"multi":false},
    {"id":"29","en":"Caramel Sea Salt Chocolate","fi":"Suolakaramellikaakao","den":"Rich cocoa with sweet caramel and a touch of sea salt.","dfi":"Täyteläinen kaakao, makea karamelli ja ripaus merisuolaa.","price":3.69,"open":3.19,"multi":false},
    {"id":"30","en":"Chai Latte","fi":"Chai Latte","den":"Spiced tea and silky milk in a warming cup.","dfi":"Mausteinen tee ja samettinen maito lämmittävässä kupissa.","price":3.69,"open":3.19,"multi":true}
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
    "23":{"s":"sweet","c":"free","oat":true,"caffFree":true},
    "24":{"s":"sweet","c":"free","oat":true,"caffFree":true},
    "25":{"s":"light","c":"mid","oat":true},
    "26":{"s":"sweet","c":"free","oat":true,"caffFree":true},
    "27":{"s":"sweet","c":"free","oat":true,"caffFree":true},
    "28":{"s":"sweet","c":"free","oat":true,"caffFree":true},
    "29":{"s":"sweet","c":"free","oat":true,"caffFree":true},
    "30":{"s":"light","c":"low","oat":true}
  };

  var BAGS = [
    {
      id: "metallic-duo-250",
      en: "Metallic Duo Edition · 250 g",
      fi: "Metallic Duo Edition · 250 g",
      den: "Signature matte-black 100% Arabica pouch — balanced medium roast for everyday filter or espresso.",
      dfi: "Mattamusta 100 % Arabica -nimikkopussi — tasapainoinen keskipaahto arjen suodatin- tai espressohetkiin.",
      weight: "250 g",
      tag: "daily"
    },
    {
      id: "nordic-turquoise-250",
      en: "Nordic Turquoise · 250 g",
      fi: "Nordic Turquoise · 250 g",
      den: "Crisp, clean Nordic-style 100% Arabica in a matte-black Turquoise Lumi pouch.",
      dfi: "Raikas, puhdas pohjoismainen 100 % Arabica mattamustassa Turquoise Lumi -pussissa.",
      weight: "250 g",
      tag: "bright"
    },
    {
      id: "sakura-pink-250",
      en: "Sakura Pink · 250 g",
      fi: "Sakura Pink · 250 g",
      den: "Smooth, rounded 100% Arabica with gentle sweetness in a matte-black Sakura Pink Lumi pouch.",
      dfi: "Pehmeä, pyöreä 100 % Arabica hienovaraisella makeudella mattamustassa Sakura Pink Lumi -pussissa.",
      weight: "250 g",
      tag: "smooth"
    },
    {
      id: "lumi-duo-reserve-500",
      en: "Lumi Duo Reserve · 500 g",
      fi: "Lumi Duo Reserve · 500 g",
      den: "Double-size 500 g matte-black pouch for households and daily coffee lovers.",
      dfi: "Isompi 500 g mattamusta pussi koteihin ja päivittäiseen kahvinautintoon.",
      weight: "500 g",
      tag: "home500"
    },
    {
      id: "office-blend-1kg",
      en: "Office Blend · 1 kg",
      fi: "Office Blend · 1 kg",
      den: "1 kg matte-black 100% Arabica pouch built for offices, studios and teams.",
      dfi: "1 kg mattamusta 100 % Arabica -pussi toimistoihin, studioihin ja tiimeille.",
      weight: "1 kg",
      tag: "office"
    },
    {
      id: "nordic-trio-box",
      en: "Nordic Trio Discovery Box · 3 × 250 g",
      fi: "Nordic Trio Discovery Box · 3 × 250 g",
      den: "Try all three 250 g matte-black editions together — ideal for tasting or gifting.",
      dfi: "Kokeile kaikkia kolmea 250 g mattamustaa versiota yhdessä — täydellinen maisteluun tai lahjaksi.",
      weight: "3 × 250 g",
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
          ? "Suomessa ja Pohjoismaissa yhtenäinen maksutapavalikoimamme kattaa Paytrailin (suomalaiset verkkopankit, MobilePay, Apple Pay, Visa ja Mastercard) sekä lähimaksun pisteillämme (Apple Pay, MobilePay ja lähimaksukortit). Maailmanlaajuisesti tuemme Stripea (kansainväliset Visa- ja Mastercard-kortit, Apple Pay ja Google Pay) sekä PayPal Businessia. Verkkomaksun aktivointi on vielä kesken — siihen asti ennakkotilausvaraukset ovat maksuttomia ja sitoumuksettomia."
          : "In Finland and the Nordics, our unified payment setup covers Paytrail (Finnish online banks, MobilePay, Apple Pay, Visa and Mastercard) plus walk-up contactless with Apple Pay, MobilePay and contactless cards at our kiosks. Worldwide, we support Stripe (global Visa, Mastercard, Apple Pay and Google Pay) and PayPal Business. Online checkout activation is pending — until live payments open, pre-order reservations are free and without obligation."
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
  var BLOCK_VOICE = /(child|kid|kids|baby|toddler|cartoon|chipmunk|novelty|whisper|bells|boing|bubbles|cellos|deranged|good news|bad news|hysterical|organ|trinoids|zarvox|albert|bahh|fred|junior|kathy|princess|ralph|superstar|wobble|eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley|jester)/i;
  var FEMALE_HINT = /(samantha|victoria|karen|moira|tessa|serena|kate|allison|ava|zoe|susan|aria|jenny|sara|emma|olivia|nora|satu|heidi|sanna|helena|sofia|female|woman|google uk english female|google us english)/i;
  var MALE_HINT = /(daniel|alex|arthur|oliver|aaron|tom|gordon|lee|rishi|guy|davis|ryan|matthew|andrew|christopher|mikko|harri|onni|male|man|google uk english male)/i;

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

  function hasSpeechSynthesis() {
    try {
      return !!(root.speechSynthesis && typeof root.SpeechSynthesisUtterance === "function");
    } catch (e) {
      return false;
    }
  }

  function getVoices() {
    try {
      return hasSpeechSynthesis() ? (root.speechSynthesis.getVoices() || []) : [];
    } catch (e) {
      return [];
    }
  }

  function pickAdultVoice(lang, side) {
    var voices = getVoices();
    var code = lang === "fi" ? "fi" : "en";
    var clean = voices.filter(function (v) {
      var n = (v.name || "") + " " + (v.voiceURI || "");
      return !BLOCK_VOICE.test(n);
    });
    var pool = clean.filter(function (v) {
      return (v.lang || "").toLowerCase().replace("_", "-").indexOf(code) === 0;
    });
    if (!pool.length) pool = clean;
    if (!pool.length) return null;
    var isPink = side === "pink";
    var want = isPink ? FEMALE_HINT : MALE_HINT;
    var avoid = isPink ? MALE_HINT : FEMALE_HINT;
    for (var i = 0; i < pool.length; i++) {
      if (want.test(pool[i].name || "")) return pool[i];
    }
    for (var j = 0; j < pool.length; j++) {
      if (!avoid.test(pool[j].name || "")) return pool[j];
    }
    return pool[0];
  }


  /* Neural voice clips: pre-rendered natural adult voices served same-origin from /audio/lumi/. */
  var NEURAL_CLIPS = {"1oksqresfaw":"intro","1aqwbz7e9j2":"intro","1tqvyybw4mf":"fallback","a7l28woni0":"milk","rnrsg11zoi":"support","75m43dbqg9":"order","167x024xh7d":"refund","2cgfnw6ndkl":"events","1m9pufj2ed6":"events","1uo7czm5wd9":"recommend","14prxkotn9u":"recommend","x5dh0zt0pu":"payments","1ujs1w1vfru":"payments","1mi5mdeubhj":"boxes","r10njp3r1a":"boxes","zw399cdl83":"cups","1v3zuke48ux":"fallback","s6w0fdf9kw":"ingredients-01","14en8yixh2l":"ingredients-01","2fjivsyjvxs":"store","2cmpm5vh1ac":"store","1e1lom5xqhe":"brew","wnmfaexcnr":"brew","ucpwya8vaq":"b2b","101aqi6sdig":"b2b-02","bbm80tdo0z":"b2b","1l2ygl0k9wm":"shipping","17bbbvv0f4k":"shipping","23mdefif33d":"identity","249oc1kdckm":"location","imcl2f8coj":"location","ocjux4u9vy":"greeting","1yetvksero6":"greeting","tovp08jubx":"thanks","z7jgg5zdis":"thanks","288eml9fa0z":"drinks-01","2gl4e5s4b29":"drinks-01","251zv69wmuy":"drinks-02","1815xl6dn4b":"drinks-03","25cdkkixhh6":"drinks-04","2a4mygolcj8":"drinks-05","1f1ipptko26":"drinks-02","1hqfsj4ec25":"drinks-06","1cygzvi3k4z":"drinks-07","1spmddpmkrb":"drinks-08","2aqwsr9u3w5":"drinks-09","ya1glve5y6":"drinks-03","x9yd3pxws8":"drinks-10","28qa3h6ey3i":"drinks-11","yi8ddlzg4c":"drinks-12","19f7do2ol2e":"drinks-04","2a5hprz8bmo":"drinks-13","188ev9szo3a":"drinks-05","1gypatcddcy":"drinks-14","1sjeo6hgrj7":"drinks-06","1kbt50vw5p4":"drinks-15","qkdhi4gcn5":"drinks-16","1gbqxadhbc7":"drinks-17","26a9ampca3n":"drinks-18","1vo3rkjn99j":"drinks-19","10k6bo0vk83":"drinks-20","1dmyfjf0gnm":"drinks-21","nc4uxatf9a":"drinks-07","481phlnnq7":"drinks-22","1yep71u1c28":"drinks-08","21boli7maom":"drinks-23","u62tyxx1pl":"drinks-24","p3pnjbgj52":"drinks-25","24oqmijromv":"drinks-09","1490f5mksd1":"drinks-26","1vt0xxdfoao":"drinks-27","ykvna4pkk":"drinks-28","rbzdo0a7nb":"drinks-29","1dwobc2kf0h":"drinks-10","1xr0zba8hs8":"drinks-30","1jjegfjp0qx":"drinks-31","25qdijk0965":"drinks-32","uulfxce5jq":"drinks-33","a0ynap5fur":"drinks-34","1hqbuwtpgks":"drinks-11","24g05ecuizx":"drinks-12","1mu7orqafrk":"milk","154nmcbb74d":"drinks-13","130l0g0r6rl":"drinks-14","1ob2u8qp9u0":"drinks-15","1ehmrlb0xrv":"drinks-16","1zl5zfex7iy":"drinks-17","vm0tnuc3kq":"drinks-18","2bnc9575m62":"drinks-19","1zwxx8teu1m":"drinks-20","v7gnwxpjta":"drinks-21","icfnsj30x9":"drinks-22","85b7vleee6":"drinks-23","nw28xy8jmy":"drinks-24","2bxpoha50o6":"drinks-25","1f46emzo0ts":"drinks-26","9w2z6yetl":"drinks-27","12cggcuxr17":"drinks-28","1eiu67ib3vv":"drinks-29","1osoamy17x4":"drinks-30","1ja4atl4zb4":"drinks-35","joxbd8ke4o":"drinks-31","ye04ep4hac":"drinks-36","1e0jmhalpni":"drinks-32","bhcftjfp2k":"drinks-37","vsx0aoer06":"drinks-33","ha2tvtmimx":"drinks-38","i6p5kddpm4":"drinks-34","20quxmpnfe9":"drinks-39","266igc020ih":"drinks-40","b851i5r7yc":"drinks-35","289o6qsquh":"drinks-41","1moyx87o5ag":"drinks-36","1b19d3c6hj0":"drinks-42","21mili8ci64":"drinks-37","yayk5wuffs":"drinks-43","1v37x5gbl9w":"drinks-38","hsd57yhzzi":"drinks-44","c402a3srvd":"drinks-39","1hwyz3b1iam":"drinks-45","2d8fjn0v5x0":"drinks-40","1qyhx0l0dag":"drinks-46","20cbpwf5jt6":"drinks-41","28i8b60phzh":"drinks-47","233rmzsut5c":"drinks-42","2bct58l0myk":"drinks-48","w8f9jttzl3":"drinks-43","1pz3tbiiivt":"drinks-49","1jrjdy76mpr":"drinks-44","9or19jhmc8":"drinks-50","158el4zkqhz":"drinks-45","1g5cy8dfytv":"drinks-51","1a71kvtfgo0":"drinks-46","23robz932pf":"drinks-52","2e7h0y4s63k":"drinks-47","cxymp2tybr":"drinks-53","2c3voc9v2b0":"drinks-48","t7128hppwy":"drinks-54","3d7w5a2t69":"drinks-49","116m39apeio":"drinks-55","278gzdw3a85":"drinks-50","261rkz9v05n":"drinks-56","1ob1ukuu70n":"drinks-51","1mgqgpe4nzh":"drinks-57","1o29wkt1swm":"drinks-52","106gs7ev9j5":"drinks-58","1wjh5xneh4s":"drinks-53","paiilri34u":"drinks-59","qrp06opx1r":"drinks-54","1znab4z14h8":"drinks-60","10llseklwsn":"drinks-55","251yj9kfnh5":"drinks-61","18zs5mng8d8":"drinks-56","1sc781zn6p":"drinks-62","2d13mmpu04h":"drinks-57","wc5ul5w69v":"drinks-63","12xyq1qb2e4":"drinks-58","1g91p15kh70":"drinks-64","7oofu6n32d":"drinks-59","nztrux2m12":"drinks-65","yogxjhn6ui":"drinks-60","e47p2uzem8":"drinks-66","257mab872zb":"drinks-67","1rhcctawx6o":"drinks-68","4y4w6riccq":"drinks-69","1ix84tadxpu":"drinks-70","19c0wzptrrl":"drinks-71","11kc8o4ox8p":"drinks-72","1ivgbdofx4k":"drinks-73","8g8qyp7es3":"drinks-74","znwkrklk8w":"drinks-75","2974my6ut0z":"drinks-76","21aa6bj7vem":"drinks-77","1ltyplywo9z":"drinks-78","1g1fsfyw4rt":"drinks-79","libsf64ehi":"drinks-80","26wl42kf850":"drinks-61","ws7b6dup7t":"drinks-81","13vxfce735s":"drinks-82","honiklmlbv":"drinks-62","24giexu8rru":"drinks-83","99b68pqi02":"drinks-84","nwg1703lk7":"drinks-63","12unmip2hbf":"drinks-85","27jf18h38b4":"drinks-64","1n2lofo8ub6":"drinks-86","1cbm0kzwpar":"drinks-65","25l3o3clbcu":"drinks-87","24nj25sktst":"drinks-88","1xeo7znq29e":"drinks-89","lfekts8meg":"drinks-90","14y9ro7ibag":"drinks-66","2esht0tmd8b":"drinks-91","1v36z1vcp4p":"drinks-67","1uxhkox27v9":"drinks-92","1pekv7rj5q0":"drinks-93","18nwn4xq02i":"drinks-94","24c1g98z6i":"drinks-68","i872kdeoxo":"drinks-95","1dtswhlwpgh":"drinks-96","20jakjugzo3":"drinks-69","1w6ieanilga":"drinks-97","jbac1oi2b6":"drinks-98","24n8kkgr21c":"drinks-99","in7cnw1edp":"drinks-70","65ybtozie5":"drinks-100","nm8qndilfz":"drinks-101","15tvy5peo8w":"drinks-71","20xrdn2fyei":"drinks-72","2cq8wof3rz7":"drinks-73","akvb5uxrwh":"drinks-74","1wh3d7o15zc":"drinks-102","wnmncgpzj1":"drinks-75","ct50fcd75x":"drinks-76","45meqvnlh2":"drinks-77","2ee8eoadmg1":"drinks-78","1dzyurxp8j1":"drinks-79","ftxxe1123i":"drinks-103","14q5fbw36g3":"drinks-80","wtlqqe24gi":"drinks-104","1c6zp98zoo8":"drinks-105","ggzwucf8u3":"drinks-81","z835xe1v01":"drinks-106","13vfz9f6ppf":"drinks-107","1zgxt5agb7n":"drinks-82","qo3t27pgp8":"drinks-108","1lh1d3ep9kj":"drinks-83","1cspkqpfbrk":"drinks-109","ain6b52rgs":"drinks-110","ny9pcq0el3":"drinks-111","1oq5fa70yts":"drinks-112","l3faxwrgjb":"drinks-84","ejoj75ptp4":"drinks-113","hmki9bqozb":"drinks-85","26qsluropu1":"drinks-114","2t6gc9hq6k":"drinks-115","269l8mllx28":"drinks-116","1eoq04xli4o":"drinks-86","145b2m5ymy8":"drinks-117","2f6uscip6xs":"drinks-118","1dqtpkyboad":"drinks-119","s170bswe04":"drinks-87","v4bxya2xjz":"drinks-120","zcbr7dpgiz":"drinks-121","1kdv9y066nj":"drinks-88","131l1lky9m8":"drinks-89","fqms1r1wi6":"drinks-90","2exe2xbpbrw":"drinks-91","1tbjezotpc5":"drinks-92","tpnmmhjutp":"drinks-93","6rqlp611g0":"drinks-94","1g50d8pqgie":"drinks-95","1jso2v5mdx5":"drinks-96","usj6a2m0q5":"drinks-97","k7mpon04xt":"drinks-98","1b7iysp2v1j":"drinks-99","tkwclvmg9x":"drinks-100","sso3dzxtwl":"drinks-122","wobj9am68h":"drinks-101","1ztlvwsv0jk":"drinks-123","1b9bf4c8c2c":"drinks-124","3q2fz3iwjs":"drinks-102","ze8ykr3nrk":"drinks-125","1kgfy3yxshm":"drinks-126","1afncdc7s0y":"drinks-103","19hbkzk0l7p":"drinks-127","1sf2alz1isf":"drinks-128","23899napc4q":"drinks-104","1sxy8sto7gw":"drinks-129","e2ugu2j4aj":"drinks-105","23ze22vxztd":"drinks-130","2u0gjdhmmh":"drinks-131","29eybbzvv5u":"drinks-132","x8g2k30a5k":"drinks-133","18cq8oysp50":"drinks-134","29addaii35h":"drinks-135","pyltb1nyyq":"drinks-106","9png1u6mp0":"drinks-136","kuricnys3u":"drinks-107","sy6ey59lx6":"drinks-137","24xhlajapn1":"drinks-138","t8r5gmpds5":"drinks-139","1zxperkllj8":"drinks-108","2fh5wry8jtb":"drinks-140","jzfqclf2hl":"drinks-141","7h9kirpajy":"drinks-142","11ji1konztd":"drinks-109","21ft344tzf5":"drinks-143","1cbj60x1tqe":"drinks-144","1ur9if72b20":"drinks-145","1fvpnleira7":"drinks-110","14fv4pchhvz":"drinks-111","gnwnuem5n1":"drinks-112","1577v9yyd4p":"drinks-113","19fnwgo0828":"drinks-114","5ckw1udgh0":"drinks-115","zuteowt9ms":"drinks-116","f39wd3sa0e":"drinks-117","19kye4xf73z":"drinks-118","1lyx3cpguip":"drinks-119","j90aypn9yw":"drinks-120","1g3ejy5fj8h":"drinks-121","26oh0ycvmd6":"drinks-146","26ngis73p6y":"drinks-122","mca87u50uh":"drinks-147","fc68ct133e":"drinks-148","1oo8qze0j40":"drinks-123","ei08xcxai1":"drinks-149","j6rbpif0r1":"drinks-150","26v0f8tpvso":"drinks-124","1hw7kovrohs":"drinks-151","1fh0k5h23o9":"drinks-152","1h4z9wftavv":"drinks-125","1xppmv3wzee":"drinks-153","1j326xr1pcr":"drinks-126","3uubqtl58y":"drinks-154","k34bpe3jn8":"drinks-155","1c54zpte3fv":"drinks-127","1qsc59w8a76":"drinks-128","224n2xfqt0o":"drinks-129","10qpcjexwap":"drinks-156","1vkprfdgoq6":"drinks-130","m5fop33wtv":"drinks-131","23b57izd0lr":"drinks-157","1qav6ft1nk5":"drinks-132","1n2awsqmp1j":"drinks-158","1dry8jrfcgc":"drinks-159","1mfu6h9qr0y":"drinks-133","1d66f2k0uo7":"drinks-160","1gljiymlvsk":"drinks-161","2fyz3wdpjos":"drinks-134","m9lgltdoav":"drinks-162","10kqmernri6":"drinks-163","1zyvyqubipl":"drinks-164","b8h0jrfe24":"drinks-135","1c0en7fa52a":"drinks-165","i7n4z0nyhj":"drinks-136","1ye9a2lrdsr":"drinks-166","1db4qr723y9":"drinks-167","21zaucbc0sg":"drinks-137","1s4pqnfqpv0":"drinks-168","1na0xghmsbh":"drinks-138","yonzfp64o4":"drinks-139","mfvbknrjvw":"drinks-140","29r0389tx6o":"drinks-141","kmmdqd9kdc":"drinks-142","uq024ogxmy":"drinks-143","gsimz8n59b":"drinks-144","dd302toi4k":"drinks-145","hip1m9myuj":"drinks-169","w58wrn7o8y":"drinks-146","9ik7txb3q1":"drinks-170","1fgyngkv51o":"drinks-171","1bq2g4aob9r":"drinks-147","6qvumx9fvb":"drinks-172","7dwuryzcyb":"drinks-148","10vvqybvk72":"drinks-173","z26psw8sau":"drinks-149","21zoh4un7p6":"drinks-174","1bn7ppz6naq":"drinks-150","ea1uogcq62":"drinks-175","i5icayr1qi":"drinks-151","jf45ia4uf2":"drinks-176","ljru27skni":"drinks-152","1qii1r9g2cn":"drinks-177","uk129297oi":"drinks-153","26ncvwaku2v":"drinks-178","1wg254w11lt":"drinks-154","ks2lkyf2l0":"drinks-179","23t0vtyuo60":"drinks-155","dvjcneb3w8":"drinks-180","qmsyizuqtb":"drinks-156","hxwkmr3xhh":"drinks-181","xbtwr8rx1t":"drinks-157","2dfe10xet41":"drinks-182","16qebw02yl4":"drinks-158","3k4mejdo5z":"drinks-183","24n70me6j69":"drinks-159","1i7h9mue6vw":"drinks-184","t6b6hawkc":"drinks-160","16suvyiv5qd":"drinks-185","1yyh7h0swgk":"drinks-161","2ajz0a8kxr7":"drinks-186","n159hmhhse":"drinks-162","nxl1duw520":"drinks-187","1y6hvc3gidx":"drinks-163","fz2g11pqkx":"drinks-188","2d2hnmrwjl8":"drinks-164","k6n4ug32at":"drinks-189","1fptweedvfs":"drinks-165","1end1lj2fls":"drinks-190","1dtvo87sjyz":"drinks-166","v6pmr2tcnw":"drinks-191","qd06dhhfb7":"drinks-167","2eb7o6ybxi5":"drinks-192","tovl401wlr":"drinks-193","2fpeinttpm7":"drinks-168","2b6pqn0m4qz":"drinks-194","nrjenpk6uc":"drinks-169","4x9rw90ev7":"drinks-195","25978x570yc":"drinks-170","bivi0il6mm":"drinks-171","1b89en3dypk":"drinks-196","1jc8ioa3xtm":"drinks-172","n8snhkkrsw":"drinks-197","if7jx4qznb":"drinks-173","261xstlpcg6":"drinks-174","20178q1axqh":"drinks-175","29fn1ud26lf":"drinks-198","17v71w33l8v":"drinks-176","ban90vcii8":"drinks-199","2881uhh6ofa":"drinks-200","s5lo82k2ra":"drinks-201","kb3mjj0wnt":"drinks-202","cra0rt40k0":"drinks-177","10a4iwoaedu":"drinks-203","1dyk21yove8":"drinks-204","i29wa9i6ej":"drinks-178","295a6o6znta":"drinks-205","1x4arg026vj":"drinks-179","1wm8kcxutnw":"drinks-206","13bmyey3od9":"drinks-180","86ajn2f3fn":"drinks-181","9c4un0vimq":"drinks-207","2gmbksfsycv":"drinks-182","l8f4y3fz71":"drinks-208","cadsj532qn":"drinks-183","1n6t7kaxami":"drinks-209","1lnlalb0po3":"drinks-184","582goehlob":"drinks-210","1f2wuh4os45":"drinks-185","2e2xf71r37i":"drinks-211","c535xvk29v":"drinks-186","1ybhxcb1g7l":"drinks-187","rtce599eh0":"drinks-188","1q0l9mfd5bv":"drinks-212","ncbh0b0bj2":"drinks-189","u4ggte5qjw":"drinks-213","pm03jtf4dl":"drinks-190","1aublyjqduy":"drinks-214","c4wfm9ax0e":"drinks-215","1di86tjug3t":"drinks-191","2xm6kquuww":"drinks-216","ro0as7kosk":"drinks-192","wsfflp9iqn":"drinks-217","nbnjpdgyxy":"drinks-193","zhuuqn07vj":"drinks-194","twr81l4715":"drinks-218","5i92y7q1zz":"drinks-195","4cl46in0he":"drinks-219","10p6zkx83y2":"drinks-196","2ekub9acy3v":"drinks-220","sr5y5ihc6m":"drinks-197","18l0fbo5gwd":"drinks-221","1fwdpauo9c0":"drinks-198","1c3ntz46zi9":"drinks-222","1r3kk8rbf88":"drinks-199","1z2qgg4jbdq":"drinks-200","ql8mbsrdr9":"drinks-201","1oofyycaxw":"drinks-223","1e5kj8dmrn9":"drinks-202","1py83rrpqun":"drinks-224","16mkgovkfrb":"drinks-225","km3std544d":"drinks-203","ze7zkmeypn":"drinks-226","1wwq2jkyr67":"drinks-227","r0jvxz1j5m":"drinks-204","2a9q6fotl23":"drinks-228","4yhc8bbcbi":"drinks-205","2c6iy1wcpqk":"drinks-229","2109ehu82sl":"drinks-206","2c5nhmwp5vw":"drinks-230","1m6dskqn6zt":"drinks-231","2adjkx1lehw":"drinks-232","2d0bjmjkx7n":"drinks-233","una2htz413":"drinks-234","1avumr12iap":"drinks-235","1ykkmqsvqpz":"drinks-236","1ds27t3fj15":"drinks-207","287ehh78sv":"drinks-237","qow9fdbvg2":"drinks-208","bpf36tw5rx":"drinks-238","18qd924t0rk":"drinks-239","2c31vkdfnyd":"drinks-209","jndz4l93vi":"drinks-240","1rw6m5zr83v":"drinks-241","v9vky91c4w":"drinks-242","6g1txqaj6x":"drinks-243","pduppetm63":"drinks-210","rpfjk9q9qn":"drinks-211","v88r5g7kyx":"drinks-212","tl4s5lrnzb":"drinks-213","292w9jgzwsa":"drinks-214","w08rbe1sy3":"drinks-215","1avqhz066q5":"drinks-216","181vx12nx2q":"drinks-217","2b608bhjr17":"drinks-218","1soqjlbod9u":"drinks-219","dotuipgs1e":"drinks-220","74nfdw07oo":"drinks-244","2apt2lh24lh":"drinks-245","13864ubdyn2":"drinks-246","258j8g9wa59":"drinks-247","kxc1cluha9":"drinks-248","rbvo10o0au":"drinks-249","1ragp1qbo19":"drinks-221","khu0b6oe23":"drinks-250","90bkmled4p":"drinks-251","11hzd2geqch":"drinks-222","21y7xxdrtr4":"drinks-252","17m7nrprrbv":"drinks-223","ifqnqm07bd":"drinks-253","19s5jhykwdr":"drinks-254","u9globh6sq":"drinks-224","okct9zt1p0":"drinks-255","2c2cpe7n1hs":"drinks-225","532qd0jn99":"drinks-256","2g5ue9bsz7v":"drinks-257","1mk9cwujyqx":"drinks-258","1guzsxa3ks6":"drinks-226","aohoe1sk4u":"drinks-227","1ah00ni7ki1":"drinks-228","klela1vwia":"drinks-229","k01i296s19":"drinks-230","1ihnnts9f30":"drinks-259","1wyzlghsy17":"drinks-260","20534ybz0dm":"drinks-231","14v5bqqye4s":"drinks-261","27fo5m6pvr0":"drinks-262","i5ngas7omy":"drinks-232","1xu9b3rnymb":"drinks-263","zh9adj21e6":"drinks-233","1crwoworp2s":"drinks-264","baevo969qc":"drinks-265","1bkjs8qyraz":"drinks-266","232fwj9ltsq":"drinks-267","24tc5j6c65m":"drinks-234","1bmp55hiyxl":"drinks-268","qi4o66j11l":"drinks-235","4mxyqsy3vm":"drinks-269","1dfwyjhc8u6":"drinks-270","257y1yvqsq4":"drinks-236","pwift90lxn":"drinks-271","y9mjl4e75e":"drinks-272","1awmf14f8nf":"drinks-237","1uj8lk4tb2w":"drinks-238","lxpedrb9bl":"drinks-239","1in176mj4ng":"drinks-240","6qwk4goap4":"drinks-241","2517zybh2ob":"drinks-242","tfelgk5y0j":"drinks-243","kg0big03z1":"drinks-244","6c3xjdorvu":"drinks-245","171j1hfq6y2":"drinks-246","21b7df2glut":"drinks-273","1b2ozeglko5":"drinks-274","20p4clgts1o":"drinks-247","huvku1tvaf":"drinks-275","pymj1txns8":"drinks-276","1zjw1eyfce3":"drinks-248","12djydjhxac":"drinks-277","27dugg2nb1e":"drinks-249","x2nk2svbll":"drinks-278","1w608k42q1m":"drinks-279","29f397khp8l":"drinks-280","2ee1up8003f":"drinks-281","1756rdsb92a":"drinks-250","1avsxgsb60b":"drinks-282","1quizhlvcui":"drinks-251","o9prqov7u4":"drinks-283","2amkv3qzgsx":"drinks-284","cqag738c9r":"drinks-252","22w6adckfvw":"drinks-285","1u8bn0o4p63":"drinks-286","1i1z4jhvadk":"drinks-253","2fnb5teutul":"drinks-254","1nruu257mie":"drinks-255","1x1fzqw27q0":"drinks-256","1o8cxfgr6j6":"drinks-257","zvu2qcgpsn":"drinks-258","r7i8yk2vv9":"drinks-259","l3f1no57de":"drinks-260","1n6r04j8fdg":"drinks-287","1ght3zlvjff":"drinks-288","2dxh7urva3v":"drinks-261","q9ghd16mnc":"drinks-289","14b9vueaumi":"drinks-262","1tsdv8imufq":"drinks-290","zu4bt53t6v":"drinks-263","254t68jhavw":"drinks-291","8p1ghjzsc5":"drinks-264","uzc7q8jupu":"drinks-265","1ucldl9f43c":"drinks-292","2a40h9txatz":"drinks-266","58zttbyxdg":"drinks-293","7l4c8gnuss":"drinks-267","2gid7i6wjyd":"drinks-294","1qbkdrlbpsg":"drinks-268","gwj7exr0c1":"drinks-295","y7880a3vo1":"drinks-269","1tfe7c2subv":"drinks-296","1bk64uskttp":"drinks-270","o66seazaz1":"drinks-271","d5xrztdcqg":"drinks-272","24yz08z8nbz":"drinks-297","2bazkr8yc3t":"drinks-273","k8p8sg68xi":"drinks-298","2d5niljo7hc":"drinks-274","izccrrbhtx":"drinks-299","18z3fru311w":"drinks-300","2f5kgvtfuhq":"drinks-275","vihysw1a6d":"drinks-301","1k768i8s4ie":"drinks-276","1vcup509mva":"drinks-277","zrifuil2cb":"drinks-278","2apm8sqlvrz":"drinks-279","265d44qaye5":"drinks-302","jfzpcjh85y":"drinks-280","mmm3rrtqj":"drinks-303","2262tm2nd60":"drinks-281","gawxeomy2q":"drinks-304","25w77yxy2ru":"drinks-305","wmfy41ccq3":"drinks-282","vqn3k83mco":"drinks-306","1cuxnz4izkg":"drinks-283","99r9n3uybq":"drinks-307","8efpwr2ura":"drinks-284","1hena640qa0":"drinks-308","2znvo1q0e8":"drinks-285","sfcbh3lc5v":"drinks-309","263yjyw3cxj":"drinks-286","s0vgbkv0bx":"drinks-310","2gmql2ek4rf":"drinks-287","8dheh8n94":"drinks-311","28qnp0gpjrt":"drinks-288","jl3h8tec5s":"drinks-312","2chvo910s3s":"drinks-289","130c3dc8knq":"drinks-313","1rmizjb3srq":"drinks-290","29kz4c8f5g8":"drinks-314","lj5bqdhqp5":"drinks-291","1ha4ispq9mg":"drinks-315","1xjr8npu74s":"drinks-292","1zvdpbtiu78":"drinks-316","1eorg8fu69r":"drinks-293","107q9s4upby":"drinks-317","vqh9nl4kmg":"drinks-294","22ob3a2nc5f":"drinks-318","73rbn3lva9":"drinks-295","1j6u14k4ft0":"drinks-319","2iavtl9k9o":"drinks-296","1i4gvigfxia":"drinks-320","7fem30i35x":"drinks-297","167h0w8iu25":"drinks-321","2coi0pqufzt":"drinks-298","1e5qkxuj8gd":"drinks-322","12eg24bw5f6":"drinks-299","2a2wufntqc0":"drinks-300","cvloab0c9t":"drinks-323","is4ferns7e":"drinks-301","1qs1o468jsh":"drinks-324","20kkuegzxzq":"drinks-302","xnzs5ifia5":"drinks-325","1atgl31u2vj":"drinks-303","1vpoqo65pho":"drinks-304","1lyso3j15do":"drinks-326","22pmjqqbgco":"drinks-327","23hs1c8mp0x":"drinks-305","27mvzf8xlv0":"drinks-328","70fj3gwldb":"drinks-306","15jwdyjvwry":"drinks-329","2c1442fvgai":"drinks-307","h9sq7n9dgp":"drinks-330","14f5iknm55g":"drinks-308","ukdhdq8lfs":"drinks-331","1kzsl3vpgt5":"drinks-309","28v9hdoldmv":"drinks-332","yovlt23nei":"drinks-310","yjyox2uz3p":"drinks-333","k2ccod79bl":"drinks-311","y1n50fk6rv":"drinks-334","10rt90j1ktf":"drinks-312","1xf40nqh7rd":"drinks-335","1jhpy999ags":"drinks-313","1ldxiq2hzhi":"drinks-336","1xv9wr4mbjd":"drinks-314","mdqwdsljf7":"drinks-337","1p1jurc61hw":"drinks-315","29y9zyej056":"drinks-338","2gcqsocy35x":"drinks-316","xir7meryre":"drinks-339","gd8zdflsab":"drinks-317","1qykrbo2e7m":"drinks-340","1yn3weenbyu":"drinks-318","1q1b2gdh7ir":"drinks-341","5z7wmeck7y":"drinks-319","dompvpw9ot":"drinks-342","2gd0xihj4cg":"drinks-320","2vxwdllflz":"drinks-343","1hvt1b537w4":"drinks-321","b9lzljtnxo":"ingredients-02","ppf09mp1ay":"ingredients-02","1axkz87kwl8":"ingredients-03","hf0pcgzmjt":"ingredients-03","27fdn1vwzx3":"ingredients-04","13o2kj21l4w":"ingredients-04","1zvetwp15gs":"ingredients-05","2944pwhmcci":"ingredients-06","1q3924k4wrr":"ingredients-05","zybztzwlhm":"ingredients-07","26ae8aecfhp":"ingredients-06","23ygh9g1uo5":"ingredients-08","1wv09wlrng8":"ingredients-07","21tx5z8ifey":"ingredients-09","12ehar2n2wl":"ingredients-08","1vp7kutzdcb":"ingredients-10","21xaxv84r77":"ingredients-09","lnvw1excfj":"ingredients-11","2b0b4d59iss":"ingredients-10","6um93jm48j":"ingredients-12","mmk0qs96rp":"ingredients-11","1tq9n4fnw4c":"ingredients-13","nb76g07ibi":"ingredients-12","21ruglozxe5":"ingredients-14","15wwlywra6h":"ingredients-13","1ur2acttr8n":"ingredients-15","24fa1yatvk8":"ingredients-14","987wllbcc5":"ingredients-16","2fnrfg6jxn0":"ingredients-15","3o381id1bl":"ingredients-17","78jr2pa3wi":"ingredients-16","7zmdbc5r36":"ingredients-18","21opm7kn8yl":"ingredients-17","169e9lkuhni":"ingredients-19","22ejtd5898e":"ingredients-18","16zbo0w6vwr":"ingredients-20","3evrohl10q":"ingredients-19","d9hzz3tx2d":"ingredients-21","ngibqffigs":"ingredients-20","soidhuqpx4":"ingredients-22","1m6b29glmm2":"ingredients-21","bqqya94itx":"ingredients-23","lc64k2njly":"ingredients-22","26mincyvkpj":"ingredients-24","1j64cy6sboe":"ingredients-23","glkvx5nkem":"ingredients-25","1ysoc6t42eo":"ingredients-24","1h6pmg92r4t":"ingredients-26","dcqd050q5e":"ingredients-25","cqrk30ypro":"ingredients-27","4djkjg5ueb":"ingredients-26","2cnyzrbmv3v":"ingredients-28","1vhbq7a1l7a":"ingredients-27","vlvzzgzi2t":"ingredients-29","itgya3ei3m":"ingredients-28","gi7xdodqzw":"ingredients-30","x9ogokcf99":"ingredients-29","2esgi73m2nr":"ingredients-31","mx7tw6wsuy":"ingredients-30","1458tw8ytlv":"ingredients-32","1v260p75630":"ingredients-31","184ing9v4j5":"drinks-344","1rb90s15c9j":"drinks-345","zjhb77ggrm":"drinks-346","2fkbg2lbh8w":"drinks-347","7vxbbybjxa":"drinks-348","wgycbc5xgz":"drinks-349","s5hwnn5ddz":"drinks-350","8ss9ep7qq4":"drinks-351","1zv1vhreyod":"drinks-352","moycvy0cpk":"drinks-353","u7p920eom4":"drinks-354","28ornm2aqlk":"drinks-355","zf6d691rvk":"drinks-356","1eihc4n9y5c":"drinks-357","2bxqx088m4o":"drinks-358","1yl2k1dsuef":"drinks-359","1qjjxx3j2lo":"drinks-360","150yzyg6kia":"support","1l1pnq1fd7v":"order","2d7y9s8nq7y":"refund","r44qpf9h5k":"b2b-02","9odla7ls6a":"identity","21sscrva6r7":"drinks-322","yd7njpnt2k":"drinks-323","1izilxfsd1o":"drinks-324","1s7vi80do5r":"drinks-325","hc4147hsnx":"drinks-326","12br4svcre1":"drinks-327","23emmllbvht":"drinks-328","2f5eqwdbi4h":"drinks-329","2730untra8q":"drinks-330","dphc2dog48":"drinks-331","1bwgbgfj94i":"drinks-332","cu4zajlt7p":"drinks-333","h7izi0y3a8":"drinks-334","dpaka36uo":"drinks-335","g1g880u85y":"drinks-336","24z1n77odlq":"drinks-337","pb8w03wxv6":"drinks-338","2gdpxm5z3n":"drinks-339","1gzdhsi2fgg":"cups","aqub8dusuj":"ingredients-32","19114ovn94a":"drinks-340","1hpwv539was":"drinks-341","106tt5zo19v":"drinks-342","17xpp3r5frs":"drinks-343","1yhu8ep0j9k":"drinks-344","17x4dkxrfut":"drinks-345","rkltnjhzca":"drinks-346","1ojgz553bpa":"drinks-347","1pb6yohn712":"drinks-348","xqm7wjmxvf":"drinks-349","1nt5z9tqtvn":"drinks-350","bbnndii3u1":"drinks-351","1e07598qx7l":"drinks-352","78fjzx7hk2":"drinks-353","sketl30drm":"drinks-354","219x4uh77zw":"drinks-355","26r95hvfxe5":"drinks-356","6hhxhqkroo":"drinks-357","21zo7uo6ywd":"drinks-358","21phzzshw9a":"drinks-359","bek3bulo3v":"drinks-360","qlnbi92zeu":"recommend-result-01","1dm3tq31lvj":"recommend-result-02","1ncqmglx2wa":"recommend-result-03","ac6i33opgs":"recommend-result-04","c4ocawl0mq":"recommend-result-05","1cxwr58357h":"recommend-result-06","1n2aa6k1es8":"recommend-result-07","1phvi1tvr50":"recommend-result-08","y1ww4ua0v3":"recommend-result-09","204z1f8owsc":"recommend-result-10","18tsxako5lc":"recommend-result-11","1zzbtripu15":"recommend-result-12","z3q663f6qz":"recommend-result-13","17n6ok0sepz":"recommend-result-14","26pkjtr5ybw":"recommend-result-15","4m2iquw4yj":"recommend-result-16","rp1xp61ur1":"recommend-result-17","17bl9dm6l6d":"recommend-result-18","13fep1m9ft8":"recommend-result-19","298oxj145xi":"recommend-result-20","23j07zeh2e0":"recommend-result-21","hsyqu5xhwy":"recommend-result-22","28sgy5wgiuo":"recommend-result-23","2bk30k1rno0":"recommend-result-24","1qk7rj1grse":"recommend-result-25","661lgztq1c":"recommend-result-26","cweymtc7n7":"recommend-result-27","x2rkatakho":"recommend-result-28","17bovr3jwmp":"recommend-result-01","1v1iezb6nss":"recommend-result-02","1l6gdvcoweb":"recommend-result-03","1tikobangnw":"recommend-result-04","nwpu6eznk8":"recommend-result-05","tkana0d9n6":"recommend-result-06","79400m16fb":"recommend-result-07","2b05t38x72l":"recommend-result-08","17l3jowroet":"recommend-result-09","1jambtcusaf":"recommend-result-10","bw1jnql7v2":"recommend-result-11","ilwtihlgyb":"recommend-result-12","103xo9r5qm":"recommend-result-13","rij1r6im97":"recommend-result-14","1cunmexnwrd":"recommend-result-15","o4s5e5me6u":"recommend-result-16","2f4po5eps":"recommend-result-17","n7vuo4txh5":"recommend-result-18","24yuqlery75":"recommend-result-19","2olo0is8ni":"recommend-result-20","s7ppq0m7z4":"recommend-result-21","1vvyx62pcf5":"recommend-result-22","19v3611f1xp":"recommend-result-23","g3dg99bwma":"recommend-result-24","29ga5wayrhy":"recommend-result-25","1cpy5tkgcjk":"recommend-result-26","fkv33myzgb":"recommend-result-27","1wrsb5p36sa":"recommend-result-28","2bjn4ygi6ik":"safe-fallback","16htih2l2m0":"safe-fallback"};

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

  function neuralKeyFor(text, lang) {
    var k = neuralHash(lang + "\n" + String(text || ""));
    return Object.prototype.hasOwnProperty.call(NEURAL_CLIPS, k) ? NEURAL_CLIPS[k] : null;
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
        }).catch(function () { neuralUnlocked = false; });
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

  function stopSpeech() {
    stopNeural();
    if (hasSpeechSynthesis()) {
      try { root.speechSynthesis.cancel(); } catch (e) {}
    }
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

  function speakBrowser(text, lang, side, opts) {
    if (!hasSpeechSynthesis()) {
      if (opts.onEnd) opts.onEnd();
      return false;
    }
    try {
      var u = new root.SpeechSynthesisUtterance(text);
      u.lang = lang === "fi" ? "fi-FI" : "en-US";
      var v = pickAdultVoice(lang, side);
      if (v) u.voice = v;
      /* Tuned adult fallback voice: slower, clearer, warm delivery */
      u.pitch = side === "pink" ? 1.15 : 0.90;
      u.rate = 0.92;
      u.onstart = function () { if (opts.onStart) opts.onStart(); };
      u.onboundary = function () { if (opts.onBoundary) opts.onBoundary(); };
      u.onend = function () { if (opts.onEnd) opts.onEnd(); };
      u.onerror = function () { if (opts.onEnd) opts.onEnd(); };
      root.speechSynthesis.speak(u);
      return true;
    } catch (e) {
      if (opts.onEnd) opts.onEnd();
      return false;
    }
  }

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
    var key = null;
    try { key = neuralKeyFor(text, lang); } catch (e) { key = null; }
    var offline = false;
    try { offline = root.navigator && root.navigator.onLine === false; } catch (e) {}
    var el = key && !offline ? neuralElement() : null;
    if (!el) return speakBrowser(text, lang, side, opts);

    var token = ++neuralToken;
    var started = false;
    var settled = false;
    function fallback() {
      if (settled || token !== neuralToken) return;
      settled = true;
      stopNeural();
      speakBrowser(text, lang, side, opts);
    }
    try {
      neuralActive = true;
      el.onplaying = function () {
        if (token !== neuralToken || started) return;
        started = true;
        if (opts.onStart) opts.onStart();
      };
      el.onended = function () {
        if (token !== neuralToken || settled) return;
        settled = true;
        neuralActive = false;
        if (opts.onEnd) opts.onEnd();
      };
      el.onerror = function () {
        if (token !== neuralToken || settled) return;
        if (started) {
          settled = true;
          neuralActive = false;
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

  root.SCLumiBrain = {
    version: "2.1.0",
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
    answer: function (query, opts) { return guardAnswer(answer(query, opts)); },
    getRecommenderSteps: getRecommenderSteps,
    getHomeBagStep: getHomeBagStep,
    recommend: recommend,
    hasSpeechRecognition: hasSpeechRecognition,
    resetSpeechProbe: resetSpeechProbe,
    hasSpeechSynthesis: hasSpeechSynthesis,
    pickAdultVoice: pickAdultVoice,
    speak: speak,
    stopSpeech: stopSpeech,
    unlockNeuralAudio: unlockNeuralAudio,
    neuralKeyFor: function (text, lang) { return neuralKeyFor(cleanSpeechText(text), lang === "fi" ? "fi" : "en"); }
  };
})(typeof window !== "undefined" ? window : globalThis);
