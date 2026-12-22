/* The real Cal.com calendar stays responsible for availability and confirmation. */
(() => {
  const container = document.querySelector('#bma-booking-calendar');
  if (!container) return;
  // The package picked on another page (?pakket=...); only values the form offers are accepted.
  const select = document.querySelector('[data-quick-form] [name="pakket"]');
  const requested = new URLSearchParams(location.search).get('pakket');
  const chosen = [...select.options].find(option => option.value && option.value === requested);
  if (chosen) select.value = chosen.value;
  const status = document.querySelector('[data-calendar-status]');
  const mail = document.querySelector('[data-quote-mail]');
  const calLink = 'lio-smeers-uisp1o/vrijblijvend-gesprek-met-lio';
  let failed = false;
  let ready = false;
  status.setAttribute('data-no-translate', '');
  const english = () => document.documentElement.lang.startsWith('en');
  const updateLanguage = () => {
    status.textContent = english()
      ? (failed ? 'The calendar could not load. You can open it using the link below.' : 'Loading calendar…')
      : (failed ? 'De kalender kon niet laden. Je kunt hem openen via de link hieronder.' : 'Kalender wordt geladen…');
    const subject = english() ? 'Quote request — BMA Studio' : 'Offerteaanvraag — BMA Studio';
    const body = english()
      ? 'Hi Lio,\n\nI would like a quote for a project.\n\nMy business:\nWhat I would like to make:\nPreferred timing:\n\nKind regards,\n'
      : 'Dag Lio,\n\nIk ontvang graag een offerte voor mijn project.\n\nMijn bedrijf:\nWat ik wil laten maken:\nGewenste timing:\n\nGroeten,\n';
    mail.href = `mailto:info@bmastudio.be?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const frame = container.querySelector('iframe');
    if (frame) {
      frame.setAttribute('data-no-translate', '');
      frame.title = english() ? 'Choose an appointment with BMA Studio' : 'Kies een afspraak met BMA Studio';
    }
  };
  updateLanguage();
  window.addEventListener('bma-language-change', updateLanguage);
  const observer = new MutationObserver(updateLanguage);
  observer.observe(container, { childList: true, subtree: true });

  // Cal.com's supported queue lets the small loader and the page load independently.
  if (!window.Cal) {
    const enqueue = (api, args) => api.q.push(args);
    const cal = function (...args) {
      if (args[0] === 'init') {
        const namespace = args[1];
        if (typeof namespace === 'string') {
          const api = function (...commands) { enqueue(api, commands); };
          api.q = [];
          cal.ns[namespace] = cal.ns[namespace] || api;
          enqueue(cal.ns[namespace], args);
          enqueue(cal, ['initNamespace', namespace]);
        } else enqueue(cal, args);
        return;
      }
      enqueue(cal, args);
    };
    cal.q = [];
    cal.ns = {};
    cal.loaded = true;
    window.Cal = cal;
    const script = document.createElement('script');
    script.src = 'https://app.cal.com/embed/embed.js';
    script.async = true;
    script.onerror = () => { failed = true; updateLanguage(); };
    document.head.append(script);
  }
  window.Cal('init', 'bma-booking', { origin: 'https://cal.com' });
  const calendar = window.Cal.ns['bma-booking'];
  calendar('on', { action: 'linkReady', callback: () => { ready = true; status.hidden = true; updateLanguage(); } });
  calendar('on', { action: 'linkFailed', callback: () => { failed = true; status.hidden = false; updateLanguage(); } });
  calendar('inline', {
    elementOrSelector: '#bma-booking-calendar',
    calLink,
    config: { layout: 'month_view', theme: 'light', useSlotsViewOnSmallScreen: 'true', ...(chosen && { notes: `Pakket: ${chosen.value}` }) },
  });
  calendar('ui', {
    theme: 'light', layout: 'month_view', hideEventTypeDetails: true,
    cssVarsPerTheme: {
      light: {
        'cal-brand': '#315f9a',
        'cal-brand-emphasis': '#244b7d',
        'cal-brand-accent': '#ffffff',
        'cal-brand-subtle': '#c1d4ed',
        'cal-bg': '#f5f8fd',
        'cal-bg-subtle': '#e7effa',
        'cal-bg-emphasis': '#d5e3f5',
        'cal-bg-muted': '#eef4fc',
        'cal-bg-inverted': '#315f9a',
        'cal-text': '#213852',
        'cal-text-emphasis': '#142c49',
        'cal-text-subtle': '#526174',
        'cal-border': '#c1d4ed',
        'cal-border-subtle': '#d5e3f5',
        'cal-border-emphasis': '#91afd3',
      },
      dark: { 'cal-brand': '#315f9a' },
    },
  });
  // Leave the direct-calendar and email alternatives usable even if the provider is blocked.
  window.setTimeout(() => {
    if (!ready) { failed = true; updateLanguage(); }
  }, 20000);
})();

/* Short lead form: sent to Lio's inbox through FormSubmit (named in privacy.html). */
(() => {
  const form = document.querySelector('[data-quick-form]');
  if (!form) return;
  const status = form.querySelector('[data-quick-form-status]');
  const button = form.querySelector('button[type="submit"]');
  const en = () => document.documentElement.lang.startsWith('en');
  const say = (state, nl, english) => {
    status.dataset.state = state;
    status.textContent = en() ? english : nl;
  };
  // A status in the old language is stale after switching; clear it.
  window.addEventListener('bma-language-change', () => { status.textContent = ''; delete status.dataset.state; });

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (button.disabled) return;
    const data = Object.fromEntries(new FormData(form));
    if (data._honey) return; // bots fill the hidden field
    const name = data.naam.trim();
    const contact = data.contact.trim();
    // Accept an email address or a phone number with at least 8 digits.
    const contactOk = /\S+@\S+\.\S+/.test(contact) || contact.replace(/\D/g, '').length >= 8;
    form.elements.naam.setAttribute('aria-invalid', String(!name));
    form.elements.contact.setAttribute('aria-invalid', String(!contactOk));
    if (!name || !contactOk) {
      say('error', 'Vul je naam en een geldig gsm-nummer of e-mailadres in.', 'Please enter your name and a valid phone number or email address.');
      (name ? form.elements.contact : form.elements.naam).focus();
      return;
    }

    button.disabled = true;
    say('busy', 'Versturen…', 'Sending…');
    try {
      const response = await fetch('https://formsubmit.co/ajax/info@bmastudio.be', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: `Nieuwe aanvraag via bmastudio.be: ${name}`,
          _template: 'table',
          _captcha: 'false',
          Naam: name,
          Zaak: data.zaak.trim() || '-',
          Pakket: data.pakket || '-',
          Contact: contact,
          Pagina: location.pathname,
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || String(result.success) !== 'true') throw new Error(result.message || response.status);
      form.reset();
      say('ok', 'Bedankt! Lio neemt zo snel mogelijk contact met je op.', 'Thanks! Lio will get back to you as soon as possible.');
    } catch {
      say('error', 'Versturen lukte niet. Mail of bel Lio rechtstreeks via de gegevens hieronder.', 'Sending failed. Please email or call Lio directly using the details below.');
    } finally {
      button.disabled = false;
    }
  });
})();
