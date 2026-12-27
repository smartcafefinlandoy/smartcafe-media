/* Smart Café Sensory Day-to-Night Experience (€0 in-house)
   1. Scroll-triggered day-to-night lighting transition + live clock (full 24-hour cycle, 00:00 -> 24:00)
   2. Subtle ambient light over 100% still, grounded canonical cups
   3. Interactive tap-to-view menu (#sc-tap-menu)
   4. Full-bleed atmospheric craft story (#sc-craft-story) with gentle card parallax
   5. Interactive draggable SVG analog clock dial + carried-over order tags (#sc-clock-planner)
   6. Signature closing footer outro (#sc-signature-outro) */
(function () {
  "use strict";

  var dnHost = document.getElementById("sc-day-night-bar");
  var tapHost = document.getElementById("sc-tap-menu");
  var craftHost = document.getElementById("sc-craft-story");
  var plannerHost = document.getElementById("sc-clock-planner");
  var outroHost = document.getElementById("sc-signature-outro");
  if (!dnHost && !tapHost && !craftHost && !plannerHost && !outroHost) return;

  var STORAGE_KEY = "sc_sensory_order_tags_v1";
  var SVG_NS = "http://www.w3.org/2000/svg";

  var DRINKS = [
    {
      id: "helsinki-double-espresso",
      cat: "hot",
      img: "app/assets/cups/hot-espresso.png",
      hotImg: "cups/hot-espresso.png",
      icedImg: "cups/iced-espresso.png",
      defaultTemp: "hot",
      accent: "#c08457",
      rgb: "192, 132, 87",
      reg: "2.49",
      open: "1.99",
      baseCents: 249,
      en: {
        name: "Espresso",
        badge: "Hot paper cup",
        notes: "Freshly ground 100% Arabica espresso with dark cocoa aroma and golden crema."
      },
      fi: {
        name: "Espresso",
        badge: "Kuuma kartonkikuppi",
        notes: "Vastajauhettu 100 % Arabica -espresso, tumman kaakaon aromi ja kultainen crema."
      }
    },
    {
      id: "americano-hot",
      cat: "hot",
      img: "app/assets/cups/hot-americano.png",
      hotImg: "cups/hot-americano.png",
      icedImg: "cups/iced-americano.png",
      defaultTemp: "hot",
      accent: "#b5835a",
      rgb: "181, 131, 90",
      reg: "2.79",
      open: "2.29",
      baseCents: 279,
      en: {
        name: "Americano",
        badge: "Hot paper cup",
        notes: "Clean 100% Arabica espresso lengthened with hot filtered water for a crisp Nordic cup."
      },
      fi: {
        name: "Americano",
        badge: "Kuuma kartonkikuppi",
        notes: "Puhdas 100 % Arabica -espresso kuumaan suodatettuun veteen raikkaaksi kahvihetkeksi."
      }
    },
    {
      id: "velvet-oat-latte",
      cat: "hot",
      img: "app/assets/cups/hot-latte.png",
      hotImg: "cups/hot-latte.png",
      icedImg: "cups/iced-latte.png",
      defaultTemp: "hot",
      accent: "#d4a373",
      rgb: "212, 163, 115",
      reg: "4.50",
      open: "3.90",
      baseCents: 450,
      en: {
        name: "Velvet Oat Latte",
        badge: "Hot paper cup",
        notes: "Double-pulled specialty espresso folded into silky micro-foamed oat or dairy milk."
      },
      fi: {
        name: "Samettinen kauralatte",
        badge: "Kuuma kartonkikuppi",
        notes: "Tupla-espresso silkkiseen mikrovaahdotettuun kaura- tai lehmänmaitoon."
      }
    },
    {
      id: "hot-caramel-latte",
      cat: "hot",
      img: "app/assets/cups/hot-caramel.png",
      hotImg: "cups/hot-caramel.png",
      icedImg: "cups/iced-caramel.png",
      defaultTemp: "hot",
      accent: "#e09f5a",
      rgb: "224, 159, 90",
      reg: "4.70",
      open: "4.10",
      baseCents: 470,
      en: {
        name: "Caramel Latte",
        badge: "Hot paper cup",
        notes: "Warm roasted espresso, velvety milk and smooth salted caramel balance."
      },
      fi: {
        name: "Kinuskilatte",
        badge: "Kuuma kartonkikuppi",
        notes: "Lämmin paahdettu espresso, samettinen maito ja tasapainoinen kinuski."
      }
    },
    {
      id: "sakura-pink-iced-latte",
      cat: "iced",
      img: "app/assets/cups/iced-pink-hero.png",
      hotImg: "cups/hot-latte.png",
      icedImg: "cups/iced-pink-hero.png",
      defaultTemp: "iced",
      accent: "#ff6fa5",
      rgb: "255, 111, 165",
      reg: "4.90",
      open: "4.40",
      baseCents: 490,
      en: {
        name: "Sakura Pink Iced Latte",
        badge: "Clear iced cup",
        notes: "Velvety 100% Arabica espresso over chilled oat or dairy milk with delicate berry-blossom notes."
      },
      fi: {
        name: "Sakura Pink -jäälatte",
        badge: "Kirkas jääjuomakuppi",
        notes: "Samettinen 100 % Arabica -espresso kylmän kaura- tai lehmänmaidon ja hennon marjakukkaisen maun kera."
      }
    },
    {
      id: "salted-caramel-iced-latte",
      cat: "iced",
      img: "app/assets/cups/iced-caramel.png",
      hotImg: "cups/hot-caramel.png",
      icedImg: "cups/iced-caramel.png",
      defaultTemp: "iced",
      accent: "#e09f5a",
      rgb: "224, 159, 90",
      reg: "4.90",
      open: "4.40",
      baseCents: 490,
      en: {
        name: "Salted Caramel Iced Latte",
        badge: "Clear iced cup",
        notes: "Freshly brewed espresso layered over crystal ice, creamy milk and Nordic salted caramel."
      },
      fi: {
        name: "Suolakinuski-jäälatte",
        badge: "Kirkas jääjuomakuppi",
        notes: "Vastauutettu espresso jääpalojen, kermaisen maidon ja pohjoisen suolakinuskin kanssa."
      }
    },
    {
      id: "iced-americano",
      cat: "iced",
      img: "app/assets/cups/iced-americano.png",
      hotImg: "cups/hot-americano.png",
      icedImg: "cups/iced-americano.png",
      defaultTemp: "iced",
      accent: "#94a3b8",
      rgb: "148, 163, 184",
      reg: "2.99",
      open: "2.49",
      baseCents: 299,
      en: {
        name: "Iced Americano",
        badge: "Clear iced cup",
        notes: "Crisp chilled espresso poured over clear ice for a bright, refreshing coffee break."
      },
      fi: {
        name: "Jääamericano",
        badge: "Kirkas jääjuomakuppi",
        notes: "Raikas viilennetty espresso kirkkaiden jääpalojen päällä piristävään taukoon."
      }
    },
    {
      id: "iced-latte",
      cat: "iced",
      img: "app/assets/cups/iced-latte.png",
      hotImg: "cups/hot-latte.png",
      icedImg: "cups/iced-latte.png",
      defaultTemp: "iced",
      accent: "#c8a27a",
      rgb: "200, 162, 122",
      reg: "4.40",
      open: "3.90",
      baseCents: 440,
      en: {
        name: "Iced Latte",
        badge: "Clear iced cup",
        notes: "Smooth specialty espresso layered over cold dairy or oat milk and crystal ice."
      },
      fi: {
        name: "Jäälatte",
        badge: "Kirkas jääjuomakuppi",
        notes: "Pehmeä erikoisespresso kylmän lehmän- tai kauramaidon ja jääpalojen kera."
      }
    },
    {
      id: "nordic-turquoise-matcha",
      cat: "specialty",
      img: "app/assets/cups/iced-matcha-classic.png",
      hotImg: "cups/hot-matcha.png",
      icedImg: "cups/iced-matcha-classic.png",
      defaultTemp: "iced",
      accent: "#00c9d2",
      rgb: "0, 201, 210",
      reg: "5.20",
      open: "4.70",
      baseCents: 520,
      en: {
        name: "Nordic Turquoise Matcha",
        badge: "Matcha signature",
        notes: "Smooth green matcha whisked with chilled oat or dairy milk for a crisp Nordic finish."
      },
      fi: {
        name: "Nordic Turquoise -matcha",
        badge: "Matcha-nimikkojuoma",
        notes: "Pehmeä vihreä matcha kylmään kaura- tai lehmänmaitoon vispattuna, raikas pohjoinen jälkimaku."
      }
    },
    {
      id: "strawberry-matcha-cloud",
      cat: "specialty",
      img: "app/assets/cups/iced-matcha-strawberry.png",
      hotImg: "cups/hot-matcha.png",
      icedImg: "cups/iced-matcha-strawberry.png",
      defaultTemp: "iced",
      accent: "#f472b6",
      rgb: "244, 114, 182",
      reg: "5.40",
      open: "4.90",
      baseCents: 540,
      en: {
        name: "Strawberry Matcha Cloud",
        badge: "Berry & matcha",
        notes: "Layered strawberry purée, cold milk and vibrant green matcha in a clear iced cup."
      },
      fi: {
        name: "Mansikka-matchapilvi",
        badge: "Marja & matcha",
        notes: "Kerrostettu mansikkapyree, kylmä maito ja heleä vihreä matcha kirkkaassa jääjuomakupissa."
      }
    },
    {
      id: "hot-matcha-latte",
      cat: "specialty",
      img: "app/assets/cups/hot-matcha.png",
      hotImg: "cups/hot-matcha.png",
      icedImg: "cups/iced-matcha-classic.png",
      defaultTemp: "hot",
      accent: "#2dd4bf",
      rgb: "45, 212, 191",
      reg: "4.80",
      open: "4.30",
      baseCents: 480,
      en: {
        name: "Hot Matcha Latte",
        badge: "Hot paper cup",
        notes: "Warm whisked green matcha blended with steamed oat or dairy milk in our matte-white cup."
      },
      fi: {
        name: "Kuuma matchalatte",
        badge: "Kuuma kartonkikuppi",
        notes: "Lämmin vispattu vihreä matcha höyrytetyn kaura- tai lehmänmaidon kera mattavalkoisessa kupissamme."
      }
    },
    {
      id: "iced-mocha-chocolate",
      cat: "specialty",
      img: "app/assets/cups/iced-chocolate.png",
      hotImg: "cups/hot-mocha.png",
      icedImg: "cups/iced-chocolate.png",
      defaultTemp: "iced",
      accent: "#a16207",
      rgb: "161, 98, 7",
      reg: "4.50",
      open: "3.90",
      baseCents: 450,
      en: {
        name: "Iced Chocolate",
        badge: "Clear iced cup",
        notes: "Rich velvety cocoa over cold dairy or oat milk and crystal ice, caffeine-free."
      },
      fi: {
        name: "Jääsuklaa",
        badge: "Kirkas jääjuomakuppi",
        notes: "Täyteläinen samettinen kaakao kylmän lehmän- tai kauramaidon ja jääpalojen kera, kofeiiniton."
      }
    }
  ];

  var COPY = {
    en: {
      dnMorningPhase: "Morning",
      dnAfternoonPhase: "Afternoon",
      dnEveningPhase: "Evening",
      dnNightPhase: "Night",
      dnMorningLine: "Nordic morning · Freshly ground 100% Arabica espresso to start your day.",
      dnAfternoonLine: "Afternoon calm · Silky oat lattes and crisp matcha made to order.",
      dnEveningLine: "Northern evening · Open 24/7 whenever you need your Smart Café moment.",
      dnNightLine: "Nordic night · Open 24/7 for freshly ground 100% Arabica whenever you need it.",
      dnTrackAria: "Drag the timeline to choose any time across the full 24-hour day",
      dnOpenLabel: "24/7 Helsinki",
      tmKicker: "Interactive cup stage",
      tmTitle: "Tap a drink. See the real cup.",
      tmLead: "Every Smart Café cup stands grounded and still. Tap any drink to inspect the matte-white paper hot cup or clear iced cup, add it to your planner, or customise it.",
      cats: { hot: "Espresso & Hot", iced: "Iced & Cold", specialty: "Specialty & Matcha" },
      openingLabel: "Opening",
      regularLabel: "Regular",
      vatNote: "incl. 13.5% VAT",
      addBtn: "+ Add",
      customiseBtn: "Customise",
      addedToast: "added to your planner",
      craftKicker: "Nordic coffee craft",
      craftH1a: "Precision in every pour. ",
      craftH1em: "Always ready.",
      craftLead: "Built in Helsinki for guests who expect café-grade consistency at any hour — morning rush, afternoon focus, or late-night flight.",
      craftCards: [
        {
          num: "01 · BEANS",
          title: "100% Arabica, ground per cup",
          body: "Whole specialty Arabica beans are freshly ground moments before extraction so every espresso keeps its natural aroma and golden crema."
        },
        {
          num: "02 · MILK",
          title: "Regular dairy & oat milk",
          body: "Every milk coffee and matcha is prepared with chilled regular dairy milk or Nordic oat milk, balanced for smooth micro-foam or crystal-clear ice."
        },
        {
          num: "03 · 24/7 HELSINKI",
          title: "Always open in Finland",
          body: "Smart Café Finland Oy brings self-automated robotic café precision to Helsinki and Finland — 30 freshly made drinks available around the clock."
        }
      ],
      plannerKicker: "Interactive time & tasting planner",
      plannerTitle: "Dial your Smart Café moment.",
      plannerLead: "Drag the analog clock face to pick a pickup or B2B tasting time at any hour of the full 24-hour day. Any drinks you tap above carry straight into your plan below.",
      dialAria: "Drag to select any time across the full 24-hour day",
      dialHint: "Drag the handle or use arrow keys (15-min steps)",
      dayLabel: "Day",
      days: [
        { id: "today", label: "Today" },
        { id: "tomorrow", label: "Tomorrow" },
        { id: "week", label: "This Week" }
      ],
      guestsLabel: "Cups / Guests",
      guests: ["1–2", "5–10", "15–30", "50+"],
      occasionLabel: "Occasion",
      occasions: [
        { id: "office", label: "Office" },
        { id: "event", label: "Event" },
        { id: "casual", label: "Casual" },
        { id: "daily", label: "Daily" }
      ],
      tagsLabel: "Carried-over drinks",
      tagsEmpty: "Tap + Add on any drink above to carry it into your plan.",
      removeAria: "Remove",
      emailCta: "Email this plan",
      waCta: "WhatsApp inquiry",
      mailSubject: "Smart Café Finland Oy — Tasting / Order Plan",
      outroKicker: "From the happiest country in the world, Finland",
      outroLead: "Order from our 30-drink menu, explore our Finnish coffee store, or connect with Smart Café Finland Oy in Helsinki.",
      outroOrder: "Order Drinks",
      outroStore: "Online Store",
      outroEmail: "info@smartcafe.fi",
      outroWa: "WhatsApp"
    },
    fi: {
      dnMorningPhase: "Aamu",
      dnAfternoonPhase: "Iltapäivä",
      dnEveningPhase: "Ilta",
      dnNightPhase: "Yö",
      dnMorningLine: "Pohjoinen aamu · Vastajauhettu 100 % Arabica -espresso päivän alkuun.",
      dnAfternoonLine: "Iltapäivän rauha · Silkkiset kauralattet ja raikas matcha tilauksesta.",
      dnEveningLine: "Pohjoinen ilta · Avoinna 24/7 aina kun kaipaat Smart Café -hetkeäsi.",
      dnNightLine: "Pohjolan yö · Avoinna 24/7 tuoreesti jauhetulle 100 % Arabica-kahville.",
      dnTrackAria: "Vedä aikajanaa valitaksesi minkä tahansa ajan koko 24 tunnin vuorokaudelta",
      dnOpenLabel: "24/7 Helsinki",
      tmKicker: "Interaktiivinen kuppivalikoima",
      tmTitle: "Valitse juoma. Näe aito kuppi.",
      tmLead: "Jokainen Smart Café -kuppi seisoo tukevasti paikallaan. Napauta juomaa nähdäksesi mattavalkoisen kartonkikupin tai kirkkaan jääjuomakupin, lisää se suunnitelmaasi tai muokkaa.",
      cats: { hot: "Espresso ja kuumat", iced: "Jääjuomat", specialty: "Erikoisjuomat ja matcha" },
      openingLabel: "Avajaishinta",
      regularLabel: "Normaali",
      vatNote: "sis. 13,5 % ALV",
      addBtn: "+ Lisää",
      customiseBtn: "Muokkaa",
      addedToast: "lisätty suunnitelmaasi",
      craftKicker: "Pohjoinen kahvikäsityö",
      craftH1a: "Tarkkuutta jokaiseen kuppiin. ",
      craftH1em: "Aina valmiina.",
      craftLead: "Rakennettu Helsingissä vieraille, jotka arvostavat kahvilatasoista laatua kellonajasta riippumatta — aamukiireessä, iltapäivän tauolla tai myöhään illalla.",
      craftCards: [
        {
          num: "01 · PAVUT",
          title: "100 % Arabica, jauhetaan kuppikohtaisesti",
          body: "Kokonaiset 100 % Arabica -erikoispavut jauhetaan vasta hetkeä ennen uuttoa, jotta jokaisessa espressossa säilyy luonnollinen aromi ja kultainen crema."
        },
        {
          num: "02 · MAITO",
          title: "Tavallinen maito ja kauramaito",
          body: "Jokainen maitokahvi ja matcha valmistetaan viilennetystä tavallisesta maidosta tai pohjoisesta kauramaidosta — samettisella vaahdolla tai kirkkailla jäillä."
        },
        {
          num: "03 · 24/7 HELSINKI",
          title: "Aina avoinna Suomessa",
          body: "Smart Café Finland Oy tuo automatisoidun robottikahvilan tarkkuuden Helsinkiin ja Suomeen — 30 vastavalmistettua juomaa ympäri vuorokauden."
        }
      ],
      plannerKicker: "Interaktiivinen aika- ja maistelusuunnittelija",
      plannerTitle: "Valitse Smart Café -hetkesi kellosta.",
      plannerLead: "Vedä analogisen kellotaulun osoitinta valitaksesi nouto- tai B2B-maisteluajan mihin tahansa aikaan koko 24 tunnin vuorokaudelta. Yllä valitsemasi juomat kulkeutuvat automaattisesti mukaan.",
      dialAria: "Vedä valitaksesi minkä tahansa kellonajan koko 24 tunnin vuorokaudelta",
      dialHint: "Vedä nuppia tai käytä nuolinäppäimiä (15 min askel)",
      dayLabel: "Päivä",
      days: [
        { id: "today", label: "Tänään" },
        { id: "tomorrow", label: "Huomenna" },
        { id: "week", label: "Tällä viikolla" }
      ],
      guestsLabel: "Kupit / Vieraat",
      guests: ["1–2", "5–10", "15–30", "50+"],
      occasionLabel: "Tilaisuus",
      occasions: [
        { id: "office", label: "Toimisto" },
        { id: "event", label: "Tapahtuma" },
        { id: "casual", label: "Rento" },
        { id: "daily", label: "Päivittäinen" }
      ],
      tagsLabel: "Mukaan valitut juomat",
      tagsEmpty: "Napauta + Lisää yllä olevissa juomissa tuodaksesi ne suunnitelmaasi.",
      removeAria: "Poista",
      emailCta: "Lähetä suunnitelma sähköpostilla",
      waCta: "WhatsApp-tiedustelu",
      mailSubject: "Smart Café Finland Oy — Maistelu- / tilaussuunnitelma",
      outroKicker: "Maailman onnellisimmasta maasta, Suomesta",
      outroLead: "Tilaa 30 juoman valikoimastamme, tutustu suomalaiseen kahvikauppaamme tai ota yhteyttä Smart Café Finland Oy:hyn Helsingissä.",
      outroOrder: "Tilaa juomia",
      outroStore: "Verkkokauppa",
      outroEmail: "info@smartcafe.fi",
      outroWa: "WhatsApp"
    }
  };

  function getLang() {
    return (document.documentElement.lang || "en").toLowerCase().indexOf("fi") === 0 ? "fi" : "en";
  }

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function svgEl(tag, attrs) {
    var node = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        node.setAttribute(k, String(attrs[k]));
      });
    }
    return node;
  }

  function loadTags() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      var parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveTags(tags) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tags));
    } catch (e) {}
  }

  var state = {
    cat: "hot",
    drinkId: "velvet-oat-latte",
    scrollProgress: 0,
    dayMinutes: 0, // day-to-night card time, 0..1440 (full 24-hour cycle)
    dayManual: false, // true once the visitor scrubs the timeline or dial
    dialMinutes: 870, // 14:30
    day: "today",
    guests: "5–10",
    occasion: "office",
    tags: loadTags()
  };

  var DAY_MINUTES = 1440;

  function pad2(n) {
    return (n < 10 ? "0" : "") + n;
  }

  function formatDayMinutes(totalMins) {
    var mins = Math.max(0, Math.min(DAY_MINUTES, Math.round(totalMins)));
    if (mins >= DAY_MINUTES) return "24:00";
    return pad2(Math.floor(mins / 60)) + ":" + pad2(mins % 60);
  }

  function formatMinutes(totalMins) {
    var clamped = Math.max(0, Math.min(DAY_MINUTES - 15, Math.round(totalMins / 15) * 15));
    var h = Math.floor(clamped / 60);
    var m = clamped % 60;
    return (h < 10 ? "0" : "") + h + ":" + (m < 10 ? "0" : "") + m;
  }

  function phaseForMinutes(mins, c) {
    var m = Math.max(0, Math.min(DAY_MINUTES, mins));
    if (m >= DAY_MINUTES) m = 0; // 24:00 == 00:00
    if (m < 7 * 60 || m >= 22 * 60) return { phase: c.dnNightPhase, line: c.dnNightLine };
    if (m < 12 * 60) return { phase: c.dnMorningPhase, line: c.dnMorningLine };
    if (m < 17 * 60) return { phase: c.dnAfternoonPhase, line: c.dnAfternoonLine };
    return { phase: c.dnEveningPhase, line: c.dnEveningLine };
  }

  function setDayMinutes(mins, manual) {
    state.dayMinutes = Math.max(0, Math.min(DAY_MINUTES, Math.round(mins)));
    if (manual) state.dayManual = true;
    updateDayNightValues();
  }

  function findDrink(id) {
    for (var i = 0; i < DRINKS.length; i++) {
      if (DRINKS[i].id === id) return DRINKS[i];
    }
    return DRINKS[0];
  }

  // Toast
  var toastEl = el("div", "sc-se-toast");
  toastEl.id = "sc-sensory-toast";
  toastEl.setAttribute("role", "status");
  toastEl.setAttribute("aria-live", "polite");
  document.body.appendChild(toastEl);
  var toastTimer = null;

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove("is-visible");
    }, 2400);
  }

  function addDrinkTag(drink) {
    if (!drink || !drink.id) return;
    var exists = state.tags.some(function (t) { return t.id === drink.id; });
    if (!exists) {
      state.tags.push({
        id: drink.id,
        en: drink.en ? drink.en.name : (drink.name && drink.name.en) || drink.id,
        fi: drink.fi ? drink.fi.name : (drink.name && drink.name.fi) || drink.id
      });
      saveTags(state.tags);
    }
    renderPlannerTagsAndLinks();
    var lang = getLang();
    var label = drink[lang] ? drink[lang].name : (drink.name && drink.name[lang]) || drink.id;
    showToast(label + " — " + COPY[lang].addedToast);
    try {
      window.dispatchEvent(new CustomEvent("sc:tagchange", { detail: { count: state.tags.length } }));
    } catch (e) {}
  }

  function removeDrinkTag(id) {
    state.tags = state.tags.filter(function (t) { return t.id !== id; });
    saveTags(state.tags);
    renderPlannerTagsAndLinks();
  }

  // 1. Day-to-Night Bar DOM references
  var dnTimeEl = null;
  var dnPhaseEl = null;
  var dnCopyEl = null;
  var dnStageClockEl = null;
  var dnTrackWrapEl = null;

  function renderDayNightBar() {
    if (!dnHost) return;
    dnHost.textContent = "";
    var bar = el("div", "sc-dn-bar");

    var pill = el("div", "sc-dn-clock-pill");
    var orb = el("span", "sc-dn-orb");
    orb.setAttribute("aria-hidden", "true");
    dnTimeEl = el("span", "sc-dn-time", "00:00");
    dnTimeEl.id = "sc-dn-clock";
    dnPhaseEl = el("span", "sc-dn-phase", "");
    dnPhaseEl.id = "sc-dn-phase";
    pill.appendChild(orb);
    pill.appendChild(dnTimeEl);
    pill.appendChild(dnPhaseEl);

    dnCopyEl = el("p", "sc-dn-copy", "");
    dnCopyEl.id = "sc-dn-line";

    var trackWrap = el("div", "sc-dn-track-wrap");
    var labels = el("div", "sc-dn-track-labels");
    labels.appendChild(el("span", "", "00:00"));
    labels.appendChild(el("span", "", "12:00"));
    labels.appendChild(el("span", "", "24:00"));
    var track = el("div", "sc-dn-track");
    track.appendChild(el("div", "sc-dn-track-fill"));
    trackWrap.appendChild(labels);
    trackWrap.appendChild(track);

    // Scrubbable 24-hour timeline: drag or click to pick any minute 00:00 -> 24:00
    trackWrap.classList.add("is-scrubbable");
    trackWrap.setAttribute("role", "slider");
    trackWrap.setAttribute("tabindex", "0");
    trackWrap.setAttribute("aria-label", COPY[getLang()].dnTrackAria);
    trackWrap.setAttribute("aria-valuemin", "0");
    trackWrap.setAttribute("aria-valuemax", String(DAY_MINUTES));
    dnTrackWrapEl = trackWrap;
    var scrubbing = false;
    function scrubTo(clientX) {
      var rect = track.getBoundingClientRect();
      var frac = (clientX - rect.left) / Math.max(1, rect.width);
      frac = Math.max(0, Math.min(1, frac));
      setDayMinutes(frac * DAY_MINUTES, true);
    }
    trackWrap.addEventListener("pointerdown", function (e) {
      scrubbing = true;
      try { trackWrap.setPointerCapture(e.pointerId); } catch (err) {}
      scrubTo(e.clientX);
      e.preventDefault();
    });
    trackWrap.addEventListener("pointermove", function (e) {
      if (!scrubbing) return;
      scrubTo(e.clientX);
    });
    trackWrap.addEventListener("pointerup", function (e) {
      scrubbing = false;
      try { trackWrap.releasePointerCapture(e.pointerId); } catch (err) {}
    });
    trackWrap.addEventListener("pointercancel", function () {
      scrubbing = false;
    });
    trackWrap.addEventListener("keydown", function (e) {
      var step = e.shiftKey ? 60 : 15;
      var next = null;
      if (e.key === "ArrowRight" || e.key === "ArrowUp") next = state.dayMinutes + step;
      else if (e.key === "ArrowLeft" || e.key === "ArrowDown") next = state.dayMinutes - step;
      else if (e.key === "Home") next = 0;
      else if (e.key === "End") next = DAY_MINUTES;
      if (next === null) return;
      e.preventDefault();
      setDayMinutes(next, true);
    });

    bar.appendChild(pill);
    bar.appendChild(dnCopyEl);
    bar.appendChild(trackWrap);
    dnHost.appendChild(bar);
    updateDayNightValues();
  }

  function updateDayNightValues() {
    var lang = getLang();
    var c = COPY[lang];
    var mins = Math.max(0, Math.min(DAY_MINUTES, state.dayMinutes));
    var p = mins / DAY_MINUTES; // linear across all 1440 minutes: 00:00 = 0%, 12:00 = 50%, 24:00 = 100%
    var clockStr = formatDayMinutes(mins);
    var ph = phaseForMinutes(mins, c);
    var phase = ph.phase;
    var line = ph.line;

    document.documentElement.style.setProperty("--sc-day-progress", p.toFixed(4));
    if (dnTrackWrapEl) {
      dnTrackWrapEl.setAttribute("aria-valuenow", String(mins));
      dnTrackWrapEl.setAttribute("aria-valuetext", clockStr);
    }
    if (dnTimeEl) dnTimeEl.textContent = clockStr;
    if (dnPhaseEl) dnPhaseEl.textContent = phase;
    if (dnCopyEl) dnCopyEl.textContent = line;
    if (dnStageClockEl) dnStageClockEl.textContent = clockStr + " · " + c.dnOpenLabel;
  }

  // 2 & 3. Tap-to-View Menu (#sc-tap-menu)
  function renderTapMenu() {
    if (!tapHost) return;
    tapHost.textContent = "";
    var lang = getLang();
    var c = COPY[lang];

    var shell = el("div", "sc-tm-shell");

    var head = el("div", "sc-tm-head");
    var headText = el("div");
    headText.appendChild(el("p", "sc-se-kicker", c.tmKicker));
    var h2 = el("h2", "sc-se-title", c.tmTitle);
    h2.id = "scTmTitle";
    headText.appendChild(h2);
    headText.appendChild(el("p", "sc-se-lead", c.tmLead));

    var tabs = el("div", "sc-tm-tabs");
    tabs.setAttribute("role", "tablist");
    ["hot", "iced", "specialty"].forEach(function (catKey) {
      var btn = el("button", "sc-tm-tab", c.cats[catKey]);
      btn.type = "button";
      btn.setAttribute("role", "tab");
      btn.setAttribute("data-sc-cat", catKey);
      btn.setAttribute("aria-selected", state.cat === catKey ? "true" : "false");
      btn.addEventListener("click", function () {
        state.cat = catKey;
        var inCat = DRINKS.filter(function (d) { return d.cat === catKey; });
        if (inCat.length && !inCat.some(function (d) { return d.id === state.drinkId; })) {
          state.drinkId = inCat[0].id;
        }
        renderTapMenu();
      });
      tabs.appendChild(btn);
    });

    head.appendChild(headText);
    head.appendChild(tabs);
    shell.appendChild(head);

    var grid = el("div", "sc-tm-grid");
    var list = el("div", "sc-tm-list");
    var catDrinks = DRINKS.filter(function (d) { return d.cat === state.cat; });
    var activeDrink = findDrink(state.drinkId);
    if (activeDrink.cat !== state.cat && catDrinks.length) {
      activeDrink = catDrinks[0];
      state.drinkId = activeDrink.id;
    }

    catDrinks.forEach(function (drink) {
      var item = el("div", "sc-tm-item" + (drink.id === activeDrink.id ? " is-active" : ""));
      item.setAttribute("data-sc-drink-row", drink.id);

      var pickBtn = el("button", "sc-tm-pick");
      pickBtn.type = "button";
      pickBtn.setAttribute("data-sc-select-drink", drink.id);
      pickBtn.appendChild(el("span", "sc-tm-name", drink[lang].name));
      pickBtn.appendChild(el("span", "sc-tm-sub", drink[lang].notes));
      pickBtn.addEventListener("click", function () {
        state.drinkId = drink.id;
        renderTapMenu();
      });

      var right = el("div", "sc-tm-right");
      var priceCol = el("div", "sc-tm-price-col");
      priceCol.appendChild(el("span", "sc-tm-price-open", "€" + drink.open));
      priceCol.appendChild(el("span", "sc-tm-price-reg", c.regularLabel + " €" + drink.reg));

      var plusBtn = el("button", "sc-tm-plus", "+");
      plusBtn.type = "button";
      plusBtn.setAttribute("data-sc-quick-tag", drink.id);
      plusBtn.setAttribute("aria-label", c.addBtn + " " + drink[lang].name);
      plusBtn.addEventListener("click", function () {
        state.drinkId = drink.id;
        addDrinkTag(drink);
      });

      right.appendChild(priceCol);
      right.appendChild(plusBtn);

      item.appendChild(pickBtn);
      item.appendChild(right);
      list.appendChild(item);
    });

    // Still grounded cup stage
    var stage = el("div", "sc-tm-stage");
    stage.id = "sc-tm-stage";
    stage.setAttribute("data-sc-active-drink", activeDrink.id);

    var stageTop = el("div", "sc-tm-stage-top");
    stageTop.appendChild(el("span", "sc-tm-badge", activeDrink[lang].badge));
    dnStageClockEl = el("span", "sc-tm-stage-clock", formatDayMinutes(state.dayMinutes) + " · " + c.dnOpenLabel);
    stageTop.appendChild(dnStageClockEl);

    var cupWrap = el("div", "sc-tm-cup-wrap");
    var floor = el("div", "sc-tm-cup-floor");
    floor.setAttribute("aria-hidden", "true");
    var img = el("img", "sc-tm-cup-img");
    img.id = "sc-tm-cup-img";
    img.src = activeDrink.img;
    img.alt = "Smart Café " + activeDrink[lang].name;
    img.width = 210;
    img.height = 210;
    img.decoding = "async";
    cupWrap.appendChild(floor);
    cupWrap.appendChild(img);

    var body = el("div", "sc-tm-stage-body");
    var drinkTitle = el("h3", "", activeDrink[lang].name);
    drinkTitle.id = "sc-tm-stage-title";
    body.appendChild(drinkTitle);
    body.appendChild(el("p", "sc-tm-stage-notes", activeDrink[lang].notes));
    body.appendChild(
      el(
        "p",
        "sc-tm-stage-prices",
        c.openingLabel + " €" + activeDrink.open + " · " + c.regularLabel + " €" + activeDrink.reg + " · " + c.vatNote
      )
    );

    var actions = el("div", "sc-tm-actions");
    var addBtn = el("button", "sc-se-btn-primary", c.addBtn);
    addBtn.type = "button";
    addBtn.id = "sc-tm-add-btn";
    addBtn.addEventListener("click", function () {
      addDrinkTag(activeDrink);
    });

    var custBtn = el("button", "sc-se-btn-ghost", c.customiseBtn);
    custBtn.type = "button";
    custBtn.id = "sc-tm-customise-btn";
    custBtn.addEventListener("click", function () {
      if (window.SCMenuCustomizer && typeof window.SCMenuCustomizer.selectMenuDrink === "function") {
        window.SCMenuCustomizer.selectMenuDrink({
          id: activeDrink.id,
          accent: activeDrink.accent,
          rgb: activeDrink.rgb,
          baseCents: activeDrink.baseCents,
          defaultTemp: activeDrink.defaultTemp,
          hotImg: activeDrink.hotImg,
          icedImg: activeDrink.icedImg,
          tag: { en: activeDrink.en.badge, fi: activeDrink.fi.badge },
          name: { en: activeDrink.en.name, fi: activeDrink.fi.name },
          notes: { en: activeDrink.en.notes, fi: activeDrink.fi.notes }
        });
      } else {
        var menuEl = document.getElementById("scmc-root") || document.getElementById("menu");
        if (menuEl) menuEl.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });

    actions.appendChild(addBtn);
    actions.appendChild(custBtn);
    body.appendChild(actions);

    stage.appendChild(stageTop);
    stage.appendChild(cupWrap);
    stage.appendChild(body);

    grid.appendChild(list);
    grid.appendChild(stage);
    shell.appendChild(grid);
    tapHost.appendChild(shell);
  }

  // 4. Full-bleed Atmospheric Craft Story (#sc-craft-story)
  var craftCardNodes = [];
  function renderCraftStory() {
    if (!craftHost) return;
    craftHost.textContent = "";
    craftCardNodes = [];
    var lang = getLang();
    var c = COPY[lang];

    var wrap = el("div", "wrap");
    var head = el("div", "sc-craft-head");
    head.appendChild(el("p", "sc-se-kicker", c.craftKicker));
    var h2 = el("h2", "sc-craft-headline");
    h2.id = "scCraftTitle";
    h2.appendChild(document.createTextNode(c.craftH1a));
    h2.appendChild(el("em", "", c.craftH1em));
    head.appendChild(h2);
    head.appendChild(el("p", "sc-se-lead", c.craftLead));

    var cards = el("div", "sc-craft-cards");
    c.craftCards.forEach(function (card, idx) {
      var art = el("article", "sc-craft-card");
      art.setAttribute("data-sc-parallax-idx", String(idx));
      art.appendChild(el("span", "sc-craft-num", card.num));
      art.appendChild(el("h3", "", card.title));
      art.appendChild(el("p", "", card.body));
      cards.appendChild(art);
      craftCardNodes.push(art);
    });

    wrap.appendChild(head);
    wrap.appendChild(cards);
    craftHost.appendChild(wrap);
  }

  // 5. Interactive Draggable Analog Clock Dial + Carried-Over Order Tags (#sc-clock-planner)
  var clockSvg = null;
  var hourHandEl = null;
  var minHandEl = null;
  var progressArcEl = null;
  var knobEl = null;
  var hourNumEls = [];
  var readoutEl = null;
  var tagsListEl = null;
  var emailLinkEl = null;
  var waLinkEl = null;
  var presetBtns = [];
  var isDraggingDial = false;

  function polarToCartesian(cx, cy, r, angleDeg) {
    var rad = ((angleDeg - 90) * Math.PI) / 180;
    return {
      x: cx + r * Math.cos(rad),
      y: cy + r * Math.sin(rad)
    };
  }

  function describeArc(cx, cy, r, startAngle, endAngle) {
    var safeEnd = Math.max(startAngle + 0.5, Math.min(359.5, endAngle));
    var start = polarToCartesian(cx, cy, r, safeEnd);
    var end = polarToCartesian(cx, cy, r, startAngle);
    var largeArc = safeEnd - startAngle <= 180 ? "0" : "1";
    return ["M", start.x.toFixed(2), start.y.toFixed(2), "A", r, r, 0, largeArc, 0, end.x.toFixed(2), end.y.toFixed(2)].join(" ");
  }

  function updateClockVisuals() {
    var mins = Math.max(0, Math.min(DAY_MINUTES - 15, Math.round(state.dialMinutes / 15) * 15));
    state.dialMinutes = mins;
    var h = Math.floor(mins / 60);
    var m = mins % 60;
    var timeStr = formatMinutes(mins);

    // Outer full 24-hour dial angle (00:00 at top, 12:00 at bottom, 0..360 deg)
    var frac = mins / DAY_MINUTES;
    var outerDeg = frac * 360;
    var knobPos = polarToCartesian(120, 120, 96, outerDeg);

    // True analog hour & minute hand angles
    // 24-hour hour hand: same EU 24h scale as the drag handle and numerals (hour * 15 deg)
    var hourAngle = (h + m / 60) * 15;
    var minAngle = m * 6;

    if (hourHandEl) hourHandEl.setAttribute("transform", "rotate(" + hourAngle.toFixed(1) + " 120 120)");
    if (minHandEl) minHandEl.setAttribute("transform", "rotate(" + minAngle.toFixed(1) + " 120 120)");
    if (progressArcEl) progressArcEl.setAttribute("d", describeArc(120, 120, 96, 0, Math.max(2, outerDeg)));
    if (knobEl) {
      knobEl.setAttribute("cx", knobPos.x.toFixed(2));
      knobEl.setAttribute("cy", knobPos.y.toFixed(2));
    }
    if (readoutEl) readoutEl.textContent = timeStr;
    if (clockSvg) {
      clockSvg.setAttribute("aria-valuenow", String(mins));
      clockSvg.setAttribute("aria-valuetext", timeStr);
    }
    hourNumEls.forEach(function (t) {
      t.classList.toggle("is-current", Number(t.getAttribute("data-sc-hour")) === h);
    });
    presetBtns.forEach(function (b) {
      b.classList.toggle("is-active", Number(b.getAttribute("data-sc-preset-mins")) === mins);
    });
    updateInquiryLinks();
  }

  function setTimeFromPointer(clientX, clientY) {
    if (!clockSvg) return;
    var rect = clockSvg.getBoundingClientRect();
    var cx = rect.left + rect.width / 2;
    var cy = rect.top + rect.height / 2;
    var dx = clientX - cx;
    var dy = clientY - cy;
    var rad = Math.atan2(dy, dx);
    var deg = (rad * 180) / Math.PI + 90;
    if (deg < 0) deg += 360;
    var frac = deg / 360;
    var rawMins = frac * DAY_MINUTES;
    var snapped = Math.round(rawMins / 15) * 15;
    if (snapped >= DAY_MINUTES) snapped = 0; // wraps 24:00 -> 00:00
    state.dialMinutes = snapped;
    updateClockVisuals();
    setDayMinutes(state.dialMinutes, true);
  }

  function updateInquiryLinks() {
    var lang = getLang();
    var c = COPY[lang];
    var dayObj = c.days.filter(function (d) { return d.id === state.day; })[0] || c.days[0];
    var occObj = c.occasions.filter(function (o) { return o.id === state.occasion; })[0] || c.occasions[0];
    var drinksText = state.tags.length
      ? state.tags.map(function (t) { return t[lang] || t.en; }).join(", ")
      : (lang === "fi" ? "Ei vielä valittuja juomia" : "No drinks selected yet");
    var summary = [
      (lang === "fi" ? "Smart Café -suunnitelma" : "Smart Café Plan"),
      c.dayLabel + ": " + dayObj.label,
      (lang === "fi" ? "Aika" : "Time") + ": " + formatMinutes(state.dialMinutes),
      c.guestsLabel + ": " + state.guests,
      c.occasionLabel + ": " + occObj.label,
      c.tagsLabel + ": " + drinksText
    ].join(String.fromCharCode(10));

    if (emailLinkEl) {
      emailLinkEl.href = "mailto:info@smartcafe.fi?subject=" + encodeURIComponent(c.mailSubject) + "&body=" + encodeURIComponent(summary);
    }
    if (waLinkEl) {
      waLinkEl.href = "https://wa.me/358413127330?text=" + encodeURIComponent(summary);
    }
  }

  function renderPlannerTagsAndLinks() {
    if (!tagsListEl) return;
    tagsListEl.textContent = "";
    var lang = getLang();
    var c = COPY[lang];

    if (!state.tags.length) {
      tagsListEl.appendChild(el("p", "sc-tags-empty", c.tagsEmpty));
    } else {
      state.tags.forEach(function (tag) {
        var pill = el("span", "sc-drink-tag");
        pill.setAttribute("data-sc-tag-id", tag.id);
        pill.appendChild(el("span", "", tag[lang] || tag.en));
        var rm = el("button", "sc-tag-remove", "×");
        rm.type = "button";
        rm.setAttribute("data-sc-remove-tag", tag.id);
        rm.setAttribute("aria-label", c.removeAria + " " + (tag[lang] || tag.en));
        rm.addEventListener("click", function () {
          removeDrinkTag(tag.id);
        });
        pill.appendChild(rm);
        tagsListEl.appendChild(pill);
      });
    }
    updateInquiryLinks();
  }

  function renderClockPlanner() {
    if (!plannerHost) return;
    plannerHost.textContent = "";
    presetBtns = [];
    var lang = getLang();
    var c = COPY[lang];

    var shell = el("div", "sc-planner-shell");
    shell.appendChild(el("p", "sc-se-kicker", c.plannerKicker));
    var h2 = el("h2", "sc-se-title", c.plannerTitle);
    h2.id = "scPlannerTitle";
    shell.appendChild(h2);
    shell.appendChild(el("p", "sc-se-lead", c.plannerLead));

    var grid = el("div", "sc-planner-grid");

    // Left: Analog SVG Clock Dial
    var clockCol = el("div", "sc-clock-col");
    clockSvg = svgEl("svg", {
      id: "sc-clock-svg",
      class: "sc-clock-svg",
      viewBox: "0 0 240 240",
      role: "slider",
      tabindex: "0",
      "aria-label": c.dialAria,
      "aria-valuemin": "0",
      "aria-valuemax": String(DAY_MINUTES - 15),
      "aria-valuenow": String(state.dialMinutes)
    });

    // Outer face & track
    clockSvg.appendChild(svgEl("circle", { cx: 120, cy: 120, r: 108, fill: "rgba(255,255,255,0.03)", stroke: "rgba(255,255,255,0.12)", "stroke-width": 1.5 }));
    clockSvg.appendChild(svgEl("circle", { cx: 120, cy: 120, r: 96, fill: "none", stroke: "rgba(255,255,255,0.1)", "stroke-width": 6 }));

    // 24 hour ticks (one per EU hour, 15 deg apart; cardinal 00/06/12/18 emphasized)
    for (var i = 0; i < 24; i++) {
      var ang = i * 15;
      var cardinalTick = i % 6 === 0;
      var p1 = polarToCartesian(120, 120, cardinalTick ? 75 : 78.5, ang);
      var p2 = polarToCartesian(120, 120, 84, ang);
      clockSvg.appendChild(
        svgEl("line", {
          x1: p1.x.toFixed(1),
          y1: p1.y.toFixed(1),
          x2: p2.x.toFixed(1),
          y2: p2.y.toFixed(1),
          stroke: cardinalTick ? "rgba(255,255,255,0.7)" : "rgba(255,255,255,0.3)",
          "stroke-width": cardinalTick ? 2.2 : 1.2,
          "stroke-linecap": "round"
        })
      );
    }

    // European 24-hour numerals 00..23 at hour * 15 deg (00 top, 06 right, 12 bottom, 18 left)
    hourNumEls = [];
    var numsGroup = svgEl("g", { class: "sc-clock-nums", "aria-hidden": "true", "pointer-events": "none" });
    for (var n = 0; n < 24; n++) {
      var np = polarToCartesian(120, 120, 62, n * 15);
      var numEl = svgEl("text", {
        x: np.x.toFixed(2),
        y: np.y.toFixed(2),
        class: "sc-clock-num" + (n % 6 === 0 ? " is-cardinal" : ""),
        "text-anchor": "middle",
        "dominant-baseline": "central",
        "data-sc-hour": String(n)
      });
      numEl.textContent = (n < 10 ? "0" : "") + n;
      numsGroup.appendChild(numEl);
      hourNumEls.push(numEl);
    }
    clockSvg.appendChild(numsGroup);

    // Arc progress
    progressArcEl = svgEl("path", {
      id: "sc-clock-arc",
      fill: "none",
      stroke: "var(--sc-se-accent)",
      "stroke-width": 6,
      "stroke-linecap": "round"
    });
    clockSvg.appendChild(progressArcEl);

    // Hands
    hourHandEl = svgEl("line", {
      id: "sc-clock-hour",
      x1: 120,
      y1: 120,
      x2: 120,
      y2: 88,
      stroke: "#ffffff",
      "stroke-width": 4.2,
      "stroke-linecap": "round"
    });
    minHandEl = svgEl("line", {
      id: "sc-clock-min",
      x1: 120,
      y1: 120,
      x2: 120,
      y2: 78,
      stroke: "var(--sc-se-accent)",
      "stroke-width": 2.6,
      "stroke-linecap": "round"
    });
    clockSvg.appendChild(hourHandEl);
    clockSvg.appendChild(minHandEl);

    // Center cap
    clockSvg.appendChild(svgEl("circle", { cx: 120, cy: 120, r: 5.5, fill: "#ffffff" }));

    // Draggable knob
    knobEl = svgEl("circle", {
      id: "sc-clock-knob",
      cx: 120,
      cy: 24,
      r: 10.5,
      fill: "var(--sc-se-accent)",
      stroke: "#ffffff",
      "stroke-width": 2.5
    });
    clockSvg.appendChild(knobEl);

    clockSvg.addEventListener("pointerdown", function (e) {
      isDraggingDial = true;
      try { clockSvg.setPointerCapture(e.pointerId); } catch (err) {}
      setTimeFromPointer(e.clientX, e.clientY);
    });
    clockSvg.addEventListener("pointermove", function (e) {
      if (!isDraggingDial) return;
      setTimeFromPointer(e.clientX, e.clientY);
    });
    clockSvg.addEventListener("pointerup", function (e) {
      isDraggingDial = false;
      try { clockSvg.releasePointerCapture(e.pointerId); } catch (err) {}
    });
    clockSvg.addEventListener("pointercancel", function () {
      isDraggingDial = false;
    });
    clockSvg.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight" || e.key === "ArrowUp") {
        e.preventDefault();
        state.dialMinutes = (state.dialMinutes + 15) % DAY_MINUTES;
        updateClockVisuals();
        setDayMinutes(state.dialMinutes, true);
      } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
        e.preventDefault();
        state.dialMinutes = (state.dialMinutes - 15 + DAY_MINUTES) % DAY_MINUTES;
        updateClockVisuals();
        setDayMinutes(state.dialMinutes, true);
      }
    });

    var readoutRow = el("div", "sc-clock-readout-row");
    readoutEl = el("span", "sc-clock-readout", formatMinutes(state.dialMinutes));
    readoutEl.id = "sc-clock-readout";
    readoutRow.appendChild(readoutEl);

    var presets = el("div", "sc-clock-presets");
    [
      { label: "08:30", mins: 510 },
      { label: "12:00", mins: 720 },
      { label: "15:30", mins: 930 },
      { label: "20:00", mins: 1200 }
    ].forEach(function (pr) {
      var pb = el("button", "sc-clock-preset", pr.label);
      pb.type = "button";
      pb.setAttribute("data-sc-preset-mins", String(pr.mins));
      pb.addEventListener("click", function () {
        state.dialMinutes = pr.mins;
        updateClockVisuals();
        setDayMinutes(state.dialMinutes, true);
      });
      presets.appendChild(pb);
      presetBtns.push(pb);
    });

    clockCol.appendChild(clockSvg);
    clockCol.appendChild(readoutRow);
    clockCol.appendChild(el("p", "sc-clock-hint", c.dialHint));
    clockCol.appendChild(presets);

    // Right: Toggle pills + carried-over drink tags + CTAs
    var controls = el("div", "sc-planner-controls");

    function buildPillGroup(labelText, items, activeVal, onPick) {
      var grp = el("div");
      grp.appendChild(el("p", "sc-pill-group-label", labelText));
      var row = el("div", "sc-pill-row");
      items.forEach(function (it) {
        var val = typeof it === "string" ? it : it.id;
        var lbl = typeof it === "string" ? it : it.label;
        var btn = el("button", "sc-opt-pill", lbl);
        btn.type = "button";
        btn.setAttribute("aria-pressed", activeVal === val ? "true" : "false");
        btn.addEventListener("click", function () {
          onPick(val);
          renderClockPlanner();
        });
        row.appendChild(btn);
      });
      grp.appendChild(row);
      return grp;
    }

    controls.appendChild(buildPillGroup(c.dayLabel, c.days, state.day, function (v) { state.day = v; }));
    controls.appendChild(buildPillGroup(c.guestsLabel, c.guests, state.guests, function (v) { state.guests = v; }));
    controls.appendChild(buildPillGroup(c.occasionLabel, c.occasions, state.occasion, function (v) { state.occasion = v; }));

    var tagsBox = el("div", "sc-tags-box");
    tagsBox.appendChild(el("p", "sc-pill-group-label", c.tagsLabel));
    tagsListEl = el("div", "sc-tags-list");
    tagsListEl.id = "sc-planner-tags";
    tagsBox.appendChild(tagsListEl);
    controls.appendChild(tagsBox);

    var ctas = el("div", "sc-planner-ctas");
    emailLinkEl = el("a", "sc-se-btn-primary", c.emailCta);
    emailLinkEl.id = "sc-planner-email";
    waLinkEl = el("a", "sc-se-btn-ghost", c.waCta);
    waLinkEl.id = "sc-planner-wa";
    waLinkEl.target = "_blank";
    waLinkEl.rel = "noopener noreferrer";
    ctas.appendChild(emailLinkEl);
    ctas.appendChild(waLinkEl);
    controls.appendChild(ctas);

    grid.appendChild(clockCol);
    grid.appendChild(controls);
    shell.appendChild(grid);
    plannerHost.appendChild(shell);

    renderPlannerTagsAndLinks();
    updateClockVisuals();
  }

  // 6. Signature Closing Footer Outro (#sc-signature-outro)
  function renderOutro() {
    if (!outroHost) return;
    outroHost.textContent = "";
    var lang = getLang();
    var c = COPY[lang];

    var card = el("div", "sc-outro-card");
    card.appendChild(el("p", "sc-se-kicker", c.outroKicker));
    var wm = el("h2", "sc-outro-wordmark", "Smart Café");
    wm.id = "scOutroTitle";
    card.appendChild(wm);
    card.appendChild(el("p", "sc-outro-lead", c.outroLead));

    var ctas = el("div", "sc-outro-ctas");
    var orderA = el("a", "sc-se-btn-primary sc-outro-primary", c.outroOrder);
    orderA.href = "./app/";
    var storeA = el("a", "sc-se-btn-ghost", c.outroStore);
    storeA.href = "./store/";
    var mailA = el("a", "sc-se-btn-ghost", c.outroEmail);
    mailA.href = "mailto:info@smartcafe.fi";
    var waA = el("a", "sc-se-btn-ghost", c.outroWa);
    waA.href = "https://wa.me/358413127330";
    waA.target = "_blank";
    waA.rel = "noopener noreferrer";

    ctas.appendChild(orderA);
    ctas.appendChild(storeA);
    ctas.appendChild(mailA);
    ctas.appendChild(waA);
    card.appendChild(ctas);
    outroHost.appendChild(card);
  }

  // Scroll listener (throttled via rAF) for day-to-night progress + gentle craft card parallax
  var rafId = 0;
  var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function onScrollFrame() {
    rafId = 0;
    var docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    var y = window.scrollY || window.pageYOffset || 0;
    state.scrollProgress = Math.max(0, Math.min(1, y / docH));
    if (!state.dayManual) state.dayMinutes = Math.round(state.scrollProgress * DAY_MINUTES);
    updateDayNightValues();

    if (!reducedMotion && craftHost && craftCardNodes.length) {
      var rect = craftHost.getBoundingClientRect();
      var vh = window.innerHeight || 800;
      if (rect.bottom > 0 && rect.top < vh) {
        var rel = (rect.top + rect.height / 2 - vh / 2) / vh;
        craftCardNodes.forEach(function (card, idx) {
          var offset = Math.max(-14, Math.min(14, rel * (idx === 1 ? -16 : 12)));
          card.style.setProperty("--sc-parallax-y", offset.toFixed(1) + "px");
        });
      }
    }
  }

  function scheduleScroll() {
    if (!rafId) rafId = window.requestAnimationFrame(onScrollFrame);
  }

  // Sync with #scmc-root add clicks so customizer additions also carry over as tags
  document.addEventListener("click", function (e) {
    var btn = e.target && e.target.closest ? e.target.closest("[data-scmc-quick-add], [data-scmc-add-custom]") : null;
    if (!btn) return;
    var qid = btn.getAttribute("data-scmc-quick-add");
    if (!qid && window.SCMenuCustomizer && typeof window.SCMenuCustomizer.currentDrinkId === "function") {
      qid = window.SCMenuCustomizer.currentDrinkId();
    }
    if (qid) {
      var found = null;
      for (var i = 0; i < DRINKS.length; i++) {
        if (DRINKS[i].id === qid) { found = DRINKS[i]; break; }
      }
      if (found) addDrinkTag(found);
    }
  });

  function renderAll() {
    renderDayNightBar();
    renderTapMenu();
    renderCraftStory();
    renderClockPlanner();
    renderOutro();
    onScrollFrame();
  }

  window.addEventListener("scroll", scheduleScroll, { passive: true });
  window.addEventListener("resize", scheduleScroll, { passive: true });
  window.addEventListener("sc:langchange", renderAll);

  var lastLang = getLang();
  new MutationObserver(function () {
    var nextLang = getLang();
    if (nextLang !== lastLang) {
      lastLang = nextLang;
      renderAll();
    }
  }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });

  renderAll();
})();
