---
name: llms-txt-architect
description: Generates, validates, and maintains standard llms.txt and llms-full.txt files according to the llmstxt.org specification for LLMs and autonomous AI agents.
---

# llms.txt Architect Skill

This skill allows agents to design, curate, and host `llms.txt` and `llms-full.txt` files on domain roots (`https://example.com/llms.txt`), providing LLM scrapers (Perplexity, ChatGPT, Claude) with clean markdown hierarchies.

## 🎯 When to Activate
- When creating or updating `/llms.txt` and `/llms-full.txt` for a website or repository.
- When organizing canonical developer documentation into agent-digestible link indices.
- When configuring crawler ingress for AI models.

## 📋 Structure of a Valid llms.txt
1. **H1 Title:** `# Project or Site Name`
2. **Blockquote Summary:** `> 1-2 sentence core value proposition.`
3. **Paragraph Description:** Deep dive summary of the platform.
4. **Sections with Categorized Links:**
   - `## Section Name`
   - `- [Doc Title](URL): Description of what the link provides.`
5. **Optional Section:** Links to `llms-full.txt` or changelog.

## 🛠️ MCP Tool Reference
```json
{
  "name": "generate_llms_txt",
  "arguments": {
    "name": "Acme Platform",
    "summary": "High-performance enterprise cloud platform.",
    "baseUrl": "https://acme.com"
  }
}
```
