/* Smart Café — SEO/AEO guide pages: Turquoise/Pink theme toggle (shared with the main site keys).
   Language versions are separate URLs linked by the EN | FI switcher, so no text is swapped by script.
   DOM text is never rewritten by script. No inline handlers. */
(function () {
  "use strict";
  var root = document.documentElement;
  var THEMES = ["turquoise", "pink"];

  function read(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }
  function save(key, value) { try { localStorage.setItem(key, value); } catch (e) { /* storage unavailable */ } }

  function setTheme(theme, persist) {
    if (THEMES.indexOf(theme) === -1) theme = "pink";
    root.setAttribute("data-theme", theme);
    var btns = document.querySelectorAll("[data-theme-set]");
    for (var b = 0; b < btns.length; b++) {
      btns[b].setAttribute("aria-pressed", btns[b].getAttribute("data-theme-set") === theme ? "true" : "false");
    }
    if (persist) {
      save("sc-theme-v5", theme);
      save("smartcafe_theme", theme);
    }
  }

  document.addEventListener("click", function (e) {
    var target = e.target && e.target.closest ? e.target : null;
    if (!target) return;
    var tb = target.closest("[data-theme-set]");
    if (tb) setTheme(tb.getAttribute("data-theme-set"), true);
  });

  setTheme(read("sc-theme-v5") || read("smartcafe_theme") || "pink", false);
})();
