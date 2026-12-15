// Tests for scripts/indexnow.mjs: run with `node --test scripts/`. No network.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { compare, fingerprint } from './indexnow.mjs';

// ---------------------------------------------------------------------------
// Comparison
// ---------------------------------------------------------------------------

const HOST = 'www.example-site.test';
const A = `https://${HOST}/`;
const B = `https://${HOST}/about`;
const C = `https://${HOST}/location/one`;
const OTHER = 'https://other-host.test/page';

test('a new address is told', () => {
  const r = compare({ state: { [A]: 'a1' }, sitemap: [A, B], fingerprints: { [A]: 'a1', [B]: 'b1' }, host: HOST });
  assert.deepEqual(r.tell, [B]);
  assert.deepEqual(r.next, { [A]: 'a1', [B]: 'b1' });
});

test('a changed fingerprint is told', () => {
  const r = compare({ state: { [A]: 'a1', [B]: 'b1' }, sitemap: [A, B], fingerprints: { [A]: 'a2', [B]: 'b1' }, host: HOST });
  assert.deepEqual(r.tell, [A]);
  assert.equal(r.next[A], 'a2');
});

test('an unchanged address is not told', () => {
  const r = compare({ state: { [A]: 'a1', [B]: 'b1' }, sitemap: [A, B], fingerprints: { [A]: 'a1', [B]: 'b1' }, host: HOST });
  assert.deepEqual(r.tell, []);
  assert.deepEqual(r.next, { [A]: 'a1', [B]: 'b1' });
});

test('an address gone from the sitemap is told and leaves the state', () => {
  const r = compare({ state: { [A]: 'a1', [C]: 'c1' }, sitemap: [A], fingerprints: { [A]: 'a1' }, host: HOST });
  assert.deepEqual(r.tell, [C]);
  assert.deepEqual(r.next, { [A]: 'a1' });
});

test('an empty state tells every address', () => {
  const r = compare({ state: {}, sitemap: [A, B, C], fingerprints: { [A]: 'a', [B]: 'b', [C]: 'c' }, host: HOST });
  assert.deepEqual(r.tell, [A, B, C]);
});

test('--all tells every address whatever the state says', () => {
  const r = compare({ state: { [A]: 'a', [B]: 'b' }, sitemap: [A, B], fingerprints: { [A]: 'a', [B]: 'b' }, host: HOST, all: true });
  assert.deepEqual(r.tell, [A, B]);
});

test('an address on another host is left out', () => {
  const r = compare({ state: {}, sitemap: [A, OTHER], fingerprints: { [A]: 'a', [OTHER]: 'o' }, host: HOST, all: true });
  assert.deepEqual(r.tell, [A]);
  assert.deepEqual(Object.keys(r.next), [A]);
});

test('an address that did not answer 200 is not told and keeps its old state', () => {
  const r = compare({ state: { [A]: 'a1', [B]: 'b1' }, sitemap: [A, B], fingerprints: { [A]: 'a2' }, host: HOST });
  assert.deepEqual(r.tell, [A]);
  assert.deepEqual(r.broken, [B]);
  assert.deepEqual(r.next, { [A]: 'a2', [B]: 'b1' });
});

// ---------------------------------------------------------------------------
// Fingerprint
// ---------------------------------------------------------------------------

function page(over = {}) {
  const p = {
    build: 'BUILDID1',
    chunk: 'f785427dddbba9fb',
    css: '1fb4105b7eb30709',
    title: 'House Cleaning in Somewhere | Metla',
    description: 'Standard and deep cleaning, priced by the job.',
    ld: '{"@context":"https://schema.org","@type":"LocalBusiness","name":"Metla"}',
    text: 'We clean kitchens, bathrooms and bedrooms. Book online in two minutes.',
    menu: 'Home Services Locations About Blog Book Now',
    crumb: 'Home Locations Somewhere',
    footer: '© 2026 Metla. All rights reserved. Our Services Quick Links',
    ...over,
  };
  return `<!DOCTYPE html><!--${p.build}--><html lang="en"><head><meta charSet="utf-8"/>
<link rel="stylesheet" href="/_next/static/css/${p.css}.css?dpl=dpl_${p.build}" data-precedence="next"/>
<script src="/_next/static/chunks/4bd1b696-${p.chunk}.js?dpl=dpl_${p.build}" async=""></script>
<title>${p.title}</title><meta name="description" content="${p.description}"/>
<script type="application/ld+json">${p.ld}</script></head>
<body class="font-sans"><div hidden=""><!--$--><!--/$--></div>
<nav class="fixed top-0 w-full z-50 bg-white"><div class="container"><a href="/">${p.menu}</a><button aria-label="Open navigation menu"><svg viewBox="0 0 24 24"><path d="M4 6h16"></path></svg></button></div></nav>
<nav aria-label="Breadcrumb" class="bg-slate-100 py-3 mt-14"><ol><li>${p.crumb}</li></ol></nav>
<section class="hero"><h1>House cleaning</h1><p>${p.text}</p><img src="/_next/image?url=x&amp;w=1080&amp;q=75&amp;dpl=dpl_${p.build}" alt=""/></section>
<noscript><img src="/pixel-${p.build}.gif"/></noscript><style>.x{color:red}/*${p.chunk}*/</style>
<footer class="bg-slate-950" role="contentinfo"><div class="container"><nav aria-label="Our Services"><a>Deep</a></nav><nav aria-label="Quick Links"><a>FAQ</a></nav><div>${p.footer}</div></div></footer>
<script src="/_next/static/chunks/webpack-${p.chunk}.js?dpl=dpl_${p.build}" id="_R_" async=""></script>
<script>self.__next_f.push([1,"${p.build} ${p.chunk}"])</script></body></html>`;
}

test('a different build (script, file hashes, build id) gives the SAME fingerprint', () => {
  assert.equal(fingerprint(page()), fingerprint(page({ build: 'BUILDID2', chunk: '0123456789abcdef', css: 'aaaaaaaaaaaaaaaa' })));
});

test('a changed sentence gives a DIFFERENT fingerprint', () => {
  assert.notEqual(fingerprint(page()), fingerprint(page({ text: 'We clean kitchens, bathrooms and bedrooms. Book online in three minutes.' })));
});

test('a changed title gives a DIFFERENT fingerprint', () => {
  assert.notEqual(fingerprint(page()), fingerprint(page({ title: 'House Cleaning in Elsewhere | Metla' })));
});

test('a changed description gives a DIFFERENT fingerprint', () => {
  assert.notEqual(fingerprint(page()), fingerprint(page({ description: 'Standard and deep cleaning, priced by the hour.' })));
});

test('a changed ld+json block gives a DIFFERENT fingerprint', () => {
  assert.notEqual(fingerprint(page()), fingerprint(page({ ld: '{"@context":"https://schema.org","@type":"LocalBusiness","name":"Metla House Cleaning"}' })));
});

test('a change only in the top menu gives the SAME fingerprint', () => {
  assert.equal(fingerprint(page()), fingerprint(page({ menu: 'Home Services Areas About Blog FAQ Book Now' })));
});

test('a change only in the breadcrumb bar gives the SAME fingerprint', () => {
  assert.equal(fingerprint(page()), fingerprint(page({ crumb: 'Home Areas Somewhere' })));
});

test('a change only in the footer (the year, a link) gives the SAME fingerprint', () => {
  assert.equal(fingerprint(page()), fingerprint(page({ footer: '© 2027 Metla. All rights reserved. Our Services Quick Links Specials' })));
});
