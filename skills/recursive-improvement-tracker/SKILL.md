---
name: recursive-improvement-tracker
description: Monitors, persists, and compares SEO and GEO audit snapshots over time. Tracks score deltas, resolved issues, regression warnings, and guides continuous recursive improvements across development iterations.
---

# Recursive SEO & GEO Improvement Tracker Skill

This skill empowers AI agents to maintain a long-term memory of a project's search readiness, comparing previous audit iterations against current changes and celebrating resolved issues.

## 🎯 When to Activate
- When checking whether recent code or content edits improved the SEO / GEO scores.
- When reviewing historical score deltas (+15 points increase) stored in `.seo-audit-history.json`.
- When tracking regression warnings (e.g. accidental `noindex` or broken canonicals added during refactors).

## 📊 Persistent History Protocol
The engine stores historical snapshots in the workspace at `.seo-audit-history.json`:
```json
{
  "runs": [
    {
      "id": "run_1723123456",
      "timestamp": "2026-08-08T16:00:00Z",
      "seoScore": 75,
      "geoCitabilityScore": 60,
      "passedCodes": ["MOBILE_VIEWPORT", "OPTIMAL_TITLE"],
      "issuesCodes": ["MISSING_CANONICAL", "LOW_FACTUAL_DENSITY"],
      "delta": {
        "isInitialRun": true
      }
    },
    {
      "id": "run_1723123999",
      "timestamp": "2026-08-08T17:00:00Z",
      "seoScore": 92,
      "geoCitabilityScore": 88,
      "delta": {
        "seoDelta": 17,
        "geoDelta": 28,
        "resolvedIssues": ["MISSING_CANONICAL", "LOW_FACTUAL_DENSITY"]
      }
    }
  ]
}
```

## 🛠️ MCP Tool Reference
```json
{
  "name": "track_seo_history",
  "arguments": {}
}
```
