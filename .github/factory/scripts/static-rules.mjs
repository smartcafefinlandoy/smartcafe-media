#!/usr/bin/env node
/**
 * Static factory rules: voice, slogan, privacy, payments, audio paths, markdown.
 */
import { readdirSync, readFileSync, statSync, existsSync } from "node:fs";
import { join, relative, extname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(fileURLToPath(new URL(".", import.meta.url)), "../../..");
const FACTORY = join(ROOT, ".github/factory");
const TEXT_EXT = new Set([
  ".html",
  ".js",
  ".css",
  ".json",
  ".txt",
  ".xml",
  ".webmanifest",
  ".svg",
  ".map",
]);

const BANNED_SLOGAN = ["lumi ai", "ai barista", "talking ai", "anti-gravity"];
const EN_SLOGAN = "from the happiest country in the world, finland";
const FI_SLOGAN = "maailman onnellisimmasta maasta, suomesta";

const METHOD_LABELS = {
  card: [
    "card",
    "kortti",
    "visa & mastercard",
    "visa ja mastercard",
    "cards (visa & mastercard)",
    "kortit (visa ja mastercard)",
  ],
  apple_pay: ["apple pay"],
  google_pay: ["google pay"],
  link: ["link"],
  klarna: ["klarna"],
  mobilepay: ["mobilepay"],
  revolut_pay: ["revolut pay"],
  paypal: ["paypal", "paypal business"],
};

const failures = [];

function fail(msg) {
  failures.push(msg);
}

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    if (name === ".git" || name === "node_modules") continue;
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

function isPublic(file) {
  const rel = relative(ROOT, file).replaceAll("\\", "/");
  return !rel.startsWith(".github/") && rel !== ".github";
}

const allFiles = walk(ROOT);
const publicFiles = allFiles.filter(isPublic);

// --- Markdown / REVIEW.md must never be served ---
for (const file of publicFiles) {
  const rel = relative(ROOT, file).replaceAll("\\", "/");
  const base = rel.split("/").pop();
  if (base.toLowerCase() === "review.md") {
    fail(
      "Privacy/docs rule: REVIEW.md is present in the served tree at " +
        rel +
        ". Internal review notes must not be published."
    );
  }
  if (extname(file).toLowerCase() === ".md") {
    fail(
      "Privacy/docs rule: markdown file outside .github/: " +
        rel +
        ". Move internal docs under .github/factory/ so GitHub Pages cannot serve them."
    );
  }
}

// --- Blocklist ---
const blocklistPath = join(FACTORY, "blocklist.txt");
if (!existsSync(blocklistPath)) {
  fail("Privacy rule: missing .github/factory/blocklist.txt (CI reads this file only).");
}
const blocklist = existsSync(blocklistPath)
  ? readFileSync(blocklistPath, "utf8")
      .split(/\r?\n/)
      .map((l) => l.trim().toLowerCase())
      .filter(Boolean)
  : [];

for (const file of publicFiles) {
  const ext = extname(file).toLowerCase();
  if (!TEXT_EXT.has(ext) && ext !== "") continue;
  let text;
  try {
    text = readFileSync(file, "utf8");
  } catch {
    continue;
  }
  const lower = text.toLowerCase();
  const rel = relative(ROOT, file).replaceAll("\\", "/");
  for (const term of blocklist) {
    if (lower.includes(term)) {
      fail(
        'Privacy rule: public file "' +
          rel +
          '" contains blocked personal or internal string "' +
          term +
          '". Remove it from served files.'
      );
    }
  }
}

// --- Voice: no speechSynthesis in client JS ---
const jsFiles = publicFiles.filter((f) => f.endsWith(".js"));
const speechRe = /speechSynthesis|SpeechSynthesisUtterance/;
for (const file of jsFiles) {
  const text = readFileSync(file, "utf8");
  if (speechRe.test(text)) {
    fail(
      "Voice rule: " +
        relative(ROOT, file).replaceAll("\\", "/") +
        " calls or references window.speechSynthesis / SpeechSynthesisUtterance. Lumi must use pre-rendered clips only."
    );
  }
}

// --- Audio clip locations ---
const audioRoot = join(ROOT, "audio");
if (existsSync(audioRoot)) {
  const audioFiles = walk(audioRoot);
  const allowed = /^audio\/lumi\/(en|fi)\/(turquoise|pink)\/[^/]+\.(mp3|ogg|wav|m4a)$/i;
  for (const file of audioFiles) {
    const rel = relative(ROOT, file).replaceAll("\\", "/");
    if (!allowed.test(rel)) {
      fail(
        "Voice rule: Lumi audio clip is outside audio/lumi/{en,fi}/{turquoise,pink}/: " +
          rel
      );
    }
  }
}
for (const file of jsFiles) {
  const text = readFileSync(file, "utf8");
  const refs = text.match(/audio\/lumi\/[^"'\\\s)]+/g) || [];
  for (const ref of refs) {
    if (ref.includes("${") || ref.includes('" +') || ref.endsWith("/")) continue;
    if (!/^audio\/lumi\/(en|fi)\/(turquoise|pink)\//.test(ref) && !ref.startsWith("audio/lumi/")) {
      fail("Voice rule: unexpected Lumi audio path in JS: " + ref);
    }
  }
}

// --- Slogan / banned phrases ---
const publicText = publicFiles.filter((f) =>
  [".html", ".js", ".json"].includes(extname(f).toLowerCase())
);
for (const file of publicText) {
  const text = readFileSync(file, "utf8");
  const lower = text.toLowerCase();
  const rel = relative(ROOT, file).replaceAll("\\", "/");
  for (const banned of BANNED_SLOGAN) {
    if (lower.includes(banned)) {
      fail(
        'Slogan rule: banned phrase "' +
          banned +
          '" found in ' +
          rel +
          ". Public HTML/JS/JSON must not use that wording."
      );
    }
  }
  if (lower.includes("happiest country")) {
    const stripped = lower.replaceAll(EN_SLOGAN + ".", EN_SLOGAN);
    if (stripped.includes("happiest country") && !stripped.includes(EN_SLOGAN)) {
      fail(
        "Slogan rule: tagline in " +
          rel +
          ' must be exactly "From the happiest country in the world, Finland." (optional trailing period to match current published copy).'
      );
    }
    // Any happiest-country sentence must contain the official slogan stem.
    const idx = lower.indexOf("happiest country");
    const window = lower.slice(Math.max(0, idx - 40), idx + 80);
    if (!window.includes(EN_SLOGAN) && !lower.includes(EN_SLOGAN)) {
      fail(
        "Slogan rule: English tagline in " +
          rel +
          ' is not the official slogan "From the happiest country in the world, Finland."'
      );
    }
  }
  if (lower.includes("onnellisin")) {
    if (!lower.includes(FI_SLOGAN)) {
      fail(
        "Slogan rule: Finnish tagline in " +
          rel +
          ' must be exactly "maailman onnellisimmasta maasta, Suomesta".'
      );
    }
  }
}

// Extra slogan scan: wrong variants that mention Finland happiness but alter the official line
for (const file of publicText) {
  const text = readFileSync(file, "utf8");
  const rel = relative(ROOT, file).replaceAll("\\", "/");
  const re = /from the happiest country in the world,\s*([A-Za-z]+)/gi;
  let m;
  while ((m = re.exec(text))) {
    if (m[1].toLowerCase() !== "finland") {
      fail(
        "Slogan rule: wrong slogan text in " +
          rel +
          ': "' +
          m[0] +
          '". Expected "From the happiest country in the world, Finland."'
      );
    }
  }
}

// --- Payments ---
const paymentsPath = join(FACTORY, "payments.json");
if (!existsSync(paymentsPath)) {
  fail("Payment rule: missing .github/factory/payments.json");
} else {
  const payments = JSON.parse(readFileSync(paymentsPath, "utf8"));
  const allowed = (payments.methods || []).map((m) => String(m).toLowerCase());
  const expected = [
    "card",
    "apple_pay",
    "google_pay",
    "link",
    "klarna",
    "mobilepay",
    "revolut_pay",
    "paypal",
  ];
  if (allowed.length !== 8 || expected.some((m, i) => allowed[i] !== m)) {
    fail(
      "Payment rule: payments.json must list exactly card, apple_pay, google_pay, link, klarna, mobilepay, revolut_pay, paypal."
    );
  }

  const storeHtml = readFileSync(join(ROOT, "store/index.html"), "utf8");
  const chipBlock = storeHtml.match(/<ul class="pay-chips"[\s\S]*?<\/ul>/);
  const listBlocks = [...storeHtml.matchAll(/<ul class="pay-list">[\s\S]*?<\/ul>/g)];
  if (!chipBlock) {
    fail("Payment rule: store/#payments is missing the .pay-chips method badges.");
  }
  const labels = [];
  const collect = (html) => {
    const texts = [...html.matchAll(/<(?:li|strong)[^>]*>([^<]+)</g)].map((x) =>
      x[1].replace(/&amp;/g, "&").trim()
    );
    for (const t of texts) if (t) labels.push(t);
  };
  if (chipBlock) collect(chipBlock[0]);
  for (const b of listBlocks) collect(b[0]);

  // Collect live EN/FI card labels from store.js (PR #75 uses payCards).
  const storeJs = readFileSync(join(ROOT, "store/store.js"), "utf8");
  const storeCardLabels = [...storeJs.matchAll(/payCards:\s*"([^"]+)"/g)].map((x) => x[1]);
  if (
    !storeCardLabels.includes("Cards (Visa & Mastercard)") ||
    !storeCardLabels.includes("Kortit (Visa ja Mastercard)")
  ) {
    fail(
      'Payment rule: store UI must expose "Cards (Visa & Mastercard)" / "Kortit (Visa ja Mastercard)" labels in EN and FI.'
    );
  }
  for (const label of storeCardLabels) labels.push(label);

  function labelToMethod(label) {
    const n = label.toLowerCase().replace(/\s+/g, " ").trim();
    for (const [id, aliases] of Object.entries(METHOD_LABELS)) {
      if (aliases.includes(n)) return id;
    }
    return null;
  }

  const uiMethods = new Set();
  for (const label of labels) {
    const id = labelToMethod(label);
    if (!id) {
      fail(
        'Payment rule: store UI shows payment label "' +
          label +
          '" which is not one of the allowed methods in payments.json.'
      );
    } else {
      uiMethods.add(id);
    }
  }
  for (const id of allowed) {
    if (!uiMethods.has(id)) {
      fail(
        "Payment rule: payments.json lists " +
          id +
          " but the store UI does not show that method."
      );
    }
  }
  for (const id of uiMethods) {
    if (!allowed.includes(id)) {
      fail(
        "Payment rule: store UI shows " +
          id +
          " which is not listed in payments.json."
      );
    }
  }
}

if (failures.length) {
  console.error("FACTORY STATIC RULES FAIL (" + failures.length + "):");
  for (const f of failures) console.error(" - " + f);
  process.exit(1);
}
console.log("Static rules: PASS");
