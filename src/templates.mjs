// Noir templates: dark showroom, brass accents, and a high-contrast serif
// that echoes the SH monogram.

import { biz, photos, stats, trust, brands, process, homeGallery, homeFaq, cities, pages, travelNote } from './content.mjs';
import { head, foot, pic, logo, lockup, esc, nb, href, urlPath, contactForm } from './shared.mjs';
import { sectionHead, breadcrumb, steps, shots, faq, nap, footerLinks, innerSections, telLink } from './sections.mjs';

// Darker, moodier photos for the home page showroom panels.
const panelImg = {
  'sub-zero-installation': 'wine-column-black',
  'wolf-installation': 'wolf-rangetop-marble',
  'cove-dishwasher-installation': 'dishwasher-carved-panel',
  'jennair-installation': 'range-brass-hood',
};
const PANEL_SIZES = '(min-width: 62rem) 25vw, (min-width: 47rem) 50vw, 80vw';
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
<p class="foot-line">Sub-Zero, Wolf, Cove, and JennAir installation in Tampa Bay and across Florida.</p>
${footerLinks()}
<p class="foot-nap">${biz.city}, ${biz.region} ${biz.zip} <span>|</span> ${telLink()} <span>|</span> <a href="mailto:${biz.email}">${biz.email}</a></p>
<p class="foot-copy">&copy; ${YEAR} ${esc(biz.name)}. All rights reserved.</p>
</div></footer>`;
}

export function renderHome(page) {
  const heroPage = { ...page, hero: panelImg['sub-zero-installation'], faq: homeFaq };
  return `${head({ page: heroPage, heroSizes: PANEL_SIZES })}
${header({ isHome: true })}
<main id="main">
<section class="hero">
<div class="wrap hero-head">
<p class="eyebrow">Luxury appliance installers in ${biz.city}, Florida</p>
<h1>${nb('Sub-Zero, Wolf, Cove, and JennAir installation in Tampa Bay')}</h1>
<p class="lede">${esc(page.lede)}</p>
<p class="actions"><a class="btn" href="#contact">Request a quote</a> <a class="btn btn-ghost" href="tel:${biz.tel}">Call ${biz.phone}</a></p>
<p class="hero-note">Installation also available for all other major appliance brands.</p>
</div>
<div class="panels" id="services">
${brands
  .map(
    (b, i) => `<a class="panel" href="${href(b.slug)}">
${pic(panelImg[b.slug], { sizes: PANEL_SIZES, load: i === 0 ? 'high' : 'eager' })}
<span class="panel-text">
<span class="panel-what">${esc(b.what)}</span>
<span class="panel-name">${b.name}</span>
<span class="panel-go">${b.name} installation</span>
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

<section class="sec statement"><div class="wrap">
<p class="eyebrow">Our standard</p>
<h2>A <span class="nb">Sub-Zero</span> should sit perfectly flush. A Wolf should light on the first click. A Cove should disappear into the cabinetry.</h2>
<p class="statement-text">That is the work, and we have done it for more than 30 years across Sub-Zero, Wolf, Cove, and JennAir kitchens. We install all major appliance brands as well, including washers, dryers, range hoods, and microwaves, and we handle water lines, gas hookups, venting, and haul-away of your old appliances.</p>
</div></section>

${shots(homeGallery, { heading: 'Signature installations', eyebrow: 'Our work', id: 'work', sizes: '(min-width: 760px) 22rem, 70vw' })}

${steps({ heading: 'How an installation works', steps: process })}

<section class="sec trust"><div class="wrap">
${sectionHead({ eyebrow: 'Why us', title: 'A family business, held to a factory standard' })}
<div class="trust-grid">
${trust.map((t) => `<div><h3>${esc(t.title)}</h3><p>${esc(t.text)}</p></div>`).join('\n')}
</div>
</div></section>

${faq(homeFaq, { heading: 'Questions we hear often' })}

<section class="sec areas" id="areas"><div class="wrap">
${sectionHead({
  eyebrow: 'Service areas',
  title: 'Installing across Tampa Bay and Florida',
  text: 'We are based in Clearwater and serve Pinellas and Hillsborough counties, and we travel statewide.',
})}
<ul class="city-flow">
${cities.map((c) => `<li>${c.slug ? `<a href="${href(c.slug)}">${esc(c.name)}</a>` : esc(c.name)}</li>`).join('\n')}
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
<div class="hero-copy">
${breadcrumb(page)}
<div class="wrap">
<p class="eyebrow">${esc(page.eyebrow)}</p>
<h1>${nb(esc(page.h1))}</h1>
<p class="lede">${esc(page.lede)}</p>
<p class="actions"><a class="btn" href="#contact">Request a quote</a> <a class="btn btn-ghost" href="tel:${biz.tel}">Call ${biz.phone}</a></p>
</div>
</div>
<figure class="hero-fig">
${pic(page.hero, { sizes: INNER_SIZES, load: 'high' })}
<figcaption>${esc(photos[page.hero].cap)}</figcaption>
</figure>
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
${pages.map((p) => `<li><a href="${href(p.slug)}">${p.kind === 'brand' ? `${p.brand} installation` : `Appliance installation in ${p.city}`}</a></li>`).join('\n')}
</ul>
</div></section>
</main>
${footer()}
${foot()}`;
}
