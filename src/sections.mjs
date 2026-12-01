// Reusable semantic page sections.

import { biz, photos, cities, pages, travelNote } from './content.mjs';
import { esc, nb, href, pic, urlPath } from './shared.mjs';

export const telLink = (cls = '') => `<a${cls ? ` class="${cls}"` : ''} href="tel:${biz.tel}">${biz.phone}</a>`;

export function sectionHead({ eyebrow, title, text }) {
  return `<header class="sec-head">
${eyebrow ? `<p class="eyebrow">${esc(eyebrow)}</p>` : ''}
<h2>${nb(esc(title))}</h2>
${text ? `<p class="sec-text">${esc(text)}</p>` : ''}
</header>`;
}

export function breadcrumb(page) {
  const middle = page.kind === 'city' ? `<li><a href="${urlPath('/#areas')}">Service areas</a></li>` : '';
  return `<nav class="crumbs wrap" aria-label="Breadcrumb"><ol>
<li><a href="${urlPath('/')}">Home</a></li>${middle}
<li aria-current="page">${esc(page.nav)}</li>
</ol></nav>`;
}

export function intro(page) {
  return `<section class="sec intro"><div class="wrap intro-grid">
<div class="intro-head">
<p class="eyebrow">${page.kind === 'city' ? 'Local expertise' : 'Our approach'}</p>
<h2>${nb(esc(page.intro.heading))}</h2>
</div>
<div class="intro-text">
${page.intro.paras.map((p) => `<p>${esc(p)}</p>`).join('\n')}
</div>
</div></section>`;
}

export function cards(page) {
  const cardLink = (c) => {
    if (!c.href) return '';
    if (c.href.startsWith('#')) return `<a class="card-go" href="${c.href}">Request a quote</a>`;
    return `<a class="card-go" href="${href(c.href)}">Explore ${esc(c.title.toLowerCase())}</a>`;
  };
  const item = (c) => `<li class="card">
<h3>${esc(c.title)}</h3>
<p>${esc(c.text)}</p>
<ul class="ticks">${c.list.map((l) => `<li>${esc(l)}</li>`).join('')}</ul>
${cardLink(c)}
</li>`;
  const note = page.cards.note ? `<p class="cards-note">${esc(page.cards.note)}</p>` : '';
  return `<section class="sec cards"><div class="wrap">
${sectionHead({ eyebrow: page.kind === 'category' ? 'What we install' : 'Services', title: page.cards.heading })}
<ul class="card-grid">
${page.cards.items.map(item).join('\n')}
</ul>
${note}
</div></section>`;
}

export function notes(page) {
  if (!page.notes) return '';
  return `<section class="sec notes"><div class="wrap">
${sectionHead({ eyebrow: 'Local knowledge', title: page.notes.heading })}
<div class="note-grid">
${page.notes.items.map((n) => `<div class="note"><h3>${esc(n.title)}</h3><p>${esc(n.text)}</p></div>`).join('\n')}
</div>
<div class="hoods-band">
<p class="eyebrow">Neighborhoods we serve in ${nb(esc(page.city))}</p>
<ul class="hood-flow">
${page.neighborhoods.map((n) => `<li>${esc(n)}</li>`).join('\n')}
</ul>
</div>
</div></section>`;
}

export function steps({ heading, steps: list, eyebrow = 'Process' }) {
  return `<section class="sec process"><div class="wrap process-grid">
${sectionHead({ eyebrow, title: heading })}
<ol class="steps">
${list.map((s) => `<li><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></li>`).join('\n')}
</ol>
</div></section>`;
}

export function shots(slugs, { heading = 'Recent installations', eyebrow = 'Our work', sizes = '(min-width: 900px) 25vw, 50vw', id } = {}) {
  const gridCls = !id && (slugs.length === 3 || slugs.length === 6) ? 'shot-grid shot-grid-3' : 'shot-grid';
  return `<section class="sec shots"${id ? ` id="${id}"` : ''}><div class="wrap">
${sectionHead({ eyebrow, title: heading })}
<ul class="${gridCls}">
${slugs
  .map(
    (s) =>
      `<li><figure>${pic(s, { sizes })}<figcaption><span class="cat">${esc(photos[s].cat)}</span> ${esc(photos[s].cap)}</figcaption></figure></li>`,
  )
  .join('\n')}
</ul>
</div></section>`;
}

export function faq(items, { heading = 'Frequently asked questions', eyebrow = 'Questions' } = {}) {
  return `<section class="sec faq"><div class="wrap faq-grid">
${sectionHead({ eyebrow, title: heading })}
<div class="faq-list">
${items.map((f) => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('\n')}
</div>
</div></section>`;
}

export function reviewList(items, { heading = 'What our customers say', eyebrow = 'Client reviews' } = {}) {
  const stars = (n) => '&#9733;'.repeat(n);
  return `<section class="sec reviews" id="reviews"><div class="wrap">
<div class="reviews-head">
${sectionHead({ eyebrow, title: heading })}
<div class="reviews-meta">
<p class="reviews-score"><span class="stars" aria-hidden="true">&#9733;&#9733;&#9733;&#9733;&#9733;</span> <strong>5.0</strong> across ${items.length} Google reviews</p>
<a class="reviews-link" href="${biz.googleReviewsUrl}" target="_blank" rel="noopener">Read on Google</a>
</div>
</div>
<ul class="review-grid">
${items
  .map(
    (r) => `<li><figure class="review-card">
<p class="stars" aria-label="${r.rating} out of 5 stars">${stars(r.rating)}</p>
<blockquote>${r.paras.map((p) => `<p>${esc(p)}</p>`).join('')}</blockquote>
<figcaption>
<cite>${esc(r.author)}</cite>
<span>Google review &middot; ${esc(r.date)}</span>
</figcaption>
</figure></li>`,
  )
  .join('\n')}
</ul>
</div></section>`;
}

// Cross-links at the end of an inner page: where we work, plus sibling pages.
export function related(page) {
  const categoryPages = pages.filter((p) => p.kind === 'category' && p.slug !== page.slug);
  const cityPages = pages.filter((p) => p.kind === 'city' && p.slug !== page.slug);
  const links = [
    ...categoryPages.map((p) => ({ href: href(p.slug), text: `${p.category} installation` })),
    ...cityPages.map((p) => ({ href: href(p.slug), text: `Appliance installation in ${p.city}` })),
  ];
  const text = page.areasText
    ? `<p>${esc(page.areasText)}</p>`
    : `<p>We also install throughout the rest of Tampa Bay, including ${cities
        .filter((c) => c.name !== page.city)
        .slice(0, 8)
        .map((c) => esc(c.name))
        .join(', ')}. ${esc(travelNote)}</p>`;
  return `<section class="sec related"><div class="wrap related-grid">
${sectionHead({ eyebrow: 'Service areas', title: page.kind === 'category' ? `Where we install ${page.category.toLowerCase()} appliances` : 'More from Southern Home Installation' })}
<div class="related-body">
${text}
<ul class="related-links">
${links.map((l) => `<li><a href="${l.href}">${esc(l.text)}</a></li>`).join('\n')}
</ul>
</div>
</div></section>`;
}

// Name, address, and phone, marked up the same way on every page.
export function nap() {
  return `<address class="nap">
<p><span class="nap-label">Phone</span> ${telLink()}</p>
<p><span class="nap-label">Email</span> <a href="mailto:${biz.email}">${biz.email}</a></p>
<p><span class="nap-label">Location</span> ${biz.city}, ${biz.region} ${biz.zip}</p>
<p><span class="nap-label">Hours</span> ${biz.hours}</p>
</address>`;
}

export function footerLinks() {
  return `<ul class="foot-links">
${pages.map((p) => `<li><a href="${href(p.slug)}">${p.kind === 'category' ? `${p.category} installation` : `${p.city} appliance installation`}</a></li>`).join('\n')}
</ul>`;
}

// Every inner page uses this order. The template supplies the hero and contact.
export function innerSections(page) {
  return [
    intro(page),
    cards(page),
    notes(page),
    page.process ? steps({ heading: page.process.heading, steps: page.process.steps }) : '',
    shots(page.gallery, { heading: page.galleryHeading ?? 'Recent installations' }),
    faq(page.faq, {
      heading: page.kind === 'category' ? `${page.category} installation questions` : `Questions about installation in ${page.city}`,
    }),
    related(page),
  ]
    .filter(Boolean)
    .join('\n');
}
