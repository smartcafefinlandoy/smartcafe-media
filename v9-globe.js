(function(){
  "use strict";
  if (window.__scv9GlobeInit) return;
  window.__scv9GlobeInit = true;

  var DEG = Math.PI / 180;

  /* Simplified accurate world continent polygons [lon, lat] for crisp offline 3D globe */
  var CONTINENTS = [
    /* Norway & Sweden — Gulf of Bothnia stays open so Finland reads as its own glass plate */
    [[5.0,58.2],[5.4,60.4],[5.1,62.0],[7.0,63.2],[10.2,64.0],[12.4,65.6],[14.6,67.4],[16.4,69.0],[19.2,70.1],[23.0,71.0],[26.8,70.9],[28.8,70.2],[27.2,69.4],[24.0,68.8],[22.2,67.4],[21.4,65.8],[20.2,64.2],[18.8,62.6],[18.2,60.8],[17.4,59.2],[16.2,57.4],[14.4,56.0],[12.8,55.4],[12.2,56.4],[11.4,57.8],[10.4,58.6],[8.2,58.2],[6.4,58.0],[5.0,58.2]],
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

  /* Dedicated Finland silhouette so the pilot region reads as luminous glass, not a coarse Nordic blob */
  var FINLAND = [[21.32,59.84],[22.28,59.76],[23.22,59.78],[24.18,59.92],[25.12,60.12],[26.08,60.32],[27.02,60.46],[27.92,60.58],[28.62,60.92],[29.18,61.48],[29.72,62.18],[30.08,62.92],[29.86,63.62],[29.42,64.28],[29.78,65.02],[29.96,65.72],[29.42,66.22],[28.82,66.78],[28.38,67.42],[28.12,68.12],[27.62,68.78],[26.72,69.22],[25.68,69.42],[24.62,69.28],[23.62,68.98],[22.72,68.62],[21.92,68.22],[21.28,67.62],[21.02,66.92],[21.42,66.18],[21.08,65.42],[21.38,64.62],[21.02,63.82],[21.52,63.02],[21.12,62.22],[20.72,61.42],[20.52,60.62],[21.02,60.08],[21.32,59.84]];
  var UUSIMAA = [[22.62,59.82],[23.42,59.74],[24.32,59.86],[25.22,60.06],[26.08,60.28],[26.52,60.52],[25.88,60.78],[24.78,60.88],[23.68,60.70],[22.78,60.40],[22.62,59.82]];

  function chaikin(poly, rounds){
    var cur = poly.slice();
    for (var n = 0; n < rounds; n++) {
      var next = [];
      for (var i = 0; i < cur.length; i++) {
        var a = cur[i], b = cur[(i + 1) % cur.length];
        next.push([a[0] * 0.75 + b[0] * 0.25, a[1] * 0.75 + b[1] * 0.25]);
        next.push([a[0] * 0.25 + b[0] * 0.75, a[1] * 0.25 + b[1] * 0.75]);
      }
      cur = next;
    }
    return cur;
  }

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
      var nordic = pointInPoly(lon, lat, FINLAND) || pointInPoly(lon, lat, CONTINENTS[0]);
      if (nordic) {
        LAND_DOTS.push([lon, lat, 1]);
      } else {
        for (var c = 1; c < CONTINENTS.length; c++) {
          if (pointInPoly(lon, lat, CONTINENTS[c])) {
            LAND_DOTS.push([lon, lat, 0]);
            break;
          }
        }
      }
    }
  }

  var PERU = { id:"peru", name:"PERU", fi:"PERU", lat:-9.19, lon:-75.02, kind:"origin" };
  var CITIES = [
    { id:"helsinki", name:"Helsinki · Uusimaa", fi:"Helsinki · Uusimaa", lat:60.17, lon:24.94, kind:"pilot",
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
    { id:"oulu", name:"Oulu", fi:"Oulu", lat:65.01, lon:25.47, kind:"planned",
      descEn:"Planned · Vote for your city (Northern Ostrobothnia).",
      descFi:"Suunnitteilla · Äänestä kaupunkiasi (Pohjois-Pohjanmaa)." },
    { id:"rovaniemi", name:"Rovaniemi, Lapland", fi:"Rovaniemi, Lappi", lat:66.50, lon:25.72, kind:"lapland",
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
  var PILL_IDS = ["rovaniemi", "oulu", "tampere", "vantaa", "turku", "espoo", "helsinki"];

  var PRESETS = {
    finland: { yaw: -24.5 * DEG, pitch: 56 * DEG, zoom: 1.30 },
    nordics: { yaw: -18 * DEG, pitch: 50 * DEG, zoom: 1.08 },
    global:  { yaw: 18 * DEG, pitch: 18 * DEG, zoom: 0.92 }
  };

  function getLang(){
    var l = (document.documentElement.getAttribute("lang") || "").toLowerCase();
    if (l === "fi" || l === "en") return l;
    try { return localStorage.getItem("sc-lang") === "fi" ? "fi" : "en"; } catch(e){ return "en"; }
  }
  function getTheme(){
    return document.documentElement.getAttribute("data-theme") === "turquoise" ? "turquoise" : "pink";
  }
  function prefersReducedMotion(){
    return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }
  function globePalette(turq){
    if (turq) {
      return {
        oceanHi: "#1A6A78", oceanMid: "#0C3E4C", oceanDeep: "#062430",
        rim: "#00C9D2", rimRgb: "0,201,210", coast: "#D8FEFF",
        landHi: "rgba(198,255,250,0.52)", landMid: "rgba(56,186,196,0.42)", landDeep: "rgba(10,78,90,0.40)",
        fiHi: "rgba(244,255,254,0.86)", fiMid: "rgba(126,244,246,0.68)", fiDeep: "rgba(18,128,138,0.52)",
        uuHi: "rgba(255,255,255,0.82)", uuDeep: "rgba(186,255,252,0.52)",
        innerGlow: "rgba(220,255,252,0.94)",
        glassEdge: "rgba(4,28,36,0.38)",
        glassFill: "rgba(0,201,210,0.16)",
        aurTop: "rgba(0,229,212,0.82)", aurMid: "rgba(186,255,236,0.58)", aurHint: "rgba(232,255,250,0.42)",
        pin: "#00C9D2", pinHi: "#F2FFFF", pinRgb: "0,201,210",
        gold: "#FFC857", goldHi: "#FFF4D6",
        arc: "rgba(0,201,210,0.88)", arcHi: "rgba(255,255,255,0.82)",
        bean: "rgba(255,232,196,0.95)",
        grid: "rgba(125,249,255,0.12)", star: "186,255,252",
        flake: "rgba(232,255,254,0.90)", petal: "rgba(255,176,206,0.0)",
        bokehA: "0,201,210", bokehB: "186,255,252",
        labelBg: "rgba(4,24,32,0.86)", space: "#03141b"
      };
    }
    return {
      oceanHi: "#8A3A62", oceanMid: "#4E1C38", oceanDeep: "#2A0E1C",
      rim: "#FF6FA5", rimRgb: "255,111,165", coast: "#FFE4EF",
      landHi: "rgba(255,214,228,0.54)", landMid: "rgba(196,78,122,0.44)", landDeep: "rgba(92,28,58,0.42)",
      fiHi: "rgba(255,246,250,0.88)", fiMid: "rgba(255,186,212,0.70)", fiDeep: "rgba(148,48,90,0.52)",
      uuHi: "rgba(255,255,255,0.84)", uuDeep: "rgba(255,214,230,0.54)",
      innerGlow: "rgba(255,236,244,0.96)",
      glassEdge: "rgba(42,10,28,0.38)",
      glassFill: "rgba(255,111,165,0.18)",
      aurTop: "rgba(255,111,165,0.84)", aurMid: "rgba(186,255,236,0.42)", aurHint: "rgba(0,201,210,0.32)",
      pin: "#FF6FA5", pinHi: "#FFF0F6", pinRgb: "255,111,165",
      gold: "#FFC857", goldHi: "#FFF4D6",
      arc: "rgba(255,166,201,0.92)", arcHi: "rgba(255,255,255,0.82)",
      bean: "rgba(255,226,196,0.95)",
      grid: "rgba(255,166,201,0.12)", star: "255,214,230",
      flake: "rgba(255,240,246,0.88)", petal: "rgba(255,176,206,0.90)",
      bokehA: "255,111,165", bokehB: "255,196,140",
      labelBg: "rgba(26,8,20,0.86)", space: "#14060f"
    };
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
      '<div class="scv9-journey-copy">' +
        '<span class="scv9-journey-sub" data-g="journeySub"></span>' +
        '<span class="scv9-journey-tag" data-g="journeyTag"></span>' +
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
    var lumiTurq = new Image();
    lumiTurq.decoding = "async";
    lumiTurq.src = "assets/lower/lumi-mascot-cut.webp";
    var lumiPink = new Image();
    lumiPink.decoding = "async";
    lumiPink.src = "assets/lower/lumi-mascot-pink-cut.webp";
    lumiTurq.onload = lumiPink.onload = function(){ queueGlobe(); };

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
        kicker: fi ? "SMART CAFÉ · PERUSTA SUOMEEN" : "SMART CAFÉ · FROM PERU TO FINLAND",
        title: fi ? "Perusta Suomeen" : "From Peru to Finland",
        sub: fi
          ? "Yksi matka, yksi kahvi. Ensimmäinen 24/7-pilottimme saapuu Uudellemaalle. 0 avointa toimipistettä vielä — tutki suunniteltuja kaupunkeja 3D-maapallolla."
          : "One journey, one coffee. Our first 24/7 pilot is coming soon to Uusimaa, Finland. 0 open locations yet — explore planned rollout cities on our 3D globe.",
        tabFi: fi ? "Suomi & Uusimaa" : "Finland & Uusimaa",
        tabNord: fi ? "Pohjoismaat" : "Nordics",
        tabGlob: fi ? "Globaali visio" : "Global Vision",
        hud: fi ? "PILOTTI: UUSIMAA · 0 AVOINTA PISTETTÄ" : "PILOT: UUSIMAA · 0 OPEN LOCATIONS",
        journeySub: fi ? "PERUSTA SUOMEEN" : "FROM PERU TO FINLAND",
        journeyTag: fi ? "YKSI MATKA, YKSI KAHVI" : "ONE JOURNEY, ONE COFFEE",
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

      cityList.innerHTML = PILL_IDS.map(function(id){
        var c = null;
        for (var i = 0; i < CITIES.length; i++) if (CITIES[i].id === id) c = CITIES[i];
        if (!c) return "";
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

    function densifyPoly(poly, step){
      var out = [];
      for (var i = 0; i < poly.length; i++) {
        var a = poly[i], b = poly[(i + 1) % poly.length];
        var dlon = b[0] - a[0], dlat = b[1] - a[1];
        if (dlon > 180) dlon -= 360;
        if (dlon < -180) dlon += 360;
        var n = Math.max(1, Math.ceil(Math.max(Math.abs(dlon), Math.abs(dlat)) / step));
        for (var k = 0; k < n; k++) {
          var t = k / n;
          out.push([a[0] + dlon * t, a[1] + dlat * t]);
        }
      }
      return out;
    }
    var DENSE_LAND = CONTINENTS.map(function(poly){ return densifyPoly(chaikin(poly, 1), 2.0); });
    var DENSE_FINLAND = densifyPoly(chaikin(FINLAND, 2), 0.95);
    var DENSE_UUSIMAA = densifyPoly(chaikin(UUSIMAA, 2), 0.7);
    var PARTICLES = [];
    for (var pi0 = 0; pi0 < 52; pi0++) {
      PARTICLES.push({
        x: ((pi0 * 73.1) % 100) / 100,
        y: ((pi0 * 41.7) % 100) / 100,
        r: 14 + (pi0 % 6) * 6.4,
        s: 6.4 + (pi0 % 5) * 1.7,
        k: pi0 % 5,
        ph: pi0 * 0.7
      });
    }
    function lerpHorizon(a, b){
      var t = a.z / ((a.z - b.z) || 1e-9);
      t = Math.max(0, Math.min(1, t));
      return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, z: 0 };
    }
    function visiblePoly(dens, R, cx, cy){
      var proj = [];
      for (var i = 0; i < dens.length; i++) proj.push(project(dens[i][0], dens[i][1], R, cx, cy));
      var out = [];
      var n = proj.length;
      for (var j = 0; j < n; j++) {
        var p = proj[j], q = proj[(j + 1) % n];
        var pin = p.z >= 0, qin = q.z >= 0;
        if (pin) out.push(p);
        if (pin !== qin) out.push(lerpHorizon(p, q));
      }
      return out;
    }
    function traceVisiblePoly(pts, cx, cy, R){
      if (!pts || pts.length < 3) return false;
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for (var i = 1; i < pts.length; i++) {
        var a = pts[i - 1], b = pts[i];
        if (a.z <= 0.001 && b.z <= 0.001) {
          var a0 = Math.atan2(a.y - cy, a.x - cx);
          var a1 = Math.atan2(b.y - cy, b.x - cx);
          var diff = a1 - a0;
          while (diff > Math.PI) diff -= Math.PI * 2;
          while (diff < -Math.PI) diff += Math.PI * 2;
          ctx.arc(cx, cy, R, a0, a1, diff < 0);
        } else {
          ctx.lineTo(b.x, b.y);
        }
      }
      var first = pts[0], last = pts[pts.length - 1];
      if (last.z <= 0.001 && first.z <= 0.001) {
        var b0 = Math.atan2(last.y - cy, last.x - cx);
        var b1 = Math.atan2(first.y - cy, first.x - cx);
        var d2 = b1 - b0;
        while (d2 > Math.PI) d2 -= Math.PI * 2;
        while (d2 < -Math.PI) d2 += Math.PI * 2;
        ctx.arc(cx, cy, R, b0, b1, d2 < 0);
      }
      ctx.closePath();
      return true;
    }
    function fillLand(dens, R, cx, cy, pal, kind){
      var pts = visiblePoly(dens, R, cx, cy);
      if (!pts || pts.length < 3) return;

      ctx.save();
      ctx.translate(1.6, 2.1);
      if (traceVisiblePoly(pts, cx, cy, R)) {
        ctx.fillStyle = pal.glassEdge;
        ctx.fill();
      }
      ctx.restore();

      if (!traceVisiblePoly(pts, cx, cy, R)) return;
      var g = ctx.createRadialGradient(cx - R * 0.30, cy - R * 0.36, R * 0.04, cx + R * 0.08, cy + R * 0.12, R * 1.12);
      if (kind === "finland") {
        g.addColorStop(0, pal.fiHi); g.addColorStop(0.48, pal.fiMid); g.addColorStop(1, pal.fiDeep);
      } else if (kind === "uusimaa") {
        g.addColorStop(0, pal.uuHi); g.addColorStop(1, pal.uuDeep);
      } else {
        g.addColorStop(0, pal.landHi); g.addColorStop(0.52, pal.landMid); g.addColorStop(1, pal.landDeep);
      }
      ctx.fillStyle = g;
      ctx.fill();

      ctx.save();
      traceVisiblePoly(pts, cx, cy, R);
      ctx.clip();
      var spec = ctx.createLinearGradient(cx - R * 0.95, cy - R * 0.95, cx + R * 0.15, cy + R * 0.35);
      spec.addColorStop(0, "rgba(255,255,255,0.52)");
      spec.addColorStop(0.22, "rgba(255,255,255,0.16)");
      spec.addColorStop(0.55, "rgba(255,255,255,0.04)");
      spec.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = spec;
      ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
      var frost = ctx.createRadialGradient(cx - R * 0.18, cy - R * 0.22, R * 0.02, cx, cy, R * 0.9);
      frost.addColorStop(0, "rgba(255,255,255,0.14)");
      frost.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = frost;
      ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
      ctx.restore();

      traceVisiblePoly(pts, cx, cy, R);
      ctx.lineJoin = "round";
      ctx.lineCap = "round";
      ctx.strokeStyle = pal.innerGlow;
      ctx.lineWidth = kind === "finland" ? 6.2 : 3.6;
      ctx.globalAlpha = 0.28;
      ctx.stroke();
      ctx.globalAlpha = 1;
      ctx.strokeStyle = kind === "land" ? pal.coast : "#ffffff";
      ctx.lineWidth = kind === "finland" ? 2.05 : (kind === "uusimaa" ? 1.55 : 1.25);
      ctx.stroke();
      ctx.strokeStyle = "rgba(255,255,255,0.55)";
      ctx.lineWidth = kind === "finland" ? 0.9 : 0.6;
      ctx.stroke();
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

    function sphVec(lonDeg, latDeg){
      var phi = latDeg * DEG;
      var lam = lonDeg * DEG;
      return { x: Math.cos(phi) * Math.sin(lam), y: Math.sin(phi), z: Math.cos(phi) * Math.cos(lam) };
    }
    function vecLonLat(v){
      return { lon: Math.atan2(v.x, v.z) / DEG, lat: Math.asin(Math.max(-1, Math.min(1, v.y))) / DEG };
    }
    function slerpVec(a, b, t){
      var dot = Math.max(-1, Math.min(1, a.x * b.x + a.y * b.y + a.z * b.z));
      var omega = Math.acos(dot);
      if (omega < 1e-5) return a;
      var s = Math.sin(omega);
      var w1 = Math.sin((1 - t) * omega) / s;
      var w2 = Math.sin(t * omega) / s;
      return { x: a.x * w1 + b.x * w2, y: a.y * w1 + b.y * w2, z: a.z * w1 + b.z * w2 };
    }
    function drawBean(x, y, rot, fill){
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.fillStyle = fill;
      ctx.beginPath();
      ctx.ellipse(0, 0, 3.3, 4.8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "rgba(90,48,28,0.78)";
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.moveTo(0, -4.0);
      ctx.quadraticCurveTo(-1.8, 0, 0, 4.0);
      ctx.stroke();
      ctx.restore();
    }
    function drawArc(c1, c2, R, cx, cy, color, hi, dashOff, withBeans, beanFill){
      var a = sphVec(c1.lon, c1.lat);
      var b = sphVec(c2.lon, c2.lat);
      var pts = [];
      var steps = withBeans ? 72 : 42;
      for (var t = 0; t <= steps; t++) {
        var k = t / steps;
        var ll = vecLonLat(slerpVec(a, b, k));
        var lift = 1 + Math.sin(k * Math.PI) * (withBeans ? 0.20 : 0.14);
        var p = project(ll.lon, ll.lat, R * lift, cx, cy);
        p.k = k;
        if (p.z > 0.04) pts.push(p);
      }
      if (pts.length < 2) return;
      ctx.save();
      var gap = 13;
      var traveled = (Math.abs(dashOff || 0) * 0.35) % gap;
      var nextAt = gap * 0.45;
      var drawn = 0;
      for (var i = 1; i < pts.length; i++) {
        var dx = pts[i].x - pts[i - 1].x;
        var dy = pts[i].y - pts[i - 1].y;
        var seg = Math.sqrt(dx * dx + dy * dy) || 0.001;
        var walked = 0;
        while (walked < seg) {
          var remain = nextAt - traveled;
          if (remain > seg - walked) {
            traveled += seg - walked;
            break;
          }
          walked += remain;
          traveled = 0;
          nextAt = gap;
          var u = walked / seg;
          var x = pts[i - 1].x + dx * u;
          var y = pts[i - 1].y + dy * u;
          var glow = ctx.createRadialGradient(x, y, 0, x, y, 6.2);
          glow.addColorStop(0, hi || "#fff");
          glow.addColorStop(0.32, color);
          glow.addColorStop(1, "rgba(0,0,0,0)");
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(x, y, 6.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.beginPath();
          ctx.arc(x, y, withBeans ? 2.05 : 1.85, 0, Math.PI * 2);
          ctx.fillStyle = drawn % 3 === 0 ? (hi || "#fff") : color;
          ctx.fill();
          if (withBeans && drawn % 4 === 2) {
            drawBean(x, y - 8.4, (drawn * 0.7) % Math.PI, beanFill || "rgba(255,226,196,0.95)");
          }
          drawn++;
        }
      }
      ctx.restore();
    }

    function drawAuroraCurtains(cx, cy, R, t, pal, reduce){
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, R * 0.995, 0, Math.PI * 2);
      ctx.clip();
      ctx.globalCompositeOperation = "lighter";
      var phase = reduce ? 0.35 : t * 0.00028;
      var curtains = [
        { lon: -36, w: 16, a: pal.aurMid, b: pal.aurTop },
        { lon: -18, w: 20, a: pal.aurTop, b: pal.aurMid },
        { lon: 0, w: 22, a: pal.aurMid, b: pal.aurHint },
        { lon: 18, w: 20, a: pal.aurTop, b: pal.aurMid },
        { lon: 36, w: 18, a: pal.aurHint, b: pal.aurTop },
        { lon: 54, w: 14, a: pal.aurMid, b: pal.aurHint }
      ];
      for (var layer = 0; layer < 2; layer++) {
        for (var i = 0; i < curtains.length; i++) {
          var left = [], right = [];
          for (var lat = 82; lat >= 48; lat -= 1.6) {
            var wob = Math.sin(lat * 0.11 + phase * 8 + i * 1.15 + layer) * 3.6;
            var lon = curtains[i].lon + wob + layer * 3.2;
            var half = curtains[i].w * (layer ? 0.28 : 0.46);
            var pL = project(lon - half, lat, R, cx, cy);
            var pR = project(lon + half, lat, R, cx, cy);
            if (pL.z > 0.01 && pR.z > 0.01) { left.push(pL); right.push(pR); }
          }
          if (left.length < 3) continue;
          ctx.beginPath();
          ctx.moveTo(left[0].x, left[0].y);
          for (var a = 1; a < left.length; a++) ctx.lineTo(left[a].x, left[a].y);
          for (var b = right.length - 1; b >= 0; b--) ctx.lineTo(right[b].x, right[b].y);
          ctx.closePath();
          var grad = ctx.createLinearGradient(left[0].x, left[0].y, left[left.length - 1].x, left[left.length - 1].y);
          grad.addColorStop(0, curtains[i].a);
          grad.addColorStop(0.42, curtains[i].b);
          grad.addColorStop(1, "rgba(0,0,0,0)");
          ctx.fillStyle = grad;
          ctx.globalAlpha = layer ? 0.34 : 0.52;
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      ctx.restore();
    }

    function drawNorthOrb(cx, cy, R, pal, turq, t, reduce){
      var p = project(24.8, 78.4, R, cx, cy);
      if (p.z < 0.04) return;
      var pulse = reduce ? 1 : (0.92 + 0.08 * Math.sin(t * 0.0022));
      var glowR = 22 * pulse;
      var g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, glowR);
      g.addColorStop(0, "rgba(255,248,220,0.96)");
      g.addColorStop(0.28, turq ? "rgba(186,255,236,0.55)" : "rgba(255,196,140,0.58)");
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(p.x, p.y, glowR, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(p.x, p.y, 5.4 * pulse, 0, Math.PI * 2);
      ctx.fillStyle = "#FFF6D8";
      ctx.fill();
    }
    function drawCrystalFrame(cx, cy, R, pal, t, reduce){
      var spin = reduce ? 0 : t * 0.00004;
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, R + 8.5, 0, Math.PI * 2);
      ctx.setLineDash([2.4, 5.2]);
      ctx.strokeStyle = "rgba(255,255,255,0.42)";
      ctx.lineWidth = 1.15;
      ctx.stroke();
      ctx.setLineDash([]);
      for (var i = 0; i < 56; i++) {
        var a = (i / 56) * Math.PI * 2 + spin;
        var inner = R + 5.2;
        var outer = R + (i % 2 === 0 ? 13.5 : 9.4);
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * inner, cy + Math.sin(a) * inner);
        ctx.lineTo(cx + Math.cos(a) * outer, cy + Math.sin(a) * outer);
        ctx.strokeStyle = "rgba(" + pal.rimRgb + "," + (i % 4 === 0 ? 0.72 : 0.42) + ")";
        ctx.lineWidth = i % 4 === 0 ? 1.35 : 0.9;
        ctx.stroke();
        if (i % 7 === 0) {
          var mx = cx + Math.cos(a) * (R + 16.2);
          var my = cy + Math.sin(a) * (R + 16.2);
          ctx.save();
          ctx.translate(mx, my);
          ctx.rotate(a + Math.PI / 4);
          ctx.strokeStyle = "rgba(255,255,255,0.62)";
          ctx.lineWidth = 1;
          ctx.strokeRect(-2.3, -2.3, 4.6, 4.6);
          ctx.restore();
        }
      }
      ctx.restore();
    }
    function drawCompassRose(lon, lat, R, cx, cy, pal){
      var p = project(lon, lat, R, cx, cy);
      if (p.z < 0.14) return;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.globalAlpha = Math.min(0.92, 0.35 + p.z);
      ctx.strokeStyle = "rgba(255,255,255,0.82)";
      ctx.fillStyle = "rgba(255,255,255,0.88)";
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.arc(0, 0, 11, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, -13);
      ctx.lineTo(2.4, 0);
      ctx.lineTo(0, 13);
      ctx.lineTo(-2.4, 0);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-13, 0);
      ctx.lineTo(0, 2.4);
      ctx.lineTo(13, 0);
      ctx.lineTo(0, -2.4);
      ctx.closePath();
      ctx.fillStyle = "rgba(" + pal.rimRgb + ",0.78)";
      ctx.fill();
      ctx.restore();
    }
    function drawSurfaceFlake(lon, lat, R, cx, cy, s, color){
      var p = project(lon, lat, R, cx, cy);
      if (p.z < 0.12) return;
      ctx.save();
      ctx.globalAlpha = Math.min(0.9, 0.28 + p.z);
      drawFlake(p.x, p.y, s, color);
      ctx.restore();
    }
    function drawCathedral(x, y, s){
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(s, s);
      ctx.fillStyle = "rgba(255,255,255,0.94)";
      ctx.beginPath();
      ctx.moveTo(0, 16);
      ctx.lineTo(0, 7);
      ctx.lineTo(4, 7);
      ctx.lineTo(4, 3.2);
      ctx.lineTo(6.6, 0.4);
      ctx.lineTo(9.2, 3.2);
      ctx.lineTo(9.2, 7);
      ctx.lineTo(20.5, 7);
      ctx.lineTo(20.5, 2.6);
      ctx.lineTo(25, -2.2);
      ctx.lineTo(29.5, 2.6);
      ctx.lineTo(29.5, 7);
      ctx.lineTo(34, 7);
      ctx.lineTo(34, 16);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#fff";
      ctx.beginPath();
      ctx.arc(25, -5.4, 1.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(24.2, -11.4, 1.6, 6.2);
      ctx.restore();
    }
    function drawCoffeeCherries(x, y, pal){
      ctx.save();
      ctx.translate(x, y);
      var cols = ["#E23B4A", "#C81E3A", "#F25A62"];
      var pts = [[-5.2, 1.4], [4.6, 0.6], [0.2, 5.4]];
      ctx.strokeStyle = "rgba(255,255,255,0.7)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, -8);
      ctx.quadraticCurveTo(-2, -3, -5.2, 1.4);
      ctx.moveTo(0, -8);
      ctx.quadraticCurveTo(2.4, -3, 4.6, 0.6);
      ctx.stroke();
      for (var i = 0; i < pts.length; i++) {
        var g = ctx.createRadialGradient(pts[i][0] - 1, pts[i][1] - 1, 0.4, pts[i][0], pts[i][1], 4.4);
        g.addColorStop(0, "#fff");
        g.addColorStop(0.28, cols[i]);
        g.addColorStop(1, pal.pin);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(pts[i][0], pts[i][1], 3.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
    function drawHelsinkiScene(R, cx, cy, w, pal, turq){
      var hp = project(CITIES[0].lon, CITIES[0].lat, R, cx, cy);
      if (hp.z < 0.16) return;
      var scale = Math.max(0.78, Math.min(1.28, R / 128));
      var cathX = hp.x - 62 * scale;
      var cathY = hp.y + 14 * scale;
      if (cathX < 8) cathX = hp.x + 18;
      drawCathedral(cathX, cathY, scale);
      var img = turq ? lumiTurq : lumiPink;
      if (img.complete && img.naturalWidth) {
        var lh = Math.max(46, Math.min(78, R * 0.34));
        var lw = lh * (img.naturalWidth / img.naturalHeight);
        var lx = hp.x + 16;
        var ly = hp.y - lh * 0.28;
        if (lx + lw > w - 6) lx = hp.x - lw - 16;
        ctx.save();
        ctx.globalAlpha = Math.min(1, 0.45 + hp.z);
        ctx.drawImage(img, lx, ly, lw, lh);
        ctx.restore();
      }
    }
    function drawPeruMark(R, cx, cy, w, pal, fi){
      var pp = project(PERU.lon, PERU.lat, R, cx, cy);
      if (pp.z <= 0.08) return;
      var halo = ctx.createRadialGradient(pp.x, pp.y, 0, pp.x, pp.y, 16);
      halo.addColorStop(0, "#fff");
      halo.addColorStop(0.35, pal.pin);
      halo.addColorStop(1, "rgba(" + pal.pinRgb + ",0)");
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(pp.x, pp.y, 16, 0, Math.PI * 2);
      ctx.fill();
      drawCoffeeCherries(pp.x, pp.y - 2, pal);
      var label = "PERU";
      ctx.font = "700 10px Inter,system-ui,sans-serif";
      var tw = ctx.measureText(label).width;
      var lx = pp.x + 12;
      var ly = pp.y + 16;
      if (lx + tw + 12 > w) lx = pp.x - tw - 18;
      ctx.fillStyle = pal.labelBg;
      ctx.strokeStyle = pal.rim;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(lx, ly - 10, tw + 12, 18, 8);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#fff";
      ctx.fillText(label, lx + 6, ly + 3);
    }

    function drawStar4(x, y, s, color){
      ctx.beginPath();
      ctx.moveTo(x, y - s);
      ctx.quadraticCurveTo(x + s * 0.18, y - s * 0.18, x + s, y);
      ctx.quadraticCurveTo(x + s * 0.18, y + s * 0.18, x, y + s);
      ctx.quadraticCurveTo(x - s * 0.18, y + s * 0.18, x - s, y);
      ctx.quadraticCurveTo(x - s * 0.18, y - s * 0.18, x, y - s);
      ctx.fillStyle = color;
      ctx.fill();
    }
    function drawFlake(x, y, s, color){
      ctx.save();
      ctx.translate(x, y);
      ctx.strokeStyle = color;
      ctx.lineWidth = 0.9;
      ctx.lineCap = "round";
      for (var a = 0; a < 6; a++) {
        ctx.rotate(Math.PI / 3);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -s);
        ctx.moveTo(0, -s * 0.55);
        ctx.lineTo(s * 0.28, -s * 0.78);
        ctx.moveTo(0, -s * 0.55);
        ctx.lineTo(-s * 0.28, -s * 0.78);
        ctx.stroke();
      }
      ctx.restore();
    }
    function drawPetal(x, y, s, rot, color){
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.ellipse(0, 0, s * 0.42, s, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(0, -s * 0.15, s * 0.16, s * 0.28, 0, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255,255,255,0.45)";
      ctx.fill();
      ctx.restore();
    }
    function drawBackdrop(w, h, t, pal, turq, reduce){
      for (var i = 0; i < PARTICLES.length; i++) {
        var p = PARTICLES[i];
        var drift = reduce ? 0 : Math.sin(t * 0.0004 + p.ph) * 6;
        var x = p.x * w;
        var y = p.y * h + drift;
        if (p.k === 0) {
          var g = ctx.createRadialGradient(x, y, 0, x, y, p.r);
          g.addColorStop(0, "rgba(" + pal.bokehA + ",0.42)");
          g.addColorStop(0.55, "rgba(" + pal.bokehB + ",0.16)");
          g.addColorStop(1, "rgba(0,0,0,0)");
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(x, y, p.r, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.k === 1) {
          drawStar4(x, y, p.s * 0.85, "rgba(255,255,255,0.86)");
        } else if (p.k === 2) {
          ctx.fillStyle = "rgba(255,255,255,0.55)";
          ctx.beginPath();
          ctx.arc(x, y, 1.15, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.k === 3) {
          drawFlake(x, y, p.s, pal.flake);
        } else if (!turq) {
          drawPetal(x, y, p.s, p.ph + (reduce ? 0 : t * 0.0004), pal.petal);
        } else {
          drawFlake(x, y, p.s * 0.72, pal.flake);
        }
      }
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

    var globeOnScreen = true;
    var globeQueued = false;
    function globeVisible(){
      var rc = canvas.getBoundingClientRect();
      return rc.bottom > -40 && rc.top < (window.innerHeight || 800) + 40 && rc.width > 0;
    }
    function queueGlobe(){
      if (globeQueued || document.hidden) return;
      globeQueued = true;
      requestAnimationFrame(function(t){ globeQueued = false; frame(t); });
    }
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function(entries){
        globeOnScreen = entries[0].isIntersecting;
        if (globeOnScreen) queueGlobe();
      }, { rootMargin: "80px" }).observe(canvas);
    }
    document.addEventListener("visibilitychange", function(){ if (!document.hidden) queueGlobe(); });
    window.addEventListener("scroll", function(){ if (globeVisible()) queueGlobe(); }, { passive: true });
    window.addEventListener("resize", function(){ if (globeVisible()) queueGlobe(); }, { passive: true });

    function frame(t){
      if (document.hidden || !globeVisible()) { globeOnScreen = false; return; }
      globeOnScreen = true;
      var sz = resize();
      var w = sz.w, h = sz.h;
      var cx = w * 0.5, cy = h * 0.52;
      var turq = getTheme() === "turquoise";
      var pal = globePalette(turq);
      var reduce = prefersReducedMotion();
      wrap.classList.toggle("scv9-turq", turq);

      if (!dragging) {
        if (autoSpin && !reduce) {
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

      var space = ctx.createRadialGradient(cx, cy * 0.9, R * 0.2, cx, cy, Math.max(w, h) * 0.72);
      space.addColorStop(0, pal.oceanMid);
      space.addColorStop(1, pal.space);
      ctx.fillStyle = space;
      ctx.fillRect(0, 0, w, h);
      drawBackdrop(w, h, t, pal, turq, reduce);

      /* Soft starfield matching the Finland journey map */
      for (var s = 0; s < 34; s++) {
        var sx = ((s * 97.3) % w);
        var sy = ((s * 61.7) % h);
        var twinkle = reduce ? 0.28 : (0.14 + 0.18 * Math.sin(t * 0.0018 + s));
        ctx.fillStyle = "rgba(" + pal.star + "," + twinkle + ")";
        ctx.beginPath();
        ctx.arc(sx, sy, s % 5 === 0 ? 1.4 : 0.9, 0, Math.PI * 2);
        ctx.fill();
      }

      /* Back half of 2 tilted orbital rings */
      var ringPhase = reduce ? 0.4 : t * 0.0008;
      drawOrbitRing(cx, cy, R, 0.38, -0.32, ringPhase, "rgba(" + pal.rimRgb + ",0.22)", false);
      drawOrbitRing(cx, cy, R * 1.07, -0.45, 0.42, reduce ? 2.1 : -t * 0.00055 + 2.1, "rgba(255,255,255,0.12)", false);

      /* Atmospheric outer halo / frosted rim */
      var halo = ctx.createRadialGradient(cx, cy, R * 0.78, cx, cy, R * 1.34);
      halo.addColorStop(0, "rgba(" + pal.rimRgb + ",0.28)");
      halo.addColorStop(0.55, "rgba(" + pal.rimRgb + ",0.10)");
      halo.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.34, 0, Math.PI * 2);
      ctx.fill();

      /* Luminous ocean sphere */
      var sph = ctx.createRadialGradient(cx - R * 0.32, cy - R * 0.34, R * 0.08, cx, cy, R);
      sph.addColorStop(0, pal.oceanHi);
      sph.addColorStop(0.55, pal.oceanMid);
      sph.addColorStop(1, pal.oceanDeep);
      ctx.fillStyle = sph;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.clip();

      /* Soft ocean sheen + luminous frosted-crystal glass fill */
      var sheen = ctx.createRadialGradient(cx - R * 0.28, cy - R * 0.36, R * 0.05, cx, cy, R);
      sheen.addColorStop(0, "rgba(255,255,255,0.22)");
      sheen.addColorStop(0.35, pal.glassFill);
      sheen.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = sheen;
      ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
      var frostGlass = ctx.createRadialGradient(cx + R * 0.18, cy + R * 0.22, R * 0.1, cx, cy, R);
      frostGlass.addColorStop(0, "rgba(255,255,255,0.08)");
      frostGlass.addColorStop(1, pal.glassFill);
      ctx.fillStyle = frostGlass;
      ctx.fillRect(cx - R, cy - R, R * 2, R * 2);

      /* Graticule */
      ctx.strokeStyle = pal.grid;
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

      /* Frosted crystal glass landmasses */
      ctx.lineJoin = "round";
      ctx.lineCap = "round";
      for (var ci = 0; ci < DENSE_LAND.length; ci++) {
        fillLand(DENSE_LAND[ci], R, cx, cy, pal, "land");
      }
      fillLand(DENSE_FINLAND, R, cx, cy, pal, "finland");
      fillLand(DENSE_UUSIMAA, R, cx, cy, pal, "uusimaa");

      /* Frosted land sparkle */
      for (var d = 0; d < LAND_DOTS.length; d++) {
        var ld = LAND_DOTS[d];
        var p = project(ld[0], ld[1], R, cx, cy);
        if (p.z > 0.04) {
          var alpha = 0.10 + p.z * 0.22;
          ctx.fillStyle = ld[2] === 1
            ? "rgba(255,255,255," + Math.min(0.62, alpha + 0.18) + ")"
            : "rgba(255,255,255," + (alpha * 0.72) + ")";
          var rad = ld[2] === 1 ? 1.25 : 0.95;
          ctx.beginPath();
          ctx.arc(p.x, p.y, rad, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      drawAuroraCurtains(cx, cy, R, t, pal, reduce);
      drawNorthOrb(cx, cy, R, pal, turq, t, reduce);
      drawCompassRose(8.4, 54.6, R, cx, cy, pal);
      drawSurfaceFlake(26.2, 67.4, R, cx, cy, 7.2, "rgba(255,255,255,0.86)");
      drawSurfaceFlake(21.4, 62.8, R, cx, cy, 5.6, "rgba(255,255,255,0.72)");
      ctx.restore();

      /* Peru → Finland coffee journey + subtle city arcs */
      var dashOff = reduce ? 0 : -(t * 0.018);
      var pilot = CITIES[0];
      drawArc(PERU, pilot, R, cx, cy, pal.arc, pal.arcHi, dashOff, true, pal.bean);
      for (var a = 1; a <= 6; a++) {
        drawArc(pilot, CITIES[a], R, cx, cy, pal.arc, pal.arcHi, dashOff, false);
      }
      if (activePreset !== "finland") {
        drawArc(pilot, CITIES[7], R, cx, cy, pal.arc, pal.arcHi, dashOff, false);
      }
      if (activePreset === "global") {
        drawArc(pilot, CITIES[8], R, cx, cy, pal.arc, pal.arcHi, dashOff, false);
        drawArc(pilot, CITIES[9], R, cx, cy, pal.arc, pal.arcHi, dashOff, false);
      }

      /* Thick luminous crystal glass rim */
      ctx.beginPath();
      ctx.arc(cx, cy, R + 1.5, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(" + pal.rimRgb + ",0.28)";
      ctx.lineWidth = 11;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(255,255,255,0.62)";
      ctx.lineWidth = 4.4;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(" + pal.rimRgb + ",0.88)";
      ctx.lineWidth = 2.1;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, cy, R - 1.2, Math.PI * 1.02, Math.PI * 1.58);
      ctx.strokeStyle = "rgba(255,255,255,0.78)";
      ctx.lineWidth = 2.3;
      ctx.lineCap = "round";
      ctx.stroke();
      drawCrystalFrame(cx, cy, R, pal, t, reduce);

      /* Front half of 2 tilted orbital rings */
      drawOrbitRing(cx, cy, R, 0.38, -0.32, ringPhase, "rgba(" + pal.rimRgb + ",0.42)", true);
      drawOrbitRing(cx, cy, R * 1.07, -0.45, 0.42, reduce ? 2.1 : -t * 0.00055 + 2.1, "rgba(255,255,255,0.22)", true);

      /* Glowing radial halo pins */
      var pulse = reduce ? 0.35 : ((t * 0.0016) % 1);
      var fi = getLang() === "fi";
      drawPeruMark(R, cx, cy, w, pal, fi);
      drawHelsinkiScene(R, cx, cy, w, pal, turq);
      for (var k = CITIES.length - 1; k >= 0; k--) {
        var city = CITIES[k];
        if (city.kind === "global" && activePreset === "finland") continue;
        var bp = project(city.lon, city.lat, R, cx, cy);
        if (bp.z <= 0.06) continue;
        var isPilot = city.kind === "pilot";
        var isLap = city.kind === "lapland";
        var isSel = city.id === selectedCity.id;
        var haloR = isPilot ? 18 : 11;
        var pinCol = isLap ? pal.gold : pal.pin;
        var pinHi = isLap ? pal.goldHi : pal.pinHi;
        var pinRgb = isLap ? "255,200,87" : pal.pinRgb;

        var orb = ctx.createRadialGradient(bp.x, bp.y, 0, bp.x, bp.y, haloR * 1.15);
        orb.addColorStop(0, "#ffffff");
        orb.addColorStop(0.18, pinHi);
        orb.addColorStop(0.42, pinCol);
        orb.addColorStop(1, "rgba(" + pinRgb + ",0)");
        ctx.fillStyle = orb;
        ctx.beginPath();
        ctx.arc(bp.x, bp.y, haloR * 1.15, 0, Math.PI * 2);
        ctx.fill();

        if ((isPilot || isSel) && !reduce) {
          ctx.beginPath();
          ctx.arc(bp.x, bp.y, 6 + pulse * 18, 0, Math.PI * 2);
          ctx.strokeStyle = "rgba(" + pinRgb + "," + ((1 - pulse) * 0.85) + ")";
          ctx.lineWidth = 1.8;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(bp.x, bp.y, 4 + ((pulse + 0.5) % 1) * 14, 0, Math.PI * 2);
          ctx.strokeStyle = "rgba(" + pinRgb + "," + ((1 - ((pulse + 0.5) % 1)) * 0.6) + ")";
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(bp.x, bp.y, isPilot ? 8.4 : 5.6, 0, Math.PI * 2);
        ctx.strokeStyle = pinCol;
        ctx.lineWidth = 1.7;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(bp.x, bp.y, isPilot ? 5.4 : 3.5, 0, Math.PI * 2);
        ctx.fillStyle = pinHi;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(bp.x, bp.y, isPilot ? 3.4 : 2.2, 0, Math.PI * 2);
        ctx.fillStyle = pinCol;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(bp.x - 1.2, bp.y - 1.3, isPilot ? 1.5 : 1.0, 0, Math.PI * 2);
        ctx.fillStyle = "#fff";
        ctx.fill();

        if (isPilot || isSel) {
          var label = isPilot
            ? (fi ? "HELSINKI · SUOMI" : "HELSINKI · FINLAND")
            : (fi ? city.fi : city.name);
          ctx.font = (isPilot ? "700 11.5px" : "600 10px") + " Inter,system-ui,sans-serif";
          var tw = ctx.measureText(label).width;
          var lx = bp.x + 10;
          var ly = bp.y - (isPilot ? 18 : 6);
          if (lx + tw + 14 > w) lx = bp.x - tw - 20;
          if (ly < 28) ly = bp.y + 22;
          ctx.fillStyle = pal.labelBg;
          ctx.strokeStyle = isPilot ? pal.rim : "rgba(255,255,255,0.28)";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.roundRect(lx, ly - 10, tw + 12, 19, 9);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = isPilot ? "#fff" : "rgba(240,244,255,0.92)";
          ctx.fillText(label, lx + 6, ly + 3);
        }
      }
      queueGlobe();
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
    resize();
    queueGlobe();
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
var T={en:{sub:"FROM PERU TO FINLAND",tag:"ONE JOURNEY, ONE COFFEE",peru:"PERU · origin",hel:"HELSINKI",addr:"Erottajankatu 2, 00120 Helsinki",peruInfo:"Peru — single-origin highland beans, where every cup begins.",helInfo:"Smart Café · Erottajankatu 2, 00120 Helsinki, Finland",foot:"SMALL BATCH · PREMIUM COFFEE",hint:"Drag to tilt · tap a pin",rov:"ROVANIEMI, LAPLAND",rovSub:"Arctic Circle · Planned expansion",rovInfo:"Rovaniemi, Lapland — Arctic Circle & Christmas Spirit (Planned Expansion)"},
fi:{sub:"PERUSTA SUOMEEN",tag:"YKSI MATKA, YKSI KAHVI",peru:"PERU · alkuperä",hel:"HELSINKI",addr:"Erottajankatu 2, 00120 Helsinki",peruInfo:"Peru — yhden alkuperän ylängön pavut, joista jokainen kuppi alkaa.",helInfo:"Smart Café · Erottajankatu 2, 00120 Helsinki, Suomi",foot:"PIENERÄ · PREMIUM-KAHVI",hint:"Kallista vetämällä · napauta merkkiä",rov:"ROVANIEMI, LAPPI",rovSub:"Napapiiri · Suunniteltu laajennus",rovInfo:"Rovaniemi, Lappi — Napapiiri & Joulun taika (Suunniteltu laajennus)"}};
function bean(x,y,r){return '<g transform="translate('+x+' '+y+') rotate('+r+')"><ellipse rx="7" ry="10" class="scm-ln"/><path d="M0,-9C-3,-3 3,3 0,9" class="scm-ln"/></g>';}
function flake(x,y,s){var g='<g transform="translate('+x+' '+y+') scale('+s+')" class="scm-ln">';for(var a=0;a<180;a+=60)g+='<line x1="0" y1="-9" x2="0" y2="9" transform="rotate('+a+')"/>';return g+'</g>';}
/* sc-lapland-rovaniemi v1 */
var LAP=(function(){
var RX=265.4,RY=278.4;
function pine(x,y,s){return '<g transform="translate('+x+' '+y+') scale('+s+')" class="scm-pine"><path d="M0,-20 L5,-12 L3,-12 L8,-4 L5,-4 L10,4 L-10,4 L-5,-4 L-8,-4 L-3,-12 L-5,-12 Z"/><rect x="-1.2" y="4" width="2.4" height="4"/></g>';}
function snowdot(x,y,r,o){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#fff" opacity="'+o+'" class="scm-snowdot"/>';}
function star4(x,y,s,c){return '<path transform="translate('+x+' '+y+') scale('+s+')" d="M0,-6 Q.8,-.8 6,0 Q.8,.8 0,6 Q-.8,.8 -6,0 Q-.8,-.8 0,-6Z" fill="'+c+'" class="scm-spark"/>';}
function aurora(){
 var g='<g class="scm-lap-aur" clip-path="url(#scmFi)">';
 g+='<ellipse class="scm-aurglow" cx="292" cy="118" rx="150" ry="70" fill="url(#scmLapGlow)"/>';
 g+='<path class="scm-rib rb1" d="M150,150 C200,92 236,168 286,104 S360,70 424,128 L424,160 C366,104 330,118 290,138 S206,128 150,182 Z" fill="url(#scmRibA)"/>';
 g+='<path class="scm-rib rb2" d="M176,112 C214,60 262,128 300,70 S372,52 414,96 L414,120 C372,80 334,86 302,104 S222,96 176,142 Z" fill="url(#scmRibB)"/>';
 g+='<path class="scm-rib rb3" d="M196,176 C236,132 268,190 312,146 S372,124 420,166 L420,186 C374,148 344,160 314,174 S242,164 196,204 Z" fill="url(#scmRibC)"/>';
 g+='<path class="scm-crest cr1" d="M150,150 C200,92 236,168 286,104 S360,70 424,128"/>';
 g+='<path class="scm-crest cr2" d="M176,112 C214,60 262,128 300,70 S372,52 414,96"/>';
 g+='<path class="scm-crest cr3" d="M196,176 C236,132 268,190 312,146 S372,124 420,166"/>';
 g+='</g>';
 return g;}
function north(){
 var g='<g class="scm-lap-north" clip-path="url(#scmFi)">';
 var pts=[[214,70],[236,96],[262,62],[300,92],[338,66],[366,104],[392,80],[226,128],[352,140],[276,150],[318,128],[206,104],[404,146],[246,170],[330,172]];
 for(var i=0;i<pts.length;i++)g+=snowdot(pts[i][0],pts[i][1],i%3?0.9:1.5,i%2?.7:.95);
 g+=star4(232,84,.7,'#fff')+star4(372,90,.85,'#eafffb')+star4(300,60,.6,'#ffd6e6');
 g+='<path class="scm-ridge" d="M196,214 C226,196 250,206 276,194 C300,184 330,196 352,188 C372,182 392,190 410,184 L410,226 L196,226 Z"/>';
 g+=pine(214,212,.62)+pine(228,216,.86)+pine(243,211,.7)+pine(318,206,.8)+pine(333,210,1)+pine(348,205,.72)+pine(362,210,.9)+pine(377,206,.6);
 var sn=[[210,160],[236,186],[258,150],[284,196],[306,170],[340,160],[366,186],[388,164],[222,236],[346,238],[296,232],[270,214]];
 for(var j=0;j<sn.length;j++)g+=snowdot(sn[j][0],sn[j][1],j%2?1.1:1.6,.8);
 g+='</g>';
 return g;}
function journey(){
 var g='<g class="scm-journey" clip-path="url(#scmFi)">';
 g+='<path class="scm-jglow" d="M'+HX+','+HY+' C206,664 160,676 142.2,666.8 C150,640 172,616 195.9,599.7 C214,540 236,440 255.3,375.3 C262,340 252,306 '+RX+','+RY+'"/>';
 g+='<path class="scm-jline" d="M'+HX+','+HY+' C206,664 160,676 142.2,666.8 C150,640 172,616 195.9,599.7 C214,540 236,440 255.3,375.3 C262,340 252,306 '+RX+','+RY+'"/>';
 var wp=[[142.2,666.8],[195.9,599.7],[255.3,375.3]];
 for(var i=0;i<wp.length;i++)g+='<circle class="scm-jwp" cx="'+wp[i][0]+'" cy="'+wp[i][1]+'" r="3.2"/>';
 g+='</g>';
 return g;}
function pin(){
 var g='<g class="scm-rovwrap">';
 g+='<ellipse class="scm-arctic" cx="'+RX+'" cy="'+RY+'" rx="46" ry="15" transform="rotate(-8 '+RX+' '+RY+')"/>';
 g+='</g>';
 g+='<g class="scm-pin scm-rov" data-pin="rov" transform="translate('+RX+' '+RY+')" tabindex="0" role="button" aria-label="Rovaniemi, Lapland">';
 g+='<circle r="24" class="scm-rovhalo"/>';
 g+='<circle r="16" class="scm-pulse scm-rovpulse"/>';
 g+='<path class="scm-rovstar" transform="translate(0 -19)" d="M0,-7 Q1,-1 7,0 Q1,1 0,7 Q-1,1 -7,0 Q-1,-1 0,-7Z"/>';
 g+='<circle r="7" class="scm-rovdot"/>';
 g+='<circle r="2.6" fill="#fff"/>';
 g+='</g>';
 return g;}
return {aurora:aurora,north:north,journey:journey,pin:pin};
})();
function svg(){var aur='<g class="scm-aurv">';for(var i=0;i<7;i++)aur+='<path class="scm-aur a'+i+'" d="M'+(196+i*30)+',44 C'+(170+i*33)+',110 '+(222+i*27)+',160 '+(190+i*30)+',236"/>';aur+='</g>'+LAP.aurora();
var stars='';for(var k=0;k<40;k++){stars+='<circle cx="'+(150+((k*73)%260))+'" cy="'+(40+((k*41)%240))+'" r="'+(k%3?0.9:1.6)+'" class="scm-star"/>';}
return '<svg viewBox="0 0 520 720" class="scm-svg" role="img" aria-label="Smart Café journey map: Peru to Helsinki and Rovaniemi, Lapland under the Lapland Aurora"><defs>'+
'<clipPath id="scmFi"><path d="'+P+'"/></clipPath>'+
'<linearGradient id="scmFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#05141c"/><stop offset=".45" stop-color="var(--scm-a)" stop-opacity=".55"/><stop offset="1" stop-color="var(--scm-a)" stop-opacity=".85"/></linearGradient>'+
'<linearGradient id="scmAur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7dffd6" stop-opacity="0"/><stop offset=".4" stop-color="#7dffd6"/><stop offset="1" stop-color="var(--scm-b)" stop-opacity="0"/></linearGradient>'+
'<filter id="scmGlow"><feGaussianBlur stdDeviation="6"/></filter>'+
'<linearGradient id="scmRibA" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#00C9D2" stop-opacity="0"/><stop offset=".3" stop-color="#7dffd6" stop-opacity=".8"/><stop offset=".62" stop-color="#00C9D2" stop-opacity=".72"/><stop offset="1" stop-color="#9fffe6" stop-opacity="0"/></linearGradient>'+
'<linearGradient id="scmRibB" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#00C9D2" stop-opacity="0"/><stop offset=".45" stop-color="#8dffd0" stop-opacity=".85"/><stop offset="1" stop-color="#e8fff8" stop-opacity=".25"/></linearGradient>'+
'<linearGradient id="scmRibC" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FF6FA5" stop-opacity="0"/><stop offset=".35" stop-color="#FF9CC2" stop-opacity=".55"/><stop offset=".7" stop-color="#C9A6FF" stop-opacity=".5"/><stop offset="1" stop-color="#00C9D2" stop-opacity="0"/></linearGradient>'+
'<radialGradient id="scmLapGlow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#7dffd6" stop-opacity=".48"/><stop offset=".6" stop-color="#00C9D2" stop-opacity=".16"/><stop offset="1" stop-color="#00C9D2" stop-opacity="0"/></radialGradient>'+
'<filter id="scmSoft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.6"/></filter>'+
'<filter id="scmSoft2" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="6"/></filter></defs>'+
'<path d="'+P+'" fill="none" stroke="var(--scm-a)" stroke-width="14" opacity=".35" filter="url(#scmGlow)"/>'+
'<path d="'+P+'" fill="url(#scmFill)" stroke="rgba(255,255,255,.75)" stroke-width="2.2"/>'+
'<g clip-path="url(#scmFi)">'+aur+stars+
'<path d="M120,330 l8,-16 8,16z M300,320 l7,-15 7,15z M330,322 l6,-12 6,12z" fill="rgba(255,255,255,.7)"/>'+
LAP.north()+

bean(150,480,-30)+bean(250,520,20)+bean(320,470,-10)+bean(110,600,40)+flake(380,520,1)+flake(150,640,.8)+
'<g class="scm-ln" transform="translate(395 590)"><path d="M0,0 l14,-10 14,10 M0,0 v-6 M28,0 v-6"/><path d="M-6,0 h40 M-6,8 h40" stroke-dasharray="4 3"/></g>'+
'</g>'+
'<path class="scm-route" d="M40,690 C110,560 120,470 210,430 S300,560 '+HX+','+HY+'"/>'+LAP.journey()+'<g class="scm-ln" transform="translate(78 470)"><circle r="24"/><path d="M0,-30 L5,0 0,30 -5,0Z M-30,0 L0,5 30,0 0,-5Z" fill="rgba(255,255,255,.85)"/></g>'+
'<g class="scm-cath" transform="translate('+(HX-80)+' '+(HY-10)+')"><path d="M0,40 V18 h10 V8 l6,-6 6,6 V18 h28 V8 l10,-8 10,8 V18 h10 V40Z" fill="rgba(255,255,255,.9)"/><circle cx="50" cy="-4" r="3" fill="#fff"/><rect x="47" y="-20" width="6" height="14" rx="3" fill="#fff"/></g>'+
'<g class="scm-bot" transform="translate('+(+HX+18)+' '+(HY-56)+')"><rect x="0" y="0" width="30" height="24" rx="8" fill="#fff"/><circle cx="10" cy="12" r="3" fill="var(--scm-a)"/><circle cx="20" cy="12" r="3" fill="var(--scm-a)"/><line x1="15" y1="0" x2="15" y2="-8" stroke="#fff" stroke-width="2"/><circle cx="15" cy="-9" r="3" fill="var(--scm-b)"/><rect x="3" y="27" width="24" height="22" rx="6" fill="#fff"/>'+
'<g transform="translate(30 30)"><path d="M0,0 h14 l-2,18 h-10z" fill="#fff" stroke="var(--scm-a)" stroke-width="1.5"/><rect x="-1" y="-4" width="16" height="4" rx="1.5" fill="var(--scm-b)"/><rect x="2" y="6" width="10" height="5" fill="var(--scm-a)" opacity=".7"/><path d="M4,-8 q2,-4 0,-7 M9,-8 q2,-4 0,-7" stroke="#fff" fill="none" stroke-width="1.2"/></g></g>'+
'<path d="M470,40 l10,12 -10,12 10,12 -10,12 10,12 -10,12" class="scm-geo"/><path d="M12,250 l14,10 -14,10 14,10 -14,10 14,10" class="scm-geo2"/>'+
'<g class="scm-pin" data-pin="peru" transform="translate(40 690)" tabindex="0"><circle r="16" class="scm-pulse"/><circle r="7" fill="var(--scm-b)" stroke="#fff" stroke-width="2"/></g>'+
'<g class="scm-pin" data-pin="hel" transform="translate('+HX+' '+HY+')" tabindex="0"><circle r="18" class="scm-pulse"/><circle r="8" fill="var(--scm-a)" stroke="#fff" stroke-width="2.5"/></g>'+
LAP.pin()+
'</svg>';}
function mount(el){el.classList.add("scm-wrap");var lang=document.documentElement.lang&&document.documentElement.lang.indexOf("fi")==0?"fi":"en";
el.innerHTML='<div class="scm-glass"><div class="scm-bokeh"></div><div class="scm-bar"><button data-l="en">EN</button><button data-l="fi">FI</button><span class="scm-sep"></span><button data-t="turquoise" aria-label="Nordic Turquoise">●</button><button data-t="pink" aria-label="Sakura Pink">●</button></div>'+
'<div class="scm-stage"><div class="scm-card">'+svg()+'<div class="scm-title"><h3>SMART CAFÉ</h3><p class="scm-sub"></p><p class="scm-tag"></p></div><span class="scm-lbl scm-lp"></span><span class="scm-lbl scm-lh"></span><span class="scm-lbl scm-lr"></span><p class="scm-foot"></p></div></div>'+
'<div class="scm-info" role="status"></div><p class="scm-hint"></p></div>';
var card=el.querySelector(".scm-card"),info=el.querySelector(".scm-info"),cur=null;
function setLang(l){lang=l;var t=T[l];el.querySelector(".scm-sub").textContent=t.sub;el.querySelector(".scm-tag").textContent=t.tag;el.querySelector(".scm-lp").textContent=t.peru;el.querySelector(".scm-lh").innerHTML=t.hel+"<small>"+t.addr+"</small>";el.querySelector(".scm-lr").innerHTML=t.rov+"<small>"+t.rovSub+"</small>";el.querySelector(".scm-foot").textContent=t.foot;el.querySelector(".scm-hint").textContent=t.hint;info.textContent=cur?t[cur+"Info"]:t.helInfo;el.querySelectorAll("[data-l]").forEach(function(b){b.classList.toggle("on",b.dataset.l==l)});}
function setTheme(th){el.dataset.theme=th;el.querySelectorAll("[data-t]").forEach(function(b){b.classList.toggle("on",b.dataset.t==th)});}
el.querySelectorAll("[data-l]").forEach(function(b){b.onclick=function(){setLang(b.dataset.l)}});
el.querySelectorAll("[data-t]").forEach(function(b){b.onclick=function(){setTheme(b.dataset.t)}});
el.querySelectorAll(".scm-pin").forEach(function(p){p.onmouseenter=p.onfocus=function(){show(p)};p.onclick=p.onkeydown=function(e){if(e.type=="keydown"&&e.key!="Enter"&&e.key!=" ")return;if(e.type=="keydown")e.preventDefault();show(p);};function show(p){cur=(p.dataset.pin==="peru"||p.dataset.pin==="rov")?p.dataset.pin:"hel";info.textContent=T[lang][cur+"Info"];info.classList.remove("pop");void info.offsetWidth;info.classList.add("pop");}});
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

/* sc-nordic-snow v1 */
(function(){"use strict";if(window.__scNordicSnow)return;window.__scNordicSnow=1;
function boot(){
 if(document.getElementById("sc-nordic-snow"))return;
 var host=document.body||document.documentElement;if(!host)return;
 var c=document.createElement("canvas");c.id="sc-nordic-snow";c.setAttribute("aria-hidden","true");
 c.style.cssText="position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:20;";
 host.appendChild(c);
 var ctx=c.getContext("2d");if(!ctx)return;
 var mq=window.matchMedia?window.matchMedia("(prefers-reduced-motion: reduce)"):null;
 var W=0,H=0,D=1,fl=[],raf=0,last=0;
 function size(){D=Math.min(1.5,window.devicePixelRatio||1);W=window.innerWidth;H=window.innerHeight;c.width=Math.round(W*D);c.height=Math.round(H*D);ctx.setTransform(D,0,0,D,0,0);
  var n=Math.round(Math.min(70,Math.max(26,W*H/22000)));fl=[];for(var i=0;i<n;i++)fl.push(mk(true));}
 function mk(any){var depth=Math.random();return {x:Math.random()*W,y:any?Math.random()*H:-10,r:0.8+depth*2.4,v:8+depth*22,sw:6+Math.random()*16,ph:Math.random()*6.28,sp:0.3+Math.random()*0.6,o:0.18+depth*0.42,bokeh:depth>0.82};}
 function draw(){ctx.clearRect(0,0,W,H);for(var i=0;i<fl.length;i++){var f=fl[i];var x=f.x+Math.sin(f.ph)*f.sw;
  if(f.bokeh){var g=ctx.createRadialGradient(x,f.y,0,x,f.y,f.r*2.6);g.addColorStop(0,"rgba(255,255,255,"+(f.o*0.9)+")");g.addColorStop(0.5,"rgba(220,245,255,"+(f.o*0.35)+")");g.addColorStop(1,"rgba(255,255,255,0)");ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,f.y,f.r*2.6,0,Math.PI*2);ctx.fill();}
  else{ctx.fillStyle="rgba(255,255,255,"+f.o+")";ctx.beginPath();ctx.arc(x,f.y,f.r,0,Math.PI*2);ctx.fill();}}}
 function step(t){raf=0;if(document.hidden)return;var dt=last?Math.min(0.05,(t-last)/1000):0.016;last=t;
  for(var i=0;i<fl.length;i++){var f=fl[i];f.y+=f.v*dt;f.ph+=f.sp*dt;if(f.y-f.r*3>H){fl[i]=mk(false);}}
  draw();raf=requestAnimationFrame(step);}
 function start(){if(mq&&mq.matches){draw();return;}if(!raf&&!document.hidden){last=0;raf=requestAnimationFrame(step);}}
 function stop(){if(raf)cancelAnimationFrame(raf);raf=0;}
 size();start();
 var rt;window.addEventListener("resize",function(){clearTimeout(rt);rt=setTimeout(function(){size();draw();},150);},{passive:true});
 document.addEventListener("visibilitychange",function(){if(document.hidden)stop();else start();});
 if(mq){var ch=function(){stop();start();};if(mq.addEventListener)mq.addEventListener("change",ch);else if(mq.addListener)mq.addListener(ch);}
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot();
})();
/* sc-finland-map-3d v1 */
(function(){"use strict";if(window.__scMap3D)return;window.__scMap3D=1;
var SRC="assets/finland-map-3d.webp",FB="assets/finland-map-3d.webp";
var CITIES=[
 {id:"rovaniemi",x:59.3,y:30.6,kind:"lapland",en:"Rovaniemi, Lapland",fi:"Rovaniemi, Lappi",
  dEn:"Rovaniemi, Lapland — Arctic Circle & Christmas Spirit (Planned Expansion)",
  dFi:"Rovaniemi, Lappi — Napapiiri & Joulun taika (Suunniteltu laajennus)"},
 {id:"oulu",x:52.3,y:37.2,en:"Oulu",fi:"Oulu",
  dEn:"Oulu — Planned · Vote for your city (Northern Ostrobothnia).",
  dFi:"Oulu — Suunnitteilla · Äänestä kaupunkiasi (Pohjois-Pohjanmaa)."},
 {id:"tampere",x:58.4,y:64.1,en:"Tampere",fi:"Tampere",
  dEn:"Planned · Vote for your city (Pirkanmaa growth hub).",
  dFi:"Suunnitteilla · Äänestä kaupunkiasi (Pirkanmaan keskus)."},
 {id:"vantaa",x:63.4,y:67.9,en:"Vantaa",fi:"Vantaa",
  dEn:"Planned · Vote for your city (airport & transit corridor).",
  dFi:"Suunnitteilla · Äänestä kaupunkiasi (lentoasema & liikenne)."},
 {id:"turku",x:32.9,y:83.2,en:"Turku",fi:"Turku",
  dEn:"Planned · Vote for your city (Southwest Finland).",
  dFi:"Suunnitteilla · Äänestä kaupunkiasi (Varsinais-Suomi)."},
 {id:"espoo",x:34.7,y:74.5,en:"Espoo",fi:"Espoo",
  dEn:"Planned · Vote for your city (Uusimaa metro expansion).",
  dFi:"Suunnitteilla · Äänestä kaupunkiasi (Uudenmaan laajennus)."},
 {id:"helsinki",x:61.1,y:73.6,kind:"pilot",en:"Helsinki · Uusimaa",fi:"Helsinki · Uusimaa",
  dEn:"Locations — Announcing Soon. Our first Smart Café Barista locations in Finland will be announced soon.",
  dFi:"Sijainnit — Julkaistaan pian. Ensimmäiset Smart Café Barista -sijaintimme Suomessa julkaistaan pian."}
];
var T={en:{list:"Planned cities · tap a pin",hint:"Move or tilt to sway the 3D map",soon:"Coming soon"},
       fi:{list:"Suunnitellut kaupungit · napauta merkkiä",hint:"Liikuta tai kallista 3D-karttaa",soon:"Tulossa pian"}};
function lang(){var l=(document.documentElement.getAttribute("lang")||"").toLowerCase();if(l.indexOf("fi")===0)return "fi";if(l.indexOf("en")===0)return "en";
 try{return localStorage.getItem("sc-lang")==="fi"?"fi":"en";}catch(e){return "en";}}
function rnd(a,b){return a+Math.random()*(b-a);}
function flakes(n,cls){var h='<div class="sc3d-flakes '+cls+'" aria-hidden="true">';for(var i=0;i<n;i++){
 h+='<i style="--x:'+rnd(2,98).toFixed(1)+'%;--s:'+rnd(3,cls==="front"?9:6).toFixed(1)+'px;--d:'+rnd(9,18).toFixed(1)+'s;--dl:-'+rnd(0,18).toFixed(1)+'s;--sw:'+rnd(-24,24).toFixed(0)+'px;--o:'+rnd(.35,.85).toFixed(2)+'"></i>';}
 return h+'</div>';}
function sparks(){var p=[[8,12],[22,5],[36,18],[68,8],[90,14],[94,36],[6,42],[12,70],[92,62],[85,88],[18,90],[50,96],[74,30],[28,33]];var h='<div class="sc3d-sparks" aria-hidden="true">';
 for(var i=0;i<p.length;i++)h+='<b style="left:'+p[i][0]+'%;top:'+p[i][1]+'%;--dl:-'+rnd(0,4).toFixed(1)+'s;--d:'+rnd(2.4,4.6).toFixed(1)+'s"></b>';return h+'</div>';}
function build(host,opts){
 if(!host||host.getAttribute("data-sc3d"))return;
 host.setAttribute("data-sc3d","1");
 var pins='',chips='';
 for(var i=0;i<CITIES.length;i++){var c=CITIES[i];
  pins+='<button type="button" class="sc3d-pin'+(c.kind?" "+c.kind:"")+'" data-city="'+c.id+'" style="left:'+c.x+'%;top:'+c.y+'%" aria-label="'+c.en+'"><span class="ring"></span><span class="dot"></span>'+(c.kind==="lapland"?'<span class="star" aria-hidden="true"></span>':'')+'</button>';
  chips+='<button type="button" class="sc3d-chip'+(c.kind?" "+c.kind:"")+'" data-city="'+c.id+'"><i></i><span></span></button>';}
 host.classList.add("sc3d");
 host.innerHTML='<div class="sc3d-glass"'+(opts&&opts.toggles===false?' data-notoggles':'')+'><div class="sc3d-bokeh" aria-hidden="true"></div>'+
  '<div class="sc3d-bar"><button type="button" data-l="en">EN</button><button type="button" data-l="fi">FI</button></div>'+
  '<div class="sc3d-stage"><div class="sc3d-tilt"><div class="sc3d-float">'+flakes(14,"back")+
   '<div class="sc3d-imgwrap"><img class="sc3d-img" src="'+SRC+'" alt="Smart Café — From Peru to Finland, 3D Liquid Glass Finland map with the Lapland Aurora" width="864" height="1152" decoding="async">'+
   '<div class="sc3d-aurora" aria-hidden="true"><i class="a1"></i><i class="a2"></i><i class="a3"></i></div>'+pins+'</div>'+
   flakes(10,"front")+sparks()+'</div></div></div>'+
  '<div class="sc3d-info" role="status" aria-live="polite"></div>'+
  '<div class="sc3d-listlabel"></div><div class="sc3d-chips">'+chips+'</div><p class="sc3d-hint"></p></div>';
 /* PR #38: CSP-safe image fallback (no inline onerror handler) */
 var sc3dImg=host.querySelector(".sc3d-img");
 if(sc3dImg){sc3dImg.addEventListener("error",function(){if(sc3dImg.getAttribute("src")!==FB)sc3dImg.src=FB;});}
 var cur="helsinki", L=lang();
 function city(id){for(var k=0;k<CITIES.length;k++)if(CITIES[k].id===id)return CITIES[k];return CITIES[6];}
 function render(pop){var c=city(cur);var info=host.querySelector(".sc3d-info");
  info.textContent=L==="fi"?c.dFi:c.dEn;info.classList.toggle("lapland",c.kind==="lapland");
  if(pop){info.classList.remove("pop");void info.offsetWidth;info.classList.add("pop");}
  host.querySelectorAll("[data-city]").forEach(function(b){b.classList.toggle("on",b.getAttribute("data-city")===cur);b.setAttribute("aria-pressed",b.getAttribute("data-city")===cur?"true":"false");});
  host.querySelectorAll(".sc3d-chip").forEach(function(b){b.querySelector("span").textContent=L==="fi"?city(b.getAttribute("data-city")).fi:city(b.getAttribute("data-city")).en;});
  host.querySelectorAll(".sc3d-pin").forEach(function(b){b.setAttribute("aria-label",L==="fi"?city(b.getAttribute("data-city")).fi:city(b.getAttribute("data-city")).en);});
  host.querySelector(".sc3d-listlabel").textContent=T[L].list;host.querySelector(".sc3d-hint").textContent=T[L].hint;
  host.querySelectorAll("[data-l]").forEach(function(b){b.classList.toggle("on",b.getAttribute("data-l")===L);});
 }
 function select(id){cur=id;render(true);}
 host.querySelectorAll("[data-city]").forEach(function(b){b.addEventListener("click",function(){select(b.getAttribute("data-city"));});});
 host.querySelectorAll("[data-l]").forEach(function(b){b.addEventListener("click",function(){L=b.getAttribute("data-l");render(false);});});
 new MutationObserver(function(){var l=lang();if(l!==L){L=l;render(false);}}).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
 render(false);
 /* interactive tilt */
 var stage=host.querySelector(".sc3d-stage"),tilt=host.querySelector(".sc3d-tilt"),raf=0,tx=0,ty=0;
 function apply(){raf=0;tilt.style.setProperty("--ry",(tx*10).toFixed(2)+"deg");tilt.style.setProperty("--rx",(-ty*8).toFixed(2)+"deg");}
 function move(e){var r=stage.getBoundingClientRect();tx=Math.max(-.5,Math.min(.5,(e.clientX-r.left)/r.width-.5));ty=Math.max(-.5,Math.min(.5,(e.clientY-r.top)/r.height-.5));if(!raf)raf=requestAnimationFrame(apply);}
 function reset(){tx=0;ty=0;if(!raf)raf=requestAnimationFrame(apply);}
 stage.addEventListener("pointermove",move,{passive:true});
 stage.addEventListener("pointerleave",reset,{passive:true});
 stage.addEventListener("pointerup",function(e){if(e.pointerType!=="mouse")reset();},{passive:true});
 stage.addEventListener("pointercancel",reset,{passive:true});
 host.sc3d={select:select,setLang:function(l){L=l;render(false);}};
}
function hideOldArt(){document.querySelectorAll("#scv9-map-art-mount").forEach(function(m){if(!m.classList.contains("sc3d")){m.classList.add("sc3d-replaced");m.setAttribute("aria-hidden","true");}});}
function init(){
 hideOldArt();
 var old=document.getElementById("scv9-map-art-mount");
 var g=document.getElementById("scv9-globe-mount");
 var m=document.getElementById("sc3d-map-mount");
 if(!m&&(old||g)){
  m=document.createElement("div");m.id="sc3d-map-mount";
  var loc=(old||g).closest?((old||g).closest(".sc-loc")||(old||g).closest("#location")):null;
  if(loc&&loc.parentNode){loc.parentNode.insertBefore(m,loc.nextSibling);}
  else{var ref=old||g;ref.parentNode.insertBefore(m,ref);}
 }
 if(m)build(m);
 document.querySelectorAll("[data-sc-map-3d]").forEach(function(e){build(e);});
 document.querySelectorAll("img[src*='upcoming-location-map']").forEach(function(img){var box=img.parentNode;if(!box||box.getAttribute("data-sc3d-done"))return;box.setAttribute("data-sc3d-done","1");
  var d=document.createElement("div");d.className="sc3d-inline";box.replaceChild(d,img);build(d,{toggles:false});});
}
var tries=0;function boot(){init();if(!document.getElementById("sc3d-map-mount")&&!document.querySelector(".sc3d-inline")&&tries++<40)setTimeout(boot,250);}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot();
window.SCMap3D={build:build,init:init};
})();
