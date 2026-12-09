#!/usr/bin/env node
// stdio MCP server — thin shell over free-search-core (createMcpServer).
import { readFileSync } from "node:fs";
import { createScheduler, normalizeConfig, createMcpServer } from "free-search-core";

const { version } = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
const cfg = normalizeConfig({});
const scheduler = createScheduler({ env: process.env });
// Tool names are overridable per-host via env (small-model ergonomics, e.g. short names in plugin contexts).
const searchToolName = process.env.FS_TOOL_SEARCH || "free_search";
const fetchToolName = process.env.FS_TOOL_FETCH || "free_fetch";
const probeToolName = process.env.FS_TOOL_PROBE || "free_search_test";
await createMcpServer({ scheduler, cfg, fetchToolName, searchToolName, probeToolName, serverInfo: { name: "free-mcp-search", version } }).serve();
