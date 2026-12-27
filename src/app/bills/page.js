import JsonLd from '@/components/JsonLd';
import { createMetadata, createServiceSchema } from '@/lib/seo';
import { paymentApiLanguage } from '@/lib/paymentApiContent';
import BillsClient from './BillsClient';

export function generateMetadata({ searchParams }) {
  return createMetadata('bills', paymentApiLanguage(searchParams.lang));
}

export default function BillsPage({ searchParams }) {
  const lang = paymentApiLanguage(searchParams.lang);
  return (
    <>
      <BillsClient icon={searchParams.icon} />
      <JsonLd data={createServiceSchema('bills', lang)} />
    </>
  );
}
