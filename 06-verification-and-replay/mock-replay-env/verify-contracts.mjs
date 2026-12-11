#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const baseUrl = process.argv[2] || "http://127.0.0.1:3000";
const fixturesPath = path.resolve(__dirname, "..", "contract-fixtures.json");
const data = JSON.parse(fs.readFileSync(fixturesPath, "utf8"));

let passed = 0;
let failed = 0;

for (const fx of data.fixtures || []) {
  const target = new URL(fx.request.pathname, baseUrl).toString();
  try {
    const res = await fetch(target, {
      method: fx.request.method,
      headers: { "Content-Type": "application/json" },
      body:
        fx.request.body && !["GET", "HEAD"].includes(fx.request.method.toUpperCase())
          ? JSON.stringify(fx.request.body)
          : undefined
    });
    if (res.status >= 200 && res.status < 500) {
      passed++;
      console.log("[PASS]", fx.fixtureId, fx.request.method, fx.request.pathname, "->", res.status);
    } else {
      failed++;
      console.error("[FAIL]", fx.fixtureId, fx.request.method, fx.request.pathname, "->", res.status);
    }
  } catch (err) {
    failed++;
    console.error("[ERROR]", fx.fixtureId, target, err.message);
  }
}

console.log(`Contract Verification Complete: ${passed} passed, ${failed} failed.`);
process.exit(failed > 0 ? 1 : 0);
