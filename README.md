# Nano Banana 3 API MCP Server (by BeatAPI)

[![Powered by BeatAPI](https://img.shields.io/badge/Powered%20by-BeatAPI-1258ff?style=flat-square)](https://beatapi.io/nano-banana-2-1-api)
[![MCP Compatible](https://img.shields.io/badge/MCP-1.0%20Compatible-22c55e?style=flat-square)](https://modelcontextprotocol.io)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)

> **Watchlist Notice:** Nano Banana 3 is an unconfirmed upcoming release with no live gateway model ID yet. This repository ships production-ready BeatAPI integrations targeting live **Nano Banana 2.1** (`nano-banana-2.1`) and **Nano Banana Pro** (`nano-banana-pro`) on `POST /v1/images/tasks`, with a single `BEATAPI_MODEL` override ready for Day-0 migration.

Connect Claude Desktop, Claude Code, Cursor, Windsurf, Cline, or any Model Context Protocol (MCP) client directly to **BeatAPI's Nano Banana 3 workflow** (`POST /v1/images/tasks`, default live model `nano-banana-2.1`).

- **Live Model Page & Playground:** [beatapi.io/nano-banana-2-1-api](https://beatapi.io/nano-banana-2-1-api)
- **All BeatAPI Models:** [beatapi.io/models](https://beatapi.io/models)
- **Get an API Key:** [beatapi.io/dashboard/api-keys](https://beatapi.io/dashboard/api-keys)

## Verified Live BeatAPI Pricing

| Tier | BeatAPI Rate | Notes |
| --- | --- | --- |
| `1K (nano-banana-2.1)` | **$0.016** / image | $0.016 per image |
| `2K (nano-banana-2.1)` | **$0.018** / image | $0.018 per image |
| `4K (nano-banana-2.1)` | **$0.035** / image | $0.035 per image |
| `4K (nano-banana-pro)` | **$0.044** / image | $0.044 per image (Pro tier) |

Failed or moderation-blocked jobs are refunded automatically on BeatAPI. Pay-as-you-go with one API key across every video, image, and audio model.

## Quick Start

### Claude Desktop / Cursor / Windsurf (`mcp.json`)

```json
{
  "mcpServers": {
    "nano-banana-3": {
      "command": "npx",
      "args": ["-y", "github:BeatAPI/nano-banana-3-mcp"],
      "env": {
        "BEATAPI_API_KEY": "sk-your-beatapi-key"
      }
    }
  }
}
```

### Claude Code

```bash
claude mcp add nano-banana-3 -e BEATAPI_API_KEY=sk-your-beatapi-key -- npx -y github:BeatAPI/nano-banana-3-mcp
```

### Local & Docker

```bash
git clone https://github.com/BeatAPI/nano-banana-3-mcp.git
cd nano-banana-3-mcp
npm install && npm test
BEATAPI_API_KEY=sk-your-key npm start       # stdio (default)
BEATAPI_API_KEY=sk-your-key npm run start:http  # Streamable HTTP at :8000/mcp
```

## Configuration

| Variable | Default | Purpose |
| --- | --- | --- |
| `BEATAPI_API_KEY` | *(required for generation)* | Bearer key from [beatapi.io/dashboard/api-keys](https://beatapi.io/dashboard/api-keys). `nano_banana3_pricing_and_specs` works with no key. |
| `BEATAPI_MODEL` | `nano-banana-2.1` | Override target model slug at runtime for instant Day-0 upgrades (supported live models: `nano-banana-2.1`, `nano-banana-pro`, `nano-banana-2`, `nano-banana-2-lite`). |
| `BEATAPI_BASE_URL` | `https://api.beatapi.io` | BeatAPI gateway base URL. |
| `MCP_TRANSPORT` | `stdio` | Set to `http` (or pass `--http`) for Streamable HTTP MCP. |

## Related BeatAPI Projects

- **Live BeatAPI Model Page:** [beatapi.io/nano-banana-2-1-api](https://beatapi.io/nano-banana-2-1-api)
- **Nano Banana Pro API:** [beatapi.io/nano-banana-pro-api](https://beatapi.io/nano-banana-pro-api)
- **BeatAPI Model Directory:** [beatapi.io/models](https://beatapi.io/models)
- **BeatAPI/awesome-nano-banana-3-prompts:** [github.com/BeatAPI/awesome-nano-banana-3-prompts](https://github.com/BeatAPI/awesome-nano-banana-3-prompts)
- **ComfyUI Custom Nodes:** [BeatAPI/nano-banana-3-comfyui](https://github.com/BeatAPI/nano-banana-3-comfyui)
- **n8n Community Node:** [BeatAPI/n8n-nodes-nano-banana-3](https://github.com/BeatAPI/n8n-nodes-nano-banana-3)
- **Python / Node / cURL Starter Kit:** [BeatAPI/nano-banana-3-api](https://github.com/BeatAPI/nano-banana-3-api)
- **BeatAPI CLI & SDK:** [BeatAPI/beatapi-cli](https://github.com/BeatAPI/beatapi-cli) · [BeatAPI/beatapi-skill](https://github.com/BeatAPI/beatapi-skill)

## License

MIT — see [LICENSE](LICENSE).
