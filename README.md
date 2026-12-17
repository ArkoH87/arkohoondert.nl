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
| `_bron/essays.json` | Per essay: onderwerp (Richting, Rust, Ritme, Ruimte), korte omschrijving en Engelse titel |
| `_bron/downloads.mjs` | De gratis downloads onder /resources/ en /en/guide/ |
| `_bron/losse.mjs` | Pagina's waar Kit naartoe stuurt (bedankt, bevestigd, check je inbox, downloadpagina's) |
| `_bron/doorverwijzingen.mjs` | Oude adressen die doorsturen naar de nieuwe |
| `_bron/4r-scan.html` | De 4R-scan |

## Adressen

| NL | EN |
| --- | --- |
| `/` | `/en/` |
| `/over/` | `/en/about/` |
| `/essays/` en `/essays/<slug>/` | `/en/essays/` (Engelse titels, lezen via Google Translate) |
| `/resources/` met `/resources/de-drie-levensvragen/`, `/resources/waar-ligt-wat/`, `/resources/geven-met-belastingvoordeel/`, `/4r-scan/` | `/en/resources/`, `/en/guide/` |
| `/levensplanning/` | `/en/life-planning/` (plus de oude `/en/staying-for-good/`) |
| `/cursus/` (buiten het menu) | |
| `/boek/` (Mijn boek, aanmelding nieuwsbrief) | `/en/my-book/` |
| `/contact/` | `/en/contact/` |
| `/voorwaarden/`, `/privacy/` | |

Oude adressen (`/werkwijze/`, `/levensplan/`, `/hetgesprek/`, `/kennismaken/`, `/zeeland/`, `/nieuwsbrief/`, `/gratis/...`, `/waarvoor-doe-je-het/...`) sturen door naar de nieuwe.

## Essays uit Kit

De workflow `.github/workflows/archief.yml` haalt op zaterdag en zondag nieuwe essays uit Kit (`scripts/haal-uit-kit.mjs`), bouwt de site en zet de wijziging op main. Een editie met `offline: ja` in de kop wordt niet gepubliceerd.

## Formulieren (Kit)

Formulieren posten rechtstreeks naar `https://app.kit.com/forms/<id>/subscriptions`.

| Formulier | Kit-id |
| --- | --- |
| Nieuwsbrief (Mijn boek, essays, About) | 10201840 |
| Wachtlijst online cursus | 10233835 |
| De drie levensvragen | 10239348 |
| Waar ligt wat | 10239339 |
| Geven met belastingvoordeel | 10239342 |
| Staying for good | 10239088 |

## Juridisch

- Algemene voorwaarden versie 1.1 en privacyverklaring versie 1.2 staan als pagina en als pdf (`algemene-voorwaarden-arko-hoondert.pdf`, `privacyverklaring-arko-hoondert.pdf`). De vorige versies blijven bereikbaar met `-v1.0.pdf` en `-v1.1.pdf`.
- Nieuwe pdf maken: bouw de site, open `/voorwaarden/` of `/privacy/` lokaal en print naar pdf (headless Chrome met `--print-to-pdf --no-pdf-header-footer`).

## Meten en vindbaarheid

- Geen cookies. Cloudflare Web Analytics (cookievrij) en Google Search Console.
- Elke pagina heeft titel, beschrijving, canonieke URL, hreflang NL/EN, Open Graph (1200x630) en JSON-LD (Person, ProfessionalService, WebSite, Article bij essays, FAQPage).
- `llms.txt` vat de feiten samen voor AI-zoekdiensten; `robots.txt` laat ze toe.
- Na een wijziging van een deelafbeelding: de link in LinkedIn Post Inspector plakken.

## Lokaal bekijken

```
node scripts/bouw-site.mjs
python3 -m http.server 8765
```
