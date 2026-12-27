import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';

const moduleUrl = source => `data:text/javascript;base64,${Buffer.from(source).toString('base64')}`;
const content = moduleUrl(readFileSync(new URL('../src/lib/paymentApiContent.js', import.meta.url), 'utf8'));
const billContent = moduleUrl(readFileSync(new URL('../src/lib/billPaymentApiContent.js', import.meta.url), 'utf8'));
const source = readFileSync(new URL('../src/lib/seo.js', import.meta.url), 'utf8')
  .replace("from './paymentApiContent'", `from ${JSON.stringify(content)}`)
  .replace("from './billPaymentApiContent'", `from ${JSON.stringify(billContent)}`);
const { siteUrl, servicePath, createMetadata, createServiceSchema, serviceSeo } = await import(moduleUrl(source));
const { billPaymentApiContent } = await import(billContent);

test('canonical origin matches the public host that serves the website', () => {
  assert.equal(siteUrl, 'https://www.fondeka.com');
  for (const slug of Object.keys(serviceSeo)) {
    const metadata = createMetadata(slug);
    assert.ok(metadata.openGraph.url.startsWith(siteUrl + '/'));
    assert.ok(metadata.alternates.canonical.startsWith('/'));
  }
});

test('FAQ languages have stable explicit canonicals and reciprocal alternates', () => {
  for (const lang of ['en', 'fr']) {
    const metadata = createMetadata('apiFaq', lang);
    assert.equal(servicePath('apiFaq', lang), `/docs/faq?lang=${lang}`);
    assert.equal(metadata.alternates.canonical, `/docs/faq?lang=${lang}`);
    assert.equal(metadata.openGraph.url, `${siteUrl}/docs/faq?lang=${lang}`);
    assert.deepEqual(metadata.alternates.languages, {
      en: '/docs/faq?lang=en', fr: '/docs/faq?lang=fr', 'x-default': '/docs/faq',
    });
    assert.ok(metadata.title.includes('Mobile Money'));
    assert.ok(metadata.title.toLowerCase().includes('crypto'));
    assert.ok(metadata.description.includes(lang === 'fr' ? 'RDC' : 'DR Congo'));
    assert.ok(metadata.description.includes('Sandbox'));
    assert.ok(existsSync(new URL(`../public${metadata.openGraph.images[0].url}`, import.meta.url)));
    assert.ok(!/best|number one|guaranteed|meilleur/i.test(metadata.description));
  }
});

test('FAQ review metadata records the content review rather than deployment time', () => {
  assert.equal(serviceSeo.apiFaq.lastModified, '2026-11-03');
});

test('existing Business page URL conventions stay compatible', () => {
  assert.equal(servicePath('business', 'en'), '/business');
  assert.equal(servicePath('business', 'fr'), '/business?lang=fr');
  assert.equal(servicePath('cards', 'fr'), '/cards');
});

test('bill-payment Business API languages have their own canonical and reciprocal alternates', () => {
  for (const lang of ['en', 'fr']) {
    const metadata = createMetadata('billPaymentApi', lang);
    assert.equal(metadata.alternates.canonical, `/bill-payment-api?lang=${lang}`);
    assert.equal(metadata.openGraph.url, `${siteUrl}/bill-payment-api?lang=${lang}`);
    assert.deepEqual(metadata.alternates.languages, {
      en: '/bill-payment-api?lang=en', fr: '/bill-payment-api?lang=fr', 'x-default': '/bill-payment-api',
    });
    assert.match(metadata.title, /API/);
    assert.match(metadata.title, lang === 'fr' ? /RDC/ : /DR Congo/);
    assert.equal(metadata.openGraph.locale, lang === 'fr' ? 'fr_CD' : 'en_US');
    assert.match(metadata.description, /NURU/);
    assert.match(metadata.description, /SOCODEE/);
    assert.match(metadata.description, /REGIDESO/);
    assert.ok(!/guaranteed|number one|instant|garanti|meilleur/i.test(metadata.description));
  }
  assert.equal(serviceSeo.billPaymentApi.lastModified, '2026-12-27');
});

const nuruGuides = { nuru: '/bills/nuru', nuruApi: '/bill-payment-api/nuru' };

test('NURU customer and API guides have distinct localized metadata and Goma service areas', () => {
  for (const [slug, path] of Object.entries(nuruGuides)) {
    for (const lang of ['en', 'fr']) {
      const metadata = createMetadata(slug, lang);
      assert.equal(metadata.alternates.canonical, `${path}?lang=${lang}`);
      assert.deepEqual(metadata.alternates.languages, {
        en: `${path}?lang=en`, fr: `${path}?lang=fr`, 'x-default': path,
      });
      assert.match(metadata.title, /NURU/);
      assert.match(metadata.title, lang === 'fr' ? /électricité.*Goma.*RDC/ : /Electricity.*Goma.*DR Congo/);
      assert.equal(metadata.title.includes('API'), slug === 'nuruApi');
      assert.match(metadata.description, /NURU/);
      if (lang === 'fr') {
        assert.match(metadata.title, /NURU Énergie/);
        assert.match(metadata.description, /Nuru Énergie/);
      }
      assert.equal(metadata.openGraph.url, siteUrl + metadata.alternates.canonical);
      assert.ok(existsSync(new URL('../public' + metadata.openGraph.images[0].url, import.meta.url)));
      const schema = createServiceSchema(slug, lang);
      assert.equal(schema.url, metadata.openGraph.url);
      assert.equal(schema.areaServed.name, 'Goma');
      assert.equal(schema.areaServed.containedInPlace.name, 'Democratic Republic of the Congo');
      assert.equal(schema.audience?.['@type'] === 'BusinessAudience', slug === 'nuruApi');
    }
  }
});

test('bill payment service describes the two documented markets without claiming Africa-wide coverage', () => {
  for (const lang of ['en', 'fr']) {
    const schema = createServiceSchema('billPaymentApi', lang);
    assert.equal(schema.url, `${siteUrl}/bill-payment-api?lang=${lang}`);
    assert.deepEqual(schema.areaServed.map(country => country.name), ['Democratic Republic of the Congo', 'Rwanda']);
    assert.equal(schema.audience['@type'], 'BusinessAudience');
  }
});

// Set SEO_TEST_BASE_URL to a running production build to verify what crawlers receive.
const testBaseUrl = process.env.SEO_TEST_BASE_URL;
test('bill payment pages serve crawlable localized content, links, metadata and matching FAQ data', { skip: !testBaseUrl }, async () => {
  for (const lang of ['en', 'fr']) {
    const response = await fetch(`${testBaseUrl}/bill-payment-api?lang=${lang}`);
    assert.equal(response.status, 200);
    const html = await response.text();
    const copy = billPaymentApiContent[lang];
    const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[0];
    assert.ok(main, 'page content is present before JavaScript runs');
    assert.match(main, new RegExp(`<main lang="${lang}"`));
    assert.equal((main.match(/<h1\b/g) || []).length, 1);
    assert.ok(main.includes(copy.title));
    assert.ok(main.includes(`href="/bill-payment-api/nuru?lang=${lang}"`));
    if (lang === 'fr') assert.match(main, /href="\/bill-payment-api\/nuru\?lang=fr"[^>]*>[^<]*Nuru Énergie/);
    for (const provider of copy.providers) {
      assert.ok(main.includes(`id="${provider.id}"`));
      assert.ok(main.includes(provider.title));
    }
    assert.ok(html.includes(`<link rel="canonical" href="${siteUrl}/bill-payment-api?lang=${lang}"`));
    for (const alternate of ['en', 'fr']) {
      assert.ok(html.includes(`hrefLang="${alternate}" href="${siteUrl}/bill-payment-api?lang=${alternate}"`));
      assert.ok(html.includes(`href="/bill-payment-api?lang=${alternate}"`), 'language switcher exposes a crawlable link');
    }
    assert.ok(main.includes('href="https://web.fondeka.com"'));
    assert.ok(main.includes(`href="/support?lang=${lang}"`));
    const schemas = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(match => JSON.parse(match[1]));
    const faq = schemas.find(schema => schema['@type'] === 'FAQPage');
    assert.equal(faq.inLanguage, lang);
    assert.deepEqual(faq.mainEntity.map(question => [question.name, question.acceptedAnswer.text]), copy.faqs.map(item => [item.q, item.a]));
    const text = main.replace(/<[^>]*>/g, '').replaceAll('&#x27;', "'").replaceAll('&amp;', '&').replaceAll('&quot;', '"');
    for (const question of faq.mainEntity) {
      assert.ok(text.includes(question.name));
      assert.ok(text.includes(question.acceptedAnswer.text));
    }
  }
});

test('NURU guides and links are present before JavaScript, with matching visible FAQs', { skip: !testBaseUrl }, async () => {
  for (const lang of ['en', 'fr']) {
    const catalog = await (await fetch(testBaseUrl + servicePath('bills', lang))).text();
    const catalogMain = catalog.match(/<main\b[^>]*>[\s\S]*?<\/main>/)?.[0];
    assert.ok(catalogMain?.includes(`href="/bills/nuru?lang=${lang}"`));
    if (lang === 'fr') assert.match(catalogMain, /href="\/bills\/nuru\?lang=fr"[^>]*>[^<]*Nuru Énergie/);
    for (const slug of Object.keys(nuruGuides)) {
      const path = servicePath(slug, lang);
      const response = await fetch(testBaseUrl + path, { redirect: 'manual' });
      assert.equal(response.status, 200);
      const html = await response.text();
      const main = html.match(/<main\b[^>]*>[\s\S]*?<\/main>/)?.[0];
      assert.ok(main?.includes(`<main lang="${lang}"`));
      assert.equal(main.match(/<h1\b/g)?.length, 1);
      assert.match(main, /<h1[^>]*>[^<]*NURU[^<]*Goma/);
      assert.ok(html.includes(`<link rel="canonical" href="${siteUrl}${path}"`));
      for (const alternate of ['en', 'fr']) {
        const href = servicePath(slug, alternate);
        assert.ok(html.includes(`hrefLang="${alternate}" href="${siteUrl}${href}"`));
        assert.ok(html.includes(`href="${href}"`));
      }
      const related = servicePath(slug === 'nuru' ? 'nuruApi' : 'nuru', lang);
      assert.ok(main.includes(`href="${related}"`));
      const schemas = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(match => JSON.parse(match[1]));
      assert.deepEqual(schemas.filter(s => s['@type'] === 'Service').map(s => s.url), [siteUrl + path]);
      assert.equal(schemas.find(s => s['@type'] === 'BreadcrumbList').itemListElement.at(-1).item, siteUrl + path);
      const faq = schemas.find(s => s['@type'] === 'FAQPage');
      assert.equal(faq.inLanguage, lang);
      const alias = faq.mainEntity.find(question => question.name.includes('Nuru energie'));
      assert.match(alias?.acceptedAnswer.text, slug === 'nuruApi' ? /NURU.*billProductCode/ : /NURU/);
      const visible = main.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]*>/g, '').replaceAll('&quot;', '"');
      for (const { name, acceptedAnswer } of faq.mainEntity) {
        assert.ok(visible.includes(name));
        assert.ok(visible.includes(acceptedAnswer.text));
      }
      if (slug === 'nuruApi') {
        assert.ok(visible.includes('POST /bill-products/NURU/account-lookup'));
        assert.ok(visible.includes('POST /bill-payments'));
        assert.ok(visible.includes('"billProductCode": "NURU"'));
        assert.ok(visible.includes('receipt.directCredit'));
        assert.ok(main.includes(`href="https://web.fondeka.com/api-guides?lang=${lang}&amp;doc=bill-payments"`));
      } else {
        assert.match(visible, lang === 'fr' ? /Comment payer.*NURU/ : /How to pay.*NURU/);
        assert.match(visible, lang === 'fr' ? /code client/ : /customer code/);
        assert.match(visible, lang === 'fr' ? /aucun jeton/ : /no token/);
      }
    }
  }
});

test('bill payment API and NURU guides stay accessible to mobile visitors and Googlebot', { skip: !testBaseUrl }, async () => {
  const agents = [
    'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Version/18.0 Mobile/15E148 Safari/604.1',
    'Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 Chrome/131.0 Mobile Safari/537.36',
    'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)',
  ];
  for (const agent of agents) {
    for (const method of ['GET', 'HEAD']) {
      for (const path of ['/bill-payment-api', ...Object.values(nuruGuides)]) {
        const response = await fetch(`${testBaseUrl}${path}?lang=fr`, { method, redirect: 'manual', headers: { 'User-Agent': agent } });
        assert.equal(response.status, 200, path);
        assert.equal(response.headers.get('location'), null);
      }
    }
  }
});

test('sitemap publishes both languages of the bill payment API and NURU guides', { skip: !testBaseUrl }, async () => {
  const response = await fetch(`${testBaseUrl}/sitemap.xml`);
  assert.equal(response.status, 200);
  const xml = await response.text();
  const entries = xml.match(/<url>[\s\S]*?<\/url>/g);
  for (const slug of ['billPaymentApi', ...Object.keys(nuruGuides)]) {
    for (const lang of ['en', 'fr']) {
      const url = siteUrl + servicePath(slug, lang);
      const matches = entries.filter(entry => entry.includes(`<loc>${url}</loc>`));
      assert.equal(matches.length, 1, url);
      assert.ok(matches[0].includes(`<lastmod>${serviceSeo[slug].lastModified}T00:00:00.000Z</lastmod>`));
      for (const alternate of ['en', 'fr']) {
        assert.ok(matches[0].includes(`hreflang="${alternate}" href="${siteUrl}${servicePath(slug, alternate)}"`));
      }
    }
  }
});
