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
  function lang() { return document.documentElement.lang === "fi" ? "fi" : "en"; }
  function L() { return COPY[lang()]; }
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
              '<button type="button" data-lf-lang="fi">FI</button><span aria-hidden="true">|</span><button type="button" data-lf-lang="en">EN</button>' +
            '</div>' +
            '<button type="button" class="lf-icon-btn" id="lfMute" aria-pressed="false"></button>' +
          '</div>' +
        '</div>' +
        '<div class="lf-portrait-wrap" id="lfPortrait">' +
          '<div class="lf-halo" aria-hidden="true"></div>' +
          '<div class="lf-ring" aria-hidden="true"></div>' +
          '<div class="lf-avatar" id="lfAvatar">' +
            '<img id="lfImg" src="assets/lumi/lumi-pink.webp" alt="Lumi">' +
            '<span class="lf-blink" aria-hidden="true"></span>' +
          '</div>' +
          '<div class="lf-waves" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>' +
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
  }

  function setMode(m) {
    st.mode = m;
    var c = $("lfCard"); if (c) c.dataset.mode = m;
    var s = $("lfStatus"); if (!s) return;
    var l = L();
    s.textContent = m === "listening" ? l.listening : m === "speaking" ? l.speaking : (st.started ? l.live : l.status);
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
        u.lang = lang() === "fi" ? "fi-FI" : "en-US";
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

  function reply(q) {
    var s = String(q || "").toLowerCase();
    var l = L();
    if (/bag|puss|store|kauppa|250|500|1 ?kg|bean|papu|grind|jauhat|trio/.test(s)) return l.rBags;
    if (/ship|deliver|worldwide|toimit|maailm|region|alue/.test(s)) return l.rShip;
    if (/brew|valmist|scan|skannaa|keitt|cup|kuppi/.test(s)) return l.rBrew;
    if (/menu|drink|juoma|latte|matcha|espresso/.test(s)) return l.rMenu;
    if (/allerg/.test(s)) return l.rAllerg;
    if (/refund|billing|complain|hyvit|lasku|reklama/.test(s)) return l.rContact;
    if (/^(hi|hello|hei|moi|terve)\b/.test(s)) return l.rHello;
    if (/thank|kiitos/.test(s)) return l.rThanks;
    return l.rFallback;
  }

  function handlePrompt(text, who) {
    if (!st.started) startConversation(true);
    setSubtitle(text, "you");
    var r = reply(text);
    setTimeout(function () { setSubtitle(r, "lumi"); speak(r); }, 350);
  }

  function startConversation(silent) {
    st.started = true;
    $("lfWelcome").hidden = true;
    $("lfCallbar").hidden = false;
    $("lfCard").classList.add("in-call");
    if (!silent) { setSubtitle(L().intro, "lumi"); speak(L().intro); }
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

  function setPersona(p) {
    st.persona = p === "turq" ? "turq" : "pink";
    $("lfCard").dataset.persona = st.persona;
    $("lfImg").src = st.persona === "pink" ? "assets/lumi/lumi-pink.webp" : "assets/lumi/lumi-turquoise.webp";
    document.querySelectorAll("#lfCard .lf-side-btn").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.persona === st.persona ? "true" : "false"); });
  }

  function setMenu(open) {
    st.menuOpen = open;
    $("lfMenu").hidden = !open;
    $("lfMenuBtn").setAttribute("aria-pressed", open ? "true" : "false");
    if (open) { setType(false); renderMenu(); }
  }
  function renderMenu() {
    $("lfMenuScroll").innerHTML = '<div class="lf-menu-grid">' + MENU_IMGS.map(function (m) {
      return '<figure class="lf-menu-item"><img src="' + m[0] + '" alt="' + esc(m[1][lang()]) + '" loading="lazy"><figcaption>' + esc(m[1][lang()]) + '</figcaption></figure>';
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
    try { r.lang = lang() === "fi" ? "fi-FI" : "en-US"; r.interimResults = true; r.continuous = false; r.maxAlternatives = 1; } catch (e) {}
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
    document.querySelectorAll("#lfCard [data-lf-lang]").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.lfLang === lang() ? "true" : "false"); });
    setMode(st.mode);
    if (st.started && st.who === "lumi" && (st.subtitle === COPY.en.intro || st.subtitle === COPY.fi.intro)) setSubtitle(l.intro, "lumi");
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

  function init() {
    build();
    /* Corner Lumi button opens the Face-to-Face Lumi tab */
    var fab = $("lumiFab");
    if (fab) fab.onclick = function () { var n = document.querySelector('.nav-btn[data-tab="lumi"]'); if (n) n.click(); };
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();

  window.SCLumiStage = { refresh: refresh, end: endCall };
})();
