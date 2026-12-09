(() => {
  let checking = false;
  const check = async () => {
    if (checking || document.hidden) return;
    checking = true;
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 5000);
    try {
      const language = document.documentElement.lang === 'fr' ? 'fr' : 'en';
      const response = await fetch(`/api/maintenance?lang=${language}`, { cache: 'no-store', signal: controller.signal });
      // Only a confirmed false clears maintenance; errors must not cause reload loops.
      if (response.ok && (await response.json()).maintenanceRequired === false) window.location.reload();
    } catch {
      // Stay on the maintenance page and try again later.
    } finally {
      window.clearTimeout(timeout);
      checking = false;
    }
  };
  window.setInterval(check, 30000);
  document.addEventListener('visibilitychange', check);
  window.addEventListener('online', check);
  window.addEventListener('pageshow', check);
})();
