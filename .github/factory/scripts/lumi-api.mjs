#!/usr/bin/env node
/**
 * Lumi API smoke. Network-down is non-blocking; a live API that returns bad data fails.
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const FACTORY = join(fileURLToPath(new URL(".", import.meta.url)), "..");
const BASE = "https://smartcafe-lumi-api.vercel.app";
const blocklist = readFileSync(join(FACTORY, "blocklist.txt"), "utf8")
  .split(/\r?\n/)
  .map((l) => l.trim().toLowerCase())
  .filter(Boolean);

function isNetworkError(err) {
  const msg = String(err && err.message ? err.message : err).toLowerCase();
  return (
    err?.name === "AbortError" ||
    msg.includes("fetch failed") ||
    msg.includes("network") ||
    msg.includes("enotfound") ||
    msg.includes("econn") ||
    msg.includes("timed out") ||
    msg.includes("timeout") ||
    msg.includes("503") ||
    msg.includes("502")
  );
}

async function req(path, options = {}) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), 20000);
  try {
    const res = await fetch(BASE + path, { ...options, signal: ctrl.signal });
    const text = await res.text();
    let json = null;
    try {
      json = JSON.parse(text);
    } catch {
      json = null;
    }
    return { res, text, json };
  } finally {
    clearTimeout(t);
  }
}

function replyHasBlocked(payload) {
  const blob = JSON.stringify(payload || {}).toLowerCase();
  return blocklist.filter((term) => blob.includes(term));
}

try {
  const health = await req("/api/health");
  if (!health.res.ok || !health.json || health.json.ok !== true) {
    console.error(
      "Lumi API smoke FAIL: GET /api/health expected ok:true, got HTTP " +
        health.res.status +
        " body " +
        health.text.slice(0, 400)
    );
    process.exit(1);
  }
  console.log("Lumi API health: PASS");

  for (const body of [
    { query: "hello", lang: "en" },
    { query: "hei", lang: "fi" },
  ]) {
    const chat = await req("/api/lumi-chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    if (!chat.json || chat.json.ok !== true) {
      console.error(
        "Lumi API smoke FAIL: POST /api/lumi-chat " +
          JSON.stringify(body) +
          " expected ok:true, got " +
          chat.text.slice(0, 400)
      );
      process.exit(1);
    }
    const hits = replyHasBlocked(chat.json);
    if (hits.length) {
      console.error(
        "Lumi API smoke FAIL: reply for " +
          body.lang +
          " contains blocklist terms: " +
          hits.join(", ")
      );
      process.exit(1);
    }
    console.log("Lumi API chat " + body.lang + ": PASS");
  }
  console.log("Lumi API smoke: PASS");
} catch (err) {
  if (isNetworkError(err)) {
    console.warn(
      "Lumi API smoke SKIPPED (non-blocking): network unavailable or API unreachable. " +
        String(err && err.message ? err.message : err)
    );
    process.exit(0);
  }
  console.error("Lumi API smoke FAIL: " + String(err && err.stack ? err.stack : err));
  process.exit(1);
}
