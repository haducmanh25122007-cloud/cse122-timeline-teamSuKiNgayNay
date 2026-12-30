// Máy chủ tĩnh cục bộ, không cần gói phụ thuộc.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const port = Number(process.env.PORT || 8080);
if (!Number.isInteger(port) || port < 1 || port > 65535) throw Error('Cổng không hợp lệ.');
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.md': 'text/plain; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8'
};
createServer(async (request, response) => {
  if (!['GET', 'HEAD'].includes(request.method)) {
    response.writeHead(405).end();
    return;
  }
  try {
    const name =
      decodeURIComponent(new URL(request.url, 'http://localhost').pathname).replace(/^\//, '') ||
      'index.html';
    const file = path.resolve(root, name);
    const relative = path.relative(root, file);
    const type = types[path.extname(file).toLowerCase()];
    if (relative.startsWith('..') || path.isAbsolute(relative) || !type) throw Error('404');
    const body = await readFile(file);
    response.writeHead(200, {
      'Content-Type': type,
      'Content-Length': body.length,
      'Cache-Control': 'no-store'
    });
    response.end(request.method === 'HEAD' ? undefined : body);
  } catch {
    response
      .writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' })
      .end('Không tìm thấy tệp.');
  }
}).listen({ host: '127.0.0.1', port, backlog: 512 }, () => {
  console.log('Sử Ký Số · http://127.0.0.1:' + port);
});
