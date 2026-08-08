#!/usr/bin/env node
const { loadHistory } = require('../../../src/analyzers/historyTracker');

const history = loadHistory();
console.log(JSON.stringify(history, null, 2));
