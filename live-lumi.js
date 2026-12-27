/* ==========================================================================
   Smart Café Finland Oy — Lotus-style Full-Bleed Face-to-Face Live Lumi
   100% in-house vanilla JS. Zero external CDNs/APIs. Zero third-party libs.
   ========================================================================== */
(function () {
  "use strict";
  if (window.__scLiveLumiInit) return;
  window.__scLiveLumiInit = true;
  var ASSET_PREFIX = /\/(?:store|app)\//.test(window.location.pathname) ? "../" : "";
  function assetUrl(rel) { return ASSET_PREFIX + rel; }

  var MENU = [{"id":"pk","en":"Pink Iced Latte","fi":"Pink Jäälatte","den":"Smooth, berry-inspired pink latte in our signature style.","dfi":"Pehmeä, marjaisa pink latte raikkaassa studio-tyylissä.","price":null,"multi":false},{"id":"01","en":"Espresso","fi":"Espresso","den":"Full-bodied espresso with a smooth crema — a classic from the Smart Café Coffee Collection.","dfi":"Täyteläinen espresso ja pehmeä crema – klassikko Smart Café Finland Oy:n omasta kahvivalikoimasta.","price":2.49,"open":1.99,"multi":false},{"id":"02","en":"Americano","fi":"Americano","den":"Espresso character, a longer coffee moment. Black, hot or over ice.","dfi":"Espresson luonne, pidempi kahvihetki. Mustana kuumana tai jäillä.","price":2.79,"open":2.29,"multi":true},{"id":"03","en":"Café au Lait","fi":"Maitokahvi","den":"A gentle combination of coffee and milk for your everyday break.","dfi":"Kahvin ja maidon lempeä yhdistelmä arjen taukoon.","price":3.19,"open":2.69,"multi":false},{"id":"04","en":"Southeast Asian White Coffee","fi":"Kaakkoisaasialainen valkoinen kahvi","den":"A mellow white-coffee flavour profile inspired by Southeast Asian coffee traditions.","dfi":"Valkoisen kahvin pehmeä makumaailma. Kaakkois-Aasian kahviperinteestä inspiroitunut vaihtoehto.","price":3.49,"open":2.99,"multi":false},{"id":"05","en":"Americano Latte","fi":"Americano Latte","den":"A mellow meeting of a longer coffee and milk.","dfi":"Pitkän kahvin ja maidon pehmeä kohtaaminen.","price":3.29,"open":2.79,"multi":true},{"id":"06","en":"Cappuccino","fi":"Cappuccino","den":"Espresso, milk and airy milk foam in a classic combination.","dfi":"Espressoa, maitoa ja ilmavaa maitovaahtoa klassiseen tapaan.","price":3.29,"open":2.79,"multi":true},{"id":"07","en":"Dry Cappuccino","fi":"Kuiva cappuccino","den":"A foam-forward cappuccino with a light, airy texture.","dfi":"Vaahtopainotteinen cappuccino sinulle, joka pidät ilmavasta rakenteesta.","price":3.29,"open":2.79,"multi":false},{"id":"08","en":"Wet Cappuccino","fi":"Märkä cappuccino","den":"A milk-forward cappuccino with a smooth, full texture.","dfi":"Maitopainotteinen cappuccino, jonka suutuntuma on pehmeä ja täyteläinen.","price":3.29,"open":2.79,"multi":false},{"id":"09","en":"Flat White","fi":"Flat White","den":"Espresso flavour and finely textured milk foam in a balanced cup.","dfi":"Espresson maku ja hienojakoinen maitovaahto tasapainoisessa kupissa.","price":3.49,"open":2.99,"multi":true},{"id":"10","en":"Italian Latte","fi":"Italialainen latte","den":"A smooth classic of espresso and milk, also planned over ice.","dfi":"Espresson ja maidon pehmeä klassikko. Myös jäillä suunniteltuun valikoimaan.","price":3.49,"open":2.99,"multi":true},{"id":"11","en":"Caramel Latte","fi":"Karamellilatte","den":"A mellow latte with sweet caramel flavour.","dfi":"Latten pehmeyttä ja karamellin makeaa makua.","price":3.69,"open":3.19,"multi":true},{"id":"12","en":"Vanilla Latte","fi":"Vaniljalatte","den":"A gentle milk coffee with a rounded vanilla flavour.","dfi":"Maitokahvin lempeys kohtaa vaniljan pyöreän makumaailman.","price":3.69,"open":3.19,"multi":true},{"id":"13","en":"Hazelnut Latte","fi":"Hasselpähkinälatte","den":"A soft latte base with a hazelnut flavour note.","dfi":"Latten pehmeä pohja, hasselpähkinäinen makuvivahde.","price":3.69,"open":3.19,"multi":true},{"id":"14","en":"Caramel Sea Salt Latte","fi":"Suolakaramellilatte","den":"Sweet caramel and a salty note in a smooth latte.","dfi":"Makean karamellin ja suolaisen vivahteen yhdistelmä lattejuomassa.","price":3.89,"open":3.39,"multi":true},{"id":"15","en":"Mocha","fi":"Mokka","den":"A rich meeting of coffee and chocolate.","dfi":"Kahvin ja suklaan täyteläinen kohtaaminen.","price":3.79,"open":3.29,"multi":true},{"id":"16","en":"Caramel Macchiato","fi":"Karamellimacchiato","den":"Layers of espresso, milk and caramel flavour.","dfi":"Espresson, maidon ja karamellin kerroksellinen makumaailma.","price":3.79,"open":3.29,"multi":true},{"id":"17","en":"Middle Eastern Mocaccino","fi":"Lähi-idän mocaccino","den":"A mocaccino inspired by Middle Eastern flavours. The recipe will be confirmed before launch.","dfi":"Mocaccino Lähi-idän makumaailmasta inspiroituneena. Resepti tarkentuu ennen avausta.","price":3.79,"open":3.29,"multi":false},{"id":"18","en":"Caramel Sea Salt Mocha","fi":"Suolakaramellimokka","den":"Chocolate mocha, sweet caramel and a salty note.","dfi":"Suklaista mokkaa, karamellin makeutta ja suolaista vivahdetta.","price":3.99,"open":3.49,"multi":true},{"id":"19","en":"Japanese Green Tea Coffee","fi":"Japanilainen vihreä tee -kahvi","den":"A planned combination of green tea and coffee. The recipe will be confirmed before launch.","dfi":"Vihreän teen ja kahvin suunniteltu yhdistelmä. Resepti vahvistetaan ennen avausta.","price":3.99,"open":3.49,"multi":false},{"id":"20","en":"Hazelnut Matcha Latte","fi":"Hasselpähkinä-matchalatte","den":"Green matcha flavour and a hazelnut note with the softness of milk.","dfi":"Matchan vihreä makumaailma ja hasselpähkinäinen vivahde maidon pehmeydessä.","price":3.99,"open":3.49,"multi":true},{"id":"21","en":"Matcha Latte","fi":"Matchalatte","den":"The green character of matcha with the softness of milk. A classic matcha latte planned hot or iced.","dfi":"Matchan vihreä makumaailma ja maidon pehmeys. Klassinen matchalatte kuumana tai jäillä suunniteltuun valikoimaan.","price":3.99,"open":3.49,"multi":true},{"id":"22","en":"Strawberry Matcha Latte","fi":"Mansikka-matchalatte","den":"Strawberry notes, a soft milk base and green matcha. A new planned flavour.","dfi":"Mansikan marjaisuutta, pehmeää maitopohjaa ja vihreää matchaa. Uusi suunniteltu makuvaihtoehto.","price":3.99,"open":3.49,"multi":true},{"id":"23","en":"Mango Matcha Latte","fi":"Mango-matchalatte","den":"Fruity mango flavour meets the green character of matcha. A new planned flavour.","dfi":"Mangon hedelmäinen makumaailma kohtaa matchan vihreän luonteen. Uusi suunniteltu makuvaihtoehto.","price":3.99,"open":3.49,"multi":true},{"id":"24","en":"Vanilla Matcha Latte","fi":"Vanilja-matchalatte","den":"Rounded vanilla flavour and a mellow matcha latte. A new planned flavour.","dfi":"Vaniljan pyöreä maku ja pehmeä matchalatte. Uusi suunniteltu makuvaihtoehto.","price":3.99,"open":3.49,"multi":true},{"id":"25","en":"Coconut Matcha Latte","fi":"Kookos-matchalatte","den":"A matcha latte inspired by coconut flavour. The milk or plant-based composition will be confirmed with the recipe.","dfi":"Kookoksen makumaailmasta inspiroitunut matchalatte. Maidon tai kasvipohjan koostumus vahvistetaan reseptin mukana.","price":3.99,"open":3.49,"multi":true},{"id":"26","en":"Caramel Matcha Latte","fi":"Karamelli-matchalatte","den":"A sweet caramel note with green matcha flavour. A new planned flavour.","dfi":"Karamellin makea vivahde ja matchan vihreä makumaailma. Uusi suunniteltu makuvaihtoehto.","price":3.99,"open":3.49,"multi":true},{"id":"27","en":"Hazelnut Milk","fi":"Hasselpähkinämaito","den":"A milk-based hazelnut-flavoured option without coffee.","dfi":"Maitopohjainen, hasselpähkinän makuinen vaihtoehto ilman kahvia.","price":2.79,"open":2.29,"multi":false},{"id":"28","en":"Caramel Sea Salt Chocolate","fi":"Suolakaramellikaakao","den":"Rich cocoa with the sweet-and-salty flavour of salted caramel.","dfi":"Kaakaon täyteläisyys ja suolakaramellin makean suolainen vivahde.","price":3.49,"open":2.99,"multi":true},{"id":"29","en":"Hazelnut Milk Chocolate","fi":"Hasselpähkinäkaakao","den":"Chocolate cocoa with a hazelnut flavour.","dfi":"Suklainen kaakao ja hasselpähkinäinen makumaailma.","price":3.49,"open":2.99,"multi":true},{"id":"30","en":"Milk Chocolate","fi":"Maitokaakao","den":"Smooth milk-based cocoa. Your own moment without coffee.","dfi":"Pehmeä, maitopohjainen kaakao. Oma hetki ilman kahvia.","price":3.29,"open":2.79,"multi":true}];

  /* Exact Wellness mapping from v10.js (planned drink-style indicators) */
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
      thinking: "Thinking…",
      pinkBtn: "Sakura Pink · Female",
      turqBtn: "Nordic Turquoise · Male",
      replay: "Intro",
      muteLabel: "Mute voice",
      unmuteLabel: "Unmute voice",
      closeLabel: "Close Lumi",
      micLabel: "Talk to Lumi",
      placeholder: "Ask about drinks, oat milk, matcha...",
      send: "Send",
      start: "Start conversation",
      hideMenu: "Hide menu",
      ctlVoice: "Voice",
      ctlMenu: "Menu",
      ctlType: "Type",
      ctlEnd: "End",
      ctlStop: "Stop",
      ctlListen: "Listen",
      recTitle: "Find your drink or coffee bag",
      recSkip: "Skip",
      recAgain: "Start over",
      recOpenStore: "View in Store",
      intro: "Hi, I'm Lumi from Smart Café, from the happiest country in the world, Finland.",
      canvasFeatured: "Featured drinks",
      canvasMatches: "Matching drinks",
      canvasCount: function (n) { return n + (n === 1 ? " drink" : " drinks"); },
      canvasNote: "Tap any cup for ingredients, allergens & drink details.",
      back: "← Back to drinks",
      serveLabel: "Serve",
      serveHot: "Hot · paper cup",
      serveIced: "Iced · clear cup",
      serveMulti: "Hot paper cup or clear iced cup",
      priceLabel: "Planned price",
      openLabel: "Opening offer",
      tbc: "—",
      wellnessLabel: "Wellness",
      ingTitle: "Planned ingredients",
      allTitle: "Allergens & milk options",
      disclaimer: "Final ingredients, allergen charts and nutrition are confirmed before launch.",
      s_zero: "0g Added", s_light: "Light", s_classic: "Classic",
      c_high: "High caff", c_medium: "Med caff", c_free: "Caffeine-Free",
      oat: "Oat-friendly",
      chips: [
        { id: "recommend", label: "Recommend for me" },
        { id: "bags", label: "Coffee bags" },
        { id: "payments", label: "Payments & shipping" },
        { id: "oat-iced", label: "Oat-friendly iced" },
        { id: "matcha", label: "Matcha" },
        { id: "b2b", label: "B2B & screen ads" }
      ],
      micUnsupported: "Voice input isn't available right now — use your iPhone keyboard dictation or type your request here.",
      micDenied: "Microphone permission was declined — you can still type or tap a chip below.",
      micNotAllowed: "Microphone access is off — use your iPhone keyboard dictation or type your request here.",
      micServiceNotAllowed: "Turn on iPhone Dictation (Settings → General → Keyboard → Enable Dictation) or open in full Safari — or tap the text box to use your iPhone keyboard mic.",
      micNoSpeech: "I didn't catch that — use your iPhone keyboard dictation or type your request here.",
      micAborted: "Listening stopped — tap the mic to try again.",
      micAudioCapture: "No microphone was found — use your iPhone keyboard dictation or type your request here.",
      micNetwork: "Voice input needs a connection — tap the mic to try again, or type your question.",
      rContact: "For payments, refunds, complaints, or legal questions, please reach our team at +358 41 312 7330 or info@smartcafe.fi.",
      rPilot: "We have zero open locations yet — our first 24/7 pilot is coming soon to Uusimaa, Finland. No app required: walk up and tap Apple Pay, MobilePay or contactless card.",
      rWalkup: "No app is required! Just walk up to the kiosk, pick your cup, milk and syrup, and tap Apple Pay, MobilePay or contactless card.",
      rFallback: "We serve 30+ freshly brewed hot and iced drinks in paper hot cups and clear iced cups. Tap any cup below or ask for oat-friendly, 0g added sugar, matcha, or caffeine-free!"
    },
    fi: {
      title: "Lumi · Smart Café",
      sub: "Kaksisuuntainen puhe · FI & EN",
      ready: "Valmis",
      listening: "Kuuntelen...",
      speaking: "Puhun...",
      thinking: "Mietin…",
      pinkBtn: "Sakura Pink · Nainen",
      turqBtn: "Nordic Turquoise · Mies",
      replay: "Esittely",
      muteLabel: "Mykistä ääni",
      unmuteLabel: "Poista mykistys",
      closeLabel: "Sulje Lumi",
      micLabel: "Puhu Lumille",
      placeholder: "Kysy juomista, kauramaidosta, matchasta...",
      send: "Lähetä",
      start: "Aloita keskustelu",
      hideMenu: "Piilota menu",
      ctlVoice: "Ääni",
      ctlMenu: "Menu",
      ctlType: "Kirjoita",
      ctlEnd: "Lopeta",
      ctlStop: "Lopeta",
      ctlListen: "Kuuntele",
      recTitle: "Löydä oma juomasi tai kahvipussisi",
      recSkip: "Ohita",
      recAgain: "Aloita alusta",
      recOpenStore: "Katso kaupassa",
      intro: "Hei, olen Lumi Smart Cafésta, maailman onnellisimmasta maasta, Suomesta.",
      canvasFeatured: "Suosikkijuomat",
      canvasMatches: "Sopivat juomat",
      canvasCount: function (n) { return n + (n === 1 ? " juoma" : " juomaa"); },
      canvasNote: "Napauta kuppia nähdäksesi ainesosat, allergeenit ja juomatiedot.",
      back: "← Takaisin juomiin",
      serveLabel: "Tarjoilu",
      serveHot: "Kuuma · paperikuppi",
      serveIced: "Jääjuoma · kirkas kuppi",
      serveMulti: "Kuuma paperikuppi tai kirkas jääkuppi",
      priceLabel: "Suunniteltu hinta",
      openLabel: "Avajaishinta",
      tbc: "—",
      wellnessLabel: "Hyvinvointi",
      ingTitle: "Suunnitellut ainesosat",
      allTitle: "Allergeenit & maitovaihtoehdot",
      disclaimer: "Lopulliset ainesosat, allergeenitaulukot ja ravintoarvot vahvistetaan ennen avausta.",
      s_zero: "0g lisättyä", s_light: "Kevyt", s_classic: "Klassinen",
      c_high: "Korkea kof.", c_medium: "Keskitaso", c_free: "Kofeiiniton",
      oat: "Kauraystävällinen",
      chips: [
        { id: "recommend", label: "Suosittele minulle" },
        { id: "bags", label: "Kahvipussit" },
        { id: "payments", label: "Maksutavat ja toimitus" },
        { id: "oat-iced", label: "Kauraystävälliset jääjuomat" },
        { id: "matcha", label: "Matcha" },
        { id: "b2b", label: "Yrityksille & mainonta" }
      ],
      micUnsupported: "Puhesyöttö ei ole nyt käytettävissä — käytä iPhonen näppäimistön sanelua tai kirjoita pyyntösi tähän.",
      micDenied: "Mikrofonilupa evättiin — voit silti kirjoittaa tai napauttaa valintaa alta.",
      micNotAllowed: "Mikrofonin käyttö ei ole sallittu — käytä iPhonen näppäimistön sanelua tai kirjoita pyyntösi tähän.",
      micServiceNotAllowed: "Ota iPhonen sanelu käyttöön (Asetukset → Yleiset → Näppäimistö → Ota sanelu käyttöön) tai avaa sivu täydessä Safarissa — tai napauta tekstikenttää ja käytä iPhonen näppäimistön sanelumikrofonia.",
      micNoSpeech: "En kuullut puhetta — käytä iPhonen näppäimistön sanelua tai kirjoita pyyntösi tähän.",
      micAborted: "Kuuntelu keskeytyi — napauta mikrofonia uudelleen.",
      micAudioCapture: "Mikrofonia ei löytynyt — käytä iPhonen näppäimistön sanelua tai kirjoita pyyntösi tähän.",
      micNetwork: "Puhesyöttö tarvitsee yhteyden — napauta mikrofonia uudelleen tai kirjoita kysymyksesi.",
      rContact: "Maksu-, hyvitys-, reklamaatio- tai lakiasioissa tiimimme auttaa numerossa +358 41 312 7330 tai osoitteessa info@smartcafe.fi.",
      rPilot: "Meillä ei ole vielä avoimia pisteitä — ensimmäinen 24/7-pilottimme saapuu pian Uudellemaalle. Ei sovelluspakkoa: tule ja lähimaksa Apple Paylla, MobilePaylla tai lähimaksukortilla.",
      rWalkup: "Sovellusta ei tarvita! Tule kioskille, valitse juoma, maito ja siirappi, ja lähimaksa Apple Paylla, MobilePaylla tai lähimaksukortilla.",
      rFallback: "Tarjoamme yli 30 tuoretta kuumaa ja jäistä juomaa paperikupeissa ja kirkkaissa jääkupeissa. Napauta kuppia alta tai kysy kauraystävällisistä, 0g sokerista, matchasta tai kofeiinittomista!"
    }
  };

  /* Strictly natural adult voices: filter out novelty/baby/kids/cartoon/robot voices */
  var BLOCK_VOICE = /(child|kid|baby|junior|toddler|cartoon|chipmunk|novelty|whisper|bells|boing|bubbles|cellos|good news|bad news|hysterical|organ|trinoids|zarvox|albert|bahh|fred|ralph|superstar|wobble|jester|eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley)/i;
  var FEMALE_HINT = /(female|nainen|woman|samantha|karen|moira|tessa|fiona|victoria|zira|susan|serena|alice|anna|heidi|elsa|satu|noora|emma|ava|allison|kate|martha|stephanie|aria|jenny|sonia|libby)/i;
  var MALE_HINT = /(male|mies|man\b|daniel|alex|oliver|thomas|arthur|gordon|david|mark|george|james|matti|onni|harri|ryan|guy|christopher|eric|roger|liam|brian)/i;

  var state = {
    open: false,
    lang: "en",
    side: "pink", /* pink = adult female, turquoise = adult male */
    muted: false,
    mode: "idle", /* idle | listening | thinking | speaking */
    thinkTimer: null,
    thinkSeq: 0,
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
    micStarting: false,
    phase: "welcome",
    menuOpen: false,
    typeOpen: false,
    subtitle: "",
    subtitleWho: "lumi",
    subtitleIsIntro: false,
    subtitleTimer: null,
    ambientPausedByLumi: false,
    micNoteCode: "",
    talkingMode: false,
    silentTurns: 0,
    lastSpokenText: "",
    lastSpokenLang: "en",
    recOpen: false,
    recStep: 0,
    recPrefs: {},
    lastActions: [],
    lastBags: [],
    lastFallbackChips: []
  };

  var SC_G = window.SC_I18N_GLOBAL;
  if (SC_G) SC_G.extendLumiCopy(COPY);
  function getPageLang() {
    if (SC_G) return SC_G.normalize(document.documentElement.getAttribute("lang") || SC_G.getLang());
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

  var lockedAdultVoices = {};

  function pickAdultVoice(lang, side) {
    loadVoices();
    var lockKey = (lang === "fi" ? "fi" : "en") + ":" + (side === "pink" ? "pink" : "turquoise");
    if (lockedAdultVoices[lockKey]) {
      var lv = lockedAdultVoices[lockKey];
      if (!state.voices.length || state.voices.some(function (v) { return v && v.name === lv.name && v.lang === lv.lang; })) return lv;
    }
    var chosen = pickAdultVoiceUncached(lang, side);
    if (chosen && state.voices.length) lockedAdultVoices[lockKey] = chosen;
    return chosen;
  }

  function pickAdultVoiceUncached(lang, side) {
    var code = SC_G ? SC_G.normalize(lang) : (lang === "fi" ? "fi" : "en");
    var clean = state.voices.filter(function (v) {
      var n = (v.name || "") + " " + (v.voiceURI || "");
      return !BLOCK_VOICE.test(n);
    });
    var vlang = function (v) { return (v.lang || "").toLowerCase().replace("_", "-"); };
    /* English fallback prefers British English adult voices */
    var pool = clean.filter(function (v) {
      return code === "fi" ? vlang(v).indexOf("fi") === 0 : vlang(v).indexOf("en-gb") === 0;
    });
    if (!pool.length) {
      pool = clean.filter(function (v) { return vlang(v).indexOf(code) === 0; });
    }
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

  /* ---------- Optional live endpoint hook (graceful fallback when unconfigured) ---------- */
  var LUMI_LIVE_ENDPOINT = (typeof window.LUMI_LIVE_ENDPOINT === "string" ? window.LUMI_LIVE_ENDPOINT.trim() : "");
  var convo = {
    lastTopic: "",
    lastDrinkIds: [],
    lastDrinkId: "",
    turn: 0
  };

  function detectQueryLang(q) {
    if (/(in finnish|suomeksi|suomea|puhu suomea)/i.test(q)) return "fi";
    if (/(in english|englanniksi|speak english)/i.test(q)) return "en";
    if (/[äöå]|\b(mikä|mitä|onko|saako|haluan|suosittele|kahvi|juoma|kaura|jääjuoma|toimitus|hinta|missä|kiitos|moi|hei|terve|ilman|sokeriton|kofeiiniton|lahja|pussi)\b/i.test(q)) return "fi";
    if (/\b(what|where|how|can|do you|want|recommend|iced|coffee|drink|oat|vegan|ship|shipping|price|delivery|thank|hello|menu|cold|sweet|matcha|bag)\b/i.test(q)) return "en";
    return state.lang;
  }

  function drinkTags(d) {
    var n = (d.en + " " + d.fi + " " + d.den + " " + d.dfi).toLowerCase();
    var w = WELLNESS[d.id] || {};
    var hasCoffee = /espresso|americano|cappuccino|latte|flat white|mocha|mocaccino|macchiato|coffee|au lait/.test(n) && !/matcha/.test(n) && d.id !== "pk" && !w.caffFree;
    var sweet = /caramel|vanilla|hazelnut|mocha|chocolate|strawberry|mango|coconut|pink|white coffee|macchiato/.test(n);
    var fruity = /strawberry|mango|pink|berry|coconut/.test(n);
    var creamy = /latte|cappuccino|flat white|au lait|mocha|chocolate|matcha|milk|pink/.test(n);
    var bold = /espresso|americano|flat white|dry cappuccino/.test(n);
    return {
      iced: !!(d.multi || d.id === "pk"),
      hot: d.id !== "pk",
      oat: !!w.oat,
      zeroSugar: !!(w.zeroSugar || w.zero || w.noSugar || !sweet),
      caffFree: !!(w.caffFree || w.caffeineFree || w.decaf) || d.id === "pk",
      noCoffee: !hasCoffee,
      matcha: /matcha|green tea/.test(n),
      chocolate: /chocolate|mocha|mocaccino|cocoa|suklaa/.test(n),
      caramel: /caramel|karamelli/.test(n),
      vanilla: /vanilla|vanilja/.test(n),
      hazelnut: /hazelnut|hassel/.test(n),
      strawberry: /strawberry|mansikka/.test(n),
      mango: /mango/.test(n),
      coconut: /coconut|kookos/.test(n),
      sweet: sweet,
      fruity: fruity,
      creamy: creamy,
      bold: bold,
      hay: n
    };
  }

  function formatEuro(n, fi) {
    if (n == null) return "";
    return fi ? n.toFixed(2).replace(".", ",") + " €" : "€" + n.toFixed(2);
  }

  function matchDrinks(query, chipId) {
    var q = String(query || "").toLowerCase().trim();
    var ids = [];
    var kind = "featured";

    if (chipId === "oat-iced") {
      kind = "oat-iced";
      MENU.forEach(function (d) { var w = WELLNESS[d.id]; if (w && w.oat && (d.multi || d.id === "pk")) ids.push(d.id); });
      return { kind: kind, ids: ids };
    }
    if (chipId === "zero-sugar") {
      kind = "zero-sugar";
      MENU.forEach(function (d) { var w = WELLNESS[d.id]; if (w && (w.zeroSugar || w.zero || w.noSugar)) ids.push(d.id); });
      return { kind: kind, ids: ids };
    }
    if (chipId === "matcha") {
      kind = "matcha";
      MENU.forEach(function (d) { if (/matcha|green tea/i.test(d.en)) ids.push(d.id); });
      return { kind: kind, ids: ids };
    }
    if (chipId === "caffeine-free") {
      kind = "caffeine-free";
      MENU.forEach(function (d) { var w = WELLNESS[d.id]; if (w && w.caffFree) ids.push(d.id); });
      return { kind: kind, ids: ids };
    }
    if (chipId === "hot-classics") {
      kind = "hot-classics";
      ids = ["01", "02", "06", "09", "10", "03"];
      return { kind: kind, ids: ids };
    }

    var wantIced = /(iced|ice|cold|chilled|refresh|jää|kylm|raikas|viile)/.test(q);
    var wantHot = /(hot|warm|cozy|kuuma|lämmin)/.test(q);
    var wantOat = /(oat|vegan|dairy.?free|lactose|plant.?milk|kaura|vegaan|maidot|laktoosit)/.test(q);
    var wantZeroSugar = /(0g|zero sugar|no sugar|sugar.?free|not too sweet|less sweet|unsweet|ei.*makea|vähemmän makea|sokerit|ilman sokeri)/.test(q);
    var wantNoCoffee = /(no coffee|don'?t drink coffee|without coffee|non.?coffee|ilman kahvi|ei kahvi|en juo kahvi)/.test(q);
    var wantCaffFree = /(caffeine.?free|decaf|no caffeine|kofeiinit|ilman kofeiin)/.test(q);
    var wantMatcha = /(matcha|green tea|vihreä tee)/.test(q);
    var wantChoc = /(choc|mocha|mokka|cocoa|kaakao|suklaa)/.test(q);
    var wantCaramel = /(caramel|karamelli|sea salt|suolakaramelli)/.test(q);
    var wantVanilla = /(vanilla|vanilja)/.test(q);
    var wantHazelnut = /(hazelnut|hassel)/.test(q);
    var wantFruit = /(strawberr|mansikk|mango|berry|marja|fruit|hedelm|coconut|kookos|pink)/.test(q);
    var wantBold = /(strong|bold|black coffee|espresso|americano|wahva|vahva|musta kahvi)/.test(q);
    var wantSweet = !wantZeroSugar && /(sweet|dessert|treat|creamy|makea|herkku|pehmeä)/.test(q);

    var tokens = q.replace(/[^a-z0-9äöå\s-]/g, " ").split(/\s+/).filter(function (w) {
      return w.length > 2 && !/^(the|and|for|with|you|have|any|can|get|want|something|good|drink|drinks|what|that|this|from|your|are|does|not|too|less|cold|hot|iced|ice|sweet|sugar|coffee|milk|oat|vegan|without|haluan|onko|mikä|mitä|jokin|hyvä|juoma|makea|kylmä|kuuma|ilman|sokeriton|raikas)$/.test(w);
    });

    var scored = [];
    MENU.forEach(function (d) {
      var tg = drinkTags(d);
      var sc = 0;
      if (wantIced && tg.iced) sc += 4;
      if (wantIced && !tg.iced) sc -= 5;
      if (wantHot && tg.hot) sc += 3;
      if (wantOat && tg.oat) sc += 4;
      if (wantOat && !tg.oat) sc -= 3;
      if (wantZeroSugar && tg.zeroSugar) sc += 12;
      if (wantZeroSugar && !tg.zeroSugar) sc -= 12;
      if (wantZeroSugar && tg.sweet) sc -= 20;
      if (wantNoCoffee && tg.noCoffee) sc += 6;
      if (wantNoCoffee && !tg.noCoffee) sc -= 6;
      if (wantCaffFree && tg.caffFree) sc += 6;
      if (wantCaffFree && !tg.caffFree) sc -= 6;
      if (wantMatcha && tg.matcha) sc += 6;
      if (wantChoc && tg.chocolate) sc += 6;
      if (wantCaramel && tg.caramel) sc += 6;
      if (wantVanilla && tg.vanilla) sc += 6;
      if (wantHazelnut && tg.hazelnut) sc += 6;
      if (wantFruit && tg.fruity) sc += 5;
      if (wantBold && tg.bold) sc += 5;
      if (wantSweet && tg.sweet) sc += 3;

      tokens.forEach(function (tok) {
        if (d.en.toLowerCase().indexOf(tok) !== -1 || d.fi.toLowerCase().indexOf(tok) !== -1) sc += 7;
        else if (tg.hay.indexOf(tok) !== -1) sc += 3;
      });
      if (sc > 0) scored.push({ id: d.id, score: sc, d: d });
    });

    scored.sort(function (a, b) { return b.score - a.score; });
    ids = scored.slice(0, 6).map(function (x) { return x.id; });
    if (wantOat && wantIced) kind = "oat-iced";
    else if (wantZeroSugar) kind = "zero-sugar";
    else if (wantNoCoffee || wantCaffFree) kind = "caffeine-free";
    else if (wantMatcha) kind = "matcha";
    else if (ids.length) kind = "scored";
    return { kind: kind, ids: ids, top: scored[0] ? scored[0].d : null };
  }

  function buildReply(query, chipId) {
    var B = window.SCLumiBrain;
    if (B && typeof B.answer === "function") {
      return B.answer(query, {
        lang: state.lang,
        surface: ASSET_PREFIX ? "store" : "home",
        chipId: chipId || ""
      });
    }
    var L = COPY[state.lang] || COPY.en;
    return { lang: state.lang, text: L.rFallback, ids: [], bags: [], actions: [], chips: [] };
  }

  function fetchLiveLumiAnswer(query, lang) {
    if (!LUMI_LIVE_ENDPOINT || typeof window.fetch !== "function") return Promise.resolve(null);
    var ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { try { ctrl.abort(); } catch (e) {} }, 2500) : null;
    return window.fetch(LUMI_LIVE_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query: query, lang: lang, side: state.side }),
      signal: ctrl ? ctrl.signal : undefined
    }).then(function (r) {
      if (timer) clearTimeout(timer);
      return r.ok ? r.json() : null;
    }).then(function (data) {
      return data && typeof data.text === "string" && data.text.trim() ? data : null;
    }).catch(function () {
      if (timer) clearTimeout(timer);
      return null;
    });
  }

  /* ---------- Build Upgraded Live Two-Way Lumi DOM inside #lumiPanel ---------- */
  var panel, card, canvas, ctx, avatarFrame, statusText, sidePinkBtn, sideTurqBtn, replayBtn, muteBtn, closeBtn;
  var langFiBtn, langEnBtn, chatEl, interimEl, canvasTitleEl, canvasCountEl, drinkGridEl, canvasNoteEl;
  var detailEl, chipsEl, micNoteEl, micBtn, inputEl, sendBtn, formEl;


  /* ---------- Lotus-style Full-Bleed Face-to-Face Call Card DOM inside #lumiPanel ---------- */
  var listenBtn, stopBtn, recBoxEl, actionRowEl;
  var panel, card, stageEl, canvas, ctx, avatarFrame, statusText, sidePinkBtn, sideTurqBtn, muteBtn, closeBtn;
  var langFiBtn, langEnBtn, subtitleEl, subtitleTextEl, welcomeEl, startBtn, menuSheetEl, menuHideBtn;
  var canvasTitleEl, canvasCountEl, drinkGridEl, canvasNoteEl, detailEl, typeDrawerEl, chipsEl, micNoteEl;
  var micBtn, inputEl, sendBtn, formEl, voiceBtn, menuBtn, typeBtn, endBtn, callbarEl;

  var ICON_MIC =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<rect x="9" y="2" width="6" height="11" rx="3"></rect>' +
      '<path d="M5 10a7 7 0 0 0 14 0"></path>' +
      '<line x1="12" y1="17" x2="12" y2="21"></line>' +
      '<line x1="8" y1="21" x2="16" y2="21"></line>' +
    '</svg>';

  function buildUI() {
    panel = document.getElementById("lumiPanel");
    if (!panel || panel.getAttribute("data-ll-mounted") === "1") return;
    panel.setAttribute("data-ll-mounted", "1");
    panel.classList.add("ll-active");
    panel.setAttribute("data-ll-side", state.side);
    panel.setAttribute("data-ll-state", state.mode);
    panel.setAttribute("data-ll-phase", "welcome");
    panel.setAttribute("data-ll-menu", "closed");
    panel.setAttribute("data-ll-type", "closed");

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
      '<section class="ll-stage" id="llStage">' +
        '<canvas class="ll-stage-canvas" id="llCanvas" width="440" height="640" aria-hidden="true"></canvas>' +
        '<div class="ll-top">' +
          '<div class="ll-brand">' +
            '<span class="ll-live-pill"><span class="ll-dot"></span><span id="llStatusText">Ready</span></span>' +
            '<h2 class="ll-stage-title" id="llTitle">Lumi · Smart Café</h2>' +
          '</div>' +
          '<div class="ll-top-actions">' +
            '<div class="sc-lang-picker" data-sc-lang-picker></div>' +
            '<button type="button" class="ll-icon-btn ll-listen-btn" id="llListenBtn" title="Listen" aria-label="Listen">▶</button><button type="button" class="ll-icon-btn" id="llMuteBtn" aria-pressed="false" title="Mute">🔊</button>' +
            '<button type="button" class="ll-icon-btn" id="llCloseBtn" data-ll-close="1" title="Close">✕</button>' +
          '</div>' +
        '</div>' +
        '<div class="ll-portrait-wrap lumi-spatial-stage" id="llPortraitWrap">' +
          '<div class="lumi-spatial-tilt" id="llSpatialTilt">' +
            '<div class="lumi-depth-nebula" aria-hidden="true"></div>' +
            '<div class="lumi-depth-orbit" aria-hidden="true"></div>' +
            '<div class="ll-halo-glow" aria-hidden="true"></div>' +
            '<div class="ll-avatar-frame" id="llAvatarFrame">' +
              '<img id="llAvatarImg" src="' + assetUrl("app/assets/lumi/lumi-pink.webp") + '" alt="Pink Lumi">' +
              '<span class="ll-blink-overlay" aria-hidden="true"></span>' +
            '</div>' +
            '<div class="lumi-depth-sheen" aria-hidden="true"></div>' +
            '<canvas class="lumi-vfx-canvas" aria-hidden="true"></canvas>' +
          '</div>' +
        '</div>' +
        '<div class="ll-subtitle" id="llSubtitle" aria-live="polite" hidden>' +
          '<span class="ll-subtitle-who" id="llSubtitleWho" aria-hidden="true"></span>' +
          '<span class="ll-subtitle-text" id="llSubtitleText"></span>' +
        '</div>' +
        '<div class="ll-welcome" id="llWelcome">' +
          '<div class="ll-voice-row" role="group" aria-label="Voice">' +
            '<button type="button" class="ll-side-btn" id="llSidePink" data-side="pink" aria-pressed="true"><i></i><span>Sakura Pink · Female</span></button>' +
            '<button type="button" class="ll-side-btn" id="llSideTurq" data-side="turquoise" aria-pressed="false"><i></i><span>Nordic Turquoise · Male</span></button>' +
          '</div>' +
          '<button type="button" class="ll-start-btn" id="llStartBtn">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"></path></svg>' +
            '<span id="llStartLabel">Start conversation</span>' +
          '</button>' +
        '</div>' +
      '</section>' +
      '<section class="ll-menu-sheet" id="llMenuSheet" aria-label="Shared Menu Canvas" aria-hidden="true">' +
        '<div class="ll-sheet-grip" aria-hidden="true"></div>' +
        '<div class="ll-canvas-head">' +
          '<span class="ll-canvas-title" id="llCanvasTitle">Featured drinks</span>' +
          '<span class="ll-canvas-count" id="llCanvasCount">4 drinks</span>' +
          '<button type="button" class="ll-hide-menu" id="llMenuHide">Hide menu</button>' +
        '</div>' +
        '<div class="ll-sheet-scroll" id="llBody">' +
          '<div class="ll-drink-grid" id="llDrinkGrid"></div>' +
          '<p class="ll-canvas-note" id="llCanvasNote"></p>' +
          '<div class="ll-detail" id="llDetail" hidden></div>' +
        '</div>' +
      '</section>' +
      '<div class="ll-type-drawer" id="llTypeDrawer" hidden><div class="ll-rec-box" id="llRecBox" role="region" aria-live="polite" hidden></div><div class="ll-action-row" id="llActionRow" hidden></div>' +
        '<div class="ll-chips" id="llChips" role="list"></div>' +
        '<p class="ll-mic-note" id="llMicNote" role="status"></p>' +
        '<form class="ll-composer" id="llForm">' +
          '<input class="ll-input" id="llInput" type="text" maxlength="220" autocomplete="off">' +
          '<button class="ll-send-btn" id="llSendBtn" type="submit">Send</button>' +
        '</form>' +
      '</div>' +
      '<div class="ll-callbar" id="llCallbar" hidden>' +
        '<button type="button" class="ll-ctl" id="llVoiceBtn" aria-label="Voice">' +
          '<span class="ll-ctl-ico"><span class="ll-voice-dots"><i class="p"></i><i class="t"></i></span></span>' +
          '<span class="ll-ctl-label" id="llVoiceLabel">Voice</span>' +
        '</button>' +
        '<button type="button" class="ll-ctl" id="llMenuBtn" aria-pressed="false" aria-label="Menu">' +
          '<span class="ll-ctl-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h16"></path><path d="M4 12h16"></path><path d="M4 19h10"></path></svg></span>' +
          '<span class="ll-ctl-label" id="llMenuLabel">Menu</span>' +
        '</button>' +
        '<button type="button" class="ll-mic-btn" id="llMicBtn" aria-pressed="false" aria-label="Talk to Lumi">' + ICON_MIC + '</button><button type="button" class="ll-ctl ll-ctl-stop" id="llStopBtn" aria-label="Stop" hidden><span class="ll-ctl-ico">■</span><span class="ll-ctl-label" id="llStopLabel">Stop</span></button>' +
        '<button type="button" class="ll-ctl" id="llTypeBtn" aria-pressed="false" aria-label="Type">' +
          '<span class="ll-ctl-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="6" width="20" height="12" rx="2"></rect><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"></path></svg></span>' +
          '<span class="ll-ctl-label" id="llTypeLabel">Type</span>' +
        '</button>' +
        '<button type="button" class="ll-ctl ll-ctl-end" id="llEndBtn" aria-label="End call">' +
          '<span class="ll-ctl-ico">✕</span>' +
          '<span class="ll-ctl-label" id="llEndLabel">End</span>' +
        '</button>' +
      '</div>';

    panel.appendChild(card);
    panel.appendChild(compat);

    stageEl = card.querySelector("#llStage");
    canvas = card.querySelector("#llCanvas");
    ctx = canvas.getContext("2d");
    avatarFrame = card.querySelector("#llAvatarFrame");
    statusText = card.querySelector("#llStatusText");
    sidePinkBtn = card.querySelector("#llSidePink");
    sideTurqBtn = card.querySelector("#llSideTurq");
    muteBtn = card.querySelector("#llMuteBtn");
    listenBtn = card.querySelector("#llListenBtn");
    stopBtn = card.querySelector("#llStopBtn");
    recBoxEl = card.querySelector("#llRecBox");
    actionRowEl = card.querySelector("#llActionRow");
    closeBtn = card.querySelector("#llCloseBtn");
    langFiBtn = card.querySelector("#llLangFi");
    langEnBtn = card.querySelector("#llLangEn");
    subtitleEl = card.querySelector("#llSubtitle");
    subtitleTextEl = card.querySelector("#llSubtitleText");
    welcomeEl = card.querySelector("#llWelcome");
    startBtn = card.querySelector("#llStartBtn");
    menuSheetEl = card.querySelector("#llMenuSheet");
    menuHideBtn = card.querySelector("#llMenuHide");
    canvasTitleEl = card.querySelector("#llCanvasTitle");
    canvasCountEl = card.querySelector("#llCanvasCount");
    drinkGridEl = card.querySelector("#llDrinkGrid");
    canvasNoteEl = card.querySelector("#llCanvasNote");
    detailEl = card.querySelector("#llDetail");
    typeDrawerEl = card.querySelector("#llTypeDrawer");
    chipsEl = card.querySelector("#llChips");
    micNoteEl = card.querySelector("#llMicNote");
    micBtn = card.querySelector("#llMicBtn");
    inputEl = card.querySelector("#llInput");
    sendBtn = card.querySelector("#llSendBtn");
    formEl = card.querySelector("#llForm");
    voiceBtn = card.querySelector("#llVoiceBtn");
    menuBtn = card.querySelector("#llMenuBtn");
    typeBtn = card.querySelector("#llTypeBtn");
    endBtn = card.querySelector("#llEndBtn");
    callbarEl = card.querySelector("#llCallbar");

    bindEvents();
  }

  /* ---------- Live floating subtitle (replaces the scrolling chat wall) ---------- */

  function escHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function redactBlockedDisplay(text) {
    var s = String(text == null ? "" : text);
    var blocked = /lumi\s+ai|ai\s+barista/i.test(s) || /\bFI\d{2}(?:\s?\d{4}){3}\s?\d{2}\b/i.test(s) || /\b\d{4}\s\d{4}\s\d{4}\s\d{2,4}\b/.test(s) || /\b[A-Z]{2}\d{2}(?:\s?[A-Z0-9]{4}){3,7}(?:\s?[A-Z0-9]{1,4})?\b/.test(s) || /[a-z0-9._%+-]+@gmail\.com/i.test(s);
    if (blocked) {
      return state.lang === "fi"
        ? "Autan mielelläni Smart Cafén asioissa."
        : "I'm happy to help with Smart Café.";
    }
    return s;
  }

  function setSubtitle(text, who) {
    if (!subtitleEl) return;
    state.subtitle = redactBlockedDisplay(text);
    state.subtitleWho = who || "lumi";
    state.subtitleIsIntro = state.subtitleWho === "lumi" && isIntroText(state.subtitle);
    subtitleTextEl.textContent = state.subtitle;
    subtitleEl.setAttribute("data-who", state.subtitleWho);
    subtitleEl.classList.remove("is-interim");
    subtitleEl.hidden = !state.subtitle || state.phase !== "active";
  }

  function setInterim(text) {
    if (!subtitleEl) return;
    if (text) {
      /* PR #39: live word-by-word caption — textContent only, never innerHTML */
      subtitleTextEl.textContent = text;
      subtitleEl.setAttribute("data-who", "interim");
      subtitleEl.classList.add("is-interim");
      subtitleEl.hidden = state.phase !== "active";
    } else {
      subtitleTextEl.textContent = state.subtitle || "";
      subtitleEl.setAttribute("data-who", state.subtitleWho || "lumi");
      subtitleEl.classList.remove("is-interim");
      subtitleEl.hidden = !state.subtitle || state.phase !== "active";
    }
  }

  /* PR #39: cancel a pending "Thinking" reply (Stop, End, close, mute, tab hide, new mic tap) */
  function cancelThinking() {
    state.thinkSeq = (state.thinkSeq || 0) + 1;
    if (state.thinkTimer) { clearTimeout(state.thinkTimer); state.thinkTimer = null; }
    if (subtitleEl) subtitleEl.classList.remove("is-thinking");
  }

  /* ---------- Voice, Instant Interrupt & Recognition ---------- */
  function setMode(m) {
    state.mode = m;
    if (panel) panel.setAttribute("data-ll-state", m);
    var L = (COPY[state.lang] || COPY.en);
    if (statusText) {
      statusText.textContent = m === "listening" ? L.listening : m === "thinking" ? (L.thinking || (state.lang === "fi" ? "Mietin…" : "Thinking…")) : m === "speaking" ? L.speaking : L.ready;
    }
    if (micBtn) micBtn.setAttribute("aria-pressed", m === "listening" ? "true" : "false");
    if (stopBtn) {
      var showStop = (m === "listening" || m === "thinking" || m === "speaking" || state.talkingMode);
      stopBtn.hidden = !showStop;
      stopBtn.style.display = showStop ? "" : "none";
    }
    var corner = document.getElementById("scv9LumiCorner");
    if (corner) corner.setAttribute("data-speaking", m === "speaking" ? "true" : "false");
  if (homeVfx) homeVfx.setSpeaking(m === "speaking");
  }


  function stopMediaTracks() {
    var streams = [];
    if (state.mediaStream) streams.push(state.mediaStream);
    if (state.recog && state.recog.stream) streams.push(state.recog.stream);
    streams.forEach(function (stream) {
      try {
        var tracks = stream && stream.getTracks ? stream.getTracks() : [];
        for (var i = 0; i < tracks.length; i++) {
          try { tracks[i].stop(); } catch (e) {}
        }
      } catch (e) {}
    });
    state.mediaStream = null;
  }

  function releaseMicHardware() {
    state.talkingMode = false;
    stopMediaTracks();
    stopRecognition();
  }

  function stopRecognition() {
    stopMediaTracks();
    if (state.recog) {
      var r = state.recog;
      state.recog = null;
      detachRecognition(r);
    }
    state.listening = false;
    state.micStarting = false;
  }

  function interruptAll(keepRecog) {
    cancelThinking();
    if (state.speakTimer) {
      clearTimeout(state.speakTimer);
      state.speakTimer = null;
    }
    if (window.SCLumiVoice && window.SCLumiVoice.stop) {
      try { window.SCLumiVoice.stop(); } catch (e) {}
    }
    if (window.SCLumiBrain && typeof window.SCLumiBrain.stopSpeech === "function") {
      try { window.SCLumiBrain.stopSpeech(); } catch (e) {}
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

  function syncVoiceCapabilities() {
    var B = window.SCLumiBrain;
    var hasSR = B ? B.hasSpeechRecognition() : !!(window.SpeechRecognition || window.webkitSpeechRecognition);
    var hasTTS = B ? B.hasSpeechSynthesis() : !!(window.speechSynthesis && typeof window.SpeechSynthesisUtterance === "function");
    if (micBtn) {
      micBtn.hidden = !hasSR;
      micBtn.style.display = hasSR ? "" : "none";
    }
    if (muteBtn) {
      muteBtn.hidden = !hasTTS;
      muteBtn.style.display = hasTTS ? "" : "none";
    }
    if (listenBtn) {
      listenBtn.hidden = !hasTTS;
      listenBtn.style.display = hasTTS ? "" : "none";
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

  function speakText(text, speakLang) {
    text = cleanSpeechText(text);
    interruptAll(false);
    var lang = speakLang || state.lang;
    state.lastSpokenText = String(text || "");
    state.lastSpokenLang = lang;
    var B = window.SCLumiBrain;
    var hasTTS = B ? B.hasSpeechSynthesis() : !!(window.speechSynthesis && typeof window.SpeechSynthesisUtterance === "function");
    var neuralOk = !!(B && typeof B.neuralKeyFor === "function" && B.neuralKeyFor(text, lang));
    if (state.muted || !text || (!hasTTS && !neuralOk)) {
      setMode("idle");
      return;
    }
    var estMs = Math.max(4000, text.length * 95 + 4000);
    setMode("speaking");
    state.speakPulse = 0.85;
    var speakDone = false;

    function armSpeakTimer() {
      if (state.speakTimer) { clearTimeout(state.speakTimer); state.speakTimer = null; }
      state.speakTimer = setTimeout(finishSpeak, estMs);
    }

    function finishSpeak() {
      if (speakDone) return;
      speakDone = true;
      if (state.speakTimer) { clearTimeout(state.speakTimer); state.speakTimer = null; }
      state.speakPulse = 0;
      if (state.mode === "speaking") setMode("idle");
      if (state.talkingMode && state.open && !state.muted && state.silentTurns < 2 && B && B.hasSpeechRecognition()) {
        setTimeout(function () {
          if (state.talkingMode && state.open && state.mode === "idle") {
            startMic(true);
          }
        }, 260);
      }
    }

    if (B && typeof B.speak === "function") {
      B.speak(text, {
        lang: lang,
        side: state.side,
        onStart: function () { setMode("speaking"); state.speakPulse = 0.9; },
        onBoundary: function () { state.speakPulse = 0.65 + Math.random() * 0.35; if (!speakDone) armSpeakTimer(); },
        onEnd: finishSpeak
      });
    } else if (window.speechSynthesis && typeof window.SpeechSynthesisUtterance === "function") {
      try {
        var ut = new SpeechSynthesisUtterance(text);
        ut.lang = lang === "fi" ? "fi-FI" : "en-GB";
        var v = pickAdultVoice(lang, state.side);
        if (v) ut.voice = v;
        /* PR #34 Muse voice: slower, clearer, warm adult delivery */
        ut.pitch = state.side === "pink" ? 1.15 : 0.90;
        ut.rate = 0.92;
        ut.onstart = function () { setMode("speaking"); state.speakPulse = 0.9; };
        ut.onboundary = function () { state.speakPulse = 0.65 + Math.random() * 0.35; if (!speakDone) armSpeakTimer(); };
        ut.onend = ut.onerror = finishSpeak;
        window.speechSynthesis.speak(ut);
      } catch (e) {}
    }

    armSpeakTimer();
  }

  function micErrorMessage(code) {
    var L = (COPY[state.lang] || COPY.en);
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

  /* Pause background music for the mic without touching the visitor's saved music preference */
  function pauseAmbientForMic() {
    try {
      var amb = window.SCAmbientMusic && window.SCAmbientMusic.audio;
      if (amb && !amb.paused) {
        amb.pause();
        state.ambientPausedByLumi = true;
      }
    } catch (e) {}
  }

  function resumeAmbientIfPausedByLumi() {
    if (!state.ambientPausedByLumi) return;
    state.ambientPausedByLumi = false;
    try {
      var api = window.SCAmbientMusic;
      var amb = api && api.audio;
      if (amb && amb.paused) {
        var p = amb.play();
        if (p && p.catch) p.catch(function () {});
      }
    } catch (e) {}
  }

  function focusTypeInput() {
    if (!inputEl) return;
    try { inputEl.focus({ preventScroll: true }); } catch (e) { try { inputEl.focus(); } catch (e2) {} }
  }

  function showMicNote(code, msg) {
    state.micNoteCode = code || "";
    if (micNoteEl) micNoteEl.textContent = msg || "";
  }

  /* Mic tap: everything here runs synchronously inside the user gesture so iOS Safari allows rec.start(). */
  function startMic(isAutoRestart) {
    var L = (COPY[state.lang] || COPY.en);

    if (!isAutoRestart) {
      if (state.listening || state.mode === "listening") {
        state.talkingMode = false;
        state.silentTurns = 0;
      } else {
        state.talkingMode = true;
        state.silentTurns = 0;
      }
    }
    /* Second tap while listening = stop cleanly */
    if (state.listening || state.mode === "listening") {
      var old = state.recog;
      state.recog = null;
      detachRecognition(old);
      state.listening = false;
      state.micStarting = false;
      setInterim("");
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
    if (window.SCLumiBrain && typeof window.SCLumiBrain.stopSpeech === "function") {
      try { window.SCLumiBrain.stopSpeech(); } catch (e) {}
    }
    if (window.speechSynthesis) {
      try { window.speechSynthesis.cancel(); } catch (e) {}
    }
    /* Avoid an audio-session conflict with background music: pause it synchronously */
    pauseAmbientForMic();
    state.speakPulse = 0;
    if (state.recog) {
      var prev = state.recog;
      state.recog = null;
      detachRecognition(prev);
    }
    state.listening = false;
    if (state.mode === "speaking") setMode("idle");
    showMicNote("", "");

    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      showMicNote("unsupported", L.micUnsupported);
      setMode("idle");
      setTypeOpen(true);
      focusTypeInput();
      return;
    }

    var r;
    try {
      r = new SR();
    } catch (e) {
      showMicNote("unsupported", L.micUnsupported);
      setMode("idle");
      setTypeOpen(true);
      focusTypeInput();
      return;
    }
    state.recog = r;
    try {
      r.lang = SC_G ? SC_G.getBcp47(state.lang) : (state.lang === "fi" ? "fi-FI" : "en-US");
      r.interimResults = true;
      r.continuous = false;
      r.maxAlternatives = 1;
    } catch (e) {}

    r.onstart = function () {
      if (state.recog !== r) return;
      state.micStarting = false;
      state.listening = true;
      setMode("listening");
      showMicNote("", "");
    };
    r.onresult = function (ev) {
      if (state.recog !== r) return;
      /* PR #39: accumulate every final + interim piece from the start of this utterance */
      var interim = "";
      var finalTxt = "";
      var join = function (a, b) {
        a = String(a || ""); b = String(b || "");
        if (!a) return b;
        if (!b) return a;
        return /\s$/.test(a) || /^\s/.test(b) ? a + b : a + " " + b;
      };
      for (var i = 0; i < ev.results.length; i++) {
        var res = ev.results[i];
        var tr = res && res[0] ? String(res[0].transcript || "") : "";
        if (res && res.isFinal) finalTxt = join(finalTxt, tr);
        else interim = join(interim, tr);
      }
      var liveCaption = join(finalTxt, interim).replace(/\s+/g, " ").trim();
      if (finalTxt.trim()) {
        if (r.__llFinalHandled) return; /* one reply per utterance */
        r.__llFinalHandled = true;
        state.silentTurns = 0;
        state.recog = null;
        state.listening = false;
        state.micStarting = false;
        detachRecognition(r);
        handlePrompt(finalTxt.replace(/\s+/g, " ").trim(), "");
      } else if (liveCaption) {
        setInterim(liveCaption);
      }
    };
    r.onerror = function (ev) {
      if (state.recog !== r) return;
      var code = ev && ev.error ? ev.error : "";
      state.recog = null;
      state.listening = false;
      state.micStarting = false;
      if (code === "no-speech") {
        state.silentTurns += 1;
        if (state.silentTurns >= 2) state.talkingMode = false;
      } else {
        state.talkingMode = false;
      }
      showMicNote(code, micErrorMessage(code));
      setInterim("");
      setMode("idle");
      if (code === "service-not-allowed" || code === "audio-capture" || code === "not-allowed" || code === "no-speech") {
        /* iPhone Safari / WebKit: never leave a stuck or silent call — open Type and invite dictation or typing */
        state.talkingMode = false;
        setTypeOpen(true);
        focusTypeInput();
      }
    };
    r.onend = function () {
      if (state.recog !== r) return;
      state.recog = null;
      state.listening = false;
      state.micStarting = false;
      setInterim("");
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
      showMicNote(nm === "NotAllowedError" ? "not-allowed" : "aborted", nm === "NotAllowedError" ? L.micNotAllowed : L.micAborted);
      setTypeOpen(true);
      focusTypeInput();
    }
  }

  /* ---------- Conversation & Shared Menu Canvas ---------- */
  function isIntroText(text) {
    var t = String(text || "").trim();
    return Object.keys(COPY).some(function (k) { return COPY[k] && COPY[k].intro === t; });
  }
  function locDrinkName(d, lang) {
    if (!d) return "";
    if (lang === "fi" && d.fi) return d.fi;
    if (lang === "en") return d.en;
    if (window.SC_I18N_GLOBAL && typeof window.SC_I18N_GLOBAL.drinkName === "function") {
      return window.SC_I18N_GLOBAL.drinkName(d.id, lang, d.en);
    }
    return d.en;
  }
  function formatCanvasCount(L, n) {
    if (typeof L.canvasCount === "function") return L.canvasCount(n);
    if (typeof L.canvasCount === "string") return L.canvasCount.replace(/\{n\}/g, String(n));
    return n + (n === 1 ? " drink" : " drinks");
  }

  function renderCanvas() {
    var L = (COPY[state.lang] || COPY.en);
    canvasTitleEl.textContent = state.canvasIsMatches ? L.canvasMatches : L.canvasFeatured;
    canvasCountEl.textContent = formatCanvasCount(L, state.activeDrinks.length);
    canvasNoteEl.textContent = L.canvasNote;

    drinkGridEl.innerHTML = state.activeDrinks.map(function (id) {
      var d = byId(id);
      if (!d) return "";
      var w = WELLNESS[id] || { s: "classic", c: "medium", oat: false };
      var nm = locDrinkName(d, state.lang);
      var serve = id === "pk" ? L.serveIced : d.multi ? L.serveMulti : L.serveHot;
      return (
        '<button type="button" class="ll-drink-card" data-ll-drink="' + id + '">' +
          '<div class="ll-cup-wrap"><img src="' + assetUrl("assets/lower/d-" + id + ".webp") + '" alt="' + nm.replace(/"/g, "&quot;") + '" loading="lazy"></div>' +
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
    if (!state.menuOpen) setMenuOpen(true);
    state.detailId = id;
    var L = (COPY[state.lang] || COPY.en);
    var w = WELLNESS[id] || { s: "classic", c: "medium", oat: false };
    var nm = locDrinkName(d, state.lang);
    var desc = state.lang === "fi" ? d.dfi : d.den;
    var serve = id === "pk" ? L.serveIced : d.multi ? L.serveMulti : L.serveHot;
    var priceStr = d.price ? ("€" + d.price.toFixed(2).replace(".", ",")) : L.tbc;
    var openStr = d.open ? ("€" + d.open.toFixed(2).replace(".", ",")) : L.tbc;

    detailEl.innerHTML =
      '<button type="button" class="ll-detail-back" id="llDetailBack">' + L.back + '</button>' +
      '<div class="ll-detail-hero">' +
        '<img src="' + assetUrl("assets/lower/d-" + id + ".webp") + '" alt="' + nm.replace(/"/g, "&quot;") + '">' +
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
    var scroll = document.getElementById("llBody");
    if (scroll) scroll.scrollTop = 0;
    var backBtn = detailEl.querySelector("#llDetailBack");
    if (backBtn) backBtn.addEventListener("click", closeDrinkDetail);
  }

  function closeDrinkDetail() {
    state.detailId = null;
    if (detailEl) detailEl.hidden = true;
  }

  function renderChips() {
    var L = (COPY[state.lang] || COPY.en);
    chipsEl.innerHTML = L.chips.map(function (c) {
      return '<button type="button" class="ll-chip" data-ll-chip="' + c.id + '" data-active="' + (state.activeChip === c.id ? "true" : "false") + '">' + c.label + '</button>';
    }).join("");
  }

  function storeHref() {
    return ASSET_PREFIX ? "#products" : "store/#products";
  }

  function renderActionRow() {
    if (!actionRowEl) return;
    var L = COPY[state.lang] || COPY.en;
    var html = "";
    if (state.lastActions && state.lastActions.length) {
      html += state.lastActions.map(function (a) {
        var href = String(a.href || "");
        if (!/^(mailto:|tel:|https:\/\/|\/|#|[a-z0-9._-])/i.test(href) || /^javascript:/i.test(href)) href = "#";
        return '<a class="ll-action-pill" href="' + escHtml(href) + '">' + escHtml(a.label) + '</a>';
      }).join("");
    }
    if (state.lastBags && state.lastBags.length) {
      html += state.lastBags.slice(0, 3).map(function (b) {
        var nm = state.lang === "fi" ? b.fi : b.en;
        return '<a class="ll-action-pill ll-bag-pill" href="' + storeHref() + '" data-ll-store-link="1">' + nm + ' · ' + L.recOpenStore + '</a>';
      }).join("");
    }
    if (state.lastFallbackChips && state.lastFallbackChips.length) {
      html += state.lastFallbackChips.map(function (c) {
        return '<button type="button" class="ll-action-pill" data-ll-chip="' + c.id + '">' + c.label + '</button>';
      }).join("");
    }
    actionRowEl.innerHTML = html;
    actionRowEl.hidden = !html;
  }

  function openRecommender() {
    state.recOpen = true;
    state.recStep = 0;
    state.recPrefs = {};
    setTypeOpen(true);
    setMenuOpen(false);
    renderRecommender();
  }

  function closeRecommender() {
    state.recOpen = false;
    if (recBoxEl) { recBoxEl.hidden = true; recBoxEl.innerHTML = ""; }
  }

  function renderRecommender() {
    if (!recBoxEl) return;
    if (!state.recOpen || !window.SCLumiBrain) {
      recBoxEl.hidden = true;
      return;
    }
    var B = window.SCLumiBrain;
    var L = COPY[state.lang] || COPY.en;
    var stepObj;
    if (state.recPrefs.mode === "home" && state.recStep === 1) {
      stepObj = B.getHomeBagStep(state.lang);
    } else {
      var steps = B.getRecommenderSteps(state.lang);
      stepObj = steps[state.recStep];
    }
    if (!stepObj) {
      finishRecommender();
      return;
    }
    var btns = stepObj.options.map(function (o) {
      return '<button type="button" class="ll-rec-opt" data-ll-rec-key="' + stepObj.key + '" data-ll-rec-val="' + o.value + '">' + o.label + '</button>';
    }).join("");
    var skipBtn = state.recStep > 0
      ? '<button type="button" class="ll-rec-skip" data-ll-rec-skip="1">' + L.recSkip + '</button>'
      : '';
    recBoxEl.innerHTML =
      '<div class="ll-rec-head"><span>' + stepObj.title + '</span>' + skipBtn + '</div>' +
      '<div class="ll-rec-opts">' + btns + '</div>';
    recBoxEl.hidden = false;
  }

  function finishRecommender() {
    var B = window.SCLumiBrain;
    if (!B) return;
    var result = B.recommend(state.recPrefs, state.lang);
    state.recOpen = false;
    if (recBoxEl) { recBoxEl.hidden = true; recBoxEl.innerHTML = ""; }
    state.lastActions = [];
    state.lastFallbackChips = [];
    state.lastBags = result.bags || [];
    renderActionRow();
    setSubtitle(result.text, "lumi");
    speakText(result.text, state.lang);
    if (result.drinks && result.drinks.length) {
      state.activeDrinks = result.drinks.map(function (d) { return d.id; });
      state.canvasIsMatches = true;
      renderCanvas();
      setMenuOpen(true);
      openDrinkDetail(result.drinks[0].id);
    } else if (result.bags && result.bags.length) {
      setTypeOpen(true);
    }
  }

  function deliverReply(text, res) {
    state.lastActions = res.actions || [];
    state.lastBags = res.bags || [];
    state.lastFallbackChips = res.chips || [];
    renderActionRow();
    if (res.openRecommender) {
      openRecommender();
    } else {
      closeRecommender();
    }
    if (res.ids && res.ids.length) {
      state.activeDrinks = res.ids;
      state.canvasIsMatches = true;
      renderCanvas();
      setMenuOpen(true);
      setTypeOpen(false);
    } else if (state.lastActions.length || state.lastBags.length || state.lastFallbackChips.length) {
      setTypeOpen(true);
    }
    setSubtitle(redactBlockedDisplay(text), "user");
    if (state.subtitleTimer) clearTimeout(state.subtitleTimer);
    state.subtitleTimer = setTimeout(function () {
      state.subtitleTimer = null;
      setSubtitle(res.text, "lumi");
    }, 320);
    speakText(res.text, res.lang || state.lang);
  }

  function handlePrompt(text, chipId) {
    interruptAll(false);
    closeDrinkDetail();
    state.activeChip = chipId || "";
    renderChips();
    /* PR #39: crisp Thinking state right after the final transcript / typed submit, before Lumi answers */
    setInterim("");
    setSubtitle(text, "user");
    setMode("thinking");
    if (subtitleEl) subtitleEl.classList.add("is-thinking");
    var seq = state.thinkSeq;
    state.thinkTimer = setTimeout(function () {
      state.thinkTimer = null;
      if (seq !== state.thinkSeq || !state.open) return;
      if (subtitleEl) subtitleEl.classList.remove("is-thinking");
      answerPrompt(text, chipId);
    }, 450);
  }

  function answerPrompt(text, chipId) {
    var localRes = buildReply(text, chipId);
    if (LUMI_LIVE_ENDPOINT && !chipId) {
      setSubtitle(text, "user");
      fetchLiveLumiAnswer(text, detectQueryLang(String(text || "").toLowerCase())).then(function (live) {
        deliverReply(text, live ? { text: live.text, ids: live.ids || localRes.ids } : localRes);
      });
      return;
    }
    deliverReply(text, localRes);
  }

  /* ---------- Call Card states ---------- */
  function setPhase(phase) {
    state.phase = phase === "active" ? "active" : "welcome";
    if (panel) panel.setAttribute("data-ll-phase", state.phase);
    if (welcomeEl) welcomeEl.hidden = state.phase !== "welcome";
    if (callbarEl) callbarEl.hidden = state.phase !== "active";
    if (state.phase !== "active") {
      setTypeOpen(false);
      setMenuOpen(false);
    }
    if (subtitleEl) subtitleEl.hidden = state.phase !== "active" || !state.subtitle;
  }

  function setMenuOpen(open) {
    state.menuOpen = !!open && state.phase === "active";
    if (panel) panel.setAttribute("data-ll-menu", state.menuOpen ? "open" : "closed");
    if (menuSheetEl) menuSheetEl.setAttribute("aria-hidden", state.menuOpen ? "false" : "true");
    if (menuBtn) menuBtn.setAttribute("aria-pressed", state.menuOpen ? "true" : "false");
    if (!state.menuOpen) closeDrinkDetail();
  }

  function setTypeOpen(open) {
    state.typeOpen = !!open && state.phase === "active";
    if (panel) panel.setAttribute("data-ll-type", state.typeOpen ? "open" : "closed");
    if (typeDrawerEl) typeDrawerEl.hidden = !state.typeOpen;
    if (typeBtn) typeBtn.setAttribute("aria-pressed", state.typeOpen ? "true" : "false");
  }

  /* Unlock speechSynthesis inside the user tap (iOS Safari requirement) */
  function unlockSpeech() {
    if (!window.speechSynthesis || typeof window.SpeechSynthesisUtterance !== "function") return;
    try {
      if (window.speechSynthesis.paused) window.speechSynthesis.resume();
    } catch (e) {}
  }

  function startConversation() {
    unlockSpeech();
    setPhase("active");
    state.greeted = true;
    state.introCount = (state.introCount || 0) + 1;
    setSubtitle((COPY[state.lang] || COPY.en).intro, "lumi");
    speakText((COPY[state.lang] || COPY.en).intro);
    var B = window.SCLumiBrain;
    var hasSR = B ? B.hasSpeechRecognition() : !!(window.SpeechRecognition || window.webkitSpeechRecognition);
    if (!hasSR) {
      var L = COPY[state.lang] || COPY.en;
      setTypeOpen(true);
      showMicNote("unsupported", L.micUnsupported);
      setTimeout(function () { if (state.open && state.phase === "active") focusTypeInput(); }, 60);
    }
    if (homeVfx) homeVfx.burst(22);
  }

  /* ---------- Full-stage Canvas: audio-reactive halo rings + Nordic snow / aurora particles ---------- */
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)");
  var particles = [];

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
    if (!canvas || !stageEl) return false;
    var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    var rect = stageEl.getBoundingClientRect();
    var w = Math.max(1, Math.round(rect.width));
    var h = Math.max(1, Math.round(rect.height));
    var px = Math.round(w * dpr), py = Math.round(h * dpr);
    if (canvas.width !== px || canvas.height !== py) {
      canvas.width = px;
      canvas.height = py;
    }
    state.dpr = dpr;
    return true;
  }

  function seedParticles(w, h) {
    particles = [];
    var n = 34;
    for (var i = 0; i < n; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 0.8 + Math.random() * 1.8,
        vy: 6 + Math.random() * 14,
        vx: (Math.random() - 0.5) * 8,
        ph: Math.random() * Math.PI * 2,
        tint: Math.random()
      });
    }
  }

  function drawFrame(now) {
    if (!state.open || document.hidden) {
      state.rafId = 0;
      return;
    }
    resizeCanvas();
    var dpr = state.dpr || 1;
    var w = canvas.width, h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    var reduced = !!(reduceMotion && reduceMotion.matches);
    var t = (now || performance.now()) / 1000;

    /* Portrait centre relative to the stage */
    var sr = stageEl.getBoundingClientRect();
    var pr = avatarFrame.getBoundingClientRect();
    var cx = (pr.left + pr.width / 2 - sr.left) * dpr;
    var cy = (pr.top + pr.height / 2 - sr.top) * dpr;
    var prR = (pr.width / 2) * dpr;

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
    var secondary = pink ? "255,179,209" : "255,111,165";

    /* Nordic snow / aurora particles drifting across the stage */
    if (!particles.length || state.pw !== w || state.ph !== h) {
      seedParticles(w, h);
      state.pw = w; state.ph = h;
      state.lastT = t;
    }
    var dt = Math.min(0.05, Math.max(0, t - (state.lastT || t)));
    state.lastT = t;
    for (var p = 0; p < particles.length; p++) {
      var pt = particles[p];
      if (!reduced) {
        pt.y += pt.vy * dt * dpr;
        pt.x += (pt.vx + Math.sin(t * 0.7 + pt.ph) * 6) * dt * dpr;
        if (pt.y > h + 4) { pt.y = -4; pt.x = Math.random() * w; }
        if (pt.x < -4) pt.x = w + 4; else if (pt.x > w + 4) pt.x = -4;
      }
      var tw = 0.35 + 0.3 * Math.sin(t * 1.6 + pt.ph);
      var col = pt.tint < 0.45 ? primary : pt.tint < 0.7 ? secondary : "235,244,255";
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, pt.r * dpr, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(" + col + "," + Math.max(0.08, tw).toFixed(3) + ")";
      ctx.fill();
    }

    /* Outer aurora glow around Lumi */
    var glowR = prR * 1.75;
    var grad = ctx.createRadialGradient(cx, cy, prR * 0.8, cx, cy, glowR);
    grad.addColorStop(0, "rgba(" + primary + "," + (0.16 + state.smoothLevel * 0.34).toFixed(3) + ")");
    grad.addColorStop(0.6, "rgba(" + secondary + "," + (0.07 + state.smoothLevel * 0.18).toFixed(3) + ")");
    grad.addColorStop(1, "rgba(" + primary + ",0)");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy, glowR, 0, Math.PI * 2);
    ctx.fill();

    var baseR = prR + 10 * dpr;

    /* Reactive waveform aurora ring */
    var amp = reduced ? 0.5 : (1.5 + state.smoothLevel * (prR * 0.16));
    var steps = 120;
    ctx.beginPath();
    for (var i = 0; i <= steps; i++) {
      var a = (i / steps) * Math.PI * 2;
      var wave = Math.sin(a * 6 + t * 3.4) * 0.55 + Math.cos(a * 9 - t * 2.5) * 0.45;
      var rr = baseR + wave * amp;
      var x = cx + Math.cos(a) * rr;
      var y = cy + Math.sin(a) * rr;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.lineWidth = Math.max(2, 2.4 * dpr);
    ctx.strokeStyle = "rgba(" + primary + ",0.9)";
    ctx.stroke();

    /* Secondary counter-rotating Liquid Glass highlight arc */
    ctx.beginPath();
    ctx.arc(cx, cy, baseR + 12 * dpr, t * (reduced ? 0 : 0.9), t * (reduced ? 0 : 0.9) + Math.PI * 0.72);
    ctx.lineWidth = Math.max(1.5, 1.8 * dpr);
    ctx.strokeStyle = "rgba(" + secondary + ",0.7)";
    ctx.stroke();

    /* Listening: pulsing circular audio-wave halo */
    if (state.mode === "listening") {
      var pulse = reduced ? 0.5 : (t * 0.9) % 1;
      ctx.beginPath();
      ctx.arc(cx, cy, baseR + (14 + pulse * 26) * dpr, 0, Math.PI * 2);
      ctx.lineWidth = Math.max(1.5, 2 * dpr);
      ctx.strokeStyle = "rgba(" + secondary + "," + (0.6 * (1 - pulse)).toFixed(3) + ")";
      ctx.stroke();
    }

    /* Speaking: animated audio halo bars synced while speechSynthesis is speaking */
    if (state.mode === "speaking") {
      var bars = 56;
      var inner = baseR + 16 * dpr;
      ctx.lineCap = "round";
      for (var b = 0; b < bars; b++) {
        var ang = (b / bars) * Math.PI * 2 - Math.PI / 2;
        var osc = reduced ? 0.5 : Math.abs(Math.sin(t * 9 + b * 0.7) * 0.6 + Math.sin(t * 5.3 + b * 1.9) * 0.4);
        var len = (3 + osc * state.speakPulse * 18) * dpr;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(ang) * inner, cy + Math.sin(ang) * inner);
        ctx.lineTo(cx + Math.cos(ang) * (inner + len), cy + Math.sin(ang) * (inner + len));
        ctx.lineWidth = Math.max(1.5, 2.2 * dpr);
        ctx.strokeStyle = "rgba(" + (b % 2 ? secondary : primary) + ",0.8)";
        ctx.stroke();
      }
    }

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
    if (!card) return;
    state.lang = getPageLang();
    var L = (COPY[state.lang] || COPY.en);
    card.querySelector("#llTitle").textContent = L.title;
    sidePinkBtn.querySelector("span").textContent = L.pinkBtn;
    sideTurqBtn.querySelector("span").textContent = L.turqBtn;
    card.querySelector("#llStartLabel").textContent = L.start;
    inputEl.placeholder = L.placeholder;
    inputEl.setAttribute("aria-label", L.placeholder);
    sendBtn.textContent = L.send;
    menuHideBtn.textContent = L.hideMenu;
    card.querySelector("#llVoiceLabel").textContent = L.ctlVoice;
    card.querySelector("#llMenuLabel").textContent = L.ctlMenu;
    card.querySelector("#llTypeLabel").textContent = L.ctlType;
    card.querySelector("#llEndLabel").textContent = L.ctlEnd;
    voiceBtn.setAttribute("aria-label", L.ctlVoice + ": " + (state.side === "pink" ? L.pinkBtn : L.turqBtn));
    voiceBtn.setAttribute("data-side", state.side);
    menuBtn.setAttribute("aria-label", L.ctlMenu);
    typeBtn.setAttribute("aria-label", L.ctlType);
    endBtn.setAttribute("aria-label", L.ctlEnd);
    if (langFiBtn) langFiBtn.setAttribute("aria-pressed", state.lang === "fi" ? "true" : "false");
    if (langEnBtn) langEnBtn.setAttribute("aria-pressed", state.lang === "en" ? "true" : "false");
    sidePinkBtn.setAttribute("aria-pressed", state.side === "pink" ? "true" : "false");
    sideTurqBtn.setAttribute("aria-pressed", state.side === "turquoise" ? "true" : "false");
    muteBtn.setAttribute("aria-pressed", state.muted ? "true" : "false");
    muteBtn.textContent = state.muted ? "🔇" : "🔊";
    muteBtn.setAttribute("aria-label", state.muted ? L.unmuteLabel : L.muteLabel);
    closeBtn.setAttribute("aria-label", L.closeLabel);
    micBtn.setAttribute("aria-label", L.micLabel);
    if (listenBtn) { listenBtn.setAttribute("aria-label", L.ctlListen); listenBtn.setAttribute("title", L.ctlListen); }
    if (stopBtn) { stopBtn.setAttribute("aria-label", L.ctlStop); var sl = card.querySelector("#llStopLabel"); if (sl) sl.textContent = L.ctlStop; }
    syncVoiceCapabilities();
    if (state.recOpen) renderRecommender();
    renderActionRow();
    panel.setAttribute("data-ll-side", state.side);
    var avImg = card.querySelector("#llAvatarImg");
    if (avImg) {
      var targetSrc = assetUrl(state.side === "turquoise" ? "app/assets/lumi/lumi-turquoise.webp" : "app/assets/lumi/lumi-pink.webp");
      if (avImg.getAttribute("src") !== targetSrc) avImg.setAttribute("src", targetSrc);
      avImg.setAttribute("alt", state.side === "turquoise" ? "Turquoise Lumi" : "Pink Lumi");
    }
    if (homeVfx && homeVfx.setSide) homeVfx.setSide(state.side);
    setMode(state.mode);
    renderChips();
    renderCanvas();
    if (state.detailId) openDrinkDetail(state.detailId);
    if (state.subtitleIsIntro && state.subtitle !== L.intro) setSubtitle(L.intro, "lumi");
    else if (state.subtitleWho === "lumi" && state.subtitle) {
      /* Greeting caption from the brain must follow the selected language (EN <-> FI) */
      var greetEn = "Hi, I'm Lumi from Smart Café, from the happiest country in the world, Finland. Ask me about our 30 planned drinks";
      var greetFi = "Hei, olen Lumi Smart Cafésta, maailman onnellisimmasta maasta, Suomesta";
      var greetFiAlt = "Hei, olen Lumi Smart Cafésta, maailman onnellisimmasta maasta, Suomesta. Kysy minulta 30";
      if (state.lang === "fi" && state.subtitle.indexOf(greetEn) === 0) {
        setSubtitle("Hei, olen Lumi Smart Cafésta, maailman onnellisimmasta maasta, Suomesta. Kysy minulta 30 juomastamme, kahvipusseista, toimituslaatikoista, maksutavoista tai pyydä minua suosittelemaan juomaa!", "lumi");
      } else if (state.lang !== "fi" && (state.subtitle.indexOf(greetFi) === 0 || state.subtitle.indexOf(greetFiAlt) === 0) && state.subtitle.indexOf("Kysy minulta 30") !== -1) {
        setSubtitle("Hi, I'm Lumi from Smart Café, from the happiest country in the world, Finland. Ask me about our 30 planned drinks, matte-black coffee pouches, shipping boxes, payments, or let me recommend a drink for you!", "lumi");
      }
    }
    if (micNoteEl && micNoteEl.textContent && state.micNoteCode) {
      micNoteEl.textContent = micErrorMessage(state.micNoteCode);
    }
  }

  function setSide(side, skipThemeSync) {
    interruptAll(false);
    state.side = side === "turquoise" ? "turquoise" : "pink";
    syncUI();
    if (homeVfx && homeVfx.burst) homeVfx.burst(18);
    if (!skipThemeSync && getPageTheme() !== state.side) {
      var themeBtn = document.querySelector('[data-theme-set="' + state.side + '"], [data-store-theme="' + state.side + '"]');
      if (themeBtn) {
        themeBtn.click();
      } else {
        document.documentElement.setAttribute("data-theme", state.side);
        try {
          localStorage.setItem("sc-theme-v5", state.side);
          localStorage.setItem("smartcafe_theme", state.side);
        } catch (e) {}
      }
    }
  }

  if (SC_G) SC_G.mountSelectors(card);
  window.addEventListener("sc:langchange", function () { syncUI(); });
  function setSiteLang(lang) {
    if (SC_G) { SC_G.setLang(lang); return; }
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
    /* Every open starts on the Lotus-style welcome screen; the intro is spoken only after "Start conversation" */
    if (state.subtitleTimer) { clearTimeout(state.subtitleTimer); state.subtitleTimer = null; }
    state.subtitle = "";
    state.subtitleIsIntro = false;
    showMicNote("", "");
    setPhase("welcome");
    syncVoiceCapabilities();
    syncUI();
    startAnimation();
    homeVfxOpen(true);
  }

  function closePanel() {
    state.talkingMode = false;
    state.silentTurns = 0;
    releaseMicHardware();
    if (state.speakTimer) { clearTimeout(state.speakTimer); state.speakTimer = null; }
    closeRecommender();
    if (homeVfx) homeVfx.stop();
    interruptAll(false);
    if (state.subtitleTimer) { clearTimeout(state.subtitleTimer); state.subtitleTimer = null; }
    closeDrinkDetail();
    state.open = false;
    stopAnimation();
    setMenuOpen(false);
    setTypeOpen(false);
    resumeAmbientIfPausedByLumi();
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
      var recOpt = e.target.closest("[data-ll-rec-val]");
      if (recOpt) {
        var k = recOpt.getAttribute("data-ll-rec-key");
        var v = recOpt.getAttribute("data-ll-rec-val");
        state.recPrefs[k] = v;
        if (k === "bagUse") {
          finishRecommender();
        } else {
          state.recStep += 1;
          renderRecommender();
        }
        return;
      }
      if (e.target.closest("[data-ll-rec-skip]")) {
        state.recStep += 1;
        renderRecommender();
        return;
      }
      if (e.target.closest("[data-ll-store-link]") && ASSET_PREFIX) {
        closePanel();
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
    if (langFiBtn) langFiBtn.addEventListener("click", function () { setSiteLang("fi"); });
    if (langEnBtn) langEnBtn.addEventListener("click", function () { setSiteLang("en"); });

    startBtn.addEventListener("click", startConversation);

    voiceBtn.addEventListener("click", function () {
      setSide(state.side === "pink" ? "turquoise" : "pink");
    });
    menuBtn.addEventListener("click", function () { setMenuOpen(!state.menuOpen); });
    menuHideBtn.addEventListener("click", function () { setMenuOpen(false); });
    typeBtn.addEventListener("click", function () {
      setTypeOpen(!state.typeOpen);
      if (state.typeOpen) focusTypeInput();
    });
    endBtn.addEventListener("click", closePanel);

    muteBtn.addEventListener("click", function () {
      state.muted = !state.muted;
      if (state.muted) { state.talkingMode = false; releaseMicHardware(); interruptAll(false); }
      syncUI();
    });
    if (listenBtn) {
      listenBtn.addEventListener("click", function () {
        state.muted = false;
        syncUI();
        var toSpeak = state.lastSpokenText || state.subtitle || (COPY[state.lang] || COPY.en).intro;
        speakText(toSpeak, state.lastSpokenLang || state.lang);
      });
    }
    if (stopBtn) {
      stopBtn.addEventListener("click", function () {
        state.talkingMode = false;
        state.silentTurns = 0;
        releaseMicHardware();
        interruptAll(false);
        setMode("idle");
      });
    }

    micBtn.addEventListener("click", function () { startMic(false); }); /* click event must not count as an auto-restart */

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
      else if (state.menuOpen) setMenuOpen(false);
      else closePanel();
    }
  });

  function pauseVoiceForBackground() {
    releaseMicHardware();
    interruptAll(false);
    if (state.speakTimer) { clearTimeout(state.speakTimer); state.speakTimer = null; }
    setMode("idle");
  }

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) {
      pauseVoiceForBackground();
      stopAnimation();
    } else if (state.open) startAnimation();
    if (homeVfx) { if (document.hidden) homeVfx.stop(); else if (state.open) homeVfx.start(); }
  });

  window.addEventListener("pagehide", function () {
    pauseVoiceForBackground();
  });


  /* ---------- Lumi 3D Spatial Stage + Nordic Aurora Particle VFX (in-house canvas) ---------- */
  var vfxReduce = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
  function vfxReduced() { return !!(vfxReduce && vfxReduce.matches); }

  function createLumiVfx(opts) {
    var stage = null, tilt = null, canvas = null, ctx = null;
    var raf = 0, tiltRaf = 0, lastT = 0, t0 = 0;
    var sparks = [], steam = [], bursts = [], ripples = [];
    var rx = 0, ry = 0, trx = 0, trY = 0;
    var speaking = false, wasSpeaking = false, rippleClock = 0;
    var W = 0, H = 0, dpr = 1, bound = false;
    var PINK = "255,111,165", TURQ = "0,201,210", ICE = "235,244,255"; var vfxSide = "pink";

    function visible() {
      if (document.hidden || !stage || !canvas) return false;
      if (opts.isVisible && !opts.isVisible()) return false;
      var r = stage.getBoundingClientRect();
      return r.width > 0 && r.height > 0;
    }

    function resize() {
      if (!stage || !canvas) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      var r = stage.getBoundingClientRect();
      W = Math.max(1, Math.round(r.width));
      H = Math.max(1, Math.round(r.height));
      var pw = Math.round(W * dpr), ph = Math.round(H * dpr);
      if (canvas.width !== pw || canvas.height !== ph) { canvas.width = pw; canvas.height = ph; }
    }

    function seed() {
      sparks = [];
      var n = W < 420 ? 26 : 38;
      for (var i = 0; i < n; i++) {
        sparks.push({
          x: Math.random(), y: Math.random(),
          r: 0.7 + Math.random() * 1.7,
          vy: 0.025 + Math.random() * 0.05,
          sway: 0.008 + Math.random() * 0.018,
          sp: 0.5 + Math.random() * 0.9,
          ph: Math.random() * Math.PI * 2,
          c: i % 3
        });
      }
      steam = [];
      for (var s = 0; s < 6; s++) {
        steam.push({ off: (s - 2.5) * 0.018, life: Math.random(), sp: 0.16 + Math.random() * 0.1, ph: Math.random() * Math.PI * 2 });
      }
    }

    function portraitBox() {
      var p = opts.portrait && opts.portrait();
      var sr = stage.getBoundingClientRect();
      if (!p) return { cx: W / 2, cy: H / 2, w: Math.min(W, H) * 0.6, h: Math.min(W, H) * 0.6 };
      var pr = p.getBoundingClientRect();
      return { cx: pr.left + pr.width / 2 - sr.left, cy: pr.top + pr.height / 2 - sr.top, w: pr.width, h: pr.height };
    }

    function star(x, y, r, rot) {
      ctx.beginPath();
      for (var i = 0; i < 8; i++) {
        var a = rot + (i * Math.PI) / 4;
        var rr = i % 2 === 0 ? r : r * 0.38;
        var px = x + Math.cos(a) * rr, py = y + Math.sin(a) * rr;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.closePath();
    }

    function draw(t, still) {
      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      var pb = portraitBox();
      var dt = still ? 0 : Math.min(0.05, Math.max(0, t - lastT));
      lastT = t;
      ctx.globalCompositeOperation = "lighter";

      /* Frosted aurora sparks drifting upward with gentle sine sway */
      for (var i = 0; i < sparks.length; i++) {
        var s = sparks[i];
        if (!still) {
          s.y -= s.vy * dt * (speaking ? 1.35 : 1);
          if (s.y < -0.04) { s.y = 1.04; s.x = Math.random(); }
        }
        var sx = (s.x + Math.sin(t * s.sp + s.ph) * s.sway) * W;
        var sy = s.y * H;
        var tw = 0.45 + 0.4 * Math.sin(t * 1.8 + s.ph);
        var col = vfxSide === "turquoise" ? (s.c === 0 ? TURQ : s.c === 1 ? "125,247,255" : ICE) : (s.c === 0 ? PINK : s.c === 1 ? "255,174,208" : "255,232,242");
        var rad = s.r * 3.2;
        var g = ctx.createRadialGradient(sx, sy, 0, sx, sy, rad);
        g.addColorStop(0, "rgba(" + col + "," + Math.max(0.25, tw).toFixed(3) + ")");
        g.addColorStop(0.35, "rgba(" + col + "," + (Math.max(0.25, tw) * 0.45).toFixed(3) + ")");
        g.addColorStop(1, "rgba(" + col + ",0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(sx, sy, rad, 0, Math.PI * 2);
        ctx.fill();
      }

      /* Warm steam wisps rising near Lumi's hot paper cup area (lower part of the portrait) */
      var cupX = pb.cx + pb.w * (opts.cupX == null ? 0.2 : opts.cupX);
      var cupY = pb.cy + pb.h * (opts.cupY == null ? 0.34 : opts.cupY);
      ctx.globalCompositeOperation = "source-over";
      for (var k = 0; k < steam.length; k++) {
        var w = steam[k];
        if (!still) {
          w.life += w.sp * dt;
          if (w.life > 1) w.life -= 1;
        }
        var rise = w.life * pb.h * 0.26;
        ctx.beginPath();
        for (var q = 0; q <= 10; q++) {
          var f = q / 10;
          var yy = cupY - rise - f * pb.h * 0.12;
          var xx = cupX + w.off * pb.w + Math.sin(f * 4 + t * 1.3 + w.ph + w.life * 5) * (2 + f * 5);
          if (q === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
        }
        var alpha = Math.sin(w.life * Math.PI) * 0.22;
        ctx.strokeStyle = "rgba(255,236,226," + Math.max(0, alpha).toFixed(3) + ")";
        ctx.lineWidth = 2.2;
        ctx.lineCap = "round";
        ctx.stroke();
      }

      ctx.globalCompositeOperation = "lighter";
      /* Gentle ripple boost while speaking */
      if (speaking && !still) {
        rippleClock += dt;
        if (rippleClock > 0.9) { rippleClock = 0; ripples.push({ age: 0 }); }
      }
      for (var rp = ripples.length - 1; rp >= 0; rp--) {
        var R = ripples[rp];
        if (!still) R.age += dt;
        var prog = R.age / 1.6;
        if (prog >= 1) { ripples.splice(rp, 1); continue; }
        ctx.beginPath();
        ctx.ellipse(pb.cx, pb.cy, pb.w * (0.52 + prog * 0.28), pb.h * (0.52 + prog * 0.28), 0, 0, Math.PI * 2);
        ctx.lineWidth = 1.6;
        ctx.strokeStyle = "rgba(" + (vfxSide === "turquoise" ? (rp % 2 ? TURQ : PINK) : (rp % 2 ? "255,179,209" : PINK)) + "," + (0.45 * (1 - prog)).toFixed(3) + ")";
        ctx.stroke();
      }

      /* Celebratory sparkle burst */
      for (var b = bursts.length - 1; b >= 0; b--) {
        var B = bursts[b];
        if (!still) B.age += dt;
        var bp = B.age / 1.5;
        if (bp >= 1) { bursts.splice(b, 1); continue; }
        var ease = 1 - Math.pow(1 - bp, 3);
        for (var j = 0; j < B.n; j++) {
          var ang = B.rot + (j / B.n) * Math.PI * 2;
          var dist = pb.w * (0.42 + ease * (0.22 + (j % 3) * 0.06));
          var bx = pb.cx + Math.cos(ang) * dist;
          var by = pb.cy + Math.sin(ang) * dist * 0.92 - ease * 8;
          var size = (3.2 + (j % 3)) * (1 - bp * 0.6);
          var bc = j % 3 === 0 ? PINK : j % 3 === 1 ? (vfxSide === "turquoise" ? TURQ : "255,179,209") : (vfxSide === "turquoise" ? ICE : "255,214,231");
          ctx.save();
          ctx.globalAlpha = Math.max(0, 1 - bp);
          ctx.fillStyle = "rgba(" + bc + ",0.95)";
          ctx.shadowColor = "rgba(" + bc + ",0.9)";
          ctx.shadowBlur = 8;
          star(bx, by, size, ang + bp * 2);
          ctx.fill();
          ctx.restore();
        }
      }
      ctx.globalCompositeOperation = "source-over";
    }

    function frame(now) {
      raf = 0;
      if (!visible()) return;
      if (vfxReduced()) { staticFrame(); return; }
      resize();
      if (!sparks.length) seed();
      var _t = (now || performance.now()) / 1000;
      applyTilt(_t);
      draw(_t, false);
      raf = requestAnimationFrame(frame);
    }

    function staticFrame() {
      if (!visible()) return;
      resize();
      if (!sparks.length) seed();
      bursts = [];
      ripples = [];
      draw(2.4, true);
    }

    function start() {
      if (!canvas) return;
      if (vfxReduced()) { if (raf) { cancelAnimationFrame(raf); raf = 0; } staticFrame(); return; }
      if (!raf && visible()) { lastT = performance.now() / 1000; raf = requestAnimationFrame(frame); }
    }

    function stop() {
      if (raf) { cancelAnimationFrame(raf); raf = 0; }
    }

    function burst(n) {
      if (vfxReduced()) return;
      bursts.push({ age: 0, n: n || (18 + Math.floor(Math.random() * 7)), rot: Math.random() * Math.PI });
      start();
    }

    var dragging = false, dragStartX = 0, dragStartY = 0, baseRx = 0, baseRy = 0;
    var idlePhase = 0;

    function applyTilt(nowSec) {
      var p = opts.portrait ? opts.portrait() : null;
      if (tilt) {
        tilt.style.setProperty("--lumi-rx", "0deg");
        tilt.style.setProperty("--lumi-ry", "0deg");
      }
      if (!p) return;
      if (vfxReduced()) {
        p.style.setProperty("--lumi-3d-rx", "0deg");
        p.style.setProperty("--lumi-3d-ry", "0deg");
        p.style.setProperty("--lumi-3d-fy", "0px");
        return;
      }
      var t = typeof nowSec === "number" ? nowSec : (performance.now() / 1000);
      var swayRy = dragging ? 0 : Math.sin(t * 0.95 + idlePhase) * 8.5;
      var swayRx = dragging ? 0 : Math.cos(t * 0.72 + idlePhase) * 3.2;
      var floatY = Math.sin(t * 1.15 + idlePhase) * -5.0;
      p.style.setProperty("--lumi-3d-rx", (rx + swayRx).toFixed(2) + "deg");
      p.style.setProperty("--lumi-3d-ry", (ry + swayRy).toFixed(2) + "deg");
      p.style.setProperty("--lumi-3d-fy", floatY.toFixed(2) + "px");
      p.setAttribute("data-lumi-3d", "ready");
    }

    function tiltTick() {
      tiltRaf = 0;
      if (vfxReduced()) { rx = 0; ry = 0; applyTilt(); return; }
      var ease = dragging ? 0.28 : 0.12;
      rx += (trx - rx) * ease;
      ry += (trY - ry) * ease;
      applyTilt();
      if (dragging || Math.abs(trx - rx) >= 0.04 || Math.abs(trY - ry) >= 0.04) {
        tiltRaf = requestAnimationFrame(tiltTick);
      } else {
        rx = trx; ry = trY;
      }
    }
    function kickTilt() { if (!tiltRaf) tiltRaf = requestAnimationFrame(tiltTick); }

    function onDown(e) {
      if (vfxReduced() || !stage) return;
      if (e.target && e.target.closest("button, a, input, select")) return;
      dragging = true;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      baseRx = rx;
      baseRy = ry;
      var p = opts.portrait ? opts.portrait() : null;
      if (p) p.classList.add("is-dragging-3d");
      kickTilt();
    }

    function onMove(e) {
      if (vfxReduced() || !stage) return;
      var r = stage.getBoundingClientRect();
      if (!r.width || !r.height) return;
      if (dragging) {
        var dx = (e.clientX - dragStartX) / Math.max(140, r.width * 0.55);
        var dy = (e.clientY - dragStartY) / Math.max(140, r.height * 0.55);
        trY = Math.max(-34, Math.min(34, baseRy + dx * 36));
        trx = Math.max(-18, Math.min(18, baseRx - dy * 20));
        kickTilt();
        return;
      }
      if (e.pointerType === "mouse") {
        var nx = ((e.clientX - r.left) / r.width) * 2 - 1;
        var ny = ((e.clientY - r.top) / r.height) * 2 - 1;
        nx = Math.max(-1, Math.min(1, nx));
        ny = Math.max(-1, Math.min(1, ny));
        trY = nx * 16;
        trx = -ny * 10;
        kickTilt();
      }
    }
    function onLeave() {
      dragging = false;
      var p = opts.portrait ? opts.portrait() : null;
      if (p) p.classList.remove("is-dragging-3d");
      trx = 0; trY = 0;
      kickTilt();
    }

    function attach() {
      stage = opts.stage();
      if (!stage) return false;
      tilt = stage.querySelector(".lumi-spatial-tilt");
      canvas = stage.querySelector(".lumi-vfx-canvas");
      if (!canvas) return false;
      ctx = canvas.getContext("2d");
      if (!bound) {
        bound = true;
        var host = opts.pointerHost ? (opts.pointerHost() || stage) : stage;
        host.addEventListener("pointerdown", onDown, { passive: true });
        host.addEventListener("pointermove", onMove, { passive: true });
        host.addEventListener("pointerleave", onLeave, { passive: true });
        host.addEventListener("pointerup", onLeave, { passive: true });
        host.addEventListener("pointercancel", onLeave, { passive: true });
        document.addEventListener("visibilitychange", function () { if (document.hidden) stop(); else start(); });
        window.addEventListener("resize", function () { if (visible()) { resize(); if (vfxReduced()) staticFrame(); } }, { passive: true });
        if (vfxReduce) {
          var onChange = function () { stop(); onLeave(); start(); };
          if (vfxReduce.addEventListener) vfxReduce.addEventListener("change", onChange);
          else if (vfxReduce.addListener) vfxReduce.addListener(onChange);
        }
        if (window.ResizeObserver) {
          try { new ResizeObserver(function () { if (visible()) { resize(); if (vfxReduced()) staticFrame(); } }).observe(stage); } catch (e) {}
        }
      }
      return true;
    }

    return {
      attach: attach,
      start: start,
      stop: stop,
      burst: burst,
      setSpeaking: function (v) {
        v = !!v;
        if (stage) stage.classList.toggle("is-speaking", v);
        if (v && !wasSpeaking && !vfxReduced()) ripples.push({ age: 0 });
        speaking = v;
        wasSpeaking = v;
      },
      setSide: function (s) { vfxSide = s === "turquoise" ? "turquoise" : "pink"; },
      sync: function () { if (visible()) start(); else stop(); }
    };
  }

  var homeVfx = createLumiVfx({
    stage: function () { return document.getElementById("llPortraitWrap"); },
    portrait: function () { return avatarFrame; },
    pointerHost: function () { return card; },
    isVisible: function () { return !!state.open && !!panel && !panel.hidden; },
    cupX: 0.0,
    cupY: 0.36
  });
  function homeVfxOpen(burstIt) {
    if (!homeVfx.attach()) return;
    homeVfx.setSpeaking(state.mode === "speaking");
    homeVfx.start();
    if (burstIt) setTimeout(function () { homeVfx.burst(); }, 120);
  }

  function boot() {
    buildUI();
    loadVoices();
    if (window.speechSynthesis && window.speechSynthesis.addEventListener) {
      window.speechSynthesis.addEventListener("voiceschanged", loadVoices);
    }
    new MutationObserver(function () {
      if (panel && panel.getAttribute("data-ll-mounted") === "1") {
        var pt = getPageTheme();
        if (state.side !== pt) state.side = pt;
        syncUI();
      }
    }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang", "data-theme"] });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
