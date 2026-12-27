import DownloadAppButton from '@/components/DownloadAppButton';
import NuruGuide from '@/components/NuruGuide';
import { paymentApiLanguage } from '@/lib/paymentApiContent';
import { createMetadata } from '@/lib/seo';

const content = {
  en: {
    parent: 'Bill payments',
    kicker: 'Goma · North Kivu · DR Congo',
    title: 'Pay for NURU electricity online in Goma',
    intro: 'Top up your NURU account in the Fondeka app with your customer code. Once the payment is complete, NURU credits your account directly. There’s no token to enter on your meter.',
    download: 'Download Fondeka',
    stepsTitle: 'How to pay your NURU electricity bill',
    steps: [
      'Open bill payments in Fondeka, choose Electricity and select NURU.',
      'Enter your NURU customer code. Keep any zeros at the beginning.',
      'Check that the name and code on screen match the account you want to top up.',
      'Enter the amount, choose a payment method and review the total before confirming.',
      'Open the payment in your transaction history to check its status and view your receipt.',
    ],
    notice: 'If the name is wrong or missing, stop and check the code. A credit to the wrong NURU account cannot be reversed.',
    questions: 'NURU electricity payments in Goma',
    faqs: [
      { q: 'Which provider should I choose for “Nuru energie” in Goma?', a: 'Select NURU under Electricity in Fondeka. Virunga Energies is a separate provider in Goma. Check the name shown for your NURU customer code before you pay.' },
      { q: 'What is my NURU customer code?', a: 'It’s your NURU account number, a code of 1 to 10 digits. If you’re unsure of your code, check with NURU before paying.' },
      { q: 'How much can I add to my NURU account?', a: 'The credit can range from USD 0.50 to USD 500. Your account may have a higher minimum or a lower maximum. Use the limits shown in Fondeka after you enter your code.' },
      { q: 'Can I pay for NURU electricity with Mobile Money?', a: 'Check the payment methods in Fondeka after entering your amount. If Mobile Money is available, choose your provider and review any fees and the total before authorizing the payment.' },
      { q: 'Why is my NURU payment still pending?', a: 'Fondeka is waiting for confirmation. Check the original transaction and do not pay again while it is pending. If the status stays pending, contact support with the payment reference.' },
      { q: 'Where is my NURU electricity token?', a: 'NURU applies the credit directly. You can check the completed payment and its reference in Fondeka. If a PDF receipt is available, you can open it from the transaction details.' },
    ],
    support: 'Get help with a NURU payment',
    relatedTitle: 'Building an app for NURU customers?',
    relatedLink: 'Explore the NURU electricity payment API',
  },
  fr: {
    parent: 'Paiement de factures',
    kicker: 'Goma · Nord-Kivu · RDC',
    title: 'Payer l’électricité NURU en ligne à Goma',
    intro: 'Rechargez votre compte NURU dans l’application Fondeka avec votre code client. Une fois le paiement confirmé, NURU crédite directement votre compte. Vous n’avez aucun jeton à saisir sur le compteur.',
    download: 'Télécharger Fondeka',
    stepsTitle: 'Comment payer sa facture d’électricité NURU ?',
    steps: [
      'Dans Fondeka, ouvrez la rubrique des factures, choisissez Électricité puis NURU.',
      'Saisissez votre code client NURU en gardant les zéros au début.',
      'Vérifiez que le nom et le code affichés correspondent au compte à recharger.',
      'Saisissez le montant, choisissez un moyen de paiement et vérifiez le total avant de confirmer.',
      'Ouvrez le paiement dans votre historique pour suivre son statut et consulter votre reçu.',
    ],
    notice: 'Si le nom est incorrect ou absent, arrêtez-vous et vérifiez le code. Une recharge envoyée au mauvais compte NURU est irréversible.',
    questions: 'Questions sur la recharge NURU à Goma',
    faqs: [
      { q: 'Je cherche « Nuru energie » à Goma. Quel fournisseur choisir ?', a: 'Dans la rubrique Électricité de Fondeka, sélectionnez NURU. Virunga Energies est un autre fournisseur à Goma. Vérifiez le nom associé à votre code client NURU avant de payer.' },
      { q: 'Quel est mon code client NURU ?', a: 'C’est votre numéro de compte NURU. Il comporte de 1 à 10 chiffres. En cas de doute, vérifiez votre code auprès de NURU avant de payer.' },
      { q: 'Quel montant puis-je recharger sur mon compte NURU ?', a: 'Le montant de la recharge peut aller de 0,50 à 500 USD. Selon votre compte, le minimum peut être plus élevé ou le maximum plus bas. Respectez les limites indiquées dans Fondeka après la saisie du code.' },
      { q: 'Puis-je payer le courant NURU avec Mobile Money ?', a: 'Consultez les moyens de paiement proposés dans Fondeka après avoir saisi le montant. Si Mobile Money est disponible, choisissez votre opérateur et vérifiez les frais éventuels et le total avant de valider.' },
      { q: 'Pourquoi mon paiement NURU est-il en attente ?', a: 'Fondeka attend la confirmation du paiement. Consultez la transaction initiale et ne payez pas une deuxième fois. Si le statut ne change pas, contactez l’assistance avec la référence du paiement.' },
      { q: 'Où trouver mon jeton d’électricité NURU ?', a: 'NURU crédite directement votre compte sans jeton. Retrouvez le paiement confirmé et sa référence dans Fondeka. Si un reçu PDF est disponible, vous pouvez l’ouvrir dans le détail de la transaction.' },
    ],
    support: 'Obtenir de l’aide pour un paiement NURU',
    relatedTitle: 'Vous développez une application pour les clients NURU ?',
    relatedLink: 'Découvrir l’API de paiement d’électricité NURU',
  },
};

export function generateMetadata({ searchParams }) {
  return createMetadata('nuru', paymentApiLanguage(searchParams.lang));
}

export default function NuruPage({ searchParams }) {
  const lang = paymentApiLanguage(searchParams.lang);
  const copy = content[lang];
  return (
    <NuruGuide lang={lang} service="nuru" copy={copy}
      actions={<DownloadAppButton className="w-full max-w-xs" variant="hero" ctaLabel={copy.download} trackingId="nuru-download-cta" />}
    />
  );
}
