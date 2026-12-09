import { NextResponse } from 'next/server';
import { readWebsiteMaintenance } from '@/lib/websiteMaintenance';
import { preferredLanguage } from '@/lib/language';
import { paymentApiLanguage } from '@/lib/paymentApiContent';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  const url = new URL(request.url);
  const language = url.searchParams.has('lang')
    ? paymentApiLanguage(url.searchParams.get('lang'))
    : preferredLanguage(request.headers.get('accept-language'));
  const status = await readWebsiteMaintenance(language);
  return NextResponse.json(status || { status: 'unavailable' }, {
    status: status ? 200 : 503,
    headers: { 'Cache-Control': 'private, no-store, max-age=0', Vary: 'Accept-Language' },
  });
}
