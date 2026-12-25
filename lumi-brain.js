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
  var PUBLIC_BLOCKLIST = [
    /hi[\s-]*dolphin/i,
    /cofe\+/i,
    /lumi\s+ai/i,
    /ai\s+barista/i,
    /patrick\s+peter/i,
    /\bpatrick\b/i,
    /\bpeter\b/i,
    /fi22/i,
    /kartanonvoudintie/i,
    new RegExp("gr" + "ok\\s*bot", "i"),
    /smartcafefinlandoy@gmail\.com/i,
    /1544\s*3000\s*4998/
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
          ? "Hei, olen Lumi Smart Cafesta, maailman onnellisimmasta maasta, Suomesta. Kysy minulta 30 juomastamme, kahvipusseista, toimituslaatikoista, maksutavoista tai pyydä minua suosittelemaan juomaa!"
          : "Hi, I am Lumi from Smart Café, from the happiest country in the world, Finland. Ask me about our 30 planned drinks, matte-black coffee pouches, shipping boxes, payments, or let me recommend a drink for you!"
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
  var FEMALE_HINT = /(samantha|victoria|karen|moira|tessa|serena|kate|allison|ava|zoe|susan|aria|jenny|sara|emma|olivia|nora|satu|sanna|helena|sofia|female|woman|google uk english female|google us english)/i;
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

  function stopSpeech() {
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

  function speak(text, opts) {
    opts = opts || {};
    stopSpeech();
    text = cleanSpeechText(text);
    text = safePublicText(text, opts.lang === "fi" ? "fi" : "en");
    if (!text || !hasSpeechSynthesis()) {
      if (opts.onEnd) opts.onEnd();
      return false;
    }
    try {
      var lang = opts.lang === "fi" ? "fi" : "en";
      var side = opts.side === "pink" ? "pink" : "turquoise";
      var u = new root.SpeechSynthesisUtterance(text);
      u.lang = lang === "fi" ? "fi-FI" : "en-US";
      var v = pickAdultVoice(lang, side);
      if (v) u.voice = v;
      /* PR #34 Muse voice: slower, clearer, warm adult delivery */
      u.pitch = side === "pink" ? 1.04 : 0.95;
      u.rate = lang === "fi" ? 0.91 : 0.90;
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

  root.SCLumiBrain = {
    version: "2.0.1",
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
    stopSpeech: stopSpeech
  };
})(typeof window !== "undefined" ? window : globalThis);
