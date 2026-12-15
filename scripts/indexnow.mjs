#!/usr/bin/env node
// IndexNow: tells Bing (and the engines that share IndexNow) which pages changed.
// Plain Node 18+, no dependency, no import from the site code.
//
//   node scripts/indexnow.mjs --state <file>   tell the pages whose content changed since the last run
//   node scripts/indexnow.mjs --all            tell every page in the sitemap
//   node scripts/indexnow.mjs --dry-run ...    print what would be told, send nothing
//
// A page is CHANGED when it is new in the sitemap, when its fingerprint differs from
// the state file, or when it was in the state file and is gone from the sitemap.
// The fingerprint covers what a search engine reads: the title, the meta description,
// every application/ld+json block and the visible text of the body, without the shared
// top menu, breadcrumb bar and footer. Build ids and file hashes never reach it.

import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const BASE_URL = 'https://metlahousecleaningmiami.com';
const SITEMAP_URL = `${BASE_URL}/sitemap.xml`;

const ENDPOINT = 'https://api.indexnow.org/indexnow';
const USER_AGENT = 'metla-indexnow/1.0 (+' + BASE_URL + ')';
const PARALLEL = 4;

// ---------------------------------------------------------------------------
// Pure part: fingerprint and comparison (exported for the tests)
// ---------------------------------------------------------------------------

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', '#39': "'" };

function decodeEntities(text) {
  return text.replace(/&(#x[0-9a-f]+|#[0-9]+|[a-z0-9]+);/gi, (whole, name) => {
    if (name[0] === '#') {
      const code = name[1] === 'x' || name[1] === 'X' ? parseInt(name.slice(2), 16) : parseInt(name.slice(1), 10);
      return Number.isFinite(code) ? String.fromCodePoint(code) : whole;
    }
    const lower = name.toLowerCase();
    return lower in ENTITIES ? ENTITIES[lower] : whole;
  });
}

function collapse(text) {
  return decodeEntities(text).replace(/\s+/g, ' ').trim();
}

function attr(tag, name) {
  const m = tag.match(new RegExp(`\\s${name}\\s*=\\s*("([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i'));
  return m ? (m[2] ?? m[3] ?? m[4] ?? '') : null;
}

// Removes every element whose opening tag matches `test`, with all it contains.
// Nested elements of the same name are counted so the right closing tag is found.
function removeElements(html, tagName, test) {
  const re = new RegExp(`<(/?)${tagName}\\b[^>]*>`, 'gi');
  let out = '';
  let pos = 0;
  let m;
  while ((m = re.exec(html))) {
    if (m[1] || !test(m[0])) continue;
    let depth = 1;
    let end = html.length;
    let n;
    while ((n = re.exec(html))) {
      if (n[1]) depth -= 1;
      else if (!n[0].endsWith('/>')) depth += 1;
      if (depth === 0) {
        end = n.index + n[0].length;
        break;
      }
    }
    out += html.slice(pos, m.index) + ' ';
    pos = end;
    re.lastIndex = end;
  }
  return out + html.slice(pos);
}

// The shared chrome, as rendered by components/Navigation.tsx, components/Breadcrumbs.tsx
// and components/Footer.tsx:
//   top menu:   <nav class="fixed top-0 ...">            (Navigation's outer element)
//   breadcrumb: <nav aria-label="Breadcrumb" ...>         (Breadcrumbs' outer element)
//   footer:     <footer ... role="contentinfo">           (Footer's outer element, its inner <nav>s go with it)
const CHROME = [
  ['nav', (tag) => /^fixed\b/.test((attr(tag, 'class') || '').trim()) && /\btop-0\b/.test(attr(tag, 'class') || '')],
  ['nav', (tag) => (attr(tag, 'aria-label') || '').toLowerCase() === 'breadcrumb'],
  ['footer', (tag) => (attr(tag, 'role') || '').toLowerCase() === 'contentinfo'],
];

const NOT_TEXT = ['script', 'style', 'noscript', 'svg', 'template'];

export function fingerprintParts(html) {
  const noComments = html.replace(/<!--[\s\S]*?-->/g, '');

  const titleMatch = noComments.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
  const title = titleMatch ? collapse(titleMatch[1]) : '';

  let description = '';
  for (const tag of noComments.match(/<meta\b[^>]*>/gi) || []) {
    if ((attr(tag, 'name') || '').toLowerCase() === 'description') {
      description = collapse(attr(tag, 'content') || '');
      break;
    }
  }

  const ldJson = [];
  const ldRe = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;
  let s;
  while ((s = ldRe.exec(noComments))) {
    if ((attr(`<x${s[1]}>`, 'type') || '').toLowerCase() !== 'application/ld+json') continue;
    const raw = s[2].trim();
    try {
      ldJson.push(JSON.stringify(JSON.parse(raw)));
    } catch {
      ldJson.push(collapse(raw));
    }
  }

  const bodyMatch = noComments.match(/<body\b[^>]*>([\s\S]*)<\/body>/i);
  let body = bodyMatch ? bodyMatch[1] : noComments;
  for (const name of NOT_TEXT) body = removeElements(body, name, () => true);
  for (const [name, test] of CHROME) body = removeElements(body, name, test);
  const text = collapse(body.replace(/<[^>]*>/g, ' '));

  return { title, description, ldJson, text };
}

export function fingerprint(html) {
  const p = fingerprintParts(html);
  const canonical = JSON.stringify([p.title, p.description, p.ldJson, p.text]);
  return createHash('sha256').update(canonical, 'utf8').digest('hex');
}

function hostOf(address) {
  try {
    return new URL(address).host.toLowerCase();
  } catch {
    return null;
  }
}

// state:        { address: fingerprint } as last told to IndexNow
// sitemap:      addresses listed in the live sitemap
// fingerprints: { address: fingerprint } for the addresses that answered 200
// Returns the addresses to tell, the addresses that could not be read, and the next state.
export function compare({ state = {}, sitemap = [], fingerprints = {}, host, all = false }) {
  const wanted = host.toLowerCase();
  const onHost = [...new Set(sitemap)].filter((a) => hostOf(a) === wanted);
  const listed = new Set(onHost);

  const tell = [];
  const broken = [];
  const next = {};

  for (const address of onHost) {
    if (!(address in fingerprints)) {
      broken.push(address);
      if (address in state) next[address] = state[address];
      continue;
    }
    next[address] = fingerprints[address];
    if (all || state[address] !== fingerprints[address]) tell.push(address);
  }
  for (const address of Object.keys(state)) {
    if (!listed.has(address) && hostOf(address) === wanted) tell.push(address);
  }
  return { tell, broken, next };
}

// ---------------------------------------------------------------------------
// Network part
// ---------------------------------------------------------------------------

const CODES = {
  400: 'invalid format',
  403: 'key not valid',
  422: 'address not on this host',
  429: 'too many requests',
};

function findKey() {
  const publicDir = join(dirname(fileURLToPath(import.meta.url)), '..', 'public');
  for (const name of readdirSync(publicDir)) {
    if (!/^[0-9a-f]{8,128}\.txt$/.test(name)) continue;
    const content = readFileSync(join(publicDir, name), 'utf8').trim();
    if (content === name.slice(0, -4)) return content;
  }
  throw new Error('no key file in public/ (a file <key>.txt whose content is <key>)');
}

async function get(address) {
  const res = await fetch(address, { headers: { 'user-agent': USER_AGENT }, redirect: 'manual' });
  return { status: res.status, text: res.status === 200 ? await res.text() : '' };
}

function sitemapAddresses(xml) {
  return [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/gi)].map((m) => decodeEntities(m[1]));
}

async function fingerprintAll(addresses) {
  const fingerprints = {};
  const failures = {};
  let i = 0;
  async function worker() {
    while (i < addresses.length) {
      const address = addresses[i++];
      try {
        const { status, text } = await get(address);
        if (status === 200) fingerprints[address] = fingerprint(text);
        else failures[address] = String(status);
      } catch (err) {
        failures[address] = err.message;
      }
    }
  }
  await Promise.all(Array.from({ length: PARALLEL }, worker));
  return { fingerprints, failures };
}

function parseArgs(argv) {
  const opts = { all: false, dryRun: false, state: null };
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--all') opts.all = true;
    else if (argv[i] === '--dry-run') opts.dryRun = true;
    else if (argv[i] === '--state') opts.state = argv[++i];
    else throw new Error(`unknown option ${argv[i]}`);
  }
  if (opts.state === undefined) throw new Error('--state needs a path');
  return opts;
}

function writeState(path, next) {
  mkdirSync(dirname(path), { recursive: true });
  const sorted = Object.fromEntries(Object.keys(next).sort().map((k) => [k, next[k]]));
  writeFileSync(path, JSON.stringify(sorted, null, 2) + '\n');
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const host = new URL(BASE_URL).host;
  const key = findKey();

  const sm = await get(SITEMAP_URL);
  if (sm.status !== 200) throw new Error(`sitemap answered ${sm.status}`);
  const sitemap = sitemapAddresses(sm.text).filter((a) => hostOf(a) === host.toLowerCase());
  if (sitemap.length === 0) throw new Error('sitemap lists no address on this host');

  const { fingerprints, failures } = await fingerprintAll(sitemap);

  const firstRun = opts.state && !existsSync(opts.state);
  const state = opts.state && !firstRun ? JSON.parse(readFileSync(opts.state, 'utf8')) : {};
  const { tell, broken, next } = compare({ state, sitemap, fingerprints, host, all: opts.all });

  const reportBroken = () => {
    if (broken.length === 0) return 0;
    console.error(`BROKEN: ${broken.length} sitemap address(es) did not answer 200:`);
    for (const a of broken) console.error(`  ${a} -> ${failures[a]}`);
    return 1;
  };

  if (firstRun && !opts.all) {
    if (!opts.dryRun) writeState(opts.state, next);
    console.log(`FIRST RUN: ${Object.keys(next).length} addresses fingerprinted, nothing told${opts.dryRun ? ' (dry run, state not written)' : ''}`);
    return reportBroken();
  }

  if (tell.length === 0) {
    if (opts.state && !opts.dryRun) writeState(opts.state, next);
    console.log(`Nothing changed: 0 addresses told (${sitemap.length} in the sitemap)`);
    return reportBroken();
  }

  if (opts.dryRun) {
    console.log(`DRY RUN: would tell ${tell.length} addresses (${sitemap.length} in the sitemap), sent nothing`);
    for (const a of tell) console.log(`  ${a}`);
    return reportBroken();
  }

  const keyLocation = `https://${host}/${key}.txt`;
  let live = { status: 0, text: '' };
  try {
    live = await get(keyLocation);
  } catch {}
  if (live.status !== 200 || live.text.trim() !== key) {
    console.error(`key file is not live (${keyLocation} answered ${live.status || 'no response'})`);
    return 1;
  }

  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'content-type': 'application/json; charset=utf-8', 'user-agent': USER_AGENT },
    body: JSON.stringify({ host, key, keyLocation, urlList: tell }),
  });
  if (res.status !== 200 && res.status !== 202) {
    console.error(`IndexNow answered ${res.status} (${CODES[res.status] || 'unexpected answer'}); state not written`);
    return 1;
  }

  if (opts.state) writeState(opts.state, next);
  console.log(`Told ${tell.length} addresses, response ${res.status}, first: ${tell.slice(0, 5).join(' ')}`);
  for (const a of tell) console.log(`  ${a}`);
  return reportBroken();
}

if (import.meta.url === pathToFileURL(process.argv[1] || '').href) {
  main().then(
    (code) => process.exit(code),
    (err) => {
      console.error(`indexnow: ${err.message}`);
      process.exit(1);
    },
  );
}
