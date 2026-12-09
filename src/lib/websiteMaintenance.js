export const maintenancePublicPaths = ['/end-user-agreement', '/privacy', '/compliance', '/support'];

export function isMaintenancePublicPath(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/';
  return maintenancePublicPaths.some(publicPath => path === publicPath || path.startsWith(`${publicPath}/`));
}

export function normalizeMaintenanceStatus(value) {
  if (!value || typeof value.maintenanceRequired !== 'boolean') return null;
  const text = (input, limit) => typeof input === 'string' ? input.trim().slice(0, limit) : '';
  return {
    maintenanceRequired: value.maintenanceRequired,
    maintenanceTitle: text(value.maintenanceTitle, 200),
    maintenanceMessage: text(value.maintenanceMessage, 4000),
  };
}

export async function readWebsiteMaintenance(language, {
  fetchImpl = fetch,
  statusUrl = process.env.WEBSITE_MAINTENANCE_STATUS_URL || 'https://api.fondeka.com/public/website-maintenance',
  timeoutMs = 2000,
} = {}) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetchImpl(statusUrl, {
      cache: 'no-store',
      redirect: 'error',
      headers: { Accept: 'application/json', 'Accept-Language': language === 'fr' ? 'fr' : 'en' },
      signal: controller.signal,
    });
    if (!response.ok) return null;
    return normalizeMaintenanceStatus(await response.json());
  } catch {
    // Unknown status never invents a maintenance flag or an authoritative recovery.
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

const copy = {
  en: {
    title: 'Under maintenance',
    message: 'We’re carrying out maintenance on Fondeka. Please try again shortly.',
    retry: 'Try again',
    legal: 'Legal information and support remain available.',
    terms: 'Terms of Use', privacy: 'Privacy Policy', compliance: 'Compliance', support: 'Contact support',
    languages: 'Language',
  },
  fr: {
    title: 'Maintenance en cours',
    message: 'Une maintenance est en cours sur Fondeka. Veuillez réessayer dans quelques instants.',
    retry: 'Réessayer',
    legal: 'Les informations légales et le support restent accessibles.',
    terms: 'Conditions générales d’utilisation', privacy: 'Politique de confidentialité', compliance: 'Conformité', support: 'Contacter le support',
    languages: 'Langue',
  },
};

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]));
}

// Served before Next renders a marketing page, including for crawlers and visitors
// without JavaScript. No marketing navigation, app redirects or external CTAs escape it.
export function renderMaintenanceHtml(language, status, searchParams = new URLSearchParams()) {
  const lang = language === 'fr' ? 'fr' : 'en';
  const content = copy[lang];
  const alternate = language => {
    const params = new URLSearchParams(searchParams);
    params.delete('_rsc');
    params.set('lang', language);
    return escapeHtml(`?${params}`);
  };
  const link = (path, label) => `<a href="${path}?lang=${lang}">${escapeHtml(label)}</a>`;

  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${content.title} | Fondeka</title>
  <link rel="icon" href="/icon.svg" type="image/svg+xml">
  <style>
    *{box-sizing:border-box}body{margin:0;background:#fff;color:#0d1f14;font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;line-height:1.6}
    .shell{max-width:720px;margin:auto;padding:32px 24px 48px}.top{display:flex;align-items:center;justify-content:space-between;gap:20px;flex-wrap:wrap;padding-bottom:24px;border-bottom:1px solid #e5e7eb}.brand{display:flex;align-items:center;gap:10px;font-size:20px;font-weight:700}.brand img{display:block}
    .languages{display:flex;gap:16px;font-size:14px}.languages a{color:#4b5563;padding:8px 0;text-underline-offset:4px}.languages [aria-current]{font-weight:600;color:#0d1f14}
    main{margin:80px 0}h1{font-size:30px;line-height:1.3;letter-spacing:-.02em;margin:0;font-weight:650;overflow-wrap:anywhere}
    .message{font-size:16px;color:#4b5563;margin:20px 0 24px;white-space:pre-line;overflow-wrap:anywhere}.retry{display:inline-block;border:1px solid #4f805c;color:#355c43;border-radius:6px;padding:9px 18px;font-size:14px;font-weight:600;text-decoration:none}.retry:hover{background:#f9fafb}
    footer{padding-top:24px;border-top:1px solid #e5e7eb}footer nav{display:flex;flex-wrap:wrap;gap:12px 24px;font-size:14px}footer a{color:#4b5563;text-underline-offset:4px}
    a:focus-visible{outline:2px solid #4f805c;outline-offset:4px}@media(max-width:480px){.shell{padding:24px 20px 40px}main{margin:56px 0}h1{font-size:26px}.languages{gap:12px}}
  </style>
  <script src="/maintenance-recovery.js" defer></script>
</head>
<body>
  <div class="shell">
    <header class="top">
      <div class="brand"><img src="/icon.svg" alt="" width="32" height="32"><span>Fondeka</span></div>
      <nav class="languages" aria-label="${content.languages}"><a href="${alternate('en')}" lang="en"${lang === 'en' ? ' aria-current="page"' : ''}>English</a><a href="${alternate('fr')}" lang="fr"${lang === 'fr' ? ' aria-current="page"' : ''}>Français</a></nav>
    </header>
    <main>
      <h1>${escapeHtml(status.maintenanceTitle || content.title)}</h1>
      <p class="message">${escapeHtml(status.maintenanceMessage || content.message)}</p>
      <a class="retry" href="">${content.retry}</a>
    </main>
    <footer><nav aria-label="${content.legal}">${link('/end-user-agreement', content.terms)}${link('/privacy', content.privacy)}${link('/compliance', content.compliance)}${link('/support', content.support)}</nav></footer>
  </div>
</body>
</html>`;
}
