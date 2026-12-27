/* ==========================================================================
   Smart Café Finland Oy — Unified 24/7 Digiklinikka-Style Lumi Digital Concierge
   + Real-Time Synchronized Lip-Sync Mouth Overlay (Turquoise & Pink Lumi)
   Mounts directly inside existing Lumi panels (.ll-card on / & /store/, .lf-card on /app/)
   100% textContent-only DOM, €0 client-side brain, Gate G4 compliant (info@smartcafe.fi)
   ========================================================================== */
(function () {
  "use strict";

  var COPY = {
    en: {
      badge: "24/7 Concierge",
      title: "Lumi · Smart Café Concierge",
      sub: "Instant answers · 30 drinks · Coffee Store · 24/7 team handoff",
      voiceOn: "Voice On",
      voiceOff: "Voice Off",
      teamBtn: "24/7 Team",
      placeholder: "Ask Lumi about drinks, oat milk, Coffee Store, boxes...",
      send: "Send",
      welcome: "Hi, I'm Lumi from Smart Café, from the happiest country in the world, Finland. Pick a topic above or ask anything below.",
      customize: "Customize in /app/",
      buyStripe: "Buy via Stripe",
      openStore: "Open /store/",
      boxesLabel: "Matte-black shipping boxes:",
      vatNote: "incl. 13.5% VAT",
      tempAll: "All",
      tempHot: "Hot",
      tempIced: "Iced",
      styleAll: "All styles",
      styleEsp: "Espresso",
      styleOat: "Oat milk",
      styleMatcha: "Matcha & Tea",
      escTitle: "24/7 Live Team Escalation",
      escSub: "Our 24/7 Smart Café team responds quickly to drink, order, and B2B inquiries.",
      namePh: "Your name",
      emailPh: "Your email",
      msgPh: "How can our 24/7 team help you?",
      topicDrink: "Drink & Menu",
      topicOrder: "Order / Pre-Order Support",
      topicB2b: "B2B / Venue Partnership",
      topicPress: "Press / Sponsorship",
      topicGeneral: "General Inquiry",
      orderPh: "Order # (optional)",
      submitTicket: "Send to 24/7 Team",
      sendingTicket: "Sending…",
      missingFields: "Please enter your name, a valid email address, and your message.",
      emailCta: "Email info@smartcafe.fi",
      waCta: "WhatsApp 24/7",
      copyCta: "Copy summary",
      copied: "Message summary copied — paste into email or WhatsApp anytime. Our 24/7 team replies quickly.",
      readyNote: "Ready to send via info@smartcafe.fi or WhatsApp. Our 24/7 team replies quickly."
    },
    fi: {
      badge: "24/7-neuvonta",
      title: "Lumi · Smart Café -neuvonta",
      sub: "Välitön apu · 30 juomaa · Kahvikauppa · 24/7-tiimi",
      voiceOn: "Ääni päällä",
      voiceOff: "Ääni pois",
      teamBtn: "24/7-tiimi",
      placeholder: "Kysy Lumilta juomista, kauramaidosta, kahvikaupasta...",
      send: "Lähetä",
      welcome: "Hei, olen Lumi Smart Cafésta, maailman onnellisimmasta maasta, Suomesta. Valitse aihe yltä tai kirjoita kysymyksesi alle.",
      customize: "Räätälöi /app/",
      buyStripe: "Osta Stripellä",
      openStore: "Avaa /store/",
      boxesLabel: "Mattamustat lähetyslaatikot:",
      vatNote: "sis. ALV 13,5 %",
      tempAll: "Kaikki",
      tempHot: "Kuuma",
      tempIced: "Jää",
      styleAll: "Kaikki",
      styleEsp: "Espresso",
      styleOat: "Kauramaito",
      styleMatcha: "Matcha & tee",
      escTitle: "Yhteys 24/7-tiimiin",
      escSub: "Smart Cafén 24/7-tiimi vastaa nopeasti tilaus-, juoma- ja B2B-kysymyksiin.",
      namePh: "Nimesi",
      emailPh: "Sähköpostisi",
      msgPh: "Miten 24/7-tiimimme voi auttaa?",
      topicDrink: "Juoma & menu",
      topicOrder: "Tilaus- ja ennakkotilaustuki",
      topicB2b: "Yritykset & sijainnit (B2B)",
      topicPress: "Lehdistö / Sponsorointi",
      topicGeneral: "Yleinen kysymys",
      orderPh: "Tilausnumero (valinnainen)",
      submitTicket: "Lähetä 24/7-tiimille",
      sendingTicket: "Lähetetään…",
      missingFields: "Täytä nimi, kelvollinen sähköpostiosoite ja viesti.",
      emailCta: "Sähköposti info@smartcafe.fi",
      waCta: "WhatsApp 24/7",
      copyCta: "Kopioi yhteenveto",
      copied: "Viestiyhteenveto kopioitu — voit liittää sen sähköpostiin tai WhatsAppiin. 24/7-tiimimme vastaa nopeasti.",
      readyNote: "Valmis lähetettäväksi osoitteeseen info@smartcafe.fi tai WhatsAppiin. 24/7-tiimimme vastaa nopeasti."
    }
  };

  function getLang() {
    var l = (document.documentElement.getAttribute("lang") || "en").toLowerCase();
    return l.indexOf("fi") === 0 ? "fi" : "en";
  }

  function getTheme() {
    var t = (document.documentElement.getAttribute("data-theme") || "").toLowerCase();
    if (t === "pink") return "pink";
    if (t === "turquoise") return "turquoise";
    var ll = document.getElementById("lumiPanel");
    if (ll && ll.getAttribute("data-ll-side") === "pink") return "pink";
    var lf = document.getElementById("lfCard");
    if (lf && lf.getAttribute("data-persona") === "pink") return "pink";
    return "turquoise";
  }

  function isAppPath() { return (window.location.pathname || "").indexOf("/app") !== -1; }
  function isStorePath() { return (window.location.pathname || "").indexOf("/store") !== -1; }

  function appHref(hash) {
    if (isAppPath()) return hash || "#scmc-root";
    if (isStorePath()) return "../app/" + (hash || "#scmc-root");
    return "app/" + (hash || "#scmc-root");
  }

  function storeHref() {
    if (isStorePath()) return "#products";
    if (isAppPath()) return "../store/";
    return "store/";
  }

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }

  function clearNode(node) {
    while (node.firstChild) node.removeChild(node.firstChild);
  }

  function updateCaption(hostKind, text) {
    var sub = hostKind === "app" ? document.getElementById("lfSubtitle") : document.getElementById("llSubtitle");
    var txt = hostKind === "app" ? document.getElementById("lfSubText") : document.getElementById("llSubtitleText");
    var who = hostKind === "app" ? document.getElementById("lfWho") : document.getElementById("llSubtitleWho");
    if (sub && txt) {
      sub.hidden = false;
      if (who) who.textContent = "Lumi";
      txt.textContent = String(text || "");
    }
  }

  /* ---------- Sub-Pixel-Aligned Lip-Sync Mouth Overlay (BOTH Turquoise & Pink Lumi) ---------- */
  var MOUTH_COORDS = {
    turquoise: { nx: 0.500, ny: 0.452, nw: 0.125 },
    pink: { nx: 0.450, ny: 0.480, nw: 0.125 }
  };

  function detectAvatarSide(img) {
    var src = (img && (img.currentSrc || img.getAttribute("src")) || "").toLowerCase();
    if (src.indexOf("pink") !== -1) return "pink";
    if (src.indexOf("turq") !== -1) return "turquoise";
    return getTheme();
  }

  function createMouthSvg() {
    var ns = "http://www.w3.org/2000/svg";
    var wrap = document.createElement("span");
    wrap.className = "sc-lumi-mouth";
    wrap.setAttribute("aria-hidden", "true");
    var svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 24 16");
    var outer = document.createElementNS(ns, "path");
    outer.setAttribute("d", "M2.5 3.2 Q12 6.2 21.5 3.2 Q20.6 13.8 12 14.4 Q3.4 13.8 2.5 3.2 Z");
    outer.setAttribute("fill", "#5a1b2d");
    outer.setAttribute("stroke", "rgba(36, 10, 18, 0.55)");
    outer.setAttribute("stroke-width", "0.8");
    var tongue = document.createElementNS(ns, "ellipse");
    tongue.setAttribute("cx", "12");
    tongue.setAttribute("cy", "11.2");
    tongue.setAttribute("rx", "5.8");
    tongue.setAttribute("ry", "2.6");
    tongue.setAttribute("fill", "#d96c87");
    tongue.setAttribute("opacity", "0.88");
    svg.appendChild(outer);
    svg.appendChild(tongue);
    wrap.appendChild(svg);
    return wrap;
  }

  function positionMouth(host, img, mouthEl) {
    if (!host || !img || !mouthEl) return;
    var hr = host.getBoundingClientRect();
    var ir = img.getBoundingClientRect();
    if (!hr.width || !hr.height || !ir.width || !ir.height) return;
    var nw = img.naturalWidth || 484;
    var nh = img.naturalHeight || 700;
    var cs = window.getComputedStyle(img);
    var fit = cs.objectFit || "fill";
    var scale = fit === "cover"
      ? Math.max(ir.width / nw, ir.height / nh)
      : Math.min(ir.width / nw, ir.height / nh);
    var rw = nw * scale;
    var rh = nh * scale;
    var ox = (ir.width - rw) * 0.5;
    var oy = (ir.height - rh) * 0.5;
    var side = detectAvatarSide(img);
    var mc = MOUTH_COORDS[side] || MOUTH_COORDS.turquoise;
    var leftPx = (ir.left - hr.left) + ox + mc.nx * rw;
    var topPx = (ir.top - hr.top) + oy + mc.ny * rh;
    var widthPx = Math.max(7, Math.min(28, rw * mc.nw));
    mouthEl.style.left = leftPx.toFixed(1) + "px";
    mouthEl.style.top = topPx.toFixed(1) + "px";
    mouthEl.style.width = widthPx.toFixed(1) + "px";
  }

  function attachLipSyncOverlays() {
    var hosts = document.querySelectorAll("#llAvatarFrame, #lfAvatar, .scv9-lumi-body, #lumiFab");
    for (var i = 0; i < hosts.length; i++) {
      var host = hosts[i];
      var img = host.querySelector("img");
      if (!img) continue;
      host.classList.add("sc-lumi-lipsync-host");
      if (!host.getAttribute("data-lumi-mouth")) {
        host.setAttribute("data-lumi-mouth", "closed");
      }
      var mouthEl = host.querySelector(".sc-lumi-mouth");
      if (!mouthEl) {
        mouthEl = createMouthSvg();
        host.appendChild(mouthEl);
        (function (h, im, m) {
          im.addEventListener("load", function () { positionMouth(h, im, m); });
        })(host, img, mouthEl);
      }
      positionMouth(host, img, mouthEl);
    }
  }

  window.addEventListener("resize", attachLipSyncOverlays);
  window.addEventListener("sc:lumilipsync", attachLipSyncOverlays);

  function mountInto(hostCard, hostKind) {
    if (!hostCard || hostCard.querySelector(".sc-lc")) return;

    var state = {
      lang: getLang(),
      theme: getTheme(),
      voiceEnabled: false,
      activeChip: null,
      tempFilter: "all",
      styleFilter: "all",
      escTopic: "general",
      escName: "",
      escEmail: "",
      escOrder: "",
      escMsg: "",
      messages: [],
      stageView: null,
      stageEscTopic: "general",
      captionKind: null,
      captionChip: null,
      captionQuery: null
    };

    var badgeEl = el("span", "sc-lc-badge");
    badgeEl.appendChild(el("span", "sc-lc-badge-dot"));
    badgeEl.appendChild(el("span", "sc-lc-badge-txt", COPY[state.lang].badge));

    var wrap = el("section", "sc-lc");
    wrap.setAttribute("data-sc-concierge", hostKind);
    wrap.setAttribute("data-lc-theme", state.theme);
    wrap.setAttribute("aria-label", COPY[state.lang].title);

    var head = el("div", "sc-lc-head");
    var titleCol = el("div");
    var titleRow = el("div", "sc-lc-title-wrap");
    var titleEl = el("h3", "sc-lc-title", COPY[state.lang].title);
    titleRow.appendChild(titleEl);
    titleRow.appendChild(badgeEl);
    var subEl = el("p", "sc-lc-sub", COPY[state.lang].sub);
    titleCol.appendChild(titleRow);
    titleCol.appendChild(subEl);

    var tools = el("div", "sc-lc-tools");
    var voiceBtn = el("button", "sc-lc-tool-btn", COPY[state.lang].voiceOff);
    voiceBtn.type = "button";
    voiceBtn.setAttribute("aria-pressed", "false");
    voiceBtn.setAttribute("data-lc-voice", "1");

    var teamBtn = el("button", "sc-lc-tool-btn", COPY[state.lang].teamBtn);
    teamBtn.type = "button";
    teamBtn.setAttribute("data-lc-escalate-open", "1");

    tools.appendChild(voiceBtn);
    tools.appendChild(teamBtn);
    head.appendChild(titleCol);
    head.appendChild(tools);
    wrap.appendChild(head);

    var triageRow = el("div", "sc-lc-triage");
    triageRow.setAttribute("role", "group");
    triageRow.setAttribute("aria-label", "Guided Triage");
    wrap.appendChild(triageRow);

    var logEl = el("div", "sc-lc-log");
    logEl.setAttribute("aria-live", "polite");
    wrap.appendChild(logEl);

    var stageEl = el("div", "sc-lc-stage");
    stageEl.hidden = true;
    wrap.appendChild(stageEl);

    var formEl = el("form", "sc-lc-composer");
    var inputEl = el("input", "sc-lc-input");
    inputEl.type = "text";
    inputEl.maxLength = 240;
    inputEl.autocomplete = "off";
    inputEl.placeholder = COPY[state.lang].placeholder;
    inputEl.setAttribute("aria-label", COPY[state.lang].placeholder);
    var sendBtn = el("button", "sc-lc-send", COPY[state.lang].send);
    sendBtn.type = "submit";
    formEl.appendChild(inputEl);
    formEl.appendChild(sendBtn);
    wrap.appendChild(formEl);

    function c() { return COPY[state.lang] || COPY.en; }

    function speakIfEnabled(text) {
      updateCaption(hostKind, text);
      state.captionKind = "spoken";
      if (!state.voiceEnabled) return;
      var B = window.SCLumiBrain;
      if (B && typeof B.speak === "function") {
        try {
          B.speak(text, { lang: state.lang, side: state.theme === "pink" ? "pink" : "turquoise" });
        } catch (e) {}
      }
    }

    function pushMessage(who, text, meta) {
      var m = { who: who, text: String(text || "") };
      if (meta) { m.kind = meta.kind; m.chip = meta.chip; m.query = meta.query; }
      state.messages.push(m);
      if (state.messages.length > 10) state.messages = state.messages.slice(-10);
      renderLog();
    }

    function renderLog() {
      clearNode(logEl);
      for (var i = 0; i < state.messages.length; i++) {
        var m = state.messages[i];
        logEl.appendChild(el("div", "sc-lc-msg " + (m.who === "user" ? "sc-lc-msg-user" : "sc-lc-msg-lumi"), m.text));
      }
      logEl.scrollTop = logEl.scrollHeight;
    }

    function renderTriageChips() {
      clearNode(triageRow);
      var B = window.SCLumiBrain;
      var chips = (B && B.CONCIERGE && B.CONCIERGE.TRIAGE_CHIPS) || [
        { id: "drink-finder", en: "Drink Finder", fi: "Juomavalitsin" },
        { id: "coffee-store", en: "Coffee Store & Boxes", fi: "Kahvikauppa & laatikot" },
        { id: "b2b-venue", en: "B2B / Venue Partnership", fi: "Yritykset & sijainnit" },
        { id: "order-support", en: "Order / Pre-Order Support", fi: "Tilaus- ja ennakkotilaustuki" },
        { id: "faq", en: "FAQ", fi: "UKK" }
      ];
      for (var i = 0; i < chips.length; i++) {
        (function (ch) {
          var btn = el("button", "sc-lc-chip", state.lang === "fi" ? ch.fi : ch.en);
          btn.type = "button";
          btn.setAttribute("data-lc-triage", ch.id);
          btn.setAttribute("aria-pressed", state.activeChip === ch.id ? "true" : "false");
          btn.addEventListener("click", function () { openTriage(ch.id); });
          triageRow.appendChild(btn);
        })(chips[i]);
      }
    }

    function renderDrinkFinder() {
      state.stageView = "drink-finder";
      clearNode(stageEl);
      stageEl.hidden = false;
      var B = window.SCLumiBrain;
      var t = c();

      var filterRow = el("div", "sc-lc-filters");
      [{ k: "all", lbl: t.tempAll }, { k: "hot", lbl: t.tempHot }, { k: "iced", lbl: t.tempIced }].forEach(function (item) {
        var b = el("button", "sc-lc-pill", item.lbl);
        b.type = "button";
        b.setAttribute("aria-pressed", state.tempFilter === item.k ? "true" : "false");
        b.addEventListener("click", function () { state.tempFilter = item.k; renderDrinkFinder(); });
        filterRow.appendChild(b);
      });
      [{ k: "all", lbl: t.styleAll }, { k: "espresso", lbl: t.styleEsp }, { k: "oat", lbl: t.styleOat }, { k: "matcha", lbl: t.styleMatcha }].forEach(function (item) {
        var b = el("button", "sc-lc-pill", item.lbl);
        b.type = "button";
        b.setAttribute("aria-pressed", state.styleFilter === item.k ? "true" : "false");
        b.addEventListener("click", function () { state.styleFilter = item.k; renderDrinkFinder(); });
        filterRow.appendChild(b);
      });
      stageEl.appendChild(filterRow);

      var drinks = (B && B.CONCIERGE) ? B.CONCIERGE.filterDrinks({ temp: state.tempFilter, style: state.styleFilter }) : [];
      var grid = el("div", "sc-lc-grid");
      drinks.forEach(function (d) {
        var row = el("div", "sc-lc-item");
        var info = el("div", "sc-lc-item-info");
        var name = state.lang === "fi" ? d.fi : d.en;
        var priceTxt = d.price && B && B.formatEuro ? B.formatEuro(d.price, state.lang === "fi") : "";
        var openTxt = d.open && B && B.formatEuro ? B.formatEuro(d.open, state.lang === "fi") : "";
        var meta = (state.lang === "fi" ? d.dfi : d.den) || "";
        if (priceTxt) meta = (openTxt ? (openTxt + " / " + priceTxt) : priceTxt) + (meta ? " · " + meta : "");
        info.appendChild(el("div", "sc-lc-item-name", name));
        info.appendChild(el("div", "sc-lc-item-meta", meta));

        var cta = el("a", "sc-lc-link", t.customize);
        cta.href = appHref("#scmc-root");
        cta.addEventListener("click", function (ev) {
          if (isAppPath()) {
            ev.preventDefault();
            var menuTab = document.querySelector('.bottom-nav [data-tab="menu"]');
            if (menuTab) menuTab.click();
          }
        });
        row.appendChild(info);
        row.appendChild(cta);
        grid.appendChild(row);
      });
      stageEl.appendChild(grid);
    }

    function renderCoffeeStore() {
      state.stageView = "coffee-store";
      clearNode(stageEl);
      stageEl.hidden = false;
      var B = window.SCLumiBrain;
      var t = c();
      var bags = (B && B.BAGS) ? B.BAGS : [];
      var boxes = (B && B.BOXES) ? B.BOXES : [];

      var grid = el("div", "sc-lc-grid");
      bags.forEach(function (b) {
        var row = el("div", "sc-lc-item");
        var info = el("div", "sc-lc-item-info");
        var name = state.lang === "fi" ? b.fi : b.en;
        var priceStr = (b.price && B && B.formatEuro) ? B.formatEuro(b.price, state.lang === "fi") : "";
        info.appendChild(el("div", "sc-lc-item-name", name));
        info.appendChild(el("div", "sc-lc-item-meta", (priceStr ? priceStr + " (" + t.vatNote + ") · " : "") + (state.lang === "fi" ? b.dfi : b.den)));

        var cta = el("a", "sc-lc-link", t.buyStripe);
        cta.href = b.stripeUrl || storeHref();
        cta.target = "_blank";
        cta.rel = "noopener noreferrer";
        row.appendChild(info);
        row.appendChild(cta);
        grid.appendChild(row);
      });
      stageEl.appendChild(grid);

      if (boxes.length) {
        var boxSummary = boxes.map(function (bx) { return bx.code + " (" + bx.dims + ")"; }).join(" · ");
        stageEl.appendChild(el("div", "sc-lc-boxes", t.boxesLabel + " " + boxSummary));
      }

      var storeBtn = el("a", "sc-lc-link sc-lc-link-ghost", t.openStore);
      storeBtn.href = storeHref();
      stageEl.appendChild(storeBtn);
    }

    function renderFaq(items) {
      state.stageView = "faq";
      clearNode(stageEl);
      stageEl.hidden = false;
      (items || []).forEach(function (f) {
        var card = el("div", "sc-lc-faq-item");
        card.appendChild(el("div", "sc-lc-faq-q", f.q));
        card.appendChild(el("div", "sc-lc-faq-a", f.a));
        stageEl.appendChild(card);
      });
    }

    function renderEscalation(preTopic) {
      state.stageView = "escalate";
      if (preTopic) state.escTopic = preTopic;
      state.stageEscTopic = state.escTopic;
      clearNode(stageEl);
      stageEl.hidden = false;
      var B = window.SCLumiBrain;
      var t = c();

      stageEl.appendChild(el("div", "sc-lc-item-name", t.escTitle));
      stageEl.appendChild(el("div", "sc-lc-item-meta", t.escSub));

      var form = el("div", "sc-lc-esc-form");
      form.setAttribute("data-lc-esc-form", "1");

      var row = el("div", "sc-lc-esc-row");
      var nameIn = el("input", "sc-lc-field");
      nameIn.type = "text";
      nameIn.placeholder = t.namePh;
      nameIn.value = state.escName;
      nameIn.setAttribute("aria-label", t.namePh);
      nameIn.setAttribute("data-lc-esc-name", "1");

      var emailIn = el("input", "sc-lc-field");
      emailIn.type = "email";
      emailIn.placeholder = t.emailPh;
      emailIn.value = state.escEmail;
      emailIn.setAttribute("aria-label", t.emailPh);
      emailIn.setAttribute("data-lc-esc-email", "1");
      row.appendChild(nameIn);
      row.appendChild(emailIn);

      var topicSel = el("select", "sc-lc-field");
      topicSel.setAttribute("aria-label", state.lang === "fi" ? "Aihe" : "Topic");
      topicSel.setAttribute("data-lc-esc-topic", "1");
      [
        { v: "drink", l: t.topicDrink },
        { v: "order", l: t.topicOrder },
        { v: "b2b", l: t.topicB2b },
        { v: "press", l: t.topicPress },
        { v: "general", l: t.topicGeneral }
      ].forEach(function (opt) {
        var o = el("option", "", opt.l);
        o.value = opt.v;
        if (state.escTopic === opt.v) o.selected = true;
        topicSel.appendChild(o);
      });

      var orderIn = el("input", "sc-lc-field");
      orderIn.type = "text";
      orderIn.placeholder = t.orderPh;
      orderIn.value = state.escOrder;
      orderIn.setAttribute("aria-label", t.orderPh);
      orderIn.setAttribute("data-lc-esc-order", "1");
      var hpIn = el("input", "sc-lc-hp");
      hpIn.type = "text";
      hpIn.tabIndex = -1;
      hpIn.autocomplete = "off";
      hpIn.setAttribute("aria-hidden", "true");
      hpIn.style.position = "absolute";
      hpIn.style.left = "-9999px";
      hpIn.style.opacity = "0";
      hpIn.style.pointerEvents = "none";
      var msgIn = el("textarea", "sc-lc-field");
      msgIn.rows = 2;
      msgIn.placeholder = t.msgPh;
      msgIn.value = state.escMsg;
      msgIn.setAttribute("aria-label", t.msgPh);
      msgIn.setAttribute("data-lc-esc-msg", "1");

      var actions = el("div", "sc-lc-esc-actions");
      var submitBtn = el("button", "sc-lc-link", t.submitTicket); submitBtn.style.border = "0"; submitBtn.style.cursor = "pointer";
      submitBtn.type = "button";
      submitBtn.setAttribute("data-lc-ticket-submit", "1");
      var mailLink = el("a", "sc-lc-link", t.emailCta);
      mailLink.setAttribute("data-lc-mailto", "1");
      var waLink = el("a", "sc-lc-link sc-lc-link-ghost", t.waCta);
      waLink.target = "_blank";
      waLink.rel = "noopener noreferrer";
      waLink.setAttribute("data-lc-wa", "1");
      var copyBtn = el("button", "sc-lc-pill", t.copyCta);
      copyBtn.type = "button";
      copyBtn.setAttribute("data-lc-copy", "1");

      var statusEl = el("p", "sc-lc-esc-status", t.readyNote);

      function syncLinks() {
        state.escName = nameIn.value;
        state.escEmail = emailIn.value;
        state.escOrder = orderIn.value;
        state.escTopic = topicSel.value;
        state.escMsg = msgIn.value;
        var built = (B && B.CONCIERGE)
          ? B.CONCIERGE.buildEscalation({
              name: state.escName,
              email: state.escEmail,
              topic: state.escTopic,
              message: state.escMsg,
              lang: state.lang
            })
          : { mailto: "mailto:info@smartcafe.fi", whatsapp: "https://wa.me/358413127330", summary: state.escMsg };
        mailLink.href = built.mailto;
        waLink.href = built.whatsapp;
        return built;
      }

      orderIn.addEventListener("input", syncLinks);
      submitBtn.addEventListener("click", function () {
        syncLinks();
        var nm = String(state.escName || "").trim();
        var em = String(state.escEmail || "").trim();
        var ms = String(state.escMsg || "").trim();
        if (!nm || !em || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em) || !ms) {
          statusEl.textContent = t.missingFields;
          return;
        }
        var ep = typeof window.LUMI_TICKET_ENDPOINT === "string" ? window.LUMI_TICKET_ENDPOINT.trim() : "";
        if (!ep || typeof window.fetch !== "function") {
          statusEl.textContent = t.readyNote;
          return;
        }
        submitBtn.disabled = true;
        submitBtn.textContent = t.sendingTicket;
        var ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
        var tm = ctrl ? setTimeout(function () { try { ctrl.abort(); } catch (e) {} }, 4500) : null;
        window.fetch(ep, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            category: state.escTopic || "general",
            name: nm,
            email: em,
            orderNumber: String(state.escOrder || "").trim(),
            message: ms,
            lang: state.lang,
            website: hpIn.value || ""
          }),
          signal: ctrl ? ctrl.signal : undefined
        }).then(function (r) {
          if (tm) clearTimeout(tm);
          return r.json().catch(function () { return null; });
        }).then(function (d) {
          submitBtn.disabled = false;
          submitBtn.textContent = t.submitTicket;
          if (d && d.ok) {
            statusEl.textContent = String(d.message || t.readyNote);
            if (d.mailtoUrl) mailLink.href = d.mailtoUrl;
            if (d.whatsappUrl) waLink.href = d.whatsappUrl;
          } else {
            statusEl.textContent = (d && d.error) ? String(d.error) : t.readyNote;
          }
        }).catch(function () {
          if (tm) clearTimeout(tm);
          submitBtn.disabled = false;
          submitBtn.textContent = t.submitTicket;
          statusEl.textContent = t.readyNote;
        });
      });
      nameIn.addEventListener("input", syncLinks);
      emailIn.addEventListener("input", syncLinks);
      topicSel.addEventListener("change", syncLinks);
      msgIn.addEventListener("input", syncLinks);
      copyBtn.addEventListener("click", function () {
        var built = syncLinks();
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(built.summary).catch(function () {});
        }
        statusEl.textContent = c().copied;
      });

      syncLinks();
      actions.appendChild(submitBtn);
      actions.appendChild(mailLink);
      actions.appendChild(waLink);
      actions.appendChild(copyBtn);

      form.appendChild(row);
      form.appendChild(topicSel);
      form.appendChild(orderIn);
      form.appendChild(hpIn);
      form.appendChild(msgIn);
      form.appendChild(actions);
      form.appendChild(statusEl);
      stageEl.appendChild(form);
    }

    function openTriage(chipId) {
      state.activeChip = chipId;
      renderTriageChips();
      var B = window.SCLumiBrain;
      var res = (B && B.CONCIERGE) ? B.CONCIERGE.triage(chipId, state.lang) : null;
      if (!res) return;
      pushMessage("lumi", res.text, { kind: "chip", chip: chipId });
      speakIfEnabled(res.text);
      state.captionKind = "chip";
      state.captionChip = chipId;
      if (res.mode === "drink-finder") renderDrinkFinder();
      else if (res.mode === "coffee-store") renderCoffeeStore();
      else if (res.mode === "escalate") renderEscalation(res.escalateTopic || "general");
      else if (res.mode === "faq") renderFaq(res.faqItems || []);
    }

    function fetchLiveConcierge(query, lang, side) {
      var ep = typeof window.LUMI_LIVE_ENDPOINT === "string" ? window.LUMI_LIVE_ENDPOINT.trim() : "";
      if (!ep || typeof window.fetch !== "function") return Promise.resolve(null);
      var ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
      var timer = ctrl ? setTimeout(function () { try { ctrl.abort(); } catch (e) {} }, 2500) : null;
      return window.fetch(ep, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: query, lang: lang, side: side }),
        signal: ctrl ? ctrl.signal : undefined
      }).then(function (r) {
        if (timer) clearTimeout(timer);
        return r.ok ? r.json() : null;
      }).then(function (d) {
        return d && typeof (d.reply || d.text) === "string" && String(d.reply || d.text).trim() ? d : null;
      }).catch(function () {
        if (timer) clearTimeout(timer);
        return null;
      });
    }

    function handleQuery(rawText) {
      var q = String(rawText || "").trim();
      if (!q) return;
      pushMessage("user", q, { kind: "user" });
      var B = window.SCLumiBrain;
      var localRes = (B && typeof B.answer === "function")
        ? B.answer(q, { lang: state.lang })
        : { text: c().welcome, lang: state.lang };
      var side = state.theme === "pink" ? "pink" : "turquoise";
      fetchLiveConcierge(q, state.lang, side).then(function (live) {
        var replyText = (live && (live.reply || live.text))
          ? String(live.reply || live.text)
          : (localRes && localRes.text ? localRes.text : c().welcome);
        pushMessage("lumi", replyText, { kind: "answer", query: q });
        speakIfEnabled(replyText);
        state.captionKind = "answer";
        state.captionQuery = q;
        if (live && (live.suggestEscalation || live.decision === "escalate_human")) {
          renderEscalation(live.escalationPreset || "general");
        } else if (localRes && localRes.bags && localRes.bags.length) {
          renderCoffeeStore();
        } else if (!live && /(contact|human|support|quote|b2b|venue|office|yhteys|tarjous|tuki|yritys)/i.test(q)) {
          renderEscalation(/b2b|venue|office|yritys|sijainti|toimisto/i.test(q) ? "b2b" : "general");
        }
      });
    }

    voiceBtn.addEventListener("click", function () {
      state.voiceEnabled = !state.voiceEnabled;
      voiceBtn.setAttribute("aria-pressed", state.voiceEnabled ? "true" : "false");
      voiceBtn.textContent = state.voiceEnabled ? c().voiceOn : c().voiceOff;
      if (!state.voiceEnabled && window.SCLumiBrain && typeof window.SCLumiBrain.stopSpeech === "function") {
        try { window.SCLumiBrain.stopSpeech(); } catch (e) {}
      }
    });

    teamBtn.addEventListener("click", function () {
      state.activeChip = null;
      renderTriageChips();
      renderEscalation("general");
    });

    formEl.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var val = inputEl.value;
      inputEl.value = "";
      handleQuery(val);
    });

    /* Language switch: re-render every visible concierge text in the newly selected language */
    function relocalizeConversation(t) {
      var B = window.SCLumiBrain;
      var changed = false;
      for (var i = 0; i < state.messages.length; i++) {
        var m = state.messages[i];
        if (!m || m.who !== "lumi") continue;
        var next = null;
        if (m.kind === "welcome" || (!m.kind && state.messages.length === 1)) {
          next = t.welcome;
        } else if (m.kind === "chip" && B && B.CONCIERGE) {
          var tr = B.CONCIERGE.triage(m.chip, state.lang);
          if (tr && tr.text) next = tr.text;
        } else if (m.kind === "answer" && m.query && B && typeof B.answer === "function") {
          try {
            var ar = B.answer(m.query, { lang: state.lang });
            if (ar && ar.text) next = ar.text;
          } catch (e) {}
        }
        if (next && next !== m.text) { m.text = next; changed = true; }
      }
      if (changed || state.messages.length) renderLog();

      var sub = hostKind === "app" ? document.getElementById("lfSubtitle") : document.getElementById("llSubtitle");
      var txt = hostKind === "app" ? document.getElementById("lfSubText") : document.getElementById("llSubtitleText");
      if (txt && sub && !sub.hidden) {
        var cap = null;
        if (state.captionKind === "chip" && B && B.CONCIERGE) {
          var cr = B.CONCIERGE.triage(state.captionChip, state.lang);
          if (cr && cr.text) cap = cr.text;
        } else if (state.captionKind === "answer" && state.captionQuery && B && typeof B.answer === "function") {
          try { var ca = B.answer(state.captionQuery, { lang: state.lang }); if (ca && ca.text) cap = ca.text; } catch (e2) {}
        }
        if (!cap) {
          for (var k = state.messages.length - 1; k >= 0; k--) {
            if (state.messages[k].who === "lumi") { cap = state.messages[k].text; break; }
          }
        }
        if (cap) txt.textContent = String(cap);
      }

      if (state.stageView === "drink-finder") renderDrinkFinder();
      else if (state.stageView === "coffee-store") renderCoffeeStore();
      else if (state.stageView === "faq") {
        var fr = (B && B.CONCIERGE) ? B.CONCIERGE.triage("faq", state.lang) : null;
        renderFaq(fr && fr.faqItems ? fr.faqItems : []);
      } else if (state.stageView === "escalate") renderEscalation(null);
    }

    function syncCopyAndTheme() {
      state.lang = getLang();
      state.theme = getTheme();
      wrap.setAttribute("data-lc-theme", state.theme);
      var t = c();
      wrap.setAttribute("aria-label", t.title);
      titleEl.textContent = t.title;
      subEl.textContent = t.sub;
      voiceBtn.textContent = state.voiceEnabled ? t.voiceOn : t.voiceOff;
      teamBtn.textContent = t.teamBtn;
      inputEl.placeholder = t.placeholder;
      inputEl.setAttribute("aria-label", t.placeholder);
      sendBtn.textContent = t.send;
      var bt = badgeEl.querySelector(".sc-lc-badge-txt");
      if (bt) bt.textContent = t.badge;
      renderTriageChips();
      relocalizeConversation(t);
      attachLipSyncOverlays();
    }

    pushMessage("lumi", c().welcome, { kind: "welcome" });
    renderTriageChips();

    if (hostKind === "home") {
      var callbar = hostCard.querySelector("#llCallbar");
      if (callbar) hostCard.insertBefore(wrap, callbar);
      else hostCard.appendChild(wrap);
    } else {
      var appCallbar = hostCard.querySelector("#lfCallbar");
      if (appCallbar) hostCard.insertBefore(wrap, appCallbar);
      else hostCard.appendChild(wrap);
    }

    window.addEventListener("sc:langchange", syncCopyAndTheme);
    if (window.MutationObserver) {
      new MutationObserver(syncCopyAndTheme).observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["lang", "data-theme"]
      });
    }
  }

  function tryMountAll() {
    attachLipSyncOverlays();
    var llCard = document.querySelector("#lumiPanel .ll-card");
    if (llCard) mountInto(llCard, "home");
    var lfCard = document.querySelector("#lumiStageRoot .lf-card");
    if (lfCard) mountInto(lfCard, "app");
  }

  function init() {
    tryMountAll();
    if (window.MutationObserver) {
      new MutationObserver(tryMountAll).observe(document.body, {
        childList: true,
        subtree: true
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
