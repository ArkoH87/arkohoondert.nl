// arkohoondert.nl: zoeken in de essays, de keuzehulp bij de prijzen en het voorbeeld op Levensplanning.
(function () {
  const PERBLAD = 10;

  function essays() {
    const l = document.getElementById('lijst'); if (!l) return;
    const en = l.dataset.lang === 'en';
    const items = [...l.querySelectorAll('li[data-z]')];
    const leeg = document.createElement('li'); leeg.innerHTML = `<p class="mute">${en ? 'No essays found.' : 'Geen essays gevonden.'}</p>`;
    const b = document.getElementById('bladen');
    let r = '', q = '', blad = 0;
    const teken = () => {
      const z = q.toLowerCase().trim();
      const rij = items.filter((li) => (!r || li.dataset.o === r) && li.dataset.z.includes(z));
      const n = Math.max(1, Math.ceil(rij.length / PERBLAD)); blad = Math.min(blad, n - 1);
      items.forEach((li) => { li.hidden = true; });
      rij.slice(blad * PERBLAD, (blad + 1) * PERBLAD).forEach((li) => { li.hidden = false; });
      if (!rij.length) l.appendChild(leeg); else if (leeg.parentNode) leeg.remove();
      b.innerHTML = n < 2 ? '' : `${blad > 0 ? `<a href="#lijst" data-b="${blad - 1}">${en ? '← Newer essays' : '← Nieuwere essays'}</a>` : '<span></span>'}<span>${en ? `Page ${blad + 1} of ${n}` : `Pagina ${blad + 1} van ${n}`}</span>${blad < n - 1 ? `<a href="#lijst" data-b="${blad + 1}">${en ? 'Older essays →' : 'Oudere essays →'}</a>` : '<span></span>'}`;
    };
    document.getElementById('zoek').addEventListener('input', (e) => { q = e.target.value; blad = 0; teken(); });
    // Onderwerp kiezen: lijst filteren, de spanning eronder tonen en het adres bijwerken (?onderwerp=vrijheid), zodat je ernaar kunt linken.
    // OUD: adressen van de vorige set onderwerpen (tot 27 dec 2026) blijven werken.
    const OUD = { waarvoor: 'ambitie', gewoonte: 'gedrag', genoeg: 'vrijheid', samen: 'familie', uitstel: 'tijd' };
    const kies = document.getElementById('onderwerp'), sp = document.getElementById('spanning');
    const zet = (waarde, adres) => {
      const opt = [...kies.options].find((o) => o.value === waarde) || kies.options[0];
      kies.value = opt.value; r = opt.value; blad = 0;
      if (sp) sp.textContent = opt.dataset.s || '';
      if (adres) { const u = new URL(location.href); if (r) u.searchParams.set('onderwerp', r); else u.searchParams.delete('onderwerp'); history.replaceState(null, '', u); }
      teken();
    };
    kies.addEventListener('change', (e) => zet(e.target.value, true));
    const gevraagd = new URLSearchParams(location.search).get('onderwerp') || '';
    zet(OUD[gevraagd] || gevraagd, false);
    b.addEventListener('click', (e) => { const a = e.target.closest('a[data-b]'); if (!a) return; e.preventDefault(); blad = +a.dataset.b; teken(); l.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
  }

  // De uitkomst van de keuzehulp. Gebruikt door hulp() (Engels, alles tegelijk) en prijshulp() (Nederlands, vraag voor vraag).
  function uitkomst(q1, q2, q3, boek) {
    const en = document.documentElement.lang === 'en';
    const PR = { loon: [3500, 4500], ez: [4550, 6000], bv: [5450, 7850], keuze: [2250, 2950], nalaten: [1750, 2650], geven: [1350, 1950] };
    const T = en ? {
      naam: { heel: 'a Financial Life Plan', keuze: 'a Turning Point', nalaten: 'Your estate in order', geven: 'Giving to charity' },
      wat: {
        heel: 'You get a full review of your situation, a meeting about your choices, your three lives with the numbers worked out, your plan and a reference document in writing, and a follow-up meeting to check that it still works for you.',
        keuze: 'One big decision looked at from all sides, with the numbers worked out for a long life, a short life and a shitty life, and your plan in writing.',
        nalaten: 'Your choices for your will and lasting power of attorney worked out, so you know exactly what to ask the notary. The notary charges separately.',
        geven: 'Your gift or legacy to charity worked out, including the tax benefit. You choose the charity.' },
      knop: 'Book a free introductory call',
      weet: '<h3>Start with the introductory call or a single session.</h3><p style="margin-top:8px">In twenty minutes you’ll find out what suits you. If you’d like to look at one question first, a single session is a good start: €450 on your own, €550 together, including VAT (€372 and €455 excl. VAT).</p>',
      tot: ' to ', past: 'Best fit for you: ',
      open: 'In the introductory call you’ll hear which one applies, and it won’t change after that.',
      vast: 'Including VAT. Fixed, even if it takes more time.',
      betaal: 'Half when we start, half when your plan is finished.', loc: 'en-GB', xl: ' excl. VAT',
    } : {
      naam: { heel: 'een Financieel Levensplan', keuze: 'een Kantelmoment', nalaten: 'Nalaten geregeld', geven: 'Geven aan het goede doel' },
      wat: {
        heel: 'Je krijgt een inventarisatie, een keuzegesprek, je drie levens doorgerekend, je plan, to-do-lijst en naslaggids op papier en een standhoudgesprek.',
        keuze: 'Eén grote keuze uitgezocht en doorgerekend in een lang, een kort en een rot leven, met je plan op papier.',
        nalaten: 'Je keuzes voor je testament en levenstestament uitgezocht, zodat je precies weet wat je de notaris vraagt. De notaris rekent apart.',
        geven: 'Je gift of nalatenschap aan een goed doel uitgezocht, met het belastingvoordeel doorgerekend. Jij kiest het doel.' },
      knop: 'Plan een gratis kennismaking',
      weet: '<h3>Begin met de kennismaking of met Het gesprek.</h3><p style="margin-top:8px">In twintig minuten hoor je wat past. Wil je eerst één vraag uitzoeken, dan is Het gesprek een goede start: € 450 alleen, € 550 samen, inclusief btw (€ 372 en € 455 excl. btw).</p>',
      tot: ' tot ', past: 'Voor jou past ',
      open: 'In de kennismaking hoor je welke het is, en die verandert daarna niet.',
      vast: 'Inclusief btw. Vast, ook als het meer tijd kost.',
      betaal: 'De helft bij de start, de helft als je plan af is.', loc: 'nl-NL', xl: ' excl. btw',
    };
    const eur = (n) => (en ? '€' : '€ ') + n.toLocaleString(T.loc);
    const exl = (n) => eur(Math.round(n / 1.21));
    const knop = `<p style="margin-top:18px"><a class="knop" href="${boek}">${T.knop}</a></p>`;
    if (q1 === 'weet') return T.weet + knop;
    const r = PR[q1 === 'heel' ? q2 : q1];
    const prijs = q3 === 'weet' ? `${eur(r[0])}${T.tot}${eur(r[1])}` : eur(q3 === 'meer' ? r[1] : r[0]);
    const prijsex = (q3 === 'weet' ? `${exl(r[0])}${T.tot}${exl(r[1])}` : exl(q3 === 'meer' ? r[1] : r[0])) + T.xl;
    return `<p class="lab">${T.past}${T.naam[q1]}</p><p class="prijs">${prijs}</p><p class="klein">${prijsex}</p><p class="klein">${q3 === 'weet' ? T.open : T.vast}</p><p style="margin-top:14px">${T.wat[q1]}</p>${knop}<p class="klein" style="margin-top:14px">${T.betaal}</p>`;
  }

  function hulp() {
    const f = document.getElementById('hulp'); if (!f) return;
    const upd = () => {
      const q1 = f.q1.value;
      document.getElementById('f2').hidden = q1 !== 'heel';
      document.getElementById('f3').hidden = q1 === 'weet';
      document.getElementById('antwoord').innerHTML = uitkomst(q1, f.q2.value, f.q3.value, '#begin');
    };
    f.addEventListener('change', upd); upd();
  }

  // Levensplanning: één vraag tegelijk. Gegeven antwoorden blijven erboven staan en kun je wijzigen.
  function prijshulp() {
    const vak = document.getElementById('prijshulp'); if (!vak) return;
    const keus = document.getElementById('hkeus'), uit = document.getElementById('huitslag');
    const gekozen = {};
    const route = () => (gekozen.q1 === 'weet' ? ['q1'] : !gekozen.q1 || gekozen.q1 === 'heel' ? ['q1', 'q2', 'q3'] : ['q1', 'q3']);
    const teken = (focus) => {
      const pad = route(), nu = pad.find((q) => !gekozen[q]);
      vak.querySelectorAll('.hstap').forEach((s) => { s.hidden = s.id !== 'h-' + nu; });
      const klaar = pad.filter((q) => gekozen[q]);
      keus.hidden = !klaar.length;
      keus.innerHTML = klaar.map((q) => `<li><span>${vak.querySelector(`button[data-q="${q}"][value="${gekozen[q]}"]`).textContent.split(':')[0]}</span> <button type="button" data-terug="${q}" aria-label="Wijzig: ${document.getElementById('hv-' + q).textContent}">Wijzig</button></li>`).join('');
      uit.hidden = !!nu;
      uit.innerHTML = nu ? '' : uitkomst(gekozen.q1, gekozen.q2, gekozen.q3, vak.dataset.boek);
      if (!focus) return;
      (nu ? document.getElementById('hv-' + nu) : uit).focus({ preventScroll: true });
      if (vak.getBoundingClientRect().top < 0) vak.scrollIntoView({ block: 'start' });
    };
    vak.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.q) gekozen[b.dataset.q] = b.value;
      // Wijzigen: dit antwoord en alles daarna opnieuw.
      else if (b.dataset.terug) ['q1', 'q2', 'q3'].filter((q) => q >= b.dataset.terug).forEach((q) => { delete gekozen[q]; });
      else return;
      teken(true);
    });
    teken(false);
  }

  // Ingrid en Paul: kies een leven en zie wat er gebeurt. Zonder JavaScript staan de drie levens onder elkaar.
  function levens() {
    const vak = document.getElementById('levens'); if (!vak) return;
    const tabs = [...vak.querySelectorAll('[role=tab]')];
    const kies = (t, focus) => {
      tabs.forEach((x) => {
        const aan = x === t;
        x.setAttribute('aria-selected', aan); x.tabIndex = aan ? 0 : -1;
        document.getElementById(x.getAttribute('aria-controls')).hidden = !aan;
      });
      if (focus) t.focus();
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => kies(t));
      t.addEventListener('keydown', (e) => {
        const stap = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!stap) return;
        e.preventDefault(); kies(tabs[(i + stap + tabs.length) % tabs.length], true);
      });
    });
    kies(tabs[0]);
  }

  // Een link naar een uitklapblok (zoals #maatwerk) zet het ook open.
  function openBlok() {
    const d = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (d && d.tagName === 'DETAILS') { d.open = true; d.scrollIntoView(); }
  }

  function start() { essays(); hulp(); prijshulp(); levens(); openBlok(); window.addEventListener('hashchange', openBlok); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

// Menu op de telefoon: de knop klapt het menu open en dicht.
(function () {
  var kop = document.querySelector('header.top');
  var knop = kop && kop.querySelector('.hamburger');
  if (!knop) return;
  knop.addEventListener('click', function () {
    var open = kop.classList.toggle('open');
    knop.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && kop.classList.contains('open')) { kop.classList.remove('open'); knop.setAttribute('aria-expanded', 'false'); knop.focus(); }
  });
})();

// Nieuwsbrief zonder bevestigingsklik: de site verstuurt het formulier zelf en gaat door naar /welkom/ met de drie vragen.
// Staat uit zolang WELKOM.direct in _bron/paginas.mjs false is; dan gaat het formulier gewoon naar Kit, zoals altijd.
// Het adres blijft in dit tabblad (sessionStorage) en komt niet in een webadres. Lukt het versturen niet, dan gaat het formulier alsnog gewoon naar Kit.
// De wachtlijst van de cursus werkt net zo, met een eigen bedankpagina en een eigen schakelaar (WACHTLIJST.direct).
(function () {
  var ROUTES = [
    { aan: '{{WELKOM_DIRECT}}' === 'true', form: '{{KIT_NIEUWS}}', sleutel: 'ah-welkom', naar: '/welkom/' },
    { aan: '{{WACHTLIJST_DIRECT}}' === 'true', form: '{{KIT_WACHTLIJST}}', sleutel: 'ah-wachtlijst', naar: '/cursus/bedankt/' }
  ];
  if (document.documentElement.lang !== 'nl' || !window.fetch) return;
  document.addEventListener('submit', function (e) {
    var f = e.target;
    if (!f.matches || !f.matches('form.mail')) return;
    var route = ROUTES.filter(function (r) { return r.aan && (f.getAttribute('action') || '').indexOf('/forms/' + r.form + '/') >= 0; })[0];
    if (!route) return;
    var adres = f.querySelector('input[name="email_address"]'); if (!adres || !adres.value) return;
    e.preventDefault();
    var knop = f.querySelector('button[type="submit"]'); if (knop) knop.disabled = true;
    // Het adres gaat ook mee als Kit eerst zijn controle toont: Kit stuurt daarna zelf door naar /welkom/, en daar horen de drie vragen te staan.
    var onthoud = function () { try { sessionStorage.setItem(route.sleutel, adres.value); sessionStorage.setItem(route.sleutel + '-t', String(Date.now())); } catch (x) {} };
    var gewoon = function () { if (knop) knop.disabled = false; onthoud(); f.submit(); };
    fetch(f.action, { method: 'POST', body: new FormData(f), headers: { Accept: 'application/json' } })
      .then(function (r) { return r.ok ? r.json().catch(function () { return {}; }) : { status: 'failed' }; })
      .then(function (j) {
        if (j.status !== 'success') { gewoon(); return; } // ook als Kit eerst een controle wil tonen: dan loopt het via Kit zelf
        onthoud();
        location.href = route.naar;
      })
      .catch(gewoon);
  });
})();
// Formulier halverwege een essay: licht op (de pagina eromheen dimt) als het in het midden van het scherm komt, of als je er met de muis of de tab-toets overheen gaat.
// Verder lezen of Escape zet het voor deze pagina uit. Zonder JavaScript staat het formulier er gewoon, zonder dimmen.
(function () {
  var vak = document.getElementById('tussenform'); if (!vak) return;
  var verder = vak.querySelector('.verder'), uit = false, wacht = false, muis = false;
  if (verder) verder.hidden = false;
  function kijk() {
    wacht = false; if (uit) return;
    var r = vak.getBoundingClientRect(), midden = (r.top + r.height / 2) / window.innerHeight, aan = vak.classList.contains('licht');
    // Iets ruimer om aan te blijven dan om aan te gaan, zodat het niet knippert.
    var inBeeld = aan ? midden > 0.25 && midden < 0.85 : midden > 0.32 && midden < 0.78;
    vak.classList.toggle('licht', inBeeld || muis || vak.contains(document.activeElement));
  }
  function plan() { if (!wacht && !uit) { wacht = true; requestAnimationFrame(kijk); } }
  function stop() { uit = true; vak.classList.remove('licht'); }
  var kaart = vak.firstElementChild;
  kaart.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') { muis = true; plan(); } });
  kaart.addEventListener('pointerleave', function () { muis = false; plan(); });
  vak.addEventListener('focusin', plan); vak.addEventListener('focusout', plan);
  window.addEventListener('scroll', plan, { passive: true }); window.addEventListener('resize', plan);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && vak.classList.contains('licht')) stop(); });
  if (verder) verder.addEventListener('click', function () {
    stop();
    var volgende = vak.nextElementSibling; if (!volgende) return;
    volgende.tabIndex = -1; volgende.focus({ preventScroll: true });
    var rustig = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: volgende.getBoundingClientRect().top + window.scrollY - 100, behavior: rustig ? 'auto' : 'smooth' });
  });
  plan();
})();
