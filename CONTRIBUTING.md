# Contributing to SEO Agent Plugin

Thank you for your interest in contributing to **SEO Agent Plugin**! This is an open-source, community-driven project built on the newly released [Agent Plugins Specification (v1.0.0)](https://agent-plugins.org/specification) and the [Model Context Protocol (MCP)](https://modelcontextprotocol.io).

We welcome all contributions: new skills, analyzers, MCP tools, bug fixes, documentation improvements, and translations!

---

## 🌟 Ways to Contribute

1. **Add New Agent Skills (`skills/`)**:
   - Create new subdirectories in `skills/` following the [Agent Skills standard](https://agentskills.io).
   - Provide a clear `SKILL.md` with YAML frontmatter, execution workflows, and reference materials.

2. **Expand MCP Tools (`src/` & `mcp.json`)**:
   - Add high-impact tools for Core Web Vitals, SERP scraping, multilingual AEO, entity disambiguation, etc.
   - Register them in `src/server.js` and add tests in `test/run-tests.js`.

3. **Improve Algorithmic Scoring**:
   - Refine the GEO Citability Score in `src/analyzers/geoAeoAnalyzer.js`.
   - Update crawler directives in `src/analyzers/crawlerAuditor.js` as new AI scrapers emerge.

4. **Enhance the Interactive Terminal CLI**:
   - Expand `bin/cli.js` with new terminal visualizers, interactive report exporters, and localized outputs.

---

## 🛠️ Development Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/zhorzhersi/SEO-Agent-Plugin.git
   cd SEO-Agent-Plugin
   ```

2. **Run the test suite:**
   ```bash
   npm test
   ```

3. **Test the CLI interactively:**
   ```bash
   npm start
   ```

4. **Launch the Web Showcase:**
   ```bash
   npm run dashboard
   ```

---

## 📋 Pull Request (PR) Workflow

1. Fork the repo and create a new branch: `git checkout -b feature/amazing-skill`.
2. Make your changes and ensure all tests pass: `npm test`.
3. Add a unit test in `test/run-tests.js` if adding new MCP tools or analyzer logic.
4. Update `CHANGELOG.md` with your contribution.
5. Push to your branch and submit a Pull Request!

---

## 📜 Code of Conduct
Please review and adhere to our [Code of Conduct](./CODE_OF_CONDUCT.md) in all community interactions.
