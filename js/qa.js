/* ==========================================================================
   Pracownia Mamami — Q&A Accordion (kategorie + pytania)
   ========================================================================== */

(() => {
  const categories = Array.from(document.querySelectorAll('[data-qa-cat]'));
  categories.forEach((cat) => {
    const trigger = cat.querySelector('.qa-cat__trigger');
    if (!trigger) return;

    trigger.addEventListener('click', () => {
      const isOpen = cat.classList.toggle('is-open');
      trigger.setAttribute('aria-expanded', String(isOpen));
    });
  });

  const items = Array.from(document.querySelectorAll('[data-qa-item]'));
  items.forEach((item) => {
    const trigger = item.querySelector('.qa-trigger');
    if (!trigger) return;

    trigger.addEventListener('click', () => {
      const isOpen = item.classList.toggle('is-open');
      trigger.setAttribute('aria-expanded', String(isOpen));
    });
  });
})();
