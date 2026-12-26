// /cursus/bedankt/: de pagina direct na aanmelden voor de wachtlijst van de cursus. Dezelfde drie klikvragen als /welkom/,
// met één vervolgstap: de proefles. Geen boek, geen hulpmiddel en geen nieuwsbrief: wie op de wachtlijst staat, koos alleen daarvoor.
// Werkt alleen met het adres dat de site net zelf heeft verstuurd (zie _bron/site.js). Zonder adres toont de pagina alleen het slot.
// Instellingen staan in WACHTLIJST en WELKOM in _bron/paginas.mjs. /cursus/bedankt/?voorbeeld laat de vragen zien zonder iets te versturen.
import { WELKOM, WACHTLIJST } from './paginas.mjs';
import { VRAGEN } from './welkom.mjs';

const script = `
<script>
(function () {
  var FORM = ${WACHTLIJST.form}, TAGS = ${JSON.stringify({ keuze: WELKOM.keuze, drempel: WELKOM.drempel, samen: WELKOM.samen })};
  var voorbeeld = /[?&]voorbeeld/.test(location.search);
  var adres = ''; try { adres = sessionStorage.getItem('ah-wachtlijst') || ''; } catch (e) {}
  // Het adres telt een half uur, net als op /welkom/.
  try { var sinds = +sessionStorage.getItem('ah-wachtlijst-t'); if (sinds && Date.now() - sinds > 30 * 60 * 1000) adres = ''; } catch (e) {}
  if (!adres && !voorbeeld) return; // zonder adres blijft alleen het slot staan
  var el = function (id) { return document.getElementById(id); };
  var stappen = ['w-keuze', 'w-drempel', 'w-samen', 'w-slot'];
  var gekozen = {}, weg = {}, tussendoor = false;
  function toon(id) {
    stappen.forEach(function (s) { el(s).hidden = s !== id; });
    el('w-klein').hidden = el('w-intro').hidden = id === 'w-slot';
    var n = Math.min(stappen.indexOf(id) + 1, 3);
    [].forEach.call(el('w-balk').children, function (b, i) { b.className = i < n ? 'vol' : ''; });
    var kop = el(id).querySelector('h2'); if (kop) { kop.setAttribute('tabindex', '-1'); kop.focus({ preventScroll: true }); }
  }
  // De antwoorden gaan samen weg, na vraag 3: Kit houdt een bezoeker tegen die kort na elkaar een paar keer iets verstuurt.
  // Eén keer mag het tussendoor: wie halverwege naar een andere app gaat, komt misschien niet terug.
  function antwoorden() {
    var nu = ['keuze', 'drempel', 'samen'].filter(function (v) { return !weg[v] && (TAGS[v] || {})[gekozen[v]]; });
    nu.forEach(function (v) { weg[v] = true; });
    return { tags: nu.map(function (v) { return TAGS[v][gekozen[v]]; }), terug: function () { nu.forEach(function (v) { weg[v] = false; }); } };
  }
  function url() { return 'https://app.kit.com/forms/' + FORM + '/subscriptions'; }
  function pakket(tags) {
    var data = new FormData();
    data.append('email_address', adres);
    tags.forEach(function (t) { data.append('tags[]', t); });
    return data;
  }
  function stuur(halverwege) {
    if (voorbeeld || !FORM || !adres) return;
    var p = antwoorden(); if (!p.tags.length) return;
    if (halverwege) tussendoor = true;
    // keepalive: de verzending loopt door als de pagina intussen sluit
    fetch(url(), { method: 'POST', body: pakket(p.tags), keepalive: true, headers: { Accept: 'application/json' } })
      .then(function (r) { return r.ok ? r.json() : {}; })
      .catch(function () { return {}; })
      .then(function (j) {
        if (j.status === 'success') return;
        var controle = j.status === 'quarantined' && String(j.url || '').indexOf('https://app.kit.com/') === 0 ? j.url : '';
        if (halverwege || !controle) { p.terug(); return; } // gaat later opnieuw mee
        var m = el('w-slotmeld');
        m.textContent = 'Je antwoorden zijn nog niet bewaard. Kit, het programma waarmee ik mail, wil eerst zeker weten dat je geen robot bent. ';
        var l = document.createElement('a'); l.href = controle; l.target = '_blank'; l.rel = 'noopener'; l.textContent = 'Bevestig dat hier';
        m.appendChild(l); m.appendChild(document.createTextNode('. Daarna is het geregeld.'));
        m.hidden = false;
      });
  }
  // De pagina sluit: geen tijd om op antwoord te wachten.
  function stuurWeg() {
    if (voorbeeld || !FORM || !adres) return;
    var p = antwoorden(); if (!p.tags.length) return;
    var ok = false;
    try { ok = navigator.sendBeacon && navigator.sendBeacon(url(), pakket(p.tags)); } catch (e) {}
    if (!ok) { p.terug(); stuur(true); }
  }
  // Vraag 2 en 3 gaan over "die keuze". Wie bij vraag 1 niets bepaalds koos of oversloeg, krijgt ze over een grote keuze in het algemeen.
  function vervolg() {
    var los = !gekozen.keuze || gekozen.keuze === 'open', regel = gekozen.keuze === 'geregeld' || gekozen.keuze === 'alles';
    el('w-drempel').querySelector('h2').textContent = los ? 'Wat maakt een grote keuze voor jou lastig?' : regel ? 'Wat maakt dat lastig?' : 'Wat maakt die keuze lastig?';
    el('w-samen').querySelector('h2').textContent = los ? 'Met wie maak je zo’n keuze?' : regel ? 'Met wie regel je dat?' : 'Met wie maak je die keuze?';
    toon('w-drempel');
  }
  var volgende = { keuze: vervolg, drempel: function () { toon('w-samen'); }, samen: function () { stuur(false); toon('w-slot'); } };
  el('w-vak').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.dataset.over) { volgende[b.dataset.over](); return; }
    if (!b.dataset.v) return;
    gekozen[b.dataset.v] = b.dataset.a;
    volgende[b.dataset.v]();
  });
  window.addEventListener('pagehide', stuurWeg);
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState !== 'hidden') return;
    var inSlot = !el('w-slot').hidden;
    if (inSlot || !tussendoor) stuur(!inSlot);
  });
  el('w-balk').hidden = false;
  toon('w-keuze');
})();
</script>`;

export const WACHTLIJSTPAGINA = {
  lang: 'nl', pad: '/cursus/bedankt/', titel: 'Je staat op de wachtlijst · Arko Hoondert', breed: true, h: `
<div class="welkom">
 <div class="welkom-l stapel">
  <p class="lab">Gelukt</p>
  <h1>Je staat op de wachtlijst.</h1>
  <p class="intro" id="w-intro" hidden>Ik maak de cursus nu af. Vertel me in <b>tien seconden</b> waar jij mee bezig bent.</p>
  <div class="welkom-wie"><img class="rond" src="/img/vierkant.webp" alt="Arko Hoondert" width="112" height="112"><img class="sig" src="/img/handtekening-polder.svg" alt="Handtekening van Arko" width="230" height="72"></div>
 </div>
 <div class="welkom-r blok" id="w-vak">
  <div class="w-balk" id="w-balk" aria-hidden="true" hidden><span></span><span></span><span></span></div>${VRAGEN}
  <section class="w-stap" id="w-slot">
   <h2>Dank je.</h2>
   <p class="klein" id="w-slotmeld" role="status" hidden></p>
   <p>Ik heb je een korte mail gestuurd met nog twee vragen.</p>
   <p>Wil je alvast zien hoe de cursus werkt?</p>
   <p><a class="knop" href="https://leer.arkohoondert.nl/proef">Bekijk de proefles</a></p>
  </section>
  <p class="klein" id="w-klein" hidden>Overslaan mag. Je antwoorden bewaar ik bij je inschrijving. Ik gebruik ze om de cursus beter te maken. <a href="/privacy/">Lees de privacyverklaring</a>.</p>
 </div>
</div>${script}` };
