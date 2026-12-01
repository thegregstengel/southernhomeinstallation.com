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
import { BASE, monogramPath } from './src/shared.mjs';
import { renderHome, renderInner, renderNotFound, renderThankYou, renderPrivacy } from './src/templates.mjs';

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

const htaccess = `Options -Indexes
DirectoryIndex index.html
ErrorDocument 404 /404.html

# Modern image and font MIME types
AddType image/avif .avif
AddType font/woff2 .woff2
AddType image/svg+xml .svg

RewriteEngine On

# Never rewrite SSL certificate validation requests
RewriteRule ^\\.well-known/ - [L]

# Canonical HTTPS apex domain
RewriteCond %{HTTPS} !=on [OR]
RewriteCond %{HTTP_HOST} ^www\\.southernhomeinstallation\\.com$ [NC]
RewriteRule ^(.*)$ ${biz.url}/$1 [R=301,L]

# 301 redirects from legacy PHP URLs
RewriteRule ^index\\.php$ / [R=301,L]
RewriteRule ^subzero-installation\\.php$ /refrigeration-installation/ [R=301,L]
RewriteRule ^wolf-installation\\.php$ /cooking-installation/ [R=301,L]
RewriteRule ^cove-installation\\.php$ /cleaning-installation/ [R=301,L]
RewriteRule ^tampa\\.php$ /service-areas/tampa/ [R=301,L]
RewriteRule ^st-petersburg\\.php$ /service-areas/st-petersburg/ [R=301,L]
RewriteRule ^about\\.php$ / [R=301,L]
RewriteRule ^portfolio\\.php$ /#work [R=301,NE,L]
RewriteRule ^contact\\.php$ /#contact [R=301,NE,L]

# Cache lifetimes
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType text/html "access plus 0 seconds"
  ExpiresByType text/css "access plus 7 days"
  ExpiresByType image/avif "access plus 1 year"
  ExpiresByType image/jpeg "access plus 30 days"
  ExpiresByType image/png "access plus 30 days"
  ExpiresByType image/svg+xml "access plus 30 days"
  ExpiresByType font/woff2 "access plus 1 year"
</IfModule>

<IfModule mod_headers.c>
  <FilesMatch "\\.(avif|woff2)$">
    Header set Cache-Control "public, max-age=31536000, immutable"
  </FilesMatch>
  <FilesMatch "\\.(jpg|png|svg)$">
    Header set Cache-Control "public, max-age=2592000"
  </FilesMatch>
  <FilesMatch "\\.css$">
    Header set Cache-Control "public, max-age=604800"
  </FilesMatch>
</IfModule>
`;

const quotePhp = `<?php
declare(strict_types=1);

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Location: /#contact', true, 302);
    exit;
}

// Honeypot field: silently accept bot submissions without sending mail.
if (trim((string)($_POST['company'] ?? '')) !== '') {
    header('Location: /thank-you/', true, 303);
    exit;
}

$slice = static function (string $value, int $max): string {
    return function_exists('mb_substr') ? mb_substr($value, 0, $max, 'UTF-8') : substr($value, 0, $max);
};

$cleanLine = static function (string $value, int $max) use ($slice): string {
    $value = str_replace(["\\r", "\\n", "\\0"], ' ', trim($value));
    return $slice($value, $max);
};

$name = $cleanLine((string)($_POST['name'] ?? ''), 120);
$phone = $cleanLine((string)($_POST['phone'] ?? ''), 40);
$email = $cleanLine((string)($_POST['email'] ?? ''), 180);
$appliance = $cleanLine((string)($_POST['appliance'] ?? 'General inquiry'), 80);
$message = $slice(trim((string)($_POST['message'] ?? '')), 4000);

$renderError = static function (int $status, string $title, string $detail): void {
    http_response_code($status);
    header('Content-Type: text/html; charset=utf-8');
    $safeTitle = htmlspecialchars($title, ENT_QUOTES, 'UTF-8');
    $safeDetail = htmlspecialchars($detail, ENT_QUOTES, 'UTF-8');
    echo <<<HTML
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{$safeTitle} | ${biz.name}</title>
<meta name="robots" content="noindex">
<link rel="icon" href="/assets/logo/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/style.css">
</head>
<body class="page-notfound">
<main id="main">
<section class="sec notfound"><div class="wrap">
<p class="eyebrow">Quote request</p>
<h1>{$safeTitle}</h1>
<p class="lede">{$safeDetail}</p>
<p class="actions"><a class="btn" href="/#contact">Return to form</a> <a class="btn btn-ghost" href="tel:${biz.tel}">Call ${biz.phone}</a></p>
</div></section>
</main>
</body>
</html>
HTML;
    exit;
};

if ($name === '' || $phone === '' || $email === '') {
    $renderError(400, 'Please complete the required fields', 'Name, phone number, and email address are required so we can reply with a quote.');
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $renderError(400, 'Please check your email address', 'The email address entered does not look valid. Return to the form to correct it, or call us directly.');
}

$to = '${biz.email}';
$subject = 'New Quote Request: ' . $appliance . ' (' . $name . ')';
$referer = $cleanLine((string)($_SERVER['HTTP_REFERER'] ?? ''), 250);

$bodyLines = [
    'New quote request from southernhomeinstallation.com:',
    '',
    'Name: ' . $name,
    'Phone: ' . $phone,
    'Email: ' . $email,
    'Appliance: ' . $appliance,
];
if ($referer !== '') {
    $bodyLines[] = 'Page: ' . $referer;
}
$bodyLines[] = '';
$bodyLines[] = 'Project details:';
$bodyLines[] = $message !== '' ? $message : '(none provided)';

$body = implode("\\r\\n", $bodyLines) . "\\r\\n";
$headers = [
    'From: ${biz.name} <${biz.email}>',
    'Reply-To: ' . $email,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
];

$sent = @mail($to, $subject, $body, implode("\\r\\n", $headers), '-f ${biz.email}');
if (!$sent) {
    $renderError(500, 'Unable to send your request', 'Please try again or call us directly at ${biz.phone} or email ${biz.email}.');
}

header('Location: /thank-you/', true, 303);
exit;
`;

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
writePage('/thank-you/', renderThankYou());
writePage('/privacy-policy/', renderPrivacy());
writeFileSync(join(dist, '404.html'), renderNotFound());

writeFileSync(
  join(dist, 'robots.txt'),
  `User-agent: *\nAllow: /\n\nSitemap: ${biz.url}/sitemap.xml\n`,
);

const sitemapPaths = [home.path, ...pages.map((p) => p.path), '/privacy-policy/'];
const urls = sitemapPaths.map((p) => `  <url><loc>${biz.url}${p}</loc></url>`).join('\n');
writeFileSync(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);

if (!BASE) {
  writeFileSync(join(dist, '.htaccess'), htaccess);
  writeFileSync(join(dist, 'quote.php'), quotePhp);
}

console.log(`Built ${pages.length + 3} pages, 404.html, robots.txt, and sitemap.xml in dist/${BASE ? '' : ' (with .htaccess and quote.php)'}`);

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
