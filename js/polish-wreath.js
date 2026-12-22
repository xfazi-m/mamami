// Automatyczne dopasowanie polskich znaków (ą, ć, ę, ł, ń, ó, ś, ź, ż)
// oraz klasycznego, kaligraficznego Z/z w stylu kroju "wreath"
(function () {
  const map = {
    'ą': { base: 'a', cls: 'wr-ogonek wr-a-ogonek' },
    'Ą': { base: 'A', cls: 'wr-ogonek wr-upper' },
    'ę': { base: 'e', cls: 'wr-ogonek wr-e-ogonek' },
    'Ę': { base: 'E', cls: 'wr-ogonek wr-upper' },
    'ć': { base: 'c', cls: 'wr-acute wr-c-acute' },
    'Ć': { base: 'C', cls: 'wr-acute wr-upper' },
    'ń': { base: 'n', cls: 'wr-acute' },
    'Ń': { base: 'N', cls: 'wr-acute wr-upper' },
    'ó': { base: 'o', cls: 'wr-acute' },
    'Ó': { base: 'O', cls: 'wr-acute wr-upper' },
    'ś': { base: 's', cls: 'wr-acute' },
    'Ś': { base: 'S', cls: 'wr-acute wr-upper' },
    'ł': { base: 'l', cls: 'wr-slash' },
    'Ł': { base: 'L', cls: 'wr-slash wr-upper' },
    'ż': { base: 'z', cls: 'wr-dot wr-z-clean' },
    'Ż': { base: 'Z', cls: 'wr-dot wr-upper wr-z-clean' },
    'ź': { base: 'z', cls: 'wr-acute wr-z-clean' },
    'Ź': { base: 'Z', cls: 'wr-acute wr-upper wr-z-clean' },
    'z': { base: 'z', cls: 'wr-z-clean' },
    'Z': { base: 'Z', cls: 'wr-z-clean wr-upper' },
  };

  const regex = /[ąĄćĆęĘłŁńŃóÓśŚźŹżŻzZ]/g;

  function processTextNodes(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    const nodes = [];
    let node;
    while ((node = walker.nextNode())) {
      if (!node.nodeValue || !regex.test(node.nodeValue)) continue;
      const parentTag = node.parentElement && node.parentElement.tagName;
      if (parentTag === 'SCRIPT' || parentTag === 'STYLE') continue;
      nodes.push(node);
    }

    nodes.forEach((textNode) => {
      const text = textNode.nodeValue;
      const frag = document.createDocumentFragment();
      let lastIndex = 0;
      regex.lastIndex = 0;
      let match;

      while ((match = regex.exec(text)) !== null) {
        if (match.index > lastIndex) {
          frag.appendChild(document.createTextNode(text.slice(lastIndex, match.index)));
        }
        const ch = match[0];
        const info = map[ch];
        const span = document.createElement('span');
        span.className = `wr-char ${info.cls}`;

        if (info.cls.includes('wr-z-clean')) {
          const isUpper = ch === 'Z' || ch === 'Ż' || ch === 'Ź';
          span.setAttribute('aria-label', ch);
          span.innerHTML = isUpper
            ? '<svg class="wr-z-svg wr-z-svg--upper" viewBox="0 0 18 22" fill="none" aria-hidden="true"><path d="M2.6 4.2C6.8 3.7 11.4 4.1 15.0 3.7L4.2 18.0C8.0 17.7 12.2 18.1 15.6 17.6" stroke="currentColor" stroke-width="1.05" stroke-linecap="round" stroke-linejoin="round"/></svg>'
            : '<svg class="wr-z-svg wr-z-svg--lower" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M2.2 3.4C5.1 3.0 8.2 3.3 10.6 3.0L3.0 11.2C6.0 10.9 8.8 11.2 11.4 10.8" stroke="currentColor" stroke-width="0.92" stroke-linecap="round" stroke-linejoin="round"/></svg>';
        } else {
          span.textContent = info.base;
        }
        frag.appendChild(span);
        lastIndex = regex.lastIndex;
      }

      if (lastIndex < text.length) {
        frag.appendChild(document.createTextNode(text.slice(lastIndex)));
      }
      textNode.parentNode.replaceChild(frag, textNode);
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.hero-gallery__brand').forEach((el) => {
      processTextNodes(el);
    });
  });
})();
