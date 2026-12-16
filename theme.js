(function () {
  const key = 'archive-theme';
  function apply(mode) {
    document.documentElement.dataset.theme = mode;
    if (document.body) document.body.classList.toggle('dark-mode', mode === 'dark');
  }
  let mode = 'light';
  try { if (localStorage.getItem(key) === 'dark') mode = 'dark'; } catch (_) {}
  apply(mode);
  document.addEventListener('DOMContentLoaded', () => apply(document.documentElement.dataset.theme));
  window.toggleTheme = function () {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    apply(next);
    try { localStorage.setItem(key, next); } catch (_) {}
  };
  window.addEventListener('storage', e => { if (e.key === key) apply(e.newValue === 'dark' ? 'dark' : 'light'); });
})();
