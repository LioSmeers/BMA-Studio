(() => {
  // Jaarbetaling: 12 maanden dienstverlening voor de prijs van 10 maanden.
  const PACKAGES = {
    Websites: { careLabel: 'Hosting, updates, kleine aanpassingen én je AI-assistent. Zonder onderhoud geen assistent. De eerste 3 maanden zitten in de prijs.', intro: 'Een website die je aanbod, realisaties en contactinformatie helder samenbrengt.', packages: [
      { name: 'One-page', price: 495, fixed: true, care: 20, lead: 'Eén overzichtelijke pagina voor je aanbod en contact.', items: ['Eén pagina met je diensten', 'AI-assistent bij onderhoud', 'Contactformulier', 'Basis-SEO'] },
      { name: 'Website', price: 695, care: 20, lead: 'Meer ruimte voor elke dienst en je realisaties.', items: ["Tot 5 pagina's", 'AI-assistent bij onderhoud', 'Realisaties of portfolio', 'Contactformulier', 'Lokale SEO'], featured: true },
      { name: 'Website+', price: 1495, care: 20, lead: 'Voor bedrijven met veel diensten of inhoud.', items: ["Tot 12 pagina's", 'AI-assistent bij onderhoud', 'Zelf nieuws of realisaties toevoegen', 'Meertalig (NL/FR)', 'Lokale SEO'] }] },
    Applicaties: { careLabel: 'Hosting, updates & kleine aanpassingen', intro: 'Een webapp die klanten of je team handige functies in de browser geeft.', packages: [
      { name: 'Webapp', price: 2950, care: 59, lead: 'Eén duidelijke functie, zoals afspraken boeken.', items: ['Eén kernfunctie (bv. boeken)', 'Login voor klanten', 'Beheerscherm voor jou', 'Mailmeldingen'] },
      { name: 'Webapp op maat', price: 5950, care: 99, lead: 'Meerdere functies, betalingen en koppelingen.', items: ['Meerdere functies', 'Online betalen', 'Koppeling met je tools', 'Beheerscherm voor jou'], featured: true }] },
    'AI-assistenten': { careRequired: true, careLabel: 'AI-gebruik, hosting & updates', intro: 'Neem je onderhoud bij je website, dan zit er al een AI-assistent in. Wil je meer, zoals afspraken laten inplannen of je telefoon laten opnemen? Dat kan hier. Heb je al een eigen website, dan zetten we er ook een assistent op.', packages: [
      { name: 'Assistent', price: 195, care: 15, lead: 'Voor je bestaande website: beantwoordt vragen met jouw informatie.', items: ['Chat op je website', 'Getraind op jouw info', 'Tot 300 gesprekken per maand', 'Doorverwijzen naar jou'] },
      { name: 'Assistent+', price: 495, care: 29, lead: 'Plant afspraken en geeft aanvragen door.', items: ['Alles van Assistent', 'Tot 1.000 gesprekken per maand', 'Afspraken inplannen', 'Aanvragen doorsturen'], featured: true },
      { name: 'Voicemail-assistent', price: 495, care: 49, lead: 'Neemt de telefoon op als jij niet kan.', items: ['Beantwoordt bellers met jouw info', 'Noteert naam, nummer en vraag', 'Samenvatting per mail', 'Tot 200 belminuten per maand'] }] }
  };
  const COMPARE = {
    Websites: [["Pagina's", '1', 'tot 5', 'tot 12'], ['AI-assistent', 'bij onderhoud', 'bij onderhoud', 'bij onderhoud'], ['AI-gesprekken per maand', 'tot 100', 'tot 300', 'tot 500'], ['Contactformulier', true, true, true], ['Realisaties / portfolio', false, true, true], ['Zelf inhoud toevoegen', false, false, true], ['Meertalig (NL/FR)', false, false, true], ['Lokale SEO', 'basis', true, true]],
    Applicaties: [['Kernfuncties', '1', 'meerdere'], ['Login voor klanten', true, true], ['Beheerscherm', true, true], ['Online betalen', false, true], ['Koppelingen', false, true]],
    'AI-assistenten': [['Kanaal', 'website-chat', 'website-chat', 'telefoon'], ['Gebruik per maand', '300 gesprekken', '1.000 gesprekken', '200 belminuten'], ['Getraind op jouw info', true, true, true], ['Doorverwijzen naar jou', true, true, true], ['Afspraken inplannen', false, true, false], ['Samenvatting per mail', false, false, true], ['Koppelingen', false, true, false]]
  };
  const FAQ = [
    ['Waarom staat er "vanaf"?', 'De One-page kost altijd €495. Bij de andere pakketten hangt de prijs af van wat je nodig hebt. Na een kort gesprek krijg je een vaste prijs, zodat je vooraf weet waar je aan toe bent.'],
    ['Wat doet de assistent op mijn website?', 'Hij beantwoordt vragen van bezoekers met de info van je site: wat je doet, waar je werkt en hoe ze je bereiken. Weet hij iets niet, dan stuurt hij door naar jou. Hij zit in het onderhoud van elke website (€20 per maand) en beantwoordt tot 100 gesprekken per maand bij de One-page, 300 bij Website en 500 bij Website+. Stop je met onderhoud, dan stopt ook de assistent.'],
    ['Wanneer betaal ik?', 'Voor een website betaal je pas als hij klaar is en online staat. Vooraf betaal je niets. Bij een app betaal je de helft bij de start en de rest als hij online staat.'],
    ['Hoe werkt jaarlijks betalen?', 'Je betaalt één keer per jaar voor 12 maanden, maar slechts 10 maandbedragen: 2 maanden zijn gratis. De getoonde maandkost is het jaartotaal gedeeld door 12, afgerond op 2 decimalen. Bijvoorbeeld: €20 per maand wordt €200 per jaar, gemiddeld €16,67 per maand. Het jaartotaal is het bedrag dat je betaalt; de eenmalige opstartprijs staat hier los van.'],
    ['Wat zit er in onderhoud?', 'Hosting, updates, back-ups en kleine aanpassingen. Bij een website kost onderhoud €20 per maand en zit je AI-assistent erin. Voor websites en apps is onderhoud optioneel. Bij een website zitten de eerste 3 maanden onderhoud in de prijs; daarna kies je zelf of je verdergaat. Een AI-assistent heeft altijd een abonnement, omdat elk gesprek AI-gebruik kost. Je betaalt per maand of per jaar; per jaar krijg je 2 maanden gratis.'],
    ['Hoe werkt de voicemail-assistent?', 'Kan je de telefoon niet opnemen, dan neemt de assistent op. Hij beantwoordt eenvoudige vragen met jouw informatie en noteert naam, nummer en vraag. Jij krijgt meteen een samenvatting per mail en belt terug wanneer het past.'],
    ['Wat als mijn assistent meer gesprekken heeft?', 'Je krijgt een seintje voor je de limiet van gesprekken of belminuten bereikt. Dan bekijken we samen of een groter pakket beter past. Je assistent valt niet zomaar stil.'],
    ['Kan ik later uitbreiden?', "Ja. Je kan starten met een kleiner pakket en later pagina's of functies toevoegen. We bespreken dan wat het extra kost."],
    ['Kan ik zonder onderhoud?', 'Voor websites en apps wel. Dan krijg je alles opgeleverd en regel je hosting en updates zelf. De AI-assistent op je website stopt dan wel, want elk gesprek kost AI-gebruik. Een losse AI-assistent werkt alleen met abonnement.'],
    ['Zijn de prijzen inclusief btw?', 'Ja. Er komt geen btw bij: de prijs die je ziet, is de prijs die je betaalt.']
  ];

  // Dutch strings are the keys, so PACKAGES and COMPARE stay the single source.
  const EN = {
    "Hosting, updates, kleine aanpassingen én je AI-assistent. Zonder onderhoud geen assistent. De eerste 3 maanden zitten in de prijs.": "Hosting, updates, small changes and your AI assistant. No maintenance means no assistant. The first 3 months are included in the price.",
    "Een website die je aanbod, realisaties en contactinformatie helder samenbrengt.": "A website that clearly brings together your services, projects and contact details.",
    "Eén overzichtelijke pagina voor je aanbod en contact.": "One clear page for your services and contact details.",
    "Eén pagina met je diensten": "One page with your services",
    "AI-assistent bij onderhoud": "AI assistant with maintenance",
    "Contactformulier": "Contact form",
    "Basis-SEO": "Basic SEO",
    "Meer ruimte voor elke dienst en je realisaties.": "More room for each service and your projects.",
    "Tot 5 pagina's": "Up to 5 pages",
    "Realisaties of portfolio": "Projects or portfolio",
    "Lokale SEO": "Local SEO",
    "Voor bedrijven met veel diensten of inhoud.": "For businesses with many services or a lot of content.",
    "Tot 12 pagina's": "Up to 12 pages",
    "Zelf nieuws of realisaties toevoegen": "Add news or projects yourself",
    "Meertalig (NL/FR)": "Multilingual (NL/FR)",
    "Hosting, updates & kleine aanpassingen": "Hosting, updates & small changes",
    "Een webapp die klanten of je team handige functies in de browser geeft.": "A web app that gives customers or your team useful features in the browser.",
    "Webapp": "Web app",
    "Eén duidelijke functie, zoals afspraken boeken.": "One clear feature, such as booking appointments.",
    "Eén kernfunctie (bv. boeken)": "One core feature (e.g. booking)",
    "Login voor klanten": "Customer login",
    "Beheerscherm voor jou": "Admin panel for you",
    "Mailmeldingen": "Email notifications",
    "Webapp op maat": "Custom web app",
    "Meerdere functies, betalingen en koppelingen.": "Multiple features, payments and integrations.",
    "Meerdere functies": "Multiple features",
    "Online betalen": "Online payments",
    "Koppeling met je tools": "Integration with your tools",
    "AI-gebruik, hosting & updates": "AI usage, hosting & updates",
    "Neem je onderhoud bij je website, dan zit er al een AI-assistent in. Wil je meer, zoals afspraken laten inplannen of je telefoon laten opnemen? Dat kan hier. Heb je al een eigen website, dan zetten we er ook een assistent op.": "If you take maintenance with your website, an AI assistant is already included. Want more, such as booking appointments or answering your phone? You can find that here. If you already have a website, we can add an assistant to it too.",
    "Assistent": "Assistant",
    "Assistent+": "Assistant+",
    "Voicemail-assistent": "Voicemail assistant",
    "Voor je bestaande website: beantwoordt vragen met jouw informatie.": "For your existing website: answers questions using your information.",
    "Chat op je website": "Chat on your website",
    "Getraind op jouw info": "Trained on your information",
    "Tot 300 gesprekken per maand": "Up to 300 conversations per month",
    "Doorverwijzen naar jou": "Refers visitors to you",
    "Plant afspraken en geeft aanvragen door.": "Books appointments and passes on enquiries.",
    "Alles van Assistent": "Everything in Assistant",
    "Tot 1.000 gesprekken per maand": "Up to 1,000 conversations per month",
    "Afspraken inplannen": "Appointment booking",
    "Aanvragen doorsturen": "Forwards enquiries",
    "Neemt de telefoon op als jij niet kan.": "Answers the phone when you can't.",
    "Beantwoordt bellers met jouw info": "Answers callers using your information",
    "Noteert naam, nummer en vraag": "Notes name, number and question",
    "Samenvatting per mail": "Summary by email",
    "Tot 200 belminuten per maand": "Up to 200 call minutes per month",
    "Pagina's": "Pages",
    "tot 5": "up to 5",
    "tot 12": "up to 12",
    "AI-assistent": "AI assistant",
    "bij onderhoud": "with maintenance",
    "AI-gesprekken per maand": "AI conversations per month",
    "tot 100": "up to 100",
    "tot 300": "up to 300",
    "tot 500": "up to 500",
    "Realisaties / portfolio": "Projects / portfolio",
    "Zelf inhoud toevoegen": "Add content yourself",
    "basis": "basic",
    "Kernfuncties": "Core features",
    "meerdere": "multiple",
    "Beheerscherm": "Admin panel",
    "Koppelingen": "Integrations",
    "Kanaal": "Channel",
    "website-chat": "website chat",
    "telefoon": "phone",
    "Gebruik per maand": "Usage per month",
    "300 gesprekken": "300 conversations",
    "1.000 gesprekken": "1,000 conversations",
    "200 belminuten": "200 call minutes",
    "Applicaties": "Applications",
    "AI-assistenten": "AI assistants",
    "Per maand": "Monthly",
    "Per jaar": "Yearly",
    "Soort project": "Project type",
    "Facturatie onderhoud": "Maintenance billing",
    "jaar": "year",
    "mnd": "mo",
    "jaarlijks gefactureerd": "billed yearly",
    "eenmalig": "one-off",
    "incl. btw": "incl. VAT",
    "vaste prijs": "fixed price",
    "vanaf": "from",
    "Abonnement": "Subscription",
    "Met onderhoud": "With maintenance",
    "Aanbevolen": "Recommended",
    "Bespreek": "Discuss",
    "ja": "yes",
    "nee": "no",
    "Onderhoud (optioneel)": "Maintenance (optional)",
    "Alle prijzen incl. btw.": "All prices include VAT.",
    "Een AI-assistent heeft altijd een abonnement voor het AI-gebruik.": "An AI assistant always requires a subscription to cover AI usage.",
    "Onderhoud is optioneel. Je betaalt pas als je website online staat.": "Maintenance is optional. You only pay once your website is live.",
    "Onderhoud is optioneel. De helft betaal je pas als alles online staat.": "Maintenance is optional. You pay half only once everything is live.",
    "Bij jaarbetaling krijg je 2 maanden gratis.": "Pay yearly and get 2 months free.",
    "De maandkost is een afgerond gemiddelde; je betaalt het vermelde jaartotaal in één keer. De opstartprijs is eenmalig.": "The monthly cost is a rounded average; you pay the stated yearly total in one go. The set-up price is a one-off.",
  };
  // Same order as FAQ.
  const FAQ_EN = [
    ["Why does it say \"from\"?", "The One-page always costs €495. For the other packages, the price depends on what you need. After a short conversation you get a fixed price, so you know where you stand in advance."],
    ["What does the assistant on my website do?", "It answers visitors' questions using the information on your site: what you do, where you work and how to reach you. If it doesn't know something, it refers the visitor to you. It is included in the maintenance of every website (€20 per month) and answers up to 100 conversations per month with One-page, 300 with Website and 500 with Website+. If you stop maintenance, the assistant stops too."],
    ["When do I pay?", "For a website, you only pay once it is finished and live. You pay nothing upfront. For an app, you pay half at the start and the rest once it is live."],
    ["How does yearly payment work?", "You pay once a year for 12 months, but only 10 monthly amounts: 2 months are free. The monthly cost shown is the yearly total divided by 12, rounded to 2 decimals. For example: €20 per month becomes €200 per year, an average of €16.67 per month. The yearly total is the amount you pay; the one-off set-up price is separate."],
    ["What does maintenance include?", "Hosting, updates, backups and small changes. For a website, maintenance costs €20 per month and includes your AI assistant. Maintenance is optional for websites and apps. For a website, the first 3 months of maintenance are included in the price; after that you decide whether to continue. An AI assistant always has a subscription, because every conversation uses AI that costs money. You pay monthly or yearly; paying yearly gives you 2 months free."],
    ["How does the voicemail assistant work?", "If you can't answer the phone, the assistant picks up. It answers simple questions using your information and notes the name, number and question. You immediately get a summary by email and call back when it suits you."],
    ["What if my assistant has more conversations?", "You get a heads-up before you reach the limit for conversations or call minutes. Then we look together at whether a larger package fits better. Your assistant won't just go silent."],
    ["Can I expand later?", "Yes. You can start with a smaller package and add pages or features later. We then discuss what the extra work costs."],
    ["Can I go without maintenance?", "For websites and apps, yes. You then receive everything on delivery and arrange hosting and updates yourself. The AI assistant on your website does stop, because every conversation uses AI that costs money. A standalone AI assistant only works with a subscription."],
    ["Do prices include VAT?", "Yes. No VAT is added: the price you see is the price you pay."],
  ];

  const english = () => document.documentElement.lang.startsWith('en');
  const t = s => english() && EN[s] || s;
  const eur = n => '€' + n.toLocaleString(english() ? 'en-IE' : 'nl-BE', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 });
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const services = Object.keys(PACKAGES);
  const state = { svc: services[0], yearly: false, care: {} };
  const $ = id => document.getElementById(id);
  const yearlyTotal = c => c * 10;
  const careAmt = c => eur(state.yearly ? yearlyTotal(c) / 12 : c);
  const billingDetail = c => state.yearly
    ? `<small class="pk-billing-detail">${eur(yearlyTotal(c))}/${t('jaar')} · ${t('jaarlijks gefactureerd')}</small>` : '';
  const priceSubtitle = (c, on) => on
    ? `${t('eenmalig')} + ${careAmt(c)}/${t('mnd')} · ${t('incl. btw')}`
    : `${t('eenmalig')} · ${t('incl. btw')}`;

  function moveIndicator(el) {
    const selected = el.querySelector('[aria-selected="true"]');
    if (!selected) return;
    el.style.setProperty('--pk-indicator-x', `${selected.offsetLeft}px`);
    el.style.setProperty('--pk-indicator-width', `${selected.offsetWidth}px`);
    el.classList.add('has-indicator');
  }

  function renderSwitch(el, options, value, label) {
    el.setAttribute('role', 'tablist');
    el.setAttribute('aria-label', t(label));
    // Keep the buttons and indicator mounted so the highlight can slide between states.
    if (!el.children.length) {
      el.innerHTML = options.map(o => `<button type="button" role="tab" data-v="${esc(o)}"></button>`).join('');
    }
    el.querySelectorAll('button').forEach(button => {
      const selected = button.dataset.v === value;
      button.textContent = t(button.dataset.v);
      button.setAttribute('aria-selected', String(selected));
      button.tabIndex = selected ? 0 : -1;
    });
    moveIndicator(el);
  }

  function card(p, d, i) {
    const on = d.careRequired || state.care[state.svc + i];
    const sub = priceSubtitle(p.care, on);
    const care = d.careRequired
      ? `<div class="pk-care is-fixed"><span><b>${t('Abonnement')} <em>+${careAmt(p.care)}/${t('mnd')}</em></b><small>${esc(t(d.careLabel))}</small>${billingDetail(p.care)}</span></div>`
      : `<label class="pk-care${on ? ' is-on' : ''}"><span><b>${t('Met onderhoud')} <em>+${careAmt(p.care)}/${t('mnd')}</em></b><small>${esc(t(d.careLabel))}</small>${billingDetail(p.care)}</span><input type="checkbox" data-care="${i}"${on ? ' checked' : ''}><span class="pk-track" aria-hidden="true"></span></label>`;
    return `<article class="card hover-lift pk-card${p.featured ? ' is-featured' : ''}">
      <div>${p.featured ? `<span class="pk-flag">${t('Aanbevolen')}</span>` : ''}<h3>${esc(t(p.name))}</h3><p class="pk-lead">${esc(t(p.lead))}</p></div>
      <div class="pk-price"><small>${t(p.fixed ? 'vaste prijs' : 'vanaf')}</small><strong>${eur(p.price)}</strong><span>${sub}</span></div>
      <ul class="pk-items">${p.items.map(item => `<li>${esc(t(item))}</li>`).join('')}</ul>
      <div class="pk-actions">${care}<a class="${p.featured ? 'primary-button' : 'secondary-button'}" href="/contact.html?pakket=${encodeURIComponent(p.name)}">${t('Bespreek')} ${esc(t(p.name))}</a></div>
    </article>`;
  }

  function table(d) {
    const cell = v => v === true ? '<span class="pk-yes" aria-label="' + t('ja') + '">✓</span>' : v === false ? '<span class="pk-no" aria-label="' + t('nee') + '">—</span>' : `<strong>${esc(t(v))}</strong>`;
    return `<table class="pk-table"><thead><tr><th scope="col">${esc(t(state.svc))}</th>${d.packages.map(p => `<th scope="col">${esc(t(p.name))}<small>${p.fixed ? '' : `${t('vanaf')} `}${eur(p.price)}</small></th>`).join('')}</tr></thead><tbody>
      ${COMPARE[state.svc].map(([l, ...v]) => `<tr><th scope="row">${esc(t(l))}</th>${v.map(x => `<td>${cell(x)}</td>`).join('')}</tr>`).join('')}
      <tr class="pk-care-row"><th scope="row">${t(d.careRequired ? 'Abonnement' : 'Onderhoud (optioneel)')}</th>${d.packages.map(p => `<td>+${careAmt(p.care)}/${t('mnd')}${billingDetail(p.care)}</td>`).join('')}</tr></tbody></table>`;
  }

  function render() {
    const d = PACKAGES[state.svc];
    renderSwitch($('pk-service'), services, state.svc, 'Soort project');
    renderSwitch($('pk-billing'), ['Per maand', 'Per jaar'], state.yearly ? 'Per jaar' : 'Per maand', 'Facturatie onderhoud');
    $('pk-badge').hidden = !state.yearly;
    $('pk-intro').textContent = t(d.intro);
    $('pk-grid').innerHTML = d.packages.map((p, i) => card(p, d, i)).join('');
    $('pk-note').textContent = [
      'Alle prijzen incl. btw.',
      d.careRequired ? 'Een AI-assistent heeft altijd een abonnement voor het AI-gebruik.' : state.svc === 'Websites' ? 'Onderhoud is optioneel. Je betaalt pas als je website online staat.' : 'Onderhoud is optioneel. De helft betaal je pas als alles online staat.',
      'Bij jaarbetaling krijg je 2 maanden gratis.',
      ...(state.yearly ? ['De maandkost is een afgerond gemiddelde; je betaalt het vermelde jaartotaal in één keer. De opstartprijs is eenmalig.'] : [])
    ].map(t).join(' ');
    $('pk-table').innerHTML = table(d);
  }

  $('pk-service').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { state.svc = b.dataset.v; render(); } });
  $('pk-billing').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { state.yearly = b.dataset.v === 'Per jaar'; render(); } });
  $('pk-grid').addEventListener('change', e => {
    const i = e.target.dataset.care;
    if (i === undefined) return;
    state.care[state.svc + i] = e.target.checked;
    const c = e.target.closest('.pk-card');
    const p = PACKAGES[state.svc].packages[i];
    c.querySelector('.pk-care').classList.toggle('is-on', e.target.checked);
    c.querySelector('.pk-price span').textContent = priceSubtitle(p.care, e.target.checked);
  });
  const switches = [$('pk-service'), $('pk-billing')];
  switches.forEach(el => {
    el.addEventListener('keydown', event => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      const buttons = [...el.querySelectorAll('button')];
      const current = buttons.indexOf(document.activeElement);
      const index = event.key === 'Home' ? 0 : event.key === 'End' ? buttons.length - 1
        : (current + (event.key === 'ArrowRight' ? 1 : -1) + buttons.length) % buttons.length;
      buttons[index].focus();
      buttons[index].click();
    });
  });
  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(() => switches.forEach(moveIndicator));
    switches.forEach(el => observer.observe(el));
  }
  document.fonts?.ready.then(() => switches.forEach(moveIndicator));
  const renderFaq = () => { $('pk-faq').innerHTML = (english() ? FAQ_EN : FAQ).map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join(''); };
  renderFaq();
  render();
  window.addEventListener('bma-language-change', () => { renderFaq(); render(); });
  requestAnimationFrame(() => switches.forEach(el => el.classList.add("is-motion-ready")));
})();

