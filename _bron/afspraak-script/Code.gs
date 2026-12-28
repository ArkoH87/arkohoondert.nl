/**
 * Afspraken voor de kennismaking op arkohoondert.nl.
 * Draait in Arko's eigen Google-account. De website vraagt hier de vrije tijden op en zet hier een afspraak neer.
 * Naar buiten gaan alleen vrije tijden, nooit wat er in de agenda staat.
 */
const REGELS = {
  // Dag (1 = maandag ... 7 = zondag) en begintijden, zoals nu in Google Agenda.
  tijden: { 1: ['09:00', '10:00', '11:00'], 4: ['13:00', '14:00', '15:00'] },
  minuten: 20,
  urenVooraf: 14 * 24,  // minstens twee weken van tevoren boeken (Arko, 28 dec 2026)
  dagenVooruit: 75,
  maxPerDag: 5,         // rem op misbruik: zoveel nieuwe boekingen per kalenderdag
  // In al deze agenda's mag niets staan op dat tijdstip. In Arko's account staat hier ook zijn privéagenda;
  // dat adres hoort niet in deze openbare broncode.
  agendas: ['primary'],
  melding: 'info@arkohoondert.nl',
};

function doGet(e) {
  if (!e || !e.parameter || e.parameter.actie !== 'tijden') return json_({ fout: 'onbekend' });
  return json_({ tijden: vrijeTijden_(new Date()).map((d) => d.toISOString()) });
}

function doPost(e) {
  let v;
  try { v = JSON.parse(e.postData.contents); } catch (x) { return json_({ fout: 'invoer' }); }
  const naam = schoon_(v.naam, 80), email = schoon_(v.email, 120).toLowerCase(), vraag = schoon_(v.vraag, 500);
  if (v.website || !(Number(v.duur) > 3000)) return json_({ fout: 'invoer' }); // ingevuld door een robot
  // Naam en adres komen in een uitnodiging uit Arko's agenda: geen links of vreemde tekens.
  if (!naam || /https?:|www\.|[<>@\/\\]/i.test(naam) || !/^[^\s@<>,;]+@[^\s@<>,;]+\.[a-z]{2,}$/i.test(email)) return json_({ fout: 'invoer' });

  const slot = LockService.getScriptLock();
  if (!slot.tryLock(15000)) return json_({ fout: 'druk' });
  try {
    const nu = new Date(), begin = new Date(v.tijd);
    if (isNaN(begin) || !vrijeTijden_(nu).some((d) => d.getTime() === begin.getTime())) return json_({ fout: 'bezet' });

    const teller = PropertiesService.getScriptProperties(), sleutel = 'dag-' + Utilities.formatDate(nu, 'Europe/Amsterdam', 'yyyy-MM-dd');
    const aantal = Number(teller.getProperty(sleutel) || 0);
    if (aantal >= REGELS.maxPerDag) return json_({ fout: 'druk' });

    const eerder = Calendar.Events.list('primary', { privateExtendedProperty: 'kennismaking=' + email, timeMin: nu.toISOString(), singleEvents: true, maxResults: 1 });
    if (eerder.items && eerder.items.length) return json_({ fout: 'dubbel' });

    const eind = new Date(begin.getTime() + REGELS.minuten * 60000);
    Calendar.Events.insert({
      summary: 'Kennismaking ' + naam + ' en Arko Hoondert',
      description: 'Twintig minuten, gratis. We kijken waar je nu staat en waar je naartoe wilt.\n\nWil je je partner erbij? Stuur de uitnodiging gerust door.\nLiever bellen, of komt het niet uit? 06 51 73 97 14.\n\nArko Hoondert\nFinancieel levensplanner\nhttps://arkohoondert.nl',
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
      MailApp.sendEmail({ to: REGELS.melding, replyTo: email, subject: 'Nieuwe kennismaking: ' + naam,
        body: Utilities.formatDate(begin, 'Europe/Amsterdam', 'dd-MM-yyyy HH:mm') + '\n' + naam + '\n' + email + '\n\nWaar het over gaat:\n' + (vraag || '(niet ingevuld)') });
    } catch (x) { console.error(x); }
    return json_({ ok: true });
  } catch (x) {
    console.error(x);
    return json_({ fout: 'storing' });
  } finally { slot.releaseLock(); }
}

/** Alle begintijden uit REGELS die nog vrij zijn. De tijdzone van dit script is Europe/Amsterdam (appsscript.json). */
function vrijeTijden_(nu) {
  const van = new Date(nu.getTime() + REGELS.urenVooraf * 3600000), lijst = [];
  for (let i = 0; i <= REGELS.dagenVooruit; i++) {
    const dag = new Date(nu.getFullYear(), nu.getMonth(), nu.getDate() + i);
    for (const t of REGELS.tijden[dag.getDay() || 7] || []) {
      const [u, m] = t.split(':').map(Number), d = new Date(dag.getFullYear(), dag.getMonth(), dag.getDate(), u, m);
      if (d >= van) lijst.push(d);
    }
  }
  if (!lijst.length) return [];
  const eind = new Date(lijst[lijst.length - 1].getTime() + REGELS.minuten * 60000);
  const antwoord = Calendar.Freebusy.query({ timeMin: nu.toISOString(), timeMax: eind.toISOString(), items: REGELS.agendas.map((id) => ({ id: id })) });
  const bezet = [];
  for (const id of REGELS.agendas) {
    const a = antwoord.calendars[id];
    if (!a || (a.errors && a.errors.length)) throw new Error('Agenda niet te lezen: ' + id); // liever geen tijden dan dubbele afspraken
    for (const b of a.busy || []) bezet.push([new Date(b.start).getTime(), new Date(b.end).getTime()]);
  }
  return lijst.filter((d) => !bezet.some(([a, b]) => d.getTime() < b && d.getTime() + REGELS.minuten * 60000 > a));
}

function schoon_(s, max) { return String(s == null ? '' : s).replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, ' ').trim().slice(0, max); }
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

/** Eén keer uitvoeren na het plakken: geeft toestemming en toont de vrije tijden in het logboek. Boekt niets. */
function proef() { console.log(vrijeTijden_(new Date()).map((d) => Utilities.formatDate(d, 'Europe/Amsterdam', 'EEE dd-MM HH:mm')).join('\n')); }
