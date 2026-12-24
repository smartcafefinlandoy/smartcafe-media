/*!
 * Smart Café — Liquid Glass Design System · motion.js
 * - Native CSS scroll-driven animations are used when supported (animation-timeline: view()).
 * - Otherwise (e.g. iPhone Safari) a tiny IntersectionObserver + requestAnimationFrame fallback drives the same presets.
 * - prefers-reduced-motion: reduce → everything shown statically.
 * - Never pins, never blocks scrolling, transform/opacity only.
 */
(function (global) {
  "use strict";
  var docEl = document.documentElement;
  var reduce = global.matchMedia && global.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var native = !!(global.CSS && CSS.supports && CSS.supports("animation-timeline: view()"));
  var mode = reduce ? "reduced-motion" : native ? "native-scroll-timeline" : "fallback-io-raf";

  function indexStaggers(root) {
    root.querySelectorAll(".sc-stagger").forEach(function (g) {
      Array.prototype.forEach.call(g.children, function (c, i) { c.style.setProperty("--sc-i", i); });
    });
  }

  function showAll() {
    document.querySelectorAll(".sc-reveal, .sc-reveal-scale, .sc-stagger").forEach(function (el) { el.classList.add("is-visible"); });
  }

  function progressBarFallback() {
    var bars = document.querySelectorAll(".sc-progress-bar");
    if (!bars.length) return;
    var ticking = false;
    function update() {
      ticking = false;
      var max = docEl.scrollHeight - global.innerHeight;
      var p = max > 0 ? Math.min(1, Math.max(0, (global.scrollY || global.pageYOffset) / max)) : 0;
      bars.forEach(function (b) { b.style.setProperty("--sc-scroll", p.toFixed(4)); });
    }
    global.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    global.addEventListener("resize", update);
    update();
  }

  function fallback() {
    docEl.classList.add("sc-motion-fallback");
    var targets = document.querySelectorAll(".sc-reveal, .sc-reveal-scale, .sc-stagger");
    if ("IntersectionObserver" in global) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); } });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
      targets.forEach(function (el) { io.observe(el); });
      // Safety: anything already scrolled past or never intersecting becomes visible after load settles
      setTimeout(function () {
        targets.forEach(function (el) { var r = el.getBoundingClientRect(); if (r.top < global.innerHeight) el.classList.add("is-visible"); });
      }, 1200);
    } else showAll();

    var movers = Array.prototype.slice.call(document.querySelectorAll(".sc-parallax, .sc-glass-depth"));
    if (movers.length) {
      var active = new Set(), ticking = false;
      if ("IntersectionObserver" in global) {
        var mio = new IntersectionObserver(function (entries) {
          entries.forEach(function (en) { if (en.isIntersecting) active.add(en.target); else active.delete(en.target); });
          schedule();
        }, { rootMargin: "10% 0px" });
        movers.forEach(function (m) { mio.observe(m); });
      } else movers.forEach(function (m) { active.add(m); });
      function frame() {
        ticking = false;
        var vh = global.innerHeight;
        active.forEach(function (el) {
          var r = el.getBoundingClientRect();
          var centre = r.top + r.height / 2;
          var p = (vh / 2 - centre) / ((vh + r.height) / 2); // -1 entering bottom … +1 leaving top
          p = Math.max(-1, Math.min(1, p));
          if (el.classList.contains("sc-parallax")) el.style.setProperty("--sc-p", p.toFixed(4));
          if (el.classList.contains("sc-glass-depth")) el.style.setProperty("--sc-depth", Math.min(1, Math.max(0, (Math.abs(p) - 0.4) / 0.6)).toFixed(4));
        });
      }
      function schedule() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }
      global.addEventListener("scroll", schedule, { passive: true });
      global.addEventListener("resize", schedule);
      schedule();
    }
  }

  function init() {
    indexStaggers(document);
    docEl.dataset.scMotion = mode;
    if (reduce) { showAll(); return; }
    if (!native) fallback();
    if (!native || true) progressBarFallback(); // cheap; native path overrides via CSS animation anyway
  }

  global.SCMotion = { mode: mode, native: native, init: init };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})(window);
