# arkohoondert.nl

De website van Arko Hoondert, financieel levensplanner in Amsterdam. Statische site in het Nederlands en het Engels, gehost op GitHub Pages. Vanaf december 2026 in de stijl Eigen koers (kalk, polder, klei) met een rustige opbouw in één kolom.

## Hoe de site gebouwd wordt

Alle pagina's worden gemaakt door één script zonder afhankelijkheden:

```
node scripts/bouw-site.mjs
```

Het script leest de bronnen in `_bron/` en de essays in `waarvoor-doe-je-het/_edities/*.md` en schrijft de HTML-pagina's, `stijl.css`, `site.js` en `sitemap.xml`. Bewerk nooit de gebouwde `index.html`-bestanden zelf; die worden bij de volgende bouw overschreven.

| Bron | Wat |
| --- | --- |
| `_bron/paginas.mjs` | Teksten en opmaak van alle vaste pagina's (NL en EN), menu, voet, formulieren, FAQ, voorwaarden en privacy |
| `_bron/stijl.css` | Opmaak, inclusief printopmaak voor de pdf's van voorwaarden en privacy |
| `_bron/site.js` | Zoeken en bladeren in essays, prijshulp op Levensplanning |
| `_bron/essays.json` | Per essay: onderwerp (een van de zes: Ambitie, Vrijheid, Zekerheid, Gedrag, Familie, Tijd), korte omschrijving en Engelse titel. `zoek_titel` en `zoek_tekst` zijn wat Google toont; zonder die twee gebruikt de bouw de titel en omschrijving van het essay |
| `_bron/downloads.mjs` | De gratis downloads onder /resources/ en /en/guide/ |
| `_bron/welkom.mjs`, `_bron/wachtlijst.mjs` | De drie klikvragen na aanmelden: `/welkom/` voor de nieuwsbrief, `/cursus/bedankt/` voor de wachtlijst (uit te zetten met `WACHTLIJST.direct` in `_bron/paginas.mjs`; `?voorbeeld` toont de vragen zonder iets te versturen) |
| `_bron/losse.mjs` | Pagina's waar Kit naartoe stuurt (bedankt, bevestigd, check je inbox, downloadpagina's) |
| `_bron/doorverwijzingen.mjs` | Oude adressen die doorsturen naar de nieuwe |
| `_bron/weet-jij-wat-je-wil.html` | De oefening Weet jij wat je wil? (`/weet-jij-wat-je-wil/`). Antwoorden blijven in de browser; alleen het nieuwsbriefformulier gaat naar Kit. Tekent het manifest als afbeelding op `img/manifest-*.webp` met `fonts/handschrift.woff2` (La Belle Aurore, OFL) |
| `_bron/4r-scan.html` | De 4R-scan (geparkeerd sinds 27 december 2026: werkt nog, noindex, niet op /resources/) |

## Adressen

| NL | EN |
| --- | --- |
| `/` | `/en/` |
| `/over/` | `/en/about/` |
| `/essays/` en `/essays/<slug>/` | `/en/essays/` (Engelse titels, lezen via Google Translate) |
| `/resources/` met `/resources/de-drie-levensvragen/`, `/resources/als-ik-er-niet-meer-ben/`, `/resources/wanneer-kan-ik-stoppen/`, `/resources/wat-wil-ik-nalaten/`, `/resources/je-kind-helpen/`, `/resources/geven-met-belastingvoordeel/`, `/4r-scan/` | `/en/resources/`, `/en/guide/` |
| `/levensplanning/` | `/en/life-planning/` (plus de oude `/en/staying-for-good/`) |
| `/levensplanning/voorbeeld/` | geen |
| `/cursus/` (buiten het menu) | |
| `/boek/` (Mijn boek, aanmelding nieuwsbrief) | `/en/my-book/` |
| `/contact/` | `/en/contact/` |
| `/voorwaarden/`, `/privacy/` | |

Oude adressen (`/werkwijze/`, `/levensplan/`, `/hetgesprek/`, `/kennismaken/`, `/zeeland/`, `/nieuwsbrief/`, `/gratis/...`, `/waarvoor-doe-je-het/...`) sturen door naar de nieuwe. Korte adressen voor posts (`/als-ik-er-niet-meer-ben/`, `/wanneer-kan-ik-stoppen/`, `/wat-wil-ik-nalaten/`, `/je-kind-helpen/`, `/de-drie-levensvragen/`) sturen door naar de pagina onder `/resources/`; het zoekdeel van het adres (utm) gaat mee.

## Onderwerpen van de essays

Elk essay heeft één onderwerp (set van 27 december 2026, besluit Arko; vervangt Waarvoor, Gewoonte, Genoeg, Samen en Uitstel). De zes woorden, hun spanning en de Engelse vertaling staan in `ONDERWERP` in `_bron/paginas.mjs`; het onderwerp per essay staat in `_bron/essays.json`.

| Onderwerp | Spanning | Onder het model | Adres |
| --- | --- | --- | --- |
| Ambitie | meer of genoeg | Richting | `/essays/?onderwerp=ambitie` |
| Vrijheid | moeten of mogen | Ruimte | `/essays/?onderwerp=vrijheid` |
| Zekerheid | veilig of vrij | Rust | `/essays/?onderwerp=zekerheid` |
| Gedrag | willen of doen | Ritme | `/essays/?onderwerp=gedrag` |
| Familie | ik of wij | Regie | `/essays/?onderwerp=familie` |
| Tijd | nu of later | dwars door alle vier | `/essays/?onderwerp=tijd` |

De adressen van de vorige set blijven werken (`OUD` in `_bron/site.js`): waarvoor wordt ambitie, gewoonte gedrag, genoeg vrijheid, samen familie, uitstel tijd.

De keuzelijst op `/essays/` en `/en/essays/` filtert, toont de spanning eronder en zet het onderwerp in het adres, zodat je naar één onderwerp kunt linken. Op elke essaypagina staat het onderwerp als link onder de titel. Een nieuw essay zonder onderwerp staat alleen onder Alle onderwerpen; de bouw meldt het. Stoppen of minderen is bewust geen onderwerp: die vraag staat in titels, ondertitels en zoektekst.

## Essays uit Kit

De workflow `.github/workflows/archief.yml` haalt op zaterdag en zondag nieuwe essays uit Kit (`scripts/haal-uit-kit.mjs`), bouwt de site en zet de wijziging op main. Een editie met `offline: ja` in de kop wordt niet gepubliceerd.

## Formulier halverwege elk essay

Sinds 27 december 2026 (wens Arko, naar Justin Welsh) zet de bouw in elk essay een aanmeldformulier rond het midden: `metFormulier` in `scripts/bouw-site.mjs` kiest de alineagrens, `tussenform` in `_bron/paginas.mjs` is de tekst. Komt het in beeld, dan dimt de rest van de pagina (`_bron/site.js`, klasse `licht`). Verder lezen of Escape zet dat uit. In de essaytekst zelf hoef je niets te zetten. Het formulier onderaan blijft.

## Bezoekmeting (Cloudflare)

Het meetscript staat als `BEACON` in `scripts/bouw-site.mjs`. Je eigen bezoek telt niet mee nadat je in een browser één keer `https://arkohoondert.nl/?meting=uit` hebt geopend; `?meting=aan` zet de meting weer aan. De keuze staat alleen in die browser. Safari en andere browsers op de iPhone kunnen haar wissen na zeven dagen zonder gebruik van de site; open de link dan opnieuw.

## Formulieren (Kit)

Formulieren posten rechtstreeks naar `https://app.kit.com/forms/<id>/subscriptions`.

| Formulier | Kit-id |
| --- | --- |
| Nieuwsbrief (Mijn boek, essays, About) | 10201840 |
| Wachtlijst online cursus | 10233835 |
| De drie levensvragen | 10239348 |
| Als ik er niet meer ben | 10349505 |
| Waar ligt wat (oud, niet meer op de site) | 10239339 |
| Wanneer kan ik stoppen? (e-mailcursus) | 10349475 |
| Wat wil ik nalaten? | 10349482 |
| Je kind helpen | 10349486 |
| 4R-scan, verslag per mail | 10349493 |
| Geven met belastingvoordeel | 10239342 |
| Staying for good | 10239088 |

Bij Als ik er niet meer ben, Wanneer kan ik stoppen? en de 4R-scan staan twee knoppen (besluit Arko, 26 december 2026): met nieuwsbrief of alleen het hulpmiddel. Alleen de eerste knop stuurt de tag `toestemming:nieuwsbrief-arko` mee. Laat de tweede knop altijd staan, anders is de toestemming niet vrij. De andere downloads hebben een leeg vakje.

De id's staan in `_bron/paginas.mjs` (`KIT`). Staat er een 0, dan bestaat het formulier nog niet in Kit: de pagina wordt gebouwd met een formulier dat uit staat, krijgt `noindex` en komt niet in de sitemap. De bouw meldt welke pagina's dat zijn.

Het vakje voor de nieuwsbrief op de downloadpagina's is vrijwillig en staat leeg. Aangevinkt stuurt het de tag `toestemming:nieuwsbrief-arko` mee (`tags[]`, id in `TAG.nieuwsbrief`). De 4R-scan stuurt bij het verslag alleen het e-mailadres en de tag van de poort mee (`TAG.poort`), nooit de antwoorden. In Kit moet het segment van de nieuwsbrief dus op die tag draaien en niet op het formulier. Getest op 17 december 2026 met een testinschrijving: Kit slaat beide tags op, ook zonder dat ze in de formulierbouwer staan.

## Juridisch

- Algemene voorwaarden versie 1.2 en privacyverklaring versie 1.6 staan als pagina en als pdf (`algemene-voorwaarden-arko-hoondert.pdf`, `privacyverklaring-arko-hoondert.pdf`). De vorige versies blijven bereikbaar met `-v1.0.pdf`, `-v1.1.pdf`, `-v1.2.pdf`, `-v1.3.pdf`, `-v1.4.pdf` en `-v1.5.pdf`.
- Nieuwe pdf maken: bouw de site, open `/voorwaarden/` of `/privacy/` lokaal en print naar pdf (headless Chrome met `--print-to-pdf --no-pdf-header-footer`).

## Meten en vindbaarheid

- Geen cookies. Cloudflare Web Analytics (cookievrij) en Google Search Console.
- Elke pagina heeft titel, beschrijving, canonieke URL, hreflang NL/EN, Open Graph (1200x630) en JSON-LD (Person, ProfessionalService, WebSite, Article bij essays, FAQPage). De datum in de sitemap verandert alleen als de inhoud van een pagina verandert.
- `llms.txt` vat de feiten samen voor AI-zoekdiensten; `robots.txt` laat ze toe.
- Een essay krijgt een eigen deelafbeelding als `img/og/essays/<slug>.jpg` (1200x630) bestaat; anders staat het portret erbij. De envelop komt uit dezelfde bron als de header op LinkedIn.
- Na een wijziging van een deelafbeelding: de link in LinkedIn Post Inspector plakken.

## Lokaal bekijken

```
node scripts/bouw-site.mjs
python3 -m http.server 8765
```
