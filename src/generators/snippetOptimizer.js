/**
 * Zero-Click Snippet Optimizer Module
 * Formats content into high-probability answer blocks for Google AI Overviews, Featured Snippets, and Perplexity
 */

function optimizeZeroClickSnippets(input) {
  const topic = input.topic || 'Generative Engine Optimization (GEO)';
  const summary = input.summary || 'is the methodology of structuring digital content for direct synthesis and citation in AI answer engines including ChatGPT Search, Perplexity, and Google AI Overviews.';
  const steps = input.steps || [
    'Perform factual density and authority entity analysis',
    'Position a 45-55 word direct definition in the opening hero section',
    'Integrate JSON-LD schema.org entity graph triples',
    'Configure robots.txt to grant access to AI search bots (PerplexityBot, GPTBot)',
    'Deploy a standardized llms.txt index on the root domain'
  ];
  const comparison = input.comparison || [
    { feature: 'Objective', traditionalSeo: 'Rank 1-10 on Google SERP link lists', geoAeo: 'Be directly synthesized as the authoritative cited source in AI answers' },
    { feature: 'Format', traditionalSeo: 'Long-form keyword-optimized HTML prose', geoAeo: 'Structured comparison tables, direct answer blocks, and JSON-LD triples' },
    { feature: 'Protocol', traditionalSeo: 'sitemap.xml and canonical tags', geoAeo: 'llms.txt, llms-full.txt, and interconnected schema graph' },
    { feature: 'User Interaction', traditionalSeo: 'User clicks a blue link', geoAeo: 'Zero-Click direct answer with brand attribution' }
  ];

  // 1. Direct Definition Snippet (Target: 40-58 words)
  const definitionSnippet = `**${topic}** ${summary.startsWith('is') ? summary : `is ${summary}`} This approach ensures websites achieve maximal visibility and authority within conversational and zero-click search ecosystems.`;

  // 2. Ordered Step-by-Step Snippet
  let stepSnippet = `### How ${topic} Works (Step-by-Step):\n\n`;
  steps.forEach((st, i) => {
    stepSnippet += `${i + 1}. **${st.split(' ')[0]} ${st.split(' ')[1] || ''}**: ${st}\n`;
  });

  // 3. Comparison Table Snippet
  let tableSnippet = `### Comparison: Traditional Organic SEO vs. GEO & Zero-Click\n\n`;
  tableSnippet += `| Dimension | Traditional Organic SEO | GEO & Zero-Click Optimization |\n`;
  tableSnippet += `|:---|:---|:---|\n`;
  comparison.forEach(c => {
    tableSnippet += `| **${c.feature}** | ${c.traditionalSeo} | ${c.geoAeo} |\n`;
  });

  // 4. FAQ Snippet
  const faqSnippet = `### Frequently Asked Questions (FAQ):\n\n` +
    `**Q: How quickly do Generative Engine Optimization results appear?**\n` +
    `A: Unlike traditional SEO which can take months to rank on SERPs, AI answer engines (Perplexity, ChatGPT Search) can crawl, index, and cite an updated llms.txt and direct definition block in 24-72 hours.\n\n` +
    `**Q: Does GEO replace traditional Organic SEO?**\n` +
    `A: No, GEO complements and elevates technical SEO by adding semantic clarity and verifiable factual density valued by both classical crawlers and LLMs.`;

  return {
    topic,
    definitionSnippet,
    stepSnippet,
    tableSnippet,
    faqSnippet,
    combinedHtmlOutput: `
<!-- ZERO-CLICK OPTIMIZED HTML BLOCK -->
<section class="zero-click-block" itemscope itemtype="https://schema.org/HowTo">
  <h2 itemprop="name">${topic}</h2>
  <p class="direct-answer-lead"><strong>${topic}</strong> ${summary}</p>
  
  <div class="steps-container">
    <ol>
      ${steps.map(s => `<li>${s}</li>`).join('\n      ')}
    </ol>
  </div>
</section>
    `.trim()
  };
}

module.exports = {
  optimizeZeroClickSnippets
};
