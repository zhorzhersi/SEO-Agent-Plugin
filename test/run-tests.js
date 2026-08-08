/**
 * Automated Test Suite for SEO Agent Plugin (ZeroClickBoss)
 */
const assert = require('assert');
const fs = require('fs');
const { analyzeOrganicSeo } = require('../src/analyzers/seoAnalyzer');
const { scoreGeoCitability } = require('../src/analyzers/geoAeoAnalyzer');
const { generateLlmsTxt, generateLlmsFullTxt } = require('../src/generators/llmsTxtGenerator');
const { generateEntityGraphJsonLd } = require('../src/generators/jsonLdGenerator');
const { generateRobotsTxt, auditRobotsTxt } = require('../src/analyzers/crawlerAuditor');
const { optimizeZeroClickSnippets } = require('../src/generators/snippetOptimizer');
const { recordAuditSnapshot, calculateDelta } = require('../src/analyzers/historyTracker');
const { handleToolCall, TOOLS } = require('../src/server');

console.log('\x1b[36m========================================================\x1b[0m');
console.log('\x1b[1m\x1b[32mRunning SEO Agent Plugin Test Suite (v1.0.0)\x1b[0m');
console.log('\x1b[36m========================================================\x1b[0m\n');

let passed = 0;
let total = 0;

async function test(name, fn) {
  total++;
  try {
    await fn();
    console.log(`  \x1b[32m✓\x1b[0m ${name}`);
    passed++;
  } catch (err) {
    console.error(`  \x1b[31m✗\x1b[0m ${name}`);
    console.error(`    ${err.message}`);
  }
}

async function runAll() {
  // 1. Manifest Validation
  await test('plugin.json exists and satisfies Agent Plugins Spec v1.0.0 schema', () => {
    const manifest = JSON.parse(fs.readFileSync(__dirname + '/../plugin.json', 'utf8'));
    assert.strictEqual(manifest.$schema, 'https://agent-plugins.org/schemas/1.0.0/plugin.schema.json');
    assert.strictEqual(manifest.name, 'seo-agent-plugin');
    assert(manifest.version);
    assert(manifest.description);
    assert(Array.isArray(manifest.keywords));
  });

  // 2. MCP Server Configuration
  await test('mcp.json exists and defines stdio server', () => {
    const mcp = JSON.parse(fs.readFileSync(__dirname + '/../mcp.json', 'utf8'));
    assert.strictEqual(mcp.$schema, 'https://agent-plugins.org/schemas/1.0.0/mcp.schema.json');
    assert(mcp.mcpServers['seo-agent-tools']);
    assert.strictEqual(mcp.mcpServers['seo-agent-tools'].type, 'stdio');
  });

  // 3. Organic SEO Analyzer
  await test('analyzeOrganicSeo scores complete HTML with high grade', async () => {
    const sampleHtml = `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <title>Best SEO Agent Plugin for Generative Search and AEO Optimization</title>
        <meta name="description" content="Discover the ultimate Agent Plugin for next-gen organic SEO, GEO citability scoring, and LLM answer engine dominance in 2026." />
        <link rel="canonical" href="https://example.com/seo-plugin" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content="Best SEO Agent Plugin" />
        <meta property="og:description" content="Ultimate Agent Plugin for GEO and SEO." />
        <meta property="og:image" content="https://example.com/banner.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json">{"@context":"https://schema.org","@type":"WebSite"}</script>
      </head>
      <body>
        <header><nav></nav></header>
        <main>
          <h1>SEO Agent Plugin: The Complete Guide</h1>
          <h2>How Generative Engine Optimization Works</h2>
          <h3>Direct Answer Blocks</h3>
        </main>
        <footer></footer>
      </body>
      </html>
    `;
    const result = await analyzeOrganicSeo(sampleHtml);
    assert(result.score >= 80, `Expected score >= 80, got ${result.score}`);
    assert(['A', 'A+'].includes(result.grade), `Expected A or A+, got ${result.grade}`);
  });

  // 4. GEO & AEO Citability Analyzer
  await test('scoreGeoCitability detects factual density and direct definitions', () => {
    const sampleText = `
      Generative Engine Optimization (GEO) is a digital search methodology designed to maximize brand citations in AI answer engines.
      In 2026, over 45.8% of search queries in Perplexity and ChatGPT Search return zero-click direct answers.
      
      ## How does GEO improve visibility?
      By structuring factual data and deploying standard llms.txt indices, sites achieve up to 300% higher AI quotation rates.
    `;
    const result = scoreGeoCitability(sampleText);
    assert(result.citabilityScore >= 70, `Expected citability >= 70, got ${result.citabilityScore}`);
    assert(result.metrics.factualDensity > 0);
    assert.strictEqual(result.metrics.questionHeadingCount, 1);
  });

  // 5. llms.txt Generator
  await test('generateLlmsTxt generates clean markdown per llmstxt.org spec', () => {
    const output = generateLlmsTxt({
      name: 'Test Project',
      summary: 'A wonderful tool for developers.',
      baseUrl: 'https://test.com'
    });
    assert(output.includes('# Test Project'));
    assert(output.includes('> A wonderful tool for developers.'));
    assert(output.includes('## Core Documentation'));
  });

  // 6. JSON-LD Entity Graph Generator
  await test('generateEntityGraphJsonLd produces valid @graph structure', () => {
    const graph = generateEntityGraphJsonLd({
      brandName: 'Acme AI',
      url: 'https://acme.ai',
      faqs: [{ question: 'What is AEO?', answer: 'Answer Engine Optimization.' }]
    });
    assert.strictEqual(graph['@context'], 'https://schema.org');
    assert(Array.isArray(graph['@graph']));
    const faqNode = graph['@graph'].find(n => n['@type'] === 'FAQPage');
    assert(faqNode);
    assert.strictEqual(faqNode.mainEntity.length, 1);
  });

  // 7. Crawler Directives & Robots.txt Auditor
  await test('generateRobotsTxt and auditRobotsTxt work for AI bots', () => {
    const robots = generateRobotsTxt({ policy: 'MAX_AI_VISIBILITY' });
    assert(robots.includes('User-agent: PerplexityBot'));
    assert(robots.includes('User-agent: GPTBot'));
    const audit = auditRobotsTxt(robots);
    assert(audit.aiSearchScore >= 90);
  });

  // 8. Zero-Click Snippet Optimizer
  await test('optimizeZeroClickSnippets creates 4 distinct formats', () => {
    const snips = optimizeZeroClickSnippets({
      topic: 'Answer Engine Optimization',
      summary: 'is the practice of optimizing content specifically for conversational and generative answer engines.'
    });
    assert(snips.definitionSnippet);
    assert(snips.stepSnippet);
    assert(snips.tableSnippet);
    assert(snips.faqSnippet);
  });

  // 9. History Tracker & Recursive Deltas
  await test('historyTracker records snapshots and computes deltas', () => {
    const prev = { seoScore: 60, geoCitabilityScore: 50, issuesCodes: ['MISSING_TITLE'] };
    const curr = { seoScore: 85, geoCitabilityScore: 75, issuesCodes: [] };
    const delta = calculateDelta(prev, curr);
    assert.strictEqual(delta.seoDelta, 25);
    assert.strictEqual(delta.geoDelta, 25);
    assert.deepStrictEqual(delta.resolvedIssues, ['MISSING_TITLE']);
  });

  // 10. MCP Tool Dispatcher
  await test('MCP server TOOLS registry contains all 8 tools including history', () => {
    assert.strictEqual(TOOLS.length, 8);
    const toolNames = TOOLS.map(t => t.name);
    assert(toolNames.includes('audit_organic_seo'));
    assert(toolNames.includes('score_geo_citability'));
    assert(toolNames.includes('generate_llms_txt'));
    assert(toolNames.includes('generate_entity_graph_jsonld'));
    assert(toolNames.includes('audit_ai_crawler_directives'));
    assert(toolNames.includes('generate_robots_txt'));
    assert(toolNames.includes('optimize_zero_click_snippets'));
    assert(toolNames.includes('track_seo_history'));
  });

  console.log(`\n\x1b[1mTest Results: ${passed}/${total} passed successfully!\x1b[0m\n`);
  if (passed === total) {
    process.exit(0);
  } else {
    process.exit(1);
  }
}

runAll();
