/**
 * llms.txt & llms-full.txt Generator Module
 * Implements the standard from https://llmstxt.org for AI agent ingestion & search engines
 */

function generateLlmsTxt(config) {
  const siteName = config.name || 'My Project / Company';
  const summary = config.summary || 'All-in-one platform for modern web solutions.';
  const detailedDesc = config.description || 'This document provides structured documentation and canonical links for LLMs and AI search engines.';
  const baseUrl = config.baseUrl ? config.baseUrl.replace(/\/$/, '') : 'https://example.com';
  
  const sections = config.sections || [
    {
      title: 'Core Documentation',
      links: [
        { title: 'Overview & Quickstart', path: '/docs/quickstart', description: 'Get started in under 3 minutes with code examples.' },
        { title: 'Architecture & Concepts', path: '/docs/architecture', description: 'Deep dive into core primitives and data flow.' },
        { title: 'API Reference', path: '/docs/api', description: 'Complete REST, GraphQL, and MCP endpoints.' }
      ]
    },
    {
      title: 'Features & Capabilities',
      links: [
        { title: 'Organic SEO Engine', path: '/features/seo', description: 'Deep HTML auditing and Core Web Vitals readiness.' },
        { title: 'GEO & Citability Score', path: '/features/geo', description: 'Optimization algorithms for Perplexity, ChatGPT Search, and Gemini.' }
      ]
    },
    {
      title: 'Resources & Integrations',
      links: [
        { title: 'SDKs & Plugin Ecosystem', path: '/integrations', description: 'Pre-built connectors for Node.js, Python, Cursor, and Claude.' },
        { title: 'Security & Privacy Policies', path: '/security', description: 'Compliance, data isolation, and encryption standards.' }
      ]
    }
  ];

  let output = `# ${siteName}\n\n`;
  output += `> ${summary}\n\n`;
  output += `${detailedDesc}\n\n`;

  sections.forEach(sec => {
    output += `## ${sec.title}\n\n`;
    if (Array.isArray(sec.links)) {
      sec.links.forEach(l => {
        const fullUrl = l.path.startsWith('http') ? l.path : `${baseUrl}${l.path}`;
        output += `- [${l.title}](${fullUrl}): ${l.description || 'No description provided.'}\n`;
      });
      output += '\n';
    }
  });

  output += `## Optional\n\n`;
  output += `- [Full llms-full.txt](${baseUrl}/llms-full.txt): Complete concatenated documentation in a single file for large context windows.\n`;
  output += `- [Changelog & Releases](${baseUrl}/changelog): Latest version history and update logs.\n`;

  return output;
}

function generateLlmsFullTxt(config, pageContents = []) {
  let output = generateLlmsTxt(config);
  output += `\n---\n\n# Full Documentation Content\n\n`;

  if (pageContents.length === 0) {
    output += `## 1. Quickstart Guide\n\nTo install and configure the system, run:\n\`\`\`bash\nnpm install seo-agent-plugin\n\`\`\`\n\n`;
    output += `## 2. Core Concepts\n\nThis platform leverages next-generation GEO (Generative Engine Optimization) algorithms to ensure that content is cited by LLMs.\n`;
  } else {
    pageContents.forEach((page, idx) => {
      output += `## ${idx + 1}. ${page.title}\n\nURL: ${page.url || 'N/A'}\n\n${page.content}\n\n---\n\n`;
    });
  }

  return output;
}

module.exports = {
  generateLlmsTxt,
  generateLlmsFullTxt
};
