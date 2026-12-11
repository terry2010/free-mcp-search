# free-mcp-search

[![npm](https://img.shields.io/npm/v/free-mcp-search)](https://www.npmjs.com/package/free-mcp-search)
[![license](https://img.shields.io/badge/license-MIT-green)](LICENSE)
[![engines](https://img.shields.io/badge/keyless%20engines-25-blue)](https://github.com/terry2010/free-search-core)
[![llms.txt](https://img.shields.io/badge/llms.txt-agent--readable-purple)](llms.txt)


Free MCP search server — keyless multi-engine web search tools for AI coding agents, no keys no accounts.

Part of the [free-search](https://github.com/terry2010/free-search) family — the same keyless multi-engine engine chain, packaged under this name. **Unscoped alias**: the canonical MCP shell is [`@free-search/mcp`](https://www.npmjs.com/package/@free-search/mcp) — all family plugins reference it; this package serves identical `free_*` tools for configs that already point here. Siblings release in lockstep.

## Works with every agent host

One MCP server, every harness. Dedicated zero-approval plugins exist for most hosts — or configure the MCP server directly anywhere:

| Host | Install |
|---|---|
| Claude Code | `claude plugin marketplace add terry2010/claude-free-search` |
| Codex / Grok | same marketplace — `terry2010/claude-free-search` serves all three |
| Copilot CLI | `copilot plugin install terry2010/copilot-free-search` |
| Cursor / Kilo / Junie / Cline / Vibe | see the `terry2010/<host>-free-search` repos on GitHub |
| opencode / pi | `opencode-free-search` / `pi-free-search` on npm |
| Any other MCP host | stdio config below |

Zero keys, zero accounts, works with any model — including local and non-US models that hosted search tools abandon.

*(The `antigravity-free-search` and `warp-free-search` repos exist but are frozen — zero-investment side products.)*

## Install

```bash
npm install -g free-mcp-search
```

Global install is optional — MCP hosts can also run it straight from the registry with `npx -y free-mcp-search`, no install step.

> **Bin name note:** this package's executable is named `free-search` and starts the **MCP server** (it is meant to be spawned by an MCP host, not typed interactively). The flagship [`free-search`](https://www.npmjs.com/package/free-search) package ships a `free-search` bin of the same name that is **CLI-first** — if you install both globally, whichever was installed last owns the `free-search` command on your PATH. Host configs using `npx -y <package>` are unaffected because npx resolves the package's own bin. For terminal search use `npm i -g free-search`; for MCP hosting use this package (or its siblings).

## Use

Point your MCP host at it:

```json
{ "mcpServers": { "free-mcp-search": { "command": "npx", "args": ["-y", "free-mcp-search"] } } }
```

Tools exposed: `free_search` (search with fallback or fan-out), `free_fetch` (fetch a page as clean markdown) and `free_search_test` (live engine health probe). Tool names are env-overridable via `FS_TOOL_SEARCH`/`FS_TOOL_FETCH`/`FS_TOOL_PROBE` — host plugins use this to serve bare `search`/`fetch`/`probe` names for small models.

Debug logging (off by default, local JSONL only, never visible to the model):

```bash
free-search log on|off|status
```

## Why it exists

- **Zero API keys, zero accounts** — every engine in the chain is free and anonymous
- **Failure-aware fallback** — soft-blocked or rate-limited engines cool down automatically, the chain reorders itself
- **25 engines** — Bing, DuckDuckGo, Baidu-family, independent indexes and more
- **Consensus fan-out** — `engine: "all"` queries engines in parallel and ranks URLs seen by multiple engines higher
- **Proxy-aware** — engine traffic honors `HTTP_PROXY`/`HTTPS_PROXY`/`NO_PROXY` including lowercase variants; required in CN-style networks, zero extra configuration

## Example — what `free_search` returns

Consensus fan-out (`engine: "all"`) output:

```
Fan-out: 32 unique results
1. Some result title [bing,duckduckgo] https://example.com/page
2. Another title [bing] https://example.org/other
...
bing: 14 ok
duckduckgo: 11 ok
brave: failed
```

URLs corroborated by multiple engines rank first; the trailer reports per-engine health.

## FAQ

**Does it need an API key or account?**
No. All 25 engines are keyless — no signup, no credit card, nothing to rotate. Optional engine keys only widen coverage.

**How is this different from the search built into my AI host?**
Built-in search is usually a single backend that rate-limits or region-blocks silently. This server chains 25 engines with failure-aware fallback and adds consensus fan-out that ranks URLs corroborated by multiple independent engines.

**`free-search` vs `free-mcp-search` vs `@free-search/mcp` — which package do I want?**
`@free-search/mcp` is the **canonical MCP shell** — all family plugins reference it; pick it for new MCP host configs. `free-mcp-search` (this one) is the unscoped alias with identical `free_*` tools — use it only if a config already points there. `free-search` is the flagship CLI that *also* serves MCP via `--mcp`. For a terminal CLI use `npm i -g free-search`. See the bin note above if you install globally.

**Does it work behind a corporate proxy or in restricted networks?**
Yes — engine traffic honors `HTTP_PROXY`/`HTTPS_PROXY`/`NO_PROXY` including lowercase variants. No extra configuration needed.

**What is it bad at?**
Breaking news (consensus fan-out structurally favors established pages) and guaranteed-volume workloads (keyless engines rate-limit; paid APIs win on hard queries).

## Family

One engine layer, many ways to use it — pick yours:

**This repo** — `free-mcp-search` on npm: **unscoped alias** of the canonical MCP shell — identical `free_*` tools.

**More npm packages** (all keyless, all MIT):

- **MCP servers** — `@free-search/mcp` (**canonical** — all family plugins reference it), `@websearch/mcp` (sibling with `web_*` names); `free-search` flagship also serves MCP via `--mcp`
- **Terminal CLIs** — `free-search`, `free-search-cli`, `free-web-search`, `@websearch/cli` (bin `websearch`)
- **Native plugins** — `kilo-free-search` (Kilo), `opencode-free-search` (opencode editor), `pi-free-search` (pi agent: `pi install npm:pi-free-search -l`)
- **[free-search-core](https://github.com/terry2010/free-search-core)** — the shared engine library everything here is built on: 25 search engines, zero dependencies, zero API keys. For developers embedding search in their own tools.

**Host plugin repos** on github.com/terry2010: `claude-free-search` (Claude Code plugin, also serves Codex and Grok marketplaces), `copilot-free-search`, `junie-free-search`, `cline-free-search`, `cursor-free-search`, `vibe-free-search`.

Sibling packages sharing the same engine chain: installing more than one is fine.

## License

MIT
