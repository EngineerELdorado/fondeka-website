import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import { businessAppUrl } from '@/lib/business';
import { billPaymentApiContent } from '@/lib/billPaymentApiContent';
import { paymentApiLanguage } from '@/lib/paymentApiContent';
import { createMetadata, createServiceSchema, servicePath, siteUrl } from '@/lib/seo';

export function generateMetadata({ searchParams }) {
  return createMetadata('billPaymentApi', paymentApiLanguage(searchParams.lang));
}

export default function BillPaymentApiPage({ searchParams }) {
  const lang = paymentApiLanguage(searchParams.lang);
  const copy = billPaymentApiContent[lang];
  const url = `${siteUrl}${servicePath('billPaymentApi', lang)}`;
  const breadcrumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: copy.home, item: siteUrl },
      { '@type': 'ListItem', position: 2, name: copy.business, item: `${siteUrl}${servicePath('business', lang)}` },
      { '@type': 'ListItem', position: 3, name: copy.title, item: url },
    ],
  };
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: lang,
    mainEntity: copy.faqs.map(({ q, a }) => ({
      '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };

  return (
    <main lang={lang}>
      <section className="section gradient-hero">
        <div className="container-pad">
          <nav aria-label={lang === 'fr' ? 'Fil d’Ariane' : 'Breadcrumb'} className="mb-8 text-sm text-gray-600">
            <Link href={`/business?lang=${lang}`} className="underline underline-offset-4">{copy.business}</Link>
          </nav>
          <div className="grid items-start gap-10 lg:grid-cols-[1.4fr_1fr]">
            <div className="min-w-0">
              <p className="kicker">{copy.kicker}</p>
              <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight md:text-5xl">{copy.title}</h1>
              <p className="mt-5 text-lg leading-relaxed text-gray-700">{copy.intro}</p>
              <p className="mt-4 leading-relaxed text-gray-600">{copy.audience}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href={businessAppUrl} className="btn btn-primary">{copy.portal}</a>
                <Link href={`/support?lang=${lang}`} className="btn btn-ghost">{copy.contact}</Link>
              </div>
            </div>
            <aside className="rounded-2xl border border-fondeka-mint/40 bg-white p-6 shadow-soft">
              <h2 className="text-xl font-bold">{copy.overviewTitle}</h2>
              <dl className="mt-5 divide-y divide-fondeka-mint/30">
                {copy.overview.map(([title, body]) => (
                  <div key={title} className="py-4 first:pt-0">
                    <dt className="font-semibold">{title}</dt>
                    <dd className="mt-2 leading-relaxed text-gray-700">{body}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 text-sm leading-relaxed text-gray-600">{copy.availability}</p>
            </aside>
          </div>
          <nav aria-label={copy.jumpLabel} className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-fondeka-green">
            <a href="#billers" className="underline underline-offset-4">{copy.billersLink}</a>
            <a href="#integration" className="underline underline-offset-4">{copy.workflowLink}</a>
            <a href="#questions" className="underline underline-offset-4">{copy.faqLink}</a>
          </nav>
        </div>
      </section>

      <section id="billers" className="section scroll-mt-24">
        <div className="container-pad">
          <h2 className="h max-w-3xl">{copy.billersTitle}</h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-gray-700">{copy.billersIntro}</p>
          <nav aria-label={copy.billersLink} className="mt-6 flex flex-wrap gap-3">
            {copy.providers.map((provider) => (
              <a key={provider.id} href={`#${provider.id}`} className="rounded-full border border-fondeka-green/25 px-4 py-2 text-sm font-semibold text-fondeka-green hover:bg-fondeka-light">{provider.name}</a>
            ))}
          </nav>
          <div className="mt-8 grid items-start gap-6 lg:grid-cols-2">
            {copy.providers.map((provider) => (
              <article id={provider.id} key={provider.id} className="scroll-mt-24 rounded-2xl border border-fondeka-mint/40 bg-white p-6 md:p-8">
                <p className="text-sm font-semibold text-fondeka-green">{provider.market}</p>
                <h3 className="mt-3 text-2xl font-bold tracking-tight">{provider.title}</h3>
                <p className="mt-4 leading-relaxed text-gray-700">{provider.body}</p>
                <dl className="mt-6 space-y-5 border-t border-fondeka-mint/30 pt-5">
                  <div>
                    <dt className="font-semibold">{copy.accountLabel}</dt>
                    <dd className="mt-2 leading-relaxed text-gray-700">{provider.account}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold">{copy.resultLabel}</dt>
                    <dd className="mt-2 leading-relaxed text-gray-700">{provider.result}</dd>
                  </div>
                </dl>
                {provider.guide && (
                  <Link href={servicePath(provider.guide, lang)} className="mt-5 inline-block font-semibold text-fondeka-green underline underline-offset-4">
                    {provider.guideLabel}
                  </Link>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-fondeka-light">
        <div className="container-pad">
          <h2 className="h max-w-3xl">{copy.featuresTitle}</h2>
          <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {copy.features.map((feature) => (
              <article key={feature.title}>
                <h3 className="text-lg font-bold">{feature.title}</h3>
                <p className="mt-3 leading-relaxed text-gray-700">{feature.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="integration" className="section scroll-mt-24">
        <div className="container-pad max-w-4xl">
          <h2 className="h">{copy.workflowTitle}</h2>
          <ol className="mt-8 list-decimal space-y-7 pl-6 marker:font-bold marker:text-fondeka-green">
            {copy.steps.map((step) => (
              <li key={step.title} className="pl-3">
                <h3 className="text-lg font-bold">{step.title}</h3>
                <p className="mt-3 leading-relaxed text-gray-700">{step.body}</p>
              </li>
            ))}
          </ol>
          <h2 className="mt-12 text-2xl font-bold">{copy.pricingTitle}</h2>
          <p className="mt-4 leading-relaxed text-gray-700">{copy.pricingBody}</p>
          <Link href={`/support?lang=${lang}`} className="mt-5 inline-block font-semibold text-fondeka-green underline underline-offset-4">{copy.contact}</Link>
        </div>
      </section>

      <section id="questions" className="section scroll-mt-24 border-y border-fondeka-mint/30">
        <div className="container-pad max-w-4xl">
          <h2 className="h">{copy.faqTitle}</h2>
          <div className="mt-6 divide-y divide-fondeka-mint/30">
            {copy.faqs.map((faq) => (
              <article key={faq.q} className="py-6">
                <h3 className="text-lg font-bold">{faq.q}</h3>
                <p className="mt-3 leading-relaxed text-gray-700">{faq.a}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-fondeka-light">
        <div className="container-pad max-w-4xl">
          <h2 className="h">{copy.ctaTitle}</h2>
          <p className="mt-4 leading-relaxed text-gray-700">{copy.ctaBody}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={businessAppUrl} className="btn btn-primary">{copy.portal}</a>
            <Link href={`/support?lang=${lang}`} className="btn btn-ghost">{copy.contact}</Link>
          </div>
          <p className="mt-8"><Link href={`/business?lang=${lang}`} className="text-fondeka-green underline underline-offset-4">{copy.relatedLink}</Link></p>
          <p className="mt-4"><Link href={`/bills?lang=${lang}`} className="text-fondeka-green underline underline-offset-4">{copy.consumerLink}</Link></p>
        </div>
      </section>

      <JsonLd data={createServiceSchema('billPaymentApi', lang)} />
      <JsonLd data={breadcrumbs} />
      <JsonLd data={faqSchema} />
    </main>
  );
}
