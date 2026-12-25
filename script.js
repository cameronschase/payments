// Light/dark theme toggle (same as cameronchase.net). theme-init.js sets the
// initial theme before paint; this flips it and remembers the choice.
(() => {
  const toggle = document.getElementById('themeToggle');
  if (!toggle) return;
  toggle.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
  });
})();
