import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
import { createServer } from 'node:http';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import vm from 'node:vm';
import test from 'node:test';

const require = createRequire(import.meta.url);
const moduleUrl = source => `data:text/javascript;base64,${Buffer.from(source).toString('base64')}`;
const readSource = path => readFileSync(new URL(path, import.meta.url), 'utf8');
const modules = Object.fromEntries(['websiteMaintenance', 'appStores', 'business', 'paymentApiContent', 'language'].map(name => [
  name, moduleUrl(readSource(`../src/lib/${name}.js`)),
]));
const { isMaintenancePublicPath, normalizeMaintenanceStatus, readWebsiteMaintenance, renderMaintenanceHtml } = await import(modules.websiteMaintenance);
const nextServerUrl = pathToFileURL(require.resolve('next/server.js')).href;
const { NextRequest } = await import(nextServerUrl);
const replaceImports = source => source
  .replace("from 'next/server'", `from ${JSON.stringify(nextServerUrl)}`)
  .replace(/from '(?:\.\/lib\/|@\/lib\/)([^']+)'/g, (match, name) => `from ${JSON.stringify(modules[name])}`);
const { middleware } = await import(moduleUrl(replaceImports(readSource('../src/middleware.js'))));
const { GET: proxyStatus } = await import(moduleUrl(replaceImports(readSource('../src/app/api/maintenance/route.js'))));
const on = { maintenanceRequired: true, maintenanceTitle: 'Scheduled work', maintenanceMessage: 'Please check again soon.' };
const off = { maintenanceRequired: false, maintenanceTitle: '', maintenanceMessage: '' };
const iphone = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Version/18.0 Mobile/15E148 Safari/604.1';
const android = 'Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 Chrome/131.0 Mobile Safari/537.36';
const request = (path, headers = {}, method = 'GET') => new NextRequest(`https://www.fondeka.com${path}`, { headers, method });

async function withBackend(value, run) {
  const original = globalThis.fetch;
  const calls = [];
  globalThis.fetch = async (...args) => {
    calls.push(args);
    if (value instanceof Error) throw value;
    return Response.json(value);
  };
  try { await run(calls); } finally { globalThis.fetch = original; }
}

test('old and new email home links use the app opener when a browser intercepts the link', async () => {
  await withBackend(off, async () => {
    for (const [path, query] of [
      ['/HomeScreen', '?target=home'],
      ['/HomeScreen?source=email', '?target=home&source=email'],
      ['/HomeScreen?source=email&target=other&secret=test', '?target=home&source=email'],
    ]) {
      const response = await middleware(request(path, { 'user-agent': 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) Mobile' }));
      assert.equal(response.status, 307);
      assert.equal(response.headers.get('location'), 'https://www.fondeka.com/open' + query);
      assert.equal((await middleware(request('/open' + query))).headers.get('location'), null);
    }
    assert.equal((await middleware(request('/HomeScreen?source=push'))).headers.get('location'), null);
  });
  await withBackend(on, async () => {
    assert.equal((await middleware(request('/HomeScreen?source=email'))).status, 503);
  });
});

test('only legal and support page families bypass maintenance', () => {
  for (const path of ['/privacy', '/end-user-agreement/', '/compliance', '/support', '/support/contact']) assert.ok(isMaintenancePublicPath(path));
  for (const path of ['/', '/business', '/docs', '/docs/faq', '/open', '/install/android', '/bill-payment-api', '/privacy-settings', '/supporting']) assert.equal(isMaintenancePublicPath(path), false);
});

test('the public status requires an actual boolean and strips private fields', () => {
  for (const value of [null, {}, { maintenanceRequired: 'false' }, { maintenanceRequired: 1 }]) assert.equal(normalizeMaintenanceStatus(value), null);
  assert.deepEqual(normalizeMaintenanceStatus({ ...off, rules: ['private'], accountIds: [7] }), off);
  assert.deepEqual(normalizeMaintenanceStatus({ maintenanceRequired: true, maintenanceTitle: ' Pause ', maintenanceMessage: ' Line one.\nLine two. ' }), {
    maintenanceRequired: true, maintenanceTitle: 'Pause', maintenanceMessage: 'Line one.\nLine two.',
  });
});

test('backend reads are anonymous, localized, uncached and bounded', async () => {
  let observed;
  const result = await readWebsiteMaintenance('fr', {
    statusUrl: 'https://example.test/public/website-maintenance',
    fetchImpl: async (url, options) => { observed = { url, options }; return Response.json(on); },
  });
  assert.deepEqual(result, on);
  assert.equal(observed.url, 'https://example.test/public/website-maintenance');
  assert.deepEqual(observed.options.headers, { Accept: 'application/json', 'Accept-Language': 'fr' });
  assert.equal(observed.options.cache, 'no-store');
  assert.equal(observed.options.redirect, 'error');
  assert.ok(observed.options.signal instanceof AbortSignal);
  for (const fetchImpl of [
    async () => new Response('', { status: 503 }),
    async () => new Response('not json'),
    async () => Response.json({}),
    async () => { throw new Error('backend unavailable'); },
    (url, { signal }) => new Promise((resolve, reject) => signal.addEventListener('abort', () => reject(new Error('timeout')), { once: true })),
  ]) assert.equal(await readWebsiteMaintenance('en', { fetchImpl, timeoutMs: 5 }), null);
});

test('maintenance HTML localizes legal links and escapes backend copy and query parameters', () => {
  for (const lang of ['en', 'fr']) {
    const html = renderMaintenanceHtml(lang, {
      ...on, maintenanceTitle: '<script>alert("x")</script>', maintenanceMessage: 'First line.\n<iframe src="evil"></iframe>',
    }, new URLSearchParams({ lang, campaign: '\"><img src=x onerror=alert(1)>', _rsc: 'internal' }));
    assert.ok(html.includes(`<html lang="${lang}">`));
    assert.ok(html.includes(lang === 'fr' ? '<title>Maintenance en cours | Fondeka</title>' : '<title>Under maintenance | Fondeka</title>'));
    assert.equal((html.match(/<h1>/g) || []).length, 1);
    for (const path of ['/end-user-agreement', '/privacy', '/compliance', '/support']) assert.ok(html.includes(`href="${path}?lang=${lang}"`));
    assert.ok(html.includes('&lt;script&gt;'));
    assert.ok(!html.includes('<iframe'));
    assert.ok(!html.includes('<img src=x'));
    assert.ok(!html.includes('_rsc='));
    assert.ok(!html.includes('web.fondeka.com'));
    assert.ok(!html.includes('noindex'));
  }
});

test('maintenance takes priority over marketing, docs and app-store redirects for every visitor', async () => {
  await withBackend(on, async calls => {
    for (const agent of ['Mozilla/5.0', iphone, android, 'Googlebot/2.1 (+http://www.google.com/bot.html)']) {
      for (const path of ['/', '/business', '/bills/socodee', '/docs', '/docs/faq', '/open', '/install/android', '/bill-payment-api']) {
        const response = await middleware(request(`${path}?lang=fr`, { 'User-Agent': agent }));
        assert.equal(response.status, 503, path);
        assert.equal(response.headers.get('location'), null);
        assert.equal(response.headers.get('Retry-After'), '60');
        assert.match(response.headers.get('Cache-Control'), /no-store/);
        assert.equal(response.headers.get('Content-Language'), 'fr');
        assert.match(await response.text(), /<h1>Scheduled work<\/h1>/);
      }
    }
    assert.equal(calls.length, 32);
    const head = await middleware(request('/business', {}, 'HEAD'));
    assert.equal(head.status, 503);
    assert.equal(await head.text(), '');
  });
});

test('legal and support pages are independent of maintenance and backend availability', async () => {
  await withBackend(new Error('legal pages must not make a status request'), async calls => {
    for (const path of ['/end-user-agreement', '/privacy', '/compliance', '/support']) {
      for (const agent of [iphone, android, 'Mozilla/5.0']) {
        const response = await middleware(request(path, { 'User-Agent': agent }));
        assert.equal(response.headers.get('x-middleware-next'), '1');
        assert.equal(response.headers.get('location'), null);
      }
    }
    assert.equal(calls.length, 0);
  });
});

test('maintenance respects explicit language and saved preference', async () => {
  await withBackend(on, async () => {
    const headers = { Cookie: 'fondeka_language=fr', 'Accept-Language': 'en' };
    assert.equal((await middleware(request('/business', headers))).headers.get('Content-Language'), 'fr');
    assert.equal((await middleware(request('/business?lang=en', headers))).headers.get('Content-Language'), 'en');
  });
});

test('confirmed recovery restores existing redirects and Android handoff does not loop', async () => {
  await withBackend(off, async () => {
    assert.equal((await middleware(request('/business'))).headers.get('x-middleware-next'), '1');
    const docs = await middleware(request('/docs?lang=fr&lesson=authentication'));
    assert.equal(docs.status, 308);
    assert.match(docs.headers.get('location'), /web\.fondeka\.com\/api-guides\?lang=fr&lesson=authentication/);
    const mobile = await middleware(request('/', { 'User-Agent': android }));
    assert.equal(mobile.status, 307);
    assert.match(mobile.headers.get('location'), /\/install\/android$/);
    const handoff = await middleware(request('/install/android', { 'User-Agent': android }));
    assert.equal(handoff.headers.get('x-middleware-next'), '1');
  });
  await withBackend(new Error('unknown'), async () => {
    assert.equal((await middleware(request('/business'))).headers.get('x-middleware-next'), '1');
  });
});

test('the same-origin proxy never turns an unknown backend response into a recovery flag', async () => {
  await withBackend({ ...on, rules: ['private'] }, async calls => {
    const response = await proxyStatus(new Request('https://www.fondeka.com/api/maintenance?lang=fr'));
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), on);
    assert.equal(calls[0][1].headers['Accept-Language'], 'fr');
    assert.match(response.headers.get('Cache-Control'), /no-store/);
  });
  await withBackend({}, async () => {
    const response = await proxyStatus(new Request('https://www.fondeka.com/api/maintenance'));
    assert.equal(response.status, 503);
    assert.deepEqual(await response.json(), { status: 'unavailable' });
  });
});

test('maintenance recovery polling reloads only after an explicit successful false', async () => {
  let poll;
  let reloads = 0;
  let result = on;
  const context = {
    AbortController, setTimeout, clearTimeout,
    document: { hidden: false, documentElement: { lang: 'fr' }, addEventListener() {} },
    window: { setTimeout, clearTimeout, setInterval: callback => { poll = callback; }, addEventListener() {}, location: { reload: () => { reloads++; } } },
    fetch: async () => { if (result instanceof Error) throw result; return Response.json(result); },
  };
  vm.runInNewContext(readSource('../public/maintenance-recovery.js'), context);
  for (const value of [on, {}, { maintenanceRequired: 'false' }, new Error('offline')]) { result = value; await poll(); }
  assert.equal(reloads, 0);
  result = off; await poll();
  assert.equal(reloads, 1);
});

const integration = process.env.MAINTENANCE_INTEGRATION === '1';
test('production HTTP gate, exemptions, infrastructure and recovery work against an isolated backend', { skip: !integration, timeout: 60000 }, async () => {
  let enabled = false;
  let invalid = false;
  let backendReads = 0;
  let edition = 1;
  const backend = createServer((request, response) => {
    if (request.url.startsWith('/public/terms-of-use?')) {
      const locale = new URL(request.url, 'http://localhost').searchParams.get('lang');
      response.setHeader('Content-Type', 'application/json');
      if (!edition) { response.writeHead(503); response.end(); return; }
      response.end(JSON.stringify({
        version: edition, locale,
        document: {
          title: 'Agreement ' + locale + ' ' + edition, company: 'Fondeka',
          articles: [{ title: 'Purpose', paragraphs: ['Body'], steps: ['First step'], afterSteps: ['Last paragraph'] }],
        },
      }));
      return;
    }
    backendReads++;
    const french = request.headers['accept-language'] === 'fr';
    response.setHeader('Content-Type', 'application/json');
    response.end(JSON.stringify(invalid ? {} : { maintenanceRequired: enabled, maintenanceTitle: enabled ? (french ? 'Travaux programmés' : 'Scheduled work') : '', maintenanceMessage: '' }));
  });
  await new Promise(resolve => backend.listen(0, '127.0.0.1', resolve));
  const reservation = createServer();
  await new Promise(resolve => reservation.listen(0, '127.0.0.1', resolve));
  const port = reservation.address().port;
  await new Promise(resolve => reservation.close(resolve));
  const base = `http://127.0.0.1:${port}`;
  const next = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'start', '--hostname', '127.0.0.1', '--port', String(port)], {
    cwd: new URL('..', import.meta.url),
    env: { ...process.env,
      WEBSITE_TERMS_URL: 'http://127.0.0.1:' + backend.address().port + '/public/terms-of-use',
      WEBSITE_MAINTENANCE_STATUS_URL: `http://127.0.0.1:${backend.address().port}/public/website-maintenance` },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  let output = '';
  next.stdout.on('data', chunk => { output += chunk; });
  next.stderr.on('data', chunk => { output += chunk; });
  try {
    for (let attempt = 0; !output.includes('Ready in'); attempt++) {
      if (next.exitCode !== null || attempt >= 100) throw new Error(`Preview failed: ${output}`);
      await new Promise(resolve => setTimeout(resolve, 100));
    }
    const normal = await fetch(`${base}/bill-payment-api?lang=en`);
    assert.equal(normal.status, 200);
    assert.match(await normal.text(), /Business API for utility bill payments in DR Congo/);
    enabled = true;
    for (const path of ['/', '/business', '/bills/socodee', '/bills/nuru', '/docs', '/docs/faq', '/bill-payment-api', '/bill-payment-api/nuru', '/open', '/install/android']) {
      const response = await fetch(`${base}${path}?lang=fr`, { redirect: 'manual', headers: { 'User-Agent': iphone } });
      assert.equal(response.status, 503, path);
      assert.equal(response.headers.get('location'), null);
      assert.equal(response.headers.get('retry-after'), '60');
      assert.match(await response.text(), /<html lang="fr">[\s\S]*Maintenance en cours[\s\S]*<h1>Travaux programmés<\/h1>/);
    }
    const head = await fetch(`${base}/business`, { method: 'HEAD' });
    assert.equal(head.status, 503); assert.equal(await head.text(), '');
    for (const path of ['/end-user-agreement?lang=fr', '/privacy?lang=fr', '/compliance', '/support', '/logo-icon.svg', '/maintenance-recovery.js', '/robots.txt', '/sitemap.xml', '/apple-app-site-association']) {
      const before = backendReads;
      const response = await fetch(`${base}${path}`, { redirect: 'manual', headers: { 'User-Agent': iphone } });
      assert.equal(response.status, 200, path);
      assert.equal(backendReads, before, `no maintenance check for ${path}`);
    }
    for (const language of ['fr', 'en']) {
      const url = base + '/end-user-agreement?lang=' + language;
      for (edition of [1, 2]) {
        const response = await fetch(url);
        const html = await response.text();
        assert.equal(response.status, 200);
        assert.ok(html.includes('Agreement ' + language + ' ' + edition));
        assert.match(html, /First step/);
        assert.match(html, /Last paragraph/);
      }
      edition = 0;
      const archive = await (await fetch(url)).text();
      assert.match(archive, language === 'fr' ? /Version archivée/ : /Archived copy/);
      assert.match(archive, /Article 23/);
    }
    const proxy = await fetch(`${base}/api/maintenance?lang=fr`);
    assert.equal(proxy.status, 200);
    assert.deepEqual(await proxy.json(), { maintenanceRequired: true, maintenanceTitle: 'Travaux programmés', maintenanceMessage: '' });
    enabled = false;
    const recovered = await fetch(`${base}/bill-payment-api?lang=fr`);
    assert.equal(recovered.status, 200);
    assert.match(await recovered.text(), /API Business pour le paiement de factures en RDC/);
    invalid = true;
    assert.equal((await fetch(`${base}/api/maintenance`)).status, 503);
    assert.equal((await fetch(`${base}/business`)).status, 200);
  } finally {
    next.kill('SIGTERM');
    await once(next, 'exit');
    backend.closeAllConnections();
    await new Promise(resolve => backend.close(resolve));
  }
});
