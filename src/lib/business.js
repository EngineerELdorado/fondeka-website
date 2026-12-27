export const businessAppUrl = 'https://web.fondeka.com';
export const businessApiGuidesUrl = `${businessAppUrl}/api-guides`;
export const businessApiDocsUrl = `${businessAppUrl}/docs/business-api`;

export function isBusinessApiGuide(pathname) {
  return pathname === '/docs/faq' || pathname === '/bill-payment-api' || pathname.startsWith('/bill-payment-api/');
}
