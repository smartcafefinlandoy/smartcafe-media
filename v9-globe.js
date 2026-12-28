(function(){
  "use strict";
  if (window.__scv9GlobeInit) return;
  window.__scv9GlobeInit = true;

  var CITIES = [
    { id:"helsinki", name:"Helsinki · Uusimaa", fi:"Helsinki · Uusimaa", kind:"pilot",
      descEn:"Locations — Announcing Soon. Our first Smart Café Barista locations in Finland will be announced soon.",
      descFi:"Sijainnit — Julkaistaan pian. Ensimmäiset Smart Café Barista -sijaintimme Suomessa julkaistaan pian." },
    { id:"espoo", name:"Espoo", fi:"Espoo", kind:"planned",
      descEn:"Planned · Vote for your city (Uusimaa metro expansion).",
      descFi:"Suunnitteilla · Äänestä kaupunkiasi (Uudenmaan laajennus)." },
    { id:"vantaa", name:"Vantaa", fi:"Vantaa", kind:"planned",
      descEn:"Planned · Vote for your city (airport & transit corridor).",
      descFi:"Suunnitteilla · Äänestä kaupunkiasi (lentoasema & liikenne)." },
    { id:"tampere", name:"Tampere", fi:"Tampere", kind:"planned",
      descEn:"Planned · Vote for your city (Pirkanmaa growth hub).",
      descFi:"Suunnitteilla · Äänestä kaupunkiasi (Pirkanmaan keskus)." },
    { id:"turku", name:"Turku", fi:"Turku", kind:"planned",
      descEn:"Planned · Vote for your city (Southwest Finland).",
      descFi:"Suunnitteilla · Äänestä kaupunkiasi (Varsinais-Suomi)." },
    { id:"oulu", name:"Oulu", fi:"Oulu", kind:"planned",
      descEn:"Planned · Vote for your city (Northern Ostrobothnia).",
      descFi:"Suunnitteilla · Äänestä kaupunkiasi (Pohjois-Pohjanmaa)." },
    { id:"rovaniemi", name:"Rovaniemi, Lapland", fi:"Rovaniemi, Lappi", kind:"lapland",
      descEn:"Planned · Vote for your city (Arctic Circle showcase).",
      descFi:"Suunnitteilla · Äänestä kaupunkiasi (Napapiirin elämyspiste)." }
  ];
  var PILL_IDS = ["rovaniemi", "oulu", "tampere", "vantaa", "turku", "espoo", "helsinki"];
  var PRESET_TILT = {
    finland: { rx: 8, ry: 0 },
    nordics: { rx: 5, ry: 0 },
    global:  { rx: -4, ry: 0 }
  };
  var DEG = Math.PI / 180;
  var RAD = 180 / Math.PI;
  var DRAG_GAIN = 0.007;
  var AUTO_SPIN = 0.0032;
  var INERTIA_DECAY = 0.92;
  var INERTIA_STOP = 0.0002;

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
          '<canvas class="scv9-crystal-snow" id="scv9GlobeCanvas" aria-hidden="true"></canvas>' +
          '<div class="scv9-hud-badge" data-g="hud"></div>' +
          '<div class="scv9-crystal-stage" id="scv9CrystalStage">' +
            '<div class="scv9-crystal-tilt" id="scv9CrystalTilt">' +
              '<div class="scv9-crystal-coin" id="scv9CrystalCoin">' +
                '<div class="scv9-crystal-face is-front">' +
                  '<img class="scv9-crystal-art" data-edition="turquoise" src="assets/globe-crystal-turquoise.jpg" alt="Smart Café frosted-crystal globe, Nordic Turquoise edition" width="1024" height="1024" decoding="async">' +
                  '<img class="scv9-crystal-art" data-edition="pink" src="assets/globe-crystal-pink.jpg" alt="Smart Café frosted-crystal globe, Sakura Pink edition" width="1024" height="1024" decoding="async">' +
                  '<div class="scv9-crystal-sheen" id="scv9CrystalSheen" aria-hidden="true"></div>' +
                '</div>' +
                '<div class="scv9-crystal-face is-back" aria-hidden="true">' +
                  '<img class="scv9-crystal-art" data-edition="turquoise" src="assets/globe-crystal-turquoise.jpg" alt="" width="1024" height="1024" decoding="async">' +
                  '<img class="scv9-crystal-art" data-edition="pink" src="assets/globe-crystal-pink.jpg" alt="" width="1024" height="1024" decoding="async">' +
                '</div>' +
                '<i class="scv9-crystal-edge" style="--z:-6px" aria-hidden="true"></i>' +
                '<i class="scv9-crystal-edge" style="--z:-3px" aria-hidden="true"></i>' +
                '<i class="scv9-crystal-edge" style="--z:0px" aria-hidden="true"></i>' +
                '<i class="scv9-crystal-edge" style="--z:3px" aria-hidden="true"></i>' +
                '<i class="scv9-crystal-edge" style="--z:6px" aria-hidden="true"></i>' +
              '</div>' +
            '</div>' +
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
    var tilt = wrap.querySelector("#scv9CrystalTilt");
    var sheen = wrap.querySelector("#scv9CrystalSheen");
    var canvas = wrap.querySelector("#scv9GlobeCanvas");
    var ctx = canvas.getContext("2d");
    var cityList = wrap.querySelector("#scv9CityList");
    var focusName = wrap.querySelector("#scv9FocusName");
    var focusDesc = wrap.querySelector("#scv9FocusDesc");
    var arts = wrap.querySelectorAll(".scv9-crystal-art");

    var selectedCity = CITIES[0];
    var activePreset = "finland";
    var pitch = PRESET_TILT.finland.rx * DEG;
    var yaw = PRESET_TILT.finland.ry * DEG;
    var targetPitch = pitch;
    var sheenX = 50;
    var sheenY = 38;
    var autoSpin = true;
    var dragging = false;
    var lastX = 0, lastY = 0, velX = 0, velY = 0;
    var pulseTimer = 0;
    var flakes = [];
    var snowRaf = 0;
    var lastSnow = 0;
    var snowOn = true;

    function syncEdition(){
      var theme = getTheme();
      wrap.classList.toggle("scv9-turq", theme === "turquoise");
      arts.forEach(function(img){
        img.classList.toggle("is-on", img.getAttribute("data-edition") === theme);
      });
    }

    function applyTilt(){
      var rx = pitch * RAD;
      var ry = yaw * RAD;
      tilt.style.transform = "rotateX(" + rx.toFixed(2) + "deg) rotateY(" + ry.toFixed(2) + "deg)";
      sheenX = 50 + Math.sin(yaw) * 28;
      sheenY = 42 - Math.sin(pitch) * 18;
      sheen.style.background =
        "radial-gradient(circle at " + sheenX.toFixed(1) + "% " + sheenY.toFixed(1) + "%, rgba(255,255,255,0.28), rgba(255,255,255,0.06) 28%, rgba(255,255,255,0) 58%)";
      stage.classList.toggle("is-tilting", dragging || Math.abs(velX) > INERTIA_STOP || Math.abs(Math.cos(yaw)) < 0.92);
    }

    function pulseStage(){
      stage.classList.remove("is-pulse");
      void stage.offsetWidth;
      stage.classList.add("is-pulse");
      clearTimeout(pulseTimer);
      pulseTimer = setTimeout(function(){ stage.classList.remove("is-pulse"); }, 720);
    }

    function renderCopy(){
      var fi = getLang() === "fi";
      syncEdition();
      var copy = {
        kicker: fi ? "SMART CAFÉ · PERUSTA SUOMEEN" : "SMART CAFÉ · FROM PERU TO FINLAND",
        title: fi ? "Perusta Suomeen" : "From Peru to Finland",
        sub: fi
          ? "Yksi matka, yksi kahvi. Ensimmäinen 24/7-pilottimme saapuu Uudellemaalle. 0 avointa toimipistettä vielä — tutki suunniteltuja kaupunkeja 3D-kristallipallolla."
          : "One journey, one coffee. Our first 24/7 pilot is coming soon to Uusimaa, Finland. 0 open locations yet — explore planned rollout cities on our 3D crystal globe.",
        tabFi: fi ? "Suomi & Uusimaa" : "Finland & Uusimaa",
        tabNord: fi ? "Pohjoismaat" : "Nordics",
        tabGlob: fi ? "Globaali visio" : "Global Vision",
        hud: fi ? "PILOTTI: UUSIMAA · 0 AVOINTA PISTETTÄ" : "PILOT: UUSIMAA · 0 OPEN LOCATIONS",
        drag: fi ? "↻ Vedä pyörittääksesi 3D-kristallipalloa" : "↻ Drag to spin 3D crystal globe",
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
        var pr = PRESET_TILT[activePreset] || PRESET_TILT.finland;
        targetPitch = pr.rx * DEG;
        autoSpin = true;
        wrap.querySelectorAll(".scv9-gtab").forEach(function(b){ b.classList.toggle("active", b === tab); });
      }
      var cbtn = e.target.closest("[data-city]");
      if (cbtn) {
        selectedCity = cityById(cbtn.getAttribute("data-city"));
        renderCopy();
        pulseStage();
      }
    });

    /* Pointer drag with inertia — same gains as the previous circular 3D globe */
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
      targetPitch = pitch;
    });
    function endDrag(){
      if (!dragging) return;
      dragging = false;
      autoSpin = !prefersReducedMotion();
    }
    window.addEventListener("pointerup", endDrag);
    window.addEventListener("pointercancel", endDrag);

    function resizeSnow(){
      var rect = cWrap.getBoundingClientRect();
      var dpr = Math.min(2, window.devicePixelRatio || 1);
      var w = Math.max(220, Math.round(rect.width));
      var h = Math.max(220, Math.round(rect.height));
      if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
        canvas.width = w * dpr;
        canvas.height = h * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      return { w: w, h: h };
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
    function drawSnow(w, h){
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < flakes.length; i++) {
        var f = flakes[i];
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
    function snowVisible(){
      var rc = cWrap.getBoundingClientRect();
      var vh = window.innerHeight || 800;
      return rc.bottom > -160 && rc.top < vh + 160 && rc.width > 0;
    }
    function snowStep(t){
      snowRaf = 0;
      if (document.hidden || !snowOn || !snowVisible()) return;
      var sz = resizeSnow();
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
          targetPitch = pitch;
          velX *= Math.pow(INERTIA_DECAY, frames);
          velY *= Math.pow(INERTIA_DECAY, frames);
        } else {
          velX = 0;
          velY = 0;
          if (autoSpin && !reduce) yaw -= AUTO_SPIN * frames;
          var restPitch = ((PRESET_TILT[activePreset] || PRESET_TILT.finland).rx) * DEG;
          pitch += (restPitch - pitch) * (reduce ? 1 : 0.07 * frames);
          targetPitch = restPitch;
        }
      }
      applyTilt();
      drawSnow(sz.w, sz.h);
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
      if (e.target.closest("[data-theme-set]") || e.target.closest("[data-lang]")) {
        setTimeout(renderCopy, 40);
      }
    });

    renderCopy();
    applyTilt();
    resizeSnow();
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
