#!/usr/bin/env node
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const port = Number(process.argv[2] || 4010);
const fixturesPath = path.resolve(__dirname, "..", "contract-fixtures.json");
const data = JSON.parse(fs.readFileSync(fixturesPath, "utf8"));

const routeMap = new Map();
for (const fx of data.fixtures || []) {
  const key = `${fx.request.method.toUpperCase()} ${fx.request.pathname}`;
  if (!routeMap.has(key)) routeMap.set(key, fx.expectedResponse);
}

const server = http.createServer((req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,PUT,PATCH,DELETE,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
  if (req.method === "OPTIONS") {
    res.writeHead(204);
    res.end();
    return;
  }
  const u = new URL(req.url || "/", "http://127.0.0.1");
  const key = `${(req.method || "GET").toUpperCase()} ${u.pathname}`;
  const match = routeMap.get(key);
  if (match) {
    res.writeHead(match.status || 200, { "Content-Type": match.mimeType || "application/json" });
    res.end(
      typeof match.bodySample === "string"
        ? match.bodySample
        : JSON.stringify(match.bodySample ?? { ok: true })
    );
    return;
  }
  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ error: "No recorded fixture for " + key }));
});

server.listen(port, "127.0.0.1", () => {
  console.log(`[ExactApp Mock Replay Server] Listening on http://127.0.0.1:${port} (${routeMap.size} routes)`);
});
