/**
 * SEO Analyzer Module
 * Provides comprehensive technical & on-page organic SEO evaluation
 */

function analyzeOrganicSeo(input) {
  const html = typeof input === 'string' ? input : (input.html || '');
  const url = typeof input === 'object' && input.url ? input.url : 'https://example.com';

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
    results.issues.push({ code: 'MISSING_TITLE', message: 'Nedostaje <title> tag. Kritično za organsko rangiranje.', priority: 'HIGH' });
  } else if (title.length < 25) {
    points += 7;
    results.warnings.push({ code: 'SHORT_TITLE', message: `Title je previše kratak (${title.length} karaktera). Preporučeno 50-60 karaktera.`, value: title });
  } else if (title.length > 65) {
    points += 10;
    results.warnings.push({ code: 'LONG_TITLE', message: `Title prelazi preporučenu dužinu (${title.length} karaktera). Može doći do skraćivanja u SERP-u.`, value: title });
  } else {
    points += 15;
    results.passed.push({ code: 'OPTIMAL_TITLE', message: `Title tag je optimalne dužine (${title.length} karaktera): "${title}"` });
  }
  results.metrics.title = title;

  // 2. Meta Description Check (15 pts)
  const descMatch = html.match(/<meta[^>]*name=["']description["'][^>]*content=["']([^"']*)["']/i) ||
                    html.match(/<meta[^>]*content=["']([^"']*)["'][^>]*name=["']description["']/i);
  const description = descMatch ? descMatch[1].trim() : null;
  if (!description) {
    results.issues.push({ code: 'MISSING_META_DESCRIPTION', message: 'Nedostaje meta description. Pretraživači će generisati ad-hoc isečak.', priority: 'HIGH' });
  } else if (description.length < 80) {
    points += 7;
    results.warnings.push({ code: 'SHORT_META_DESCRIPTION', message: `Meta opis je previše kratak (${description.length} karaktera). Preporučeno 120-160 karaktera.`, value: description });
  } else if (description.length > 165) {
    points += 10;
    results.warnings.push({ code: 'LONG_META_DESCRIPTION', message: `Meta opis je predugačak (${description.length} karaktera). Biće isečen u SERP-u.`, value: description });
  } else {
    points += 15;
    results.passed.push({ code: 'OPTIMAL_META_DESCRIPTION', message: `Meta description je optimalne dužine (${description.length} karaktera).` });
  }
  results.metrics.description = description;

  // 3. Headings Hierarchy Check (H1-H3) (20 pts)
  const h1Matches = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)];
  const h2Matches = [...html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/gi)];
  const h3Matches = [...html.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/gi)];

  if (h1Matches.length === 0) {
    results.issues.push({ code: 'MISSING_H1', message: 'Stranica nema nijedan <h1> naslov.', priority: 'HIGH' });
  } else if (h1Matches.length > 1) {
    points += 8;
    results.warnings.push({ code: 'MULTIPLE_H1', message: `Detektovano ${h1Matches.length} <h1> tagova. Preporučuje se tačno jedan primarni H1 po stranici.` });
  } else {
    points += 12;
    results.passed.push({ code: 'SINGLE_H1', message: `Pravilno konfigurisan jedan primarni <h1> naslov: "${h1Matches[0][1].replace(/<[^>]+>/g, '').trim()}"` });
  }

  if (h2Matches.length >= 2) {
    points += 8;
    results.passed.push({ code: 'GOOD_HEADING_STRUCTURE', message: `Odlična struktura podnaslova: ${h2Matches.length} H2 i ${h3Matches.length} H3 naslova.` });
  } else {
    points += 4;
    results.warnings.push({ code: 'FEW_H2_HEADINGS', message: 'Mali broj <h2> naslova. Strukturisanje sadržaja podnaslovima pomaže i korisnicima i botovima.' });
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
    results.passed.push({ code: 'CANONICAL_PRESENT', message: `Canonical URL pravilno postavljen: ${canonicalMatch[1]}` });
  } else {
    results.warnings.push({ code: 'MISSING_CANONICAL', message: 'Nije pronađen canonical link tag. Rizik od dupliranog sadržaja.' });
  }

  if (robotsMatch) {
    const robotsContent = robotsMatch[1].toLowerCase();
    if (robotsContent.includes('noindex')) {
      results.issues.push({ code: 'ROBOTS_NOINDEX', message: 'UPOZORENJE: Robots meta tag sadrži "noindex"! Pretraživači neće indeksirati stranicu.', priority: 'CRITICAL' });
    } else {
      points += 5;
      results.passed.push({ code: 'ROBOTS_INDEXABLE', message: `Robots meta direktiva je indeksibilna: ${robotsMatch[1]}` });
    }
  } else {
    points += 5;
    results.passed.push({ code: 'DEFAULT_ROBOTS', message: 'Robots meta tag nije eksplicitno postavljen (podrazumeva se index, follow).' });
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
    results.passed.push({ code: 'RICH_SOCIAL_META', message: 'Odlično konfigurisani OpenGraph i Twitter Card meta tagovi.' });
  } else {
    results.warnings.push({ code: 'INCOMPLETE_SOCIAL_META', message: `Društveni meta podaci su delimični (og:image: ${!!ogImage}, og:title: ${!!ogTitle}, twitter:card: ${!!twitterCard}).` });
  }

  // 6. Viewport & Semantic HTML5 (10 pts)
  const viewportMatch = html.match(/<meta[^>]*name=["']viewport["']/i);
  const hasSemanticTags = /<(header|main|nav|article|section|footer)\b/i.test(html);

  if (viewportMatch) {
    points += 5;
    results.passed.push({ code: 'MOBILE_VIEWPORT', message: 'Mobilni viewport tag je prisutan (Mobile-First indexing ready).' });
  } else {
    results.issues.push({ code: 'MISSING_VIEWPORT', message: 'Nedostaje viewport meta tag. Sajt nije optimizovan za mobilne uređaje.', priority: 'HIGH' });
  }

  if (hasSemanticTags) {
    points += 5;
    results.passed.push({ code: 'SEMANTIC_HTML5', message: 'Detektovani moderni semantički HTML5 elementi (<main>, <article>, <section>, itd.).' });
  } else {
    results.warnings.push({ code: 'NON_SEMANTIC_DOM', message: 'Dominiraju generički <div> elementi. Korišćenje <main>, <article> i <section> pomaže parserima.' });
  }

  // 7. Structured Data / JSON-LD Check (10 pts)
  const jsonLdMatches = [...html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  if (jsonLdMatches.length > 0) {
    points += 10;
    results.passed.push({ code: 'STRUCTURED_DATA_DETECTED', message: `Pronađeno ${jsonLdMatches.length} JSON-LD blokova strukturisanih podataka.` });
  } else {
    results.warnings.push({ code: 'NO_STRUCTURED_DATA', message: 'Nije detektovan JSON-LD schema markup. Preporučuje se dodavanje Organization, Article ili WebSite šeme.' });
  }

  // Final score calculation
  results.score = Math.min(100, Math.round(points));
  if (results.score >= 90) results.grade = 'A+';
  else if (results.score >= 80) results.grade = 'A';
  else if (results.score >= 70) results.grade = 'B';
  else if (results.score >= 50) results.grade = 'C';
  else results.grade = 'D / F';

  results.summary = `Organski SEO Score: ${results.score}/100 (Ocena ${results.grade}). Prošlo ${results.passed.length} provera, ${results.warnings.length} upozorenja, ${results.issues.length} kritičnih problema.`;

  return results;
}

module.exports = {
  analyzeOrganicSeo
};
