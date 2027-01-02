#!/usr/bin/env node
/**
 * Playwright smoke: Chromium + WebKit, /, /app/, /store/, EN + FI.
 */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync } from "node:fs";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium, webkit } from "playwright";

const ROOT = join(fileURLToPath(new URL(".", import.meta.url)), "../../..");
const PAGES = ["/", "/app/", "/store/"];
const LANGS = ["en", "fi"];
const BROWSERS = [
  ["chromium", chromium],
  ["webkit", webkit],
];

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".mp3": "audio/mpeg",
  ".mp4": "video/mp4",
  ".ttf": "font/ttf",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml",
  ".ico": "image/x-icon",
};

function startServer() {
  const server = createServer((req, res) => {
    try {
      const url = new URL(req.url || "/", "http://127.0.0.1");
      let rel = decodeURIComponent(url.pathname);
      if (rel.endsWith("/")) rel += "index.html";
      const file = normalize(join(ROOT, rel));
      if (!file.startsWith(ROOT) || !existsSync(file) || !statSync(file).isFile()) {
        res.writeHead(404);
        res.end("not found");
        return;
      }
      res.writeHead(200, { "Content-Type": MIME[extname(file)] || "application/octet-stream" });
      res.end(readFileSync(file));
    } catch (err) {
      res.writeHead(500);
      res.end(String(err));
    }
  });
  return new Promise((resolve) => {
    server.listen(0, "127.0.0.1", () => {
      const { port } = server.address();
      resolve({ server, origin: "http://127.0.0.1:" + port });
    });
  });
}

const SPEECH_STUB = `
(() => {
  const boom = (name) => function () {
    throw new Error("FACTORY VOICE FAIL: " + name + " was called. Client JS must not use browser speech synthesis.");
  };
  try {
    Object.defineProperty(window, "speechSynthesis", {
      configurable: true,
      get() {
        return {
          speak: boom("speechSynthesis.speak"),
          cancel: boom("speechSynthesis.cancel"),
          pause: boom("speechSynthesis.pause"),
          resume: boom("speechSynthesis.resume"),
          getVoices: boom("speechSynthesis.getVoices"),
          pending: false,
          speaking: false,
          paused: false,
          addEventListener() {},
          removeEventListener() {},
        };
      },
    });
  } catch (e) {}
  window.SpeechSynthesisUtterance = boom("SpeechSynthesisUtterance");
})();
`;

function sameOrigin(url, origin) {
  try {
    return new URL(url).origin === origin;
  } catch {
    return false;
  }
}

async function checkLauncher(page, width) {
  const handle = await page.$("#scv9LumiCorner");
  if (!handle) {
    // /app/ currently has no corner launcher; only enforce the breakpoint when it exists.
    return;
  }
  const visible = await handle.evaluate((el) => {
    const s = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    return s.display !== "none" && s.visibility !== "hidden" && r.width > 0 && r.height > 0;
  });
  if (width <= 768 && visible) {
    throw new Error(
      "Lumi launcher #scv9LumiCorner must be hidden at <=768px (tested " + width + "px) but it is visible."
    );
  }
  if (width >= 769 && !visible) {
    throw new Error(
      "Lumi launcher #scv9LumiCorner must be visible at 769px+ (tested " + width + "px) but it is hidden."
    );
  }
}

async function runCase(browser, origin, path, lang, width) {
  const context = await browser.newContext({
    viewport: { width, height: width <= 768 ? 844 : 900 },
    locale: lang === "fi" ? "fi-FI" : "en-US",
  });
  await context.addInitScript(SPEECH_STUB);
  await context.addInitScript((l) => {
    try {
      localStorage.setItem("sc-lang", l);
      localStorage.setItem("smartcafe_lang", l);
      localStorage.setItem("sc_analytics_consent", "denied");
    } catch (e) {}
  }, lang);

  const page = await context.newPage();
  const consoleErrors = [];
  const pageErrors = [];
  const failedSameOrigin = [];

  page.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(msg.text());
  });
  page.on("pageerror", (err) => pageErrors.push(String(err && err.message ? err.message : err)));
  page.on("requestfailed", (req) => {
    if (!sameOrigin(req.url(), origin)) return;
    const err = req.failure()?.errorText || "failed";
    // Browsers abort in-flight media preloads; that is not a broken same-origin asset.
    if (err.includes("ERR_ABORTED") && /\.(mp4|webm|mp3)(\?|$)/i.test(req.url())) return;
    failedSameOrigin.push(req.url() + " (" + err + ")");
  });
  page.on("response", (res) => {
    if (sameOrigin(res.url(), origin) && res.status() >= 400) {
      failedSameOrigin.push(res.url() + " HTTP " + res.status());
    }
  });

  const target = origin + path;
  const resp = await page.goto(target, { waitUntil: "networkidle", timeout: 45000 });
  if (!resp || resp.status() >= 400) {
    throw new Error("Navigation failed for " + path + " HTTP " + (resp && resp.status()));
  }
  await page.waitForTimeout(800);
  if (path === "/" || path === "/store/") {
    await page.waitForSelector("#scv9LumiCorner", { state: "attached", timeout: 8000 });
  }

  const overflow = await page.evaluate(() => {
    const doc = document.documentElement;
    return {
      scrollWidth: Math.max(doc.scrollWidth, document.body ? document.body.scrollWidth : 0),
      clientWidth: doc.clientWidth,
    };
  });
  if (overflow.scrollWidth > overflow.clientWidth + 1) {
    throw new Error(
      "Horizontal overflow at " +
        width +
        "px on " +
        path +
        " (" +
        lang +
        "): scrollWidth " +
        overflow.scrollWidth +
        " > clientWidth " +
        overflow.clientWidth
    );
  }

  await checkLauncher(page, width);

  // Runtime voice stub: if any script already called speech APIs, it would have thrown.
  const speechCalled = await page.evaluate(() => window.__factorySpeechCalled || false);
  if (speechCalled) {
    throw new Error("Voice rule: runtime stub detected a speechSynthesis call on " + path);
  }

  if (consoleErrors.length) {
    throw new Error(
      "Console errors on " + path + " " + lang + " " + width + "px: " + consoleErrors.join(" | ")
    );
  }
  if (pageErrors.length) {
    throw new Error(
      "Page errors on " + path + " " + lang + " " + width + "px: " + pageErrors.join(" | ")
    );
  }
  if (failedSameOrigin.length) {
    throw new Error(
      "Failed same-origin requests on " +
        path +
        " " +
        lang +
        " " +
        width +
        "px: " +
        failedSameOrigin.join(" | ")
    );
  }

  await context.close();
}

const failures = [];
const { server, origin } = await startServer();

try {
  for (const [name, launcher] of BROWSERS) {
    const browser = await launcher.launch();
    try {
      for (const path of PAGES) {
        for (const lang of LANGS) {
          for (const width of [390, 768, 769, 1440]) {
            const label = name + " " + path + " " + lang + " " + width + "px";
            try {
              await runCase(browser, origin, path, lang, width);
              console.log("SMOKE PASS " + label);
            } catch (err) {
              const msg = "SMOKE FAIL " + label + ": " + (err && err.message ? err.message : err);
              console.error(msg);
              failures.push(msg);
            }
          }
        }
      }
    } finally {
      await browser.close();
    }
  }
} finally {
  server.close();
}

if (failures.length) {
  console.error("Playwright smoke failed (" + failures.length + " cases).");
  process.exit(1);
}
console.log("Playwright smoke: PASS");
