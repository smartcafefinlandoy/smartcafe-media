(function(){
  "use strict";
  if (window.__scv9GlobeInit) return;
  window.__scv9GlobeInit = true;

  var DEG = Math.PI / 180;

  /* Simplified accurate world continent polygons [lon, lat] for crisp offline 3D globe */
  var CONTINENTS = [
    /* Scandinavia & Finland */
    [[5,59],[10,58],[12,56],[16,56],[19,60],[21,60],[25,60.2],[28.5,60.8],[30,63],[29,66],[28,69],[24,70],[19,69],[15,68],[11,64],[6,62],[5,59]],
    /* Western & Central Europe */
    [[-9,37],[-9,43],[-2,43],[0,49],[4,52],[9,54],[14,54],[20,55],[24,57],[28,59],[30,55],[29,47],[24,41],[18,40],[12,42],[7,44],[3,42],[-5,36],[-9,37]],
    /* UK & Ireland */
    [[-6,50],[-5,55],[-3,58],[0,53],[1,51],[-6,50]],
    /* Russia & Eurasia */
    [[29,60],[36,68],[50,69],[70,73],[105,75],[140,72],[170,66],[160,55],[140,48],[130,42],[122,38],[120,24],[108,16],[100,14],[96,22],[80,8],[70,22],[56,26],[48,30],[36,36],[30,45],[29,60]],
    /* Japan */
    [[130,31],[135,34],[140,36],[145,43],[141,44],[136,37],[130,31]],
    /* Africa */
    [[-17,15],[-12,28],[-5,35],[10,37],[25,32],[33,31],[43,12],[51,11],[41,-2],[35,-24],[20,-35],[15,-26],[10,-5],[0,5],[-12,6],[-17,15]],
    /* North America */
    [[-165,65],[-140,70],[-110,72],[-80,68],[-60,52],[-66,44],[-75,35],[-81,25],[-90,29],[-97,22],[-85,10],[-95,16],[-108,24],[-118,33],[-124,48],[-140,60],[-165,65]],
    /* Greenland */
    [[-52,60],[-42,60],[-20,72],[-25,82],[-55,81],[-68,75],[-52,60]],
    /* South America */
    [[-80,9],[-62,10],[-50,0],[-35,-6],[-38,-18],[-48,-28],[-58,-38],[-68,-54],[-75,-46],[-71,-18],[-81,-4],[-80,9]],
    /* Australia */
    [[114,-22],[129,-14],[142,-11],[153,-26],[149,-38],[136,-35],[115,-34],[114,-22]]
  ];

  /* Generate crisp surface dot-matrix points inside continent polygons */
  function pointInPoly(lon, lat, poly){
    var inside = false;
    for (var i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      var xi = poly[i][0], yi = poly[i][1], xj = poly[j][0], yj = poly[j][1];
      var inter = ((yi > lat) !== (yj > lat)) && (lon < (xj - xi) * (lat - yi) / (yj - yi + 1e-9) + xi);
      if (inter) inside = !inside;
    }
    return inside;
  }

  var LAND_DOTS = [];
  for (var lat = -58; lat <= 78; lat += 3.6) {
    var step = Math.max(3.6, 3.8 / Math.max(0.28, Math.cos(lat * DEG)));
    for (var lon = -175; lon <= 178; lon += step) {
      for (var c = 0; c < CONTINENTS.length; c++) {
        if (pointInPoly(lon, lat, CONTINENTS[c])) {
          LAND_DOTS.push([lon, lat, c === 0 ? 1 : 0]);
          break;
        }
      }
    }
  }

  var CITIES = [
    { id:"uusimaa", name:"Uusimaa / Helsinki", fi:"Uusimaa / Helsinki", lat:60.17, lon:24.94, kind:"pilot",
      descEn:"Locations — Announcing Soon. Our first Smart Café Barista locations in Finland will be announced soon.",
      descFi:"Sijainnit — Julkaistaan pian. Ensimmäiset Smart Café Barista -sijaintimme Suomessa julkaistaan pian." },
    { id:"espoo", name:"Espoo", fi:"Espoo", lat:60.20, lon:24.65, kind:"planned",
      descEn:"Planned · Vote for your city (Uusimaa metro expansion).",
      descFi:"Suunnitteilla · Äänestä kaupunkiasi (Uudenmaan laajennus)." },
    { id:"vantaa", name:"Vantaa", fi:"Vantaa", lat:60.29, lon:25.04, kind:"planned",
      descEn:"Planned · Vote for your city (airport & transit corridor).",
      descFi:"Suunnitteilla · Äänestä kaupunkiasi (lentoasema & liikenne)." },
    { id:"tampere", name:"Tampere", fi:"Tampere", lat:61.50, lon:23.79, kind:"planned",
      descEn:"Planned · Vote for your city (Pirkanmaa growth hub).",
      descFi:"Suunnitteilla · Äänestä kaupunkiasi (Pirkanmaan keskus)." },
    { id:"turku", name:"Turku", fi:"Turku", lat:60.45, lon:22.27, kind:"planned",
      descEn:"Planned · Vote for your city (Southwest Finland).",
      descFi:"Suunnitteilla · Äänestä kaupunkiasi (Varsinais-Suomi)." },
    { id:"rovaniemi", name:"Rovaniemi", fi:"Rovaniemi", lat:66.50, lon:25.72, kind:"planned",
      descEn:"Planned · Vote for your city (Arctic Circle showcase).",
      descFi:"Suunnitteilla · Äänestä kaupunkiasi (Napapiirin elämyspiste)." },
    { id:"stockholm", name:"Stockholm", fi:"Tukholma", lat:59.33, lon:18.07, kind:"global",
      descEn:"Nordic expansion vision · Partner inquiries open.",
      descFi:"Pohjoismainen visio · Kumppanuuskyselyt avoinna." },
    { id:"tokyo", name:"Tokyo", fi:"Tokio", lat:35.68, lon:139.69, kind:"global",
      descEn:"Global Vision · International Smart Café franchise & licensing.",
      descFi:"Globaali visio · Kansainvälinen Smart Café -kumppanuus." },
    { id:"newyork", name:"New York", fi:"New York", lat:40.71, lon:-74.01, kind:"global",
      descEn:"Global Vision · International Smart Café expansion.",
      descFi:"Globaali visio · Kansainvälinen Smart Café -laajennus." }
  ];

  var PRESETS = {
    finland: { yaw: -24.5 * DEG, pitch: 58 * DEG, zoom: 1.42 },
    nordics: { yaw: -18 * DEG, pitch: 56 * DEG, zoom: 1.15 },
    global:  { yaw: -20 * DEG, pitch: 24 * DEG, zoom: 0.92 }
  };

  function getLang(){
    var l = (document.documentElement.getAttribute("lang") || "").toLowerCase();
    if (l === "fi" || l === "en") return l;
    try { return localStorage.getItem("sc-lang") === "fi" ? "fi" : "en"; } catch(e){ return "en"; }
  }
  function getTheme(){
    return document.documentElement.getAttribute("data-theme") === "turquoise" ? "turquoise" : "pink";
  }

  function mountGlobe(host){
    if (!host || host.querySelector(".scv9-globe-section")) return;

    var wrap = document.createElement("div");
    wrap.className = "scv9-globe-section";
    wrap.id = "scv9-globe-root";
    wrap.innerHTML =
      '<div class="scv9-globe-top">' +
        '<div>' +
          '<div class="scv9-globe-kicker"><i></i><span data-g="kicker"></span></div>' +
          '<h3 class="scv9-globe-title" data-g="title"></h3>' +
          '<p class="scv9-globe-sub" data-g="sub"></p>' +
        '</div>' +
        '<div class="scv9-globe-tabs">' +
          '<button class="scv9-gtab active" type="button" data-preset="finland" data-g="tabFi"></button>' +
          '<button class="scv9-gtab" type="button" data-preset="nordics" data-g="tabNord"></button>' +
          '<button class="scv9-gtab" type="button" data-preset="global" data-g="tabGlob"></button>' +
        '</div>' +
      '</div>' +
      '<div class="scv9-globe-grid">' +
        '<div class="scv9-canvas-wrap" id="scv9CanvasWrap">' +
          '<canvas id="scv9GlobeCanvas"></canvas>' +
          '<div class="scv9-hud-badge" data-g="hud"></div>' +
          '<div class="scv9-drag-hint" data-g="drag"></div>' +
        '</div>' +
        '<div class="scv9-telemetry">' +
          '<div class="scv9-stats-row">' +
            '<div class="scv9-stat"><b>0</b><span data-g="stOpen"></span></div>' +
            '<div class="scv9-stat"><b>Uusimaa</b><span data-g="stPilot"></span></div>' +
            '<div class="scv9-stat"><b>24/7</b><span data-g="stTarget"></span></div>' +
          '</div>' +
          '<div class="scv9-focus-card">' +
            '<h4 id="scv9FocusName">Uusimaa / Helsinki</h4>' +
            '<p id="scv9FocusDesc"></p>' +
          '</div>' +
          '<div>' +
            '<div style="font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:rgba(255,255,255,.55);margin-bottom:7px" data-g="citiesLabel"></div>' +
            '<div class="scv9-city-list" id="scv9CityList"></div>' +
          '</div>' +
          '<a class="scv9-globe-cta" href="mailto:info@smartcafe.fi?subject=Suggest%20a%20Smart%20Caf%C3%A9%20Location" data-g="cta"></a>' +
        '</div>' +
      '</div>';

    host.innerHTML = "";
    host.appendChild(wrap);

    var canvas = wrap.querySelector("#scv9GlobeCanvas");
    var ctx = canvas.getContext("2d");
    var cWrap = wrap.querySelector("#scv9CanvasWrap");
    var cityList = wrap.querySelector("#scv9CityList");
    var focusName = wrap.querySelector("#scv9FocusName");
    var focusDesc = wrap.querySelector("#scv9FocusDesc");

    var yaw = PRESETS.finland.yaw;
    var pitch = PRESETS.finland.pitch;
    var zoom = PRESETS.finland.zoom;
    var targetYaw = yaw;
    var targetPitch = pitch;
    var targetZoom = zoom;
    var autoSpin = false;
    var dragging = false;
    var lastX = 0, lastY = 0, velX = 0, velY = 0;
    var selectedCity = CITIES[0];
    var activePreset = "finland";

    function renderCopy(){
      var fi = getLang() === "fi";
      wrap.classList.toggle("scv9-turq", getTheme() === "turquoise");
      var copy = {
        kicker: fi ? "SMART CAFÉ · GLOBAALI & SUOMI 3D-KARTTA" : "SMART CAFÉ · GLOBAL & FINLAND 3D MAP",
        title: fi ? "Suomesta maailmalle" : "From Finland to the World",
        sub: fi
          ? "Ensimmäinen 24/7-pilottimme saapuu Uudellemaalle. 0 avointa toimipistettä vielä — tutki suunniteltuja kaupunkeja 3D-maapallolla."
          : "Our first 24/7 pilot is coming soon to Uusimaa, Finland. 0 open locations yet — explore planned rollout cities on our 3D globe.",
        tabFi: fi ? "Suomi & Uusimaa" : "Finland & Uusimaa",
        tabNord: fi ? "Pohjoismaat" : "Nordics",
        tabGlob: fi ? "Globaali visio" : "Global Vision",
        hud: fi ? "PILOTTI: UUSIMAA · 0 AVOINTA PISTETTÄ" : "PILOT: UUSIMAA · 0 OPEN LOCATIONS",
        drag: fi ? "↻ Vedä pyörittääksesi 3D-maapalloa" : "↻ Drag to spin 3D globe",
        stOpen: fi ? "Avoimia pisteitä nyt" : "Open locations yet",
        stPilot: fi ? "1. pilottialue, Suomi" : "1st pilot, Finland",
        stTarget: fi ? "Automaattiset Baristat" : "Self-Automated Baristas",
        citiesLabel: fi ? "Suunnitellut kaupungit · Äänestä omaasi" : "Planned rollout · Vote for your city",
        cta: fi ? "Ehdota sijaintia / Isännöi Smart Café" : "Suggest a location / Host a Smart Café"
      };
      wrap.querySelectorAll("[data-g]").forEach(function(el){
        var k = el.getAttribute("data-g");
        if (copy[k]) el.textContent = copy[k];
      });
      focusName.textContent = fi ? selectedCity.fi : selectedCity.name;
      focusDesc.textContent = fi ? selectedCity.descFi : selectedCity.descEn;

      cityList.innerHTML = CITIES.slice(0, 6).map(function(c){
        var active = c.id === selectedCity.id ? " active" : "";
        var tag = c.kind === "pilot" ? (fi ? " · Pilotti" : " · First Pilot") : "";
        return '<button class="scv9-city-btn' + active + '" type="button" data-city="' + c.id + '" data-kind="' + c.kind + '">' +
          '<span class="scv9-city-dot"></span>' + (fi ? c.fi : c.name) + tag +
        '</button>';
      }).join("");
    }

    wrap.addEventListener("click", function(e){
      var tab = e.target.closest("[data-preset]");
      if (tab) {
        activePreset = tab.getAttribute("data-preset");
        var pr = PRESETS[activePreset];
        targetYaw = pr.yaw; targetPitch = pr.pitch; targetZoom = pr.zoom;
        autoSpin = activePreset === "global";
        wrap.querySelectorAll(".scv9-gtab").forEach(function(b){ b.classList.toggle("active", b === tab); });
      }
      var cbtn = e.target.closest("[data-city]");
      if (cbtn) {
        var cid = cbtn.getAttribute("data-city");
        for (var i = 0; i < CITIES.length; i++) {
          if (CITIES[i].id === cid) {
            selectedCity = CITIES[i];
            targetYaw = -selectedCity.lon * DEG;
            targetPitch = Math.max(-60 * DEG, Math.min(68 * DEG, selectedCity.lat * DEG));
            targetZoom = 1.44;
            autoSpin = false;
            renderCopy();
            break;
          }
        }
      }
    });

    /* Pointer drag with inertia */
    cWrap.addEventListener("pointerdown", function(e){
      dragging = true; autoSpin = false;
      lastX = e.clientX; lastY = e.clientY;
      velX = 0; velY = 0;
      cWrap.setPointerCapture && cWrap.setPointerCapture(e.pointerId);
    });
    window.addEventListener("pointermove", function(e){
      if (!dragging) return;
      var dx = e.clientX - lastX;
      var dy = e.clientY - lastY;
      lastX = e.clientX; lastY = e.clientY;
      velX = dx * 0.007;
      velY = dy * 0.007;
      yaw += velX;
      pitch = Math.max(-72 * DEG, Math.min(75 * DEG, pitch + velY));
      targetYaw = yaw; targetPitch = pitch;
    });
    window.addEventListener("pointerup", function(){ dragging = false; });

    function project(lonDeg, latDeg, R, cx, cy){
      var phi = latDeg * DEG;
      var lam = lonDeg * DEG + yaw;
      var x0 = Math.cos(phi) * Math.sin(lam);
      var y0 = Math.sin(phi);
      var z0 = Math.cos(phi) * Math.cos(lam);
      var cp = Math.cos(pitch), sp = Math.sin(pitch);
      var y1 = y0 * cp - z0 * sp;
      var z1 = y0 * sp + z0 * cp;
      return { x: cx + x0 * R, y: cy - y1 * R, z: z1 };
    }

    function drawOrbitRing(cx, cy, R, tiltX, tiltZ, phase, color, frontPass){
      var steps = 96;
      var rx = R * 1.24;
      ctx.beginPath();
      var started = false;
      var sat = null;
      for (var i = 0; i <= steps; i++) {
        var a = (i / steps) * Math.PI * 2;
        var ox = Math.cos(a) * rx;
        var oy = Math.sin(a) * rx * Math.sin(tiltX);
        var oz = Math.sin(a) * rx * Math.cos(tiltX);
        var x = ox * Math.cos(tiltZ) - oy * Math.sin(tiltZ);
        var y = ox * Math.sin(tiltZ) + oy * Math.cos(tiltZ);
        var isFront = oz >= 0;
        if (Math.abs(((a - phase + Math.PI * 4) % (Math.PI * 2))) < 0.08 && isFront === frontPass) {
          sat = { x: cx + x, y: cy + y };
        }
        if (isFront === frontPass) {
          if (!started) { ctx.moveTo(cx + x, cy + y); started = true; }
          else ctx.lineTo(cx + x, cy + y);
        } else {
          started = false;
        }
      }
      ctx.strokeStyle = color;
      ctx.lineWidth = frontPass ? 1.45 : 0.9;
      ctx.stroke();
      if (sat) {
        ctx.beginPath();
        ctx.arc(sat.x, sat.y, frontPass ? 3.5 : 2.2, 0, Math.PI * 2);
        ctx.fillStyle = "#fff";
        ctx.shadowColor = color;
        ctx.shadowBlur = 12;
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    }

    function drawArc(c1, c2, R, cx, cy, color){
      var pts = [];
      for (var t = 0; t <= 16; t++) {
        var k = t / 16;
        var lon = c1.lon + (c2.lon - c1.lon) * k;
        var lat = c1.lat + (c2.lat - c1.lat) * k;
        var lift = 1 + Math.sin(k * Math.PI) * 0.09;
        var p = project(lon, lat, R * lift, cx, cy);
        if (p.z > 0.05) pts.push(p);
      }
      if (pts.length < 2) return;
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for (var i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.25;
      ctx.stroke();
    }

    function resize(){
      var rect = cWrap.getBoundingClientRect();
      var dpr = Math.min(2, window.devicePixelRatio || 1);
      var w = Math.max(260, Math.round(rect.width));
      var h = Math.max(260, Math.round(rect.height));
      if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
        canvas.width = w * dpr;
        canvas.height = h * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      return { w: w, h: h };
    }

    function frame(t){
      var sz = resize();
      var w = sz.w, h = sz.h;
      var cx = w * 0.5, cy = h * 0.52;
      var turq = getTheme() === "turquoise";
      var accent = turq ? "#00C9D2" : "#FF6BA9";
      var accentRgb = turq ? "0,201,210" : "255,107,169";
      var secRgb = turq ? "255,107,169" : "0,201,210";

      if (!dragging) {
        if (autoSpin) {
          targetYaw -= 0.0032;
        }
        if (Math.abs(velX) > 0.0002 || Math.abs(velY) > 0.0002) {
          yaw += velX; pitch = Math.max(-72 * DEG, Math.min(75 * DEG, pitch + velY));
          targetYaw = yaw; targetPitch = pitch;
          velX *= 0.92; velY *= 0.92;
        } else {
          yaw += (targetYaw - yaw) * 0.07;
          pitch += (targetPitch - pitch) * 0.07;
        }
      }
      zoom += (targetZoom - zoom) * 0.07;

      var R = Math.min(w, h) * 0.34 * zoom;
      ctx.clearRect(0, 0, w, h);

      /* Subtle starfield */
      for (var s = 0; s < 28; s++) {
        var sx = ((s * 97.3) % w);
        var sy = ((s * 61.7) % h);
        ctx.fillStyle = "rgba(255,255,255," + (0.12 + 0.16 * Math.sin(t * 0.0018 + s)) + ")";
        ctx.fillRect(sx, sy, 1.5, 1.5);
      }

      /* Back half of 2 tilted orbital rings */
      drawOrbitRing(cx, cy, R, 0.38, -0.32, t * 0.0008, "rgba(" + accentRgb + ",0.35)", false);
      drawOrbitRing(cx, cy, R * 1.07, -0.45, 0.42, -t * 0.00055 + 2.1, "rgba(" + secRgb + ",0.28)", false);

      /* Atmospheric outer halo */
      var halo = ctx.createRadialGradient(cx, cy, R * 0.82, cx, cy, R * 1.28);
      halo.addColorStop(0, "rgba(" + accentRgb + ",0.22)");
      halo.addColorStop(0.55, "rgba(" + accentRgb + ",0.08)");
      halo.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.28, 0, Math.PI * 2);
      ctx.fill();

      /* Globe sphere body */
      var sph = ctx.createRadialGradient(cx - R * 0.32, cy - R * 0.32, R * 0.1, cx, cy, R);
      sph.addColorStop(0, "#1c2240");
      sph.addColorStop(0.58, "#0e1226");
      sph.addColorStop(1, "#060812");
      ctx.fillStyle = sph;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fill();

      /* Graticule (lat/lon grid) */
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.clip();
      ctx.strokeStyle = "rgba(255,255,255,0.065)";
      ctx.lineWidth = 0.7;
      for (var glat = -60; glat <= 60; glat += 30) {
        ctx.beginPath();
        var st = false;
        for (var glon = -180; glon <= 180; glon += 6) {
          var gp = project(glon, glat, R, cx, cy);
          if (gp.z > 0) {
            if (!st) { ctx.moveTo(gp.x, gp.y); st = true; } else ctx.lineTo(gp.x, gp.y);
          } else st = false;
        }
        ctx.stroke();
      }
      for (var mlon = -180; mlon < 180; mlon += 30) {
        ctx.beginPath();
        var st2 = false;
        for (var mlat = -84; mlat <= 84; mlat += 6) {
          var mp = project(mlon, mlat, R, cx, cy);
          if (mp.z > 0) {
            if (!st2) { ctx.moveTo(mp.x, mp.y); st2 = true; } else ctx.lineTo(mp.x, mp.y);
          } else st2 = false;
        }
        ctx.stroke();
      }

      /* Landmass dot-matrix */
      for (var d = 0; d < LAND_DOTS.length; d++) {
        var ld = LAND_DOTS[d];
        var p = project(ld[0], ld[1], R, cx, cy);
        if (p.z > 0.02) {
          var alpha = 0.22 + p.z * 0.68;
          ctx.fillStyle = ld[2] === 1
            ? "rgba(" + accentRgb + "," + Math.min(1, alpha + 0.18) + ")"
            : "rgba(210,224,255," + (alpha * 0.72) + ")";
          var rad = ld[2] === 1 ? 1.85 : 1.3;
          ctx.fillRect(p.x - rad * 0.5, p.y - rad * 0.5, rad, rad);
        }
      }

      /* Crisp continent outlines */
      for (var ci = 0; ci < CONTINENTS.length; ci++) {
        var poly = CONTINENTS[ci];
        ctx.beginPath();
        var startedC = false;
        for (var pi = 0; pi < poly.length; pi++) {
          var cp = project(poly[pi][0], poly[pi][1], R, cx, cy);
          if (cp.z > 0.02) {
            if (!startedC) { ctx.moveTo(cp.x, cp.y); startedC = true; } else ctx.lineTo(cp.x, cp.y);
          } else startedC = false;
        }
        ctx.strokeStyle = ci === 0 ? "rgba(" + accentRgb + ",0.88)" : "rgba(180,210,255,0.3)";
        ctx.lineWidth = ci === 0 ? 1.4 : 0.85;
        ctx.stroke();
      }

      /* Geodesic arcs from Uusimaa to planned Finland cities */
      var pilot = CITIES[0];
      for (var a = 1; a <= 5; a++) {
        drawArc(pilot, CITIES[a], R, cx, cy, "rgba(" + secRgb + ",0.46)");
      }
      ctx.restore();

      /* Sphere rim highlight */
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(" + accentRgb + ",0.46)";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      /* Front half of 2 tilted orbital rings */
      drawOrbitRing(cx, cy, R, 0.38, -0.32, t * 0.0008, "rgba(" + accentRgb + ",0.72)", true);
      drawOrbitRing(cx, cy, R * 1.07, -0.45, 0.42, -t * 0.00055 + 2.1, "rgba(" + secRgb + ",0.55)", true);

      /* 3D City Beacons */
      var pulse = (t * 0.0016) % 1;
      var fi = getLang() === "fi";
      for (var k = CITIES.length - 1; k >= 0; k--) {
        var city = CITIES[k];
        if (city.kind === "global" && activePreset === "finland") continue;
        var bp = project(city.lon, city.lat, R, cx, cy);
        if (bp.z <= 0.06) continue;
        var isPilot = city.kind === "pilot";
        var isSel = city.id === selectedCity.id;

        if (isPilot || isSel) {
          ctx.beginPath();
          ctx.arc(bp.x, bp.y, 6 + pulse * 18, 0, Math.PI * 2);
          ctx.strokeStyle = "rgba(" + accentRgb + "," + ((1 - pulse) * 0.85) + ")";
          ctx.lineWidth = 1.8;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(bp.x, bp.y, 4 + ((pulse + 0.5) % 1) * 14, 0, Math.PI * 2);
          ctx.strokeStyle = "rgba(" + accentRgb + "," + ((1 - ((pulse + 0.5) % 1)) * 0.6) + ")";
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(bp.x, bp.y, isPilot ? 5 : 3.2, 0, Math.PI * 2);
        ctx.fillStyle = isPilot ? accent : "#8AF3F7";
        ctx.shadowColor = isPilot ? accent : "#00C9D2";
        ctx.shadowBlur = isPilot ? 14 : 7;
        ctx.fill();
        ctx.shadowBlur = 0;

        /* Crisp floating callout label for Pilot and selected/major cities */
        if (isPilot || isSel) {
          var label = isPilot
            ? (fi ? "Uusimaa · 1. Pilotti" : "Uusimaa · First Pilot")
            : (fi ? city.fi : city.name);
          ctx.font = (isPilot ? "700 11.5px" : "600 10px") + " Inter,system-ui,sans-serif";
          var tw = ctx.measureText(label).width;
          var lx = bp.x + 10;
          var ly = bp.y - (isPilot ? 16 : 6);
          if (lx + tw + 14 > w) lx = bp.x - tw - 20;
          ctx.fillStyle = isPilot ? "rgba(12,13,24,0.88)" : "rgba(10,12,22,0.74)";
          ctx.strokeStyle = isPilot ? accent : "rgba(255,255,255,0.22)";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.roundRect(lx, ly - 10, tw + 12, 19, 9);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = isPilot ? "#fff" : "rgba(240,244,255,0.9)";
          ctx.fillText(label, lx + 6, ly + 3);
        }
      }

      requestAnimationFrame(frame);
    }

    new MutationObserver(renderCopy).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme", "lang"]
    });
    document.addEventListener("click", function(e){
      if (e.target.closest("[data-theme-set]") || e.target.closest("[data-lang]")) {
        setTimeout(renderCopy, 40);
      }
    });

    renderCopy();
    requestAnimationFrame(frame);
  }

  function init(){
    var targets = document.querySelectorAll("#scv9-globe-mount");
    if (targets.length) {
      targets.forEach(mountGlobe);
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();

/* Finland aurora journey map */
(function(){"use strict";if(window.__scMapArt)return;window.__scMapArt=1;
var P="M94.0,695.6L162.4,708.4L238.0,682.8L310.0,663.6L367.6,657.2L410.8,612.4L464.8,529.2L472.0,471.6L418.0,439.6L421.6,369.2L403.6,324.4L418.0,286.0L385.6,222.0L418.0,170.8L374.8,119.6L378.4,68.4L331.6,50.5L274.0,68.4L241.6,119.6L194.8,132.4L144.4,138.8L94.0,113.2L79.6,119.6L140.8,158.0L187.6,190.0L198.4,260.4L202.0,324.4L248.8,356.4L238.0,407.6L184.0,446.0L137.2,490.8L108.4,535.6L112.0,606.0L108.4,644.4L94.0,695.6Z",HX=235.8,HY=684.7;
var T={en:{sub:"FROM PERU TO FINLAND",tag:"ONE JOURNEY, ONE COFFEE",peru:"PERU · origin",hel:"HELSINKI",addr:"Erottajankatu 2, 00120 Helsinki",peruInfo:"Peru — single-origin highland beans, where every cup begins.",helInfo:"Smart Café · Erottajankatu 2, 00120 Helsinki, Finland",foot:"SMALL BATCH · PREMIUM COFFEE",hint:"Drag to tilt · tap a pin"},
fi:{sub:"PERUSTA SUOMEEN",tag:"YKSI MATKA, YKSI KAHVI",peru:"PERU · alkuperä",hel:"HELSINKI",addr:"Erottajankatu 2, 00120 Helsinki",peruInfo:"Peru — yhden alkuperän ylängön pavut, joista jokainen kuppi alkaa.",helInfo:"Smart Café · Erottajankatu 2, 00120 Helsinki, Suomi",foot:"PIENERÄ · PREMIUM-KAHVI",hint:"Kallista vetämällä · napauta merkkiä"}};
function bean(x,y,r){return '<g transform="translate('+x+' '+y+') rotate('+r+')"><ellipse rx="7" ry="10" class="scm-ln"/><path d="M0,-9C-3,-3 3,3 0,9" class="scm-ln"/></g>';}
function flake(x,y,s){var g='<g transform="translate('+x+' '+y+') scale('+s+')" class="scm-ln">';for(var a=0;a<180;a+=60)g+='<line x1="0" y1="-9" x2="0" y2="9" transform="rotate('+a+')"/>';return g+'</g>';}
function svg(){var aur='';for(var i=0;i<5;i++)aur+='<path class="scm-aur a'+i+'" d="M'+(130+i*55)+',40 C'+(90+i*60)+',120 '+(190+i*50)+',170 '+(150+i*45)+',260"/>';
var stars='';for(var k=0;k<40;k++){stars+='<circle cx="'+(150+((k*73)%260))+'" cy="'+(40+((k*41)%240))+'" r="'+(k%3?0.9:1.6)+'" class="scm-star"/>';}
return '<svg viewBox="0 0 520 720" class="scm-svg" role="img" aria-label="Smart Café journey map: Peru to Helsinki"><defs>'+
'<clipPath id="scmFi"><path d="'+P+'"/></clipPath>'+
'<linearGradient id="scmFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#05141c"/><stop offset=".45" stop-color="var(--scm-a)" stop-opacity=".55"/><stop offset="1" stop-color="var(--scm-a)" stop-opacity=".85"/></linearGradient>'+
'<linearGradient id="scmAur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7dffd6" stop-opacity="0"/><stop offset=".4" stop-color="#7dffd6"/><stop offset="1" stop-color="var(--scm-b)" stop-opacity="0"/></linearGradient>'+
'<filter id="scmGlow"><feGaussianBlur stdDeviation="6"/></filter></defs>'+
'<path d="'+P+'" fill="none" stroke="var(--scm-a)" stroke-width="14" opacity=".35" filter="url(#scmGlow)"/>'+
'<path d="'+P+'" fill="url(#scmFill)" stroke="rgba(255,255,255,.75)" stroke-width="2.2"/>'+
'<g clip-path="url(#scmFi)">'+aur+stars+
'<path d="M120,330 l8,-16 8,16z M300,320 l7,-15 7,15z M330,322 l6,-12 6,12z" fill="rgba(255,255,255,.7)"/>'+

bean(150,480,-30)+bean(250,520,20)+bean(320,470,-10)+bean(110,600,40)+flake(380,520,1)+flake(150,640,.8)+
'<g class="scm-ln" transform="translate(395 590)"><path d="M0,0 l14,-10 14,10 M0,0 v-6 M28,0 v-6"/><path d="M-6,0 h40 M-6,8 h40" stroke-dasharray="4 3"/></g>'+
'</g>'+
'<path class="scm-route" d="M40,690 C110,560 120,470 210,430 S300,560 '+HX+','+HY+'"/>'+'<g class="scm-ln" transform="translate(78 470)"><circle r="24"/><path d="M0,-30 L5,0 0,30 -5,0Z M-30,0 L0,5 30,0 0,-5Z" fill="rgba(255,255,255,.85)"/></g>'+
'<g class="scm-cath" transform="translate('+(HX-80)+' '+(HY-10)+')"><path d="M0,40 V18 h10 V8 l6,-6 6,6 V18 h28 V8 l10,-8 10,8 V18 h10 V40Z" fill="rgba(255,255,255,.9)"/><circle cx="50" cy="-4" r="3" fill="#fff"/><rect x="47" y="-20" width="6" height="14" rx="3" fill="#fff"/></g>'+
'<g class="scm-bot" transform="translate('+(+HX+18)+' '+(HY-56)+')"><rect x="0" y="0" width="30" height="24" rx="8" fill="#fff"/><circle cx="10" cy="12" r="3" fill="var(--scm-a)"/><circle cx="20" cy="12" r="3" fill="var(--scm-a)"/><line x1="15" y1="0" x2="15" y2="-8" stroke="#fff" stroke-width="2"/><circle cx="15" cy="-9" r="3" fill="var(--scm-b)"/><rect x="3" y="27" width="24" height="22" rx="6" fill="#fff"/>'+
'<g transform="translate(30 30)"><path d="M0,0 h14 l-2,18 h-10z" fill="#fff" stroke="var(--scm-a)" stroke-width="1.5"/><rect x="-1" y="-4" width="16" height="4" rx="1.5" fill="var(--scm-b)"/><rect x="2" y="6" width="10" height="5" fill="var(--scm-a)" opacity=".7"/><path d="M4,-8 q2,-4 0,-7 M9,-8 q2,-4 0,-7" stroke="#fff" fill="none" stroke-width="1.2"/></g></g>'+
'<path d="M470,40 l10,12 -10,12 10,12 -10,12 10,12 -10,12" class="scm-geo"/><path d="M12,250 l14,10 -14,10 14,10 -14,10 14,10" class="scm-geo2"/>'+
'<g class="scm-pin" data-pin="peru" transform="translate(40 690)" tabindex="0"><circle r="16" class="scm-pulse"/><circle r="7" fill="var(--scm-b)" stroke="#fff" stroke-width="2"/></g>'+
'<g class="scm-pin" data-pin="hel" transform="translate('+HX+' '+HY+')" tabindex="0"><circle r="18" class="scm-pulse"/><circle r="8" fill="var(--scm-a)" stroke="#fff" stroke-width="2.5"/></g>'+
'</svg>';}
function mount(el){el.classList.add("scm-wrap");var lang=document.documentElement.lang&&document.documentElement.lang.indexOf("fi")==0?"fi":"en";
el.innerHTML='<div class="scm-glass"><div class="scm-bokeh"></div><div class="scm-bar"><button data-l="en">EN</button><button data-l="fi">FI</button><span class="scm-sep"></span><button data-t="turquoise" aria-label="Nordic Turquoise">●</button><button data-t="pink" aria-label="Sakura Pink">●</button></div>'+
'<div class="scm-stage"><div class="scm-card">'+svg()+'<div class="scm-title"><h3>SMART CAFÉ</h3><p class="scm-sub"></p><p class="scm-tag"></p></div><span class="scm-lbl scm-lp"></span><span class="scm-lbl scm-lh"></span><p class="scm-foot"></p></div></div>'+
'<div class="scm-info" role="status"></div><p class="scm-hint"></p></div>';
var card=el.querySelector(".scm-card"),info=el.querySelector(".scm-info"),cur=null;
function setLang(l){lang=l;var t=T[l];el.querySelector(".scm-sub").textContent=t.sub;el.querySelector(".scm-tag").textContent=t.tag;el.querySelector(".scm-lp").textContent=t.peru;el.querySelector(".scm-lh").innerHTML=t.hel+"<small>"+t.addr+"</small>";el.querySelector(".scm-foot").textContent=t.foot;el.querySelector(".scm-hint").textContent=t.hint;info.textContent=cur?t[cur+"Info"]:t.helInfo;el.querySelectorAll("[data-l]").forEach(function(b){b.classList.toggle("on",b.dataset.l==l)});}
function setTheme(th){el.dataset.theme=th;el.querySelectorAll("[data-t]").forEach(function(b){b.classList.toggle("on",b.dataset.t==th)});}
el.querySelectorAll("[data-l]").forEach(function(b){b.onclick=function(){setLang(b.dataset.l)}});
el.querySelectorAll("[data-t]").forEach(function(b){b.onclick=function(){setTheme(b.dataset.t)}});
el.querySelectorAll(".scm-pin").forEach(function(p){p.onclick=p.onkeydown=function(e){if(e.type=="keydown"&&e.key!="Enter")return;cur=p.dataset.pin==="peru"?"peru":"hel";info.textContent=T[lang][cur+"Info"];info.classList.remove("pop");void info.offsetWidth;info.classList.add("pop");}});
var stage=el.querySelector(".scm-stage");function tilt(x,y){card.style.transform="rotateY("+x*14+"deg) rotateX("+(-y*12)+"deg)";}
stage.addEventListener("pointermove",function(e){var r=stage.getBoundingClientRect();tilt((e.clientX-r.left)/r.width-.5,(e.clientY-r.top)/r.height-.5)});
stage.addEventListener("pointerleave",function(){tilt(-.15,.08)});tilt(-.15,.08);
setLang(lang);setTheme(el.dataset.theme||(document.documentElement.dataset.theme==="pink"?"pink":"turquoise"));
el.scMap={setLang:setLang,setTheme:setTheme};}
function init(){document.querySelectorAll("#scv9-map-art-mount,[data-sc-map-art]").forEach(mount);}
if(document.readyState=="loading")document.addEventListener("DOMContentLoaded",init);else init();window.SCMapArt={mount:mount};})();
(function(){var n=0;function lang(){var l=(document.documentElement.getAttribute("lang")||"en").toLowerCase();return l.indexOf("fi")===0?"fi":"en";}
function theme(){return document.documentElement.getAttribute("data-theme")==="pink"?"pink":"turquoise";}
function go(){var g=document.getElementById("scv9-globe-mount");if(!g){if(n++<40)setTimeout(go,250);return;}
if(document.getElementById("scv9-map-art-mount"))return;var m=document.createElement("div");m.id="scv9-map-art-mount";m.dataset.theme=theme();g.parentNode.insertBefore(m,g);window.SCMapArt.mount(m);
new MutationObserver(function(){m.scMap.setLang(lang());m.scMap.setTheme(theme());}).observe(document.documentElement,{attributes:true,attributeFilter:["lang","data-theme"]});m.scMap.setLang(lang());}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else go();})();