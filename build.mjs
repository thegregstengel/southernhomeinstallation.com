// Builds the Southern Home Installation static site into dist/.
//
//   node build.mjs           build once
//   node build.mjs --serve   build, then serve dist/ at http://127.0.0.1:4173
//
// Environment variables:
//   NOINDEX=1      add a noindex meta tag (for staging previews)
//   BASE_PATH=/sub prefix root-relative links for subpath hosting (e.g. GitHub Pages)
//   PORT=8080      serve on a different port
//   HOST=0.0.0.0   serve to other devices on your network, such as a phone
//
// No dependencies. Requires Node 20 or later.

import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { biz, home, pages } from './src/content.mjs';
import { monogramPath } from './src/shared.mjs';
import { renderHome, renderInner, renderNotFound } from './src/templates.mjs';

const root = fileURLToPath(new URL('.', import.meta.url));
const dist = join(root, 'dist');

// Small, safe CSS minifier: removes comments and collapses whitespace.
const minify = (css) =>
  css
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\s+/g, ' ')
    .replace(/\s*([{};,])\s*/g, '$1')
    .replace(/;}/g, '}')
    .trim();

const writePage = (pagePath, html) => {
  const dir = join(dist, pagePath.replace(/^\/|\/$/g, ''));
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), html);
};

rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });
cpSync(join(root, 'public'), join(dist, 'assets'), { recursive: true });

// Favicon: brass monogram on a dark showroom tile.
writeFileSync(
  join(dist, 'assets/logo/favicon.svg'),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="#0d0d0c"/><path transform="translate(14.2 14) scale(.02264)" fill="#c9aa71" fill-rule="evenodd" d="${monogramPath()}"/></svg>\n`,
);

writeFileSync(join(dist, 'style.css'), minify(readFileSync(join(root, 'src/style.css'), 'utf8')));

writePage(home.path, renderHome(home));
for (const page of pages) {
  writePage(page.path, renderInner(page));
}
writeFileSync(join(dist, '404.html'), renderNotFound());

writeFileSync(
  join(dist, 'robots.txt'),
  `User-agent: *\nAllow: /\n\nSitemap: ${biz.url}/sitemap.xml\n`,
);

const urls = [home, ...pages].map((p) => `  <url><loc>${biz.url}${p.path}</loc></url>`).join('\n');
writeFileSync(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);

console.log(`Built ${pages.length + 1} pages, 404.html, robots.txt, and sitemap.xml in dist/`);

if (process.argv.includes('--serve')) {
  const types = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.txt': 'text/plain; charset=utf-8',
    '.xml': 'application/xml; charset=utf-8',
    '.svg': 'image/svg+xml',
    '.avif': 'image/avif',
    '.jpg': 'image/jpeg',
    '.png': 'image/png',
    '.woff2': 'font/woff2',
  };
  const port = Number(process.env.PORT) || 4173;
  const host = process.env.HOST || '127.0.0.1';
  const distPrefix = dist.endsWith(sep) ? dist : dist + sep;
  const notFoundHtml = readFileSync(join(dist, '404.html'));

  createServer((req, res) => {
    const url = new URL(req.url, 'http://x');
    let pathname;
    try {
      pathname = decodeURIComponent(url.pathname);
    } catch {
      res.writeHead(400, { 'content-type': 'text/plain; charset=utf-8' }).end('Bad request');
      return;
    }
    let file = join(dist, normalize(pathname));
    if (file !== dist && !file.startsWith(distPrefix)) {
      res.writeHead(403, { 'content-type': 'text/plain; charset=utf-8' }).end('Forbidden');
      return;
    }
    if (existsSync(file) && statSync(file).isDirectory()) {
      if (!url.pathname.endsWith('/')) {
        res.writeHead(301, { location: `${url.pathname}/` }).end();
        return;
      }
      file = join(file, 'index.html');
    }
    if (!existsSync(file)) {
      res.writeHead(404, { 'content-type': 'text/html; charset=utf-8' }).end(notFoundHtml);
      return;
    }
    res.writeHead(200, { 'content-type': types[extname(file)] || 'application/octet-stream' });
    res.end(readFileSync(file));
  }).listen(port, host, () => console.log(`Preview at http://${host}:${port}`));
}
