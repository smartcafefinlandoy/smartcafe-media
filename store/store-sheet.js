/* Smart Café Store — Mobile-First Luxury Product Sheet & Sticky Mobile Bottom Bar (€0 in-house)
   Keeps all 6 live Stripe Payment Links untouched, adds instant thumbnail switcher (front/back/box S·M·L),
   visual checkmark option cards, inline "VAT included" / "sis. ALV 13,5 %" pricing, and <=768px sticky thumb bar. */
(function () {
  "use strict";

  var host = document.getElementById("storeProductSheet");
  var sticky = document.getElementById("storeStickyBar");
  if (!host || !sticky) return;

  var SKUS = [
    {
      id: "metallic-duo-edition-250g",
      priceCents: 1390,
      stripeUrl: "https://buy.stripe.com/dRm00igwV5xJ7Pd6vZ5sA00",
      img: "assets/bag-metallic-duo-edition-250g.webp",
      weight: "250 g",
      edition: "METALLIC DUO EDITION",
      name: { en: "Metallic Duo Edition — 250 g", fi: "Metallic Duo Edition — 250 g" },
      short: { en: "Metallic Duo 250 g", fi: "Metallic Duo 250 g" },
      desc: {
        en: "Smart Café’s flagship 100% Arabica roast in a matte charcoal-black metallic pouch with Nordic Turquoise & Sakura Pink accents.",
        fi: "Smart Cafén lippulaiva-100 % Arabica -paahto mattamustassa metallinhohtoisessa pussissa."
      }
    },
    {
      id: "nordic-turquoise-250g",
      priceCents: 1290,
      stripeUrl: "https://buy.stripe.com/5kQ7sK3K9aS3fhFdYr5sA01",
      img: "assets/bag-metallic-turquoise-250g.webp",
      weight: "250 g",
      edition: "NORDIC TURQUOISE",
      name: { en: "Nordic Turquoise — 250 g", fi: "Nordic Turquoise — 250 g" },
      short: { en: "Nordic Turquoise 250 g", fi: "Nordic Turquoise 250 g" },
      desc: {
        en: "Clean, balanced Finnish-roasted 100% Arabica designed for bright morning filter or smooth espresso.",
        fi: "Puhdas, tasapainoinen suomalaispaahtoinen 100 % Arabica kirkkaaseen suodatinkahviin tai espressoon."
      }
    },
    {
      id: "sakura-pink-250g",
      priceCents: 1290,
      stripeUrl: "https://buy.stripe.com/eVq5kCgwVbW7d9x9Ib5sA02",
      img: "assets/bag-metallic-pink-250g.webp",
      weight: "250 g",
      edition: "SAKURA PINK EDITION",
      name: { en: "Sakura Pink — 250 g", fi: "Sakura Pink — 250 g" },
      short: { en: "Sakura Pink 250 g", fi: "Sakura Pink 250 g" },
      desc: {
        en: "Silky, aromatic 100% Arabica crafted to pair beautifully with creamy oat milk or iced lattes.",
        fi: "Silkkinen, aromikas 100 % Arabica erityisesti kauramaidon ja jäälattejen pariksi."
      }
    },
    {
      id: "lumi-duo-reserve-500g",
      priceCents: 2490,
      stripeUrl: "https://buy.stripe.com/4gM8wObcB6BN0mL07B5sA03",
      img: "assets/bag-metallic-duo-500g.webp",
      weight: "500 g",
      edition: "LUMI DUO RESERVE",
      name: { en: "Lumi Duo Reserve — 500 g", fi: "Lumi Duo Reserve — 500 g" },
      short: { en: "Lumi Duo 500 g", fi: "Lumi Duo 500 g" },
      desc: {
        en: "Generous 500 g matte charcoal-black pouch for daily home baristas and coffee lovers.",
        fi: "Reilu 500 g:n mattamusta pussi päivittäiseen kotibaristakäyttöön."
      }
    },
    {
      id: "office-blend-1kg",
      priceCents: 3290,
      stripeUrl: "https://buy.stripe.com/7sY00i80paS3d9x8E75sA04",
      img: "assets/bag-office-blend-1kg.webp",
      weight: "1 kg",
      edition: "OFFICE BLEND",
      name: { en: "Office Blend — 1 kg", fi: "Office Blend — 1 kg" },
      short: { en: "Office Blend 1 kg", fi: "Office Blend 1 kg" },
      desc: {
        en: "1 kg specialty Arabica bag for studios, teams and high-volume espresso or filter brewers.",
        fi: "1 kg:n erikois-Arabica-pussi toimistoille, tiimeille ja runsaaseen käyttöön."
      }
    },
    {
      id: "nordic-trio-discovery-box",
      priceCents: 3490,
      stripeUrl: "https://buy.stripe.com/8x2dR81C14tFd9xbQj5sA05",
      img: "assets/bag-metallic-duo-edition-250g.webp",
      weight: "3 × 250 g",
      edition: "NORDIC TRIO DISCOVERY",
      name: { en: "Nordic Trio Discovery Box — 3 × 250 g", fi: "Nordic Trio Discovery Box — 3 × 250 g" },
      short: { en: "Nordic Trio 3×250 g", fi: "Nordic Trio 3×250 g" },
      desc: {
        en: "All three 250 g editions packed in our matte-black Medium shipping box (310 × 230 × 125 mm).",
        fi: "Kaikki kolme 250 g:n erää pakattuna mattamustaan keskikokoiseen lähetyslaatikkoomme (310 × 230 × 125 mm)."
      }
    }
  ];

  var BOXES = [
    { key: "S", dim: "220 × 160 × 90 mm", en: "Small box (S)", fi: "Pieni laatikko (S)" },
    { key: "M", dim: "310 × 230 × 125 mm", en: "Medium box (M)", fi: "Keskikokoinen (M)" },
    { key: "L", dim: "420 × 320 × 240 mm", en: "Large box (L)", fi: "Iso laatikko (L)" }
  ];

  var COPY = {
    en: {
      kicker: "Quick product sheet · 100% Arabica",
      vatInline: "VAT included",
      thumbFront: "Front bag",
      thumbBack: "Back of bag",
      thumbBox: "Box S·M·L",
      pickEdition: "Choose coffee bag",
      pickGrind: "Grind",
      grindBeans: "Whole bean",
      grindFilter: "Filter ground",
      pickBox: "Matte-black shipping box",
      addTray: "Add to tray",
      checkoutNow: "Checkout · {price}",
      stickyAdd: "Add · {price}",
      stickyCheckout: "Checkout · {price}",
      decQty: "Decrease quantity",
      incQty: "Increase quantity",
      backAlt: "Back of the matte-black Smart Café coffee pouch with the Smart Café Finland Oy label",
      backTitle: "Back of package · Finland",
      backRoast: "100% Arabica · Roasted in Finland",
      backIng: "100% roasted coffee beans (allergen-free)",
      backVat: "13.5% Finnish VAT included",
      backSeller: "Smart Café Finland Oy · Y-tunnus 3657319-3",
      pillFront: "Front pouch",
      pillBack: "Back label",
      pillBox: "Matte-black box · {size}",
      addedMsg: "{name} added to tray"
    },
    fi: {
      kicker: "Pikatuotekortti · 100 % Arabica",
      vatInline: "sis. ALV 13,5 %",
      thumbFront: "Etupuoli",
      thumbBack: "Taustapuoli",
      thumbBox: "Laatikko S·M·L",
      pickEdition: "Valitse kahvipussi",
      pickGrind: "Jauhatus",
      grindBeans: "Kokonaiset pavut",
      grindFilter: "Suodatinjauhatus",
      pickBox: "Mattamusta lähetyslaatikko",
      addTray: "Lisää koriin",
      checkoutNow: "Maksa · {price}",
      stickyAdd: "Lisää · {price}",
      stickyCheckout: "Maksa · {price}",
      decQty: "Vähennä määrää",
      incQty: "Lisää määrää",
      backAlt: "Mattamustan Smart Café -kahvipussin taustapuoli, jossa Smart Café Finland Oy:n etiketti",
      backTitle: "Pakkauksen taustapuoli · Suomi",
      backRoast: "100 % Arabica · Paahdettu Suomessa",
      backIng: "100 % paahdetut kahvipavut (allergeeniton)",
      backVat: "sis. ALV 13,5 %",
      backSeller: "Smart Café Finland Oy · Y-tunnus 3657319-3",
      pillFront: "Pussin etupuoli",
      pillBack: "Taustaetiketti",
      pillBox: "Mattamusta laatikko · {size}",
      addedMsg: "{name} lisätty koriin"
    }
  };

  var st = {
    skuId: SKUS[0].id,
    view: "front",
    grind: "beans",
    box: "M",
    qty: 1
  };

  function getLang() {
    var l = (document.documentElement.getAttribute("lang") || "en").toLowerCase();
    return l.indexOf("fi") === 0 ? "fi" : "en";
  }
  function isPink() {
    return document.documentElement.getAttribute("data-theme") === "pink";
  }
  function t(k) {
    var l = getLang();
    return (COPY[l] && COPY[l][k]) || COPY.en[k] || k;
  }
  function money(cents) {
    var e = (Math.round(cents) / 100).toFixed(2);
    return getLang() === "fi" ? e.replace(".", ",") + " €" : "€" + e;
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function currentSku() {
    for (var i = 0; i < SKUS.length; i++) if (SKUS[i].id === st.skuId) return SKUS[i];
    return SKUS[0];
  }
  var BACK_IMG = "assets/pouch-back-matte-black.webp";

  function boxImgSrc() {
    return isPink() ? "assets/shipping-boxes-3-sizes-pink.webp" : "assets/shipping-boxes-3-sizes.webp";
  }

  function syncWithMainStoreAdd() {
    var sku = currentSku();
    var card = document.querySelector('#products .card[data-id="' + sku.id + '"]');
    if (card) {
      var gBtn = card.querySelector('[data-grind="' + st.grind + '"]');
      if (gBtn) gBtn.click();
      var addBtn = card.querySelector("[data-add]");
      if (addBtn) {
        for (var i = 0; i < st.qty; i++) addBtn.click();
      }
    }
    var boxRadio = document.querySelector('#storeBoxPicker .box-option[data-box-size="' + st.box + '"]');
    if (boxRadio) boxRadio.click();
  }

  function render() {
    var l = getLang();
    var sku = currentSku();
    var totalCents = sku.priceCents * st.qty;
    var skuName = sku.name[l] || sku.name.en;
    var skuDesc = sku.desc[l] || sku.desc.en;
    var bImg = boxImgSrc();

    var stageHtml = "";
    var pillTxt = "";
    if (st.view === "back") {
      pillTxt = t("pillBack");
      stageHtml =
        '<img class="ss-back-img" src="' + BACK_IMG + '" alt="' + esc(t("backAlt")) + '" width="1068" height="1830" decoding="async">' +
        '<p class="ss-back-caption">' + esc(sku.edition) + ' · ' + esc(sku.weight) + ' · ' + esc(t("backTitle")) + '</p>';
    } else if (st.view === "box") {
      pillTxt = t("pillBox").replace("{size}", st.box);
      stageHtml = '<img src="' + esc(bImg) + '" alt="Smart Café matte-black shipping boxes S M L" width="340" height="240" decoding="async">';
    } else {
      pillTxt = t("pillFront");
      stageHtml = '<img src="' + esc(sku.img) + '" alt="' + esc(skuName) + '" width="320" height="260" decoding="async">';
    }

    var skuCards = SKUS.map(function (item) {
      var on = item.id === sku.id;
      return '<button type="button" class="ss-opt" data-sheet-sku="' + esc(item.id) + '" aria-pressed="' + (on ? "true" : "false") + '">' +
        '<span class="ss-check" aria-hidden="true">✓</span>' +
        '<span>' + esc(item.short[l] || item.short.en) + '</span>' +
        '<small>' + esc(money(item.priceCents)) + ' · ' + esc(t("vatInline")) + '</small>' +
      '</button>';
    }).join("");

    var boxCards = BOXES.map(function (bx) {
      var on = st.box === bx.key;
      return '<button type="button" class="ss-opt" data-sheet-box="' + bx.key + '" aria-pressed="' + (on ? "true" : "false") + '">' +
        '<span class="ss-check" aria-hidden="true">✓</span>' +
        '<span>' + esc(bx[l] || bx.en) + '</span>' +
        '<small>' + esc(bx.dim) + '</small>' +
      '</button>';
    }).join("");

    host.innerHTML =
      '<div class="ss-grid">' +
        '<div class="ss-stage-wrap">' +
          '<div class="ss-stage" id="sheetHeroStage">' +
            '<span class="ss-stage-pill">' + esc(pillTxt) + '</span>' +
            stageHtml +
          '</div>' +
          '<div class="ss-thumbs" role="group" aria-label="Product gallery">' +
            '<button type="button" class="ss-thumb" data-sheet-thumb="front" aria-pressed="' + (st.view === "front" ? "true" : "false") + '">' +
              '<span class="ss-check" aria-hidden="true">✓</span>' +
              '<img src="' + esc(sku.img) + '" alt="" width="46" height="38" loading="eager" decoding="async">' +
              '<span>' + esc(t("thumbFront")) + '</span>' +
            '</button>' +
            '<button type="button" class="ss-thumb" data-sheet-thumb="back" aria-pressed="' + (st.view === "back" ? "true" : "false") + '">' +
              '<span class="ss-check" aria-hidden="true">✓</span>' +
              '<img class="ss-thumb-back-img" src="' + BACK_IMG + '" alt="" width="46" height="38" loading="eager" decoding="async">' +
              '<span>' + esc(t("thumbBack")) + '</span>' +
            '</button>' +
            '<button type="button" class="ss-thumb" data-sheet-thumb="box" aria-pressed="' + (st.view === "box" ? "true" : "false") + '">' +
              '<span class="ss-check" aria-hidden="true">✓</span>' +
              '<img src="' + esc(bImg) + '" alt="" width="46" height="38" loading="eager" decoding="async">' +
              '<span>' + esc(t("thumbBox")) + '</span>' +
            '</button>' +
          '</div>' +
        '</div>' +
        '<div class="ss-info">' +
          '<p class="ss-kicker">' + esc(t("kicker")) + '</p>' +
          '<h3 class="ss-title" id="sheetTitle">' + esc(skuName) + '</h3>' +
          '<div class="price-row">' +
            '<p class="price" id="sheetPrice">' + esc(money(sku.priceCents)) + '</p>' +
            '<span class="price-vat-inline" id="sheetVatInline">' + esc(t("vatInline")) + '</span>' +
          '</div>' +
          '<p class="ss-desc">' + esc(skuDesc) + '</p>' +
          '<div>' +
            '<span class="ss-group-label">' + esc(t("pickEdition")) + '</span>' +
            '<div class="ss-opt-grid">' + skuCards + '</div>' +
          '</div>' +
          '<div>' +
            '<span class="ss-group-label">' + esc(t("pickGrind")) + '</span>' +
            '<div class="ss-opt-grid">' +
              '<button type="button" class="ss-opt" data-sheet-grind="beans" aria-pressed="' + (st.grind === "beans" ? "true" : "false") + '"><span class="ss-check" aria-hidden="true">✓</span><span>' + esc(t("grindBeans")) + '</span></button>' +
              '<button type="button" class="ss-opt" data-sheet-grind="filter" aria-pressed="' + (st.grind === "filter" ? "true" : "false") + '"><span class="ss-check" aria-hidden="true">✓</span><span>' + esc(t("grindFilter")) + '</span></button>' +
            '</div>' +
          '</div>' +
          '<div>' +
            '<span class="ss-group-label">' + esc(t("pickBox")) + '</span>' +
            '<div class="ss-opt-grid ss-opt-grid--3">' + boxCards + '</div>' +
          '</div>' +
          '<div class="ss-actions">' +
            '<a class="btn primary" id="sheetStripeBtn" href="' + esc(sku.stripeUrl) + '" target="_blank" rel="noopener noreferrer">' + esc(t("checkoutNow").replace("{price}", money(totalCents))) + '</a>' +
            '<button type="button" class="btn ghost" data-sheet-add="1">' + esc(t("addTray")) + '</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    /* Sticky mobile bottom thumb bar (<=768px) */
    document.body.classList.add("store-has-sticky");
    sticky.innerHTML =
      '<div class="ss-qty">' +
        '<button type="button" id="storeStickyDec" data-sticky-q="-1" aria-label="' + esc(t("decQty")) + '">−</button>' +
        '<output id="storeStickyQty" aria-live="polite">' + st.qty + '</output>' +
        '<button type="button" id="storeStickyInc" data-sticky-q="1" aria-label="' + esc(t("incQty")) + '">+</button>' +
      '</div>' +
      '<button type="button" class="ss-sticky-add" data-sheet-add="1">' + esc(t("stickyAdd").replace("{price}", money(totalCents))) + '</button>' +
      '<a class="ss-sticky-checkout" href="' + esc(sku.stripeUrl) + '" target="_blank" rel="noopener noreferrer">' + esc(t("stickyCheckout").replace("{price}", money(totalCents))) + '</a>';
  }

  function onClick(e) {
    var btn = e.target && e.target.closest ? e.target.closest("button") : null;
    if (!btn) return;
    if (btn.hasAttribute("data-sheet-thumb")) {
      st.view = btn.getAttribute("data-sheet-thumb");
      render();
      return;
    }
    if (btn.hasAttribute("data-sheet-sku")) {
      st.skuId = btn.getAttribute("data-sheet-sku");
      st.view = "front";
      render();
      return;
    }
    if (btn.hasAttribute("data-sheet-grind")) {
      st.grind = btn.getAttribute("data-sheet-grind");
      render();
      return;
    }
    if (btn.hasAttribute("data-sheet-box")) {
      st.box = btn.getAttribute("data-sheet-box");
      st.view = "box";
      var boxRadio = document.querySelector('#storeBoxPicker .box-option[data-box-size="' + st.box + '"]');
      if (boxRadio) boxRadio.click();
      render();
      return;
    }
    if (btn.hasAttribute("data-sticky-q")) {
      var d = parseInt(btn.getAttribute("data-sticky-q"), 10) || 0;
      st.qty = Math.max(1, Math.min(20, st.qty + d));
      render();
      return;
    }
    if (btn.hasAttribute("data-sheet-add")) {
      syncWithMainStoreAdd();
      btn.textContent = "✓";
      setTimeout(render, 900);
    }
  }

  host.addEventListener("click", onClick);
  sticky.addEventListener("click", onClick);

  var lastLang = getLang();
  var lastTheme = document.documentElement.getAttribute("data-theme");
  new MutationObserver(function () {
    var nl = getLang();
    var nt = document.documentElement.getAttribute("data-theme");
    if (nl !== lastLang || nt !== lastTheme) {
      lastLang = nl;
      lastTheme = nt;
      render();
    }
  }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang", "data-theme"] });

  render();
})();
