/**
 * SEO Analyzer Module
 * Provides comprehensive technical & on-page organic SEO evaluation with live URL support
 */

async function fetchLiveHtml(url) {
  try {
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; SEOAgentPlugin/1.0; +https://agent-plugins.org)'
      }
    });
    if (!res.ok) throw new Error(`HTTP Error ${res.status}: ${res.statusText}`);
    return await res.text();
  } catch (err) {
    return null;
  }
}

async function analyzeOrganicSeo(input) {
  let html = '';
  let url = 'https://example.com';

  if (typeof input === 'string') {
    if (input.trim().startsWith('http://') || input.trim().startsWith('https://')) {
      url = input.trim();
      const liveHtml = await fetchLiveHtml(url);
      html = liveHtml || `<html><head><title>${url}</title></head><body><h1>${url}</h1></body></html>`;
    } else {
      html = input;
    }
  } else if (typeof input === 'object' && input !== null) {
    url = input.url || 'https://example.com';
    if (input.html) {
      html = input.html;
    } else if (url && (url.startsWith('http://') || url.startsWith('https://'))) {
      const liveHtml = await fetchLiveHtml(url);
      html = liveHtml || `<html><head><title>${url}</title></head><body><h1>${url}</h1></body></html>`;
    }
  }

  const results = {
    url,
    score: 0,
    maxScore: 100,
    grade: 'F',
    metrics: {},
    issues: [],
    warnings: [],
    passed: [],
    summary: ''
  };

  let points = 0;

  // 1. Title Tag Check (15 pts)
  const titleMatch = html.match(/<title[^>]*>([^<]+)<\/title>/i);
  const title = titleMatch ? titleMatch[1].trim() : null;
  if (!title) {
    results.issues.push({ code: 'MISSING_TITLE', message: 'Missing <title> tag. Critical for organic ranking and SERP display.', priority: 'HIGH' });
  } else if (title.length < 25) {
    points += 7;
    results.warnings.push({ code: 'SHORT_TITLE', message: `Title is too short (${title.length} chars). Recommended: 50-60 characters.`, value: title });
  } else if (title.length > 65) {
    points += 10;
    results.warnings.push({ code: 'LONG_TITLE', message: `Title exceeds optimal length (${title.length} chars). May be truncated in search results.`, value: title });
  } else {
    points += 15;
    results.passed.push({ code: 'OPTIMAL_TITLE', message: `Title tag length is optimal (${title.length} chars): "${title}"` });
  }
  results.metrics.title = title;

  // 2. Meta Description Check (15 pts)
  const descMatch = html.match(/<meta[^>]*name=["']description["'][^>]*content=["']([^"']*)["']/i) ||
                    html.match(/<meta[^>]*content=["']([^"']*)["'][^>]*name=["']description["']/i);
  const description = descMatch ? descMatch[1].trim() : null;
  if (!description) {
    results.issues.push({ code: 'MISSING_META_DESCRIPTION', message: 'Missing meta description. Search engines will auto-generate ad-hoc snippets.', priority: 'HIGH' });
  } else if (description.length < 80) {
    points += 7;
    results.warnings.push({ code: 'SHORT_META_DESCRIPTION', message: `Meta description is short (${description.length} chars). Recommended: 120-160 characters.`, value: description });
  } else if (description.length > 165) {
    points += 10;
    results.warnings.push({ code: 'LONG_META_DESCRIPTION', message: `Meta description exceeds optimal length (${description.length} chars). May be truncated.`, value: description });
  } else {
    points += 15;
    results.passed.push({ code: 'OPTIMAL_META_DESCRIPTION', message: `Meta description length is optimal (${description.length} chars).` });
  }
  results.metrics.description = description;

  // 3. Headings Hierarchy Check (H1-H3) (20 pts)
  const h1Matches = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)];
  const h2Matches = [...html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/gi)];
  const h3Matches = [...html.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/gi)];

  if (h1Matches.length === 0) {
    results.issues.push({ code: 'MISSING_H1', message: 'Page lacks an <h1> heading tag. Critical for page topic definition.', priority: 'HIGH' });
  } else if (h1Matches.length > 1) {
    points += 8;
    results.warnings.push({ code: 'MULTIPLE_H1', message: `Detected ${h1Matches.length} <h1> tags. Recommended: exactly one primary H1 per page.` });
  } else {
    points += 12;
    results.passed.push({ code: 'SINGLE_H1', message: `Correct single primary <h1> heading: "${h1Matches[0][1].replace(/<[^>]+>/g, '').trim()}"` });
  }

  if (h2Matches.length >= 2) {
    points += 8;
    results.passed.push({ code: 'GOOD_HEADING_STRUCTURE', message: `Strong subheading structure: ${h2Matches.length} H2 and ${h3Matches.length} H3 elements.` });
  } else {
    points += 4;
    results.warnings.push({ code: 'FEW_H2_HEADINGS', message: 'Low count of <h2> subheadings. Breaking content into logical sections helps crawlers and users.' });
  }

  results.metrics.headings = {
    h1Count: h1Matches.length,
    h2Count: h2Matches.length,
    h3Count: h3Matches.length
  };

  // 4. Canonical & Robots Tags (15 pts)
  const canonicalMatch = html.match(/<link[^>]*rel=["']canonical["'][^>]*href=["']([^"']*)["']/i);
  const robotsMatch = html.match(/<meta[^>]*name=["']robots["'][^>]*content=["']([^"']*)["']/i);

  if (canonicalMatch) {
    points += 10;
    results.passed.push({ code: 'CANONICAL_PRESENT', message: `Canonical URL correctly defined: ${canonicalMatch[1]}` });
  } else {
    results.warnings.push({ code: 'MISSING_CANONICAL', message: 'Missing canonical link tag. Risk of duplicate content ambiguity.' });
  }

  if (robotsMatch) {
    const robotsContent = robotsMatch[1].toLowerCase();
    if (robotsContent.includes('noindex')) {
      results.issues.push({ code: 'ROBOTS_NOINDEX', message: 'WARNING: Robots meta tag contains "noindex"! Search engines will not index this page.', priority: 'CRITICAL' });
    } else {
      points += 5;
      results.passed.push({ code: 'ROBOTS_INDEXABLE', message: `Robots meta tag permits indexing: ${robotsMatch[1]}` });
    }
  } else {
    points += 5;
    results.passed.push({ code: 'DEFAULT_ROBOTS', message: 'Robots meta tag defaults to index, follow.' });
  }

  // 5. OpenGraph & Social Cards (15 pts)
  const ogTitle = html.match(/<meta[^>]*property=["']og:title["'][^>]*content=["']([^"']*)["']/i);
  const ogDesc = html.match(/<meta[^>]*property=["']og:description["'][^>]*content=["']([^"']*)["']/i);
  const ogImage = html.match(/<meta[^>]*property=["']og:image["'][^>]*content=["']([^"']*)["']/i);
  const twitterCard = html.match(/<meta[^>]*name=["']twitter:card["'][^>]*content=["']([^"']*)["']/i);

  let ogScore = 0;
  if (ogTitle) ogScore += 4;
  if (ogDesc) ogScore += 4;
  if (ogImage) ogScore += 4;
  if (twitterCard) ogScore += 3;
  points += ogScore;

  if (ogScore >= 12) {
    results.passed.push({ code: 'RICH_SOCIAL_META', message: 'OpenGraph and Twitter Card social metadata are fully configured.' });
  } else {
    results.warnings.push({ code: 'INCOMPLETE_SOCIAL_META', message: `Partial social metadata (og:image: ${!!ogImage}, og:title: ${!!ogTitle}, twitter:card: ${!!twitterCard}).` });
  }

  // 6. Viewport & Semantic HTML5 (10 pts)
  const viewportMatch = html.match(/<meta[^>]*name=["']viewport["']/i);
  const hasSemanticTags = /<(header|main|nav|article|section|footer)\b/i.test(html);

  if (viewportMatch) {
    points += 5;
    results.passed.push({ code: 'MOBILE_VIEWPORT', message: 'Mobile viewport tag is present (Mobile-First indexing ready).' });
  } else {
    results.issues.push({ code: 'MISSING_VIEWPORT', message: 'Missing viewport meta tag. Page is not mobile responsive.', priority: 'HIGH' });
  }

  if (hasSemanticTags) {
    points += 5;
    results.passed.push({ code: 'SEMANTIC_HTML5', message: 'Modern semantic HTML5 structural elements detected (<main>, <article>, <section>, etc.).' });
  } else {
    results.warnings.push({ code: 'NON_SEMANTIC_DOM', message: 'Generic <div> tags dominate the DOM. Semantic tags enhance parser understanding.' });
  }

  // 7. Structured Data / JSON-LD Check (10 pts)
  const jsonLdMatches = [...html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  if (jsonLdMatches.length > 0) {
    points += 10;
    results.passed.push({ code: 'STRUCTURED_DATA_DETECTED', message: `Found ${jsonLdMatches.length} JSON-LD structured data block(s).` });
  } else {
    results.warnings.push({ code: 'NO_STRUCTURED_DATA', message: 'No JSON-LD schema markup detected. Recommended: embed Organization, Article, or WebSite schema.' });
  }

  // Final score calculation
  results.score = Math.min(100, Math.round(points));
  if (results.score >= 90) results.grade = 'A+';
  else if (results.score >= 80) results.grade = 'A';
  else if (results.score >= 70) results.grade = 'B';
  else if (results.score >= 50) results.grade = 'C';
  else results.grade = 'D / F';

  results.summary = `Organic SEO Score: ${results.score}/100 (Grade ${results.grade}). Passed ${results.passed.length} audits, ${results.warnings.length} warnings, ${results.issues.length} critical issues.`;

  return results;
}

module.exports = {
  fetchLiveHtml,
  analyzeOrganicSeo
};
