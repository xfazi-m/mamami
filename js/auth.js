/* ==========================================================================
   Pracownia Mamami — Walidacja logowania i rejestracji (silne hasło)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Przełączanie widoczności hasła
  document.querySelectorAll('[data-toggle-password]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.togglePassword;
      const input = document.getElementById(targetId);
      if (!input) return;
      const isPassword = input.type === 'password';
      input.type = isPassword ? 'text' : 'password';
      btn.setAttribute('aria-label', isPassword ? 'Ukryj hasło' : 'Pokaż hasło');
    });
  });

  // Przycisk Google
  document.querySelectorAll('[data-google-auth]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const feedback = document.getElementById('authFeedback');
      if (!feedback) return;
      const mode = btn.dataset.googleAuth === 'register' ? 'rejestracji' : 'logowania';
      feedback.hidden = false;
      feedback.classList.remove('is-error');
      feedback.textContent = `Połączenie z kontem Google (${mode}) zostanie uruchomione po podpięciu serwera uwierzytelniania.`;
    });
  });

  // Formularz logowania
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('loginEmail');
      const password = document.getElementById('loginPassword');
      const feedback = document.getElementById('authFeedback');

      if (!email || !password || !feedback) return;

      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
      email.classList.toggle('is-error', !emailValid);
      password.classList.toggle('is-error', password.value.length === 0);

      if (!emailValid || password.value.length === 0) {
        feedback.hidden = false;
        feedback.classList.add('is-error');
        feedback.textContent = 'Wpisz poprawny adres e-mail oraz hasło.';
        return;
      }

      feedback.hidden = false;
      feedback.classList.remove('is-error');
      feedback.textContent = 'Dane poprawne — logowanie będzie aktywne po uruchomieniu bazy użytkowniczek.';
    });
  }

  // Formularz rejestracji + silne hasło + potwierdzenie hasła
  const registerForm = document.getElementById('registerForm');
  if (registerForm) {
    const nameInput = document.getElementById('regName');
    const emailInput = document.getElementById('regEmail');
    const pwInput = document.getElementById('regPassword');
    const confirmInput = document.getElementById('regPasswordConfirm');
    const strengthBox = document.getElementById('passwordStrength');
    const strengthFill = document.getElementById('passwordStrengthFill');
    const matchHint = document.getElementById('passwordMatchHint');
    const feedback = document.getElementById('authFeedback');

    const rules = {
      length: (v) => v.length >= 8,
      case: (v) => /[a-z]/.test(v) && /[A-Z]/.test(v),
      number: (v) => /\d/.test(v),
      special: (v) => /[^A-Za-z0-9]/.test(v),
    };

    const evaluatePassword = (val) => {
      if (strengthBox) {
        strengthBox.classList.toggle('is-visible', val.length > 0);
      }
      let score = 0;
      Object.entries(rules).forEach(([key, fn]) => {
        const met = fn(val);
        if (met) score += 1;
        const ruleEl = document.querySelector(`[data-rule="${key}"]`);
        if (ruleEl) ruleEl.classList.toggle('is-met', met);
      });
      if (strengthFill) {
        strengthFill.setAttribute('data-level', String(score));
      }
      return score;
    };

    const checkMatch = () => {
      if (!pwInput || !confirmInput || !matchHint) return false;
      const p1 = pwInput.value;
      const p2 = confirmInput.value;

      if (!p2) {
        matchHint.textContent = '';
        matchHint.classList.remove('is-error', 'is-ok');
        confirmInput.classList.remove('is-error');
        return false;
      }

      if (p1 === p2) {
        matchHint.textContent = 'Hasła są identyczne.';
        matchHint.classList.remove('is-error');
        matchHint.classList.add('is-ok');
        confirmInput.classList.remove('is-error');
        return true;
      }

      matchHint.textContent = 'Hasła muszą być takie same.';
      matchHint.classList.remove('is-ok');
      matchHint.classList.add('is-error');
      confirmInput.classList.add('is-error');
      return false;
    };

    if (pwInput) {
      pwInput.addEventListener('input', () => {
        evaluatePassword(pwInput.value);
        checkMatch();
      });
    }

    if (confirmInput) {
      confirmInput.addEventListener('input', checkMatch);
    }

    registerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!nameInput || !emailInput || !pwInput || !confirmInput || !feedback) return;

      const nameOk = nameInput.value.trim().length >= 3;
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim());
      const score = evaluatePassword(pwInput.value);
      const matchOk = pwInput.value.length > 0 && pwInput.value === confirmInput.value;

      nameInput.classList.toggle('is-error', !nameOk);
      emailInput.classList.toggle('is-error', !emailOk);
      pwInput.classList.toggle('is-error', score < 4);
      confirmInput.classList.toggle('is-error', !matchOk);

      if (!nameOk || !emailOk) {
        feedback.hidden = false;
        feedback.classList.add('is-error');
        feedback.textContent = 'Podaj imię i nazwisko oraz poprawny adres e-mail.';
        return;
      }

      if (score < 4) {
        feedback.hidden = false;
        feedback.classList.add('is-error');
        feedback.textContent = 'Hasło musi spełniać wszystkie 4 zasady bezpieczeństwa (min. 8 znaków, duża i mała litera, cyfra, znak specjalny).';
        return;
      }

      if (!matchOk) {
        feedback.hidden = false;
        feedback.classList.add('is-error');
        feedback.textContent = 'Oba wpisane hasła muszą być identyczne.';
        return;
      }

      feedback.hidden = false;
      feedback.classList.remove('is-error');
      feedback.textContent = `Dziękujemy, ${nameInput.value.trim()}! Formularz rejestracji przeszedł walidację.`;
    });
  }
});
