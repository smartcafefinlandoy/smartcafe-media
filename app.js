(function () {
  "use strict";

  var SC = window.SC;
  var G = window.SC_I18N_GLOBAL;
  if (G) G.extendHomeI18n(SC);
  var A = SC.ASSETS;
  var store = {
    lang: G ? G.getLang() : (localStorage.getItem("sc-lang") || ((navigator.language || "").toLowerCase().indexOf("fi") === 0 ? "fi" : "en")),
    theme: localStorage.getItem("sc-theme-v5") || localStorage.getItem("smartcafe_theme") || "pink",
    voice: localStorage.getItem("sc-voice") === "1",
    bag: []
  };
  try { store.bag = JSON.parse(localStorage.getItem("sc-bag") || "[]"); } catch (e) { store.bag = []; }

  var filter = "all";
  var query = "";
  var currentDrink = null;
  var custom = { temp: "hot", sugar: "std", milk: "whole", syrup: "none" };
  var greeted = false;
  var voicesReady = [];

  var BLOCK_VOICE = /alex|fred|daniel|mikko|male|man\b|robot|espeak|compact|microsoft david|microsoft mark|google uk english male|cellos|junior|ralph|bruce|albert|bahh|bells|boing|bubbles|deranged|good news|hysterical|pipe organ|trinoids|whisper|zarvox|bad news/i;
  var PREFER_VOICE = ["samantha", "nora", "satu", "noora", "enhanced", "natural", "premium", "female", "woman", "satu"];

  function t(key) { return (SC.I18N[store.lang] && SC.I18N[store.lang][key]) || SC.I18N.en[key] || key; }
  function euro(n) {
    return store.lang === "fi" ? n.toFixed(2).replace(".", ",") + " €" : "€" + n.toFixed(2);
  }
  function $(id) { return document.getElementById(id); }

  function applyI18n() {
    document.documentElement.lang = t("htmlLang");
    document.title = t("title");
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    $("lumiInput").placeholder = t("lumiPlaceholder");
    $("voiceToggle").textContent = store.voice ? t("lumiVoiceOn") : t("lumiVoiceOff");
    document.querySelectorAll("[data-lang]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-lang") === store.lang ? "true" : "false");
    });
  }

  function petalSvg(pink) {
    if (pink) {
      return '<svg viewBox="0 0 32 32" fill="currentColor"><path d="M16 3c2.8 4.2 3.2 8.4 0 13-3.2-4.6-2.8-8.8 0-13zm0 13c4.8-1.2 8.8.6 11 4.8-4.6 1.6-8.6.4-11-4.8zm0 0c-4.8-1.2-8.8.6-11 4.8 4.6 1.6 8.6.4 11-4.8zm0 0c1.8 4.6.8 8.8-2.8 12.2C11.4 24.2 12.2 20 16 16zm0 0c-1.8 4.6-.8 8.8 2.8 12.2C20.6 24.2 19.8 20 16 16z"/></svg>';
    }
    return '<svg viewBox="0 0 32 32" fill="currentColor"><path d="M16 2.5 18.2 12 28 10.2 20.4 16 28 21.8 18.2 20 16 29.5 13.8 20 4 21.8 11.6 16 4 10.2 13.8 12z"/></svg>';
  }

  var petalsBuilt = false;
  function renderPetals() {
    var host = $("petals");
    if (!host) return;
    /* Pre-build sakura petals once; Turquoise hides them via CSS (html[data-theme="turquoise"] .petals), so a switch never rebuilds DOM. */
    if (petalsBuilt && host.childNodes.length) return;
    petalsBuilt = true;
    var shades = ["#FF88B7", "#FFA8CC", "#FFD0E3", "#FF6FA5"];
    var html = "";
    for (var i = 0; i < 18; i++) {
      var x = (i * 5.4 + 2.5) % 94;
      var sz = 14 + (i % 5) * 4;
      var dur = 11 + (i % 6) * 1.4;
      var del = -(i * 0.85);
      var sw = (i % 2 === 0 ? 1 : -1) * (16 + (i % 4) * 7);
      var op = (0.55 + (i % 4) * 0.1).toFixed(2);
      var col = shades[i % shades.length];
      html += '<span class="petal" style="--x:' + x.toFixed(1) + "%;--sz:" + sz + "px;--dur:" + dur.toFixed(1) + "s;--del:" + del.toFixed(2) + "s;--sw:" + sw + "px;--op:" + op + ";--petal-col:" + col + '">' + petalSvg(true) + "</span>";
    }
    host.innerHTML = html;
  }

  function markThemeSwitch() {
    var root = document.documentElement;
    root.setAttribute("data-theme-switching", "");
    clearTimeout(markThemeSwitch.t);
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        markThemeSwitch.t = setTimeout(function () { root.removeAttribute("data-theme-switching"); }, 0);
      });
    });
  }

  function setTheme(theme) {
    var next = theme === "pink" ? "pink" : "turquoise";
    var changed = next !== document.documentElement.getAttribute("data-theme");
    store.theme = next;
    if (changed) markThemeSwitch();
    document.documentElement.setAttribute("data-theme", store.theme);
    try {
      localStorage.setItem("sc-theme-v5", store.theme);
      localStorage.setItem("smartcafe_theme", store.theme);
    } catch (e) {}
    var mc = document.querySelector('meta[name="theme-color"]');
    if (mc) mc.setAttribute("content", store.theme === "pink" ? "#FF6FA5" : "#00C9D2");
    document.querySelectorAll("[data-theme-set]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-theme-set") === store.theme ? "true" : "false");
    });
    var lumiPaper = store.theme === "pink" ? "app/assets/lumi/lumi-pink.webp" : "app/assets/lumi/lumi-turquoise.webp";
    if ($("lumiFab")) $("lumiFab").src = lumiPaper;
    if ($("lumiDialogAvatar")) $("lumiDialogAvatar").src = lumiPaper;
    var cornerImg = $("scv9LumiImg");
    if (cornerImg) cornerImg.src = lumiPaper;
    if ($("prepPhoto")) $("prepPhoto").src = A.prep;
    if ($("handoffPhoto")) $("handoffPhoto").src = A.handoff;
    renderPetals();
    var latte = document.querySelector('#menuGrid [data-customise="10"]');
    if (latte) {
      var card = latte.closest("article");
      var img = card && card.querySelector("img");
      if (img) img.src = store.theme === "pink" ? A.lattePink : A.latteTurquoise;
    } else {
      renderMenu();
    }
    try {
      window.dispatchEvent(new CustomEvent("sc-theme-change", { detail: { theme: store.theme } }));
    } catch (e) {}
  }

  function setLang(lang) {
    store.lang = G ? G.normalize(lang) : (lang === "fi" ? "fi" : "en");
    if (G && G.getLang() !== store.lang) { G.setLang(store.lang); return; }
    localStorage.setItem("sc-lang", store.lang);
    localStorage.setItem("smartcafe_lang", store.lang);
    applyI18n();
    renderStatic();
    renderMenu();
    renderBag();
    renderTopics();
    if (greeted) {
      $("lumiLog").innerHTML = "";
      addBubble(t("lumiIntro"), false);
    }
  }

  function renderStatic() {
    $("stats").innerHTML = [
      ["statTimeVal", "statTime"],
      ["statRefillVal", "statRefill"],
      ["statOpenVal", "statOpen"],
      ["statFootVal", "statFoot"],
      ["statDrinksVal", "statDrinks"]
    ].map(function (pair) {
      return '<div class="stat"><b>' + t(pair[0]) + "</b><span>" + t(pair[1]) + "</span></div>";
    }).join("");

    $("whyGrid").innerHTML = [1, 2, 3, 4].map(function (n) {
      return '<article class="card"><h3>' + t("why" + n + "t") + "</h3><p>" + t("why" + n + "b") + "</p></article>";
    }).join("");

    var specs = [
      ["specFoot", "specFootV"], ["specDim", "specDimV"], ["specWeight", "specWeightV"],
      ["specPrep", "specPrepV"], ["specCap", "specCapV"], ["specHours", "specHoursV"],
      ["specBeans", "specBeansV"], ["specDrinks", "specDrinksV"], ["specMilk", "specMilkV"],
      ["specSyrup", "specSyrupV"], ["specPay", "specPayV"], ["specHygiene", "specHygieneV"],
      ["specX1", "specX1V"], ["specX2", "specX2V"], ["specX3", "specX3V"], ["specX4", "specX4V"],
      ["specX5", "specX5V"], ["specX6", "specX6V"], ["specX7", "specX7V"], ["specX8", "specX8V"]
    ];
    $("specs").innerHTML = specs.map(function (pair) {
      return '<div class="spec' + (pair[0] === "specX3" ? " sca85-foam-row" : "") + '"><b>' + t(pair[0]) + "</b><span>" + t(pair[1]) + "</span></div>";
    }).join("");
    if ($("foamFeature")) $("foamFeature").innerHTML = '<span class="sca85-kicker">' + t("hlFoamKicker") + "</span><h3>" + t("hlFoamT") + "</h3><p>" + t("hlFoamB") + "</p>";
    if ($("baristaHighlights")) $("baristaHighlights").innerHTML = [1, 2, 3, 4].map(function (n) {
      return '<article class="card"><h3>' + t("hl" + n + "t") + "</h3><p>" + t("hl" + n + "b") + "</p></article>";
    }).join("");

    $("hygieneGrid").innerHTML = [1, 2, 3, 4, 5, 6, 7].map(function (n) {
      return '<article class="card"><h3>' + t("hy" + n + "t") + "</h3><p>" + t("hy" + n + "b") + "</p></article>";
    }).join("");

    $("hostGrid").innerHTML = [1, 2, 3].map(function (n) {
      return '<article class="card"><h3>' + t("host" + n + "t") + "</h3><p>" + t("host" + n + "b") + "</p></article>";
    }).join("");

    var chips = '<button class="chip" type="button" data-filter="all" aria-pressed="' + (filter === "all") + '">' + t("filterAll") + "</button>";
    SC.CATEGORIES.forEach(function (cat) {
      chips += '<button class="chip" type="button" data-filter="' + cat.id + '" aria-pressed="' + (filter === cat.id) + '">' + (cat[store.lang] || cat.en) + "</button>";
    });
    
  }

  function drinkImg(drink) {
    if (drink.id === "10") return store.theme === "pink" ? A.lattePink : A.latteTurquoise;
    return drink.img;
  }

  function tempsLabel(drink) {
    if (drink.temps.length === 1) return t("tempHot");
    return t("tempHot") + " / " + t("tempLight") + " / " + t("tempIced");
  }

  function renderMenu() {
    if (!$("menuGrid")) return;
    var q = query.trim().toLowerCase();
    var items = SC.MENU.filter(function (d) {
      var copy = d[store.lang] || d.en;
      var hay = (copy.name + " " + copy.desc + " " + d.en.name + " " + d.fi.name).toLowerCase();
      return (filter === "all" || d.cat === filter) && (!q || hay.indexOf(q) !== -1);
    });
    if (!items.length) {
      $("menuGrid").innerHTML = '<p class="section-lead">' + t("emptySearch") + "</p>";
      return;
    }
    $("menuGrid").innerHTML = items.map(function (d) {
      var copy = d[store.lang] || d.en;
      return '<article class="drink">' +
        '<img src="' + drinkImg(d) + '" alt="' + copy.name + '" loading="lazy" width="92" height="92">' +
        "<div><h3>" + copy.name + "</h3>" +
        '<div class="price">' + t("regular") + " " + euro(d.price) + " · " + t("opening") + " " + euro(d.open) + "</div>" +
        '<div class="meta">' + tempsLabel(d) + " · " + t("vatNote") + "</div>" +
        "<p>" + copy.desc + "</p>" +
        '<div class="row"><button class="solid-btn" type="button" data-customise="' + d.id + '">' + t("customise") + "</button></div>" +
        "</div></article>";
    }).join("");
  }

  function optionButtons(name, values, current) {
    return '<div class="opt-row">' + values.map(function (v) {
      return '<button class="chip" type="button" data-opt="' + name + '" data-val="' + v.id + '" aria-pressed="' + (current === v.id) + '">' + v.label + "</button>";
    }).join("") + "</div>";
  }

  function openCustomizer(id) {
    currentDrink = SC.MENU.filter(function (d) { return d.id === id; })[0];
    if (!currentDrink) return;
    custom = {
      temp: currentDrink.temps[0],
      sugar: "std",
      milk: currentDrink.milk ? "whole" : "none",
      syrup: "none"
    };
    paintCustomizer();
    $("customizer").hidden = false;
    $("customizer").classList.add("open");
  }

  function paintCustomizer() {
    var d = currentDrink;
    var copy = d[store.lang] || d.en;
    $("customTitle").textContent = copy.name;
    $("customPrice").textContent = t("opening") + " " + euro(d.open) + " · " + t("vatNote");
    var temps = d.temps.map(function (id) {
      return { id: id, label: id === "hot" ? t("tempHot") : id === "light" ? t("tempLight") : t("tempIced") };
    });
    $("tempOpt").innerHTML = "<strong>" + (store.lang === "fi" ? "Tarjoilu" : "Serve") + "</strong>" + optionButtons("temp", temps, custom.temp);
    $("sugarOpt").innerHTML = "<strong>" + t("sugar") + "</strong>" + optionButtons("sugar", [
      { id: "none", label: t("sugarNone") },
      { id: "less", label: t("sugarLess") },
      { id: "std", label: t("sugarStd") },
      { id: "more", label: t("sugarMore") }
    ], custom.sugar);
    var milks = d.milk
      ? [{ id: "whole", label: t("milkWhole") }, { id: "oat", label: t("milkOat") }]
      : [{ id: "none", label: t("milkNone") }, { id: "whole", label: t("milkWhole") }, { id: "oat", label: t("milkOat") }];
    $("milkOpt").innerHTML = "<strong>" + t("milk") + "</strong>" + optionButtons("milk", milks, custom.milk);
    $("syrupOpt").innerHTML = "<strong>" + t("syrup") + "</strong>" + optionButtons("syrup", [
      { id: "none", label: t("syrupNone") },
      { id: "vanilla", label: t("syrupVanilla") },
      { id: "caramel", label: t("syrupCaramel") },
      { id: "hazelnut", label: t("syrupHazelnut") },
      { id: "coconut", label: t("syrupCoconut") },
      { id: "strawberry", label: t("syrupStrawberry") }
    ], custom.syrup);
  }

  function closeSheets() {
    ["customizer", "bagSheet"].forEach(function (id) {
      $(id).classList.remove("open");
      $(id).hidden = true;
    });
  }

  function saveBag() {
    localStorage.setItem("sc-bag", JSON.stringify(store.bag));
    $("bagCount").textContent = String(store.bag.length);
    if ($("headerBagCount")) $("headerBagCount").textContent = String(store.bag.length);
  }

  function renderBag() {
    $("bagCount").textContent = String(store.bag.length);
    if ($("headerBagCount")) $("headerBagCount").textContent = String(store.bag.length);
    if (!store.bag.length) {
      $("bagList").innerHTML = "<p>" + t("bagEmpty") + "</p>";
      $("bagTotal").textContent = euro(0);
      return;
    }
    var total = 0;
    $("bagList").innerHTML = store.bag.map(function (item, idx) {
      var d = SC.MENU.filter(function (x) { return x.id === item.id; })[0];
      total += d.open;
      var copy = d[store.lang] || d.en;
      var tempLabel = item.temp === "light" ? t("tempLight") : item.temp === "iced" ? t("tempIced") : t("tempHot");
      var sugarMap = { none: t("sugarNone"), less: t("sugarLess"), std: t("sugarStd"), more: t("sugarMore") };
      var milkMap = { none: t("milkNone"), whole: t("milkWhole"), oat: t("milkOat") };
      var syrupMap = { none: t("syrupNone"), vanilla: t("syrupVanilla"), caramel: t("syrupCaramel"), hazelnut: t("syrupHazelnut"), coconut: t("syrupCoconut"), strawberry: t("syrupStrawberry") };
      return '<div class="bag-item"><img src="' + drinkImg(d) + '" alt=""><div><strong>' + copy.name + "</strong><div class=\"meta\">" +
        tempLabel + " · " + sugarMap[item.sugar] + " · " + milkMap[item.milk] + " · " + syrupMap[item.syrup] +
        "</div></div><button class=\"ghost-btn\" type=\"button\" data-remove=\"" + idx + "\">" + t("bagRemove") + "</button></div>";
    }).join("");
    $("bagTotal").textContent = euro(total);
  }

  function toast(msg) {
    var el = $("toast");
    el.textContent = msg;
    el.classList.add("show");
    setTimeout(function () { el.classList.remove("show"); }, 1800);
  }

  function addBubble(text, me) {
    var div = document.createElement("div");
    div.className = "bubble" + (me ? " me" : "");
    div.textContent = text;
    $("lumiLog").appendChild(div);
    $("lumiLog").scrollTop = $("lumiLog").scrollHeight;
  }

  function loadVoices() {
    if (!window.speechSynthesis) return;
    voicesReady = window.speechSynthesis.getVoices() || [];
  }

  function scoreVoice(voice, lang) {
    var name = (voice.name || "") + " " + (voice.voiceURI || "");
    if (BLOCK_VOICE.test(name)) return -1;
    var score = 0;
    var lower = name.toLowerCase();
    PREFER_VOICE.forEach(function (token, i) {
      if (lower.indexOf(token) !== -1) score += 40 - i;
    });
    if (voice.lang && voice.lang.toLowerCase().indexOf(lang) === 0) score += 25;
    if (/female|woman|samantha|nora|satu|noora/i.test(name)) score += 20;
    if (voice.localService) score += 2;
    return score;
  }

  function pickVoice() {
    loadVoices();
    var lang = store.lang === "fi" ? "fi" : "en";
    var ranked = voicesReady
      .map(function (v) { return { v: v, s: scoreVoice(v, lang) }; })
      .filter(function (x) { return x.s >= 0; })
      .sort(function (a, b) { return b.s - a.s; });
    var femaleish = ranked.filter(function (x) { return x.s >= 20; });
    return (femaleish[0] || ranked[0] || {}).v || null;
  }

  function speak(text, clipHint) {
    if (!store.voice) return;
    if (window.SCLumiVoice && window.SCLumiVoice.play(clipHint || text, text)) return;
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(text);
    u.rate = 0.95;
    u.pitch = 1.18;
    u.lang = G ? G.getBcp47(store.lang) : (store.lang === "fi" ? "fi-FI" : "en-US");
    var voice = pickVoice();
    if (voice) u.voice = voice;
    window.speechSynthesis.speak(u);
  }

  function answer(text) {
    var q = (text || "").toLowerCase();
    if (/allerg|reaktio|hätä|emergency|112|saira/.test(q) && /react|reakt|hätä|emerg|112/.test(q)) return t("ansAllergy");
    if (/menu|price|hinta|drink|juoma|latte|matcha|espresso|valikoima|coffee|kahvi/.test(q)) return t("ansMenu");
    if (/spec|tekn|barista|55|2\.35|footprint|kiosk|kioski/.test(q)) return t("ansSpecs");
    if (/pilot|location|sijaint|uusimaa|uusimaa|open|avoin|missä|where/.test(q)) return t("ansPilot");
    if (/hygien|allergen|allerg|clean|puhdist/.test(q)) return t("ansHygiene");
    if (/contact|email|phone|partner|b2b|host|yhteys|whatsapp|instagram|osoite|address|info@/.test(q)) return t("ansContact");
    return t("ansFallback");
  }

  function askLumi(text, fromUser) {
    if (fromUser) addBubble(text, true);
    var reply = answer(text);
    addBubble(reply, false);
    speak(reply);
  }

  function renderTopics() {
    var topics = [
      ["topicMenu", "ansMenu"],
      ["topicSpecs", "ansSpecs"],
      ["topicPilot", "ansPilot"],
      ["topicHygiene", "ansHygiene"],
      ["topicContact", "ansContact"]
    ];
    $("topics").innerHTML = topics.map(function (pair) {
      return '<button class="topic" type="button" data-topic="' + pair[1] + '">' + t(pair[0]) + "</button>";
    }).join("");
  }

  function openLumi() {
    $("lumiPanel").hidden = false;
    $("lumiPanel").classList.add("open");
    if (!greeted) {
      $("lumiLog").innerHTML = "";
      addBubble(t("lumiIntro"), false);
      speak(t("lumiIntro"));
      greeted = true;
    }
  }

  function closeLumi() {
    $("lumiPanel").classList.remove("open");
    $("lumiPanel").hidden = true;
    if (window.SCLumiVoice) window.SCLumiVoice.stop();
    if (window.speechSynthesis) window.speechSynthesis.cancel();
  }

  function openBag() {
    renderBag();
    $("bagSheet").hidden = false;
    $("bagSheet").classList.add("open");
  }

  document.addEventListener("click", function (e) {
    var langBtn = e.target.closest("[data-lang]");
    if (langBtn) setLang(langBtn.getAttribute("data-lang"));
    var themeBtn = e.target.closest("[data-theme-set]");
    if (themeBtn) setTheme(themeBtn.getAttribute("data-theme-set"));
    if (e.target.closest("[data-open-lumi]") || e.target.closest("#heroLumi")) openLumi();
    if (e.target.closest("[data-close-lumi]")) closeLumi();
    if (e.target.closest("[data-close-sheet]")) closeSheets();
    if (e.target.closest("[data-close-bag]")) closeSheets();
    if (e.target.closest("#openBag") || e.target.closest("#headerBag")) openBag();
    var filterBtn = e.target.closest("[data-filter]");
    if (filterBtn) {
      filter = filterBtn.getAttribute("data-filter");
      renderStatic();
      renderMenu();
    }
    var customise = e.target.closest("[data-customise]");
    if (customise) openCustomizer(customise.getAttribute("data-customise"));
    var opt = e.target.closest("[data-opt]");
    if (opt) {
      custom[opt.getAttribute("data-opt")] = opt.getAttribute("data-val");
      paintCustomizer();
    }
    var topic = e.target.closest("[data-topic]");
    if (topic) {
      var tkey = topic.getAttribute("data-topic");
      var reply = t(tkey);
      addBubble(reply, false);
      speak(reply, tkey);
    }
    var remove = e.target.closest("[data-remove]");
    if (remove) {
      store.bag.splice(Number(remove.getAttribute("data-remove")), 1);
      saveBag();
      renderBag();
    }
  });

  $("addBag").addEventListener("click", function () {
    if (!currentDrink) return;
    store.bag.push({
      id: currentDrink.id,
      temp: custom.temp,
      sugar: custom.sugar,
      milk: custom.milk,
      syrup: custom.syrup
    });
    saveBag();
    closeSheets();
    toast(t("added"));
  });

  $("clearBag").addEventListener("click", function () {
    store.bag = [];
    saveBag();
    renderBag();
  });

  $("voiceToggle").addEventListener("click", function () {
    store.voice = !store.voice;
    localStorage.setItem("sc-voice", store.voice ? "1" : "0");
    $("voiceToggle").textContent = store.voice ? t("lumiVoiceOn") : t("lumiVoiceOff");
    if (window.SCLumiVoice) window.SCLumiVoice.setMuted(!store.voice);
    if (!store.voice && window.speechSynthesis) window.speechSynthesis.cancel();
  });

  $("lumiForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var val = $("lumiInput").value.trim();
    if (!val) return;
    $("lumiInput").value = "";
    askLumi(val, true);
  });

  if (window.speechSynthesis) {
    loadVoices();
    window.speechSynthesis.addEventListener("voiceschanged", loadVoices);
  }

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
      var hadController = !!navigator.serviceWorker.controller;
      var refreshing = false;
      navigator.serviceWorker.addEventListener("controllerchange", function () {
        if (!hadController) { hadController = true; return; }
        if (refreshing) return;
        refreshing = true;
        window.location.reload();
      });
      navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).then(function (reg) {
        if (reg && reg.update) reg.update().catch(function () {});
      }).catch(function () {});
    });
  }

  setTheme(store.theme);
  (function preloadLumiThemes() {
    var run = function () {
      ["app/assets/lumi/lumi-pink.webp", "app/assets/lumi/lumi-turquoise.webp", A.lattePink, A.latteTurquoise].forEach(function (src) {
        if (!src) return;
        var im = new Image();
        im.src = src;
        if (im.decode) im.decode().catch(function () {});
      });
    };
    if (window.requestIdleCallback) requestIdleCallback(run, { timeout: 1200 });
    else setTimeout(run, 400);
  })();
  setLang(store.lang);
  saveBag();
  window.addEventListener("sc:langchange", function (ev) {
    var next = (ev && ev.detail && ev.detail.lang) || (G ? G.getLang() : "en");
    if (store.lang !== next) setLang(next);
  });
})();
