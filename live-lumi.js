/* ==========================================================================
   Smart Café Finland Oy — Live Two-Way Talking Lumi (Preview Only, EUR 0)
   100% in-house vanilla JS. Zero external CDNs/APIs. Zero third-party libs.
   ========================================================================== */
(function () {
  "use strict";
  if (window.__scLiveLumiInit) return;
  window.__scLiveLumiInit = true;

  var MENU = [{"id":"pk","en":"Pink Iced Latte","fi":"Pink Jäälatte","den":"Smooth, berry-inspired pink latte in our signature style.","dfi":"Pehmeä, marjaisa pink latte raikkaassa studio-tyylissä.","price":null,"multi":false},{"id":"01","en":"Espresso","fi":"Espresso","den":"Full-bodied espresso with a smooth crema — a classic from the Smart Café Coffee Collection.","dfi":"Täyteläinen espresso ja pehmeä crema – klassikko Smart Café Finland Oy:n omasta kahvivalikoimasta.","price":2.49,"open":1.99,"multi":false},{"id":"02","en":"Americano","fi":"Americano","den":"Espresso character, a longer coffee moment. Black, hot or over ice.","dfi":"Espresson luonne, pidempi kahvihetki. Mustana kuumana tai jäillä.","price":2.79,"open":2.29,"multi":true},{"id":"03","en":"Café au Lait","fi":"Maitokahvi","den":"A gentle combination of coffee and milk for your everyday break.","dfi":"Kahvin ja maidon lempeä yhdistelmä arjen taukoon.","price":3.19,"open":2.69,"multi":false},{"id":"04","en":"Southeast Asian White Coffee","fi":"Kaakkoisaasialainen valkoinen kahvi","den":"A mellow white-coffee flavour profile inspired by Southeast Asian coffee traditions.","dfi":"Valkoisen kahvin pehmeä makumaailma. Kaakkois-Aasian kahviperinteestä inspiroitunut vaihtoehto.","price":3.49,"open":2.99,"multi":false},{"id":"05","en":"Americano Latte","fi":"Americano Latte","den":"A mellow meeting of a longer coffee and milk.","dfi":"Pitkän kahvin ja maidon pehmeä kohtaaminen.","price":3.29,"open":2.79,"multi":true},{"id":"06","en":"Cappuccino","fi":"Cappuccino","den":"Espresso, milk and airy milk foam in a classic combination.","dfi":"Espressoa, maitoa ja ilmavaa maitovaahtoa klassiseen tapaan.","price":3.29,"open":2.79,"multi":true},{"id":"07","en":"Dry Cappuccino","fi":"Kuiva cappuccino","den":"A foam-forward cappuccino with a light, airy texture.","dfi":"Vaahtopainotteinen cappuccino sinulle, joka pidät ilmavasta rakenteesta.","price":3.29,"open":2.79,"multi":false},{"id":"08","en":"Wet Cappuccino","fi":"Märkä cappuccino","den":"A milk-forward cappuccino with a smooth, full texture.","dfi":"Maitopainotteinen cappuccino, jonka suutuntuma on pehmeä ja täyteläinen.","price":3.29,"open":2.79,"multi":false},{"id":"09","en":"Flat White","fi":"Flat White","den":"Espresso flavour and finely textured milk foam in a balanced cup.","dfi":"Espresson maku ja hienojakoinen maitovaahto tasapainoisessa kupissa.","price":3.49,"open":2.99,"multi":true},{"id":"10","en":"Italian Latte","fi":"Italialainen latte","den":"A smooth classic of espresso and milk, also planned over ice.","dfi":"Espresson ja maidon pehmeä klassikko. Myös jäillä suunniteltuun valikoimaan.","price":3.49,"open":2.99,"multi":true},{"id":"11","en":"Caramel Latte","fi":"Karamellilatte","den":"A mellow latte with sweet caramel flavour.","dfi":"Latten pehmeyttä ja karamellin makeaa makua.","price":3.69,"open":3.19,"multi":true},{"id":"12","en":"Vanilla Latte","fi":"Vaniljalatte","den":"A gentle milk coffee with a rounded vanilla flavour.","dfi":"Maitokahvin lempeys kohtaa vaniljan pyöreän makumaailman.","price":3.69,"open":3.19,"multi":true},{"id":"13","en":"Hazelnut Latte","fi":"Hasselpähkinälatte","den":"A soft latte base with a hazelnut flavour note.","dfi":"Latten pehmeä pohja, hasselpähkinäinen makuvivahde.","price":3.69,"open":3.19,"multi":true},{"id":"14","en":"Caramel Sea Salt Latte","fi":"Suolakaramellilatte","den":"Sweet caramel and a salty note in a smooth latte.","dfi":"Makean karamellin ja suolaisen vivahteen yhdistelmä lattejuomassa.","price":3.89,"open":3.39,"multi":true},{"id":"15","en":"Mocha","fi":"Mokka","den":"A rich meeting of coffee and chocolate.","dfi":"Kahvin ja suklaan täyteläinen kohtaaminen.","price":3.79,"open":3.29,"multi":true},{"id":"16","en":"Caramel Macchiato","fi":"Karamellimacchiato","den":"Layers of espresso, milk and caramel flavour.","dfi":"Espresson, maidon ja karamellin kerroksellinen makumaailma.","price":3.79,"open":3.29,"multi":true},{"id":"17","en":"Middle Eastern Mocaccino","fi":"Lähi-idän mocaccino","den":"A mocaccino inspired by Middle Eastern flavours. The recipe will be confirmed before launch.","dfi":"Mocaccino Lähi-idän makumaailmasta inspiroituneena. Resepti tarkentuu ennen avausta.","price":3.79,"open":3.29,"multi":false},{"id":"18","en":"Caramel Sea Salt Mocha","fi":"Suolakaramellimokka","den":"Chocolate mocha, sweet caramel and a salty note.","dfi":"Suklaista mokkaa, karamellin makeutta ja suolaista vivahdetta.","price":3.99,"open":3.49,"multi":true},{"id":"19","en":"Japanese Green Tea Coffee","fi":"Japanilainen vihreä tee -kahvi","den":"A planned combination of green tea and coffee. The recipe will be confirmed before launch.","dfi":"Vihreän teen ja kahvin suunniteltu yhdistelmä. Resepti vahvistetaan ennen avausta.","price":3.99,"open":3.49,"multi":false},{"id":"20","en":"Hazelnut Matcha Latte","fi":"Hasselpähkinä-matchalatte","den":"Green matcha flavour and a hazelnut note with the softness of milk.","dfi":"Matchan vihreä makumaailma ja hasselpähkinäinen vivahde maidon pehmeydessä.","price":3.99,"open":3.49,"multi":true},{"id":"21","en":"Matcha Latte","fi":"Matchalatte","den":"The green character of matcha with the softness of milk. A classic matcha latte planned hot or iced.","dfi":"Matchan vihreä makumaailma ja maidon pehmeys. Klassinen matchalatte kuumana tai jäillä suunniteltuun valikoimaan.","price":3.99,"open":3.49,"multi":true},{"id":"22","en":"Strawberry Matcha Latte","fi":"Mansikka-matchalatte","den":"Strawberry notes, a soft milk base and green matcha. A new planned flavour.","dfi":"Mansikan marjaisuutta, pehmeää maitopohjaa ja vihreää matchaa. Uusi suunniteltu makuvaihtoehto.","price":3.99,"open":3.49,"multi":true},{"id":"23","en":"Mango Matcha Latte","fi":"Mango-matchalatte","den":"Fruity mango flavour meets the green character of matcha. A new planned flavour.","dfi":"Mangon hedelmäinen makumaailma kohtaa matchan vihreän luonteen. Uusi suunniteltu makuvaihtoehto.","price":3.99,"open":3.49,"multi":true},{"id":"24","en":"Vanilla Matcha Latte","fi":"Vanilja-matchalatte","den":"Rounded vanilla flavour and a mellow matcha latte. A new planned flavour.","dfi":"Vaniljan pyöreä maku ja pehmeä matchalatte. Uusi suunniteltu makuvaihtoehto.","price":3.99,"open":3.49,"multi":true},{"id":"25","en":"Coconut Matcha Latte","fi":"Kookos-matchalatte","den":"A matcha latte inspired by coconut flavour. The milk or plant-based composition will be confirmed with the recipe.","dfi":"Kookoksen makumaailmasta inspiroitunut matchalatte. Maidon tai kasvipohjan koostumus vahvistetaan reseptin mukana.","price":3.99,"open":3.49,"multi":true},{"id":"26","en":"Caramel Matcha Latte","fi":"Karamelli-matchalatte","den":"A sweet caramel note with green matcha flavour. A new planned flavour.","dfi":"Karamellin makea vivahde ja matchan vihreä makumaailma. Uusi suunniteltu makuvaihtoehto.","price":3.99,"open":3.49,"multi":true},{"id":"27","en":"Hazelnut Milk","fi":"Hasselpähkinämaito","den":"A milk-based hazelnut-flavoured option without coffee.","dfi":"Maitopohjainen, hasselpähkinän makuinen vaihtoehto ilman kahvia.","price":2.79,"open":2.29,"multi":false},{"id":"28","en":"Caramel Sea Salt Chocolate","fi":"Suolakaramellikaakao","den":"Rich cocoa with the sweet-and-salty flavour of salted caramel.","dfi":"Kaakaon täyteläisyys ja suolakaramellin makean suolainen vivahde.","price":3.49,"open":2.99,"multi":true},{"id":"29","en":"Hazelnut Milk Chocolate","fi":"Hasselpähkinäkaakao","den":"Chocolate cocoa with a hazelnut flavour.","dfi":"Suklainen kaakao ja hasselpähkinäinen makumaailma.","price":3.49,"open":2.99,"multi":true},{"id":"30","en":"Milk Chocolate","fi":"Maitokaakao","den":"Smooth milk-based cocoa. Your own moment without coffee.","dfi":"Pehmeä, maitopohjainen kaakao. Oma hetki ilman kahvia.","price":3.29,"open":2.79,"multi":true}];

  /* Exact Wellness mapping from v10.js (planned preview drink-style indicators) */
  var WELLNESS = {
    pk:{s:"classic",c:"medium",oat:true},
    "01":{s:"zero",c:"high",oat:false}, "02":{s:"zero",c:"high",oat:false}, "03":{s:"zero",c:"medium",oat:true}, "04":{s:"light",c:"medium",oat:true},
    "05":{s:"zero",c:"medium",oat:true}, "06":{s:"zero",c:"medium",oat:true}, "07":{s:"zero",c:"medium",oat:true}, "08":{s:"zero",c:"medium",oat:true},
    "09":{s:"zero",c:"medium",oat:true}, "10":{s:"zero",c:"medium",oat:true}, "11":{s:"classic",c:"medium",oat:true}, "12":{s:"classic",c:"medium",oat:true},
    "13":{s:"classic",c:"medium",oat:true}, "14":{s:"classic",c:"medium",oat:true}, "15":{s:"classic",c:"medium",oat:true}, "16":{s:"classic",c:"medium",oat:true},
    "17":{s:"classic",c:"medium",oat:true}, "18":{s:"classic",c:"medium",oat:true}, "19":{s:"zero",c:"medium",oat:false}, "20":{s:"classic",c:"medium",oat:true},
    "21":{s:"light",c:"medium",oat:true}, "22":{s:"classic",c:"medium",oat:true}, "23":{s:"classic",c:"medium",oat:true}, "24":{s:"classic",c:"medium",oat:true},
    "25":{s:"light",c:"medium",oat:true}, "26":{s:"classic",c:"medium",oat:true}, "27":{s:"classic",c:"free",oat:true}, "28":{s:"classic",c:"free",oat:true},
    "29":{s:"classic",c:"free",oat:true}, "30":{s:"classic",c:"free",oat:true}
  };

  var COPY = {
    en: {
      title: "Lumi · Smart Café",
      sub: "Live two-way voice · EN & FI",
      ready: "Ready",
      listening: "Listening...",
      speaking: "Speaking...",
      pinkBtn: "Sakura Pink · Female",
      turqBtn: "Nordic Turquoise · Male",
      replay: "Intro",
      muteLabel: "Mute voice",
      unmuteLabel: "Unmute voice",
      closeLabel: "Close Lumi",
      micLabel: "Talk to Lumi",
      placeholder: "Ask about drinks, oat milk, matcha...",
      send: "Send",
      intro: "Hi, we're Lumi from Smart Café. From the happiest country in the world, Finland.",
      canvasFeatured: "Featured drinks",
      canvasMatches: "Matching drinks",
      canvasCount: function (n) { return n + (n === 1 ? " drink" : " drinks"); },
      canvasNote: "Tap any cup for ingredients, allergens & planned preview details.",
      back: "← Back to drinks",
      serveLabel: "Serve",
      serveHot: "Hot · paper cup",
      serveIced: "Iced · clear cup",
      serveMulti: "Hot paper cup or clear iced cup",
      priceLabel: "Planned price",
      openLabel: "Opening offer",
      tbc: "Preview",
      wellnessLabel: "Wellness (preview)",
      ingTitle: "Planned ingredients",
      allTitle: "Allergens & milk options",
      disclaimer: "Planned preview details — final ingredients, allergen charts and nutrition are confirmed before launch.",
      s_zero: "0g Added", s_light: "Light", s_classic: "Classic",
      c_high: "High caff", c_medium: "Med caff", c_free: "Caffeine-Free",
      oat: "Oat-friendly",
      chips: [
        { id: "oat-iced", label: "Oat-friendly iced" },
        { id: "zero-sugar", label: "0g added sugar" },
        { id: "matcha", label: "Matcha" },
        { id: "caffeine-free", label: "Caffeine-free" },
        { id: "hot-classics", label: "Hot classics" }
      ],
      micUnsupported: "Voice input isn't available in this browser — type a question or tap a chip below.",
      micDenied: "Microphone permission was declined — you can still type or tap a chip below.",
      micNotAllowed: "Allow microphone access for smartcafe.fi in Safari Website Settings.",
      micServiceNotAllowed: "Turn on iPhone Dictation (Settings → General → Keyboard → Enable Dictation) or open in full Safari — or tap the text box to use your iPhone keyboard mic.",
      micNoSpeech: "I didn't catch that — tap the mic to try again, or type your question.",
      micAborted: "Listening stopped — tap the mic to try again.",
      micAudioCapture: "No microphone was found — tap the text box and use your keyboard mic, or tap a chip below.",
      micNetwork: "Voice input needs a connection — tap the mic to try again, or type your question.",
      rContact: "For payments, refunds, complaints, or legal questions, please reach our team at +358 41 312 7330 or info@smartcafe.fi.",
      rPilot: "We have zero open locations yet — our first 24/7 pilot is coming soon to Uusimaa, Finland. No app required: walk up and tap Apple Pay, Google Pay, MobilePay or card.",
      rWalkup: "No app is required! Just walk up to the kiosk, pick your cup, milk and syrup, and tap Apple Pay, Google Pay, MobilePay or card.",
      rFallback: "We serve 30+ freshly brewed hot and iced drinks in paper hot cups and clear iced cups. Tap any cup below or ask for oat-friendly, 0g added sugar, matcha, or caffeine-free!"
    },
    fi: {
      title: "Lumi · Smart Café",
      sub: "Kaksisuuntainen puhe · FI & EN",
      ready: "Valmis",
      listening: "Kuuntelen...",
      speaking: "Puhun...",
      pinkBtn: "Sakura Pink · Nainen",
      turqBtn: "Nordic Turquoise · Mies",
      replay: "Esittely",
      muteLabel: "Mykistä ääni",
      unmuteLabel: "Poista mykistys",
      closeLabel: "Sulje Lumi",
      micLabel: "Puhu Lumille",
      placeholder: "Kysy juomista, kauramaidosta, matchasta...",
      send: "Lähetä",
      intro: "Hei, me olemme Lumi Smart Cafesta, maailman onnellisimmasta maasta, Suomesta.",
      canvasFeatured: "Suosikkijuomat",
      canvasMatches: "Sopivat juomat",
      canvasCount: function (n) { return n + (n === 1 ? " juoma" : " juomaa"); },
      canvasNote: "Napauta kuppia nähdäksesi ainekset, allergeenit ja esikatselutiedot.",
      back: "← Takaisin juomiin",
      serveLabel: "Tarjoilu",
      serveHot: "Kuuma · paperikuppi",
      serveIced: "Jääjuoma · kirkas kuppi",
      serveMulti: "Kuuma paperikuppi tai kirkas jääkuppi",
      priceLabel: "Suunniteltu hinta",
      openLabel: "Avajaishinta",
      tbc: "Esikatselu",
      wellnessLabel: "Hyvinvointi (esikatselu)",
      ingTitle: "Suunnitellut ainesosat",
      allTitle: "Allergeenit & maitovaihtoehdot",
      disclaimer: "Suunnitellut esikatselutiedot — lopulliset ainesosat, allergeenitaulukot ja ravintoarvot vahvistetaan ennen avausta.",
      s_zero: "0g lisättyä", s_light: "Kevyt", s_classic: "Klassinen",
      c_high: "Korkea kof.", c_medium: "Keskitaso", c_free: "Kofeiiniton",
      oat: "Kauraystävällinen",
      chips: [
        { id: "oat-iced", label: "Kauraystävälliset jääjuomat" },
        { id: "zero-sugar", label: "0g lisättyä sokeria" },
        { id: "matcha", label: "Matcha" },
        { id: "caffeine-free", label: "Kofeiiniton" },
        { id: "hot-classics", label: "Kuumat klassikot" }
      ],
      micUnsupported: "Puhesyöttö ei ole käytettävissä tässä selaimessa — kirjoita kysymys tai napauta valintaa alta.",
      micDenied: "Mikrofonilupa evättiin — voit silti kirjoittaa tai napauttaa valintaa alta.",
      micNotAllowed: "Salli mikrofonin käyttö sivustolle smartcafe.fi Safarin verkkosivuston asetuksista.",
      micServiceNotAllowed: "Ota iPhonen sanelu käyttöön (Asetukset → Yleiset → Näppäimistö → Ota sanelu käyttöön) tai avaa sivu täydessä Safarissa — tai napauta tekstikenttää ja käytä iPhonen näppäimistön sanelumikrofonia.",
      micNoSpeech: "En kuullut puhetta — napauta mikrofonia uudelleen tai kirjoita kysymyksesi.",
      micAborted: "Kuuntelu keskeytyi — napauta mikrofonia uudelleen.",
      micAudioCapture: "Mikrofonia ei löytynyt — napauta tekstikenttää ja käytä näppäimistön sanelumikrofonia tai valitse aihe alta.",
      micNetwork: "Puhesyöttö tarvitsee yhteyden — napauta mikrofonia uudelleen tai kirjoita kysymyksesi.",
      rContact: "Maksu-, hyvitys-, reklamaatio- tai lakiasioissa tiimimme auttaa numerossa +358 41 312 7330 tai osoitteessa info@smartcafe.fi.",
      rPilot: "Meillä ei ole vielä avoimia pisteitä — ensimmäinen 24/7-pilottimme saapuu pian Uudellemaalle. Ei sovelluspakkoa: tule ja lähimaksa Apple Paylla, Google Paylla, MobilePaylla tai kortilla.",
      rWalkup: "Sovellusta ei tarvita! Tule kioskille, valitse juoma, maito ja siirappi, ja lähimaksa Apple Paylla, Google Paylla, MobilePaylla tai kortilla.",
      rFallback: "Tarjoamme yli 30 tuoretta kuumaa ja jäistä juomaa paperikupeissa ja kirkkaissa jääkupeissa. Napauta kuppia alta tai kysy kauraystävällisistä, 0g sokerista, matchasta tai kofeiinittomista!"
    }
  };

  /* Strictly natural adult voices: filter out novelty/baby/kids/cartoon/robot voices */
  var BLOCK_VOICE = /(child|kid|baby|junior|toddler|cartoon|chipmunk|novelty|whisper|bells|boing|bubbles|cellos|good news|bad news|hysterical|organ|trinoids|zarvox|albert|bahh|fred|ralph|superstar|wobble|jester|eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley)/i;
  var FEMALE_HINT = /(female|nainen|woman|samantha|karen|moira|tessa|fiona|victoria|zira|susan|serena|alice|anna|elsa|satu|noora|emma|ava|allison|kate|martha|stephanie|aria|jenny|sonia|libby)/i;
  var MALE_HINT = /(male|mies|man\b|daniel|alex|oliver|thomas|arthur|gordon|david|mark|george|james|matti|onni|harri|ryan|guy|christopher|eric|roger|liam|brian)/i;

  var state = {
    open: false,
    lang: "en",
    side: "pink", /* pink = adult female, turquoise = adult male */
    muted: false,
    mode: "idle", /* idle | listening | speaking */
    activeChip: "",
    activeDrinks: ["pk", "21", "10", "30"],
    canvasIsMatches: false,
    detailId: null,
    greeted: false,
    voices: [],
    speakTimer: null,
    blinkTimer: null,
    rafId: 0,
    recog: null,
    smoothLevel: 0.08,
    speakPulse: 0,
    listening: false,
    micStarting: false
  };

  function getPageLang() {
    var l = (document.documentElement.getAttribute("lang") || "en").toLowerCase();
    return l.indexOf("fi") === 0 ? "fi" : "en";
  }

  function getPageTheme() {
    return document.documentElement.getAttribute("data-theme") === "turquoise" ? "turquoise" : "pink";
  }

  function loadVoices() {
    try {
      state.voices = window.speechSynthesis ? window.speechSynthesis.getVoices() || [] : [];
    } catch (e) {
      state.voices = [];
    }
  }

  function pickAdultVoice(lang, side) {
    loadVoices();
    var code = lang === "fi" ? "fi" : "en";
    var clean = state.voices.filter(function (v) {
      var n = (v.name || "") + " " + (v.voiceURI || "");
      return !BLOCK_VOICE.test(n);
    });
    var pool = clean.filter(function (v) {
      return (v.lang || "").toLowerCase().replace("_", "-").indexOf(code) === 0;
    });
    if (!pool.length) pool = clean;
    if (!pool.length) return null;
    var want = side === "pink" ? FEMALE_HINT : MALE_HINT;
    var avoid = side === "pink" ? MALE_HINT : FEMALE_HINT;
    for (var i = 0; i < pool.length; i++) {
      if (want.test(pool[i].name || "")) return pool[i];
    }
    for (var j = 0; j < pool.length; j++) {
      if (!avoid.test(pool[j].name || "")) return pool[j];
    }
    return pool[0];
  }

  function byId(id) {
    for (var i = 0; i < MENU.length; i++) {
      if (MENU[i].id === id) return MENU[i];
    }
    return null;
  }

  function drinkIngredients(d, lang) {
    var n = (d.en || "").toLowerCase();
    var fi = lang === "fi";
    var parts = [];
    if (/espresso|americano|cappuccino|latte|flat white|mocha|mocaccino|macchiato|coffee|au lait/.test(n) && !/matcha/.test(n) && d.id !== "pk") {
      parts.push(fi ? "Tuore espresso" : "Freshly brewed espresso");
    }
    if (/green tea coffee/.test(n)) parts.push(fi ? "Vihreä tee -uute" : "Green tea infusion");
    if (/matcha/.test(n)) parts.push(fi ? "Matcha-vihreä tee" : "Matcha green tea");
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

  function matchDrinks(query, chipId) {
    var q = String(query || "").toLowerCase();
    var ids = [];
    var kind = "featured";

    if (chipId === "oat-iced" || (/(oat|kaura)/.test(q) && /(iced|ice|jää|cold|kylm)/.test(q))) {
      kind = "oat-iced";
      MENU.forEach(function (d) {
        var w = WELLNESS[d.id];
        if (w && w.oat && (d.multi || d.id === "pk")) ids.push(d.id);
      });
    } else if (chipId === "zero-sugar" || /(0g|zero|no sugar|sugar.?free|sokeriton|lisättyä sokeria|ilman sokeria)/.test(q)) {
      kind = "zero-sugar";
      MENU.forEach(function (d) {
        var w = WELLNESS[d.id];
        if (w && w.s === "zero") ids.push(d.id);
      });
    } else if (chipId === "matcha" || /(matcha|green tea|vihreä tee)/.test(q)) {
      kind = "matcha";
      MENU.forEach(function (d) {
        if (/matcha|green tea/i.test(d.en)) ids.push(d.id);
      });
    } else if (chipId === "caffeine-free" || /(caffeine.?free|decaf|no caffeine|kofeiiniton|ilman kofeiinia|kaakao|chocolate)/.test(q)) {
      kind = "caffeine-free";
      MENU.forEach(function (d) {
        var w = WELLNESS[d.id];
        if (w && w.c === "free") ids.push(d.id);
      });
    } else if (chipId === "hot-classics" || /(hot classic|kuumat klassikot|classic|espresso|americano|cappuccino|flat white|maitokahvi)/.test(q)) {
      kind = "hot-classics";
      MENU.forEach(function (d) {
        if (/^(01|02|03|04|05|06|07|08|09|10)$/.test(d.id)) ids.push(d.id);
      });
    } else if (/(iced|ice|jää|cold|kylm|pink)/.test(q)) {
      kind = "iced";
      MENU.forEach(function (d) {
        if (d.multi || d.id === "pk") ids.push(d.id);
      });
    } else if (/(oat|kaura|vegan|vegaan|plant)/.test(q)) {
      kind = "oat";
      MENU.forEach(function (d) {
        var w = WELLNESS[d.id];
        if (w && w.oat) ids.push(d.id);
      });
    } else if (/(mocha|mokka|caramel|karamelli|vanilla|vanilja|hazelnut|hassel|latte|menu|drink|juoma|coffee|kahvi|recommend|suosittele)/.test(q)) {
      kind = "search";
      MENU.forEach(function (d) {
        var hay = (d.en + " " + d.fi + " " + d.den + " " + d.dfi).toLowerCase();
        var tokens = q.split(/s+/).filter(function (t) { return t.length > 2; });
        var hit = tokens.some(function (tok) { return hay.indexOf(tok) !== -1; });
        if (hit) ids.push(d.id);
      });
      if (!ids.length) ids = ["pk", "21", "10", "11", "15", "30"];
    }

    return { kind: kind, ids: ids };
  }

  function buildReply(query, chipId) {
    var L = COPY[state.lang];
    var q = String(query || "").toLowerCase();

    if (/(refund|money|pay.?issue|complain|complaint|legal|lawyer|hyvit|raha|reklamaatio|valit|laki)/.test(q)) {
      return { text: L.rContact, ids: null };
    }
    if (/(pilot|location|uusimaa|where|missä|sijaint|open|avoin)/.test(q)) {
      return { text: L.rPilot, ids: null };
    }
    if (/(no app|walk up|tap to pay|apple pay|google pay|mobilepay|lähimaks|sovellu)/.test(q)) {
      return { text: L.rWalkup, ids: null };
    }
    if (/^(hi|hello|hey|hei|moi|terve)\b/.test(q) && q.length < 24) {
      return { text: L.intro, ids: null };
    }

    var match = matchDrinks(query, chipId);
    if (match.ids.length) {
      var n = match.ids.length;
      var fi = state.lang === "fi";
      var msg = "";
      if (match.kind === "oat-iced") {
        msg = fi
          ? "Tässä ovat " + n + " kauraystävällistä jääjuomaamme kirkkaissa jääkupeissa — napauta mitä tahansa kuppia nähdäksesi ainekset ja allergeenit."
          : "Here are our " + n + " oat-friendly iced drinks served in clear iced cups — tap any cup for ingredients and allergens.";
      } else if (match.kind === "zero-sugar") {
        msg = fi
          ? "Löysimme " + n + " juomaa 0g lisättyä sokeria -esikatselumerkillä. Napauta kuppia nähdäksesi tarkemmat tiedot."
          : "We found " + n + " drinks marked 0g added sugar in our preview menu. Tap any cup to inspect details.";
      } else if (match.kind === "matcha") {
        msg = fi
          ? "Tässä on matcha- ja vihreä tee -valikoimamme (" + n + " juomaa) — saatavilla sekä kuumana että jäillä."
          : "Here is our matcha and green tea lineup (" + n + " drinks) — available hot or over ice.";
      } else if (match.kind === "caffeine-free") {
        msg = fi
          ? "Tässä ovat " + n + " kofeiinitonta vaihtoehtoamme — pehmeät suklaa- ja hasselpähkinämaitojuomat."
          : "Here are our " + n + " caffeine-free options — smooth chocolate and hazelnut milk drinks.";
      } else if (match.kind === "hot-classics") {
        msg = fi
          ? "Tässä ovat " + n + " kuumaa klassikkoamme paperikupeissa — espressosta flat whiteen ja italialaiseen latteen."
          : "Here are our " + n + " hot classics in paper cups — from espresso to flat white and Italian latte.";
      } else {
        msg = fi
          ? "Löysimme " + n + " sinulle sopivaa Smart Café -juomaa. Napauta kuppia alta nähdäksesi ainekset ja allergeenit."
          : "We found " + n + " matching Smart Café drinks for you. Tap any cup below for ingredients and allergens.";
      }
      return { text: msg, ids: match.ids };
    }

    return { text: L.rFallback, ids: ["pk", "21", "10", "15", "09", "30"] };
  }

  /* ---------- Build Upgraded Live Two-Way Lumi DOM inside #lumiPanel ---------- */
  var panel, card, canvas, ctx, avatarFrame, statusText, sidePinkBtn, sideTurqBtn, replayBtn, muteBtn, closeBtn;
  var langFiBtn, langEnBtn, chatEl, interimEl, canvasTitleEl, canvasCountEl, drinkGridEl, canvasNoteEl;
  var detailEl, chipsEl, micNoteEl, micBtn, inputEl, sendBtn, formEl;

  function buildUI() {
    panel = document.getElementById("lumiPanel");
    if (!panel || panel.getAttribute("data-ll-mounted") === "1") return;
    panel.setAttribute("data-ll-mounted", "1");
    panel.classList.add("ll-active");
    panel.setAttribute("data-ll-side", state.side);
    panel.setAttribute("data-ll-state", state.mode);

    /* Preserve legacy IDs inside a hidden compatibility container so app.js setLang/setTheme never throw */
    var compat = document.createElement("div");
    compat.hidden = true;
    compat.setAttribute("aria-hidden", "true");
    compat.innerHTML =
      '<img id="lumiDialogAvatar" alt="">' +
      '<button id="voiceToggle" type="button"></button>' +
      '<div id="topics"></div>' +
      '<div id="lumiLog"></div>' +
      '<form id="lumiForm"><input id="lumiInput" type="text"></form>';

    panel.innerHTML = "";
    var backdrop = document.createElement("div");
    backdrop.className = "panel-backdrop";
    backdrop.setAttribute("data-ll-close", "1");
    panel.appendChild(backdrop);

    card = document.createElement("div");
    card.className = "panel-card ll-card";
    card.setAttribute("role", "dialog");
    card.setAttribute("aria-modal", "true");
    card.setAttribute("aria-labelledby", "llTitle");

    card.innerHTML =
      '<div class="ll-top">' +
        '<div class="ll-brand">' +
          '<span class="ll-live-pill"><span class="ll-dot"></span><span id="llStatusText">Ready</span></span>' +
        '</div>' +
        '<div class="ll-top-actions">' +
          '<div class="ll-seg" role="group" aria-label="Language">' +
            '<button type="button" id="llLangFi" aria-pressed="false">FI</button>' +
            '<button type="button" id="llLangEn" aria-pressed="true">EN</button>' +
          '</div>' +
          '<button type="button" class="ll-icon-btn" id="llMuteBtn" aria-pressed="false" title="Mute">🔊</button>' +
          '<button type="button" class="ll-icon-btn" id="llCloseBtn" data-ll-close="1" title="Close">✕</button>' +
        '</div>' +
      '</div>' +
      '<div class="ll-stage">' +
        '<div class="ll-portrait-wrap">' +
          '<canvas class="ll-portrait-canvas" id="llCanvas" width="156" height="156" aria-hidden="true"></canvas>' +
          '<div class="ll-avatar-frame" id="llAvatarFrame">' +
            '<img src="icons/lumi-main.png" alt="Lumi">' +
            '<span class="ll-blink-overlay" aria-hidden="true"></span>' +
          '</div>' +
        '</div>' +
        '<div class="ll-stage-meta">' +
          '<h2 class="ll-stage-title" id="llTitle">Lumi · Smart Café</h2>' +
          '<p class="ll-stage-sub" id="llSub">Live two-way voice · EN &amp; FI</p>' +
          '<div class="ll-voice-row">' +
            '<button type="button" class="ll-side-btn" id="llSidePink" data-side="pink" aria-pressed="true"><i></i><span>Sakura Pink · Female</span></button>' +
            '<button type="button" class="ll-side-btn" id="llSideTurq" data-side="turquoise" aria-pressed="false"><i></i><span>Nordic Turquoise · Male</span></button>' +
            '<button type="button" class="ll-replay-btn" id="llReplayBtn">▶ Intro</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="ll-body" id="llBody">' +
        '<div class="ll-chat" id="llChat" aria-live="polite"></div>' +
        '<div class="ll-interim" id="llInterim" aria-live="polite"></div>' +
        '<section class="ll-canvas-box" aria-label="Shared Menu Canvas">' +
          '<div class="ll-canvas-head">' +
            '<span class="ll-canvas-title" id="llCanvasTitle">Featured drinks</span>' +
            '<span class="ll-canvas-count" id="llCanvasCount">4 drinks</span>' +
          '</div>' +
          '<div class="ll-drink-grid" id="llDrinkGrid"></div>' +
          '<p class="ll-canvas-note" id="llCanvasNote"></p>' +
        '</section>' +
        '<div class="ll-detail" id="llDetail" hidden></div>' +
      '</div>' +
      '<div class="ll-foot">' +
        '<div class="ll-chips" id="llChips" role="list"></div>' +
        '<p class="ll-mic-note" id="llMicNote" role="status"></p>' +
        '<form class="ll-composer" id="llForm">' +
          '<button type="button" class="ll-mic-btn" id="llMicBtn" aria-pressed="false" aria-label="Talk to Lumi">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
              '<rect x="9" y="2" width="6" height="11" rx="3"></rect>' +
              '<path d="M5 10a7 7 0 0 0 14 0"></path>' +
              '<line x1="12" y1="17" x2="12" y2="21"></line>' +
              '<line x1="8" y1="21" x2="16" y2="21"></line>' +
            '</svg>' +
          '</button>' +
          '<input class="ll-input" id="llInput" type="text" maxlength="220" autocomplete="off">' +
          '<button class="ll-send-btn" id="llSendBtn" type="submit">Send</button>' +
        '</form>' +
      '</div>';

    panel.appendChild(card);
    panel.appendChild(compat);

    canvas = card.querySelector("#llCanvas");
    ctx = canvas.getContext("2d");
    avatarFrame = card.querySelector("#llAvatarFrame");
    statusText = card.querySelector("#llStatusText");
    sidePinkBtn = card.querySelector("#llSidePink");
    sideTurqBtn = card.querySelector("#llSideTurq");
    replayBtn = card.querySelector("#llReplayBtn");
    muteBtn = card.querySelector("#llMuteBtn");
    closeBtn = card.querySelector("#llCloseBtn");
    langFiBtn = card.querySelector("#llLangFi");
    langEnBtn = card.querySelector("#llLangEn");
    chatEl = card.querySelector("#llChat");
    interimEl = card.querySelector("#llInterim");
    canvasTitleEl = card.querySelector("#llCanvasTitle");
    canvasCountEl = card.querySelector("#llCanvasCount");
    drinkGridEl = card.querySelector("#llDrinkGrid");
    canvasNoteEl = card.querySelector("#llCanvasNote");
    detailEl = card.querySelector("#llDetail");
    chipsEl = card.querySelector("#llChips");
    micNoteEl = card.querySelector("#llMicNote");
    micBtn = card.querySelector("#llMicBtn");
    inputEl = card.querySelector("#llInput");
    sendBtn = card.querySelector("#llSendBtn");
    formEl = card.querySelector("#llForm");

    bindEvents();
  }

  /* ---------- Voice, Instant Interrupt & Recognition ---------- */
  function setMode(m) {
    state.mode = m;
    if (panel) panel.setAttribute("data-ll-state", m);
    var L = COPY[state.lang];
    if (statusText) {
      statusText.textContent = m === "listening" ? L.listening : m === "speaking" ? L.speaking : L.ready;
    }
    if (micBtn) micBtn.setAttribute("aria-pressed", m === "listening" ? "true" : "false");
    var corner = document.getElementById("scv9LumiCorner");
    if (corner) corner.setAttribute("data-speaking", m === "speaking" ? "true" : "false");
  }

  function stopRecognition() {
    if (state.recog) {
      var r = state.recog;
      state.recog = null;
      detachRecognition(r);
    }
    state.listening = false;
    state.micStarting = false;
    if (interimEl) interimEl.textContent = "";
  }

  function interruptAll(keepRecog) {
    if (state.speakTimer) {
      clearTimeout(state.speakTimer);
      state.speakTimer = null;
    }
    if (window.SCLumiVoice && window.SCLumiVoice.stop) {
      try { window.SCLumiVoice.stop(); } catch (e) {}
    }
    if (window.speechSynthesis) {
      try { window.speechSynthesis.cancel(); } catch (e) {}
    }
    if (!keepRecog) stopRecognition();
    state.speakPulse = 0;
    if (state.mode === "speaking" || (!keepRecog && state.mode === "listening")) {
      setMode("idle");
    }
  }

  function speakText(text) {
    interruptAll(false);
    if (state.muted || !text) {
      setMode("idle");
      return;
    }
    var estMs = Math.max(1600, Math.min(8500, text.length * 56));
    setMode("speaking");
    state.speakPulse = 0.85;

    if (window.speechSynthesis && typeof window.SpeechSynthesisUtterance === "function") {
      try {
        var u = new SpeechSynthesisUtterance(text);
        u.lang = state.lang === "fi" ? "fi-FI" : "en-US";
        var v = pickAdultVoice(state.lang, state.side);
        if (v) u.voice = v;
        u.pitch = state.side === "pink" ? 1.02 : 0.92;
        u.rate = state.side === "pink" ? 0.99 : 0.96;
        u.onstart = function () {
          setMode("speaking");
          state.speakPulse = 0.9;
        };
        u.onboundary = function () {
          state.speakPulse = 0.65 + Math.random() * 0.35;
        };
        u.onend = u.onerror = function () {
          if (state.speakTimer) { clearTimeout(state.speakTimer); state.speakTimer = null; }
          state.speakPulse = 0;
          if (state.mode === "speaking") setMode("idle");
        };
        window.speechSynthesis.speak(u);
      } catch (e) {}
    }

    state.speakTimer = setTimeout(function () {
      state.speakTimer = null;
      state.speakPulse = 0;
      if (state.mode === "speaking") setMode("idle");
    }, estMs);
  }

  function micErrorMessage(code) {
    var L = COPY[state.lang];
    if (code === "not-allowed") return L.micNotAllowed;
    if (code === "service-not-allowed") return L.micServiceNotAllowed;
    if (code === "no-speech") return L.micNoSpeech;
    if (code === "aborted") return L.micAborted;
    if (code === "audio-capture") return L.micAudioCapture;
    if (code === "network") return L.micNetwork;
    return L.micUnsupported;
  }

  function detachRecognition(r) {
    if (!r) return;
    try { r.onstart = null; r.onresult = null; r.onerror = null; r.onend = null; } catch (e) {}
    try { if (r.abort) r.abort(); else if (r.stop) r.stop(); } catch (e) {}
  }

  /* Mic tap: everything here runs synchronously inside the user gesture so iOS Safari allows rec.start(). */
  function startMic() {
    var L = COPY[state.lang];

    /* Second tap while listening = stop cleanly */
    if (state.listening || state.mode === "listening") {
      var old = state.recog;
      state.recog = null;
      detachRecognition(old);
      state.listening = false;
      state.micStarting = false;
      if (interimEl) interimEl.textContent = "";
      setMode("idle");
      return;
    }

    /* Instant interrupt: cancel any active speech synchronously, before rec.start() */
    if (state.speakTimer) {
      clearTimeout(state.speakTimer);
      state.speakTimer = null;
    }
    if (window.SCLumiVoice && window.SCLumiVoice.stop) {
      try { window.SCLumiVoice.stop(); } catch (e) {}
    }
    if (window.speechSynthesis) {
      try { window.speechSynthesis.cancel(); } catch (e) {}
    }
    /* Avoid an audio-session conflict with background music: pause it synchronously (no saved preference change) */
    try {
      var amb = window.SCAmbientMusic && window.SCAmbientMusic.audio;
      if (amb && !amb.paused) amb.pause();
    } catch (e) {}
    state.speakPulse = 0;
    if (state.recog) {
      var prev = state.recog;
      state.recog = null;
      detachRecognition(prev);
    }
    state.listening = false;
    if (state.mode === "speaking") setMode("idle");
    if (micNoteEl) micNoteEl.textContent = "";

    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      if (micNoteEl) micNoteEl.textContent = L.micUnsupported;
      setMode("idle");
      try { inputEl.focus(); } catch (e) {}
      return;
    }

    var r;
    try {
      r = new SR();
    } catch (e) {
      if (micNoteEl) micNoteEl.textContent = L.micUnsupported;
      setMode("idle");
      return;
    }
    state.recog = r;
    try {
      r.lang = state.lang === "fi" ? "fi-FI" : "en-US";
      r.interimResults = true;
      r.continuous = false;
      r.maxAlternatives = 1;
    } catch (e) {}

    r.onstart = function () {
      if (state.recog !== r) return;
      state.micStarting = false;
      state.listening = true;
      setMode("listening");
      if (micNoteEl) micNoteEl.textContent = "";
    };
    r.onresult = function (ev) {
      if (state.recog !== r) return;
      var interim = "";
      var finalTxt = "";
      for (var i = ev.resultIndex; i < ev.results.length; i++) {
        var tr = ev.results[i][0].transcript;
        if (ev.results[i].isFinal) finalTxt += tr;
        else interim += tr;
      }
      interimEl.textContent = interim;
      if (finalTxt.trim()) {
        interimEl.textContent = "";
        state.recog = null;
        state.listening = false;
        state.micStarting = false;
        detachRecognition(r);
        handlePrompt(finalTxt.trim(), "");
      }
    };
    r.onerror = function (ev) {
      if (state.recog !== r) return;
      var code = ev && ev.error ? ev.error : "";
      state.recog = null;
      state.listening = false;
      state.micStarting = false;
      state.micNoteCode = code;
      if (micNoteEl) micNoteEl.textContent = micErrorMessage(code);
      if (interimEl) interimEl.textContent = "";
      setMode("idle");
      if (code === "not-allowed" || code === "service-not-allowed" || code === "audio-capture") {
        try { inputEl.focus({ preventScroll: true }); } catch (e) { try { inputEl.focus(); } catch (e2) {} }
      }
    };
    r.onend = function () {
      if (state.recog !== r) return;
      state.recog = null;
      state.listening = false;
      state.micStarting = false;
      if (interimEl) interimEl.textContent = "";
      if (state.mode === "listening") setMode("idle");
    };

    state.micStarting = true;
    state.listening = true;
    setMode("listening");
    try {
      r.start(); /* synchronous, directly in the tap handler */
    } catch (e) {
      state.recog = null;
      state.listening = false;
      state.micStarting = false;
      setMode("idle");
      var nm = e && e.name ? e.name : "";
      if (micNoteEl) micNoteEl.textContent = nm === "NotAllowedError" ? L.micNotAllowed : L.micAborted;
    }
  }

  /* ---------- Conversation & Shared Menu Canvas ---------- */
  function isIntroText(text) {
    var t = String(text || "").trim();
    return t === COPY.en.intro || t === COPY.fi.intro;
  }

  function isIntroBubble(el) {
    return !!el && el.classList && el.classList.contains("ll-msg") &&
      (el.getAttribute("data-ll-intro") === "1" || (el.classList.contains("lumi") && isIntroText(el.textContent)));
  }

  /* Remove any consecutive duplicate intro bubbles (keep the last one) */
  function dedupeIntros() {
    if (!chatEl) return;
    var kids = Array.prototype.slice.call(chatEl.children);
    for (var i = kids.length - 1; i > 0; i--) {
      if (isIntroBubble(kids[i]) && isIntroBubble(kids[i - 1])) chatEl.removeChild(kids[i - 1]);
    }
  }

  function chatIsOnlyIntro() {
    if (!chatEl || !chatEl.children.length) return false;
    for (var i = 0; i < chatEl.children.length; i++) {
      if (!isIntroBubble(chatEl.children[i])) return false;
    }
    return true;
  }

  /* Show the intro exactly once: update an existing intro bubble in place instead of appending a duplicate */
  function showIntro(reuseAny) {
    if (!chatEl) return;
    var intro = COPY[state.lang].intro;
    dedupeIntros();
    var target = null;
    var last = chatEl.lastElementChild;
    if (isIntroBubble(last)) target = last;
    else if (reuseAny && chatIsOnlyIntro()) target = chatEl.lastElementChild;
    if (!target && chatEl.children.length === 0) target = null;
    if (target) {
      target.textContent = intro;
      target.setAttribute("data-ll-intro", "1");
    } else {
      addMsg(intro, "lumi", true);
    }
    dedupeIntros();
  }

  function addMsg(text, who, introFlag) {
    var introLike = who === "lumi" && (introFlag || isIntroText(text));
    var last = chatEl.lastElementChild;
    if (introLike && isIntroBubble(last)) {
      last.textContent = text;
      last.setAttribute("data-ll-intro", "1");
      dedupeIntros();
      return;
    }
    var div = document.createElement("div");
    div.className = "ll-msg " + who;
    if (introLike) div.setAttribute("data-ll-intro", "1");
    div.textContent = text;
    chatEl.appendChild(div);
    while (chatEl.children.length > 8) chatEl.removeChild(chatEl.firstChild);
    var body = document.getElementById("llBody");
    if (body) body.scrollTop = 0;
  }

  function renderCanvas() {
    var L = COPY[state.lang];
    canvasTitleEl.textContent = state.canvasIsMatches ? L.canvasMatches : L.canvasFeatured;
    canvasCountEl.textContent = L.canvasCount(state.activeDrinks.length);
    canvasNoteEl.textContent = L.canvasNote;

    drinkGridEl.innerHTML = state.activeDrinks.map(function (id) {
      var d = byId(id);
      if (!d) return "";
      var w = WELLNESS[id] || { s: "classic", c: "medium", oat: false };
      var nm = state.lang === "fi" ? d.fi : d.en;
      var serve = id === "pk" ? L.serveIced : d.multi ? L.serveMulti : L.serveHot;
      return (
        '<button type="button" class="ll-drink-card" data-ll-drink="' + id + '">' +
          '<div class="ll-cup-wrap"><img src="assets/lower/d-' + id + '.webp" alt="' + nm.replace(/"/g, "&quot;") + '" loading="lazy"></div>' +
          '<div class="ll-drink-name">' + nm + '</div>' +
          '<div class="ll-drink-serve">' + serve + '</div>' +
          '<div class="ll-badges">' +
            '<span class="ll-badge ' + w.s + '">' + L["s_" + w.s] + '</span>' +
            '<span class="ll-badge">' + L["c_" + w.c] + '</span>' +
            (w.oat ? '<span class="ll-badge oat">' + L.oat + '</span>' : '') +
          '</div>' +
        '</button>'
      );
    }).join("");
  }

  function openDrinkDetail(id) {
    var d = byId(id);
    if (!d) return;
    state.detailId = id;
    var L = COPY[state.lang];
    var w = WELLNESS[id] || { s: "classic", c: "medium", oat: false };
    var nm = state.lang === "fi" ? d.fi : d.en;
    var desc = state.lang === "fi" ? d.dfi : d.den;
    var serve = id === "pk" ? L.serveIced : d.multi ? L.serveMulti : L.serveHot;
    var priceStr = d.price ? ("€" + d.price.toFixed(2).replace(".", ",")) : L.tbc;
    var openStr = d.open ? ("€" + d.open.toFixed(2).replace(".", ",")) : L.tbc;

    detailEl.innerHTML =
      '<button type="button" class="ll-detail-back" id="llDetailBack">' + L.back + '</button>' +
      '<div class="ll-detail-hero">' +
        '<img src="assets/lower/d-' + id + '.webp" alt="' + nm.replace(/"/g, "&quot;") + '">' +
        '<div>' +
          '<h3>' + nm + '</h3>' +
          '<p>' + desc + '</p>' +
        '</div>' +
      '</div>' +
      '<div class="ll-badges">' +
        '<span class="ll-badge ' + w.s + '">' + L["s_" + w.s] + '</span>' +
        '<span class="ll-badge">' + L["c_" + w.c] + '</span>' +
        (w.oat ? '<span class="ll-badge oat">' + L.oat + '</span>' : '') +
      '</div>' +
      '<div class="ll-detail-grid">' +
        '<div class="ll-detail-cell"><span>' + L.serveLabel + '</span><strong>' + serve + '</strong></div>' +
        '<div class="ll-detail-cell"><span>' + L.priceLabel + '</span><strong>' + priceStr + (d.open ? ' · ' + L.openLabel + ' ' + openStr : '') + '</strong></div>' +
      '</div>' +
      '<div class="ll-detail-block"><h4>' + L.ingTitle + '</h4><p>' + drinkIngredients(d, state.lang) + '</p></div>' +
      '<div class="ll-detail-block"><h4>' + L.allTitle + '</h4><p>' + drinkAllergens(d, state.lang) + '</p></div>' +
      '<p class="ll-canvas-note">' + L.disclaimer + '</p>';

    detailEl.hidden = false;
    var bodyEl = document.getElementById("llBody");
    if (bodyEl) { bodyEl.scrollTop = 0; bodyEl.classList.add("ll-detail-open"); }
    var backBtn = detailEl.querySelector("#llDetailBack");
    if (backBtn) backBtn.addEventListener("click", closeDrinkDetail);
  }

  function closeDrinkDetail() {
    state.detailId = null;
    if (detailEl) detailEl.hidden = true;
    var bodyEl = document.getElementById("llBody");
    if (bodyEl) bodyEl.classList.remove("ll-detail-open");
  }

  function renderChips() {
    var L = COPY[state.lang];
    chipsEl.innerHTML = L.chips.map(function (c) {
      return '<button type="button" class="ll-chip" data-ll-chip="' + c.id + '" data-active="' + (state.activeChip === c.id ? "true" : "false") + '">' + c.label + '</button>';
    }).join("");
  }

  function handlePrompt(text, chipId) {
    interruptAll(false);
    closeDrinkDetail();
    state.activeChip = chipId || "";
    renderChips();
    addMsg(text, "user");
    var res = buildReply(text, chipId);
    addMsg(res.text, "lumi");
    if (res.ids && res.ids.length) {
      state.activeDrinks = res.ids;
      state.canvasIsMatches = true;
      renderCanvas();
    }
    speakText(res.text);
  }

  /* ---------- Expressive Portrait Canvas Animation (DPR <= 1.5, pauses when closed/hidden) ---------- */
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)");

  function scheduleBlink() {
    if (state.blinkTimer) clearTimeout(state.blinkTimer);
    if (!state.open || document.hidden || (reduceMotion && reduceMotion.matches)) return;
    var delay = 3100 + Math.random() * 2600;
    state.blinkTimer = setTimeout(function () {
      if (!state.open || !avatarFrame) return;
      avatarFrame.classList.add("ll-blinking");
      setTimeout(function () {
        if (avatarFrame) avatarFrame.classList.remove("ll-blinking");
        scheduleBlink();
      }, 135);
    }, delay);
  }

  function resizeCanvas() {
    if (!canvas) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    var size = window.innerWidth <= 640 ? 84 : 104;
    var px = Math.round(size * dpr);
    if (canvas.width !== px || canvas.height !== px) {
      canvas.width = px;
      canvas.height = px;
    }
  }

  function drawFrame(now) {
    if (!state.open || document.hidden) {
      state.rafId = 0;
      return;
    }
    resizeCanvas();
    var w = canvas.width, h = canvas.height, cx = w / 2, cy = h / 2;
    ctx.clearRect(0, 0, w, h);

    var t = (now || performance.now()) / 1000;
    var target = 0.08 + 0.04 * Math.sin(t * 2.1);
    if (state.mode === "listening") {
      target = 0.58 + 0.25 * Math.sin(t * 5.2);
    } else if (state.mode === "speaking") {
      state.speakPulse = Math.max(0.32, state.speakPulse * 0.94 + 0.08 * Math.abs(Math.sin(t * 8.5)));
      target = 0.42 + state.speakPulse * 0.52;
    }
    state.smoothLevel += (target - state.smoothLevel) * 0.22;

    var pink = state.side === "pink";
    var primary = pink ? "255,111,165" : "0,201,210";
    var secondary = pink ? "0,201,210" : "255,111,165";
    var baseR = w * 0.365;

    /* Outer aurora glow */
    var grad = ctx.createRadialGradient(cx, cy, baseR * 0.68, cx, cy, baseR + w * 0.14);
    grad.addColorStop(0, "rgba(" + primary + "," + (0.12 + state.smoothLevel * 0.32).toFixed(3) + ")");
    grad.addColorStop(0.65, "rgba(" + secondary + "," + (0.06 + state.smoothLevel * 0.18).toFixed(3) + ")");
    grad.addColorStop(1, "rgba(" + primary + ",0)");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy, baseR + w * 0.14, 0, Math.PI * 2);
    ctx.fill();

    /* Reactive waveform aurora ring */
    var amp = (reduceMotion && reduceMotion.matches) ? 0.5 : (1.5 + state.smoothLevel * (w * 0.055));
    var steps = 96;
    ctx.beginPath();
    for (var i = 0; i <= steps; i++) {
      var a = (i / steps) * Math.PI * 2;
      var wave = Math.sin(a * 6 + t * 3.4) * 0.55 + Math.cos(a * 9 - t * 2.5) * 0.45;
      var r = baseR + wave * amp;
      var x = cx + Math.cos(a) * r;
      var y = cy + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.lineWidth = Math.max(2, w * 0.02);
    ctx.strokeStyle = "rgba(" + primary + ",0.92)";
    ctx.stroke();

    /* Secondary counter-rotating Liquid Glass highlight arc */
    ctx.beginPath();
    ctx.arc(cx, cy, baseR + w * 0.032, t * 0.9, t * 0.9 + Math.PI * 0.72);
    ctx.lineWidth = Math.max(1.5, w * 0.013);
    ctx.strokeStyle = "rgba(" + secondary + ",0.75)";
    ctx.stroke();

    state.rafId = requestAnimationFrame(drawFrame);
  }

  function startAnimation() {
    if (!state.rafId && state.open && !document.hidden) {
      state.rafId = requestAnimationFrame(drawFrame);
    }
    scheduleBlink();
  }

  function stopAnimation() {
    if (state.rafId) {
      cancelAnimationFrame(state.rafId);
      state.rafId = 0;
    }
    if (state.blinkTimer) {
      clearTimeout(state.blinkTimer);
      state.blinkTimer = null;
    }
  }

  /* ---------- Sync Language & Voice Side ---------- */
  function syncUI() {
    state.lang = getPageLang();
    var L = COPY[state.lang];
    card.querySelector("#llTitle").textContent = L.title;
    card.querySelector("#llSub").textContent = L.sub;
    sidePinkBtn.querySelector("span").textContent = L.pinkBtn;
    sideTurqBtn.querySelector("span").textContent = L.turqBtn;
    replayBtn.textContent = "▶ " + L.replay;
    inputEl.placeholder = L.placeholder;
    sendBtn.textContent = L.send;
    langFiBtn.setAttribute("aria-pressed", state.lang === "fi" ? "true" : "false");
    langEnBtn.setAttribute("aria-pressed", state.lang === "en" ? "true" : "false");
    sidePinkBtn.setAttribute("aria-pressed", state.side === "pink" ? "true" : "false");
    sideTurqBtn.setAttribute("aria-pressed", state.side === "turquoise" ? "true" : "false");
    muteBtn.setAttribute("aria-pressed", state.muted ? "true" : "false");
    muteBtn.textContent = state.muted ? "🔇" : "🔊";
    muteBtn.setAttribute("aria-label", state.muted ? L.unmuteLabel : L.muteLabel);
    closeBtn.setAttribute("aria-label", L.closeLabel);
    micBtn.setAttribute("aria-label", L.micLabel);
    panel.setAttribute("data-ll-side", state.side);
    setMode(state.mode);
    renderChips();
    renderCanvas();
    if (state.detailId) openDrinkDetail(state.detailId);
    if (chatEl && state.greeted) {
      dedupeIntros();
      if (chatIsOnlyIntro()) {
        var ib = chatEl.lastElementChild;
        if (ib.textContent !== L.intro) ib.textContent = L.intro;
        ib.setAttribute("data-ll-intro", "1");
      }
      /* Refresh a visible mic hint in the current language */
      if (micNoteEl && micNoteEl.textContent && state.micNoteCode) {
        micNoteEl.textContent = micErrorMessage(state.micNoteCode);
      }
    }
  }

  function setSide(side) {
    interruptAll(false);
    state.side = side === "turquoise" ? "turquoise" : "pink";
    syncUI();
  }

  function setSiteLang(lang) {
    interruptAll(false);
    var targetBtn = document.querySelector('[data-lang="' + lang + '"]:not(#llLangFi):not(#llLangEn)');
    if (targetBtn) {
      targetBtn.click();
    } else {
      document.documentElement.setAttribute("lang", lang);
    }
    state.lang = lang;
    syncUI();
  }

  function openPanel() {
    buildUI();
    state.lang = getPageLang();
    if (!state.greeted) {
      state.side = getPageTheme();
    }
    state.open = true;
    panel.hidden = false;
    panel.classList.add("open");
    syncUI();
    startAnimation();
    if (!state.greeted) {
      state.greeted = true;
      chatEl.innerHTML = "";
      showIntro(true);
      speakText(COPY[state.lang].intro);
    } else {
      dedupeIntros();
    }
  }

  function closePanel() {
    interruptAll(false);
    closeDrinkDetail();
    state.open = false;
    stopAnimation();
    if (panel) {
      panel.classList.remove("open");
      panel.hidden = true;
    }
  }

  function bindEvents() {
    panel.addEventListener("click", function (e) {
      if (e.target.closest("[data-ll-close]")) {
        e.preventDefault();
        closePanel();
        return;
      }
      var chip = e.target.closest("[data-ll-chip]");
      if (chip) {
        handlePrompt(chip.textContent.trim(), chip.getAttribute("data-ll-chip"));
        return;
      }
      var drinkBtn = e.target.closest("[data-ll-drink]");
      if (drinkBtn) {
        openDrinkDetail(drinkBtn.getAttribute("data-ll-drink"));
        return;
      }
    });

    sidePinkBtn.addEventListener("click", function () { setSide("pink"); });
    sideTurqBtn.addEventListener("click", function () { setSide("turquoise"); });
    langFiBtn.addEventListener("click", function () { setSiteLang("fi"); });
    langEnBtn.addEventListener("click", function () { setSiteLang("en"); });

    replayBtn.addEventListener("click", function () {
      state.muted = false;
      syncUI();
      showIntro(true);
      speakText(COPY[state.lang].intro);
    });

    muteBtn.addEventListener("click", function () {
      state.muted = !state.muted;
      if (state.muted) interruptAll(false);
      syncUI();
    });

    micBtn.addEventListener("click", startMic);

    formEl.addEventListener("submit", function (e) {
      e.preventDefault();
      var val = inputEl.value.trim();
      if (!val) return;
      inputEl.value = "";
      handlePrompt(val, "");
    });
  }

  /* ---------- Capture-phase interception so Live Lumi cleanly replaces legacy panel ---------- */
  document.addEventListener("click", function (e) {
    var openTrig = e.target.closest("#scv9LumiCorner, [data-open-lumi], #heroLumi");
    if (openTrig) {
      e.preventDefault();
      e.stopImmediatePropagation();
      openPanel();
      return;
    }
    var closeTrig = e.target.closest("[data-close-lumi]");
    if (closeTrig) {
      e.preventDefault();
      e.stopImmediatePropagation();
      closePanel();
    }
  }, true);

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && state.open) {
      if (state.detailId) closeDrinkDetail();
      else closePanel();
    }
  });

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) stopAnimation();
    else if (state.open) startAnimation();
  });

  function boot() {
    buildUI();
    loadVoices();
    if (window.speechSynthesis && window.speechSynthesis.addEventListener) {
      window.speechSynthesis.addEventListener("voiceschanged", loadVoices);
    }
    new MutationObserver(function () {
      if (panel && panel.getAttribute("data-ll-mounted") === "1") syncUI();
    }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
