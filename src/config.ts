export const SERVER_NAME = "beatapi-nano-banana-3-mcp";
export const SERVER_VERSION = '1.1.0';
export const DEFAULT_BASE_URL = 'https://api.beatapi.io';
export const DEFAULT_MODEL = "nano-banana-2.1";
export const MODEL_ENDPOINT = "/v1/images/tasks";
export const LIVE_PAGE_URL = "https://beatapi.io/nano-banana-3-api";

export const MODEL_SPECS = {
  "displayName": "Nano Banana 3",
  "status": "watchlist",
  "watchlistNote": "**[Nano Banana 3.0](https://beatapi.io/nano-banana-3-api)** (tracked pre-release as `Gempix 3 Pro` / `GEMPIX 3` / `Neon Banana`) is **coming soon to BeatAPI**. Official `@google/genai` 3.8.0 & `google-genai` 3.8.0 SDKs (Dec 7, 2026 PT) already expose its five new image parameter groups — **512–8K & custom `<width>x<height>`**, **native `TRANSPARENT` PNG**, **layered editable `SVG_LAYERING`**, **content-preserving `UPSCALE`**, and **`BASE_IMAGE` + `MASK` masked edits** (read the full breakdown in **[What Is Nano Banana 3.0?](https://beatapi.io/blog/what-is-nano-banana-3)**). Until Google publishes the final retail model ID and launch pricing, this repository runs production-ready BeatAPI calls today on live **Nano Banana 2.1** (`nano-banana-2.1`) and **Nano Banana Pro** (`nano-banana-pro`) on `POST /v1/images/tasks`, with a single `BEATAPI_MODEL` override ready for Day-0 switching.",
  "maker": "Google (Nano Banana / Gemini Image family)",
  "defaultModel": "nano-banana-2.1",
  "supportedLiveModels": [
    "nano-banana-2.1",
    "nano-banana-pro",
    "nano-banana-2",
    "nano-banana-2-lite"
  ],
  "endpoint": "POST /v1/images/tasks",
  "pollEndpoint": "GET /v1/tasks/{task_id}",
  "uploadEndpoint": "POST /v1/files",
  "resolutions": [
    "1K",
    "2K",
    "4K"
  ],
  "aspectRatios": [
    "1:1",
    "2:3",
    "3:2",
    "3:4",
    "4:3",
    "4:5",
    "5:4",
    "9:16",
    "16:9",
    "21:9",
    "auto"
  ],
  "maxReferenceImages": 14,
  "pricingSummary": "Nano Banana 3.0 pricing publishes at launch on beatapi.io/nano-banana-3-api. Live today on BeatAPI — Nano Banana 2.1: 1K $0.016 · 2K $0.018 · 4K $0.035/img; Pro: 1K/2K $0.039 · 4K $0.044/img",
  "pricingTable": [
    {
      "tier": "1K (nano-banana-2.1, live)",
      "rate": 0.016,
      "note": "$0.016 per image (up to 14 free refs)"
    },
    {
      "tier": "2K (nano-banana-2.1, live)",
      "rate": 0.018,
      "note": "$0.018 per image (up to 14 free refs)"
    },
    {
      "tier": "4K (nano-banana-2.1, live)",
      "rate": 0.035,
      "note": "$0.035 per image (up to 14 free refs)"
    },
    {
      "tier": "4K (nano-banana-pro, live)",
      "rate": 0.044,
      "note": "$0.044 per image (Pro tier)"
    }
  ],
  "livePageUrl": "https://beatapi.io/nano-banana-3-api",
  "modelsDirectoryUrl": "https://beatapi.io/models",
  "apiKeysUrl": "https://beatapi.io/dashboard/api-keys"
} as const;

export function resolveBaseUrl(override?: string): string {
  return (override ?? process.env.BEATAPI_BASE_URL ?? DEFAULT_BASE_URL).trim().replace(/\/+$/, '');
}

export function resolveApiKey(override?: string): string | undefined {
  const val = (override ?? process.env.BEATAPI_API_KEY ?? '').trim();
  return val.length > 0 ? val : undefined;
}

export function resolveModel(explicit?: string): string {
  const val = (explicit ?? process.env.BEATAPI_MODEL ?? DEFAULT_MODEL).trim();
  return val.length > 0 ? val : DEFAULT_MODEL;
}
