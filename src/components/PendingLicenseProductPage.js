'use client';
import Link from 'next/link';
import { useI18n } from '@/lib/i18n';
import ProductStatusBadge from './ProductStatusBadge';

export default function PendingLicenseProductPage({ title, body, icon }) {
  const { t, lang } = useI18n();

  return (
    <main className="section">
      <div className="container-pad grid gap-10 md:grid-cols-2 items-start">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="h">{title}</h1>
            <ProductStatusBadge status="Pending license" />
          </div>
          <p className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-5 leading-7 text-amber-950">
            {body}
          </p>
          <Link href={`/?lang=${lang}#products`} className="btn btn-primary mt-6 inline-flex">
            {t('common.cta.viewAvailableProducts')}
          </Link>
        </div>
        <img src={icon} alt="" className="w-full h-80 object-cover rounded-2xl border" />
      </div>
    </main>
  );
}
