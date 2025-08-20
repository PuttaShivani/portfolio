(function () {
  const root = document.documentElement;
  const themeToggleButton = document.getElementById('themeToggle');
  const backToTopButton = document.getElementById('backToTop');

  function applyTheme(theme) {
    if (theme === 'dark') {
      root.setAttribute('data-theme', 'dark');
      if (themeToggleButton) themeToggleButton.innerHTML = '<i class="bi bi-sun"></i>';
    } else {
      root.setAttribute('data-theme', 'light');
      if (themeToggleButton) themeToggleButton.innerHTML = '<i class="bi bi-moon-stars"></i>';
    }
  }

  function getPreferredTheme() {
    const saved = localStorage.getItem('theme');
    if (saved) return saved;
    const mql = window.matchMedia('(prefers-color-scheme: dark)');
    return mql.matches ? 'dark' : 'light';
  }

  // Initialize theme
  applyTheme(getPreferredTheme());

  // Toggle click
  if (themeToggleButton) {
    themeToggleButton.addEventListener('click', () => {
      const current = root.getAttribute('data-theme') || 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      localStorage.setItem('theme', next);
    });
  }

  // Smooth close the responsive navbar after click
  const navLinks = document.querySelectorAll('.navbar .nav-link');
  const navbarCollapse = document.getElementById('navbarSupportedContent');
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (navbarCollapse && navbarCollapse.classList.contains('show')) {
        new bootstrap.Collapse(navbarCollapse).hide();
      }
    });
  });

  // ScrollSpy
  try {
    new bootstrap.ScrollSpy(document.body, { target: '#mainNav', offset: 100 });
  } catch (e) {
    // Ignore if Bootstrap JS not loaded
  }

  // Reveal on scroll
  const revealElements = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('show');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );
  revealElements.forEach((el) => observer.observe(el));

  // Back to top button
  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      backToTopButton && (backToTopButton.style.display = 'inline-flex');
    } else {
      backToTopButton && (backToTopButton.style.display = 'none');
    }
  });
  backToTopButton && backToTopButton.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // Contact form handler
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name');
      const email = document.getElementById('email');
      const message = document.getElementById('message');
      let isValid = true;

      [name, email, message].forEach((input) => {
        if (!input.value || (input.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value))) {
          input.classList.add('is-invalid');
          isValid = false;
        } else {
          input.classList.remove('is-invalid');
        }
      });

      if (!isValid) return;

      const subject = encodeURIComponent(`Portfolio inquiry from ${name.value}`);
      const body = encodeURIComponent(`${message.value}\n\n— ${name.value} (${email.value})`);
      const mailto = `mailto:puttashivani2003@gmail.com?subject=${subject}&body=${body}`;
      window.location.href = mailto;
      const alertEl = document.getElementById('formAlert');
      if (alertEl) alertEl.classList.remove('d-none');
    });
  }

  // Footer year
  const yearSpan = document.getElementById('year');
  if (yearSpan) yearSpan.textContent = new Date().getFullYear();
})();



