/* Smart Cafe Finland Oy - Fresh Morning Vibes v3 ambient music toggle (Liquid Glass) */
(function(){
  "use strict";
  if (window.__scAmbientInit) return;
  window.__scAmbientInit = true;

  var SRC = "assets/smart-cafe-ambient.mp3";
  var KEY = "sc-ambient-music";
  var VOL = 0.30;
  var FADE_MS = 400;

  function getPref(){ try { return localStorage.getItem(KEY); } catch(e){ return null; } }
  function setPref(v){ try { localStorage.setItem(KEY, v); } catch(e){} }

  var audio = document.createElement("audio");
  audio.id = "scAmbientAudio";
  audio.loop = true;
  audio.preload = "none";
  audio.setAttribute("playsinline", "");
  audio.setAttribute("aria-hidden", "true");
  audio.volume = 0;

  var wantPlay = getPref() !== "off";   // user intends music (unless they muted before)
  var playing = false;                   // audio element actually running
  var ducked = false;
  var fadeTimer = null;
  var btn = null;

  function targetVol(){ return ducked ? 0 : VOL; }

  function fadeTo(to, done){
    if (fadeTimer) { clearInterval(fadeTimer); fadeTimer = null; }
    var from = audio.volume;
    var start = Date.now();
    fadeTimer = setInterval(function(){
      var t = Math.min(1, (Date.now() - start) / FADE_MS);
      var v = from + (to - from) * t;
      try { audio.volume = Math.max(0, Math.min(1, v)); } catch(e){}
      if (t >= 1) { clearInterval(fadeTimer); fadeTimer = null; if (done) done(); }
    }, 20);
  }

  function updateBtn(){
    if (!btn) return;
    var on = playing && wantPlay;
    btn.setAttribute("aria-pressed", on ? "true" : "false");
    btn.setAttribute("data-state", on ? "on" : "off");
    btn.setAttribute("data-ducked", ducked && on ? "true" : "false");
    var fi = (document.documentElement.getAttribute("lang") || "").toLowerCase().indexOf("fi") === 0 ||
             !!document.querySelector('.sc-root[lang="fi"], .sc-root[data-sc-lang="fi"]');
    var label = on ? (fi ? "Musiikki päällä – napauta mykistääksesi" : "Music on – tap to mute")
                   : (fi ? "Musiikki pois – napauta käynnistääksesi" : "Music off – tap to play");
    btn.setAttribute("aria-label", label);
    btn.setAttribute("title", label);
  }

  function startMusic(){
    wantPlay = true;
    if (!audio.getAttribute("src")) audio.src = SRC;
    var p;
    try { audio.volume = 0; p = audio.play(); } catch(e){ p = null; }
    function ok(){ playing = true; fadeTo(targetVol()); updateBtn(); }
    function fail(){ playing = false; gestureSeen = false; addGesture(); updateBtn(); }
    if (p && p.then) p.then(ok, fail); else ok();
  }

  function stopMusic(savePref){
    wantPlay = false;
    if (savePref) setPref("off");
    fadeTo(0, function(){
      try { audio.pause(); } catch(e){}
      playing = false;
      updateBtn();
    });
    updateBtn();
  }

  /* ---------- Liquid Glass toggle ---------- */
  var ICON =
    '<svg class="sc-amb-ic" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">' +
      '<path class="sc-amb-note" d="M9 17.5V6.2c0-.5.3-.9.8-1l8-1.7c.6-.1 1.2.3 1.2 1V15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<circle class="sc-amb-note" cx="6.8" cy="17.6" r="2.3" fill="none" stroke="currentColor" stroke-width="1.8"/>' +
      '<circle class="sc-amb-note" cx="16.8" cy="15.1" r="2.3" fill="none" stroke="currentColor" stroke-width="1.8"/>' +
      '<path class="sc-amb-slash" d="M4 4l16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>' +
    '</svg>' +
    '<span class="sc-amb-eq" aria-hidden="true"><i></i><i></i><i></i></span>';

  var CSS =
    '.sc-amb-btn{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:4px;flex:0 0 auto;' +
    'width:36px;height:36px;min-width:36px;padding:0;border-radius:999px;cursor:pointer;color:rgba(255,255,255,.92);' +
    'background:linear-gradient(145deg,rgba(255,255,255,.16),rgba(255,255,255,.06));border:1px solid rgba(255,255,255,.22);' +
    '-webkit-backdrop-filter:blur(18px) saturate(1.5);backdrop-filter:blur(18px) saturate(1.5);' +
    'box-shadow:inset 0 1px 0 rgba(255,255,255,.28),0 4px 14px rgba(0,0,0,.18);-webkit-tap-highlight-color:transparent;' +
    'transition:transform .18s ease,box-shadow .25s ease,background .25s ease,border-color .25s ease;touch-action:manipulation}' +
    '.sc-amb-btn:active{transform:scale(.94)}' +
    '.sc-amb-btn:focus-visible{outline:2px solid #00C9D2;outline-offset:2px}' +
    '.sc-amb-btn .sc-amb-ic{display:block}' +
    '.sc-amb-btn .sc-amb-slash{opacity:1;transition:opacity .2s}' +
    '.sc-amb-btn[data-state="on"] .sc-amb-slash{opacity:0}' +
    '.sc-amb-btn[data-state="off"]{color:rgba(255,255,255,.7)}' +
    '.sc-amb-btn[data-state="on"]{border-color:rgba(0,201,210,.55);box-shadow:inset 0 1px 0 rgba(255,255,255,.3),0 0 14px rgba(0,201,210,.35),0 0 22px rgba(244,164,196,.22)}' +
    '.sc-amb-eq{display:none;align-items:flex-end;gap:1.5px;height:10px}' +
    '.sc-amb-eq i{display:block;width:2px;border-radius:1px;background:currentColor;height:40%}' +
    '.sc-amb-btn.sc-amb-wide[data-state="on"]{width:auto;padding:0 9px 0 8px}' +
    '.sc-amb-btn.sc-amb-wide[data-state="on"] .sc-amb-eq{display:inline-flex}' +
    '.sc-amb-btn[data-state="on"] .sc-amb-eq i{animation:scAmbEq 1.1s ease-in-out infinite}' +
    '.sc-amb-btn[data-state="on"] .sc-amb-eq i:nth-child(2){animation-delay:.25s}.sc-amb-btn[data-state="on"] .sc-amb-eq i:nth-child(3){animation-delay:.5s}' +
    '.sc-amb-btn[data-ducked="true"] .sc-amb-eq i{animation-play-state:paused;opacity:.5}' +
    '@keyframes scAmbEq{0%,100%{height:30%}50%{height:100%}}' +
    '.sc-amb-btn[data-surface="light"]{color:#1f2937;background:linear-gradient(145deg,rgba(255,255,255,.85),rgba(255,255,255,.55));border-color:rgba(15,23,42,.12);' +
    'box-shadow:inset 0 1px 0 rgba(255,255,255,.9),0 3px 10px rgba(15,23,42,.08)}' +
    '.sc-amb-btn[data-surface="light"][data-state="off"]{color:rgba(31,41,55,.62)}' +
    '.sc-amb-btn[data-surface="light"][data-state="on"]{border-color:rgba(0,201,210,.7);box-shadow:inset 0 1px 0 rgba(255,255,255,.9),0 0 12px rgba(0,201,210,.35)}' +
    '@media (prefers-reduced-motion:reduce){.sc-amb-btn[data-state="on"] .sc-amb-eq i{animation:none;height:60%}}' +
    /* GitHub Pages / preview header: sits just left of FI/EN */
    '.header-tools .sc-amb-btn{margin-right:2px}' +
    '@media (max-width:759px){.header-tools .sc-amb-btn{width:34px;height:34px;min-width:34px}}' +
    /* Zoner header bar */
    '.sc-bar .sc-amb-btn{width:34px;height:34px;min-width:34px}' +
    '.sc-bar .sc-amb-btn[data-pos="corner"]{position:absolute;right:10px;top:8px;z-index:3}';

  /* Zoner: top-right corner of the bar when the logo row sits above the controls (phones);
     otherwise inline at the end of the controls row (after Ask Lumi). */
  function placeZoner(bar){
    if (!btn) return;
    var cs = window.getComputedStyle(bar);
    if (cs.position === "static") bar.style.position = "relative";
    var left = bar.querySelector(".sc-bar-l");
    var right = bar.querySelector(".sc-bar-r");
    var stacked = false;
    if (left && right) {
      var lr = left.getBoundingClientRect(), rr = right.getBoundingClientRect();
      stacked = lr.bottom <= rr.top + 2;
    }
    if (stacked || !right) {
      if (btn.parentNode !== bar) bar.appendChild(btn);
      btn.setAttribute("data-pos", "corner");
    } else {
      if (btn.parentNode !== right || right.lastElementChild !== btn) right.appendChild(btn);
      btn.setAttribute("data-pos", "inline");
    }
  }

  function injectCss(){
    if (document.getElementById("scAmbientCss")) return;
    var s = document.createElement("style");
    s.id = "scAmbientCss";
    s.textContent = CSS;
    (document.head || document.documentElement).appendChild(s);
  }

  function makeBtn(){
    var b = document.createElement("button");
    b.type = "button";
    b.id = "scAmbientToggle";
    b.className = "sc-amb-btn";
    b.innerHTML = ICON;
    b.addEventListener("click", function(ev){
      ev.preventDefault();
      ev.stopPropagation();
      gestureSeen = true;
      if (playing && wantPlay) { stopMusic(true); }
      else { setPref("on"); startMusic(); }
    });
    return b;
  }

  function place(){
    if (btn && btn.isConnected) return true;
    var host = null, mode = "";
    var tools = document.querySelector(".site-header .header-tools");
    var bar = document.querySelector(".sc-bar");
    if (tools) { host = tools; mode = "preview"; }
    else if (bar) { host = bar; mode = "zoner"; }
    if (!host) return false;
    if (!btn) btn = makeBtn();
    if (mode === "preview") {
      var seg = tools.querySelector(".seg");
      if (seg) tools.insertBefore(btn, seg); else tools.insertBefore(btn, tools.firstChild);
    } else {
      var cs = window.getComputedStyle(bar);
      if (cs.position === "static") bar.style.position = "relative";
      placeZoner(bar);
    }
    updateBtn();
    updateSurface();
    return true;
  }

  function bgLum(el){
    var n = el;
    while (n && n.nodeType === 1) {
      var c = window.getComputedStyle(n).backgroundColor || "";
      var m = c.match(/rgba?\(([^)]+)\)/);
      if (m) {
        var p = m[1].split(",").map(parseFloat);
        var a = p.length > 3 ? p[3] : 1;
        if (a > 0.5) return (0.2126 * p[0] + 0.7152 * p[1] + 0.0722 * p[2]) / 255;
      }
      n = n.parentNode;
    }
    var bc = window.getComputedStyle(document.body).backgroundColor || "";
    return /rgba\(0, 0, 0, 0\)/.test(bc) ? 1 : 0;
  }
  function updateSurface(){
    if (!btn || !btn.isConnected) return;
    var host = btn.closest(".sc-bar, .site-header") || btn.parentNode;
    btn.setAttribute("data-surface", bgLum(host) > 0.6 ? "light" : "dark");
  }

  /* ---------- First-gesture auto start (iOS Safari friendly) ---------- */
  var gestureSeen = false;
  function onGesture(ev){
    if (gestureSeen) return;
    if (btn && ev.target && btn.contains(ev.target)) return; // toggle handles itself
    gestureSeen = true;
    removeGesture();
    if (getPref() === "off") return;
    if (!playing) startMusic();
  }
  var GEV = ["pointerup", "touchend", "click", "keydown"];
  function addGesture(){ GEV.forEach(function(t){ document.addEventListener(t, onGesture, true); }); }
  function removeGesture(){ GEV.forEach(function(t){ document.removeEventListener(t, onGesture, true); }); }

  /* ---------- Duck / pause while Lumi speaks ---------- */
  var voiceAudios = [];
  var utterActive = [];

  function lumiSpeaking(){
    if (utterActive.length) return true;
    try { if (window.speechSynthesis && window.speechSynthesis.speaking && !window.speechSynthesis.paused) return true; } catch(e){}
    for (var i = 0; i < voiceAudios.length; i++) { var a = voiceAudios[i]; if (!a.paused && !a.ended) return true; }
    if (document.querySelector('.scv9-lumi-corner[data-speaking="true"], [data-speaking="true"].scv9-lumi-corner')) return true;
    return false;
  }
  var resumeTimer = null;
  function syncDuck(){
    var s = lumiSpeaking();
    if (s) {
      if (resumeTimer) { clearTimeout(resumeTimer); resumeTimer = null; }
      if (!ducked) {
        ducked = true;
        if (playing) fadeTo(0, function(){ if (ducked) { try { audio.pause(); } catch(e){} } });
        updateBtn();
      }
    } else if (ducked) {
      if (resumeTimer) clearTimeout(resumeTimer);
      resumeTimer = setTimeout(function(){
        resumeTimer = null;
        if (lumiSpeaking()) return;
        ducked = false;
        if (wantPlay && playing) {
          var p; try { p = audio.play(); } catch(e){}
          if (p && p.then) p.then(function(){ fadeTo(VOL); }, function(){ playing = false; updateBtn(); });
          else fadeTo(VOL);
        }
        updateBtn();
      }, 350);
    }
  }

  function hookMedia(){
    var proto = window.HTMLMediaElement && HTMLMediaElement.prototype;
    if (!proto || proto.__scAmbHooked) return;
    proto.__scAmbHooked = true;
    var origPlay = proto.play;
    proto.play = function(){
      var el = this;
      try {
        if (el !== audio && el.tagName === "AUDIO") {
          if (voiceAudios.indexOf(el) < 0) {
            voiceAudios.push(el);
            ["ended", "pause", "error"].forEach(function(t){ el.addEventListener(t, function(){ setTimeout(syncDuck, 30); }); });
          }
          setTimeout(syncDuck, 0);
        }
      } catch(e){}
      return origPlay.apply(this, arguments);
    };
  }

  function hookSpeech(){
    var ss = window.speechSynthesis;
    if (!ss || ss.__scAmbHooked) return;
    ss.__scAmbHooked = true;
    var origSpeak = ss.speak;
    ss.speak = function(u){
      try {
        if (u && utterActive.indexOf(u) < 0) {
          utterActive.push(u);
          var fin = function(){ var i = utterActive.indexOf(u); if (i >= 0) utterActive.splice(i, 1); setTimeout(syncDuck, 30); };
          u.addEventListener("end", fin);
          u.addEventListener("error", fin);
          setTimeout(syncDuck, 0);
        }
      } catch(e){}
      return origSpeak.apply(this, arguments);
    };
    var origCancel = ss.cancel;
    ss.cancel = function(){
      var r = origCancel.apply(this, arguments);
      utterActive.length = 0;
      setTimeout(syncDuck, 60);
      return r;
    };
  }

  function boot(){
    injectCss();
    if (!audio.isConnected) (document.body || document.documentElement).appendChild(audio);
    hookMedia();
    hookSpeech();
    place();
    addGesture();
    // Keep the button mounted if the host re-renders, follow language changes, and catch speaking-state flips.
    var mo = new MutationObserver(function(){
      if (!btn || !btn.isConnected) place();
      else { var zb = btn.closest(".sc-bar"); if (zb) placeZoner(zb); }
      syncDuck();
    });
    mo.observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ["data-speaking", "lang", "data-theme", "data-sc-theme", "class"] });
    setInterval(syncDuck, 700);
    window.addEventListener("resize", function(){ var zb = btn && btn.closest(".sc-bar"); if (zb) placeZoner(zb); });
    setInterval(updateSurface, 1000);
    updateBtn();
  }

  window.SCAmbientMusic = {
    play: function(){ setPref("on"); startMusic(); },
    pause: function(){ stopMusic(true); },
    isPlaying: function(){ return playing && wantPlay && !audio.paused; },
    isDucked: function(){ return ducked; },
    audio: audio
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
