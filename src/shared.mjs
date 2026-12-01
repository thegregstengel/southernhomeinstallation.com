// Shared HTML helpers: escaping, responsive images, inline logos, document
// head with SEO metadata, and JSON-LD structured data.

import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { biz, photos, cities, pages } from './content.mjs';

const CSS_VERSION = createHash('sha256')
  .update(readFileSync(new URL('./style.css', import.meta.url)))
  .digest('hex')
  .slice(0, 8);

// Set NOINDEX=1 for staging builds that should stay out of search results.
export const NOINDEX = process.env.NOINDEX === '1';

// Optional URL prefix when hosting under a subpath (such as GitHub Pages).
export const BASE = (process.env.BASE_PATH || '').replace(/\/+$/, '');
export const urlPath = (path) => `${BASE}${path}`;
export const A = `${BASE}/assets`;

const THEME_COLOR = '#0d0d0c';
const PRELOAD_FONTS = ['bodoni-normal-400-700.woff2', 'dmsans-normal-300-700.woff2'];

const pagePaths = Object.fromEntries(pages.map((p) => [p.slug, p.path]));

export const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Keeps "Sub-Zero" and "St. Petersburg" on one line in headings. Use on text that is already escaped.
export const nb = (html) =>
  html
    .replaceAll('Sub-Zero', '<span class="nb">Sub-Zero</span>')
    .replaceAll('St. Petersburg', '<span class="nb">St. Petersburg</span>');

export function href(slug) {
  if (slug === 'index') return urlPath('/');
  const path = pagePaths[slug];
  if (!path) throw new Error(`Unknown page slug: ${slug}`);
  return urlPath(path);
}

const srcset = (slug) => [480, 800, 1200].map((w) => `${A}/img/${slug}-${w}.avif ${w}w`).join(', ');

// Responsive AVIF with a JPEG fallback. Explicit dimensions prevent layout shift.
//   load: 'lazy' (default), 'eager' (in the first viewport), or 'high' (the hero)
export function pic(slug, { sizes = '(min-width: 900px) 33vw, 100vw', load = 'lazy', alt } = {}) {
  const p = photos[slug];
  if (!p) throw new Error(`Unknown photo: ${slug}`);
  const loading = { lazy: ' loading="lazy" decoding="async"', eager: '', high: ' fetchpriority="high"' }[load];
  return `<picture><source type="image/avif" srcset="${srcset(slug)}" sizes="${sizes}"><img src="${A}/img/${slug}-800.jpg" alt="${esc(alt ?? p.alt)}" width="1200" height="1600"${loading}></picture>`;
}

const svgCache = {};
const svg = (name) => (svgCache[name] ??= readFileSync(new URL(`../public/logo/${name}.svg`, import.meta.url), 'utf8').trim());

// Inline SVG logo that takes its color from CSS. Names: monogram, wordmark.
// Pass decorative: true when the business name already appears next to it as text.
export function logo(name, { cls = '', decorative = false } = {}) {
  const a11y = decorative ? 'aria-hidden="true"' : `role="img" aria-label="${esc(biz.name)}"`;
  return svg(name).replace('<svg ', `<svg class="${cls}" ${a11y} `);
}

// The full logo: monogram above the script wordmark, in the proportions of the
// original artwork. The two parts are separate so that CSS can size them.
export function lockup({ cls = '', decorative = false } = {}) {
  const a11y = decorative ? 'aria-hidden="true"' : `role="img" aria-label="${esc(biz.name)}"`;
  return `<span class="lockup${cls ? ' ' + cls : ''}" ${a11y}>${logo('monogram', { cls: 'lockup-mark', decorative: true })}${logo('wordmark', { cls: 'lockup-word', decorative: true })}</span>`;
}

export const monogramPath = () => svg('monogram').match(/ d="([^"]+)"/)[1];

const abs = (path) => biz.url + path;

// Format E.164 US number (+17277778888) as +1-727-777-8888 for Schema.org.
const schemaTel = (tel) => tel.replace(/^\+1(\d{3})(\d{3})(\d{4})$/, '+1-$1-$2-$3');

const statewideAreas = [
  ...cities.map((c) => ({ '@type': 'City', name: `${c.name}, FL` })),
  { '@type': 'City', name: 'Sarasota, FL' },
  { '@type': 'State', name: 'Florida' },
];

function structuredData(page) {
  const business = {
    '@type': 'HomeAndConstructionBusiness',
    '@id': abs('/#business'),
    name: biz.name,
    url: abs('/'),
    telephone: schemaTel(biz.tel),
    email: biz.email,
    image: abs('/assets/img/og.jpg'),
    logo: abs('/assets/logo/apple-touch-icon.png'),
    description: 'Sub-Zero, Wolf & Cove Certified and JennAir Certified appliance installation. Experienced in the professional installation of all major appliance brands across Tampa Bay and Florida.',
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      addressLocality: biz.city,
      addressRegion: biz.region,
      postalCode: biz.zip,
      addressCountry: 'US',
    },
    geo: { '@type': 'GeoCoordinates', latitude: biz.geo.lat, longitude: biz.geo.lng },
    areaServed: statewideAreas,
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '08:00',
        closes: '18:00',
      },
    ],
    knowsAbout: [
      'Sub-Zero refrigerator installation',
      'Wolf range installation',
      'Cove dishwasher installation',
      'JennAir appliance installation',
      'Major appliance installation',
    ],
  };

  const graph = [business];

  if (page.kind === 'category' || page.kind === 'city') {
    const crumbs = [{ name: 'Home', path: '/' }];
    if (page.kind === 'city') crumbs.push({ name: 'Service areas', path: '/#areas' });
    crumbs.push({ name: page.nav, path: page.path });
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: abs(c.path) })),
    });

    const service = {
      '@type': 'Service',
      '@id': abs(page.path + '#service'),
      name: page.kind === 'category' ? `${page.category} installation` : `Appliance installation in ${page.city}`,
      serviceType: 'Appliance installation',
      url: abs(page.path),
      provider: { '@id': abs('/#business') },
      areaServed:
        page.kind === 'city'
          ? { '@type': 'City', name: `${page.city}, FL` }
          : statewideAreas,
    };
    if (page.brands?.length) {
      service.brand = page.brands.map((name) => ({ '@type': 'Brand', name }));
    }
    graph.push(service);
  }

  if (page.faq?.length) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: page.faq.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    });
  }

  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
}

// The complete <head>, through the opening <body> tag.
//   heroSizes: the sizes attribute of the hero image, so the preload matches it
export function head({ page, heroSizes, noindex = NOINDEX }) {
  const tags = [
    '<meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width, initial-scale=1">',
    `<title>${esc(page.title)}</title>`,
    `<meta name="description" content="${esc(page.description)}">`,
    page.path ? `<link rel="canonical" href="${abs(page.path)}">` : '',
    noindex ? '<meta name="robots" content="noindex">' : '',
    '<meta property="og:type" content="website">',
    `<meta property="og:site_name" content="${esc(biz.name)}">`,
    '<meta property="og:locale" content="en_US">',
    `<meta property="og:title" content="${esc(page.title)}">`,
    `<meta property="og:description" content="${esc(page.description)}">`,
    page.path ? `<meta property="og:url" content="${abs(page.path)}">` : '',
    `<meta property="og:image" content="${abs('/assets/img/og.jpg')}">`,
    '<meta name="twitter:card" content="summary_large_image">',
    `<meta name="theme-color" content="${THEME_COLOR}">`,
    `<link rel="icon" href="${A}/logo/favicon.svg" type="image/svg+xml">`,
    `<link rel="apple-touch-icon" href="${A}/logo/apple-touch-icon.png">`,
    ...PRELOAD_FONTS.map((f) => `<link rel="preload" href="${A}/fonts/${f}" as="font" type="font/woff2" crossorigin>`),
    page.hero && heroSizes
      ? `<link rel="preload" as="image" type="image/avif" imagesrcset="${srcset(page.hero)}" imagesizes="${heroSizes}" fetchpriority="high">`
      : '',
    `<link rel="stylesheet" href="${urlPath('/style.css')}?v=${CSS_VERSION}">`,
    `<script type="application/ld+json">${structuredData(page)}</script>`,
  ].filter(Boolean);

  return `<!doctype html>
<html lang="en">
<head>
${tags.join('\n')}
</head>
<body class="page-${page.kind}">
<a class="skip" href="#main">Skip to content</a>`;
}

// Contact form markup.
// Production root builds post to /quote.php on Namecheap; subpath previews
// (such as GitHub Pages) fall back to mailto: so no server is required.
export function contactForm({ button = 'Send request' } = {}) {
  const formAttrs = BASE
    ? `action="mailto:${biz.email}" method="post" enctype="text/plain"`
    : `action="/quote.php" method="post"`;
  return `<form class="form" ${formAttrs}>
<div class="hp" aria-hidden="true"><label for="f-company">Company</label><input id="f-company" name="company" type="text" tabindex="-1" autocomplete="off"></div>
<div class="field"><label for="f-name">Name</label><input id="f-name" name="name" type="text" autocomplete="name" required></div>
<div class="field"><label for="f-phone">Phone</label><input id="f-phone" name="phone" type="tel" autocomplete="tel" inputmode="tel" required></div>
<div class="field"><label for="f-email">Email</label><input id="f-email" name="email" type="email" autocomplete="email" required></div>
<div class="field"><label for="f-service">Appliance</label><select id="f-service" name="appliance">
<option>Refrigeration</option>
<option>Cooking</option>
<option>Cleaning (dishwasher / laundry)</option>
<option>Multiple appliances</option>
<option>Other</option>
</select></div>
<div class="field field-wide"><label for="f-message">Project details</label><textarea id="f-message" name="message" rows="4"></textarea></div>
<button class="btn" type="submit">${esc(button)}</button>
</form>`;
}

export const foot = () => `</body>\n</html>\n`;
