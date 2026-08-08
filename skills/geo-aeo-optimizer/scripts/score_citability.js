#!/usr/bin/env node
const fs = require('fs');
const { scoreGeoCitability } = require('../../../src/analyzers/geoAeoAnalyzer');

const text = process.argv.slice(2).join(' ');
if (!text) {
  console.log('Usage: node score_citability.js <"your text or article to evaluate">');
  process.exit(1);
}

const res = scoreGeoCitability(text);
console.log(JSON.stringify(res, null, 2));
