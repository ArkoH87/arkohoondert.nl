// Bouwt de hele site arkohoondert.nl (nieuwe site, december 2026).
// Geen afhankelijkheden: node scripts/bouw-site.mjs
//
// Bronnen:
//   _bron/paginas.mjs          teksten en opmaak van alle pagina's (uit het klikbare voorbeeld)
//   _bron/stijl.css            opmaak, wordt /stijl.css
//   _bron/site.js              keuzehulp en zoeken in essays, wordt /site.js
//   _bron/essays.json          onderwerp (een van de zes) en Engelse titel per essay
//   _bron/downloads.mjs        de downloadpagina's van resources
//   _bron/doorverwijzingen.mjs oude adressen en waar ze nu naartoe gaan
//   waarvoor-doe-je-het/_edities/*.md   de essays (bron uit Kit, zie haal-uit-kit.mjs)
//   _bron/artikelen/*.md       de artikelen onder Resources (zie de uitleg bij 'artikelen' hieronder)

import { readFileSync, writeFileSync, readdirSync, mkdirSync, existsSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { maak, KIT, TAG, TAG_SCAN, SCAN_OP_MAAT, WELKOM, WACHTLIJST, GEPARKEERD, BOEKEN } from '../_bron/paginas.mjs';
// Geparkeerd hulpmiddel (zie GEPARKEERD in _bron/paginas.mjs): de pagina blijft werken, maar krijgt noindex en staat niet in de sitemap.
const geparkeerd = (d) => GEPARKEERD.some((k) => KIT[k] && d.form === KIT[k]);
import { DOWNLOADS } from '../_bron/downloads.mjs';
import { DOOR } from '../_bron/doorverwijzingen.mjs';
import { LOSSE } from '../_bron/losse.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://arkohoondert.nl';
const BRON = join(ROOT, 'waarvoor-doe-je-het', '_edities');
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const MAANDEN = ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const datumNL = (iso) => { const [j, m, d] = iso.split('-').map(Number); return `${d} ${MAANDEN[m - 1]} ${j}`; };
const datumEN = (iso) => { const [j, m, d] = iso.split('-').map(Number); return `${d} ${MONTHS[m - 1]} ${j}`; };

// Pagina's waarvan de inhoud in deze bouw verandert; alleen die krijgen een nieuwe datum in de sitemap.
const GEWIJZIGD = new Set();
const zonderVersie = (h) => h.replace(/\?v=[0-9a-f]+/g, ''); // een nieuwe stijl.css of site.js is geen nieuwe inhoud
function schrijf(pad, inhoud) {
  const vol = join(ROOT, pad);
  const nieuw = pad.endsWith('.html') ? links(inhoud) : inhoud;
  if (!existsSync(vol) || zonderVersie(readFileSync(vol, 'utf8')) !== zonderVersie(nieuw)) GEWIJZIGD.add(pad.replace(/index\.html$/, ''));
  mkdirSync(dirname(vol), { recursive: true });
  writeFileSync(vol, nieuw);
}

// ---------- essays inlezen ----------
function leesEditie(bestand, tekst) {
  const m = tekst.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) throw new Error(`${bestand}: geen kopblok gevonden`);
  const kop = {};
  for (const regel of m[1].split('\n')) {
    const i = regel.indexOf(':');
    if (i > 0) kop[regel.slice(0, i).trim()] = regel.slice(i + 1).trim();
  }
  const slug = bestand.replace(/\.md$/, '').replace(/^\d+-/, '');
  return { ...kop, nummer: Number(kop.nummer), slug, body: m[2].trim() };
}
function inline(s) {
  return esc(s)
    .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, (_, t, u) => {
      const intern = u.startsWith(SITE);
      const doel = intern ? u.replace(SITE, '').replace(/^\/waarvoor-doe-je-het\//, '/essays/') : u;
      return `<a href="${doel}"${intern ? '' : ' target="_blank" rel="noopener"'}>${t}</a>`;
    })
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[^*])\*([^*]+)\*/g, '$1<em>$2</em>');
}
function markdownNaarHtml(md) {
  const uit = [];
  const blokken = md.split(/\n\s*\n/).map((x) => x.trim()).filter(Boolean);
  for (let i = 0; i < blokken.length; i++) {
    const b = blokken[i];
    // Een beeld op een eigen regel; een cursieve regel eronder is het onderschrift.
    const img = b.match(/^!\[([^\]]*)\]\((https?:\/\/[^)\s]+)\)$/);
    if (img) {
      const onder = /^\*[^*]+\*$/.test(blokken[i + 1] || '') ? blokken[++i].slice(1, -1) : '';
      uit.push(`<figure class="plaat"><img src="${img[2].replace(SITE, '')}" alt="${esc(img[1])}" loading="lazy">${onder ? `<figcaption>${inline(onder)}</figcaption>` : ''}</figure>`);
      continue;
    }
    if (b.startsWith('## ')) { uit.push(`<h2>${inline(b.slice(3))}</h2>`); continue; }
    if (/^\d+\.\s/.test(b)) { uit.push('<ol>' + b.split('\n').map((r) => `<li>${inline(r.replace(/^\d+\.\s+/, ''))}</li>`).join('') + '</ol>'); continue; }
    if (/^[-*]\s/.test(b)) { uit.push('<ul>' + b.split('\n').map((r) => `<li>${inline(r.replace(/^[-*]\s+/, ''))}</li>`).join('') + '</ul>'); continue; }
    if (/^>\s?/.test(b)) { uit.push(`<blockquote><p>${inline(b.replace(/^>\s?/gm, ''))}</p></blockquote>`); continue; }
    if (b === 'Arko') { uit.push('<p class="naam">Arko</p>'); continue; }
    uit.push(`<p>${inline(b).replace(/\n/g, '<br>')}</p>`);
  }
  return uit;
}
// Aanmeldformulier halverwege het essay (wens Arko 27 dec 2026, naar Justin Welsh). Zoekt de alineagrens het dichtst bij het midden;
// nooit direct na een kop, een inleidende zin met dubbele punt of een vette kernzin, en nooit vlak voor een lijst of citaat.
function metFormulier(blokken, form) {
  const lengte = (b) => b.replace(/<[^>]+>/g, '').length;
  const totaal = blokken.reduce((n, b) => n + lengte(b), 0);
  let som = 0, beste = -1, afstand = Infinity;
  blokken.forEach((b, i) => {
    som += lengte(b);
    const tekst = b.replace(/<[^>]+>/g, '').trim(), volgt = blokken[i + 1] || '';
    if (!b.startsWith('<p>') || !volgt.startsWith('<p>') || tekst.endsWith(':') || /^<p><strong>.*<\/strong><\/p>$/s.test(b)) return;
    // Begint de volgende alinea met een verwijswoord, dan liever een plek verderop.
    const verwijst = /^<p>(Daar|Dat|Datzelfde|Dit|Die|Deze|Maar|En|Toch|Daarom|Dus|Het korte|Het lange|Het rot)\b/.test(volgt) ? 0.08 : 0;
    const d = Math.abs(som / totaal - 0.45) + verwijst;
    if (d < afstand) { afstand = d; beste = i; }
  });
  if (beste < 1) return blokken.join('\n ');
  return [...blokken.slice(0, beste + 1), form, ...blokken.slice(beste + 1)].join('\n ');
}
const leestijd = (md) => Math.max(1, Math.round(md.split(/\s+/).length / 220));

const META = JSON.parse(readFileSync(join(ROOT, '_bron', 'essays.json'), 'utf8'));
const edities = readdirSync(BRON).filter((f) => f.endsWith('.md'))
  .map((f) => leesEditie(f, readFileSync(join(BRON, f), 'utf8')))
  .filter((e) => (e.offline || '').toLowerCase() !== 'ja')
  .sort((a, b) => b.datum.localeCompare(a.datum) || b.nummer - a.nummer);
// [titel, datum, dek, onderwerp, slug, titel EN, dek EN]
const ESSAYS = edities.map((e) => {
  const m = META[e.slug] || {};
  return [e.titel, e.datum, m.dek || e.beschrijving || e.ondertitel || '', m.onderwerp || '', e.slug, m.en_titel || e.titel, m.en_dek || ''];
});

// ---------- artikelen inlezen (blok "Artikelen" op Resources, adres /resources/<bestandsnaam>/) ----------
// Kopblok: titel, zoek_titel en omschrijving (Google), label, kaart (zin op Resources), volgorde, datum, nagekeken, essays (slugs die naar dit artikel linken).
// Tekst: gewone markdown, plus "~ " voor kleine letters, [[knop:naam]] voor een knop en [[kaart:naam]] voor een kaart met beeld om de alinea erboven.
// "## Veelgestelde vragen" (vette vraag, antwoord eronder) wordt uitklapbaar en gaat als FAQ naar Google; "## Bronnen" wordt uitklapbaar.
// Bedragen gelden per jaar: loop ze elk jaar op 1 januari na en pas dan 'nagekeken' aan.
const ARTMAP = join(ROOT, '_bron', 'artikelen');
const ARTIKELEN = (existsSync(ARTMAP) ? readdirSync(ARTMAP) : []).filter((f) => f.endsWith('.md'))
  .map((f) => leesEditie(f, readFileSync(join(ARTMAP, f), 'utf8')))
  .map((a) => ({ ...a, pad: `/resources/${a.slug}/`, essays: (a.essays || '').split(',').map((s) => s.trim()).filter(Boolean) }))
  .sort((a, b) => a.volgorde - b.volgorde);
for (const a of ARTIKELEN) for (const s of a.essays) if (!edities.some((e) => e.slug === s)) console.warn(`Let op, artikel ${a.slug}: essay ${s} bestaat niet.`);

const S = maak({ ESSAYS, ARTIKELEN });
const { P } = S;
// Onderwerp van een essay (essays.json) naar het adresdeel van de filter, bv. Genoeg -> genoeg.
const ONDERWERP_ID = (o) => (S.ONDERWERP[o] ? S.ONDERWERP[o].id : '');
const zonderOnderwerp = ESSAYS.filter((e) => !ONDERWERP_ID(e[3])).map((e) => e[4]);

// ---------- adressen ----------
const PAD = {
  home: '/', over: '/over/', essays: '/essays/', resources: '/resources/', levensplanning: '/levensplanning/', 'levensplan-voorbeeld': '/levensplanning/voorbeeld/',
  cursus: '/cursus/', boek: '/boek/', contact: '/contact/', chat: '/chat/', voorwaarden: '/voorwaarden/', privacy: '/privacy/',
  en: '/en/', 'en-about': '/en/about/', 'en-essays': '/en/essays/', 'en-resources': '/en/resources/',
  'en-life-planning': '/en/life-planning/', 'en-my-book': '/en/my-book/', 'en-contact': '/en/contact/',
  'en-staying': '/en/staying-for-good/', 'en-staying-review': '/en/staying-for-good/before-your-review/',
  'leer-start': 'https://leer.arkohoondert.nl/', 'leer-proef': 'https://leer.arkohoondert.nl/proef',
};
const GEBOUWD = ['home', 'over', 'essays', 'resources', 'levensplanning', 'levensplan-voorbeeld', 'cursus', 'boek', 'contact', 'chat', 'voorwaarden', 'privacy',
  'en', 'en-about', 'en-essays', 'en-resources', 'en-life-planning', 'en-my-book', 'en-contact', 'en-staying', 'en-staying-review'];

function links(html) {
  return html
    .replace(/href="#([a-z][a-z-]*)"/g, (m, k) => (PAD[k] ? `href="${PAD[k]}"` : m))
    .replace(/href="#\$\{[^}]*\}"/g, (m) => m);
}

// ---------- kop van elke pagina ----------
const versie = (bestand) => createHash('sha1').update(readFileSync(join(ROOT, bestand))).digest('hex').slice(0, 8);
const OG = {
  portret: { src: '/arko-hoondert-og-portret.jpg', alt: { nl: 'Portret van Arko Hoondert', en: 'Portrait of Arko Hoondert' } },
};
const PERSOON = {
  '@type': 'Person', '@id': `${SITE}/#arko`, name: 'Arko Hoondert', jobTitle: 'Financieel levensplanner',
  url: `${SITE}/`, image: `${SITE}/arko-hoondert-og-portret.jpg`, sameAs: ['https://www.linkedin.com/in/arkohoondert/'],
};
const PRAKTIJK = {
  '@type': ['ProfessionalService', 'FinancialService'], '@id': `${SITE}/#praktijk`, name: 'Arko Hoondert',
  description: 'Financiële levensplanning: een plan voor de komende tien tot twintig jaar, eerst hoe je wilt leven en daarna wat dat betekent voor je geld. Zonder producten en zonder provisie.',
  url: `${SITE}/`, telephone: '+31651739714', email: 'info@arkohoondert.nl', image: `${SITE}/arko-hoondert-og-portret.jpg`,
  address: { '@type': 'PostalAddress', streetAddress: 'Tweede Helmersstraat 41-2', postalCode: '1054 CC', addressLocality: 'Amsterdam', addressCountry: 'NL' },
  areaServed: [{ '@type': 'Country', name: 'Nederland' }], founder: { '@id': `${SITE}/#arko` },
  priceRange: '€€', vatID: 'NL004086452B40', identifier: 'KvK 85352012', availableLanguage: ['nl', 'en'],
};

function kopHtml({ lang, titel, beschrijving, deelTitel = titel, deelTekst = beschrijving, pad, og = OG.portret, alt = null, jsonld = [], robots = null, ogType = 'website' }) {
  const canon = SITE + pad;
  const ogSrc = og.src.startsWith('http') ? og.src : SITE + og.src;
  const ogAlt = typeof og.alt === 'string' ? og.alt : og.alt[lang];
  const hreflang = alt ? `
<link rel="alternate" hreflang="${lang}" href="${canon}">
<link rel="alternate" hreflang="${lang === 'nl' ? 'en' : 'nl'}" href="${SITE + alt}">
<link rel="alternate" hreflang="x-default" href="${lang === 'nl' ? canon : SITE + alt}">` : '';
  const ld = jsonld.length ? `\n<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': jsonld })}</script>` : '';
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(titel)}</title>
<meta name="description" content="${esc(beschrijving)}">${robots ? `\n<meta name="robots" content="${robots}">` : ''}
<link rel="canonical" href="${canon}">${hreflang}
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/favicon-96.png" type="image/png" sizes="96x96">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta name="theme-color" content="#f6f2ea">
<meta name="author" content="Arko Hoondert">
<meta property="og:type" content="${ogType}">
<meta property="og:site_name" content="Arko Hoondert">
<meta property="og:locale" content="${lang === 'nl' ? 'nl_NL' : 'en_GB'}">
<meta property="og:url" content="${canon}">
<meta property="og:title" content="${esc(deelTitel)}">
<meta property="og:description" content="${esc(deelTekst)}">
<meta property="og:image" content="${ogSrc}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(ogAlt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${ogSrc}">
<link rel="preload" href="/fonts/spectral-400.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/stijl.css?v=${versie('stijl.css')}">
<script>document.documentElement.className='js'</script>
<script src="/site.js?v=${versie('site.js')}" defer></script>${ld}
</head>
<body>
<a class="sr" href="#inhoud">${lang === 'nl' ? 'Naar de inhoud' : 'Skip to content'}</a>
`;
}
// Bezoekmeting van Cloudflare. ?meting=uit zet haar uit in deze browser (eigen bezoek), ?meting=aan weer aan.
const BEACON = `<script>(function(){try{var m=new URLSearchParams(location.search).get('meting');if(m==='uit'){localStorage.setItem('meting','uit');alert('Je bezoek telt in deze browser niet meer mee.')}if(m==='aan'){localStorage.removeItem('meting');alert('Je bezoek telt in deze browser weer mee.')}if(localStorage.getItem('meting')==='uit')return}catch(e){}var s=document.createElement('script');s.defer=true;s.src='https://static.cloudflareinsights.com/beacon.min.js';s.setAttribute('data-cf-beacon','{"token": "ac8f6780d19e4f298a1befed05f4281c"}');document.head.appendChild(s)})()</script>`;
const staart = () => `${BEACON}\n</body>\n</html>\n`;

// Romp zoals in het voorbeeld: menu, inhoud, voet. 'kaal' = alleen naam bovenaan en een korte voet.
function romp(lang, inhoud, { cur, kaal = false, bare = false }) {
  if (bare) return inhoud.replace('<main class="thuis">', '<main class="thuis" id="inhoud">');
  return (kaal ? S.kaal(lang) : S.kop(lang, cur)) + `<main id="inhoud">${inhoud}</main>` + S.voet(lang, kaal);
}

// ---------- vaste pagina's ----------
const INFO = {
  home: ['Arko Hoondert · Financieel levensplanner', 'Ik help mensen grote levenskeuzes te maken die standhouden, ook financieel. Financieel levensplanner in Amsterdam, Zeeland en online.'],
  over: ['Over Arko Hoondert, financieel levensplanner', 'Rugbyinternational, fondsenwerver en financieel levensplanner. Het verhaal achter Keuzes die standhouden.'],
  essays: ['Essays over geld en grote levenskeuzes · Arko Hoondert', 'Elke zaterdag één essay over eerder stoppen, genoeg hebben, je kinderen helpen en nalaten. Uit de praktijk van een financieel levensplanner.'],
  resources: ['Gratis werkbladen over geld en leven · Arko Hoondert', 'Gratis hulpmiddelen over stoppen met werken, nalaten en geven, plus de oefening Weet jij wat je wil? en een online cursus.'],
  levensplanning: ['Financiële levensplanning: wat het is en wat het kost · Arko Hoondert', 'Financieel planner zonder producten en zonder provisie. Eerst hoe je wilt leven, dan wat dat betekent voor je geld. Vaste prijs vooraf.'],
  'levensplan-voorbeeld': ['Voorbeeld financieel levensplan: Ingrid en Paul · Arko Hoondert', 'Hoe ziet een financieel levensplan eruit? Bekijk het verzonnen voorbeeld van Ingrid en Paul: minder werken, hun dochter helpen, en of dat standhoudt in drie levens.'],
  cursus: ['Jouw Financieel Levensplan, online cursus · Arko Hoondert', 'Maak je eigen levensplan in je eigen tempo: vijftien workshops op video en een werkboek dat meerekent. Alleen of samen.'],
  boek: ['Keuzes die standhouden, het boek · Arko Hoondert', 'Ik schrijf het boek Keuzes die standhouden in het openbaar. Elke zaterdag een essay in mijn nieuwsbrief. Het boek verschijnt in 2027.'],
  chat: ['Kennismaken met Arko Hoondert', 'Veertig minuten kennismaken via Google Meet. Kies zelf een moment in mijn agenda.'],
  contact: ['Contact en gratis kennismaking · Arko Hoondert', 'Plan een gratis kennismaking van twintig minuten, bel of mail Arko Hoondert, financieel levensplanner in Amsterdam.'],
  voorwaarden: ['Algemene voorwaarden · Arko Hoondert', 'De algemene voorwaarden van Arko Hoondert, financieel levensplanner.'],
  privacy: ['Privacyverklaring · Arko Hoondert', 'Hoe Arko Hoondert omgaat met je persoonsgegevens: welke gegevens, waarvoor, hoe lang en met wie.'],
  en: ['Arko Hoondert · Financial life planner in the Netherlands', 'I help people make big life decisions that last, and that work financially too. Financial life planning in English, in Amsterdam and online.'],
  'en-about': ['About Arko Hoondert', 'Former rugby international, fundraiser and financial life planner in the Netherlands.'],
  'en-essays': ['Essays on money and big life choices · Arko Hoondert', 'One essay every Saturday on making choices that last. Written in Dutch, readable in English through Google Translate.'],
  'en-resources': ['Free guide for expats in the Netherlands · Arko Hoondert', 'A free guide for internationals who came to the Netherlands for a few years and are now here to stay.'],
  'en-life-planning': ['Financial planning in the Netherlands, in English · Arko Hoondert', 'A life plan for the next ten to twenty years, made with you. Fixed price agreed in advance, no commission, everything in English.'],
  'en-my-book': ['Choices that last, the book · Arko Hoondert', 'I am writing my book Keuzes die standhouden (Choices that last) in public. One essay every Saturday. The book comes out in 2027, in Dutch.'],
  'en-staying': ['Pension and financial planning for expats in the Netherlands', 'Staying in the Netherlands for good? A second look at your pension, marriage, will and home. A review for €1,250 or a full plan from €4,500, including VAT.'],
  'en-staying-review': ['Before your review · Staying for good · Arko Hoondert', 'How to prepare for your Staying for good review: the questionnaire, when to send it and which papers to have at hand.'],
  'en-contact': ['Contact and free first call · Arko Hoondert', 'Book a free twenty-minute introductory call, or phone or email Arko Hoondert, financial life planner in Amsterdam.'],
};
const OG_BOEK = { nl: { src: '/img/og/boek-nl.jpg', alt: 'Het boek Keuzes die standhouden van Arko Hoondert op een houten tafel' }, en: { src: '/img/og/boek-en.jpg', alt: 'The book Keuzes die standhouden by Arko Hoondert on a wooden table' } };
const OG_CURSUS = { src: '/img/og/jouw-financieel-levensplan.jpg', alt: 'Het werkboek Jouw Financieel Levensplan op een houten tafel' };

function faqHtml(lijst) { return lijst.map(([v, a]) => `<details><summary>${v}</summary><div>${a}</div></details>`).join(''); }
const strip = (h) => h.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
function faqLd(lijst) {
  return { '@type': 'FAQPage', mainEntity: lijst.map(([v, a]) => ({ '@type': 'Question', name: strip(v), acceptedAnswer: { '@type': 'Answer', text: strip(a) } })) };
}

// Essaylijst: alle essays staan in de html, site.js filtert en verdeelt over pagina's.
function essayLijst(lang) {
  const en = lang === 'en';
  return ESSAYS.map(([t, d, o, r, slug, te, oe]) => {
    const link = en ? `<a href="${S.GT(slug)}" target="_blank" rel="noopener">${esc(te)}</a>` : `<a href="/essays/${slug}/">${esc(t)}</a>`;
    const zoek = (en ? `${te} ${oe}` : `${t} ${o}`).toLowerCase();
    return `<li data-o="${ONDERWERP_ID(r)}" data-z="${esc(zoek)}"><h3>${link}</h3><time datetime="${d}">${en ? datumEN(d) : datumNL(d)}</time><p>${esc(en ? oe : o)}</p></li>`;
  }).join('\n');
}

const BRONNEN = []; // voor de sitemap: [pad, alt]
const CONCEPT = []; // pagina's waarvan het Kit-formulier nog niet bestaat
function bouwVast(k) {
  const p = P[k];
  const lang = p.lang;
  let h = p.h;
  if (k === 'levensplanning' || k === 'en-life-planning') h = h.replace('<div id="faq"></div>', `<div id="faq">${faqHtml(lang === 'en' ? S.FAQ_EN : S.FAQ)}</div>`);
  if (k === 'essays' || k === 'en-essays') h = h.replace('<ul class="lijst" id="lijst" data-lang="' + lang + '"></ul>', `<ul class="lijst" id="lijst" data-lang="${lang}">\n${essayLijst(lang)}\n</ul>`);
  const pad = PAD[k];
  // hreflang alleen voor echte paren: /cursus/ heeft geen Engelse versie, de taalknop gaat daar naar /en/resources/
  const paar = lang === 'nl' ? S.PAAR[k] : S.TERUG[k];
  const alt = paar && (lang === 'nl' ? S.TERUG : S.PAAR)[paar] === k ? PAD[paar] : null;
  const [titel, beschrijving] = INFO[k];
  const jsonld = [];
  if (k === 'home' || k === 'en') jsonld.push({ '@type': 'WebSite', '@id': `${SITE}/#site`, url: `${SITE}/`, name: 'Arko Hoondert', inLanguage: ['nl', 'en'] }, PERSOON, PRAKTIJK);
  if (k === 'over' || k === 'en-about') jsonld.push({ '@type': 'ProfilePage', url: SITE + pad, mainEntity: PERSOON });
  if (k === 'levensplanning') jsonld.push(PRAKTIJK, faqLd(S.FAQ));
  if (k === 'en-life-planning') jsonld.push(PRAKTIJK, faqLd(S.FAQ_EN));
  if (k === 'contact' || k === 'en-contact') jsonld.push(PRAKTIJK);
  const og = k === 'boek' ? OG_BOEK.nl : k === 'en-my-book' ? OG_BOEK.en : k === 'cursus' ? OG_CURSUS : OG.portret;
  const html = kopHtml({ lang, titel, beschrijving, pad, alt, og, jsonld, robots: p.robots || null }) + links(romp(lang, h, { cur: p.hoort || k, kaal: p.kaal, bare: p.bare })) + staart();
  schrijf(pad + 'index.html', html);
  if (!p.robots) BRONNEN.push([pad, alt]);
}

// ---------- essaypagina's ----------
function onderwerpLink(slug) {
  const o = (META[slug] || {}).onderwerp; const id = ONDERWERP_ID(o);
  return id ? ` · <a href="/essays/?onderwerp=${id}">${esc(o)}</a>` : '';
}
// Een artikel dat dit essay noemt in zijn kopblok, krijgt hier een link terug.
const leesOok = (slug) => ARTIKELEN.filter((a) => a.essays.includes(slug)).map((a) => `<p class="ui" style="margin-top:28px">Met de regels en bedragen erbij: <a href="${a.pad}">${esc(a.titel)}</a></p>\n `).join('');
function essayPagina(e, i) {
  const vorige = edities[i + 1], volgende = edities[i - 1];
  const dek = (META[e.slug] && META[e.slug].dek) || e.ondertitel || e.beschrijving || '';
  const pad = `/essays/${e.slug}/`;
  // Eigen deelafbeelding (1200 x 630) als img/og/essays/<slug>.jpg bestaat, anders het portret.
  const eigenOg = `/img/og/essays/${e.slug}.jpg`;
  const og = existsSync(join(ROOT, eigenOg)) ? { src: eigenOg, alt: `Envelop op een houten tafel met de titel ${e.titel.replace(/\.$/, '')}` } : OG.portret;
  const inhoud = `
<article class="sec"><div class="kol">
 <a class="terug" href="/essays/">← Alle essays</a>
 <div class="c stapel" style="margin-top:40px"><h1>${esc(e.titel)}</h1>${dek ? `<p class="dek">${esc(dek)}</p>` : ''}<p class="meta">#${e.nummer} · <time datetime="${e.datum}">${datumNL(e.datum)}</time> · ${leestijd(e.body)} minuten lezen${onderwerpLink(e.slug)}</p></div>
 <hr class="kort">
 <div class="essay">
 ${metFormulier(markdownNaarHtml(e.body), S.tussenform)}
 </div>
 <p class="klein" style="margin-top:28px">Algemene informatie, geen persoonlijk advies. Regels en bedragen kunnen sindsdien zijn veranderd.</p>
 <div class="blok stapel" style="margin-top:44px"><p class="lab">Keuzes die standhouden</p><h2 style="font-size:28px">Krijg elke zaterdag het volgende essay.</h2><p>Eén keuze, één inzicht en één stap. Om te lezen met je koffie erbij.</p>${S.mail('m-essay', 'Aanmelden')}${S.vrij('nl')}</div>
 ${leesOok(e.slug)}<p class="ui" style="margin-top:28px">Liever samen kijken naar jouw situatie? <a href="/levensplanning/">Bekijk levensplanning</a>.</p>
 <nav class="buren" aria-label="Meer essays">${vorige ? `<a href="/essays/${vorige.slug}/">← ${esc(vorige.titel)}</a>` : '<span></span>'}${volgende ? `<a href="/essays/${volgende.slug}/">${esc(volgende.titel)} →</a>` : '<span></span>'}</nav>
</div></article>`;
  const jsonld = [{
    '@type': 'Article', headline: e.titel, description: dek, datePublished: e.datum, inLanguage: 'nl',
    author: PERSOON, publisher: { '@id': `${SITE}/#arko` }, mainEntityOfPage: SITE + pad, image: SITE + og.src,
  }];
  // Titel en omschrijving voor Google staan in essays.json (zoek_titel, zoek_tekst); de kop op de pagina en de titel bij delen blijven die van het essay.
  const { zoek_titel, zoek_tekst } = META[e.slug] || {};
  const zoekTitel = zoek_titel || e.titel.replace(/\.$/, '');
  const metNaam = `${zoekTitel} · Arko Hoondert`;
  const html = kopHtml({ lang: 'nl', titel: zoek_titel && metNaam.length > 65 ? zoekTitel : metNaam, beschrijving: zoek_tekst || dek || e.beschrijving, deelTitel: `${e.titel.replace(/\.$/, '')} · Arko Hoondert`, deelTekst: dek || e.beschrijving, pad, og, jsonld, ogType: 'article' })
    + romp('nl', inhoud, { cur: 'essays' }) + staart();
  schrijf(pad + 'index.html', html);
  BRONNEN.push([pad, null]);
}

// ---------- artikelpagina's ----------
const ARTKNOP = {
  stoppen: { tekst: 'Bekijk de gratis e-mailcursus', href: '/resources/wanneer-kan-ik-stoppen/', img: 'r-wanneer-kan-ik-stoppen.webp' },
  overzicht: { tekst: 'Bekijk het invuloverzicht', href: '/resources/als-ik-er-niet-meer-ben/', img: 'r-als-ik-er-niet-meer-ben.webp' },
  leidraad: { tekst: 'Bekijk de gespreksleidraad', href: '/resources/je-kind-helpen/', img: 'r-je-kind-helpen.webp' },
  kennismaking: { tekst: 'Plan een gratis kennismaking', href: S.BOOK },
};
const artKnop = (naam) => { const k = ARTKNOP[naam]; if (!k) throw new Error(`Onbekende knop: ${naam}`); return `<p><a class="knop" href="${k.href}">${k.tekst}</a></p>`; };
const ankertje = (s) => s.toLowerCase().normalize('NFD').replace(/[^a-z0-9 ]/g, '').trim().replace(/ +/g, '-');
function artTabel(b) {
  const rij = (r) => r.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
  const [kopRij, , ...rest] = b.split('\n');
  const kop = rij(kopRij), rijen = rest.map(rij);
  // Twee kolommen of alleen korte bedragen: dan past de tabel naast elkaar op een telefoon. Anders komen de cellen daar onder elkaar, met de kolomnaam ervoor.
  const getallen = kop.length === 2 || rijen.every((r) => r.slice(1).every((c) => c.length < 13));
  return `<div class="arttabel${getallen ? ' getallen' : ''}${kop.length > 4 ? ' smal' : ''}"><table><thead><tr>${kop.map((c) => (c ? `<th scope="col">${inline(c)}</th>` : '<td></td>')).join('')}</tr></thead><tbody>${rijen.map((r) => `<tr>${r.map((c, i) => (i ? `<td data-l="${esc(kop[i])}">${inline(c)}</td>` : `<th scope="row">${inline(c)}</th>`)).join('')}</tr>`).join('')}</tbody></table></div>`;
}
function artikelHtml(md) {
  const uit = [], faq = [];
  let modus = '', bronnen = null;
  for (const b of md.split(/\n\s*\n/).map((x) => x.trim()).filter(Boolean)) {
    if (b.startsWith('## ')) {
      const kop = b.slice(3);
      if (modus === 'faq') uit.push('{{FAQ}}');
      modus = kop === 'Veelgestelde vragen' ? 'faq' : kop === 'Bronnen' ? 'bronnen' : '';
      if (modus === 'bronnen') bronnen = []; else uit.push(`<h2 id="${ankertje(kop)}">${inline(kop)}</h2>`);
      continue;
    }
    const blok = b.startsWith('### ') ? `<h3>${inline(b.slice(4))}</h3>`
      : b.startsWith('~ ') ? `<p class="klein">${inline(b.slice(2))}</p>`
      : b.startsWith('|') ? artTabel(b) : null;
    const [, soort, naam] = b.match(/^\[\[(knop|kaart):([a-z]+)\]\]$/) || [];
    if (modus === 'faq') { const [v, ...a] = b.split('\n'); faq.push([inline(v.replace(/^\*\*|\*\*$/g, '')), `<p>${inline(a.join(' '))}</p>`]); continue; }
    if (modus === 'bronnen') { bronnen.push(blok || markdownNaarHtml(b).join('')); continue; }
    if (soort === 'knop') { uit.push(artKnop(naam)); continue; }
    if (soort === 'kaart') { const k = ARTKNOP[naam]; uit.push(`<div class="blok artkaart"><img src="/img/${k.img}" alt="" width="600" height="800" loading="lazy"><div>${uit.pop()}${artKnop(naam)}</div></div>`); continue; }
    uit.push(blok || markdownNaarHtml(b).join(''));
  }
  const html = uit.join('\n ').replace('{{FAQ}}', `<div class="vragen">${faqHtml(faq)}</div>`)
    + (bronnen ? `\n <details class="bronnen"><summary>Bronnen</summary><div>${bronnen.join('\n ')}</div></details>` : '');
  return { html: html.replace(/€ (?=\d)/g, '€&nbsp;'), faq };
}
function artikelPagina(a) {
  const { html: tekst, faq } = artikelHtml(a.body);
  const inhoud = `
<article class="sec"><div class="kol">
 <a class="terug" href="/resources/">← Resources</a>
 <div class="stapel artkop"><p class="lab">${esc(a.label)}</p><h1>${esc(a.titel)}</h1>
 <p class="artwie"><img src="/img/vierkant.webp" alt="" width="44" height="44"><span>Door <a href="/over/">Arko Hoondert</a>, financieel levensplanner<br>Nagekeken op <time datetime="${a.nagekeken}">${datumNL(a.nagekeken)}</time> · <span class="heel">${leestijd(a.body.split('## Bronnen')[0])} minuten lezen</span></span></p></div>
 <div class="essay art">
 ${tekst}
 </div>
</div></article>`;
  const jsonld = [{
    '@type': 'Article', headline: a.titel, description: a.omschrijving, datePublished: a.datum, dateModified: a.nagekeken > a.datum ? a.nagekeken : a.datum, inLanguage: 'nl',
    author: PERSOON, publisher: { '@id': `${SITE}/#arko` }, mainEntityOfPage: SITE + a.pad, image: SITE + OG.portret.src,
  }, { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Resources', item: `${SITE}/resources/` }, { '@type': 'ListItem', position: 2, name: a.titel, item: SITE + a.pad }] }];
  if (faq.length) jsonld.push(faqLd(faq));
  // Google kapt lange titels af: dan zonder naam, net als bij de essays.
  const titel = a.zoek_titel.length > 65 ? a.zoek_titel.replace(/ · Arko Hoondert$/, '') : a.zoek_titel;
  schrijf(a.pad + 'index.html', kopHtml({ lang: 'nl', titel, beschrijving: a.omschrijving, deelTitel: `${a.titel} · Arko Hoondert`, pad: a.pad, jsonld, ogType: 'article' })
    + romp('nl', inhoud, { cur: 'resources' }) + staart());
  BRONNEN.push([a.pad, null]);
}

// ---------- downloadpagina's ----------
function downloadPagina(d) {
  const nl = d.lang === 'nl';
  // Het vakje is vrijwillig en leeg. Aangevinkt stuurt het de tag toestemming:nieuwsbrief-arko mee naar Kit.
  const vink = `<label class="vink"><input type="checkbox" name="tags[]" value="${TAG.nieuwsbrief}"><span>${d.toestemming}</span></label>`;
  // Zonder Kit-formulier (form: 0) staat het formulier uit en is de pagina een concept: noindex en niet in de sitemap.
  const uit = !d.form;
  if (uit) CONCEPT.push(d.pad);
  const boven = d.boven ? `<p class="dlboven">${d.boven}</p>` : '';
  // Met d.keuze staan er twee knoppen in plaats van het vakje; alleen de eerste stuurt de toestemmingstag mee (naam en waarde van een knop gaan alleen mee als erop is geklikt).
  const knoppen = d.keuze && `<div class="dlkeuze"><button class="knop" type="submit" name="tags[]" value="${TAG.nieuwsbrief}"${uit ? ' disabled' : ''}>${d.keuze.beide}</button><button class="knop rand" type="submit"${uit ? ' disabled' : ''}>${d.keuze.alleen}</button></div>`;
  const form = (id) => `${boven}<form class="mail dl" ${uit ? 'data-concept' : `action="https://app.kit.com/forms/${d.form}/subscriptions" method="post"`}><label class="verborgen" for="${id}">${nl ? 'E-mailadres' : 'Email address'}</label><div class="veld"><input id="${id}" name="email_address" type="email" required placeholder="${nl ? 'E-mailadres' : 'Email address'}" autocomplete="email">${d.keuze ? '' : `<button class="knop" type="submit"${uit ? ' disabled' : ''}>${d.knop}</button>`}</div>${d.keuze ? knoppen : vink}</form>${uit ? '<p class="klein conceptregel">Concept: dit formulier staat nog niet aan.</p>' : ''}`;
  const lezers = d.lezers === false ? '' : `\n <p class="lijnen">${nl ? 'Lees mee met ruim 700 anderen' : 'Join 700+ readers'}</p>`;
  const extra = (d.extra || []).map(([k, t]) => `<div class="dlextra"><h3>${k}</h3><p>${t}</p></div>`).join('\n  ');
  const inhoud = `
<section class="sec dlsec"><div class="breed c stapel-l">
 <span class="pil">${d.pil}</span>
 <h1 class="dlkop">${d.kop}</h1>
 <p class="intro dlintro">${d.intro}</p>${lezers}
 <div class="dlform">${form('m-dl')}<p class="klein">${d.klein}</p></div>
</div></section>
<section class="sec dlsec"><div class="breed dlgrid lijn">
 <div class="dlkaart"><img class="dlimg" src="/img/${d.img}" alt="${esc(d.imgAlt)}" width="600" height="800"></div>
 <div class="stapel-l">
  <h2>${d.inhoudKop || (nl ? 'Wat erin staat' : 'What is inside')}</h2>
  <ol class="inhoud">${d.inhoud.map((x) => `<li><span>${x}</span></li>`).join('')}</ol>
  ${extra}
  ${d.noot ? `<p class="klein">${d.noot}</p>` : ''}
 </div>
</div></section>
<section class="sec dlsec"><div class="breed lijn"><div class="dlbio">
 <img class="foto" src="/img/vierkant.webp" alt="Arko Hoondert" width="88" height="88" loading="lazy">
 <p>${d.bio}</p>
 <img class="sig" src="/img/handtekening-polder.svg" alt="${nl ? 'Handtekening van Arko Hoondert' : 'Arko Hoondert’s signature'}" width="230" height="72" loading="lazy">
</div></div></section>
<section class="sec dlsec"><div class="breed c stapel-l lijn">
 <h2>${d.slotkop}</h2>
 <div class="dlform">${form('m-dl2')}${d.keuze ? `<p class="klein">${d.klein}</p>` : ''}</div>
</div></section>`;
  const html = kopHtml({ lang: d.lang, titel: d.titel, beschrijving: d.beschrijving, pad: d.pad, og: { src: `/img/og/${d.og}`, alt: d.imgAlt }, robots: uit ? 'noindex, nofollow' : geparkeerd(d) ? 'noindex, follow' : null })
    + romp(d.lang, inhoud, { kaal: true }) + staart();
  schrijf(d.pad + 'index.html', html);
  if (!uit && !geparkeerd(d)) BRONNEN.push([d.pad, null]);
}

// ---------- nieuwsbriefpagina (/nieuwsbrief/): één doel, aanmelden; drie vaste essays als voorproef ----------
function nieuwsbriefPagina() {
  const pad = '/nieuwsbrief/';
  const form = (id) => `<form class="mail" action="https://app.kit.com/forms/${KIT.nieuws}/subscriptions" method="post"><label class="verborgen" for="${id}">E-mailadres</label><input id="${id}" name="email_address" type="email" required placeholder="E-mailadres" autocomplete="email"><button class="knop" type="submit">Meld me aan</button></form>`;
  // Vaste keuze van Arko (slugs); ontbreekt er één, dan vult de nieuwste aan.
  const BEGIN = ['minder-ballen', 'de-drie-levens', 'aangeboden'];
  const gekozen = BEGIN.map((slug) => ESSAYS.find((e) => e[4] === slug)).filter(Boolean);
  for (const e of ESSAYS) { if (gekozen.length >= 3) break; if (!gekozen.includes(e)) gekozen.push(e); }
  const kaarten = gekozen.slice(0, 3).map(([t, d, o, , slug]) => `<li><a class="nbkaart" href="/essays/${slug}/"><time datetime="${d}">${datumNL(d)}</time><h3>${esc(t)}</h3><p>${esc(o)}</p><span class="ga">Lees het essay →</span></a></li>`).join('\n  ');
  const inhoud = `
<section class="sec dlsec"><div class="breed c stapel-l">
 <span class="pil">Welkom bij Keuzes die standhouden</span>
 <h1 class="dlkop nbkop">Een wekelijks essay over grote keuzes die standhouden.</h1>
 <p class="intro dlintro nbsub">Over werk, geld en de mensen om wie het gaat.</p>
 <p class="lijnen">Lees mee met ruim 700 anderen</p>
 <div class="dlform">${form('m-nb')}</div>
</div></section>
<section class="sec dlsec"><div class="breed lijn">
 <h2 class="c">Begin met deze drie.</h2>
 <ul class="nbkaarten">
  ${kaarten}
 </ul>
</div></section>
<section class="sec dlsec"><div class="breed lijn"><div class="dlbio">
 <img class="foto" src="/img/vierkant.webp" alt="Arko Hoondert" width="88" height="88" loading="lazy">
 <p>Hoi, ik ben Arko. In 2021 gaf ik mijn droombaan op om opnieuw te beginnen, als financieel levensplanner. In Keuzes die standhouden deel ik elke zaterdag één verhaal over een grote keuze, met één vraag om die week zelf mee verder te gaan. Eén essay, elke zaterdag, in vijf minuten gelezen.</p>
 <img class="sig" src="/img/handtekening-polder.svg" alt="Handtekening van Arko Hoondert" width="230" height="72" loading="lazy">
</div></div></section>
<section class="sec dlsec"><div class="breed c stapel-l lijn">
 <h2>Tot zaterdag.</h2>
 <p class="lijnen">Lees mee met ruim 700 anderen</p>
 <div class="dlform">${form('m-nb2')}<p class="klein">Eén essay, elke zaterdag. Gratis. Afmelden kan onder elke mail, met één klik.</p></div>
</div></section>`;
  const html = kopHtml({ lang: 'nl', titel: 'Keuzes die standhouden, de wekelijkse nieuwsbrief · Arko Hoondert',
    beschrijving: 'Elke zaterdag één essay over grote levenskeuzes die standhouden, ook financieel. Gratis, in vijf minuten gelezen.', pad })
    + romp('nl', inhoud, { kaal: true }) + staart();
  schrijf(pad + 'index.html', html);
  BRONNEN.push([pad, null]);
}

// ---------- losse pagina's (bevestigen, bedankt, downloads na bevestiging) ----------
function lossePagina(l) {
  const html = kopHtml({ lang: l.lang, titel: l.titel, beschrijving: l.beschrijving || l.titel, pad: l.pad, robots: 'noindex, follow' })
    + romp(l.lang, `<section class="sec"><div class="${l.breed ? 'breed' : 'kol stapel-l'}">${l.h}</div></section>`, { kaal: true }) + staart();
  schrijf(l.pad + 'index.html', html);
}

// ---------- doorverwijzingen ----------
// Geen noindex: dan volgt Google de doorverwijzing en gaat de plek van het oude adres mee naar de nieuwe pagina.
// Alleen /laatste/ krijgt het wel, want dat adres wijst elke week naar een ander essay.
function doorverwijzing(van, naar, { noindex = false } = {}) {
  const doel = naar.startsWith('http') ? naar : SITE + naar;
  schrijf(van + (van.endsWith('/') ? 'index.html' : ''), `<!doctype html>
<html lang="nl">
<head>
<meta charset="utf-8">
<title>Deze pagina is verhuisd</title>
${noindex ? '<meta name="robots" content="noindex">\n' : ''}<link rel="canonical" href="${doel.split('#')[0]}">
<meta http-equiv="refresh" content="0; url=${naar}">
<script>(function(){var n=${JSON.stringify(naar)},i=n.indexOf('#');location.replace((i<0?n:n.slice(0,i))+location.search+(location.hash||(i<0?'':n.slice(i))))})()</script>
</head>
<body><p>Deze pagina is verhuisd naar <a href="${naar}">${doel}</a>.</p></body>
</html>
`);
}

// ---------- bouwen ----------
function bouw() {
  // oude mappen die niet meer bestaan als pagina, opruimen (de doorverwijzing komt ervoor in de plaats)
  for (const [van] of DOOR) {
    if (!van.endsWith('/')) continue;
    const map = join(ROOT, van);
    if (existsSync(map)) for (const f of readdirSync(map)) if (f === 'index.html') rmSync(join(map, f));
  }
  writeFileSync(join(ROOT, 'stijl.css'), readFileSync(join(ROOT, '_bron', 'stijl.css'), 'utf8'));
  // {{WELKOM_DIRECT}} en {{KIT_NIEUWS}}: of de site het nieuwsbriefformulier zelf verstuurt en doorgaat naar /welkom/ (zie WELKOM in _bron/paginas.mjs)
  writeFileSync(join(ROOT, 'site.js'), readFileSync(join(ROOT, '_bron', 'site.js'), 'utf8')
    .replace('{{WELKOM_DIRECT}}', String(WELKOM.direct === true)).replaceAll('{{KIT_NIEUWS}}', String(KIT.nieuws))
    .replace('{{WACHTLIJST_DIRECT}}', String(WACHTLIJST.direct === true)).replace('{{KIT_WACHTLIJST}}', String(KIT.wachtlijst))
    .replace('{{BOEK_API}}', BOEKEN.api).replace('{{BOOK}}', BOEKEN.link));
  for (const k of GEBOUWD) bouwVast(k);
  edities.forEach(essayPagina);
  ARTIKELEN.forEach(artikelPagina);
  for (const d of DOWNLOADS) downloadPagina(d);
  nieuwsbriefPagina();
  for (const l of LOSSE) lossePagina(l);
  // De 4R-scan: eigen script in de pagina, opmaak en tekst in _bron/4r-scan.html
  // {{KIT_SCAN}} = formulier voor het verslag (0 = bestaat nog niet, de knop staat dan uit), {{KAN}} = downloadpagina's die aan staan.
  const scan = readFileSync(join(ROOT, '_bron', '4r-scan.html'), 'utf8')
    .replaceAll('{{KIT_SCAN}}', String(KIT.scan || 0)).replaceAll('{{TAG_NIEUWSBRIEF}}', String(TAG.nieuwsbrief))
    .replaceAll('{{TAG_POORT}}', JSON.stringify(TAG.poort)).replaceAll('{{TAG_SCAN}}', JSON.stringify(TAG_SCAN)).replaceAll('{{SCAN_OP_MAAT}}', String(SCAN_OP_MAAT === true)).replaceAll('{{KAN}}', JSON.stringify(DOWNLOADS.filter((d) => d.form && !geparkeerd(d)).map((d) => d.pad)));
  if (!KIT.scan) CONCEPT.push('/4r-scan/ (verslag per mail)');
  schrijf('/4r-scan/index.html', kopHtml({ lang: 'nl', titel: 'De 4R-scan: waar begin je, vóór een grote keuze? · Arko Hoondert',
    beschrijving: 'Twaalf stellingen, drie minuten. Je ziet welk van vier dingen bij jou als eerste aandacht vraagt voor een grote keuze, en wat je deze week kunt doen. Je vult geen bedragen in.',
    pad: '/4r-scan/', og: { src: '/img/og/4r-scan.jpg', alt: 'De 4R-scan als doos op een houten tafel' }, robots: GEPARKEERD.includes('scan') ? 'noindex, follow' : null })
    + S.kop('nl', 'resources') + `<main id="inhoud">${scan}</main>` + S.voet('nl') + staart());
  if (!GEPARKEERD.includes('scan')) BRONNEN.push(['/4r-scan/', null]);
  // Weet jij wat je wil?: eigen script in de pagina, tekst en opmaak in _bron/weet-jij-wat-je-wil.html. Antwoorden blijven in de browser;
  // alleen het nieuwsbriefformulier onderaan gaat naar Kit, met de tag {{TAG_WJ}} om aanmeldingen te tellen.
  const wil = readFileSync(join(ROOT, '_bron', 'weet-jij-wat-je-wil.html'), 'utf8')
    .replaceAll('{{KIT_NIEUWS}}', String(KIT.nieuws)).replaceAll('{{TAG_WJ}}', String(TAG.weetJijWatJeWil))
    .replaceAll('{{KIT_ANTWOORDEN}}', String(WELKOM.form)).replaceAll('{{TAG_HALFJAAR}}', String(TAG.herinnering.halfJaar)).replaceAll('{{TAG_JAAR}}', String(TAG.herinnering.jaar));
  schrijf('/weet-jij-wat-je-wil/index.html', kopHtml({ lang: 'nl', titel: 'Weet jij wat je wil? · Arko Hoondert',
    beschrijving: 'Tien vragen die met opzet te ver gaan, drie grote vragen en één blad in je eigen woorden: waar je voor leeft, wat voorgaat en wat je belooft. Gratis, ongeveer een half uur.',
    pad: '/weet-jij-wat-je-wil/', og: { src: '/img/og/weet-jij-wat-je-wil.jpg', alt: 'De oefening Weet jij wat je wil? op een vel papier op een houten tafel' } })
    + S.kop('nl', 'resources') + `<main id="inhoud">${wil}</main>` + S.voet('nl') + staart());
  BRONNEN.push(['/weet-jij-wat-je-wil/', null]);
  for (const [van, naar] of DOOR) doorverwijzing(van, naar);
  // oude edities: /waarvoor-doe-je-het/<slug>/ naar /essays/<slug>/, laatste naar de nieuwste
  for (const e of edities) doorverwijzing(`/waarvoor-doe-je-het/${e.slug}/`, `/essays/${e.slug}/`);
  doorverwijzing('/waarvoor-doe-je-het/laatste/', `/essays/${edities[0].slug}/`, { noindex: true });
  doorverwijzing('/essays/laatste/', `/essays/${edities[0].slug}/`, { noindex: true });

  const vandaag = new Date().toISOString().slice(0, 10);
  const oudeMap = existsSync(join(ROOT, 'sitemap.xml')) ? readFileSync(join(ROOT, 'sitemap.xml'), 'utf8') : '';
  const oudeDatum = Object.fromEntries([...oudeMap.matchAll(/<loc>([^<]+)<\/loc><lastmod>([^<]+)</g)].map((m) => [m[1], m[2]]));
  const datum = (pad) => (GEWIJZIGD.has(pad) ? vandaag : oudeDatum[SITE + pad] || vandaag);
  const urls = BRONNEN.map(([pad, alt]) => {
    const e = edities.find((x) => pad === `/essays/${x.slug}/`);
    return `  <url><loc>${SITE}${pad}</loc><lastmod>${e ? e.datum : datum(pad)}</lastmod></url>`;
  });
  writeFileSync(join(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);
  if (zonderOnderwerp.length) console.warn(`Let op, essay zonder onderwerp (zet het in _bron/essays.json; staat nu alleen onder Alle onderwerpen):\n  ${zonderOnderwerp.join('\n  ')}`);
  if (CONCEPT.length) console.warn(`Let op, nog geen Kit-formulier (formulier staat uit, pagina niet in de sitemap):\n  ${CONCEPT.join('\n  ')}`);
  console.log(`Gebouwd: ${GEBOUWD.length} pagina's, ${edities.length} essays, ${ARTIKELEN.length} artikelen, ${DOWNLOADS.length} downloads, ${LOSSE.length} losse pagina's, ${DOOR.length + edities.length + 2} doorverwijzingen.`);
}
bouw();
export { KIT };
