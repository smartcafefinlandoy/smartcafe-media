/* SCTL-63 (2026-12-26): hide drifting Sakura petals while any drink cup is on screen */
(function () {
  "use strict";
  var SEL = "#scv-cups .cup, #sensory-pour .sp-cup, #sensory-pour .sp-still-cup, .scx-card .cup, .hero-showcase .cup-stage, .cup-3d-stage, .brew-visual, img[src*='assets/lower/d-'], img[src*='assets/cups/'], img[src*='assets/verse/cup-']";
  var visible = new Set();
  function update() { document.body.classList.toggle("sc-drinks-inview", visible.size > 0); }
  function start() {
    var els = Array.prototype.slice.call(document.querySelectorAll(SEL));
    if (!("IntersectionObserver" in window)) { if (els.length) { visible.add(document.body); update(); } return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) visible.add(en.target); else visible.delete(en.target); });
      update();
    }, { threshold: 0.01 });
    els.forEach(function (e) { io.observe(e); });
    if (window.MutationObserver) {
      new MutationObserver(function () {
        document.querySelectorAll(SEL).forEach(function (e) { if (els.indexOf(e) === -1) { els.push(e); io.observe(e); } });
      }).observe(document.body, { childList: true, subtree: true });
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start, { once: true }); else start();
})();
