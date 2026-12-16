// Rendered once in the server root head so the document has its theme before paint.
export const preferencesBootstrap = `(() => {
  const root = document.documentElement;
  const system = matchMedia('(prefers-color-scheme: light)');
  function read(key) {
    try { return localStorage.getItem(key); } catch { return null; }
  }
  function applyTheme() {
    const selected = read('portfolio-theme');
    root.dataset.theme = selected === 'light' || selected === 'dark'
      ? selected : system.matches ? 'light' : 'dark';
  }
  applyTheme();
  if (read('portfolio-pause-ambient') === 'true') root.dataset.ambientPaused = 'true';
  system.addEventListener('change', applyTheme);
  addEventListener('storage', event => {
    if (event.key === 'portfolio-theme' || event.key === null) applyTheme();
  });
  for (const eventName of ['pageswap', 'pagereveal']) {
    addEventListener(eventName, event => {
      const transition = event.viewTransition;
      if (transition) {
        transition.ready.catch(() => {});
        transition.finished.catch(() => {});
      }
    });
  }
})();`;