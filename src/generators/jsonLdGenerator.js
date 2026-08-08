/**
 * JSON-LD Knowledge Graph Generator Module
 * Generates interconnected schema.org structured data for Search Generative Experience (SGE) & Entity Graphs
 */

function generateEntityGraphJsonLd(input) {
  const brandName = input.brandName || 'SEO Agent Plugin';
  const url = (input.url || 'https://example.com').replace(/\/$/, '');
  const logo = input.logo || `${url}/logo.png`;
  const description = input.description || 'Next-Gen SEO and Generative Engine Optimization ecosystem.';
  const sameAs = input.sameAs || [
    'https://twitter.com/seoagent',
    'https://github.com/agentplugins/seo-agent-plugin',
    'https://www.linkedin.com/company/seoagent'
  ];

  const graph = [];

  // 1. Organization Entity
  const organizationNode = {
    '@type': 'Organization',
    '@id': `${url}/#organization`,
    'name': brandName,
    'url': url,
    'logo': {
      '@type': 'ImageObject',
      '@id': `${url}/#logo`,
      'url': logo,
      'caption': brandName
    },
    'description': description,
    'sameAs': sameAs,
    'contactPoint': {
      '@type': 'ContactPoint',
      'contactType': 'customer support',
      'email': input.email || 'support@example.com'
    }
  };
  graph.push(organizationNode);

  // 2. WebSite Entity with SearchAction
  const websiteNode = {
    '@type': 'WebSite',
    '@id': `${url}/#website`,
    'url': url,
    'name': brandName,
    'description': description,
    'publisher': {
      '@id': `${url}/#organization`
    },
    'potentialAction': {
      '@type': 'SearchAction',
      'target': {
        '@type': 'EntryPoint',
        'urlTemplate': `${url}/search?q={search_term_string}`
      },
      'query-input': 'required name=search_term_string'
    }
  };
  graph.push(websiteNode);

  // 3. Optional Article / TechArticle Node
  if (input.article) {
    const article = input.article;
    const articleNode = {
      '@type': article.type || 'TechArticle',
      '@id': `${url}/article/${article.slug || 'latest'}#article`,
      'isPartOf': {
        '@id': `${url}/#website`
      },
      'headline': article.headline || 'Optimizing for AI Overviews and Organic Search',
      'description': article.description || description,
      'inLanguage': article.language || 'en-US',
      'mainEntityOfPage': `${url}/article/${article.slug || 'latest'}`,
      'datePublished': article.datePublished || new Date().toISOString(),
      'dateModified': article.dateModified || new Date().toISOString(),
      'author': {
        '@type': 'Person',
        'name': article.authorName || 'Lead AI Architect',
        'url': article.authorUrl || `${url}/authors/team`
      },
      'publisher': {
        '@id': `${url}/#organization`
      },
      'about': (article.keywords || ['SEO', 'GEO', 'AEO', 'Agent Plugins']).map(k => ({
        '@type': 'Thing',
        'name': k
      }))
    };
    graph.push(articleNode);
  }

  // 4. Optional FAQPage Node (Huge for AEO and Zero-Click)
  if (input.faqs && Array.isArray(input.faqs) && input.faqs.length > 0) {
    const faqNode = {
      '@type': 'FAQPage',
      '@id': `${url}/#faq`,
      'mainEntity': input.faqs.map(item => ({
        '@type': 'Question',
        'name': item.question,
        'acceptedAnswer': {
          '@type': 'Answer',
          'text': item.answer
        }
      }))
    };
    graph.push(faqNode);
  }

  // 5. Optional SoftwareApplication Node
  if (input.isSoftware !== false) {
    const softwareNode = {
      '@type': 'SoftwareApplication',
      '@id': `${url}/#software`,
      'name': brandName,
      'operatingSystem': 'Any',
      'applicationCategory': 'DeveloperApplication',
      'offers': {
        '@type': 'Offer',
        'price': '0',
        'priceCurrency': 'USD'
      },
      'aggregateRating': {
        '@type': 'AggregateRating',
        'ratingValue': '4.95',
        'reviewCount': '128'
      }
    };
    graph.push(softwareNode);
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph
  };
}

module.exports = {
  generateEntityGraphJsonLd
};
