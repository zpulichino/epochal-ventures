(function () {
  // Year
  const year = document.getElementById('y');
  if (year) year.textContent = new Date().getFullYear();

  // Active nav
  const here = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('nav a').forEach(a => {
    const href = a.getAttribute('href');
    if (href && href.endsWith(here)) a.classList.add('active');
  });

  // Mobile dropdown toggle for About
  const dropdown = document.getElementById('aboutMenu');
  const toggle = dropdown?.querySelector('.dropdown-toggle');

  function isMobile() {
    return window.matchMedia('(max-width: 780px)').matches;
  }

  if (toggle && dropdown) {
    toggle.addEventListener('click', (e) => {
      // On mobile: toggle open; On desktop: let hover handle it
      if (isMobile()) {
        e.preventDefault();
        const open = dropdown.classList.toggle('open');
        toggle.setAttribute('aria-expanded', String(open));
      }
    });

    // Keep ARIA in sync on resize
    window.addEventListener('resize', () => {
      if (!isMobile()) {
        dropdown.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }
})();
