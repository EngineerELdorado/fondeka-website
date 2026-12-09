'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { useI18n } from '@/lib/i18n';
import { isMaintenancePublicPath } from '@/lib/websiteMaintenance';

// Catch flag changes in already-open tabs and client-cached navigation as well as
// fresh requests. The server remains responsible for rendering the maintenance page.
export default function MaintenanceWatcher() {
  const pathname = usePathname();
  const { lang } = useI18n();

  useEffect(() => {
    if (isMaintenancePublicPath(pathname)) return;
    let active = true;
    let checking = false;
    let controller;

    const check = async () => {
      if (!active || checking || document.hidden) return;
      checking = true;
      controller = new AbortController();
      const timeout = window.setTimeout(() => controller.abort(), 5000);
      try {
        const response = await fetch(`/api/maintenance?lang=${lang}`, { cache: 'no-store', signal: controller.signal });
        if (response.ok && (await response.json()).maintenanceRequired === true && active) {
          window.location.reload();
        }
      } catch {
        // An unknown status leaves the current page in place; the next check retries.
      } finally {
        window.clearTimeout(timeout);
        checking = false;
      }
    };

    check();
    const interval = window.setInterval(check, 30000);
    document.addEventListener('visibilitychange', check);
    window.addEventListener('online', check);
    window.addEventListener('pageshow', check);
    return () => {
      active = false;
      controller?.abort();
      window.clearInterval(interval);
      document.removeEventListener('visibilitychange', check);
      window.removeEventListener('online', check);
      window.removeEventListener('pageshow', check);
    };
  }, [pathname, lang]);

  return null;
}
