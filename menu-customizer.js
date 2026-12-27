/* Smart Café Interactive Signature Drink Menu, Customizer & Editorial Story (€0 in-house)
   Per-drink dynamic accent re-theming, Make it yours customizer, colour-coded grid with + quick-add,
   instant thumbnail switcher + checkmark cards, sticky mobile bottom bar on /app/, dark editorial Our Story. */
(function () {
  "use strict";

  var root = document.getElementById("scmc-root");
  var storyHost = document.getElementById("our-story");
  if (!root && !storyHost) return;

  var isApp = !!(root && root.getAttribute("data-scmc-context") === "app") || /\/app\/?/.test(location.pathname);
  var assetBase = isApp ? "assets/" : "app/assets/";

  var DRINKS = [
    {
      id: "sakura-pink-iced-latte",
      accent: "#ff6fa5",
      rgb: "255, 111, 165",
      baseCents: 490,
      defaultTemp: "iced",
      icedImg: "cups/iced-pink-hero.png",
      hotImg: "cups/hot-latte.png",
      tag: { en: "Iced signature", fi: "Kylmä nimikkojuoma" },
      name: { en: "Sakura Pink Iced Latte", fi: "Sakura Pink -jäälatte" },
      notes: {
        en: "Velvety 100% Arabica espresso over cold oat or dairy milk with delicate berry-blossom sweetness.",
        fi: "Samettinen 100 % Arabica -espresso kylmän kaura- tai lehmänmaidon ja hennon marjakukkaisen makeuden kera."
      }
    },
    {
      id: "nordic-turquoise-matcha",
      accent: "#00c9d2",
      rgb: "0, 201, 210",
      baseCents: 520,
      defaultTemp: "iced",
      icedImg: "cups/iced-matcha-classic.png",
      hotImg: "cups/hot-matcha.png",
      tag: { en: "Matcha signature", fi: "Matcha-nimikkojuoma" },
      name: { en: "Nordic Turquoise Matcha", fi: "Nordic Turquoise -matcha" },
      notes: {
        en: "Smooth ceremonial-style green matcha whisked with chilled oat or dairy milk for a crisp Nordic finish.",
        fi: "Pehmeä vihreä matcha kylmään kaura- tai lehmänmaitoon vispattuna, raikas pohjoinen jälkimaku."
      }
    },
    {
      id: "velvet-oat-latte",
      accent: "#d4a373",
      rgb: "212, 163, 115",
      baseCents: 450,
      defaultTemp: "hot",
      icedImg: "cups/iced-latte.png",
      hotImg: "cups/hot-latte.png",
      tag: { en: "Hot paper cup", fi: "Kuuma kartonkikuppi" },
      name: { en: "Velvet Oat Latte", fi: "Samettinen kauralatte" },
      notes: {
        en: "Double-pulled specialty espresso folded into silky micro-foamed oat or dairy milk in our matte-white cup.",
        fi: "Tupla-espresso silkkiseen mikrovaahdotettuun kaura- tai lehmänmaitoon mattavalkoisessa kartonkikupissamme."
      }
    },
    {
      id: "salted-caramel-iced-latte",
      accent: "#e09f5a",
      rgb: "224, 159, 90",
      baseCents: 490,
      defaultTemp: "iced",
      icedImg: "cups/iced-caramel.png",
      hotImg: "cups/hot-caramel.png",
      tag: { en: "Iced caramel", fi: "Kylmä karamelli" },
      name: { en: "Salted Caramel Iced Latte", fi: "Suolakinuski-jäälatte" },
      notes: {
        en: "Rich roasted espresso layered over crystal ice, creamy milk and balanced Nordic salted caramel.",
        fi: "Täyteläinen paahdettu espresso jääpalojen, kermaisen maidon ja tasapainoisen suolakinuskin kanssa."
      }
    },
    {
      id: "strawberry-matcha-cloud",
      accent: "#f472b6",
      rgb: "244, 114, 182",
      baseCents: 540,
      defaultTemp: "iced",
      icedImg: "cups/iced-matcha-strawberry.png",
      hotImg: "cups/hot-matcha.png",
      tag: { en: "Berry & matcha", fi: "Marja & matcha" },
      name: { en: "Strawberry Matcha Cloud", fi: "Mansikka-matchapilvi" },
      notes: {
        en: "Layered strawberry purée, cold milk and vibrant green matcha in a clear iced cup.",
        fi: "Kerrostettu mansikkapyree, kylmä maito ja heleä vihreä matcha kirkkaassa jääjuomakupissa."
      }
    },
    {
      id: "helsinki-double-espresso",
      accent: "#c08457",
      rgb: "192, 132, 87",
      baseCents: 350,
      defaultTemp: "hot",
      icedImg: "cups/iced-espresso.png",
      hotImg: "cups/hot-espresso.png",
      tag: { en: "Pure Arabica", fi: "Puhdas Arabica" },
      name: { en: "Helsinki Double Espresso", fi: "Helsinki-tuplaespresso" },
      notes: {
        en: "Freshly ground 100% Arabica double shot with dark cocoa aroma and golden crema.",
        fi: "Vastajauhettu 100 % Arabica -tuplashotti, jossa tumman kaakaon aromi ja kultainen crema."
      }
    }
  ];

  var COPY = {
    en: {
      kicker: "Interactive signature menu",
      title: "Pick a drink. Make it yours.",
      sub: "Tap any flavour dot or drink card to re-theme the stage, customize every detail, and add straight to your order.",
      bagLabel: "Order bag",
      thumbHot: "Hot cup",
      thumbIced: "Iced cup",
      thumbTurq: "Turquoise Lumi",
      thumbPink: "Pink Lumi",
      makeItYours: "Make it yours",
      sizeLabel: "Size",
      sizeM: "Regular (M)",
      sizeMSub: "Included",
      sizeL: "Large (L)",
      sizeLSub: "+€0.70",
      sweetLabel: "Sweetness",
      iceLabel: "Ice level",
      iceNone: "No ice",
      iceLight: "Light ice",
      iceReg: "Regular ice",
      iceExtra: "Extra ice",
      milkLabel: "Milk",
      milkOat: "Oat milk",
      milkDairy: "Dairy milk",
      extrasLabel: "Extras",
      extraShot: "Extra espresso shot",
      extraShotSub: "+€0.80",
      extraFoam: "Lumi 3D Foam Print",
      extraFoamSub: "+€0.50",
      extraSyrup: "Vanilla / Caramel syrup",
      extraSyrupSub: "+€0.50",
      totalLbl: "Configured price",
      addToOrder: "Add to order",
      addedToast: "{drink} added to your order",
      gridTitle: "Signature Drink Grid",
      gridHint: "Tap a card to customize or tap + to quick-add",
      quickAddAria: "Quick add {drink} to order",
      bagTitle: "Your planned order",
      bagEmpty: "Your order bag is empty — tap any drink or + button to add.",
      bagClear: "Clear bag",
      stickyAdd: "Add · {price}",
      decQty: "Decrease quantity",
      incQty: "Increase quantity",
      storyKicker: "Our Story · Helsinki, Finland",
      storyH1a: "Nordic specialty coffee, ",
      storyH1em: "crafted for every hour.",
      storyP1: "Smart Café Finland Oy was founded in Helsinki (Erottajankatu 2, 00120 Helsinki · Business ID 3657319-3) with a clear Nordic ambition: bring barista-grade 100% Arabica coffee, silky oat and dairy milk drinks, matcha, and Lumi 3D foam prints into clean, self-automated 24/7 spaces.",
      storyP2: "Walk up, tap Apple Pay, MobilePay or contactless card — no app download required. We believe in complete honesty: we have 0 open kiosk locations yet while preparing our first Uusimaa pilot, and our Finnish-roasted coffee bags already ship worldwide from smartcafe.fi/store/.",
      fact1Val: "Helsinki, Finland",
      fact1Lbl: "Founded at Erottajankatu 2 · Business ID 3657319-3",
      fact2Val: "100% Arabica",
      fact2Lbl: "Freshly ground specialty beans with oat & dairy milk",
      fact3Val: "0 open kiosks yet",
      fact3Lbl: "First 24/7 pilot coming soon to Uusimaa, Finland",
      fact4Val: "Walk up & tap",
      fact4Lbl: "Apple Pay, MobilePay & card — no app required"
    },
    fi: {
      kicker: "Interaktiivinen nimikkomenu",
      title: "Valitse juoma. Tee siitä omasi.",
      sub: "Napauta makupistettä tai juomakorttia vaihtaaksesi korostusvärin, räätälöi jokainen yksityiskohta ja lisää suoraan tilaukseen.",
      bagLabel: "Tilauskori",
      thumbHot: "Kuuma kuppi",
      thumbIced: "Jääkuppi",
      thumbTurq: "Turkoosi Lumi",
      thumbPink: "Pinkki Lumi",
      makeItYours: "Tee siitä omasi",
      sizeLabel: "Koko",
      sizeM: "Normaali (M)",
      sizeMSub: "Sisältyy",
      sizeL: "Iso (L)",
      sizeLSub: "+0,70 €",
      sweetLabel: "Makeus",
      iceLabel: "Jäiden määrä",
      iceNone: "Ei jäitä",
      iceLight: "Vähän jäitä",
      iceReg: "Normaalisti",
      iceExtra: "Runsaasti",
      milkLabel: "Maito",
      milkOat: "Kauramaito",
      milkDairy: "Tavallinen maito",
      extrasLabel: "Lisukkeet",
      extraShot: "Tuplashotti espressoa",
      extraShotSub: "+0,80 €",
      extraFoam: "Lumi 3D -vaahtokuva",
      extraFoamSub: "+0,50 €",
      extraSyrup: "Vanilja- / karamellisiirappi",
      extraSyrupSub: "+0,50 €",
      totalLbl: "Räätälöity hinta",
      addToOrder: "Lisää tilaukseen",
      addedToast: "{drink} lisätty tilaukseesi",
      gridTitle: "Nimikkojuomat",
      gridHint: "Napauta korttia muokataksesi tai + lisätäksesi heti",
      quickAddAria: "Pikalisää {drink} tilaukseen",
      bagTitle: "Suunniteltu tilauksesi",
      bagEmpty: "Tilauskori on tyhjä — napauta juomaa tai + -painiketta lisätäksesi.",
      bagClear: "Tyhjennä kori",
      stickyAdd: "Lisää · {price}",
      decQty: "Vähennä määrää",
      incQty: "Lisää määrää",
      storyKicker: "Tarinamme · Helsinki, Suomi",
      storyH1a: "Pohjoismaista erikoiskahvia, ",
      storyH1em: "valmistettuna kaikkina tunteina.",
      storyP1: "Smart Café Finland Oy perustettiin Helsingissä (Erottajankatu 2, 00120 Helsinki · Y-tunnus 3657319-3) selkeällä pohjoismaisella tavoitteella: tuoda baristatasoinen 100 % Arabica -kahvi, silkkiset kaura- ja maitopohjaiset juomat, matcha sekä Lumi 3D -vaahtokuvat selkeisiin, itsepalveluna toimiviin 24/7-pisteisiin.",
      storyP2: "Kävele pisteelle ja maksa Apple Paylla, MobilePaylla tai lähimaksukortilla — sovellusta ei tarvita. Olemme täysin avoimia: meillä on tällä hetkellä 0 avointa kioskia ensimmäisen Uudenmaan pilottimme valmistelun aikana, ja suomalaispaahtoiset kahvipussimme toimitetaan jo maailmanlaajuisesti osoitteesta smartcafe.fi/store/.",
      fact1Val: "Helsinki, Suomi",
      fact1Lbl: "Erottajankatu 2 · Y-tunnus 3657319-3",
      fact2Val: "100 % Arabica",
      fact2Lbl: "Vastajauhettu erikoiskahvi kaura- ja lehmänmaidolla",
      fact3Val: "0 avointa kioskia vielä",
      fact3Lbl: "Ensimmäinen 24/7-pilotti tulossa Uudellemaalle",
      fact4Val: "Kävele & maksa",
      fact4Lbl: "Apple Pay, MobilePay ja kortti — ei sovelluspakkoa"
    }
  };

  var state = {
    drinkId: DRINKS[0].id,
    thumb: "iced",
    size: "M",
    sweetness: "50",
    ice: "regular",
    milk: "oat",
    extras: { shot: false, foam: false, syrup: false },
    qty: 1,
    bagOpen: false,
    bag: []
  };

  function getLang() {
    var l = (document.documentElement.getAttribute("lang") || "en").toLowerCase();
    return l.indexOf("fi") === 0 ? "fi" : "en";
  }
  function t(key) {
    var l = getLang();
    return (COPY[l] && COPY[l][key]) || COPY.en[key] || key;
  }
  function money(cents) {
    var euros = (Math.round(cents) / 100).toFixed(2);
    return getLang() === "fi" ? euros.replace(".", ",") + " €" : "€" + euros;
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  /* /app/ horizontal Lumi + cup cards can hand any of the 30 planned menu drinks to the customizer */
  var MENU_DRINKS = [];
  function allDrinks() { return DRINKS.concat(MENU_DRINKS); }
  function findDrink(id) {
    var all = allDrinks();
    for (var i = 0; i < all.length; i++) if (all[i].id === id) return all[i];
    return null;
  }
  function currentDrink() {
    return findDrink(state.drinkId) || DRINKS[0];
  }
  function unitPriceCents(drink) {
    var c = drink.baseCents;
    if (state.size === "L") c += 70;
    if (state.extras.shot) c += 80;
    if (state.extras.foam) c += 50;
    if (state.extras.syrup) c += 50;
    return c;
  }
  function sakuraMatchaView(drink) {
    return drink && drink.id === "sakura-pink-iced-latte";
  }
  function thumbImage(drink, thumbKey) {
    if (sakuraMatchaView(drink)) {
      if (thumbKey === "hot") return assetBase + "cups/hot-matcha.png";
      if (thumbKey === "iced") return assetBase + "cups/iced-matcha-strawberry.png";
      if (thumbKey === "turq") return assetBase + "lumi/lumi-turquoise-matcha.webp";
      if (thumbKey === "pink") return assetBase + "lumi/lumi-pink-matcha.webp";
      return assetBase + "cups/iced-matcha-strawberry.png";
    }
    if (thumbKey === "hot") return assetBase + drink.hotImg;
    if (thumbKey === "iced") return assetBase + drink.icedImg;
    if (thumbKey === "turq") return assetBase + "lumi/lumi-turquoise.webp";
    if (thumbKey === "pink") return assetBase + "lumi/lumi-pink.webp";
    return assetBase + (drink.defaultTemp === "hot" ? drink.hotImg : drink.icedImg);
  }
  function applyDrinkAccent(drink) {
    document.documentElement.style.setProperty("--sc-drink-accent", drink.accent);
    document.documentElement.style.setProperty("--sc-drink-accent-rgb", drink.rgb);
    if (root) {
      root.style.setProperty("--scmc-accent", drink.accent);
      root.style.setProperty("--scmc-accent-rgb", drink.rgb);
      root.setAttribute("data-scmc-drink", drink.id);
    }
  }

  /* Sleek dark toast */
  var toastEl = document.getElementById("scmc-toast");
  if (!toastEl) {
    toastEl = document.createElement("div");
    toastEl.id = "scmc-toast";
    toastEl.className = "scmc-toast";
    toastEl.setAttribute("role", "status");
    toastEl.setAttribute("aria-live", "polite");
    document.body.appendChild(toastEl);
  }
  var toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = "";
    var dot = document.createElement("span");
    dot.className = "scmc-toast-dot";
    dot.setAttribute("aria-hidden", "true");
    var txt = document.createElement("span");
    txt.textContent = msg;
    toastEl.appendChild(dot);
    toastEl.appendChild(txt);
    toastEl.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove("is-show");
    }, 2600);
  }

  /* Sticky mobile bottom thumb bar on /app/ menu view */
  var stickyBar = null;
  if (isApp) {
    stickyBar = document.createElement("div");
    stickyBar.id = "scmc-sticky-bar";
    stickyBar.className = "scmc-sticky-bar";
    stickyBar.setAttribute("role", "region");
    stickyBar.setAttribute("aria-label", "Quick drink order");
    document.body.appendChild(stickyBar);
  }
  function syncAppStickyBar() {
    if (!stickyBar) return;
    var menuView = document.getElementById("view-menu");
    var active = !!(menuView && menuView.classList.contains("active"));
    stickyBar.classList.toggle("is-visible", active);
    document.body.classList.toggle("scmc-app-sticky-pad", active);
    if (!active) return;
    var d = currentDrink();
    var lineTotal = unitPriceCents(d) * state.qty;
    var ctaText = t("stickyAdd").replace("{price}", money(lineTotal));
    stickyBar.innerHTML =
      '<div class="scmc-sticky-qty">' +
        '<button type="button" data-scmc-sq="-1" aria-label="' + esc(t("decQty")) + '">−</button>' +
        '<output aria-live="polite">' + state.qty + '</output>' +
        '<button type="button" data-scmc-sq="1" aria-label="' + esc(t("incQty")) + '">+</button>' +
      '</div>' +
      '<button type="button" class="scmc-sticky-cta" data-scmc-add-custom="1">' + esc(ctaText) + '</button>';
  }

  function addItemToBag(drink, customSummary, unitCents, qty) {
    var l = getLang();
    var dName = drink.name[l] || drink.name.en;
    state.bag.push({
      id: drink.id,
      name: dName,
      summary: customSummary,
      cents: unitCents * qty,
      qty: qty
    });
    var toastMsg = t("addedToast").replace("{drink}", dName);
    showToast(toastMsg);
    renderMenu();
    try { window.dispatchEvent(new CustomEvent("scmc:bagchange", { detail: { count: bagCount() } })); } catch (e) {}
  }

  function buildSummaryText() {
    var l = getLang();
    var parts = [
      state.size === "L" ? t("sizeL") : t("sizeM"),
      state.sweetness + (l === "fi" ? " %" : "%"),
      state.ice === "none" ? t("iceNone") : state.ice === "light" ? t("iceLight") : state.ice === "extra" ? t("iceExtra") : t("iceReg"),
      state.milk === "dairy" ? t("milkDairy") : t("milkOat")
    ];
    if (state.extras.shot) parts.push(t("extraShot"));
    if (state.extras.foam) parts.push(t("extraFoam"));
    if (state.extras.syrup) parts.push(t("extraSyrup"));
    return parts.join(" · ");
  }

  function renderMenu() {
    if (!root) return;
    var l = getLang();
    var d = currentDrink();
    applyDrinkAccent(d);
    var priceCents = unitPriceCents(d);
    var totalBagQty = state.bag.reduce(function (sum, it) { return sum + it.qty; }, 0);
    var totalBagCents = state.bag.reduce(function (sum, it) { return sum + it.cents; }, 0);
    var dName = d.name[l] || d.name.en;
    var dNotes = d.notes[l] || d.notes.en;
    var dTag = d.tag[l] || d.tag.en;
    var activeImg = thumbImage(d, state.thumb);

    var dotsHtml = DRINKS.map(function (dr) {
      var on = dr.id === d.id;
      return '<button type="button" class="scmc-dot-btn" data-scmc-dot="' + esc(dr.id) + '" aria-pressed="' + (on ? "true" : "false") + '" style="--dot-color:' + esc(dr.accent) + '">' +
        '<span class="scmc-dot-swatch" aria-hidden="true"></span>' +
        '<span>' + esc(dr.name[l] || dr.name.en) + '</span>' +
      '</button>';
    }).join("");

    var thumbs = [
      { key: "hot", label: t("thumbHot"), img: thumbImage(d, "hot") },
      { key: "iced", label: t("thumbIced"), img: thumbImage(d, "iced") },
      { key: "turq", label: t("thumbTurq"), img: thumbImage(d, "turq") },
      { key: "pink", label: t("thumbPink"), img: thumbImage(d, "pink") }
    ];
    var thumbsHtml = thumbs.map(function (th) {
      var on = state.thumb === th.key;
      return '<button type="button" class="scmc-thumb" data-scmc-thumb="' + th.key + '" aria-pressed="' + (on ? "true" : "false") + '">' +
        '<span class="scmc-thumb-check" aria-hidden="true">✓</span>' +
        '<img src="' + esc(th.img) + '" alt="" width="40" height="40" loading="eager" decoding="async">' +
        '<span>' + esc(th.label) + '</span>' +
      '</button>';
    }).join("");

    var sweetVals = ["0", "25", "50", "100"];
    var sweetHtml = sweetVals.map(function (v) {
      var on = state.sweetness === v;
      var lbl = v + (l === "fi" ? " %" : "%");
      return '<button type="button" class="scmc-opt-card" data-scmc-sweet="' + v + '" aria-pressed="' + (on ? "true" : "false") + '">' +
        '<span class="scmc-opt-text"><span>' + esc(lbl) + '</span></span>' +
        '<span class="scmc-opt-check" aria-hidden="true">✓</span>' +
      '</button>';
    }).join("");

    var iceOpts = [
      { k: "none", lbl: t("iceNone") },
      { k: "light", lbl: t("iceLight") },
      { k: "regular", lbl: t("iceReg") },
      { k: "extra", lbl: t("iceExtra") }
    ];
    var iceHtml = iceOpts.map(function (o) {
      var on = state.ice === o.k;
      return '<button type="button" class="scmc-opt-card" data-scmc-ice="' + o.k + '" aria-pressed="' + (on ? "true" : "false") + '">' +
        '<span class="scmc-opt-text"><span>' + esc(o.lbl) + '</span></span>' +
        '<span class="scmc-opt-check" aria-hidden="true">✓</span>' +
      '</button>';
    }).join("");

    var extrasList = [
      { k: "shot", lbl: t("extraShot"), sub: t("extraShotSub") },
      { k: "foam", lbl: t("extraFoam"), sub: t("extraFoamSub") },
      { k: "syrup", lbl: t("extraSyrup"), sub: t("extraSyrupSub") }
    ];
    var extrasHtml = extrasList.map(function (ex) {
      var on = !!state.extras[ex.k];
      return '<button type="button" class="scmc-opt-card" data-scmc-extra="' + ex.k + '" aria-pressed="' + (on ? "true" : "false") + '">' +
        '<span class="scmc-opt-text"><span>' + esc(ex.lbl) + '</span><span class="scmc-opt-sub">' + esc(ex.sub) + '</span></span>' +
        '<span class="scmc-opt-check" aria-hidden="true">✓</span>' +
      '</button>';
    }).join("");

    var gridHtml = DRINKS.map(function (dr) {
      var drName = dr.name[l] || dr.name.en;
      var drNote = dr.notes[l] || dr.notes.en;
      var drTag = dr.tag[l] || dr.tag.en;
      var drImg = assetBase + (dr.defaultTemp === "hot" ? dr.hotImg : dr.icedImg);
      var on = dr.id === d.id;
      return '<article class="scmc-card' + (on ? " is-active" : "") + '" style="--card-accent:' + esc(dr.accent) + ';--card-rgb:' + esc(dr.rgb) + '">' +
        '<button type="button" class="scmc-card-pick" data-scmc-pick="' + esc(dr.id) + '">' +
          '<div class="scmc-card-media">' +
            '<span class="scmc-card-tag"><i aria-hidden="true"></i>' + esc(drTag) + '</span>' +
            '<img src="' + esc(drImg) + '" alt="' + esc(drName) + '" width="108" height="118" loading="eager" decoding="async">' +
          '</div>' +
          '<h4 class="scmc-card-name">' + esc(drName) + '</h4>' +
          '<p class="scmc-card-note">' + esc(drNote) + '</p>' +
        '</button>' +
        '<div class="scmc-card-foot">' +
          '<span class="scmc-card-price">' + esc(money(dr.baseCents)) + '</span>' +
          '<button type="button" class="scmc-quick-add" data-scmc-quick-add="' + esc(dr.id) + '" aria-label="' + esc(t("quickAddAria").replace("{drink}", drName)) + '">+</button>' +
        '</div>' +
      '</article>';
    }).join("");

    var bagListHtml = state.bag.length
      ? state.bag.map(function (it) {
          return '<li class="scmc-bag-item"><div><b>' + esc(it.qty + " × " + it.name) + '</b><small>' + esc(it.summary) + '</small></div><b>' + esc(money(it.cents)) + '</b></li>';
        }).join("")
      : '<li class="scmc-bag-item"><span>' + esc(t("bagEmpty")) + '</span></li>';

    root.className = "scmc" + (isApp ? " scmc--app" : "");
    root.innerHTML =
      '<div class="scmc-top">' +
        '<div>' +
          '<p class="scmc-kicker">' + esc(t("kicker")) + '</p>' +
          '<h2 class="scmc-title">' + esc(t("title")) + '</h2>' +
          '<p class="scmc-sub">' + esc(t("sub")) + '</p>' +
        '</div>' +
        '<button type="button" class="scmc-bag-pill" data-scmc-toggle-bag="1" aria-expanded="' + (state.bagOpen ? "true" : "false") + '">' +
          '<span>' + esc(t("bagLabel")) + (totalBagQty ? " · " + esc(money(totalBagCents)) : "") + '</span>' +
          '<span class="scmc-bag-badge" id="scmc-bag-count">' + totalBagQty + '</span>' +
        '</button>' +
      '</div>' +
      '<div class="scmc-dots" role="group" aria-label="' + esc(t("kicker")) + '">' + dotsHtml + '</div>' +
      '<div class="scmc-workbench">' +
        '<div class="scmc-stage-col">' +
          '<div class="scmc-stage">' +
            '<span class="scmc-stage-badge">' + esc(dTag) + '</span>' +
            '<div class="scmc-stage-floor" aria-hidden="true"></div>' +
            '<img class="scmc-stage-img" id="scmc-hero-img" src="' + esc(activeImg) + '" alt="' + esc(dName) + '" width="230" height="240" decoding="async">' +
          '</div>' +
          '<div class="scmc-thumbs" role="group" aria-label="Product views">' + thumbsHtml + '</div>' +
          '<div class="scmc-stage-meta">' +
            '<div class="scmc-drink-head">' +
              '<h3 class="scmc-drink-name">' + esc(dName) + '</h3>' +
              '<span class="scmc-drink-price">' + esc(money(priceCents)) + '</span>' +
            '</div>' +
            '<p class="scmc-drink-notes">' + esc(dNotes) + '</p>' +
          '</div>' +
        '</div>' +
        '<div class="scmc-customizer" id="scmc-customizer">' +
          '<div class="scmc-cust-head">' +
            '<h3 class="scmc-cust-title">' + esc(t("makeItYours")) + '</h3>' +
            '<span class="scmc-cust-summary">' + esc(buildSummaryText()) + '</span>' +
          '</div>' +
          '<div class="scmc-group">' +
            '<span class="scmc-group-label">' + esc(t("sizeLabel")) + '</span>' +
            '<div class="scmc-opt-grid">' +
              '<button type="button" class="scmc-opt-card" data-scmc-size="M" aria-pressed="' + (state.size === "M" ? "true" : "false") + '"><span class="scmc-opt-text"><span>' + esc(t("sizeM")) + '</span><span class="scmc-opt-sub">' + esc(t("sizeMSub")) + '</span></span><span class="scmc-opt-check" aria-hidden="true">✓</span></button>' +
              '<button type="button" class="scmc-opt-card" data-scmc-size="L" aria-pressed="' + (state.size === "L" ? "true" : "false") + '"><span class="scmc-opt-text"><span>' + esc(t("sizeL")) + '</span><span class="scmc-opt-sub">' + esc(t("sizeLSub")) + '</span></span><span class="scmc-opt-check" aria-hidden="true">✓</span></button>' +
            '</div>' +
          '</div>' +
          '<div class="scmc-group">' +
            '<span class="scmc-group-label">' + esc(t("sweetLabel")) + '</span>' +
            '<div class="scmc-opt-grid scmc-opt-grid--4">' + sweetHtml + '</div>' +
          '</div>' +
          '<div class="scmc-group">' +
            '<span class="scmc-group-label">' + esc(t("iceLabel")) + '</span>' +
            '<div class="scmc-opt-grid scmc-opt-grid--4">' + iceHtml + '</div>' +
          '</div>' +
          '<div class="scmc-group">' +
            '<span class="scmc-group-label">' + esc(t("milkLabel")) + '</span>' +
            '<div class="scmc-opt-grid">' +
              '<button type="button" class="scmc-opt-card" data-scmc-milk="oat" aria-pressed="' + (state.milk === "oat" ? "true" : "false") + '"><span class="scmc-opt-text"><span>' + esc(t("milkOat")) + '</span></span><span class="scmc-opt-check" aria-hidden="true">✓</span></button>' +
              '<button type="button" class="scmc-opt-card" data-scmc-milk="dairy" aria-pressed="' + (state.milk === "dairy" ? "true" : "false") + '"><span class="scmc-opt-text"><span>' + esc(t("milkDairy")) + '</span></span><span class="scmc-opt-check" aria-hidden="true">✓</span></button>' +
            '</div>' +
          '</div>' +
          '<div class="scmc-group">' +
            '<span class="scmc-group-label">' + esc(t("extrasLabel")) + '</span>' +
            '<div class="scmc-opt-grid">' + extrasHtml + '</div>' +
          '</div>' +
          '<div class="scmc-cta-row">' +
            '<div class="scmc-total-wrap"><span class="scmc-total-lbl">' + esc(t("totalLbl")) + '</span><span class="scmc-total-val">' + esc(money(priceCents)) + '</span></div>' +
            '<button type="button" class="scmc-add-btn" id="scmc-add-btn" data-scmc-add-custom="1">' + esc(t("addToOrder")) + ' · ' + esc(money(priceCents)) + '</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="scmc-bag-drawer" id="scmc-bag-drawer"' + (state.bagOpen ? "" : " hidden") + '>' +
        '<div class="scmc-bag-head"><h4>' + esc(t("bagTitle")) + '</h4>' +
          (state.bag.length ? '<button type="button" class="scmc-bag-clear" data-scmc-clear-bag="1">' + esc(t("bagClear")) + '</button>' : '') +
        '</div>' +
        '<ul class="scmc-bag-list">' + bagListHtml + '</ul>' +
      '</div>' +
      '<div class="scmc-grid-head"><h3 class="scmc-grid-title">' + esc(t("gridTitle")) + '</h3><p class="scmc-grid-hint">' + esc(t("gridHint")) + '</p></div>' +
      '<div class="scmc-grid" id="scmc-grid">' + gridHtml + '</div>';

    syncAppStickyBar();
  }

  function renderStory() {
    if (!storyHost) return;
    storyHost.innerHTML =
      '<div class="scmc-story-card">' +
        '<p class="scmc-story-kicker">' + esc(t("storyKicker")) + '</p>' +
        '<h2 class="scmc-story-headline" id="scmcStoryTitle">' + esc(t("storyH1a")) + '<em>' + esc(t("storyH1em")) + '</em></h2>' +
        '<div class="scmc-story-grid">' +
          '<div>' +
            '<p class="scmc-story-body">' + esc(t("storyP1")) + '</p>' +
            '<p class="scmc-story-body">' + esc(t("storyP2")) + '</p>' +
          '</div>' +
          '<div class="scmc-story-facts">' +
            '<div class="scmc-fact"><b>' + esc(t("fact1Val")) + '</b><span>' + esc(t("fact1Lbl")) + '</span></div>' +
            '<div class="scmc-fact"><b>' + esc(t("fact2Val")) + '</b><span>' + esc(t("fact2Lbl")) + '</span></div>' +
            '<div class="scmc-fact"><b>' + esc(t("fact3Val")) + '</b><span>' + esc(t("fact3Lbl")) + '</span></div>' +
            '<div class="scmc-fact"><b>' + esc(t("fact4Val")) + '</b><span>' + esc(t("fact4Lbl")) + '</span></div>' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  function selectDrink(id) {
    var d = findDrink(id);
    if (d) {
      state.drinkId = id;
      state.thumb = d.defaultTemp;
      state.ice = d.defaultTemp === "hot" ? "none" : "regular";
      renderMenu();
    }
  }

  function bagCount() {
    return state.bag.reduce(function (sum, it) { return sum + it.qty; }, 0);
  }

  window.SCMenuCustomizer = {
    selectMenuDrink: function (drink) {
      if (!root || !drink || !drink.id) return false;
      if (!findDrink(drink.id)) MENU_DRINKS.push(drink);
      selectDrink(drink.id);
      var target = document.getElementById("scmc-customizer") || root;
      try { target.scrollIntoView({ behavior: "auto", block: "start" }); } catch (e) { target.scrollIntoView(); }
      return root.getAttribute("data-scmc-drink") === drink.id;
    },
    openBag: function () {
      if (!root) return;
      state.bagOpen = true;
      renderMenu();
      var drawer = document.getElementById("scmc-bag-drawer") || root;
      try { drawer.scrollIntoView({ behavior: "auto", block: "center" }); } catch (e) { drawer.scrollIntoView(); }
    },
    bagCount: bagCount,
    currentDrinkId: function () { return state.drinkId; }
  };

  function handleInteraction(e) {
    var btn = e.target && e.target.closest ? e.target.closest("button") : null;
    if (!btn) return;
    if (btn.hasAttribute("data-scmc-dot")) {
      selectDrink(btn.getAttribute("data-scmc-dot"));
      return;
    }
    if (btn.hasAttribute("data-scmc-pick")) {
      selectDrink(btn.getAttribute("data-scmc-pick"));
      return;
    }
    if (btn.hasAttribute("data-scmc-thumb")) {
      state.thumb = btn.getAttribute("data-scmc-thumb");
      renderMenu();
      return;
    }
    if (btn.hasAttribute("data-scmc-size")) {
      state.size = btn.getAttribute("data-scmc-size");
      renderMenu();
      return;
    }
    if (btn.hasAttribute("data-scmc-sweet")) {
      state.sweetness = btn.getAttribute("data-scmc-sweet");
      renderMenu();
      return;
    }
    if (btn.hasAttribute("data-scmc-ice")) {
      state.ice = btn.getAttribute("data-scmc-ice");
      if (state.ice === "none" && state.thumb === "iced") state.thumb = "hot";
      if (state.ice !== "none" && state.thumb === "hot") state.thumb = "iced";
      renderMenu();
      return;
    }
    if (btn.hasAttribute("data-scmc-milk")) {
      state.milk = btn.getAttribute("data-scmc-milk");
      renderMenu();
      return;
    }
    if (btn.hasAttribute("data-scmc-extra")) {
      var k = btn.getAttribute("data-scmc-extra");
      state.extras[k] = !state.extras[k];
      renderMenu();
      return;
    }
    if (btn.hasAttribute("data-scmc-add-custom")) {
      var d = currentDrink();
      var q = btn.classList.contains("scmc-sticky-cta") ? state.qty : 1;
      addItemToBag(d, buildSummaryText(), unitPriceCents(d), q);
      return;
    }
    if (btn.hasAttribute("data-scmc-quick-add")) {
      var qid = btn.getAttribute("data-scmc-quick-add");
      for (var i = 0; i < DRINKS.length; i++) {
        if (DRINKS[i].id === qid) {
          var dr = DRINKS[i];
          var quickSum = t("sizeM") + " · " + (dr.defaultTemp === "hot" ? t("iceNone") : t("iceReg")) + " · " + t("milkOat");
          addItemToBag(dr, quickSum, dr.baseCents, 1);
          return;
        }
      }
      return;
    }
    if (btn.hasAttribute("data-scmc-toggle-bag")) {
      state.bagOpen = !state.bagOpen;
      renderMenu();
      return;
    }
    if (btn.hasAttribute("data-scmc-clear-bag")) {
      state.bag = [];
      renderMenu();
      try { window.dispatchEvent(new CustomEvent("scmc:bagchange", { detail: { count: 0 } })); } catch (e) {}
      return;
    }
    if (btn.hasAttribute("data-scmc-sq")) {
      var delta = parseInt(btn.getAttribute("data-scmc-sq"), 10) || 0;
      state.qty = Math.max(1, Math.min(10, state.qty + delta));
      syncAppStickyBar();
    }
  }

  if (root) root.addEventListener("click", handleInteraction);
  if (stickyBar) stickyBar.addEventListener("click", handleInteraction);

  /* Observe language changes and /app/ tab changes */
  var lastLang = getLang();
  var mo = new MutationObserver(function () {
    var nl = getLang();
    if (nl !== lastLang) {
      lastLang = nl;
      renderMenu();
      renderStory();
    }
    if (isApp) syncAppStickyBar();
  });
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["lang", "data-theme"] });
  if (isApp) {
    var menuEl = document.getElementById("view-menu");
    if (menuEl) mo.observe(menuEl, { attributes: true, attributeFilter: ["class"] });
  }

  renderMenu();
  renderStory();
  try { window.dispatchEvent(new CustomEvent("scmc:bagchange", { detail: { count: bagCount() } })); } catch (e) {}
})();
