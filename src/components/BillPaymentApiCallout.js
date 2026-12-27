import Link from 'next/link';

export default function BillPaymentApiCallout({ lang = 'en', provider }) {
  const isFrench = lang === 'fr';
  const anchor = { socodee: 'socodee', virunga: 'virunga-energies', snel: 'snel-cash-power', 'canal-plus': 'canal-plus-congo' }[provider];

  return (
    <aside className="rounded-2xl border border-fondeka-green/20 bg-fondeka-light p-6 md:p-8">
      <h2 className="text-2xl font-bold tracking-tight">{isFrench ? 'Intégrez le paiement de factures à votre application' : 'Add bill payments to your application'}</h2>
      <p className="mt-3 leading-relaxed text-gray-700">
        {isFrench
          ? 'Découvrez les produits éligibles de SOCODEE, Virunga Energies, SNEL Cash Power, REGIDESO et CANAL+ en RDC, ainsi que CANAL+ au Rwanda. Consultez aussi le '
          : 'Explore eligible SOCODEE, Virunga Energies, SNEL Cash Power, REGIDESO and CANAL+ products in DR Congo, plus CANAL+ in Rwanda. See the '}
        <Link href={`/bill-payment-api/nuru?lang=${lang}`} className="font-semibold text-fondeka-green underline underline-offset-4">
          {isFrench ? 'guide API du paiement d’électricité NURU à Goma' : 'NURU electricity payment API guide for Goma'}
        </Link>.
      </p>
      <Link href={`/bill-payment-api?lang=${isFrench ? 'fr' : 'en'}${anchor ? `#${anchor}` : ''}`} className="btn btn-primary mt-5">
        {isFrench ? 'Découvrir l’API Business pour le paiement de factures' : 'Explore the Business API for utility bill payments'}
      </Link>
    </aside>
  );
}
