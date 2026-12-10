(() => {
  'use strict';
  const photo = document.querySelector('#start .hero-photo');
  const first = photo?.querySelector('img');
  if (!first) return;

  // Keep the original Biak image and its responsive sources as the fallback.
  const choices = [
    {
      src: 'assets/images/gallery/corallus-caninus/corallus-caninus-galeria-07.webp',
      alt: 'Wąż z hodowli Gonzo Exotics — wybrane zdjęcie W-007',
      className: 'home-slide--w007'
    },
    {
      src: 'assets/morelia/lokalizacje/pyton-zielony-lokalizacje-04.webp',
      alt: 'Pyton zielony — zbliżenie głowy i tułowia, zdjęcie W-132',
      className: 'home-slide--w132'
    }
  ];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  async function start() {
    const additional = await Promise.all(choices.map(async (choice) => {
      const image = new Image();
      image.decoding = 'async';
      image.src = choice.src;
      image.alt = choice.alt;
      image.className = `home-slide home-slide--additional ${choice.className}`;
      try {
        await image.decode();
        return image;
      } catch {
        return null;
      }
    }));
    // Never hide the original image when an additional photograph fails to load.
    if (additional.some(image => !image)) return;

    const slides = [first, ...additional];
    first.classList.add('home-slide', 'is-current');
    additional.forEach(image => {
      image.setAttribute('aria-hidden', 'true');
      photo.append(image);
    });
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'home-slideshow-toggle';
    let playing = !reducedMotion.matches;
    let current = 0;
    let timer;

    function schedule() {
      window.clearTimeout(timer);
      if (!playing || document.hidden) return;
      timer = window.setTimeout(() => {
        slides[current].classList.remove('is-current');
        slides[current].setAttribute('aria-hidden', 'true');
        current = (current + 1) % slides.length;
        slides[current].classList.add('is-current');
        slides[current].removeAttribute('aria-hidden');
        schedule();
      }, 9000);
    }
    function updateButton() {
      button.textContent = playing ? 'Ⅱ' : '▶';
      button.setAttribute('aria-label', playing ? 'Wstrzymaj pokaz zdjęć' : 'Wznów pokaz zdjęć');
      button.title = button.getAttribute('aria-label');
    }
    button.addEventListener('click', () => {
      playing = !playing;
      updateButton();
      schedule();
    });
    document.addEventListener('visibilitychange', schedule);
    reducedMotion.addEventListener('change', () => {
      playing = !reducedMotion.matches;
      updateButton();
      schedule();
    });
    updateButton();
    photo.append(button);
    schedule();
  }

  if (document.readyState === 'complete') start();
  else window.addEventListener('load', start, { once: true });
})();
