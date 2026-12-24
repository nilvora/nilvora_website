
(() => {
  if (window.nilvoraImages) {
    document.querySelectorAll('[data-image]').forEach(image => {
      const source = window.nilvoraImages[image.dataset.image];
      if (source) image.src = source;
    });

    document.querySelectorAll('[data-css-image]').forEach(element => {
      const source = window.nilvoraImages[element.dataset.cssImage];
      if (source) element.style.backgroundImage = `url('${source}')`;
    });
  }

  const body = document.body;
  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.primary-nav');
  const langSelect = document.getElementById('language-select');

  const searchPanel = document.getElementById('search-panel');
  const searchToggle = document.querySelector('.search-toggle');
  const searchClose = document.querySelector('.search-close');
  const searchInput = document.getElementById('site-search');
  const searchFeedback = document.getElementById('search-feedback');
  const searchSubmit = document.getElementById('search-submit');

  // Mobile Navigation
  menu.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');

    menu.setAttribute('aria-expanded', String(isOpen));
    menu.setAttribute(
      'aria-label',
      isOpen ? 'Close navigation' : 'Open navigation'
    );
  });

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      menu.setAttribute('aria-expanded', 'false');
    });
  });

  // Search Panel
  searchToggle.addEventListener('click', () => {
    searchPanel.hidden = !searchPanel.hidden;

    if (!searchPanel.hidden) {
      searchInput.focus();
    }
  });

  searchClose.addEventListener('click', () => {
    searchPanel.hidden = true;
  });

  searchSubmit.addEventListener('click', runSearch);

  searchInput.addEventListener('keydown', event => {
    if (event.key === 'Enter') {
      runSearch();
    }
  });

  function runSearch() {
    const term = searchInput.value.trim().toLowerCase();

    if (!term) {
      searchFeedback.textContent =
        body.dir === 'rtl'
          ? 'اكتب ما تريد اكتشافه أولًا.'
          : 'Type something you would like to discover.';
      return;
    }

    const cards = [...document.querySelectorAll('.experience-card')];

    const match = cards.find(card =>
      card.textContent.toLowerCase().includes(term)
    );

    if (match) {
      searchFeedback.textContent =
        body.dir === 'rtl'
          ? 'وجدنا قسمًا قد يهمك.'
          : 'We found a section that may interest you.';

      searchPanel.hidden = true;

      match.scrollIntoView({
        behavior: 'smooth',
        block: 'center'
      });

      match.focus({ preventScroll: true });
      match.style.outline = '2px solid #bd812b';

      setTimeout(() => {
        match.style.outline = '';
      }, 1800);

    } else {
      searchFeedback.textContent =
        body.dir === 'rtl'
          ? 'لم نعثر على تطابق. جرّب المراكب أو الإقامات أو المطاعم.'
          : 'No match found. Try boats, stays, marketplace, dining or day use.';
    }
  }

  // Language Switcher
  function setLanguage(language) {
    const isArabic = language === 'ar';

    body.lang = language;
    body.dir = isArabic ? 'rtl' : 'ltr';

    document.documentElement.lang = language;
    document.documentElement.dir = body.dir;

    document.querySelectorAll('[data-en][data-ar]').forEach(el => {
      el.innerHTML = el.dataset[isArabic ? 'ar' : 'en'];
    });

    document.querySelectorAll(
      '[data-en-placeholder][data-ar-placeholder]'
    ).forEach(el => {
      el.placeholder = el.dataset[
        isArabic ? 'arPlaceholder' : 'enPlaceholder'
      ];
    });

    // Update accessibility labels
    searchToggle.setAttribute(
      'aria-label',
      isArabic ? 'فتح البحث' : 'Show search'
    );

    searchClose.setAttribute(
      'aria-label',
      isArabic ? 'إغلاق البحث' : 'Close search'
    );

    menu.setAttribute(
      'aria-label',
      menu.classList.contains('open')
        ? (isArabic ? 'إغلاق القائمة' : 'Close navigation')
        : (isArabic ? 'فتح القائمة' : 'Open navigation')
    );

    // Search placeholder
    searchInput.placeholder = isArabic
      ? 'مراكب، إقامات، مطاعم...'
      : 'Boats, stays, dining…';

    langSelect.value = language;

    try {
      localStorage.setItem('nilvora-language', language);
    } catch (e) {
      // Local storage may be unavailable.
    }
  }

  langSelect.addEventListener('change', event => {
    setLanguage(event.target.value);
  });

  // Restore Saved Language
  let savedLanguage = 'en';

  try {
    savedLanguage = localStorage.getItem('nilvora-language') || 'en';
  } catch (e) {
    // Use English as the default language.
  }

  setLanguage(savedLanguage);

  // Dynamic Copyright Year
  document.getElementById('year').textContent =
    new Date().getFullYear();

})();
