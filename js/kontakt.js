/* ==========================================================================
   Mamami — Walidacja formularza kontaktowego i animowane rozwijane menu
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Własne rozwijane menu "Temat wiadomości"
  const dropdown = document.getElementById('contactTopicDropdown');
  const trigger = document.getElementById('contactTopicTrigger');
  const valueLabel = document.getElementById('contactTopicValue');
  const hiddenInput = document.getElementById('contactTopic');

  if (dropdown && trigger && valueLabel && hiddenInput) {
    const options = dropdown.querySelectorAll('.contact-dropdown__option');

    const setDropdownOpen = (open) => {
      dropdown.classList.toggle('is-open', open);
      trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
    };

    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      setDropdownOpen(!dropdown.classList.contains('is-open'));
    });

    options.forEach((opt) => {
      opt.addEventListener('click', () => {
        const val = opt.dataset.value || opt.textContent.trim();
        valueLabel.textContent = val;
        hiddenInput.value = val;
        options.forEach((o) => {
          const selected = o === opt;
          o.classList.toggle('is-selected', selected);
          o.setAttribute('aria-selected', selected ? 'true' : 'false');
        });
        setDropdownOpen(false);
      });
    });

    document.addEventListener('click', (e) => {
      if (!dropdown.contains(e.target)) {
        setDropdownOpen(false);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        setDropdownOpen(false);
      }
    });
  }

  // Walidacja formularza kontaktowego
  const form = document.getElementById('contactForm');
  if (!form) return;

  const nameInput = document.getElementById('contactName');
  const emailInput = document.getElementById('contactEmail');
  const messageInput = document.getElementById('contactMessage');
  const consentInput = document.getElementById('contactConsent');
  const feedback = document.getElementById('contactFeedback');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!nameInput || !emailInput || !messageInput || !consentInput || !feedback) return;

    const nameOk = nameInput.value.trim().length >= 2;
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim());
    const messageOk = messageInput.value.trim().length >= 5;
    const consentOk = consentInput.checked;

    nameInput.classList.toggle('is-error', !nameOk);
    emailInput.classList.toggle('is-error', !emailOk);
    messageInput.classList.toggle('is-error', !messageOk);

    if (!nameOk || !emailOk || !messageOk) {
      feedback.hidden = false;
      feedback.classList.add('is-error');
      feedback.textContent = 'Uzupełnij imię i nazwisko, poprawny adres e-mail oraz treść wiadomości.';
      return;
    }

    if (!consentOk) {
      feedback.hidden = false;
      feedback.classList.add('is-error');
      feedback.textContent = 'Zaznacz zgodę na przetwarzanie danych, aby wysłać wiadomość.';
      return;
    }

    feedback.hidden = false;
    feedback.classList.remove('is-error');
    feedback.textContent = `Dziękujemy, ${nameInput.value.trim()}! Twoja wiadomość została przygotowana do wysłania.`;
    form.reset();
  });
});
