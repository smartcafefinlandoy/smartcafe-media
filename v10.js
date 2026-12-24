/* smartcafe.fi v10 PREVIEW additions (preview only — not live). Vanilla JS, no external calls. */
(function () {
  "use strict";
  if (window.__scV10) return; window.__scV10 = true;
  var html = document.documentElement;
  function lang() { return (html.getAttribute("lang") || "en").toLowerCase().indexOf("fi") === 0 ? "fi" : "en"; }

  var T = {
    en: {
      walkTitle: "No app required — walk up & tap to pay",
      walkBody: "Tap Apple Pay, Google Pay, MobilePay or card at the kiosk.",
      lrKicker: "Meet Lumi",
      lrTitle: 'Your friendly <span>Smart Café host</span>',
      lrLead: "Lumi welcomes every guest in Sakura Pink or Nordic Turquoise style. Tap Lumi in the corner any time to ask about the menu, in English or Finnish.",
      lrAsk: "Ask Lumi", lrMenu: "See the menu",
      play: "Play Lumi reveal video", pause: "Pause Lumi reveal video",
      sugar: "Sugar", caff: "Caffeine",
      s_zero: "0g Added", s_light: "Light", s_classic: "Classic",
      c_high: "High", c_medium: "Medium", c_free: "Caffeine-Free",
      oat: "Oat-friendly",
      wbLabel: "Wellness · planned preview drink-style indicators",
      wbNote: "Wellness badges are planned preview drink-style indicators — final sugar, caffeine and milk-option details are confirmed before launch."
    },
    fi: {
      walkTitle: "Ei sovelluspakkoa — tule ja lähimaksa",
      walkBody: "Lähimaksa kioskilla Apple Paylla, Google Paylla, MobilePaylla tai kortilla.",
      lrKicker: "Tapaa Lumi",
      lrTitle: 'Ystävällinen <span>Smart Café -isäntäsi</span>',
      lrLead: "Lumi toivottaa jokaisen vieraan tervetulleeksi Sakura Pink- tai Nordic Turquoise -tyyliin. Napauta kulman Lumia milloin tahansa ja kysy menusta suomeksi tai englanniksi.",
      lrAsk: "Kysy Lumilta", lrMenu: "Katso menu",
      play: "Toista Lumin esittelyvideo", pause: "Keskeytä Lumin esittelyvideo",
      sugar: "Sokeri", caff: "Kofeiini",
      s_zero: "0g lisättyä", s_light: "Kevyt", s_classic: "Klassinen",
      c_high: "Korkea", c_medium: "Keskitaso", c_free: "Kofeiiniton",
      oat: "Kauraystävällinen",
      wbLabel: "Hyvinvointi · suunnitellut juomatyylin esikatseluindikaattorit",
      wbNote: "Hyvinvointimerkit ovat suunniteltuja juomatyylin esikatseluindikaattoreita — lopulliset sokeri-, kofeiini- ja maitovaihtoehtotiedot vahvistetaan ennen avausta."
    }
  };

  /* Planned preview drink-style indicators (same mapping as the app preview; not verified nutrition) */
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
  var OAT_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 19c0-8 5-14 14-14 0 9-5 14-14 14z"/><path d="M5 19l8-8"/></svg>';
  var TAP_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="6" y="2.5" width="12" height="19" rx="2.6"/><path d="M10.5 18.5h3"/><path d="M9 8.5a4.2 4.2 0 0 1 6 0"/><path d="M10.6 10.6a2 2 0 0 1 2.8 0"/></svg>';

  /* ---------- Hero: Nordic Aurora shader + walk-up callout ---------- */
  function hero() {
    var h = document.getElementById("scv-hero");
    if (!h) return;
    if (!h.querySelector(".v10-aurora")) {
      var a = document.createElement("div");
      a.className = "v10-aurora"; a.setAttribute("aria-hidden", "true");
      var c = document.createElement("canvas");
      c.className = "sc-shader-canvas"; c.setAttribute("data-sc-shader", "aurora");
      a.appendChild(c);
      var bgs = document.getElementById("scv-bgs");
      if (bgs && bgs.nextSibling) h.insertBefore(a, bgs.nextSibling); else h.appendChild(a);
      if (window.SCShader) window.SCShader.initAll(a);
    }
    if (!h.querySelector(".v10-walkup")) {
      var w = document.createElement("div");
      w.className = "v10-walkup"; w.id = "v10-walkup"; w.setAttribute("role", "note");
      w.innerHTML = '<span class="v10-walkup__ico">' + TAP_SVG + '</span><span class="v10-walkup__txt"><b></b><small></small></span>';
      h.appendChild(w);
    }
  }

  /* ---------- Lumi Reveal motion showcase ---------- */
  var video = null, userPaused = false, mqMobile = window.matchMedia("(max-width:820px)");
  function showcase() {
    if (document.getElementById("v10-lumi-reveal")) return;
    var kiosks = document.getElementById("kiosks");
    if (!kiosks || !kiosks.parentNode) return;
    var s = document.createElement("section");
    s.className = "wrap v10-lumi-reveal"; s.id = "v10-lumi-reveal"; s.setAttribute("aria-labelledby", "v10LrTitle");
    s.innerHTML =
      '<div class="v10-lr-card sc-reveal">' +
        '<div class="v10-lr-media">' +
          '<video id="v10LrVideo" muted loop playsinline autoplay preload="metadata" disablepictureinpicture aria-hidden="true" tabindex="-1"></video>' +
          '<button type="button" class="v10-lr-toggle" id="v10LrToggle" aria-pressed="false">' +
            '<svg class="ic-pause" viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1.2" fill="currentColor"/><rect x="14" y="5" width="4" height="14" rx="1.2" fill="currentColor"/></svg>' +
            '<svg class="ic-play" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/></svg>' +
          '</button>' +
        '</div>' +
        '<div class="v10-lr-copy">' +
          '<p class="v10-lr-kicker"><i aria-hidden="true"></i><span data-v10="lrKicker"></span></p>' +
          '<h2 id="v10LrTitle" data-v10html="lrTitle"></h2>' +
          '<p class="v10-lr-lead" data-v10="lrLead"></p>' +
          '<div class="v10-lr-actions">' +
            '<button type="button" class="v10-lr-btn v10-lr-btn--primary" data-open-lumi data-v10="lrAsk"></button>' +
            '<a class="v10-lr-btn v10-lr-btn--ghost" href="#menu" data-v10="lrMenu"></a>' +
          '</div>' +
        '</div>' +
      '</div>';
    kiosks.parentNode.insertBefore(s, kiosks);
    video = document.getElementById("v10LrVideo");
    video.muted = true; video.defaultMuted = true;
    setSource();
    mqMobile.addEventListener ? mqMobile.addEventListener("change", setSource) : mqMobile.addListener(setSource);
    var btn = document.getElementById("v10LrToggle");
    btn.addEventListener("click", function () {
      if (video.paused) { userPaused = false; video.play().catch(function () {}); }
      else { userPaused = true; video.pause(); }
      syncBtn();
    });
    video.addEventListener("play", syncBtn); video.addEventListener("pause", syncBtn);
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) { userPaused = true; video.removeAttribute("autoplay"); video.pause(); }
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (en) {
        en.forEach(function (e) {
          if (e.isIntersecting) { if (!userPaused && !reduce.matches) video.play().catch(function () {}); }
          else if (!video.paused) video.pause();
          syncBtn();
        });
      }, { threshold: 0.15 }).observe(video);
    }
    syncBtn();
  }
  function setSource() {
    if (!video) return;
    var mobile = mqMobile.matches;
    var src = mobile ? "design-system/media/lumi-reveal-9x16.mp4" : "design-system/media/lumi-reveal-16x9.mp4";
    var poster = mobile ? "design-system/media/lumi-reveal-9x16-poster.jpg" : "design-system/media/lumi-reveal-16x9-poster.jpg";
    if (video.getAttribute("data-src") === src) return;
    var t = video.currentTime || 0, wasPaused = video.paused;
    video.setAttribute("data-src", src); video.poster = poster; video.src = src; video.load();
    try { video.currentTime = t; } catch (e) {}
    if (!wasPaused && !userPaused) video.play().catch(function () {});
  }
  function syncBtn() {
    var btn = document.getElementById("v10LrToggle");
    if (!btn || !video) return;
    var paused = video.paused;
    btn.setAttribute("aria-pressed", paused ? "true" : "false");
    btn.setAttribute("aria-label", T[lang()][paused ? "play" : "pause"]);
  }

  /* ---------- Wellness badges ---------- */
  function badges() {
    var L = T[lang()];
    document.querySelectorAll(".scx-card").forEach(function (card) {
      var b = card.querySelector(".cz[data-d]");
      var id = b && b.getAttribute("data-d");
      var w = id && WELLNESS[id];
      if (!w) return;
      var row = card.querySelector(".v10-wb");
      if (!row) {
        row = document.createElement("div");
        row.className = "v10-wb";
        var h3 = card.querySelector("h3");
        if (h3 && h3.nextSibling) card.insertBefore(row, h3.nextSibling); else card.appendChild(row);
      }
      if (row.getAttribute("data-lang") === lang() && row.getAttribute("data-id") === id) return;
      row.setAttribute("data-lang", lang()); row.setAttribute("data-id", id);
      row.setAttribute("aria-label", L.wbLabel);
      row.innerHTML =
        '<span class="wb-' + w.s + '"><span class="wb-k">' + L.sugar + '</span> ' + L["s_" + w.s] + '</span>' +
        '<span class="wb-caff"><span class="wb-k">' + L.caff + '</span> ' + L["c_" + w.c] + '</span>' +
        (w.oat ? '<span class="wb-oat">' + OAT_SVG + L.oat + '</span>' : '');
    });
    var dr = document.getElementById("scx-drinks");
    if (dr && !document.getElementById("v10WbNote")) {
      var anchor = dr.querySelector(".scx-grid");
      if (anchor) {
        var n = document.createElement("p");
        n.className = "v10-wb-note"; n.id = "v10WbNote";
        anchor.parentNode.insertBefore(n, anchor);
      }
    }
    var note = document.getElementById("v10WbNote");
    if (note && note.textContent !== L.wbNote) note.textContent = L.wbNote;
  }

  function localize() {
    var L = T[lang()];
    var w = document.getElementById("v10-walkup");
    if (w) { w.querySelector("b").textContent = L.walkTitle; w.querySelector("small").textContent = L.walkBody; }
    document.querySelectorAll("[data-v10]").forEach(function (e) { var k = e.getAttribute("data-v10"); if (L[k] != null) e.textContent = L[k]; });
    document.querySelectorAll("[data-v10html]").forEach(function (e) { var k = e.getAttribute("data-v10html"); if (L[k] != null) e.innerHTML = L[k]; });
    syncBtn();
    badges();
  }

  function boot() {
    hero(); showcase(); localize();
    var dr = document.getElementById("scx-drinks");
    if (dr) new MutationObserver(function () { badges(); }).observe(dr, { childList: true, subtree: true });
    new MutationObserver(function () { localize(); }).observe(html, { attributes: true, attributeFilter: ["lang"] });
    // Late-loading hero/menu: retry briefly.
    var tries = 0, iv = setInterval(function () {
      hero(); showcase(); localize();
      if (++tries > 20) clearInterval(iv);
    }, 400);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
  window.addEventListener("load", function () { hero(); showcase(); localize(); });
})();
