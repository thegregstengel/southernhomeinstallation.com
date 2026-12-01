// Noir templates: dark showroom, brass accents, and a high-contrast serif
// that echoes the SH monogram.

import { biz, photos, stats, trust, categories, process, homeGallery, reviews, homeFaq, cities, pages, travelNote } from './content.mjs';
import { head, foot, pic, logo, lockup, esc, nb, href, urlPath, contactForm } from './shared.mjs';
import { sectionHead, breadcrumb, steps, shots, reviewList, faq, nap, footerLinks, innerSections, telLink } from './sections.mjs';

const PANEL_SIZES = '(min-width: 47rem) 34vw, 80vw';
const INNER_SIZES = '(min-width: 900px) 50vw, 100vw';
const YEAR = new Date().getFullYear();

function header({ isHome = false, hasContact = true } = {}) {
  const base = isHome ? '' : urlPath('/');
  const contactHref = hasContact ? '#contact' : urlPath('/#contact');
  return `<header class="top"><div class="wrap top-row">
<a class="brand" href="${urlPath('/')}" aria-label="${esc(biz.name)}, home">
${logo('monogram', { cls: 'brand-mark', decorative: true })}
<span class="brand-name">Southern Home<br>Installation</span>
</a>
<nav class="nav" aria-label="Main">
<a href="${base}#services">Services</a>
<a href="${base}#work">Work</a>
<a href="${base}#areas">Areas</a>
<a href="${contactHref}">Contact</a>
</nav>
<a class="call" href="tel:${biz.tel}">${biz.phone}</a>
</div></header>`;
}

function contact() {
  return `<section class="sec contact" id="contact"><div class="wrap contact-grid">
<div class="contact-text">
<p class="eyebrow">Contact</p>
<h2>Request a quote</h2>
<p class="contact-lede">Tell us which appliances you have chosen and where they are going. Local quotes are free; on-site visits more than 30 miles from Clearwater include a mileage charge.</p>
${nap()}
</div>
${contactForm({ button: 'Send request' })}
</div></section>`;
}

function footer() {
  return `<footer class="foot"><div class="wrap">
${lockup()}
<p class="foot-line">Sub-Zero, Wolf &amp; Cove Certified | JennAir Certified. Installing all major appliance brands across Tampa Bay and Florida.</p>
${footerLinks()}
<p class="foot-nap">${biz.city}, ${biz.region} ${biz.zip} <span>|</span> ${telLink()} <span>|</span> <a href="mailto:${biz.email}">${biz.email}</a></p>
<p class="foot-copy">&copy; ${YEAR} ${esc(biz.name)}. All rights reserved. <span>|</span> <a href="${urlPath('/privacy-policy/')}">Privacy policy</a></p>
</div></footer>`;
}

export function renderHome(page) {
  const heroPage = { ...page, hero: categories[0].img, faq: homeFaq };
  return `${head({ page: heroPage, heroSizes: PANEL_SIZES })}
${header({ isHome: true })}
<main id="main">
<section class="hero">
<div class="wrap hero-head">
<p class="eyebrow">${nb('Sub-Zero, Wolf &amp; Cove Certified')} <span class="sep">|</span> JennAir Certified</p>
<h1>Luxury appliance installation in Tampa Bay</h1>
<p class="lede">${esc(page.lede)}</p>
<p class="actions"><a class="btn" href="#contact">Request a quote</a> <a class="btn btn-ghost" href="tel:${biz.tel}">Call ${biz.phone}</a></p>
</div>
<div class="panels" id="services">
${categories
  .map(
    (c, i) => `<a class="panel" href="${href(c.slug)}">
${pic(c.img, { sizes: PANEL_SIZES, load: i === 0 ? 'high' : 'eager' })}
<span class="panel-text">
<span class="panel-what">${esc(c.what)}</span>
<span class="panel-name">${esc(c.name)}</span>
<span class="panel-go">${esc(c.name)} installation</span>
</span>
</a>`,
  )
  .join('\n')}
</div>
</section>

<section class="stats"><div class="wrap">
<dl>
${stats.map((s) => `<div><dt>${esc(s.label)}</dt><dd>${s.n}</dd></div>`).join('\n')}
</dl>
</div></section>

${shots(homeGallery, { heading: 'Signature installations', eyebrow: 'Our work', id: 'work', sizes: '(min-width: 760px) 22rem, 70vw' })}

${steps({ heading: 'How an installation works', steps: process })}

<section class="sec trust"><div class="wrap">
${sectionHead({ eyebrow: 'Why us', title: 'A family business, held to a factory standard' })}
<div class="trust-grid">
${trust.map((t) => `<div><h3>${esc(t.title)}</h3><p>${esc(t.text)}</p></div>`).join('\n')}
</div>
</div></section>

${reviewList(reviews)}

${faq(homeFaq, { heading: 'Questions we hear often' })}

<section class="sec areas" id="areas"><div class="wrap">
${sectionHead({
  eyebrow: 'Service areas',
  title: 'Installing across Tampa Bay and Florida',
  text: 'We are based in Clearwater and serve Pinellas and Hillsborough counties, and we travel statewide.',
})}
<ul class="city-flow">
${cities.map((c) => `<li>${esc(c.name)}</li>`).join('\n')}
</ul>
<p class="areas-note">${esc(travelNote)}</p>
</div></section>

${contact()}
</main>
${footer()}
${foot()}`;
}

export function renderInner(page) {
  return `${head({ page, heroSizes: INNER_SIZES })}
${header()}
<main id="main">
<section class="hero hero-inner">
${breadcrumb(page)}
<div class="wrap hero-inner-grid">
<div class="hero-copy">
<p class="eyebrow">${esc(page.eyebrow)}</p>
<h1>${nb(esc(page.h1))}</h1>
<p class="lede">${esc(page.lede)}</p>
<p class="actions"><a class="btn" href="#contact">Request a quote</a> <a class="btn btn-ghost" href="tel:${biz.tel}">Call ${biz.phone}</a></p>
</div>
<figure class="hero-fig">
${pic(page.hero, { sizes: INNER_SIZES, load: 'high' })}
<figcaption><span class="cat">${esc(photos[page.hero].cat)}</span> ${esc(photos[page.hero].cap)}</figcaption>
</figure>
</div>
</section>
${innerSections(page)}
${contact()}
</main>
${footer()}
${foot()}`;
}

export function renderNotFound() {
  const page = {
    kind: 'notfound',
    title: `Page not found | ${biz.name}`,
    description: `The page you requested could not be found on ${biz.name}.`,
  };
  return `${head({ page, noindex: true })}
${header({ hasContact: false })}
<main id="main">
<section class="sec notfound"><div class="wrap">
<p class="eyebrow">404</p>
<h1>Page not found</h1>
<p class="lede">The page you are looking for may have moved or no longer exists. Start from the home page or call us for a quote.</p>
<p class="actions"><a class="btn" href="${urlPath('/')}">Back to home</a> <a class="btn btn-ghost" href="tel:${biz.tel}">Call ${biz.phone}</a></p>
<ul class="related-links notfound-links">
${pages.map((p) => `<li><a href="${href(p.slug)}">${p.kind === 'category' ? `${p.category} installation` : `Appliance installation in ${p.city}`}</a></li>`).join('\n')}
</ul>
</div></section>
</main>
${footer()}
${foot()}`;
}

export function renderThankYou() {
  const page = {
    kind: 'notfound',
    title: `Request received | ${biz.name}`,
    description: `Thank you for requesting an appliance installation quote from ${biz.name}.`,
  };
  return `${head({ page, noindex: true })}
${header({ hasContact: false })}
<main id="main">
<section class="sec notfound"><div class="wrap">
<p class="eyebrow">Request received</p>
<h1>Thank you for reaching out</h1>
<p class="lede">We received your quote request and will follow up with pricing and available dates. If your project is time-sensitive, call us directly during business hours (${esc(biz.hours)}).</p>
<p class="actions"><a class="btn" href="${urlPath('/')}">Back to home</a> <a class="btn btn-ghost" href="tel:${biz.tel}">Call ${biz.phone}</a></p>
</div></section>
</main>
${footer()}
${foot()}`;
}

export function renderPrivacy() {
  const page = {
    slug: 'privacy-policy',
    path: '/privacy-policy/',
    kind: 'legal',
    title: `Privacy Policy | ${biz.name}`,
    description: `How ${biz.name} handles contact details submitted through our quote request form.`,
  };
  return `${head({ page })}
${header({ hasContact: false })}
<main id="main">
<nav class="crumbs wrap" aria-label="Breadcrumb"><ol>
<li><a href="${urlPath('/')}">Home</a></li>
<li aria-current="page">Privacy policy</li>
</ol></nav>
<section class="sec legal"><div class="wrap legal-body">
<p class="eyebrow">Privacy policy</p>
<h1>Your information stays with our team</h1>
<p class="lede">Last updated: November 2026</p>
<h2>What we collect</h2>
<p>When you submit a quote request on this website, we collect only the details you provide: your name, phone number, email address, appliance category, and project notes.</p>
<h2>How we use it</h2>
<p>We use your contact details solely to respond to your inquiry, prepare an installation quote, and schedule your service. We do not sell, rent, or share your personal information with third-party marketers.</p>
<h2>Cookies and tracking</h2>
<p>This website does not set advertising cookies or run third-party tracking scripts.</p>
<h2>Questions or deletion requests</h2>
<p>To update or delete information you have sent us, email <a href="mailto:${biz.email}">${biz.email}</a> or call ${telLink()}.</p>
</div></section>
</main>
${footer()}
${foot()}`;
}
