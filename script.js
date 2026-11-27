(() => {
  'use strict';
  const root = document.documentElement;
  const toggle = document.getElementById('theme-toggle');
  const panel = document.getElementById('theme-panel');
  const choices = [...document.querySelectorAll('[data-theme-choice]')];
  const valid = ['dark', 'clean', 'geo'];
  const read = (key) => { try { return localStorage.getItem(key); } catch { return null; } };
  const write = (key, value) => { try { localStorage.setItem(key, value); } catch {} };
  function applyTheme(theme) {
    if (!valid.includes(theme)) theme = 'dark';
    root.dataset.theme = theme;
    document.querySelector('meta[name=theme-color]').content = {dark:'#11151b',clean:'#f6f7fa',geo:'#0c1d2a'}[theme];
    choices.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.themeChoice === theme)));
    write('abir-portfolio-theme', theme);
  }
  applyTheme(read('abir-portfolio-theme') || 'dark');
  function showPanel(open) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.querySelector('span').textContent = open ? '−' : '＋';
    panel.hidden = !open;
  }
  toggle.addEventListener('click', () => showPanel(panel.hidden));
  choices.forEach(b => b.addEventListener('click', () => applyTheme(b.dataset.themeChoice)));
  const nav = document.getElementById('nav');
  const menu = document.querySelector('.menu-toggle');
  function showNav(open) { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', String(open)); menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation'); }
  menu.addEventListener('click', () => showNav(!nav.classList.contains('open')));
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => showNav(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { if (!panel.hidden) { showPanel(false); toggle.focus(); } if (nav.classList.contains('open')) { showNav(false); menu.focus(); } } });
  if ('IntersectionObserver' in window) {
    const sections = [...document.querySelectorAll('main section[id]')];
    const links = [...nav.querySelectorAll('a')];
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) { links.forEach(a => { if (a.hash === '#' + entry.target.id) a.setAttribute('aria-current','location'); else a.removeAttribute('aria-current'); }); } });
    }, {rootMargin:'-20% 0px -60% 0px'});
    sections.forEach(s => observer.observe(s));
  }
})();
