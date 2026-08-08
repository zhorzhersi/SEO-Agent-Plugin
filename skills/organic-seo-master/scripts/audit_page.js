#!/usr/bin/env node
const fs = require('fs');
const { analyzeOrganicSeo } = require('../../../src/analyzers/seoAnalyzer');

const file = process.argv[2];
if (!file || !fs.existsSync(file)) {
  console.log('Usage: node audit_page.js <path-to-html-file>');
  process.exit(1);
}

const html = fs.readFileSync(file, 'utf8');
const report = analyzeOrganicSeo(html);
console.log(JSON.stringify(report, null, 2));
