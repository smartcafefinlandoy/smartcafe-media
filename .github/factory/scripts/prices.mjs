#!/usr/bin/env node
/**
 * Price check: shown menu, customizer, and store prices must match prices.json.
 */
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(fileURLToPath(new URL(".", import.meta.url)), "../../..");
const FACTORY = join(ROOT, ".github/factory");
const failures = [];

function fail(msg) {
  failures.push(msg);
}

function eurosToCents(n) {
  return Math.round(Number(n) * 100);
}

function expectedEur(row) {
  if (row.live_price_shown_eur != null) return Number(row.live_price_shown_eur);
  return row.price_incl_vat_eur == null ? null : Number(row.price_incl_vat_eur);
}

const catalog = JSON.parse(readFileSync(join(FACTORY, "prices.json"), "utf8"));
const retail = (catalog.prices || []).filter((r) => r.channel === "retail");

const drinkRegular = new Map();
const drinkLarge = new Map();
const bags = new Map();
const extras = new Map();

for (const row of retail) {
  const price = expectedEur(row);
  if (price == null) continue;
  if (row.group === "Drinks — Regular (M)") {
    for (const sku of String(row.sku).split(",").map((s) => s.trim())) {
      if (sku.includes("-")) {
        const [a, b] = sku.split("-").map((x) => x.trim());
        const start = Number(a);
        const end = Number(b);
        if (Number.isFinite(start) && Number.isFinite(end)) {
          for (let i = start; i <= end; i++) drinkRegular.set(String(i).padStart(2, "0"), price);
        }
      } else {
        drinkRegular.set(sku, price);
      }
    }
  } else if (row.group === "Drinks — Large (L)") {
    for (const sku of String(row.sku).split(",").map((s) => s.trim())) {
      if (sku.includes("-")) {
        const [a, b] = sku.split("-").map((x) => x.trim());
        const start = Number(a);
        const end = Number(b);
        if (Number.isFinite(start) && Number.isFinite(end)) {
          for (let i = start; i <= end; i++) drinkLarge.set(String(i).padStart(2, "0"), price);
        }
      } else {
        drinkLarge.set(sku, price);
      }
    }
  } else if (String(row.group).startsWith("Coffee bags")) {
    bags.set(row.sku, price);
  } else if (row.group === "Drinks — extras") {
    extras.set(row.product, price);
  }
}

function read(rel) {
  return readFileSync(join(ROOT, rel), "utf8");
}

// Store bags
for (const file of ["store/store.js", "store/store-sheet.js", "app/shop.js"]) {
  const text = read(file);
  const re = /id:\s*"([^"]+)"[\s\S]{0,80}?priceCents:\s*(\d+)/g;
  let m;
  const seen = new Set();
  while ((m = re.exec(text))) {
    const id = m[1];
    const cents = Number(m[2]);
    seen.add(id);
    if (!bags.has(id)) {
      fail(`Price check: ${file} shows SKU ${id} at €${(cents / 100).toFixed(2)}, which is not a live retail bag in prices.json.`);
      continue;
    }
    const want = eurosToCents(bags.get(id));
    if (cents !== want) {
      fail(
        `Price check: ${file} SKU ${id} shows €${(cents / 100).toFixed(2)} but prices.json expects €${bags.get(id).toFixed(2)}.`
      );
    }
  }
  if (file !== "store/store-sheet.js") {
    for (const id of bags.keys()) {
      if (!seen.has(id) && !id.startsWith("limited-") && !id.startsWith("luxury-") && !id.startsWith("lumi-pilates") && !id.startsWith("voucher-")) {
        fail(`Price check: ${file} is missing live bag SKU ${id} from prices.json.`);
      }
    }
  }
}

// data.js drink(id, ..., price, open, ...)
{
  const text = read("data.js");
  const re = /drink\("([^"]+)"\s*,\s*"[^"]+"\s*,\s*[^,]+,\s*([0-9.]+)\s*,/g;
  let m;
  const seen = new Set();
  while ((m = re.exec(text))) {
    const id = m[1];
    const price = Number(m[2]);
    seen.add(id);
    if (!drinkRegular.has(id)) {
      fail(`Price check: data.js drink ${id} shows €${price.toFixed(2)}, which is not in prices.json.`);
      continue;
    }
    if (Math.abs(price - drinkRegular.get(id)) > 0.001) {
      fail(`Price check: data.js drink ${id} shows €${price.toFixed(2)} but prices.json expects €${drinkRegular.get(id).toFixed(2)}.`);
    }
  }
  for (const id of drinkRegular.keys()) {
    if (id === "pk") continue;
    if (!seen.has(id)) fail(`Price check: data.js is missing drink ${id} from prices.json.`);
  }
}

// showcase.js MENU prices
{
  const text = read("showcase.js");
  const re = /"id":"([^"]+)"[\s\S]*?"price":(null|[0-9.]+)/g;
  let m;
  while ((m = re.exec(text))) {
    const id = m[1];
    if (m[2] === "null") continue;
    const price = Number(m[2]);
    if (!drinkRegular.has(id)) {
      fail(`Price check: showcase.js drink ${id} shows €${price.toFixed(2)}, which is not in prices.json.`);
      continue;
    }
    if (Math.abs(price - drinkRegular.get(id)) > 0.001) {
      fail(`Price check: showcase.js drink ${id} shows €${price.toFixed(2)} but prices.json expects €${drinkRegular.get(id).toFixed(2)}.`);
    }
  }
}

// Large = Regular + 0.70
for (const [id, regular] of drinkRegular.entries()) {
  const large = drinkLarge.get(id);
  if (large == null) {
    fail(`Price check: prices.json has no Large price for drink ${id}.`);
    continue;
  }
  if (Math.abs(large - (regular + 0.7)) > 0.001) {
    fail(`Price check: prices.json Large price for drink ${id} is €${large.toFixed(2)}, not Regular €${regular.toFixed(2)} + €0.70.`);
  }
}

{
  const text = read("menu-customizer.js");
  if (!/if\s*\(\s*state\.size\s*===\s*"L"\s*\)\s*c\s*\+=\s*70\s*;/.test(text)) {
    fail("Price check: menu-customizer.js must keep Large = Regular + EUR 0.70 (c += 70).");
  }
  if (!text.includes("+€0.70") || !text.includes("+0,70 €")) {
    fail("Price check: menu-customizer.js Large labels must show +€0.70 / +0,70 €.");
  }
  const extraMap = [
    ["shot", extras.get("Extra espresso shot"), 80],
    ["foam", extras.get("Extra foam"), 50],
    ["syrup", extras.get("Extra syrup"), 50],
  ];
  for (const [key, eur, cents] of extraMap) {
    if (eur == null) {
      fail(`Price check: prices.json is missing extra ${key}.`);
      continue;
    }
    if (eurosToCents(eur) !== cents) {
      fail(`Price check: prices.json extra ${key} is €${eur}, expected the live customizer amount.`);
    }
    const re = new RegExp(`state\\.extras\\.${key}\\)\\s*c\\s*\\+=\\s*(\\d+)`);
    const m = text.match(re);
    if (!m || Number(m[1]) !== cents) {
      fail(`Price check: menu-customizer.js extra ${key} is not €${(cents / 100).toFixed(2)}.`);
    }
  }
}

// Leftover placeholder must be gone from store/app shop copy
for (const file of ["store/store.js", "app/shop.js"]) {
  const text = read(file);
  if (text.includes("Price confirmed on pre-order") || text.includes("Hinta vahvistetaan ennakkotilauksessa")) {
    fail(`Price check: leftover placeholder price text remains in ${file}.`);
  }
}


// Pre-order placeholder prices must not remain in public JS.
// The app tray total must be computed from priceCents, which already matches prices.json.
{
  const skip = new Set([".git", "node_modules", ".github"]);
  function walkJs(dir, out = []) {
    for (const name of readdirSync(dir)) {
      if (skip.has(name)) continue;
      const p = join(dir, name);
      const st = statSync(p);
      if (st.isDirectory()) walkJs(p, out);
      else if (name.endsWith(".js")) out.push(p);
    }
    return out;
  }
  for (const file of walkJs(ROOT)) {
    const text = readFileSync(file, "utf8");
    const low = text.toLowerCase();
    const rel = relative(ROOT, file).replaceAll("\\", "/");
    if (low.includes("confirmed on pre-order")) {
      fail("Price check: public JS " + rel + " still contains \"confirmed on pre-order\".");
    }
    if (low.includes("vahvistetaan ennakkotilauksessa")) {
      fail("Price check: public JS " + rel + " still contains \"vahvistetaan ennakkotilauksessa\".");
    }
  }
  const shop = readFileSync(join(ROOT, "app/shop.js"), "utf8");
  if (!shop.includes("function cartSubtotalCents()")) {
    fail("Price check: app/shop.js is missing cartSubtotalCents() for the pre-order tray total.");
  }
  if (!/priceCents\) \|\| 0\) \* l\.qty/.test(shop) && !shop.includes("p.priceCents) || 0) * l.qty")) {
    fail("Price check: app/shop.js tray total must sum qty × priceCents.");
  }
  if (!shop.includes('id="trayTotal"') || !shop.includes("money(cartSubtotalCents())")) {
    fail("Price check: app/shop.js tray must show money(cartSubtotalCents()).");
  }
  if (shop.includes('t("tbd")') || shop.includes('t("mPrice")')) {
    fail("Price check: app/shop.js still uses the tbd/mPrice placeholder.");
  }
}

if (failures.length) {
  console.error("FACTORY PRICE CHECK FAIL (" + failures.length + "):");
  for (const f of failures) console.error(" - " + f);
  process.exit(1);
}
console.log("Price check: PASS");
