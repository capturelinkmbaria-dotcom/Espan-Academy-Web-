/* ============================================================
   ESPAN ACADEMY — JAVASCRIPT
   Handles: landing buttons, login modal, smooth scroll, cards
   ============================================================ */

(function () {
  /* ============================================
     LANDING PAGE LOGIC
     ============================================ */
  const guestBtn   = document.getElementById('guestBtn');
  const studentBtn = document.getElementById('studentBtn');
  const loginModal = document.getElementById('loginModal');
  const closeModal = document.getElementById('closeModal');
  const loginForm  = document.getElementById('studentLoginForm');
  const loginError = document.getElementById('loginError');

  // Guest button → go to main site
  if (guestBtn) {
    guestBtn.addEventListener('click', () => {
      window.location.href = 'home.html';
    });
  }

  // Open modal
  if (studentBtn && loginModal) {
    studentBtn.addEventListener('click', () => {
      loginModal.classList.add('active');
      loginModal.setAttribute('aria-hidden', 'false');
    });
  }

  // Close modal (button)
  if (closeModal && loginModal) {
    closeModal.addEventListener('click', () => {
      loginModal.classList.remove('active');
      loginModal.setAttribute('aria-hidden', 'true');
    });
  }

  // Close modal (click outside)
  if (loginModal) {
    loginModal.addEventListener('click', (e) => {
      if (e.target === loginModal) {
        loginModal.classList.remove('active');
        loginModal.setAttribute('aria-hidden', 'true');
      }
    });
  }

  // Close modal (ESC key)
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && loginModal && loginModal.classList.contains('active')) {
      loginModal.classList.remove('active');
      loginModal.setAttribute('aria-hidden', 'true');
    }
  });

  // DEMO login validation
  // Replace with real authentication when you have a backend
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const id   = document.getElementById('studentId').value.trim();
      const pass = document.getElementById('studentPass').value.trim();

      const DEMO_ID   = 'ESP-2027-001';
      const DEMO_PASS = 'espan2027';

      if (id === DEMO_ID && pass === DEMO_PASS) {
        loginError.classList.remove('show');
        alert('Welcome back, Student! Redirecting to the school site...');
        window.location.href = 'home.html';
      } else {
        loginError.querySelector('span').textContent =
          'Invalid Student ID or password. Try ESP-2027-001 / espan2027';
        loginError.classList.add('show');
      }
    });
  }

  /* ============================================
     HOME PAGE LOGIC (runs only if elements exist)
     ============================================ */

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href !== '#' && href.length > 1) {
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          const headerOffset = 90;
          const elementPosition = target.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
          window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
        }
      }
    });
  });

  // Feature card click highlight
  const cards = document.querySelectorAll('.feature-card');
  cards.forEach(card => {
    card.addEventListener('click', function () {
      cards.forEach(c => (c.style.borderTopColor = 'var(--maroon)'));
      this.style.borderTopColor = 'var(--gray-dark)';
    });
  });

  // Ticker blink effect
  const ticker = document.querySelector('.ticker');
  if (ticker) {
    setInterval(() => {
      ticker.style.backgroundColor = '#5c1420';
      setTimeout(() => {
        ticker.style.backgroundColor = '';
      }, 600);
    }, 8000);
  }

  // Console greeting
  console.log(
    '%c🏫 ESPAN ACADEMY – ECDE & Lower Primary (Grades 1–3)',
    'font-size: 15px; font-weight: bold; color: #7b1e2b;'
  );
})();