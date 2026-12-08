<p align="center">
  <img src="assets/banner.svg" alt="Nano Banana 3.0 / Nano Banana 3 MCP Server by BeatAPI" width="100%" />
</p>

# Nano Banana 3.0 / Nano Banana 3 API MCP Server — Claude, Cursor & Windsurf (by BeatAPI)

[![CI](https://github.com/BeatAPI/nano-banana-3-mcp/actions/workflows/ci.yml/badge.svg)](https://github.com/BeatAPI/nano-banana-3-mcp/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/BeatAPI/nano-banana-3-mcp?style=flat-square&color=1258ff)](https://github.com/BeatAPI/nano-banana-3-mcp/releases)
[![Powered by BeatAPI](https://img.shields.io/badge/Powered%20by-BeatAPI-1258ff?style=flat-square)](https://beatapi.io/nano-banana-3-api)
[![MCP Compatible](https://img.shields.io/badge/MCP-1.0%20Compatible-22c55e?style=flat-square)](https://modelcontextprotocol.io)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)

**[Connect to Hosted MCP](https://beatapi.io/mcp)** in a Streamable HTTP client with a private Bearer credential. Use the hosted discovery tools to inspect the live image model before generating. The local server below adds model-specific tools and offline pricing. [Client setup](https://docs.beatapi.io/integrations/mcp)

[Prompt examples on GitHub](https://github.com/BeatAPI/awesome-nano-banana-3-prompts) · [Upcoming BeatAPI prompt gallery](https://beatapi.io/nano-banana-3-prompts?utm_source=github&utm_medium=readme&utm_campaign=nano-banana-3-mcp)

> **Watchlist Notice:** **[Nano Banana 3.0](https://beatapi.io/nano-banana-3-api)** (tracked pre-release as `Gempix 3 Pro` / `GEMPIX 3` / `Neon Banana`) is **coming soon to BeatAPI**. Official `@google/genai` 3.8.0 & `google-genai` 3.8.0 SDKs (Dec 7, 2026 PT) already expose its five new image parameter groups — **512–8K & custom `<width>x<height>`**, **native `TRANSPARENT` PNG**, **layered editable `SVG_LAYERING`**, **content-preserving `UPSCALE`**, and **`BASE_IMAGE` + `MASK` masked edits** (read the full breakdown in **[What Is Nano Banana 3.0?](https://beatapi.io/blog/what-is-nano-banana-3)**). Until Google publishes the final retail model ID and launch pricing, this repository runs production-ready BeatAPI calls today on live **Nano Banana 2.1** (`nano-banana-2.1`) and **Nano Banana Pro** (`nano-banana-pro`) on `POST /v1/images/tasks`, with a single `BEATAPI_MODEL` override ready for Day-0 switching.

Production-ready **TypeScript Model Context Protocol (MCP) server** for **Nano Banana 3.0 / Nano Banana 3** on BeatAPI (`POST /v1/images/tasks`, default live route `nano-banana-2.1`). Supports both **stdio** (Claude Desktop, Claude Code, Cursor, Windsurf, Cline, Glama) and **Streamable HTTP** (`/mcp`) with built-in `Idempotency-Key` protection, local file uploads via `POST /v1/files`, and zero-key offline pricing inspection.

- **Live Model Page & Playground:** [beatapi.io/nano-banana-3-api](https://beatapi.io/nano-banana-3-api)
- **Release Timeline & SDK 3.8.0 Guide:** [What Is Nano Banana 3.0? Release Timeline, SDK 3.8.0 & Real Use Cases](https://beatapi.io/blog/what-is-nano-banana-3)
- **All BeatAPI Models:** [beatapi.io/models](https://beatapi.io/models)
- **Get a BeatAPI API Key:** [beatapi.io/dashboard/api-keys](https://beatapi.io/dashboard/apikeys)

## Architecture

```mermaid
flowchart LR
  A["Claude / Cursor / Windsurf / Cline"] --> B["BeatAPI Nano Banana 3 MCP Server"]
  B -->|"Optional local media"| C["POST /v1/files"]
  C -->|"Public HTTPS URL"| B
  B -->|"Idempotency-Key + model=nano-banana-2.1"| D["POST /v1/images/tasks"]
  D -->|"task_id"| E["Poll GET /v1/tasks/{id} or Webhook"]
  E -->|"succeeded"| F["PNG / JPEG Image URL + Usage Receipt"]
  E -->|"failed / moderated"| G["100% Automatic Refund"]
```

## Why Use BeatAPI for Nano Banana 3?

| Capability | BeatAPI (`nano-banana-2.1`) | Typical Third-Party Wrappers |
| --- | --- | --- |
| **Verified Pay-As-You-Go Rates** | 1K (nano-banana-2.1, live): **$0.016**/img · 2K (nano-banana-2.1, live): **$0.018**/img · 4K (nano-banana-2.1, live): **$0.035**/img | Often marked up or bundled into expiring credits |
| **Pricing Benchmark** | Nano Banana 3.0 coming soon; live Nano Banana 2.1 starts at $0.016/img (1K) to $0.035/img (4K) with zero seat fees | Opaque credit multipliers |
| **Failed / Moderated Jobs** | **100% automatic refund** to balance | Frequently non-refundable |
| **Idempotency & Retries** | Native `Idempotency-Key` header prevents duplicate charges | Rare or manual |
| **Unified Multi-Model Gateway** | One Bearer key unlocks image, video, audio, and LLM routes on `api.beatapi.io` | Separate keys & schemas per vendor |
| **Zero-Code Day-0 Upgrade** | Override `BEATAPI_MODEL` when next-gen model ID ships | Hardcoded routes require rewrites |

## Verified Live BeatAPI Pricing

| Tier | BeatAPI Rate | Notes |
| --- | --- | --- |
| `1K (nano-banana-2.1, live)` | **$0.016** / image | $0.016 per image (up to 14 free refs) |
| `2K (nano-banana-2.1, live)` | **$0.018** / image | $0.018 per image (up to 14 free refs) |
| `4K (nano-banana-2.1, live)` | **$0.035** / image | $0.035 per image (up to 14 free refs) |
| `4K (nano-banana-pro, live)` | **$0.044** / image | $0.044 per image (Pro tier) |

Failed or moderation-blocked jobs are refunded automatically on BeatAPI. Pay-as-you-go with one Bearer API key across all video, image, audio, and LLM endpoints.

## Local MCP Tools & Resources

The file upload tool reads files on the machine running stdio. HTTP clients use public reference URLs and send their own Bearer credential with each request.

| Tool | BeatAPI Endpoint | Description |
| --- | --- | --- |
| `nano_banana3_generate_image` | `POST /v1/images/tasks` | Generate 1K, 2K, or 4K PNG/JPEG images from text across 11 aspect ratios. |
| `nano_banana3_edit_image` | `POST /v1/images/tasks` | Edit, relight, or remix 1 to 14 reference images in 1K–4K resolution. |
| `nano_banana3_get_task` | `GET /v1/tasks/{task_id}` | Fetch task status, usage receipt, and final image URL (optional `wait_until_done`). |
| `nano_banana3_upload_file` | `POST /v1/files` | Upload a local PNG/JPEG/WebP file (≤50 MB) and receive a public HTTPS URL. |
| `nano_banana3_pricing_and_specs` | *(offline, zero-key)* | Inspect live BeatAPI `nano-banana-2.1` specs, watchlist status, and verified per-image rates. |

- **MCP Resource:** `nano-banana-3://specs` — machine-readable JSON contract, live model list, and pricing tiers.

## Quick Start

### 1. Claude Desktop / Cursor / Windsurf / Cline (`mcp.json`)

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

### 2. Claude Code CLI

```bash
claude mcp add nano-banana-3 -e BEATAPI_API_KEY=sk-your-beatapi-key -- npx -y github:BeatAPI/nano-banana-3-mcp
```

### 3. Run Locally from Source (stdio & Streamable HTTP)

```bash
git clone https://github.com/BeatAPI/nano-banana-3-mcp.git
cd nano-banana-3-mcp
npm install && npm test
BEATAPI_API_KEY=sk-your-key npm start            # stdio transport (default)
npm run start:http   # Streamable HTTP at http://localhost:8000/mcp
```

### 4. Docker (stdio & HTTP)

```bash
docker build -t beatapi-nano-banana-3-mcp .

# Stdio mode (Claude Desktop / Glama inspection)
docker run --rm -i -e BEATAPI_API_KEY="$BEATAPI_API_KEY" beatapi-nano-banana-3-mcp

# Streamable HTTP mode (remote gateways)
docker run --rm -p 127.0.0.1:8000:8000 -e MCP_TRANSPORT=http beatapi-nano-banana-3-mcp
```

## Example Agent Prompts

- *"Run `nano_banana3_pricing_and_specs` to compare 1K, 2K, and 4K BeatAPI pricing before generating."*
- *"Generate a 2K 16:9 editorial product shot of matte titanium headphones on dark slate with `nano_banana3_generate_image`."*
- *"Upload `./product.png` and `./background.png` via `nano_banana3_upload_file`, then composite them with natural window shadows using `nano_banana3_edit_image`."*
- *"Switch to `nano-banana-pro` for a 4K poster with crisp headline typography."*

## What's Coming in Nano Banana 3.0 (Verified in `google-genai` 3.8.0)

Both official Google SDKs (`@google/genai` 3.8.0 on npm and `google-genai` 3.8.0 on PyPI, published Dec 7, 2026 PT) expose five new image-API parameter groups ahead of Nano Banana 3.0's public launch — see BeatAPI's full technical breakdown in **[What Is Nano Banana 3.0?](https://beatapi.io/blog/what-is-nano-banana-3)** and track availability on **[beatapi.io/nano-banana-3-api](https://beatapi.io/nano-banana-3-api)**:

| SDK 3.8.0 Capability | What It Solves | BeatAPI Status |
| --- | --- | --- |
| **512–8K & Custom `<width>x<height>`** | Direct 8K print assets and exact web slots (e.g. `1200x630`) without post-cropping | Coming soon on [`/nano-banana-3-api`](https://beatapi.io/nano-banana-3-api) (8K live today on [Kling Image 4.0](https://beatapi.io/kling-4-0-image-api)) |
| **Native `TRANSPARENT` PNG** | Alpha-channel cutouts in one call with no second background-removal API | Coming soon (transparent PNG live today on [GPT Image 2.6](https://beatapi.io/gpt-image-2-6-api)) |
| **Layered Editable `SVG_LAYERING`** | Export separate vector layers directly into Figma or Illustrator | Coming soon on [`/nano-banana-3-api`](https://beatapi.io/nano-banana-3-api) |
| **Content-Preserving `UPSCALE`** | Screen 20 low-cost 512/1K concepts, then faithfully upscale winners to 4K/8K | Coming soon on [`/nano-banana-3-api`](https://beatapi.io/nano-banana-3-api) |
| **Pixel-Locked `BASE_IMAGE` + `MASK`** | Redraw only white-masked pixels without drifting faces, labels, or lighting | Coming soon on [`/nano-banana-3-api`](https://beatapi.io/nano-banana-3-api) |

## Production Prompt & Workflow Cookbook (Live Nano Banana 2.1 & Pro Today)

While Nano Banana 3.0 launches, live `nano-banana-2.1` delivers **$0.016/image at 1K** and supports up to **14 simultaneous reference images**, making it ideal for e-commerce pipelines and multi-asset brand systems:

### Recipe 1: 14-Reference E-Commerce Catalog Consistency
- Pass product angles + texture swatches + moodboard shots in `images: [url1, url2, ...]`:
  > *"Place the brushed aluminum espresso grinder from the first three reference images onto the warm oak kitchen counter from image 4, keeping the engraved logo crisp and adding soft 45-degree morning window shadows."*
- Recommended tier: `model: "nano-banana-2.1"`, `resolution: "2K"`, `output_format: "png"` (**$0.018/image**).

### Recipe 2: Typography-Heavy 4K Key Visuals (`nano-banana-pro`)
- When rendering posters, packaging labels, or UI mockups with exact headlines, switch to `model: "nano-banana-pro"`, `resolution: "4K"` (**$0.044/image**):
  > *"Swiss modernist exhibition poster on textured off-white cotton paper. Bold Helvetica headline reading 'AUTUMN ACOUSTICS 2026', cobalt geometric wave motif below, crisp micro-printed dates in lower left."*

### Recipe 3: High-Throughput 1K Exploration → 4K Production
- Generate 10 layout candidates at `1K` (**$0.16 total**), pick the strongest composition, and re-render or edit at `4K` (**$0.035**).

## Raw BeatAPI REST Equivalent

```bash
curl -sS -X POST "https://api.beatapi.io/v1/images/tasks" \
  -H "Authorization: Bearer $BEATAPI_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: $(uuidgen)" \
  -d '{
    "model": "nano-banana-2.1",
    "prompt": "Minimalist architectural studio photo of a cobalt glass decanter on travertine stone, morning sun.",
    "resolution": "1K",
    "aspect_ratio": "1:1",
    "output_format": "png"
  }'
```

## Configuration

| Environment Variable | Default | Purpose |
| --- | --- | --- |
| `BEATAPI_API_KEY` | *(required for generation)* | Bearer key from [beatapi.io/dashboard/api-keys](https://beatapi.io/dashboard/apikeys). `nano_banana3_pricing_and_specs` works with no key. |
| `BEATAPI_MODEL` | `nano-banana-2.1` | Runtime model override for Day-0 switching (live options: `nano-banana-2.1`, `nano-banana-pro`, `nano-banana-2`, `nano-banana-2-lite`). |
| `BEATAPI_BASE_URL` | `https://api.beatapi.io` | BeatAPI gateway base URL. |
| `MCP_TRANSPORT` | `stdio` | Set to `http` (or pass `--http`) to serve Streamable HTTP MCP at `/mcp`. |
| `PORT` | `8000` | HTTP port when running in Streamable HTTP mode. |

## Live Gateway Contract & Practical Notes

- **Gateway Base URL:** `https://api.beatapi.io`
- **Create Task Endpoint:** `POST /v1/images/tasks`
- **Task Status Endpoint:** `GET /v1/tasks/{task_id}`
- **Media Upload Endpoint:** `POST /v1/files` (raw binary body + exact `Content-Type` + explicit `Content-Length`)
- **Default Live Model:** `nano-banana-2.1` (selectable live models: `nano-banana-2.1`, `nano-banana-pro`, `nano-banana-2`, `nano-banana-2-lite`)
- Upcoming **Nano Banana 3.0** capabilities verified in `@google/genai` 3.8.0 & `google-genai` 3.8.0: `512`–`8K` & custom `<width>x<height>`, `TRANSPARENT` PNG background, `SVG_LAYERING`, batch `UPSCALE`, and `BASE_IMAGE` + `MASK` masked edits ([read full breakdown](https://beatapi.io/blog/what-is-nano-banana-3)).
- Live today on `nano-banana-2.1` & `nano-banana-pro`: 1K/2K/4K PNG/JPEG across 11 aspect ratios with up to **14 reference images** (`images` array).
- Need native transparent PNGs or 8K today before Nano Banana 3.0 launches? Call live [GPT Image 2.6](https://beatapi.io/gpt-image-2-6-api) (transparent PNG/GIF) or [Kling Image 4.0](https://beatapi.io/kling-4-0-image-api) (8K) with the exact same BeatAPI key.
- Upload local reference files through `POST /v1/files` (raw binary + `Content-Length`) before calling `POST /v1/images/tasks`.

## Troubleshooting & HTTP Status Codes

| HTTP Status | Meaning | How to Fix |
| --- | --- | --- |
| `401 Unauthorized` | Missing or invalid `BEATAPI_API_KEY` | Generate or rotate your Bearer key at [beatapi.io/dashboard/api-keys](https://beatapi.io/dashboard/apikeys). |
| `402 Payment Required` | Insufficient USD balance for selected tier | Top up your BeatAPI balance; failed jobs are refunded automatically. |
| `413 / 415` | Upload file exceeds size limit or unsupported MIME | Keep images/audio ≤ 50 MB and videos ≤ 100 MB; send raw bytes with exact `Content-Type` & `Content-Length`. |
| `422 Unprocessable Entity` | Parameter outside live model contract | Verify resolution, aspect ratio, duration, and reference counts against the live model spec. |
| `429 Too Many Requests` | Short-term burst rate limit hit | Respect `Retry-After` and reuse the same `Idempotency-Key` when retrying safely. |
| `status: "failed"` | Upstream render or safety check failed | Inspect `task.error.message`; BeatAPI automatically refunds failed tasks. |

## Frequently Asked Questions (FAQ)

### 1. Is Nano Banana 3.0 / Nano Banana 3 officially released yet?
No. Google (Nano Banana / Gemini Image family) has not launched a confirmed public `nano-banana-3` API endpoint yet. Rather than shipping fake placeholders, this MCP server runs today against BeatAPI’s live **`nano-banana-2.1`** production route and lets you switch on Day 0 via `BEATAPI_MODEL`.

### 2. How much does it cost to run Nano Banana 3 via BeatAPI?
Nano Banana 3.0 pricing publishes at launch on beatapi.io/nano-banana-3-api. Live today on BeatAPI — Nano Banana 2.1: 1K $0.016 · 2K $0.018 · 4K $0.035/img; Pro: 1K/2K $0.039 · 4K $0.044/img. There is no monthly seat subscription—you only pay for succeeded output images.

### 3. How do I switch models when a new Nano Banana 3 model ID launches?
Set `BEATAPI_MODEL=<new-model-id>` (or pass the `model` parameter directly in your MCP server). Because BeatAPI normalizes `POST /v1/images/tasks` and `GET /v1/tasks/{task_id}`, your integration keeps working without rewriting request or polling logic.

### 4. Does this support multi-image editing and 4K output?
Yes. Live `nano-banana-2.1` supports text-to-image and multi-image editing with up to **14 reference images** at **1K, 2K, and 4K** in PNG or JPEG format.

### 5. Do I get charged if a generation fails or hits content moderation?
No. BeatAPI automatically refunds 100% of the task charge when a job ends in `failed` or `canceled` status, and every `POST` request includes an `Idempotency-Key` to prevent duplicate billing on network retries.

### 6. Can I inspect pricing and specs before adding a BeatAPI API key?
Yes. The MCP server starts cleanly with no API key configured (passing Glama and local MCP inspection), and the read-only `nano_banana3_pricing_and_specs` tool works offline without credentials.

## Testing

```bash
npm test
```

Runs strict TypeScript compilation (`tsc`) plus an end-to-end stdio JSON-RPC integration test (`initialize`, `tools/list`, and zero-key `nano_banana3_pricing_and_specs`).

## Related BeatAPI Projects

- **Live BeatAPI Model Page & Playground:** [beatapi.io/nano-banana-3-api](https://beatapi.io/nano-banana-3-api)
- **What Is Nano Banana 3.0? (SDK 3.8.0 & Timeline Guide):** [beatapi.io/blog/what-is-nano-banana-3](https://beatapi.io/blog/what-is-nano-banana-3)
- **Live Nano Banana 2.1 API ($0.016/img):** [beatapi.io/nano-banana-2-1-api](https://beatapi.io/nano-banana-2-1-api)
- **Live Nano Banana Pro API ($0.039/img):** [beatapi.io/nano-banana-pro-api](https://beatapi.io/nano-banana-pro-api)
- **BeatAPI/awesome-nano-banana-3-prompts:** [github.com/BeatAPI/awesome-nano-banana-3-prompts](https://github.com/BeatAPI/awesome-nano-banana-3-prompts)
- **All BeatAPI Models:** [beatapi.io/models](https://beatapi.io/models)
- **ComfyUI Custom Nodes:** [BeatAPI/nano-banana-3-comfyui](https://github.com/BeatAPI/nano-banana-3-comfyui)
- **n8n Community Node:** [BeatAPI/n8n-nodes-nano-banana-3](https://github.com/BeatAPI/n8n-nodes-nano-banana-3)
- **Python / Node.js / cURL Starter Kit:** [BeatAPI/nano-banana-3-api](https://github.com/BeatAPI/nano-banana-3-api)
- **BeatAPI CLI & Agent Skill:** [BeatAPI/beatapi-cli](https://github.com/BeatAPI/beatapi-cli) · [BeatAPI/beatapi-skill](https://github.com/BeatAPI/beatapi-skill)

## License

MIT — see [LICENSE](LICENSE).
