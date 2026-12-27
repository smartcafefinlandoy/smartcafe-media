/* Smart Cafe Interactive Lumi Cursor & Touch-Tracking Sprite Engine (PR #61)
 * Pure vanilla JS, zero dependencies, 60fps rAF, CSP-safe.
 * Frames: 0..20 (Left -> Center[10] -> Right), 21..24 (Look Up), 25..26 (Single-Eye Wink).
 */
(function () {
  "use strict";
  if (window.__scLumiTrackInit) return;
  window.__scLumiTrackInit = true;

  var TOTAL_FRAMES = 27;
  var CENTER_FRAME = 10;
  var MAX_H_FRAME = 20;
  var UP_START = 21;
  var UP_COUNT = 4;
  var WINK_HALF = 25;
  var WINK_FULL = 26;
  var IDLE_RETURN_MS = 1300;
  var SPRITE_VER = "20261227p61";

  var SPRITE_URLS = {
    pink: "assets/lumi/lumi-track-pink-sprite.webp?v=" + SPRITE_VER,
    turq: "assets/lumi/lumi-track-turq-sprite.webp?v=" + SPRITE_VER
  };

  var reducedMotion = false;
  try {
    var mq = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq) {
      reducedMotion = !!mq.matches;
      if (mq.addEventListener) {
        mq.addEventListener("change", function (e) { reducedMotion = !!e.matches; });
      }
    }
  } catch (e) {}

  var instances = [];
  var pointer = { active: false, x: 0, y: 0, time: 0, source: "none" };
  var lastScrollTime = 0;
  var lastScrollY = window.scrollY || 0;
  var scrollDrift = 0;
  var rafId = 0;
  var lastTick = 0;

  function clamp(v, lo, hi) {
    return v < lo ? lo : v > hi ? hi : v;
  }

  function currentThemeVariant() {
    var th = (document.documentElement.getAttribute("data-theme") || "pink").toLowerCase();
    return th === "turquoise" ? "turq" : "pink";
  }

  function applyFrame(inst, frameIdx, stateLabel) {
    var f = clamp(Math.round(frameIdx), 0, TOTAL_FRAMES - 1);
    if (inst.displayedFrame !== f) {
      inst.displayedFrame = f;
      inst.strip.style.setProperty("--lumi-frame", String(f));
      inst.el.setAttribute("data-lumi-frame", String(f));
    }
    if (stateLabel && inst.stateLabel !== stateLabel) {
      inst.stateLabel = stateLabel;
      inst.el.setAttribute("data-lumi-state", stateLabel);
    }
  }

  function scheduleNextWink(inst, now, extraDelay) {
    inst.nextWinkAt = now + 3500 + Math.random() * 2000 + (extraDelay || 0);
  }

  function cancelWink(inst) {
    inst.winkPhase = 0;
    inst.winkStepAt = 0;
  }

  function createInstance(el, variant, isCorner) {
    if (!el || el.__scLumiTrackBound) return null;
    el.__scLumiTrackBound = true;

    var v = variant === "turq" || variant === "turquoise" ? "turq" : "pink";
    el.setAttribute("data-lumi-variant", v);
    el.setAttribute("data-lumi-frame", String(CENTER_FRAME));
    el.setAttribute("data-lumi-state", "center");

    var viewport = el.querySelector(".sc-lumi-track-viewport");
    if (!viewport) {
      viewport = document.createElement("span");
      viewport.className = "sc-lumi-track-viewport";
      el.appendChild(viewport);
    }

    var strip = viewport.querySelector(".sc-lumi-track-strip");
    if (!strip) {
      strip = document.createElement("img");
      strip.className = "sc-lumi-track-strip";
      strip.alt = "Lumi";
      strip.width = 5670;
      strip.height = 308;
      strip.decoding = "async";
      strip.draggable = false;
      strip.src = SPRITE_URLS[v];
      viewport.appendChild(strip);
    }
    strip.style.setProperty("--lumi-frame", String(CENTER_FRAME));

    var now = performance.now();
    var inst = {
      el: el,
      strip: strip,
      variant: v,
      isCorner: !!isCorner,
      currentH: CENTER_FRAME,
      targetH: CENTER_FRAME,
      currentUp: 0,
      targetUp: 0,
      displayedFrame: CENTER_FRAME,
      stateLabel: "center",
      winkPhase: 0,
      winkStepAt: 0,
      nextWinkAt: 0
    };
    scheduleNextWink(inst, now, instances.length * 1100);
    instances.push(inst);
    return inst;
  }

  function setInstanceVariant(inst, v) {
    var nv = v === "turq" || v === "turquoise" ? "turq" : "pink";
    if (inst.variant === nv) return;
    inst.variant = nv;
    inst.el.setAttribute("data-lumi-variant", nv);
    inst.strip.src = SPRITE_URLS[nv];
  }

  function mountCornerLauncher() {
    var corner = document.getElementById("scv9LumiCorner");
    if (!corner) return;
    var body = corner.querySelector(".scv9-lumi-body");
    if (!body || body.querySelector(".sc-lumi-track--corner")) return;

    var wrap = document.createElement("span");
    wrap.className = "sc-lumi-track sc-lumi-track--corner";
    wrap.setAttribute("aria-hidden", "true");
    body.classList.add("sc-lumi-track-mounted");
    body.appendChild(wrap);
    createInstance(wrap, currentThemeVariant(), true);
  }

  function scanAndMount() {
    var nodes = document.querySelectorAll(".sc-lumi-track[data-lumi-variant]");
    for (var i = 0; i < nodes.length; i++) {
      var n = nodes[i];
      if (!n.__scLumiTrackBound) {
        createInstance(n, n.getAttribute("data-lumi-variant"), n.classList.contains("sc-lumi-track--corner"));
      }
    }
    mountCornerLauncher();
  }

  function syncTheme() {
    var v = currentThemeVariant();
    for (var i = 0; i < instances.length; i++) {
      if (instances[i].isCorner) {
        setInstanceVariant(instances[i], v);
      }
    }
  }

  function onPointer(x, y, source) {
    pointer.active = true;
    pointer.x = x;
    pointer.y = y;
    pointer.time = performance.now();
    pointer.source = source;
  }

  window.addEventListener("pointermove", function (e) {
    if (e && typeof e.clientX === "number") {
      onPointer(e.clientX, e.clientY, e.pointerType || "mouse");
    }
  }, { passive: true });

  window.addEventListener("mousemove", function (e) {
    if (e && typeof e.clientX === "number") {
      onPointer(e.clientX, e.clientY, "mouse");
    }
  }, { passive: true });

  window.addEventListener("touchstart", function (e) {
    if (e && e.touches && e.touches.length) {
      onPointer(e.touches[0].clientX, e.touches[0].clientY, "touch");
    }
  }, { passive: true });

  window.addEventListener("touchmove", function (e) {
    if (e && e.touches && e.touches.length) {
      onPointer(e.touches[0].clientX, e.touches[0].clientY, "touch");
    }
  }, { passive: true });

  window.addEventListener("scroll", function () {
    var sy = window.scrollY || 0;
    var delta = sy - lastScrollY;
    lastScrollY = sy;
    lastScrollTime = performance.now();
    scrollDrift = clamp(scrollDrift * 0.7 + delta * 0.04, -1, 1);
  }, { passive: true });

  function resetPointerToCenter() {
    pointer.active = false;
    pointer.time = 0;
  }

  document.addEventListener("mouseleave", resetPointerToCenter);
  window.addEventListener("blur", resetPointerToCenter);

  function tick(now) {
    rafId = window.requestAnimationFrame(tick);
    var dt = lastTick ? clamp((now - lastTick) / 1000, 0.001, 0.08) : 0.016;
    lastTick = now;

    if (reducedMotion) {
      for (var r = 0; r < instances.length; r++) {
        applyFrame(instances[r], CENTER_FRAME, "reduced");
      }
      return;
    }

    var vw = window.innerWidth || 1024;
    var vh = window.innerHeight || 768;
    var pointerFresh = pointer.active && (now - pointer.time) <= IDLE_RETURN_MS;
    var scrollFresh = !pointerFresh && (now - lastScrollTime) <= 950;
    scrollDrift *= 0.92;

    for (var i = 0; i < instances.length; i++) {
      var inst = instances[i];
      if (!inst.el.isConnected) continue;
      if (inst.el.offsetWidth === 0 || inst.el.offsetHeight === 0) continue;

      var rect = inst.el.getBoundingClientRect();
      // Skip offscreen elements
      if (rect.bottom < -60 || rect.top > vh + 60) continue;

      var cx = rect.left + rect.width * 0.5;
      var cy = rect.top + rect.height * 0.36;

      if (pointerFresh) {
        cancelWink(inst);
        var dx = pointer.x - cx;
        var dy = pointer.y - cy;
        var hSpan = Math.min(280, Math.max(130, vw * 0.24));
        var nx = clamp(dx / hSpan, -1, 1);

        if (dy < -40 && Math.abs(nx) < 0.42) {
          var upSpan = Math.max(160, vh * 0.34);
          var upNorm = clamp((-dy - 40) / upSpan, 0.25, 1);
          inst.targetH = CENTER_FRAME;
          inst.targetUp = upNorm * UP_COUNT;
        } else {
          inst.targetH = CENTER_FRAME + nx * 10;
          inst.targetUp = 0;
        }
      } else if (scrollFresh) {
        cancelWink(inst);
        // Subtle mobile/desktop scroll gaze: when Lumi sits low in viewport, look slightly up; otherwise gentle drift
        var relY = (cy - vh * 0.5) / (vh * 0.5);
        if (relY > 0.28) {
          inst.targetH = CENTER_FRAME;
          inst.targetUp = clamp((relY - 0.28) * 3.8, 0.3, 3.2);
        } else {
          inst.targetUp = 0;
          inst.targetH = clamp(CENTER_FRAME + scrollDrift * 4.5, 4, 16);
        }
      } else {
        // Smooth return to center
        inst.targetH = CENTER_FRAME;
        inst.targetUp = 0;
      }

      // Frame-rate independent eased lerp (silky on 120Hz ProMotion, 60Hz desktop & low-fps)
      var ease = 1 - Math.exp(-dt * (pointerFresh ? 14 : 9));
      inst.currentH += (inst.targetH - inst.currentH) * ease;
      inst.currentUp += (inst.targetUp - inst.currentUp) * ease;

      if (Math.abs(inst.currentH - inst.targetH) < 0.03) inst.currentH = inst.targetH;
      if (Math.abs(inst.currentUp - inst.targetUp) < 0.03) inst.currentUp = inst.targetUp;

      // Idle single-eye wink ONLY while resting cleanly at center and idle
      var atCenterIdle = !pointerFresh && !scrollFresh &&
        Math.abs(inst.currentH - CENTER_FRAME) < 0.15 &&
        inst.currentUp < 0.1;

      if (atCenterIdle) {
        if (inst.winkPhase === 0 && now >= inst.nextWinkAt) {
          inst.winkPhase = 1; // Half wink
          inst.winkStepAt = now + 55;
        } else if (inst.winkPhase === 1 && now >= inst.winkStepAt) {
          inst.winkPhase = 2; // Full wink
          inst.winkStepAt = now + 95;
        } else if (inst.winkPhase === 2 && now >= inst.winkStepAt) {
          inst.winkPhase = 3; // Half wink open
          inst.winkStepAt = now + 50;
        } else if (inst.winkPhase === 3 && now >= inst.winkStepAt) {
          inst.winkPhase = 0;
          scheduleNextWink(inst, now, 0);
        }
      } else {
        cancelWink(inst);
        scheduleNextWink(inst, now, i * 1100);
      }

      // Resolve final discrete frame index
      if (inst.winkPhase === 1 || inst.winkPhase === 3) {
        applyFrame(inst, WINK_HALF, "wink");
      } else if (inst.winkPhase === 2) {
        applyFrame(inst, WINK_FULL, "wink");
      } else if (inst.currentUp >= 0.45) {
        var upIdx = UP_START + clamp(Math.round(inst.currentUp) - 1, 0, UP_COUNT - 1);
        applyFrame(inst, upIdx, "up");
      } else {
        var hIdx = clamp(Math.round(inst.currentH), 0, MAX_H_FRAME);
        var st = hIdx < 9 ? "left" : hIdx > 11 ? "right" : "center";
        applyFrame(inst, hIdx, st);
      }
    }
  }

  function start() {
    scanAndMount();
    syncTheme();

    // Observe theme changes on <html>
    try {
      new MutationObserver(syncTheme).observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["data-theme"]
      });
    } catch (e) {}

    // Observe late DOM mounts (e.g. showcase.js or v9-lumi.js)
    try {
      new MutationObserver(function () {
        scanAndMount();
      }).observe(document.body, { childList: true, subtree: true });
    } catch (e) {}

    if (!rafId) rafId = window.requestAnimationFrame(tick);
  }

  // Expose lightweight helper for diagnostics & QA
  window.SmartCafeLumiTrack = {
    version: SPRITE_VER,
    getInstances: function () {
      return instances.map(function (it) {
        return {
          variant: it.variant,
          isCorner: it.isCorner,
          frame: it.displayedFrame,
          state: it.stateLabel,
          visible: it.el.offsetWidth > 0 && it.el.offsetHeight > 0
        };
      });
    },
    triggerWink: function (index) {
      var now = performance.now();
      var targets = typeof index === "number" ? [instances[index]] : instances;
      for (var i = 0; i < targets.length; i++) {
        var it = targets[i];
        if (!it) continue;
        pointer.active = false;
        it.currentH = CENTER_FRAME;
        it.targetH = CENTER_FRAME;
        it.currentUp = 0;
        it.targetUp = 0;
        it.winkPhase = 2;
        it.winkStepAt = now + 400;
        applyFrame(it, WINK_FULL, "wink");
      }
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
