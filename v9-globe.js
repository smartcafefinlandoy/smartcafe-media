(function(){
  "use strict";
  if (window.__scv9GlobeInit) return;
  window.__scv9GlobeInit = true;

  var CITIES = [
    { id:"helsinki", name:"Helsinki · Uusimaa", fi:"Helsinki · Uusimaa", kind:"pilot", lat:60.17, lon:24.94,
      descEn:"Locations — Announcing Soon. Our first Smart Café Barista locations in Finland will be announced soon.",
      descFi:"Sijainnit — Julkaistaan pian. Ensimmäiset Smart Café Barista -sijaintimme Suomessa julkaistaan pian." },
    { id:"espoo", name:"Espoo", fi:"Espoo", kind:"planned", lat:60.21, lon:24.66,
      descEn:"Planned · Vote for your city (Uusimaa metro expansion).",
      descFi:"Suunnitteilla · Äänestä kaupunkiasi (Uudenmaan laajennus)." },
    { id:"vantaa", name:"Vantaa", fi:"Vantaa", kind:"planned", lat:60.29, lon:25.04,
      descEn:"Planned · Vote for your city (airport & transit corridor).",
      descFi:"Suunnitteilla · Äänestä kaupunkiasi (lentoasema & liikenne)." },
    { id:"tampere", name:"Tampere", fi:"Tampere", kind:"planned", lat:61.50, lon:23.79,
      descEn:"Planned · Vote for your city (Pirkanmaa growth hub).",
      descFi:"Suunnitteilla · Äänestä kaupunkiasi (Pirkanmaan keskus)." },
    { id:"turku", name:"Turku", fi:"Turku", kind:"planned", lat:60.45, lon:22.27,
      descEn:"Planned · Vote for your city (Southwest Finland).",
      descFi:"Suunnitteilla · Äänestä kaupunkiasi (Varsinais-Suomi)." },
    { id:"oulu", name:"Oulu", fi:"Oulu", kind:"planned", lat:65.01, lon:25.47,
      descEn:"Planned · Vote for your city (Northern Ostrobothnia).",
      descFi:"Suunnitteilla · Äänestä kaupunkiasi (Pohjois-Pohjanmaa)." },
    { id:"rovaniemi", name:"Rovaniemi, Lapland", fi:"Rovaniemi, Lappi", kind:"lapland", lat:66.50, lon:25.73,
      descEn:"Planned · Vote for your city (Arctic Circle showcase).",
      descFi:"Suunnitteilla · Äänestä kaupunkiasi (Napapiirin elämyspiste)." }
  ];
  var PILL_IDS = ["rovaniemi", "oulu", "tampere", "vantaa", "turku", "espoo", "helsinki"];
  var PERU = { lat: -9.19, lon: -75.02 };
  var HELSINKI = { lat: 60.17, lon: 24.94 };
  var PRESETS = {
    finland: { yaw: -25 * Math.PI / 180, pitch: 58 * Math.PI / 180, zoom: 1.02 },
    nordics: { yaw: -18 * Math.PI / 180, pitch: 54 * Math.PI / 180, zoom: 1.00 },
    global:  { yaw: -12 * Math.PI / 180, pitch: 10 * Math.PI / 180, zoom: 1.00 }
  };
  var DEG = Math.PI / 180;
  var DRAG_GAIN = 0.007;
  var AUTO_SPIN = 0.0032;
  var INERTIA_DECAY = 0.92;
  var INERTIA_STOP = 0.0002;
  var THEME_MS = 600;

  var PAL = {
    turquoise: {
      ocean: [0.03, 0.16, 0.24], oceanHi: [0.07, 0.34, 0.42],
      land: [0.78, 0.98, 0.99], landHi: [0.95, 1.00, 1.00],
      peru: [1.00, 0.82, 0.34], finland: [0.42, 0.96, 1.00],
      accent: [0.00, 0.79, 0.82], rim: [0.62, 0.98, 1.00],
      aurora: [0.45, 1.00, 0.86], spec: [0.92, 1.00, 1.00]
    },
    pink: {
      ocean: [0.22, 0.06, 0.13], oceanHi: [0.40, 0.12, 0.24],
      land: [1.00, 0.90, 0.94], landHi: [1.00, 0.98, 0.99],
      peru: [1.00, 0.78, 0.42], finland: [1.00, 0.62, 0.78],
      accent: [1.00, 0.44, 0.65], rim: [1.00, 0.78, 0.88],
      aurora: [1.00, 0.62, 0.78], spec: [1.00, 0.94, 0.97]
    }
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
  function cityById(id){
    for (var i = 0; i < CITIES.length; i++) if (CITIES[i].id === id) return CITIES[i];
    return CITIES[0];
  }
  function lerp(a, b, t){ return a + (b - a) * t; }
  function lerp3(a, b, t){ return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)]; }
  function mixPal(t){
    var a = PAL.turquoise, b = PAL.pink, o = {};
    for (var k in a) o[k] = lerp3(a[k], b[k], t);
    return o;
  }
  function rgba(c, a){
    return "rgba(" + Math.round(c[0]*255) + "," + Math.round(c[1]*255) + "," + Math.round(c[2]*255) + "," + a + ")";
  }

  function landData(){
    return window.SC_GLOBE_LAND || { land: [], peru: [], finland: [] };
  }

  function lonLatToXY(lon, lat, w, h){
    return [((lon + 180) / 360) * w, ((90 - lat) / 180) * h];
  }

  function drawRing(ctx, ring, w, h){
    if (!ring || ring.length < 3) return;
    var parts = [[]];
    for (var i = 0; i < ring.length; i++) {
      var lon = ring[i][0], lat = ring[i][1];
      if (i > 0) {
        var prev = ring[i - 1][0];
        if (Math.abs(lon - prev) > 180) parts.push([]);
      }
      parts[parts.length - 1].push([lon, lat]);
    }
    for (var p = 0; p < parts.length; p++) {
      var seg = parts[p];
      if (seg.length < 2) continue;
      ctx.beginPath();
      for (var j = 0; j < seg.length; j++) {
        var xy = lonLatToXY(seg[j][0], seg[j][1], w, h);
        if (j === 0) ctx.moveTo(xy[0], xy[1]);
        else ctx.lineTo(xy[0], xy[1]);
      }
      if (parts.length === 1) ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
  }

  function paintMap(themeMix){
    var pal = mixPal(themeMix);
    var w = 1024, h = 512;
    var c = document.createElement("canvas");
    c.width = w; c.height = h;
    var ctx = c.getContext("2d");
    var g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, rgba(pal.oceanHi, 1));
    g.addColorStop(0.45, rgba(pal.ocean, 1));
    g.addColorStop(1, rgba(pal.oceanHi, 0.92));
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    ctx.save();
    ctx.globalAlpha = 0.18;
    for (var n = 0; n < 180; n++) {
      var nx = (n * 73) % w, ny = (n * 41) % h;
      ctx.fillStyle = n % 3 ? "rgba(255,255,255,0.35)" : rgba(pal.rim, 0.45);
      ctx.fillRect(nx, ny, 1.4, 1.4);
    }
    ctx.restore();

    var data = landData();
    ctx.lineJoin = "round";
    ctx.lineWidth = 1.35;
    ctx.fillStyle = rgba(pal.land, 0.96);
    ctx.strokeStyle = rgba(pal.landHi, 1);
    for (var i = 0; i < data.land.length; i++) drawRing(ctx, data.land[i], w, h);

    ctx.fillStyle = rgba(pal.peru, 0.98);
    ctx.strokeStyle = "rgba(255,236,180,1)";
    ctx.lineWidth = 2.1;
    for (var p = 0; p < data.peru.length; p++) drawRing(ctx, data.peru[p], w, h);

    ctx.fillStyle = rgba(pal.finland, 1);
    ctx.strokeStyle = rgba(pal.rim, 1);
    ctx.lineWidth = 2.4;
    for (var f = 0; f < data.finland.length; f++) drawRing(ctx, data.finland[f], w, h);

    var iceN = ctx.createLinearGradient(0, 0, 0, 28);
    iceN.addColorStop(0, rgba(pal.landHi, 0.92));
    iceN.addColorStop(1, rgba(pal.landHi, 0));
    ctx.fillStyle = iceN;
    ctx.fillRect(0, 0, w, 28);
    var iceS = ctx.createLinearGradient(0, h - 36, 0, h);
    iceS.addColorStop(0, rgba(pal.landHi, 0));
    iceS.addColorStop(1, rgba(pal.landHi, 0.95));
    ctx.fillStyle = iceS;
    ctx.fillRect(0, h - 36, w, 36);

    var aur = ctx.createLinearGradient(0, 0, 0, h * 0.28);
    aur.addColorStop(0, rgba(pal.aurora, 0.0));
    aur.addColorStop(0.35, rgba(pal.aurora, 0.28));
    aur.addColorStop(1, rgba(pal.aurora, 0.0));
    ctx.fillStyle = aur;
    ctx.fillRect(0, 0, w, h * 0.28);
    return c;
  }

  function compile(gl, type, src){
    var s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      gl.deleteShader(s);
      return null;
    }
    return s;
  }

  function createGL(canvas){
    var opts = { alpha: true, antialias: true, premultipliedAlpha: false, preserveDrawingBuffer: true };
    var gl = canvas.getContext("webgl", opts) || canvas.getContext("experimental-webgl", opts);
    if (!gl) return null;
    var vs = compile(gl, gl.VERTEX_SHADER,
      "attribute vec3 aPos;attribute vec2 aUv;uniform mat4 uMVP;varying vec3 vN;varying vec2 vUv;" +
      "void main(){vN=aPos;vUv=aUv;gl_Position=uMVP*vec4(aPos,1.0);}");
    var fs = compile(gl, gl.FRAGMENT_SHADER,
      "precision mediump float;varying vec3 vN;varying vec2 vUv;uniform sampler2D uTex;uniform vec3 uAccent;uniform vec3 uRim;uniform vec3 uAurora;uniform vec3 uSpec;uniform float uTime;" +
      "void main(){" +
      "vec3 n=normalize(vN);vec3 light=normalize(vec3(-0.42,0.58,0.70));" +
      "float ndl=max(dot(n,light),0.0);float fres=pow(1.0-max(n.z,0.0),2.35);" +
      "vec2 uv=vUv;" +
      "float pole=smoothstep(0.045,0.0,uv.y)+smoothstep(0.955,1.0,uv.y);" +
      "uv.x=mix(uv.x,0.5,pole);" +
      "vec4 tex=texture2D(uTex,uv);" +
      "tex.rgb=mix(tex.rgb,uSpec,pole*0.55);" +
      "vec3 col=tex.rgb*(0.38+0.78*ndl);" +
      "vec3 halfv=normalize(light+vec3(0.0,0.0,1.0));" +
      "float spec=pow(max(dot(n,halfv),0.0),42.0);" +
      "col+=uSpec*spec*0.32;" +
      "col+=uRim*fres*0.72;" +
      "float arctic=smoothstep(0.42,0.86,n.y);" +
      "float wave=0.55+0.45*sin(uTime*0.0014+n.x*8.0+n.y*5.0);" +
      "col+=uAurora*arctic*wave*0.28;" +
      "float frost=0.035*sin(vUv.x*90.0)*sin(vUv.y*70.0);" +
      "col+=vec3(frost);" +
      "gl_FragColor=vec4(col,0.96);}");
    if (!vs || !fs) return null;
    var prog = gl.createProgram();
    gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;

    var latBands = 64, lonBands = 96;
    var verts = [], uvs = [], idx = [];
    for (var y = 0; y <= latBands; y++) {
      var v = y / latBands;
      var lat = (0.5 - v) * Math.PI;
      var cl = Math.cos(lat), sl = Math.sin(lat);
      for (var x = 0; x <= lonBands; x++) {
        var u = x / lonBands;
        var lon = (u - 0.5) * Math.PI * 2;
        verts.push(cl * Math.sin(lon), sl, cl * Math.cos(lon));
        uvs.push(u, v);
      }
    }
    for (var yy = 0; yy < latBands; yy++) {
      for (var xx = 0; xx < lonBands; xx++) {
        var a = yy * (lonBands + 1) + xx;
        var b = a + lonBands + 1;
        idx.push(a, b, a + 1, b, b + 1, a + 1);
      }
    }
    var vbo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(verts), gl.STATIC_DRAW);
    var ubo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, ubo);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(uvs), gl.STATIC_DRAW);
    var ibo = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), gl.STATIC_DRAW);
    var tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

    return {
      gl: gl, prog: prog, vbo: vbo, ubo: ubo, ibo: ibo, tex: tex, count: idx.length,
      aPos: gl.getAttribLocation(prog, "aPos"),
      aUv: gl.getAttribLocation(prog, "aUv"),
      uMVP: gl.getUniformLocation(prog, "uMVP"),
      uTex: gl.getUniformLocation(prog, "uTex"),
      uAccent: gl.getUniformLocation(prog, "uAccent"),
      uRim: gl.getUniformLocation(prog, "uRim"),
      uAurora: gl.getUniformLocation(prog, "uAurora"),
      uSpec: gl.getUniformLocation(prog, "uSpec"),
      uTime: gl.getUniformLocation(prog, "uTime")
    };
  }

  function uploadTex(state, canvas){
    var gl = state.gl;
    gl.bindTexture(gl.TEXTURE_2D, state.tex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 0);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, canvas);
  }

  function matMul(a, b){
    var o = new Array(16);
    for (var c = 0; c < 4; c++) for (var r = 0; r < 4; r++) {
      o[c*4+r] = a[0*4+r]*b[c*4+0] + a[1*4+r]*b[c*4+1] + a[2*4+r]*b[c*4+2] + a[3*4+r]*b[c*4+3];
    }
    return o;
  }
  function matRotX(a){
    var c = Math.cos(a), s = Math.sin(a);
    return [1,0,0,0, 0,c,s,0, 0,-s,c,0, 0,0,0,1];
  }
  function matRotY(a){
    var c = Math.cos(a), s = Math.sin(a);
    return [c,0,-s,0, 0,1,0,0, s,0,c,0, 0,0,0,1];
  }
  function matScale(s){
    return [s,0,0,0, 0,s,0,0, 0,0,s,0, 0,0,0,1];
  }
  function matPersp(){
    var f = 2.35, n = 0.1, far = 8;
    return [f,0,0,0, 0,f,0,0, 0,0,(far+n)/(n-far),-1, 0,0,(2*far*n)/(n-far),0];
  }
  function matTrans(z){
    return [1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,z,1];
  }

  function project(lonDeg, latDeg, yaw, pitch, R, cx, cy){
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

  function slerpArc(a, b, steps){
    function vec(p){
      var phi = p.lat * DEG, lam = p.lon * DEG;
      return [Math.cos(phi)*Math.cos(lam), Math.cos(phi)*Math.sin(lam), Math.sin(phi)];
    }
    var va = vec(a), vb = vec(b);
    var dot = Math.max(-1, Math.min(1, va[0]*vb[0]+va[1]*vb[1]+va[2]*vb[2]));
    var omega = Math.acos(dot);
    var pts = [];
    for (var i = 0; i <= steps; i++) {
      var t = i / steps;
      var s0 = Math.sin((1-t)*omega) / (Math.sin(omega) || 1);
      var s1 = Math.sin(t*omega) / (Math.sin(omega) || 1);
      var x = va[0]*s0 + vb[0]*s1, y = va[1]*s0 + vb[1]*s1, z = va[2]*s0 + vb[2]*s1;
      var n = Math.sqrt(x*x+y*y+z*z) || 1;
      x/=n; y/=n; z/=n;
      var lat = Math.asin(Math.max(-1, Math.min(1, z))) / DEG;
      var lon = Math.atan2(y, x) / DEG;
      var lift = 1 + Math.sin(t * Math.PI) * 0.085;
      pts.push({ lon: lon, lat: lat, lift: lift });
    }
    return pts;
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
          '<div class="scv9-hud-badge" data-g="hud"></div>' +
          '<div class="scv9-crystal-stage" id="scv9CrystalStage">' +
            '<canvas class="scv9-world-globe" id="scv9WorldGlobe" aria-label="Smart Café frosted-crystal 3D world globe"></canvas>' +
            '<canvas class="scv9-crystal-snow" id="scv9GlobeCanvas" aria-hidden="true"></canvas>' +
          '</div>' +
          '<div class="scv9-drag-hint" data-g="drag"></div>' +
        '</div>' +
        '<div class="scv9-telemetry">' +
          '<div class="scv9-stats-row">' +
            '<div class="scv9-stat"><b>0</b><span data-g="stOpen"></span></div>' +
            '<div class="scv9-stat"><b>Uusimaa</b><span data-g="stPilot"></span></div>' +
            '<div class="scv9-stat"><b>24/7</b><span data-g="stTarget"></span></div>' +
          '</div>' +
          '<div class="scv9-focus-card">' +
            '<h4 id="scv9FocusName">Helsinki · Uusimaa</h4>' +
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

    var cWrap = wrap.querySelector("#scv9CanvasWrap");
    var stage = wrap.querySelector("#scv9CrystalStage");
    var glCanvas = wrap.querySelector("#scv9WorldGlobe");
    var canvas = wrap.querySelector("#scv9GlobeCanvas");
    var ctx = canvas.getContext("2d");
    var cityList = wrap.querySelector("#scv9CityList");
    var focusName = wrap.querySelector("#scv9FocusName");
    var focusDesc = wrap.querySelector("#scv9FocusDesc");

    var selectedCity = CITIES[0];
    var activePreset = "finland";
    var yaw = PRESETS.finland.yaw;
    var pitch = PRESETS.finland.pitch;
    var zoom = PRESETS.finland.zoom;
    var targetYaw = yaw, targetPitch = pitch, targetZoom = zoom;
    var autoSpin = true;
    var dragging = false;
    var lastX = 0, lastY = 0, velX = 0, velY = 0;
    var pulseTimer = 0;
    var flakes = [];
    var snowRaf = 0;
    var lastSnow = 0;
    var snowOn = true;
    var themeMix = getTheme() === "pink" ? 1 : 0;
    var themeTarget = themeMix;
    var mapCanvas = paintMap(themeMix);
    var glState = createGL(glCanvas);
    if (glState) uploadTex(glState, mapCanvas);
    var arcPts = slerpArc(PERU, HELSINKI, 48);
    var lastThemePaint = themeMix;

    function syncEdition(){
      var theme = getTheme();
      wrap.classList.toggle("scv9-turq", theme === "turquoise");
      themeTarget = theme === "pink" ? 1 : 0;
    }

    function pulseStage(){
      stage.classList.remove("is-pulse");
      void stage.offsetWidth;
      stage.classList.add("is-pulse");
      clearTimeout(pulseTimer);
      pulseTimer = setTimeout(function(){ stage.classList.remove("is-pulse"); }, 720);
    }

    function focusCity(city, zoomTo){
      selectedCity = city;
      targetYaw = -city.lon * DEG;
      targetPitch = Math.max(-62 * DEG, Math.min(68 * DEG, city.lat * DEG));
      targetZoom = zoomTo || 1.04;
      autoSpin = false;
    }

    function renderCopy(){
      var fi = getLang() === "fi";
      syncEdition();
      var copy = {
        kicker: fi ? "SMART CAFÉ · PERUSTA SUOMEEN" : "SMART CAFÉ · FROM PERU TO FINLAND",
        title: fi ? "Perusta Suomeen" : "From Peru to Finland",
        sub: fi
          ? "Yksi matka, yksi kahvi. Ensimmäinen 24/7-pilottimme saapuu Uudellemaalle. 0 avointa toimipistettä vielä — tutki suunniteltuja kaupunkeja 3D-kristallimaapallolla."
          : "One journey, one coffee. Our first 24/7 pilot is coming soon to Uusimaa, Finland. 0 open locations yet — explore planned rollout cities on our 3D crystal world globe.",
        tabFi: fi ? "Suomi & Uusimaa" : "Finland & Uusimaa",
        tabNord: fi ? "Pohjoismaat" : "Nordics",
        tabGlob: fi ? "Globaali visio" : "Global Vision",
        hud: fi ? "PILOTTI: UUSIMAA · 0 AVOINTA PISTETTÄ" : "PILOT: UUSIMAA · 0 OPEN LOCATIONS",
        drag: fi ? "↻ Vedä pyörittääksesi 3D-kristallimaapalloa" : "↻ Drag to spin 3D crystal world globe",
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
        var c = cityById(id);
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
        var pr = PRESETS[activePreset] || PRESETS.finland;
        targetYaw = pr.yaw; targetPitch = pr.pitch; targetZoom = pr.zoom;
        autoSpin = true;
        wrap.querySelectorAll(".scv9-gtab").forEach(function(b){ b.classList.toggle("active", b === tab); });
      }
      var cbtn = e.target.closest("[data-city]");
      if (cbtn) {
        focusCity(cityById(cbtn.getAttribute("data-city")), 1.04);
        wrap.querySelectorAll(".scv9-gtab").forEach(function(b){ b.classList.remove("active"); });
        renderCopy();
        pulseStage();
      }
    });

    cWrap.addEventListener("pointerdown", function(e){
      dragging = true;
      autoSpin = false;
      lastX = e.clientX;
      lastY = e.clientY;
      velX = 0;
      velY = 0;
      cWrap.setPointerCapture && cWrap.setPointerCapture(e.pointerId);
    });
    window.addEventListener("pointermove", function(e){
      if (!dragging) return;
      var dx = e.clientX - lastX;
      var dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      velX = dx * DRAG_GAIN;
      velY = dy * DRAG_GAIN;
      yaw += velX;
      pitch = Math.max(-72 * DEG, Math.min(75 * DEG, pitch + velY));
      targetYaw = yaw;
      targetPitch = pitch;
    });
    function endDrag(){
      if (!dragging) return;
      dragging = false;
      autoSpin = !prefersReducedMotion();
    }
    window.addEventListener("pointerup", endDrag);
    window.addEventListener("pointercancel", endDrag);

    function resizeAll(){
      var rect = stage.getBoundingClientRect();
      var dpr = Math.min(2, window.devicePixelRatio || 1);
      var w = Math.max(220, Math.round(rect.width));
      var h = Math.max(220, Math.round(rect.height));
      if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
        canvas.width = w * dpr;
        canvas.height = h * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      if (glCanvas.width !== w * dpr || glCanvas.height !== h * dpr) {
        glCanvas.width = w * dpr;
        glCanvas.height = h * dpr;
      }
      if (glState) glState.gl.viewport(0, 0, glCanvas.width, glCanvas.height);
      return { w: w, h: h, dpr: dpr };
    }

    function makeFlake(w, h, any){
      var depth = Math.random();
      return {
        x: Math.random() * w,
        y: any ? Math.random() * h : -8,
        r: 0.7 + depth * 2.1,
        v: 10 + depth * 18,
        sw: 5 + Math.random() * 12,
        ph: Math.random() * 6.28,
        sp: 0.25 + Math.random() * 0.55,
        o: 0.22 + depth * 0.5,
        bokeh: depth > 0.78
      };
    }
    function seedSnow(w, h){
      var n = Math.round(Math.min(46, Math.max(22, w * h / 9000)));
      flakes = [];
      for (var i = 0; i < n; i++) flakes.push(makeFlake(w, h, true));
    }

    function drawFallbackGlobe(w, h, pal){
      var cx = w * 0.5, cy = h * 0.5;
      var R = ((2.35 * 0.92) / (2.55 / zoom)) * Math.min(w, h) * 0.5;
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.clip();
      var img = mapCanvas;
      var step = w < 380 ? 3 : 2;
      for (var y = -R; y <= R; y += step) {
        for (var x = -R; x <= R; x += step) {
          var rr = x*x + y*y;
          if (rr > R*R) continue;
          var z = Math.sqrt(R*R - rr) / R;
          var nx = x / R, ny = -y / R;
          var cp = Math.cos(-pitch), sp = Math.sin(-pitch);
          var y1 = ny * cp - z * sp;
          var z1 = ny * sp + z * cp;
          var lat = Math.asin(Math.max(-1, Math.min(1, y1))) / DEG;
          var lon = Math.atan2(nx, z1) / DEG - yaw / DEG;
          while (lon < -180) lon += 360;
          while (lon > 180) lon -= 360;
          var sx = ((lon + 180) / 360) * img.width;
          var sy = ((90 - lat) / 180) * img.height;
          ctx.drawImage(img, sx, sy, 1.2, 1.2, cx + x, cy + y, step, step);
        }
      }
      var shade = ctx.createRadialGradient(cx - R*0.28, cy - R*0.32, R*0.08, cx, cy, R);
      shade.addColorStop(0, "rgba(255,255,255,0.18)");
      shade.addColorStop(0.55, "rgba(255,255,255,0)");
      shade.addColorStop(1, "rgba(0,0,0,0.38)");
      ctx.fillStyle = shade;
      ctx.fillRect(cx - R, cy - R, R*2, R*2);
      ctx.restore();
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.strokeStyle = rgba(pal.rim, 0.85);
      ctx.lineWidth = 2.2;
      ctx.stroke();
      return { cx: cx, cy: cy, R: R };
    }

    function drawGL(w, h, pal, t){
      var gl = glState.gl;
      gl.viewport(0, 0, glCanvas.width, glCanvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.enable(gl.DEPTH_TEST);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      gl.useProgram(glState.prog);
      var aspect = w / h;
      var proj = matPersp();
      proj[0] = proj[0] / aspect;
      var model = matMul(matRotX(pitch), matRotY(yaw));
      var mvp = matMul(proj, matMul(matTrans(-2.55 / zoom), matMul(matScale(0.92), model)));
      gl.uniformMatrix4fv(glState.uMVP, false, new Float32Array(mvp));
      gl.uniform1i(glState.uTex, 0);
      gl.uniform3fv(glState.uAccent, pal.accent);
      gl.uniform3fv(glState.uRim, pal.rim);
      gl.uniform3fv(glState.uAurora, pal.aurora);
      gl.uniform3fv(glState.uSpec, pal.spec);
      gl.uniform1f(glState.uTime, t || 0);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, glState.tex);
      gl.bindBuffer(gl.ARRAY_BUFFER, glState.vbo);
      gl.enableVertexAttribArray(glState.aPos);
      gl.vertexAttribPointer(glState.aPos, 3, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, glState.ubo);
      gl.enableVertexAttribArray(glState.aUv);
      gl.vertexAttribPointer(glState.aUv, 2, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, glState.ibo);
      gl.drawElements(gl.TRIANGLES, glState.count, gl.UNSIGNED_SHORT, 0);
      var dist = 2.55 / zoom;
      var ndcR = (2.35 * 0.92) / dist;
      var R = ndcR * Math.min(w, h) * 0.5;
      return { cx: w * 0.5, cy: h * 0.5, R: R };
    }

    function drawOverlay(sz, geom, pal, t){
      var w = sz.w, h = sz.h;
      ctx.clearRect(0, 0, w, h);
      var cx = geom.cx, cy = geom.cy, R = geom.R;

      var halo = ctx.createRadialGradient(cx, cy, R * 0.86, cx, cy, R * 1.18);
      halo.addColorStop(0, rgba(pal.accent, 0.0));
      halo.addColorStop(0.72, rgba(pal.accent, 0.16));
      halo.addColorStop(1, rgba(pal.accent, 0));
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.18, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.01, 0, Math.PI * 2);
      ctx.clip();

      var front = [];
      for (var i = 0; i < arcPts.length; i++) {
        var ap = project(arcPts[i].lon, arcPts[i].lat, yaw, pitch, R * arcPts[i].lift, cx, cy);
        if (ap.z > 0.02) front.push(ap);
        else if (front.length) { strokeArc(front, pal); front = []; }
      }
      if (front.length) strokeArc(front, pal);

      function pin(lon, lat, color, r, pulse){
        var p = project(lon, lat, yaw, pitch, R, cx, cy);
        if (p.z < 0.04) return;
        if (pulse) {
          var k = 0.5 + 0.5 * Math.sin((t || 0) * 0.006);
          ctx.beginPath();
          ctx.arc(p.x, p.y, r + 5 + k * 5, 0, Math.PI * 2);
          ctx.strokeStyle = color;
          ctx.globalAlpha = 0.35 + 0.35 * (1 - k);
          ctx.lineWidth = 1.6;
          ctx.stroke();
          ctx.globalAlpha = 1;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.shadowColor = color;
        ctx.shadowBlur = 12;
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r * 0.38, 0, Math.PI * 2);
        ctx.fillStyle = "#fff";
        ctx.fill();
      }
      pin(PERU.lon, PERU.lat, "#FFC857", 5.2, true);
      for (var c = 0; c < CITIES.length; c++) {
        var city = CITIES[c];
        var col = city.kind === "lapland" ? "#FFC857" : (city.id === selectedCity.id ? rgba(pal.accent, 1) : "rgba(255,255,255,0.92)");
        pin(city.lon, city.lat, col, city.id === selectedCity.id ? 5.4 : 3.6, city.id === selectedCity.id);
      }
      ctx.restore();

      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.strokeStyle = rgba(pal.rim, 0.9);
      ctx.lineWidth = 2.4;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, cy, R + 3.5, 0, Math.PI * 2);
      ctx.strokeStyle = rgba(pal.accent, 0.28);
      ctx.lineWidth = 6;
      ctx.stroke();

      for (var s = 0; s < flakes.length; s++) {
        var f = flakes[s];
        var x = f.x + Math.sin(f.ph) * f.sw;
        if (f.bokeh) {
          var g = ctx.createRadialGradient(x, f.y, 0, x, f.y, f.r * 2.8);
          g.addColorStop(0, "rgba(255,255,255," + (f.o * 0.85) + ")");
          g.addColorStop(0.55, "rgba(230,246,255," + (f.o * 0.28) + ")");
          g.addColorStop(1, "rgba(255,255,255,0)");
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(x, f.y, f.r * 2.8, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = "rgba(255,255,255," + f.o + ")";
          ctx.beginPath();
          ctx.arc(x, f.y, f.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    function strokeArc(pts, pal){
      if (pts.length < 2) return;
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for (var i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
      ctx.strokeStyle = rgba(pal.accent, 0.28);
      ctx.lineWidth = 7;
      ctx.lineCap = "round";
      ctx.stroke();
      ctx.strokeStyle = "#FFE7B0";
      ctx.lineWidth = 2.1;
      ctx.setLineDash([2, 7]);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    function snowVisible(){
      var rc = cWrap.getBoundingClientRect();
      var vh = window.innerHeight || 800;
      return rc.bottom > -160 && rc.top < vh + 160 && rc.width > 0;
    }

    function snowStep(t){
      snowRaf = 0;
      if (document.hidden || !snowOn || !snowVisible()) return;
      var sz = resizeAll();
      if (!flakes.length) seedSnow(sz.w, sz.h);
      var reduce = prefersReducedMotion();
      var dt = lastSnow ? Math.min(0.05, (t - lastSnow) / 1000) : 0.016;
      lastSnow = t;
      if (!reduce) {
        for (var i = 0; i < flakes.length; i++) {
          var f = flakes[i];
          f.y += f.v * dt;
          f.ph += f.sp * dt;
          if (f.y - f.r * 3 > sz.h) flakes[i] = makeFlake(sz.w, sz.h, false);
        }
      }
      var frames = reduce ? 1 : Math.max(0.5, Math.min(2.5, dt * 60));
      if (!dragging) {
        if (Math.abs(velX) > INERTIA_STOP || Math.abs(velY) > INERTIA_STOP) {
          yaw += velX * frames;
          pitch = Math.max(-72 * DEG, Math.min(75 * DEG, pitch + velY * frames));
          targetYaw = yaw;
          targetPitch = pitch;
          velX *= Math.pow(INERTIA_DECAY, frames);
          velY *= Math.pow(INERTIA_DECAY, frames);
        } else {
          velX = 0; velY = 0;
          yaw += (targetYaw - yaw) * (reduce ? 1 : 0.08 * frames);
          pitch += (targetPitch - pitch) * (reduce ? 1 : 0.08 * frames);
          zoom += (targetZoom - zoom) * (reduce ? 1 : 0.08 * frames);
          if (autoSpin && !reduce) {
            yaw -= AUTO_SPIN * frames;
            targetYaw = yaw;
          }
        }
      }
      if (Math.abs(themeMix - themeTarget) > 0.002) {
        var step = dt / (THEME_MS / 1000);
        themeMix += (themeTarget - themeMix) * Math.min(1, step * 2.4);
        if (Math.abs(themeMix - lastThemePaint) > 0.04 || Math.abs(themeMix - themeTarget) < 0.01) {
          mapCanvas = paintMap(themeMix);
          if (glState) uploadTex(glState, mapCanvas);
          lastThemePaint = themeMix;
        }
      } else {
        themeMix = themeTarget;
      }
      var pal = mixPal(themeMix);
      var geom = glState ? drawGL(sz.w, sz.h, pal, t) : drawFallbackGlobe(sz.w, sz.h, pal);
      drawOverlay(sz, geom, pal, t);
      snowRaf = requestAnimationFrame(snowStep);
    }
    function queueSnow(){
      if (snowRaf || document.hidden || !snowVisible()) return;
      lastSnow = 0;
      snowRaf = requestAnimationFrame(snowStep);
    }

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function(entries){
        snowOn = entries[0].isIntersecting;
        if (snowOn) queueSnow();
      }, { rootMargin: "160px" }).observe(cWrap);
    }
    document.addEventListener("visibilitychange", function(){ if (!document.hidden) queueSnow(); });
    window.addEventListener("scroll", function(){ if (snowVisible()) queueSnow(); }, { passive: true });
    window.addEventListener("resize", function(){
      flakes = [];
      if (snowVisible()) queueSnow();
    }, { passive: true });

    new MutationObserver(renderCopy).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme", "lang"]
    });
    document.addEventListener("click", function(e){
      if (e.target.closest("[data-theme-set]") || e.target.closest("[data-lang]") || e.target.closest("[data-sc-lang-opt]")) {
        setTimeout(renderCopy, 40);
      }
    });

    renderCopy();
    resizeAll();
    snowStep(performance.now ? performance.now() : Date.now());
    queueSnow();
  }

  function init(){
    var targets = document.querySelectorAll("#scv9-globe-mount");
    if (targets.length) targets.forEach(mountGlobe);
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
