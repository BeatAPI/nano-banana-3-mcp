<p align="center">
  <img src="assets/banner.svg" alt="Nano Banana 3 MCP Server" width="100%" />
</p>

# Nano Banana 3 MCP Server for Claude, Cursor and Windsurf

[![CI](https://github.com/BeatAPI/nano-banana-3-mcp/actions/workflows/ci.yml/badge.svg)](https://github.com/BeatAPI/nano-banana-3-mcp/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/BeatAPI/nano-banana-3-mcp?style=flat-square&color=1258ff)](https://github.com/BeatAPI/nano-banana-3-mcp/releases)
[![MCP Compatible](https://img.shields.io/badge/MCP-1.0%20Compatible-22c55e?style=flat-square)](https://modelcontextprotocol.io)
[![Official MCP Registry](https://img.shields.io/badge/Official%20MCP%20Registry-Listed-6366f1?style=flat-square)](https://registry.modelcontextprotocol.io/v0/servers?search=io.github.BeatAPI%2Fnano-banana-3-mcp)
[![Try on RapidAPI](https://img.shields.io/badge/Try%20on-RapidAPI-0055DA?style=flat-square)](https://rapidapi.com/kh844257437/api/nano-banana-3-api-ai-image-generator-editor-8k1)
[![Run on Apify](https://img.shields.io/badge/Run%20on-Apify-00B388?style=flat-square)](https://apify.com/beatapi/beatapi-nano-banana-3)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)

Nano Banana 3 is Google's image generation and editing model for 1K–8K output, transparent PNGs, raster layers and upscaling.

The MCP server lets agents generate images, remove backgrounds and upscale existing images over stdio or Streamable HTTP.

[Nano Banana 3 API](https://beatapi.io/nano-banana-3-api) · [Nano Banana 3 image examples and prompts](https://beatapi.io/nano-banana-3-prompts) · [API pricing](https://beatapi.io/pricing) · [Nano Banana 3 API reference](https://beatapi.io/docs/api-reference/image-api/nano-banana-3)

[Hosted MCP endpoint](https://beatapi.io/mcp) · [Create an API key](https://beatapi.io/dashboard/apikeys)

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

## Nano Banana 3 pricing

| Tier | BeatAPI Rate | Savings vs Google Official List |
| --- | --- | --- |
| `1K (nano-banana-3-beta)` | **$0.025** / image | 26% off Google list ($0.0336/img) |
| `2K (nano-banana-3-beta)` | **$0.025** / image | 50% off Google list ($0.0504/img) |
| `4K (nano-banana-3-beta)` | **$0.035** / image | 69% off Google list ($0.1130/img) |
| `8K (nano-banana-3-beta)` | **$0.05** / image | 85% off Google list ($0.3402/img · defaults to jpeg) |

Failed or moderation-blocked jobs are refunded automatically. Pay-as-you-go with one Bearer API key across all image, video, audio, and LLM endpoints.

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

- **MCP Resource:** `nano-banana-3://specs` - machine-readable JSON contract, model list, and verified BeatAPI pricing tiers.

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

## Nano Banana 3 image controls

| Parameter | What It Does on `POST /v1/images/tasks` | Contract Rules |
| --- | --- | --- |
| **`background: "transparent"`** | Generates native alpha-channel PNG cutouts, icons, and product stickers in one call | Requires `output_format: "png"` (cannot combine with `jpeg`) |
| **`upscale: true`** | Enlarges 1 image in `images` to `2K`, `4K`, or `8K` without redrawing composition | Send **no `prompt`** and omit `aspect_ratio` |
| **`layers: true`** | Splits 1 image in `images` into a background layer + transparent PNG foreground layers | `prompt` optional; `resolution` `1K`/`2K`; `output_format: "png"` |
| **`documents: [pdf_url]`** | Reads 1–3 public HTTPS PDF files before drawing (e.g. report-to-infographic) | Public HTTPS PDF links |
| **`videos: [video_url]`** | Watches 1 public MP4 or YouTube URL before drawing (e.g. trailer-to-poster) | 1 HTTPS MP4 or public YouTube URL |
| **`resolution: "8K"`** | Ultra-high-res 8K output for **$0.05/img** (85% off Google’s `$0.3402` list) | Defaults to `jpeg` at 8K; send `output_format: "png"` for PNG |

## Production Prompt & Workflow Cookbook (`nano-banana-3-beta`)

### Recipe 1: Transparent PNG Product Cutout (**$0.025 at 2K** - 50% off Google)
> *"A glass water bottle sticker with crisp highlights and frosted label, clean edges on transparent background."*
- Params: `model: "nano-banana-3-beta"`, `resolution: "2K"`, `background: "transparent"`, `output_format: "png"`.

### Recipe 2: Content-Preserving 8K Upscale (**$0.05** - 85% off Google’s $0.3402)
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
| `BEATAPI_API_KEY` | *(required for generation)* | Bearer key from [API key dashboard](https://beatapi.io/dashboard/apikeys). `nano_banana3_pricing_and_specs` works with no key. |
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
- **Upscale (`upscale: true`):** enlarges 1 image in `images` without redrawing - send **no `prompt`**, omit `aspect_ratio`, and set `resolution` to `2K`, `4K`, or `8K`.
- **Layer Split (`layers: true`):** splits 1 image in `images` into a background layer + transparent PNG foreground layers (`prompt` optional, `resolution` `1K` or `2K`, `output_format: "png"`).
- **Multimodal Grounding:** pass 1–3 public HTTPS PDF URLs in `documents` (e.g. PDF-to-infographic) or 1 MP4 / YouTube URL in `videos` (e.g. trailer-to-poster).
- **8K Default Format:** at `8K`, `output_format` defaults to `jpeg` - pass `output_format: "png"` explicitly if you need PNG.

## Troubleshooting & HTTP Status Codes

| HTTP Status | Meaning | How to Fix |
| --- | --- | --- |
| `401 Unauthorized` | Missing or invalid `BEATAPI_API_KEY` | Generate or rotate your Bearer key at [API key dashboard](https://beatapi.io/dashboard/apikeys). |
| `402 Payment Required` | Insufficient USD balance for selected tier | Top up your BeatAPI balance; failed jobs are refunded automatically. |
| `413 / 415` | Upload file exceeds size limit or unsupported MIME | Keep images/audio ≤ 50 MB and videos ≤ 100 MB; send raw bytes with exact `Content-Type` & `Content-Length`. |
| `422 Unprocessable Entity` | Parameter outside live model contract | Verify resolution, aspect ratio, duration, and reference counts against the live model spec. |
| `429 Too Many Requests` | Short-term burst rate limit hit | Respect `Retry-After` and reuse the same `Idempotency-Key` when retrying safely. |
| `status: "failed"` | render or safety check failed | Inspect `task.error.message`; BeatAPI automatically refunds failed tasks. |

## Testing

```bash
npm test
```

Runs strict TypeScript compilation (`tsc`) plus an end-to-end stdio JSON-RPC integration test (`initialize`, `tools/list`, and zero-key `nano_banana3_pricing_and_specs`). CI also builds the non-root Docker image and probes `GET /health`.

## Also Available On

[![Try on RapidAPI](https://img.shields.io/badge/Try%20on-RapidAPI-0055DA?style=flat-square)](https://rapidapi.com/kh844257437/api/nano-banana-3-api-ai-image-generator-editor-8k1) [![Run on Apify](https://img.shields.io/badge/Run%20on-Apify-00B388?style=flat-square)](https://apify.com/beatapi/beatapi-nano-banana-3)

- **RapidAPI Hub:** [Nano Banana 3 API on RapidAPI](https://rapidapi.com/kh844257437/api/nano-banana-3-api-ai-image-generator-editor-8k1) - access channel on RapidAPI Hub
- **Apify Store:** [Nano Banana 3 Actor on Apify](https://apify.com/beatapi/beatapi-nano-banana-3) - access channel on Apify Store

## License

MIT - see [LICENSE](LICENSE).

## Companion repositories

| Repository | Use case |
| --- | --- |
| [nano-banana-3-api](https://github.com/BeatAPI/nano-banana-3-api) | Python client and API examples |
| [nano-banana-3-mcp](https://github.com/BeatAPI/nano-banana-3-mcp) | MCP tools for AI assistants |
| [n8n-nodes-nano-banana-3](https://github.com/BeatAPI/n8n-nodes-nano-banana-3) | n8n workflow automation |
| [nano-banana-3-comfyui](https://github.com/BeatAPI/nano-banana-3-comfyui) | ComfyUI nodes and workflows |
| [awesome-nano-banana-3-prompts](https://github.com/BeatAPI/awesome-nano-banana-3-prompts) | Prompts and credited image examples |
