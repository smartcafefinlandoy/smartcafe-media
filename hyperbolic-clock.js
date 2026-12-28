/* Smart Café Finland Oy — live Poincaré disk hyperbolic clock.
   {4, ∞} ideal-square checkerboard, Möbius camera, Europe/Helsinki time.
   Zero dependencies. */
(function () {
  "use strict";

  var host = document.getElementById("sc-hyperbolic-clock");
  if (!host) return;

  var LIGHT = "#F8FAFC";
  var EDGE_R = Math.SQRT2 - 1;
  var HALF_D = Math.log((1 + EDGE_R) / (1 - EDGE_R));
  var TWO_PI = Math.PI * 2;
  var SERIF = '"Palatino Linotype", Palatino, "Times New Roman", Times, serif';

  var COPY = {
    en: {
      kicker: "Live Helsinki time",
      title: "Poincaré disk hyperbolic clock",
      lead: "Ideal hyperbolic squares carry a clock in every tile. The glowing second hand sweeps the disk while the camera travels one minute through the tiling.",
      clock: "the clock",
      mirror: "in the mirror",
      always: "always",
      canvas: "Live Poincaré disk hyperbolic clock showing Helsinki time"
    },
    fi: {
      kicker: "Helsingin aika nyt",
      title: "Poincarén kiekon hyperbolinen kello",
      lead: "Jokaisessa ideaalisessa hyperbolisessa ruudussa on kello. Hohtava sekuntiosoitin kiertää kiekkoa, ja kamera kulkee minuutin tessellaation läpi.",
      clock: "kello",
      mirror: "peilissä",
      always: "aina",
      canvas: "Reaaliaikainen Poincarén kiekon hyperbolinen kello, Helsingin aika"
    }
  };

  function C(re, im) {
    return { re: re, im: im };
  }
  function cadd(a, b) {
    return C(a.re + b.re, a.im + b.im);
  }
  function csub(a, b) {
    return C(a.re - b.re, a.im - b.im);
  }
  function cmul(a, b) {
    return C(a.re * b.re - a.im * b.im, a.re * b.im + a.im * b.re);
  }
  function cdiv(a, b) {
    var d = b.re * b.re + b.im * b.im;
    return C((a.re * b.re + a.im * b.im) / d, (a.im * b.re - a.re * b.im) / d);
  }
  function cconj(a) {
    return C(a.re, -a.im);
  }
  function cabs2(a) {
    return a.re * a.re + a.im * a.im;
  }
  function cabs(a) {
    return Math.sqrt(cabs2(a));
  }
  function cscale(a, s) {
    return C(a.re * s, a.im * s);
  }
  function cnorm(a) {
    var n = cabs(a) || 1;
    return C(a.re / n, a.im / n);
  }
  function cis(rad) {
    return C(Math.cos(rad), Math.sin(rad));
  }

  function mobius(z, a) {
    return cdiv(csub(z, a), csub(C(1, 0), cmul(cconj(a), z)));
  }

  function invert(z, center, radius) {
    var d = csub(z, center);
    var n2 = cabs2(d);
    if (n2 < 1e-20) return C(1e9, 0);
    return cadd(center, cscale(d, (radius * radius) / n2));
  }

  function geodesicCircle(u, v) {
    var det = u.re * v.im - u.im * v.re;
    if (Math.abs(det) < 1e-12) return null;
    var cx = (v.im - u.im) / det;
    var cy = (u.re - v.re) / det;
    var c = C(cx, cy);
    return { c: c, r: Math.sqrt(Math.max(0, cabs2(c) - 1)) };
  }

  function pad2(n) {
    return (n < 10 ? "0" : "") + n;
  }

  function langCode() {
    var lang = (document.documentElement.lang || "en").toLowerCase();
    return lang.indexOf("fi") === 0 ? "fi" : "en";
  }

  function currentTheme() {
    return document.documentElement.getAttribute("data-theme") === "turquoise" ? "turquoise" : "pink";
  }

  function palette() {
    if (currentTheme() === "turquoise") {
      return {
        light: LIGHT,
        dark: "#07161C",
        inkOnLight: "#07161C",
        inkOnDark: "#F4FFFE",
        accent: "#00C9D2",
        accentGlow: "rgba(0, 201, 210, 0.92)",
        ringA: "#00C9D2",
        ringB: "#FFFFFF",
        ringC: "#9AF4F8",
        canvasBg: "#041014",
        strokeDark: "rgba(244, 255, 254, 0.3)",
        strokeLight: "rgba(7, 22, 28, 0.28)"
      };
    }
    return {
      light: LIGHT,
      dark: "#160A12",
      inkOnLight: "#160A12",
      inkOnDark: "#FFF7FB",
      accent: "#FF6FA5",
      accentGlow: "rgba(255, 111, 165, 0.92)",
      ringA: "#FF6FA5",
      ringB: "#FFFFFF",
      ringC: "#FFD0E4",
      canvasBg: "#120B10",
      strokeDark: "rgba(255, 247, 251, 0.3)",
      strokeLight: "rgba(22, 10, 18, 0.28)"
    };
  }

  function copy() {
    return COPY[langCode()] || COPY.en;
  }

  function helsinkiNow(date) {
    var d = date || new Date();
    var parts = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/Helsinki",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23"
    }).formatToParts(d);
    var map = {};
    for (var i = 0; i < parts.length; i++) map[parts[i].type] = parts[i].value;
    var h = parseInt(map.hour, 10) || 0;
    var m = parseInt(map.minute, 10) || 0;
    var s = parseInt(map.second, 10) || 0;
    var ms = d.getMilliseconds();
    return { h: h, m: m, s: s, ms: ms, frac: s + ms / 1000 };
  }

  function format12(h, m, s) {
    var h12 = h % 12;
    if (h12 === 0) h12 = 12;
    return pad2(h12) + ":" + pad2(m) + ":" + pad2(s);
  }

  function mirrorComplement(h, m, s) {
    var total = ((h % 12) * 3600) + m * 60 + s;
    var left = (12 * 3600 - total) % (12 * 3600);
    var hh = Math.floor(left / 3600);
    var mm = Math.floor((left % 3600) / 60);
    var ss = left % 60;
    return pad2(hh) + ":" + pad2(mm) + ":" + pad2(ss);
  }

  function sampleArc(a, b, circle, n) {
    var pts = [];
    var i;
    if (!circle) {
      for (i = 0; i <= n; i++) {
        var t = i / n;
        pts.push(C(a.re + (b.re - a.re) * t, a.im + (b.im - a.im) * t));
      }
      return pts;
    }
    var a0 = Math.atan2(a.im - circle.c.im, a.re - circle.c.re);
    var a1 = Math.atan2(b.im - circle.c.im, b.re - circle.c.re);
    var diff = a1 - a0;
    while (diff <= -Math.PI) diff += TWO_PI;
    while (diff > Math.PI) diff -= TWO_PI;
    var midA = a0 + diff / 2;
    var mid = C(circle.c.re + circle.r * Math.cos(midA), circle.c.im + circle.r * Math.sin(midA));
    if (cabs2(mid) > 1) {
      diff = diff > 0 ? diff - TWO_PI : diff + TWO_PI;
    }
    for (i = 0; i <= n; i++) {
      var ang = a0 + diff * (i / n);
      pts.push(C(circle.c.re + circle.r * Math.cos(ang), circle.c.im + circle.r * Math.sin(ang)));
    }
    return pts;
  }

  function makeFundamental() {
    return {
      verts: [cis(Math.PI / 4), cis((3 * Math.PI) / 4), cis((5 * Math.PI) / 4), cis((7 * Math.PI) / 4)],
      center: C(0, 0),
      frameX: C(1, 0),
      frameY: C(0, 1),
      dark: false,
      depth: 0
    };
  }

  function reflectTile(tile, edgeIndex) {
    var v0 = tile.verts[edgeIndex];
    var v1 = tile.verts[(edgeIndex + 1) % 4];
    var circ = geodesicCircle(v0, v1);
    if (!circ) return null;
    var verts = [];
    var i;
    for (i = 0; i < 4; i++) verts.push(invert(tile.verts[i], circ.c, circ.r));
    verts.reverse();
    var center = invert(tile.center, circ.c, circ.r);
    var dark = !tile.dark;
    return {
      verts: verts,
      center: center,
      frameX: dark ? C(-1, 0) : C(1, 0),
      frameY: C(0, 1),
      dark: dark,
      depth: tile.depth + 1
    };
  }

  function tileKey(center) {
    return center.re.toFixed(6) + "," + center.im.toFixed(6);
  }

  function tileWorldSize(tile) {
    var mid = sampleArc(tile.verts[0], tile.verts[1], geodesicCircle(tile.verts[0], tile.verts[1]), 2)[1];
    return cabs(csub(mid, tile.center));
  }

  function generateTiles() {
    var tiles = [];
    var seen = {};
    var queue = [makeFundamental()];
    seen[tileKey(queue[0].center)] = true;
    while (queue.length) {
      var tile = queue.shift();
      tiles.push(tile);
      if (tile.depth >= 8) continue;
      for (var e = 0; e < 4; e++) {
        var child = reflectTile(tile, e);
        if (!child) continue;
        var key = tileKey(child.center);
        if (seen[key]) continue;
        if (cabs(child.center) > 0.9992) continue;
        if (tileWorldSize(child) < 0.0016) continue;
        seen[key] = true;
        queue.push(child);
      }
    }
    return tiles;
  }

  function geodesicFrom(center, dir, hypLen, n) {
    var pts = [];
    var u = cnorm(dir);
    var i;
    for (i = 0; i <= n; i++) {
      var s = hypLen * (i / n);
      var r = Math.tanh(s / 2);
      var w = cscale(u, r);
      pts.push(cdiv(cadd(w, center), cadd(C(1, 0), cmul(cconj(center), w))));
    }
    return pts;
  }

  function localDir(tile, clockAngle) {
    return cadd(cscale(tile.frameX, Math.sin(clockAngle)), cscale(tile.frameY, Math.cos(clockAngle)));
  }

  function isMirrored(tile) {
    return tile.frameX.re * tile.frameY.im - tile.frameX.im * tile.frameY.re < 0;
  }

  var canvas = host.querySelector("#sc-hc-canvas");
  var timeEl = host.querySelector("[data-hc-time]");
  var mirrorEl = host.querySelector("[data-hc-mirror]");
  var ctx = canvas.getContext("2d", { alpha: false });
  var tiles = generateTiles();
  var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var debugTime = null;
  var raf = 0;
  var running = false;
  var visible = true;
  var cssSize = 520;

  function applyCopy() {
    var t = copy();
    var kicker = host.querySelector("[data-hc-kicker]");
    var title = host.querySelector("[data-hc-title]");
    var lead = host.querySelector("[data-hc-lead]");
    var clockLbl = host.querySelector("[data-hc-clock-label]");
    var mirrorLbl = host.querySelector("[data-hc-mirror-label]");
    var alwaysLbl = host.querySelector("[data-hc-always-label]");
    if (kicker) kicker.textContent = t.kicker;
    if (title) title.textContent = t.title;
    if (lead) lead.textContent = t.lead;
    if (clockLbl) clockLbl.textContent = t.clock;
    if (mirrorLbl) mirrorLbl.textContent = t.mirror;
    if (alwaysLbl) alwaysLbl.textContent = t.always;
    if (canvas) canvas.setAttribute("aria-label", t.canvas);
  }

  function resize() {
    var wrap = canvas.parentElement;
    var rect = wrap.getBoundingClientRect();
    cssSize = Math.max(220, Math.round(rect.width || 320));
    var dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    var px = Math.round(cssSize * dpr);
    if (canvas.width !== px || canvas.height !== px) {
      canvas.width = px;
      canvas.height = px;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function toScreen(z, cx, cy, radius) {
    return { x: cx + z.re * radius, y: cy - z.im * radius };
  }

  function drawPath(points, a, cx, cy, radius, moveFirst) {
    var i;
    for (i = 0; i < points.length; i++) {
      var p = toScreen(mobius(points[i], a), cx, cy, radius);
      if (i === 0 && moveFirst) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    }
  }

  function viewSize(tile, a) {
    var c = mobius(tile.center, a);
    var midWorld = sampleArc(tile.verts[0], tile.verts[1], geodesicCircle(tile.verts[0], tile.verts[1]), 2)[1];
    var m = mobius(midWorld, a);
    return cabs(csub(m, c));
  }

  function drawHand(tile, a, clockAngle, hypLen, color, width, cx, cy, radius) {
    var dir = localDir(tile, clockAngle);
    var world = geodesicFrom(tile.center, dir, hypLen, 18);
    ctx.beginPath();
    drawPath(world, a, cx, cy, radius, true);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.stroke();
  }

  function drawClock(tile, a, time, cx, cy, radius, size) {
    var q = mobius(tile.center, a);
    if (cabs(q) > 0.985) return;
    var metric = Math.max(0.04, 1 - cabs2(q));
    var fontPx = Math.max(6, Math.min(20, size * radius * 0.22));
    var mirrored = isMirrored(tile);
    var numeralR = HALF_D * 0.62;
    var hourAng = ((time.h % 12) + time.m / 60 + time.frac / 3600) / 12 * TWO_PI;
    var minAng = (time.m + time.frac / 60) / 60 * TWO_PI;
    var colors = palette();
    var ink = tile.dark ? colors.inkOnDark : colors.inkOnLight;
    var n;

    if (size * radius > 26) {
      ctx.fillStyle = ink;
      ctx.font = "600 " + fontPx.toFixed(2) + "px " + SERIF;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      for (n = 1; n <= 12; n++) {
        var world = geodesicFrom(tile.center, localDir(tile, n * Math.PI / 6), numeralR, 1)[1];
        var p = mobius(world, a);
        if (cabs(p) > 0.97) continue;
        var scr = toScreen(p, cx, cy, radius);
        var localScale = Math.max(0.42, Math.min(1.12, (1 - cabs2(p)) * 1.15));
        ctx.save();
        ctx.translate(scr.x, scr.y);
        ctx.scale(mirrored ? -localScale : localScale, localScale);
        ctx.fillText(String(n), 0, 0);
        ctx.restore();
      }
    }

    var handScale = Math.max(0.85, Math.min(2.6, size * radius * 0.05));
    drawHand(tile, a, hourAng, HALF_D * 0.5, ink, 2.6 * handScale, cx, cy, radius);
    drawHand(tile, a, minAng, HALF_D * 0.74, ink, 1.8 * handScale, cx, cy, radius);

    var hub = toScreen(q, cx, cy, radius);
    ctx.beginPath();
    ctx.arc(hub.x, hub.y, Math.max(1.4, 2.1 * handScale), 0, TWO_PI);
    ctx.fillStyle = ink;
    ctx.fill();
  }

  function drawDisk(time) {
    var w = cssSize;
    var cx = w / 2;
    var cy = w / 2;
    var radius = w * 0.468;
    var minuteFrac = time.frac / 60;
    var travel = reducedMotion ? 0 : minuteFrac * 4 * HALF_D;
    var a = C(Math.tanh(travel / 2), 0);
    var colors = palette();
    var i;
    var e;

    ctx.fillStyle = colors.canvasBg;
    ctx.fillRect(0, 0, w, w);

    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, TWO_PI);
    ctx.clip();
    ctx.fillStyle = colors.dark;
    ctx.fillRect(0, 0, w, w);

    var drawn = [];
    for (i = 0; i < tiles.length; i++) {
      var tile = tiles[i];
      var q = mobius(tile.center, a);
      if (cabs(q) > 1.08) continue;
      var size = viewSize(tile, a);
      if (size * radius < 1.15) continue;
      drawn.push({ tile: tile, size: size, q: q });
    }
    drawn.sort(function (p, r) { return r.size - p.size; });

    for (i = 0; i < drawn.length; i++) {
      var item = drawn[i];
      var samples = item.size * radius > 40 ? 14 : item.size * radius > 14 ? 8 : 4;
      ctx.beginPath();
      for (e = 0; e < 4; e++) {
        var va = item.tile.verts[e];
        var vb = item.tile.verts[(e + 1) % 4];
        var arc = sampleArc(va, vb, geodesicCircle(va, vb), samples);
        drawPath(arc, a, cx, cy, radius, e === 0);
      }
      ctx.closePath();
      ctx.fillStyle = item.tile.dark ? colors.dark : colors.light;
      ctx.fill();
      ctx.strokeStyle = item.tile.dark ? colors.strokeDark : colors.strokeLight;
      ctx.lineWidth = 0.9;
      ctx.stroke();
    }

    for (i = 0; i < drawn.length; i++) {
      if (drawn[i].size * radius < 11) continue;
      drawClock(drawn[i].tile, a, time, cx, cy, radius, drawn[i].size);
    }

    var secAng = (time.frac / 60) * TWO_PI;
    var sx = Math.sin(secAng);
    var sy = -Math.cos(secAng);
    ctx.beginPath();
    ctx.moveTo(cx - sx * radius, cy - sy * radius);
    ctx.lineTo(cx + sx * radius, cy + sy * radius);
    ctx.strokeStyle = colors.accent;
    ctx.lineWidth = Math.max(1.6, w * 0.006);
    ctx.lineCap = "round";
    ctx.shadowColor = colors.accentGlow;
    ctx.shadowBlur = 10;
    ctx.stroke();
    ctx.shadowBlur = 0;

    ctx.beginPath();
    ctx.arc(cx, cy, Math.max(3.2, w * 0.012), 0, TWO_PI);
    ctx.fillStyle = colors.accent;
    ctx.fill();
    ctx.restore();

    var glow = ctx.createLinearGradient(cx - radius, cy - radius, cx + radius, cy + radius);
    glow.addColorStop(0, colors.ringA);
    glow.addColorStop(0.5, colors.ringB);
    glow.addColorStop(1, colors.ringC);
    ctx.beginPath();
    ctx.arc(cx, cy, radius + 1.2, 0, TWO_PI);
    ctx.strokeStyle = glow;
    ctx.lineWidth = Math.max(2.2, w * 0.01);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy, radius + 4.2, 0, TWO_PI);
    ctx.strokeStyle = "rgba(255,255,255,0.16)";
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  function currentTime() {
    if (debugTime) return debugTime;
    return helsinkiNow();
  }

  function updateReadout(time) {
    if (timeEl) timeEl.textContent = format12(time.h, time.m, time.s);
    if (mirrorEl) mirrorEl.textContent = mirrorComplement(time.h, time.m, time.s);
  }

  function frame() {
    raf = 0;
    if (document.hidden || !visible) {
      running = false;
      return;
    }
    var time = currentTime();
    drawDisk(time);
    updateReadout(time);
    running = true;
    raf = window.requestAnimationFrame(frame);
  }

  function start() {
    if (running || document.hidden || !visible) return;
    running = true;
    raf = window.requestAnimationFrame(frame);
  }

  function stop() {
    running = false;
    if (raf) {
      window.cancelAnimationFrame(raf);
      raf = 0;
    }
  }

  applyCopy();
  resize();
  drawDisk(currentTime());
  updateReadout(currentTime());

  window.addEventListener("resize", function () {
    resize();
    drawDisk(currentTime());
  }, { passive: true });

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) stop();
    else start();
  });

  if (window.matchMedia) {
    var mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    var onMq = function () {
      reducedMotion = mq.matches;
      drawDisk(currentTime());
    };
    if (mq.addEventListener) mq.addEventListener("change", onMq);
    else if (mq.addListener) mq.addListener(onMq);
  }

  window.addEventListener("sc:langchange", function () {
    applyCopy();
  });
  function syncTheme() {
    host.setAttribute("data-hc-theme", currentTheme());
    drawDisk(currentTime());
  }

  new MutationObserver(function () {
    applyCopy();
    syncTheme();
  }).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["lang", "data-theme"]
  });

  document.addEventListener("click", function (e) {
    if (e.target && e.target.closest && e.target.closest("[data-theme-set]")) {
      window.setTimeout(syncTheme, 0);
    }
  });

  syncTheme();

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      visible = !!(entries[0] && entries[0].isIntersecting);
      if (visible) start();
      else stop();
    }, { threshold: 0.05 }).observe(host);
  }

  start();

  window.SCHyperbolicClock = {
    tileCount: tiles.length,
    halfDistance: HALF_D,
    getHelsinkiTime: helsinkiNow,
    setDebugTime: function (parts) {
      if (!parts) {
        debugTime = null;
        return;
      }
      var s = parts.s || 0;
      var ms = parts.ms || 0;
      debugTime = {
        h: parts.h || 0,
        m: parts.m || 0,
        s: s,
        ms: ms,
        frac: s + ms / 1000
      };
      drawDisk(debugTime);
      updateReadout(debugTime);
    },
    redraw: function () {
      resize();
      drawDisk(currentTime());
      updateReadout(currentTime());
    }
  };
})();
