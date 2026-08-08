/**
 * GEO & AEO Citability Analyzer Module
 * Evaluates content readiness for AI Search Engines (Perplexity, ChatGPT Search, Google AI Overviews, Gemini, Claude)
 */

function scoreGeoCitability(content) {
  const text = typeof content === 'string' ? content : (content.text || content.html || '');
  const cleanText = text.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  const words = cleanText.split(/\s+/).filter(w => w.length > 0);
  const totalWords = words.length;

  const results = {
    totalWords,
    citabilityScore: 0,
    readinessTier: 'LOW',
    metrics: {
      factualDensity: 0,
      directAnswerClarity: 0,
      questionHeadingCount: 0,
      tableAndListPresence: 0,
      entityTriplesFound: 0,
      acronymDefinitions: 0
    },
    strengths: [],
    weaknesses: [],
    actionableSuggestions: [],
    aiSnippetsExtracted: []
  };

  if (totalWords < 20) {
    results.weaknesses.push('Content is too brief for a conclusive GEO/AEO evaluation (under 20 words).');
    results.citabilityScore = 10;
    return results;
  }

  let score = 0;

  // 1. Factual & Quantitative Density (Target: >= 3-5 facts/numbers per 100 words)
  const numbersAndStats = cleanText.match(/\b\d+(\.\d+)?%?|\b(202[0-9]|19[0-9]{2})\b|\b(million|billion|USD|EUR|\$|€|percent)\b/gi) || [];
  const factRatio = (numbersAndStats.length / (totalWords || 1)) * 100;
  results.metrics.factualDensity = parseFloat(factRatio.toFixed(2));

  if (factRatio >= 2.5) {
    score += 25;
    results.strengths.push(`High factual & quantitative density (${numbersAndStats.length} numerical/statistical data points). LLM models heavily favor verifiable figures for citations.`);
  } else if (factRatio >= 1.0) {
    score += 15;
    results.strengths.push(`Moderate factual density (${numbersAndStats.length} verified metrics).`);
    results.actionableSuggestions.push('Incorporate more quantitative benchmarks, percentages, or metrics to increase LLM citation probability.');
  } else {
    score += 5;
    results.weaknesses.push('Low factual density. Too much abstract prose without verifiable numbers, metrics, or concrete data.');
    results.actionableSuggestions.push('Enrich your content with exact statistics, pricing benchmarks, or reference years.');
  }

  // 2. Direct Answer Block Detection (First 60 words clarity)
  const first60Words = words.slice(0, 60).join(' ');
  const isDirectDefinition = /\b(is a|are|refers to|defined as|provides|enables|is designed to)\b/i.test(first60Words);
  
  if (isDirectDefinition) {
    score += 20;
    results.metrics.directAnswerClarity = 90;
    results.strengths.push('Clean direct definition lead (40-60 words). Ideal for Google AI Overviews and Perplexity direct answer extraction.');
    results.aiSnippetsExtracted.push({
      type: 'DIRECT_ANSWER_DEFINITION',
      snippet: first60Words + '...'
    });
  } else {
    score += 8;
    results.metrics.directAnswerClarity = 40;
    results.weaknesses.push('Introduction does not provide an immediate, clear definition in the opening 50 words.');
    results.actionableSuggestions.push('Format your opening sentence as an explicit direct answer: "[Concept] is a [category] that [primary capability]..."');
  }

  // 3. Question-Answer Headings (AEO Readiness)
  const questionHeadings = (text.match(/<(h[1-6])[^>]*>([^<]*\?[^<]*)<\/\1>/gi) || [])
    .concat(text.match(/(?:^|\n)#{1,6}\s+([^\n]+\?)/gi) || [])
    .concat(text.match(/\b(how|what|why|where|when|which|how much)\b[^.\n]+\?/gi) || []);
  
  results.metrics.questionHeadingCount = questionHeadings.length;
  if (questionHeadings.length >= 3) {
    score += 20;
    results.strengths.push(`Excellent structure with ${questionHeadings.length} explicit natural language questions (Q&A format). Directly triggers conversational AI answer engines.`);
  } else if (questionHeadings.length >= 1) {
    score += 12;
    results.strengths.push(`Detected ${questionHeadings.length} question(s) in content headings.`);
    results.actionableSuggestions.push('Rephrase key subheadings as natural user questions (e.g. "How does X work?" instead of "Configuration of X").');
  } else {
    results.weaknesses.push('No explicit question-based headings detected. AEO search engines struggle to map conversational user intent.');
    results.actionableSuggestions.push('Add an FAQ section with 3-5 high-intent questions and concise direct answers.');
  }

  // 4. Structured Data Formats (Tables, Lists, Bullets)
  const hasHtmlTable = /<table\b/i.test(text) || /\|.*\|.*\|/i.test(text);
  const hasLists = /<(ul|ol)\b/i.test(text) || /(?:^|\n)\s*[-*•\d+.]\s+/m.test(text);

  if (hasHtmlTable && hasLists) {
    score += 20;
    results.metrics.tableAndListPresence = 100;
    results.strengths.push('Both structured tables and step-by-step lists detected. LLM synthesis pipelines preferentially cite tabular comparison matrices.');
  } else if (hasLists || hasHtmlTable) {
    score += 12;
    results.metrics.tableAndListPresence = 60;
    results.strengths.push('Structured lists or tables detected.');
    if (!hasHtmlTable) results.actionableSuggestions.push('Add a markdown or HTML comparison table to capture high-value featured comparison snippets.');
  } else {
    results.weaknesses.push('Content is written as uninterrupted prose without bullet points or tables.');
    results.actionableSuggestions.push('Break long paragraphs into numbered procedural steps and comparison bullet points.');
  }

  // 5. Entity & Acronym Clarity
  const acronymMatches = text.match(/\b[A-Z]{2,6}\b/g) || [];
  const uniqueAcronyms = [...new Set(acronymMatches)];
  results.metrics.acronymDefinitions = uniqueAcronyms.length;

  if (uniqueAcronyms.length > 0) {
    score += 15;
    results.strengths.push(`Clear authority entities and acronyms identified (${uniqueAcronyms.slice(0, 5).join(', ')}).`);
  } else {
    score += 5;
  }

  results.citabilityScore = Math.min(100, Math.round(score));
  if (results.citabilityScore >= 85) results.readinessTier = 'ELITE_CITABILITY (Top 5% for Perplexity & ChatGPT Search)';
  else if (results.citabilityScore >= 70) results.readinessTier = 'HIGH_CITABILITY (High Probability of AI Citations)';
  else if (results.citabilityScore >= 50) results.readinessTier = 'MODERATE (Requires Structure & Fact Enhancement)';
  else results.readinessTier = 'POOR (Low AI Extraction Likelihood)';

  return results;
}

module.exports = {
  scoreGeoCitability
};
