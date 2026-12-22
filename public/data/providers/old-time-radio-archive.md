# Old Time Radio Archive (oldtimeradioarchive.com)

Official URL: https://oldtimeradioarchive.com  
Category: Modern Curated Web App · Operator: Old Time Radio Archive · Founded: 2026  
Benchmark Card: https://www.radiologs.org/data/providers/old-time-radio-archive.md · JSON: https://www.radiologs.org/data/providers/old-time-radio-archive.json

## Summary

Modern Next.js web app (launched Dec 2026) with clean dark/light UI, Schema.org RadioEpisode JSON-LD, per-episode cast credits (7,777 people), and internal ASR keyword search across 31 shows (10,741 episodes / 3,936 hours; 26.4% are ~4-min Paul Harvey clips). Splices dynamic programmatic audio ads on flagship dramas via Acast, Spreaker/Podtrac, Podbean, and Triton, exposes zero read-along .vtt subtitles or full transcripts, offers no RSS feeds or audio downloads, links zero newspaper scans, carries show-level network errors, and blocks 30+ AI crawlers in robots.txt.

## Pricing & Access Regime

- **Model:** ad-supported ($0 (Audio Ads))
- **Monthly / Annual USD:** $0/mo · $0/yr
- **Billing Note:** Zero display banner ads on web pages, but flagship drama shows splice dynamic programmatic audio ads via Acast, Spreaker/Podtrac, Podbean, and Triton (cdnstream1).
- **Free Tier / Access Note:** Free instant browser playback with no account login; no MP3 downloads and no podcast RSS feeds.

## Catalog & Technical Metrics (Audited 2026-12-21)

- **Playable Broadcasts:** 10,741
- **Catalog Broadcast Records:** 10,741
- **Distinct Series:** 31
- **Full-Length WebVTT (.vtt) Subtitles:** 0
- **Date Span:** 1928–2005
- **Online Streamable Share:** 100%
- **Median / Max Bitrate:** 64 kbps / 128 kbps
- **Audio Formats:** MP3 (32–64 kbps Backblaze B2), MP3 (128 kbps Podcast DAI)
- **1 Item / Episode (IA + Stremio SDK UUID):** No

## Features (14 Audited Capabilities)

**Yes (5/14):** 100% Free Catalog ($0/mo), Instant Play (No Account Login), Schema.org RadioEpisode JSON-LD, Per-Episode Actor ↔ Character Graph, Sequential Multi-Part Serial Arcs

**No (9/14):** Zero Mid-Roll or Display Ads, Public Recording UUID / RID Index, SHA-256 Audio Stream Deduplication, Per-Series Podcast RSS Feeds, Public JSON API & /llms.txt, 100% Full-Length .vtt Subtitles, Primary Newspaper & Trade Log Scans, Original Studio Broadcast Scripts, 16" ET Disc / Lossless FLAC Streams

## Verified Specification Evidence

- **Zero Mid-Roll or Display Ads:** Zero page banner ads, but flagship shows splice dynamic programmatic audio ads via Acast, Spreaker/Podtrac, Podbean, and Triton/cdnstream1.
- **Schema.org RadioEpisode JSON-LD:** Emits Schema.org RadioEpisode, RadioSeries, Person, BreadcrumbList, and WebSite JSON-LD across show, episode, and person routes.
- **100% Full-Length .vtt Subtitles:** 34.7M ASR words indexed internally for 'Said on air' search snippets only; 0 read-along .vtt tracks, no full transcript reader, and no clickable timestamps.
- **Per-Episode Actor ↔ Character Graph:** Links 7,777 people with partial per-episode character role credits across 31 shows, without primary studio script citations.
- **Public JSON API & /llms.txt:** No public JSON API, 404 on /llms.txt and MCP; robots.txt blocks /api/ and AI crawlers (GPTBot, ClaudeBot, anthropic-ai, Google-Extended).
- **16" ET Disc / Lossless FLAC Streams:** Backblaze B2 streams measure 32–64 kbps mono MP3 (16–44.1 kHz); podcast DAI streams are 128 kbps MP3 re-encodes; 0 FLAC or 16" ET preservation masters.
- **Sequential Multi-Part Serial Arcs:** Chronological air-date ordering per show/year with continuous next-episode playback.

## Provenance & Archival Methodology

- **Primary Master Source:** Mixed 32–64 kbps mono collector MP3s on Backblaze B2 plus third-party podcast ad networks (Acast, Spreaker/Podtrac, Podbean, Triton/cdnstream1)
- **Air Date Methodology:** Chronological air dates where known (7,821 of 10,741); estimates or 'Date unknown' for 2,920 episodes (27%); zero linked newspaper log scans
- **Cast Attribution Method:** Per-episode cast & crew credits across 7,777 people with partial character role mapping; no linked primary studio scripts or newspaper scans
- **Caption / Subtitle Engine:** 34.7M machine-transcribed (ASR) words indexed internally for keyword search snippets ('Said on air') only; 0 read-along .vtt subtitles and no full transcript viewer

## Capability Scores & Quoted Evidence

- **primary_source_verification** (partial, score 48/100): Lists known air dates for 7,821 of 10,741 broadcasts (72.8%) and flags 2,920 undated (27.2%), but links zero primary newspaper log scans and carries show-level network/span errors (The Lux Radio Theatre labeled NBC Red despite its 1936–1954 CBS run; Philo Vance labeled NBC 1945; Barrie Craig labeled Unknown/Unknown).
  - Evidence: "Where the original date is not known we give our best estimate, and say that it is one. Air dates known: 7,821 of 10,741."
- **cast_credit_accuracy** (partial, score 68/100): Links 7,777 credited actors, writers, directors, and musicians to per-episode pages with partial character role credits, though supporting cast often omit character bindings and lack studio script citations.
  - Evidence: "7,777 actors, announcers, writers and musicians are credited along the way. Every show, every broadcast and every person has a page of their own."
- **vtt_transcripts** (none, score 25/100): Machine-transcribes 34.7M spoken words for internal 'Said on air' keyword search snippets, but provides zero time-synced read-along .vtt subtitle tracks, no full transcript view on episode pages, and no clickable timestamps.
  - Evidence: "Those words were taken down by a machine, and it sometimes mishears one. The first 2,643 say it word for word. The rest come close."
- **master_provenance** (none, score 30/100): Streams 32–64 kbps mono MP3s from Backblaze B2 (Paul Harvey 32k/22kHz, This Is Your FBI 32k, Dragnet 64k/16kHz, Cavalcade 64k) alongside 128k DAI podcast re-encodes with zero lossless 16" ET FLAC transfers or SHA-256 stream digests.
  - Evidence: "Many are in our own storage at Backblaze, and may reach you by way of Cloudflare. Recordings that carry advertisements come from podcast hosting and measurement services, among them Acast, Podbean and Podtrac."
- **serial_continuity** (verified, score 82/100): Lists episodes in chronological air-date order per show and year (preserving multi-part Yours Truly, Johnny Dollar arcs) with continuous next-episode playback.
  - Evidence: "Broadcasts are listed in the order they first went out, by air date. When a broadcast ends the next one from that show follows."
- **open_api_export** (partial, score 30/100): Emits Schema.org RadioEpisode, RadioSeries, and Person JSON-LD on HTML pages, but has zero podcast RSS feeds, zero MP3 downloads, zero public JSON API, 404 on /llms.txt and MCP, and blocks /api/, /search, and 30+ AI crawlers in robots.txt.
  - Evidence: "robots.txt: Content-Signal: search=yes,ai-train=no,use=reference; Disallow: /api/; Disallow: / for GPTBot, ClaudeBot, anthropic-ai, Google-Extended, CCBot."
- **ad_free_playback** (none, score 35/100): Zero display banner ads on web pages, but splices 2–5 minutes of dynamic programmatic audio ads into flagship drama streams via Acast, Spreaker/Podtrac, Podbean, and Triton/cdnstream1 with IP/location ad targeting.
  - Evidence: "Some recordings carry advertisements, placed there by the podcast service that delivers them... Podcast services use that to count how often a recording is heard, and may use your rough location to choose which advertisement you hear."
- **dedup_integrity** (partial, score 62/100): Curates a clean 31-show catalog without raw collector zip duplicates, but lacks SHA-256 stream fingerprinting, canonical recording UUIDs, or documented East/West coast variant tracking.
  - Evidence: "The collection is still growing. A show is added once its broadcasts have been checked and catalogued, so new ones arrive a show at a time."

## Limitations, Trade-Offs & Gotchas

- **[CRITICAL] Dynamic Programmatic Audio Ads & Listener Tracking on Flagship Shows:** Although web pages have zero banner ads, flagship dramas (Gunsmoke, Suspense, Yours Truly Johnny Dollar, The Whistler, The Lux Radio Theatre, The Great Gildersleeve, Box 13, 2000 Plus) stream through third-party podcast ad networks (Acast, Spreaker/Podtrac, Podbean, Triton/cdnstream1) that splice 2–5 minutes of modern programmatic audio ads, forward listener IP/location to ad-measurement services, and introduce up to ~2.4s redirect latency.
- **[WARNING] Search-Only ASR Snippets — Zero Read-Along .vtt Subtitles or Full Transcripts:** Despite transcribing 34.7M words internally for 'Said on air' keyword search, episode pages do not display full transcripts, expose zero downloadable or synced .vtt subtitle tracks, and offer no clickable timestamps to jump from a search match to that spoken line.
- **[WARNING] Narrow 31-Show Catalog (26% Short Paul Harvey Clips) & Missing Classics:** Only 31 shows total (including 1-episode A. L. Alexander Board of Meditation, 5-episode Abe Burrows, and 6-episode Abbott & Costello Children's Show) — and 2,839 of the 10,741 episodes (26.4%) are ~4-minute Paul Harvey segments at 32 kbps mono. Includes just 1 Sci-Fi show (2000 Plus, 18 eps / 8 hrs) and 1 Western (Gunsmoke), with 0 episodes of Dimension X, X Minus One, Escape, The Shadow, Lights Out, Inner Sanctum, Jack Benny, Fibber McGee & Molly, Philip Marlowe, Have Gun Will Travel, or CBS Radio Mystery Theater.
- **[WARNING] No Podcast RSS, No Downloads, No Public API, and AI Crawlers Blocked:** Provides no per-series podcast RSS feeds, no MP3 download links, no per-episode canonical UUIDs or Internet Archive items, 404 on /llms.txt and MCP endpoints, and explicitly disallows /api/, /search, and 30+ AI crawlers (GPTBot, ClaudeBot, anthropic-ai, Google-Extended, CCBot, Applebot-Extended, Bytespider, MistralAI-Training, meta-externalagent) in robots.txt.
- **[NOTE] Zero Linked Newspaper Scans or Studio Scripts (27% Undated + Network Errors):** 2,920 of 10,741 broadcasts (27.2%) lack known air dates; no primary newspaper clippings or studio scripts are cited; /stats show tables include historical inaccuracies such as labeling The Lux Radio Theatre 'NBC Red', Philo Vance 'NBC 1945', and Barrie Craig 'Unknown / Unknown'; and /contact still notes the archive email address is not yet set up.

---
*Audited by [radio logs](https://www.radiologs.org/) — Built by [The Archive of American Radio (radioindex.org)](https://www.radioindex.org/). Held to the same primary-evidence audit rules across all 23 platforms.*
