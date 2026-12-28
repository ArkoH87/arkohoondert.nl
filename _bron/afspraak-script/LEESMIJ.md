# Kennismaking boeken op de site

`Code.gs` en `appsscript.json` draaien in Arko's eigen Google-account. Het venster op de site staat in `_bron/site.js`.

## Aanzetten (Arko, eenmalig)

1. Ga naar https://script.google.com/home/start en kies Nieuw project. Log in met het account van je werkagenda.
2. Projectinstellingen (tandwiel): vink aan dat `appsscript.json` in de editor te zien is.
3. Plak `Code.gs` over de bestaande code en `appsscript.json` over het bestaande bestand. Sla op.
4. Kies bovenin de functie `proef` en klik op Uitvoeren. Geef toestemming. In het logboek staan je vrije tijden.
5. Implementeren, Nieuwe implementatie, type Web-app. Uitvoeren als: ik. Toegang: iedereen.
6. Kopieer het adres dat op `/exec` eindigt. Dat adres komt in `BOEKEN.api` in `_bron/paginas.mjs`.

## Tijden wijzigen

Bovenin `Code.gs` onder `REGELS`. `minuten` geldt voor de gewone kennismaking, `minutenChat` voor `/chat/` (mensen van LinkedIn). Daarna Implementeren, Implementaties beheren, potlood, Nieuwe versie. Het adres blijft gelijk.

## Uitzetten

Maak `BOEKEN.api` leeg en bouw de site: elke knop opent dan weer de pagina van Google Agenda.
