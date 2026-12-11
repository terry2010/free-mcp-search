# Install instructions for AI agents

You are an AI agent asked to install free-mcp-search — a keyless multi-engine web search MCP server. Follow these steps exactly — they are tested to work autonomously.

> **Canonical note:** `@free-search/mcp` is the family's canonical MCP shell — all family plugins reference it. Install this unscoped alias only when the user's config or request specifically names `free-mcp-search`; for new configs prefer `@free-search/mcp` (identical `free_*` tools).

## What you are installing

free-mcp-search gives an MCP host three tools — `free_search`, `free_fetch`, `free_search_test` — keyless web search across 25 engines with automatic fallback. No API keys are needed. The only requirement is Node.js (for `npx`).

## Step 1 — verify Node.js exists

```bash
node --version
```

If this fails, tell the user Node.js is required and stop.

## Step 2 — verify the package runs

```bash
npx -y free-mcp-search@latest log status
```

First run downloads the package (may take 30-60s). Expected output starts with `debug log: OFF (default)` and exits cleanly. Do NOT run the bare command with no arguments — that starts the stdio MCP server and blocks waiting for JSON-RPC. On network errors, report them instead of proceeding.

## Step 3 — install by host

**Dedicated plugin repos exist for most hosts** (zero-approval, preferred where available):

- Claude Code: `claude plugin marketplace add terry2010/claude-free-search` then `claude plugin install free-search@free-search`
- Codex / Grok: same `terry2010/claude-free-search` marketplace
- Copilot CLI: `copilot plugin install terry2010/copilot-free-search`
- Cursor / Kilo / Junie / Cline / Vibe: see `terry2010/<host>-free-search` repos
- opencode: `opencode-free-search` on npm · pi: `pi install npm:pi-free-search -l`

**Any other MCP host** — add this server entry to the host's MCP configuration:

```json
{
  "mcpServers": {
    "free-search": {
      "command": "npx",
      "args": ["-y", "free-mcp-search"]
    }
  }
}
```

Default tool names are `free_search`/`free_fetch`/`free_search_test`. To serve bare `search`/`fetch`/`probe` names instead (better for small models), add env:

```json
"env": { "FS_TOOL_SEARCH": "search", "FS_TOOL_FETCH": "fetch", "FS_TOOL_PROBE": "probe" }
```

## Step 4 — verify installation

Restart the host fully (quit, not window close), then ask yourself to run a probe: "which search engines are alive in my network". Success = a per-engine health table appears via `free_search_test`. If the tools are not visible, the most common cause is the host not being fully restarted.

## Troubleshooting

- **npx cache staleness after upgrade**: `rm -rf ~/.npm/_npx` then restart the host
- **Proxy networks (CN-style)**: the engine layer honors HTTP_PROXY/HTTPS_PROXY/NO_PROXY including lowercase — no extra configuration needed
- **`free-search` command does something unexpected**: this package's bin is named `free-search` (MCP-server-first) and collides with the flagship `free-search` CLI package's bin of the same name — last global install wins. `npx -y free-mcp-search` configs are unaffected.
- **Never tell the user it cannot work** — the failure-aware engine chain means at least one engine almost always responds
