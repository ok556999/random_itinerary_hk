import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { onRequestPost, onRequestOptions } from './functions/api/generate.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.join(__dirname, 'public');
const PORT = Number(process.env.PORT || 8788);

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
};

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url || '/', `http://localhost:${PORT}`);

    if (url.pathname === '/api/generate') {
      if (req.method === 'OPTIONS') {
        const cfRes = await onRequestOptions();
        res.writeHead(cfRes.status, Object.fromEntries(cfRes.headers.entries()));
        res.end();
        return;
      }

      if (req.method === 'POST') {
        const chunks = [];
        for await (const chunk of req) chunks.push(chunk);
        const bodyText = Buffer.concat(chunks).toString('utf8');

        const webRequest = new Request(url.toString(), {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: bodyText,
        });

        const cfRes = await onRequestPost({
          request: webRequest,
          env: {
            CF_ACCOUNT_ID: process.env.CF_ACCOUNT_ID || '',
            CF_API_TOKEN: process.env.CF_API_TOKEN || '',
          },
        });

        const text = await cfRes.text();
        res.writeHead(cfRes.status, Object.fromEntries(cfRes.headers.entries()));
        res.end(text);
        return;
      }
    }

    let reqPath = url.pathname === '/' ? '/index.html' : url.pathname;
    const safePath = path.normalize(reqPath).replace(/^(\.\.[/\\])+/, '');
    const filePath = path.join(PUBLIC_DIR, safePath);

    if (!filePath.startsWith(PUBLIC_DIR)) {
      res.writeHead(403);
      res.end('Forbidden');
      return;
    }

    const content = await fs.readFile(filePath);
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
    res.end(content);
  } catch (err) {
    if (err && err.code === 'ENOENT') {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not Found');
    } else {
      console.error(err);
      res.writeHead(500, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ error: '伺服器內部錯誤' }));
    }
  }
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`隨機行程 本機預覽伺服器運行中: http://localhost:${PORT}`);
});
