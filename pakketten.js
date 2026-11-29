(() => {
  // Jaarbetaling: 12 maanden dienstverlening voor de prijs van 10 maanden.
  const PACKAGES = {
    Websites: { careLabel: 'Hosting, updates, kleine aanpassingen én je AI-assistent. Zonder onderhoud geen assistent. De eerste 3 maanden zitten in de prijs.', intro: 'Een website die je aanbod, realisaties en contactinformatie helder samenbrengt.', packages: [
      { name: 'One-page', price: 495, fixed: true, care: 20, lead: 'Eén overzichtelijke pagina voor je aanbod en contact.', items: ['Eén pagina met je diensten', 'AI-assistent bij onderhoud', 'Contactformulier', 'Responsive op gsm en tablet', 'Basis-SEO'] },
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

  const eur = n => '€' + n.toLocaleString('nl-BE', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 });
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const services = Object.keys(PACKAGES);
  const state = { svc: services[0], yearly: false, care: {} };
  const $ = id => document.getElementById(id);
  const yearlyTotal = c => c * 10;
  const careAmt = c => eur(state.yearly ? yearlyTotal(c) / 12 : c);
  const billingDetail = c => state.yearly
    ? `<small class="pk-billing-detail">${eur(yearlyTotal(c))}/jaar · jaarlijks gefactureerd</small>` : '';
  const priceSubtitle = (c, on) => on
    ? `eenmalig + ${careAmt(c)}/mnd${state.yearly ? ` · ${eur(yearlyTotal(c))}/jaar` : ''} · incl. btw`
    : 'eenmalig · incl. btw';

  function moveIndicator(el) {
    const selected = el.querySelector('[aria-selected="true"]');
    if (!selected) return;
    el.style.setProperty('--pk-indicator-x', `${selected.offsetLeft}px`);
    el.style.setProperty('--pk-indicator-width', `${selected.offsetWidth}px`);
    el.classList.add('has-indicator');
  }

  function renderSwitch(el, options, value, label) {
    el.setAttribute('role', 'tablist');
    el.setAttribute('aria-label', label);
    // Keep the buttons and indicator mounted so the highlight can slide between states.
    if (!el.children.length) {
      el.innerHTML = options.map(o => `<button type="button" role="tab" data-v="${esc(o)}">${esc(o)}</button>`).join('');
    }
    el.querySelectorAll('button').forEach(button => {
      const selected = button.dataset.v === value;
      button.setAttribute('aria-selected', String(selected));
      button.tabIndex = selected ? 0 : -1;
    });
    moveIndicator(el);
  }

  function card(p, d, i) {
    const on = d.careRequired || state.care[state.svc + i];
    const sub = priceSubtitle(p.care, on);
    const care = d.careRequired
      ? `<div class="pk-care is-fixed"><span><b>Abonnement <em>+${careAmt(p.care)}/mnd</em></b><small>${esc(d.careLabel)}</small>${billingDetail(p.care)}</span></div>`
      : `<label class="pk-care${on ? ' is-on' : ''}"><span><b>Met onderhoud <em>+${careAmt(p.care)}/mnd</em></b><small>${esc(d.careLabel)}</small>${billingDetail(p.care)}</span><input type="checkbox" data-care="${i}"${on ? ' checked' : ''}><span class="pk-track" aria-hidden="true"></span></label>`;
    return `<article class="card hover-lift pk-card${p.featured ? ' is-featured' : ''}">
      <div>${p.featured ? '<span class="pk-flag">Aanbevolen</span>' : ''}<h3>${esc(p.name)}</h3><p class="pk-lead">${esc(p.lead)}</p></div>
      <div class="pk-price"><small>${p.fixed ? 'vaste prijs' : 'vanaf'}</small><strong>${eur(p.price)}</strong><span>${sub}</span></div>
      <ul class="pk-items">${p.items.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
      <div class="pk-actions">${care}<a class="${p.featured ? 'primary-button' : 'secondary-button'}" href="/contact.html">Bespreek ${esc(p.name)}</a></div>
    </article>`;
  }

  function table(d) {
    const cell = v => v === true ? '<span class="pk-yes" aria-label="ja">✓</span>' : v === false ? '<span class="pk-no" aria-label="nee">—</span>' : `<strong>${esc(v)}</strong>`;
    return `<table class="pk-table"><thead><tr><th scope="col">${esc(state.svc)}</th>${d.packages.map(p => `<th scope="col">${esc(p.name)}<small>${p.fixed ? '' : 'vanaf '}${eur(p.price)}</small></th>`).join('')}</tr></thead><tbody>
      ${COMPARE[state.svc].map(([l, ...v]) => `<tr><th scope="row">${esc(l)}</th>${v.map(x => `<td>${cell(x)}</td>`).join('')}</tr>`).join('')}
      <tr class="pk-care-row"><th scope="row">${d.careRequired ? 'Abonnement' : 'Onderhoud (optioneel)'}</th>${d.packages.map(p => `<td>+${careAmt(p.care)}/mnd${billingDetail(p.care)}</td>`).join('')}</tr></tbody></table>`;
  }

  function render() {
    const d = PACKAGES[state.svc];
    renderSwitch($('pk-service'), services, state.svc, 'Soort project');
    renderSwitch($('pk-billing'), ['Per maand', 'Per jaar'], state.yearly ? 'Per jaar' : 'Per maand', 'Facturatie onderhoud');
    $('pk-badge').hidden = !state.yearly;
    $('pk-intro').textContent = d.intro;
    $('pk-grid').innerHTML = d.packages.map((p, i) => card(p, d, i)).join('');
    $('pk-note').textContent = 'Alle prijzen incl. btw. '
      + (d.careRequired ? 'Een AI-assistent heeft altijd een abonnement voor het AI-gebruik. ' : state.svc === 'Websites' ? 'Onderhoud is optioneel. Je betaalt pas als je website online staat. ' : 'Onderhoud is optioneel. De helft betaal je pas als alles online staat. ')
      + (state.yearly
        ? 'Bij jaarbetaling krijg je 2 maanden gratis. De maandkost is een afgerond gemiddelde; je betaalt het vermelde jaartotaal in één keer. De opstartprijs is eenmalig.'
        : 'Bij jaarbetaling krijg je 2 maanden gratis.');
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
  $('pk-faq').innerHTML = FAQ.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('');
  render();
  requestAnimationFrame(() => switches.forEach(el => el.classList.add("is-motion-ready")));
})();

