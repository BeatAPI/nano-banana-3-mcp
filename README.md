<p align="center">
  <img src="assets/banner.svg" alt="Nano Banana 3 Beta / Nano Banana 3 MCP Server by BeatAPI" width="100%" />
</p>

# Nano Banana 3 Beta / Nano Banana 3 API MCP Server — Claude, Cursor & Windsurf (by BeatAPI)

[![CI](https://github.com/BeatAPI/nano-banana-3-mcp/actions/workflows/ci.yml/badge.svg)](https://github.com/BeatAPI/nano-banana-3-mcp/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/BeatAPI/nano-banana-3-mcp?style=flat-square&color=1258ff)](https://github.com/BeatAPI/nano-banana-3-mcp/releases)
[![Powered by BeatAPI](https://img.shields.io/badge/Powered%20by-BeatAPI-1258ff?style=flat-square)](https://beatapi.io/nano-banana-3-api)
[![MCP Compatible](https://img.shields.io/badge/MCP-1.0%20Compatible-22c55e?style=flat-square)](https://modelcontextprotocol.io)
[![Official MCP Registry](https://img.shields.io/badge/Official%20MCP%20Registry-Listed-6366f1?style=flat-square)](https://registry.modelcontextprotocol.io/v0/servers?search=io.github.BeatAPI%2Fnano-banana-3-mcp)
[![Try on RapidAPI](https://img.shields.io/badge/Try%20on-RapidAPI-0055DA?style=flat-square)](https://rapidapi.com/kh844257437/api/nano-banana-3-api-ai-image-generator-editor-8k1)
[![Run on Apify](https://img.shields.io/badge/Run%20on-Apify-00B388?style=flat-square)](https://apify.com/beatapi/beatapi-nano-banana-3)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)

**[Connect to Hosted MCP](https://beatapi.io/mcp)** in any Streamable HTTP client with a private Bearer credential, or run this local TypeScript MCP server for dedicated **Nano Banana 3 Beta** tools and offline pricing inspection. [Client setup guide](https://beatapi.io/docs/integrations/mcp)

> **Live on BeatAPI (`nano-banana-3-beta`):** Google **Nano Banana 3** is live in production on **[beatapi.io/nano-banana-3-api](https://beatapi.io/nano-banana-3-api)** (EN/ZH/JA/KO) at **up to 85% off Google list** — **1K & 2K `$0.025/img`**, **4K `$0.035/img`** (69% off `$0.113`), **8K `$0.05/img`** (85% off `$0.3402`). Supports native `background: "transparent"` PNG, `upscale: true` (2K–8K), `layers: true` PNG layer decomposition, 1–3 PDF `documents`, and MP4/YouTube `videos` inputs on `POST /v1/images/tasks`.

Production-ready **TypeScript Model Context Protocol (MCP) server** strictly matching BeatAPI's live **`nano-banana-3-beta`** OpenAPI contract (`POST /v1/images/tasks`, `additionalProperties: false`). Supports **1K–8K generation**, **native `background: "transparent"` PNG**, dedicated **`upscale: true` (2K–8K)**, **`layers: true` PNG layer splitting**, **1–3 PDF `documents`**, and **MP4/YouTube `videos`** inputs across **stdio** and **Streamable HTTP** (`/mcp`).

- **Live Nano Banana 3 API Page & Playground (EN/ZH/JA/KO):** [beatapi.io/nano-banana-3-api](https://beatapi.io/nano-banana-3-api)
- **110+ Source-Linked Prompt Gallery (EN/ZH/JA):** [beatapi.io/nano-banana-3-prompts](https://beatapi.io/nano-banana-3-prompts?utm_source=github&utm_medium=referral&utm_campaign=nano-banana-3-mcp) · [BeatAPI/awesome-nano-banana-3-prompts](https://github.com/BeatAPI/awesome-nano-banana-3-prompts)
- **Launch Guide & SDK Breakdown:** [What Is Nano Banana 3.0? Release Timeline, SDK 3.8.0 & Real Use Cases](https://beatapi.io/blog/what-is-nano-banana-3)
- **All BeatAPI Models:** [beatapi.io/models](https://beatapi.io/models)
- **Get a BeatAPI API Key:** [beatapi.io/dashboard/apikeys](https://beatapi.io/dashboard/apikeys)

## Architecture

```mermaid
flowchart LR
  A["Claude / Cursor / Windsurf / Cline"] --> B["BeatAPI Nano Banana 3 MCP Server"]
  B -->|"Optional local media"| C["POST /v1/files"]
  C -->|"Public HTTPS URL"| B
  B -->|"Idempotency-Key + model=nano-banana-3-beta"| D["POST /v1/images/tasks"]
  D -->|"task_id"| E["Poll GET /v1/tasks/{id} or Webhook"]
  E -->|"succeeded"| F["PNG / JPEG Image URL + Usage Receipt"]
  E -->|"failed / moderated"| G["100% Automatic Refund"]
```

## Why Use BeatAPI for Nano Banana 3?

| Capability | BeatAPI (`nano-banana-3-beta`) | Typical Third-Party Wrappers |
| --- | --- | --- |
| **Verified Pay-As-You-Go Rates** | 1K (nano-banana-3-beta): **$0.025**/img · 2K (nano-banana-3-beta): **$0.025**/img · 4K (nano-banana-3-beta): **$0.035**/img | Often marked up or bundled into expiring credits |
| **Pricing Benchmark** | BeatAPI $0.025 (1K/2K) · $0.035 (4K) · $0.05 (8K) vs Google official $0.0336 / $0.0504 / $0.113 / $0.3402 (up to 85% off) | Opaque credit multipliers |
| **Failed / Moderated Jobs** | **100% automatic refund** to balance | Frequently non-refundable |
| **Idempotency & Retries** | Native `Idempotency-Key` header prevents duplicate charges | Rare or manual |
| **Unified Multi-Model Gateway** | One Bearer key unlocks image, video, audio, and LLM routes on `api.beatapi.io` | Separate keys & schemas per vendor |
| **Zero-Code Day-0 Upgrade** | Override `BEATAPI_MODEL` when next-gen model ID ships | Hardcoded routes require rewrites |

## Verified Live BeatAPI Pricing (`nano-banana-3-beta`)

| Tier | BeatAPI Rate | Savings vs Google Official List |
| --- | --- | --- |
| `1K (nano-banana-3-beta)` | **$0.025** / image | 26% off Google list ($0.0336/img) |
| `2K (nano-banana-3-beta)` | **$0.025** / image | 50% off Google list ($0.0504/img) |
| `4K (nano-banana-3-beta)` | **$0.035** / image | 69% off Google list ($0.1130/img) |
| `8K (nano-banana-3-beta)` | **$0.05** / image | 85% off Google list ($0.3402/img · defaults to jpeg) |

Failed or moderation-blocked jobs are refunded automatically on BeatAPI. Pay-as-you-go with one Bearer API key across all image, video, audio, and LLM endpoints.

## Local MCP Tools & Resources (7 Tools + 1 Resource)

The file upload tool reads files on the machine running stdio. HTTP clients pass public HTTPS URLs and send their own Bearer credential with each request (local filesystem uploads are disabled in HTTP mode).

| Tool | BeatAPI Endpoint | Description |
| --- | --- | --- |
| `nano_banana3_generate_image` | `POST /v1/images/tasks` | Generate 1K–8K images or transparent PNGs (`background: "transparent"`), optionally grounded on 1–3 PDF `documents` or 1 MP4/YouTube `videos` link. |
| `nano_banana3_edit_image` | `POST /v1/images/tasks` | Edit or remix 1 to 14 reference images in 1K–8K with optional transparent background, PDF, or video grounding. |
| `nano_banana3_upscale_image` | `POST /v1/images/tasks` (`upscale: true`) | Enlarge 1 image to 2K ($0.025), 4K ($0.035), or 8K ($0.05) without redrawing (automatically omits `prompt` & `aspect_ratio`). |
| `nano_banana3_split_layers` | `POST /v1/images/tasks` (`layers: true`) | Split 1 image into a background layer + transparent PNG foreground layers at 1K or 2K (optional `prompt`). |
| `nano_banana3_get_task` | `GET /v1/tasks/{task_id}` | Fetch task status, usage receipt, and output URLs / layers (optional `wait_until_done`). |
| `nano_banana3_upload_file` | `POST /v1/files` | Upload a local PNG/JPEG/WebP image (≤50 MB) in stdio mode and receive a public HTTPS URL. |
| `nano_banana3_pricing_and_specs` | *(offline, zero-key)* | Inspect live BeatAPI `nano-banana-3-beta` OpenAPI specs and verified pricing with no key required. |

- **MCP Resource:** `nano-banana-3://specs` — machine-readable JSON contract, model list, and verified BeatAPI pricing tiers.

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
npm ci && npm test
BEATAPI_API_KEY=sk-your-key npm start   # stdio transport (default)
npm run start:http                      # Streamable HTTP at http://127.0.0.1:8000/mcp
```

### 4. Docker (Non-Root stdio & HTTP)

```bash
docker build -t beatapi-nano-banana-3-mcp .

# Stdio mode (Claude Desktop / Glama inspection)
docker run --rm -i -e BEATAPI_API_KEY="$BEATAPI_API_KEY" beatapi-nano-banana-3-mcp

# Streamable HTTP mode (clients pass Authorization: Bearer sk-...)
docker run --rm -p 127.0.0.1:8000:8000 -e MCP_TRANSPORT=http beatapi-nano-banana-3-mcp
```

## Example Agent Prompts

- *"Generate a 2K transparent PNG sticker of a glass water bottle with soft highlights using `nano_banana3_generate_image` (`background: "transparent"`, `output_format: "png"`)."*
- *"Upscale `https://.../draft.png` to 8K for $0.05 using `nano_banana3_upscale_image`."*
- *"Split `https://.../product.png` into separate background and transparent foreground PNG layers using `nano_banana3_split_layers`."*
- *"Read `https://.../q4-report.pdf` via `documents` and generate a clean 9:16 executive infographic at 4K."*

## Live Nano Banana 3 Beta Capabilities on BeatAPI (`nano-banana-3-beta`)

**Nano Banana 3 Beta** is live in production on **[beatapi.io/nano-banana-3-api](https://beatapi.io/nano-banana-3-api)** (EN/ZH/JA/KO) at **26%–85% off Google list prices** — explore **[110+ source-linked Nano Banana 3 prompts](https://beatapi.io/nano-banana-3-prompts)** and our **[release guide](https://beatapi.io/blog/what-is-nano-banana-3)**:

| Live BeatAPI Parameter | What It Does on `POST /v1/images/tasks` | Contract Rules |
| --- | --- | --- |
| **`background: "transparent"`** | Generates native alpha-channel PNG cutouts, icons, and product stickers in one call | Requires `output_format: "png"` (cannot combine with `jpeg`) |
| **`upscale: true`** | Enlarges 1 image in `images` to `2K`, `4K`, or `8K` without redrawing composition | Send **no `prompt`** and omit `aspect_ratio` |
| **`layers: true`** | Splits 1 image in `images` into a background layer + transparent PNG foreground layers | `prompt` optional; `resolution` `1K`/`2K`; `output_format: "png"` |
| **`documents: [pdf_url]`** | Reads 1–3 public HTTPS PDF files before drawing (e.g. report-to-infographic) | Public HTTPS PDF links |
| **`videos: [video_url]`** | Watches 1 public MP4 or YouTube URL before drawing (e.g. trailer-to-poster) | 1 HTTPS MP4 or public YouTube URL |
| **`resolution: "8K"`** | Ultra-high-res 8K output for **$0.05/img** (85% off Google’s `$0.3402` list) | Defaults to `jpeg` at 8K; send `output_format: "png"` for PNG |

## Production Prompt & Workflow Cookbook (`nano-banana-3-beta`)

### Recipe 1: Transparent PNG Product Cutout (**$0.025 at 2K** — 50% off Google)
> *"A glass water bottle sticker with crisp highlights and frosted label, clean edges on transparent background."*
- Params: `model: "nano-banana-3-beta"`, `resolution: "2K"`, `background: "transparent"`, `output_format: "png"`.

### Recipe 2: Content-Preserving 8K Upscale (**$0.05** — 85% off Google’s $0.3402)
- Pass `model: "nano-banana-3-beta"`, `images: ["https://..."]`, `upscale: true`, `resolution: "8K"` (send **no `prompt`** and omit `aspect_ratio`).

### Recipe 3: Layer Split (`layers: true`) & Multimodal PDF/Video Grounding
- **Layer Split:** `images: [product_url]`, `layers: true`, `resolution: "2K"`, `output_format: "png"`, optional `prompt: "Separate the bottle, the label, and the background."`.
- **PDF Infographic / Video Poster:** pass `documents: ["https://.../report.pdf"]` with `aspect_ratio: "9:16"`, or `videos: ["https://.../trailer.mp4"]` with `aspect_ratio: "2:3"`.

## Raw BeatAPI REST Equivalent

```bash
curl -sS -X POST "https://api.beatapi.io/v1/images/tasks" \
  -H "Authorization: Bearer $BEATAPI_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: $(uuidgen)" \
  -d '{
    "model": "nano-banana-3-beta",
    "prompt": "A glass water bottle sticker with soft highlights.",
    "resolution": "2K",
    "background": "transparent",
    "output_format": "png"
  }'
```

## Configuration

| Environment Variable | Default | Purpose |
| --- | --- | --- |
| `BEATAPI_API_KEY` | *(required for generation)* | Bearer key from [beatapi.io/dashboard/apikeys](https://beatapi.io/dashboard/apikeys). `nano_banana3_pricing_and_specs` works with no key. |
| `BEATAPI_MODEL` | `nano-banana-3-beta` | Override target model (`nano-banana-3-beta`, `nano-banana-2.1`, `nano-banana-pro`, `nano-banana-2`). |
| `BEATAPI_BASE_URL` | `https://api.beatapi.io` | BeatAPI gateway base URL. |
| `MCP_TRANSPORT` | `stdio` | Set to `http` (or pass `--http`) to serve Streamable HTTP MCP at `/mcp`. |
| `PORT` | `8000` | HTTP port when running in Streamable HTTP mode. |

## Live Gateway Contract & Practical Notes

- **Gateway Base URL:** `https://api.beatapi.io`
- **Create Task Endpoint:** `POST /v1/images/tasks`
- **Task Status Endpoint:** `GET /v1/tasks/{task_id}`
- **Media Upload Endpoint:** `POST /v1/files` (raw binary body + exact `Content-Type` + explicit `Content-Length`)
- **Default Live Model:** `nano-banana-3-beta` (selectable live models: `nano-banana-3-beta`, `nano-banana-2.1`, `nano-banana-pro`, `nano-banana-2`)
- Live BeatAPI gateway model ID: **`nano-banana-3-beta`** (`POST /v1/images/tasks`, strict OpenAPI schema `additionalProperties: false`).
- **Transparent PNG:** set `background: "transparent"` + `output_format: "png"` (combining `transparent` with `jpeg` is rejected).
- **Upscale (`upscale: true`):** enlarges 1 image in `images` without redrawing — send **no `prompt`**, omit `aspect_ratio`, and set `resolution` to `2K`, `4K`, or `8K`.
- **Layer Split (`layers: true`):** splits 1 image in `images` into a background layer + transparent PNG foreground layers (`prompt` optional, `resolution` `1K` or `2K`, `output_format: "png"`).
- **Multimodal Grounding:** pass 1–3 public HTTPS PDF URLs in `documents` (e.g. PDF-to-infographic) or 1 MP4 / YouTube URL in `videos` (e.g. trailer-to-poster).
- **8K Default Format:** at `8K`, `output_format` defaults to `jpeg` — pass `output_format: "png"` explicitly if you need PNG.

## Troubleshooting & HTTP Status Codes

| HTTP Status | Meaning | How to Fix |
| --- | --- | --- |
| `401 Unauthorized` | Missing or invalid `BEATAPI_API_KEY` | Generate or rotate your Bearer key at [beatapi.io/dashboard/apikeys](https://beatapi.io/dashboard/apikeys). |
| `402 Payment Required` | Insufficient USD balance for selected tier | Top up your BeatAPI balance; failed jobs are refunded automatically. |
| `413 / 415` | Upload file exceeds size limit or unsupported MIME | Keep images/audio ≤ 50 MB and videos ≤ 100 MB; send raw bytes with exact `Content-Type` & `Content-Length`. |
| `422 Unprocessable Entity` | Parameter outside live model contract | Verify resolution, aspect ratio, duration, and reference counts against the live model spec. |
| `429 Too Many Requests` | Short-term burst rate limit hit | Respect `Retry-After` and reuse the same `Idempotency-Key` when retrying safely. |
| `status: "failed"` | Upstream render or safety check failed | Inspect `task.error.message`; BeatAPI automatically refunds failed tasks. |

## Frequently Asked Questions (FAQ)

### 1. Is Nano Banana 3 officially launched and available on BeatAPI?
Yes! **Nano Banana 3 Beta** (`nano-banana-3-beta`) is **live in production on BeatAPI** (`POST /v1/images/tasks`) at **1K `$0.025`**, **2K `$0.025`** (50% off), **4K `$0.035`** (69% off), and **8K `$0.05`** (85% off Google’s `$0.3402` list price). Browse [beatapi.io/nano-banana-3-api](https://beatapi.io/nano-banana-3-api) and [110+ source-linked prompts](https://beatapi.io/nano-banana-3-prompts).

### 2. How much does it cost to run Nano Banana 3 via BeatAPI?
Verified live BeatAPI `nano-banana-3-beta` rates: 1K $0.025 (26% off $0.0336) · 2K $0.025 (50% off $0.0504) · 4K $0.035 (69% off $0.113) · 8K $0.05 (85% off $0.3402). There is no monthly seat subscription—you only pay for succeeded output images.

### 3. How do I switch between `nano-banana-3-beta`, `nano-banana-2.1`, and `nano-banana-pro`?
Pass the `model` parameter or set `BEATAPI_MODEL` (default `nano-banana-3-beta` from $0.025/img; `nano-banana-2.1` from $0.016/img; `nano-banana-pro` from $0.039/img). All variants share BeatAPI's exact same `POST /v1/images/tasks` and `GET /v1/tasks/{task_id}` contract.

### 4. Does live `nano-banana-3-beta` support transparent PNGs, upscaling, layer splitting, PDFs, and videos?
Yes. Live BeatAPI `nano-banana-3-beta` supports **`background: "transparent"`** alpha PNGs, **`upscale: true`** (2K/4K/8K without redrawing), **`layers: true`** (background + transparent PNG foreground layers at 1K/2K), **1–3 PDF `documents`**, **1 MP4/YouTube `videos`** input, **up to 14 reference images**, and **8K output for $0.05/img** (85% off Google list).

### 5. Do I get charged if a generation fails or hits content moderation?
No. BeatAPI automatically refunds 100% of the task charge when a job ends in `failed` or `canceled` status, and every `POST` request includes an `Idempotency-Key` to prevent duplicate billing on network retries.

### 6. Can I inspect pricing and specs before adding a BeatAPI API key?
Yes. The MCP server starts cleanly with no API key configured (passing Glama and local MCP inspection), and the read-only `nano_banana3_pricing_and_specs` tool works offline without credentials.

## Testing

```bash
npm test
```

Runs strict TypeScript compilation (`tsc`) plus an end-to-end stdio JSON-RPC integration test (`initialize`, `tools/list`, and zero-key `nano_banana3_pricing_and_specs`). CI also builds the non-root Docker image and probes `GET /health`.

## Related BeatAPI Projects

- **Nano Banana 3 vs GPT Image 2.6 (4 Locales):** [beatapi.io/blog/nano-banana-3-vs-gpt-image-2-6](https://beatapi.io/blog/nano-banana-3-vs-gpt-image-2-6)
- **Live BeatAPI Model Page & Playground:** [beatapi.io/nano-banana-3-api](https://beatapi.io/nano-banana-3-api)
- **110+ Nano Banana 3 Prompt Gallery (EN/ZH/JA):** [beatapi.io/nano-banana-3-prompts](https://beatapi.io/nano-banana-3-prompts)
- **Nano Banana 3.0 Launch & SDK Guide:** [beatapi.io/blog/what-is-nano-banana-3](https://beatapi.io/blog/what-is-nano-banana-3)
- **Nano Banana 2.1 API ($0.016/img):** [beatapi.io/nano-banana-2-1-api](https://beatapi.io/nano-banana-2-1-api)
- **Nano Banana Pro API ($0.039/img):** [beatapi.io/nano-banana-pro-api](https://beatapi.io/nano-banana-pro-api)
- **BeatAPI/awesome-nano-banana-3-prompts:** [github.com/BeatAPI/awesome-nano-banana-3-prompts](https://github.com/BeatAPI/awesome-nano-banana-3-prompts)
- **All BeatAPI Models:** [beatapi.io/models](https://beatapi.io/models)
- **ComfyUI Custom Nodes:** [BeatAPI/nano-banana-3-comfyui](https://github.com/BeatAPI/nano-banana-3-comfyui)
- **n8n Community Node:** [BeatAPI/n8n-nodes-nano-banana-3](https://github.com/BeatAPI/n8n-nodes-nano-banana-3)
- **Python / Node.js / cURL Starter Kit:** [BeatAPI/nano-banana-3-api](https://github.com/BeatAPI/nano-banana-3-api)
- **BeatAPI CLI & Agent Skill:** [BeatAPI/beatapi-cli](https://github.com/BeatAPI/beatapi-cli) · [BeatAPI/beatapi-skill](https://github.com/BeatAPI/beatapi-skill)

## Also Available On

[![Try on RapidAPI](https://img.shields.io/badge/Try%20on-RapidAPI-0055DA?style=flat-square)](https://rapidapi.com/kh844257437/api/nano-banana-3-api-ai-image-generator-editor-8k1) [![Run on Apify](https://img.shields.io/badge/Run%20on-Apify-00B388?style=flat-square)](https://apify.com/beatapi/beatapi-nano-banana-3)

- **RapidAPI Hub:** [Nano Banana 3 API on RapidAPI](https://rapidapi.com/kh844257437/api/nano-banana-3-api-ai-image-generator-editor-8k1) — official BeatAPI access channel on RapidAPI Hub
- **Apify Store:** [Nano Banana 3 Actor on Apify](https://apify.com/beatapi/beatapi-nano-banana-3) — official BeatAPI access channel on Apify Store

## License

MIT — see [LICENSE](LICENSE).
