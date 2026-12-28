// Pagina's waar Kit naartoe stuurt (bevestigen, bedankt, de download na bevestiging).
// De adressen blijven gelijk, omdat ze in Kit en in de mails staan.
import { WELKOMPAGINA } from './welkom.mjs';
import { WACHTLIJSTPAGINA } from './wachtlijst.mjs';
import { BOEKEN } from './paginas.mjs';
const BOOK = BOEKEN.link;
const wekelijks = 'Dezelfde link staat in je mail, zodat je hem later terugvindt. Heb je ook voor mijn nieuwsbrief gekozen, dan krijg je die elke zaterdag. Afmelden kan onder elke mail, met één klik.';
const dl = (pad, titel, kop, intro, pdf, knop, vraag, ga = ['Plan een gratis kennismaking', BOOK]) => ({
  lang: 'nl', pad, titel: `${titel} · Arko Hoondert`, h: `
 <p class="lab">Gelukt</p>
 <h1>${kop}</h1>
 <p class="intro">${intro}</p>
 <p><a class="knop" href="${pdf}">${knop}</a></p>
 <p class="klein">${wekelijks}</p>
 <div class="blok stapel"><h2 style="font-size:26px">${vraag}</h2><p><a class="pijl" href="${ga[1]}">${ga[0]} →</a></p></div>`,
});
export const LOSSE = [
  WELKOMPAGINA,
  WACHTLIJSTPAGINA,
  { lang: 'nl', pad: '/bedankt/', titel: 'Kijk in je mail · Arko Hoondert', h: `
 <p class="lab">Bijna klaar</p>
 <h1>Kijk in je mail.</h1>
 <p class="intro">Ik heb je net een mail gestuurd. Klik op de knop in die mail om je inschrijving te bevestigen.</p>
 <p>Niets gezien? Kijk bij reclame of spam. De mail komt van arko@arkohoondert.nl.</p>
 <p><a class="pijl" href="/essays/">Alvast lezen: alle essays →</a></p>` },
  { lang: 'nl', pad: '/bevestigd/', titel: 'Je leest mee · Arko Hoondert', h: `
 <p class="lab">Gelukt</p>
 <h1>Je leest vanaf nu mee.</h1>
 <p class="intro">De eerste welkomstmail is onderweg. Daarna krijg je elke week mijn nieuwe essay.</p>
 <p><a class="pijl" href="/essays/">Alvast lezen: alle essays →</a></p>
 <p class="klein">Speelt er nu al iets? <a href="${BOOK}">Plan een gratis kennismaking van twintig minuten</a>.</p>` },
  { lang: 'nl', pad: '/gratis/check-je-inbox/', titel: 'Kijk in je inbox · Arko Hoondert', h: `
 <p class="lab">Bijna klaar</p>
 <h1>Kijk in je inbox.</h1>
 <p class="intro">Ik heb je een mail gestuurd met één knop. Klik erop, dan krijg je meteen wat je hebt aangevraagd.</p>
 <ol class="stappen">
  <li><div><b>Open de mail van Arko Hoondert.</b> Het afzenderadres is arko@arkohoondert.nl. De mail komt meestal binnen een minuut.</div></li>
  <li><div><b>Klik op de knop.</b> Daarmee bevestig je dat het adres van jou is. Daarna opent je download, start je cursus of komt je verslag.</div></li>
  <li><div><b>Geen mail gezien?</b> Kijk in je map met ongewenste mail of bij Promoties. Zet het adres dan bij je contacten, dan vind je de volgende mails gewoon terug.</div></li>
 </ol>
 <p class="klein">Nog steeds niets na tien minuten? Stuur een mail naar <a href="mailto:info@arkohoondert.nl">info@arkohoondert.nl</a>, dan stuur ik het je zelf.</p>` },
  dl('/gratis/de-drie-levensvragen/download/', 'De drie levensvragen', 'Hier zijn je drie levensvragen.',
    'Neem er een rustige avond voor. Begin met het cijfer dat je je leven nu geeft en beantwoord de vragen in volgorde. Heb je een partner? Vul het dan allebei apart in.',
    '/gratis/de-drie-levensvragen/de-drie-levensvragen-arko-hoondert.pdf', 'Open het werkblad (pdf, 7 pagina’s)',
    'Wil je er samen naar kijken? Stuur je antwoorden mee als je een kennismaking plant.'),
  // Als ik er niet meer ben heeft een eigen Kit-formulier (10349505) en een eigen downloadpagina.
  dl('/gratis/als-ik-er-niet-meer-ben/download/', 'Als ik er niet meer ben', 'Hier is je overzicht.',
    'Je hoeft het niet in één avond af te maken. Begin met de eerste rubriek: wie moet iemand bellen als jou iets overkomt? En vertel daarna aan één persoon dat het overzicht bestaat en waar het ligt.',
    '/gratis/als-ik-er-niet-meer-ben/als-ik-er-niet-meer-ben-arko-hoondert.pdf', 'Open het overzicht (pdf, 8 pagina’s)',
    'Liever samen kijken wat er nog ontbreekt?'),
  // Het oude adres van Waar ligt wat blijft, omdat het in Kit (formulier 10239339) en in oude mails staat. Het toont nu ook het nieuwe overzicht.
  // De oude pdf (waar-ligt-wat-checklist-arko-hoondert.pdf) blijft staan voor links in oude mails.
  dl('/gratis/waar-ligt-wat/download/', 'Als ik er niet meer ben', 'Hier is je overzicht.',
    'Je hoeft het niet in één avond af te maken. Begin met de eerste rubriek: wie moet iemand bellen als jou iets overkomt? En vertel daarna aan één persoon dat het overzicht bestaat en waar het ligt.',
    '/gratis/als-ik-er-niet-meer-ben/als-ik-er-niet-meer-ben-arko-hoondert.pdf', 'Open het overzicht (pdf, 8 pagina’s)',
    'Liever samen kijken wat er nog ontbreekt?'),
  dl('/gratis/wat-wil-ik-nalaten/download/', 'Wat wil ik nalaten?', 'Hier is je vragenlijst.',
    'Neem er twintig minuten voor en begin bij vraag 1. Weet je een antwoord niet? Schrijf dat op. Dat is precies wat je de notaris gaat vragen.',
    '/gratis/wat-wil-ik-nalaten/wat-wil-ik-nalaten-arko-hoondert.pdf', 'Open de vragenlijst (pdf, 6 pagina’s)',
    'Wil je je keuzes eerst samen op een rij zetten?'),
  dl('/gratis/je-kind-helpen/download/', 'Je kind helpen zonder jezelf tekort te doen', 'Hier is je leidraad.',
    'Begin met de vijf vragen voor jezelf, en voor je partner als je die hebt. Het gesprek met je kind komt daarna. Een bedrag noem je pas aan het eind.',
    '/gratis/je-kind-helpen/je-kind-helpen-arko-hoondert.pdf', 'Open de leidraad (pdf, 5 pagina’s)',
    'Wil je eerst weten wat je zelf nodig hebt?'),
  { lang: 'nl', pad: '/gratis/wanneer-kan-ik-stoppen/gestart/', titel: 'Je cursus is gestart · Arko Hoondert', h: `
 <p class="lab">Gelukt</p>
 <h1>Je doet mee.</h1>
 <p class="intro">Je krijgt vijf lessen in tien dagen. Les 1 komt over een uur. Daarna volgt om de paar dagen een les. Elke les kost je tien tot twintig minuten.</p>
 <p><a class="knop" href="/gratis/wanneer-kan-ik-stoppen/wanneer-kan-ik-stoppen-werkblad-arko-hoondert.pdf">Open het werkblad (pdf, 3 pagina’s)</a></p>
 <p class="klein">Open of print het werkblad nu vast. Dezelfde link staat in je welkomstmail. Heb je een partner? Doe het dan samen: eerst ieder apart, daarna naast elkaar.</p>
 <p class="klein">De cursus is uitleg en geen persoonlijk advies. Ik bereken geen stopdatum voor je.</p>` },
  // De cursusmails linken hierheen: les 1 tot en met 4 naar /gedaan/ (met ?les=1 tot ?les=4), les 5 naar /klaar/.
  // In Kit kan op die links een link trigger staan; de pagina's zelf leggen niets vast.
  { lang: 'nl', pad: '/gratis/wanneer-kan-ik-stoppen/gedaan/', titel: 'Opdracht gedaan · Arko Hoondert', h: `
 <p class="lab">Gedaan</p>
 <h1>Dat staat.</h1>
 <p class="intro">Je hebt de opdracht van deze les gedaan. Bewaar je werkblad, in de volgende les ga je ermee verder. Die les komt vanzelf in je inbox.</p>
 <p><a class="pijl" href="/gratis/wanneer-kan-ik-stoppen/wanneer-kan-ik-stoppen-werkblad-arko-hoondert.pdf">Open het werkblad opnieuw (pdf) →</a></p>
 <p class="klein">De cursus is uitleg en geen persoonlijk advies. Ik bereken geen stopdatum voor je.</p>` },
  { lang: 'nl', pad: '/gratis/wanneer-kan-ik-stoppen/klaar/', titel: 'Je bent klaar · Arko Hoondert', h: `
 <p class="lab">Afgerond</p>
 <h1>Je bent klaar.</h1>
 <p class="intro">Vijf lessen, één werkblad en drie open vragen. Die vragen zijn het belangrijkste wat je overhoudt. Bespreek ze met wie ze aangaan: je partner, je pensioenuitvoerder of de notaris.</p>
 <p class="klein">De cursus is uitleg en geen persoonlijk advies. Ik bereken geen stopdatum voor je.</p>
 <div class="blok stapel"><h2 style="font-size:26px">Wil je je open vragen samen doornemen?</h2><p><a class="pijl" href="${BOOK}">Plan een gratis kennismaking →</a></p></div>` },
  { lang: 'nl', pad: '/gratis/4r-scan/verslag/', titel: 'Je verslag is onderweg · Arko Hoondert', h: `
 <p class="lab">Gelukt</p>
 <h1>Je verslag is onderweg.</h1>
 <p class="intro">Je adres is bevestigd. Het verslag bij jouw poort komt zo in je inbox: wat je uitkomst betekent, drie vragen om verder te komen en één oefening van twintig minuten.</p>
 <p><a class="pijl" href="/4r-scan/">Terug naar de 4R-scan →</a></p>
 <p class="klein">Heb je ook voor mijn nieuwsbrief gekozen, dan krijg je die elke zaterdag. Afmelden kan onder elke mail, met één klik.</p>
 <div class="blok stapel"><h2 style="font-size:26px">Wil je je uitkomst samen doornemen?</h2><p><a class="pijl" href="${BOOK}">Plan een gratis kennismaking →</a></p></div>` },
  dl('/gratis/geven-met-belastingvoordeel/download/', 'Geven met belastingvoordeel', 'Hier is je gids.',
    'Begin bij hoofdstuk 1, In één oogopslag. Daar zie je in twee pagina’s welke route bij jou past. Daarna sla je het hoofdstuk open dat over jouw situatie gaat.',
    '/gratis/geven-met-belastingvoordeel/geven-met-belastingvoordeel-arko-hoondert.pdf', 'Open de gids (pdf, 15 pagina’s)',
    'Wil je een gift of een legaat goed vastleggen?'),
  dl('/gratis/keuzes-die-standhouden/download/', 'Voorproefje Keuzes die standhouden', 'Hier is je voorproefje.',
    'Hoofdstuk 1 eindigt met een vraag: welke keuze ligt er bij jou op tafel? Schrijf die op voordat je begint. Dan lees je de vier poorten met je eigen keuze in je achterhoofd.',
    '/gratis/keuzes-die-standhouden/keuzes-die-standhouden-voorproefje-arko-hoondert.pdf', 'Lees het voorproefje (pdf, 24 pagina’s)',
    'Weet je nog niet goed wat je wil? Begin met tien korte vragen.', ['Doe de oefening Weet jij wat je wil?', '/weet-jij-wat-je-wil/']),
  dl('/gratis/lang-kort-rot/download/', 'Werkblad lang, kort, rot', 'Hier is je werkblad.',
    'Begin met de drie levensvragen en schrijf in één zin op waar je voor leeft. Leg daarna je keuze langs een lang, een kort en een rot leven. Doe je het samen? Vul het eerst ieder voor zich in en leg de bladen dan naast elkaar.',
    '/gratis/lang-kort-rot/lang-kort-rot-werkblad-arko-hoondert.pdf', 'Open het werkblad (pdf, 4 pagina’s)',
    'Kom je niet uit op één zin? Tien korte vragen helpen je op weg.', ['Doe de oefening Weet jij wat je wil?', '/weet-jij-wat-je-wil/']),
  { lang: 'en', pad: '/en/guide/check-your-inbox/', titel: 'Check your inbox · Arko Hoondert', h: `
 <p class="lab">Staying for good · One more step</p>
 <h1>Check your inbox.</h1>
 <p class="intro">I have sent you an email from arko@arkohoondert.nl. Click the button in it to confirm your email address. Both guides will then open straight away.</p>
 <p class="klein">Nothing there after a few minutes? Look in your spam or promotions folder. Still nothing? Email me at <a href="mailto:info@arkohoondert.nl">info@arkohoondert.nl</a> and I will send you the guide myself.</p>` },
  { lang: 'en', pad: '/en/guide/download/', titel: 'Your guides · Arko Hoondert', h: `
 <p class="lab">Staying for good · Edition 2027.1</p>
 <h1>Thank you. Here are your guides.</h1>
 <p class="intro">Staying for good was checked against the rules on 23 November 2026, the companion guide on 28 December 2026, after the Senate votes on box 3 and the 2027 Tax Plan. Start with chapter 1 of Staying for good, At a glance. It is short and shows you which chapters matter for you. Still on the expat ruling, or did it end recently? Then read the companion guide as well.</p>
 <p><a class="knop" href="/en/guide/staying-for-good-arko-hoondert.pdf">Staying for good (pdf, 23 pages)</a></p>
 <p><a class="pijl" href="/en/guide/your-30-percent-ruling-and-2027-arko-hoondert.pdf">Your 30% ruling and 2027 (pdf, 12 pages, edition 2027.2) →</a></p>
 <p class="klein">The same links are in your first email, so you can find them again later. Over the next two weeks you get four more short emails in English, one topic each.</p>
 <div class="blok stapel"><h2 style="font-size:26px">One conversation, before you decide.</h2><p>Twenty minutes, free, by video call, in English.</p><p><a class="pijl" href="${BOOK}">Book an introductory call →</a></p></div>` },
];
