#!/usr/bin/env node
/**
 * SEO Agent Plugin - Model Context Protocol (MCP) Server
 * Standardized stdio JSON-RPC 2.0 server conforming to MCP 2024-11-05+ specifications.
 */

const readline = require('readline');
const { analyzeOrganicSeo } = require('./analyzers/seoAnalyzer');
const { scoreGeoCitability } = require('./analyzers/geoAeoAnalyzer');
const { generateLlmsTxt, generateLlmsFullTxt } = require('./generators/llmsTxtGenerator');
const { generateEntityGraphJsonLd } = require('./generators/jsonLdGenerator');
const { generateRobotsTxt, auditRobotsTxt } = require('./analyzers/crawlerAuditor');
const { optimizeZeroClickSnippets } = require('./generators/snippetOptimizer');
const { loadHistory, recordAuditSnapshot } = require('./analyzers/historyTracker');

const TOOLS = [
  {
    name: 'audit_organic_seo',
    description: 'Performs in-depth technical & on-page organic SEO evaluation (title, meta description, heading hierarchy, canonical, robots, opengraph, semantic HTML5, viewport). Supports both raw HTML or live URL.',
    inputSchema: {
      type: 'object',
      properties: {
        html: { type: 'string', description: 'Raw HTML source or page snippet to analyze' },
        url: { type: 'string', description: 'Target page URL to fetch or analyze' }
      }
    }
  },
  {
    name: 'score_geo_citability',
    description: 'Calculates the GEO (Generative Engine Optimization) & AEO Citability Score (0-100), factual density, direct answer clarity, and readiness for Perplexity, ChatGPT Search, and Google AI Overviews.',
    inputSchema: {
      type: 'object',
      properties: {
        content: { type: 'string', description: 'Text or HTML content to evaluate for AI answer engine citation' }
      },
      required: ['content']
    }
  },
  {
    name: 'generate_llms_txt',
    description: 'Generates standard-compliant llms.txt and llms-full.txt files (following llmstxt.org) to optimize website discovery and citation by AI models and autonomous agents.',
    inputSchema: {
      type: 'object',
      properties: {
        name: { type: 'string', description: 'Project or company name' },
        summary: { type: 'string', description: 'One-line summary of the site' },
        description: { type: 'string', description: 'Detailed markdown description' },
        baseUrl: { type: 'string', description: 'Canonical base domain URL (e.g. https://example.com)' },
        sections: {
          type: 'array',
          description: 'Array of documentation/feature sections with links',
          items: {
            type: 'object',
            properties: {
              title: { type: 'string' },
              links: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    title: { type: 'string' },
                    path: { type: 'string' },
                    description: { type: 'string' }
                  },
                  required: ['title', 'path']
                }
              }
            },
            required: ['title', 'links']
          }
        }
      },
      required: ['name']
    }
  },
  {
    name: 'generate_entity_graph_jsonld',
    description: 'Builds comprehensive schema.org JSON-LD Knowledge Graph with interconnected entities (WebSite, Organization, sameAs Wikidata/Social links, TechArticle, FAQPage, SoftwareApplication).',
    inputSchema: {
      type: 'object',
      properties: {
        brandName: { type: 'string', description: 'Company or Product name' },
        url: { type: 'string', description: 'Canonical website URL' },
        description: { type: 'string', description: 'Brand description' },
        sameAs: { type: 'array', items: { type: 'string' }, description: 'Social & authority URLs (Wikidata, Crunchbase, X, LinkedIn, GitHub)' },
        faqs: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              question: { type: 'string' },
              answer: { type: 'string' }
            },
            required: ['question', 'answer']
          }
        }
      },
      required: ['brandName', 'url']
    }
  },
  {
    name: 'audit_ai_crawler_directives',
    description: 'Audits existing robots.txt file to determine if modern AI bots (GPTBot, PerplexityBot, ClaudeBot, Google-Extended, CCBot) are permitted or blocked.',
    inputSchema: {
      type: 'object',
      properties: {
        robotsTxt: { type: 'string', description: 'Content of the robots.txt file' }
      },
      required: ['robotsTxt']
    }
  },
  {
    name: 'generate_robots_txt',
    description: 'Generates a modern, production-grade robots.txt file optimized for AI Search (Perplexity/ChatGPT) with customizable AI training scrape policies.',
    inputSchema: {
      type: 'object',
      properties: {
        policy: {
          type: 'string',
          enum: ['MAX_AI_VISIBILITY', 'SEARCH_ONLY_NO_TRAINING'],
          description: 'Policy preset: MAX_AI_VISIBILITY (All AI allowed) or SEARCH_ONLY_NO_TRAINING (Search bots allowed, heavy scrapers blocked)'
        },
        sitemapUrl: { type: 'string', description: 'Canonical sitemap.xml URL' },
        llmsUrl: { type: 'string', description: 'Canonical llms.txt URL' }
      }
    }
  },
  {
    name: 'optimize_zero_click_snippets',
    description: 'Transforms raw text into 4 high-probability zero-click snippet formats: Direct Definition Block (45-55 words), Comparative Table, Step-by-Step numbered list, and FAQ item.',
    inputSchema: {
      type: 'object',
      properties: {
        topic: { type: 'string', description: 'Target entity or concept name' },
        summary: { type: 'string', description: 'Core explanation sentence' },
        steps: { type: 'array', items: { type: 'string' }, description: 'Actionable steps' }
      },
      required: ['topic', 'summary']
    }
  },
  {
    name: 'track_seo_history',
    description: 'Retrieves historical SEO and GEO audit snapshots, tracking score improvements, resolved issues, and deltas over time across iterations.',
    inputSchema: {
      type: 'object',
      properties: {
        recordNewSnapshot: {
          type: 'object',
          description: 'Optional snapshot object to record to persistent history'
        }
      }
    }
  }
];

async function handleToolCall(name, args = {}) {
  switch (name) {
    case 'audit_organic_seo':
      return await analyzeOrganicSeo(args);
    case 'score_geo_citability':
      return scoreGeoCitability(args.content || args);
    case 'generate_llms_txt':
      return {
        llmsTxt: generateLlmsTxt(args),
        llmsFullTxt: generateLlmsFullTxt(args, args.pages || [])
      };
    case 'generate_entity_graph_jsonld':
      return generateEntityGraphJsonLd(args);
    case 'audit_ai_crawler_directives':
      return auditRobotsTxt(args.robotsTxt);
    case 'generate_robots_txt':
      return {
        robotsTxt: generateRobotsTxt(args)
      };
    case 'optimize_zero_click_snippets':
      return optimizeZeroClickSnippets(args);
    case 'track_seo_history':
      if (args.recordNewSnapshot) {
        return recordAuditSnapshot(args.recordNewSnapshot);
      }
      return loadHistory();
    default:
      throw new Error(`Unknown tool: ${name}`);
  }
}

// Stdio JSON-RPC Loop
function startServer() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    terminal: false
  });

  rl.on('line', async (line) => {
    if (!line.trim()) return;
    try {
      const request = JSON.parse(line);
      const { id, method, params } = request;

      // Handle Notifications without ID
      if (id === undefined && method === 'notifications/initialized') {
        return;
      }

      let response = { jsonrpc: '2.0', id };

      if (method === 'initialize') {
        response.result = {
          protocolVersion: '2024-11-05',
          capabilities: {
            tools: {}
          },
          serverInfo: {
            name: 'seo-agent-plugin-mcp',
            version: '1.0.0'
          }
        };
      } else if (method === 'tools/list') {
        response.result = {
          tools: TOOLS
        };
      } else if (method === 'tools/call') {
        const { name, arguments: toolArgs } = params || {};
        try {
          const result = await handleToolCall(name, toolArgs);
          response.result = {
            content: [
              {
                type: 'text',
                text: typeof result === 'string' ? result : JSON.stringify(result, null, 2)
              }
            ],
            isError: false
          };
        } catch (toolErr) {
          response.result = {
            content: [
              {
                type: 'text',
                text: `Tool Execution Error: ${toolErr.message}`
              }
            ],
            isError: true
          };
        }
      } else if (method === 'ping') {
        response.result = {};
      } else {
        response.error = {
          code: -32601,
          message: `Method not found: ${method}`
        };
      }

      process.stdout.write(JSON.stringify(response) + '\n');
    } catch (err) {
      const errResponse = {
        jsonrpc: '2.0',
        id: null,
        error: {
          code: -32700,
          message: `Parse error: ${err.message}`
        }
      };
      process.stdout.write(JSON.stringify(errResponse) + '\n');
    }
  });
}

if (require.main === module) {
  startServer();
}

module.exports = {
  TOOLS,
  handleToolCall,
  startServer
};
