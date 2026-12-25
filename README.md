# pslscore-mcp

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-pslscore-pslscore-mcp-e87ff33e/badge.svg)](https://www.tensorblock.co/mcp/servers/github-pslscore-pslscore-mcp-e87ff33e)

Keyless MCP wrapper for [PSLScore](https://pslscore.ai). The hosted Streamable HTTP server lives at `https://pslscore.ai/api/mcp`. This package is a thin stdio proxy for clients that still launch a local process.

- Site: https://pslscore.ai
- MCP docs: https://pslscore.ai/mcp
- REST API: https://pslscore.ai/api

No API key is required. Version 1 uses deterministic math and static site data only. No photos are transmitted.

## Hosted Streamable HTTP

```json
{
  "mcpServers": {
    "pslscore": {
      "url": "https://pslscore.ai/api/mcp"
    }
  }
}
```

Use that URL in Cursor, Claude Desktop, Windsurf, or any Streamable HTTP client.

## npx stdio proxy

```bash
npx pslscore-mcp
```

Cursor / Claude Desktop stdio example:

```json
{
  "mcpServers": {
    "pslscore": {
      "command": "npx",
      "args": ["-y", "pslscore-mcp"]
    }
  }
}
```

## Tools

1. `calculate_psl_score` — weighted 0–100 trait sliders to a calibrated 1.0–8.0 PSL score
2. `get_psl_tier_info` — tier lookup by score or slug
3. `convert_psl_scale` — convert among PSL, 1–10, and percentile
4. `classify_face_shape` — classify face shape from widths and length
5. `recommend_hairstyles` — haircut recommendations by shape, gender, and texture
6. `analyze_facial_ratios` — compare metrics with published norms
7. `get_facial_ratio_norms` — published reference ranges
8. `lookup_looksmaxxing_term` — glossary lookup

Rate limit on the hosted server: 60 requests per minute per IP.
