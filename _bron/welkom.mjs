// /welkom/: de pagina direct na aanmelden voor de nieuwsbrief. Drie klikvragen, daarna één hulpmiddel dat bij het antwoord past
// (of het boek, zolang het Kit-formulier van dat hulpmiddel nog niet in KIT staat).
// Werkt alleen met het adres dat de site net zelf heeft verstuurd (zie _bron/site.js); dat adres staat in sessionStorage
// en komt nooit in een webadres. Zonder adres toont de pagina alleen het slot.
// Instellingen (formulier en tags) staan in WELKOM in _bron/paginas.mjs. /welkom/?voorbeeld laat de vragen zien zonder iets te versturen.
import { KIT, WELKOM, GEPARKEERD } from './paginas.mjs';

// Een geparkeerd hulpmiddel wordt in het welkom niet aangeboden: dan volgt het boek.
const aan = (k) => (GEPARKEERD.includes(k) ? 0 : KIT[k] || 0);

const optie = (v, a, t) => `<button type="button" data-v="${v}" data-a="${a}">${t}</button>`;
const vraag = (n, id, kop, opties) => `
  <section class="w-stap" id="w-${id}" hidden>
   <p class="lab">Vraag ${n} van 3</p>
   <h2>${kop}</h2>
   <div class="w-opties">${opties.join('')}</div>
   <p><button class="w-over" type="button" data-over="${id}">Sla deze vraag over</button></p>
  </section>`;

// De drie vragen, ook gebruikt op /cursus/bedankt/ (zie _bron/wachtlijst.mjs): dezelfde antwoorden, dus dezelfde tags in Kit.
export const VRAGEN = `${vraag(1, 'keuze', 'Welke keuze speelt er nu bij jou?', [
    optie('keuze', 'stoppen', 'Stoppen of minder werken'),
    optie('keuze', 'huis', 'Het huis: blijven, aflossen of verhuizen'),
    optie('keuze', 'kinderen', 'De kinderen helpen'),
    optie('keuze', 'geregeld', 'Goed regelen voor als mij iets overkomt'),
    optie('keuze', 'nalaten', 'Wat ik nalaat'),
    optie('keuze', 'alles', 'Ik wil alles eens goed geregeld hebben. Mijn leven en mijn geld in één plan.'),
    optie('keuze', 'open', 'Iets anders, of nog niets bepaalds')])}${vraag(2, 'drempel', 'Wat maakt die keuze lastig?', [
    optie('drempel', 'richting', 'Ik weet niet goed wat ik wil'),
    optie('drempel', 'rust', 'Ik ben bang dat het tegenzit'),
    optie('drempel', 'ritme', 'Ik kom er niet aan toe'),
    optie('drempel', 'ruimte', 'Ik weet niet wat genoeg is')])}${vraag(3, 'samen', 'Met wie maak je die keuze?', [
    optie('samen', 'alleen', 'Alleen'),
    optie('samen', 'partner', 'Samen met mijn partner'),
    optie('samen', 'familie', 'Met mijn kinderen of mijn ouders')])}`;

const script = `
<script>
(function () {
  var FORM = ${WELKOM.form}, TAG_BOEK = ${WELKOM.boek}, TAGS = ${JSON.stringify({ keuze: WELKOM.keuze, drempel: WELKOM.drempel, samen: WELKOM.samen })};
  var KIT = ${JSON.stringify({ stoppen: aan('stoppen'), kinderen: aan('kindHelpen'), nalaten: aan('nalaten'), geregeld: aan('alsIkErNietMeerBen') })};
  var voorbeeld = /[?&]voorbeeld/.test(location.search);
  var adres = ''; try { adres = sessionStorage.getItem('ah-welkom') || ''; } catch (e) {}
  // Het adres telt een half uur: lang genoeg voor de controle van Kit, te kort om later nog iets te versturen voor wie die niet afmaakte.
  try { var sinds = +sessionStorage.getItem('ah-welkom-t'); if (sinds && Date.now() - sinds > 30 * 60 * 1000) adres = ''; } catch (e) {}
  // Wie net de oefening Weet jij wat je wil? deed, gaat aan het eind terug naar het eigen blad.
  try {
    if ((JSON.parse(sessionStorage.getItem('ah-weetjijwatjewil')) || {}).af) {
      var o = document.getElementById('w-oefening'); o.href = '/weet-jij-wat-je-wil/#blad'; o.textContent = 'Terug naar je blad →';
    }
  } catch (e) {}
  if (!adres && !voorbeeld) return; // zonder adres blijft alleen het slot staan
  var ZIN = {
    richting: 'Zolang je niet weet wat je wilt, voelt elke keuze willekeurig.',
    rust: 'Wie bang is dat het tegenzit, wacht liever nog een jaar.',
    ritme: 'Er niet aan toe komen is zelden een kwestie van tijd. Het is een avond die niet in de agenda staat.',
    ruimte: 'Zonder een idee van genoeg schuift de streep elk jaar op.'
  };
  var AANBOD = {
    stoppen: { kop: 'Wanneer kan ik stoppen?', tekst: '{D} een korte cursus per mail. Vijf lessen in tien dagen, elk met één korte opdracht. Aan het eind heb je je eigen werkblad en je lijst open vragen. Het is uitleg en geen persoonlijk advies.', knop: 'Stuur mij de eerste les', form: KIT.stoppen },
    kinderen: { kop: 'Je kind helpen zonder jezelf tekort te doen', tekst: '{D} een gespreksleidraad. Acht vragen voordat je een bedrag noemt. Eerst voor jou en je partner, dan voor het gesprek met je kind.', knop: 'Stuur mij de gespreksleidraad', form: KIT.kinderen },
    nalaten: { kop: 'Wat wil ik nalaten?', tekst: '{D} een vragenlijst. Tien vragen voor je naar de notaris gaat. In twintig minuten weet je wat je wilt, wat je nog niet weet en wat je gaat vragen.', knop: 'Stuur mij de vragenlijst', form: KIT.nalaten },
    geregeld: { kop: 'Als ik er niet meer ben', tekst: '{D} een invuloverzicht. In één avond zet je op papier waar alles ligt en wie wat moet weten. Zonder wachtwoorden of pincodes.', knop: 'Stuur mij het overzicht', form: KIT.geregeld },
    // geen hulpmiddel maar een link: er gaat geen mail uit, alleen de antwoorden
    alles: { kop: 'Een levensplan dat standhoudt', tekst: 'Met een levensplan zetten we alles op een rij. Eerst hoe je wilt leven, daarna wat dat betekent voor je geld. En of het standhoudt als het leven anders loopt. De kennismaking duurt twintig minuten en is gratis.', knop: 'Bekijk hoe het werkt', link: '/levensplanning/' }
  };
  var boekGezien = false;
  var gekozen = {};
  var el = function (id) { return document.getElementById(id); };
  var stappen = ['w-keuze', 'w-drempel', 'w-samen', 'w-aanbod', 'w-slot'];
  function toon(id) {
    stappen.forEach(function (s) { el(s).hidden = s !== id; });
    el('w-klein').hidden = id === 'w-aanbod' || id === 'w-slot';
    el('w-intro').hidden = id === 'w-slot';
    // drie balkjes: de vraag waar je bent en de vragen ervoor zijn vol; bij het aanbod en het slot alle drie
    var n = Math.min(stappen.indexOf(id) + 1, 3);
    [].forEach.call(el('w-balk').children, function (b, i) { b.className = i < n ? 'vol' : ''; });
    el('w-balk').className = 'w-balk' + (id === 'w-aanbod' ? ' kort' : ''); // ruimte voor het kruisje
    var kop = el(id).querySelector('h2'); if (kop) { kop.setAttribute('tabindex', '-1'); kop.focus({ preventScroll: true }); }
  }
  // Kit houdt een bezoeker tegen die kort na elkaar een paar keer iets verstuurt (controle "ben je geen robot").
  // Daarom gaan de antwoorden niet per klik weg, maar samen: met het aanbod, bij "Nee, dank je" of bij het weggaan.
  // Eén keer mag het tussendoor: wie halverwege naar een andere app gaat, komt misschien niet terug.
  var weg = {}, pogingen = 0, tussendoor = false, controle = false, boekKlaar = false;
  function kitUrl(form) { return 'https://app.kit.com/forms/' + form + '/subscriptions'; }
  function pakket(tags) {
    var data = new FormData();
    data.append('email_address', adres);
    tags.forEach(function (t) { if (t) data.append('tags[]', t); });
    return data;
  }
  // De antwoorden die nog niet weg zijn. Wie dit aanroept, verstuurt ze ook; terug() zet ze weer klaar als dat niet lukte.
  function antwoorden() {
    var nu = ['keuze', 'drempel', 'samen'].filter(function (v) { return !weg[v] && (TAGS[v] || {})[gekozen[v]]; });
    nu.forEach(function (v) { weg[v] = true; });
    return { tags: nu.map(function (v) { return TAGS[v][gekozen[v]]; }), terug: function () { nu.forEach(function (v) { weg[v] = false; }); } };
  }
  // Geeft { ok, url }: url is de controlepagina van Kit als Kit eerst wil weten dat het geen robot is.
  function stuur(form, tags) {
    if (voorbeeld || !form || !adres) return Promise.resolve({ ok: false });
    pogingen++;
    // keepalive: de verzending loopt door als de pagina intussen sluit
    return fetch(kitUrl(form), { method: 'POST', body: pakket(tags), keepalive: true, headers: { Accept: 'application/json' } })
      .then(function (r) { return r.ok ? r.json() : {}; })
      .then(function (j) { return { ok: j.status === 'success', url: j.status === 'quarantined' && String(j.url || '').indexOf('https://app.kit.com/') === 0 ? j.url : '' }; })
      .catch(function () { return { ok: false }; });
  }
  // De antwoorden zonder aanbod. Wil Kit eerst zijn controle, dan staat dat in het slot; tussendoor niet, dan gaan ze later opnieuw mee.
  function stuurRest(halverwege) {
    if (voorbeeld || !FORM || !adres) return;
    var p = antwoorden(); if (!p.tags.length) return;
    if (halverwege) tussendoor = true;
    stuur(FORM, p.tags).then(function (r) {
      if (r.ok) return;
      if (halverwege || !r.url) { p.terug(); return; }
      controle = true; boekknop();
      el('w-slotmeld').hidden = false;
      meld(el('w-slotmeld'), r, false, 'Je antwoorden zijn nog niet bewaard. ');
    });
  }
  // De pagina sluit: geen tijd om op antwoord te wachten.
  function stuurWeg() {
    if (voorbeeld || !FORM || !adres) return;
    var p = antwoorden(); if (!p.tags.length) return;
    var ok = false;
    try { ok = navigator.sendBeacon && navigator.sendBeacon(kitUrl(FORM), pakket(p.tags)); } catch (e) {}
    if (ok) { pogingen++; boekknop(); } else stuur(FORM, p.tags);
  }
  // Het boek in het slot is één klik zolang er hooguit één keer iets is verstuurd; daarna een gewone link naar de boekpagina.
  function boekknop() {
    var kan = pogingen < 2 && !controle && !boekKlaar;
    el('w-boekknop').hidden = !kan; el('w-boeklink').hidden = kan || boekKlaar;
  }
  function meld(p, r, mail, vooraf) {
    if (!r.url) { p.textContent = 'Het versturen lukte niet. Probeer het nog eens' + (mail ? ', of mail me op info@arkohoondert.nl.' : '.'); return; }
    p.textContent = (vooraf || '') + 'Kit, het programma waarmee ik mail, wil eerst zeker weten dat je geen robot bent. ';
    var l = document.createElement('a'); l.href = r.url; l.target = '_blank'; l.rel = 'noopener'; l.textContent = 'Bevestig dat hier';
    p.appendChild(l); p.appendChild(document.createTextNode('. Daarna is het geregeld.'));
  }
  // Eén stap met een kruisje, vóór het dankscherm: het hulpmiddel dat bij vraag 1 past, en anders het boek.
  function aanbod() {
    var a = AANBOD[gekozen.keuze];
    if (a && !a.form && !a.link) a = null; // het hulpmiddel staat nog niet aan: dan het boek
    var zin = ZIN[gekozen.drempel] || '';
    var sluit = '<button class="w-sluit" type="button" id="w-sluit" aria-label="Sluiten">×</button>';
    var knoppen = function (tekst) { return '<p class="w-knoppen"><button class="knop" type="button" id="w-ja">' + tekst + '</button><button class="w-over" type="button" id="w-nee">Nee, dank je</button></p><p class="klein" id="w-meld" role="status"></p>'; };
    if (a) {
      el('w-aanbod').innerHTML = sluit + '<p class="lab">Voor jou</p><h2>' + a.kop + '</h2>' + (zin ? '<p>' + zin + '</p>' : '')
        + '<p>' + a.tekst.replace('{D}', zin ? 'Daarom maakte ik' : 'Ik maakte') + '</p>' + knoppen(a.knop);
    } else {
      boekGezien = true;
      el('w-aanbod').innerHTML = sluit + '<p class="lab">Het boek · verschijnt in 2027</p><h2>Keuzes die standhouden</h2>'
        + '<div class="w-boekstap"><img src="/img/boek-nl.webp" alt="Het boek Keuzes die standhouden van Arko Hoondert, in een groene band" width="936" height="1240"><div>'
        + (zin ? '<p>' + zin + '</p><p>Daarover gaat mijn boek. Waarom keuzes die op papier kloppen in het leven omvallen, en de vier poorten waar elke grote keuze doorheen moet.</p>'
          : '<p>Mijn boek gaat over keuzes die op papier kloppen en in het leven toch omvallen. En over de vier poorten waar elke grote keuze doorheen moet.</p>')
        + '</div></div>' + knoppen('Geef me een seintje');
    }
    // Meteen versturen, zolang de lezer er nog is: dan is de controle van Kit in het slot te tonen.
    var nee = function () { stuurRest(); slot(''); };
    el('w-nee').addEventListener('click', nee);
    el('w-sluit').addEventListener('click', nee);
    var ja = el('w-ja');
    ja.addEventListener('click', function () {
      // Levensplanning opent in een nieuw tabblad; hier blijft het slot staan, ook voor de controle van Kit.
      if (a && a.link) { window.open(a.link, '_blank', 'noopener'); nee(); return; }
      ja.disabled = true;
      var form = a ? a.form : FORM, klaar = a ? 'Onderweg. Kijk zo in je mail.' : 'Genoteerd. Je hoort het als eerste.';
      if (voorbeeld || !form || (!a && !TAG_BOEK)) { slot(voorbeeld ? 'Voorbeeld: er is niets verstuurd.' : ''); return; }
      var p = antwoorden();
      stuur(form, p.tags.concat(a ? [] : [TAG_BOEK])).then(function (r) {
        if (r.ok) { if (a) pogingen = 2; slot(klaar); return; } // na een hulpmiddel is het boek een link
        meld(el('w-meld'), r, true);
        if (r.url) { controle = true; el('w-nee').textContent = 'Verder'; return; } // de verzending wacht bij Kit op de controle
        p.terug(); ja.disabled = false;
      });
    });
    toon('w-aanbod');
  }
  function slot(regel) {
    el('w-slotkop').textContent = 'Dank je.';
    el('w-slotregel').textContent = regel; el('w-slotregel').hidden = !regel;
    el('w-slotboek').hidden = boekGezien; // wie het boek net als stap zag, ziet het hier niet nog eens
    boekknop();
    toon('w-slot');
  }
  // Vraag 2 en 3 gaan over "die keuze". Wie bij vraag 1 niets bepaalds koos, iets anders bedoelde of oversloeg, krijgt ze over een grote keuze in het algemeen.
  function vervolg() {
    var los = !gekozen.keuze || gekozen.keuze === 'open', regel = gekozen.keuze === 'geregeld' || gekozen.keuze === 'alles';
    el('w-drempel').querySelector('h2').textContent = los ? 'Wat maakt een grote keuze voor jou lastig?' : regel ? 'Wat maakt dat lastig?' : 'Wat maakt die keuze lastig?';
    el('w-samen').querySelector('h2').textContent = los ? 'Met wie maak je zo’n keuze?' : regel ? 'Met wie regel je dat?' : 'Met wie maak je die keuze?';
    toon('w-drempel');
  }
  var volgende = { keuze: vervolg, drempel: function () { toon('w-samen'); }, samen: aanbod };
  el('w-vak').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.dataset.over) { volgende[b.dataset.over](); return; }
    if (!b.dataset.v) return;
    gekozen[b.dataset.v] = b.dataset.a; // gaat pas weg met het aanbod of bij het weggaan (zie stuurRest en stuurWeg)
    volgende[b.dataset.v]();
  });
  // Het boek in het slot: één klik, het adres is al bekend.
  boekknop();
  el('w-boekknop').addEventListener('click', function () {
    var k = el('w-boekknop'), m = el('w-boekmeld');
    k.disabled = true;
    if (voorbeeld || !FORM || !TAG_BOEK) { k.hidden = true; m.textContent = voorbeeld ? 'Voorbeeld: er is niets verstuurd.' : 'Genoteerd. Je hoort het als eerste.'; return; }
    var p = antwoorden();
    stuur(FORM, p.tags.concat([TAG_BOEK])).then(function (r) {
      if (r.ok) { boekKlaar = true; boekknop(); m.textContent = 'Genoteerd. Je hoort het als eerste.'; return; }
      meld(m, r, false);
      if (r.url) { boekKlaar = true; boekknop(); return; }
      p.terug(); k.disabled = false;
    });
  });
  // Wie weggaat zonder het aanbod te beantwoorden, of het slot laat staan: de antwoorden gaan alsnog mee.
  window.addEventListener('pagehide', stuurWeg);
  // Op een telefoon sluit de pagina vaak zonder pagehide: naar een andere app en niet meer terug.
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState !== 'hidden') return;
    var inSlot = !el('w-slot').hidden;
    if (inSlot || !tussendoor) stuurRest(!inSlot);
  });
  el('w-intro').hidden = false;
  el('w-balk').hidden = false;
  if (!FORM) el('w-concept').hidden = false;
  el('w-keuze').hidden = false; el('w-slot').hidden = true;
  setTimeout(function () { toon('w-keuze'); }, 60);
})();
</script>`;

export const WELKOMPAGINA = {
  lang: 'nl', pad: '/welkom/', titel: 'Je leest mee · Arko Hoondert', breed: true, h: `
<div class="welkom">
 <div class="welkom-l stapel">
  <p class="lab">Gelukt</p>
  <h1>Je leest vanaf nu mee.</h1>
  <p class="intro" id="w-intro" hidden>Ik wil schrijven over wat er bij jou speelt. Vertel me in <b>tien seconden</b> iets over jezelf.</p>
  <div class="welkom-wie"><img class="rond" src="/img/vierkant.webp" alt="Arko Hoondert" width="112" height="112"><img class="sig" src="/img/handtekening-polder.svg" alt="Handtekening van Arko" width="230" height="72"></div>
 </div>
 <div class="welkom-r blok" id="w-vak">
  <div class="w-balk" id="w-balk" aria-hidden="true" hidden><span></span><span></span><span></span></div>${VRAGEN}
  <section class="w-stap" id="w-aanbod" hidden></section>
  <section class="w-stap" id="w-slot">
   <h2 id="w-slotkop">Zaterdag krijg je je eerste essay.</h2>
   <p id="w-slotregel" hidden></p>
   <p class="klein" id="w-slotmeld" role="status" hidden></p>
   <p>De welkomstmail is onderweg. Daarna krijg je elke zaterdagochtend één essay.</p>
   <div class="w-boek" id="w-slotboek">
    <img src="/img/boek-nl.webp" alt="Het boek Keuzes die standhouden van Arko Hoondert, in een groene band" width="936" height="1240" loading="lazy">
    <div>
     <p class="lab">Het boek · verschijnt in 2027</p>
     <h3>Keuzes die standhouden</h3>
     <p>Waarom keuzes die op papier kloppen in het leven omvallen. En de vier poorten waar elke grote keuze doorheen moet.</p>
     <p><button class="knop" type="button" id="w-boekknop" hidden>Geef me een seintje</button><a class="pijl" id="w-boeklink" href="/boek/">Lees over het boek →</a></p>
     <p class="klein" id="w-boekmeld" role="status"></p>
    </div>
   </div>
   <p>Wil je niet wachten tot zaterdag? Begin met deze drie.</p>
   <ul class="w-essays">
    <li><a href="/essays/de-drie-levens/">De drie levens</a></li>
    <li><a href="/essays/aangeboden/">Aangeboden</a></li>
    <li><a href="/essays/minder-ballen/">Minder ballen</a></li>
   </ul>
   <p><a class="pijl" id="w-oefening" href="/weet-jij-wat-je-wil/">Of doe de oefening Weet jij wat je wil? →</a></p>
   <p><a class="pijl" href="/">Terug naar home →</a></p>
  </section>
  <p class="klein" id="w-klein" hidden>Overslaan mag. Je antwoorden bewaar ik bij je inschrijving. Ik gebruik ze om te kiezen waarover ik schrijf en wat ik je laat zien. <a href="/privacy/">Lees de privacyverklaring</a>.</p>
  <p class="klein conceptregel" id="w-concept" hidden>Concept: de antwoorden worden nog niet bewaard.</p>
 </div>
</div>${script}` };
