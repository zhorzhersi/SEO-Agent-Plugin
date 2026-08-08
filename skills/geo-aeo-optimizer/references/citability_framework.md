# Generative Engine Citability Framework

## Why AI Answer Engines Choose Specific Sources

Modern AI search engines use Retrieval-Augmented Generation (RAG) coupled with re-ranking algorithms that score chunks based on:

1. **Information Density (Factual Score):** Ratio of noun phrases, metrics, and quantitative facts to total tokens.
2. **Definitional Precision:** How cleanly a single sentence answers the user's intent without requiring prior context.
3. **Structured Comparison Readiness:** Presence of clean markdown/HTML tables with clear row/column headers.
4. **Attribution & Entity Triples:** Explicit connection to known knowledge entities (e.g. Wikidata IDs, company credentials, research papers).
