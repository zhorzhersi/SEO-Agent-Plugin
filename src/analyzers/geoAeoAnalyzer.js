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
    results.weaknesses.push('Sadržaj je prekratak za smislenu GEO/AEO analizu (manje od 20 reči).');
    results.citabilityScore = 10;
    return results;
  }

  let score = 0;

  // 1. Factual & Quantitative Density (Target: >= 3-5 facts/numbers per 100 words)
  const numbersAndStats = cleanText.match(/\b\d+(\.\d+)?%?|\b(202[0-9]|19[0-9]{2})\b|\b(milion|milijard[a-e]|USD|EUR|RSD|\$|€)\b/gi) || [];
  const factRatio = (numbersAndStats.length / (totalWords || 1)) * 100;
  results.metrics.factualDensity = parseFloat(factRatio.toFixed(2));

  if (factRatio >= 2.5) {
    score += 25;
    results.strengths.push(`Visoka činjenična gustina (${numbersAndStats.length} numeričkih/statističkih podataka). AI modeli preferiraju citiranje tvrdnji potkrepljenih brojkama.`);
  } else if (factRatio >= 1.0) {
    score += 15;
    results.strengths.push(`Umerena činjenična gustina (${numbersAndStats.length} podataka).`);
    results.actionableSuggestions.push('Dodajte još konkretnih merljivih podataka, procenata ili statistika kako biste povećali verovatnoću AI citiranja.');
  } else {
    score += 5;
    results.weaknesses.push('Niska činjenična gustina. Previše generalnog teksta bez egzaktnih podataka i brojeva.');
    results.actionableSuggestions.push('Obogatite tekst konkretnim brojkama, cenama, merilima ili referentnim godinama.');
  }

  // 2. Direct Answer Block Detection (First 60 words clarity)
  const first60Words = words.slice(0, 60).join(' ');
  const isDirectDefinition = /\b(je|su|predstavlja|omogućava|podrazumeva|is a|are|refers to|defined as)\b/i.test(first60Words);
  
  if (isDirectDefinition) {
    score += 20;
    results.metrics.directAnswerClarity = 90;
    results.strengths.push('Direktan definicioni početak (40-60 reči). Idealno za Google AI Overviews i Perplexity direktne odgovore.');
    results.aiSnippetsExtracted.push({
      type: 'DIRECT_ANSWER_DEFINITION',
      snippet: first60Words + '...'
    });
  } else {
    score += 8;
    results.metrics.directAnswerClarity = 40;
    results.weaknesses.push('Uvod ne pruža trenutnu, jasnu definiciju u prvih 50 reči.');
    results.actionableSuggestions.push('Formulišite prvu rečenicu kao direktan odgovor: "[Pojam] je [kategorija] koji [glavna funkcija/rešenje]..."');
  }

  // 3. Question-Answer Headings (AEO Readiness)
  const questionHeadings = (text.match(/<(h[1-6])[^>]*>([^<]*\?[^<]*)<\/\1>/gi) || [])
    .concat(text.match(/(?:^|\n)#{1,6}\s+([^\n]+\?)/gi) || [])
    .concat(text.match(/\b(kako|šta|gde|zašto|koliko|koji|koja|how|what|why|where|when|which)\b[^.\n]+\?/gi) || []);
  
  results.metrics.questionHeadingCount = questionHeadings.length;
  if (questionHeadings.length >= 3) {
    score += 20;
    results.strengths.push(`Odlična struktura sa ${questionHeadings.length} eksplicitnih pitanja (Q&A format). Podstiče AI Answer motore.`);
  } else if (questionHeadings.length >= 1) {
    score += 12;
    results.strengths.push(`Pronađeno ${questionHeadings.length} pitanja u sadržaju.`);
    results.actionableSuggestions.push('Preformulišite ključne podnaslove u direktna pitanja korisnika (npr. "Kako se konfiguriše X?" umesto "Konfiguracija X").');
  } else {
    results.weaknesses.push('Nema eksplicitnih pitanja u naslovima. AEO pretraživači teže mapiraju korisnički intent.');
    results.actionableSuggestions.push('Dodajte FAQ sekciju sa 3-5 najčešćih pitanja i konciznim odgovorima.');
  }

  // 4. Structured Data Formats (Tables, Lists, Bullets)
  const hasHtmlTable = /<table\b/i.test(text) || /\|.*\|.*\|/i.test(text);
  const hasLists = /<(ul|ol)\b/i.test(text) || /(?:^|\n)\s*[-*•\d+.]\s+/m.test(text);

  if (hasHtmlTable && hasLists) {
    score += 20;
    results.metrics.tableAndListPresence = 100;
    results.strengths.push('Prisutne su i tabele i strukturisane liste. LLM sintetizatori najčešće ekstrahuju tabele i korake.');
  } else if (hasLists || hasHtmlTable) {
    score += 12;
    results.metrics.tableAndListPresence = 60;
    results.strengths.push('Prisutne su strukturisane liste ili tabele.');
    if (!hasHtmlTable) results.actionableSuggestions.push('Dodajte tabelu za poređenje funkcija ili opcija radi veće šanse za tabelarni AI snippet.');
  } else {
    results.weaknesses.push('Sadržaj je u formi neprekidnog pasusa bez lista ili tabela.');
    results.actionableSuggestions.push('Razbijte duge pasuse u numerisane korake i liste sa ključnim tačkama.');
  }

  // 5. Entity & Acronym Clarity
  const acronymMatches = text.match(/\b[A-Z]{2,6}\b/g) || [];
  const uniqueAcronyms = [...new Set(acronymMatches)];
  results.metrics.acronymDefinitions = uniqueAcronyms.length;

  if (uniqueAcronyms.length > 0) {
    score += 15;
    results.strengths.push(`Jasno prepoznati entiteti i skraćenice (${uniqueAcronyms.slice(0, 5).join(', ')}).`);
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
