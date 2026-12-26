/* PR #28 (2026-12-25): Grounded Sensory Pour & Liquid-Swirl — canvas, no external libraries */
(function () {
  "use strict";
  var root = document.getElementById("sensory-pour");
  if (!root) return;
  var video = root.querySelector(".sp-video");
  var toggle = root.querySelector(".sp-toggle");
  var canvas = root.querySelector(".sp-canvas");
  var stage = root.querySelector(".sp-stage");
  var tabs = Array.prototype.slice.call(root.querySelectorAll(".sp-mode"));
  var cups = { hot: root.querySelector(".sp-cup-hot"), iced: root.querySelector(".sp-cup-iced") };
  var descTitle = root.querySelector(".sp-desc strong");
  var descText = root.querySelector(".sp-desc span");
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)");
  var reduced = !!(reduce && reduce.matches);

  var MODES = {
    espresso: { cup: "hot", liquid: [[92, 52, 24], [196, 132, 62], [232, 190, 120]], stream: [120, 70, 30],
      en: ["Velvet Espresso Pour", "A slow golden stream of espresso settles into warm crema swirls. Tap or move across the stage to send ripples through the crema."],
      fi: ["Samettinen espressokaato", "Hidas kullanhohtoinen espressovirta asettuu lämpimiksi crema-pyörteiksi. Napauta lavaa tai liikuta osoitinta sen yllä, niin cremaan syntyy väreitä."] },
    matcha: { cup: "hot", liquid: [[46, 122, 62], [112, 168, 84], [226, 232, 206]], stream: [96, 150, 70],
      en: ["Creamy Matcha Swirl", "Ceremonial jade matcha meets silky oat milk in soft marbled ripples. Tap or move across the stage to swirl the marble."],
      fi: ["Kermainen matchapyörre", "Seremoniallinen jadenvärinen matcha kohtaa silkkisen kauramaidon pehmeinä marmorikuvioisina väreinä. Napauta lavaa tai liikuta osoitinta sen yllä pyörittääksesi marmoria."] },
    sakura: { cup: "iced", liquid: [[214, 92, 140], [255, 150, 186], [250, 226, 214]], stream: [110, 64, 40],
      en: ["Sakura Berry Iced Pour", "Chilled sakura-pink layers fold into espresso and milk over ice in a clear cup. Tap or move across the stage to ripple the layers."],
      fi: ["Sakura-marjajääkaato", "Viileät sakuranpunaiset kerrokset laskostuvat espresson ja maidon kanssa jään päälle kirkkaassa kupissa. Napauta lavaa tai liikuta osoitinta sen yllä väreilemään kerroksia."] }
  };
  var current = "espresso";
  var lang = function () { return (document.documentElement.lang || "en").toLowerCase().indexOf("fi") === 0 ? "fi" : "en"; };
  var pink = function () { return document.documentElement.getAttribute("data-theme") === "pink"; };

  function renderText() {
    var m = MODES[current]; var t = m[lang()];
    if (descTitle) descTitle.textContent = t[0];
    if (descText) descText.textContent = t[1];
    if (toggle) {
      var playing = video && !video.paused;
      toggle.setAttribute("data-playing", playing ? "true" : "false");
      var label = playing ? (lang() === "fi" ? "Keskeytä kaatovideo" : "Pause pour video") : (lang() === "fi" ? "Toista kaatovideo" : "Play pour video");
      toggle.setAttribute("aria-label", label);
      var txt = toggle.querySelector(".sp-toggle-text"); if (txt) txt.textContent = playing ? (lang() === "fi" ? "Keskeytä" : "Pause") : (lang() === "fi" ? "Toista" : "Play");
    }
  }
  function setMode(id, focus) {
    if (!MODES[id]) return;
    current = id;
    root.setAttribute("data-sp-mode", id);
    tabs.forEach(function (b) { var on = b.getAttribute("data-sp-mode") === id; b.setAttribute("aria-selected", on ? "true" : "false"); b.tabIndex = on ? 0 : -1; if (on && focus) b.focus(); });
    var active = MODES[id].cup;
    if (cups.hot) cups.hot.classList.toggle("is-active", active === "hot");
    if (cups.iced) cups.iced.classList.toggle("is-active", active === "iced");
    if (cups.hot) cups.hot.querySelector("img").src = id === "matcha" ? "app/assets/cups/hot-matcha.png" : "app/assets/cups/hot-latte.png";
    renderText();
    if (!running) drawStatic();
  }
  tabs.forEach(function (b, i) {
    b.addEventListener("click", function () { setMode(b.getAttribute("data-sp-mode")); });
    b.addEventListener("keydown", function (e) {
      var d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
      if (!d) return; e.preventDefault();
      var n = tabs[(i + d + tabs.length) % tabs.length]; setMode(n.getAttribute("data-sp-mode"), true);
    });
  });

  /* Video slot */
  var userPaused = false;
  function primeVideo() {
    if (!video) return;
    video.muted = true; video.defaultMuted = true;
    video.setAttribute("muted", "");
    video.playsInline = true;
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "");
  }
  function frameReady() {
    return !!(video && video.readyState >= 2 && video.videoWidth > 0 && video.currentTime > 0 && !video.error);
  }
  function syncPoster() {
    if (!video) return;
    if (frameReady()) video.classList.add("is-ready");
    else video.classList.remove("is-ready");
  }
  function tryPlay() {
    if (!video || reduced || userPaused) return;
    primeVideo();
    var q = video.play();
    if (q && q.catch) q.catch(function () { syncPoster(); });
  }
  if (video) {
    primeVideo();
    if (reduced) { video.removeAttribute("autoplay"); video.pause(); syncPoster(); }
    else tryPlay();
    ["loadeddata", "canplay", "playing", "timeupdate", "seeked"].forEach(function (ev) {
      video.addEventListener(ev, function () { syncPoster(); if (ev === "loadeddata" || ev === "canplay") tryPlay(); });
    });
    video.addEventListener("error", syncPoster);
    var unlock = function () { tryPlay(); };
    ["touchstart", "pointerdown", "scroll"].forEach(function (ev) {
      window.addEventListener(ev, unlock, { passive: true });
    });
    video.addEventListener("play", renderText); video.addEventListener("pause", renderText);
    if (toggle) toggle.addEventListener("click", function () {
      if (video.paused) { userPaused = false; primeVideo(); var q = video.play(); if (q && q.catch) q.catch(function () { syncPoster(); }); }
      else { userPaused = true; video.pause(); }
    });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) { if (!video.paused) video.pause(); }
          else if (!reduced && !userPaused && video.paused) { tryPlay(); }
        });
      }, { threshold: 0.15 }).observe(video);
    }
  }

  /* Liquid-glass canvas */
  var ctx = canvas && canvas.getContext ? canvas.getContext("2d") : null;
  var W = 0, H = 0, dpr = 1, ripples = [], t0 = performance.now(), running = false, visible = true, lastMove = 0;
  function resize() {
    if (!ctx) return;
    var r = stage.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = Math.max(1, Math.round(r.width)); H = Math.max(1, Math.round(r.height));
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawStatic();
  }
  function rgba(c, a) { return "rgba(" + c[0] + "," + c[1] + "," + c[2] + "," + a + ")"; }
  function mix(a, b, k) { return [Math.round(a[0] + (b[0] - a[0]) * k), Math.round(a[1] + (b[1] - a[1]) * k), Math.round(a[2] + (b[2] - a[2]) * k)]; }
  function palette() {
    var m = MODES[current];
    var glow = pink() ? [255, 111, 165] : [0, 201, 210];
    return { liq: m.liquid, stream: m.stream, glow: glow };
  }
  function draw(now) {
    if (!ctx) return;
    var time = (now - t0) / 1000;
    var P = palette();
    ctx.clearRect(0, 0, W, H);
    var bg = ctx.createRadialGradient(W * 0.5, H * 0.1, 10, W * 0.5, H * 0.5, Math.max(W, H) * 0.8);
    bg.addColorStop(0, rgba(P.glow, 0.16)); bg.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    var floorY = H * 0.78;
    var pool = ctx.createRadialGradient(W * 0.5, floorY + 6, 4, W * 0.5, floorY + 6, W * 0.46);
    pool.addColorStop(0, rgba(P.liq[1], 0.34)); pool.addColorStop(1, rgba(P.liq[0], 0));
    ctx.save(); ctx.scale(1, 0.28); ctx.fillStyle = pool; ctx.fillRect(0, (floorY - 40) / 0.28, W, 120 / 0.28); ctx.restore();
    for (var s = 0; s < 5; s++) {
      ctx.beginPath();
      var base = floorY - 18 - s * (H * 0.075);
      for (var xx = 0; xx <= W; xx += 6) {
        var yy = base + Math.sin(xx * 0.014 + time * (0.7 + s * 0.18) + s * 1.4) * (9 + s * 1.5) + Math.cos(xx * 0.033 - time * 0.5 + s) * 4;
        for (var k = 0; k < ripples.length; k++) {
          var rp = ripples[k]; var age = time - rp.t; if (age < 0 || age > 2.2) continue;
          var d = Math.hypot(xx - rp.x, (yy - rp.y) * 1.6); var front = age * 150;
          yy += Math.sin((d - front) * 0.09) * Math.exp(-Math.abs(d - front) / 40) * 12 * (1 - age / 2.2) * rp.s;
        }
        if (xx === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
      }
      var col = s % 3 === 0 ? P.liq[2] : s % 3 === 1 ? P.liq[1] : mix(P.liq[0], P.liq[1], 0.5);
      ctx.strokeStyle = rgba(col, 0.34 - s * 0.035); ctx.lineWidth = 2.4; ctx.stroke();
    }
    var sx = W * 0.5;
    var streamEnd = floorY - 16;
    ctx.save();
    ctx.beginPath();
    var sw = Math.max(2, W * 0.006);
    for (var y2 = 0; y2 <= streamEnd; y2 += 6) { var wob = Math.sin(y2 * 0.05 + time * 5) * 1.0; ctx.lineTo(sx - sw + wob, y2); }
    for (var y3 = streamEnd; y3 >= 0; y3 -= 6) { var wob2 = Math.sin(y3 * 0.05 + time * 5) * 1.0; ctx.lineTo(sx + sw + wob2, y3); }
    ctx.closePath();
    var sg = ctx.createLinearGradient(sx - sw, 0, sx + sw, 0);
    sg.addColorStop(0, rgba(P.stream, 0.55)); sg.addColorStop(0.5, rgba(mix(P.stream, [255, 255, 255], 0.35), 0.85)); sg.addColorStop(1, rgba(P.stream, 0.55));
    ctx.fillStyle = sg; ctx.fill();
    for (var c = 0; c < 3; c++) {
      var ph = ((time * 0.8 + c / 3) % 1);
      ctx.beginPath(); ctx.ellipse(sx, streamEnd, 8 + ph * 60, 2.5 + ph * 10, 0, 0, Math.PI * 2);
      ctx.strokeStyle = rgba(P.liq[2], 0.42 * (1 - ph)); ctx.lineWidth = 1.6; ctx.stroke();
    }
    ctx.restore();
    /* touch ripples */
    ripples = ripples.filter(function (rp) { return time - rp.t < 2.2; });
    ripples.forEach(function (rp) {
      var age = time - rp.t;
      for (var j = 0; j < 3; j++) {
        var rr = age * 120 - j * 14; if (rr <= 0) continue;
        ctx.beginPath(); ctx.ellipse(rp.x, rp.y, rr, rr * 0.42, 0, 0, Math.PI * 2);
        ctx.strokeStyle = rgba(mix(P.liq[2], [255, 255, 255], 0.3), Math.max(0, 0.55 * (1 - age / 2.2) - j * 0.12)); ctx.lineWidth = 1.8; ctx.stroke();
      }
    });
  }
  function drawStatic() { ripples = []; draw(t0 + 1200); }
  function loop(now) { if (!running) return; draw(now); requestAnimationFrame(loop); }
  function start() { if (running || reduced || !visible || !ctx) return; running = true; requestAnimationFrame(loop); }
  function stop() { running = false; }
  function addRipple(clientX, clientY, s) {
    var r = stage.getBoundingClientRect();
    ripples.push({ x: clientX - r.left, y: clientY - r.top, t: (performance.now() - t0) / 1000, s: s || 1 });
    if (ripples.length > 14) ripples.shift();
    if (reduced) { draw(performance.now()); }
  }
  if (stage && ctx) {
    stage.addEventListener("pointerdown", function (e) { addRipple(e.clientX, e.clientY, 1.2); });
    stage.addEventListener("pointermove", function (e) { var n = performance.now(); if (n - lastMove < 70) return; lastMove = n; if (e.pointerType === "touch" && !e.buttons && e.pressure === 0) return; addRipple(e.clientX, e.clientY, 0.6); });
    if ("ResizeObserver" in window) new ResizeObserver(resize).observe(stage); else window.addEventListener("resize", resize);
    if ("IntersectionObserver" in window) new IntersectionObserver(function (en) { visible = en[0].isIntersecting; if (visible) start(); else stop(); }, { threshold: 0.05 }).observe(stage);
    document.addEventListener("visibilitychange", function () { if (document.hidden) stop(); else start(); });
    resize(); start(); if (reduced) drawStatic();
  }

  function refresh() { renderText(); if (reduced) drawStatic(); }
  window.addEventListener("sc:langchange", refresh);
  new MutationObserver(refresh).observe(document.documentElement, { attributes: true, attributeFilter: ["lang", "data-theme"] });
  if (reduce && reduce.addEventListener) reduce.addEventListener("change", function (e) { reduced = e.matches; if (reduced) { stop(); drawStatic(); if (video) video.pause(); } else start(); });
  setMode("espresso");
  root.setAttribute("data-sp-ready", "1");
})();
