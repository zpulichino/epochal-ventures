(function() {
    const year = document.getElementById('y');
    if (year) year.textContent = new Date().getFullYear();
  
    // Highlight current nav link
    const here = location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('nav a').forEach(a => {
      const href = a.getAttribute('href');
      if (href && href.endsWith(here)) a.classList.add('active');
    });
  })();
  