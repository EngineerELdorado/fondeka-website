import { cache } from 'react';
import { readTerms } from '@/lib/termsOfUse';
import fr from '@/content/terms-of-use.fr.json';
import en from '@/content/terms-of-use.en.json';
import { termsLanguage } from '@/lib/language';
import { siteUrl } from '@/lib/seo';

export const dynamic = 'force-dynamic';
const load = cache(async lang => (await readTerms(lang)) || { document: { fr, en }[lang], version: null });
const languageUrls = {
    fr: '/end-user-agreement?lang=fr',
    en: '/end-user-agreement?lang=en',
    'x-default': '/end-user-agreement?lang=fr',
};

export async function generateMetadata({ searchParams }) {
    const lang = termsLanguage(searchParams.lang);
    const { document: terms } = await load(lang);
    const title = `${terms.title} | Fondeka`;
    const description = terms.articles[0].paragraphs[0];
    return {
        title,
        description,
        alternates: { canonical: languageUrls[lang], languages: languageUrls },
        openGraph: {
            title,
            description,
            url: `${siteUrl}${languageUrls[lang]}`,
            locale: lang === 'fr' ? 'fr_CD' : 'en_US',
            alternateLocale: lang === 'fr' ? 'en_US' : 'fr_CD',
            type: 'website',
        },
        twitter: { title, description },
    };
}

export default async function TermsOfUsePage({ searchParams }) {
    const lang = termsLanguage(searchParams.lang);
    const { document: terms, version } = await load(lang);

    return (
        <main lang={lang} className="section">
            <div className="container-pad">
                <article className="mx-auto max-w-3xl" aria-labelledby="terms-title">
                    <h1 id="terms-title" className="text-3xl font-bold leading-tight md:text-4xl">{terms.title}</h1>
                    <p className="mt-3 font-semibold text-gray-700">{terms.company}{version && (' · v' + version)}</p>
                    {!version && (
                        <p role="status" className="mt-4 rounded-lg bg-amber-50 p-4 text-amber-950">
                            {lang === 'fr'
                                ? 'Version archivée. La version actuelle est momentanément indisponible. Actualisez la page pour réessayer.'
                                : 'Archived copy. The current version is temporarily unavailable. Refresh to try again.'}
                        </p>
                    )}
                    <div className="mt-8 grid gap-6">
                        {terms.articles.map((article, index) => (
                            <section key={index} id={`article-${index + 1}`} aria-labelledby={`article-${index + 1}-title`} className="card scroll-mt-28">
                                <h2 id={`article-${index + 1}-title`} className="text-lg font-semibold">{article.title}</h2>
                                <div className="mt-4 space-y-4 leading-relaxed text-gray-700">
                                    {article.paragraphs.map((paragraph, i) => <p key={i}>{paragraph}</p>)}
                                    {article.steps && (
                                        <ol className="list-decimal space-y-2 pl-6">
                                            {article.steps.map((step, i) => <li key={i}>{step}</li>)}
                                        </ol>
                                    )}
                                    {article.afterSteps?.map((paragraph, i) => <p key={i}>{paragraph}</p>)}
                                </div>
                            </section>
                        ))}
                    </div>
                </article>
            </div>
        </main>
    );
}
