// Dynamic 20-Font Previewer (?font=1..20) for MAMAMI Brand Title
(function () {
  const params = new URLSearchParams(window.location.search);
  const idx = parseInt(params.get('font') || '0', 10);
  if (!idx || idx < 1 || idx > 20) return;

  const fonts = [
    { id: 1, name: 'Alex Brush', query: 'Alex+Brush', text: 'Mamami', size: '112px', ls: '0em', weight: '400' },
    { id: 2, name: 'Great Vibes', query: 'Great+Vibes', text: 'Mamami', size: '112px', ls: '0.01em', weight: '400' },
    { id: 3, name: 'WindSong', query: 'WindSong:wght@500', text: 'Mamami', size: '104px', ls: '0em', weight: '500' },
    { id: 4, name: 'Sacramento', query: 'Sacramento', text: 'Mamami', size: '110px', ls: '0.01em', weight: '400' },
    { id: 5, name: 'Dancing Script', query: 'Dancing+Script:wght@600', text: 'Mamami', size: '106px', ls: '0em', weight: '600' },
    { id: 6, name: 'Kaushan Script', query: 'Kaushan+Script', text: 'MAMAMI', size: '86px', ls: '0.03em', weight: '400' },
    { id: 7, name: 'Caveat Brush', query: 'Caveat+Brush', text: 'MAMAMI', size: '108px', ls: '0.04em', weight: '400' },
    { id: 8, name: 'Kalam', query: 'Kalam:wght@700', text: 'MAMAMI', size: '94px', ls: '0.05em', weight: '700' },
    { id: 9, name: 'Comforter Brush', query: 'Comforter+Brush', text: 'Mamami', size: '118px', ls: '0.01em', weight: '400' },
    { id: 10, name: 'Water Brush', query: 'Water+Brush', text: 'Mamami', size: '112px', ls: '0.01em', weight: '400' },
    { id: 11, name: 'Kolker Brush', query: 'Kolker+Brush', text: 'Mamami', size: '132px', ls: '0.01em', weight: '400' },
    { id: 12, name: 'Yatra One', query: 'Yatra+One', text: 'MAMAMI', size: '92px', ls: '0.05em', weight: '400' },
    { id: 13, name: 'Amatic SC', query: 'Amatic+SC:wght@700', text: 'MAMAMI', size: '118px', ls: '0.09em', weight: '700' },
    { id: 14, name: 'Shadows Into Light', query: 'Shadows+Into+Light', text: 'MAMAMI', size: '98px', ls: '0.08em', weight: '400' },
    { id: 15, name: 'Reenie Beanie', query: 'Reenie+Beanie', text: 'Mamami', size: '124px', ls: '0.02em', weight: '400' },
    { id: 16, name: 'Homemade Apple', query: 'Homemade+Apple', text: 'Mamami', size: '82px', ls: '0.02em', weight: '400' },
    { id: 17, name: 'Cinzel Decorative', query: 'Cinzel+Decorative:wght@700', text: 'MAMAMI', size: '88px', ls: '0.06em', weight: '700' },
    { id: 18, name: 'Fraunces', query: 'Fraunces:opsz,wght@9..144,500', text: 'MAMAMI', size: '92px', ls: '0.04em', weight: '500' },
    { id: 19, name: 'Yeseva One', query: 'Yeseva+One', text: 'MAMAMI', size: '92px', ls: '0.04em', weight: '400' },
    { id: 20, name: 'Philosopher', query: 'Philosopher:wght@700', text: 'MAMAMI', size: '94px', ls: '0.06em', weight: '700' },
  ];

  const cfg = fonts[idx - 1];
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = `https://fonts.googleapis.com/css2?family=${cfg.query}&display=swap`;
  document.head.appendChild(link);

  const brandEl = document.querySelector('.hero-gallery__brand em');
  if (brandEl) {
    brandEl.textContent = cfg.text;
    brandEl.style.fontFamily = `'${cfg.name}', cursive, serif`;
    brandEl.style.fontSize = cfg.size;
    brandEl.style.letterSpacing = cfg.ls;
    brandEl.style.fontWeight = cfg.weight;
    brandEl.style.lineHeight = '1.05';
  }
})();
