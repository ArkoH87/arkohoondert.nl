// Downloadpagina's van resources: één sjabloon (zie bouw-site.mjs), per download de teksten en het Kit-formulier.
// Het vakje voor de nieuwsbrief is vrijwillig en staat leeg. Aangevinkt stuurt het de tag toestemming:nieuwsbrief-arko mee.
// Velden die niet elke pagina heeft: boven (zin boven het formulier), inhoudKop, extra ([kop, tekst] onder de lijst), lezers (regel met het aantal lezers).
import { KIT } from './paginas.mjs';
const vakjeNL = 'Ja, stuur me ook elke zaterdag Keuzes die standhouden, mijn wekelijkse essay. Afmelden kan onder elke mail, met één klik.';
// Twee knoppen in plaats van een vakje (de drie hulpmiddelen in de test): de eerste knop is hulpmiddel plus nieuwsbrief, de tweede alleen het hulpmiddel.
// De keuze blijft vrij omdat het hulpmiddel ook zonder nieuwsbrief te krijgen is (AVG art. 7 lid 4). Laat de tweede knop daarom altijd staan.
const briefNL = (wat) => `Met de eerste knop krijg je ${wat} én elke zaterdag mijn nieuwsbrief Keuzes die standhouden: een kort essay over een grote keuze. Soms schrijf ik daarin ook over mijn boek of mijn werk. Afmelden kan onder elke mail, met één klik.`;
const kleinKeuzeNL = (wat) => `Je bevestigt eerst je e-mailadres. Met de tweede knop gebruik ik je adres alleen om ${wat} te sturen. ${privacyNL}`;
const privacyNL = 'Lees de <a href="/privacy/">privacyverklaring</a>.';
const kleinNL = (wat) => `Je bevestigt eerst je e-mailadres. Zonder vinkje gebruik ik je adres alleen om ${wat} te sturen. ${privacyNL}`;
const bioNL = 'Ik ben Arko Hoondert, financieel levensplanner in Amsterdam en Zeeland. Ik help mensen grote levenskeuzes te maken die standhouden, ook financieel.';
const bioMagneet = 'Ik ben Arko Hoondert, financieel levensplanner in Amsterdam. Ik help mensen bij grote levenskeuzes: wanneer kan ik stoppen, wat laat ik na, en waar doe ik het voor.';
export const DOWNLOADS = [
  {
    lang: 'nl', pad: '/resources/de-drie-levensvragen/', form: KIT.drieLevensvragen,
    titel: 'De drie levensvragen, werkblad · Arko Hoondert',
    beschrijving: 'Eén cijfer en drie vragen over waar je voor leeft, voordat het over geld gaat. Het werkblad waarmee elk levensplan begint.',
    pil: 'Werkblad · 7 pagina’s', kop: 'Waar leef je eigenlijk voor, voordat het over geld gaat?',
    intro: 'Eén cijfer en drie vragen. Het werkblad waarmee elk levensplan bij mij begint.',
    boven: 'Ik stuur het werkblad naar dit adres.',
    knop: 'Stuur mij het werkblad', toestemming: vakjeNL, klein: kleinNL('het werkblad'), lezers: false,
    img: 'r-drie-levensvragen.webp', imgAlt: 'Het werkblad De drie levensvragen als ringschrift', og: 'drie-levensvragen.jpg',
    inhoud: ['Eén cijfer: hoe tevreden ben je nu, van 1 tot 10?', 'Stel dat je geld genoeg hebt. Hoe leef je dan?', 'Stel dat je nog vijf tot tien jaar hebt. Wat verander je?', 'Stel dat je nog 24 uur hebt. Wat had je nog willen doen, en met wie?'],
    noot: 'De drie levensvragen zijn ontleend aan George Kinder.',
    bio: bioNL + ' Elk plan dat ik maak, begint met deze drie vragen, omdat je pas weet wat je geld moet doen als je weet waar je voor leeft.',
    slotkop: 'Begin met een kwartier.',
  },
  {
    // Vervangt Waar ligt wat (eigen Kit-formulier; /resources/waar-ligt-wat/ verwijst hierheen door).
    lang: 'nl', pad: '/resources/als-ik-er-niet-meer-ben/', form: KIT.alsIkErNietMeerBen,
    titel: 'Als ik er niet meer ben, invuloverzicht · Arko Hoondert',
    beschrijving: 'Zet in één avond op papier waar alles ligt en wie wat moet weten. Een invuloverzicht van acht pagina’s, zonder wachtwoorden of pincodes.',
    pil: 'Invuloverzicht · 8 pagina’s', kop: 'Als ik er niet meer ben',
    intro: 'Zet in één avond op papier waar alles ligt en wie wat moet weten. Dan hoeven je naasten niet te zoeken, op het moment dat er al genoeg is.',
    boven: 'Ik stuur het overzicht naar dit adres.',
    keuze: { beide: 'Stuur het overzicht en de nieuwsbrief', alleen: 'Alleen het overzicht', uitleg: briefNL('het overzicht') },
    klein: kleinKeuzeNL('het overzicht'), lezers: false,
    img: 'r-als-ik-er-niet-meer-ben.webp', imgAlt: 'Het invuloverzicht Als ik er niet meer ben als map met tabbladen', og: 'als-ik-er-niet-meer-ben.jpg',
    inhoudKop: 'Wat je krijgt',
    inhoud: ['Tien rubrieken, van “eerst bellen” tot je digitale zaken. Per regel schrijf je op waar iets ligt of wie het weet.', 'Eén pagina voor het gesprek: aan wie je het vertelt en hoe je begint.', 'Eén vaste dag per jaar om het na te lopen.'],
    extra: [['Wat er niet in staat', 'Geen wachtwoorden en geen pincodes. Alleen waar iets ligt. Je vult het in op je scherm of op papier, en het blijft bij jou.']],
    bio: bioMagneet,
    slotkop: 'Begin met de eerste rubriek.',
  },
  {
    lang: 'nl', pad: '/resources/wanneer-kan-ik-stoppen/', form: KIT.stoppen,
    titel: 'Wanneer kan ik stoppen? E-mailcursus in vijf lessen · Arko Hoondert',
    beschrijving: 'In vijf korte lessen zet je zelf op een rij wat je wilt met je tijd, wat er later binnenkomt en wat je nodig hebt. Met één werkblad.',
    pil: 'E-mailcursus · 5 lessen in 10 dagen', kop: 'Wanneer kan ik stoppen?',
    intro: 'In vijf korte lessen zet je zelf op een rij wat je wilt met je tijd, wat er later binnenkomt en wat je nodig hebt. Je eindigt met één werkblad en je lijst open vragen.',
    boven: 'Je ontvangt vijf lessen per e-mail. In de laatste les vertel ik hoe je verder kunt, zelf of met mij.',
    keuze: { beide: 'Start de cursus en stuur de nieuwsbrief', alleen: 'Alleen de cursus', uitleg: briefNL('de cursus') },
    klein: kleinKeuzeNL('de lessen'), lezers: false,
    img: 'r-wanneer-kan-ik-stoppen.webp', imgAlt: 'De e-mailcursus Wanneer kan ik stoppen? als schrift', og: 'wanneer-kan-ik-stoppen.jpg',
    inhoudKop: 'Wat je krijgt',
    inhoud: ['Vijf lessen per e-mail, elk tien tot vijftien minuten.', 'Eén werkblad van twee pagina’s dat je per les verder invult.', 'Het werkblad De drie levensvragen, bij les 1.'],
    extra: [['Wat het niet is', 'Geen advies en geen rekentool. Ik bereken geen stopdatum voor je. Jij zoekt je eigen cijfers op en ik leg uit waar je op kunt letten.']],
    bio: bioMagneet,
    slotkop: 'Begin met les 1.',
  },
  {
    lang: 'nl', pad: '/resources/wat-wil-ik-nalaten/', form: KIT.nalaten,
    titel: 'Wat wil ik nalaten? Tien vragen voor de notaris · Arko Hoondert',
    beschrijving: 'Tien vragen voor je naar de notaris gaat. In twintig minuten weet je wat je wilt, wat je nog niet weet en wat je gaat vragen.',
    pil: 'Vragenlijst · 6 pagina’s', kop: 'Wat wil ik nalaten?',
    intro: 'Tien vragen voor je naar de notaris gaat. In twintig minuten weet je wat je wilt, wat je nog niet weet en wat je gaat vragen.',
    boven: 'Ik stuur de vragenlijst naar dit adres.',
    knop: 'Stuur mij de vragenlijst', toestemming: vakjeNL, klein: kleinNL('de vragenlijst'), lezers: false,
    img: 'r-wat-wil-ik-nalaten.webp', imgAlt: 'De vragenlijst Wat wil ik nalaten? als ringschrift', og: 'wat-wil-ik-nalaten.jpg',
    inhoudKop: 'Wat je krijgt',
    inhoud: ['Tien vragen, met bij elke vraag een korte toelichting.', 'Een lijst van acht situaties waarin een gesprek met de notaris extra zin heeft.', 'Eén pagina om mee te nemen naar je afspraak.'],
    extra: [
      ['Voor wie', 'Voor wie nog geen testament heeft, of er een heeft van lang geleden. Alleen of samen in te vullen.'],
      ['Wat het niet is', 'Geen juridisch advies en geen testament. Ik ben geen notaris. De lijst helpt je om met betere vragen binnen te komen.'],
    ],
    bio: bioMagneet,
    slotkop: 'Begin met vraag 1.',
  },
  {
    lang: 'nl', pad: '/resources/je-kind-helpen/', form: KIT.kindHelpen,
    titel: 'Je kind helpen zonder jezelf tekort te doen, gespreksleidraad · Arko Hoondert',
    beschrijving: 'Acht vragen voordat je een bedrag noemt. Eerst voor jou en je partner, dan voor het gesprek met je kind.',
    pil: 'Gespreksleidraad · 5 pagina’s', kop: 'Je kind helpen zonder jezelf tekort te doen',
    intro: 'Acht vragen voordat je een bedrag noemt. Eerst voor jou en je partner, dan voor het gesprek met je kind.',
    boven: 'Ik stuur de leidraad naar dit adres.',
    knop: 'Stuur mij de leidraad', toestemming: vakjeNL, klein: kleinNL('de leidraad'), lezers: false,
    img: 'r-je-kind-helpen.webp', imgAlt: 'De gespreksleidraad Je kind helpen als ringschrift', og: 'je-kind-helpen.jpg',
    inhoudKop: 'Wat je krijgt',
    inhoud: ['Vijf vragen voor jezelf: wat wil je bereiken, kun je het missen, en wat doe je voor je andere kinderen?', 'Drie vragen voor het gesprek met je kind, en ruimte om jullie afspraak op te schrijven.', 'Een pagina met waar je de regels opzoekt.'],
    extra: [['Wat er niet in staat', 'Geen bedragen en geen belastingregels. Die veranderen elk jaar en staan bij de Belastingdienst. Deze leidraad gaat over het gesprek ervoor.']],
    bio: bioMagneet,
    slotkop: 'Begin met vraag 1.',
  },
  {
    lang: 'nl', pad: '/resources/geven-met-belastingvoordeel/', form: KIT.geven,
    titel: 'Geven met belastingvoordeel, gratis gids · Arko Hoondert',
    beschrijving: 'De korte gids voor geven en nalaten aan het goede doel: aftrek, periodieke gift, geven vanuit je bv en een goed doel in je testament.',
    pil: 'Een gratis gids van Arko Hoondert', kop: 'Geven aan het goede doel, met belastingvoordeel.',
    intro: 'Wat je kunt aftrekken, wanneer een periodieke gift loont, wat er geldt als je geeft vanuit je bv, en hoe je een goed doel in je testament opneemt.',
    knop: 'Stuur mij de gratis gids', toestemming: vakjeNL,
    klein: 'Gratis. Je bevestigt eerst je e-mailadres, daarna opent de gids meteen. Zonder vinkje gebruik ik je adres alleen om de gids te sturen.',
    img: 'r-geven-met-belastingvoordeel.webp', imgAlt: 'De gids Geven met belastingvoordeel als boekje', og: 'geven-met-belastingvoordeel.jpg',
    inhoud: ['14 pagina’s, met de regels en bedragen van 2026 en voorbeelden die je kunt narekenen.', 'Een apart hoofdstuk voor dga’s: geven vanuit de bv.', 'Geen enkel goed doel als aanrader. Aan wie je geeft, kies jij.'],
    noot: 'Naast mijn praktijk ben ik adviseur grote giften en nalatenschappen bij Het Zeeuwse Landschap. Daarom noemt deze gids geen enkel goed doel als aanrader, ook Het Zeeuwse Landschap niet. Ik ontvang van geen enkele organisatie een vergoeding.',
    bio: bioNL + ' Ik werkte tien jaar in de fondsenwerving en weet hoe je een gift zo regelt dat hij goed terechtkomt.',
    slotkop: 'Geef met een plan.',
  },
  {
    lang: 'en', pad: '/en/guide/', form: KIT.stayingForGood,
    titel: 'Staying for good, a free guide for internationals · Arko Hoondert',
    beschrijving: 'What to arrange when temporary becomes permanent: pensions, marriage, your will and your home. A free guide of 23 pages for internationals in the Netherlands.',
    pil: 'A free guide by Arko Hoondert', kop: 'Came for a few years, and now you are here to stay?',
    intro: 'Staying for good: what to arrange when temporary becomes permanent. For internationals with a home, a partner, children, or simply a life that has grown roots in the Netherlands.',
    knop: 'Send me the free guide', toestemming: 'Yes, also send me Arko’s weekly essay, Keuzes die standhouden (in Dutch). I can unsubscribe at the bottom of any email.',
    klein: 'Free, with the companion guide Your 30% ruling and 2027. You confirm your email address once, then both guides open. After the guides you get five short emails in English.',
    img: 'r-staying-for-good.webp', imgAlt: 'The guide Staying for good as a booklet', og: 'staying-for-good.jpg',
    inhoud: ['At a glance', 'The moment temporary becomes permanent', 'Pensions across borders and the AOW gap', 'Your marriage, partnership and property', 'Your will, your heirs and your children', 'If you cannot decide for yourself', 'Rent, buy or keep both doors open', 'If you leave after all', 'Your staying-for-good calendar'],
    noot: '23 pages, rules checked on 23 November 2026. With tools to fill in: a decision log, a letter of wishes, where things are and who to ask for what.',
    bio: 'I’m Arko Hoondert, a financial life planner in Amsterdam. I have been in a relationship with an expat since 2015, so I have seen up close what it takes to build a life in a country that isn’t your own.',
    slotkop: 'Start with At a glance.',
  },
];
