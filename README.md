# RadioLogs (`radiologs.org`)

**RadioLogs** is a developer-focused, data-driven comparison, provenance audit, and audio/metadata benchmarking web application for the Old Time Radio (OTR) and archival broadcast ecosystem, modeled directly on the design patterns and architecture of [battleships.dev](https://battleships.dev).

## Quick Start

```bash
npm install
npm run sync:data     # Regenerate public/data/*, provider cards, rankings, llms.txt, llms-full.txt & index.html
npm run verify:links  # Live HTTP 200 verification across every canonical RadioIndex backlink
npm run dev           # http://localhost:3000
npm run build         # TypeScript check + Vite production bundle
```

## Architecture & Decoupled Data Model

- **Framework**: Vite + React 18 + TypeScript + Tailwind CSS + Cloudflare Worker (`worker/index.ts`) for agent discovery (`/mcp`, `/.well-known/*`, `Accept: text/markdown`).
- **Single Source of Truth (`src/data/` → mirrored & compiled to `public/data/` via `npm run sync:data`)**:
  - [`src/data/sources.json`](src/data/sources.json) — 23 audited archival platforms, repositories, commercial services, and modern web apps (`RadioIndex`, `Internet Archive OTRR`, `OTRRlib`, `RUSC`, `Stupid Potato`, `Old Radio World`, `SiriusXM RadioClassics`, `Library of Congress Recorded Sound`, `RadioGOLDINdex`, `UMKC Marr Sound Archives`, `Generic Radio Workshop`, `Radio Echoes`, `RelicRadio`, `Dumb.com OTR`, `Boxcars711`, `American Radio Archives`, `WNYC Archives`, `YouTube Unofficial OTR`, `Golden Radio Hour`, `Old Time Radio Downloads`, `Mystery Shows`, `OTR.net`, `Old Time Radio Archive`).
  - [`src/data/features.json`](src/data/features.json) — 14 audited boolean capability specs across 4 groups (`Access & Pricing`, `Open UUID Index & Protocols`, `Transcripts & Primary Evidence`, `Audio Fidelity & Continuity`) and 4 scenario presets.
  - [`src/data/benchmarks.json`](src/data/benchmarks.json) — Objective playback latency (`TTFB ms`, `p50/p95 first-audio-frame ms`), bitrate distributions (`min/median/max kbps`, `lossless %`), frequency response (`low/high cutoff Hz`, `SNR dB`, `dynamic range LU`, `transfer grade`), and metadata completeness percentages.
  - [`src/data/series-backlinks.json`](src/data/series-backlinks.json) — 12 canonical RadioIndex directory hubs, 24 benchmark series (12 overlapping with Old Time Radio Archive + 12 missing classics), 20-show OTRA comparison table, 148 unique verified `/listen?id=` broadcast permalinks, and head-to-head comparisons.
- **Static Agent, MCP & Crawler Endpoints**:
  - [`public/llms.txt`](public/llms.txt) — Concise machine-readable entrypoint for coding agents and LLM crawlers.
  - [`public/llms-full.txt`](public/llms-full.txt) — Single-file plain-text dump of all 23 platforms, rankings, head-to-head comparisons, and full audit cards.
  - [`public/data/index.json`](public/data/index.json), [`public/data/rankings.md`](public/data/rankings.md), `public/data/rankings/*.json`, and `public/data/providers/<id>.{md,json}` — Static structured datasets backing WebMCP and `/mcp`.
