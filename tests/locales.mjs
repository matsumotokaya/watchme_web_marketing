// Run after next start with node tests/locales.mjs http://localhost:3000
import assert from 'node:assert/strict';

const base = process.argv[2] || 'http://localhost:3000';
const site = 'https://hey-watch.me';
const routes = ['', 'guide', 'business', 'faq', 'pricing', 'resources', 'contact', 'about', 'company', 'use-cases', 'privacy', 'terms'];
const prefixes = { ja: '/', en: '/en/', 'zh-Hant': '/zh-Hant/', 'zh-Hans': '/zh-Hans/', ko: '/ko/' };
const pages = new Map();
const links = new Set();
const assets = new Set();
const sitemap = await (await fetch(base + '/sitemap.xml')).text();
const details = ['/use-cases/father-son', '/use-cases/couple', '/use-cases/restaurant', '/use-cases/family-support'];
assert.equal(sitemap.match(/<loc>/g)?.length, routes.length * Object.keys(prefixes).length + details.length);
for (const path of details) {
  const res = await fetch(base + path);
  assert.equal(res.status, 200);
  const html = (await res.text()).split('<script>self.__next_f')[0];
  assert.ok(html.includes('さん（') && html.includes('登場人物の名前はすべて仮名'));
  assert.ok(html.includes('<article') && html.includes('<figcaption'));
  assert.ok(html.includes('rel="canonical" href="' + site + path + '"'));
  assert.ok(sitemap.includes('<loc>' + site + path + '</loc>'));
  pages.set(path, html);
}
for (const page of routes) {
  for (const lang of Object.keys(prefixes)) {
    const path = prefixes[lang] + page;
    const res = await fetch(base + path, { headers: { 'Accept-Language': 'ja' }, redirect: 'manual' });
    assert.equal(res.status, 200, path);
    const html = (await res.text()).split('<script>self.__next_f')[0];
    assert.ok(html.includes('<html lang="' + lang + '"'), path);
    assert.ok(html.includes('rel="canonical" href="' + site + path + '"'), path);
    assert.ok(html.includes('property="og:url" content="' + site + path + '"'), path);
    assert.ok(html.includes('name="description"'), path);
    assert.ok(sitemap.includes('<loc>' + site + path + '</loc>'), path);
    for (const [code, prefix] of Object.entries(prefixes)) {
      assert.ok(html.includes('hrefLang="' + code + '" href="' + site + prefix + page + '"'), path);
    }
    assert.ok(html.includes('hrefLang="x-default" href="' + site + '/' + page + '"'), path);
    assert.ok(html.includes('property="og:image" content="' + site + '/images/og/' + lang + '.jpg"'), path);
    assert.ok(html.includes('name="twitter:card" content="summary_large_image"'), path);
    if (!page || page === 'faq') {
      const data = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1]);
      assert.ok(page ? data.mainEntity.length : data['@graph'].length === 3);
    }
    pages.set(path, html);
    for (const [, href] of html.matchAll(/<a [^>]*href="([^"]+)"/g)) {
      if (href.startsWith('/images/')) assets.add(href);
      else if (href.startsWith('/') || href.startsWith('#')) links.add(new URL(href, base + path).href);
    }
    if (page) {
      const slash = await fetch(base + path + '/', { redirect: 'manual' });
      assert.equal(slash.status, 308, path);
      assert.equal(new URL(slash.headers.get('location'), base).pathname, path);
    }
  }
}
for (const path of ['/', '/use-cases']) {
  for (const detail of details) assert.ok(pages.get(path).includes('href="' + detail + '"'), path + ' → ' + detail);
}
for (const [lang, prefix] of Object.entries(prefixes)) {
  const home = pages.get(prefix);
  const order = ['features', 'use-cases', 'insights', 'reports', 'howto', 'start'].map(id => home.indexOf('id="' + id + '"'));
  assert.ok(order.every((at, i) => at > (order[i - 1] ?? 0)), lang + ' section order ' + order);
  // Anchors used by old links and the footer. #pricing and #numbers are forwarded in the browser.
  for (const id of ['before', 'privacy', 'devices', 'pricing']) assert.ok(home.includes('id="' + id + '"'), lang + ' #' + id);
  assert.ok(!home.includes('Observer') && !home.includes('id="numbers"'), lang);
  assert.ok(pages.get(prefix + 'company').includes('id="numbers"'), lang);
  for (const html of pages.values()) assert.ok(!html.includes('href="' + prefix + '#pricing"'), lang);
}
for (const src of assets) assert.equal((await fetch(base + src)).status, 200, src);
for (const href of links) {
  const { pathname, hash } = new URL(href);
  const html = pages.get(pathname) ?? (pathname.endsWith('/') && pages.get(pathname.slice(0, -1)));
  assert.ok(html, href);
  if (hash) assert.ok(html.includes('id="' + hash.slice(1) + '"'), href);
}
for (const [path, accept, cookie, expected, ua] of [
  ['/', 'ko-KR', '', '/ko/'], ['/', 'zh', '', '/zh-Hans/'],
  ['/', 'zh-Hant-CN', '', '/zh-Hant/'], ['/', 'zh-Hans-TW', '', '/zh-Hans/'],
  ['/', 'zh-TW', '', '/zh-Hant/'], ['/', 'zh-HK', '', '/zh-Hant/'],
  ['/', 'zh-MO', '', '/zh-Hant/'], ['/', 'zh-SG', '', '/zh-Hans/'],
  ['/', 'zh-CN', '', '/zh-Hans/'], ['/', 'ko', 'zh-Hant', '/zh-Hant/'],
  ['/ko', 'ja', 'en', '/ko/'], ['/zh-Hans/contact', 'ko', 'ja', '/zh-Hans/contact'],
  ['/', 'ja-JP', '', '/'], ['/', 'en', '', '/en/'], ['/', 'fr,ja;q=.5', '', '/en/'],
  ['/', 'en;q=.3,ja;q=.8', '', '/'], ['/', 'ja', 'en', '/en/'], ['/', 'en', 'ja', '/'],
  ['/?lang=ja', 'en', 'en', '/'], ['/?lang=en', 'ja', 'ja', '/en/'],
  ['/en', 'ja', 'ja', '/en/'], ['/guide', 'en', 'en', '/guide'],
  ['/en/guide', 'ja', 'ja', '/en/guide'], ['/', 'en', '', '/', 'Googlebot'],
]) {
  const res = await fetch(base + path, { headers: {
    'Accept-Language': accept, Cookie: 'wm-language=' + cookie, 'User-Agent': ua || 'Browser',
  } });
  assert.equal(res.status, 200);
  assert.equal(new URL(res.url).pathname, expected, path + ' ' + accept);
}
console.log(pages.size + ' pages, metadata, sitemap, slash redirects, ' + links.size + ' internal links and 24 language checks passed');
