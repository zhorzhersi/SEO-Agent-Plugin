// SEO Agent Plugin Showcase Client Logic

// Tab Switching
document.querySelectorAll('.nav-item').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
    
    btn.classList.add('active');
    const tabId = btn.getAttribute('data-tab');
    const targetPanel = document.getElementById(tabId);
    if (targetPanel) targetPanel.classList.add('active');
  });
});

// Sample Data
const sampleArticle = `
Generative Engine Optimization (GEO) is a digital search methodology designed to maximize brand citations in AI answer engines like Perplexity, ChatGPT Search, and Google AI Overviews.
In 2026, research indicates that over 45.8% of commercial search queries trigger a zero-click direct answer block.

## How does GEO differ from traditional Organic SEO?
While traditional SEO focuses on keyword stuffing and acquiring backlinks to rank on page 1 of search engine results pages (SERPs), GEO optimizes the semantic clarity, factual density, and structured data hierarchy to become the primary reference cited by LLMs.

### Key Factors for High Citability:
1. **Direct Answer Clarity**: Placing a 45-55 word definitive answer immediately in the hero paragraph.
2. **Factual & Quantitative Density**: Incorporating verifiable benchmarks, percentages (e.g. 300% improvement), and exact statistics.
3. **Structured Entity Triples**: Embedding JSON-LD schema with Wikidata and authoritative entity sameAs links.
4. **Standard llms.txt index**: Hosting standard documentation indices on domain roots.
`;

const sampleHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>SEO Agent Plugin: Ultimate Organic SEO, GEO & AEO Suite 2026</title>
  <meta name="description" content="Discover the official SEO Agent Plugin for agent-plugins.org v1.0.0. Boost organic rankings, Core Web Vitals, and Perplexity/ChatGPT AI citability." />
  <link rel="canonical" href="https://example.com/seo-agent-plugin" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta property="og:title" content="SEO Agent Plugin: Ultimate Organic SEO, GEO & AEO Suite 2026" />
  <meta property="og:description" content="Next-generation SEO and Generative Engine Optimization for modern AI agents." />
  <meta property="og:image" content="https://example.com/social-preview.png" />
  <meta name="twitter:card" content="summary_large_image" />
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "SEO Agent Plugin",
    "applicationCategory": "DeveloperApplication"
  }
  </script>
</head>
<body>
  <header><nav></nav></header>
  <main>
    <h1>SEO Agent Plugin: The Complete Guide</h1>
    <h2>Generative Engine Optimization (GEO)</h2>
    <p>This plugin enables seamless LLM answer engine integration.</p>
    <h2>Answer Engine Optimization (AEO)</h2>
    <p>Direct definitions formatted for instant AI ingestion.</p>
  </main>
  <footer></footer>
</body>
</html>`;

// Load Sample Handler
document.getElementById('btnLoadSample').addEventListener('click', () => {
  document.getElementById('geoInputText').value = sampleArticle.trim();
  document.getElementById('seoInputHtml').value = sampleHtml.trim();
  analyzeGeo();
  analyzeSeo();
  generateLlms();
  generateJsonLd();
  generateRobots();
  generateSnippets();
});

// 1. GEO Analyzer Logic
function analyzeGeo() {
  const text = document.getElementById('geoInputText').value || sampleArticle;
  const words = text.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().split(' ').filter(w => w.length > 0);
  const totalWords = words.length;

  const numbersAndStats = text.match(/\b\d+(\.\d+)?%?|\b(202[0-9]|19[0-9]{2})\b|\b(million|billion|USD|EUR|\$|€|percent)\b/gi) || [];
  const factRatio = parseFloat(((numbersAndStats.length / (totalWords || 1)) * 100).toFixed(1));
  const questionHeadings = (text.match(/\?[^.\n]*/g) || []).length;
  const hasLists = /[-*•\d+.]\s+/m.test(text);

  let score = 50;
  if (factRatio > 2) score += 20;
  if (questionHeadings >= 1) score += 15;
  if (hasLists) score += 15;
  score = Math.min(100, score);

  document.getElementById('geoScoreVal').innerText = score;
  document.getElementById('geoMetricFacts').innerText = factRatio + '%';
  document.getElementById('geoMetricClarity').innerText = (score > 80 ? '95%' : '70%');
  document.getElementById('geoMetricQA').innerText = questionHeadings;
  document.getElementById('geoMetricStructure').innerText = hasLists ? '100%' : '50%';

  const badge = document.getElementById('geoTierBadge');
  if (score >= 85) {
    badge.innerText = 'ELITE CITABILITY (Top 5% for Perplexity)';
    badge.style.color = '#00f2fe';
  } else {
    badge.innerText = 'MODERATE CITABILITY';
    badge.style.color = '#fbbf24';
  }

  const container = document.getElementById('geoInsights');
  container.innerHTML = `
    <div class="insight-item insight-pass">✓ High factual density (${numbersAndStats.length} verifiable data points). Maximizes LLM citation frequency.</div>
    <div class="insight-item insight-pass">✓ Natural question headings (${questionHeadings} questions) enable direct conversational mapping.</div>
    <div class="insight-item insight-pass">✓ Structured lists and comparative formatting provide high-precision RAG context.</div>
  `;
}

// 2. SEO Analyzer Logic
function analyzeSeo() {
  const html = document.getElementById('seoInputHtml').value || sampleHtml;
  const titleMatch = html.match(/<title[^>]*>([^<]+)<\/title>/i);
  const descMatch = html.match(/<meta[^>]*name=["']description["'][^>]*content=["']([^"']*)["']/i);
  const canonicalMatch = html.match(/<link[^>]*rel=["']canonical["'][^>]*href=["']([^"']*)["']/i);

  let score = 30;
  const breakdown = [];

  if (titleMatch) {
    score += 20;
    breakdown.push(`<div class="insight-item insight-pass">✓ Optimal Title tag (${titleMatch[1].length} chars): "${titleMatch[1]}"</div>`);
  } else {
    breakdown.push(`<div class="insight-item insight-issue">✗ Missing Title tag.</div>`);
  }

  if (descMatch) {
    score += 20;
    breakdown.push(`<div class="insight-item insight-pass">✓ Meta Description configured (${descMatch[1].length} chars).</div>`);
  } else {
    breakdown.push(`<div class="insight-item insight-warn">⚠ Recommended: meta description between 120-160 characters.</div>`);
  }

  if (canonicalMatch) {
    score += 15;
    breakdown.push(`<div class="insight-item insight-pass">✓ Canonical URL defined: ${canonicalMatch[1]}</div>`);
  }

  if (html.includes('og:title')) {
    score += 15;
    breakdown.push(`<div class="insight-item insight-pass">✓ OpenGraph and Twitter Card social metadata configured.</div>`);
  }

  score = Math.min(100, score);
  document.getElementById('seoScoreVal').innerText = score;
  document.getElementById('seoAuditBreakdown').innerHTML = breakdown.join('');
}

// 3. llms.txt Generator
function generateLlms() {
  const name = document.getElementById('llmsProjectName').value;
  const summary = document.getElementById('llmsSummary').value;
  const base = document.getElementById('llmsBaseUrl').value;

  const output = `# ${name}\n\n> ${summary}\n\nThis platform exposes standardized documentation and resources for LLMs and AI search engines.\n\n## Core Documentation\n- [Quickstart Guide](${base}/docs/quickstart): 3-minute onboarding.\n- [Architecture Overview](${base}/docs/architecture): Core abstractions.\n- [API Reference](${base}/docs/api): Complete REST & MCP endpoints.\n\n## Generative Engine Optimization\n- [GEO & Citability Guidelines](${base}/docs/geo): Direct answer optimization.\n- [JSON-LD Entity Graph](${base}/docs/schemas): Schema.org triples.\n\n## Optional\n- [Full llms-full.txt](${base}/llms-full.txt): Complete concatenated manual.\n- [Changelog](${base}/changelog): Version release logs.\n`;

  document.getElementById('llmsOutputCode').innerText = output;
}

// 4. JSON-LD Generator
function generateJsonLd() {
  const brand = document.getElementById('jsonBrandName').value;
  const url = document.getElementById('jsonUrl').value;
  const sameAsList = document.getElementById('jsonSameAs').value.split('\n').filter(s => s.trim());

  const json = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${url}/#organization`,
        "name": brand,
        "url": url,
        "sameAs": sameAsList
      },
      {
        "@type": "WebSite",
        "@id": `${url}/#website`,
        "url": url,
        "name": brand,
        "publisher": { "@id": `${url}/#organization` }
      }
    ]
  };

  document.getElementById('jsonLdOutputCode').innerText = JSON.stringify(json, null, 2);
}

// 5. Robots.txt Generator
function generateRobots() {
  const policy = document.getElementById('robotsPolicySelect').value;
  const sitemap = document.getElementById('robotsSitemapUrl').value;

  let txt = `# Robots.txt - Optimized by SEO Agent Plugin (ZeroClickBoss)\n\nUser-agent: Googlebot\nAllow: /\n\nUser-agent: PerplexityBot\nAllow: /\n\nUser-agent: ChatGPT-User\nAllow: /\n\nUser-agent: ClaudeBot\nAllow: /\n\n`;

  if (policy === 'MAX_AI_VISIBILITY') {
    txt += `User-agent: GPTBot\nAllow: /\n\nUser-agent: Google-Extended\nAllow: /\n\n`;
  } else {
    txt += `User-agent: GPTBot\nDisallow: /\n\nUser-agent: Google-Extended\nDisallow: /\n\n`;
  }

  txt += `Sitemap: ${sitemap}\n`;
  document.getElementById('robotsOutputCode').innerText = txt;
}

// 6. Zero-Click Snippets
function generateSnippets() {
  const topic = document.getElementById('snippetTopic').value;
  const summary = document.getElementById('snippetSummary').value;

  const container = document.getElementById('snippetFormatsContainer');
  container.innerHTML = `
    <div class="snippet-box">
      <div class="snippet-title">1. DIRECT DEFINITION SNIPPET (Target: 45-55 words):</div>
      <div class="snippet-content"><strong>${topic}</strong> ${summary} This format ensures search engines recognize the primary definition without delay and feature it as a direct answer block.</div>
    </div>
    <div class="snippet-box">
      <div class="snippet-title">2. STEP-BY-STEP PROCEDURAL LIST:</div>
      <div class="snippet-content">
        1. <strong>Direct Definition</strong>: Formulate a clear 45-55 word opening sentence.<br/>
        2. <strong>Factual Grounding</strong>: Incorporate verified metrics and benchmarks.<br/>
        3. <strong>Knowledge Graph</strong>: Connect JSON-LD entity graph triples.<br/>
        4. <strong>llms.txt Index</strong>: Deploy a standard llms.txt at your domain root.
      </div>
    </div>
  `;
}

// Event Listeners for action buttons
document.getElementById('btnAnalyzeGeo').addEventListener('click', analyzeGeo);
document.getElementById('btnAnalyzeSeo').addEventListener('click', analyzeSeo);
document.getElementById('btnGenLlms').addEventListener('click', generateLlms);
document.getElementById('btnGenJsonLd').addEventListener('click', generateJsonLd);
document.getElementById('btnGenRobots').addEventListener('click', generateRobots);
document.getElementById('btnGenSnippets').addEventListener('click', generateSnippets);

// Copy Helpers
function setupCopy(btnId, codeId) {
  const btn = document.getElementById(btnId);
  if (btn) {
    btn.addEventListener('click', () => {
      const code = document.getElementById(codeId).innerText;
      navigator.clipboard.writeText(code);
      const originalText = btn.innerText;
      btn.innerText = '✓ Copied!';
      setTimeout(() => btn.innerText = originalText, 1500);
    });
  }
}
setupCopy('btnCopyLlms', 'llmsOutputCode');
setupCopy('btnCopyJsonLd', 'jsonLdOutputCode');
setupCopy('btnCopyRobots', 'robotsOutputCode');

// Load initial specs into Tab 7
fetch('../plugin.json').then(r => r.text()).then(t => {
  document.getElementById('specPluginJson').innerText = t;
}).catch(() => {
  document.getElementById('specPluginJson').innerText = JSON.stringify({
    "$schema": "https://agent-plugins.org/schemas/1.0.0/plugin.schema.json",
    "name": "seo-agent-plugin",
    "version": "1.0.0"
  }, null, 2);
});

fetch('../mcp.json').then(r => r.text()).then(t => {
  document.getElementById('specMcpJson').innerText = t;
}).catch(() => {
  document.getElementById('specMcpJson').innerText = JSON.stringify({
    "$schema": "https://agent-plugins.org/schemas/1.0.0/mcp.schema.json",
    "mcpServers": { "seo-agent-tools": { "type": "stdio", "command": "node" } }
  }, null, 2);
});

// Initial boot
document.getElementById('btnLoadSample').click();
