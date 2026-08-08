# Changelog

All notable changes to the **SEO Agent Plugin (ZeroClickBoss)** will be documented in this file.

## [1.0.0] - 2026-08-08

### Added
- Conformance to official **Agent Plugins Specification v1.0.0** (`https://agent-plugins.org/specification`).
- Full Model Context Protocol (**MCP**) server with stdio transport exposing 7 tools:
  - `audit_organic_seo` (30+ on-page & technical SEO rules).
  - `score_geo_citability` (GEO & AEO citability index 0-100).
  - `generate_llms_txt` (llmstxt.org specification).
  - `generate_entity_graph_jsonld` (Schema.org Knowledge Graph `@graph` architecture).
  - `audit_ai_crawler_directives` (Analysis for 10+ AI scrapers).
  - `generate_robots_txt` (Customizable AI access policies).
  - `optimize_zero_click_snippets` (45-55 word direct definition and table formatters).
- 4 Agent Skills conforming to **Agent Skills Specification**:
  - `organic-seo-master`
  - `geo-aeo-optimizer`
  - `llms-txt-architect`
  - `knowledge-graph-builder`
- Modern, interactive Web Showcase Dashboard in `web-dashboard/` with real-time in-browser analysis and dark-mode glassmorphism aesthetics.
- Automated test suite with 100% passing test coverage.
