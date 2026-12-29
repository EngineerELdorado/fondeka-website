// Server-only. The legal page remains available during maintenance even if the API is offline.
export async function readTerms(lang, {
    fetchImpl = fetch,
    endpoint = process.env.WEBSITE_TERMS_URL || 'https://api.fondeka.com/public/terms-of-use',
    timeoutMs = 5000,
} = {}) {
    const locale = lang === 'en' ? 'en' : 'fr';
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), timeoutMs);
    try {
        const url = new URL(endpoint);
        url.searchParams.set('lang', locale);
        const response = await fetchImpl(url.toString(), {
            cache: 'no-store', redirect: 'error', signal: controller.signal,
            headers: { Accept: 'application/json' },
        });
        if (!response.ok) return null;
        const data = await response.json();
        const doc = data?.document;
        const text = value => typeof value === 'string' && value.trim().length > 0;
        const lines = values => Array.isArray(values) && values.every(text);
        if (data?.locale !== locale || !Number.isSafeInteger(data.version) || data.version < 1
            || !text(doc?.title) || !text(doc.company) || !Array.isArray(doc.articles) || !doc.articles.length
            || !doc.articles.every(a => text(a?.title) && lines(a.paragraphs) && a.paragraphs.length > 0
                && (a.steps == null || lines(a.steps)) && (a.afterSteps == null || lines(a.afterSteps)))) return null;
        return data;
    } catch {
        return null;
    } finally {
        clearTimeout(timeout);
    }
}
