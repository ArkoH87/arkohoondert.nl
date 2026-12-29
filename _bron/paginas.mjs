// Pagina's van arkohoondert.nl. Gemaakt uit het klikbare voorbeeld (dec 2026).
// Interne links staan als #sleutel; bouw-site.mjs maakt er echte adressen van.
// Kit-formulieren. Een 0 betekent: het formulier bestaat nog niet in Kit. De pagina wordt dan wel gebouwd,
// maar het formulier staat uit, de pagina krijgt noindex en staat niet in de sitemap (zie bouw-site.mjs).
// waarLigtWat is het oude formulier (blijft in Kit staan voor wie de oude pagina nog open heeft); Als ik er niet meer ben heeft een eigen formulier.
export const KIT={nieuws:10201840,wachtlijst:10233835,drieLevensvragen:10239348,waarLigtWat:10239339,geven:10239342,stayingForGood:10239088,
 alsIkErNietMeerBen:10349505,stoppen:10349475,nalaten:10349482,kindHelpen:10349486,scan:10349493};
// Kit-tags die een formulier meestuurt (tags[]): het vrijwillige vakje voor de nieuwsbrief en de poort uit de 4R-scan.
// weetJijWatJeWil: gaat mee met het nieuwsbriefformulier bij de oefening, zodat te tellen is hoeveel aanmeldingen daar vandaan komen.
export const TAG={nieuwsbrief:25950077,poort:[26466285,26466286,26466287,26466288],weetJijWatJeWil:27917513,herinnering:{halfJaar:27921132,jaar:27921133}};
// Verslag op maat (18 dec 2026): de scan stuurt ook het onderwerp (de eerste vraag) en één pijnpunt mee:
// de stelling in de startpoort met het laagste antwoord. De volgorde van pijn volgt de stellingen in _bron/4r-scan.html.
// SCAN_OP_MAAT=false: alleen met ?proef=1 achter het adres (voor de proef van Arko). true: voor iedereen.
export const SCAN_OP_MAAT=false;
export const TAG_SCAN={onderwerp:{stoppen:27548619,kinderen:27548620,besluit:27548621,geregeld:27548622,genoeg:27548623,partner:27548624,open:27548625},
  pijn:[27548626,27548627,27548628,27548629,27548630,27548631,27548632,27548633,27548634,27548635,27548636,27548637]};
// Besluit Arko, 18 december 2026: drie gratis hulpmiddelen testen in plaats van zes (Als ik er niet meer ben,
// Wanneer kan ik stoppen? en de 4R-scan). De andere zijn geparkeerd, niet verwijderd.
// Besluit Arko, 27 december 2026: Weet jij wat je wil? (/weet-jij-wat-je-wil/) komt in de plaats van de 4R-scan; de scan is geparkeerd.
// GEPARKEERD = niet op /resources/, noindex en niet in de sitemap, niet als aanbod in het welkom of na de scan.
//   Pagina, pdf, Kit-formulier en mails blijven bestaan en werken via het eigen adres.
//   Terugzetten: de naam hier weghalen en de site bouwen.
export const GEPARKEERD=['nalaten','kindHelpen','scan'];
// De drie levensvragen blijft de vervolgstap na de 4R-scan en in de mails, maar staat niet meer als los hulpmiddel op /resources/.
export const NIET_IN_OVERZICHT=['drieLevensvragen',...GEPARKEERD];
// Welkom na aanmelden voor de nieuwsbrief (/welkom/, zie _bron/welkom.mjs en _bron/site.js).
// direct: de site verstuurt het nieuwsbriefformulier zelf en gaat door naar /welkom/ (in Kit staat het formulier op Auto-confirm).
// form: eigen Kit-formulier voor de antwoorden, zonder mail. De getallen daaronder zijn de Kit-tags per antwoord.
// Kennismaking boeken. link = de pagina van Google Agenda; api = het adres van het script in Arko's Google-account (zie _bron/afspraak-script/LEESMIJ.md).
// Zolang api leeg is, opent elke knop gewoon de link.
export const BOEKEN={link:'https://calendar.app.google/uK1NGzYM1U4datPM6',api:'https://script.google.com/macros/s/AKfycbwxxda5rkr2o_bbEhMurJZpidxUTcZV2Vqvh-cWWuDbdjc6phTvF-mD18j8QPXS7Qaz2A/exec'};
const BOOK=BOEKEN.link;
export const WELKOM={direct:true,form:10349943,
 keuze:{stoppen:27519835,kinderen:27519836,huis:27519837,nalaten:27519838,geregeld:27891924,alles:27892012,open:27519839},
 drempel:{richting:27519840,rust:27519841,ritme:27519842,ruimte:27519843},
 samen:{alleen:27519844,partner:27519845,familie:27519846},
 // boek: tag interesse:boek, voor wie om een seintje vraagt als het boek er is
 boek:27519847};
// Bedankpagina van de wachtlijst (/cursus/bedankt/, zie _bron/wachtlijst.mjs): dezelfde drie vragen en tags als het welkom.
// direct: de site verstuurt het wachtlijstformulier zelf en gaat door naar /cursus/bedankt/. Aan sinds 27 december 2026.
// In Kit hoort daarbij: bevestigingsmail uit op formulier 10233835 (dan bevestigt Kit zelf), doorsturen naar /cursus/bedankt/,
// en automation 2310444 die de mail uit reeks 2984209 verstuurt. Op false gaat het formulier naar Kit zoals altijd en komt niemand op de bedankpagina.
export const WACHTLIJST={direct:true,form:WELKOM.form};
export function maak(ctx){
const NAV={nl:[['home','Home'],['over','Over'],['essays','Essays'],['resources','Resources'],['levensplanning','Levensplanning']],
 en:[['en','Home'],['en-about','About'],['en-essays','Essays'],['en-resources','Resources'],['en-life-planning','Life planning']]};
const BOEK={nl:['boek','Mijn boek'],en:['en-my-book','My book']};
const PAAR={home:'en',over:'en-about',essays:'en-essays',essay:'en-essays',resources:'en-resources',download:'en-resources',levensplanning:'en-life-planning','levensplan-voorbeeld':'en-life-planning',boek:'en-my-book',contact:'en-contact',cursus:'en-resources'};
const TERUG={en:'home','en-about':'over','en-essays':'essays','en-resources':'resources','en-life-planning':'levensplanning','en-my-book':'boek','en-contact':'contact'};


const nav=(lang,cur,zonder)=>`<nav class="nav" aria-label="Menu">${NAV[lang].map(([h,t])=>`<a href="#${h}"${h==cur?' aria-current="page"':''}>${t}</a>`).join('')}<a class="knop boekknop" href="#${BOEK[lang][0]}"${BOEK[lang][0]==cur?' aria-current="page"':''}>${BOEK[lang][1]}</a>${zonder?taal(lang,cur).replace('class="taal"','class="taal mob"'):taal(lang,cur)}</nav>`;
const taal=(lang,cur)=>`<a class="taal" href="#${lang=='nl'?(PAAR[cur]||'en'):(TERUG[cur]||'home')}" lang="${lang=='nl'?'en':'nl'}">${lang=='nl'?'English':'Nederlands'}</a>`;
const kop=(lang,cur)=>`<header class="top"><div class="balk"><a class="merk" href="#${lang=='nl'?'home':'en'}">Arko Hoondert</a><button class="hamburger" type="button" aria-expanded="false" aria-controls="menu" aria-label="Menu"><span></span><span></span><span></span></button></div>${nav(lang,cur).replace('<nav class="nav"','<nav class="nav" id="menu"')}</header>`;
const kaal=lang=>`<header class="top"><div class="c"><a href="#${lang=='nl'?'home':'en'}" style="text-decoration:none;font:400 22px var(--ed);color:var(--ink);letter-spacing:-.01em">Arko Hoondert</a></div></header>`;
const LI='https://www.linkedin.com/in/arkohoondert/';
const voet=(lang,kort)=>lang=='nl'
 ?`<footer><div class="breed"><nav class="rij" aria-label="Voettekst">${kort?'':'<a href="#contact">Contact</a><a href="#resources">Resources</a><a href="#en" lang="en">English</a><a href="#voorwaarden">Voorwaarden</a>'}<a href="#privacy">Privacy</a>${kort?'':`<a href="${LI}">LinkedIn</a><a href="https://vertel.arkohoondert.nl/site">Geef feedback</a>`}</nav><p class="wet">Algemene informatie, geen persoonlijk advies. Ik heb geen vergunning op grond van de Wft en adviseer of bemiddel niet in financiële producten. KvK 85352012 · btw-id NL004086452B40 · Geen cookies.</p></div></footer>`
 :`<footer><div class="breed"><nav class="rij" aria-label="Footer">${kort?'':'<a href="#en-contact">Contact</a><a href="#en-resources">Resources</a><a href="#home" lang="nl">Nederlands</a><a href="#voorwaarden" lang="nl">Terms (in Dutch)</a>'}<a href="#privacy" lang="nl">Privacy (in Dutch)</a>${kort?'':`<a href="${LI}">LinkedIn</a><a href="mailto:info@arkohoondert.nl?subject=Feedback%20on%20your%20website">Give feedback</a>`}</nav><p class="wet">This is general information, not personal advice. I am not licensed under the Dutch Financial Supervision Act (Wft), and I do not advise on or arrange financial products. Chamber of Commerce (KvK) 85352012 · VAT NL004086452B40 · No cookies.</p></div></footer>`;
const mail=(id,knop,lang='nl',form=KIT.nieuws)=>`<form class="mail" action="https://app.kit.com/forms/${form}/subscriptions" method="post"><label class="verborgen" for="${id}">${lang=='nl'?'E-mailadres':'Email address'}</label><input id="${id}" name="email_address" type="email" required placeholder="${lang=='nl'?'E-mailadres':'Email address'}" autocomplete="email"><button class="knop" type="submit">${knop}</button></form>`;
const vrij=lang=>`<p class="klein">${lang=='nl'?'Gratis. Afmelden kan altijd.':'Free. Unsubscribe any time.'}</p>`;

// Formulier halverwege elk essay: de rest van de pagina dimt als het in beeld komt (site.js, klasse licht). Verder lezen zet dat uit.
const tussenform=`<aside class="tussenform" id="tussenform" aria-labelledby="tussenform-kop"><div class="tussenkaart">
  <p class="lab">Keuzes die standhouden</p>
  <h2 id="tussenform-kop">Krijg elke zaterdag mijn essay in je mail</h2>
  <p class="tussendek">Eén les over grote levenskeuzes die standhouden, ook financieel.</p>
  ${mail('m-tussen','Sluit je aan bij ruim 700 lezers')}
  ${vrij('nl')}
  <button class="verder" type="button" hidden>Verder lezen <span aria-hidden="true">↓</span></button>
 </div></aside>`;

const ESSAYS=ctx.ESSAYS, ARTIKELEN=ctx.ARTIKELEN||[];
// Zes onderwerpen voor de essays (besluit Arko 27 dec 2026, vervangt de set van 18 dec). Per onderwerp: adres, Engels woord, de spanning in NL en EN, de R eronder.
// Oude adressen (?onderwerp=waarvoor, gewoonte, genoeg, samen, uitstel) blijven werken: zie OUD in _bron/site.js.
const ONDERWERP={
 Ambitie:{id:'ambitie',en:'Ambition',nl_s:'Meer of genoeg.',en_s:'More or enough.',r:'Richting'},
 Vrijheid:{id:'vrijheid',en:'Freedom',nl_s:'Moeten of mogen.',en_s:'Having to or choosing to.',r:'Ruimte'},
 Zekerheid:{id:'zekerheid',en:'Security',nl_s:'Veilig of vrij.',en_s:'Safe or free.',r:'Rust'},
 Gedrag:{id:'gedrag',en:'Behaviour',nl_s:'Willen of doen.',en_s:'Wanting or doing.',r:'Ritme'},
 Familie:{id:'familie',en:'Family',nl_s:'Ik of wij.',en_s:'Me or us.',r:'Regie'},
 Tijd:{id:'tijd',en:'Time',nl_s:'Nu of later.',en_s:'Now or later.',r:''},
};
const GT=slug=>`https://arkohoondert-nl.translate.goog/essays/${slug}/?_x_tr_sl=nl&_x_tr_tl=en&_x_tr_hl=en`;
const MONTH=['January','February','March','April','May','June','July','August','September','October','November','December'];
const VERTAAL=`<p class="klein vertaal">The newsletter arrives in Dutch. Most email apps can translate it for you. In Gmail, click Translate at the top of the email. In Outlook, choose Translate message. On an iPhone or Mac, select the text and choose Translate.</p>`;
const PERBLAD=10;
const lijstkop=lang=>{const nl=lang=='nl';return `<div class="essaykop stapel">
  <h1>Essays</h1>
  <p class="intro">${nl?'Elke zaterdag deel ik één les over keuzes die standhouden.':'Every Saturday I share one lesson on making choices that last. I write in Dutch, and you can read every essay in English through Google Translate.'}</p>
  <form class="mail rij-in" action="https://app.kit.com/forms/${KIT.nieuws}/subscriptions" method="post"><label class="lab" for="m-ess-${lang}">${nl?'E-mailadres':'Email address'}</label><div class="veld"><input id="m-ess-${lang}" name="email_address" type="email" required placeholder="${nl?'Jouw e-mailadres':'Your email address'}" autocomplete="email"><button class="knop" type="submit">${nl?'Sluit je aan bij ruim 700 lezers':'Join 700+ readers'}</button></div></form>
  ${vrij(lang)}${nl?'':VERTAAL}
 </div>
 <div class="zoekrij" role="search">
  <div><label class="lab" for="zoek">${nl?'Zoek in de essays':'Search essays'}</label><input class="zoek" id="zoek" type="search" placeholder="${nl?'Zoek in de essays':'Search essays'}"></div>
  <div><label class="lab" for="onderwerp">${nl?'Kies een onderwerp':'Filter by topic'}</label><select class="zoek" id="onderwerp"><option value="">${nl?'Alle onderwerpen':'All topics'}</option>${Object.entries(ONDERWERP).map(([o,v])=>`<option value="${v.id}" data-s="${nl?v.nl_s:v.en_s}">${nl?o:v.en}</option>`).join('')}</select></div>
 </div>
 <p class="spanning" id="spanning" aria-live="polite"></p>
 <ul class="lijst" id="lijst" data-lang="${lang}"></ul>
 <nav class="bladen" id="bladen" aria-label="${nl?'Pagina’s met essays':'Essay archive pages'}"></nav>
 <p><a class="terug" href="#${nl?'home':'en'}">← Home</a></p>`};
const MAAND=['januari','februari','maart','april','mei','juni','juli','augustus','september','oktober','november','december'];
const dt=s=>{const [y,m,d]=s.split('-').map(Number);return `${d} ${MAAND[m-1]} ${y}`};

const slot=lang=>{const nl=lang=='nl',id=nl?'aanmelden':'sign-up';return `<section class="sec"><div class="kol stapel-l">
 <div class="essay brief">${nl
 ?`<p>Alles wat ik schrijf gaat over grote levenskeuzes die standhouden, met geld dat het leven draagt dat jij wilt.</p>
 <p>Elke zaterdag publiceer ik een nieuw essay. Als een rugbyspeler die altijd blut was, en in 2021 zijn droombaan opgaf om opnieuw te beginnen, dit kan uitzoeken, dan kun jij het waarschijnlijk ook.</p>
 <p><a href="#${id}">Schrijf je in voor mijn nieuwsbrief.</a></p>
 <p>Groet,</p>`
 :`<p>Everything I write is about making big life choices that last, with money that supports the life you want.</p>
 <p>I publish one new essay every Saturday, in Dutch for now. If a rugby player who was always broke, and who walked away from his dream job in 2021 to start again, can figure this out, you probably can too.</p>
 <p><a href="#${id}">Subscribe to my newsletter.</a></p>
 <p>Cheers,</p>`}
 <img class="sig" src="/img/handtekening-polder.svg" alt="Arko Hoondert" width="230" height="72">
 </div>
 <div class="blok aanmeld" id="${id}">
  <h2>${nl?'Ontvang het zaterdagessay':'Sign up to get the Saturday Essay'}</h2>
  <p>${nl?'Elke zaterdag deel ik één les over keuzes die standhouden.':'Every Saturday I share one lesson on making choices that last.'}</p>
  <form class="mail stapel" action="https://app.kit.com/forms/${KIT.nieuws}/subscriptions" method="post"><label for="m-${id}" class="lab">${nl?'E-mailadres':'Email address'}</label><input id="m-${id}" name="email_address" type="email" required placeholder="${nl?'Jouw e-mailadres':'Your email address'}" autocomplete="email"><button class="knop" type="submit">${nl?'Sluit je aan bij ruim 700 lezers':'Join 700+ readers'}</button></form>
  ${vrij(lang)}${nl?'':VERTAAL}
 </div>
</div></section>`};
const P={};

/* ================= NEDERLANDS ================= */
P.home={lang:'nl',t:'Home',bare:true,h:`
<main class="thuis"><div class="kol stapel-l">
 <div class="kopfoto"><img class="rond" src="/img/vierkant.webp" alt="Arko Hoondert" width="112" height="112"><span class="nav">${taal('nl','home')}</span></div>
 <div class="hallo"><h1>Hoi, ik ben Arko Hoondert.</h1> <p class="lead">Ik ben financieel levensplanner, speelde rugby voor Nederland en haalde ruim 250 miljoen euro op voor goede doelen. Ik woon in Amsterdam en bouw een huisje op het Zeeuwse platteland.</p></div>
 ${nav('nl','home',1)}
</div></main>`};

P.over={lang:'nl',t:'Over',h:`
<section class="sec"><div class="kol stapel-l">
 <h1>Hoi, ik ben Arko.</h1>
 <p class="intro">Ik help mensen grote levenskeuzes te maken die standhouden, ook financieel. Ik speelde rugby voor Nederland en haalde in mijn loopbaan ruim 250 miljoen euro op voor goede doelen. Voor goede doelen werk ik nog steeds, nu bij Het Zeeuwse Landschap.</p>
 <div class="duo"><figure class="pola"><img src="/img/portret3.webp" alt="Portret van Arko Hoondert in een grijs overhemd" width="1026" height="765"></figure><figure class="pola"><img src="/img/touch-rugby.webp" alt="Arko speelt touch rugby in een oranje shirt" width="900" height="600" style="object-position:35% 50%"></figure></div>
</div></section>
<section class="sec"><div class="kol stapel-l">
 <h2>De versie van twintig seconden</h2>
 <ul class="tijd">
  <li><b>2005 tot 2011</b><span>Rugbyinternational. Studie gehaald met de hakken over de sloot, altijd blut.</span></li>
  <li><b>2011 tot 2021</b><span>Fondsenwerving voor KiKa, PeerWorks en KWF.</span></li>
  <li><b>2021 tot 2025</b><span>MBA gehaald, bij een crowdfundingplatform meer dan 80 organisaties geholpen, gespeeld op het WK Touch van 2024, cursussen ontwikkeld.</span></li>
  <li><b>2025 tot nu</b><span>Financieel levensplanner.</span></li>
  <li><b>2027</b><span>Mijn boek Keuzes die standhouden verschijnt.</span></li>
 </ul>
</div></section>
<section class="sec"><div class="kol stapel-l">
 <h2>De versie van twee minuten</h2>
 <div class="essay">
 <p>Van 2005 tot 2011 speelde ik in het nationale rugbyteam. Mijn studie haalde ik met de hakken over de sloot, en aan het eind van elke maand was mijn rekening leeg. Talent had ik genoeg. Een plan had ik niet.</p>
 <p>Ik ging op reis van Vancouver naar Buenos Aires, en daarna ging ik de fondsenwerving in. Eerst voor Stichting KiKa, toen met mijn eigen adviesbureau PeerWorks, dat ik in 2014 oprichtte en waaruit ik in 2017 werd uitgekocht. Daarna groeide ik door tot in het managementteam van KWF. Van buiten klopte alles: een appartement in Amsterdam, een goed salaris, ereklasse rugby.</p>
 <p>In 2021 stopte ik bij KWF. Ik had carrière gemaakt in een rol die me was aangeboden, maar die mij niet diende. Ik wilde dichter bij mensen werken en hen helpen keuzes te maken die standhouden. Goede doelen liet ik niet los: in 2023 hielp ik bij een crowdfundingplatform meer dan 80 organisaties.</p>
 <p>In 2025 ging ik terug naar Zeeland om voor mijn oma te zorgen. Toen kwam de vraag terug die ik jaren had weggeduwd: waarvoor doe je het? Ik schoolde me om tot financieel levensplanner.</p>
 <p>Vandaag help ik mensen hun leven plannen, meestal samen met hun partner. Ik schrijf mijn boek, ik maak de online cursus Jouw Financieel Levensplan en ik help twee dagen per week Het Zeeuwse Landschap. Ik woon in de Helmersbuurt in Amsterdam en bouw een huisje op het Zeeuwse platteland. Mijn inkomen is niet beter dan vroeger. Mijn leven wel.</p>
 </div>
 <div class="fotos">
  <figure class="pola"><img src="/img/coach-tovaal.webp" alt="Arko coacht zijn team in overhemd en stropdas" style="object-position:52% 40%"><figcaption>Coach bij Tovaal.</figcaption></figure>
  <figure class="pola"><img src="/img/brommer.webp" alt="Een oude brommer vol kampeerspullen aan het water" width="506" height="900" style="object-position:50% 68%"><figcaption>Ingepakt voor een tocht.</figcaption></figure>
  <figure class="pola"><img src="/img/schaakbord.webp" alt="Een schaakbord met een partij halverwege op een houten tafel" width="768" height="768"><figcaption>Dol op kaart- en bordspellen.</figcaption></figure>
 </div>
</div></section>
${slot('nl')}`};

P.essays={lang:'nl',t:'Essays',h:`
<section class="sec"><div class="kol stapel-l">
 ${lijstkop('nl')}
</div></section>`};

P.essay={lang:'nl',t:'Essay',hoort:'essays',h:`
<article class="sec"><div class="kol">
 <a class="terug" href="#essays">← Alle essays</a>
 <div class="c stapel" style="margin-top:40px"><h1>Niet in december.</h1><p class="dek">Over het grote moment dat zelden komt, en het kleine dat wel kan.</p><p class="meta">#23 · 13 december 2026 · 4 minuten lezen</p></div>
 <hr class="kort">
 <div class="essay">
 <p>De brief van het pensioenfonds ligt al drie weken op de vensterbank. Hij is open, maar niet gelezen. Er staat iets in over het nieuwe pensioen, en dat klinkt als iets waar je voor moet gaan zitten.</p>
 <p>Hij werkt in loondienst, ze hebben twee kinderen en elke week is vol. Dus spreken ze af dat ze er in de kerstvakantie goed voor gaan zitten. Een avond met koffie, alle papieren op tafel, en dan in één keer alles bijwerken. Dat voelt verantwoordelijk. Maar december loopt vol met een kerstviering op school en een borrel op het werk. Dus pakt zij op een dinsdagavond, terwijl de pasta kookt, de brief toch van de vensterbank. Een kwartier later is hij gelezen. Er staat één ding in dat ze kunnen afvinken, en één vraag die ze opschrijven voor later.</p>
 <p><b style="font-weight:500;color:var(--ink)">De grote avond is nooit gekomen. Het kleine moment wel.</b></p>
 <p>Wie zijn geldzaken bewaart voor één grote avond, maakt ze groter dan ze zijn. Hoe groter de klus lijkt, hoe meer rust je denkt nodig te hebben om eraan te beginnen. Die rust komt zelden in december, en in januari ook niet. Ondertussen komt er elke maand iets bij: een brief of een vraag die je even parkeert. De stapel groeit, en de stapel maakt de avond nog groter.</p>
 <p>Het werkt zoals de afwas. Wie na het eten even de pannen doet, is in tien minuten klaar. Wie alles laat staan tot het weekend, vindt een aanrecht vol aangekoekte pannen en een zondagmiddag die al weg is voordat hij begint. Er kwam niet meer vaat bij. Hij werd alleen zwaarder door te wachten.</p>
 <p>Mijn eigen rust met geld kwam niet uit één grote beslissing. Ze kwam uit iets kleins: elke maand iets opzij zetten en dat ritme vasthouden. Stil, terwijl het leven gewoon doorging. Als ik ergens spijt van heb, is het niet dat ik op een groot moment te weinig deed. Het is dat ik niet eerder begon. Ik had eerder een huis kunnen kopen.</p>
 <p>Een kwartier per maand is genoeg. Wie zegt dat hij dat niet heeft, heeft het niet over tijd.</p>
 <p>Hij heeft het over iets anders. Over een brief die je liever niet leest, omdat je bang bent voor wat erin staat. Of over het gevoel dat je er verstand van moet hebben voordat je mag kijken. Dat is menselijk. Alleen wordt het niet kleiner door het te laten liggen.</p>
 <p>Dat betekent niet dat een kwartier alles oplost. Wie niet weet waar hij naar kijkt, kan een kwartier lang naar een afschrift staren zonder iets te zien. En wie veel automatisch heeft geregeld, heeft juist minder aandacht nodig. Allebei waar. Maar automatisch regelen is al een ritme. Het kwartier is er om te kijken of dat ritme nog past bij het leven dat je nu leidt. Weet je niet waar je naar kijkt, dan is je eerste kwartier voor één vraag: wat wil ik begrijpen?</p>
 <p>De vraag van deze week is dus niet: wat is het plan voor volgend jaar? Maar: wat doe ik elke maand, ook als er geen plan is?</p>
 <p>Zet deze week één kwartier in je agenda, op een vaste dag in de maand. De eerste dinsdag na het eten, bijvoorbeeld. Kijk wat er de afgelopen maand veranderde en schrijf één vraag op voor de volgende keer. Heb je minder tijd, open dan vandaag die ene brief die al langer dan een week ligt.</p>
 <p>Niet in december dus. Gewoon de eerste dinsdag van januari, en daarna die van februari. De afwas wacht ook niet op december.</p>
 </div>
 <p class="klein" style="margin-top:28px">Algemene informatie, geen persoonlijk advies. Regels en bedragen kunnen sindsdien zijn veranderd.</p>
 <div class="blok stapel" style="margin-top:44px"><p class="lab">Keuzes die standhouden</p><h2 style="font-size:28px">Krijg elke zaterdag het volgende essay.</h2><p>Eén keuze, één inzicht en één stap. Om te lezen met je koffie erbij.</p>${mail('m-essay','Aanmelden')}${vrij('nl')}</div>
 <p class="ui" style="margin-top:28px">Liever samen kijken naar jouw situatie? <a href="#levensplanning">Bekijk levensplanning</a>.</p>
 <p style="margin-top:28px;display:flex;justify-content:space-between"><a class="terug" href="#essays">← Alle essays</a><a class="terug" href="#essay" data-top="1">Terug naar boven ↑</a></p>
</div></article>`};

const omslag=(soort,titel,onder='Arko Hoondert')=>`<div class="omslag" aria-hidden="true"><small>${soort}</small><b>${titel}</b><span>${onder}</span></div>`;
const gids=(lab,titel,zin,ga,href)=>`<div class="gids"><p class="lab">${lab}</p><h3>${titel}</h3><p>${zin}</p><a class="ga" href="${href}">${ga} →</a></div>`;
const RIMG={'De drie levensvragen':'drie-levensvragen','Als ik er niet meer ben':'als-ik-er-niet-meer-ben','De 4R-scan':'4r-scan','Weet jij wat je wil?':'weet-jij-wat-je-wil','Staying for good':'staying-for-good','Wanneer kan ik stoppen?':'wanneer-kan-ik-stoppen','Wat wil ik nalaten?':'wat-wil-ik-nalaten','Je kind helpen':'je-kind-helpen'};
const kaartje=(soort,lab,titel,zin,ga,href)=>`<li><a class="rkaart" href="${href}"><img class="rimg" src="/img/r-${RIMG[titel]}.webp" alt="" width="600" height="800" loading="lazy"><p class="lab">${lab}</p><h3>${titel}</h3><p>${zin}</p><span class="ga">${ga} →</span></a></li>`;
// Een kaartje komt op de pagina als het Kit-formulier bestaat (Weet jij wat je wil? heeft er geen nodig) en het stuk niet in NIET_IN_OVERZICHT staat (zie boven).
const KAARTEN=[
 ['alsIkErNietMeerBen',kaartje('Invuloverzicht','Je naasten','Als ik er niet meer ben','Zet in één avond op papier waar alles ligt en wie wat moet weten.','Vraag het overzicht aan','/resources/als-ik-er-niet-meer-ben/')],
 ['stoppen',kaartje('E-mailcursus','Je werk','Wanneer kan ik stoppen?','Vijf korte lessen: wat wil je met je tijd, wat komt er later binnen en wat heb je nodig?','Start de cursus','/resources/wanneer-kan-ik-stoppen/')],
 ['weetJijWatJeWil',kaartje('Oefening','Je leven','Weet jij wat je wil?','Tien vragen die met opzet te ver gaan, en een belofte aan jezelf en je naasten. Kost je ongeveer een half uur.','Doe de gratis oefening','/weet-jij-wat-je-wil/')],
 ['scan',kaartje('Scan','Vóór een grote keuze','De 4R-scan','Twaalf stellingen, drie minuten. Je ziet waar je begint voordat je beslist over stoppen, helpen of verhuizen, en wat je deze week kunt doen.','Doe de gratis scan','/4r-scan/')],
 ['drieLevensvragen',kaartje('Werkblad','Je leven','De drie levensvragen','Eén cijfer en drie vragen over waar je voor leeft. Voordat het over geld gaat.','Download het gratis werkblad','/resources/de-drie-levensvragen/')],
 ['nalaten',kaartje('Vragenlijst','Je nalatenschap','Wat wil ik nalaten?','Tien vragen voor je naar de notaris gaat.','Vraag de vragenlijst aan','/resources/wat-wil-ik-nalaten/')],
 ['kindHelpen',kaartje('Gespreksleidraad','Je kinderen','Je kind helpen','Acht vragen voordat je een bedrag noemt, zonder jezelf tekort te doen.','Vraag de leidraad aan','/resources/je-kind-helpen/')],
].filter(([k])=>(KIT[k]||k==='weetJijWatJeWil')&&!NIET_IN_OVERZICHT.includes(k)).map(([,h])=>h);
const TELWOORD=['Geen','Eén','Twee','Drie','Vier','Vijf','Zes'][KAARTEN.length];
P.resources={lang:'nl',t:'Resources',h:`
<section class="sec"><div class="kol c stapel">
 <p class="lab">Wat ik voor je maakte</p>
 <h1 class="rkop">Resources voor keuzes<br>die standhouden.</h1>
 <p class="intro">${TELWOORD} gratis hulpmiddelen en een online cursus om je leven en je geld zelf op een rij te zetten.</p>
</div></section>
<section class="sec rblok"><div class="breed">
 <div class="c stapel"><h2>Begin met iets gratis.</h2><p class="mute">Iets bruikbaars waar je vandaag mee aan de slag kunt.</p></div>
 <ul class="rkaarten">
  ${KAARTEN.join('\n  ')}
 </ul>
</div></section>
<section class="sec rblok"><div class="breed rcursus">
 <a class="rimg groot" href="#cursus" aria-hidden="true" tabindex="-1"><img src="/img/r-jouw-financieel-levensplan.webp" alt="" width="600" height="800"></a>
 <div class="stapel">
  <p class="lab">Online cursus · eigen tempo</p>
  <h2>Maak je eigen levensplan, in je eigen tempo.</h2>
  <p>Een cursus om je plan voor de komende tien tot twintig jaar zelf te maken. Eerst hoe je wilt leven, dan wat dat betekent voor je geld. Alleen of samen met je partner.</p>
  <p class="meta">15 workshops op video · 1 werkboek dat meerekent · eigen tempo</p>
  <p><a class="knop" href="#cursus">Bekijk Jouw Financieel Levensplan →</a></p>
  <p class="klein">Heb je de cursus al? <a href="#leer-start">Open hem hier</a>.</p>
 </div>
</div></section>
${ARTIKELEN.length?`<section class="sec rblok" id="artikelen"><div class="kol">
 <div class="c stapel"><h2>Artikelen.</h2><p class="mute">Grote vragen over geld en leven, met de regels en bedragen van nu.</p></div>
 <ul class="lijst artlijst">
  ${ARTIKELEN.map(a=>`<li><h3><a href="${a.pad}">${a.titel}</a></h3><p>${a.kaart}</p></li>`).join('\n  ')}
 </ul>
</div></section>
`:''}<section class="sec rblok"><div class="kol c stapel">
 <h2>Eén les, elke zaterdag.</h2>
 <p class="mute">Over keuzes die standhouden, ook financieel.</p>
 <p><a class="pijl" href="#essays">Ontvang het zaterdagessay →</a></p>
</div></section>`};

P.download={lang:'nl',t:'Downloadpagina',kaal:true,hoort:'resources',h:`
<section class="sec"><div class="breed c stapel-l">
 <span class="pil">Een gratis werkblad van Arko Hoondert</span>
 <h1 style="max-width:950px;margin-inline:auto;font-size:clamp(36px,5.2vw,60px)">Waar leef je eigenlijk voor, voordat het over geld gaat?</h1>
 <p class="intro" style="max-width:640px;margin-inline:auto">Eén cijfer en drie vragen op twee A4'tjes. Het werkblad waarmee elk levensplan bij mij begint.</p>
 <p class="lijnen">Lees mee met ruim 700 anderen</p>
 <div>${mail('m-dl','Stuur mij het gratis werkblad')}<p class="klein" style="margin-top:10px">Je krijgt het werkblad en elke zaterdag mijn essay. Afmelden kan altijd.</p></div>
</div></section>
<section class="sec"><div class="breed dlgrid">
 <div><img class="dlimg" src="/img/r-drie-levensvragen.webp" alt="Het werkblad De drie levensvragen als ringschrift" width="600" height="800"></div>
 <div class="stapel-l">
  <h2>Wat erin staat</h2>
  <ol class="inhoud">
   <li><span>Eén cijfer: hoe tevreden ben je nu, van 1 tot 10?</span></li>
   <li><span>Stel dat je geld genoeg hebt. Hoe leef je dan?</span></li>
   <li><span>Stel dat je nog vijf tot tien jaar hebt. Wat verander je?</span></li>
   <li><span>Stel dat je nog 24 uur hebt. Wat had je nog willen doen, en met wie?</span></li>
  </ol>
  <p class="klein">De drie levensvragen zijn ontleend aan George Kinder.</p>
 </div>
</div></section>
<section class="sec"><div class="kol stapel-l">
 <div class="bio"><img src="/img/vierkant.webp" alt="Arko Hoondert" width="90" height="90"><div class="stapel"><p>Ik ben Arko Hoondert, financieel levensplanner in Amsterdam en Zeeland. Ik help mensen grote levenskeuzes te maken die standhouden, ook financieel. Elk plan dat ik maak, begint met deze drie vragen, omdat je pas weet wat je geld moet doen als je weet waar je voor leeft.</p><p class="handtekening">Arko</p></div></div>
</div></section>
<section class="sec"><div class="breed c stapel-l">
 <h2>Begin met een kwartier.</h2>
 ${mail('m-dl2','Stuur mij het gratis werkblad')}
</div></section>`};

// Levensplanning: opbouw naar justinwelsh.me/chat (wens Arko 28 dec 2026). Wat je kunt verwachten, over mij, wat ik doe en niet doe,
// ervaringen, hoe het werkt, wat het kost en veelgestelde vragen. Alle prijzen staan meteen in beeld, zonder prijshulp.
// Bewust zonder links naar gratis hulpmiddelen, essays of nieuwsbrief: wie hier is, moet een kennismaking plannen (Arko 28 dec 2026).
// Kort en bondig (Arko 28 dec 2026).
const WEL=['Stoppen of minder werken','Je kinderen helpen','Je huis aflossen, of toch die camper','Nalaten en je testament voorbereiden','Uit elkaar gaan'];
const NIET=['Boekhouder','Hypotheekadviseur','Verzekeraar','Vermogensbeheerder','Notaris','Executeur'];
// Ervaringen van klanten: [tekst, naam zoals de klant hem wil, maand en jaar]. Alleen echte, met toestemming via vertel.arkohoondert.nl.
// Zolang de lijst leeg is, staat het blok niet op de pagina.
const ERVARINGEN=[];
// Sterren onder de naam: {score:5, aantal:3, bron:'Trustpilot', url:'https://nl.trustpilot.com/review/arkohoondert.nl'}.
// Alleen het echte gemiddelde van de bron. Zolang dit null is, staan er geen sterren op de pagina.
const STERREN=null;
const sterRij=n=>`<span class="lpster" aria-hidden="true">${[1,2,3,4,5].map(i=>`<svg viewBox="0 0 24 24"${i<=Math.round(n)?' class="vol"':''}><path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4L2.8 9.5l6.4-.8z"/></svg>`).join('')}</span>`;
const icoon=d=>`<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const volglinks=`<p class="lpvolg"><a href="mailto:info@arkohoondert.nl" aria-label="Mail Arko Hoondert" title="E-mail">${icoon('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.500 7l8.500 6 8.500-6"/>')}</a><a href="https://signal.me/#p/+31651739714" target="_blank" rel="noopener" aria-label="Stuur Arko Hoondert een bericht via Signal" title="Signal">${icoon('<path stroke-dasharray="3.200 2.100" stroke-linecap="butt" d="M12 2.800a9.200 9.200 0 1 1-4.300 17.300L3 21l.9-4.700A9.200 9.200 0 0 1 12 2.800z"/><path fill="currentColor" stroke="none" d="M12 5.800a6.200 6.200 0 1 1-3 11.600l-2.600.6.600-2.600A6.200 6.200 0 0 1 12 5.800z"/>')}</a><a href="https://wa.me/31651739714" target="_blank" rel="noopener" aria-label="Stuur Arko Hoondert een bericht via WhatsApp" title="WhatsApp">${icoon('<path d="M12 3a9 9 0 1 1-4.400 16.900L3 21l1.200-4.500A9 9 0 0 1 12 3z"/><path d="M8.700 8.200c.3-.5 1-.5 1.200 0l.6 1.400c.1.300 0 .6-.2.800l-.5.6c.6 1.300 1.700 2.400 3.100 3l.6-.6c.2-.2.5-.3.800-.2l1.400.7c.5.2.5.900.1 1.200-.7.700-1.700.9-2.600.6-2.300-.7-4.100-2.500-4.900-4.900-.3-.9-.2-1.900.4-2.600z"/>')}</a><a href="https://www.linkedin.com/in/arkohoondert/" target="_blank" rel="noopener" aria-label="Arko Hoondert op LinkedIn" title="LinkedIn">${icoon('<rect x="3.5" y="3.5" width="17" height="17" rx="2"/><path d="M8 10.5v6M8 7.4v.1M12 16.5v-6M12 13.200c0-3.400 4.200-3.600 4.200-.4v3.700"/>')}</a><a href="https://www.instagram.com/arkohoondert/" target="_blank" rel="noopener" aria-label="Arko Hoondert op Instagram" title="Instagram">${icoon('<rect x="3.5" y="3.5" width="17" height="17" rx="4.5"/><circle cx="12" cy="12" r="4"/><path d="M16.800 7.200v.1"/>')}</a></p>`;
const DRIELEVENS=[
 ['lang','Lang leven','Ze worden ouder dan gedacht.','Paul bouwt als dga zelf zijn pensioen op. Met een dag minder werk komen ze rond, als er genoeg in de bv blijft en hun uitgaven niet meegroeien.','Paul kiest zijn vrije dag. Ze spreken af welk geld in de bv voor later is.'],
 ['kort','Kort leven','Een van de twee overlijdt.','Hun testament is van voor de geboorte van hun dochter. Niemand weet waar de papieren liggen, of wat er met de bv moet gebeuren.','Ze gaan naar de notaris en leggen alles op één plek.'],
 ['rot','Rot leven','Een van de twee wordt langdurig ziek.','Ingrid is verzekerd via haar werk. Voor Paul is niets geregeld. Valt hij uit, dan moet het geld uit de bv en hun spaargeld komen.','Ze bespreken hun vangnet met een adviseur met vergunning.']];

P.levensplanning={lang:'nl',t:'Levensplanning',h:`
<section class="sec lpboven"><div class="breed lptwee">
 <div class="lpprofiel"><div class="lpfoto"><img src="/img/vierkant.webp" alt="Arko Hoondert" width="800" height="800"></div><div><p class="lpnaam">Arko Hoondert</p><p class="lprol">Financieel levensplanner</p>${STERREN?`<p class="lpscore"><a href="${STERREN.url}" target="_blank" rel="noopener">${sterRij(STERREN.score)}<span>${String(STERREN.score).replace('.',',')} van 5, ${STERREN.aantal} ${STERREN.aantal===1?'beoordeling':'beoordelingen'} op ${STERREN.bron}</span></a></p>`:''}</div>${volglinks}</div>
 <div class="lprechts">
  <div class="lpkaart" id="kennismaking"><p class="lab">Aan tafel of via video</p><h1>Financiële levensplanning</h1><p>Loop je rond met een grote keuze over je werk, je huis, je kinderen of wat je nalaat? Samen maken we één plan. Eerst hoe je wilt leven, dan je geld.</p>
   <dl class="lpprijs"><div><dt>Kennismaking</dt><dd>20 minuten, gratis</dd></div><div><dt>Financieel Levensplan</dt><dd>Vanaf € 3.500 <span>incl. btw</span></dd></div></dl>
   <a class="knop lpbreed" href="${BOOK}"><span>Plan een gratis kennismaking</span><span aria-hidden="true">→</span></a></div>
  <div class="stapel" id="verwachten"><h2>Wat je kunt verwachten</h2>
   <p><b class="vet">Na de kennismaking</b> weet je of een plan je helpt en wat het kost. Je vertelt wat er speelt, ik stel vooral vragen.</p>
   <p><b class="vet">Na je Financieel Levensplan</b> weet je wat je wilt, wat er kan en wat je als eerste regelt. Je krijgt een plan in het kort, een to-do-lijst en een naslaggids.</p>
   <p><a class="pijl" href="#levensplan-voorbeeld">Bekijk het voorbeeld van Ingrid en Paul →</a></p></div>
 </div>
</div></section>
<section class="sec lps" id="wie"><div class="breed">
 <h2>Over mij</h2>
 <div class="lpover">
  <div class="stapel"><p>Ik ben financieel levensplanner. Ik reken je plannen door en leg elke grote keuze langs drie levens: een lang, een kort en een rot leven. Over die manier van kiezen schrijf ik het boek Keuzes die standhouden, dat in 2027 verschijnt.</p><p>Ik heb een MBA en zat in het managementteam van KWF. In mijn loopbaan haalde ik ruim 250 miljoen euro op voor goede doelen. Twee dagen per week help ik Het Zeeuwse Landschap met het werven van grote giften en nalatenschappen. In je plan raad ik geen goed doel aan.</p><p>In 2021 stopte ik zelf met een baan waarin van buiten alles klopte. Ik weet dus hoe zo’n keuze voelt.</p><p>Ik speelde rugby voor Nederland en was daarna coach. Zo zit ik ook aan tafel: ik vraag door, ik zeg eerlijk wat ik zie, jij kiest.</p></div>
  <div class="lprij"><div class="lpdoen"><h3>Wat ik doe</h3><p class="klein">Dingen waar ik je bij help:</p><ul>${WEL.map(z=>`<li>${z}</li>`).join('')}</ul></div>
  <div class="lpdoen"><h3>Wat ik niet doe</h3><p class="klein">Het werk van een:</p><ul>${NIET.map(z=>`<li>${z}</li>`).join('')}</ul><p class="klein lpwft">Heb je een van deze mensen nodig? Dan bereid ik je voor en verwijs ik je door. Ik verkoop geen producten, krijg geen provisie en heb geen vergunning op grond van de Wft.</p></div></div>
 </div>
</div></section>
${ERVARINGEN.length?`<section class="sec lps" id="ervaringen"><div class="breed stapel-l">
 <h2>Wat mensen over mij zeggen</h2>
 ${ERVARINGEN.map(([z,n,d])=>`<figure class="sp-quote"><blockquote>${z}</blockquote><figcaption class="klein">${n}, ${d}</figcaption></figure>`).join('\n ')}
 <p class="klein">Gedeeld met toestemming.</p>
</div></section>
`:''}<section class="sec lps" id="werkwijze"><div class="breed">
 <h2>Hoe het werkt</h2>
 <ol class="lpstappen">
  <li><h3>Kennismaking</h3><p>Twintig minuten via video. Gratis.</p></li>
  <li><h3>Inventarisatie</h3><p>Eerst je leven, dan je geld. Bij jou thuis of via video.</p></li>
  <li><h3>Keuzegesprek</h3><p>Elke keuze naast een lang, een kort en een rot leven.</p></li>
  <li><h3>Je plan op papier</h3><p>Twee weken later kijken we of het standhoudt.</p></li>
 </ol>
</div></section>
<section class="sec lps" id="tarieven"><div class="breed stapel-l">
 <h2>Wat het kost</h2>
 <div class="lptwee">
  <div class="stapel"><p>Een vaste prijs, vooraf op papier. Alle gesprekken, het rekenwerk en je plan zitten erin.</p>
   <p><b class="vet">Overzichtelijk:</b> één huishouden, één woning, en een inkomen en pensioen die je kunt overzien.</p>
   <p><b class="vet">Er speelt meer:</b> bijvoorbeeld een samengesteld gezin, een scheiding, meer woningen, een holding of geld in het buitenland.</p>
   <p>In de kennismaking hoor je welke prijs voor jou geldt. Die verandert daarna niet.</p></div>
  <div><table class="ptab"><thead><tr><th>Je inkomen</th><th class="n">Overzichtelijk</th><th class="n">Er speelt meer</th></tr></thead><tbody>
   <tr><td>In loondienst of met pensioen</td><td class="n" data-l="Overzichtelijk">€ 3.500<span class="ex">€ 2.893 excl. btw</span></td><td class="n" data-l="Er speelt meer">€ 4.500<span class="ex">€ 3.719 excl. btw</span></td></tr>
   <tr><td>Met een eenmanszaak</td><td class="n" data-l="Overzichtelijk">€ 4.550<span class="ex">€ 3.760 excl. btw</span></td><td class="n" data-l="Er speelt meer">€ 6.000<span class="ex">€ 4.959 excl. btw</span></td></tr>
   <tr><td>Met een bv</td><td class="n" data-l="Overzichtelijk">€ 5.808<span class="ex">€ 4.800 excl. btw</span></td><td class="n" data-l="Er speelt meer">€ 9.075<span class="ex">€ 7.500 excl. btw</span></td></tr>
  </tbody></table><p class="klein" style="margin-top:14px">Grote bedragen zijn inclusief btw. <a href="/prijslijst-arko-hoondert.pdf" target="_blank" rel="noopener">Download de prijslijst (pdf)</a></p></div>
 </div>
 <div class="vragen">
 <details id="ander-aanbod"><summary>Heb je geen heel plan nodig?</summary><div class="stapel">
  <p>Vaak is het Levensplan de basis die je nodig hebt. Wil je toch eerst één vraag of één keuze uitzoeken, dan kan dat bij uitzondering, in overleg.</p>
  <p>Begin met een gratis kennismaking van twintig minuten. We kijken samen wat er speelt en wat je nodig hebt. Daarna krijg je een voorstel met een vaste prijs, of een budget met een plafond. Mijn uurtarief is €&nbsp;200 inclusief btw (€&nbsp;165 exclusief btw).</p>
  <p><a class="knop" href="${BOOK}">Plan een gratis kennismaking</a></p>
 </div></details>
 <details id="daarna"><summary>Na je plan: een vaste planner, vanaf €&nbsp;135 per maand</summary><div class="stapel">
  <p>Een plan klopt op de dag dat het af is. Daarna verandert je leven, en de regels ook. Als je plan er ligt, kun je kiezen voor:</p>
  <div class="tabel"><table><tbody>
  <tr><td><b style="font-weight:500;color:var(--ink)">Jaarbegeleiding</b><br>Eén jaargesprek, je plan opnieuw doorgerekend, vragen tussendoor.</td><td class="n">€ 135 per maand<span class="ex">€ 112 excl. btw</span></td></tr>
  <tr><td><b style="font-weight:500;color:var(--ink)">Huisplanner</b><br>Twee gesprekken per jaar, één kantelmoment doorgerekend, en ik bereid je gesprekken met notaris, fiscalist en accountant voor.</td><td class="n">€ 345 per maand<span class="ex">€ 285 excl. btw</span></td></tr>
  <tr><td><b style="font-weight:500;color:var(--ink)">Familieplanner</b><br>Vier gesprekken per jaar, één familiegesprek met je kinderen, je adviseurs op één lijn. Hulp bij calamiteiten tot tien uur per jaar, daarna € 200 per uur. Hooguit zes families tegelijk.</td><td class="n">€ 995 per maand<span class="ex">€ 822 excl. btw</span></td></tr>
 </tbody></table></div>
  <p class="klein">Inclusief btw. Een abonnement loopt eerst een jaar. Stop je eerder, dan betaal je het werk dat gedaan is en de kosten die al gemaakt zijn. Daarna kun je elke maand opzeggen. Betaal je per jaar, dan betaal je tien maanden.</p>
  <h3>Wat je bij elk abonnement krijgt</h3>
  <div class="vt-wrap"><table class="vt"><thead><tr><th></th><th>Jaarbegeleiding</th><th>Huisplanner</th><th>Familieplanner</th></tr></thead><tbody><tr class="g"><th colspan="4" scope="colgroup">Gesprekken</th></tr><tr><th scope="row">Gesprekken per jaar</th><td>1</td><td>2</td><td>4</td></tr><tr><th scope="row">Samen met je partner</th><td><span class="v">✓<span class="verborgen"> Inbegrepen</span></span></td><td><span class="v">✓<span class="verborgen"> Inbegrepen</span></span></td><td><span class="v">✓<span class="verborgen"> Inbegrepen</span></span></td></tr><tr><th scope="row">Familiegesprek met je kinderen</th><td><span class="no">·<span class="verborgen"> Niet</span></span></td><td><span class="no">·<span class="verborgen"> Niet</span></span></td><td>1 per jaar</td></tr><tr><th scope="row">Gesprek voor je volwassen kinderen</th><td><span class="no">·<span class="verborgen"> Niet</span></span></td><td><span class="no">·<span class="verborgen"> Niet</span></span></td><td>1 per kind per jaar, tot 3 kinderen</td></tr><tr class="g"><th colspan="4" scope="colgroup">Je plan</th></tr><tr><th scope="row">Plan opnieuw doorgerekend</th><td>Elk jaar</td><td>Elk jaar</td><td>Na elke wijziging</td></tr><tr><th scope="row">Naslaggids bijgewerkt</th><td><span class="v">✓<span class="verborgen"> Inbegrepen</span></span></td><td><span class="v">✓<span class="verborgen"> Inbegrepen</span></span></td><td><span class="v">✓<span class="verborgen"> Inbegrepen</span></span></td></tr><tr><th scope="row">Kantelmomenten doorgerekend</th><td><span class="no">·<span class="verborgen"> Niet</span></span></td><td>1 per jaar, tot 8 uur</td><td>Zodra ze spelen</td></tr><tr><th scope="row">Seintje als nieuwe regels je plan raken</th><td><span class="v">✓<span class="verborgen"> Inbegrepen</span></span></td><td><span class="v">✓<span class="verborgen"> Inbegrepen</span></span></td><td><span class="v">✓<span class="verborgen"> Inbegrepen</span></span></td></tr><tr class="g"><th colspan="4" scope="colgroup">Regelen</th></tr><tr><th scope="row">Testament en levenstestament nagelopen</th><td>Om de drie jaar</td><td>Elk jaar</td><td>Elk jaar</td></tr><tr><th scope="row">Geefplan voor het goede doel bijgehouden</th><td><span class="no">·<span class="verborgen"> Niet</span></span></td><td>Op verzoek</td><td><span class="v">✓<span class="verborgen"> Inbegrepen</span></span></td></tr><tr><th scope="row">Bedrijf en opvolging</th><td>Meegenomen</td><td>Meegenomen</td><td>Bijgehouden en voorbereid</td></tr><tr><th scope="row">Schenken en overdragen aan de volgende generatie</th><td><span class="no">·<span class="verborgen"> Niet</span></span></td><td>Meegenomen</td><td>Uitgewerkt en bijgehouden</td></tr><tr><th scope="row">Zorg voor ouders die ouder worden</th><td><span class="no">·<span class="verborgen"> Niet</span></span></td><td><span class="no">·<span class="verborgen"> Niet</span></span></td><td><span class="v">✓<span class="verborgen"> Inbegrepen</span></span></td></tr><tr><th scope="row">Ook in het Engels, voor internationals</th><td><span class="v">✓<span class="verborgen"> Inbegrepen</span></span></td><td><span class="v">✓<span class="verborgen"> Inbegrepen</span></span></td><td><span class="v">✓<span class="verborgen"> Inbegrepen</span></span></td></tr><tr class="g"><th colspan="4" scope="colgroup">Je adviseurs</th></tr><tr><th scope="row">Aanschuiven bij notaris, fiscalist of adviseur</th><td><span class="no">·<span class="verborgen"> Niet</span></span></td><td>Wanneer nodig</td><td>Wanneer nodig</td></tr><tr><th scope="row">Sparringpartner bij gesprekken met je adviseurs</th><td><span class="no">·<span class="verborgen"> Niet</span></span></td><td><span class="v">✓<span class="verborgen"> Inbegrepen</span></span></td><td><span class="v">✓<span class="verborgen"> Inbegrepen</span></span></td></tr><tr><th scope="row">Je adviseurs op één lijn met je plan</th><td><span class="no">·<span class="verborgen"> Niet</span></span></td><td><span class="no">·<span class="verborgen"> Niet</span></span></td><td><span class="v">✓<span class="verborgen"> Inbegrepen</span></span></td></tr><tr><th scope="row">Verwijzing naar een adviseur met vergunning als een product nodig is</th><td><span class="v">✓<span class="verborgen"> Inbegrepen</span></span></td><td><span class="v">✓<span class="verborgen"> Inbegrepen</span></span></td><td><span class="v">✓<span class="verborgen"> Inbegrepen</span></span></td></tr><tr class="g"><th colspan="4" scope="colgroup">Bereikbaar</th></tr><tr><th scope="row">Vragen tussendoor via mail, telefoon en app</th><td><span class="v">✓<span class="verborgen"> Inbegrepen</span></span></td><td><span class="v">✓<span class="verborgen"> Inbegrepen</span></span></td><td><span class="v">✓<span class="verborgen"> Inbegrepen</span></span></td></tr><tr><th scope="row">Hulp bij calamiteiten, ook als jij in het buitenland zit</th><td><span class="no">·<span class="verborgen"> Niet</span></span></td><td>Tot 4 uur per jaar</td><td>Tot 10 uur per jaar, daarna € 200 per uur</td></tr><tr><th scope="row">Sparringpartner voor de executeur bij overlijden</th><td><span class="no">·<span class="verborgen"> Niet</span></span></td><td><span class="no">·<span class="verborgen"> Niet</span></span></td><td><span class="v">✓<span class="verborgen"> Inbegrepen</span></span></td></tr><tr><th scope="row">Antwoord binnen</th><td>Een week</td><td>Drie werkdagen</td><td>Eén werkdag</td></tr><tr><th scope="row">Bij een calamiteit</th><td><span class="no">·<span class="verborgen"> Niet</span></span></td><td>Binnen één werkdag</td><td>Dezelfde dag, ook in het weekend</td></tr></tbody></table></div><p class="klein">Meer nodig, bijvoorbeeld voor meerdere generaties of een familiebedrijf? Dan maken we een abonnement op maat.</p>
 </div></details>
 </div>
</div></section>
<section class="sec lps" id="vragen"><div class="breed stapel-l"><div class="vragen"><h2>Veelgestelde vragen</h2><div id="faq"></div></div>
 <div class="stapel"><p><a class="knop" href="${BOOK}">Plan een gratis kennismaking</a></p>
 <p class="klein">Liever bellen? <a href="tel:+31651739714">06 51 73 97 14</a></p></div>
</div></section>`};

// Het voorbeeld van Ingrid en Paul (wens Arko 28 dec 2026: eigen pagina, zodat Levensplanning korter wordt).
// Voor mensen die Arko via LinkedIn kent: veertig minuten kennismaken. Alleen via de link die hij deelt, dus niet in het menu, de sitemap of Google.
P.chat={lang:'nl',t:'Kennismaken',robots:'noindex, follow',h:`
<section class="sec lpboven"><div class="breed lptwee">
 <div class="lpprofiel"><div class="lpfoto"><img src="/img/vierkant.webp" alt="Arko Hoondert" width="800" height="800"></div><div><p class="lpnaam">Arko Hoondert</p><p class="lprol">Financieel levensplanner</p></div>${volglinks}</div>
 <div class="lprechts"><div class="lpkaart"><p class="lab">Via LinkedIn</p><h1>Laten we kennismaken.</h1>
  <p>Op LinkedIn lees je vooral mijn verhaal. Ik ben benieuwd naar dat van jou.</p>
  <p>Jij kiest waar het over gaat: je werk, een keuze waar je over twijfelt, of iets wat we samen kunnen doen.</p>
  <dl class="lpprijs"><div><dt>Gesprek</dt><dd>40 minuten, gratis</dd></div><div><dt>Waar</dt><dd>Google Meet</dd></div></dl>
  <a class="knop lpbreed" href="/contact/" data-afs="chat"><span>Kies een moment</span><span aria-hidden="true">→</span></a></div></div>
</div></section>`};

P['levensplan-voorbeeld']={lang:'nl',t:'Voorbeeld van een levensplan',hoort:'levensplanning',h:`
<section class="sec"><div class="kol stapel-l">
 <a class="terug" href="#levensplanning">← Levensplanning</a>
 <div class="stapel"><h1>Voorbeeld van een financieel levensplan</h1><p class="intro">Zo gaat het bij Ingrid en Paul: van de vraag waarmee ze komen tot de keuzes die ze maken.</p>
 <p class="klein">Ingrid en Paul bestaan niet. Hun verhaal is samengesteld uit situaties die vaak voorkomen. Regels en uitkomsten verschillen per situatie.</p></div>
</div></section>
<section class="sec" id="vraag"><div class="kol stapel">
 <h2>Waarmee ze komen</h2>
 <p>Paul heeft een eigen bedrijf met een bv. Ingrid is ontwerper en werkt vier dagen in loondienst. Ze zijn getrouwd sinds 1998 en hebben een dochter van 24 die een huis zoekt.</p>
 <p>Paul wil over vijf jaar een dag minder werken. Ingrid wil hun dochter helpen, maar is bang dat ze dan zelf tekortkomen.</p>
</div></section>
<section class="sec" id="richting"><div class="kol stapel">
 <h2>Eerst: waar leven ze voor?</h2>
 <p>Ze schrijven het ieder apart op. Daarna leggen ze hun zinnen naast elkaar. Er blijft er één over: “Wij leven voor tijd met elkaar en een deur die openstaat.”</p>
</div></section>
<section class="sec" id="drie-levens"><div class="kol stapel-l">
 <div class="stapel"><h2>Dan: houdt het stand?</h2><p>We leggen hun plannen naast drie levens. Kies er een.</p></div>
 <div class="kaart levens" id="levens">
  <div class="lvkeuze" role="tablist" aria-label="Kies een leven">${DRIELEVENS.map(([k,n],i)=>`<button type="button" role="tab" id="lvt-${k}" aria-controls="lv-${k}" aria-selected="${!i}"${i?' tabindex="-1"':''}>${n}</button>`).join('')}</div>
  ${DRIELEVENS.map(([k,n,w,z,d])=>`<div class="lvpaneel" role="tabpanel" id="lv-${k}" aria-labelledby="lvt-${k}"><h3>${n}: ${w[0].toLowerCase()+w.slice(1)}</h3><dl><dt>Wat we zien</dt><dd>${z}</dd><dt>Wat ze doen</dt><dd>${d}</dd></dl></div>`).join('\n  ')}
 </div>
</div></section>
<section class="sec" id="uit-elkaar"><div class="kol stapel">
 <h2>En als ze uit elkaar gaan?</h2>
 <p>Ze trouwden voor 2018 zonder huwelijkse voorwaarden. Dan deel je in principe alles, ook de bv. Ze vinden het allebei goed, en dat hebben ze nu ook tegen elkaar gezegd.</p>
</div></section>
<section class="sec" id="keuzes"><div class="kol stapel-l">
 <div class="stapel"><h2>Wat ze kiezen</h2>
 <p>Paul gaat over vijf jaar vier dagen werken. Hun dochter krijgt een bedrag dat binnen het plan past. Testament en vangnet regelen ze voor de zomer.</p></div>
 <h3>Wat ze in handen krijgen</h3>
 <ul class="lvragen">
  <li><b>Hun plan in het kort.</b> De zin waar ze voor leven, hun keuzes en wat die betekenen in de drie levens.</li>
  <li><b>Hun to-do-lijst.</b> Eerst de notaris en het vangnet van Paul. Daarna alle papieren op één plek.</li>
  <li><b>Hun naslaggids.</b> Wat er geregeld is, ook met de bv, en waarom ze kozen wat ze kozen. Voor henzelf, hun dochter en de notaris.</li>
 </ul>
</div></section>
<section class="sec" id="jouw-plan"><div class="kol stapel">
 <h2>Hoe zou dat van jou eruitzien?</h2>
 <p>Dat hangt af van jouw vraag. In twintig minuten hoor je of een plan je verder helpt en wat het kost. Gratis en via video.</p>
 <p><a class="knop" href="${BOOK}">Plan een gratis kennismaking</a></p>
 <p><a class="pijl" href="/levensplanning/#tarieven">Bekijk eerst de prijzen →</a></p>
</div></section>`};

const FAQ=[
 ['Wat is financiële levensplanning?','Een gewone financiële planning begint bij wat je hebt. Financiële levensplanning begint een stap eerder: waarvoor wil je het? De cijfers komen net zo goed op tafel, alleen niet als eerste. Het plan kijkt tien tot twintig jaar vooruit.'],
 ['Wat krijg ik in handen?','Drie stukken, op papier. Je plan in het kort: wat je wilt, wat je hebt besloten en wat dat betekent. Je to-do-lijst, met de belangrijkste dingen eerst. En je naslaggids: wat er geregeld is en waarom je koos wat je koos, voor jou, je naasten, je notaris en je vermogensbeheerder.'],
 ['Wat kost een financieel planner?','Dat verschilt per planner en per vraag. Bij mij kost een Financieel Levensplan in loondienst of met pensioen € 3.500, of € 4.500 als er meer speelt. Met een eenmanszaak begint het bij € 4.550 en met een bv bij € 5.808. Alle prijzen zijn inclusief btw en staan vooraf vast.'],
 ['Is financiële levensplanning alleen voor mensen met veel geld?','Nee. Het gaat om de keuzes die voor je liggen. Voor wie weinig te kiezen of te regelen heeft, is een heel plan vaak te veel. Dat zeg ik dan ook in de kennismaking.'],
 ['Kan ik samen met mijn partner komen?','Graag zelfs. Veel keuzes maak je samen, dus voer ik de gesprekken met jullie allebei en krijgen jullie allebei alle stukken.'],
 ['Wat is het verschil met een financieel adviseur of mijn bank?','Een adviseur of bank helpt je meestal aan een product. Ik verkoop geen producten, bemiddel niet en ontvang geen provisie, ook niet als ik je doorverwijs. Jij bent de enige die mij betaalt, en wat je betaalt weet je vooraf.'],
 ['Hoe en wanneer betaal ik?','Voor een Levensplan betaal je de helft bij de start en de helft als je plan af is. Kies je daarna een vaste planner, dan betaal je per maand of per jaar.'],
 ['Kan het in het Engels?','Ja. De gesprekken, je plan, je to-do-lijst en je naslaggids kunnen allemaal in het Engels.'],
 ['Waar werk je?','In Amsterdam, in Zeeland en via video, dus overal in Nederland.'],
 ['Wat gebeurt er met mijn gegevens?','Ik behandel alles vertrouwelijk en verwerk niet meer dan nodig is. Een burgerservicenummer verwerk ik nooit.']];

P.cursus={lang:'nl',t:'Online cursus',kaal:true,hoort:'resources',h:`
<section class="sec"><div class="breed c stapel-l">
 <span class="pil">Online cursus</span>
 <h1 style="max-width:900px;margin-inline:auto;font-size:clamp(36px,5vw,58px)">Maak je eigen levensplan, in je eigen tempo.</h1>
 <p class="intro" style="max-width:640px;margin-inline:auto">Jouw Financieel Levensplan: vijftien workshops op video en een werkboek dat voor je meerekent. Alleen of samen met je partner.</p>
 <p><a class="knop" href="#wachtlijst">Zet me op de wachtlijst</a></p>
 <p class="klein">Prijs volgt bij de lancering. <a href="#leer-proef">Bekijk eerst de proefles</a>. Heb je de cursus al? <a href="#leer-start">Open hem hier</a>.</p>
</div></section>
<section class="sec"><div class="kol stapel-l">
 <h2>Voor wie dit is</h2>
 <p>Voor wie zijn leven en geld zelf op een rij wil zetten, en liever zelf rekent dan aan tafel zit. Wil je dat ik met je meedenk over jouw situatie, kijk dan bij <a href="#levensplanning">levensplanning</a>.</p>
 <h2>Wat je doet</h2>
 <ol class="stappen">
  <li><div><b>Je leven.</b> Waar je staat, de drie levensvragen en wat je wilt bereiken.</div></li>
  <li><div><b>Je geld nu.</b> Je huishoudboekje, je balans en potjes, je inkomen later en wat geregeld is.</div></li>
  <li><div><b>Drie levens.</b> Je plan doorgerekend voor een lang, een kort en een rot leven.</div></li>
  <li><div><b>Je plan en je ritme.</b> Je plan op één A4, en een jaarritme waarmee het bij de tijd blijft.</div></li>
 </ol>
 <h2>Wat je krijgt</h2>
 <div class="cijfers"><span><b>15</b>workshops op video</span><span><b>1</b>werkboek, alleen of samen</span><span><b>Daarna</b>Ritme van het Levensplan</span></div>
</div></section>
<section class="sec"><div class="kol stapel-l">
 <div class="bio"><img src="/img/vierkant.webp" alt="Arko Hoondert" width="90" height="90"><p>Ik ben Arko Hoondert, financieel levensplanner. In deze cursus zit dezelfde werkwijze als in mijn persoonlijke trajecten, zodat je het ook zonder mij kunt.</p></div>
 <h2>Vragen</h2>
 <div class="vragen">
  <details><summary>Is dit persoonlijk advies?</summary><div>Nee. De cursus is algemene informatie. Voor jouw situatie is er <a href="#levensplanning">levensplanning</a>.</div></details>
  <details><summary>Kan ik mijn aankoop herroepen?</summary><div>Ja, tot je de cursus opent. Bij het openen kies je er zelf voor om direct te beginnen.</div></details>
  <details><summary>Hoe lang heb ik toegang?</summary><div>Dat leg ik vast voor de lancering.</div></details>
 </div>
</div></section>
<section class="sec" id="wachtlijst"><div class="breed c stapel-l">
 <h2>Hoor als eerste wanneer de cursus opengaat.</h2>
 ${mail('m-cur','Zet me op de wachtlijst','nl',KIT.wachtlijst)}<p class="klein">Je hoort het als eerste wanneer de cursus opengaat. Afmelden kan altijd met één klik.</p>
</div></section>`};

P.boek={lang:'nl',t:'Mijn boek',hoort:'boek',h:`
<section class="sec"><div class="kol c stapel-l">
 <img class="boekfoto" src="/img/boek-nl.webp" alt="Het boek Keuzes die standhouden van Arko Hoondert, in een groene band" width="936" height="1240">
 <div class="stapel"><h1>Keuzes die standhouden</h1><p class="dek">Waarom keuzes die op papier kloppen in het leven omvallen. En de vier poorten waar elke grote keuze doorheen moet.</p></div>
 <p style="text-align:left">Ik schrijf dit boek voor wie voor een grote keuze staat. Stoppen met werken. De kinderen helpen. Het huis aflossen of verkopen. Samen verder of niet. De meeste financiële gesprekken beginnen bij wat je hebt. Dit boek begint bij waar je voor leeft. Het verschijnt in 2027.</p>
 <p style="text-align:left">Tot die tijd verschijnt er elke zaterdag een essay in mijn nieuwsbrief, die dezelfde naam draagt. Het boek is geen bundel van die essays. Ze gaan wel over dezelfde vraag: wat maakt dat een keuze standhoudt?</p>
 <div class="stapel">${mail('m-boek','Sluit je aan bij ruim 700 lezers')}<p class="klein">Je krijgt elke zaterdag het essay, en je hoort als eerste wanneer het boek verschijnt. Afmelden kan altijd met één klik.</p></div>
</div></section>`};


// Printopmaak voor de pdf's van voorwaarden en privacy, zoals het sjabloon Voorwaarden Arko 2027: kalk, kop met naam en adres, voet met titel, versie en paginanummer.
const pdfKop=(titel,versie)=>`<style media="print">@page{size:A4;margin:26mm 20mm 22mm;background:#F6F2EA;@top-left{content:"Arko Hoondert";font:400 15pt Spectral,Georgia,serif;color:#183026;vertical-align:bottom;padding-bottom:5mm;border-bottom:.4pt solid #DCD4C5}@top-right{content:"Tweede Helmersstraat 41-2, 1054 CC Amsterdam\\A info@arkohoondert.nl · arkohoondert.nl\\A KvK 85352012";white-space:pre;text-align:right;font:400 7pt/1.45 'Instrument Sans',sans-serif;color:#4E6256;vertical-align:bottom;padding-bottom:5mm;border-bottom:.4pt solid #DCD4C5}@bottom-left{content:"${titel} · VERSIE ${versie}";font:400 6.5pt 'Instrument Sans',sans-serif;letter-spacing:.15em;color:#4E6256;vertical-align:top;padding-top:4mm;border-top:.4pt solid #DCD4C5}@bottom-right{content:counter(page) " / " counter(pages);font:400 6.5pt 'Instrument Sans',sans-serif;letter-spacing:.15em;color:#4E6256;vertical-align:top;padding-top:4mm;border-top:.4pt solid #DCD4C5}}html,body{background:#F6F2EA!important;-webkit-print-color-adjust:exact;print-color-adjust:exact}.jur>.lab:first-child,.jur .meta{display:none}</style>`;
P.voorwaarden={lang:'nl',t:'Voorwaarden',h:`${pdfKop('ALGEMENE VOORWAARDEN','1.2 · 27 DECEMBER 2026')}
<section class="sec"><div class="kol jur">
 <p class="lab">Juridisch</p>
 <h1>Algemene voorwaarden</h1>
 <p class="meta">Versie 1.2 · 27 december 2026 · <a href="/algemene-voorwaarden-arko-hoondert.pdf">Download als pdf</a> · <a href="/algemene-voorwaarden-arko-hoondert-v1.1.pdf">Vorige versie (1.1)</a></p>
 <p class="intro">Deze algemene voorwaarden gelden voor de dienstverlening van Arko Hoondert, handelend onder de eenmanszaak Arko Hoondert, ingeschreven bij de Kamer van Koophandel onder nummer 85352012 gevestigd aan de Tweede Helmersstraat 41-2, 1054 CC Amsterdam (ook post- en bezoekadres), btw-identificatienummer NL004086452B40, e-mail info@arkohoondert.nl.</p>
 <nav class="inhoud-jur" aria-label="Inhoud"><p class="lab">Inhoud</p><ol><li><a href="#va-1">1. Begrippen</a></li><li><a href="#va-2">2. Toepasselijkheid en terhandstelling</a></li><li><a href="#va-3">3. Wat de dienst is en niet is</a></li><li><a href="#va-4">4. Wat partijen van elkaar mogen verwachten</a></li><li><a href="#va-5">5. Gesprekken: plannen, verzetten en annuleren</a></li><li><a href="#va-6">6. Prijs en betaling</a></li><li><a href="#va-7">7. Bedenktijd voor consumenten</a></li><li><a href="#va-8">8. Abonnement</a></li><li><a href="#va-9">9. Einde van de opdracht</a></li><li><a href="#va-10">10. Vertrouwelijkheid, gegevens en hulpmiddelen</a></li><li><a href="#va-11">11. Intellectueel eigendom</a></li><li><a href="#va-12">12. Aansprakelijkheid</a></li><li><a href="#va-13">13. Overmacht</a></li><li><a href="#va-14">14. Klachten, toepasselijk recht en geschillen</a></li><li><a href="#va-15">15. Wijziging van deze voorwaarden</a></li></ol></nav>
 <section class="artikel" id="va-1"><h2><span>Artikel 1</span>Begrippen</h2><div class="lid"><b>1.1</b><p>Opdrachtnemer: Arko Hoondert, handelend onder de eenmanszaak Arko Hoondert.</p></div><div class="lid"><b>1.2</b><p>Opdrachtgever: de persoon of organisatie die aan opdrachtnemer een opdracht geeft.</p></div><div class="lid"><b>1.3</b><p>Consument: een opdrachtgever die als privépersoon handelt en niet voor een beroep of bedrijf. Wie als directeur-grootaandeelhouder privé een opdracht geeft, is consument.</p></div><div class="lid"><b>1.4</b><p>Partner: de levenspartner van opdrachtgever die aan de opdracht deelneemt en de opdrachtbevestiging mede ondertekent.</p></div><div class="lid"><b>1.5</b><p>Opdracht: de overeenkomst van opdracht (artikel 7:400 Burgerlijk Wetboek) zoals vastgelegd in de opdrachtbevestiging. Een opdracht is een traject, een abonnement, of beide.</p></div><div class="lid"><b>1.6</b><p>Traject: de opdracht die eindigt met de oplevering van het financieel levensplan en het bijbehorende gesprek.</p></div><div class="lid"><b>1.7</b><p>Abonnement: de opdracht tot jaarlijks onderhoud van het financieel levensplan, zoals omschreven in de opdrachtbevestiging.</p></div><div class="lid"><b>1.8</b><p>Opdrachtbevestiging: het document waarin inhoud, omvang, planning en prijs van de opdracht staan en dat door partijen is ondertekend of schriftelijk bevestigd.</p></div><div class="lid"><b>1.9</b><p>De dienst: financiële levensplanning, zonder advies over of bemiddeling in specifieke financiële producten. Dat wil zeggen: het in kaart brengen van levensdoelen, het inventariseren van de persoonlijke en financiële situatie, het doorrekenen van scenario's en het begeleiden bij keuzes.</p></div><div class="lid"><b>1.10</b><p>Financieel levensplan: het schriftelijke eindproduct van het traject, met bijbehorende overzichten en werkbladen.</p></div><div class="lid"><b>1.11</b><p>Privacyverklaring: de privacyverklaring van opdrachtnemer, in de versie die geldt bij het aangaan van de opdracht.</p></div><div class="lid"><b>1.12</b><p>Schriftelijk: per brief, per e-mail of via een ander duurzaam medium.</p></div></section><section class="artikel" id="va-2"><h2><span>Artikel 2</span>Toepasselijkheid en terhandstelling</h2><div class="lid"><b>2.1</b><p>Deze voorwaarden gelden voor alle aanbiedingen, opdrachtbevestigingen en overeenkomsten van opdrachtnemer en voor alle werkzaamheden die daaruit voortvloeien.</p></div><div class="lid"><b>2.2</b><p>Opdrachtnemer stuurt deze voorwaarden en de privacyverklaring als pdf mee met de opdrachtbevestiging, vóór of bij het sluiten van de opdracht. Opdrachtgever bevestigt de ontvangst in de opdrachtbevestiging.</p></div><div class="lid"><b>2.3</b><p>Afwijkingen van deze voorwaarden gelden alleen als ze schriftelijk zijn overeengekomen. Bij strijd tussen de opdrachtbevestiging en deze voorwaarden gaat de opdrachtbevestiging voor.</p></div><div class="lid"><b>2.4</b><p>Als een bepaling van deze voorwaarden niet geldig blijkt, blijven de overige bepalingen gelden. Partijen vervangen de ongeldige bepaling door een geldige die de bedoeling ervan zo dicht mogelijk benadert.</p></div><div class="lid"><b>2.5</b><p>Zakelijke opdrachtgever: de algemene voorwaarden van een zakelijke opdrachtgever zijn niet van toepassing.</p></div></section><section class="artikel" id="va-3"><h2><span>Artikel 3</span>Wat de dienst is en niet is</h2><div class="lid"><b>3.1</b><p>Opdrachtnemer levert financiële levensplanning, zonder advies over of bemiddeling in specifieke financiële producten. Opdrachtnemer geeft inzicht, overzicht en scenario's en begeleidt opdrachtgever bij keuzes over inkomen, vermogen, wonen, werken, stoppen met werken, nalaten en de financiële gevolgen van een lang, kort of rot leven.</p></div><div class="lid"><b>3.2</b><p>Opdrachtnemer beveelt geen specifieke financiële producten van een bepaalde aanbieder aan, zoals verzekeringen, hypotheken, beleggingen of pensioenproducten, bemiddelt daar niet in en sluit ze niet af. Opdrachtnemer heeft geen vergunning op grond van de Wet op het financieel toezicht en verricht geen werkzaamheden waarvoor die vergunning nodig is.</p></div><div class="lid"><b>3.3</b><p>Komt een product, hypotheek, verzekering of belegging aan de orde, dan verwijst opdrachtnemer naar een adviseur of bemiddelaar met een vergunning. Opdrachtgever beslist zelf en sluit zelf af.</p></div><div class="lid"><b>3.4</b><p>Opdrachtnemer geeft inzicht in fiscale en juridische gevolgen van keuzes, maar vervangt geen fiscalist, notaris, accountant of advocaat en stelt geen aangiften, testamenten, huwelijkse voorwaarden of andere juridische documenten op. Waar nodig verwijst opdrachtnemer. Opdrachtgever kiest en stuurt deze deskundigen zelf aan.</p></div><div class="lid"><b>3.5</b><p>Opdrachtnemer geeft geen beleggingsadvies, beheert geen vermogen en voert geen beslissingen uit namens opdrachtgever.</p></div><div class="lid"><b>3.6</b><p>Opdrachtnemer ontvangt geen provisie, vergoeding of ander voordeel van aanbieders van financiële producten of van andere derden. Opdrachtgever is de enige die opdrachtnemer betaalt.</p></div><div class="lid"><b>3.7</b><p>Opdrachtnemer is financieel planner en volgt de opleiding tot Certified Financial Planner (CFP). Hij voert de titel CFP pas na certificering. Opdrachtnemer werkt naar de professionele normen van de Federatie Financieel Planners: integriteit, deskundigheid, zorgvuldigheid, vertrouwelijkheid en het vooraf in euro's benoemen van kosten.</p></div><div class="lid"><b>3.8</b><p>Nieuwsbrieven, artikelen, boeken, berichten op sociale media, online scans, werkbladen en het kennismakingsgesprek van opdrachtnemer zijn algemene informatie. Ze zijn niet afgestemd op de persoonlijke situatie van de lezer en zijn geen persoonlijk advies of plan. Alleen het werk dat in een opdrachtbevestiging is vastgelegd, is persoonlijk werk voor opdrachtgever.</p></div><div class="lid"><b>3.9</b><p>Opdrachtnemer heeft naast zijn praktijk andere functies: adviseur grote giften en nalatenschappen bij Stichting Het Zeeuwse Landschap, samenwerking met Maurice van den Hemel in de nieuwsbrief Goed Geregeld op Zaterdag en het boek Keuzes die standhouden, en adviseur fondsenwerving voor goede doelen. Opdrachtnemer stuurt opdrachtgever nooit naar deze organisaties of personen, ontvangt van hen geen vergoeding voor de opdracht en behandelt keuzes over schenken en nalaten neutraal. Ziet opdrachtnemer een belangenconflict, dan meldt hij dat schriftelijk en trekt hij zich terug of verwijst hij door, in overleg met opdrachtgever.</p></div><div class="lid"><b>3.10</b><p>Opdrachtnemer mag een opdracht weigeren of beëindigen als hij verwacht niet van waarde te kunnen zijn, als er een belangenconflict is, of als opdrachtgever medewerking vraagt aan iets wat in strijd is met de wet of met de beroepsnormen van opdrachtnemer.</p></div></section><section class="artikel" id="va-4"><h2><span>Artikel 4</span>Wat partijen van elkaar mogen verwachten</h2><div class="lid"><b>4.1</b><p>Opdrachtnemer voert de opdracht persoonlijk uit, naar beste inzicht en vermogen, zoals van een zorgvuldig financieel planner mag worden verwacht. De opdracht is een inspanningsverplichting. Opdrachtnemer garandeert geen uitkomst, rendement, fiscaal gevolg of resultaat.</p></div><div class="lid"><b>4.2</b><p>Opdrachtgever levert tijdig, volledig en juist alle gegevens en documenten aan die opdrachtnemer nodig heeft, en meldt veranderingen in zijn situatie die voor de opdracht van belang zijn. De kwaliteit van het plan hangt af van de kwaliteit van deze gegevens. Opdrachtnemer mag uitgaan van wat opdrachtgever aanlevert en hoeft dat niet te controleren.</p></div><div class="lid"><b>4.3</b><p>Een financieel levensplan, scenario of berekening is een momentopname op de datum die erop staat. Het is gebaseerd op de aangeleverde gegevens, op benoemde en vereenvoudigde veronderstellingen, en op wetgeving, tarieven en marktomstandigheden op die datum. Berekeningen zijn indicatief; kleine verschillen in aannames kunnen grote verschillen in uitkomsten geven. Die omstandigheden veranderen. Opdrachtnemer werkt het plan alleen bij als dat in de opdracht is afgesproken, bijvoorbeeld in een abonnement.</p></div><div class="lid"><b>4.4</b><p>Opdrachtgever beslist zelf, en voert zelf uit. Elke beslissing op basis van de dienst is voor rekening en risico van opdrachtgever.</p></div><div class="lid"><b>4.5</b><p>Het financieel levensplan is gemaakt voor opdrachtgever. Opdrachtgever mag het delen met partner, familie en eigen adviseurs, maar derden zoals een bank, verzekeraar, notaris of fiscalist kunnen er geen rechten aan ontlenen en opdrachtnemer is tegenover hen niet aansprakelijk voor de inhoud.</p></div><div class="lid"><b>4.6</b><p>Opdrachtnemer mag voor ondersteunende werkzaamheden, zoals software, administratie en verslaglegging, derden en hulpmiddelen inschakelen, binnen de grenzen van de privacyverklaring. Inhoudelijk werk besteedt opdrachtnemer niet uit zonder overleg.</p></div><div class="lid"><b>4.7</b><p>Vier-ogentoetsing. Opdrachtnemer laat het financieel levensplan vóór oplevering vakinhoudelijk toetsen door Maurice van den Hemel, gecertificeerd financieel planner (CFP), handelend via vdH Advies BV. De toetser werkt als verwerker onder een schriftelijke verwerkersovereenkomst met geheimhouding, ontvangt het plan alleen in gepseudonimiseerde vorm zonder contactgegevens, gezondheidsgegevens, opnames of brondocumenten, legt geen eigen dossier aan en verwijdert de stukken binnen 30 dagen. Opdrachtnemer blijft volledig verantwoordelijk voor het plan; de toetser heeft geen overeenkomst met en geen verplichtingen tegenover opdrachtgever. Opdrachtgever kan tegen deze toetsing bezwaar maken, bij ondertekening of later per e-mail; dan blijft de toetsing achterwege.</p></div><div class="lid"><b>4.8</b><p>Termijnen zijn indicatief, tenzij schriftelijk een vaste einddatum is afgesproken. Bij vertraging informeert opdrachtnemer opdrachtgever en spreken partijen een nieuwe planning af.</p></div><div class="lid"><b>4.9</b><p>Opdrachtnemer mag het werk pauzeren zolang opdrachtgever de benodigde gegevens niet heeft aangeleverd of een opeisbare factuur niet heeft betaald. Opdrachtnemer meldt dat schriftelijk en geeft een redelijke termijn.</p></div><div class="lid"><b>4.10</b><p>Neemt een partner deel, dan richt opdrachtnemer zich tot beide personen gezamenlijk en ontvangen beiden alle stukken. Beiden hebben recht op inzage in het dossier, tenzij zij schriftelijk anders afspreken. Opdrachtgever en partner zijn samen, ieder voor het geheel, verantwoordelijk voor de betaling van de prijs.</p></div><div class="lid"><b>4.11</b><p>Krijgen opdrachtgever en partner tijdens de opdracht tegengestelde belangen, bijvoorbeeld bij een voorgenomen scheiding, dan meldt opdrachtnemer dat en zet hij het werk voor beiden stil. Het dossier blijft van beiden. Opdrachtnemer gaat alleen verder voor één van hen als de ander daar schriftelijk mee instemt. Anders eindigt de opdracht volgens artikel 9.2 en rekenen partijen af naar het werk dat is gedaan.</p></div><div class="lid"><b>4.12</b><p>Opdrachtgever verstrekt geen burgerservicenummer en maskeert dit op documenten. Opdrachtnemer mag documenten met een zichtbaar BSN weigeren of het BSN onleesbaar maken. Opdrachtgever levert gegevens aan via de beveiligde weg die opdrachtnemer aanwijst.</p></div></section><section class="artikel" id="va-5"><h2><span>Artikel 5</span>Gesprekken: plannen, verzetten en annuleren</h2><div class="lid"><b>5.1</b><p>Gesprekken worden in overleg gepland. Verzetten is kosteloos tot 48 uur voor het gesprek.</p></div><div class="lid"><b>5.2</b><p>Zegt opdrachtgever een gesprek binnen 48 uur af of verschijnt hij niet, dan telt het gesprek als gebruikt. Bij een traject met een vast aantal gesprekken vervalt dat gesprek; bij een uurtarief brengt opdrachtnemer maximaal één uur in rekening. Dit geldt niet als opdrachtgever door ziekte of een andere dringende reden niet kon komen en dat zo snel mogelijk heeft gemeld.</p></div><div class="lid"><b>5.3</b><p>Verzet of annuleert opdrachtnemer een gesprek, dan biedt hij binnen twee weken een nieuwe datum aan. Lukt dat niet, dan mag opdrachtgever de opdracht opzeggen zoals in artikel 9 en betaalt hij alleen voor het werk dat al is gedaan.</p></div><div class="lid"><b>5.4</b><p>Gesprekken vinden plaats via videogesprek, op het praktijkadres van opdrachtnemer of op een locatie in overleg. Voor een gesprek op locatie verder dan 30 kilometer van het praktijkadres brengt opdrachtnemer reiskosten in rekening van 0,23 euro per kilometer, heen en terug; reistijd brengt hij niet in rekening. Dit staat vooraf in de opdrachtbevestiging.</p></div></section><section class="artikel" id="va-6"><h2><span>Artikel 6</span>Prijs en betaling</h2><div class="lid"><b>6.1</b><p>Opdrachtnemer noemt de prijs vooraf in euro's in de opdrachtbevestiging: als vast bedrag per traject, als uurtarief of als abonnementsprijs. Voor consumenten zijn alle bedragen inclusief btw.</p></div><div class="lid"><b>6.2</b><p>Zakelijke opdrachtgever: bedragen zijn exclusief btw.</p></div><div class="lid"><b>6.3</b><p>Bij een traject mag opdrachtnemer een deel van de prijs bij aanvang factureren en de rest bij oplevering. De verdeling staat in de opdrachtbevestiging. Bij een abonnement factureert opdrachtnemer per jaar vooraf, tenzij de opdrachtbevestiging maandelijkse betaling noemt.</p></div><div class="lid"><b>6.4</b><p>Betaling binnen 14 dagen na factuurdatum. Opdrachtgever mag een betwist bedrag niet verrekenen met een andere factuur, tenzij de wet dat toestaat.</p></div><div class="lid"><b>6.5</b><p>Betaalt een consument niet op tijd, dan stuurt opdrachtnemer eerst een schriftelijke herinnering met een termijn van 14 dagen en een vermelding van de incassokosten die daarna gelden. Blijft betaling uit, dan is de consument de wettelijke rente verschuldigd en incassokosten volgens het Besluit vergoeding voor buitengerechtelijke incassokosten.</p></div><div class="lid"><b>6.6</b><p>Zakelijke opdrachtgever: na het verstrijken van de betaaltermijn is de wettelijke handelsrente verschuldigd en 15 procent van de hoofdsom aan incassokosten, met een minimum van 40 euro.</p></div><div class="lid"><b>6.7</b><p>Werk buiten de opdrachtbevestiging is meerwerk. Opdrachtnemer meldt meerwerk vooraf met een prijs en voert het alleen uit na schriftelijk akkoord.</p></div><div class="lid"><b>6.8</b><p>Opdrachtnemer mag prijzen jaarlijks per 1 januari aanpassen met de consumentenprijsindex (CPI, alle huishoudens) van het Centraal Bureau voor de Statistiek over de voorafgaande twaalf maanden. Een lopend traject houdt de afgesproken prijs. Voor een abonnement kondigt opdrachtnemer de indexering minimaal één maand vooraf aan; een aanpassing boven de CPI geldt als wijziging volgens artikel 9.4 en geeft opdrachtgever het recht op te zeggen.</p></div></section><section class="artikel" id="va-7"><h2><span>Artikel 7</span>Bedenktijd voor consumenten</h2><div class="lid"><b>7.1</b><p>Sluit een consument de opdracht op afstand, bijvoorbeeld per e-mail, via een videogesprek of met digitale ondertekening, of buiten de bedrijfsruimte van opdrachtnemer, bijvoorbeeld bij de consument thuis, dan heeft hij 14 dagen bedenktijd vanaf de dag na het sluiten van de opdracht. Binnen die termijn mag hij de opdracht zonder opgave van redenen herroepen met het modelformulier bij de opdrachtbevestiging of met een andere ondubbelzinnige schriftelijke verklaring.</p></div><div class="lid"><b>7.2</b><p>Wil de consument dat opdrachtnemer al tijdens de bedenktijd begint, dan vraagt hij dat uitdrukkelijk in de opdrachtbevestiging. Herroept hij daarna alsnog binnen de bedenktijd, dan betaalt hij een evenredig deel van de prijs voor het werk dat op dat moment is gedaan, berekend naar de fasen en bedragen in de opdrachtbevestiging. Al betaalde bedragen boven dat deel betaalt opdrachtnemer binnen 14 dagen terug.</p></div><div class="lid"><b>7.3</b><p>Het herroepingsrecht vervalt zodra de opdracht binnen de bedenktijd volledig is uitgevoerd, als de uitvoering is begonnen op uitdrukkelijk verzoek van de consument en hij heeft verklaard afstand te doen van zijn herroepingsrecht na volledige uitvoering.</p></div><div class="lid"><b>7.4</b><p>Heeft opdrachtnemer de consument niet vooraf over het herroepingsrecht geïnformeerd, dan gelden de wettelijke gevolgen: de bedenktijd wordt verlengd en de consument is geen vergoeding verschuldigd voor werk tijdens de bedenktijd.</p></div><div class="lid"><b>7.5</b><p>Zakelijke opdrachtgever: een zakelijke opdrachtgever heeft geen bedenktijd.</p></div></section><section class="artikel" id="va-8"><h2><span>Artikel 8</span>Abonnement</h2><div class="lid"><b>8.1</b><p>Een abonnement omvat wat in de opdrachtbevestiging staat, ten minste: een jaarlijkse actualisatie van het financieel levensplan op basis van gewijzigde gegevens, wetgeving en tarieven, en een jaarlijks gesprek daarover.</p></div><div class="lid"><b>8.2</b><p>Het abonnement start op de datum in de opdrachtbevestiging, meestal na oplevering van het financieel levensplan. Het loopt eerst twaalf maanden. Daarna loopt het door voor onbepaalde tijd.</p></div><div class="lid"><b>8.3</b><p>Na de eerste twaalf maanden mag opdrachtgever op elk moment schriftelijk opzeggen met een opzegtermijn van één maand. Opdrachtnemer mag dan opzeggen met een opzegtermijn van drie maanden. Tijdens de eerste twaalf maanden kan opdrachtgever opzeggen zoals in artikel 9.2.</p></div><div class="lid"><b>8.4</b><p>Heeft opdrachtgever het jaar vooruit betaald en eindigt het abonnement eerder, dan betaalt opdrachtnemer het deel voor de resterende hele maanden binnen 14 dagen terug.</p></div><div class="lid"><b>8.5</b><p>Wat in een abonnement niet is inbegrepen, zoals een volledig nieuw plan na een ingrijpende levensgebeurtenis, is meerwerk volgens artikel 6.7.</p></div></section><section class="artikel" id="va-9"><h2><span>Artikel 9</span>Einde van de opdracht</h2><div class="lid"><b>9.1</b><p>Een traject eindigt met de oplevering van het financieel levensplan en het bijbehorende gesprek, of met de laatste werkzaamheid die in de opdrachtbevestiging staat.</p></div><div class="lid"><b>9.2</b><p>Opdrachtgever mag een traject of abonnement op elk moment schriftelijk opzeggen. Hij betaalt dan voor het werk dat tot dat moment is gedaan, naar rato van de fasen en bedragen in de opdrachtbevestiging, plus kosten die opdrachtnemer al heeft gemaakt en niet meer kan voorkomen. Meer is hij niet verschuldigd.</p></div><div class="lid"><b>9.3</b><p>Opdrachtnemer mag de opdracht schriftelijk opzeggen om gewichtige redenen, zoals een verstoorde vertrouwensrelatie, het uitblijven van medewerking na een schriftelijke herinnering, of een situatie waarin doorgaan in strijd komt met de wet of met de beroepsnormen van opdrachtnemer. Opdrachtgever betaalt dan alleen voor het werk dat is gedaan. Vooruitbetaalde bedragen voor werk dat niet is gedaan, betaalt opdrachtnemer terug.</p></div><div class="lid"><b>9.4</b><p>Wil opdrachtnemer de prijs of de inhoud van een abonnement veranderen, dan kondigt hij dat minimaal één maand van tevoren schriftelijk aan. Opdrachtgever mag het abonnement dan opzeggen tegen de datum waarop de verandering ingaat, ook tijdens de eerste twaalf maanden.</p></div><div class="lid"><b>9.5</b><p>Bij langdurige ziekte of overlijden van opdrachtnemer eindigt de opdracht. Vooruitbetaalde bedragen voor werk dat niet is gedaan, worden terugbetaald. Het dossier wordt op verzoek aan opdrachtgever gegeven.</p></div><div class="lid"><b>9.6</b><p>Is opdrachtgever ontevreden over een fase of een stuk, dan meldt hij dat schriftelijk en krijgt opdrachtnemer eerst de gelegenheid het binnen een redelijke termijn, in de regel twee weken, te herstellen of aan te vullen zonder extra kosten. Pas als herstel uitblijft of niet mogelijk is, kan opdrachtgever de opdracht om die reden opzeggen of schade vorderen. Dit laat het herroepingsrecht van artikel 7 en het opzegrecht van artikel 9.2 onverlet.</p></div></section><section class="artikel" id="va-10"><h2><span>Artikel 10</span>Vertrouwelijkheid, gegevens en hulpmiddelen</h2><div class="lid"><b>10.1</b><p>Opdrachtnemer behandelt alles wat hij over opdrachtgever verneemt vertrouwelijk. Hij deelt geen informatie met derden zonder schriftelijke toestemming van opdrachtgever, tenzij de wet hem daartoe verplicht. Deze plicht blijft na het einde van de opdracht gelden.</p></div><div class="lid"><b>10.2</b><p>Opdrachtnemer verwerkt persoonsgegevens volgens de privacyverklaring, die deel uitmaakt van de opdracht.</p></div><div class="lid"><b>10.3</b><p>Het opnemen van gesprekken voor verslaglegging is onderdeel van de werkwijze die in de opdrachtbevestiging staat. Opdrachtnemer vraagt aan het begin van elke opname hardop of iedere deelnemer daarmee akkoord is; dat antwoord staat op de opname. Iedere deelnemer kan per gesprek weigeren en op elk moment laten weten geen opnames meer te willen; dan werkt opdrachtnemer met aantekeningen.</p></div><div class="lid"><b>10.4</b><p>Opdrachtnemer gebruikt digitale hulpmiddelen, waaronder toepassingen met kunstmatige intelligentie, voor verslaglegging, ordening en concepten. Hij doet dat alleen zoals de privacyverklaring beschrijft: op zakelijke abonnementen met een verwerkersovereenkomst, zonder burgerservicenummer en zonder gegevens over gezondheid. Berekeningen voert opdrachtnemer uit in zijn planningssoftware of in een rekenmodel met controleerbare formules. Een AI-hulpmiddel kan zo'n rekenmodel helpen opstellen, maar de bedragen komen uit de formules en niet uit het taalmodel. Opdrachtnemer controleert elk rekenmodel, elke uitkomst en elk concept zelf voordat die in het plan komen. Opdrachtgever kan bezwaar maken; dan werkt opdrachtnemer zonder deze hulpmiddelen.</p></div><div class="lid"><b>10.5</b><p>Opdrachtnemer bewaart het dossier zeven jaar na het einde van de opdracht, vanwege de fiscale bewaarplicht en om zijn werk te kunnen verantwoorden. Daarna vernietigt hij het, tenzij de wet langer bewaren vereist. Opdrachtgever heeft altijd recht op inzage en een kopie.</p></div><div class="lid"><b>10.6</b><p>Opdrachtnemer mag inzichten uit zijn praktijk gebruiken in publicaties, nieuwsbrieven, boeken en presentaties, uitsluitend in geanonimiseerde vorm die niet tot opdrachtgever, partner of gezin herleidbaar is: geen namen, geen woonplaats, geen bedragen of combinaties van feiten waaraan iemand herkend kan worden. Opdrachtgever kan bij ondertekening of later per e-mail aangeven dat hij dit niet wil; opdrachtnemer respecteert dat zonder gevolgen voor de opdracht.</p></div><div class="lid"><b>10.7</b><p>Communicatie verloopt per e-mail via de adressen in de opdrachtbevestiging. Partijen melden wijzigingen van adres, e-mailadres of telefoonnummer; tot die melding mag de ander het bekende adres gebruiken. Opdrachtnemer bevestigt de ontvangst van documenten en van belangrijke berichten, zoals een opzegging of herroeping, binnen twee werkdagen. Blijft een bevestiging uit, dan vraagt opdrachtnemer opdrachtgever het bericht nogmaals te sturen of te bellen; het uitblijven van een bevestiging tast de geldigheid van het bericht niet aan.</p></div></section><section class="artikel" id="va-11"><h2><span>Artikel 11</span>Intellectueel eigendom</h2><div class="lid"><b>11.1</b><p>Alle rechten op de methodiek, modellen, werkbladen, vragenlijsten, rapportsjablonen en teksten van opdrachtnemer, waaronder het 4R-model, blijven bij opdrachtnemer.</p></div><div class="lid"><b>11.2</b><p>Opdrachtgever krijgt een niet-overdraagbaar gebruiksrecht voor eigen gebruik. Het financieel levensplan zelf mag opdrachtgever vrij delen met partner, familie en eigen adviseurs.</p></div><div class="lid"><b>11.3</b><p>Werkbladen, modellen en methodiek van opdrachtnemer mogen niet worden verveelvoudigd, verspreid of commercieel gebruikt zonder schriftelijke toestemming.</p></div></section><section class="artikel" id="va-12"><h2><span>Artikel 12</span>Aansprakelijkheid</h2><div class="lid"><b>12.1</b><p>Opdrachtnemer is aansprakelijk voor schade die het directe gevolg is van een toerekenbare tekortkoming in de uitvoering van de opdracht.</p></div><div class="lid"><b>12.2</b><p>De aansprakelijkheid is beperkt tot het bedrag dat opdrachtgever in de twaalf maanden vóór de schadeveroorzakende gebeurtenis voor de opdracht heeft betaald, met een maximum van 10.000 euro. Sluit opdrachtnemer een beroepsaansprakelijkheidsverzekering af en keert die in het betreffende geval uit, dan geldt in plaats daarvan het uitgekeerde bedrag plus het eigen risico, als dat hoger is.</p></div><div class="lid"><b>12.3</b><p>Opdrachtnemer is niet aansprakelijk voor schade die het gevolg is van: onjuiste of onvolledige gegevens van opdrachtgever; veranderingen in wetgeving, tarieven of marktomstandigheden na de datum van het plan; beslissingen die opdrachtgever neemt in afwijking van het plan; beslissingen over producten, hypotheken, verzekeringen of beleggingen waarvoor opdrachtgever geen adviseur met vergunning heeft ingeschakeld ondanks verwijzing; het handelen of nalaten van adviseurs of aanbieders die opdrachtgever heeft ingeschakeld; of storingen bij leveranciers van software en diensten waarvan opdrachtnemer gebruikmaakt en die hij niet kon voorkomen.</p></div><div class="lid"><b>12.4</b><p>Opdrachtnemer is niet aansprakelijk voor indirecte schade, gevolgschade, gederfde winst, gemiste besparingen, gemist rendement of immateriële schade.</p></div><div class="lid"><b>12.5</b><p>De beperkingen in dit artikel gelden niet als de schade het gevolg is van opzet of bewuste roekeloosheid van opdrachtnemer.</p></div><div class="lid"><b>12.6</b><p>Opdrachtgever meldt een tekortkoming schriftelijk binnen twee maanden nadat hij die heeft ontdekt of redelijkerwijs had moeten ontdekken. Een aanspraak op schadevergoeding vervalt twaalf maanden na het einde van de opdracht waarop de aanspraak betrekking heeft.</p></div><div class="lid"><b>12.7</b><p>Zakelijke opdrachtgever: een zakelijke opdrachtgever vrijwaart opdrachtnemer tegen aanspraken van derden die met de opdracht samenhangen, behalve bij opzet of bewuste roekeloosheid van opdrachtnemer.</p></div></section><section class="artikel" id="va-13"><h2><span>Artikel 13</span>Overmacht</h2><div class="lid"><b>13.1</b><p>Kan opdrachtnemer de opdracht niet, niet op tijd of niet volledig uitvoeren door een oorzaak die hem niet is toe te rekenen, zoals ziekte, een storing bij een leverancier, uitval van internet of stroom, of maatregelen van de overheid, dan mag hij de uitvoering opschorten zolang de overmacht duurt. Hij meldt dit zo snel mogelijk.</p></div><div class="lid"><b>13.2</b><p>Duurt de overmacht langer dan twee maanden, dan mag ieder van partijen de opdracht schriftelijk beëindigen. Opdrachtgever betaalt dan alleen voor het werk dat is gedaan en krijgt het overige vooruitbetaalde bedrag terug. Geen van beide partijen is dan schadevergoeding verschuldigd.</p></div></section><section class="artikel" id="va-14"><h2><span>Artikel 14</span>Klachten, toepasselijk recht en geschillen</h2><div class="lid"><b>14.1</b><p>Een klacht meldt opdrachtgever schriftelijk. Opdrachtnemer bevestigt de ontvangst binnen vijf werkdagen, reageert inhoudelijk binnen 14 dagen en streeft naar een oplossing binnen vier weken.</p></div><div class="lid"><b>14.2</b><p>Op de opdracht is Nederlands recht van toepassing.</p></div><div class="lid"><b>14.3</b><p>Geschillen die partijen niet samen oplossen, worden voorgelegd aan de bevoegde rechter van de rechtbank Zeeland-West-Brabant, tenzij de wet dwingend een andere rechter aanwijst. Een consument mag binnen één maand nadat opdrachtnemer zich schriftelijk op deze bepaling heeft beroepen, kiezen voor de rechter die volgens de wet bevoegd is.</p></div><div class="lid"><b>14.4</b><p>Zakelijke opdrachtgever: voor een zakelijke opdrachtgever is de rechtbank Zeeland-West-Brabant exclusief bevoegd.</p></div></section><section class="artikel" id="va-15"><h2><span>Artikel 15</span>Wijziging van deze voorwaarden</h2><div class="lid"><b>15.1</b><p>Opdrachtnemer mag deze voorwaarden wijzigen. Voor een lopend traject blijft de versie gelden die bij het sluiten van de opdracht is verstrekt, tenzij opdrachtgever schriftelijk instemt met de nieuwe versie.</p></div><div class="lid"><b>15.2</b><p>Voor een lopend abonnement kondigt opdrachtnemer een wijziging minimaal één maand van tevoren schriftelijk aan. Opdrachtgever mag het abonnement dan opzeggen tegen de datum waarop de wijziging ingaat.</p></div></section>
 <p class="slot">Arko Hoondert, Tweede Helmersstraat 41-2, 1054 CC Amsterdam. KvK 85352012, btw NL004086452B40, info@arkohoondert.nl. Versie 1.2, 27 december 2026.</p>
 <p><a class="terug" href="#voorwaarden" data-top="1">Naar boven ↑</a></p>
</div></section>`};

P.privacy={lang:'nl',t:'Privacy',h:`${pdfKop('PRIVACYVERKLARING','1.6 · 27 DECEMBER 2026')}
<section class="sec"><div class="kol jur">
 <p class="lab">Juridisch</p>
 <h1>Privacyverklaring</h1>
 <p class="meta">Versie 1.6 · 27 december 2026 · <a href="/privacyverklaring-arko-hoondert.pdf">Download als pdf</a> · <a href="/privacyverklaring-arko-hoondert-v1.5.pdf">Vorige versie (1.5)</a></p>
 <p class="intro">In deze verklaring lees je welke persoonsgegevens ik verwerk als je klant, partner van een klant, geïnteresseerde of lezer van mijn nieuwsbrief bent, waarom ik dat doe, hoe lang ik gegevens bewaar, welke leveranciers daarbij een rol spelen en welke rechten je hebt. Ik schrijf in de ik-vorm, omdat ik als zelfstandig financieel planner zelf verantwoordelijk ben voor de verwerking.</p>
 <nav class="inhoud-jur" aria-label="Inhoud"><p class="lab">Inhoud</p><ol><li><a href="#pv-1">1. Wie ik ben</a></li><li><a href="#pv-2">2. Van wie ik gegevens verwerk</a></li><li><a href="#pv-3">3. Welke gegevens, waarvoor en op welke grondslag</a></li><li><a href="#pv-4">4. Gesprekken opnemen</a></li><li><a href="#pv-5">5. Digitale hulpmiddelen en AI</a></li><li><a href="#pv-6">6. Met wie ik gegevens deel</a></li><li><a href="#pv-7">7. Doorgifte buiten de EER</a></li><li><a href="#pv-8">8. Beveiliging</a></li><li><a href="#pv-9">9. Je rechten</a></li><li><a href="#pv-10">10. Wijzigingen</a></li><li><a href="#pv-A">Bijlage A. Verwerkers en ontvangers</a></li><li><a href="#pv-B">Bijlage B. AI-protocol</a></li></ol></nav>
 <section class="artikel" id="pv-1"><h2><span>Artikel 1</span>Wie ik ben</h2><p>Arko Hoondert, handelend onder de eenmanszaak Arko Hoondert, gevestigd aan de Tweede Helmersstraat 41-2, 1054 CC Amsterdam (ook post- en bezoekadres), ingeschreven bij de Kamer van Koophandel onder nummer 85352012. Ik ben de verwerkingsverantwoordelijke in de zin van de Algemene verordening gegevensbescherming (AVG). Vragen over privacy stel je aan <a href="mailto:info@arkohoondert.nl">info@arkohoondert.nl</a>. Ik ben niet verplicht een functionaris voor gegevensbescherming aan te stellen en heb die ook niet.</p></section><section class="artikel" id="pv-2"><h2><span>Artikel 2</span>Van wie ik gegevens verwerk</h2><ul class="jl"><li>Klanten: mensen die een opdracht voor financiële levensplanning aan mij geven.</li><li>Partners van klanten die aan een traject deelnemen.</li><li>Gezinsleden van klanten, in beperkte mate: alleen wat nodig is voor het plan, zoals naam, geboortejaar en gezinsrol van kinderen.</li><li>Geïnteresseerden: mensen met wie ik een kennismakingsgesprek voer of die informatie opvragen.</li><li>Abonnees van mijn nieuwsbrief en bezoekers van mijn website.</li><li>Mensen op de wachtlijst van mijn online cursus.</li><li>Cursisten: mensen die mijn online cursus kopen of erop geabonneerd zijn.</li><li>Mensen die feedback geven of hun ervaring delen via vertel.arkohoondert.nl.</li><li>Zakelijke contacten: adviseurs van klanten, leveranciers en samenwerkingspartners.</li></ul></section><section class="artikel" id="pv-3"><h2><span>Artikel 3</span>Welke gegevens ik verwerk, waarvoor en op welke grondslag</h2><div class="doel"><h3>Kennismaking en offerte</h3><dl><dt>Gegevens</dt><dd>Naam, e-mailadres, telefoonnummer, de vraag waarmee je komt, gespreksverslag</dd><dt>Grondslag</dt><dd>Precontractuele fase (art. 6 lid 1 sub b AVG)</dd><dt>Bewaartermijn</dt><dd>Een jaar na het laatste contact als er geen opdracht volgt</dd></dl></div><div class="doel"><h3>Uitvoering van de opdracht</h3><dl><dt>Gegevens</dt><dd>Contactgegevens, gezinssamenstelling, inkomen, vermogen, schulden, woning, pensioen, verzekeringen, testament en huwelijkse voorwaarden, levensdoelen, gespreksverslagen, het financieel levensplan</dd><dt>Grondslag</dt><dd>Uitvoering van de overeenkomst (art. 6 lid 1 sub b AVG)</dd><dt>Bewaartermijn</dt><dd>Zeven jaar na het einde van de opdracht</dd></dl></div><div class="doel"><h3>Gegevens over gezondheid, voor zover nodig voor de scenario’s arbeidsongeschiktheid en overlijden</h3><dl><dt>Gegevens</dt><dd>Wat je zelf aangeeft en wat voor het plan nodig is</dd><dt>Grondslag</dt><dd>Uitdrukkelijke toestemming (art. 9 lid 2 sub a AVG), apart gevraagd op het moment dat het speelt</dd><dt>Bewaartermijn</dt><dd>Zeven jaar na het einde van de opdracht, of eerder na intrekking van toestemming voor zover de wet dat toelaat</dd></dl></div><div class="doel"><h3>Opname en verslaglegging van gesprekken</h3><dl><dt>Gegevens</dt><dd>Audio-opname, transcript, verslag</dd><dt>Grondslag</dt><dd>Uitvoering van de overeenkomst en gerechtvaardigd belang (zorgvuldige verslaglegging), met mondelinge bevestiging aan het begin van elke opname en het recht om per gesprek te weigeren (art. 6 lid 1 sub b en f, art. 21 AVG)</dd><dt>Bewaartermijn</dt><dd>Audio uiterlijk 30 dagen na goedkeuring van het verslag; verslag zeven jaar na het einde van de opdracht</dd></dl></div><div class="doel"><h3>Facturering en administratie</h3><dl><dt>Gegevens</dt><dd>Naam, adres, factuurgegevens, betalingen</dd><dt>Grondslag</dt><dd>Wettelijke plicht (art. 6 lid 1 sub c AVG, fiscale bewaarplicht)</dd><dt>Bewaartermijn</dt><dd>Zeven jaar na afloop van het boekjaar</dd></dl></div><div class="doel"><h3>Relatiebeheer</h3><dl><dt>Gegevens</dt><dd>Naam, contactgegevens, rol, aantekeningen over contactmomenten; geen financiële details en geen bijzondere gegevens</dd><dt>Grondslag</dt><dd>Gerechtvaardigd belang (art. 6 lid 1 sub f AVG): het onderhouden van mijn relaties</dd><dt>Bewaartermijn</dt><dd>Twee jaar na het laatste contact</dd></dl></div><div class="doel"><h3>Nieuwsbrief</h3><dl><dt>Gegevens</dt><dd>Naam, e-mailadres, open- en klikgedrag, je antwoorden op de vragen na je aanmelding</dd><dt>Grondslag</dt><dd>Toestemming (art. 6 lid 1 sub a AVG); voor bestaande klanten gerechtvaardigd belang, met afmeldmogelijkheid</dd><dt>Bewaartermijn</dt><dd>Tot afmelding</dd></dl></div><div class="doel"><h3>Wachtlijst van de online cursus</h3><dl><dt>Gegevens</dt><dd>E-mailadres, je antwoorden op de vragen na je aanmelding, en als je dat zelf geeft je telefoonnummer en korte notities van een gesprek over de cursus; geen bedragen</dd><dt>Grondslag</dt><dd>Toestemming (art. 6 lid 1 sub a AVG)</dd><dt>Bewaartermijn</dt><dd>E-mailadres tot afmelding; de aangeklikte antwoorden een jaar; je antwoord per mail, telefoonnummer en gespreksnotities zes maanden</dd></dl></div><div class="doel"><h3>Herinnering bij de oefening Weet jij wat je wil?</h3><dl><dt>Gegevens</dt><dd>E-mailadres en of je na een half jaar of een jaar een herinnering wilt; je antwoorden in de oefening krijg ik niet</dd><dt>Grondslag</dt><dd>Toestemming (art. 6 lid 1 sub a AVG)</dd><dt>Bewaartermijn</dt><dd>Tot een maand na de herinnering, of eerder als je je afmeldt</dd></dl></div><div class="doel"><h3>Feedback en ervaringen</h3><dl><dt>Gegevens</dt><dd>Je antwoorden en je beoordeling; als je dat zelf invult ook je naam, e-mailadres, wat je doet, je ervaring en een foto</dd><dt>Grondslag</dt><dd>Feedback: gerechtvaardigd belang (art. 6 lid 1 sub f AVG), namelijk mijn werk en mijn nieuwsbrief verbeteren. Een ervaring die ik publiceer: toestemming (art. 6 lid 1 sub a AVG)</dd><dt>Bewaartermijn</dt><dd>Feedback twee jaar; een ervaring tot je je toestemming intrekt, daarna is hij binnen 30 dagen weg</dd></dl></div><div class="doel"><h3>Website en scans</h3><dl><dt>Gegevens</dt><dd>IP-adres, gebruiksgegevens, antwoorden op een online scan, e-mailadres als je een werkblad aanvraagt; bezoekcijfers zonder cookies: welke pagina, van welke site je kwam, land, type apparaat en browser</dd><dt>Grondslag</dt><dd>Gerechtvaardigd belang voor het functioneren van de site en om te weten welke pagina’s gelezen worden; toestemming voor de scan en het werkblad</dd><dt>Bewaartermijn</dt><dd>Antwoorden een jaar; e-mailadres tot afmelding; losse bezoekgegevens zeven dagen, daarna alleen opgetelde cijfers</dd></dl></div><div class="doel"><h3>Klachten en juridische verweer</h3><dl><dt>Gegevens</dt><dd>Dossier en correspondentie</dd><dt>Grondslag</dt><dd>Gerechtvaardigd belang</dd><dt>Bewaartermijn</dt><dd>Tot afhandeling plus de wettelijke verjaringstermijn</dd></dl></div><p>Ik verwerk nooit een burgerservicenummer. Documenten die je aanlevert met een zichtbaar BSN maak ik onleesbaar of ik vraag een versie zonder BSN. Ik verwerk geen strafrechtelijke gegevens en geen gegevens over politieke opvattingen, geloof, seksuele geaardheid of etniciteit, tenzij je die zelf spontaan noemt en ze aantoonbaar nodig zijn voor je plan; ook dan alleen met jouw uitdrukkelijke toestemming.</p></section><section class="artikel" id="pv-4"><h2><span>Artikel 4</span>Gesprekken opnemen</h2><p>Het opnemen van gesprekken hoort bij mijn werkwijze en staat in de opdrachtbevestiging. Aan het begin van elke opname vraag ik hardop of het goed is; jouw antwoord staat op de opname. Van de opname maakt de opnamedienst een transcript en een verslag. Het verslag leg ik aan je voor; na goedkeuring gaat het in het dossier en verwijder ik de audio binnen 30 dagen. Je kunt per gesprek nee zeggen en op elk moment laten weten dat je geen opnames meer wilt; dan werk ik met aantekeningen.</p></section><section class="artikel" id="pv-5"><h2><span>Artikel 5</span>Digitale hulpmiddelen en kunstmatige intelligentie</h2><p>Ik gebruik AI-hulpmiddelen om gespreksverslagen te structureren, concepten van teksten voor te bereiden en het dossier te ordenen. Ik werk daarbij volgens het AI-protocol in bijlage B. De uitgangspunten:</p><ul class="jl"><li>Alleen zakelijke abonnementen waarvoor een verwerkersovereenkomst is gesloten en waarbij de leverancier de gegevens niet gebruikt om eigen modellen te trainen.</li><li>Nooit een BSN, gegevens over gezondheid of volledige belastingaangiften in een hulpmiddel.</li><li>Berekeningen maak ik in mijn planningssoftware of in een rekenmodel met controleerbare formules. Een AI-hulpmiddel mag zo'n model helpen bouwen, maar rekent zelf nooit bedragen uit; die komen altijd uit de formules, en ik controleer ze.</li><li>Elk concept controleer ik zelf voordat je het krijgt. Beslissingen en adviezen komen van mij, niet van een hulpmiddel.</li><li>Je kunt bezwaar maken tegen deze verwerking. Dan werk ik zonder deze hulpmiddelen.</li></ul><p>Deze verwerking rust op de uitvoering van de overeenkomst en op mijn gerechtvaardigd belang bij een zorgvuldige en efficiënte werkwijze. Ik heb dat belang afgewogen tegen jouw privacy en de maatregelen hierboven zijn daarvan het resultaat.</p></section><section class="artikel" id="pv-6"><h2><span>Artikel 6</span>Met wie ik gegevens deel</h2><div class="lid"><b>6.1</b><p>Verwerkers. Ik gebruik leveranciers die in mijn opdracht gegevens verwerken, zoals e-mail, opslag, opname, relatiebeheer en AI-ondersteuning. Met elke verwerker heb ik een verwerkersovereenkomst. Het overzicht staat in bijlage A en houd ik actueel.</p></div><div class="lid"><b>6.2</b><p>Vier-ogentoetsing. Voordat ik je financieel levensplan oplever, laat ik het vakinhoudelijk toetsen door Maurice van den Hemel, gecertificeerd financieel planner (vdH Advies BV, Wemeldinge). Hij werkt daarbij als verwerker voor mij, onder een verwerkersovereenkomst met geheimhouding. Hij krijgt het plan gepseudonimiseerd: initialen in plaats van namen, geen adres, geen geboortedata, geen gezondheidsgegevens, geen opnames en geen brondocumenten. Hij legt geen eigen dossier aan, neemt je niet op in zijn relatiebeheer en verwijdert de stukken binnen 30 dagen. Grondslag: de overeenkomst en mijn gerechtvaardigd belang bij een goed plan. Je kunt bezwaar maken; dan toets ik het plan zelf zonder tweede lezer.</p></div><div class="lid"><b>6.3</b><p>Eigen adviseurs van jou. Alleen als je mij daar per geval om vraagt, deel ik gegevens met je notaris, fiscalist, accountant of andere adviseur, en dan alleen wat voor die adviseur nodig is.</p></div><div class="lid"><b>6.4</b><p>Zelfstandige ontvangers. Mijn boekhouder, mijn bank en, als de wet dat vereist, de Belastingdienst ontvangen factuur- en betalingsgegevens. Zij zijn zelf verantwoordelijk voor hun verwerking.</p></div><div class="lid"><b>6.5</b><p>Ik verkoop geen gegevens en deel geen gegevens met derden voor hun eigen marketing.</p></div><div class="lid"><b>6.6</b><p>Publicaties. Ik schrijf over financiële levensplanning en gebruik daarin soms een inzicht uit mijn praktijk. Dat doe ik alleen geanonimiseerd: zonder naam, woonplaats, bedragen of een combinatie van feiten waaraan iemand herkend kan worden. Geanonimiseerde informatie is geen persoonsgegeven meer, maar je kunt bij ondertekening of later per e-mail aangeven dat je dit niet wilt; dan gebruik ik niets uit jouw opdracht.</p></div></section><section class="artikel" id="pv-7"><h2><span>Artikel 7</span>Doorgifte buiten de Europese Economische Ruimte</h2><p>Een deel van mijn leveranciers is gevestigd in de Verenigde Staten of verwerkt daar gegevens. Ik kies waar mogelijk voor opslag binnen de EU. Waar gegevens toch buiten de EER worden verwerkt, gebeurt dat op basis van een adequaatheidsbesluit van de Europese Commissie (zoals het EU-VS Data Privacy Framework voor gecertificeerde leveranciers) of op basis van de standaardcontractbepalingen van de Europese Commissie, aangevuld met de maatregelen die in bijlage A per leverancier staan.</p></section><section class="artikel" id="pv-8"><h2><span>Artikel 8</span>Beveiliging</h2><ul class="jl"><li>Tweestapsverificatie op alle zakelijke accounts en versleutelde apparaten.</li><li>Documenten uitwisselen via beveiligde links met vervaldatum, niet als losse e-mailbijlage.</li><li>Het dossier staat op één plek, met toegang alleen voor mij. Relatiebeheer bevat geen financiële details en geen bijzondere gegevens.</li><li>Dataminimalisatie: ik leg alleen vast wat voor je plan nodig is en gebruik neutrale bestandsnamen.</li><li>Bij een datalek dat een risico voor je vormt, informeer ik je en meld ik het waar vereist binnen 72 uur bij de Autoriteit Persoonsgegevens.</li></ul></section><section class="artikel" id="pv-9"><h2><span>Artikel 9</span>Je rechten</h2><p>Je hebt het recht op inzage in je gegevens, op rectificatie, op verwijdering, op beperking van de verwerking, op overdraagbaarheid van de gegevens die je zelf hebt aangeleverd, en op bezwaar tegen verwerkingen die op mijn gerechtvaardigd belang rusten. Toestemming die je hebt gegeven kun je op elk moment intrekken. Stuur je verzoek aan info@arkohoondert.nl; ik reageer binnen een maand. Om zeker te weten dat het verzoek van jou komt, kan ik om een bevestiging vragen via een kanaal dat ik van je ken. Verwijdering kan ik weigeren voor zover ik gegevens wettelijk moet bewaren, bijvoorbeeld voor de fiscale bewaarplicht; ik laat je dan weten wat ik wel en niet kan verwijderen.</p><p>Ben je niet tevreden over hoe ik met je gegevens omga, dan hoor ik dat graag eerst zelf. Je hebt daarnaast altijd het recht een klacht in te dienen bij de Autoriteit Persoonsgegevens (autoriteitpersoonsgegevens.nl).</p></section><section class="artikel" id="pv-10"><h2><span>Artikel 10</span>Wijzigingen</h2><p>Ik kan deze verklaring aanpassen, bijvoorbeeld als ik een leverancier wissel. De actuele versie krijg je bij de opdrachtbevestiging en op verzoek per e-mail; elke versie vermeldt altijd het versienummer en de datum. Voor een lopende opdracht informeer ik je actief over wijzigingen die voor jou van belang zijn.</p></section><section class="artikel" id="pv-A"><h2><span>Bijlage A</span>Overzicht van verwerkers en ontvangers</h2><p>Stand per 26 december 2026. Ik controleer dit overzicht jaarlijks en vul het aan zodra ik een nieuwe leverancier inzet.</p><div class="doel"><h3>Google Workspace (Gmail, Agenda, Drive)</h3><dl><dt>Waarvoor</dt><dd>E-mail, agenda, opslag van het dossier, beveiligde deellinks</dd><dt>Welke gegevens</dt><dd>Alle dossiergegevens, correspondentie</dd><dt>Locatie en doorgifte</dt><dd>EU en VS; Data Privacy Framework en standaardcontractbepalingen</dd><dt>Verwerkersovereenkomst</dt><dd>Google Cloud Data Processing Addendum</dd></dl></div><div class="doel"><h3>vdH Advies BV (Maurice van den Hemel, CFP)</h3><dl><dt>Waarvoor</dt><dd>Vier-ogentoetsing van het financieel levensplan vóór oplevering</dd><dt>Welke gegevens</dt><dd>Gepseudonimiseerd plan of scenario-overzicht; geen contactgegevens, BSN, gezondheidsgegevens, opnames of brondocumenten</dd><dt>Locatie en doorgifte</dt><dd>Nederland (Wemeldinge); eigen zakelijke tools met verwerkersovereenkomst</dd><dt>Verwerkersovereenkomst</dt><dd>Verwerkersovereenkomst Arko Hoondert en vdH Advies BV, 19 september 2026</dd></dl></div><div class="doel"><h3>Notion</h3><dl><dt>Waarvoor</dt><dd>Relatiebeheer, trajectoverzicht en feedback</dd><dt>Welke gegevens</dt><dd>Naam, contactgegevens, rol, contactmomenten, status van het traject, je feedback en je ervaring; geen financiële details, geen bijzondere gegevens</dd><dt>Locatie en doorgifte</dt><dd>VS; Data Privacy Framework en standaardcontractbepalingen</dd><dt>Verwerkersovereenkomst</dt><dd>Notion Data Processing Addendum</dd></dl></div><div class="doel"><h3>Plaud</h3><dl><dt>Waarvoor</dt><dd>Opname, transcriptie en verslag van gesprekken</dd><dt>Welke gegevens</dt><dd>Audio, transcript, verslag</dd><dt>Locatie en doorgifte</dt><dd>EU (Frankfurt); geen training op klantdata</dd><dt>Verwerkersovereenkomst</dt><dd>Plaud-voorwaarden met verwerkersbepalingen</dd></dl></div><div class="doel"><h3>Anthropic (Claude, zakelijk abonnement)</h3><dl><dt>Waarvoor</dt><dd>AI-ondersteuning bij verslaglegging, concepten, dossierordening en het verwerken van feedback, volgens bijlage B</dd><dt>Welke gegevens</dt><dd>Gespreksverslagen, conceptteksten, rekenmodellen met financiële gegevens, en wat je invult op het feedbackformulier; zonder BSN en zonder gezondheidsgegevens</dd><dt>Locatie en doorgifte</dt><dd>VS; Data Privacy Framework en standaardcontractbepalingen; geen training op klantdata</dd><dt>Verwerkersovereenkomst</dt><dd>Anthropic Data Processing Addendum</dd></dl></div><div class="doel"><h3>Zapier</h3><dl><dt>Waarvoor</dt><dd>Koppelingen tussen systemen</dd><dt>Welke gegevens</dt><dd>Alleen metadata: naam, datum, verwijzing; nooit inhoud van documenten</dd><dt>Locatie en doorgifte</dt><dd>VS; standaardcontractbepalingen</dd><dt>Verwerkersovereenkomst</dt><dd>Zapier Data Processing Addendum</dd></dl></div><div class="doel"><h3>Kit</h3><dl><dt>Waarvoor</dt><dd>Nieuwsbrief, wachtlijst en mails bij de online cursus</dd><dt>Welke gegevens</dt><dd>Naam, e-mailadres, open- en klikgedrag, je antwoorden op de vragen na je aanmelding</dd><dt>Locatie en doorgifte</dt><dd>VS; Data Privacy Framework en standaardcontractbepalingen</dd><dt>Verwerkersovereenkomst</dt><dd>Kit Data Processing Addendum</dd></dl></div><div class="doel"><h3>Cloudflare</h3><dl><dt>Waarvoor</dt><dd>Bezoeken tellen op arkohoondert.nl (Web Analytics)</dd><dt>Welke gegevens</dt><dd>Paginabezoek, verwijzende site, land, type apparaat en browser; geen cookies en geen opslag van je IP-adres</dd><dt>Locatie en doorgifte</dt><dd>VS; Data Privacy Framework en standaardcontractbepalingen</dd><dt>Verwerkersovereenkomst</dt><dd>Cloudflare Data Processing Addendum</dd></dl></div><div class="doel"><h3>Cloudflare, cursussite leer.arkohoondert.nl</h3><dl><dt>Waarvoor</dt><dd>Inloggen op de online cursus, toegang tot lessen en video&#39;s (Pages, Workers, Stream) en bescherming tegen misbruik (Turnstile)</dd><dt>Welke gegevens</dt><dd>E-mailadres, welke cursus of welk abonnement je hebt, inlogmomenten, IP-adres en technische gegevens voor beveiliging</dd><dt>Locatie en doorgifte</dt><dd>VS; Data Privacy Framework en standaardcontractbepalingen</dd><dt>Verwerkersovereenkomst</dt><dd>Cloudflare Data Processing Addendum</dd></dl></div><div class="doel"><h3>Cloudflare, feedbackformulier vertel.arkohoondert.nl</h3><dl><dt>Waarvoor</dt><dd>Het formulier voor feedback en ervaringen (Pages, D1) en bescherming tegen misbruik</dd><dt>Welke gegevens</dt><dd>Wat je op het formulier invult; je IP-adres alleen onherkenbaar gemaakt en hooguit een uur</dd><dt>Locatie en doorgifte</dt><dd>Opslag van je antwoorden in de EU; Cloudflare is een Amerikaans bedrijf, Data Privacy Framework en standaardcontractbepalingen</dd><dt>Verwerkersovereenkomst</dt><dd>Cloudflare Data Processing Addendum</dd></dl></div><div class="doel"><h3>GitHub</h3><dl><dt>Waarvoor</dt><dd>Hosting van de website arkohoondert.nl (GitHub Pages)</dd><dt>Welke gegevens</dt><dd>IP-adres en technische gegevens van je bezoek, in serverlogs voor beveiliging</dd><dt>Locatie en doorgifte</dt><dd>VS; Data Privacy Framework en standaardcontractbepalingen</dd><dt>Verwerkersovereenkomst</dt><dd>Voorwaarden en privacyverklaring van GitHub</dd></dl></div><div class="doel"><h3>Stripe</h3><dl><dt>Waarvoor</dt><dd>Betalingen en abonnementen voor de online cursus, facturen en bonnen</dd><dt>Welke gegevens</dt><dd>Naam, e-mailadres, factuuradres, gekocht product, betaalgegevens en betaalstatus; volledige kaartgegevens ziet alleen Stripe, niet ik</dd><dt>Locatie en doorgifte</dt><dd>EU (Ierland) en VS; Data Privacy Framework en standaardcontractbepalingen</dd><dt>Verwerkersovereenkomst</dt><dd>Stripe Data Processing Agreement; voor fraudepreventie en wettelijke plichten is Stripe zelf verantwoordelijk</dd></dl></div><div class="doel"><h3>Boekhouder</h3><dl><dt>Waarvoor</dt><dd>Administratie en aangiften</dd><dt>Welke gegevens</dt><dd>Factuur- en betalingsgegevens</dd><dt>Locatie en doorgifte</dt><dd>Nederland</dd><dt>Verwerkersovereenkomst</dt><dd>Zelfstandig verantwoordelijke; geheimhouding in opdrachtovereenkomst</dd></dl></div><div class="doel"><h3>Bank</h3><dl><dt>Waarvoor</dt><dd>Betalingsverkeer</dd><dt>Welke gegevens</dt><dd>Naam, IBAN, betalingsomschrijving</dd><dt>Locatie en doorgifte</dt><dd>EU</dd><dt>Verwerkersovereenkomst</dt><dd>Zelfstandig verantwoordelijke</dd></dl></div></section><section class="artikel" id="pv-B"><h2><span>Bijlage B</span>AI-protocol</h2><p>Zeven regels voor het gebruik van AI-hulpmiddelen in mijn praktijk. Ze gelden voor mij en voor iedereen die ik in de toekomst bij mijn werk betrek.</p><div class="lid"><b>1</b><p>Alleen zakelijke abonnementen met een verwerkersovereenkomst zien klantgegevens. Consumentenabonnementen niet, ook niet even.</p></div><div class="lid"><b>2</b><p>Geen BSN, geen gegevens over gezondheid en geen volledige belastingaangiften in een prompt of upload.</p></div><div class="lid"><b>3</b><p>Het hulpmiddel schrijft concepten; ik controleer, pas aan en teken. Beslissingen en adviezen zijn altijd van mij.</p></div><div class="lid"><b>4</b><p>Rekenwerk gebeurt in mijn planningssoftware of in een rekenmodel met formules die ik kan controleren. Een AI-hulpmiddel mag dat model opstellen of aansturen, maar de getallen komen nooit uit het taalmodel zelf. Ik controleer elk model en elke uitkomst voordat ik ze gebruik.</p></div><div class="lid"><b>5</b><p>Elk dossierstuk dat met AI-ondersteuning is voorbereid, krijgt één regel: concept met AI-ondersteuning, gecontroleerd door Arko Hoondert op (datum).</p></div><div class="lid"><b>6</b><p>De leverancier gebruikt klantgegevens niet om modellen te trainen. Dat controleer ik bij het afsluiten van een abonnement en daarna jaarlijks.</p></div><div class="lid"><b>7</b><p>Klanten lezen in deze privacyverklaring welke hulpmiddelen ik gebruik en waarvoor, en kunnen bezwaar maken. Bij bezwaar werk ik zonder deze hulpmiddelen.</p></div></section>
 <p class="slot">Arko Hoondert, Tweede Helmersstraat 41-2, 1054 CC Amsterdam. KvK 85352012, info@arkohoondert.nl. Versie 1.6, 27 december 2026.</p>
 <p><a class="terug" href="#privacy" data-top="1">Naar boven ↑</a></p>
</div></section>`};

P['leer-start']={lang:'nl',t:'Cursus openen (leer.)',kaal:true,hoort:'resources',h:`
<section class="sec"><div class="kol smal stapel-l">
 <p class="proto-noot">Voorbeeld van leer.arkohoondert.nl in de nieuwe stijl. Zelfde teksten en werking als nu; alleen de vormgeving verandert. Niet in het menu: je komt hier via de knop na aankoop, de cursuspagina en de mails.</p>
 <div class="stapel"><p class="lab">Jouw Financieel Levensplan</p><h1>Open je <em>cursus</em></h1><p class="intro">Vul het e-mailadres in waarmee je de cursus kocht. Dan open ik de cursus op dit toestel.</p></div>
 <form class="blok leerform" id="lform">
  <label for="l-mail">E-mailadres van de koop</label><input id="l-mail" type="email" autocomplete="email">
  <label class="vink"><input type="checkbox"><span>Ik wil de cursus nu openen. Ik weet dat ik daardoor mijn herroepingsrecht verlies.</span></label>
  <p class="klein">Je krijgt hiervan direct een bevestiging per e-mail.</p>
  <div class="robot">Hier staat de controle van Cloudflare: ik ben geen robot.</div>
  <button class="knop" type="submit">Open de cursus</button>
 </form>
 <div class="stapel klein-tekst"><p>Werk je samen met je partner? Log op het andere toestel in met hetzelfde e-mailadres.</p>
 <p>Ik gebruik je e-mailadres alleen om te controleren of je de cursus kocht. Op dit toestel zet ik één cookie, zodat je niet steeds opnieuw hoeft in te loggen. Welke lessen je af hebt, onthoudt je eigen browser. Ik krijg alleen te zien of je begonnen bent, of je halverwege bent, of je plan af is en welke route je koos. Zo passen mijn mails bij waar je staat. Wat je in je werkboek schrijft, zie ik nooit.</p>
 <p>Nog niet gekocht? <a href="#leer-proef">Kijk eerst een les mee</a>.</p></div>
 <div class="leervoet"><p>Uitleg, geen persoonlijk advies. Arko Hoondert, financieel levensplanner. Deze cursus is voor eigen gebruik door de koper en diens partner of klankbord; delen of doorsturen mag niet.</p><p>Arko Hoondert · KvK 85352012 · Tweede Helmersstraat 41-2, 1054 CC Amsterdam · <a href="mailto:info@arkohoondert.nl">info@arkohoondert.nl</a> · <a href="https://billing.stripe.com/p/login/dRm14maqX70578Y13H77O00">Abonnement en facturen</a> · <a href="#leer-start">Overeenkomst herroepen</a> · <a href="#leer-start">Uitloggen op dit toestel</a></p></div>
</div></section>`};

P['leer-proef']={lang:'nl',t:'Proefles (leer.)',kaal:true,hoort:'resources',h:`
<section class="sec"><div class="kol smal stapel-l">
 <p class="proto-noot">Voorbeeld van leer.arkohoondert.nl/proef in de nieuwe stijl. De knop Bekijk de cursus gaat nu naar de homepage; in de nieuwe site gaat hij naar de cursuspagina.</p>
 <div class="stapel"><p class="lab">Jouw Financieel Levensplan · proefles</p><h1>Kijk een <em>les</em> mee</h1><p class="intro">Zo ziet een workshop eruit. Eerst doe ik het voor, daarna druk je op pauze en ben jij aan de beurt, in je werkboek. Je hoeft niet in te loggen.</p></div>
 <ul class="lessen"><li><a href="#leer-proef"><span class="nr">00</span><span>Welkom, zo werkt deze cursus</span><span class="pil">Binnenkort</span></a></li></ul>
 <div class="blok stapel"><p class="lab">De hele cursus</p><p>In de hele cursus maak je in vijftien workshops je eigen financieel levensplan, met een werkboek en een rekenblad.</p><p><a class="knop" href="#cursus">Bekijk de cursus</a></p><p class="klein">Heb je de cursus al? <a href="#leer-start">Open hem hier</a>.</p></div>
 <div class="leervoet"><p>Uitleg, geen persoonlijk advies. Arko Hoondert, financieel levensplanner. Deze cursus is voor eigen gebruik door de koper en diens partner of klankbord; delen of doorsturen mag niet.</p><p>Arko Hoondert · KvK 85352012 · Tweede Helmersstraat 41-2, 1054 CC Amsterdam · <a href="mailto:info@arkohoondert.nl">info@arkohoondert.nl</a> · <a href="https://billing.stripe.com/p/login/dRm14maqX70578Y13H77O00">Abonnement en facturen</a> · <a href="#leer-start">Overeenkomst herroepen</a> · <a href="#leer-start">Uitloggen op dit toestel</a></p></div>
</div></section>`};

P.vertel={lang:'nl',t:'Hoe was het voor jou? (vertel.)',kaal:true,hoort:'levensplanning',h:`
<section class="sec"><div class="kol smal stapel-l">
 <p class="proto-noot">Voorbeeld van vertel.arkohoondert.nl in de nieuwe stijl: geen vonk, geen lat, geen donkergroene band meer. Niet in het menu: de link staat in de mail na het standhoudgesprek. Ervaringen die klanten in stap 2 willen delen, komen met hun toestemming op de pagina Levensplanning.</p>
 <div id="v-start" class="stapel-l">
  <div class="bio"><img src="/img/vierkant.webp" alt="Arko Hoondert" width="90" height="90"><p><b style="font-weight:500;color:var(--ink)">Arko Hoondert</b><br>Financieel levensplanner</p></div>
  <div class="stapel"><p class="lab">Financiële planning één op één</p><h1>Hoe was het <em>voor jou</em>?</h1><p class="intro">Je hebt ons traject afgerond. Ik wil graag weten wat het je heeft opgeleverd, en wat beter kan.</p><p>Het kost je vijf minuten. Wat je hier schrijft, lees ik zelf. Daarna kun je, als je wilt, je ervaring delen met mensen die nog twijfelen.</p></div>
  <p><button class="knop" type="button" data-v-begin="1">Begin</button></p>
 </div>
 <form id="v-stap1" class="stapel-l leerform" hidden>
  <div class="stapel"><p class="lab">Stap 1 van 2</p><h1>Eerst voor mij</h1><p>Dit deel blijft tussen ons. Kritiek is net zo welkom als lof.</p></div>
  <fieldset><legend>Hoe kijk je terug op ons traject?</legend><div class="sterren">${[1,2,3,4,5].map(n=>`<label><input type="radio" name="ster" value="${n}"><span>${n}</span></label>`).join('')}</div><p class="klein">1 is slecht, 5 is uitstekend.</p></fieldset>
  <fieldset><legend>Wat heb je ermee gedaan?</legend><div class="keuzes">${['Een keuze gemaakt','Een gesprek gevoerd met mijn partner of familie','Iets laten vastleggen bij de notaris','Mijn geld anders ingericht','Nog niets, maar ik weet wat ik wil','Nog niets'].map(t=>`<label><input type="checkbox"><span>${t}</span></label>`).join('')}</div></fieldset>
  <label for="v-best">Wat werkte het best?</label><textarea id="v-best"></textarea>
  <label for="v-beter">Wat kan beter?</label><textarea id="v-beter"></textarea><p class="klein">Juist dit helpt me het meest.</p>
  <label for="v-naam">Je naam (mag leeg)</label><input id="v-naam" autocomplete="name">
  <label for="v-mail">Je e-mailadres (mag leeg)</label><input id="v-mail" type="email" autocomplete="email"><p class="klein">Laat je dit leeg, dan blijft je feedback anoniem en kan er niet op gereageerd worden.</p>
  <p><button class="knop" type="submit">Verder</button></p>
 </form>
 <p class="klein c" style="margin-top:48px">Arko Hoondert, financieel levensplanner. Vragen: <a href="mailto:info@arkohoondert.nl">info@arkohoondert.nl</a>.</p>
</div></section>`};

P.contact={lang:'nl',t:'Contact',h:`
<section class="sec"><div class="kol stapel-l">
 <div class="stapel"><h1>Neem contact op</h1><p class="intro">Wil je kennismaken? Kies direct een moment in mijn agenda. Twintig minuten, gratis, via video.</p></div>
 <p><a class="knop" href="${BOOK}">Plan een gratis kennismaking</a></p>
 <ul class="routes">
  <li><span class="lab">Bellen</span><a href="tel:+31651739714">06 51 73 97 14</a></li>
  <li><span class="lab">Mailen</span><a href="mailto:arko@arkohoondert.nl">arko@arkohoondert.nl</a></li>
  <li><span class="lab">LinkedIn</span><a href="${LI}">linkedin.com/in/arkohoondert</a></li>
 </ul>
 <p class="klein">Deel nog geen gevoelige gegevens per mail, zoals je burgerservicenummer of financiële documenten. Die bespreken we in het gesprek.</p>
 <p class="klein">Arko Hoondert · KvK 85352012 · btw-id NL004086452B40 · Tweede Helmersstraat 41-2, 1054 CC Amsterdam</p>
</div></section>`};

P.sponsoring={lang:'nl',t:'Sponsoring (nog niet in menu)',h:`
<section class="sec"><div class="kol"><p class="proto">Voorbeeld, nog niet zichtbaar op de site. Deze pagina komt in het menu vanaf 2.500 inschrijvingen. Gestippeld onderstreept = nog in te vullen met cijfers uit Kit.</p></div></section>
<section class="sp-held"><div class="kol">
 <p class="lab">Sponsor Keuzes die standhouden</p>
 <h1>Laat jezelf zien aan 2.500+<br>professionals en ondernemers.</h1>
 <p><a class="knop" href="#contact">Promoot je bedrijf vanaf €&nbsp;<span class="todo" title="voorstel">250</span>&nbsp;→</a></p>
 <div class="sp-cijfers"><div><b>2.500+</b>lezers per week</div><div><b><span class="todo" title="in te vullen">··%</span></b>gemiddeld geopend</div><div><b>8.15 uur</b>elke zaterdag</div></div>
 <figure class="sp-quote"><p class="lab">Van een eerdere sponsor</p><blockquote><span class="todo" title="alleen een echte reactie, met toestemming">Hier komt de eerste echte reactie van een sponsor. Tot die er is, blijft dit blok weg.</span></blockquote><figcaption class="klein"><span class="todo" title="in te vullen">Naam, functie en bedrijf</span></figcaption></figure>
</div></section>
<section class="sec"><div class="kol">
 <h2 style="text-align:center;margin-bottom:24px">Waarom sponsoren?</h2>
 <div class="stapel">
 <p>Keuzes die standhouden bereikt elke zaterdag <strong>2.500+ lezers</strong> met een essay over grote levenskeuzes: stoppen met werken, de kinderen helpen, het huis, samen verder of niet. En wat dat betekent voor je geld.</p>
 <p>Mijn lezers staan midden in hun leven. Ze willen het anders inrichten, of het goed regelen voor later. Ze zoeken rust, tijd en ruimte, en betalen graag voor wat daar echt bij helpt.</p>
 <p>Helpt jouw product of dienst hen daarbij, dan staat het naast de ideeën waarvoor ze zich hebben aangemeld.</p>
 </div>
 <div class="tabel" style="margin-top:32px"><table class="sp-tabel"><thead><tr><th>Waarom sponsoren?</th><th>De lezers die je bereikt</th></tr></thead><tbody>
  <tr><th scope="row">Een relevante groep lezers</th><td>Ruim <strong>2.500 lezers</strong> die geïnteresseerd zijn in leven, werk en geld</td></tr>
  <tr><th scope="row">Vaste lezers</th><td><strong><span class="todo" title="in te vullen">··</span> lezers</strong> openden de afgelopen 90 dagen minstens 10 edities</td></tr>
  <tr><th scope="row">Mensen die al kopen</th><td><strong><span class="todo" title="in te vullen">··</span> lezers</strong> kochten al een cursus of traject bij mij</td></tr>
  <tr><th scope="row">Lezers met eigen invloed</th><td><strong><span class="todo" title="alleen met Subscriber Signals (Kit Pro)">··</span> lezers</strong> hebben meer dan 5.000 volgers op LinkedIn</td></tr>
  <tr><th scope="row">Een Nederlands publiek</th><td>Ongeveer <strong><span class="todo" title="in te vullen">··%</span></strong> van de lezers woont volgens Kit in Nederland</td></tr>
 </tbody></table></div>
 <p style="margin-top:28px">Voor merken die mensen helpen hun leven bewust in te richten, biedt Keuzes die standhouden een directe kennismaking met lezers die daar al jaren mee bezig zijn.</p>
 <p style="text-align:center;margin-top:28px"><a class="knop" href="#contact">Promoot je bedrijf vanaf €&nbsp;<span class="todo" title="voorstel">250</span>&nbsp;→</a></p>
</div></section>
<section class="sec"><div class="kol sp-plek">
 <div class="stapel"><p class="lab">Eén eenvoudige plek</p><h2>Jouw aanbod, mijn lezers.</h2><p>Eén tekstadvertentie in een zaterdageditie.</p></div>
 <div class="sp-kaart"><h3>Kort en raak.</h3><dl><div><dt>Kop</dt><dd>tot 55 tekens</dd></div><div><dt>Tekst</dt><dd>tot 140 tekens</dd></div><div><dt>Knop</dt><dd>tot 20 tekens</dd></div><div><dt>Vorm</dt><dd>Alleen tekst, geen beeld</dd></div></dl><p class="klein">Spaties tellen mee. Je advertentie staat in de editie als Gesponsord.</p></div>
</div></section>
<section class="sec"><div class="kol" style="text-align:center">
 <p class="lab">Zo werkt het</p><h2>Kies een zaterdag. Stuur je beste aanbod.</h2>
 <ol class="sp-stappen" style="text-align:left">
  <li><small>01</small><h3>Kies je datum.</h3><p>Boek een plek voor €&nbsp;<span class="todo" title="voorstel">250</span>, of wees de enige sponsor voor €&nbsp;<span class="todo" title="voorstel">400</span>. Bij allebei hoort één advertentie.</p></li>
  <li><small>02</small><h3>Stuur je tekst.</h3><p>Stuur je advertentie na het boeken. Uiterlijk maandag 17.00 uur voor jouw editie.</p></li>
  <li><small>03</small><h3>Ontmoet de lezers.</h3><p>Je advertentie staat zaterdag om 8.15 uur in Keuzes die standhouden.</p></li>
 </ol>
 <p><a class="knop" href="#contact">Promoot je bedrijf vanaf €&nbsp;<span class="todo" title="voorstel">250</span>&nbsp;→</a></p>
</div></section>
<section class="sec"><div class="kol sp-regels">
 <h2 style="text-align:center">Voordat je boekt.</h2>
 <h3>Tekst en redactie</h3>
 <p>Schrijf je advertentie in je eigen woorden en stuur hem uiterlijk maandag 17.00 uur voor jouw editie. Ik pas soms een woord aan, zodat hij goed naast het essay leest.</p>
 <h3>Wie ik niet aanneem</h3>
 <p>Ik ben altijd onafhankelijk. Daarom neem ik geen aanbieders van financiële producten aan: geen banken, verzekeraars, hypotheken, beleggingen of crypto, en geen adviseurs die provisie ontvangen.</p>
 <h3>Boeken en annuleren</h3>
 <p>Na het boeken kun je niet meer annuleren, verzetten of je geld terugvragen. Elke plek blijft tot de verzending onder voorbehoud van mijn laatste toets op inhoud, recht en merk. Annuleer ik een plek die nog niet is verschenen, dan krijg je je geld volledig terug.</p>
 <h3>Jouw stem, jouw landingspagina</h3>
 <p>Je mag mijn lezers een speciaal aanbod doen. Gebruik geen foto's of naam van mij op je landingspagina, en schrijf niets wat suggereert dat ik je bedrijf aanbeveel of met je samenwerk.</p>
</div></section>
<section class="sec"><div class="kol" style="text-align:center">
 <p class="lab">Jouw volgende zaterdag</p><h2 style="margin:10px 0 28px">Zet je aanbod in goed gezelschap.</h2>
 <p><a class="knop" href="#contact">Promoot je bedrijf vanaf €&nbsp;<span class="todo" title="voorstel">250</span>&nbsp;→</a></p>
</div></section>`};

/* ================= ENGLISH ================= */
P.en={lang:'en',t:'Home (English)',bare:true,h:`
<main class="thuis"><div class="kol stapel-l">
 <div class="kopfoto"><img class="rond" src="/img/vierkant.webp" alt="Arko Hoondert" width="112" height="112"><span class="nav">${taal('en','en')}</span></div>
 <div class="hallo"><h1>Hi, I'm Arko Hoondert.</h1> <p class="lead">I'm a financial life planner. I played rugby for the Netherlands and raised more than 250 million euros for charity. I live in Amsterdam and I'm building a cottage in the Zeeland countryside.</p></div>
 ${nav('en','en',1)}
</div></main>`};

P['en-about']={lang:'en',t:'About',h:`
<section class="sec"><div class="kol stapel-l">
 <h1>Hi, I'm Arko.</h1>
 <p class="intro">I help people make big life decisions that last, and that work financially too. I played rugby for the Netherlands, and over my career I have raised more than 250 million euros for charity. I still work for a good cause today, at Het Zeeuwse Landschap.</p>
 <div class="duo"><figure class="pola"><img src="/img/portret3.webp" alt="Portrait of Arko Hoondert in a grey shirt" width="1026" height="765"></figure><figure class="pola"><img src="/img/touch-rugby.webp" alt="Arko playing touch rugby in an orange Dutch shirt" width="900" height="600" style="object-position:35% 50%"></figure></div>
</div></section>
<section class="sec"><div class="kol stapel-l">
 <h2>The 20-second version</h2>
 <ul class="tijd">
  <li><b>2005 to 2011</b><span>Played rugby for the Netherlands. Barely finished my degree and was always broke.</span></li>
  <li><b>2011 to 2021</b><span>Worked in fundraising for KiKa, PeerWorks and KWF.</span></li>
  <li><b>2021 to 2025</b><span>Got my MBA, worked at a crowdfunding platform where I helped more than 80 organisations, played in the 2024 Touch Rugby World Cup and created courses.</span></li>
  <li><b>2025 to now</b><span>Working as a financial life planner.</span></li>
  <li><b>2027</b><span>My book comes out, in Dutch.</span></li>
 </ul>
</div></section>
<section class="sec"><div class="kol stapel-l">
 <h2>The 2-minute version</h2>
 <div class="essay">
 <p>From 2005 to 2011 I played for the Dutch national rugby team. I had plenty of talent but no plan. Then I spent ten years in fundraising: first at KiKa, a children’s cancer charity, then at my own consultancy, and finally on the management team of KWF, the Dutch Cancer Society. In 2021 I left. I wanted to work more closely with people and help them make choices that last. I didn’t leave charity work behind: in 2023 I worked at a crowdfunding platform, where I helped more than 80 organisations.</p>
 <p>Today I help people, usually couples, plan their lives. I’m writing a book, and two days a week I work for Het Zeeuwse Landschap, a nature conservation charity in Zeeland. I have been in a relationship with an expat since 2015, so I have seen up close what it takes to build a life in a country that isn’t your own. I live in the Helmersbuurt in Amsterdam and I’m building a cottage in the Zeeland countryside.</p>
 </div>
 <div class="fotos">
  <figure class="pola"><img src="/img/coach-tovaal.webp" alt="Arko coaching his team in a shirt and tie" style="object-position:52% 40%"><figcaption>Coaching at Tovaal.</figcaption></figure>
  <figure class="pola"><img src="/img/brommer.webp" alt="A vintage moped packed with camping gear by the water" width="506" height="900" style="object-position:50% 68%"><figcaption>Packed for a trip.</figcaption></figure>
  <figure class="pola"><img src="/img/schaakbord.webp" alt="A chessboard with a game in progress on a wooden table" width="768" height="768"><figcaption>Fond of card and board games.</figcaption></figure>
 </div>
</div></section>
${slot('en')}`};

P['en-essays']={lang:'en',t:'Essays',h:`
<section class="sec"><div class="kol stapel-l">
 ${lijstkop('en')}
</div></section>`};

P['en-resources']={lang:'en',t:'Resources',h:`
<section class="sec"><div class="kol c stapel">
 <p class="lab">A few things I’ve made</p>
 <h1 class="rkop">Resources for choices<br>that last.</h1>
 <p class="intro">A free guide for internationals who came for a few years and are now here to stay.</p>
</div></section>
<section class="sec rblok"><div class="breed">
 <div class="c stapel"><h2>Start with a free guide.</h2><p class="mute">Something useful you can use today.</p></div>
 <ul class="rkaarten een">
  ${kaartje('Guide','For internationals','Staying for good','When a short stay turns into a long one, take a fresh look at your pension, your marriage, your will and your home. Nine short chapters, 23 pages.','Get the free guide','/en/guide/')}
 </ul>
</div></section>
<section class="sec rblok"><div class="kol c stapel">
 <h2>One lesson, every Saturday.</h2>
 <p class="mute">On making choices that last, financially too.</p>
 <p><a class="pijl" href="#en-essays">Get the Saturday Essay →</a></p>
</div></section>`};

P['en-life-planning']={lang:'en',t:'Life planning',h:`
<section class="sec"><div class="kol stapel-l">
 <div class="stapel"><p class="lab">Life planning</p><h1>A life plan that lasts, made with you.</h1><p class="intro">A plan for the next ten to twenty years. First how you want to live, then what that means for your money. We also check that it still works if life doesn’t go as planned. I usually work with couples, at the kitchen table or by video call, and everything can be in English.</p></div>
 <p><a class="knop" href="#begin">Book a free introductory call</a></p>
 <div class="cijfers"><span><b>20 min</b>introductory call, free</span><span><b>Fixed price</b>agreed in writing first</span><span><b>No commission</b>I work for you</span></div>
</div></section>
<section class="sec" id="how-it-works"><div class="kol stapel-l">
 <h2>How it works</h2>
 <ol class="stappen">
  <li><div><b>Introductory call.</b> Twenty minutes, free, by video call. You’ll find out whether a plan would help you and what it would cost.</div></li>
  <li><div><b>The full picture.</b> First what you want from life, then your income, savings, pension and home.</div></li>
  <li><div><b>Choices.</b> We test every choice against a long life, a short life and a shitty life. A choice only counts if it works in all three.</div></li>
  <li><div><b>Your plan in writing.</b> Two weeks later we meet again to check that it still works for you. If something doesn’t, we change it.</div></li>
 </ol>
</div></section>
<section class="sec" id="fees"><div class="kol stapel-l">
 <div class="stapel"><h2>What does it cost?</h2><p>Answer three questions and you’ll see what it would cost you.</p></div>
 <form class="hulp" id="hulp" onsubmit="return false">
  <fieldset><legend>What would you like help with?</legend><div class="keuzes">
   ${[['heel','The full picture: my life and my money in one plan'],['keuze','One big decision: stopping work, selling a business, separating, helping the children, a second home'],['nalaten','My will and lasting power of attorney'],['geven','Giving to charity'],['weet','I don’t know yet']].map(([v,t],i)=>`<label><input type="radio" name="q1" id="q1-${v}" value="${v}"${i==0?' checked':''}><span>${t}</span></label>`).join('')}
  </div></fieldset>
  <fieldset id="f2"><legend>How do you earn your money?</legend><div class="keuzes">
   ${[['loon','I’m employed or retired'],['ez','As a sole trader'],['bv','Through a limited company (BV)']].map(([v,t],i)=>`<label><input type="radio" name="q2" id="q2-${v}" value="${v}"${i==0?' checked':''}><span>${t}</span></label>`).join('')}
  </div></fieldset>
  <fieldset id="f3"><legend>How complicated is it?</legend><div class="keuzes">
   ${[['een','Straightforward: one household, one home, and an income and pension that are easy to follow'],['meer','There’s more going on: a blended family, a divorce, more than one home, a holding company, money abroad, caring for a child or parent'],['weet','I don’t know']].map(([v,t],i)=>`<label><input type="radio" name="q3" id="q3-${v}" value="${v}"${i==0?' checked':''}><span>${t}</span></label>`).join('')}
  </div></fieldset>
  <div class="antwoord" id="antwoord" aria-live="polite"></div>
 </form>
 <details id="all-fees"><summary>All fees at a glance</summary><div class="stapel">
  <div class="tabel"><table><thead><tr><th>Plan</th><th class="n">Straightforward</th><th class="n">More going on</th></tr></thead><tbody>
   <tr><td>Financial Life Plan, employed or retired</td><td class="n">€3,500<span class="ex">€2,893 excl. VAT</span></td><td class="n">€4,500<span class="ex">€3,719 excl. VAT</span></td></tr>
   <tr><td>Financial Life Plan, sole trader</td><td class="n">€4,550<span class="ex">€3,760 excl. VAT</span></td><td class="n">€6,000<span class="ex">€4,959 excl. VAT</span></td></tr>
   <tr><td>Financial Life Plan, limited company (BV)</td><td class="n">€5,808<span class="ex">€4,800 excl. VAT</span></td><td class="n">€9,075<span class="ex">€7,500 excl. VAT</span></td></tr>
   <tr><td>Turning Point: one big decision, with the numbers worked out</td><td class="n">€2,250<span class="ex">€1,860 excl. VAT</span></td><td class="n">€2,950<span class="ex">€2,438 excl. VAT</span></td></tr>
   <tr><td>Your estate in order (notary fees separate)</td><td class="n">€1,750<span class="ex">€1,446 excl. VAT</span></td><td class="n">€2,650<span class="ex">€2,190 excl. VAT</span></td></tr>
   <tr><td>Giving to charity</td><td class="n">€1,350<span class="ex">€1,116 excl. VAT</span></td><td class="n">€1,950<span class="ex">€1,612 excl. VAT</span></td></tr>
   <tr><td>Single session: 90 minutes on your own, 120 minutes together</td><td class="n">€450<span class="ex">€372 excl. VAT</span></td><td class="n">€550 together<span class="ex">€455 excl. VAT</span></td></tr>
  </tbody></table></div>
  <p>All fees include VAT. Did you start with a single session or a Turning Point? If you begin a Financial Life Plan within three months, I take what you paid off the price. Is your question not on this list? See <a href="#custom">custom work</a>.</p>
 </div></details>
</div></section>
<section class="sec" id="staying-for-good"><div class="kol stapel-l">
 <div class="stapel"><p class="lab">For internationals</p><h2>Came for a few years, and stayed?</h2><p>The Staying for good review is one long conversation with you and your partner. You fill in a short questionnaire first. Within a week you get a written overview: what to arrange, in which order, and with whom.</p></div>
 <div class="tabel"><table><tbody><tr><td>Staying for good review</td><td class="n">€1,250<span class="ex">€1,033 excl. VAT</span></td></tr></tbody></table></div>
 <p><a class="pijl" href="/en/staying-for-good/">Read more about Staying for good →</a></p>
</div></section>
<section class="sec" id="custom"><div class="kol stapel-l">
 <div class="stapel"><p class="lab">Custom work</p><h2>Is your question not on the list?</h2><p>Some work is hard to estimate in advance. In that case we first work out how big the job is, and then agree on a price.</p></div>
 <ol class="stappen">
  <li><div><b>Introductory call.</b> Free. We look at what’s going on.</div></li>
  <li><div><b>Proposal.</b> A fixed price, or a budget with a maximum.</div></li>
  <li><div><b>Hourly rate.</b> €200 including VAT (€165 excl. VAT). I only go above the maximum if you agree.</div></li>
 </ol>
</div></section>
<section class="sec" id="after"><div class="kol stapel-l">
 <div class="stapel"><h2>After that: your own planner</h2><p>A plan is right on the day it’s finished. After that your life changes, and so do the rules. Once your first plan is ready, you can choose one of these:</p></div>
 <div class="tabel"><table><tbody>
  <tr><td><b style="font-weight:500;color:var(--ink)">Annual review</b><br>One meeting a year, your plan updated with new numbers, and answers to your questions in between.</td><td class="n">€135 a month<span class="ex">€112 excl. VAT</span></td></tr>
  <tr><td><b style="font-weight:500;color:var(--ink)">Personal planner</b><br>Two meetings a year, one big decision worked out, and I help you prepare for meetings with your notary, tax adviser and accountant.</td><td class="n">€345 a month<span class="ex">€285 excl. VAT</span></td></tr>
  <tr><td><b style="font-weight:500;color:var(--ink)">Family planner</b><br>Four meetings a year, one family meeting with your children, and all your advisers working from the same plan. Help in an emergency for up to ten hours a year, then €200 an hour. No more than six families at a time.</td><td class="n">€995 a month<span class="ex">€822 excl. VAT</span></td></tr>
 </tbody></table></div>
 <p class="klein">A subscription first runs for one year. If you stop sooner, you pay for the work done and the costs already made. After that you can cancel in any month. If you pay by the year, you pay for ten months.</p>
 <details class="abon"><summary>What you get with each subscription</summary><div class="stapel"><div class="vt-wrap"><table class="vt"><thead><tr><th></th><th>Annual review</th><th>Personal planner</th><th>Family planner</th></tr></thead><tbody><tr class="g"><th colspan="4" scope="colgroup">Meetings</th></tr><tr><th scope="row">Meetings a year</th><td>1</td><td>2</td><td>4</td></tr><tr><th scope="row">Together with your partner</th><td><span class="v">✓<span class="verborgen"> Included</span></span></td><td><span class="v">✓<span class="verborgen"> Included</span></span></td><td><span class="v">✓<span class="verborgen"> Included</span></span></td></tr><tr><th scope="row">Family meeting with your children</th><td><span class="no">·<span class="verborgen"> Not included</span></span></td><td><span class="no">·<span class="verborgen"> Not included</span></span></td><td>1 a year</td></tr><tr><th scope="row">A meeting for your adult children</th><td><span class="no">·<span class="verborgen"> Not included</span></span></td><td><span class="no">·<span class="verborgen"> Not included</span></span></td><td>1 per child a year, up to 3 children</td></tr><tr class="g"><th colspan="4" scope="colgroup">Your plan</th></tr><tr><th scope="row">Plan updated with new numbers</th><td>Every year</td><td>Every year</td><td>After every change</td></tr><tr><th scope="row">Reference document updated</th><td><span class="v">✓<span class="verborgen"> Included</span></span></td><td><span class="v">✓<span class="verborgen"> Included</span></span></td><td><span class="v">✓<span class="verborgen"> Included</span></span></td></tr><tr><th scope="row">Big decisions worked out</th><td><span class="no">·<span class="verborgen"> Not included</span></span></td><td>1 a year, up to 8 hours</td><td>Whenever they come up</td></tr><tr><th scope="row">A message from me when new rules affect your plan</th><td><span class="v">✓<span class="verborgen"> Included</span></span></td><td><span class="v">✓<span class="verborgen"> Included</span></span></td><td><span class="v">✓<span class="verborgen"> Included</span></span></td></tr><tr class="g"><th colspan="4" scope="colgroup">Getting things in order</th></tr><tr><th scope="row">Will and lasting power of attorney reviewed</th><td>Every three years</td><td>Every year</td><td>Every year</td></tr><tr><th scope="row">Charitable giving plan kept up to date</th><td><span class="no">·<span class="verborgen"> Not included</span></span></td><td>On request</td><td><span class="v">✓<span class="verborgen"> Included</span></span></td></tr><tr><th scope="row">Your business and who takes it over</th><td>Included</td><td>Included</td><td>Kept up to date and prepared</td></tr><tr><th scope="row">Gifts and passing on to the next generation</th><td><span class="no">·<span class="verborgen"> Not included</span></span></td><td>Included</td><td>Worked out and kept up to date</td></tr><tr><th scope="row">Care for ageing parents</th><td><span class="no">·<span class="verborgen"> Not included</span></span></td><td><span class="no">·<span class="verborgen"> Not included</span></span></td><td><span class="v">✓<span class="verborgen"> Included</span></span></td></tr><tr><th scope="row">In English, for internationals</th><td><span class="v">✓<span class="verborgen"> Included</span></span></td><td><span class="v">✓<span class="verborgen"> Included</span></span></td><td><span class="v">✓<span class="verborgen"> Included</span></span></td></tr><tr class="g"><th colspan="4" scope="colgroup">Your advisers</th></tr><tr><th scope="row">Joining meetings with your notary, tax adviser or other adviser</th><td><span class="no">·<span class="verborgen"> Not included</span></span></td><td>When needed</td><td>When needed</td></tr><tr><th scope="row">Help preparing for meetings with your advisers</th><td><span class="no">·<span class="verborgen"> Not included</span></span></td><td><span class="v">✓<span class="verborgen"> Included</span></span></td><td><span class="v">✓<span class="verborgen"> Included</span></span></td></tr><tr><th scope="row">All your advisers working from the same plan</th><td><span class="no">·<span class="verborgen"> Not included</span></span></td><td><span class="no">·<span class="verborgen"> Not included</span></span></td><td><span class="v">✓<span class="verborgen"> Included</span></span></td></tr><tr><th scope="row">Referral to a licensed adviser if you need a product</th><td><span class="v">✓<span class="verborgen"> Included</span></span></td><td><span class="v">✓<span class="verborgen"> Included</span></span></td><td><span class="v">✓<span class="verborgen"> Included</span></span></td></tr><tr class="g"><th colspan="4" scope="colgroup">How to reach me</th></tr><tr><th scope="row">Questions between meetings by email, phone or messaging app</th><td><span class="v">✓<span class="verborgen"> Included</span></span></td><td><span class="v">✓<span class="verborgen"> Included</span></span></td><td><span class="v">✓<span class="verborgen"> Included</span></span></td></tr><tr><th scope="row">Help in an emergency, also when you are abroad</th><td><span class="no">·<span class="verborgen"> Not included</span></span></td><td>Up to 4 hours a year</td><td>Up to 10 hours a year, then €200 an hour</td></tr><tr><th scope="row">Support for your executor after a death</th><td><span class="no">·<span class="verborgen"> Not included</span></span></td><td><span class="no">·<span class="verborgen"> Not included</span></span></td><td><span class="v">✓<span class="verborgen"> Included</span></span></td></tr><tr><th scope="row">Reply within</th><td>A week</td><td>Three working days</td><td>One working day</td></tr><tr><th scope="row">In an emergency</th><td><span class="no">·<span class="verborgen"> Not included</span></span></td><td>Within one working day</td><td>The same day, weekends included</td></tr></tbody></table></div><p class="klein">Need more, for example for several generations or a family business? Then I’ll put together a subscription that fits.</p></div></details>
 <p><a class="pijl" href="/prijslijst-arko-hoondert.pdf" target="_blank" rel="noopener" lang="nl">Download the full price list (PDF, in Dutch) →</a></p>
</div></section>
<section class="sec"><div class="kol stapel">
 <h2>What I don’t do</h2>
 <p>I don’t sell products, I don’t act as an intermediary and I don’t take commission. If you need a mortgage, insurance or investments, I’ll refer you to a licensed adviser and help you prepare for that meeting. I get nothing for that referral. Your notary draws up your will, and a tax adviser does your tax return.</p>
</div></section>
<section class="sec" id="questions"><div class="kol vragen"><h2>Frequently asked questions</h2><div id="faq"></div></div></section>
<section class="sec" id="begin"><div class="kol c stapel-l">
 <h2>Start with twenty minutes.</h2>
 <p>You tell me what’s going on, and I mostly ask questions. At the end, I’ll tell you honestly whether a plan would help you.</p>
 <p><a class="knop" href="${BOOK}">Book a free introductory call</a></p>
 <p class="klein">Prefer to call? +31 6 51 73 97 14</p>
</div></section>`};

const SFG_REVIEW='https://calendar.google.com/calendar/appointments/schedules/AcZssZ3MV1caWTZ9Rs_e8_TUWTJDzMvWg3jgELHye0hytirR6TdlXX6zkXYYOjdZ_6DT2Lm2o4R8hCU5';
const regel=(a,b)=>`<tr><th scope="row">${a}</th><td>${b}</td></tr>`;
P['en-staying']={lang:'en',t:'Staying for good',hoort:'en-life-planning',h:`
<section class="sec"><div class="kol stapel-l">
 <div class="stapel"><p class="lab">For internationals in the Netherlands</p><h1>You came for a few years. Now you are here to stay.</h1><p class="intro">When temporary becomes permanent, your pension, your marriage, your will and your home deserve a second look.</p></div>
 <p><a class="knop" href="#begin">Book a free introductory call</a></p>
 <div class="cijfers"><span><b>€1,250</b>the review, one conversation</span><span><b>From €4,500</b>the full plan</span><span><b>In English</b>fixed price, no commission</span></div>
</div></section>
<section class="sec"><div class="kol stapel-l">
 <h2>The 20-second version</h2>
 <div class="tabel"><table class="sp-tabel"><tbody>
  ${regel('You came','For a job, a partner or an adventure. For a few years.')}
  ${regel('You stayed','Your children go to Dutch schools. You bought a bike, then a house.')}
  ${regel('What is left','Your pension, your marriage, your will and your home were arranged for a stay, not for a life.')}
  ${regel('What I do','I help you arrange them for a life here. In English, for a fixed price.')}
 </tbody></table></div>
</div></section>
<section class="sec rblok"><div class="breed">
 <div class="c stapel"><h2>Start with the free guide.</h2><p class="mute">Most people know after chapter 1 what they still need to arrange.</p></div>
 <ul class="rkaarten een">
  ${kaartje('Guide','Guide · 23 pages · free','Staying for good','Nine short chapters, a decision log, a letter of wishes and a list of who to ask for what.','Get the free guide','/en/guide/')}
 </ul>
</div></section>
<section class="sec"><div class="kol stapel-l">
 <div class="stapel"><p class="lab">What is in the plan</p><h2>Everything a life plan covers</h2><p>Every life plan I make answers four questions. They run through the guide too.</p></div>
 <ol class="stappen">
  <li><div><b>Reason. Where are you heading?</b> Your life goals first, in your own words. Then the numbers.</div></li>
  <li><div><b>Resilience. Does it work in all three lives?</b> A long life, a short life and a shitty life, for example through illness or separation. I work out the numbers for each one and show what is still missing from your safety net.</div></li>
  <li><div><b>Rhythm. Does it fit your month and your year?</b> A plan only works if it fits the life you already live, so that you don’t need willpower.</div></li>
  <li><div><b>Room. What is enough?</b> You will know how much is enough, and from which year. And what you no longer need to put off.</div></li>
 </ol>
</div></section>
<section class="sec"><div class="kol stapel-l">
 <div class="stapel"><h2>Plus six deep dives for internationals</h2><p>On top of that, we go deeper into six topics that only come up if you moved here from another country. Most of these things were arranged for a stay, not for a life.</p></div>
 <div class="blok"><p>I plan from the Dutch side: Dutch rules, your Dutch pension, your life here. Where another country’s rules apply, I list what you have there and prepare your questions for an adviser who knows that country. I do not advise on foreign law or foreign tax.</p></div>
 <ol class="stappen">
  <li><div><b>Your AOW gap and your pensions.</b> Every year you did not live here is missing from your Dutch state pension (AOW). Together with the pension you built up at home, that decides how much you will really have. We put it all in one overview.</div></li>
  <li><div><b>Your marriage and your property.</b> Where and how you married can change what is yours, what is shared, and what happens if you separate. You find out which questions to put to a notary.</div></li>
  <li><div><b>Your will and your children.</b> A will from home, a Dutch will, or both. And who looks after your children if you cannot.</div></li>
  <li><div><b>If you cannot decide for yourself.</b> A lasting power of attorney for when illness or an accident takes the decisions out of your hands.</div></li>
  <li><div><b>Rent, buy, or keep both doors open.</b> Buying ties you down. Renting keeps you free. What fits depends on how sure you are that you are staying.</div></li>
  <li><div><b>If you leave after all.</b> What leaving would mean for your Dutch pension, your home and your plan, worked out before you need to know.</div></li>
 </ol>
</div></section>
<section class="sec" id="prices"><div class="kol stapel-l">
 <div class="stapel"><p class="lab">Work with me</p><h2>Two ways to start.</h2><p>Fixed prices, including VAT. For the plan, you pay half at the start and half when it is finished.</p></div>
 <div class="tabel"><table><tbody>
  <tr><td><b style="font-weight:500;color:var(--ink)">Staying for good review</b><br>One long conversation with you and your partner. You fill in a short questionnaire first. Within a week you get a written overview: what to arrange, in which order, and with whom.<span class="ex">Up to two hours · six topics checked · overview within a week · one round of questions by email afterwards · who to ask: notary, tax adviser or pension fund</span></td><td class="n">€1,250<span class="ex">€1,033 excl. VAT</span></td></tr>
  <tr><td><b style="font-weight:500;color:var(--ink)">Staying for good plan</b><br>Your whole Dutch life plan. The numbers worked out for three futures: a long life, a short life and a shitty life. Your choices written down and ready for the notary.<span class="ex">Income, pensions and savings here and abroad in one overview · follow-up meeting after two weeks · self-employed from €6,000 · a BV, or savings, pensions or a home in two or more countries: custom, with a fixed maximum</span></td><td class="n">from €4,500<span class="ex">€3,719 excl. VAT</span></td></tr>
 </tbody></table></div>
 <p><a class="knop" href="#begin">Book a free introductory call</a></p>
 <p class="klein">Already know you want a review? <a href="${SFG_REVIEW}">Book it straight away</a>, at least ten days ahead, so there is time for the <a href="/en/staying-for-good/before-your-review/">questionnaire</a>. You pay when you book.</p>
 <p>Before the review you fill in a short questionnaire about the six topics and gather a few papers: pension statements, your marriage or partnership papers, your will. That way we spend the two hours on choices, not on facts. The plan always includes this cross-border work, with the six deep dives. Afterwards you can keep me as your planner from €135 a month.</p>
</div></section>
<section class="sec"><div class="kol stapel-l">
 <div class="stapel"><p class="lab">The Staying for good plan</p><h2>What happens, step by step.</h2><p>A few conversations, planned together. You get the dates and the fixed price in writing, in an engagement letter, before you decide anything.</p></div>
 <ol class="stappen">
  <li><div><b>The introduction.</b> Twenty minutes, free, by video call. You tell me what is going on. I tell you the fixed price for your situation, and whether a plan is worth it for you.</div></li>
  <li><div><b>The full picture.</b> With your partner, and we take the time we need. First what you want your life here to look like. Then your income, savings, pensions and home, here and abroad, and what is already arranged in each country. In the meantime you collect your papers: pension statements, your will, your marriage or partnership papers.</div></li>
  <li><div><b>The choices.</b> I show you where you stand in each of the three lives. Together we make the choices: what is enough, what can happen now, and what you still need to arrange.</div></li>
  <li><div><b>Your plan on paper.</b> You decide, and you put the plan into action. Where you need a notary, tax adviser or licensed adviser, you know exactly what to ask them.</div></li>
  <li><div><b>The follow-up meeting.</b> Two weeks after you get your plan, we meet again. You have had time to think, and we check whether your choices still feel right. If something does not work, we change it.</div></li>
 </ol>
</div></section>
<section class="sec"><div class="kol stapel-l">
 <h2>What you get: three documents</h2>
 <div class="tabel"><table class="sp-tabel"><tbody>
  ${regel('Your life map','One sheet. Where you stand in the three lives. Green is fine, orange needs attention, red is not arranged yet. With your next three steps.')}
  ${regel('Your plan','One page. Your goal in one sentence, with the choices you made below it.')}
  ${regel('Your reference document','For each choice, the rule and the reason: your pensions, your marriage, your will, your home. For you, your family and your notary, so that they understand later why you made these choices.')}
 </tbody></table></div>
 <p class="klein">The review is the short version: one conversation of up to two hours and a written overview of what to arrange first, without the numbers for the three lives and without the reference document.</p>
</div></section>
<section class="sec" id="begin"><div class="kol c stapel-l">
 <h2>One conversation, before you decide.</h2>
 <p>Twenty minutes, free, by video call, in English.</p>
 <p><a class="knop" href="${BOOK}">Book a free introductory call</a></p>
 <p class="klein">Prefer to call? +31 6 51 73 97 14</p>
</div></section>`};
P['en-staying-review']={lang:'en',t:'Before your review',hoort:'en-life-planning',robots:'noindex, nofollow',h:`
<section class="sec"><div class="kol stapel-l">
 <div class="stapel"><p class="lab">Staying for good · before your review</p><h1>Before your review</h1><p class="intro">Thank you for booking your review. Please fill in a short questionnaire first. It takes about half an hour. That way we can spend our two hours on choices, not on facts.</p></div>
 <p><a class="knop" href="/en/staying-for-good/before-your-review/before-your-review-arko-hoondert.pdf">Download the questionnaire (PDF)</a></p>
 <ol class="stappen">
  <li><div><b>Fill it in.</b> Type your answers on your screen in Adobe Acrobat Reader, Preview on a Mac or your browser, and save the file. Or print it. Living together? Fill it in once, together.</div></li>
  <li><div><b>Send it back.</b> Email the saved form to <a href="mailto:arko@arkohoondert.nl">arko@arkohoondert.nl</a> at least three working days before your review. That gives me time to prepare.</div></li>
  <li><div><b>Have your papers ready.</b> The last page lists the papers you need: pension statements, your marriage or partnership papers, your will. Bring them to the review or have them open on your screen. Please do not email them.</div></li>
 </ol>
 <p class="klein">Reviews are booked at least ten days ahead, so there is time for this. Not sure about a question? Leave it open or write “not sure”: finding out is part of the review. Need to change the date? Email me. I use your answers only to prepare your review; see my <a href="#privacy" lang="nl">privacy statement</a>.</p>
</div></section>`};

const FAQ_EN=[
 ['Which plan is right for me?','If you want the full picture, start with a Financial Life Plan. If one thing matters most, such as your will, a gift to charity or a big decision, one of the other options will suit you better. Not sure? We’ll work it out together in the introductory call.'],
 ['Can I bring my partner?','Yes, please do. You make many choices together, so I meet with both of you and you both receive all the documents.'],
 ['How is this different from a financial adviser or my bank?','An adviser or a bank usually helps you buy a product. I don’t sell products, I don’t act as an intermediary and I don’t take commission, not even when I refer you to someone. You are the only one who pays me, and you know what you’ll pay before we start.'],
 ['When does my situation count as more complicated?','When there’s a blended family, a divorce, more than one home, a holding company, savings or a pension abroad, or you care for a child or parent. In the introductory call you’ll hear which price applies, and it won’t change after that.'],
 ['How and when do I pay?','For a plan, you pay half when we start and half when your plan is finished. A planner subscription is paid monthly or yearly.'],
 ['Do you draw up my will?','No. The notary draws up the deed and charges for it separately. I make sure you’ve already made your choices and know exactly what to ask the notary.'],
 ['Do you give advice on insurance, mortgages or investments?','No. I don’t have a licence under the Dutch Financial Supervision Act (Wft). If a product is needed, I’ll refer you to a licensed adviser.'],
 ['Can we work in English?','Yes. Our conversations, your plan and your reference document can all be in English.'],
 ['Where do you work?','In Amsterdam, in Zeeland and by video call, so anywhere in the Netherlands.'],
 ['What happens to my information?','I treat everything as confidential and only use what I need. I never process your citizen service number (BSN).']];

P['en-my-book']={lang:'en',t:'My book',h:`
<section class="sec"><div class="kol c stapel-l">
 <img class="boekfoto" src="/img/boek-en.webp" alt="The book Keuzes die standhouden (Choices that last) by Arko Hoondert, with a green cover" width="936" height="1240">
 <div class="stapel"><h1>Keuzes die standhouden</h1><p class="dek">Why choices that make sense on paper often fail in real life, and the four tests every big choice has to pass. In Dutch, out in 2027.</p></div>
 <p style="text-align:left">Until then, every Saturday I send an essay in my newsletter, which has the same name. The book is not a collection of those essays. They do share the same question: what makes a choice last?</p>
 <div class="stapel">${mail('m-en-boek','Join 700+ readers','en')}<p class="klein">One essay every Saturday, in Dutch for now, and you’ll be the first to hear when the book is out. You can unsubscribe at any time.</p></div>
</div></section>`};

P['en-sponsorship']={lang:'en',t:'Sponsorship (not in menu yet)',h:`
<section class="sec"><div class="kol"><p class="proto">Preview, not visible on the site yet. This page goes into the menu at 2,500 subscribers. Dotted underline = still to be filled in with figures from Kit.</p></div></section>
<section class="sp-held"><div class="kol">
 <p class="lab">Sponsor Keuzes die standhouden</p>
 <h1>Get seen by 2,500+<br>professionals and entrepreneurs.</h1>
 <p><a class="knop" href="#en-contact">Promote your business from €&nbsp;<span class="todo" title="proposal">250</span>&nbsp;→</a></p>
 <div class="sp-cijfers"><div><b>2,500+</b>weekly readers</div><div><b><span class="todo" title="to be filled in">··%</span></b>average open rate</div><div><b>8.15 a.m.</b>every Saturday, Dutch time</div></div>
 <figure class="sp-quote"><p class="lab">From a previous sponsor</p><blockquote><span class="todo" title="only a real comment, with permission">The first real comment from a sponsor goes here. Until there is one, this block stays off the page.</span></blockquote><figcaption class="klein"><span class="todo" title="to be filled in">Name, role and company</span></figcaption></figure>
</div></section>
<section class="sec"><div class="kol">
 <h2 style="text-align:center;margin-bottom:24px">Why sponsor?</h2>
 <div class="stapel">
 <p>Every Saturday, Keuzes die standhouden (Choices that last) reaches <strong>2,500+ readers</strong> with an essay about big life decisions: stopping work, helping the children, the house, staying together or not. And what all of that means for your money.</p>
 <p>My readers are in the middle of their lives. They want to live differently, or get things in order for later. They are looking for rest, time and room to breathe, and they are happy to pay for things that really help.</p>
 <p>If your product or service helps them do that, sponsoring puts it alongside the ideas they signed up to read.</p>
 <p>The newsletter is written in Dutch and most readers live in the Netherlands, so your ad should be in Dutch too.</p>
 </div>
 <div class="tabel" style="margin-top:32px"><table class="sp-tabel"><thead><tr><th>Why sponsor?</th><th>The readers you’ll reach</th></tr></thead><tbody>
  <tr><th scope="row">A relevant group of readers</th><td>More than <strong>2,500 readers</strong> interested in life, work and money</td></tr>
  <tr><th scope="row">Regular readers</th><td><strong><span class="todo" title="to be filled in">··</span> readers</strong> opened at least 10 issues in the past 90 days</td></tr>
  <tr><th scope="row">People who already buy</th><td><strong><span class="todo" title="to be filled in">··</span> readers</strong> have already bought a course or a plan from me</td></tr>
  <tr><th scope="row">Readers with influence of their own</th><td><strong><span class="todo" title="only with Subscriber Signals (Kit Pro)">··</span> readers</strong> have more than 5,000 followers on LinkedIn</td></tr>
  <tr><th scope="row">A Dutch readership</th><td>About <strong><span class="todo" title="to be filled in">··%</span></strong> of readers live in the Netherlands, according to Kit</td></tr>
 </tbody></table></div>
 <p style="margin-top:28px">For brands that help people shape their lives with care, Keuzes die standhouden is a direct introduction to readers who have been thinking about these questions for years.</p>
 <p style="text-align:center;margin-top:28px"><a class="knop" href="#en-contact">Promote your business from €&nbsp;<span class="todo" title="proposal">250</span>&nbsp;→</a></p>
</div></section>
<section class="sec"><div class="kol sp-plek">
 <div class="stapel"><p class="lab">One simple placement</p><h2>Your offer, my readers.</h2><p>One text ad in a Saturday issue.</p></div>
 <div class="sp-kaart"><h3>Short and to the point.</h3><dl><div><dt>Headline</dt><dd>up to 55 characters</dd></div><div><dt>Body</dt><dd>up to 140 characters</dd></div><div><dt>Button</dt><dd>up to 20 characters</dd></div><div><dt>Format</dt><dd>Text only, no images</dd></div></dl><p class="klein">Spaces count. Your ad is marked as Sponsored in the issue.</p></div>
</div></section>
<section class="sec"><div class="kol" style="text-align:center">
 <p class="lab">How it works</p><h2>Choose a Saturday. Send your best offer.</h2>
 <ol class="sp-stappen" style="text-align:left">
  <li><small>01</small><h3>Choose your date.</h3><p>Book a spot for €&nbsp;<span class="todo" title="proposal">250</span>, or be the only sponsor for €&nbsp;<span class="todo" title="proposal">400</span>. Both include one ad.</p></li>
  <li><small>02</small><h3>Send your copy.</h3><p>Send your ad after booking, by 5 p.m. Dutch time on the Monday before your issue.</p></li>
  <li><small>03</small><h3>Meet the readers.</h3><p>Your ad appears in Keuzes die standhouden on Saturday at 8.15 a.m. Dutch time.</p></li>
 </ol>
 <p><a class="knop" href="#en-contact">Promote your business from €&nbsp;<span class="todo" title="proposal">250</span>&nbsp;→</a></p>
</div></section>
<section class="sec"><div class="kol sp-regels">
 <h2 style="text-align:center">Before you book.</h2>
 <h3>Copy and editing</h3>
 <p>Write your ad in your own words and send it by 5 p.m. Dutch time on the Monday before your issue. I may change a word or two so it reads well next to the essay.</p>
 <h3>Who I don’t accept</h3>
 <p>I am always independent. That’s why I don’t accept providers of financial products: no banks, insurers, mortgages, investments or crypto, and no advisers who earn commission.</p>
 <h3>Bookings and cancellations</h3>
 <p>Once you have booked, you can’t cancel, move your date or ask for a refund. Every placement is subject to my final check on content, legal points and brand until the issue is sent. If I cancel a placement that hasn’t appeared yet, you’ll get a full refund.</p>
 <h3>Your voice, your landing page</h3>
 <p>You’re welcome to make a special offer to my readers. Please don’t use my photos or name on your landing page, and don’t write anything that suggests I recommend your business or work with you.</p>
</div></section>
<section class="sec"><div class="kol" style="text-align:center">
 <p class="lab">Your next Saturday</p><h2 style="margin:10px 0 28px">Appear next to an essay people actually read.</h2>
 <p><a class="knop" href="#en-contact">Promote your business from €&nbsp;<span class="todo" title="proposal">250</span>&nbsp;→</a></p>
</div></section>`};

P['en-contact']={lang:'en',t:'Contact',h:`
<section class="sec"><div class="kol stapel-l">
 <div class="stapel"><h1>Get in touch</h1><p class="intro">Would you like to meet? Book a time in my calendar. Twenty minutes, free, by video call, in English.</p></div>
 <p><a class="knop" href="${BOOK}">Book a free introductory call</a></p>
 <ul class="routes">
  <li><span class="lab">Phone</span><a href="tel:+31651739714">+31 6 51 73 97 14</a></li>
  <li><span class="lab">Email</span><a href="mailto:arko@arkohoondert.nl">arko@arkohoondert.nl</a></li>
  <li><span class="lab">LinkedIn</span><a href="${LI}">linkedin.com/in/arkohoondert</a></li>
 </ul>
 <p class="klein">Please don’t send sensitive details by email, such as your citizen service number (BSN) or financial documents. We’ll go through those together.</p>
 <p class="klein">Arko Hoondert · Chamber of Commerce (KvK) 85352012 · Tweede Helmersstraat 41-2, 1054 CC Amsterdam, the Netherlands</p>
</div></section>`};


return {tussenform,P,NAV,BOEK,PAAR,TERUG,BOOK,LI,nav,taal,kop,kaal,voet,mail,vrij,ESSAYS,ONDERWERP,GT,MONTH,MAAND,VERTAAL,PERBLAD,lijstkop,slot,FAQ,FAQ_EN,kaartje,RIMG,omslag,gids};
}
