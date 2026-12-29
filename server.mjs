import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = dirname(fileURLToPath(import.meta.url));
const files = new Map([
  ['/', ['index.html', 'text/html; charset=utf-8']],
  ['/app.mjs', ['app.mjs', 'text/javascript; charset=utf-8']],
  ['/core.mjs', ['core.mjs', 'text/javascript; charset=utf-8']],
  ['/style.css', ['style.css', 'text/css; charset=utf-8']]
]);
const port = Number(process.env.PORT || 4173);
createServer(async (req, res) => {
  const entry = files.get((req.url || '').split('?')[0]);
  if (req.method !== 'GET' || !entry) {
    res.writeHead(404).end('Not found');
    return;
  }
  try {
    const body = await readFile(join(root, entry[0]));
    res.writeHead(200, { 'Content-Type': entry[1], 'X-Content-Type-Options': 'nosniff' }).end(body);
  } catch {
    res.writeHead(500).end('Unable to read file');
  }
}).listen(port, '127.0.0.1', () => console.log(`Focus Ledger: http://127.0.0.1:${port}`));
