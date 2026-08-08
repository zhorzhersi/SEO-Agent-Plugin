/**
 * Audit History Tracker & Recursive Improvement Engine
 * Persists audit runs in .seo-audit-history.json and tracks performance deltas over time
 */

const fs = require('fs');
const path = require('path');

const HISTORY_FILE = path.join(process.cwd(), '.seo-audit-history.json');

function loadHistory() {
  if (!fs.existsSync(HISTORY_FILE)) {
    return { runs: [] };
  }
  try {
    const data = fs.readFileSync(HISTORY_FILE, 'utf8');
    return JSON.parse(data);
  } catch (err) {
    return { runs: [] };
  }
}

function saveHistory(history) {
  try {
    fs.writeFileSync(HISTORY_FILE, JSON.stringify(history, null, 2), 'utf8');
  } catch (err) {
    console.error('Failed to persist audit history:', err.message);
  }
}

function recordAuditSnapshot(snapshot) {
  const history = loadHistory();
  const previousRun = history.runs.length > 0 ? history.runs[history.runs.length - 1] : null;

  const newRun = {
    id: `run_${Date.now()}`,
    timestamp: new Date().toISOString(),
    brandName: snapshot.brandName || 'Brand',
    url: snapshot.url || 'https://example.com',
    seoScore: snapshot.seoScore || 0,
    seoGrade: snapshot.seoGrade || 'F',
    geoCitabilityScore: snapshot.geoCitabilityScore || 0,
    geoReadinessTier: snapshot.geoReadinessTier || 'LOW',
    passedCount: (snapshot.passed || []).length,
    warningsCount: (snapshot.warnings || []).length,
    issuesCount: (snapshot.issues || []).length,
    passedCodes: (snapshot.passed || []).map(p => p.code || p),
    issuesCodes: (snapshot.issues || []).map(i => i.code || i)
  };

  const delta = calculateDelta(previousRun, newRun);
  newRun.delta = delta;

  history.runs.push(newRun);
  saveHistory(history);

  return {
    currentRun: newRun,
    previousRun,
    delta,
    totalHistoryRuns: history.runs.length
  };
}

function calculateDelta(prev, curr) {
  if (!prev) {
    return {
      isInitialRun: true,
      seoDelta: 0,
      geoDelta: 0,
      resolvedIssues: [],
      newIssues: []
    };
  }

  const seoDelta = curr.seoScore - prev.seoScore;
  const geoDelta = curr.geoCitabilityScore - prev.geoCitabilityScore;

  // Find resolved issues: were in prev.issuesCodes, now in curr.passedCodes or gone
  const resolvedIssues = (prev.issuesCodes || []).filter(code => !(curr.issuesCodes || []).includes(code));
  // Find new issues: not in prev, appeared now
  const newIssues = (curr.issuesCodes || []).filter(code => !(prev.issuesCodes || []).includes(code));

  return {
    isInitialRun: false,
    seoDelta,
    geoDelta,
    resolvedIssues,
    newIssues
  };
}

module.exports = {
  HISTORY_FILE,
  loadHistory,
  recordAuditSnapshot,
  calculateDelta
};
