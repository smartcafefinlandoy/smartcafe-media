/* Smart Café Store — Homepage-Style Drag-to-Explore Carousel + Interactive S/M/L Box Selector (€0 in-house)
   Keeps all 6 live Stripe Payment Links 1-to-1 with STRIPE_CATALOG_LIVE.json,
   100% still grounded pouches & boxes, zero artificial motion, EN & FI parity, Turq & Pink themes. */
(function () {
  "use strict";

  var host = document.getElementById("storeProductSheet");
  var sticky = document.getElementById("storeStickyBar");
  if (!host || !sticky) return;

  var SKUS = [
    {
      id: "metallic-duo-edition-250g",
      num: "01",
      priceCents: 1390,
      stripeUrl: "https://buy.stripe.com/00w7sKcgFgcnd9xcUn5sA06",
      img: "assets/bag-metallic-duo-edition-250g.webp",
      weight: "250 g",
      defaultBox: "S",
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
      num: "02",
      priceCents: 1290,
      stripeUrl: "https://buy.stripe.com/bJe8wO4Od5xJedB2fJ5sA0a",
      img: "assets/bag-metallic-turquoise-250g.webp",
      weight: "250 g",
      defaultBox: "S",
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
      num: "03",
      priceCents: 1290,
      stripeUrl: "https://buy.stripe.com/eVqbJ04Od2lxfhFaMf5sA0e",
      img: "assets/bag-metallic-pink-250g.webp",
      weight: "250 g",
      defaultBox: "S",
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
      num: "04",
      priceCents: 1490,
      stripeUrl: "https://buy.stripe.com/14A5kC1C1gcn8ThaMf5sA0i",
      img: "assets/bag-metallic-duo-500g.webp",
      weight: "500 g",
      defaultBox: "M",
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
      num: "05",
      priceCents: 3490,
      stripeUrl: "https://buy.stripe.com/dRmcN4dkJ5xJedB4nR5sA0q",
      img: "assets/bag-office-blend-1kg.webp",
      weight: "1 kg",
      defaultBox: "L",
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
      num: "06",
      priceCents: 3490,
      stripeUrl: "https://buy.stripe.com/dRmdR8dkJe4f3yX7A35sA0m",
      img: "assets/bag-nordic-trio-3x250g.webp",
      weight: "3 × 250 g",
      defaultBox: "M",
      edition: "NORDIC TRIO DISCOVERY",
      name: { en: "Nordic Trio Discovery Box — 3 × 250 g", fi: "Nordic Trio Discovery Box — 3 × 250 g" },
      short: { en: "Nordic Trio 3×250 g", fi: "Nordic Trio 3×250 g" },
      desc: {
        en: "All three 250 g editions packed in our matte-black Medium shipping box (310 × 230 × 125 mm).",
        fi: "Kaikki kolme 250 g:n erää pakattuna mattamustaan keskikokoiseen lähetyslaatikkoomme (310 × 230 × 125 mm)."
      }
    }
  ];

  var POSTI_RATES = {
    fi:      { S: 890,  M: 1090, L: 1690 },
    baltics: { S: 1290, M: 1590, L: 1890 },
    eu1:     { S: 2190, M: 2290, L: 3190 },
    eu2:     { S: 2590, M: 2690, L: 3990 }
  };
  var POSTI_REGIONS = [
    { key: "fi",      en: "Finland",   fi: "Suomi" },
    { key: "baltics", en: "Baltics",   fi: "Baltia" },
    { key: "eu1",     en: "EU Zone 1", fi: "EU 1" },
    { key: "eu2",     en: "EU Zone 2", fi: "EU 2" }
  ];
  var POSTI_STRIPE_URLS = {
      "metallic-duo-edition-250g": {
          "fi": "https://buy.stripe.com/00w7sKcgFgcnd9xcUn5sA06",
          "baltics": "https://buy.stripe.com/aFa14m3K90dp1qP3jN5sA07",
          "eu1": "https://buy.stripe.com/28E4gy6WlbW70mLaMf5sA08",
          "eu2": "https://buy.stripe.com/8x27sK5Sh7FR6L92fJ5sA09"
      },
      "nordic-turquoise-250g": {
          "fi": "https://buy.stripe.com/bJe8wO4Od5xJedB2fJ5sA0a",
          "baltics": "https://buy.stripe.com/fZu6oG3K9bW76L94nR5sA0b",
          "eu1": "https://buy.stripe.com/00w14ma8xbW76L93jN5sA0c",
          "eu2": "https://buy.stripe.com/00wbJ05Sh3pB9Xl2fJ5sA0d"
      },
      "sakura-pink-250g": {
          "fi": "https://buy.stripe.com/eVqbJ04Od2lxfhFaMf5sA0e",
          "baltics": "https://buy.stripe.com/7sY7sKbcB9NZ4D15rV5sA0f",
          "eu1": "https://buy.stripe.com/4gM6oGeoN2lx6L91bF5sA0g",
          "eu2": "https://buy.stripe.com/cNifZg5Sh8JV6L92fJ5sA0h"
      },
      "lumi-duo-reserve-500g": {
          "fi": "https://buy.stripe.com/14A5kC1C1gcn8ThaMf5sA0i",
          "baltics": "https://buy.stripe.com/5kQeVceoN1ht8Th4nR5sA0j",
          "eu1": "https://buy.stripe.com/cNidR81C15xJ5H52fJ5sA0k",
          "eu2": "https://buy.stripe.com/dRm5kCeoN0dp1qP1bF5sA0l"
      },
      "nordic-trio-discovery-box": {
          "fi": "https://buy.stripe.com/dRmdR8dkJe4f3yX7A35sA0m",
          "baltics": "https://buy.stripe.com/6oUcN43K90dp0mLg6z5sA0n",
          "eu1": "https://buy.stripe.com/cNi8wO3K9e4f5H57A35sA0o",
          "eu2": "https://buy.stripe.com/4gM5kCdkJd0b9Xl7A35sA0p"
      },
      "office-blend-1kg": {
          "fi": "https://buy.stripe.com/dRmcN4dkJ5xJedB4nR5sA0q",
          "baltics": "https://buy.stripe.com/bJe7sKbcBgcn5H5aMf5sA0r",
          "eu1": "https://buy.stripe.com/8x26oG1C1d0b8ThcUn5sA0s",
          "eu2": "https://buy.stripe.com/00w00i5Sh4tFb1p4nR5sA0t"
      }
  };
  var BOXES = [
    {
      key: "S",
      num: "01",
      dim: "220 × 160 × 90 mm",
      fitsEn: "Fits 1–2 × 250 g bags",
      fitsFi: "Sopii 1–2 × 250 g pusseille",
      en: "Small box (S)",
      fi: "Pieni laatikko (S)",
      imgTurq: "assets/box-s-turq.webp",
      imgPink: "assets/box-s-pink.webp"
    },
    {
      key: "M",
      num: "02",
      dim: "310 × 230 × 125 mm",
      fitsEn: "Fits 3–6 × 250 g or 2 × 500 g",
      fitsFi: "Sopii 3–6 × 250 g tai 2 × 500 g",
      en: "Medium box (M)",
      fi: "Keskikokoinen (M)",
      imgTurq: "assets/box-m-turq.webp",
      imgPink: "assets/box-m-pink.webp"
    },
    {
      key: "L",
      num: "03",
      dim: "420 × 320 × 240 mm",
      fitsEn: "Fits 6+ bags or 1 kg Office Blend",
      fitsFi: "Sopii 6+ pussille tai 1 kg Office Blendille",
      en: "Large / B2B box (L)",
      fi: "Iso / B2B laatikko (L)",
      imgTurq: "assets/box-l-turq.webp",
      imgPink: "assets/box-l-pink.webp"
    }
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
      pickRegion: "Posti shipping region",
      pickBox: "Matte-black shipping box (Posti S · M · L)",
      addTray: "Add to tray",
      checkoutNow: "Checkout · {price}",
      stickyAdd: "Add · {price}",
      stickyCheckout: "Checkout · {price}",
      decQty: "Decrease quantity",
      incQty: "Increase quantity",
      backAlt: "Back of the matte-black Smart Café coffee pouch with the Smart Café Finland Oy label",
      backTitle: "Back of package · Finland",
      pillFront: "Front pouch · {num}/06",
      pillBack: "Back label · {num}/06",
      pillBox: "Matte-black box · {size}",
      dragCue: "DRAG TO EXPLORE",
      boxSelectedSummary: "Selected box: {size} ({dim}) · Posti {region} {ship} (paid at Stripe Checkout)",
      boxMatched: "Matched to this product",
      boxForS: "For 250 g pouches",
      boxForM: "For 500 g & Trio",
      boxForL: "For 1 kg / B2B",
      prevItem: "Previous item",
      nextItem: "Next item",
      rulerAriaSku: "Choose coffee bag 01 to 06",
      rulerAriaBox: "Choose shipping box size S, M or L",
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
      pickRegion: "Postin toimitusalue",
      pickBox: "Mattamusta lähetyslaatikko (Posti S · M · L)",
      addTray: "Lisää koriin",
      checkoutNow: "Maksa · {price}",
      stickyAdd: "Lisää · {price}",
      stickyCheckout: "Maksa · {price}",
      decQty: "Vähennä määrää",
      incQty: "Lisää määrää",
      backAlt: "Mattamustan Smart Café -kahvipussin taustapuoli, jossa Smart Café Finland Oy:n etiketti",
      backTitle: "Pakkauksen taustapuoli · Suomi",
      pillFront: "Pussin etupuoli · {num}/06",
      pillBack: "Taustaetiketti · {num}/06",
      pillBox: "Mattamusta laatikko · {size}",
      dragCue: "VEDÄ TUTKIAKSESI",
      boxSelectedSummary: "Valittu laatikko: {size} ({dim}) · Posti {region} {ship} (maksetaan Stripe-kassalla)",
      boxMatched: "Valittu tälle tuotteelle",
      boxForS: "250 g pusseille",
      boxForM: "500 g & Trio",
      boxForL: "1 kg / B2B",
      prevItem: "Edellinen tuote",
      nextItem: "Seuraava tuote",
      rulerAriaSku: "Valitse kahvipussi 01–06",
      rulerAriaBox: "Valitse lähetyslaatikon koko S, M tai L",
      addedMsg: "{name} lisätty koriin"
    }
  };

  function loadSavedRegion() {
    try {
      var r = localStorage.getItem("sc-store-region") || "fi";
      return POSTI_RATES[r] ? r : "fi";
    } catch (e) { return "fi"; }
  }
  var st = {
    skuId: SKUS[0].id,
    view: "front",
    grind: "beans",
    box: SKUS[0].defaultBox,
    boxManual: false,
    region: loadSavedRegion(),
    qty: 1
  };
  function regionLabel(reg, l) {
    for (var i = 0; i < POSTI_REGIONS.length; i++) {
      if (POSTI_REGIONS[i].key === reg) return POSTI_REGIONS[i][l] || POSTI_REGIONS[i].en;
    }
    return l === "fi" ? "Suomi" : "Finland";
  }
  function postiRateCents(reg, boxKey) {
    var r = POSTI_RATES[reg || st.region] || POSTI_RATES.fi;
    return r[boxKey || st.box] || r.S;
  }
  function stripeUrlFor(skuId, reg) {
    var m = POSTI_STRIPE_URLS[skuId];
    return (m && (m[reg || st.region] || m.fi)) || currentSku().stripeUrl;
  }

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
  function skuIndex() {
    for (var i = 0; i < SKUS.length; i++) if (SKUS[i].id === st.skuId) return i;
    return 0;
  }
  function currentSku() {
    return SKUS[skuIndex()];
  }
  function boxIndex() {
    for (var i = 0; i < BOXES.length; i++) if (BOXES[i].key === st.box) return i;
    return 1;
  }
  function currentBox() {
    return BOXES[boxIndex()];
  }
  function boxItemImg(b) {
    return isPink() ? b.imgPink : b.imgTurq;
  }
  function boxGroupImg() {
    return isPink() ? "assets/shipping-boxes-3-sizes-pink.webp" : "assets/shipping-boxes-3-sizes.webp";
  }
  var BACK_IMG = "assets/pouch-back-matte-black.webp";

  function syncBoxRadio() {
    return; /* showcase carousel is browse-only */
    var boxRadio = document.querySelector('#storeBoxPicker .box-option[data-box-size="' + st.box + '"]');
    if (boxRadio && boxRadio.getAttribute("aria-checked") !== "true") {
      boxRadio.click();
    }
  }

  function selectSkuByIndex(idx) {
    var wrapped = ((idx % SKUS.length) + SKUS.length) % SKUS.length;
    var next = SKUS[wrapped];
    st.skuId = next.id;
    if (!st.boxManual) {
      st.box = next.defaultBox;
      syncBoxRadio();
    }
    render();
  }

  function selectBoxByIndex(idx, manual) {
    var wrapped = ((idx % BOXES.length) + BOXES.length) % BOXES.length;
    st.box = BOXES[wrapped].key;
    if (manual) st.boxManual = true;
    syncBoxRadio();
    render();
  }

  function stepCarousel(delta) {
    if (st.view === "box") {
      selectBoxByIndex(boxIndex() + delta, true);
    } else {
      selectSkuByIndex(skuIndex() + delta);
    }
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
    syncBoxRadio();
  }

  function render() {
    var l = getLang();
    var sIdx = skuIndex();
    var sku = SKUS[sIdx];
    var bIdx = boxIndex();
    var box = BOXES[bIdx];
    var skuShipCents = postiRateCents(st.region, sku.defaultBox);
    var selBoxShipCents = postiRateCents(st.region, box.key);
    var totalCents = sku.priceCents * st.qty;
    var checkoutTotalCents = totalCents + skuShipCents;
    var checkoutUrl = stripeUrlFor(sku.id, st.region);
    var skuName = sku.name[l] || sku.name.en;
    var skuDesc = sku.desc[l] || sku.desc.en;
    var boxThumbImg = boxGroupImg();

    var stageHtml = "";
    var pillTxt = "";
    var rulerHtml = "";
    var boxMetaHtml = "";

    if (st.view === "box") {
      var prevB = BOXES[(bIdx - 1 + BOXES.length) % BOXES.length];
      var nextB = BOXES[(bIdx + 1) % BOXES.length];
      pillTxt = t("pillBox").replace("{size}", box.key);

      stageHtml =
        '<div class="ss-carousel ss-carousel--box" data-ss-carousel="box">' +
          '<button type="button" class="ss-peek ss-peek--prev" data-carousel-step="-1" aria-label="' + esc(t("prevItem") + ": " + (prevB[l] || prevB.en)) + '">' +
            '<img src="' + esc(boxItemImg(prevB)) + '" alt="" width="200" height="150" decoding="async">' +
            '<span class="ss-peek-tag">' + esc(prevB.key) + '</span>' +
          '</button>' +
          '<div class="ss-carousel-active" data-box-active="' + esc(box.key) + '">' +
            '<img class="ss-active-box-img" src="' + esc(boxItemImg(box)) + '" alt="' + esc((box[l] || box.en) + " · " + box.dim) + '" width="640" height="480" decoding="async">' +
          '</div>' +
          '<button type="button" class="ss-peek ss-peek--next" data-carousel-step="1" aria-label="' + esc(t("nextItem") + ": " + (nextB[l] || nextB.en)) + '">' +
            '<img src="' + esc(boxItemImg(nextB)) + '" alt="" width="200" height="150" decoding="async">' +
            '<span class="ss-peek-tag">' + esc(nextB.key) + '</span>' +
          '</button>' +
        '</div>';

      var boxStops = BOXES.map(function (b, idx) {
        var on = idx === bIdx;
        return (
          '<button type="button" class="ss-ruler-btn" data-ruler-box="' + idx + '" aria-current="' + (on ? "true" : "false") + '">' +
            '<span class="ss-ruler-num">' + esc(b.num) + '</span><span class="ss-ruler-dot">·</span><span>' + esc(b.key) + '</span>' +
          '</button>'
        );
      }).join("");

      var pillPctBox = (bIdx * 100).toFixed(2);
      rulerHtml =
        '<div class="ss-scrubber-bar" data-scrubber-mode="box">' +
          '<div class="ss-drag-cue" aria-hidden="true"><i></i><span>' + esc(t("dragCue")) + '</span></div>' +
          '<div class="ss-ruler ss-ruler--box" data-ss-ruler="box" role="group" aria-label="' + esc(t("rulerAriaBox")) + '" style="--ss-stops:3;--ss-idx:' + bIdx + '">' +
            '<span class="ss-ruler-pill" style="transform:translateX(' + pillPctBox + '%)"></span>' +
            boxStops +
          '</div>' +
        '</div>';

      var shipTxt = "Posti " + regionLabel(st.region, l) + " " + money(selBoxShipCents);
      var fitsTxt = l === "fi" ? box.fitsFi : box.fitsEn;
      boxMetaHtml =
        '<div class="ss-box-meta" id="ssBoxMeta" data-selected-box="' + esc(box.key) + '">' +
          '<div class="ss-box-meta-row">' +
            '<strong>' + esc(box[l] || box.en) + '</strong>' +
            '<span class="ss-box-dim">' + esc(box.dim) + '</span>' +
          '</div>' +
          '<div class="ss-box-meta-sub">' +
            '<span>' + esc(fitsTxt) + '</span>' +
            '<span aria-hidden="true">·</span>' +
            '<span>' + esc(shipTxt) + '</span>' +
          '</div>' +
        '</div>';
    } else {
      var prevS = SKUS[(sIdx - 1 + SKUS.length) % SKUS.length];
      var nextS = SKUS[(sIdx + 1) % SKUS.length];
      pillTxt = (st.view === "back" ? t("pillBack") : t("pillFront")).replace("{num}", sku.num);

      var centerVisual = st.view === "back"
        ? '<img class="ss-back-img" src="' + BACK_IMG + '" alt="' + esc(t("backAlt")) + '" width="1068" height="1830" decoding="async">' +
          '<p class="ss-back-caption">' + esc(sku.edition) + ' · ' + esc(sku.weight) + ' · ' + esc(t("backTitle")) + '</p>'
        : '<img class="ss-active-bag-img" src="' + esc(sku.img) + '" alt="' + esc(skuName) + '" width="960" height="720" decoding="async">';

      stageHtml =
        '<div class="ss-carousel ss-carousel--sku' + (st.view === "back" ? " is-back" : "") + '" data-ss-carousel="sku">' +
          '<button type="button" class="ss-peek ss-peek--prev" data-carousel-step="-1" aria-label="' + esc(t("prevItem") + ": " + (prevS.short[l] || prevS.short.en)) + '">' +
            '<img src="' + esc(prevS.img) + '" alt="" width="180" height="140" decoding="async">' +
            '<span class="ss-peek-tag">' + esc(prevS.num) + '</span>' +
          '</button>' +
          '<div class="ss-carousel-active" data-sku-active="' + esc(sku.id) + '">' +
            centerVisual +
          '</div>' +
          '<button type="button" class="ss-peek ss-peek--next" data-carousel-step="1" aria-label="' + esc(t("nextItem") + ": " + (nextS.short[l] || nextS.short.en)) + '">' +
            '<img src="' + esc(nextS.img) + '" alt="" width="180" height="140" decoding="async">' +
            '<span class="ss-peek-tag">' + esc(nextS.num) + '</span>' +
          '</button>' +
        '</div>';

      var skuStops = SKUS.map(function (item, idx) {
        var on = idx === sIdx;
        return (
          '<button type="button" class="ss-ruler-btn" data-ruler-sku="' + idx + '" aria-current="' + (on ? "true" : "false") + '" aria-label="' + esc(item.num + " " + (item.name[l] || item.name.en)) + '">' +
            esc(item.num) +
          '</button>'
        );
      }).join("");

      var pillPctSku = (sIdx * 100).toFixed(2);
      rulerHtml =
        '<div class="ss-scrubber-bar" data-scrubber-mode="sku">' +
          '<div class="ss-drag-cue" aria-hidden="true"><i></i><span>' + esc(t("dragCue")) + '</span></div>' +
          '<div class="ss-ruler ss-ruler--sku" data-ss-ruler="sku" role="group" aria-label="' + esc(t("rulerAriaSku")) + '" style="--ss-stops:6;--ss-idx:' + sIdx + '">' +
            '<span class="ss-ruler-pill" style="transform:translateX(' + pillPctSku + '%)"></span>' +
            skuStops +
          '</div>' +
        '</div>';
    }

    var skuCards = SKUS.map(function (item) {
      var on = item.id === sku.id;
      return (
        '<button type="button" class="ss-opt" data-sheet-sku="' + esc(item.id) + '" aria-pressed="' + (on ? "true" : "false") + '">' +
          '<span class="ss-check" aria-hidden="true">✓</span>' +
          '<span>' + esc(item.short[l] || item.short.en) + '</span>' +
          '<small>' + esc(money(item.priceCents)) + ' · ' + esc(t("vatInline")) + '</small>' +
        '</button>'
      );
    }).join("");

    var regionBtns = POSTI_REGIONS.map(function (r) {
      var on = r.key === st.region;
      return (
        '<button type="button" class="ss-opt" data-sheet-region="' + r.key + '" aria-pressed="' + (on ? "true" : "false") + '">' +
          '<span class="ss-check" aria-hidden="true">✓</span>' +
          '<span>' + esc(r[l] || r.en) + '</span>' +
          '<small>' + esc(money(postiRateCents(r.key, sku.defaultBox))) + '</small>' +
        '</button>'
      );
    }).join("");

    /* Box selection is locked to the SKU's matched box (sku.defaultBox): the other
       sizes are informational only, so the sheet can never disagree with Stripe. */
    var boxCards = BOXES.map(function (b) {
      var on = b.key === sku.defaultBox;
      var shipShort = "Posti " + money(postiRateCents(st.region, b.key));
      var hint = on ? t("boxMatched") : t("boxFor" + b.key);
      if (on) {
        return (
          '<button type="button" class="ss-opt ss-opt--box-matched" data-sheet-box="' + b.key + '" data-box-matched="true" aria-pressed="true">' +
            '<span class="ss-check" aria-hidden="true">✓</span>' +
            '<span>' + esc(b[l] || b.en) + '</span>' +
            '<small>' + esc(b.dim) + ' · ' + esc(shipShort) + '</small>' +
            '<small class="ss-box-hint ss-box-hint--matched">✓ ' + esc(hint) + '</small>' +
          '</button>'
        );
      }
      return (
        '<button type="button" class="ss-opt ss-opt--box-locked" data-sheet-box="' + b.key + '" data-box-matched="false" aria-pressed="false" disabled aria-disabled="true" tabindex="-1" style="opacity:.55;cursor:default;pointer-events:none">' +
          '<span class="ss-check" aria-hidden="true" style="visibility:hidden">✓</span>' +
          '<span>' + esc(b[l] || b.en) + '</span>' +
          '<small>' + esc(b.dim) + ' · ' + esc(shipShort) + '</small>' +
          '<small class="ss-box-hint">' + esc(hint) + '</small>' +
        '</button>'
      );
    }).join("");

    var matchedBox = BOXES.filter(function (b) { return b.key === sku.defaultBox; })[0] || BOXES[0];
    var selShip = money(skuShipCents);
    var boxSummaryLine = t("boxSelectedSummary")
      .replace("{size}", matchedBox.key)
      .replace("{dim}", matchedBox.dim)
      .replace("{region}", regionLabel(st.region, l))
      .replace("{ship}", selShip);

    host.innerHTML =
      '<div class="ss-grid">' +
        '<div class="ss-stage-wrap">' +
          '<div class="ss-stage" id="ssCarouselStage" tabindex="0" aria-roledescription="carousel" aria-label="' + esc(st.view === "box" ? t("rulerAriaBox") : t("rulerAriaSku")) + '">' +
            '<span class="ss-stage-pill">' + esc(pillTxt) + '</span>' +
            stageHtml +
          '</div>' +
          rulerHtml +
          boxMetaHtml +
          '<div class="ss-thumbs" role="group" aria-label="Product views">' +
            '<button type="button" class="ss-thumb" data-sheet-thumb="front" aria-pressed="' + (st.view === "front" ? "true" : "false") + '">' +
              '<span class="ss-check" aria-hidden="true">✓</span>' +
              '<img src="' + esc(sku.img) + '" alt="" width="46" height="38">' +
              '<span>' + esc(t("thumbFront")) + '</span>' +
            '</button>' +
            '<button type="button" class="ss-thumb" data-sheet-thumb="back" aria-pressed="' + (st.view === "back" ? "true" : "false") + '">' +
              '<span class="ss-check" aria-hidden="true">✓</span>' +
              '<img class="ss-thumb-back-img" src="' + BACK_IMG + '" alt="" width="46" height="38">' +
              '<span>' + esc(t("thumbBack")) + '</span>' +
            '</button>' +
            '<button type="button" class="ss-thumb" data-sheet-thumb="box" aria-pressed="' + (st.view === "box" ? "true" : "false") + '">' +
              '<span class="ss-check" aria-hidden="true">✓</span>' +
              '<img src="' + esc(boxThumbImg) + '" alt="" width="46" height="38">' +
              '<span>' + esc(t("thumbBox")) + '</span>' +
            '</button>' +
          '</div>' +
        '</div>' +
        '<div class="ss-info">' +
          '<p class="ss-kicker">' + esc(t("kicker")) + '</p>' +
          '<h2 class="ss-title">' + esc(skuName) + '</h2>' +
          '<div class="price-row">' +
            '<span class="price">' + esc(money(sku.priceCents)) + '</span>' +
            '<span class="price-vat-inline">' + esc(t("vatInline")) + '</span>' +
          '</div>' +
          '<p class="ss-desc">' + esc(skuDesc) + '</p>' +
          '<div>' +
            '<span class="ss-group-label">' + esc(t("pickEdition")) + '</span>' +
            '<div class="ss-opt-grid">' + skuCards + '</div>' +
          '</div>' +
          '<div>' +
            '<span class="ss-group-label">' + esc(t("pickGrind")) + '</span>' +
            '<div class="ss-opt-grid">' +
              '<button type="button" class="ss-opt" data-sheet-grind="beans" aria-pressed="' + (st.grind === "beans" ? "true" : "false") + '">' +
                '<span class="ss-check" aria-hidden="true">✓</span>' +
                '<span>' + esc(t("grindBeans")) + '</span>' +
              '</button>' +
              '<button type="button" class="ss-opt" data-sheet-grind="filter" aria-pressed="' + (st.grind === "filter" ? "true" : "false") + '">' +
                '<span class="ss-check" aria-hidden="true">✓</span>' +
                '<span>' + esc(t("grindFilter")) + '</span>' +
              '</button>' +
            '</div>' +
          '</div>' +
          '<div>' +
            '<span class="ss-group-label">' + esc(t("pickRegion")) + '</span>' +
            '<div class="ss-opt-grid">' + regionBtns + '</div>' +
          '</div>' +
          '<div>' +
            '<span class="ss-group-label">' + esc(t("pickBox")) + '</span>' +
            '<div class="ss-opt-grid ss-opt-grid--3">' + boxCards + '</div>' +
            '<p class="ss-box-summary-pill" id="ssBoxSummary">' + esc(boxSummaryLine) + '</p>' +
          '</div>' +
          '<div class="ss-actions">' +
            '<button type="button" class="btn ghost" data-sheet-add="1">' + esc(t("addTray")) + '</button>' +
            '<a class="btn primary stripe-buy" href="' + esc(checkoutUrl) + '" target="_blank" rel="noopener noreferrer">' + esc(t("checkoutNow").replace("{price}", money(checkoutTotalCents))) + '</a>' +
          '</div>' +
        '</div>' +
      '</div>';

    document.body.classList.add("store-has-sticky");
    sticky.innerHTML =
      '<div class="ss-qty" role="group" aria-label="Quantity">' +
        '<button type="button" data-sticky-q="-1" aria-label="' + esc(t("decQty")) + '">−</button>' +
        '<output>' + st.qty + '</output>' +
        '<button type="button" data-sticky-q="1" aria-label="' + esc(t("incQty")) + '">+</button>' +
      '</div>' +
      '<button type="button" class="ss-sticky-add" data-sheet-add="1">' + esc(t("stickyAdd").replace("{price}", money(totalCents))) + '</button>' +
      '<a class="ss-sticky-checkout" href="' + esc(checkoutUrl) + '" target="_blank" rel="noopener noreferrer">' + esc(t("stickyCheckout").replace("{price}", money(checkoutTotalCents))) + '</a>';
  }

  /* Smooth horizontal touch & mouse drag on the stage + live scrubbing on the numbered ruler */
  var drag = { active: false, mode: "", startX: 0, startY: 0, moved: false };

  function handleRulerPointer(clientX, rulerEl) {
    var rect = rulerEl.getBoundingClientRect();
    if (!rect.width) return;
    var ratio = Math.max(0, Math.min(0.9999, (clientX - rect.left) / rect.width));
    var rMode = rulerEl.getAttribute("data-ss-ruler");
    if (rMode === "box") {
      var bi = Math.floor(ratio * BOXES.length);
      if (bi !== boxIndex()) selectBoxByIndex(bi, true);
    } else {
      var si = Math.floor(ratio * SKUS.length);
      if (si !== skuIndex()) selectSkuByIndex(si);
    }
  }

  host.addEventListener("pointerdown", function (e) {
    if (e.button && e.button !== 0) return;
    var ruler = e.target && e.target.closest ? e.target.closest("[data-ss-ruler]") : null;
    if (ruler) {
      drag = { active: true, mode: "ruler", startX: e.clientX, startY: e.clientY, moved: false, ruler: ruler };
      handleRulerPointer(e.clientX, ruler);
      return;
    }
    var stage = e.target && e.target.closest ? e.target.closest("#ssCarouselStage") : null;
    if (stage && !(e.target.closest && e.target.closest("button[data-carousel-step]"))) {
      drag = { active: true, mode: "stage", startX: e.clientX, startY: e.clientY, moved: false };
    }
  });

  window.addEventListener("pointermove", function (e) {
    if (!drag.active) return;
    if (drag.mode === "ruler" && drag.ruler) {
      handleRulerPointer(e.clientX, drag.ruler);
      return;
    }
    if (drag.mode === "stage") {
      var dx = e.clientX - drag.startX;
      var dy = e.clientY - drag.startY;
      if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy) * 1.15) {
        drag.active = false;
        drag.moved = true;
        stepCarousel(dx < 0 ? 1 : -1);
      }
    }
  }, { passive: true });

  window.addEventListener("pointerup", function () {
    drag.active = false;
  });
  window.addEventListener("pointercancel", function () {
    drag.active = false;
  });

  host.addEventListener("keydown", function (e) {
    var stage = e.target && e.target.closest ? e.target.closest("#ssCarouselStage") : null;
    if (!stage) return;
    if (e.key === "ArrowRight") { e.preventDefault(); stepCarousel(1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); stepCarousel(-1); }
  });

  function onClick(e) {
    var btn = e.target && e.target.closest ? e.target.closest("button") : null;
    if (!btn) return;
    if (btn.hasAttribute("data-carousel-step")) {
      var step = parseInt(btn.getAttribute("data-carousel-step"), 10) || 0;
      if (step) stepCarousel(step);
      return;
    }
    if (btn.hasAttribute("data-ruler-sku")) {
      var si = parseInt(btn.getAttribute("data-ruler-sku"), 10);
      if (!isNaN(si)) selectSkuByIndex(si);
      return;
    }
    if (btn.hasAttribute("data-ruler-box")) {
      var bi = parseInt(btn.getAttribute("data-ruler-box"), 10);
      if (!isNaN(bi)) selectBoxByIndex(bi, true);
      return;
    }
    if (btn.hasAttribute("data-sheet-thumb")) {
      st.view = btn.getAttribute("data-sheet-thumb");
      render();
      return;
    }
    if (btn.hasAttribute("data-sheet-sku")) {
      st.skuId = btn.getAttribute("data-sheet-sku");
      if (!st.boxManual) {
        st.box = currentSku().defaultBox;
        syncBoxRadio();
      }
      st.view = "front";
      render();
      return;
    }
    if (btn.hasAttribute("data-sheet-grind")) {
      st.grind = btn.getAttribute("data-sheet-grind");
      render();
      return;
    }
    if (btn.hasAttribute("data-sheet-region")) {
      var nr = btn.getAttribute("data-sheet-region");
      if (POSTI_RATES[nr]) {
        st.region = nr;
        try { localStorage.setItem("sc-store-region", nr); } catch (err) {}
        try { window.dispatchEvent(new CustomEvent("sc:sheet-region-change", { detail: { region: nr } })); } catch (err) {}
        render();
      }
      return;
    }
    if (btn.hasAttribute("data-sheet-box")) {
      /* Locked: only the matched box is selectable; it just opens the box view. */
      if (btn.disabled || btn.getAttribute("aria-disabled") === "true") return;
      st.box = currentSku().defaultBox;
      st.boxManual = false;
      st.view = "box";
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

  /* The lower #storeBoxPicker showcase is browse-only and does not change the sheet's matched box. */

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

  window.addEventListener("sc:store-region-change", function (ev) {
    var nr = ev && ev.detail && ev.detail.region;
    if (nr && POSTI_RATES[nr] && nr !== st.region) {
      st.region = nr;
      render();
    }
  });
  syncBoxRadio();
  render();
})();
