// The English site: the runtime in js/core.js, the dictionary, the generated English pages and the links between languages.
import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const read = (p) => readFileSync(join(root, p), 'utf8');
const dict = JSON.parse(read('data/en.json'));

// ---- the runtime, running the real js/core.js against a minimal browser
function runtime(lang, dictionary = {}) {
  const listeners = [];
  globalThis.window = { DARTA_EN: dictionary, addEventListener() {} };
  globalThis.document = {
    documentElement: { lang, classList: { toggle() {} } },
    querySelector: () => null, querySelectorAll: () => [], addEventListener() {}, createElement: () => ({}),
  };
  globalThis.matchMedia = () => ({ matches: false });
  globalThis.IntersectionObserver = class { observe() {} unobserve() {} };
  globalThis.location = { hash: '', search: '', pathname: '/', replace() {} };
  globalThis.history = { pushState() {}, replaceState() {}, state: null };
  globalThis.addEventListener = (...a) => listeners.push(a);
  globalThis.innerWidth = 1000; globalThis.innerHeight = 800;
  new Function(read('js/core.js'))();
  return globalThis.window.DARTA;
}

test('the Italian site is untouched: t() returns its own text, euros are written the Italian way', () => {
  const D = runtime('it', { 'Prenota': 'Book' });
  assert.equal(D.lang, 'it');
  assert.equal(D.t('Prenota'), 'Prenota');
  assert.equal(D.eur(1600), '16€');
  assert.equal(D.eur(490), '4,90€');
  assert.equal(D.url.product({ slug: 'hair-pomade' }), '/prodotti/hair-pomade');
  assert.deepEqual([D.path.shop, D.path.services, D.path.order, D.hash.cart], ['/shop/hairstyling', '/servizi', '/ordine', '#carrello']);
});

test('the English site: phrases come from the dictionary, placeholders are filled, unknown phrases stay as they are', () => {
  const D = runtime('en', { 'Prenota': 'Book', 'Ancora {n} tagli': '{n} more haircuts', 'constructor': 'x' });
  assert.equal(D.lang, 'en');
  assert.equal(D.t('Prenota'), 'Book');
  assert.equal(D.t('Ancora {n} tagli', { n: 3 }), '3 more haircuts');
  assert.equal(D.t('Frase sconosciuta'), 'Frase sconosciuta');
  assert.equal(D.t('Ciao {name}', { name: 'Mario' }), 'Ciao Mario');
  assert.equal(D.t('Ciao {name}', {}), 'Ciao {name}');
  assert.equal(D.t('toString'), 'toString');                     // prototype keys are not phrases
  assert.equal(D.t('hasOwnProperty'), 'hasOwnProperty');
});

test('English money and links', () => {
  const D = runtime('en');
  assert.equal(D.eur(1600), '€16');
  assert.equal(D.eur(490), '€4.90');
  assert.equal(D.eur(123456), '€1,234.56');
  assert.equal(D.url.product({ slug: 'hair-pomade' }), '/en/products/hair-pomade');
  assert.equal(D.url.service({ slug: 'skin-fade' }), '/en/services/skin-fade');
  assert.deepEqual([D.path.home, D.path.shop, D.path.services, D.path.order, D.hash.cart], ['/en/', '/en/shop/hairstyling', '/en/services', '/en/order', '#cart']);
});

test('the router understands #cart as well as #carrello', () => {
  const D = runtime('en');
  for (const [hash, name] of [['#cart', 'carrello'], ['#carrello', 'carrello'], ['#checkout', 'checkout']]) {
    globalThis.location.hash = hash;
    assert.equal(D.router.parse().name, name, hash);
  }
  globalThis.location.hash = '#cart/../x';
  assert.equal(D.router.parse(), null);
});

// ---- the generated pages
function pagesCheck() {
  return execFileSync('python3', [join(root, 'tools/build-pages.py'), '--check'], { encoding: 'utf8', stdio: 'pipe' });
}

test('no Italian is left on an English page, and every phrase a script asks for is in the dictionary', () => {
  assert.match(pagesCheck(), /ok: the English pages have no untranslated Italian/);
});

test('the dictionary is complete and clean', () => {
  for (const [it, en] of Object.entries(dict)) {
    assert.ok(typeof en === 'string' && en.trim(), `empty translation for: ${it}`);
    const placeholders = (s) => (s.match(/\{\w+\}/g) ?? []).sort().join();
    assert.equal(placeholders(en), placeholders(it), `placeholders differ: ${it}`);
    assert.ok(!/[àèéìòù]/.test(en.replace(/La Bottega dei Parrucchieri|Salernitana/g, '')), `Italian accents in the English text: ${en}`);
  }
});

// ---- links
const htmlFiles = (dir) => readdirSync(join(root, dir), { recursive: true }).filter((f) => f.endsWith('.html')).map((f) => join(dir, f));
const SERVED = [
  [/^\/en\/?$/, () => 'en/index.html'], [/^\/$/, () => 'index.html'],
  [/^\/(shop|ordine|privacy|condizioni)$/, (m) => `${m[1]}.html`], [/^\/servizi$/, () => 'servizi.html'],
  [/^\/en\/(shop|order|privacy|terms)$/, (m) => `en/${m[1]}.html`], [/^\/en\/services$/, () => 'en/services.html'],
  [/^\/(prodotti|servizi|shop)\/([\w-]+)$/, (m) => `${m[1]}/${m[2]}.html`], [/^\/en\/(products|services|shop)\/([\w-]+)$/, (m) => `en/${m[1]}/${m[2]}.html`],
];
function resolves(href) {
  const path = href.split('#')[0].split('?')[0];
  if (!path || !path.startsWith('/')) return true;
  for (const [re, file] of SERVED) { const m = re.exec(path); if (m) return existsSync(join(root, file(m))); }
  return existsSync(join(root, path.slice(1))) && statSync(join(root, path.slice(1))).isFile();
}

test('every internal link of every page leads to a page that exists, in the same language', () => {
  for (const file of ['index.html', ...htmlFiles('en'), 'shop.html', ...htmlFiles('shop'), 'servizi.html', 'ordine.html', 'privacy.html', 'condizioni.html', ...htmlFiles('prodotti'), ...htmlFiles('servizi')]) {
    const html = read(file);
    const english = file.startsWith('en/');
    for (const [tag, href] of html.matchAll(/<[a-z]+[^>]*?\bhref="([^"]*)"[^>]*>/g).map((m) => [m[0], m[1]])) {
      if (/^(https?:|tel:|mailto:|#|data:)/.test(href)) continue;
      assert.ok(resolves(href), `${file}: broken link ${href}`);
      const switcher = /class="lang-sw"/.test(tag);   // the language link is the one place an English page may point at Italian
      if (english && !switcher && /^\/(shop|servizi|prodotti|ordine|privacy|condizioni)\b/.test(href)) assert.fail(`${file}: English page links to the Italian ${href}`);
    }
  }
});

test('each page links to its twin in the other language, and says so with hreflang', () => {
  const pairs = [['index.html', 'en/index.html', '/', '/en/'], ['shop.html', 'en/shop.html', '/shop', '/en/shop'],
    ['shop/hairstyling.html', 'en/shop/hairstyling.html', '/shop/hairstyling', '/en/shop/hairstyling'],
    ['shop/outfit.html', 'en/shop/outfit.html', '/shop/outfit', '/en/shop/outfit'],
    ['servizi.html', 'en/services.html', '/servizi', '/en/services'], ['ordine.html', 'en/order.html', '/ordine', '/en/order'],
    ['prodotti/hair-pomade.html', 'en/products/hair-pomade.html', '/prodotti/hair-pomade', '/en/products/hair-pomade'],
    ['servizi/capelli.html', 'en/services/capelli.html', '/servizi/capelli', '/en/services/capelli'],
    ['privacy.html', 'en/privacy.html', '/privacy', '/en/privacy'], ['condizioni.html', 'en/terms.html', '/condizioni', '/en/terms']];
  for (const [itFile, enFile, itUrl, enUrl] of pairs) {
    const it = read(itFile), en = read(enFile);
    assert.match(it, new RegExp(`<a class="lang-sw"[^>]*href="${enUrl}"[^>]*hreflang="en"`), itFile);
    assert.match(en, new RegExp(`<a class="lang-sw"[^>]*href="${itUrl}"[^>]*hreflang="it"`), enFile);
    for (const html of [it, en]) {
      assert.match(html, new RegExp(`<link rel="alternate" hreflang="it" href="https://dartabarberstudio.it${itUrl}">`));
      assert.match(html, new RegExp(`<link rel="alternate" hreflang="en" href="https://dartabarberstudio.it${enUrl}">`));
    }
    assert.match(en, /<html lang="en">/);
    assert.match(it, /<html lang="it">/);
    assert.match(en, /<script defer src="\/js\/en\.js(\?v=[0-9a-f]+)?"><\/script>\n<script defer src="\/js\/vendor\/anime/);   // dictionary before everything else
    assert.ok(!it.includes('/js/en.js'), `${itFile} must not load the English dictionary`);
  }
});

test('English product and service pages use the translated copy', () => {
  const pomade = read('en/products/hair-pomade.html');
  assert.match(pomade, /Hold and a tidy finish|The Darta pomade to shape/);
  assert.match(pomade, /How to use/);
  assert.match(pomade, /Add <span class="opt">to cart<\/span> · €15/);
  assert.ok(!/Pomata|Aggiungi|carrello/.test(pomade.replace(/<script[\s\S]*?<\/script>/g, '')));
  const hair = read('en/services/capelli.html');
  assert.match(hair, /Book this service/);
  assert.match(hair, /data-service="Taglio e Shampoo Uomo"/);   // named as in the booking app, which is in Italian
  assert.match(read('en/services/decolorazione.html'), /Bleaching/);
  assert.match(read('en/services.html'), /Price coming soon/);
  assert.match(read('en/index.html'), /<b>Combo<\/b><span>€30<\/span>/);
});

test('the English dictionary file for the scripts is generated and complete', () => {
  const js = read('js/en.js');
  const m = /window\.DARTA_EN=(\{[\s\S]*\});/.exec(js);
  assert.ok(m, 'js/en.js has the wrong shape');
  const generated = JSON.parse(m[1]);
  assert.ok(Object.keys(generated).length > 60);
  for (const [it, en] of Object.entries(generated)) assert.equal(dict[it], en, it);
  assert.ok(js.length < 20000, 'the dictionary should stay small');
});

test('every script and stylesheet is stamped with ?v=<hash>, because netlify.toml caches /js and /css for a year', () => {
  const pages = [];
  const walk = (dir) => readdirSync(join(root, dir)).forEach((n) => {
    const rel = dir ? `${dir}/${n}` : n;
    if (['tools', 'tests', 'docs', 'supabase', 'node_modules', 'js', 'css', 'img', 'fonts', 'data'].includes(rel) || n.startsWith('.')) return;
    if (statSync(join(root, rel)).isDirectory()) walk(rel); else if (n.endsWith('.html')) pages.push(rel);
  });
  walk('');
  assert.ok(pages.length > 25, `found ${pages.length} pages`);
  for (const f of pages) {
    const html = read(f);
    for (const m of html.matchAll(/(?:src|href)="(\/(?:js|css)\/[^"]+)"/g)) assert.match(m[1], /\?v=[0-9a-f]{8}$/, `${f}: ${m[1]}`);
  }
});

test('the legal pages have a clean URL on Netlify and are linked from every page footer', () => {
  const toml = read('netlify.toml');
  for (const [from, to] of [['/privacy', '/privacy.html'], ['/condizioni', '/condizioni.html'], ['/en/privacy', '/en/privacy.html'], ['/en/terms', '/en/terms.html']]) {
    assert.match(toml, new RegExp(`from = "${from}"\\n  to = "${to}"\\n  status = 200`), `netlify.toml has no clean URL for ${from}`);
  }
  for (const file of ['index.html', 'shop.html', ...htmlFiles('shop'), 'ordine.html', 'servizi.html', 'privacy.html', 'condizioni.html', ...htmlFiles('prodotti'), ...htmlFiles('servizi')]) {
    const html = read(file);
    assert.match(html, /<p class="foot-legal"><a href="\/privacy">Informativa privacy<\/a> <a href="\/condizioni">Condizioni di vendita<\/a><\/p>/, `${file}: footer without the legal links`);
    assert.match(html, /P\.IVA 02415370689/, `${file}: footer without the VAT number`);
  }
  for (const file of htmlFiles('en')) {
    const html = read(file);
    assert.match(html, /<p class="foot-legal"><a href="\/en\/privacy">Privacy policy<\/a> <a href="\/en\/terms">Terms of sale<\/a><\/p>/, `${file}: footer without the legal links`);
    assert.match(html, /VAT no\. 02415370689/, `${file}: footer without the VAT number`);
  }
});
