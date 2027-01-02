#!/usr/bin/env node
/**
 * Lint: HTML validity (html-validate, relaxed) and JS syntax (node --check).
 */
import { spawnSync } from "node:child_process";
import { readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(fileURLToPath(new URL(".", import.meta.url)), "../../..");
const FACTORY = join(ROOT, ".github/factory");

function walk(dir, pred, out = []) {
  for (const name of readdirSync(dir)) {
    if (name === ".git" || name === "node_modules" || name === ".github") continue;
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) walk(p, pred, out);
    else if (pred(p)) out.push(p);
  }
  return out;
}

function fail(msg) {
  console.error("FACTORY LINT FAIL: " + msg);
  process.exitCode = 1;
}

const htmlFiles = walk(ROOT, (p) => p.endsWith(".html"));
const jsFiles = walk(ROOT, (p) => p.endsWith(".js"));

if (!htmlFiles.length) fail("no HTML files found to validate");
if (!jsFiles.length) fail("no JS files found to syntax-check");

const hv = spawnSync(
  process.execPath,
  [
    join(FACTORY, "node_modules/html-validate/bin/html-validate.mjs"),
    "--config",
    join(FACTORY, "htmlvalidate.json"),
    ...htmlFiles,
  ],
  { encoding: "utf8" }
);
if (hv.status !== 0) {
  fail(
    "HTML validity check failed. html-validate reported problems in public HTML.\n" +
      (hv.stdout || "") +
      (hv.stderr || "")
  );
} else {
  console.log("HTML validity: PASS (" + htmlFiles.length + " files)");
}

let jsFail = 0;
for (const file of jsFiles) {
  const r = spawnSync(process.execPath, ["--check", file], { encoding: "utf8" });
  if (r.status !== 0) {
    jsFail += 1;
    fail(
      "JS syntax error in " +
        relative(ROOT, file) +
        ". node --check failed:\n" +
        (r.stderr || r.stdout || "")
    );
  }
}
if (!jsFail) console.log("JS syntax: PASS (" + jsFiles.length + " files)");

if (process.exitCode) {
  console.error("Lint job failed. Fix the reported HTML or JS syntax errors.");
  process.exit(1);
}
console.log("Lint job: PASS");
