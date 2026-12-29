/* ==========================================================================
   Pracownia Mamami — Interaktywny Cennik (zakładki kategorii)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const detailsSection = document.getElementById('cennik-szczegoly');
  const categoryTriggers = document.querySelectorAll('[data-pricing-target]');
  const panels = document.querySelectorAll('[data-pricing-panel]');
  const headingEl = document.getElementById('pricingDetailsHeading');

  if (!detailsSection || !categoryTriggers.length || !panels.length) return;

  const titles = {
    'kobieta': 'Cennik — Kobieta',
    'dziewczynka-nastolatka': 'Cennik — Dziewczynka i nastolatka',
    'zajecia-grupowe': 'Cennik — Zajęcia grupowe'
  };

  const activateCategory = (key, shouldScroll = true) => {
    if (!titles[key]) return;

    detailsSection.hidden = false;

    if (headingEl) {
      headingEl.textContent = titles[key];
    }

    categoryTriggers.forEach((el) => {
      const isMatch = el.dataset.pricingTarget === key;
      el.classList.toggle('is-active', isMatch);
      if (el.hasAttribute('aria-selected')) {
        el.setAttribute('aria-selected', isMatch ? 'true' : 'false');
      }
    });

    panels.forEach((panel) => {
      panel.hidden = panel.dataset.pricingPanel !== key;
    });

    if (shouldScroll) {
      detailsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  categoryTriggers.forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const key = trigger.dataset.pricingTarget;
      activateCategory(key, true);
      if (history.replaceState) {
        history.replaceState(null, '', `#${key}`);
      }
    });
  });

  const initialHash = window.location.hash.replace('#', '');
  if (titles[initialHash]) {
    activateCategory(initialHash, false);
  }
});
