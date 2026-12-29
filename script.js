const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();


// Prosty lightbox galerii
const lightbox=document.querySelector('.lightbox');
if(lightbox){const lbImg=lightbox.querySelector('img');document.querySelectorAll('[data-lightbox]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();lbImg.src=a.href;lightbox.classList.add('open')}));lightbox.querySelector('button').addEventListener('click',()=>lightbox.classList.remove('open'));lightbox.addEventListener('click',e=>{if(e.target===lightbox)lightbox.classList.remove('open')});}


// GA4 + prywatnosc: podstawowy Consent Mode.
// Google Analytics nie jest ladowany ani nie wysyla danych przed zgoda uzytkownika.
(() => {
  const GA_MEASUREMENT_ID = 'G-2ZTT829812';
  const CONSENT_KEY = 'gonzo_exotics_analytics_consent';
  const PENDING_OFFER_KEY = 'gonzo_exotics_pending_ebook_offer';
  const CONSENT_GRANTED = 'granted';
  const CONSENT_DENIED = 'denied';
  const books = [
    {
      id: 'corallus-caninus-pl',
      name: 'Corallus caninus — kompletny przewodnik hodowli i rozmnażania',
      language: 'pl',
      offerPath: '/platne-ebooki/',
      store: '1koszyk',
      storeUrl: 'https://1ct.eu/VOmPD',
      currency: 'PLN',
      price: 49.99
    },
    {
      id: 'corallus-caninus-en',
      name: 'Corallus caninus — The Complete Guide to Husbandry and Breeding',
      language: 'en',
      offerPath: '/english/paid/corallus-caninus/',
      store: 'payhip',
      storeUrl: 'https://payhip.com/b/LJRxU'
    },
    {
      id: 'green-tree-pythons-en',
      name: 'Green Tree Pythons',
      language: 'en',
      offerPath: '/english/paid/',
      store: 'payhip',
      storeUrl: 'https://payhip.com/b/OwZSL'
    }
  ];
  let analyticsStarted = false;
  const isEnglishPage = document.documentElement.lang.toLowerCase().startsWith('en');
  const consentCopy = isEnglishPage ? {
    title: 'Privacy and analytics',
    description: 'We would like to use optional Google Analytics 4 to understand visits, free guide downloads and interest in our e-books. Analytics starts only if you agree. The site works normally if you decline.',
    policy: 'Privacy policy (in Polish)',
    reject: 'Decline',
    accept: 'Accept analytics',
    settings: 'Privacy settings'
  } : {
    title: 'Prywatność i statystyki',
    description: 'Chcemy używać opcjonalnego Google Analytics 4, aby mierzyć ruch na stronie, pobrania darmowych materiałów i zainteresowanie e-bookami. Analityka uruchomi się dopiero po Twojej zgodzie. Strona działa tak samo po odmowie.',
    policy: 'Polityka prywatności',
    reject: 'Nie zgadzam się',
    accept: 'Akceptuję analitykę',
    settings: 'Ustawienia prywatności'
  };

  if (document.body?.dataset.academy) consentCopy.description += isEnglishPage
    ? ' The Academy also measures course navigation, completion, exam outcomes and printing in aggregate; notes, answers and names are never sent as event parameters.'
    : ' W Akademii mierzymy także nawigację, ukończenie kursu, wyniki zaliczenia i wydruki. Treści notatek, odpowiedzi ani imion i nazwisk nie przesyłamy w parametrach zdarzeń.';
  
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function gtag(){ window.dataLayer.push(arguments); };

  window.gtag('consent', 'default', {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    functionality_storage: 'granted',
    security_storage: 'granted'
  });

  const readConsent = () => {
    try { return window.localStorage.getItem(CONSENT_KEY); }
    catch (_) { return null; }
  };

  const writeConsent = (value) => {
    try { window.localStorage.setItem(CONSENT_KEY, value); }
    catch (_) {}
  };

  const deleteAnalyticsCookies = () => {
    document.cookie.split(';').forEach((item) => {
      const name = item.split('=')[0].trim();
      if (!/^_ga(?:_|$)|^_gid$|^_gat/.test(name)) return;
      document.cookie = `${name}=; Max-Age=0; path=/; SameSite=Lax`;
      document.cookie = `${name}=; Max-Age=0; path=/; domain=.gonzoexotics.pl; SameSite=Lax`;
      document.cookie = `${name}=; Max-Age=0; path=/; domain=gonzoexotics.pl; SameSite=Lax`;
    });
  };

  const normalizeOfferPath = (path) => path.replace(/index\.html$/, '').replace(/\/?$/, '/');

  const bookEventFields = (book) => ({
    book_id: book.id,
    book_language: book.language,
    items: [{
      item_id: book.id,
      item_name: book.name,
      item_variant: book.language,
      quantity: 1,
      ...(book.price !== undefined ? { price: book.price } : {})
    }],
    ...(book.price !== undefined ? { currency: book.currency, value: book.price } : {})
  });

  const takePendingOffer = () => {
    try {
      const offer = window.sessionStorage.getItem(PENDING_OFFER_KEY);
      window.sessionStorage.removeItem(PENDING_OFFER_KEY);
      return JSON.parse(offer);
    } catch (_) {
      return null;
    }
  };

  const startAnalytics = () => {
    // Academy previews are isolated: never load the production tag on draft/other origins.
    if (document.body?.dataset.academy && (location.hostname !== 'gonzoexotics.pl' || location.protocol !== 'https:' || document.querySelector('meta[name=robots][content*="noindex"]'))) return;
    if (analyticsStarted) return;
    analyticsStarted = true;

    window.gtag('consent', 'update', {
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied'
    });

    window.gtag('js', new Date());
    window.gtag('config', GA_MEASUREMENT_ID, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      cookie_expires: 31536000,
      cookie_update: false
    });

    const gaScript = document.createElement('script');
    gaScript.async = true;
    gaScript.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_MEASUREMENT_ID)}`;
    gaScript.dataset.gonzoAnalytics = 'true';
    document.head.appendChild(gaScript);

    const book = books.find(({ offerPath }) => offerPath === normalizeOfferPath(window.location.pathname));
    const pendingOffer = takePendingOffer();
    if (!book) return;
    if (pendingOffer?.bookId === book.id && document.referrer) {
      const referrer = new URL(document.referrer);
      if (referrer.origin === window.location.origin && referrer.pathname === pendingOffer.fields.source_path) {
        window.gtag('event', 'select_item', { ...bookEventFields(book), ...pendingOffer.fields });
      }
    }
    window.gtag('event', 'view_item', bookEventFields(book));
  };

  const removeConsentBanner = () => {
    document.querySelector('.analytics-consent')?.remove();
  };

  const showConsentBanner = () => {
    removeConsentBanner();

    const banner = document.createElement('section');
    banner.className = 'analytics-consent';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-modal', 'false');
    banner.setAttribute('aria-labelledby', 'analytics-consent-title');
    banner.innerHTML = `
      <div class="analytics-consent__copy">
        <strong id="analytics-consent-title">${consentCopy.title}</strong>
        <p>${consentCopy.description} <a href="${isEnglishPage ? '/english/privacy/' : '/polityka-prywatnosci.html'}">${consentCopy.policy}</a>.</p>
      </div>
      <div class="analytics-consent__actions">
        <button type="button" class="analytics-consent__button analytics-consent__button--secondary" data-analytics-reject>${consentCopy.reject}</button>
        <button type="button" class="analytics-consent__button" data-analytics-accept>${consentCopy.accept}</button>
      </div>
    `;
    document.body.appendChild(banner);

    banner.querySelector('[data-analytics-accept]')?.addEventListener('click', () => {
      writeConsent(CONSENT_GRANTED);
      removeConsentBanner();
      startAnalytics();
    });

    banner.querySelector('[data-analytics-reject]')?.addEventListener('click', () => {
      const wasGranted = readConsent() === CONSENT_GRANTED || analyticsStarted;
      writeConsent(CONSENT_DENIED);
      takePendingOffer();
      window.gtag('consent', 'update', {
        analytics_storage: 'denied',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied'
      });
      deleteAnalyticsCookies();
      removeConsentBanner();
      if (wasGranted) window.location.reload();
    });
  };

  const addPrivacySettingsLink = () => {
    const footerLinks = document.querySelector('.footer-links');
    if (!footerLinks || footerLinks.querySelector('[data-privacy-settings]')) return;

    const separator = document.createElement('span');
    separator.setAttribute('aria-hidden', 'true');
    separator.textContent = ' • ';

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'privacy-settings-button';
    button.dataset.privacySettings = 'true';
    button.textContent = consentCopy.settings;
    button.addEventListener('click', showConsentBanner);

    footerLinks.append(separator, button);
  };

  const opensInCurrentTab = (event, link) =>
    event.type === 'click' && (!link.target || link.target === '_self') &&
    !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey;

  const trackStoreClick = (event, link, fields) => {
    if (!opensInCurrentTab(event, link)) {
      window.gtag('event', 'store_click', fields);
      return;
    }

    // Give the tag time to send before same-tab navigation. The link still works
    // if the tag is blocked or unavailable.
    event.preventDefault();
    let followed = false;
    const followLink = () => {
      if (followed) return;
      followed = true;
      window.clearTimeout(timeout);
      link.cloneNode().click();
    };
    const timeout = window.setTimeout(followLink, 200);
    window.gtag('event', 'store_click', { ...fields, event_callback: followLink, event_timeout: 200 });
  };

  const trackLink = (event) => {
    if (event.defaultPrevented || !analyticsStarted || readConsent() !== CONSENT_GRANTED) return;

    const link = event.target.closest('a[href]');
    if (!link) return;
    const url = new URL(link.href);
    const linkUrl = url.origin + url.pathname;
    const sourcePath = window.location.pathname;

    if (link.matches('[data-ebook-download], [data-resource-download]')) {
      let fileName = url.pathname.split('/').pop() || '';
      try { fileName = decodeURIComponent(fileName); } catch (_) {}

      window.gtag('event', 'ebook_download', {
        ebook_name: link.dataset.ebookName,
        ebook_language: link.dataset.ebookLanguage || (isEnglishPage ? 'en' : 'pl'),
        resource_id: link.dataset.ebookResourceId,
        resource_language: link.dataset.resourceLanguage,
        file_extension: fileName.split('.').pop()?.toLowerCase() || '',
        file_name: fileName,
        file_url: linkUrl,
        link_text: link.textContent.replace(/\s+/g, ' ').trim(),
        source_path: sourcePath
      });
      return;
    }

    if (link.dataset.ebookOffer && url.origin === window.location.origin) {
      const book = books.find(({ offerPath }) => offerPath === normalizeOfferPath(url.pathname));
      if (!book) return;
      const fields = {
        item_list_id: link.dataset.ebookOffer,
        resource_id: link.closest('[data-resource-id]')?.dataset.resourceId,
        source_path: sourcePath
      };
      if (opensInCurrentTab(event, link)) {
        // Send from the offer page so leaving this page cannot interrupt delivery.
        try {
          window.sessionStorage.setItem(PENDING_OFFER_KEY, JSON.stringify({ bookId: book.id, fields }));
          return;
        } catch (_) {}
      }
      window.gtag('event', 'select_item', { ...bookEventFields(book), ...fields });
      return;
    }

    const book = books.find(({ storeUrl }) => storeUrl === linkUrl);
    if (book) {
      trackStoreClick(event, link, {
        ...bookEventFields(book),
        store: book.store,
        link_url: book.storeUrl,
        link_domain: url.hostname,
        source_path: sourcePath
      });
    }
  };

  document.addEventListener('click', trackLink);
  document.addEventListener('auxclick', (event) => {
    if (event.button === 1) trackLink(event);
  });

  addPrivacySettingsLink();

  const savedConsent = readConsent();
  if (savedConsent === CONSENT_GRANTED) {
    startAnalytics();
  } else if (savedConsent !== CONSENT_DENIED) {
    showConsentBanner();
  }
})();
