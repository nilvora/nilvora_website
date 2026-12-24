(() => {
  const body = document.body;

  const imageConfig = window.NILVORA_IMAGES || {};
  document.querySelectorAll('img[data-image]').forEach(image => {
    const config = imageConfig[image.dataset.image];
    if (!config || !config.src) return;
    image.src = config.src;
    if (config.fallback) {
      image.addEventListener('error', () => {
        if (image.src !== new URL(config.fallback, window.location.href).href) {
          image.src = config.fallback;
        }
      }, { once: true });
    }
  });

  const header = document.getElementById('site-header');
  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.primary-nav');
  const langSelect = document.getElementById('language-select');

  const setHeader = () => header.classList.toggle('scrolled', window.scrollY > 30);
  setHeader();
  window.addEventListener('scroll', setHeader, { passive: true });

  menu.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
  }));

  function setLanguage(language) {
    const arabic = language === 'ar';
    body.lang = language;
    body.dir = arabic ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
    document.documentElement.dir = body.dir;
    document.querySelectorAll('[data-en][data-ar]').forEach(element => {
      const translation = element.dataset[arabic ? 'ar' : 'en'];
      // Rich text is limited to authored line breaks and emphasis in headings.
      // Labels and controls update text only, so their existing child elements survive.
      if (translation.includes('<br>') || translation.includes('<em>')) {
        element.innerHTML = translation;
      } else {
        const inlineElements = [...element.children];
        element.textContent = translation;
        inlineElements.forEach(child => element.appendChild(child));
      }
    });
    menu.setAttribute('aria-label', nav.classList.contains('open')
      ? (arabic ? 'إغلاق القائمة' : 'Close navigation')
      : (arabic ? 'فتح القائمة' : 'Open navigation'));
    langSelect.value = language;
    try { localStorage.setItem('nilvora-language', language); } catch (_) {}
  }
  langSelect.addEventListener('change', event => setLanguage(event.target.value));
  let language = 'en';
  try { language = localStorage.getItem('nilvora-language') || 'en'; } catch (_) {}
  setLanguage(language);
  document.getElementById('year').textContent = new Date().getFullYear();

  // Progressive reveal: content remains visible if scripting or animation is unavailable.
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.intro-band, .section-top, .nile-copy, .culture-copy, .bazaar-heading, .why-heading, .why-list, .contact-section').forEach(el => {
      el.classList.add('reveal');
      observer.observe(el);
    });
  }
})();
