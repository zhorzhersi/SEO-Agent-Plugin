---
name: organic-seo-master
description: Comprehensive workflow and audit engine for modern technical and on-page Organic SEO. Use when evaluating HTML semantics, meta tags, Core Web Vitals readiness, canonicalization, and indexing architecture.
---

# Organic SEO Master Skill

This skill guides AI agents and developers in auditing, repairing, and dominating organic search results across Google, Bing, and other search engines.

## 🎯 When to Activate
- When performing a site or page SEO audit.
- When fixing missing `<title>`, `<meta description>`, or heading hierarchy (`<h1>`-`<h3>`).
- When implementing canonical URLs, OpenGraph social cards, or Twitter card metadata.
- When auditing mobile-first indexing, viewport configurations, and semantic HTML5 tags.

## 🛠️ MCP Tool Reference
This skill works synergistically with the `audit_organic_seo` tool exposed by the MCP server:
```json
{
  "name": "audit_organic_seo",
  "arguments": {
    "html": "<!DOCTYPE html><html>...</html>",
    "url": "https://example.com/target-page"
  }
}
```

## 📋 10-Point Technical SEO Audit Checklist

1. **Title Tag:** 50–60 characters. Must start with the primary target keyword, followed by secondary entity and brand name separated by `|` or `—`.
2. **Meta Description:** 120–160 characters. Active voice, clear value proposition, and an explicit call-to-action (CTA).
3. **Heading Architecture:** Exactly one `<h1>` that reinforces the page intent. Subsequent sections structured under `<h2>` and `<h3>`.
4. **Canonical Tag:** Explicit self-referencing canonical URL (`<link rel="canonical" href="..." />`) to eliminate duplicate content penalties.
5. **Robots Directives:** Ensure `<meta name="robots" content="index, follow" />` is configured without accidental `noindex`.
6. **Social & Sharing Protocol:** OpenGraph (`og:title`, `og:description`, `og:image`, `og:url`) and Twitter Card (`twitter:card` set to `summary_large_image`).
7. **Semantic HTML5:** Structure DOM with `<header>`, `<main>`, `<nav>`, `<article>`, `<section>`, and `<footer>` rather than unstructured `<div>` tags.
8. **Mobile Viewport:** Ensure `<meta name="viewport" content="width=device-width, initial-scale=1" />` exists.
9. **Image Optimization:** All `<img>` elements must have descriptive `alt` tags and `loading="lazy"`.
10. **Structured Data:** Embed JSON-LD schema (see `knowledge-graph-builder` skill).

## 🚀 Execution Scripts
Execute a quick local CLI audit via:
```bash
node skills/organic-seo-master/scripts/audit_page.js ./sample.html
```
