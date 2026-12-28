/**
 * Afspraken voor de kennismaking op arkohoondert.nl.
 * Draait in Arko's eigen Google-account. De website vraagt hier de vrije tijden op en zet hier een afspraak neer.
 * Naar buiten gaan alleen vrije tijden, nooit wat er in de agenda staat.
 */
const REGELS = {
  // Begintijden op elke werkdag (Arko, 28 dec 2026). Wat in de agenda staat, valt vanzelf af. Nooit om 9 uur.
  tijden: ['10:00', '11:00', '13:00', '14:00', '15:00'],
  minuten: 20,
  minutenChat: 40,       // via arkohoondert.nl/chat/, voor mensen van LinkedIn (Arko, 28 dec 2026)
  werkdagenVooraf: 6,   // zoveel volle werkdagen zitten er minstens tussen boeken en gesprek (Arko, 28 dec 2026)
  dagenVooruit: 75,
  maxPerDag: 5,         // rem op misbruik: zoveel nieuwe boekingen per kalenderdag
  // In al deze agenda's mag niets staan op dat tijdstip. In Arko's account staat hier ook zijn privéagenda;
  // dat adres hoort niet in deze openbare broncode.
  agendas: ['primary'],
  melding: 'info@arkohoondert.nl',
};

function doGet(e) {
  if (!e || !e.parameter || e.parameter.actie !== 'tijden') return json_({ fout: 'onbekend' });
  return json_({ tijden: vrijeTijden_(new Date(), minuten_(e.parameter.soort)).map((d) => d.toISOString()) });
}

function doPost(e) {
  let v;
  try { v = JSON.parse(e.postData.contents); } catch (x) { return json_({ fout: 'invoer' }); }
  const naam = schoon_(v.naam, 80), email = schoon_(v.email, 120).toLowerCase(), vraag = schoon_(v.vraag, 500);
  const chat = v.soort === 'chat', minuten = minuten_(v.soort);
  if (v.website || !(Number(v.duur) > 3000)) return json_({ fout: 'invoer' }); // ingevuld door een robot
  // Naam en adres komen in een uitnodiging uit Arko's agenda: geen links of vreemde tekens.
  if (!naam || /https?:|www\.|[<>@\/\\]/i.test(naam) || !/^[^\s@<>,;]+@[^\s@<>,;]+\.[a-z]{2,}$/i.test(email)) return json_({ fout: 'invoer' });

  const slot = LockService.getScriptLock();
  if (!slot.tryLock(15000)) return json_({ fout: 'druk' });
  try {
    const nu = new Date(), begin = new Date(v.tijd);
    if (isNaN(begin) || !vrijeTijden_(nu, minuten).some((d) => d.getTime() === begin.getTime())) return json_({ fout: 'bezet' });

    const teller = PropertiesService.getScriptProperties(), sleutel = 'dag-' + Utilities.formatDate(nu, 'Europe/Amsterdam', 'yyyy-MM-dd');
    const aantal = Number(teller.getProperty(sleutel) || 0);
    if (aantal >= REGELS.maxPerDag) return json_({ fout: 'druk' });

    const eerder = Calendar.Events.list('primary', { privateExtendedProperty: 'kennismaking=' + email, timeMin: nu.toISOString(), singleEvents: true, maxResults: 1 });
    if (eerder.items && eerder.items.length) return json_({ fout: 'dubbel' });

    const eind = new Date(begin.getTime() + minuten * 60000);
    Calendar.Events.insert({
      summary: 'Kennismaking ' + naam + ' en Arko Hoondert',
      description: (chat ? 'Veertig minuten, gratis. We maken kennis en jij kiest waar het over gaat.\n\n' : 'Twintig minuten, gratis. We kijken waar je nu staat en waar je naartoe wilt.\n\nWil je je partner erbij? Stuur de uitnodiging gerust door.\n') + 'Liever bellen, of komt het niet uit? 06 51 73 97 14.\n\nArko Hoondert\nFinancieel levensplanner\nhttps://arkohoondert.nl',
      start: { dateTime: begin.toISOString(), timeZone: 'Europe/Amsterdam' },
      end: { dateTime: eind.toISOString(), timeZone: 'Europe/Amsterdam' },
      attendees: [{ email: email, displayName: naam }],
      guestsCanInviteOthers: true,
      extendedProperties: { private: { kennismaking: email } },
      conferenceData: { createRequest: { requestId: Utilities.getUuid(), conferenceSolutionKey: { type: 'hangoutsMeet' } } },
      reminders: { useDefault: false, overrides: [{ method: 'popup', minutes: 30 }] },
    }, 'primary', { conferenceDataVersion: 1, sendUpdates: 'all' });

    if (!aantal) teller.deleteAllProperties(); // tellers van eerdere dagen weg
    teller.setProperty(sleutel, String(aantal + 1));

    // De vraag gaat alleen naar Arko, niet in de uitnodiging. Lukt deze mail niet, dan staat de afspraak er gewoon.
    try {
      MailApp.sendEmail({ to: REGELS.melding, replyTo: email, subject: 'Nieuwe kennismaking' + (chat ? ' via LinkedIn, 40 minuten: ' : ': ') + naam,
        body: Utilities.formatDate(begin, 'Europe/Amsterdam', 'dd-MM-yyyy HH:mm') + '\n' + naam + '\n' + email + '\n\nWaar het over gaat:\n' + (vraag || '(niet ingevuld)') });
    } catch (x) { console.error(x); }
    return json_({ ok: true });
  } catch (x) {
    console.error(x);
    return json_({ fout: 'storing' });
  } finally { slot.releaseLock(); }
}

/** Alle begintijden uit REGELS die nog vrij zijn. De tijdzone van dit script is Europe/Amsterdam (appsscript.json). */
function vrijeTijden_(nu, minuten) {
  const van = naWerkdagen_(nu, REGELS.werkdagenVooraf), lijst = [];
  for (let i = 0; i <= REGELS.dagenVooruit; i++) {
    const dag = new Date(nu.getFullYear(), nu.getMonth(), nu.getDate() + i);
    if (dag < van || !werkdag_(dag)) continue;
    for (const t of REGELS.tijden) {
      const [u, m] = t.split(':').map(Number);
      lijst.push(new Date(dag.getFullYear(), dag.getMonth(), dag.getDate(), u, m));
    }
  }
  if (!lijst.length) return [];
  const eind = new Date(lijst[lijst.length - 1].getTime() + minuten * 60000);
  const antwoord = Calendar.Freebusy.query({ timeMin: nu.toISOString(), timeMax: eind.toISOString(), items: REGELS.agendas.map((id) => ({ id: id })) });
  const bezet = [];
  for (const id of REGELS.agendas) {
    const a = antwoord.calendars[id];
    if (!a || (a.errors && a.errors.length)) throw new Error('Agenda niet te lezen: ' + id); // liever geen tijden dan dubbele afspraken
    for (const b of a.busy || []) bezet.push([new Date(b.start).getTime(), new Date(b.end).getTime()]);
  }
  return lijst.filter((d) => !bezet.some(([a, b]) => d.getTime() < b && d.getTime() + minuten * 60000 > a));
}

/** De eerste dag waarop een gesprek kan: morgen is de eerste dag die meetelt, weekend en feestdagen tellen niet mee. */
function naWerkdagen_(nu, aantal) {
  const d = new Date(nu.getFullYear(), nu.getMonth(), nu.getDate() + 1);
  for (let n = 0; n < aantal; d.setDate(d.getDate() + 1)) if (werkdag_(d)) n++;
  return d;
}

function minuten_(soort) { return soort === 'chat' ? REGELS.minutenChat : REGELS.minuten; }

function werkdag_(d) { return d.getDay() % 6 !== 0 && !feestdag_(d); }

/** De officiële feestdagen uit de Nederlandse feestdagenkalender van Google. Ze tellen niet als werkdag en niemand kan erop boeken. */
function feestdag_(d) {
  const j = d.getFullYear(), m = d.getMonth() + 1, dag = d.getDate();
  const koning = new Date(j, 3, 27).getDay() ? 27 : 26;
  if ((m === 1 && dag === 1) || (m === 4 && dag === koning) || (m === 5 && dag === 5) || (m === 12 && (dag === 25 || dag === 26))) return true;
  // Eerste paasdag (Gauss/Butcher), daarna goede vrijdag, tweede paasdag, Hemelvaart en tweede pinksterdag.
  const a = j % 19, b = Math.floor(j / 100), c = j % 100, h = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30;
  const l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - (c % 4)) % 7, q = h + l - 7 * Math.floor((a + 11 * h + 22 * l) / 451) + 114;
  return [-2, 1, 39, 50].some((n) => { const p = new Date(j, Math.floor(q / 31) - 1, (q % 31) + 1 + n); return p.getMonth() + 1 === m && p.getDate() === dag; });
}

function schoon_(s, max) { return String(s == null ? '' : s).replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, ' ').trim().slice(0, max); }
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

/** Eén keer uitvoeren na het plakken: geeft toestemming en toont de vrije tijden in het logboek. Boekt niets. */
function proef() { console.log(vrijeTijden_(new Date(), REGELS.minuten).map((d) => Utilities.formatDate(d, 'Europe/Amsterdam', 'EEE dd-MM HH:mm')).join('\n')); }
