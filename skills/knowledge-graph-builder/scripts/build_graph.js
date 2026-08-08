#!/usr/bin/env node
const { generateEntityGraphJsonLd } = require('../../../src/generators/jsonLdGenerator');

const brandName = process.argv[2] || 'Example Entity';
const url = process.argv[3] || 'https://example.com';

const jsonLd = generateEntityGraphJsonLd({ brandName, url });
console.log(JSON.stringify(jsonLd, null, 2));
