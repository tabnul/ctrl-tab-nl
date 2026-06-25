// CTRL-TAB site — shared JS
(function () {
  // ── Mobile nav toggle
  const toggle = document.querySelector('.nav-toggle');
  const mobileNav = document.querySelector('.nav-mobile');
  if (toggle && mobileNav) {
    toggle.addEventListener('click', () => {
      const open = mobileNav.style.display === 'flex';
      mobileNav.style.display = open ? 'none' : 'flex';
      toggle.setAttribute('aria-expanded', !open);
    });
  }

  // ── Mark active nav links
  const path = window.location.pathname.replace(/\/$/, '') || '/';
  document.querySelectorAll('a[data-nav]').forEach(link => {
    const href = link.getAttribute('href').replace(/\/$/, '') || '/';
    if (path === href || (href !== '/' && href !== '/index.html' && path.startsWith(href))) {
      link.classList.add('active');
    }
  });
})();
