#!/usr/bin/env node
// stdio MCP server — thin shell over free-search-core (createMcpServer).
import { readFileSync } from "node:fs";
import { appendFileSync } from "node:fs";
import { createScheduler, normalizeConfig, createMcpServer } from "free-search-core";

const { version } = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
const cfg = normalizeConfig({});
const rawScheduler = createScheduler({ env: process.env });
// FS_LOG: JSONL evidence log — server start, every search/probe call, engine outcomes on disk.
const logPath = process.env.FS_LOG;
const log = (event, data) => {
  if (!logPath) return;
  try { appendFileSync(logPath, JSON.stringify({ ts: new Date().toISOString(), event, ...data }) + "\n"); } catch {}
};
const scheduler = Object.create(rawScheduler);
for (const m of ["search", "searchAll", "testEngine"]) {
  if (typeof rawScheduler[m] !== "function") continue;
  scheduler[m] = async (...args) => {
    const input = args[0] || {};
    const t0 = Date.now();
    log("call", { method: m, query: input.query, engine: input.engine ?? null });
    try {
      const out = await rawScheduler[m](...args);
      const s = JSON.stringify(out) || "";
      log("result", { method: m, query: input.query, ms: Date.now() - t0, ok: true, servedBy: /"engine":"(\w+)"/.exec(s)?.[1] || /Engine: (\w+)/.exec(s)?.[1] || null, resultsCount: (s.match(/https?:\/\//g) || []).length, head: s.slice(0, 200) });
      return out;
    } catch (e) {
      log("result", { method: m, query: input.query, ms: Date.now() - t0, ok: false, error: String(e?.message || e).slice(0, 300) });
      throw e;
    }
  };
}
log("server-start", { pid: process.pid });
// Tool names are overridable per-host via env (small-model ergonomics, e.g. short names in plugin contexts).
const searchToolName = process.env.FS_TOOL_SEARCH || "search";
const fetchToolName = process.env.FS_TOOL_FETCH || "fetch";
const probeToolName = process.env.FS_TOOL_PROBE || "probe";
await createMcpServer({ scheduler, cfg, fetchToolName, searchToolName, probeToolName, serverInfo: { name: "free-mcp-search", version } }).serve();
