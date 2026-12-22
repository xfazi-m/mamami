/* ==========================================================================
   Pracownia Mamami — Q&A Accordion
   ========================================================================== */

(() => {
  const items = Array.from(document.querySelectorAll('[data-qa-item]'));
  if (!items.length) return;

  items.forEach((item) => {
    const trigger = item.querySelector('.qa-trigger');
    if (!trigger) return;

    trigger.addEventListener('click', () => {
      const isOpen = item.classList.toggle('is-open');
      trigger.setAttribute('aria-expanded', String(isOpen));
    });
  });
})();
