import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import { createServiceSchema, servicePath, siteUrl } from '@/lib/seo';

export default function NuruGuide({ lang, service, copy, actions, children }) {
  const isApi = service === 'nuruApi';
  const parentPath = servicePath(isApi ? 'billPaymentApi' : 'bills', lang);
  const relatedPath = servicePath(isApi ? 'nuru' : 'nuruApi', lang);
  const schema = createServiceSchema(service, lang);
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Fondeka', item: siteUrl },
      { '@type': 'ListItem', position: 2, name: copy.parent, item: siteUrl + parentPath },
      { '@type': 'ListItem', position: 3, name: schema.name, item: schema.url },
    ],
  };
  const faq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: lang,
    mainEntity: copy.faqs.map(({ q, a }) => ({
      '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };

  return (
    <main lang={lang}>
      <section className="gradient-hero py-10 md:py-16">
        <div className="container-pad">
          <nav aria-label={lang === 'fr' ? 'Fil d’Ariane' : 'Breadcrumb'} className="flex flex-wrap gap-2 text-sm text-gray-600">
            <Link href={parentPath} className="underline underline-offset-4">{copy.parent}</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">NURU</span>
          </nav>
          <div className="mt-8 grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
            <div className="min-w-0">
              <p className="kicker font-semibold">{copy.kicker}</p>
              <h1 className="mt-3 text-3xl font-extrabold tracking-tight md:text-5xl md:leading-tight">{copy.title}</h1>
              <p className="mt-4 text-lg leading-relaxed text-gray-700">{copy.intro}</p>
              <div className="mt-6 flex flex-wrap gap-3">{actions}</div>
            </div>
            <section className="rounded-2xl border border-fondeka-mint/40 bg-white p-6 shadow-soft md:p-8">
              <h2 className="text-xl font-bold tracking-tight md:text-2xl">{copy.stepsTitle}</h2>
              <ol className="mt-5 list-decimal space-y-4 pl-5 leading-relaxed text-gray-700 marker:font-bold marker:text-fondeka-green">
                {copy.steps.map(step => <li className="pl-2" key={step}>{step}</li>)}
              </ol>
              <p className="mt-5 border-t border-fondeka-mint/40 pt-4 text-sm font-semibold leading-relaxed">{copy.notice}</p>
            </section>
          </div>
        </div>
      </section>

      {children}

      <section className="container-pad max-w-4xl py-12 md:py-16">
        <h2 className="h">{copy.questions}</h2>
        <div className="mt-4 divide-y divide-fondeka-mint/30">
          {copy.faqs.map(({ q, a }) => (
            <article key={q} className="py-5">
              <h3 className="text-lg font-bold">{q}</h3>
              <p className="mt-2 leading-relaxed text-gray-700">{a}</p>
            </article>
          ))}
        </div>
        <Link href={`/support?lang=${lang}`} className="font-semibold text-fondeka-green underline underline-offset-4">{copy.support}</Link>
        <aside className="mt-10 rounded-2xl bg-fondeka-light p-6">
          <h2 className="text-xl font-bold">{copy.relatedTitle}</h2>
          <Link href={relatedPath} className="mt-3 inline-block font-semibold text-fondeka-green underline underline-offset-4">{copy.relatedLink}</Link>
        </aside>
      </section>

      <JsonLd data={schema} />
      <JsonLd data={breadcrumb} />
      <JsonLd data={faq} />
    </main>
  );
}
