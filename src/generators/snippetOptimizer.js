/**
 * Zero-Click Snippet Optimizer Module
 * Formats content into high-probability answer blocks for Google AI Overviews, Featured Snippets, and Perplexity
 */

function optimizeZeroClickSnippets(input) {
  const topic = input.topic || 'Generative Engine Optimization (GEO)';
  const summary = input.summary || 'Proces optimizacije veb sadržaja za prikaz i citiranje u AI generisanim pretragama poput ChatGPT Search, Perplexity i Google AI Overviews.';
  const steps = input.steps || [
    'Sprovođenje analize činjenične gustine i ključnih entiteta',
    'Postavljanje direktnog odgovora od 45-55 reči u prvom pasusu',
    'Integracija JSON-LD strukturisanih podataka i schema.org relacija',
    'Konfiguracija robots.txt za nesmetan pristup AI scrapera (PerplexityBot, GPTBot)',
    'Objavljivanje standardizovanog llms.txt indeksa na domenu'
  ];
  const comparison = input.comparison || [
    { feature: 'Cilj', traditionalSeo: 'Pozicija 1-10 na Google SERP listi linkova', geoAeo: 'Biti direktno citiran kao izvor u AI odgovoru' },
    { feature: 'Format', traditionalSeo: 'Klasičan HTML tekst sa ključnim rečima', geoAeo: 'Strukturisane tabele, definicioni blokovi i JSON-LD' },
    { feature: 'Protokol', traditionalSeo: 'sitemap.xml i canonical linkovi', geoAeo: 'llms.txt, llms-full.txt i schema grafovi' },
    { feature: 'Korisnički klik', traditionalSeo: 'Posetilac klikne na plavi link', geoAeo: 'Zero-Click direktan odgovor sa brendiranim izvorom' }
  ];

  // 1. Direct Definition Snippet (Target: 40-58 words)
  const definitionSnippet = `**${topic}** ${summary.startsWith('je') ? summary : `je ${summary}`} Ovaj pristup omogućava veb sajtovima da obezbede maksimalnu vidljivost i autoritet unutar zero-click ekosistema i multimodalnih pretraga.`;

  // 2. Ordered Step-by-Step Snippet
  let stepSnippet = `### Kako funkcioniše ${topic} (Korak po korak):\n\n`;
  steps.forEach((st, i) => {
    stepSnippet += `${i + 1}. **${st.split(' ')[0]} ${st.split(' ')[1] || ''}**: ${st}\n`;
  });

  // 3. Comparison Table Snippet
  let tableSnippet = `### Poređenje: Tradicionalni SEO naspram GEO / Zero-Click\n\n`;
  tableSnippet += `| Dimenzija | Tradicionalni Organski SEO | GEO & Zero-Click Optimizacija |\n`;
  tableSnippet += `|:---|:---|:---|\n`;
  comparison.forEach(c => {
    tableSnippet += `| **${c.feature}** | ${c.traditionalSeo} | ${c.geoAeo} |\n`;
  });

  // 4. FAQ Snippet
  const faqSnippet = `### Često postavljana pitanja (FAQ):\n\n` +
    `**P: Koliko brzo se vide rezultati GEO optimizacije?**\n` +
    `O: Za razliku od klasičnog SEO-a koji može trajati mesecima, AI pretraživači (Perplexity, ChatGPT Search) mogu indeksirati i citirati ažurirani llms.txt i definicione blokove u roku od 24-72 sata.\n\n` +
    `**P: Da li GEO zamenjuje organski SEO?**\n` +
    `O: Ne, GEO nadograđuje organski SEO pružajući semantičku jasnoću i činjenični kredibilitet koji vrednuju i klasični algoritmi i LLM modeli.`;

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
