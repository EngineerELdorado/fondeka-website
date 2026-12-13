'use client';
import PendingLicenseProductPage from '@/components/PendingLicenseProductPage';
import { productStatus } from '@/lib/products';
import { useI18n } from '@/lib/i18n';
import { useSearchParams } from 'next/navigation';
import ProductStatusBadge from '@/components/ProductStatusBadge';
import DownloadAppButton from '@/components/DownloadAppButton';

export default function Page(){
  const { t, lang } = useI18n();
  const sp = useSearchParams();

  const fallbackIcon = 'https://plus.unsplash.com/premium_photo-1676679689999-bee60ae55f1f?q=80&w=2532';
  const icon = sp.get('icon') || fallbackIcon;

  if (productStatus('savings') === 'Pending license') {
    return (
      <PendingLicenseProductPage
        title={t('product.savings.title')}
        body={t('product.savings.body')}
        icon={icon}
      />
    );
  }
  const personalOpenedSteps = [
    t('product.savings.personal.opened.steps.1'),
    t('product.savings.personal.opened.steps.2'),
    t('product.savings.personal.opened.steps.3'),
    t('product.savings.personal.opened.steps.4'),
  ];
  const personalOpenedBenefits = [
    t('product.savings.personal.opened.benefits.1'),
    t('product.savings.personal.opened.benefits.2'),
    t('product.savings.personal.opened.benefits.3'),
    t('product.savings.personal.opened.benefits.4'),
  ];
  const personalCompareOpenedPoints = [
    t('product.savings.personal.compare.opened.i1'),
    t('product.savings.personal.compare.opened.i2'),
    t('product.savings.personal.compare.opened.i3'),
  ];
  const personalLockedSteps = [
    t('product.savings.personal.locked.steps.1'),
    t('product.savings.personal.locked.steps.2'),
    t('product.savings.personal.locked.steps.3'),
    t('product.savings.personal.locked.steps.4'),
  ];
  const personalLockedBenefits = [
    t('product.savings.personal.locked.benefits.1'),
    t('product.savings.personal.locked.benefits.2'),
    t('product.savings.personal.locked.benefits.3'),
    t('product.savings.personal.locked.benefits.4'),
  ];
  const personalCompareLockedPoints = [
    t('product.savings.personal.compare.locked.i1'),
    t('product.savings.personal.compare.locked.i2'),
    t('product.savings.personal.compare.locked.i3'),
  ];
  const personalInterestRates = [
    {
      product: t('product.savings.personal.interest.rates.opened.product'),
      rate: t('product.savings.personal.interest.rates.opened.rate'),
    },
    {
      product: t('product.savings.personal.interest.rates.locked90.product'),
      rate: t('product.savings.personal.interest.rates.locked90.rate'),
    },
    {
      product: t('product.savings.personal.interest.rates.locked180.product'),
      rate: t('product.savings.personal.interest.rates.locked180.rate'),
    },
    {
      product: t('product.savings.personal.interest.rates.locked365.product'),
      rate: t('product.savings.personal.interest.rates.locked365.rate'),
    },
  ];
  const personalInterestRules = [
    t('product.savings.personal.interest.rules.1'),
    t('product.savings.personal.interest.rules.2'),
    t('product.savings.personal.interest.rules.3'),
  ];
  const likelembaSteps = [
    t('product.savings.likelemba.steps.1'),
    t('product.savings.likelemba.steps.2'),
    t('product.savings.likelemba.steps.3'),
    t('product.savings.likelemba.steps.4'),
    t('product.savings.likelemba.steps.5'),
  ];
  const likelembaBenefits = [
    t('product.savings.likelemba.benefits.1'),
    t('product.savings.likelemba.benefits.2'),
    t('product.savings.likelemba.benefits.3'),
    t('product.savings.likelemba.benefits.4'),
  ];
  const avecSteps = [
    t('product.savings.avec.steps.1'),
    t('product.savings.avec.steps.2'),
    t('product.savings.avec.steps.3'),
    t('product.savings.avec.steps.4'),
    t('product.savings.avec.steps.5'),
  ];
  const avecBenefits = [
    t('product.savings.avec.benefits.1'),
    t('product.savings.avec.benefits.2'),
    t('product.savings.avec.benefits.3'),
    t('product.savings.avec.benefits.4'),
  ];
  const avecGovernancePoints = [
    t('product.savings.avec.governance.point.1'),
    t('product.savings.avec.governance.point.2'),
    t('product.savings.avec.governance.point.3'),
    t('product.savings.avec.governance.point.4'),
  ];
  const compareLikelembaPoints = [
    t('product.savings.compare.detail.likelemba.i1'),
    t('product.savings.compare.detail.likelemba.i2'),
    t('product.savings.compare.detail.likelemba.i3'),
  ];
  const compareAvecPoints = [
    t('product.savings.compare.detail.avec.i1'),
    t('product.savings.compare.detail.avec.i2'),
    t('product.savings.compare.detail.avec.i3'),
  ];
  const groupSolves = [
    t('product.savings.group.solves.1'),
    t('product.savings.group.solves.2'),
    t('product.savings.group.solves.3'),
    t('product.savings.group.solves.4'),
    t('product.savings.group.solves.5'),
    t('product.savings.group.solves.6'),
  ];
  const groupWorks = [
    t('product.savings.group.how.1'),
    t('product.savings.group.how.2'),
    t('product.savings.group.how.3'),
    t('product.savings.group.how.4'),
  ];
  const groupFeatures = [
    t('product.savings.group.features.1'),
    t('product.savings.group.features.2'),
    t('product.savings.group.features.3'),
    t('product.savings.group.features.4'),
    t('product.savings.group.features.5'),
    t('product.savings.group.features.6'),
  ];
  const groupFrequencies = [
    t('product.savings.group.frequencies.daily'),
    t('product.savings.group.frequencies.weekly'),
    t('product.savings.group.frequencies.biweekly'),
    t('product.savings.group.frequencies.monthly'),
  ];
  const groupRoles = [
    t('product.savings.group.roles.owner'),
    t('product.savings.group.roles.admin'),
    t('product.savings.group.roles.member'),
  ];
  const likelembaDetails = [
    t('product.savings.likelemba.details.1'),
    t('product.savings.likelemba.details.2'),
    t('product.savings.likelemba.details.3'),
    t('product.savings.likelemba.details.4'),
  ];
  const avecDetails = [
    t('product.savings.avec.details.1'),
    t('product.savings.avec.details.2'),
    t('product.savings.avec.details.3'),
    t('product.savings.avec.details.4'),
    t('product.savings.avec.details.5'),
  ];
  const seoSavingsCards = [
    {
      title: t('product.savings.seo.personal.title'),
      body: t('product.savings.seo.personal.body'),
    },
    {
      title: t('product.savings.seo.likelemba.title'),
      body: t('product.savings.seo.likelemba.body'),
    },
    {
      title: t('product.savings.seo.avec.title'),
      body: t('product.savings.seo.avec.body'),
    },
  ];
  const savingsSearchTerms = [
    'Likelemba app Congo',
    'Likelemba app RDC',
    'AVEC savings app',
    'AVEC app Congo',
    'personal savings app Congo',
    'open savings Congo',
    'locked savings Congo',
    'group savings app Africa',
  ];
  const videoLinks = {
    personal: 'https://youtube.com/shorts/E7HvzMzB7tQ',
    personalCompare: 'https://youtube.com/shorts/VNAr4_Z7Bsc',
    likelemba: 'https://youtube.com/shorts/PQrA-T3u2Kg',
    avec: 'https://youtube.com/shorts/XWqJGPvtCyw',
    compare: 'https://youtube.com/shorts/CBaqo9I3piE',
  };
  const toEmbedUrl = (url) => url.replace('https://youtube.com/shorts/', 'https://www.youtube.com/embed/');
  const videos = {
    personal: toEmbedUrl(videoLinks.personal),
    personalCompare: toEmbedUrl(videoLinks.personalCompare),
    likelemba: toEmbedUrl(videoLinks.likelemba),
    avec: toEmbedUrl(videoLinks.avec),
    compare: toEmbedUrl(videoLinks.compare),
  };

  return (
    <main className="section">
      <div className="container-pad grid md:grid-cols-2 gap-10 items-start">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="h">{t('product.savings.title')}</h1>
            <ProductStatusBadge status={productStatus('savings')} />
          </div>

          <p className="mt-3 text-gray-700">{t('product.savings.body')}</p>
          <p className="mt-3 text-gray-700">{t('product.savings.summary')}</p>

          <section className="mt-6 rounded-[28px] border border-fondeka-dark/15 bg-gradient-to-br from-white via-fondeka-light/50 to-white p-5 shadow-[0_18px_38px_rgba(27,67,50,0.08)]">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-fondeka-dark/70">
              {t('product.savings.seo.kicker')}
            </p>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-fondeka-dark">
              {t('product.savings.seo.title')}
            </h2>
            <p className="mt-3 text-sm leading-6 text-gray-700">
              {t('product.savings.seo.body')}
            </p>
            <div className="mt-5 grid gap-3 md:grid-cols-3">
              {seoSavingsCards.map((card) => (
                <article key={card.title} className="rounded-2xl border border-fondeka-dark/10 bg-white p-4">
                  <h3 className="font-semibold text-fondeka-dark">{card.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-gray-700">{card.body}</p>
                </article>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {savingsSearchTerms.map((term) => (
                <span key={term} className="rounded-full border border-fondeka-dark/10 bg-white px-3 py-1.5 text-xs font-bold text-fondeka-dark">
                  {term}
                </span>
              ))}
            </div>
          </section>

          <div className="card mt-6">
            <h2 className="text-xl font-extrabold tracking-tight text-fondeka-dark">{t('product.savings.categories.title')}</h2>
            <ul className="mt-4 space-y-3 text-sm text-gray-700">
              <li><span className="font-extrabold uppercase tracking-[0.14em] text-fondeka-dark">{t('product.savings.categories.label.personal')}</span> {t('product.savings.categories.i1')}</li>
              <li><span className="font-extrabold uppercase tracking-[0.14em] text-fondeka-dark">{t('product.savings.categories.label.opened')}</span> {t('product.savings.categories.i2')}</li>
              <li><span className="font-extrabold uppercase tracking-[0.14em] text-fondeka-dark">{t('product.savings.categories.label.locked')}</span> {t('product.savings.categories.i3')}</li>
              <li><span className="font-extrabold uppercase tracking-[0.14em] text-fondeka-dark">{t('product.savings.categories.label.group')}</span> {t('product.savings.categories.i4')}</li>
            </ul>
          </div>

          <div className="card mt-4">
            <h2 className="text-xl font-extrabold tracking-tight text-fondeka-dark">{t('product.savings.personal.title')}</h2>
            <p className="mt-2 text-sm text-gray-700">{t('product.savings.personal.body')}</p>
            <div className="mt-5 rounded-2xl border border-fondeka-dark/15 bg-gradient-to-br from-white via-fondeka-light/40 to-white p-5">
              <h3 className="text-lg font-extrabold tracking-tight text-fondeka-dark">{t('product.savings.personal.compare.title')}</h3>
              <p className="mt-2 text-sm text-gray-700">{t('product.savings.personal.compare.body')}</p>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <div className="rounded-2xl border border-fondeka-dark/10 bg-white p-4">
                  <h4 className="font-semibold text-fondeka-dark">{t('product.savings.personal.compare.opened.title')}</h4>
                  <ul className="mt-3 space-y-2 text-sm text-gray-700">
                    {personalCompareOpenedPoints.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl border border-fondeka-dark/10 bg-white p-4">
                  <h4 className="font-semibold text-fondeka-dark">{t('product.savings.personal.compare.locked.title')}</h4>
                  <ul className="mt-3 space-y-2 text-sm text-gray-700">
                    {personalCompareLockedPoints.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="mt-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h4 className="font-semibold text-fondeka-dark">{t('product.savings.personal.compare.video.title')}</h4>
                    <p className="mt-1 text-sm text-gray-700">{t('product.savings.personal.compare.video.body')}</p>
                  </div>
                  <a
                    href={videoLinks.personalCompare}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-fondeka-dark underline underline-offset-4"
                  >
                    {t('product.savings.video.watchOnYoutube')}
                  </a>
                </div>
                <div className="mt-4 overflow-hidden rounded-2xl border border-fondeka-dark/20 bg-black aspect-[9/16] max-w-xs shadow-[0_12px_30px_rgba(0,0,0,0.18)]">
                  <iframe
                    src={videos.personalCompare}
                    title={t('product.savings.personal.compare.video.title')}
                    className="h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="card mt-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-xl font-extrabold tracking-tight text-fondeka-dark">{t('product.savings.personal.video.title')}</h3>
                <p className="mt-2 text-sm text-gray-700">{t('product.savings.personal.video.body')}</p>
              </div>
              <a
                href={videoLinks.personal}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-fondeka-dark underline underline-offset-4"
              >
                {t('product.savings.video.watchOnYoutube')}
              </a>
            </div>
            <div className="mt-4 overflow-hidden rounded-2xl border bg-black aspect-[9/16] max-w-xs">
              <iframe
                src={videos.personal}
                title={t('product.savings.personal.video.title')}
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>

          <div className="card mt-4">
            <h2 className="text-xl font-extrabold tracking-tight text-fondeka-dark">{t('product.savings.personal.interest.title')}</h2>
            <p className="mt-2 text-sm text-gray-700">{t('product.savings.personal.interest.body')}</p>
            <div className="mt-5 overflow-hidden rounded-2xl border border-fondeka-dark/15">
              <table className="w-full border-collapse text-left text-sm">
                <thead className="bg-fondeka-light/70 text-fondeka-dark">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-extrabold">{t('product.savings.personal.interest.table.product')}</th>
                    <th scope="col" className="px-4 py-3 font-extrabold">{t('product.savings.personal.interest.table.rate')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-fondeka-dark/10">
                  {personalInterestRates.map((row) => (
                    <tr key={row.product} className="bg-white">
                      <td className="px-4 py-3 text-gray-700">{row.product}</td>
                      <td className="px-4 py-3 font-semibold text-fondeka-dark">{row.rate}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <h3 className="mt-5 font-semibold text-sm">{t('product.savings.personal.interest.how.title')}</h3>
            <ul className="mt-3 space-y-2 text-sm text-gray-700">
              {personalInterestRules.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
            <div className="mt-5 rounded-2xl border border-fondeka-dark/15 bg-fondeka-dark p-4 text-white">
              <h3 className="font-semibold text-white">{t('product.savings.personal.interest.guarantee.title')}</h3>
              <p className="mt-2 text-sm text-white/85">{t('product.savings.personal.interest.guarantee.body')}</p>
            </div>
            <p className="mt-4 text-sm text-gray-700">{t('product.savings.personal.interest.special')}</p>
            <p className="mt-3 text-xs text-gray-500">{t('product.savings.personal.interest.note')}</p>
          </div>

          <div className="card mt-4">
            <h2 className="text-xl font-extrabold tracking-tight text-fondeka-dark">{t('product.savings.personal.opened.title')}</h2>
            <p className="mt-2 text-sm text-gray-700">{t('product.savings.personal.opened.subtitle')}</p>
            <p className="mt-3 text-sm text-gray-700">{t('product.savings.personal.opened.about')}</p>
            <h3 className="mt-4 font-semibold text-sm">{t('product.savings.common.how')}</h3>
            <ol className="mt-3 space-y-2 text-sm text-gray-700 list-decimal list-inside">
              {personalOpenedSteps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <h3 className="mt-4 font-semibold text-sm">{t('product.savings.common.benefits')}</h3>
            <ul className="mt-3 space-y-2 text-sm text-gray-700">
              {personalOpenedBenefits.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-gray-700">{t('product.savings.personal.opened.interest')}</p>
            <p className="mt-3 text-sm text-gray-700">{t('product.savings.personal.opened.withdrawal')}</p>
          </div>

          <div className="card mt-4">
            <h2 className="text-xl font-extrabold tracking-tight text-fondeka-dark">{t('product.savings.personal.locked.title')}</h2>
            <p className="mt-2 text-sm text-gray-700">{t('product.savings.personal.locked.subtitle')}</p>
            <p className="mt-3 text-sm text-gray-700">{t('product.savings.personal.locked.about')}</p>
            <h3 className="mt-4 font-semibold text-sm">{t('product.savings.common.how')}</h3>
            <ol className="mt-3 space-y-2 text-sm text-gray-700 list-decimal list-inside">
              {personalLockedSteps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <h3 className="mt-4 font-semibold text-sm">{t('product.savings.common.benefits')}</h3>
            <ul className="mt-3 space-y-2 text-sm text-gray-700">
              {personalLockedBenefits.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-gray-700">{t('product.savings.personal.locked.interest')}</p>
            <p className="mt-3 text-sm text-gray-700">{t('product.savings.personal.locked.withdrawal')}</p>
          </div>
          <DownloadAppButton className="mt-6 hidden md:block" variant="hero" ctaLabel={t('product.savings.cta')} />
        </div>

        <div className="min-w-0">
          <div className="elevate-hero">
            <div className="hero-sheen rounded-2xl border">
              <img
                src={icon}
                alt={t('product.savings.title')}
                className="w-full h-80 object-cover rounded-2xl"
              />
            </div>
          </div>

          <div className="card mt-6">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-fondeka-dark/70">{t('product.savings.group.kicker')}</p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-fondeka-dark">{t('product.savings.group.title')}</h2>
            <p className="mt-3 text-sm text-gray-700">{t('product.savings.group.body')}</p>
            <p className="mt-3 text-sm text-gray-700">{t('product.savings.group.promise')}</p>

            <div className="mt-5 rounded-2xl border border-fondeka-dark/15 bg-fondeka-light/50 p-4">
              <h3 className="font-semibold text-fondeka-dark">{t('product.savings.group.solves.title')}</h3>
              <ul className="mt-3 grid gap-2 text-sm text-gray-700 sm:grid-cols-2">
                {groupSolves.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>

            <h3 className="mt-5 font-semibold text-sm">{t('product.savings.group.how.title')}</h3>
            <ol className="mt-3 space-y-2 text-sm text-gray-700 list-decimal list-inside">
              {groupWorks.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-fondeka-dark/10 bg-white p-4">
                <h3 className="font-semibold text-fondeka-dark">{t('product.savings.group.frequencies.title')}</h3>
                <ul className="mt-3 space-y-2 text-sm text-gray-700">
                  {groupFrequencies.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-fondeka-dark/10 bg-white p-4">
                <h3 className="font-semibold text-fondeka-dark">{t('product.savings.group.roles.title')}</h3>
                <ul className="mt-3 space-y-2 text-sm text-gray-700">
                  {groupRoles.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <h3 className="mt-5 font-semibold text-sm">{t('product.savings.group.features.title')}</h3>
            <ul className="mt-3 grid gap-2 text-sm text-gray-700 sm:grid-cols-2">
              {groupFeatures.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-gray-700">{t('product.savings.group.activity')}</p>
          </div>

          <div className="card mt-6">
            <h3 className="text-xl font-extrabold tracking-tight text-fondeka-dark">{t('product.savings.likelemba.title')}</h3>
            <p className="mt-2 text-sm text-gray-700">{t('product.savings.likelemba.subtitle')}</p>
            <p className="mt-3 text-sm text-gray-700">{t('product.savings.likelemba.about')}</p>
            <div className="mt-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h4 className="font-semibold text-fondeka-dark">{t('product.savings.likelemba.video.title')}</h4>
                  <p className="mt-1 text-sm text-gray-700">{t('product.savings.likelemba.video.body')}</p>
                </div>
                <a
                  href={videoLinks.likelemba}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-fondeka-dark underline underline-offset-4"
                >
                  {t('product.savings.video.watchOnYoutube')}
                </a>
              </div>
              <div className="mt-4 overflow-hidden rounded-2xl border bg-black aspect-[9/16] max-w-xs">
                <iframe
                  src={videos.likelemba}
                  title={t('product.savings.likelemba.video.title')}
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            </div>
            <h4 className="mt-4 font-semibold text-sm">{t('product.savings.common.how')}</h4>
            <ol className="mt-3 space-y-2 text-sm text-gray-700 list-decimal list-inside">
              {likelembaSteps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <h4 className="mt-4 font-semibold text-sm">{t('product.savings.common.benefits')}</h4>
            <ul className="mt-3 space-y-2 text-sm text-gray-700">
              {likelembaBenefits.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
            <div className="mt-5 rounded-2xl border border-fondeka-dark/10 bg-fondeka-light/50 p-4">
              <h4 className="font-semibold text-fondeka-dark">{t('product.savings.likelemba.best.title')}</h4>
              <ul className="mt-3 space-y-2 text-sm text-gray-700">
                {likelembaDetails.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="card mt-4 border-fondeka-dark/20 bg-gradient-to-br from-fondeka-light via-white to-fondeka-light/50 shadow-[0_18px_40px_rgba(27,67,50,0.10)]">
            <div className="inline-flex items-center rounded-full border border-fondeka-dark/15 bg-white/80 px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.18em] text-fondeka-dark">
              {t('product.savings.avec.highlight')}
            </div>
            <h3 className="text-xl font-extrabold tracking-tight text-fondeka-dark">{t('product.savings.avec.title')}</h3>
            <p className="mt-2 text-sm text-gray-700">{t('product.savings.avec.subtitle')}</p>
            <p className="mt-3 text-sm text-gray-700">{t('product.savings.avec.about')}</p>
            <div className="mt-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h4 className="font-semibold text-fondeka-dark">{t('product.savings.avec.video.title')}</h4>
                  <p className="mt-1 text-sm text-gray-700">{t('product.savings.avec.video.body')}</p>
                </div>
                <a
                  href={videoLinks.avec}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-fondeka-dark underline underline-offset-4"
                >
                  {t('product.savings.video.watchOnYoutube')}
                </a>
              </div>
              <div className="mt-4 overflow-hidden rounded-2xl border border-fondeka-dark/20 bg-black aspect-[9/16] max-w-xs shadow-[0_12px_30px_rgba(0,0,0,0.18)]">
                <iframe
                  src={videos.avec}
                  title={t('product.savings.avec.video.title')}
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            </div>
            <h4 className="mt-4 font-semibold text-sm">{t('product.savings.common.how')}</h4>
            <ol className="mt-3 space-y-2 text-sm text-gray-700 list-decimal list-inside">
              {avecSteps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <h4 className="mt-4 font-semibold text-sm">{t('product.savings.common.benefits')}</h4>
            <ul className="mt-3 space-y-2 text-sm text-gray-700">
              {avecBenefits.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
            <div className="mt-5 rounded-2xl border border-fondeka-dark/10 bg-white/80 p-4">
              <h4 className="font-semibold text-fondeka-dark">{t('product.savings.avec.best.title')}</h4>
              <ul className="mt-3 space-y-2 text-sm text-gray-700">
                {avecDetails.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>
            <div className="mt-5 rounded-2xl border border-fondeka-dark/15 bg-fondeka-dark p-4 text-white shadow-[0_14px_32px_rgba(27,67,50,0.24)]">
              <h4 className="text-lg font-extrabold tracking-tight text-white">{t('product.savings.avec.governance.title')}</h4>
              <p className="mt-2 text-sm text-white/85">{t('product.savings.avec.governance.body')}</p>
              <ul className="mt-4 space-y-2 text-sm text-white/90">
                {avecGovernancePoints.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-white/8 p-4 backdrop-blur-sm">
                  <h5 className="font-semibold text-white">{t('product.savings.avec.governance.admin.title')}</h5>
                  <p className="mt-2 text-sm text-white/80">{t('product.savings.avec.governance.admin.body')}</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/8 p-4 backdrop-blur-sm">
                  <h5 className="font-semibold text-white">{t('product.savings.avec.governance.member.title')}</h5>
                  <p className="mt-2 text-sm text-white/80">{t('product.savings.avec.governance.member.body')}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="card mt-4">
            <h3 className="text-xl font-extrabold tracking-tight text-fondeka-dark">{t('product.savings.compare.title')}</h3>
            <ul className="mt-3 space-y-2 text-sm text-gray-700">
              <li>• {t('product.savings.compare.i1')}</li>
              <li>• {t('product.savings.compare.i2')}</li>
              <li>• {t('product.savings.compare.i3')}</li>
              <li>• {t('product.savings.compare.i4')}</li>
            </ul>
            <div className="mt-5 rounded-2xl border border-fondeka-dark/15 bg-gradient-to-br from-white via-fondeka-light/40 to-white p-5">
              <h4 className="text-lg font-extrabold tracking-tight text-fondeka-dark">{t('product.savings.compare.detail.title')}</h4>
              <p className="mt-2 text-sm text-gray-700">{t('product.savings.compare.detail.body')}</p>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <div className="rounded-2xl border border-fondeka-dark/10 bg-white p-4">
                  <h5 className="font-semibold text-fondeka-dark">{t('product.savings.compare.detail.likelemba.title')}</h5>
                  <ul className="mt-3 space-y-2 text-sm text-gray-700">
                    {compareLikelembaPoints.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl border border-fondeka-dark/10 bg-white p-4">
                  <h5 className="font-semibold text-fondeka-dark">{t('product.savings.compare.detail.avec.title')}</h5>
                  <ul className="mt-3 space-y-2 text-sm text-gray-700">
                    {compareAvecPoints.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="mt-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h5 className="font-semibold text-fondeka-dark">{t('product.savings.compare.video.title')}</h5>
                    <p className="mt-1 text-sm text-gray-700">{t('product.savings.compare.video.body')}</p>
                  </div>
                  <a
                    href={videoLinks.compare}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-fondeka-dark underline underline-offset-4"
                  >
                    {t('product.savings.video.watchOnYoutube')}
                  </a>
                </div>
                <div className="mt-4 overflow-hidden rounded-2xl border border-fondeka-dark/20 bg-black aspect-[9/16] max-w-xs shadow-[0_12px_30px_rgba(0,0,0,0.18)]">
                  <iframe
                    src={videos.compare}
                    title={t('product.savings.compare.video.title')}
                    className="h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
              </div>
            </div>
          </div>

          <p className="mt-4 text-xs text-gray-500">{t('product.savings.note')}</p>
        </div>
      </div>
    </main>
  );
}
