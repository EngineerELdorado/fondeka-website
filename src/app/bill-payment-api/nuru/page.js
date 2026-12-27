import NuruGuide from '@/components/NuruGuide';
import { businessAppUrl, businessApiGuidesUrl } from '@/lib/business';
import { paymentApiLanguage } from '@/lib/paymentApiContent';
import { createMetadata } from '@/lib/seo';

const content = {
  en: {
    parent: 'Bill payment API',
    kicker: 'Fondeka Business · DR Congo',
    title: 'NURU electricity payment API for Goma',
    intro: 'Let customers top up a NURU electricity account from your app or website. The Fondeka Business API verifies the customer code and lets you track the payment through to direct credit.',
    docs: 'Read the bill payment API guide',
    portal: 'Open the Business portal',
    stepsTitle: 'How to integrate NURU payments',
    steps: [
      'Check that your business catalog for DR Congo (CD) includes the electricity product NURU.',
      'Look up the customer code as a string of 1 to 10 digits. Ask the payer to confirm the returned name and code.',
      'Submit the same code and an amount within the current limits. Use a unique Idempotency-Key for each payment.',
      'Save the fondekaReference and check the payment status or wait for a signed webhook.',
    ],
    notice: 'Stop if the lookup fails or the name is wrong. Repeat the lookup after 10 minutes if you haven’t submitted the payment yet. A mistaken credit is irreversible.',
    examples: 'NURU API request examples',
    setup: 'Send JSON from your server with your Sandbox key in the X-API-Key header. Use this base path for all three requests.',
    lookup: 'Verify the customer code',
    pay: 'Submit the confirmed top-up',
    status: 'Track the original payment',
    result: 'HTTP 202 means Fondeka accepted the request for processing. Wait for COMPLETED before showing a successful recharge. The payment record includes receipt.directCredit and receipt.providerReference. The optional receipt.receiptUrl can appear later.',
    questions: 'NURU API integration questions',
    faqs: [
      { q: 'Which product code should I use for “Nuru energie” in Goma?', a: 'Use NURU for billProductCode. If your app lets customers search for Nuru Énergie, map that search to the NURU product in your DR Congo catalog. Keep the customer code in accountNumber.' },
      { q: 'Does the NURU API return an electricity token?', a: 'No. NURU credits the verified account directly. Show the payment reference and receipt to the customer.' },
      { q: 'What amounts does NURU accept?', a: 'NURU credits USD 0.50 to USD 500, with up to two decimal places. Apply the current limits from account lookup, which may be narrower.' },
      { q: 'What if the payment request times out?', a: 'If you lost the response, retry with the same Idempotency-Key and identical payload. If you have a reference and the status is ACCEPTED or PROCESSING, check that payment. Do not start a replacement while the outcome is uncertain.' },
      { q: 'Can I test NURU payments without crediting a real account?', a: 'Yes. Sandbox simulates the lookup and payment. Before going live, confirm NURU access for your business and fund the Fondeka balance used for bill payments.' },
    ],
    support: 'Contact Fondeka about NURU API access',
    relatedTitle: 'Paying your own electricity bill?',
    relatedLink: 'How to pay for NURU electricity in the Fondeka app',
  },
  fr: {
    parent: 'API de paiement de factures',
    kicker: 'Fondeka Business · RDC',
    title: 'API de paiement d’électricité NURU à Goma',
    intro: 'Permettez à vos clients de recharger un compte NURU depuis votre application ou votre site. Avec l’API Business de Fondeka, vérifiez le code client et suivez le paiement jusqu’au crédit direct du compte.',
    docs: 'Consulter le guide API des factures',
    portal: 'Ouvrir le portail Business',
    stepsTitle: 'Comment intégrer le paiement NURU ?',
    steps: [
      'Vérifiez que NURU figure parmi les produits d’électricité de votre catalogue Business pour la RDC (CD).',
      'Envoyez le code client de 1 à 10 chiffres sous forme de chaîne de caractères. Demandez au payeur de confirmer le nom et le code affichés.',
      'Envoyez le même code et un montant dans les limites indiquées. Utilisez une clé Idempotency-Key unique par paiement.',
      'Conservez la référence fondekaReference et consultez le statut du paiement ou attendez un webhook signé.',
    ],
    notice: 'Arrêtez-vous si la vérification échoue ou si le nom est incorrect. Après 10 minutes, vérifiez de nouveau le compte si vous n’avez pas encore envoyé le paiement. Une recharge erronée est irréversible.',
    examples: 'Exemples de requêtes pour l’API NURU',
    setup: 'Envoyez les données JSON depuis votre serveur avec votre clé Sandbox dans l’en-tête X-API-Key. Utilisez ce chemin de base pour les trois requêtes.',
    lookup: 'Vérifier le code client',
    pay: 'Envoyer la recharge confirmée',
    status: 'Suivre le paiement initial',
    result: 'Le statut HTTP 202 indique que Fondeka a accepté la demande pour traitement. Attendez le statut COMPLETED avant de confirmer la recharge au client. Le paiement contient les champs receipt.directCredit et receipt.providerReference. Le lien facultatif receipt.receiptUrl peut apparaître plus tard.',
    questions: 'Questions sur l’intégration de l’API NURU',
    faqs: [
      { q: 'Quel code produit utiliser pour « Nuru energie » à Goma ?', a: 'Utilisez NURU dans le champ billProductCode. Si un client recherche Nuru Énergie dans votre application, proposez le produit NURU de votre catalogue RDC. Envoyez le code client dans accountNumber.' },
      { q: 'L’API NURU renvoie-t-elle un jeton d’électricité ?', a: 'Non. NURU crédite directement le compte vérifié. Affichez la référence du paiement et le reçu au client.' },
      { q: 'Quels montants NURU accepte-t-il ?', a: 'Le montant crédité va de 0,50 à 500 USD, avec deux décimales au maximum. Appliquez les limites indiquées lors de la vérification du compte. Elles peuvent être plus restrictives.' },
      { q: 'Que faire si la requête de paiement expire ?', a: 'Si la réponse est perdue, renvoyez la même requête avec la même clé Idempotency-Key. Si vous avez une référence et que le statut est ACCEPTED ou PROCESSING, suivez ce paiement. Ne créez pas de nouveau paiement tant que le résultat reste incertain.' },
      { q: 'Puis-je tester le paiement NURU sans créditer de compte réel ?', a: 'Oui. La Sandbox simule la vérification et le paiement. Avant de passer en production, confirmez l’accès de votre entreprise à NURU et alimentez le solde Fondeka utilisé pour les factures.' },
    ],
    support: 'Contacter Fondeka pour accéder à l’API NURU',
    relatedTitle: 'Vous souhaitez payer votre propre facture ?',
    relatedLink: 'Comment payer l’électricité NURU dans l’application Fondeka',
  },
};

const requests = {
  lookup: `POST /bill-products/NURU/account-lookup

{
  "accountNumber": "001234"
}`,
  pay: `POST /bill-payments
Idempotency-Key: nuru-demo-001

{
  "billProductCode": "NURU",
  "accountNumber": "001234",
  "amount": 10,
  "currency": "USD"
}`,
  status: 'GET /bill-payments/{fondekaReference}',
};

export function generateMetadata({ searchParams }) {
  return createMetadata('nuruApi', paymentApiLanguage(searchParams.lang));
}

export default function NuruApiPage({ searchParams }) {
  const lang = paymentApiLanguage(searchParams.lang);
  const copy = content[lang];
  return (
    <NuruGuide lang={lang} service="nuruApi" copy={copy} actions={
      <>
        <a href={`${businessApiGuidesUrl}?lang=${lang}&doc=bill-payments`} className="btn btn-primary">{copy.docs}</a>
        <a href={businessAppUrl} className="btn btn-ghost">{copy.portal}</a>
      </>
    }>
      <section className="border-b border-fondeka-mint/30 py-12 md:py-16">
        <div className="container-pad max-w-4xl">
          <h2 className="h">{copy.examples}</h2>
          <p className="mt-4 leading-relaxed text-gray-700">{copy.setup}</p>
          <code className="mt-2 block text-xs sm:text-sm [overflow-wrap:anywhere]">{'/business-api/v1/businesses/{businessId}'}</code>
          {Object.entries(requests).map(([key, example]) => (
            <div key={key} className="mt-7 grid gap-3 md:grid-cols-[1fr_2fr]">
              <h3 className="text-lg font-bold md:pt-4">{copy[key]}</h3>
              <pre className="min-w-0 whitespace-pre-wrap rounded-xl bg-fondeka-dark p-4 text-xs leading-relaxed text-white sm:text-sm [overflow-wrap:anywhere]"><code>{example}</code></pre>
            </div>
          ))}
          <p className="mt-6 leading-relaxed text-gray-700 [overflow-wrap:anywhere]">{copy.result}</p>
        </div>
      </section>
    </NuruGuide>
  );
}
