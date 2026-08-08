#!/usr/bin/env node
/**
 * Lightweight Zero-Dependency Local HTTP Server for SEO Agent Plugin Showcase Dashboard
 */
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3456;
const DASHBOARD_DIR = path.join(__dirname, '..', 'web-dashboard');
const ROOT_DIR = path.join(__dirname, '..');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml'
};

const server = http.createServer((req, res) => {
  let reqPath = req.url.split('?')[0];
  if (reqPath === '/' || reqPath === '') reqPath = '/index.html';

  let filePath;
  if (reqPath.startsWith('/plugin.json') || reqPath.startsWith('/mcp.json')) {
    filePath = path.join(ROOT_DIR, reqPath);
  } else {
    filePath = path.join(DASHBOARD_DIR, reqPath);
  }

  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'text/plain';

  fs.readFile(filePath, (err, content) => {
    if (err) {
      if (err.code === 'ENOENT') {
        res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end('<h1>404 Not Found</h1>');
      } else {
        res.writeHead(500);
        res.end(`Server Error: ${err.code}`);
      }
    } else {
      res.writeHead(200, { 'Content-Type': contentType });
      res.end(content);
    }
  });
});

server.listen(PORT, () => {
  console.log(`\n\x1b[36m========================================================\x1b[0m`);
  console.log(`\x1b[1m\x1b[32m🚀 SEO Agent Plugin Showcase Dashboard pokrenut!\x1b[0m`);
  console.log(`\x1b[36mOtvorite u pretraživaču: \x1b[4m\x1b[33mhttp://localhost:${PORT}\x1b[0m`);
  console.log(`\x1b[36m========================================================\x1b[0m\n`);
});
