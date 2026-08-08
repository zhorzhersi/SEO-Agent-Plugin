---
name: knowledge-graph-builder
description: Generates, links, and validates Schema.org JSON-LD Knowledge Graph triples (Organization, WebSite, Article, FAQPage, HowTo, sameAs entity authority) for AI Search Generative Experience.
---

# Knowledge Graph & Entity Builder Skill

This skill guides the construction of deeply interconnected semantic entity graphs using schema.org and JSON-LD, providing Google AI Overviews, Perplexity, and Wikidata with unambiguous semantic context.

## 🎯 When to Activate
- When embedding rich JSON-LD markup on websites or web applications.
- When linking brand entities to Wikidata, Crunchbase, LinkedIn, and official social channels using `sameAs`.
- When optimizing FAQ pages for instant Answer Engine rich snippets.
- When generating schema for SaaS applications (`SoftwareApplication`), articles (`TechArticle`), or step-by-step guides (`HowTo`).

## 🛠️ MCP Tool Reference
```json
{
  "name": "generate_entity_graph_jsonld",
  "arguments": {
    "brandName": "SEO Agent",
    "url": "https://example.com",
    "description": "Next-Gen SEO Suite",
    "sameAs": ["https://wikidata.org/wiki/...", "https://github.com/..."]
  }
}
```
