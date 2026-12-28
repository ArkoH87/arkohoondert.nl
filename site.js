// arkohoondert.nl: zoeken in de essays, de keuzehulp bij de prijzen en het voorbeeld van Ingrid en Paul.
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

  // De uitkomst van de keuzehulp. Gebruikt door hulp().
  function uitkomst(q1, q2, q3, boek) {
    const en = document.documentElement.lang === 'en';
    const PR = { loon: [3500, 4500], ez: [4550, 6000], bv: [5808, 9075], keuze: [2250, 2950], nalaten: [1750, 2650], geven: [1350, 1950] };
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
      naam: { heel: 'een Financieel Levensplan' },
      wat: { heel: 'Je krijgt een inventarisatie, een keuzegesprek, je drie levens doorgerekend, je plan, to-do-lijst en naslaggids op papier en een standhoudgesprek.' },
      knop: 'Plan een gratis kennismaking',
      tot: ' tot ', past: 'Jouw prijs voor ',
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

  // Een link naar een uitklapblok (zoals #ander-aanbod) zet het ook open.
  function openBlok() {
    const d = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    const blok = d && d.closest('details');
    if (blok) { blok.open = true; d.scrollIntoView(); }
  }

  function start() { essays(); hulp(); levens(); openBlok(); window.addEventListener('hashchange', openBlok); }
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
    { aan: 'true' === 'true', form: '10201840', sleutel: 'ah-welkom', naar: '/welkom/' },
    { aan: 'true' === 'true', form: '10233835', sleutel: 'ah-wachtlijst', naar: '/cursus/bedankt/' }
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

// Kennismaking boeken in een venster op de pagina: dag kiezen, tijd kiezen, naam en e-mailadres, klaar.
// De vrije tijden komen uit Arko's agenda via een klein script in zijn Google-account (BOEKEN in _bron/paginas.mjs; broncode in _bron/afspraak-script/).
// Er gaat pas iets naar Google als iemand op de knop klikt. Zonder JavaScript, zonder adres of bij een storing werkt de gewone link naar Google Agenda.
(function () {
  const API = 'https://script.google.com/macros/s/AKfycbwxxda5rkr2o_bbEhMurJZpidxUTcZV2Vqvh-cWWuDbdjc6phTvF-mD18j8QPXS7Qaz2A/exec', LINK = 'https://calendar.app.google/uK1NGzYM1U4datPM6', ZONE = 'Europe/Amsterdam';
  if (!API || document.documentElement.lang !== 'nl' || typeof HTMLDialogElement === 'undefined') return;
  const nl = (opties) => new Intl.DateTimeFormat('nl-NL', { timeZone: ZONE, ...opties });
  const MAAND = nl({ month: 'long', year: 'numeric' }), LANG = nl({ weekday: 'long', day: 'numeric', month: 'long' }), KLOK = nl({ hour: '2-digit', minute: '2-digit' });
  const SLEUTEL = new Intl.DateTimeFormat('en-CA', { timeZone: ZONE, year: 'numeric', month: '2-digit', day: '2-digit' });
  const groot = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  // Een knop met data-afs="chat" (de pagina /chat/ voor mensen van LinkedIn) opent hetzelfde venster met een langer gesprek.
  const SOORTEN = {
    '': { minuten: 20, kop: 'Plan een gratis kennismaking', uitweg: `<a href="${LINK}">Kies een tijd in Google Agenda</a> of bel <a href="tel:+31651739714">06 51 73 97 14</a>.` },
    chat: { minuten: 40, kop: 'Kies een moment', uitweg: 'Bel of app <a href="tel:+31651739714">06 51 73 97 14</a>, of mail <a href="mailto:info@arkohoondert.nl">info@arkohoondert.nl</a>.' }
  };
  let soort = '', venster, dagen = {}, maand = null, dag = '', tijd = '', geopend = 0, bezig = false;
  const $ = (s) => venster.querySelector(s);

  async function vraag(adres, opties) {
    const stop = new AbortController(), klok = setTimeout(() => stop.abort(), 25000);
    try {
      const r = await fetch(adres, { credentials: 'omit', signal: stop.signal, ...opties });
      if (!r.ok) throw new Error(r.status);
      return await r.json();
    } finally { clearTimeout(klok); }
  }

  function maak() {
    venster = document.createElement('dialog');
    venster.className = 'afs'; venster.setAttribute('aria-labelledby', 'afs-t');
    venster.innerHTML = `<div class="afskop"><h2 id="afs-t" tabindex="-1"></h2><button type="button" class="afsuit">Sluiten</button></div>
<div class="afslijf">
<p class="afsfeit"></p>
<div class="afsmeld" role="status" aria-live="polite"></div>
<div class="afskies" hidden>
  <div><div class="afsmaand"><h3 aria-live="polite"></h3><span><button type="button" data-m="-1" aria-label="Vorige maand">←</button><button type="button" data-m="1" aria-label="Volgende maand">→</button></span></div>
  <div class="afsweek" aria-hidden="true"><span>ma</span><span>di</span><span>wo</span><span>do</span><span>vr</span><span>za</span><span>zo</span></div><div class="afsdagen"></div></div>
  <div><h3>Tijden</h3><p class="klein">Nederlandse tijd</p><p class="afsdag" tabindex="-1"></p><div class="afstijden"></div></div>
</div>
<form class="afsform" hidden>
  <p class="afskeus"><strong tabindex="-1"></strong> <button type="button" class="afsterug">Andere tijd</button></p>
  <label>Je naam<input name="naam" autocomplete="name" maxlength="80" required></label>
  <label>Je e-mailadres<input name="email" type="email" autocomplete="email" maxlength="120" required></label>
  <label><span>Waar wil je het over hebben? <span class="klein">Mag leeg blijven. Eén zin is genoeg.</span></span><textarea name="vraag" maxlength="500" rows="3"></textarea></label>
  <label class="vink"><input type="checkbox" name="nieuwsbrief"><span>Schrijf me ook in voor je nieuwsbrief. Elke zaterdag één essay, afmelden kan met één klik.</span></label>
  <label class="afsval" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
  <button class="knop">Zet in de agenda</button>
  <p class="klein">Je krijgt een uitnodiging per mail, met de link voor het gesprek. Ik neem alleen op als jij dat aan het begin goed vindt. <a href="/privacy/">Privacy</a></p>
</form>
<div class="afsklaar" hidden><h3 tabindex="-1">Je afspraak staat.</h3><p></p><p class="afsbrief" role="status" hidden></p><button type="button" class="knop rand afsdicht">Sluiten</button></div>
</div>`;
    document.body.appendChild(venster);
    $('.afsuit').addEventListener('click', () => venster.close());
    $('.afsdicht').addEventListener('click', () => venster.close());
    // Klik naast het venster sluit het ook, behalve als er al iets is ingevuld.
    venster.addEventListener('mousedown', (e) => { if (e.target === venster && $('.afsform').hidden) venster.close(); });
    venster.addEventListener('close', () => document.documentElement.classList.remove('afsopen'));
    $('.afsmaand').addEventListener('click', (e) => { const b = e.target.closest('[data-m]'); if (b) { maand = new Date(Date.UTC(maand.getUTCFullYear(), maand.getUTCMonth() + +b.dataset.m, 1)); tekenMaand(); } });
    $('.afsdagen').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { dag = b.dataset.d; tekenMaand(); tekenTijden(); $('.afsdag').focus({ preventScroll: true }); $('.afstijden').scrollIntoView({ block: 'nearest' }); } });
    $('.afstijden').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { tijd = b.dataset.t; toon('form'); } });
    $('.afsterug').addEventListener('click', () => { meld(''); toon('kies'); });
    $('.afsform').addEventListener('submit', stuur);
  }

  const meld = (html) => { $('.afsmeld').innerHTML = html; };

  function toon(deel) {
    for (const d of ['kies', 'form', 'klaar']) $('.afs' + d).hidden = d !== deel;
    if (deel === 'form') {
      const van = new Date(tijd), tot = new Date(van.getTime() + SOORTEN[soort].minuten * 60000);
      $('.afskeus strong').textContent = `${groot(LANG.format(van))}, ${KLOK.format(van)} tot ${KLOK.format(tot)}`;
      $('.afskeus strong').focus();
    }
    venster.scrollTop = 0;
  }

  function tekenMaand() {
    const j = maand.getUTCFullYear(), m = maand.getUTCMonth(), alle = Object.keys(dagen).sort();
    const pre = (d) => `${j}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    $('.afsmaand h3').textContent = groot(MAAND.format(new Date(Date.UTC(j, m, 15))));
    $('[data-m="-1"]').disabled = !alle.length || alle[0] >= pre(1);
    $('[data-m="1"]').disabled = !alle.length || alle[alle.length - 1] <= pre(31);
    const leeg = (maand.getUTCDay() + 6) % 7, aantal = new Date(Date.UTC(j, m + 1, 0)).getUTCDate();
    let h = '<span></span>'.repeat(leeg);
    for (let d = 1; d <= aantal; d++) {
      const s = pre(d), t = dagen[s];
      h += t ? `<button type="button" data-d="${s}" aria-pressed="${s === dag}" aria-label="${LANG.format(new Date(t[0]))}, ${t.length} ${t.length === 1 ? 'tijd' : 'tijden'} vrij">${d}</button>` : `<span>${d}</span>`;
    }
    $('.afsdagen').innerHTML = h;
  }

  function tekenTijden() {
    const t = dagen[dag];
    $('.afsdag').textContent = t ? groot(LANG.format(new Date(t[0]))) : 'Kies een dag, dan zie je de vrije tijden.';
    $('.afstijden').innerHTML = (t || []).map((x) => `<button type="button" data-t="${x}">${KLOK.format(new Date(x))}</button>`).join('');
  }

  async function haal(melding) {
    toon(''); dag = ''; tijd = '';
    meld('<p>Ik zoek vrije tijden in mijn agenda…</p>');
    try {
      const a = await vraag(API + '?actie=tijden&soort=' + soort);
      if (!Array.isArray(a.tijden)) throw new Error('geen tijden');
      dagen = {};
      for (const x of a.tijden) { const d = new Date(x); if (!isNaN(d)) (dagen[SLEUTEL.format(d)] ||= []).push(d.toISOString()); }
      const eerste = Object.keys(dagen).sort()[0];
      if (!eerste) { meld(`<p>Er is de komende weken geen tijd vrij. Bel me op <a href="tel:+31651739714">06 51 73 97 14</a> of <a href="/contact/">stuur een bericht</a>.</p>`); return; }
      maand = new Date(Date.UTC(+eerste.slice(0, 4), +eerste.slice(5, 7) - 1, 1));
      meld(melding || ''); toon('kies'); tekenMaand(); tekenTijden();
    } catch (e) { meld(`<p>De agenda laadt nu niet. ${SOORTEN[soort].uitweg}</p>`); }
  }

  // Alleen met het vinkje aan, en pas als de afspraak staat: hetzelfde Kit-formulier als op /nieuwsbrief/.
  // Wil Kit eerst een controle tonen (status quarantined), dan maakt de bezoeker het daar zelf af. De afspraak hangt er nooit van af.
  async function schrijfIn(adres) {
    const p = $('.afsbrief'), d = new FormData(); d.append('email_address', adres);
    let html = 'Aanmelden voor de nieuwsbrief lukte niet. Dat kan alsnog <a href="/nieuwsbrief/">op deze pagina</a>.', naar = '';
    try {
      const j = await vraag('https://app.kit.com/forms/10201840/subscriptions', { method: 'POST', body: d, headers: { Accept: 'application/json' } });
      if (j.status === 'success') html = 'Je bent ook ingeschreven voor mijn nieuwsbrief. Elke zaterdag krijg je een essay.';
      else if (j.status === 'quarantined' && String(j.url || '').startsWith('https://app.kit.com/')) {
        html = 'Voor de nieuwsbrief is nog één klik nodig: <a target="_blank" rel="noopener">maak je aanmelding af</a>.'; naar = j.url;
      }
    } catch (e) {}
    p.innerHTML = html; if (naar) p.querySelector('a').href = naar;
    p.hidden = false;
  }

  async function stuur(e) {
    e.preventDefault(); if (bezig) return;
    const f = e.target, knop = f.querySelector('.knop'), tekst = knop.textContent;
    bezig = true; knop.disabled = true; knop.textContent = 'Even geduld…'; meld('');
    try {
      const a = await vraag(API, { method: 'POST', body: JSON.stringify({ tijd, soort, naam: f.naam.value.trim(), email: f.email.value.trim(), vraag: f.vraag.value.trim(), website: f.website.value, duur: Date.now() - geopend }) });
      if (a.ok) {
        const van = new Date(tijd);
        $('.afsklaar p').textContent = `${groot(LANG.format(van))} om ${KLOK.format(van)}. De uitnodiging met de link gaat naar ${f.email.value.trim()}. Niets gezien? Kijk even bij ongewenste mail.`;
        const brief = f.nieuwsbrief.checked && f.email.value.trim();
        $('.afsbrief').hidden = true;
        f.reset(); toon('klaar'); $('.afsklaar h3').focus();
        if (brief) schrijfIn(brief);
      } else if (a.fout === 'bezet') await haal('<p>Die tijd is net vergeven. Kies een andere.</p>');
      else if (a.fout === 'dubbel') meld('<p>Er staat al een kennismaking op dit e-mailadres. Verzetten kan via de uitnodiging in je mail.</p>');
      else throw new Error(a.fout);
    } catch (err) { meld(`<p>Er ging iets mis. Krijg je zo geen uitnodiging per mail, dan staat de afspraak niet vast. ${SOORTEN[soort].uitweg}</p>`); }
    bezig = false; knop.disabled = false; knop.textContent = tekst; venster.scrollTop = 0;
  }

  document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest(`a[href="${LINK}"],a[data-afs]`);
    if (!a || a.closest('.afs') || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return;
    e.preventDefault();
    if (!venster) maak();
    soort = SOORTEN[a.dataset.afs] ? a.dataset.afs : '';
    $('#afs-t').textContent = SOORTEN[soort].kop; $('.afsfeit').textContent = `${SOORTEN[soort].minuten} minuten, gratis, via Google Meet`;
    geopend = Date.now(); document.documentElement.classList.add('afsopen'); venster.showModal(); $('#afs-t').focus(); haal();
  });
})();
