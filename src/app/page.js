'use client';
import Link from 'next/link';
import FeatureCard from '../components/FeatureCard';
import CTA from '../components/CTA';
import DownloadAppButton from '../components/DownloadAppButton';
import Metrics from '../components/Metrics';
import { useI18n } from '@/lib/i18n';
import { businessAppUrl } from '@/lib/business';
import { supportedCountries } from '@/lib/supportedCountries';
import HeroCorners from '@/components/HeroCorners';
import HeroOrbitIcons from "@/components/HeroOrbitIcons";

export default function Home() {
    const { t, lang } = useI18n();
    const heroVideoLinks = {
        fr: 'https://youtu.be/RBZ3jgG_RKs',
        en: 'https://youtu.be/_Rfy6wxWdhA',
    };
    const heroVideoUrl = heroVideoLinks[lang] || heroVideoLinks.en;
    const heroVideoId = heroVideoUrl.split('/').pop()?.split('?')[0];
    const heroVideoEmbedUrl = `https://www.youtube.com/embed/${heroVideoId}`;
    const commerce = lang === 'fr' ? {
        kicker: 'Fondeka Commerce', title: 'Vendez en ligne. Gérez votre commerce.',
        body: 'Une boutique en ligne et un POS reliés aux moyens de paiement locaux pris en charge.',
        store: 'Créer une boutique en ligne', pos: 'Gérer mon commerce avec un POS', explore: 'Découvrir Commerce',
    } : {
        kicker: 'Fondeka Commerce', title: 'Sell online. Run your shop.',
        body: 'An online store and POS connected to supported local payment methods.',
        store: 'Create an online store', pos: 'Run my business with a POS', explore: 'Explore Commerce',
    };

    // helper to shorten href object creation (pass icon to target page)
    const withIcon = (pathname, icon) => ({ pathname, query: { lang, icon } });

    return (
        <main className="overflow-x-hidden">
            {/* HERO */}
            <section className="gradient-hero">
                <div className="container-pad relative overflow-visible py-12 md:py-28">
                    {/* Decorative corner images behind the grid */}
                    <HeroCorners />
                    {/* Orbiting icons around the left corner image */}
                    <div className="hidden md:block">
                        <HeroOrbitIcons
                            side="left"
                            radius={80}
                            duration={32}
                            icons={[
                                { src: '/icons/img1.svg' },
                                { src: '/icons/img2.svg' },
                                { src: '/icons/img3.svg' },
                                { src: '/icons/img5.svg' },
                                { src: '/icons/img4.svg' },
                                { src: '/icons/img9.svg' },
                                { src: '/icons/img10.svg' },
                            ]}
                        />
                    </div>

                    {/* Orbiting icons around the right corner image */}
                    <div className="hidden md:block">
                        <HeroOrbitIcons
                            side="right"
                            radius={80}
                            duration={32}
                            icons={[
                                { src: '/icons/img13.svg' },
                                { src: '/icons/img14.svg' },
                                { src: '/icons/img15.svg' },
                                { src: '/icons/img16.svg' },
                                { src: '/icons/img17.svg' },
                                { src: '/icons/img18.svg' },
                                { src: '/icons/img19.svg' },
                            ]}
                        />
                    </div>


                    <div className="relative z-10 grid md:grid-cols-2 gap-6 md:gap-10 items-center">
                        <div className="min-w-0">
                            <div className="kicker">{t('hero.kicker')}</div>
                            <h1 className="display hero-3d-title">{t('hero.title')}</h1>
                            <p className="mt-4 text-gray-700 max-w-lg">{t('hero.body')}</p>

                            <DownloadAppButton
                                className="mt-6 max-w-xl"
                                variant="hero"
                                ctaLabel={t('hero.downloadStrong') || 'Download the app and start now'}
                                trackingId="hero-home-cta"
                            />
                            <div className="mt-3">
                                <a
                                    href="#products"
                                    className="text-sm underline"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        const el = document.getElementById('products');
                                        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                                    }}
                                >
                                    {t('hero.secondary')}
                                </a>
                            </div>
                            <p className="mt-3 text-xs text-gray-500">
                                Born in DR Congo, built in Africa, by africans, for the world
                            </p>
                        </div>

                        <div className="card card-tight">
                            <div className="relative">
                                {/* soft rotating halo, sits behind the media, contained by this relative box */}
                                <div className="halo -z-10" aria-hidden="true" />

                                <div className="depth-frame">
                                    <div className="elevate-hero">
                                        <div className="hero-sheen overflow-hidden rounded-2xl border bg-black shadow-[0_22px_48px_rgba(27,67,50,0.14)]">
                                            <div className="aspect-video w-full">
                                                <iframe
                                                    src={heroVideoEmbedUrl}
                                                    title={t('hero.title')}
                                                    className="h-full w-full"
                                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                                    allowFullScreen
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* PRODUCTS */}
            <section id="products" className="section">
                <div className="container-pad">
                    <h2 className="h text-center">{t('products.title') || 'Our products'}</h2>
                    <p className="mt-2 text-gray-600 text-center">
                        {t('products.subtitle') || 'Everything you need to pay and get paid.'}
                    </p>

                    <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
                        {/* 1) Loans */}
                        <FeatureCard
                            title={t('product.loans.title')}
                            text={t('product.loans.body')}
                            icon="https://plus.unsplash.com/premium_photo-1672660509832-0c749dbd82eb?auto=format&fit=crop&q=80&w=1915"
                            href={withIcon('/loans', 'https://plus.unsplash.com/premium_photo-1672660509832-0c749dbd82eb?auto=format&fit=crop&q=80&w=1915')}
                            cta="Explore"
                            badge="Available"
                        />
                        {/* 2) Cards */}
                        <FeatureCard
                            title={t('products.cards.title')}
                            text={t('product.cards.body')}
                            icon="https://plus.unsplash.com/premium_photo-1675276939507-97d222bb488d?auto=format&fit=crop&q=80&w=1915"
                            href={withIcon('/cards', 'https://plus.unsplash.com/premium_photo-1675276939507-97d222bb488d?auto=format&fit=crop&q=80&w=1915')}
                            cta="Explore"
                            badge="Available"
                        />
                        {/* 3) Bill payments */}
                        <FeatureCard
                            title={t('product.bills.title')}
                            text={t('product.bills.body')}
                            icon="https://images.unsplash.com/photo-1692158962133-6c97ee651ab9?auto=format&fit=crop&q=80&w=1160"
                            href={withIcon('/bills', 'https://images.unsplash.com/photo-1692158962133-6c97ee651ab9?auto=format&fit=crop&q=80&w=1160')}
                            cta="Explore"
                            badge="Available"
                        />
                        {/* 4) eSIM */}
                        <FeatureCard
                            title={t('products.esim.title')}
                            text={t('product.esim.body')}
                            icon="https://images.unsplash.com/photo-1718631919973-ca9f02f46534?auto=format&fit=crop&q=80&w=1740"
                            href={withIcon('/esim', 'https://images.unsplash.com/photo-1718631919973-ca9f02f46534?auto=format&fit=crop&q=80&w=1740')}
                            cta="Explore"
                            badge="Available"
                        />
                        {/* 5) Crypto */}
                        <FeatureCard
                            title={t('products.crypto.title')}
                            text={t('product.crypto.body')}
                            icon="https://plus.unsplash.com/premium_photo-1676998623020-2640a850bdc0?auto=format&fit=crop&q=80&w=870"
                            href={withIcon('/crypto', 'https://plus.unsplash.com/premium_photo-1676998623020-2640a850bdc0?auto=format&fit=crop&q=80&w=870')}
                            cta="Explore"
                            badge="Available"
                        />
                        {/* 6) Payments */}
                        <FeatureCard
                            title={t('products.payments.title')}
                            text={t('product.payments.body')}
                            icon="https://plus.unsplash.com/premium_photo-1740533182105-0d9446d2e10d?auto=format&fit=crop&q=80&w=1867"
                            href={withIcon('/payments', 'https://plus.unsplash.com/premium_photo-1740533182105-0d9446d2e10d?auto=format&fit=crop&q=80&w=1867')}
                            cta="Explore"
                            badge="Available"
                        />
                        {/* 7) Giftcards */}
                        <FeatureCard
                            title={t('product.giftcards.title')}
                            text={t('product.giftcards.body')}
                            icon="https://plus.unsplash.com/premium_photo-1728398068094-d3d30740000f?auto=format&fit=crop&q=80&w=1895"
                            href={withIcon('/giftcards', 'https://plus.unsplash.com/premium_photo-1728398068094-d3d30740000f?auto=format&fit=crop&q=80&w=1895')}
                            cta="Explore"
                            badge="Available"
                        />
                        {/* 8) Airtimes */}
                        <FeatureCard
                            title={t('products.airtimes.title')}
                            text={t('product.airtimes.body')}
                            icon="https://plus.unsplash.com/premium_photo-1718560022081-d7bc146c1e14?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                            href={withIcon('/airtimes', 'https://plus.unsplash.com/premium_photo-1718560022081-d7bc146c1e14?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')}
                            cta="Explore"
                            badge="Available"
                        />
                        {/* 9) Savings */}
                        <FeatureCard
                            title={t('products.savings.title')}
                            text={t('products.savings.body')}
                            icon="https://plus.unsplash.com/premium_photo-1676679689999-bee60ae55f1f?q=80&w=2532"
                            href={withIcon('/savings', 'https://plus.unsplash.com/premium_photo-1676679689999-bee60ae55f1f?q=80&w=2532')}
                            cta="Explore"
                            badge="Available"
                        />
                    </div>
                </div>
            </section>

            {/* A compact entry point; detailed Commerce content lives on dedicated pages. */}
            <section className="section bg-white">
                <div className="container-pad">
                    <div className="rounded-3xl bg-fondeka-dark p-7 text-white md:p-10">
                        <div className="grid gap-8 md:grid-cols-[0.9fr_1.1fr] md:items-center">
                            <div>
                                <p className="kicker text-fondeka-mint">{commerce.kicker}</p>
                                <h2 className="mt-2 text-3xl font-bold md:text-4xl">{commerce.title}</h2>
                                <p className="mt-3 max-w-lg text-white/70">{commerce.body}</p>
                                <Link href={`/commerce?lang=${lang}`} className="mt-5 inline-flex font-semibold text-fondeka-mint">
                                    {commerce.explore} →
                                </Link>
                            </div>
                            <div className="grid gap-3 sm:grid-cols-2">
                                <Link href={`/commerce/boutique-en-ligne?lang=${lang}`} className="rounded-2xl bg-white/10 p-5 font-semibold transition hover:bg-white/15">
                                    {commerce.store} <span aria-hidden="true">→</span>
                                </Link>
                                <Link href={`/commerce/logiciel-de-caisse?lang=${lang}`} className="rounded-2xl bg-white/10 p-5 font-semibold transition hover:bg-white/15">
                                    {commerce.pos} <span aria-hidden="true">→</span>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* BUSINESS / TRUST */}
            <section className="section bg-fondeka-light">
                <div className="container-pad grid md:grid-cols-2 gap-6 md:gap-10 items-center">
                    <div className="min-w-0">
                        <h2 className="h">{t('section.peopleGoingPlaces')}</h2>
                        <p className="mt-3 text-gray-700">
                            Mobile Money, cards and crypto at the core of our products.
                        </p>
                        <ul className="mt-6 grid grid-cols-2 gap-3 text-sm">
                            <li className="card">Clear rates & instant</li>
                            <li className="card">Human support</li>
                            <li className="card">KYC/AML compliance</li>
                            <li className="card">3-D Secure</li>
                        </ul>
                    </div>
                    <div className="card mt-6 md:mt-0">
                        <h3 className="text-xl font-semibold">{t('section.businessTitle')}</h3>
                        <p className="text-gray-700 mt-3">{t('section.businessAudience')}</p>
                        <p className="text-gray-600 mt-2">{t('section.businessBody')}</p>
                        <a href={businessAppUrl} className="btn btn-primary mt-6 w-fit">
                            {t('common.cta.useApi')}
                        </a>
                        <div className="mt-4">
                            <Link href={`/business?lang=${lang}`} className="text-sm text-fondeka-green underline">
                                {t('common.cta.explorePaymentApi')}
                            </Link>
                            <p className="mt-3"><Link href={`/docs/faq?lang=${lang}`} className="text-sm text-fondeka-green underline">{lang === 'fr' ? 'FAQ API de paiement : frais et tests Sandbox' : 'Payment API FAQ: fees and Sandbox testing'}</Link></p>
                            <p className="mt-3"><Link href={`/bill-payment-api?lang=${lang}`} className="text-sm text-fondeka-green underline">{lang === 'fr' ? 'API de paiement de factures : SOCODEE, SNEL, REGIDESO et CANAL+' : 'Utility bill payment API: SOCODEE, SNEL, REGIDESO and CANAL+'}</Link></p>
                        </div>
                    </div>
                </div>
            </section>

            <CTA />
            <Metrics />

            {/* COVERAGE */}
            <section className="section">
                <div className="container-pad text-center">
                    <h2 className="h">{t('section.coverageTitle')}</h2>
                    <p className="mt-2 text-gray-600">{t('section.coverageBody')}</p>
                    <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 text-sm">
                        {supportedCountries.map((country) => (
                            <div key={country.code} className="card py-4">{country[lang]}</div>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
}
