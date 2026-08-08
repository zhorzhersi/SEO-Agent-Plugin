#!/usr/bin/env node
const { generateLlmsTxt } = require('../../../src/generators/llmsTxtGenerator');

const name = process.argv[2] || 'Example Project';
const summary = process.argv[3] || 'High performance documentation for AI engines.';
const baseUrl = process.argv[4] || 'https://example.com';

const output = generateLlmsTxt({ name, summary, baseUrl });
console.log(output);
