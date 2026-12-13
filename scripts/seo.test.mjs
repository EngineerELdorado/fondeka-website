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
    assert.ok(metadata.title.toLowerCase().includes('stablecoin'));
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
    assert.match(metadata.description, /SOCODEE/);
    assert.match(metadata.description, /REGIDESO/);
    assert.ok(!/guaranteed|number one|instant|garanti|meilleur/i.test(metadata.description));
  }
  assert.equal(serviceSeo.billPaymentApi.lastModified, '2026-12-04');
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

test('bill-payment Business API stays accessible to mobile visitors and Googlebot', { skip: !testBaseUrl }, async () => {
  const agents = [
    'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Version/18.0 Mobile/15E148 Safari/604.1',
    'Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 Chrome/131.0 Mobile Safari/537.36',
    'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)',
  ];
  for (const agent of agents) {
    for (const method of ['GET', 'HEAD']) {
      const response = await fetch(`${testBaseUrl}/bill-payment-api?lang=fr`, { method, redirect: 'manual', headers: { 'User-Agent': agent } });
      assert.equal(response.status, 200);
      assert.equal(response.headers.get('location'), null);
    }
  }
});

test('sitemap publishes both localized bill-payment Business API URLs', { skip: !testBaseUrl }, async () => {
  const response = await fetch(`${testBaseUrl}/sitemap.xml`);
  assert.equal(response.status, 200);
  const xml = await response.text();
  for (const lang of ['en', 'fr']) {
    const entry = xml.match(new RegExp(`<url>\\s*<loc>${siteUrl}/bill-payment-api\\?lang=${lang}</loc>[\\s\\S]*?</url>`))?.[0];
    assert.ok(entry, `sitemap contains ${lang}`);
    assert.match(entry, /<lastmod>2026-12-04T00:00:00\.000Z<\/lastmod>/);
    for (const alternate of ['en', 'fr']) {
      assert.ok(entry.includes(`hreflang="${alternate}" href="${siteUrl}/bill-payment-api?lang=${alternate}"`));
    }
  }
});
