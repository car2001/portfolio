import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../out', import.meta.url));
const types = { '.html':'text/html; charset=utf-8', '.js':'text/javascript', '.css':'text/css', '.xml':'application/xml', '.txt':'text/plain; charset=utf-8', '.pdf':'application/pdf', '.png':'image/png', '.svg':'image/svg+xml', '.woff2':'font/woff2', '.woff':'font/woff' };
const port = Number(process.env.PORT ?? 4173);

http.createServer(async (request, response) => {
  if (!['GET','HEAD'].includes(request.method)) {
    response.writeHead(405, { Allow: 'GET, HEAD' }).end();
    return;
  }
  try {
    const pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    if (pathname === '/') {
      response.writeHead(302, {Location:'/es/'}).end();
      return;
    }
    const candidate = resolve(root, '.' + pathname + (pathname.endsWith('/') ? 'index.html' : ''));
    if (!candidate.startsWith(root + sep)) {
      response.writeHead(400).end();
      return;
    }
    let path = candidate;
    let status = 200;
    let data = await readFile(path).catch(() => undefined);
    if (!data && !extname(candidate)) {
      data = await readFile(resolve(candidate,'index.html')).catch(() => undefined);
      if (data) {
        response.writeHead(308, {Location: pathname + '/'}).end();
        return;
      }
    }
    if (!data) {
      status = 404;
      path = resolve(root,'404.html');
      data = await readFile(path);
    }
    response.writeHead(status, {'Content-Type': types[extname(path)] ?? 'application/octet-stream', 'X-Content-Type-Options':'nosniff'});
    response.end(request.method === 'HEAD' ? undefined : data);
  } catch {
    response.writeHead(500).end('Preview is unavailable. Run npm run build first.');
  }
}).listen(port,'127.0.0.1', () => console.log('http://localhost:' + port + '/'));