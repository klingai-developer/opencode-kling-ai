# opencode-kling-ai

Official **Kling AI (可灵 AI)** plugin for [OpenCode](https://opencode.ai) — automatically registers Kling AI's remote Streamable HTTP MCP server (`OAuth 2.1 + PKCE`) and bundles the official multimodal Agent Skills (`kling-ai`, `kling-ai-generate-image`, `kling-ai-generate-video`, `kling-ai-generate-audio`).

## Quick Install

Add `opencode-kling-ai` to your `opencode.json`:

```json
{
  "$schema": "https://opencode.ai/config.json",
  "plugin": ["https://github.com/klingai-developer/opencode-kling-ai"],
  "mcp": {
    "kling-ai": {
      "type": "remote",
      "url": "https://kling.ai/mcp/plugin",
      "enabled": true
    }
  }
}
```

### Regional Endpoints

- **Global (`kling.ai`):** `https://kling.ai/mcp/plugin` (default)
- **China (`klingai.com`):** `https://klingai.com/mcp/plugin` (set `KLING_REGION=china` or replace `url` in `opencode.json`)

Authenticate via OpenCode's OAuth 2.1 flow:

```bash
opencode mcp auth kling-ai
```

Official MCP Guide: https://kling.ai/app/mcp/guide

## Highlights — Kling 4.5 Preview & Full Multimodal Suite

- **Kling 4.5 Preview (`kling-video-v4_5_preview`)** *(via live `who_am_i` discovery)*: Single-shot **3–45s** video generation, complex prompt adherence up to **16,000 tokens**, first / first+last frame support, and **480p draft → 1080p** upgrade (`draft_to_final_video`).
- **Multimodal Tools**: Text-to-Image, Image-to-Image, Text/Image-to-Video, Omni-Ref (`omni_ref_video`), Motion Control (`motion_control`), reusable Elements (`element_*`), Audio 1.0, and account credit checks (`query_membership_and_credits`).
