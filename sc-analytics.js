/* Smart Café Finland Oy — consent-gated anonymous analytics */
(function () {
  "use strict";

  var CONSENT_KEY = "sc_analytics_consent";
  var TOKEN = "phc_sHXchrvLDrJrf3ESVtJgHVhgtroxaxJASdGMQgH6fbfP";
  var HOST = "https://eu.i.posthog.com";
  var sessionId = "";
  var pageSent = false;

  function consent() {
    try { return localStorage.getItem(CONSENT_KEY) || ""; } catch (e) { return ""; }
  }

  function setConsent(value) {
    try { localStorage.setItem(CONSENT_KEY, value); } catch (e) {}
  }

  function granted() { return consent() === "granted"; }

  function lang() {
    var l = (document.documentElement.getAttribute("lang") || "").toLowerCase();
    if (l.indexOf("fi") === 0) return "fi";
    try {
      var saved = localStorage.getItem("sc-lang") || localStorage.getItem("smartcafe_lang") || "";
      if (saved === "fi") return "fi";
    } catch (e) {}
    return "en";
  }

  function theme() {
    var t = (document.documentElement.getAttribute("data-theme") || "").toLowerCase();
    if (t === "pink" || t === "turquoise") return t;
    var pressed = document.querySelector('[data-theme-set][aria-pressed="true"], [data-app-theme][aria-pressed="true"], [data-store-theme][aria-pressed="true"]');
    if (pressed) {
      var v = pressed.getAttribute("data-theme-set") || pressed.getAttribute("data-app-theme") || pressed.getAttribute("data-store-theme") || "";
      if (v === "pink" || v === "turquoise") return v;
    }
    return "turquoise";
  }

  function surface() {
    var p = location.pathname || "/";
    if (p.indexOf("/app") !== -1) return "/app/";
    if (p.indexOf("/store") !== -1) return "/store/";
    return "/";
  }

  function uuid() {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    var b = new Uint8Array(16);
    if (window.crypto && crypto.getRandomValues) crypto.getRandomValues(b);
    else for (var i = 0; i < 16; i++) b[i] = Math.floor(Math.random() * 256);
    b[6] = (b[6] & 15) | 64;
    b[8] = (b[8] & 63) | 128;
    var h = [];
    for (var j = 0; j < 16; j++) h.push((b[j] + 256).toString(16).slice(1));
    return h.slice(0, 4).join("") + "-" + h.slice(4, 6).join("") + "-" + h.slice(6, 8).join("") + "-" + h.slice(8, 10).join("") + "-" + h.slice(10, 16).join("");
  }

  function ensureSession() {
    if (!sessionId) sessionId = uuid();
    return sessionId;
  }

  function capture(event, props) {
    if (!granted()) return;
    var id = ensureSession();
    var properties = {
      distinct_id: id,
      $process_person_profile: false,
      $geoip_disable: true,
      surface: surface(),
      lang: lang(),
      theme: theme()
    };
    if (props) {
      Object.keys(props).forEach(function (k) {
        if (props[k] != null && props[k] !== "") properties[k] = props[k];
      });
    }
    var body = JSON.stringify({
      api_key: TOKEN,
      event: event,
      distinct_id: id,
      properties: properties
    });
    try {
      fetch(HOST + "/capture/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: body,
        keepalive: true,
        credentials: "omit",
        mode: "cors"
      }).catch(function () {});
    } catch (e) {}
  }

  function pageView() {
    if (!granted() || pageSent) return;
    pageSent = true;
    capture("page_view", { surface: surface(), lang: lang(), theme: theme() });
  }

  function intentOf(text) {
    var q = String(text || "").toLowerCase();
    if (/oat|kaura/.test(q)) return "oat_milk";
    if (/milk|maito|maidon|dairy/.test(q)) return "milk";
    if (/allergen|allerg|ingredient|aineks|gluten|nut|pähkin/.test(q)) return "allergen";
    if (/recommend|suosittel/.test(q)) return "recommend";
    if (/pay|payment|paypal|stripe|paytrail|maks/.test(q)) return "payments";
    if (/ship|deliver|toimit|box|laatik/.test(q)) return "shipping";
    if (/bag|pouch|bean|puss|store|shop/.test(q)) return "store";
    if (/where|location|helsinki|missä|sijaint|open|auki/.test(q)) return "location";
    if (/drink|coffee|latte|menu|juoma|kahvi|matcha/.test(q)) return "drinks";
    return "other";
  }

  function drinkLabel(el) {
    if (!el) return "";
    var id = el.getAttribute("data-d") || el.getAttribute("data-drink-id") || "";
    var card = el.closest("[data-d], [data-drink-id], .drink-card, .scx-card");
    if (!id && card) id = card.getAttribute("data-d") || card.getAttribute("data-drink-id") || "";
    var nameEl = (card || el).querySelector ? (card || el).querySelector("h3, .drink-name, .drink-back-title") : null;
    var name = nameEl ? (nameEl.textContent || "").trim() : "";
    if (id && name) return id + ":" + name.slice(0, 80);
    return id || name.slice(0, 80);
  }

  function bagLabel(card) {
    if (!card) return "";
    return card.getAttribute("data-id") || "";
  }

  var COPY = {
    en: {
      title: "Optional analytics",
      body: "We use optional anonymous analytics to understand how the menu, Lumi and the store are used. Nothing is sent unless you accept. We do not collect names, emails, phone numbers or form answers.",
      accept: "Accept analytics",
      decline: "Decline"
    },
    fi: {
      title: "Valinnainen analytiikka",
      body: "Käytämme valinnaista anonyymiä analytiikkaa nähdäksemme, miten menu, Lumi ja kauppa toimivat. Mitään ei lähetetä ennen kuin hyväksyt. Emme kerää nimiä, sähköposteja, puhelinnumeroita tai lomakevastauksia.",
      accept: "Salli analytiikka",
      decline: "Hylkää"
    }
  };

  function renderBanner() {
    var existing = document.getElementById("scAnalyticsConsent");
    if (consent() === "granted" || consent() === "denied") {
      if (existing) existing.remove();
      return;
    }
    var c = COPY[lang()] || COPY.en;
    var box = existing || document.createElement("div");
    box.id = "scAnalyticsConsent";
    box.className = "sc-analytics-consent";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-live", "polite");
    box.setAttribute("aria-label", c.title);
    box.innerHTML = '<p class="sc-analytics-title"></p><p class="sc-analytics-body"></p><div class="sc-analytics-actions"><button type="button" class="sc-analytics-accept"></button><button type="button" class="sc-analytics-decline"></button></div>';
    box.querySelector(".sc-analytics-title").textContent = c.title;
    box.querySelector(".sc-analytics-body").textContent = c.body;
    box.querySelector(".sc-analytics-accept").textContent = c.accept;
    box.querySelector(".sc-analytics-decline").textContent = c.decline;
    if (!existing) document.body.appendChild(box);
    placeBanner(box);
  }

  function headerBottom() {
    var header = document.querySelector(".site-header, .topbar, header");
    if (!header) return 72;
    var r = header.getBoundingClientRect();
    return Math.max(0, Math.round(r.bottom));
  }

  function placeBanner(box) {
    if (!box) return;
    var top = headerBottom();
    document.documentElement.style.setProperty("--sc-consent-top", top + "px");
    document.documentElement.classList.add("sc-consent-visible");
    var h = Math.ceil(box.getBoundingClientRect().height);
    document.documentElement.style.setProperty("--sc-consent-space", (h + 16) + "px");
  }

  function clearBannerSpace() {
    document.documentElement.classList.remove("sc-consent-visible");
    document.documentElement.style.removeProperty("--sc-consent-space");
  }

  function hideBanner() {
    var box = document.getElementById("scAnalyticsConsent");
    if (box) box.remove();
    clearBannerSpace();
  }

  document.addEventListener("click", function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    if (t.closest(".sc-analytics-accept")) {
      setConsent("granted");
      hideBanner();
      pageView();
      return;
    }
    if (t.closest(".sc-analytics-decline")) {
      setConsent("denied");
      hideBanner();
      return;
    }
    if (!granted()) return;

    var langBtn = t.closest("[data-sc-lang-opt], [data-lang], [data-sc-chip-lang], #llLangFi, #llLangEn");
    if (langBtn) {
      var next = langBtn.getAttribute("data-sc-lang-opt") || langBtn.getAttribute("data-lang") || langBtn.getAttribute("data-sc-chip-lang") || "";
      if (langBtn.id === "llLangFi") next = "fi";
      if (langBtn.id === "llLangEn") next = "en";
      if (next === "en" || next === "fi") capture("lang_toggle", { lang: next });
    }

    var themeBtn = t.closest("[data-theme-set], [data-app-theme], [data-store-theme]");
    if (themeBtn) {
      var th = themeBtn.getAttribute("data-theme-set") || themeBtn.getAttribute("data-app-theme") || themeBtn.getAttribute("data-store-theme") || "";
      if (th === "pink" || th === "turquoise") capture("theme_toggle", { theme: th });
    }

    var drink = t.closest("[data-d], [data-open-detail], .drink-card, .scx-card");
    if (drink && !t.closest(".sc-analytics-consent")) {
      var label = drinkLabel(drink);
      if (label) capture("drink_detail_view", { drink: label });
    }

    var lumi = t.closest("#scv9LumiCorner, [data-open-lumi], #heroLumi, #lumiFab, [data-tab='lumi']");
    if (lumi) capture("lumi_open", { surface: surface(), lang: lang(), theme: theme() });

    var box = t.closest("[data-box-size], [data-box-tray-size]");
    if (box) {
      var size = (box.getAttribute("data-box-size") || box.getAttribute("data-box-tray-size") || "").toUpperCase();
      if (size === "S" || size === "M" || size === "L") capture("store_box_view", { box: size });
    }

    var bag = t.closest(".card[data-id], [data-add]");
    if (bag && (surface() === "/store/" || surface() === "/app/")) {
      var card = bag.closest("[data-id]") || bag;
      var sku = bagLabel(card) || bag.getAttribute("data-add") || "";
      if (sku && sku.indexOf("box") === -1) capture("store_bag_view", { sku: sku });
    }

    var b2b = t.closest("[data-i18n='hostCtaFi'], [data-i18n='hostCtaWorld'], a[href*='b2b'], [data-b2b]");
    if (b2b) {
      var cta = b2b.getAttribute("data-i18n") || b2b.getAttribute("data-b2b") || "b2b";
      capture("b2b_cta_click", { cta: cta, surface: surface() });
    }
  }, true);

  document.addEventListener("submit", function (e) {
    if (!granted()) return;
    var form = e.target;
    if (!form || !form.matches) return;
    if (!form.matches("#llForm, #lfForm, .ll-composer, .lf-form")) return;
    var input = form.querySelector("input, textarea");
    var intent = intentOf(input ? input.value : "");
    capture("lumi_question", { surface: surface(), lang: lang(), intent: intent });
  }, true);

  function boot() {
    renderBanner();
    pageView();
    var obs = new MutationObserver(function () {
      if (consent() !== "granted" && consent() !== "denied") renderBanner();
    });
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["lang", "data-theme"] });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();

  window.addEventListener("resize", function () {
    var box = document.getElementById("scAnalyticsConsent");
    if (box) placeBanner(box);
  });
