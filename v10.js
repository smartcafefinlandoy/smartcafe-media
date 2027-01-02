/* smartcafe.fi v10 additions. Vanilla JS, no external calls. */
(function () {
  "use strict";
  if (window.__scV10) return; window.__scV10 = true;
  var html = document.documentElement;
  var SUPPORTED = ["en", "fi"];
  function lang() {
    var raw = (window.SC_I18N_GLOBAL && typeof window.SC_I18N_GLOBAL.getLang === "function")
      ? window.SC_I18N_GLOBAL.getLang()
      : (html.getAttribute("lang") || "en");
    var c = String(raw || "en").toLowerCase().trim().replace("_","-").split("-")[0];
    return SUPPORTED.indexOf(c) !== -1 ? c : "en";
  }

  var T = {
    en: {
      walkTitle: "No app required — walk up & tap to pay",
      walkBody: "Tap Apple Pay, Google Pay, MobilePay or card at the kiosk.",
      lrKicker: "Meet Lumi",
      lrTitle: 'Your friendly <span>Smart Café host</span>',
      lrLead: "Lumi welcomes every guest in Sakura Pink or Nordic Turquoise style. Tap Lumi in the corner any time to ask about the menu in your language.",
      lrAsk: "Ask Lumi", lrMenu: "See the menu",
      play: "Play Lumi reveal video", pause: "Pause Lumi reveal video",
      unmute: "Unmute Lumi video", mute: "Mute Lumi video",
      sugar: "Sugar", caff: "Caffeine",
      s_zero: "0g Added", s_light: "Light", s_classic: "Classic",
      c_high: "High", c_medium: "Medium", c_free: "Caffeine-Free",
      oat: "Oat-friendly",
      wbLabel: "Wellness · drink-style indicators",
      wbNote: "Wellness badges indicate drink style — final sugar, caffeine and milk-option details are confirmed at each café."
    },
    fi: {
      walkTitle: "Ei sovelluspakkoa — tule ja lähimaksa",
      walkBody: "Lähimaksa kioskilla Apple Paylla, Google Paylla, MobilePaylla tai kortilla.",
      lrKicker: "Tapaa Lumi",
      lrTitle: 'Ystävällinen <span>Smart Café -isäntäsi</span>',
      lrLead: "Lumi toivottaa jokaisen vieraan tervetulleeksi Sakura Pink- tai Nordic Turquoise -tyyliin. Napauta kulman Lumia milloin tahansa ja kysy menusta omalla kielelläsi.",
      lrAsk: "Kysy Lumilta", lrMenu: "Katso menu",
      play: "Toista Lumin esittelyvideo", pause: "Keskeytä Lumin esittelyvideo",
      unmute: "Laita ääni päälle", mute: "Mykistä video",
      sugar: "Sokeri", caff: "Kofeiini",
      s_zero: "0g lisättyä", s_light: "Kevyt", s_classic: "Klassinen",
      c_high: "Korkea", c_medium: "Keskitaso", c_free: "Kofeiiniton",
      oat: "Kauraystävällinen",
      wbLabel: "Hyvinvointi · juomatyylin merkit",
      wbNote: "Hyvinvointimerkit kuvaavat juomatyyliä — lopulliset sokeri-, kofeiini- ja maitovaihtoehdot vahvistetaan kahvilakohtaisesti."
    },
    sv: {
      walkTitle: "Ingen app krävs — kom fram och blippa",
      walkBody: "Betala kontaktlöst vid kiosken med Apple Pay, Google Pay, MobilePay eller kort.",
      lrKicker: "Möt Lumi",
      lrTitle: 'Din vänliga <span>Smart Café-värd</span>',
      lrLead: "Lumi välkomnar varje gäst i Sakura Pink- eller Nordic Turquoise-stil. Tryck på Lumi i hörnet när som helst och fråga om menyn på ditt språk.",
      lrAsk: "Fråga Lumi", lrMenu: "Se menyn",
      play: "Spela Lumis video", pause: "Pausa Lumis video",
      sugar: "Socker", caff: "Koffein",
      s_zero: "0 g tillsatt", s_light: "Lätt", s_classic: "Klassisk",
      c_high: "Hög", c_medium: "Medel", c_free: "Koffeinfri",
      oat: "Havrevänlig",
      wbLabel: "Välmående · dryckesstil",
      wbNote: "Välmåendemärken anger dryckesstil — slutliga uppgifter om socker, koffein och mjölkalternativ bekräftas vid varje café."
    },
    de: {
      walkTitle: "Keine App nötig — einfach herantreten & kontaktlos zahlen",
      walkBody: "Am Kiosk einfach mit Apple Pay, Google Pay, MobilePay oder Karte zahlen.",
      lrKicker: "Lerne Lumi kennen",
      lrTitle: 'Dein freundlicher <span>Smart Café-Gastgeber</span>',
      lrLead: "Lumi begrüßt jeden Gast im Stil Sakura Pink oder Nordic Turquoise. Tippe jederzeit auf Lumi in der Ecke, um Fragen zum Menü in deiner Sprache zu stellen.",
      lrAsk: "Frag Lumi", lrMenu: "Menü ansehen",
      play: "Lumi-Video abspielen", pause: "Lumi-Video pausieren",
      sugar: "Zucker", caff: "Koffein",
      s_zero: "0 g zugesetzt", s_light: "Leicht", s_classic: "Klassisch",
      c_high: "Hoch", c_medium: "Mittel", c_free: "Koffeinfrei",
      oat: "Haferfreundlich",
      wbLabel: "Wellness · Getränkestil-Hinweise",
      wbNote: "Wellness-Badges zeigen den Getränkestil — endgültige Angaben zu Zucker, Koffein und Milchalternativen werden je Standort bestätigt."
    },
    fr: {
      walkTitle: "Sans application — approchez et payez sans contact",
      walkBody: "Payez au kiosque avec Apple Pay, Google Pay, MobilePay ou carte.",
      lrKicker: "Découvrez Lumi",
      lrTitle: 'Votre hôte <span>Smart Café</span> attentionné',
      lrLead: "Lumi accueille chaque invité en style Sakura Pink ou Nordic Turquoise. Touchez Lumi dans le coin à tout moment pour poser vos questions sur le menu dans votre langue.",
      lrAsk: "Demander à Lumi", lrMenu: "Voir le menu",
      play: "Lire la vidéo Lumi", pause: "Mettre en pause la vidéo Lumi",
      sugar: "Sucre", caff: "Caféine",
      s_zero: "0 g ajouté", s_light: "Léger", s_classic: "Classique",
      c_high: "Élevée", c_medium: "Moyenne", c_free: "Sans caféine",
      oat: "Compatible avoine",
      wbLabel: "Bien-être · repères de style",
      wbNote: "Les badges bien-être indiquent le style de boisson — les détails finaux de sucre, caféine et lait sont confirmés dans chaque café."
    },
    es: {
      walkTitle: "Sin app — acércate y paga sin contacto",
      walkBody: "Paga en el kiosco con Apple Pay, Google Pay, MobilePay o tarjeta.",
      lrKicker: "Conoce a Lumi",
      lrTitle: 'Tu anfitrión de <span>Smart Café</span>',
      lrLead: "Lumi da la bienvenida a cada invitado en estilo Sakura Pink o Nordic Turquoise. Toca a Lumi en la esquina cuando quieras para preguntar por el menú en tu idioma.",
      lrAsk: "Preguntar a Lumi", lrMenu: "Ver el menú",
      play: "Reproducir vídeo de Lumi", pause: "Pausar vídeo de Lumi",
      sugar: "Azúcar", caff: "Cafeína",
      s_zero: "0 g añadido", s_light: "Ligero", s_classic: "Clásico",
      c_high: "Alta", c_medium: "Media", c_free: "Sin cafeína",
      oat: "Apto con avena",
      wbLabel: "Bienestar · estilo de bebida",
      wbNote: "Las insignias de bienestar indican el estilo de bebida; los detalles finales de azúcar, cafeína y leche se confirman en cada café."
    },
    ja: {
      walkTitle: "アプリ不要 — そのまま近づいてタッチ決済",
      walkBody: "キオスクでApple Pay、Google Pay、MobilePay、またはカードでタッチ決済。",
      lrKicker: "Lumiに会う",
      lrTitle: '親しみやすい <span>Smart Caféホスト</span>',
      lrLead: "LumiはSakura PinkまたはNordic Turquoiseスタイルで皆さまをお迎えします。画面のLumiをタップして、メニューについてお好みの言語でお尋ねください。",
      lrAsk: "Lumiに聞く", lrMenu: "メニューを見る",
      play: "Lumi紹介動画を再生", pause: "Lumi紹介動画を一時停止",
      sugar: "糖分", caff: "カフェイン",
      s_zero: "無糖", s_light: "控えめ", s_classic: "定番",
      c_high: "高め", c_medium: "標準", c_free: "カフェインレス",
      oat: "オーツミルク対応",
      wbLabel: "ウェルネス・ドリンクスタイル目安",
      wbNote: "ウェルネスバッジはドリンクスタイルの目安です。最終的な糖分・カフェイン・ミルクの詳細は各店舗で確認されます。"
    },
    ko: {
      walkTitle: "앱 설치 불필요 — 바로 다가가 터치 결제",
      walkBody: "키오스크에서 Apple Pay, Google Pay, MobilePay 또는 카드로 간편하게 결제하세요.",
      lrKicker: "Lumi 만나기",
      lrTitle: '친근한 <span>Smart Café 호스트</span>',
      lrLead: "Lumi가 Sakura Pink 또는 Nordic Turquoise 스타일로 모든 고객을 맞이합니다. 화면 모서리의 Lumi를 눌러 원하는 언어로 메뉴를 물어보세요.",
      lrAsk: "Lumi에게 묻기", lrMenu: "메뉴 보기",
      play: "Lumi 소개 영상 재생", pause: "Lumi 소개 영상 일시정지",
      sugar: "당류", caff: "카페인",
      s_zero: "무가당", s_light: "라이트", s_classic: "클래식",
      c_high: "높음", c_medium: "보통", c_free: "디카페인",
      oat: "오트밀크 가능",
      wbLabel: "웰니스 · 음료 스타일 지표",
      wbNote: "웰니스 배지는 음료 스타일 안내용이며, 최종 당류·카페인·우유 옵션은 각 카페에서 확정됩니다."
    },
    zh: {
      walkTitle: "无需下载应用 — 走近一碰即付",
      walkBody: "在自助咖啡站使用 Apple Pay、Google Pay、MobilePay 或银行卡一碰支付。",
      lrKicker: "认识 Lumi",
      lrTitle: '亲切的 <span>Smart Café 东道主</span>',
      lrLead: "Lumi 以樱花粉或北欧松石绿风格迎接每位客人。随时轻触角落的 Lumi，用您的语言了解菜单。",
      lrAsk: "询问 Lumi", lrMenu: "查看菜单",
      play: "播放 Lumi 介绍视频", pause: "暂停 Lumi 介绍视频",
      sugar: "糖度", caff: "咖啡因",
      s_zero: "零添加糖", s_light: "轻甜", s_classic: "经典",
      c_high: "较高", c_medium: "适中", c_free: "无咖啡因",
      oat: "支持燕麦奶",
      wbLabel: "健康风味 · 饮品风格提示",
      wbNote: "健康徽章用于提示饮品风格，最终糖度、咖啡因及奶类选项将在各门店确认。"
    },
    ar: {
      walkTitle: "لا حاجة لتطبيق — اقترب وادفع باللمس",
      walkBody: "ادفع في الكشك عبر Apple Pay أو Google Pay أو MobilePay أو البطاقة.",
      lrKicker: "تعرّف على Lumi",
      lrTitle: 'مضيفك الودود في <span>Smart Café</span>',
      lrLead: "يرحّب Lumi بكل ضيف بأسلوب ساكورا الوردي أو الفيروزي الشمالي. انقر على Lumi في الزاوية في أي وقت للسؤال عن القائمة بلغتك.",
      lrAsk: "اسأل Lumi", lrMenu: "استعرض القائمة",
      play: "تشغيل فيديو Lumi", pause: "إيقاف فيديو Lumi مؤقتاً",
      sugar: "السكر", caff: "الكافيين",
      s_zero: "بدون سكر مضاف", s_light: "خفيف", s_classic: "كلاسيكي",
      c_high: "مرتفع", c_medium: "متوسط", c_free: "خالٍ من الكافيين",
      oat: "مناسب لحليب الشوفان",
      wbLabel: "العافية · مؤشرات أسلوب المشروب",
      wbNote: "تشير شارات العافية إلى أسلوب المشروب — وتُؤكّد تفاصيل السكر والكافيين وخيارات الحليب في كل مقهى."
    }
  };

  /* Planned drink-style indicators (not verified nutrition) */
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
          '<video id="v10LrVideo" muted loop playsinline autoplay preload="none" disablepictureinpicture aria-hidden="true" tabindex="-1"></video>' +
          '<div class="v10-lr-controls">' +
          '<button type="button" class="v10-lr-toggle" id="v10LrToggle" aria-pressed="false">' +
            '<svg class="ic-pause" viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1.2" fill="currentColor"/><rect x="14" y="5" width="4" height="14" rx="1.2" fill="currentColor"/></svg>' +
            '<svg class="ic-play" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/></svg>' +
          '</button>' +
          '<button type="button" class="v10-lr-toggle v10-lr-mute" id="v10LrMute" aria-pressed="true">' +
            '<svg class="ic-muted" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.2L11 18V6L7.2 9.5H4z" fill="currentColor"/><path d="M15 9.5l5 5M20 9.5l-5 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" fill="none"/></svg>' +
            '<svg class="ic-sound" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.2L11 18V6L7.2 9.5H4z" fill="currentColor"/><path d="M14.5 9a4 4 0 0 1 0 6M17 6.8a7 7 0 0 1 0 10.4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" fill="none"/></svg>' +
          '</button>' +
          '</div>' +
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
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (en, obs) {
        en.forEach(function (e) {
          if (!e.isIntersecting) return;
          var vr = video.getBoundingClientRect();
          var vh = window.innerHeight || document.documentElement.clientHeight;
          if (vr.top > vh + 150 || vr.bottom < -150) return;
          videoNear = true;
          obs.disconnect();
          attachSource();
        });
      }, { rootMargin: "150px 0px" }).observe(video);
    } else { videoNear = true; }
    setSource();
    mqMobile.addEventListener ? mqMobile.addEventListener("change", setSource) : mqMobile.addListener(setSource);
    var btn = document.getElementById("v10LrToggle");
    btn.addEventListener("click", function () {
      if (video.paused) { userPaused = false; pendingPlay = true; if (!video.getAttribute("src")) { videoNear = true; attachSource(); } else video.play().catch(function () {}); }
      else { userPaused = true; video.pause(); }
      syncBtn();
    });
    video.addEventListener("play", syncBtn); video.addEventListener("pause", syncBtn);
    var muteBtn = document.getElementById("v10LrMute");
    muteBtn.addEventListener("click", function () {
      video.muted = !video.muted;
      if (!video.muted && video.paused && !userPaused) video.play().catch(function () {});
      syncMute();
    });
    video.addEventListener("volumechange", syncMute);
    syncMute();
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
  var videoNear = false;
  var pendingPlay = false;
  function attachSource() {
    if (!video) return;
    var src = video.getAttribute("data-src");
    if (!src || video.getAttribute("src") === src) return;
    video.src = src; video.load();
    if (pendingPlay && !userPaused) video.play().catch(function () {});
  }
  function setSource() {
    if (!video) return;
    /* Meet Lumi v6 (2026-12-27): one bright 4:3 Helsinki Cathedral clip for desktop and mobile. */
    var src = "design-system/media/lumi-meet-helsinki.mp4?v=20261227gb";
    var poster = "design-system/media/lumi-meet-helsinki-poster.jpg";
    if (video.getAttribute("data-src") === src) return;
    var t = video.currentTime || 0, wasPaused = video.paused;
    video.setAttribute("data-src", src); video.poster = poster;
    /* Load the clip only when the card is near the viewport (poster shows until then). */
    pendingPlay = !wasPaused && !userPaused;
    if (videoNear || !("IntersectionObserver" in window)) attachSource();
    else if (video.getAttribute("src")) { video.removeAttribute("src"); video.load(); }
  }
  function syncMute() {
    var btn = document.getElementById("v10LrMute");
    if (!btn || !video) return;
    var L = T[lang()];
    btn.setAttribute("aria-pressed", video.muted ? "true" : "false");
    btn.setAttribute("aria-label", L[video.muted ? "unmute" : "mute"] || T.en[video.muted ? "unmute" : "mute"]);
  }
  function syncBtn() {
    var btn = document.getElementById("v10LrToggle");
    if (!btn || !video) return;
    var paused = video.paused;
    btn.setAttribute("aria-pressed", paused ? "true" : "false");
    btn.setAttribute("aria-label", T[lang()][paused ? "play" : "pause"]);
    syncMute();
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
    window.addEventListener("sc:langchange", function () { localize(); });
    // Late-loading hero/menu: retry briefly.
    var tries = 0, iv = setInterval(function () {
      hero(); showcase(); localize();
      if (++tries > 20) clearInterval(iv);
    }, 400);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
  window.addEventListener("load", function () { hero(); showcase(); localize(); });
})();
