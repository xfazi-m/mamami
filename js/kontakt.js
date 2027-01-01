/* ==========================================================================
   Mamami — Walidacja formularza kontaktowego
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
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
