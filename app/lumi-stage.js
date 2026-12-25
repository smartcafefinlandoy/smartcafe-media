/* Smart Café App — Lumi tab: Lotus-style full-bleed Face-to-Face Lumi call card. */
(function () {
  "use strict";

  var COPY = {
    en: {
      status: "Ready", listening: "Listening…", speaking: "Speaking", live: "In conversation",
      title: "Lumi · Smart Café",
      pink: "Sakura Pink · Female", turq: "Nordic Turquoise · Male",
      start: "Start conversation",
      intro: "Hi, we're Lumi from Smart Café. From the happiest country in the world, Finland.",
      voice: "Voice", menu: "Menu", type: "Type", end: "End", talk: "Talk to Lumi",
      mute: "Mute Lumi's voice", unmute: "Unmute Lumi's voice",
      placeholder: "Ask Lumi about coffee, bags or brewing…", send: "Send",
      menuTitle: "Coffee bags & menu", hide: "Hide",
      chips: [
        { label: "Coffee bags", q: "coffee bags" },
        { label: "Worldwide shipping", q: "shipping worldwide" },
        { label: "How to brew", q: "how do I brew" },
        { label: "Menu", q: "menu" },
        { label: "Allergens", q: "allergens" }
      ],
      rBags: "Our Coffee Store has five 100% matte-black pouches: Metallic Duo Edition 250 g, Nordic Turquoise 250 g, Sakura Pink 250 g, Lumi Duo Reserve 500 g and Office Blend 1 kg — plus The Nordic Trio Discovery Box. Whole bean or filter ground, shipped from Finland worldwide.",
      rShip: "Choose your shipping region in the Store: Finland, Nordics & EU, or Worldwide Express. Shipping cost and delivery time are confirmed on pre-order.",
      rBrew: "Scan the code on your Smart Café box and I'll guide you face to face — hot coffee in a paper cup, or iced coffee in a clear cup.",
      rMenu: "Our planned menu has 30 drinks, from espresso to matcha lattes, served hot in a paper cup or iced in a clear cup.",
      rAllerg: "Our coffee bags contain 100% roasted Arabica coffee and are naturally free of major allergens. The exact allergen statement is confirmed on the final approved label.",
      rHello: "Hello! Ask me about our coffee bags, worldwide shipping, brewing, the menu or allergens.",
      rThanks: "Thank you for talking with Lumi! See you soon.",
      rFallback: "I'm Lumi from Smart Café. I can tell you about our coffee bags, worldwide shipping, brewing with Lumi, the planned menu and allergens.",
      rContact: "For billing, refunds or complaints, contact info@smartcafe.fi or +358 41 312 7330.",
      micNotAllowed: "Allow microphone access for smartcafe.fi in Safari Website Settings.",
      micServiceNotAllowed: "Turn on iPhone Dictation (Settings → General → Keyboard → Enable Dictation) or open in full Safari — or tap the text box to use your iPhone keyboard mic.",
      micNoSpeech: "I didn't catch that — tap the mic to try again, or type your question.",
      micUnsupported: "Voice input isn't available in this browser — type a question or tap a chip below.",
      micOther: "The microphone stopped — tap the mic to try again, or type your question.",
      disclosure: "You are talking with Lumi, Smart Café's digital assistant."
    },
    fi: {
      status: "Valmis", listening: "Kuuntelen…", speaking: "Puhun", live: "Keskustelu käynnissä",
      title: "Lumi · Smart Café",
      pink: "Sakura Pink · Nainen", turq: "Nordic Turquoise · Mies",
      start: "Aloita keskustelu",
      intro: "Hei, me olemme Lumi Smart Cafesta, maailman onnellisimmasta maasta, Suomesta.",
      voice: "Ääni", menu: "Valikko", type: "Kirjoita", end: "Lopeta", talk: "Puhu Lumille",
      mute: "Mykistä Lumin ääni", unmute: "Poista Lumin äänen mykistys",
      placeholder: "Kysy Lumilta kahvista, pusseista tai valmistuksesta…", send: "Lähetä",
      menuTitle: "Kahvipussit & menu", hide: "Piilota",
      chips: [
        { label: "Kahvipussit", q: "kahvipussit" },
        { label: "Toimitus maailmalle", q: "toimitus maailmalle" },
        { label: "Valmistusohje", q: "miten valmistan kahvin" },
        { label: "Menu", q: "menu" },
        { label: "Allergeenit", q: "allergeenit" }
      ],
      rBags: "Kahvikaupassamme on viisi 100 % mattamustaa pussia: Metallic Duo Edition 250 g, Nordic Turquoise 250 g, Sakura Pink 250 g, Lumi Duo Reserve 500 g ja Office Blend 1 kg — sekä Nordic Trio -tutustumislaatikko. Kokopapu tai suodatinjauhatus, toimitus Suomesta maailmanlaajuisesti.",
      rShip: "Valitse toimitusalue Kaupassa: Suomi, Pohjoismaat & EU tai Worldwide Express. Toimituskulut ja toimitusaika vahvistetaan ennakkotilauksen yhteydessä.",
      rBrew: "Skannaa Smart Café -laatikon koodi, niin opastan sinua kasvokkain — kuuma kahvi kartonkikupissa tai jääkahvi kirkkaassa kupissa.",
      rMenu: "Suunnitellussa menussamme on 30 juomaa espressosta matchalatteihin, kuumana kartonkikupissa tai jäillä kirkkaassa kupissa.",
      rAllerg: "Kahvipussimme sisältävät 100 % paahdettua Arabica-kahvia ja ovat luonnostaan vapaita merkittävistä allergeeneista. Lopullinen allergeenimerkintä vahvistetaan hyväksytyssä etiketissä.",
      rHello: "Hei! Kysy kahvipusseistamme, maailmanlaajuisesta toimituksesta, valmistuksesta, menusta tai allergeeneista.",
      rThanks: "Kiitos, että juttelit Lumin kanssa! Nähdään pian.",
      rFallback: "Olen Lumi Smart Cafesta. Voin kertoa kahvipusseistamme, maailmanlaajuisesta toimituksesta, valmistuksesta Lumin kanssa, suunnitellusta menusta ja allergeeneista.",
      rContact: "Laskutus-, hyvitys- ja reklamaatioasioissa ota yhteyttä: info@smartcafe.fi tai +358 41 312 7330.",
      micNotAllowed: "Salli mikrofonin käyttö sivustolle smartcafe.fi Safarin verkkosivuston asetuksista.",
      micServiceNotAllowed: "Ota iPhonen sanelu käyttöön (Asetukset → Yleiset → Näppäimistö → Ota sanelu käyttöön) tai avaa sivu täydessä Safarissa — tai napauta tekstikenttää ja käytä iPhonen näppäimistön sanelumikrofonia.",
      micNoSpeech: "En kuullut puhetta — napauta mikrofonia uudelleen tai kirjoita kysymyksesi.",
      micUnsupported: "Puhesyöttö ei ole käytettävissä tässä selaimessa — kirjoita kysymys tai napauta valintaa alta.",
      micOther: "Mikrofoni pysähtyi — napauta mikrofonia uudelleen tai kirjoita kysymyksesi.",
      disclosure: "Keskustelet Lumin, Smart Cafén digitaalisen oppaan, kanssa."
    }
  };

  var MENU_IMGS = [
    ["assets/store/bag-metallic-duo-edition-250g.webp", { en: "Metallic Duo Edition — 250 g", fi: "Metallic Duo Edition — 250 g" }],
    ["assets/store/bag-metallic-turquoise-250g.webp", { en: "Nordic Turquoise — 250 g", fi: "Nordic Turquoise — 250 g" }],
    ["assets/store/bag-metallic-pink-250g.webp", { en: "Sakura Pink — 250 g", fi: "Sakura Pink — 250 g" }],
    ["assets/store/bag-metallic-duo-500g.webp", { en: "Lumi Duo Reserve — 500 g", fi: "Lumi Duo Reserve — 500 g" }],
    ["assets/store/bag-office-blend-1kg.webp", { en: "Office Blend — 1 kg", fi: "Office Blend — 1 kg" }]
  ];

  var st = { started: false, persona: "pink", muted: false, mode: "idle", recog: null, listening: false, menuOpen: false, typeOpen: false, speakTimer: null, subtitle: "", who: "lumi" };

  function $(id) { return document.getElementById(id); }
  var SC_G = window.SC_I18N_GLOBAL;
  if (SC_G) SC_G.extendLumiCopy(COPY);
  function lang() { return SC_G ? SC_G.normalize(document.documentElement.lang || SC_G.getLang()) : (document.documentElement.lang === "fi" ? "fi" : "en"); }
  function L() { return COPY[lang()] || COPY.en; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  var ICON_MIC = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="2.5" width="6" height="11" rx="3"></rect><path d="M5.5 11a6.5 6.5 0 0 0 13 0"></path><path d="M12 17.5V21"></path><path d="M8.5 21h7"></path></svg>';

  function build() {
    var root = $("lumiStageRoot");
    if (!root || root.dataset.built) return;
    root.dataset.built = "1";
    root.innerHTML =
      '<section class="lf-card" id="lfCard" data-persona="pink" data-mode="idle" aria-labelledby="lfTitle">' +
        '<div class="lf-top">' +
          '<div class="lf-brand"><span class="lf-live-pill"><span class="lf-dot"></span><span id="lfStatus"></span></span><h2 id="lfTitle"></h2></div>' +
          '<div class="lf-top-actions">' +
            '<div class="lf-seg" role="group" aria-label="Language / Kieli">' +
              '<div class="sc-lang-picker" data-sc-lang-picker></div>' +
            '</div>' +
            '<button type="button" class="lf-icon-btn" id="lfMute" aria-pressed="false"></button>' +
          '</div>' +
        '</div>' +
        '<div class="lf-portrait-wrap lumi-spatial-stage" id="lfPortrait">' +
          '<div class="lumi-spatial-tilt" id="lfSpatialTilt">' +
            '<div class="lumi-depth-nebula" aria-hidden="true"></div>' +
            '<div class="lumi-depth-orbit" aria-hidden="true"></div>' +
            '<div class="lf-halo" aria-hidden="true"></div>' +
            '<div class="lf-ring" aria-hidden="true"></div>' +
          '<div class="lf-avatar" id="lfAvatar">' +
            '<img id="lfImg" src="assets/lumi/lumi-pink.webp" alt="Lumi">' +
            '<span class="lf-blink" aria-hidden="true"></span>' +
          '</div>' +
          '<div class="lf-waves" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>' +
            '<div class="lumi-depth-sheen" aria-hidden="true"></div>' +
            '<canvas class="lumi-vfx-canvas" aria-hidden="true"></canvas>' +
          '</div>' +
        '</div>' +
        '<div class="lf-subtitle" id="lfSubtitle" aria-live="polite" hidden><span class="lf-who" id="lfWho" aria-hidden="true"></span><span id="lfSubText"></span></div>' +
        '<div class="lf-welcome" id="lfWelcome">' +
          '<div class="lf-voice-row" role="group" aria-label="Voice">' +
            '<button type="button" class="lf-side-btn pink" data-persona="pink" aria-pressed="true"><i></i><span id="lfPinkLbl"></span></button>' +
            '<button type="button" class="lf-side-btn turq" data-persona="turq" aria-pressed="false"><i></i><span id="lfTurqLbl"></span></button>' +
          '</div>' +
          '<button type="button" class="lf-start-btn" id="lfStart"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"></path></svg><span id="lfStartLbl"></span></button>' +
          '<p class="lf-disclosure" id="lfDisclosure"></p>' +
        '</div>' +
        '<div class="lf-menu" id="lfMenu" hidden>' +
          '<div class="lf-menu-head"><strong id="lfMenuTitle"></strong><button type="button" class="lf-hide" id="lfMenuHide"></button></div>' +
          '<div class="lf-menu-scroll" id="lfMenuScroll"></div>' +
        '</div>' +
        '<div class="lf-type" id="lfType" hidden>' +
          '<div class="lf-chips" id="lfChips"></div>' +
          '<p class="lf-mic-note" id="lfMicNote" role="status"></p>' +
          '<form class="lf-form" id="lfForm"><input id="lfInput" type="text" maxlength="220" autocomplete="off"><button type="submit" id="lfSend"></button></form>' +
        '</div>' +
        '<div class="lf-callbar" id="lfCallbar" hidden>' +
          '<button type="button" class="lf-ctl" id="lfVoiceBtn"><span class="lf-ctl-ico"><span class="lf-voice-dots"><i class="p"></i><i class="t"></i></span></span><span class="lf-ctl-label" id="lfVoiceLbl"></span></button>' +
          '<button type="button" class="lf-ctl" id="lfMenuBtn" aria-pressed="false"><span class="lf-ctl-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 5h16"></path><path d="M4 12h16"></path><path d="M4 19h10"></path></svg></span><span class="lf-ctl-label" id="lfMenuLbl"></span></button>' +
          '<button type="button" class="lf-mic-btn" id="lfMicBtn" aria-pressed="false">' + ICON_MIC + '</button>' +
          '<button type="button" class="lf-ctl" id="lfTypeBtn" aria-pressed="false"><span class="lf-ctl-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="6" width="20" height="12" rx="2"></rect><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"></path></svg></span><span class="lf-ctl-label" id="lfTypeLbl"></span></button>' +
          '<button type="button" class="lf-ctl lf-end" id="lfEndBtn"><span class="lf-ctl-ico">✕</span><span class="lf-ctl-label" id="lfEndLbl"></span></button>' +
        '</div>' +
      '</section>';
    bind();
    refresh();
    var view = $("view-lumi");
    if (view && window.MutationObserver) {
      new MutationObserver(function () { appVfxSync(true); }).observe(view, { attributes: true, attributeFilter: ["class"] });
    }
    document.addEventListener("visibilitychange", function () { appVfxSync(false); });
    appVfxSync(true);
  }

  function setMode(m) {
    st.mode = m;
    var c = $("lfCard"); if (c) c.dataset.mode = m;
    var s = $("lfStatus"); if (!s) return;
    var l = L();
    s.textContent = m === "listening" ? l.listening : m === "speaking" ? l.speaking : (st.started ? l.live : l.status);
    if (appVfx) appVfx.setSpeaking(m === "speaking");
  }

  function setSubtitle(text, who) {
    st.subtitle = text || ""; st.who = who || "lumi";
    var box = $("lfSubtitle");
    if (!box) return;
    box.hidden = !st.started || !text;
    $("lfSubText").textContent = text || "";
    $("lfWho").textContent = who === "you" ? (lang() === "fi" ? "Sinä" : "You") : "Lumi";
    box.classList.toggle("you", who === "you");
  }

  function speak(text) {
    if (st.speakTimer) { clearTimeout(st.speakTimer); st.speakTimer = null; }
    setMode("speaking");
    var words = String(text).split(/\s+/).length;
    var est = Math.min(14000, Math.max(2200, words * 380));
    if (!st.muted && "speechSynthesis" in window) {
      try {
        window.speechSynthesis.cancel();
        var u = new SpeechSynthesisUtterance(text);
        u.lang = SC_G ? SC_G.getBcp47(lang()) : (lang() === "fi" ? "fi-FI" : "en-US");
        u.pitch = st.persona === "pink" ? 1.15 : 0.82;
        u.rate = 0.98;
        var vs = window.speechSynthesis.getVoices() || [];
        var pre = lang() === "fi" ? "fi" : "en";
        var m = vs.filter(function (v) { return v.lang && v.lang.toLowerCase().indexOf(pre) === 0; });
        if (m.length) {
          var fem = /female|nainen|satu|samantha|karen|zira|anna|elsa/i;
          var pick = m.filter(function (v) { return st.persona === "pink" ? fem.test(v.name) : !fem.test(v.name); })[0] || m[0];
          u.voice = pick;
        }
        u.onend = function () { if (st.mode === "speaking") setMode("idle"); };
        window.speechSynthesis.speak(u);
      } catch (e) {}
    }
    st.speakTimer = setTimeout(function () { st.speakTimer = null; if (st.mode === "speaking") setMode("idle"); }, est);
  }

  var LUMI_LIVE_ENDPOINT = (typeof window.LUMI_LIVE_ENDPOINT === "string" ? window.LUMI_LIVE_ENDPOINT.trim() : "");
  var appConvo = { lastTopic: "", lastDrink: "", turn: 0 };

  function detectLang(q) {
    if (/(in finnish|suomeksi|suomea)/i.test(q)) return "fi";
    if (/(in english|englanniksi)/i.test(q)) return "en";
    if (/[äöå]|\b(mikä|mitä|onko|saako|haluan|suosittele|kahvi|juoma|kaura|jääjuoma|toimitus|hinta|missä|kiitos|moi|hei|terve|ilman|sokeriton|kofeiiniton|lahja|pussi)\b/i.test(q)) return "fi";
    if (/\b(what|where|how|can|do you|want|recommend|iced|coffee|drink|oat|vegan|ship|shipping|price|delivery|thank|hello|menu|cold|sweet|matcha|bag)\b/i.test(q)) return "en";
    return lang();
  }

  function reply(q) {
    var s = String(q || "").trim().toLowerCase();
    var lg = detectLang(s);
    var fi = lg === "fi";
    appConvo.turn += 1;

    if (/(refund|money|charged|billing|complain|complaint|legal|lawyer|gdpr|hyvit|lasku|raha|reklama|valit|laki)/.test(s)) {
      appConvo.lastTopic = "contact";
      return fi
        ? "Maksu-, hyvitys-, reklamaatio- tai lakiasioissa tavoitat tiimimme numerosta +358 41 312 7330 tai info@smartcafe.fi."
        : "For payments, refunds, complaints, or legal questions, please reach our team at +358 41 312 7330 or info@smartcafe.fi.";
    }
    if (/(ship|shipping|deliver|worldwide|international|customs|duty|vat|tax|export|usa|uk |japan|norway|switzerland|toimit|maailm|tulli|alv|vero|vienti|posti|ups|postnord|matkahuolto)/.test(s)) {
      appConvo.lastTopic = "shipping";
      return fi
        ? "Toimitamme kahvipussit Suomesta koko maailmaan! Suomessa ja EU:ssa hinnat sisältävät 13,5 % ALV:n (Posti, Matkahuolto, PostNord tai UPS). EU:n ulkopuolelle (mm. USA, Japani, Norja, Sveitsi) Worldwide Express kulkee seurattavana UPS Express Saver / Posti EMS -lähetyksenä 0 % Suomen ALV:lla (~11,9 % verovapaa vientisäästö); vastaanottaja maksaa paikalliset tuontitullit ja verot."
        : "We ship coffee bags worldwide from Finland! Finland & EU orders include 13.5% Finnish VAT (Posti, Matkahuolto, PostNord or UPS). Outside the EU (US, UK, Japan, Norway, Switzerland), Worldwide Express ships via tracked UPS Express Saver or Posti EMS with 0% Finnish VAT (~11.9% tax-free export savings); recipients pay any local import duties or taxes.";
    }
    if (/(bag|bags|pouch|store|shop|250|500|1 ?kg|bean|grind|trio|discovery|box|gift|subscri|monthly|puss|kauppa|papu|jauhat|lahja|tilaus|kuukausi)/.test(s)) {
      appConvo.lastTopic = "store";
      return fi
        ? "Kaupastamme löytyy 5 mattamustaa 100 % Arabica -pussia (Metallic Duo Edition 250 g, Nordic Turquoise 250 g, Sakura Pink 250 g, Lumi Duo Reserve 500 g, Office Blend 1 kg) sekä Nordic Trio Discovery Box (3 × 250 g) lahjaksi Suomesta — kokonaisina papuina tai suodatinjauhatuksena, ja mukana on myös maksuton kuukausitilauksen jonotuslista."
        : "Our store offers 5 matte-black 100% Arabica pouches (Metallic Duo Edition 250 g, Nordic Turquoise 250 g, Sakura Pink 250 g, Lumi Duo Reserve 500 g, Office Blend 1 kg) plus the Nordic Trio Discovery Box (3 × 250 g) as a gift from Finland — whole bean or filter ground, plus a free monthly subscription waitlist!";
    }
    if (/(b2b|office|campus|hotel|hospital|venue|host|partner|toimist|kampus|hotelli|sairaala|kumppan)/.test(s)) {
      appConvo.lastTopic = "b2b";
      return fi
        ? "Smart Café tuo kompaktin (~2,5 m²), 24/7 itsepalvelukahvibaarin toimistoihin, kampuksille, hotelleihin ja sairaaloihin. Ota yhteyttä: info@smartcafe.fi tai +358 41 312 7330!"
        : "Smart Café brings a compact (~2.5 m²), 24/7 self-automated specialty coffee bar to offices, campuses, hotels, and hospitals. Reach us at info@smartcafe.fi or +358 41 312 7330!";
    }
    if (/(pilot|location|uusimaa|helsinki|where|open|when|launch|missä|sijaint|avoin|auki|milloin)/.test(s)) {
      appConvo.lastTopic = "location";
      return fi
        ? "Meillä on 0 avointa toimipistettä tällä hetkellä — ensimmäinen 24/7-pilotti avautuu pian Uudellamaalla! Sovellusta ei tarvita: kävele pisteelle ja maksa Apple Paylla, Google Paylla, MobilePaylla tai kortilla."
        : "We have 0 open locations right now — our first 24/7 pilot is launching soon in Uusimaa, Finland! No app is required: walk up and tap Apple Pay, Google Pay, MobilePay or card.";
    }
    if (/(calor|kcal|macro|protein|nutrition|kalor|ravinto)/.test(s)) {
      return fi
        ? "Julkaisemme tarkat juomakohtaiset kaloritaulukot avauksen yhteydessä. Kevyempään hetkeen suosittelemme 0 g lisättyä sokeria -juomiamme ja kaurajuomavaihtoehtoja!"
        : "Full per-drink calorie & nutrition tables will be published at launch. For a lighter cup today, check our 0g added sugar classics and oat-friendly options!";
    }
    if (/(no coffee|don'?t drink coffee|without coffee|caffeine.?free|decaf|ilman kahvi|kofeiinit|ei kahvi)/.test(s)) {
      appConvo.lastTopic = "drinks"; appConvo.lastDrink = "Pink Iced Latte";
      return fi
        ? "Ilman kahvia tai kofeiinia suosittelemme: Pink Iced Latte (marjaisa jääjuoma), suklaa- ja hasselpähkinämaitojuomat sekä kauraystävälliset matchajuomat (vihreä tee). Kaikki kustomoitavissa kaurajuomalla!"
        : "Great without coffee or caffeine: try our Pink Iced Latte (berry-inspired iced cup), velvety chocolate & hazelnut milk drinks, or our oat-friendly matcha drinks (green tea)!";
    }
    if (/(not too sweet|less sweet|0g|zero sugar|no sugar|sokerit|ei.*makea)/.test(s)) {
      appConvo.lastTopic = "drinks"; appConvo.lastDrink = "Iced Americano / Flat White";
      return fi
        ? "Jos et halua liian makeaa, suosittelemme 0 g lisättyä sokeria -juomia: Jää-Americano, Flat White, Cappuccino tai Italialainen latte (myös jäillä ja kaurajuomalla)."
        : "If you prefer something not too sweet, try our 0g added sugar picks: Iced Americano, Flat White, Cappuccino, or Italian Latte — available hot or iced and oat-friendly!";
    }
    if (/(oat|vegan|dairy.?free|lactose|kaura|vegaan|maidot)/.test(s)) {
      appConvo.lastTopic = "drinks";
      return fi
        ? "Kyllä! Kaurajuoma on saatavilla kaikissa maito- ja matchajuomissamme — esimerkiksi Pink Iced Latte, Mansikka-Matcha, Italialainen latte ja Flat White. Musta espresso ja Americano ovat luonnostaan maidottomia."
        : "Yes! Oat drink is available across our milk & matcha lineup — including Pink Iced Latte, Strawberry Matcha Latte, Italian Latte, and Flat White. Espresso and Americano are naturally dairy-free.";
    }
    if (/(matcha|strawberr|mansikk|green tea|vihreä tee)/.test(s)) {
      appConvo.lastTopic = "drinks"; appConvo.lastDrink = "Strawberry Matcha Latte";
      return fi
        ? "Matcha-valikoimastamme löydät Matcha Latten ja Mansikka-Matcha Latten — saatavilla kuumana paperikupissa tai jäillä kirkkaassa kupissa, myös kaurajuomalla!"
        : "Our matcha lineup features Matcha Latte and Strawberry Matcha Latte — available hot in a paper cup or iced in a clear cup, and oat-friendly!";
    }
    if (/(iced|cold|refresh|jää|kylm|raikas|pink)/.test(s)) {
      appConvo.lastTopic = "drinks"; appConvo.lastDrink = "Pink Iced Latte";
      return fi
        ? "Raikkaisiin jääjuomiimme kirkkaissa jääkupeissa kuuluvat Pink Iced Latte, Mansikka-Matcha Latte, Jää-Americano, Jää-Karamellilatte ja Jää-Flat White — kaikki saatavilla myös kaurajuomalla!"
        : "For refreshing iced drinks in clear iced cups, try Pink Iced Latte, Strawberry Matcha Latte, Iced Americano, Iced Caramel Latte, or Iced Flat White — all oat-friendly!";
    }
    if (/(brew|scan|skannaa|valmist|keitt|cup|kuppi)/.test(s)) {
      return fi
        ? "Avaa Valmistus-välilehti saadaksesi pussikohtaiset valmistusohjeet (suodatin, pour-over, espresso ja pressopannu) 100 % Arabica -pavuillemme."
        : "Open the Brew tab for bag-specific recipes (filter, pour-over, espresso & French press) tuned for our 100% Arabica roasts.";
    }
    if (/(menu|drink|juoma|latte|espresso|caramel|mocha|vanilla|hazelnut|recommend|suosittele)/.test(s)) {
      appConvo.lastTopic = "drinks";
      return fi
        ? "Suunnittelemme 30 tuoretta kuumaa ja jäistä juomaa: klassikot (Espresso, Americano, Flat White, Cappuccino, Italialainen latte), makulattet (Karamelli, Suolakaramelli, Vanilja, Hasselpähkinä, Mokka), Matcha & Mansikka-Matcha sekä Pink Iced Latte. Kerro, haluatko kuumaa, jäistä, kauramaidolla vai ilman kahvia!"
        : "We're planning 30 freshly crafted hot & iced drinks: classics (Espresso, Americano, Flat White, Cappuccino, Italian Latte), flavoured lattes (Caramel, Sea Salt Caramel, Vanilla, Hazelnut, Mocha), Matcha & Strawberry Matcha, and Pink Iced Latte. Tell us if you want hot, iced, oat milk, or coffee-free!";
    }
    if (/(allerg)/.test(s)) {
      return fi
        ? "Jokaisen juoman allergeenit (maito / valinnainen kaurajuoma, pähkinämakusiirapit, kaakao) näkyvät suoraan Menu-välilehdellä ennen tilausta."
        : "Full allergen details for every drink (dairy milk / oat option, hazelnut flavouring, cocoa) are shown clearly in the Menu tab before ordering.";
    }
    if (/^(and |what about |is it |is that |how much|tell me more|entä |onko se |paljonko|kerro lisää)/.test(s) && appConvo.lastTopic) {
      if (appConvo.lastTopic === "drinks") {
        return fi
          ? "Kaikki jääjuomamme tarjoillaan kirkkaissa jääkupeissa ja kuumat juomat paperikupeissa, kaurajuomavaihtoehdolla ja ilman sovelluspakkoa. Napauta Menu-välilehteä nähdäksesi kaikki 30 juomaa!"
          : "All our iced drinks are served in clear iced cups and hot drinks in paper cups, with oat milk options and walk-up tap-to-pay. Tap the Menu tab to explore all 30 drinks!";
      }
      if (appConvo.lastTopic === "store" || appConvo.lastTopic === "shipping") {
        return fi
          ? "Voit valita toimitusmaan suoraan Kauppa-välilehdellä, jolloin ALV (13,5 % Suomessa/EU:ssa tai 0 % EU:n ulkopuolelle) ja toimitustapa päivittyvät automaattisesti!"
          : "You can pick your delivery country right in the Shop tab and VAT (13.5% FI/EU or 0% tax-free export outside the EU) & shipping update automatically!";
      }
    }
    if (/^(hi|hello|hey|hei|moi|terve)\b/.test(s)) return L().intro;
    if (/(thank|kiitos)/.test(s)) return L().rThanks;
    return fi
      ? "Autamme mielellämme! Kerro esimerkiksi haluatko kuuman vai jääjuoman, kauramaitoa, matchaa vai kahvipusseja kotiin tai lahjaksi."
      : "We'd love to help! Tell us if you're looking for a hot or iced drink, oat milk, matcha, coffee bags, or worldwide shipping from Finland.";
  }

  function fetchLiveEndpoint(q, lg) {
    if (!LUMI_LIVE_ENDPOINT || typeof window.fetch !== "function") return Promise.resolve(null);
    var ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { try { ctrl.abort(); } catch (e) {} }, 2500) : null;
    return window.fetch(LUMI_LIVE_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query: q, lang: lg, side: st.persona === "turq" ? "turquoise" : "pink" }),
      signal: ctrl ? ctrl.signal : undefined
    }).then(function (r) {
      if (timer) clearTimeout(timer);
      return r.ok ? r.json() : null;
    }).then(function (d) {
      return d && typeof d.text === "string" && d.text.trim() ? d.text : null;
    }).catch(function () {
      if (timer) clearTimeout(timer);
      return null;
    });
  }

  function handlePrompt(text, who) {
    if (!st.started) startConversation(true);
    setSubtitle(text, "you");
    var local = reply(text);
    if (LUMI_LIVE_ENDPOINT) {
      fetchLiveEndpoint(text, detectLang(String(text || "").toLowerCase())).then(function (live) {
        var out = live || local;
        setSubtitle(out, "lumi");
        speak(out);
      });
      return;
    }
    setTimeout(function () { setSubtitle(local, "lumi"); speak(local); }, 300);
  }

  function startConversation(silent) {
    st.started = true;
    $("lfWelcome").hidden = true;
    $("lfCallbar").hidden = false;
    $("lfCard").classList.add("in-call");
    if (!silent) { setSubtitle(L().intro, "lumi"); speak(L().intro); }
    if (!silent && appVfx) appVfx.burst(22);
    else setMode("idle");
  }

  function endCall() {
    stopMic();
    if (window.speechSynthesis) { try { window.speechSynthesis.cancel(); } catch (e) {} }
    if (st.speakTimer) { clearTimeout(st.speakTimer); st.speakTimer = null; }
    st.started = false; st.menuOpen = false; st.typeOpen = false;
    $("lfWelcome").hidden = false;
    $("lfCallbar").hidden = true;
    $("lfMenu").hidden = true;
    $("lfType").hidden = true;
    $("lfSubtitle").hidden = true;
    $("lfCard").classList.remove("in-call");
    $("lfMicNote").textContent = "";
    setMode("idle");
  }

  function renderAppPetals(isPink) {
    var host = $("appPetals");
    if (!host) return;
    if (!isPink) { host.innerHTML = ""; return; }
    var svg = '<svg viewBox="0 0 32 32" fill="currentColor"><path d="M16 3c2.8 4.2 3.2 8.4 0 13-3.2-4.6-2.8-8.8 0-13zm0 13c4.8-1.2 8.8.6 11 4.8-4.6 1.6-8.6.4-11-4.8zm0 0c-4.8-1.2-8.8.6-11 4.8 4.6 1.6 8.6.4 11-4.8zm0 0c1.8 4.6.8 8.8-2.8 12.2C11.4 24.2 12.2 20 16 16zm0 0c-1.8 4.6-.8 8.8 2.8 12.2C20.6 24.2 19.8 20 16 16z"/></svg>';
    var shades = ["#FF88B7", "#FFA8CC", "#FFD0E3", "#FF6FA5"];
    var html = "";
    for (var i = 0; i < 14; i++) {
      var x = (i * 6.8 + 2.5) % 94;
      var sz = 13 + (i % 4) * 4;
      var dur = 11 + (i % 5) * 1.5;
      var del = -(i * 0.9);
      var sw = (i % 2 === 0 ? 1 : -1) * (14 + (i % 3) * 6);
      var op = (0.55 + (i % 4) * 0.09).toFixed(2);
      html += '<span class="petal" style="--x:' + x.toFixed(1) + "%;--sz:" + sz + "px;--dur:" + dur.toFixed(1) + "s;--del:" + del.toFixed(2) + "s;--sw:" + sw + "px;--op:" + op + ";--petal-col:" + shades[i % shades.length] + '">' + svg + "</span>";
    }
    host.innerHTML = html;
  }

  function applyAppTheme(theme, fromPersona) {
    var t = theme === "pink" ? "pink" : "turquoise";
    document.documentElement.setAttribute("data-theme", t);
    try {
      localStorage.setItem("sc-theme-v5", t);
      localStorage.setItem("smartcafe_theme", t);
    } catch (e) {}
    document.querySelectorAll("[data-app-theme]").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-app-theme") === t ? "true" : "false");
    });
    renderAppPetals(t === "pink");
    var fabImg = document.querySelector("#lumiFab img");
    if (fabImg) fabImg.src = t === "pink" ? "assets/lumi/lumi-pink.webp" : "assets/lumi/lumi-turquoise.webp";
    if (!fromPersona) setPersona(t === "pink" ? "pink" : "turq", true);
  }

  function setPersona(p, skipTheme) {
    st.persona = p === "turq" ? "turq" : "pink";
    if ($("lfCard")) $("lfCard").dataset.persona = st.persona;
    if ($("lfImg")) {
      $("lfImg").src = st.persona === "pink" ? "assets/lumi/lumi-pink.webp" : "assets/lumi/lumi-turquoise.webp";
      $("lfImg").alt = st.persona === "pink" ? "Pink Lumi" : "Turquoise Lumi";
    }
    document.querySelectorAll("#lfCard .lf-side-btn").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.persona === st.persona ? "true" : "false"); });
    if (appVfx && appVfx.setSide) appVfx.setSide(st.persona === "turq" ? "turquoise" : "pink");
    if (appVfx && appVfx.burst) appVfx.burst(18);
    if (!skipTheme) applyAppTheme(st.persona === "pink" ? "pink" : "turquoise", true);
  }

  function setMenu(open) {
    st.menuOpen = open;
    $("lfMenu").hidden = !open;
    $("lfMenuBtn").setAttribute("aria-pressed", open ? "true" : "false");
    if (open) { setType(false); renderMenu(); }
  }
  function renderMenu() {
    $("lfMenuScroll").innerHTML = '<div class="lf-menu-grid">' + MENU_IMGS.map(function (m) {
      return '<figure class="lf-menu-item"><img src="' + m[0] + '" alt="' + esc((m[1][lang()] || m[1].en)) + '" loading="lazy"><figcaption>' + esc((m[1][lang()] || m[1].en)) + '</figcaption></figure>';
    }).join("") + '</div>';
  }
  function setType(open, focus) {
    st.typeOpen = open;
    $("lfType").hidden = !open;
    $("lfTypeBtn").setAttribute("aria-pressed", open ? "true" : "false");
    if (open) {
      if (st.menuOpen) { st.menuOpen = false; $("lfMenu").hidden = true; $("lfMenuBtn").setAttribute("aria-pressed", "false"); }
      renderChips();
      if (focus) { var i = $("lfInput"); try { i.focus({ preventScroll: true }); } catch (e) { i.focus(); } }
    }
  }
  function renderChips() {
    $("lfChips").innerHTML = L().chips.map(function (c) { return '<button type="button" class="lf-chip" data-q="' + esc(c.q) + '">' + esc(c.label) + '</button>'; }).join("");
  }

  /* ---------- Microphone (synchronous start inside the tap gesture for iOS Safari) ---------- */
  function detach(r) {
    if (!r) return;
    try { r.onstart = r.onresult = r.onerror = r.onend = null; } catch (e) {}
    try { if (r.abort) r.abort(); else if (r.stop) r.stop(); } catch (e) {}
  }
  function stopMic() {
    var r = st.recog; st.recog = null; detach(r);
    st.listening = false;
    var b = $("lfMicBtn"); if (b) b.setAttribute("aria-pressed", "false");
    if (st.mode === "listening") setMode("idle");
  }
  function micMsg(code) {
    var l = L();
    if (code === "not-allowed") return l.micNotAllowed;
    if (code === "service-not-allowed") return l.micServiceNotAllowed;
    if (code === "no-speech") return l.micNoSpeech;
    if (code === "unsupported") return l.micUnsupported;
    return l.micOther;
  }
  function micNote(code) { $("lfMicNote").textContent = code ? micMsg(code) : ""; }

  function startMic() {
    if (st.listening || st.recog) { stopMic(); return; }
    /* Cancel any active speech synchronously before rec.start() to avoid an audio-session conflict */
    if (st.speakTimer) { clearTimeout(st.speakTimer); st.speakTimer = null; }
    if (window.speechSynthesis) { try { window.speechSynthesis.cancel(); } catch (e) {} }
    try {
      var amb = window.SCAmbientMusic && window.SCAmbientMusic.audio;
      if (amb && !amb.paused) amb.pause();
    } catch (e) {}
    micNote("");
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { micNote("unsupported"); setType(true, true); return; }
    var r;
    try { r = new SR(); } catch (e) { micNote("unsupported"); setType(true, true); return; }
    st.recog = r;
    try { r.lang = SC_G ? SC_G.getBcp47(lang()) : (lang() === "fi" ? "fi-FI" : "en-US"); r.interimResults = true; r.continuous = false; r.maxAlternatives = 1; } catch (e) {}
    r.onstart = function () { if (st.recog !== r) return; st.listening = true; setMode("listening"); $("lfMicBtn").setAttribute("aria-pressed", "true"); };
    r.onresult = function (ev) {
      if (st.recog !== r) return;
      var interim = "", fin = "";
      for (var i = ev.resultIndex; i < ev.results.length; i++) { var tr = ev.results[i][0].transcript; if (ev.results[i].isFinal) fin += tr; else interim += tr; }
      if (interim) setSubtitle(interim, "you");
      if (fin.trim()) { st.recog = null; st.listening = false; detach(r); $("lfMicBtn").setAttribute("aria-pressed", "false"); handlePrompt(fin.trim()); }
    };
    r.onerror = function (ev) {
      if (st.recog !== r) return;
      var code = ev && ev.error ? ev.error : "";
      st.recog = null; st.listening = false;
      $("lfMicBtn").setAttribute("aria-pressed", "false");
      setMode("idle");
      if (code === "aborted") { micNote(""); return; }
      micNote(code);
      if (code === "service-not-allowed" || code === "audio-capture") { setType(true, true); }
      else if (code === "not-allowed") { setType(true, false); }
    };
    r.onend = function () {
      if (st.recog !== r) return;
      st.recog = null; st.listening = false;
      $("lfMicBtn").setAttribute("aria-pressed", "false");
      if (st.mode === "listening") setMode("idle");
    };
    st.listening = true;
    setMode("listening");
    $("lfMicBtn").setAttribute("aria-pressed", "true");
    try { r.start(); /* synchronous, directly in the tap handler */ }
    catch (e) {
      st.recog = null; st.listening = false; setMode("idle");
      $("lfMicBtn").setAttribute("aria-pressed", "false");
      var nm = e && e.name ? e.name : "";
      micNote(nm === "NotAllowedError" ? "not-allowed" : "other");
      if (nm === "NotAllowedError") setType(true, false);
    }
  }

  function refresh() {
    if (!$("lfCard")) return;
    var l = L();
    $("lfTitle").textContent = l.title;
    $("lfPinkLbl").textContent = l.pink;
    $("lfTurqLbl").textContent = l.turq;
    $("lfStartLbl").textContent = l.start;
    $("lfDisclosure").textContent = l.disclosure;
    $("lfVoiceLbl").textContent = l.voice;
    $("lfMenuLbl").textContent = l.menu;
    $("lfTypeLbl").textContent = l.type;
    $("lfEndLbl").textContent = l.end;
    $("lfMicBtn").setAttribute("aria-label", l.talk);
    $("lfInput").placeholder = l.placeholder;
    $("lfSend").textContent = l.send;
    $("lfMenuTitle").textContent = l.menuTitle;
    $("lfMenuHide").textContent = l.hide;
    var mb = $("lfMute");
    mb.textContent = st.muted ? "🔇" : "🔊";
    mb.setAttribute("aria-pressed", st.muted ? "true" : "false");
    mb.setAttribute("aria-label", st.muted ? l.unmute : l.mute);
    if (SC_G) SC_G.mountSelectors($("lfCard"));
    window.addEventListener("sc:langchange", function () { refresh(); });
    document.querySelectorAll("#lfCard [data-lf-lang]").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.lfLang === lang() ? "true" : "false"); });
    setMode(st.mode);
    if (st.started && st.who === "lumi") {
      var isIntro = Object.keys(COPY).some(function (k) { return COPY[k] && COPY[k].intro === st.subtitle; });
      if (isIntro) setSubtitle(l.intro, "lumi");
    }
    if (st.menuOpen) renderMenu();
    if (st.typeOpen) renderChips();
  }

  function bind() {
    $("lfStart").addEventListener("click", function () { startConversation(false); });
    $("lfMicBtn").addEventListener("click", function () { startMic(); });
    $("lfEndBtn").addEventListener("click", endCall);
    $("lfVoiceBtn").addEventListener("click", function () { setPersona(st.persona === "pink" ? "turq" : "pink"); });
    $("lfMenuBtn").addEventListener("click", function () { setMenu(!st.menuOpen); });
    $("lfMenuHide").addEventListener("click", function () { setMenu(false); });
    $("lfTypeBtn").addEventListener("click", function () { setType(!st.typeOpen, true); });
    $("lfMute").addEventListener("click", function () {
      st.muted = !st.muted;
      if (st.muted && window.speechSynthesis) { try { window.speechSynthesis.cancel(); } catch (e) {} }
      refresh();
    });
    document.querySelectorAll("#lfCard .lf-side-btn").forEach(function (b) { b.addEventListener("click", function () { setPersona(b.dataset.persona); }); });
    document.querySelectorAll("#lfCard [data-lf-lang]").forEach(function (b) {
      b.addEventListener("click", function () {
        var target = document.querySelector('.lang-btn[data-lang="' + b.dataset.lfLang + '"]');
        if (target) target.click();
      });
    });
    $("lfForm").addEventListener("submit", function (e) {
      e.preventDefault();
      var i = $("lfInput"); var v = i.value.trim(); if (!v) return;
      i.value = ""; handlePrompt(v);
    });
    $("lfChips").addEventListener("click", function (e) {
      var c = e.target.closest("[data-q]"); if (c) handlePrompt(c.getAttribute("data-q"));
    });
    /* Leaving the Lumi tab stops the mic */
    document.querySelectorAll(".nav-btn").forEach(function (b) {
      b.addEventListener("click", function () { if (b.dataset.tab !== "lumi") stopMic(); });
    });
  }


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

  var appVfx = createLumiVfx({
    stage: function () { return document.getElementById("lfPortrait"); },
    portrait: function () { return $("lfAvatar"); },
    pointerHost: function () { return $("lfCard"); },
    isVisible: function () {
      var v = $("view-lumi");
      return !!v && v.classList.contains("active");
    },
    cupX: 0.18,
    cupY: 0.30
  });
  var appVfxWasVisible = false;
  function appVfxSync(burstOnOpen) {
    if (!appVfx.attach()) return;
    var v = $("view-lumi");
    var vis = !!v && v.classList.contains("active") && !document.hidden;
    appVfx.setSpeaking(st.mode === "speaking");
    if (vis) {
      appVfx.start();
      if (burstOnOpen && !appVfxWasVisible) setTimeout(function () { appVfx.burst(); }, 140);
    } else appVfx.stop();
    appVfxWasVisible = vis;
  }

  function init() {
    build();
    document.querySelectorAll("[data-app-theme]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyAppTheme(btn.getAttribute("data-app-theme"), false);
      });
    });
    var savedTheme = "turquoise";
    try {
      savedTheme = localStorage.getItem("sc-theme-v5") || localStorage.getItem("smartcafe_theme") || "turquoise";
    } catch (e) {}
    applyAppTheme(savedTheme, false);
    /* Corner Lumi button opens the Face-to-Face Lumi tab */
    var fab = $("lumiFab");
    if (fab) fab.onclick = function () { var n = document.querySelector('.nav-btn[data-tab="lumi"]'); if (n) n.click(); };
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();

  window.SCLumiStage = { refresh: refresh, end: endCall };
})();
