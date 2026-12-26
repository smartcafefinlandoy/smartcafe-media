/* SCTL-63 (2026-12-26): Still grounded editorial cup stage — flavour tabs only, zero motion, no video, no canvas loop */
(function () {
  "use strict";
  var root = document.getElementById("sensory-pour");
  if (!root) return;
  var tabs = Array.prototype.slice.call(root.querySelectorAll(".sp-mode"));
  var cups = { hot: root.querySelector(".sp-cup-hot"), iced: root.querySelector(".sp-cup-iced") };
  var descTitle = root.querySelector(".sp-desc strong");
  var descText = root.querySelector(".sp-desc span");

  var MODES = {
    espresso: { cup: "hot", img: "app/assets/cups/hot-latte.png",
      en: ["Velvet Espresso", "A full-bodied espresso with a smooth crema, served still in our grounded matte-white Smart Café paper cup."],
      fi: ["Samettinen espresso", "Täyteläinen espresso ja pehmeä crema, tarjoiltuna paikallaan tukevassa mattavalkoisessa Smart Café -kartonkikupissa."] },
    matcha: { cup: "hot", img: "app/assets/cups/hot-matcha.png",
      en: ["Creamy Matcha", "Ceremonial jade matcha with silky oat milk, served still in our grounded matte-white Smart Café paper cup."],
      fi: ["Kermainen matcha", "Seremoniallinen jadenvärinen matcha ja silkkisen pehmeä kauramaito, tarjoiltuna paikallaan tukevassa mattavalkoisessa Smart Café -kartonkikupissa."] },
    sakura: { cup: "iced", img: "app/assets/cups/hot-latte.png",
      en: ["Sakura Berry Iced Latte", "Chilled sakura-pink layers with espresso, milk and ice, served still in our grounded Smart Café clear plastic cup."],
      fi: ["Sakura-marjajäälatte", "Viileät sakuranpunaiset kerrokset, espresso, maito ja jäät, tarjoiltuna paikallaan tukevassa kirkkaassa Smart Café -muovikupissa."] }
  };
  var current = "espresso";
  var lang = function () { return (document.documentElement.lang || "en").toLowerCase().indexOf("fi") === 0 ? "fi" : "en"; };

  function renderText() {
    var t = MODES[current][lang()];
    if (descTitle) descTitle.textContent = t[0];
    if (descText) descText.textContent = t[1];
  }
  function setMode(id, focus) {
    if (!MODES[id]) return;
    current = id;
    root.setAttribute("data-sp-mode", id);
    tabs.forEach(function (b) { var on = b.getAttribute("data-sp-mode") === id; b.setAttribute("aria-selected", on ? "true" : "false"); b.tabIndex = on ? 0 : -1; if (on && focus) b.focus(); });
    var active = MODES[id].cup;
    if (cups.hot) cups.hot.classList.toggle("is-active", active === "hot");
    if (cups.iced) cups.iced.classList.toggle("is-active", active === "iced");
    if (cups.hot) { var im = cups.hot.querySelector("img"); if (im && im.getAttribute("src") !== MODES[id].img) im.src = MODES[id].img; }
    renderText();
  }
  tabs.forEach(function (b, i) {
    b.addEventListener("click", function () { setMode(b.getAttribute("data-sp-mode")); });
    b.addEventListener("keydown", function (e) {
      var d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
      if (!d) return; e.preventDefault();
      var n = tabs[(i + d + tabs.length) % tabs.length]; setMode(n.getAttribute("data-sp-mode"), true);
    });
  });

  window.addEventListener("sc:langchange", renderText);
  new MutationObserver(renderText).observe(document.documentElement, { attributes: true, attributeFilter: ["lang", "data-theme"] });
  setMode("espresso");
  root.setAttribute("data-sp-ready", "1");
})();
