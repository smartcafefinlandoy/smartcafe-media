/* Apple-style bag + one-page checkout. Check Out and Apple Pay / Google Pay create ONE Stripe
     Checkout Session for the whole basket via the checkout API. If that endpoint is unavailable (503),
     the previous per-coffee Stripe Payment Link behaviour is used instead. */
(function () {
  "use strict";

  var MAX_QTY = 10;
  var CHECKOUT_API = "https://smartcafe-bag-preview.vercel.app/api/checkout";
  var root = null;
  var mode = "bag";
  var payState = { busy: false, fallback: false, message: "" };
  var formMemo = {
    email: "", phone: "", name: "", address: "", postal: "", city: "", country: ""
  };

  var T = {
    en: {
      bagTitle: "Your bag",
      bagLead: "Review your coffee bags, then check out.",
      emptyTitle: "Your bag is empty.",
      emptyLead: "Add a coffee bag to continue.",
      continueShopping: "Continue shopping",
      close: "Close bag",
      qty: "Qty",
      remove: "Remove",
      grind: "Grind",
      summary: "Summary",
      subtotal: "Subtotal",
      delivery: "Delivery",
      total: "Total",
      deliveryCalc: "Calculated at checkout",
      checkout: "Check Out",
      express: "Apple Pay / Google Pay",
      expressNote: "Opens one Stripe Checkout for your whole bag, where Apple Pay and Google Pay appear with the other payment methods.",
      shipNote: "Official Posti shipping for your selected region is added on Stripe Checkout.",
      checkoutTitle: "Checkout",
      checkoutLead: "Enter your details, then pay securely on Stripe Checkout.",
      backBag: "Back to bag",
      contact: "Contact",
      email: "Email",
      phone: "Phone",
      deliveryHead: "Delivery",
      name: "Name",
      address: "Address",
      postal: "Postcode",
      city: "City",
      country: "Country",
      chooseCountry: "Choose delivery country",
      orderSummary: "Order summary",
      payment: "Payment",
      payLead: "Pay securely with Stripe Checkout. These payment methods are available:",
      payCards: "Cards (Visa & Mastercard)",
      payNote: "Payment is completed securely on Stripe Checkout. Apple Pay and Google Pay appear there.",
      payStripe: "Pay with Stripe",
      payEach: "Each coffee has its own Stripe Checkout. Open one checkout per coffee.",
      eEmail: "Please enter a valid email address.",
      ePhone: "Please enter a phone number.",
      eName: "Please enter your name.",
      eAddress: "Please enter your delivery address.",
      eCity: "Please enter your city.",
      ePost: "Please enter your postcode.",
      ePostFi: "Please enter a 5-digit Finnish postal code.",
      eCountry: "Please choose the delivery country.",
      eBag: "Please add at least one coffee bag to your bag.",
      privacy: "These details stay in your browser. Payment details are entered on Stripe Checkout.",
      payOne: "Pay securely",
      onePayNote: "One Stripe Checkout for your whole bag, including delivery. Apple Pay and Google Pay appear there.",
      unavailable: "One-payment checkout is not available yet. You can still pay with the Stripe Checkout for each coffee below.",
      redirecting: "Opening secure checkout…",
      unsupported: "Online checkout is not available for this delivery country yet."
    },
    fi: {
      bagTitle: "Kassisi",
      bagLead: "Tarkista kahvipussisi ja siirry sitten kassalle.",
      emptyTitle: "Kassisi on tyhjä.",
      emptyLead: "Lisää kahvipussi jatkaaksesi.",
      continueShopping: "Jatka ostoksia",
      close: "Sulje kassi",
      qty: "Määrä",
      remove: "Poista",
      grind: "Jauhatus",
      summary: "Yhteenveto",
      subtotal: "Välisumma",
      delivery: "Toimitus",
      total: "Yhteensä",
      deliveryCalc: "Lasketaan kassalla",
      checkout: "Siirry kassalle",
      express: "Apple Pay / Google Pay",
      expressNote: "Avaa yhden Stripe-kassan koko kassillesi, jossa Apple Pay ja Google Pay näkyvät muiden maksutapojen kanssa.",
      shipNote: "Valitsemasi alueen virallinen Posti-toimitus lisätään Stripe-kassalla.",
      checkoutTitle: "Kassa",
      checkoutLead: "Täytä tietosi ja maksa turvallisesti Stripe-kassalla.",
      backBag: "Takaisin kassiin",
      contact: "Yhteystiedot",
      email: "Sähköposti",
      phone: "Puhelin",
      deliveryHead: "Toimitus",
      name: "Nimi",
      address: "Osoite",
      postal: "Postinumero",
      city: "Kaupunki",
      country: "Maa",
      chooseCountry: "Valitse toimitusmaa",
      orderSummary: "Tilauksen yhteenveto",
      payment: "Maksu",
      payLead: "Maksa turvallisesti Stripe-kassalla. Käytettävissä ovat nämä maksutavat:",
      payCards: "Kortit (Visa ja Mastercard)",
      payNote: "Maksu viimeistellään turvallisesti Stripe-kassalla. Apple Pay ja Google Pay näkyvät siellä.",
      payStripe: "Maksa Stripella",
      payEach: "Jokaisella kahvilla on oma Stripe-kassa. Avaa yksi kassa kutakin kahvia kohden.",
      eEmail: "Anna kelvollinen sähköpostiosoite.",
      ePhone: "Anna puhelinnumero.",
      eName: "Anna nimesi.",
      eAddress: "Anna toimitusosoite.",
      eCity: "Anna kaupunki.",
      ePost: "Anna postinumero.",
      ePostFi: "Anna 5-numeroinen suomalainen postinumero.",
      eCountry: "Valitse toimitusmaa.",
      eBag: "Lisää vähintään yksi kahvipussi kassiin.",
      privacy: "Nämä tiedot pysyvät selaimessasi. Maksutiedot annetaan Stripe-kassalla.",
      payOne: "Maksa turvallisesti",
      onePayNote: "Yksi Stripe-kassa koko kassillesi, toimitus mukaan lukien. Apple Pay ja Google Pay näkyvät siellä.",
      unavailable: "Yhden maksun kassa ei ole vielä käytössä. Voit silti maksaa alla olevalla Stripe-kassalla kullekin kahville.",
      redirecting: "Avataan turvallinen kassa…",
      unsupported: "Verkkomaksu ei ole vielä käytössä tähän toimitusmaahan."
    }
  };

  function adapter() { return window.SCBagAdapter || null; }
  function lang() {
    var a = adapter();
    var v = a && a.lang ? a.lang() : (document.documentElement.lang || "en");
    return String(v).toLowerCase().indexOf("fi") === 0 ? "fi" : "en";
  }
  function t(k) { return (T[lang()] && T[lang()][k]) || T.en[k] || k; }
  function money(cents) {
    var a = adapter();
    if (a && a.money) return a.money(cents);
    var euros = (Math.round(Number(cents) || 0) / 100).toFixed(2);
    return lang() === "fi" ? euros.replace(".", ",") + " €" : "€" + euros;
  }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function clear(node) { while (node && node.firstChild) node.removeChild(node.firstChild); }

  function ensureRoot() {
    if (root) return root;
    root = document.getElementById("scBagRoot");
    if (root) return root;
    root = el("div", "sc-bag-root");
    root.id = "scBagRoot";
    root.hidden = true;
    root.setAttribute("role", "dialog");
    root.setAttribute("aria-modal", "true");
    root.setAttribute("aria-labelledby", "scBagTitle");
    var scroll = el("div", "sc-bag-scroll");
    scroll.id = "scBagScroll";
    var shell = el("div", "sc-bag-shell");
    shell.id = "scBagShell";
    scroll.appendChild(shell);
    var bar = el("div", "sc-bag-mobile-bar");
    bar.id = "scBagMobileBar";
    root.appendChild(scroll);
    root.appendChild(bar);
    document.body.appendChild(root);
    return root;
  }

  function lines() {
    var a = adapter();
    return a && a.lines ? a.lines() : [];
  }
  function groups() {
    var a = adapter();
    return a && a.stripeGroups ? a.stripeGroups() : [];
  }
  function subtotalCents() {
    var a = adapter();
    if (a && a.subtotalCents) return a.subtotalCents();
    return lines().reduce(function (s, l) { return s + (l.priceCents || 0) * (l.qty || 0); }, 0);
  }
  function deliveryInfo() {
    var a = adapter();
    if (a && a.delivery) return a.delivery();
    return { cents: null, text: t("deliveryCalc") };
  }
  function totalText() {
    var d = deliveryInfo();
    var sub = subtotalCents();
    if (d && typeof d.cents === "number") return money(sub + d.cents);
    return money(sub);
  }

  function fillSummary(host, withCheckout) {
    clear(host);
    host.appendChild(el("h2", "", t("summary")));
    function row(label, value, id, total) {
      var r = el("div", "sc-bag-sum-row" + (total ? " total" : ""));
      r.appendChild(el("span", "", label));
      var v = el("span", "", value);
      if (id) v.id = id;
      r.appendChild(v);
      host.appendChild(r);
    }
    var empty = !lines().length;
    row(t("subtotal"), empty ? "—" : money(subtotalCents()), withCheckout ? "bagSubtotal" : "checkoutSubtotal");
    var d = deliveryInfo();
    row(t("delivery"), empty ? "—" : (d && d.text ? d.text : t("deliveryCalc")), withCheckout ? "bagDelivery" : "checkoutDelivery");
    row(t("total"), empty ? "—" : totalText(), withCheckout ? "bagTotal" : "checkoutTotal", true);
    var note = el("p", "sc-bag-ship-note", (d && d.note) || t("shipNote"));
    host.appendChild(note);
    if (withCheckout) {
      var btn = el("button", "sc-bag-checkout-btn", t("checkout"));
      btn.type = "button";
      btn.id = "bagCheckoutBtn";
      btn.disabled = !lines().length;
      btn.addEventListener("click", function () { if (payState.fallback) openCheckout(); else startOnePayment(btn); });
      host.appendChild(btn);
    }
  }

  function renderLine(line) {
    var row = el("article", "sc-bag-line");
    row.setAttribute("data-bag-line", String(line.index));
    var img = document.createElement("img");
    img.className = "sc-bag-photo";
    img.src = line.img;
    img.alt = line.name;
    img.width = 112;
    img.height = 140;
    row.appendChild(img);
    var body = el("div", "sc-bag-line-body");
    body.appendChild(el("h3", "sc-bag-line-name", line.name));
    if (line.meta) body.appendChild(el("p", "sc-bag-line-meta", line.meta));
    var controls = el("div", "sc-bag-line-row");
    var lab = el("label", "sc-bag-qty-label");
    lab.appendChild(document.createTextNode(t("qty")));
    var sel = document.createElement("select");
    sel.className = "sc-bag-qty";
    sel.setAttribute("data-bag-qty", String(line.index));
    sel.setAttribute("aria-label", t("qty"));
    for (var q = 1; q <= MAX_QTY; q++) {
      var opt = document.createElement("option");
      opt.value = String(q);
      opt.textContent = String(q);
      if (q === line.qty) opt.selected = true;
      sel.appendChild(opt);
    }
    lab.appendChild(sel);
    controls.appendChild(lab);
    var rm = el("button", "sc-bag-remove", t("remove"));
    rm.type = "button";
    rm.setAttribute("data-bag-remove", String(line.index));
    controls.appendChild(rm);
    var price = el("div", "sc-bag-line-price", money((line.priceCents || 0) * (line.qty || 0)));
    price.setAttribute("data-bag-line-price", String(line.index));
    controls.appendChild(price);
    body.appendChild(controls);
    row.appendChild(body);
    return row;
  }

  function renderBag() {
    var shell = document.getElementById("scBagShell");
    var bar = document.getElementById("scBagMobileBar");
    clear(shell);
    clear(bar);
    var top = el("div", "sc-bag-top");
    var kick = el("p", "sc-bag-kicker", "Smart Café");
    top.appendChild(kick);
    var close = el("button", "sc-bag-close", "×");
    close.type = "button";
    close.id = "scBagClose";
    close.setAttribute("aria-label", t("close"));
    close.addEventListener("click", closeBag);
    top.appendChild(close);
    shell.appendChild(top);
    var title = el("h1", "sc-bag-title", t("bagTitle"));
    title.id = "scBagTitle";
    shell.appendChild(title);
    shell.appendChild(el("p", "sc-bag-lead", t("bagLead")));

    var items = lines();
    var expressWrap = el("div", "sc-bag-express");
    var g = groups();
    var express;
    if (payState.fallback) {
      express = el("a", "sc-bag-express-btn", t("express"));
      if (g.length === 1 && g[0].url) {
        express.href = g[0].url;
        express.target = "_blank";
        express.rel = "noopener noreferrer";
      } else {
        express.href = "#checkout";
        express.setAttribute("aria-disabled", items.length ? "false" : "true");
        express.addEventListener("click", function (ev) {
          ev.preventDefault();
          if (items.length) openCheckout();
        });
      }
    } else {
      express = el("button", "sc-bag-express-btn", t("express"));
      express.type = "button";
      express.disabled = !items.length || payState.busy;
      express.addEventListener("click", function () { if (items.length) startOnePayment(express); });
    }
    express.id = "bagExpressBtn";
    expressWrap.appendChild(express);
    expressWrap.appendChild(el("p", "sc-bag-express-note", t("expressNote")));
    if (payState.fallback && g.length > 1) expressWrap.appendChild(el("p", "sc-bag-express-note", t("payEach")));
    if (payState.message) expressWrap.appendChild(statusNode());
    shell.appendChild(expressWrap);

    var layout = el("div", "sc-bag-layout");
    var left = el("div", "sc-bag-main");
    if (!items.length) {
      var empty = el("div", "sc-bag-empty");
      empty.id = "bagEmpty";
      empty.appendChild(el("h2", "", t("emptyTitle")));
      empty.appendChild(el("p", "", t("emptyLead")));
      var cont = el("button", "sc-bag-continue", t("continueShopping"));
      cont.type = "button";
      cont.addEventListener("click", closeBag);
      empty.appendChild(cont);
      left.appendChild(empty);
    } else {
      var list = el("div", "sc-bag-lines");
      list.id = "bagLines";
      items.forEach(function (line) { list.appendChild(renderLine(line)); });
      left.appendChild(list);
    }
    layout.appendChild(left);
    var summary = el("aside", "sc-bag-summary");
    summary.id = "bagSummary";
    fillSummary(summary, true);
    layout.appendChild(summary);
    shell.appendChild(layout);

    var mobileBtn = el("button", "sc-bag-checkout-btn", t("checkout"));
    mobileBtn.type = "button";
    mobileBtn.id = "bagCheckoutBtnMobile";
    mobileBtn.disabled = !items.length;
    mobileBtn.addEventListener("click", function () { if (payState.fallback) openCheckout(); else startOnePayment(mobileBtn); });
    bar.appendChild(mobileBtn);
    if (payState.message && mode === "bag") bar.appendChild(statusNode("sc-bag-mobile-status"));
  }

  function field(id, label, type, auto, value, extra) {
    var wrap = el("div", "sc-co-field" + (extra && extra.full ? " full" : ""));
    var lab = el("label", "", label);
    lab.setAttribute("for", id);
    wrap.appendChild(lab);
    var input;
    if (type === "select") {
      input = document.createElement("select");
    } else {
      input = document.createElement("input");
      input.type = type;
    }
    input.id = id;
    input.name = id;
    if (auto) input.setAttribute("autocomplete", auto);
    if (extra && extra.inputmode) input.setAttribute("inputmode", extra.inputmode);
    if (extra && extra.maxlength) input.maxLength = extra.maxlength;
    if (value) input.value = value;
    wrap.appendChild(input);
    var err = el("p", "sc-co-error");
    err.id = id + "Err";
    err.hidden = true;
    wrap.appendChild(err);
    return wrap;
  }

  function readForm() {
    function v(id) { var n = document.getElementById(id); return n ? String(n.value || "").trim() : ""; }
    formMemo.email = v("scBagEmail");
    formMemo.phone = v("scBagPhone");
    formMemo.name = v("scBagName");
    formMemo.address = v("scBagAddress");
    formMemo.postal = v("scBagPost");
    formMemo.city = v("scBagCity");
    formMemo.country = v("scBagCountry");
    return formMemo;
  }

  function setErr(id, key) {
    var e = document.getElementById(id + "Err");
    var input = document.getElementById(id);
    if (!e) return;
    if (key) {
      e.hidden = false;
      e.textContent = t(key);
      if (input) input.setAttribute("aria-invalid", "true");
    } else {
      e.hidden = true;
      e.textContent = "";
      if (input) input.removeAttribute("aria-invalid");
    }
  }

  function validateCheckout() {
    var d = readForm();
    var ok = true;
    var first = null;
    function bad(id, key) { setErr(id, key); ok = false; first = first || id; }
    ["scBagEmail", "scBagPhone", "scBagName", "scBagAddress", "scBagPost", "scBagCity", "scBagCountry"].forEach(function (id) { setErr(id); });
    if (!lines().length) { ok = false; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email)) bad("scBagEmail", "eEmail");
    if (d.phone.replace(/\s+/g, "").length < 6) bad("scBagPhone", "ePhone");
    if (d.name.length < 2) bad("scBagName", "eName");
    if (d.address.length < 3) bad("scBagAddress", "eAddress");
    if (d.city.length < 2) bad("scBagCity", "eCity");
    var finland = d.country === "fi";
    if (finland ? !/^[0-9]{5}$/.test(d.postal) : !/^[A-Za-z0-9][A-Za-z0-9 \-]{1,11}$/.test(d.postal)) {
      bad("scBagPost", finland ? "ePostFi" : "ePost");
    }
    if (!d.country) bad("scBagCountry", "eCountry");
    if (first) {
      var n = document.getElementById(first);
      if (n) n.focus();
    }
    return ok;
  }

  function renderCheckout() {
    var shell = document.getElementById("scBagShell");
    var bar = document.getElementById("scBagMobileBar");
    clear(shell);
    clear(bar);
    var top = el("div", "sc-bag-top");
    top.appendChild(el("p", "sc-bag-kicker", "Smart Café"));
    var close = el("button", "sc-bag-close", "×");
    close.type = "button";
    close.setAttribute("aria-label", t("close"));
    close.addEventListener("click", closeBag);
    top.appendChild(close);
    shell.appendChild(top);
    var back = el("button", "sc-co-back", t("backBag"));
    back.type = "button";
    back.id = "checkoutBackBtn";
    back.addEventListener("click", openBag);
    shell.appendChild(back);
    var title = el("h1", "sc-bag-title", t("checkoutTitle"));
    title.id = "scBagTitle";
    shell.appendChild(title);
    shell.appendChild(el("p", "sc-bag-lead", t("checkoutLead")));

    var contact = el("section", "sc-co-section");
    contact.appendChild(el("h2", "", t("contact")));
    var cg = el("div", "sc-co-grid");
    cg.appendChild(field("scBagEmail", t("email"), "email", "email", formMemo.email, { inputmode: "email", maxlength: 120, full: true }));
    cg.appendChild(field("scBagPhone", t("phone"), "tel", "tel", formMemo.phone, { inputmode: "tel", maxlength: 30, full: true }));
    contact.appendChild(cg);
    shell.appendChild(contact);

    var del = el("section", "sc-co-section");
    del.appendChild(el("h2", "", t("deliveryHead")));
    var dg = el("div", "sc-co-grid");
    dg.appendChild(field("scBagName", t("name"), "text", "name", formMemo.name, { maxlength: 80, full: true }));
    dg.appendChild(field("scBagAddress", t("address"), "text", "street-address", formMemo.address, { maxlength: 120, full: true }));
    dg.appendChild(field("scBagPost", t("postal"), "text", "postal-code", formMemo.postal, { maxlength: 12 }));
    dg.appendChild(field("scBagCity", t("city"), "text", "address-level2", formMemo.city, { maxlength: 60 }));
    var countryWrap = field("scBagCountry", t("country"), "select", "country", "", { full: true });
    var sel = countryWrap.querySelector("select");
    var empty = document.createElement("option");
    empty.value = "";
    empty.textContent = t("chooseCountry");
    sel.appendChild(empty);
    var a = adapter();
    var countries = a && a.countries ? a.countries() : [];
    var current = formMemo.country || (a && a.country ? a.country() : "");
    countries.forEach(function (c) {
      var o = document.createElement("option");
      o.value = c.code;
      o.textContent = lang() === "fi" ? (c.fi || c.en) : (c.en || c.fi);
      if (c.code === current) o.selected = true;
      sel.appendChild(o);
    });
    dg.appendChild(countryWrap);
    del.appendChild(dg);
    shell.appendChild(del);

    var sum = el("section", "sc-co-section sc-bag-summary");
    sum.id = "checkoutSummary";
    fillSummary(sum, false);
    sum.querySelector("h2").textContent = t("orderSummary");
    shell.appendChild(sum);

    var pay = el("section", "sc-co-section");
    pay.id = "checkoutPayment";
    pay.appendChild(el("h2", "", t("payment")));
    pay.appendChild(el("p", "sc-bag-pay-note", t("payLead")));
    var ul = el("ul", "sc-co-pay-list");
    ul.id = "checkoutPayList";
    [t("payCards"), "Apple Pay", "Google Pay", "Link", "Klarna", "MobilePay", "Revolut Pay", "PayPal"].forEach(function (label) {
      ul.appendChild(el("li", "", label));
    });
    pay.appendChild(ul);
    pay.appendChild(el("p", "sc-bag-pay-note", t("payNote")));
    pay.appendChild(el("p", "sc-bag-privacy", t("privacy")));
    var actions = el("div", "sc-co-pay-actions");
    actions.id = "checkoutPayActions";
    var gs = groups();
    if (!gs.length) {
      actions.appendChild(el("p", "sc-bag-pay-note", t("eBag")));
    } else if (!payState.fallback) {
      var one = el("button", "sc-bag-pay-btn", t("payOne") + " · " + totalText());
      one.type = "button";
      one.id = "checkoutPayOneBtn";
      one.disabled = payState.busy;
      one.addEventListener("click", function () {
        readForm();
        if (!validateCheckout()) return;
        startOnePayment(one);
      });
      actions.appendChild(one);
      if (payState.message) actions.appendChild(statusNode());
    } else {
      if (payState.message) actions.appendChild(statusNode());
      if (gs.length > 1) actions.appendChild(el("p", "sc-bag-pay-note", t("payEach")));
      gs.forEach(function (g) {
        var link = el("a", "sc-bag-pay-btn", t("payStripe") + " — " + g.name + " · " + money(g.lineCents));
        link.href = g.url || "#";
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.setAttribute("data-stripe-sku", g.id);
        link.addEventListener("click", function (ev) {
          readForm();
          if (!validateCheckout()) ev.preventDefault();
        });
        actions.appendChild(link);
      });
    }
    pay.appendChild(actions);
    shell.appendChild(pay);

    sel.addEventListener("change", function () {
      formMemo.country = sel.value;
      if (a && a.setCountry) a.setCountry(sel.value);
      renderCheckout();
    });
  }

  function show() {
    ensureRoot();
    root.hidden = false;
    document.body.classList.add("sc-bag-open");
    if (mode === "checkout") renderCheckout();
    else renderBag();
    var scroll = document.getElementById("scBagScroll");
    if (scroll) scroll.scrollTop = 0;
  }

  function statusNode(cls) {
    var n = el("p", "sc-bag-status" + (cls ? " " + cls : ""), payState.message);
    n.setAttribute("role", "status");
    n.setAttribute("aria-live", "polite");
    return n;
  }

  function source() {
    return /^\/app(\/|$)/.test(location.pathname) ? "app" : "store";
  }

  function checkoutPayload() {
    var a = adapter();
    var items = lines().map(function (l) {
      return { sku: l.id, qty: l.qty, grind: l.grind || "beans" };
    });
    var d = formMemo;
    return {
      items: items,
      country: (d.country || (a && a.country ? a.country() : "") || ""),
      email: d.email || "",
      lang: lang(),
      source: source()
    };
  }

  function setBusy(btn, busy) {
    payState.busy = busy;
    [btn, document.getElementById("bagCheckoutBtn"), document.getElementById("bagCheckoutBtnMobile"), document.getElementById("bagExpressBtn"), document.getElementById("checkoutPayOneBtn")].forEach(function (b) {
      if (b && "disabled" in b) b.disabled = busy || !lines().length;
    });
  }

  function fallback(message) {
    payState.fallback = true;
    payState.message = message;
    payState.busy = false;
    if (mode !== "checkout") {
      mode = "checkout";
      try { history.replaceState(null, "", "#checkout"); } catch (e) {}
    }
    show();
  }

  function startOnePayment(btn) {
    if (payState.busy || !lines().length) return;
    if (mode === "checkout") readForm();
    payState.message = "";
    setBusy(btn, true);
    var ctrl = typeof AbortController === "function" ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 15000);
    var opts = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(checkoutPayload()),
      credentials: "omit"
    };
    if (ctrl) opts.signal = ctrl.signal;
    fetch(CHECKOUT_API, opts).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) { return { status: r.status, body: j || {} }; });
    }).then(function (res) {
      clearTimeout(timer);
      var url = res.body && typeof res.body.url === "string" ? res.body.url : "";
      if (res.status === 200 && /^https:\/\/checkout\.stripe\.com\//.test(url)) {
        window.location.assign(url);
        return;
      }
      if (res.status === 400 && res.body && res.body.error === "unsupported_destination") {
        setBusy(btn, false);
        fallback(t("unsupported"));
        return;
      }
      setBusy(btn, false);
      fallback(t("unavailable"));
    }).catch(function () {
      clearTimeout(timer);
      setBusy(btn, false);
      fallback(t("unavailable"));
    });
  }

  function openBag() {
    mode = "bag";
    show();
    try { history.replaceState(null, "", "#bag"); } catch (e) {}
  }
  function openCheckout() {
    if (!lines().length) { openBag(); return; }
    mode = "checkout";
    show();
    try { history.replaceState(null, "", "#checkout"); } catch (e) {}
  }
  function closeBag() {
    if (!root) return;
    if (mode === "checkout") readForm();
    root.hidden = true;
    document.body.classList.remove("sc-bag-open");
    try {
      if (location.hash === "#bag" || location.hash === "#checkout") history.replaceState(null, "", location.pathname + location.search);
    } catch (e) {}
  }
  function refresh() {
    if (!root || root.hidden) return;
    if (mode === "checkout") {
      readForm();
      renderCheckout();
    } else renderBag();
  }

  document.addEventListener("change", function (ev) {
    var sel = ev.target && ev.target.closest && ev.target.closest("[data-bag-qty]");
    if (!sel) return;
    var a = adapter();
    if (a && a.setQty) a.setQty(parseInt(sel.getAttribute("data-bag-qty"), 10), parseInt(sel.value, 10));
    refresh();
  });
  document.addEventListener("click", function (ev) {
    var rm = ev.target && ev.target.closest && ev.target.closest("[data-bag-remove]");
    if (!rm) return;
    var a = adapter();
    if (a && a.remove) a.remove(parseInt(rm.getAttribute("data-bag-remove"), 10));
    refresh();
  });
  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape" && root && !root.hidden) closeBag();
  });
  window.addEventListener("sc:langchange", refresh);
  window.addEventListener("hashchange", function () {
    if (location.hash === "#bag") openBag();
    else if (location.hash === "#checkout") openCheckout();
  });

  window.SCBagCheckout = {
    openBag: openBag,
    openCheckout: openCheckout,
    close: closeBag,
    refresh: refresh,
    isOpen: function () { return !!(root && !root.hidden); }
  };

  if (location.hash === "#bag") openBag();
  if (location.hash === "#checkout") openCheckout();
})();
