---
name: geo-aeo-optimizer
description: Methodology, heuristics, and scoring engine for Generative Engine Optimization (GEO), Answer Engine Optimization (AEO), and Zero-Click dominance in Perplexity, ChatGPT Search, and Google AI Overviews.
---

# GEO & AEO Optimizer Skill

This skill empowers agents and content strategists to format, structure, and fact-align digital assets so AI synthesis engines (Perplexity, ChatGPT, Claude, Google Gemini) prioritize citing and referencing them as primary authoritative sources.

## 🎯 When to Activate
- When optimizing content to rank in Perplexity, ChatGPT Search, or Google AI Overviews.
- When transforming dense marketing text into high-probability direct answer blocks.
- When measuring and elevating content "Citability Index" (0–100).
- When resolving hallucination risks and ambiguous entity definitions.

## 🧠 Core GEO Optimization Principles

1. **Direct Answer Paragraph (45–55 Words):**
   - Start immediately with the canonical definition: `"[Entity] is a [Super-Class] designed to [Primary Function]..."`
   - Avoid fluffy preambles like `"In today's fast-paced digital world..."`.

2. **Quantitative & Factual Density:**
   - Include 3–5 verifiable statistics, percentages, years, or benchmarks per 150 words.
   - LLMs rely heavily on numerical data points for grounding and citation attribution.

3. **Question-First Heading Structure:**
   - Format `<h2>` and `<h3>` tags as exact natural language queries:
     - *"How does [System] work?"*
     - *"What is the difference between [A] and [B]?"*
     - *"How much does [Solution] cost in 2026?"*

4. **Multi-Format Synthesis:**
   - Always accompany prose with a Markdown/HTML comparison table or an ordered step-by-step list.

## 🛠️ MCP Tool Reference
```json
{
  "name": "score_geo_citability",
  "arguments": {
    "content": "Full article text or HTML body..."
  }
}
```
