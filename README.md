# 🚀 SEO Agent Plugin (ZeroClickBoss)
### The Ultimate Open-Source Agent Plugin for Organic SEO, GEO, AEO & the Zero-Click Search Ecosystem

[![Spec Version](https://img.shields.io/badge/Agent_Plugins_Spec-v1.0.0-00f2fe.svg)](https://agent-plugins.org/specification)
[![MCP Protocol](https://img.shields.io/badge/MCP-2024--11--05-7f00ff.svg)](https://modelcontextprotocol.io)
[![License: MIT](https://img.shields.io/badge/License-MIT-10b981.svg)](./LICENSE)
[![Skills Standard](https://img.shields.io/badge/Agent_Skills-Compliant-blue.svg)](https://agentskills.io)

**SEO Agent Plugin** is a vendor-neutral, portable plugin strictly conforming to the newly released [Agent Plugins Specification (v1.0.0)](https://agent-plugins.org/specification). It equips AI agent clients (**Claude Code**, **Cursor**, **VS Code**, **ChatGPT**, **Google Antigravity**) with deep execution tools and reasoning workflows to dominate modern search engines and AI answer engines (**Perplexity**, **ChatGPT Search**, **Google AI Overviews**, **Gemini**, and **Claude**).

---

## 🌟 The Two Core Verticals

### 1. 🔍 Modern Technical & On-Page Organic SEO
- **30+ Point HTML & Semantic Audit:** Headings hierarchy (`H1`-`H3`), Title/Description character bounds, Canonical tags, OpenGraph, Twitter Cards, Mobile Viewport, and DOM semantics.
- **Core Web Vitals Readiness:** Identifies missing lazy-loading, heavy scripts, and non-semantic layouts.
- **Search Engine Indexing Directives:** Ensures indexing compliance without accidental `noindex` blocks.

### 2. 🤖 GEO (Generative Engine Optimization), AEO & Zero-Click Dominance
- **GEO Citability Scoring (0–100):** Evaluates factual density, direct definition clarity, and citation probability in Perplexity and ChatGPT Search.
- **`llms.txt` & `llms-full.txt` Generation:** Conforms directly to the [llmstxt.org](https://llmstxt.org) standard for AI context ingestion.
- **JSON-LD Knowledge Graph Triples:** Generates connected `@graph` schemas (`Organization`, `WebSite`, `TechArticle`, `FAQPage`, `HowTo`) with Wikidata and authority `sameAs` triples.
- **AI Crawler & Scraper Directives (`robots.txt`):** Granular access policies for `GPTBot`, `PerplexityBot`, `ClaudeBot`, `Google-Extended`, and `Applebot-Extended`.
- **Zero-Click Snippet Engine:** Converts long-form content into 40–55 word direct answer definitions, comparison matrices, and procedural steps.

---

## 📦 Package Architecture (Spec v1.0.0)

```
ZeroClickBoss/
├── plugin.json                 # Standard manifest (agent-plugins.org v1.0.0)
├── mcp.json                    # MCP Server declaration (stdio transport)
├── package.json                # Node.js package & dependencies
├── bin/
│   ├── mcp-server.js           # MCP Server stdio entry point
│   ├── cli.js                  # Standalone CLI tool
│   └── serve-dashboard.js      # Local showcase web server
├── src/
│   ├── server.js               # JSON-RPC 2.0 MCP server with 7 tools
│   ├── analyzers/
│   │   ├── seoAnalyzer.js      # Technical SEO auditing engine
│   │   ├── geoAeoAnalyzer.js   # GEO/AEO Citability scoring engine
│   │   └── crawlerAuditor.js   # AI Bot Directives & robots.txt auditor
│   └── generators/
│       ├── llmsTxtGenerator.js # llms.txt & llms-full.txt generator
│       ├── jsonLdGenerator.js  # Schema.org Knowledge Graph builder
│       └── snippetOptimizer.js # Zero-click snippet formatters
├── skills/                     # Standard Agent Skills (Agent Skills Spec)
│   ├── organic-seo-master/
│   │   ├── SKILL.md
│   │   └── references/technical_checklist.md
│   ├── geo-aeo-optimizer/
│   │   ├── SKILL.md
│   │   └── references/citability_framework.md
│   ├── llms-txt-architect/
│   │   ├── SKILL.md
│   │   └── references/llms_spec.md
│   └── knowledge-graph-builder/
│       ├── SKILL.md
│       └── references/schema_templates.json
├── web-dashboard/              # Interactive Showcase UI
│   ├── index.html
│   ├── style.css
│   └── app.js
└── test/
    └── run-tests.js            # Automated test suite
```

---

## ⚡ Quickstart & Installation

### 1. In Claude Code (`claude-code`)
Add the plugin repository directly:
```bash
# Add to your local Claude Code or Claude Desktop config:
claude mcp add seo-agent-tools node ./bin/mcp-server.js
```

### 2. In Cursor & VS Code
In Cursor Settings > **Features** > **MCP Servers**, add:
- **Name:** `seo-agent-tools`
- **Type:** `command`
- **Command:** `node /absolute/path/to/ZeroClickBoss/bin/mcp-server.js`

### 3. Local CLI Usage
```bash
# Analyze a page for Organic SEO
node bin/cli.js seo ./my-landing-page.html

# Score content for Perplexity/ChatGPT Citability
node bin/cli.js geo "Generative Engine Optimization is a methodology..."

# Generate an llms.txt file
node bin/cli.js llms "My Project" "AI developer platform"

# Launch the interactive Web Dashboard
npm run dashboard
# Open http://localhost:3456 in your browser
```

---

## 🛠️ MCP Tools Exposed

| Tool Name | Parameters | Purpose |
| :--- | :--- | :--- |
| `audit_organic_seo` | `html`, `url` | 30+ point on-page & technical SEO inspection |
| `score_geo_citability` | `content` | Computes GEO Citability Score (0-100) & AI answer readiness |
| `generate_llms_txt` | `name`, `summary`, `baseUrl`, `sections` | Generates standard `llms.txt` and `llms-full.txt` |
| `generate_entity_graph_jsonld` | `brandName`, `url`, `sameAs`, `faqs` | Generates connected schema.org JSON-LD `@graph` |
| `audit_ai_crawler_directives` | `robotsTxt` | Audits access for 10+ AI scrapers & training bots |
| `generate_robots_txt` | `policy`, `sitemapUrl`, `llmsUrl` | Builds an AI-optimized `robots.txt` |
| `optimize_zero_click_snippets` | `topic`, `summary`, `steps` | Formats 45-55 word direct definitions and comparison tables |

---

## 🇷🇸 Kratak Pregled na Srpskom

**SEO Agent Plugin** je prva kompletna implementacija najnovijeg [Agent Plugins v1.0.0](https://agent-plugins.org/specification) standarda sa fokusom na **Organski SEO** i **GEO/AEO/Zero-Click** revoluciju pretrage.

Pruža AI modelima (Claude, Cursor, ChatGPT, Codex) precizne izvršne alate preko **MCP protokola** i gotova znanja kroz **Agent Skills** standard kako bi vaš sajt bio prvi organski rezultat i primarni citirani izvor u Perplexity-ju, ChatGPT Search-u i Google AI Overviews odgovorima.

---

## 🧪 Testiranje i Verifikacija

Pokrenite kompletan testni paket:
```bash
npm test
```

Pokrenite lokalni veb dashboard:
```bash
npm run dashboard
```

---

## 📜 Licenca
Distribuirano pod [MIT licencom](./LICENSE).
