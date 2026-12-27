import { paymentApiContent, paymentApiLanguage } from './paymentApiContent';
import { billPaymentApiMetadata, billPaymentApiUpdated } from './billPaymentApiContent';

export const siteUrl = 'https://www.fondeka.com';

const billPaymentImage = { url: '/illustrations/docs-integration.jpg', width: 1536, height: 1024 };
const goma = {
  '@type': 'City',
  name: 'Goma',
  containedInPlace: { '@type': 'Country', name: 'Democratic Republic of the Congo' },
};

export const seoKeywords = [
  'Fondeka',
  'Business API for small businesses',
  'Business API for startups',
  'Business API for students',
  'payment gateway alternative Africa',
  'API Business RDC',
  'API Business startup sans documents',
  'digital bank Congo',
  'digital bank DR Congo',
  'digital bank Africa',
  'digital bank RDC',
  'online bank Congo',
  'mobile bank Congo',
  'virtual bank Africa',
  'fintech Congo',
  'fintech DR Congo',
  'fintech RDC',
  'fintech Africa',
  'digital banking Congo',
  'digital banking DR Congo',
  'digital banking Africa',
  'mobile money Congo',
  'instant loans Congo',
  'virtual card Congo',
  'virtual cards Africa',
  'prepaid card Congo',
  'prepaid cards Africa',
  'Visa card Congo',
  'Visa virtual card Africa',
  'Mastercard Congo',
  'Mastercard virtual card Africa',
  'savings app Congo',
  'Likelemba digital',
  'AVEC savings app',
  'Likelemba app Congo',
  'AVEC app Congo',
  'personal savings app Congo',
  'eSIM Congo',
  'eSIM Africa',
  'travel eSIM Africa',
  'bill payments Africa',
  'bill payments Congo',
  'pay utility bills online Congo',
  'pay electricity bills online Congo',
  'pay SOCODEE online',
  'pay Virunga online',
  'pay SNEL online',
  'pay Canal Plus online',
  'airtime top-up Africa',
  'payment links Africa',
  'gift cards Congo',
  'giftcards Congo',
  'digital gift cards Africa',
  'crypto Mobile Money Africa',
  'cryptos app Congo',
  'crypto app DR Congo',
  'buy crypto with Mobile Money',
  'sell crypto to Mobile Money',
  'PayPal Congo',
  'PayPal DR Congo',
  'PayPal RDC',
  'withdraw PayPal money Congo',
  'PayPal to Mobile Money Congo',
  'PayPal to M-Pesa Congo',
  'create online store Congo',
  'online store Africa',
  'POS software Congo',
  'mobile cash register Africa',
  'Mobile Money ecommerce',
];

export const serviceSeo = {
  loans: {
    path: '/loans',
    name: 'Loans',
    title: 'Loans — Pending license | Fondeka Fintech',
    description:
      'Fondeka Loans have been temporarily delisted for compliance and regulatory reasons. They will return once Fondeka meets all regulatory requirements of the Banque Centrale du Congo.',
    keywords: ['instant loans Congo', 'digital loans Africa', 'microcredit Congo', 'Mobile Money loan repayment'],
  },
  cards: {
    path: '/cards',
    name: 'Virtual and Prepaid Cards',
    title: 'Virtual Cards, Prepaid Cards, Visa and Mastercard in Congo | Fondeka',
    description:
      'Create Fondeka virtual cards and prepaid cards for online payments, subscriptions, shopping, travel, Google Play, Apple, Spotify, Visa, Mastercard, and international platforms from Congo and Africa.',
    keywords: [
      'virtual card Congo',
      'virtual card DR Congo',
      'virtual card RDC',
      'virtual cards Africa',
      'prepaid card Congo',
      'prepaid card DR Congo',
      'prepaid card Africa',
      'prepaid virtual card Africa',
      'Visa card Congo',
      'Visa virtual card Congo',
      'Visa prepaid card Africa',
      'Mastercard Congo',
      'Mastercard virtual card Africa',
      'Mastercard prepaid card Africa',
      'online payment card RDC',
      'virtual card for subscriptions',
      'digital bank virtual card',
      'fintech virtual cards',
    ],
  },
  savings: {
    path: '/savings',
    name: 'Savings App',
    title: 'Savings — Pending license | Fondeka',
    description:
      'Fondeka Savings have been temporarily delisted for compliance and regulatory reasons. They will return once Fondeka meets all regulatory requirements of the Banque Centrale du Congo.',
    keywords: [
      'Likelemba app',
      'Likelemba app Congo',
      'Likelemba app RDC',
      'Likelemba digital',
      'digital Likelemba Congo',
      'AVEC savings app',
      'AVEC app Congo',
      'AVEC app RDC',
      'AVEC savings Africa',
      'personal savings app',
      'personal savings app Congo',
      'personal savings app RDC',
      'savings app Congo',
      'savings app Africa',
      'digital savings Africa',
      'group savings app Congo',
      'group savings app Africa',
      'locked savings Congo',
      'open savings Congo',
      'save money app Congo',
    ],
  },
  bills: {
    path: '/bills',
    lastModified: '2026-12-27',
    name: 'Bill Payments',
    image: billPaymentImage,
    title: 'Pay Bills in DR Congo | NURU, SOCODEE, Virunga, SNEL & CANAL+ | Fondeka',
    description:
      'Pay for NURU electricity in Goma or settle SOCODEE, Virunga, SNEL and Canal Plus bills in DR Congo. Find your provider and learn how to pay with Fondeka.',
    locales: {
      fr: {
        name: 'Paiement de factures',
        title: 'Paiement en RDC | NURU, SOCODEE, Virunga, SNEL et CANAL+ | Fondeka',
        description: 'Rechargez votre compte NURU à Goma ou payez vos factures SOCODEE, Virunga, SNEL et Canal Plus en RDC. Découvrez les étapes dans l’application Fondeka.',
        keywords: ['paiement de factures en RDC', 'payer NURU à Goma', 'paiement électricité RDC', 'réabonnement Canal Plus'],
      },
    },
    keywords: [
      'bill payments Congo',
      'pay bills Congo',
      'pay bills Africa',
      'bill payment app Congo',
      'best bill payment app Congo',
      'pay utility bills online Congo',
      'pay electricity bills online Congo',
      'buy gift cards Congo',
      'buy gift cards Africa',
      'mobile top up Congo',
      'airtime data bundles Africa',
      'NURU electricity payment',
      'SOCODEE bill payment',
      'SOCODEE electricity payment',
      'pay SNEL online',
      'SNEL bill payment',
      'SNEL electricity payment',
      'pay Virunga online',
      'Virunga bill payment',
      'Virunga electricity payment',
      'pay Socodee online',
      'pay SOCODEE online',
      'pay Regideso online',
      'pay Canal Plus online',
      'Canal Plus bill payment',
      'Canal Plus Congo payment',
      'Canal+ payment Africa',
      'DSTV payment Africa',
      'StarTimes payment Africa',
      'Starlink payment Africa',
      'utility payments Africa',
      'Netflix gift card Africa',
      'Spotify gift card Africa',
      'Apple gift card Congo',
      'Google Play gift card Congo',
      'Amazon gift card Africa',
      'gaming gift cards Africa',
      'PlayStation gift card Africa',
      'Xbox gift card Africa',
      'Nintendo gift card Africa',
      'Mortal Kombat gift card',
      'Mortal Combat gift card',
      'Steam gift card Africa',
      'Roblox gift card Africa',
      'Uber gift card Africa',
      'Hotels.com gift card Africa',
    ],
  },
  nuru: {
    path: '/bills/nuru',
    explicitLanguageQuery: true,
    lastModified: '2026-12-27',
    image: billPaymentImage,
    areaServed: goma,
    name: 'NURU electricity payment',
    title: 'Pay for NURU Electricity Online in Goma, DR Congo | Fondeka',
    description: 'Learn how to pay your NURU electricity bill in Goma with the Fondeka app. Check your customer code, top up your account and find your receipt.',
    keywords: ['NURU electricity payment', 'how to pay NURU online', 'NURU Goma electricity top-up'],
    locales: {
      fr: {
        name: 'Paiement de l’électricité NURU',
        title: 'NURU Énergie | Payer l’électricité à Goma, RDC | Fondeka',
        description: 'Vous cherchez Nuru Énergie à Goma ? Sélectionnez NURU dans Fondeka, vérifiez votre code client et rechargez votre compte d’électricité en ligne.',
        keywords: ['paiement NURU Goma', 'comment payer l’électricité NURU', 'recharge NURU en ligne', 'payer Nuru energie'],
      },
    },
  },
  nuruApi: {
    path: '/bill-payment-api/nuru',
    explicitLanguageQuery: true,
    lastModified: '2026-12-27',
    image: billPaymentImage,
    areaServed: goma,
    name: 'NURU electricity payment API',
    title: 'NURU Electricity Payment API for Goma, DR Congo | Fondeka',
    description: 'Integrate NURU electricity payments in Goma with the Fondeka Business API. See examples for account lookup, payment requests and direct credit confirmation.',
    keywords: ['NURU API', 'NURU electricity payment API', 'NURU bill payment integration DRC'],
    locales: {
      fr: {
        name: 'API de paiement d’électricité NURU',
        title: 'NURU Énergie | API de paiement d’électricité à Goma, RDC | Fondeka',
        description: 'Intégrez les paiements Nuru Énergie à Goma avec l’API Business de Fondeka. Utilisez le code produit NURU pour vérifier le compte et suivre la recharge.',
        keywords: ['API NURU', 'API de paiement NURU en RDC', 'intégration recharge NURU Goma', 'API Nuru energie'],
      },
    },
  },
  airtimes: {
    path: '/airtimes',
    name: 'Airtime Top-Up',
    title: 'Airtime Top-Up in Congo and Africa | Fondeka',
    description:
      'Buy airtime, data, and mobile bundles for yourself or family with Fondeka across DR Congo and supported African markets.',
    keywords: ['airtime top-up Congo', 'buy data Africa', 'mobile recharge RDC', 'send airtime Africa'],
  },
  airtime: {
    path: '/airtime',
    name: 'Airtime Top-Up',
    title: 'Airtime Top-Up in Congo and Africa | Fondeka',
    description:
      'Buy airtime, data, and mobile bundles for yourself or family with Fondeka across DR Congo and supported African markets.',
    keywords: ['airtime top-up Congo', 'buy data Africa', 'mobile recharge RDC', 'send airtime Africa'],
  },
  payments: {
    path: '/payments',
    name: 'Payment Links, QR Payments and Invoices',
    title: 'Payment Links, QR Payments and Invoices in Africa | Fondeka',
    description:
      'Create payment links, QR payments, invoices, and crowdfunding pages with Fondeka. Accept Mobile Money, cards, and crypto for businesses in Africa.',
    keywords: ['payment links Africa', 'QR payments Congo', 'invoice payments Africa', 'crowdfunding payments Congo'],
  },
  crypto: {
    path: '/crypto',
    name: 'Crypto App',
    title: 'Cryptos — Pending license | Fondeka',
    description:
      'Fondeka Cryptos have been temporarily delisted for compliance and regulatory reasons. They will return once Fondeka meets all regulatory requirements of the Banque Centrale du Congo.',
    keywords: [
      'crypto app Congo',
      'cryptos app Congo',
      'crypto app Africa',
      'buy crypto Congo',
      'buy crypto Africa',
      'buy Bitcoin Congo',
      'buy USDT Congo',
      'sell crypto Congo',
      'sell crypto to Mobile Money',
      'crypto Mobile Money Congo',
      'crypto Mobile Money Africa',
      'Mobile Money crypto app',
      'send crypto Africa',
      'receive crypto Africa',
      'swap crypto Africa',
    ],
  },
  giftcards: {
    path: '/giftcards',
    name: 'Gift Cards',
    title: 'Gift Cards in Congo and Africa: Netflix, Gaming, Travel and Digital Giftcards | Fondeka',
    description:
      'Buy and sell gift cards and digital giftcards with Fondeka, including Netflix, Spotify, Apple, Google Play, Amazon, PlayStation, Xbox, Nintendo, Mortal Kombat, Steam, Roblox, Uber, Hotels.com, and more where available.',
    keywords: [
      'gift cards Congo',
      'giftcards Congo',
      'gift cards DR Congo',
      'giftcards DR Congo',
      'gift cards RDC',
      'sell gift cards Africa',
      'buy gift cards Africa',
      'digital gift cards Africa',
      'digital giftcards Africa',
      'buy Google Play card Congo',
      'Netflix gift card Congo',
      'Spotify gift card Africa',
      'Apple App Store gift card Africa',
      'Amazon gift card Africa',
      'gaming gift cards Africa',
      'PlayStation gift card Africa',
      'Xbox gift card Africa',
      'Nintendo gift card Africa',
      'Mortal Kombat gift card',
      'Mortal Combat gift card',
      'Mortal Kombat 11 Nintendo Switch US gift card',
      'Minecraft gift card Africa',
      'Razer Gold gift card Africa',
      'Steam gift card Africa',
      'PUBG Mobile gift card Africa',
      'Roblox gift card Africa',
      'Uber gift card Africa',
      'Hotels.com gift card Africa',
      'Global Hotel Card Africa',
      'buy gaming gift cards Congo',
    ],
  },
  shopping: {
    path: '/shopping',
    name: 'Online Shopping',
    title: 'Online Shopping Payments in Congo and Africa | Fondeka',
    description:
      'Shop online with Fondeka using virtual cards and supported payment methods for subscriptions, marketplaces, travel, apps, and digital services.',
    keywords: ['online shopping Congo', 'pay online Africa', 'shopping card Congo', 'virtual card for online shopping'],
  },
  esim: {
    path: '/esim',
    name: 'eSIM',
    title: 'eSIM App for Congo, Africa and International Travel | Fondeka',
    description:
      'Buy, activate, top up, and manage eSIM data with Fondeka for Congo, Africa, international travel, business trips, and everyday connectivity in supported countries.',
    keywords: [
      'eSIM Congo',
      'eSIM DR Congo',
      'eSIM RDC',
      'eSIM Africa',
      'travel eSIM Africa',
      'international travel eSIM',
      'buy eSIM data',
      'buy eSIM Congo',
      'buy eSIM Africa',
      'eSIM data plans Africa',
      'eSIM for travelers Africa',
      'eSIM app Congo',
      'eSIM app Africa',
      'mobile data for travel Africa',
      'internet abroad Africa',
    ],
  },
  business: {
    path: '/business',
    ...paymentApiContent.en.metadata,
    locales: { fr: paymentApiContent.fr.metadata },
  },
  billPaymentApi: {
    path: '/bill-payment-api',
    image: billPaymentImage,
    explicitLanguageQuery: true,
    lastModified: billPaymentApiUpdated,
    ...billPaymentApiMetadata.en,
    locales: { fr: billPaymentApiMetadata.fr },
  },
  apiFaq: {
    path: '/docs/faq',
    explicitLanguageQuery: true,
    lastModified: '2026-11-03',
    image: { url: '/illustrations/docs-developers.jpg', width: 1536, height: 1024 },
    name: 'Business API Q&A',
    title: 'Mobile Money & Crypto Business API FAQ | Fondeka',
    description: 'Business API answers for DR Congo and supported African markets: Mobile Money, crypto, fees, access for students and startups, Sandbox testing and Live payments.',
    keywords: ['Fondeka API FAQ', 'Business API fees', 'Mobile Money API Sandbox', 'Business API for students', 'Business API without company documents'],
    locales: {
      fr: {
        name: 'Questions sur l’API Business',
        title: 'FAQ API Business Mobile Money et crypto | Fondeka',
        description: 'L’API Business Fondeka en RDC et en Afrique : Mobile Money, crypto, frais, accès sans documents d’entreprise, tests Sandbox et conditions Live.',
        keywords: ['FAQ API Fondeka', 'frais API Business', 'Sandbox API Mobile Money', 'API Business étudiant', 'API Business sans documents d’entreprise'],
      },
    },
  },
  collect: {
    path: '/collect',
    name: 'Collections',
    title: 'Collect Payments in Congo and Africa | Fondeka',
    description:
      'Collect customer payments through Mobile Money, cards, bank transfers, crypto, payment links, and QR codes with Fondeka.',
    keywords: ['collect payments Africa', 'Mobile Money collections Congo', 'payment collection API', 'merchant payments Congo'],
  },
  payout: {
    path: '/payout',
    name: 'Payouts',
    title: 'Payouts to Mobile Money, Banks and Cards in Africa | Fondeka',
    description:
      'Send payouts to Mobile Money, banks, cards, wallets, and crypto rails with Fondeka business infrastructure for African markets.',
    keywords: ['payouts Africa', 'Mobile Money payouts Congo', 'bulk payouts Africa', 'fintech payouts API'],
  },
  paypalCongo: {
    path: '/paypal-congo',
    name: 'PayPal Withdrawals to Mobile Money in Congo',
    title: 'Withdraw PayPal Money to Mobile Money in Congo | Fondeka',
    description:
      'Use Fondeka to withdraw money from a PayPal account to supported Mobile Money wallets in Congo. A practical PayPal cash-out option for freelancers, creators, sellers, and remote workers in DR Congo.',
    keywords: [
      'PayPal Congo',
      'PayPal DR Congo',
      'PayPal RDC',
      'PayPal Kinshasa',
      'PayPal Goma',
      'withdraw PayPal money Congo',
      'withdraw PayPal money DR Congo',
      'withdraw PayPal money RDC',
      'PayPal withdrawal Congo',
      'PayPal withdrawal DR Congo',
      'PayPal cash out Congo',
      'PayPal to Mobile Money Congo',
      'PayPal to Mobile Money RDC',
      'PayPal to M-Pesa Congo',
      'PayPal to Airtel Money Congo',
      'PayPal to Orange Money Congo',
      'receive PayPal money Congo',
      'PayPal services Congo',
      'PayPal services RDC',
      'freelancer PayPal Congo',
    ],
  },
  pricing: {
    path: '/pricing',
    name: 'Pricing',
    title: 'Fondeka Pricing for Fintech Services in Congo and Africa',
    description:
      'Review Fondeka pricing for cards, Mobile Money, crypto, payment links, collections, payouts, and business API services.',
    keywords: ['fintech pricing Africa', 'Fondeka fees', 'Mobile Money fees Congo', 'Business API pricing Africa'],
  },
};

export function servicePath(slug, language = 'en') {
  const page = serviceSeo[slug];
  const lang = paymentApiLanguage(language);
  return `${page.path}${page.locales && (lang === 'fr' || page.explicitLanguageQuery) ? `?lang=${lang}` : ''}`;
}

export function createMetadata(slug, language = 'en') {
  const lang = paymentApiLanguage(language);
  const base = serviceSeo[slug];
  const page = { ...base, ...base.locales?.[lang] };
  const path = servicePath(slug, lang);
  const url = `${siteUrl}${path}`;
  const image = { ...(page.image || { url: '/og-image.jpg', width: 1200, height: 630 }), alt: `${page.name} ${lang === 'fr' ? 'par' : 'by'} Fondeka` };

  return {
    title: page.title,
    description: page.description,
    keywords: base.locales ? page.keywords : [...seoKeywords, ...page.keywords],
    alternates: {
      canonical: path,
      ...(base.locales ? {
        languages: { en: servicePath(slug, 'en'), fr: servicePath(slug, 'fr'), 'x-default': page.path },
      } : {}),
    },
    openGraph: {
      title: page.title,
      description: page.description,
      url,
      siteName: 'Fondeka',
      images: [image],
      locale: lang === 'fr' ? 'fr_CD' : 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: page.title,
      description: page.description,
      images: [image.url],
    },
  };
}

export function createServiceSchema(slug, language = 'en') {
  const lang = paymentApiLanguage(language);
  const base = serviceSeo[slug];
  const page = { ...base, ...base.locales?.[lang] };
  const url = `${siteUrl}${servicePath(slug, lang)}`;

  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: page.name,
    serviceType: page.name,
    url,
    description: page.description,
    ...(slug === 'business' ? {
      serviceType: lang === 'fr' ? 'API Business REST' : 'REST Business API',
      audience: paymentApiContent[lang].audiences.map((item) => ({
        '@type': 'Audience', audienceType: item.title,
      })),
    } : {}),
    ...(slug === 'billPaymentApi' ? {
      serviceType: lang === 'fr' ? 'API Business pour le paiement de factures d’électricité, d’eau et de télévision' : 'Business API for electricity, water and TV bill payments',
    } : {}),
    ...(slug === 'billPaymentApi' || slug === 'nuruApi' ? {
      audience: { '@type': 'BusinessAudience', audienceType: lang === 'fr' ? 'Entreprises et plateformes' : 'Businesses and platforms' },
    } : {}),
    areaServed: page.areaServed || (slug === 'billPaymentApi' ? [
      { '@type': 'Country', name: 'Democratic Republic of the Congo' },
      { '@type': 'Country', name: 'Rwanda' },
    ] : [
      { '@type': 'Country', name: 'Democratic Republic of the Congo' },
      { '@type': 'Place', name: 'Africa' },
    ]),
    provider: {
      '@type': 'FinancialService',
      name: 'Fondeka',
      url: siteUrl,
      logo: `${siteUrl}/logo-icon.svg`,
    },
  };
}

export function createCryptoFaqSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Can I buy crypto with Mobile Money in Congo?',
        acceptedAnswer: {
          '@type': 'Answer',
          text:
            'Fondeka is built to connect crypto with supported local payment methods, including Mobile Money operators in DR Congo and other supported African markets.',
        },
      },
      {
        '@type': 'Question',
        name: 'Can I sell crypto and receive Mobile Money?',
        acceptedAnswer: {
          '@type': 'Answer',
          text:
            'Where supported, Fondeka lets users sell crypto and move value back to available local methods such as Mobile Money or bank rails.',
        },
      },
      {
        '@type': 'Question',
        name: 'What crypto actions can I do with Fondeka?',
        acceptedAnswer: {
          '@type': 'Answer',
          text:
            'Fondeka supports a mobile crypto experience for buying, selling, holding, receiving, swapping, and sending crypto in supported markets.',
        },
      },
    ],
  };
}

export function createPaypalCongoFaqSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Can I withdraw money from PayPal in Congo with Fondeka?',
        acceptedAnswer: {
          '@type': 'Answer',
          text:
            'Fondeka helps eligible users in Congo move money from a PayPal account to supported Mobile Money wallets, subject to account checks, supported operators, limits, and compliance review.',
        },
      },
      {
        '@type': 'Question',
        name: 'Which Mobile Money wallets can receive a PayPal withdrawal?',
        acceptedAnswer: {
          '@type': 'Answer',
          text:
            'Supported payout methods can include local Mobile Money wallets such as M-Pesa, Airtel Money, Orange Money, or other rails when available in the app.',
        },
      },
      {
        '@type': 'Question',
        name: 'Who uses PayPal withdrawals to Mobile Money in Congo?',
        acceptedAnswer: {
          '@type': 'Answer',
          text:
            'The service is useful for freelancers, creators, online sellers, remote workers, and businesses in Congo that receive international payments through PayPal and need local Mobile Money access.',
        },
      },
    ],
  };
}

export function createSavingsFaqSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'What is a Likelemba app?',
        acceptedAnswer: {
          '@type': 'Answer',
          text:
            'A Likelemba app helps a group organize rotating savings, collect contributions, track turns, and pay the pooled amount to each member according to the agreed order.',
        },
      },
      {
        '@type': 'Question',
        name: 'What is an AVEC savings app?',
        acceptedAnswer: {
          '@type': 'Answer',
          text:
            'An AVEC savings app helps savings associations build a shared treasury, collect member contributions, manage rules, vote on decisions, and track group activity.',
        },
      },
      {
        '@type': 'Question',
        name: 'Can I use Fondeka for personal savings?',
        acceptedAnswer: {
          '@type': 'Answer',
          text:
            'Fondeka supports personal savings through open savings for flexible access and locked savings for more disciplined goal-based saving, subject to product rules in the app.',
        },
      },
    ],
  };
}

export function createEsimFaqSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Can I buy an eSIM with Fondeka?',
        acceptedAnswer: {
          '@type': 'Answer',
          text:
            'Fondeka lets users buy, activate, and manage eSIM data plans for supported countries directly from the app.',
        },
      },
      {
        '@type': 'Question',
        name: 'Is Fondeka eSIM useful for travel in Africa?',
        acceptedAnswer: {
          '@type': 'Answer',
          text:
            'Fondeka eSIM is designed for travelers, business users, and everyday connectivity across supported African and international destinations.',
        },
      },
      {
        '@type': 'Question',
        name: 'Do I need a physical SIM card for eSIM data?',
        acceptedAnswer: {
          '@type': 'Answer',
          text:
            'An eSIM is digital. On compatible devices, users can activate a supported eSIM data plan without inserting a physical SIM card.',
        },
      },
    ],
  };
}

export function createCardsFaqSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Can I create a virtual card with Fondeka?',
        acceptedAnswer: {
          '@type': 'Answer',
          text:
            'Fondeka lets users create and manage supported virtual cards from the app for online payments, subscriptions, shopping, travel, and digital services.',
        },
      },
      {
        '@type': 'Question',
        name: 'Does Fondeka support prepaid cards?',
        acceptedAnswer: {
          '@type': 'Answer',
          text:
            'Fondeka virtual cards work like prepaid cards where supported, with in-app controls such as limits, 3-D Secure support, and freeze or unfreeze actions.',
        },
      },
      {
        '@type': 'Question',
        name: 'Can I use Fondeka cards for Visa or Mastercard payments?',
        acceptedAnswer: {
          '@type': 'Answer',
          text:
            'Fondeka focuses on internationally usable card payments where available, including Mastercard virtual cards and supported card rails such as Visa or Mastercard depending on product availability.',
        },
      },
    ],
  };
}

export function createGiftCardsFaqSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Can I buy gift cards with Fondeka?',
        acceptedAnswer: {
          '@type': 'Answer',
          text:
            'Fondeka lets customers buy supported digital gift cards such as Netflix, Spotify, Apple, Google Play, Amazon, PlayStation, Xbox, Nintendo, Steam, Roblox, Uber, Hotels.com, and more where available.',
        },
      },
      {
        '@type': 'Question',
        name: 'Can I sell gift cards with Fondeka?',
        acceptedAnswer: {
          '@type': 'Answer',
          text:
            'Where supported, Fondeka lets users sell eligible gift cards and receive value through available payment methods such as Mobile Money or crypto.',
        },
      },
      {
        '@type': 'Question',
        name: 'Are giftcards available in every country?',
        acceptedAnswer: {
          '@type': 'Answer',
          text:
            'Gift card availability depends on country, provider support, product rules, and whether the product is active in the Fondeka app.',
        },
      },
    ],
  };
}

export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'FinancialService',
  name: 'Fondeka',
  url: siteUrl,
  logo: `${siteUrl}/logo-icon.svg`,
  description:
    'Fondeka is a provider of mobile money value added services built in DR Congo for Africa, offering payments, cards, online stores, POS tools and a Business API for individuals, small businesses, students and startups.',
  slogan: 'Payment tools for individuals and businesses',
  areaServed: [
    { '@type': 'Country', name: 'Democratic Republic of the Congo' },
    { '@type': 'Place', name: 'Africa' },
  ],
  knowsAbout: seoKeywords,
  sameAs: [siteUrl],
};
