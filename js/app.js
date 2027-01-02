/* ==========================================================================
   Pracownia Mamami — Smooth Scroll Reveal & Magnetic Interactions
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const navbar = document.getElementById('navbar');
  const navbarBar = document.querySelector('.navbar__bar');

  if (navbarBar) {
    navbarBar.addEventListener('mousemove', (e) => {
      const rect = navbarBar.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      navbarBar.style.setProperty('--glass-x', `${x.toFixed(1)}%`);
      navbarBar.style.setProperty('--glass-y', `${y.toFixed(1)}%`);
    });
  }

  window.addEventListener(
    'scroll',
    () => {
      if (navbar) {
        navbar.classList.toggle('is-scrolled', window.scrollY > 24);
      }
    },
    { passive: true }
  );

  // Dropdown toggle for touch/click & Escape close
  const dropdowns = document.querySelectorAll('[data-dropdown]');
  dropdowns.forEach((dd) => {
    const trigger = dd.querySelector('.nav-dropdown__trigger');
    if (!trigger) return;
    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = !dd.classList.contains('is-open');
      dropdowns.forEach((other) => {
        other.classList.remove('is-open');
        const t = other.querySelector('.nav-dropdown__trigger');
        if (t) t.setAttribute('aria-expanded', 'false');
      });
      if (willOpen) {
        dd.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  document.addEventListener('click', () => {
    dropdowns.forEach((dd) => {
      dd.classList.remove('is-open');
      const t = dd.querySelector('.nav-dropdown__trigger');
      if (t) t.setAttribute('aria-expanded', 'false');
    });
  });

  // Mobilne menu hamburgerowe + akordeony podstron
  const mobileToggle = document.getElementById('mobileMenuToggle');
  const mobileMenu = document.getElementById('mobileMenu');

  const setMobileMenuOpen = (open) => {
    if (!mobileToggle || !mobileMenu) return;
    mobileMenu.classList.toggle('is-open', open);
    document.documentElement.classList.toggle('is-mobile-menu-open', open);
    mobileToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    mobileToggle.setAttribute('aria-label', open ? 'Zamknij menu' : 'Otwórz menu');
    mobileMenu.setAttribute('aria-hidden', open ? 'false' : 'true');
  };

  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = !mobileMenu.classList.contains('is-open');
      setMobileMenuOpen(willOpen);
    });

    mobileMenu.addEventListener('click', (e) => {
      e.stopPropagation();
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMobileMenuOpen(false));
    });

    mobileMenu.querySelectorAll('[data-mobile-accordion]').forEach((group) => {
      const btn = group.querySelector(':scope > button');
      if (!btn) return;
      btn.addEventListener('click', () => {
        const willOpen = !group.classList.contains('is-open');
        group.classList.toggle('is-open', willOpen);
        btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
        const anyOpen = mobileMenu.querySelector('[data-mobile-accordion].is-open') !== null;
        mobileMenu.classList.toggle('has-expanded', anyOpen);
      });
    });

    document.addEventListener('click', () => setMobileMenuOpen(false));

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 980) setMobileMenuOpen(false);
    });
  }

  // Scroll-Triggered Reveal System
  const revealEls = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // Tactile Magnetic Hover for Primary & Secondary Buttons
  const magneticEls = document.querySelectorAll('.magnetic');
  magneticEls.forEach((el) => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const relX = e.clientX - rect.left - rect.width / 2;
      const relY = e.clientY - rect.top - rect.height / 2;
      el.style.transform = `translate3d(${(relX * 0.14).toFixed(1)}px, ${(relY * 0.18).toFixed(1)}px, 0)`;
    });

    el.addEventListener('mouseleave', () => {
      el.style.transform = 'translate3d(0, 0, 0)';
    });
  });

  // Płynne zanikanie zawartości przy przechodzeniu między podstronami Cennika
  const pricingContainer = document.querySelector('.pricing-container');
  if (pricingContainer) {
    window.addEventListener('pageshow', (e) => {
      if (e.persisted) {
        pricingContainer.classList.remove('is-leaving');
      }
    });

    const transitionLinks = document.querySelectorAll('.pricing-cat-row, .pricing-back');
    transitionLinks.forEach((link) => {
      link.addEventListener('click', (e) => {
        if (
          e.defaultPrevented ||
          e.metaKey ||
          e.ctrlKey ||
          e.shiftKey ||
          e.altKey ||
          link.target === '_blank'
        ) {
          return;
        }
        const href = link.getAttribute('href');
        if (!href || href.startsWith('#')) return;

        e.preventDefault();
        pricingContainer.classList.add('is-leaving');
        window.setTimeout(() => {
          window.location.href = link.href;
        }, 250);
      });
    });
  }

  // Fala wychodząca dokładnie od klikniętego przycisku Zaloguj się / Rejestracja
  const waveStateRaw = sessionStorage.getItem('mamamiWave');
  if (waveStateRaw) {
    sessionStorage.removeItem('mamamiWave');
    try {
      const waveState = JSON.parse(waveStateRaw);
      const revealOverlay = document.createElement('div');
      revealOverlay.className = 'page-wave-overlay is-revealing';
      revealOverlay.style.setProperty('--wave-x', `${waveState.x}px`);
      revealOverlay.style.setProperty('--wave-y', `${waveState.y}px`);
      document.body.appendChild(revealOverlay);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          revealOverlay.classList.add('is-done');
        });
      });
      window.setTimeout(() => revealOverlay.remove(), 680);
    } catch (_) {
      // Ignoruj nieprawidłowy zapis sesji
    }
  }

  const authWaveLinks = document.querySelectorAll('a[href$="logowanie.html"], a[href$="rejestracja.html"]');
  authWaveLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      if (
        e.defaultPrevented ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey ||
        link.target === '_blank'
      ) {
        return;
      }

      e.preventDefault();
      const rect = link.getBoundingClientRect();
      const originX = rect.width > 0 ? Math.round(rect.left + rect.width / 2) : Math.round(window.innerWidth / 2);
      const originY = rect.height > 0 ? Math.round(rect.top + rect.height / 2) : 44;

      sessionStorage.setItem('mamamiWave', JSON.stringify({ x: originX, y: originY }));

      const overlay = document.createElement('div');
      overlay.className = 'page-wave-overlay';
      overlay.style.setProperty('--wave-x', `${originX}px`);
      overlay.style.setProperty('--wave-y', `${originY}px`);
      document.body.appendChild(overlay);

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          overlay.classList.add('is-expanding');
        });
      });

      window.setTimeout(() => {
        window.location.href = link.href;
      }, 560);
    });
  });

  // Rozwijane opisy zajęć ("Zobacz więcej") na podstronach Oferty
  const classItems = document.querySelectorAll('[data-class-item]');
  classItems.forEach((item) => {
    const btn = item.querySelector('.pricing-more-btn');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const willOpen = !item.classList.contains('is-open');
      item.classList.toggle('is-open', willOpen);
      btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
      btn.textContent = willOpen ? 'Zwiń opis' : 'Zobacz więcej';
    });
  });

  // Próba blokady orientacji pionowej (działa w PWA / trybie pełnoekranowym) + nakładka w poziomie na telefonie
  try {
    if (window.screen && window.screen.orientation && typeof window.screen.orientation.lock === 'function') {
      window.screen.orientation.lock('portrait').catch(() => {});
    }
  } catch (e) {}

  if (!document.querySelector('.portrait-lock-overlay')) {
    const lockOverlay = document.createElement('div');
    lockOverlay.className = 'portrait-lock-overlay';
    lockOverlay.setAttribute('role', 'status');
    lockOverlay.setAttribute('aria-live', 'polite');
    lockOverlay.innerHTML =
      '<img src="assets/images/brand/logo-mamami-tree.svg" alt="Mamami" class="portrait-lock-overlay__logo" />' +
      '<p class="portrait-lock-overlay__title">Obróć telefon do pozycji pionowej</p>' +
      '<p class="portrait-lock-overlay__desc">Strona jest dostosowana do przeglądania w pionie.</p>';
    document.body.appendChild(lockOverlay);
  }
});
