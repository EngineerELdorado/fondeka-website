import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const source = readFileSync(new URL('../src/lib/termsOfUse.js', import.meta.url), 'utf8');
const { readTerms } = await import('data:text/javascript;base64,' + Buffer.from(source).toString('base64'));
const document = { title: 'Terms', company: 'Fondeka', articles: [{ title: 'A', paragraphs: ['Body'], steps: ['A'], afterSteps: ['End'] }] };
const edition = { version: 5, locale: 'en', document };

test('requests use the published locale and updates replace earlier versions', async () => {
    for (const locale of ['en', 'fr']) {
        for (const version of [1, 2]) {
            const updated = { version, locale, document };
            const fetchImpl = async (url, opts) => {
                assert.equal(url, 'https://api.example.test/public/terms-of-use?lang=' + locale);
                assert.equal(opts.cache, 'no-store');
                return Response.json(updated);
            };
            assert.deepEqual(await readTerms(locale, { fetchImpl, endpoint: 'https://api.example.test/public/terms-of-use' }), updated);
        }
    }
});

test('wrong language, missing text, failures and timeouts fall back to the marked archive', async () => {
    for (const body of [null, { ...edition, version: 0 }, { ...edition, locale: 'fr' }, { ...edition, document: { ...document, articles: [] } }]) {
        assert.equal(await readTerms('en', { fetchImpl: async () => Response.json(body) }), null);
    }
    assert.equal(await readTerms('fr', { fetchImpl: async () => { throw Error('offline'); } }), null);
    assert.equal(await readTerms('en', { timeoutMs: 1, fetchImpl: (_, { signal }) => new Promise((resolve, reject) => {
        signal.addEventListener('abort', reject);
    }) }), null);
});
