/* TEIL 7: SEITEN (Lernpfad, Kapitel, Üben, Datenschutz) */
const OFFENLEGUNG_ORT = 'Pressbaum';
const RUNDE = 10, RUNDE_ZUFALL = 4;
const TITEL = 'Mathe-Lernpfad 4. Klasse';

function home() {
  document.title = TITEL;
  const verf = THEMEN.filter(verfuegbar);
  const fertig = verf.filter(t => done(t.id)).length;
  const emp = empfohlen(), runde = offeneRunde();
  const summe = k => verf.reduce((a, t) => a + (t[k] || []).length, 0);
  const neuHier = !Object.keys(prog.themen).length && !runde;
  const weiter = runde ? { href: '#/ueben/' + runde.id, wo: rundeStelle(runde), titel: BY[runde.id].titel, knopf: 'Runde fortsetzen →' }
    : emp ? { href: '#/thema/' + emp.id, wo: neuHier ? 'Hier geht’s los' : prog.themen[emp.id] ? `Dein bestes Ergebnis: ${pct(prog.themen[emp.id].best)} %` : 'Dein nächstes Kapitel', titel: emp.titel, knopf: neuHier ? 'Los geht’s →' : 'Weiter →' } : null;
  const n = heuteGeloest(), nb = avNaechstes(), st = sternSumme(), stMax = verf.length * 3;
  const zeile = (name, wert, anteil, extra) => h('div', { class: 'stand' }, h('p', null, h('strong', null, name), h('span', null, wert)), balken(anteil, `${name}: ${wert}`), extra ? h('p', { class: 'small' }, extra) : null);
  /* Hinweis für das iPad; in der Web-App selbst und in eingebetteten Fenstern (z. B. Teams) entfällt er. */
  if (!navigator.standalone && !matchMedia('(display-mode: standalone)').matches && window.self === window.top)
    app.append(h('p', { class: 'ipadtipp' }, h('strong', null, 'Am iPad als App: '), 'In Safari auf das Teilen-Symbol tippen und „Zum Home-Bildschirm“ wählen. Am besten gleich am Anfang, denn die App speichert deinen Lernstand getrennt von Safari.'));
  app.append(h('section', { class: 'hero' }, h('div', { class: 'hero-grid' },
    h('div', null,
      h('p', { class: 'eyebrow' }, 'Mathematik · 4. Klasse AHS Unterstufe'),
      h('h1', null, neuHier ? 'Dein Weg durch die 4. Klasse' : 'Schön, dass du wieder da bist!'),
      neuHier ? h('p', { class: 'lead' }, 'Kurze Erklärungen, Aufgaben mit sofortiger Rückmeldung und immer neue Zahlen zum Trainieren.') : null,
      weiter ? h('a', { class: 'weiter', href: weiter.href }, h('span', { class: 'small' }, weiter.wo), h('strong', null, weiter.titel), h('span', { class: 'btn' }, weiter.knopf))
        : h('p', { class: 'lead' }, 'Großartig! Du hast alle Kapitel geschafft. Im Rechentrainer warten immer neue Zahlen.')),
    neuHier ? h('div', { class: 'card so' }, h('h2', null, 'So funktioniert’s'), h('ol', null,
        h('li', null, 'Kapitel aussuchen und die Erklärung lesen.'),
        h('li', null, `Eine Runde mit ${RUNDE} Aufgaben lösen. Beim Rechnen hast du immer einen zweiten Versuch.`),
        h('li', null, 'Sterne sammeln, Avatar ausbauen und Lernspiele freischalten.')),
        h('p', { class: 'small' }, `${verf.length} Kapitel, ${summe('pool')} Aufgaben und ${summe('gen')} Aufgabenarten mit neuen Zahlen. Eine Tastatur brauchst du nicht.`))
      : h('div', { class: 'card so' }, h('h2', null, 'Dein Fortschritt'),
        zeile('Heute', n >= TAGESZIEL ? `${n} Aufgaben, Ziel geschafft! 🎉` : `${n} von ${TAGESZIEL} Aufgaben`, n / TAGESZIEL),
        zeile('Kapitel', `${fertig} von ${verf.length} geschafft`, fertig / verf.length),
        zeile('Sterne', `${st} von ${stMax} ★`, st / stMax, nb ? `🎁 Noch ${nb.fehlt} ★ bis: ${nb.name}` : null),
        prog.gesamt && prog.gesamt.ok > 1 ? h('p', { class: 'small' }, `Insgesamt hast du schon ${prog.gesamt.ok} Aufgaben richtig gelöst.`) : null))));
  const cA = avCfg();
  if (!prog.avatar) app.append(begleiter((cA.name ? `Hallo, ich bin ${cA.name}! ` : 'Hallo! ') + 'Ich begleite dich durch den Lernpfad. Gestalte mich so, wie ich dir gefalle!', null,
    h('div', { class: 'btnrow' }, h('a', { class: 'btn sec', href: '#/avatar' }, 'Avatar gestalten'))));
  const bereit = verf.filter(t => spielMoeglich(t) && spielStatus(t.id) !== 'gesperrt')[0];
  if (bereit) app.append(h('div', { class: 'zusatz', style: 'margin:0 0 28px' }, h('p', null, '🎮 ', h('strong', null, 'Ein Lernspiel wartet auf dich: '), bereit.titel), h('div', { class: 'btnrow' }, h('a', { class: 'btn', href: '#/spiel/' + bereit.id }, 'Zum Lernspiel'))));
  const kachel = (href, titel, text) => h('a', { class: 'kachel', href }, h('strong', null, titel), h('span', null, text));
  app.append(h('div', { class: 'kacheln' },
    kachel('#/rechnen', '🎲 Rechentrainer', 'Immer neue Zahlen, Lösungsweg Schritt für Schritt'),
    kachel('#/karten', '🗂 Merkkarten', 'Formeln und Begriffe wiederholen, bis sie sitzen'),
    kachel('#/eltern', '👨‍👩‍👦 Eltern-Modus', 'Abfragen mit Lösung, auch ohne Mathekenntnisse')));
  app.append(h('a', { class: 'weiter park-einstieg', href: '#/skatepark' }, h('span', { class: 'small' }, 'Zusatzprojekt · freiwillig'), h('strong', null, '🛹 Dein Skatepark'),
    h('span', null, 'Plane deinen eigenen Park, triff Entscheidungen und komm mit dem Budget aus.'), h('span', { class: 'btn' }, prog.park ? 'Weiterplanen →' : 'Ausprobieren →')));
  app.append(h('p', { class: 'small' }, 'Die Bereiche folgen dem österreichischen Lehrplan, die Reihenfolge ist ein eigener Vorschlag. Du kannst auch woanders einsteigen: Bei jedem Kapitel steht, was du vorher können solltest.'),
    h('div', { class: 'lanes' }, Object.keys(KB).map(k => {
      const list = h('ol', { class: 'pfad' });
      THEMEN.filter(t => t.kb === k).forEach(t => {
        const st = status(t);
        const p = prog.themen[t.id], r = offeneRunde(t.id);
        const txt = r ? '▶ ' + rundeStelle(r)
          : st === 'fertig' ? 'Geschafft ✓ ' + sternText(sterne(t.id))
          : st === 'bald' ? 'Kommt bald'
          : p ? `Angefangen: ${pct(p.best)} %, ab 70 % geschafft`
          : st === 'bereit' ? 'Bereit'
          : 'Empfohlen zuerst: ' + t.voraus.map(v => BY[v]).filter(v => verfuegbar(v) && !done(v.id)).map(v => v.titel).join(', ');
        list.append(h('li', { class: 'knoten st-' + st },
          h('span', { class: 'lvl', 'aria-hidden': 'true' }, t.nr),
          h('a', { href: '#/thema/' + t.id },
            h('strong', null, t.titel),
            h('span', { class: 'meta' }, t.kb === 'W' ? 'Wiederholung' : `${(t.pool || []).length} Aufgaben`),
            h('span', { class: 'stat' }, txt))));
      });
      return h('section', { class: 'lane' }, h('h2', null, KB[k].titel), h('p', { class: 'lane-q' }, KB[k].frage), list);
    })));
}

function themaPage(id) {
  const t = BY[id];
  if (!t) return home();
  document.title = t.titel + ' – ' + TITEL;
  const wrap = h('div', { class: 'b-sp' });
  const p = prog.themen[id];
  wrap.append(
    h('p', { class: 'crumb' }, h('a', { href: '#/' }, '← Zurück zum Lernpfad')),
    h('div', { class: 'titelblock' },
      h('div', { class: 'badges' },
        h('span', { class: 'badge' }, `Kapitel ${t.nr}`),
        h('span', { class: 'badge grau' }, KB[t.kb].titel)),
      h('h1', null, t.titel),
      h('p', { class: 'lead' }, t.kurz),
      p ? h('div', null, h('p', { class: 'small' }, `Dein bestes Ergebnis: ${pct(p.best)} %`), zielBalken(p.best)) : null));
  if (t.voraus.length) wrap.append(h('div', { class: 'abschnitt' }, h('h3', null, 'Das solltest du schon können'), h('div', { class: 'chips' }, t.voraus.map(chip))));
  if (!verfuegbar(t)) wrap.append(h('div', { class: 'bald-box' }, h('strong', null, 'Dieses Kapitel ist noch in Vorbereitung.')));
  else {
    const r = offeneRunde(id), n = Math.min(RUNDE, t.pool.length);
    /* Der Startknopf klebt beim Lesen am unteren Rand und landet am Ende bei „Jetzt bist du dran“ */
    wrap.append(h('div', null,
      t.inhalt.map(([titel, html]) => h('section', { class: 'abschnitt' }, h('h2', null, titel), h('div', { html }))),
      h('div', { class: 'merke' }, h('h3', null, 'Merke'), h('div', { html: t.merke })),
      h('div', { class: 'fehler' }, h('h3', null, 'Typischer Fehler'), h('div', { html: t.fehler })),
      h('section', { class: 'abschnitt' }, h('h2', null, 'Jetzt bist du dran'),
        begleiter(BEGLEITER_TIPPS[hashStr(id) % BEGLEITER_TIPPS.length]),
        h('p', null, `Eine Runde hat ${n} Aufgaben und jedes Mal andere. Ab 70 % hast du das Kapitel geschafft. Du kannst jederzeit aufhören und später weitermachen.`)),
      aktion(h('a', { class: 'btn', href: '#/ueben/' + id }, r ? `▶ Weiter bei ${rundeStelle(r)}` : p ? '▶ Nochmal üben' : '▶ Üben starten'))),
      h('div', { class: 'btnrow' },
        t.gen && t.gen.length ? h('a', { class: 'btn sec', href: '#/rechnen/' + id }, '🎲 Nur mit neuen Zahlen trainieren') : null,
        h('a', { class: 'btn sec', href: '#/karten?k=' + id }, '🗂 Merkkarten'),
        h('a', { class: 'btn sec', href: '#/eltern/abfrage?k=' + id }, 'Abfragen (Eltern-Modus)')));
    const sp = spielHinweis(id); if (sp) wrap.append(sp);
  }
  const folge = FOLGE[id] || [];
  if (folge.length) wrap.append(h('div', { class: 'abschnitt' }, h('h3', null, 'Weiter geht’s mit'), h('div', { class: 'chips' }, folge.map(chip))));
  const k = THEMEN.indexOf(t), nachbar = (x, vor) => x ? h('a', { href: '#/thema/' + x.id, class: vor ? 'vor' : '' }, h('small', null, vor ? 'Nächstes Kapitel →' : '← Voriges Kapitel'), x.titel) : h('span');
  wrap.append(h('nav', { class: 'nachbarn', 'aria-label': 'Kapitel wechseln' }, nachbar(THEMEN[k - 1]), nachbar(THEMEN[k + 1], true)));
  app.append(wrap);
}

function rundeAufgaben(t) {
  /* In Kapiteln mit Grafikaufgaben sind zwei der Zufallsaufgaben zum Zeichnen */
  const arten = shuffle((t.gen || []).map((g, i) => ({ g: i, make: g.make, graph: g.graph }))), gr = arten.filter(x => x.graph);
  const gen = [...(gr.length ? [gr[0], gr[1 % gr.length]] : []), ...arten.filter(x => !x.graph)];
  const zufall = gen.length ? Array.from({ length: RUNDE_ZUFALL }, (_, i) => { const x = gen[i % gen.length]; return { tid: t.id, g: x.g, ex: x.make() }; }) : [];
  const offen = shuffle(t.pool.filter(x => x.t === 'offen')).slice(0, 1);
  const fest = shuffle(t.pool.filter(x => x.t !== 'offen')).slice(0, RUNDE - zufall.length - offen.length);
  return shuffle([...[...fest, ...offen].map(ex => ({ tid: t.id, ex })), ...zufall]);
}

function ueben(id) {
  const t = BY[id];
  if (!verfuegbar(t)) return themaPage(id);
  document.title = 'Üben: ' + t.titel;
  const alte = offeneRunde(id);
  const neuStart = () => { delete prog.runde; saveProg(); route(); };
  const head = mitNeu => h('p', { class: 'crumb zwei' }, h('a', { href: '#/thema/' + id }, '← ' + t.titel),
    mitNeu ? h('button', { type: 'button', class: 'link', onclick: neuStart }, 'Neue Runde') : null);
  const hilfe = () => h('details', { class: 'hilfe' }, h('summary', null, '📖 Merksätze zum Nachschauen'), h('div', { html: t.merke }));
  /* Die Runde wird nach jeder Aufgabe gemerkt; art 'v' = Fehler verbessern */
  const starte = (tasks, art, res = []) => {
    app.replaceChildren();
    runner(tasks, r => { delete prog.runde; prog.zuletzt = id; saveProg(); (art === 'v' ? verbessert : ergebnis)(tasks, r); }, head(res.length && art !== 'v'),
      { res, hilfe: hilfe(), merken: r => { prog.zuletzt = id; prog.runde = { id, art, tasks, res: r }; } });
  };
  const fehlerVon = (tasks, res) => tasks.filter((x, i) => !res[i].ok).map(x => x.g !== undefined && t.gen[x.g] ? { ...x, ex: t.gen[x.g].make() } : x);
  const verbessern = falsch => h('button', { type: 'button', class: 'btn', onclick: () => starte(shuffle(falsch), 'v') }, falsch.length === 1 ? 'Den einen Fehler verbessern' : `Die ${falsch.length} Fehler verbessern`);
  const spielKasten = () => h('div', { class: 'zusatz', style: 'margin:0 0 12px' }, h('p', null, '🎮 ', h('strong', null, 'Lernspiel freigeschaltet! '), `${SPIEL_MINUTEN} Minuten Spielzeit zu diesem Thema. Die Zeit startet erst, wenn du auf „Spiel starten“ drückst.`), h('div', { class: 'btnrow' }, h('a', { class: 'btn', href: '#/spiel/' + id }, 'Zum Lernspiel')));
  const nochmal = art => h('button', { type: 'button', class: 'btn ' + art, onclick: neuStart }, 'Neue Runde');
  const naechstes = () => { const e = empfohlen(); return e && e.id !== id ? h('a', { class: 'btn', href: '#/thema/' + e.id }, 'Nächstes Kapitel: ' + e.titel) : null; };
  const zeige = (...x) => { app.replaceChildren(h('div', { class: 'runner' }, h('p', { class: 'crumb' }, h('a', { href: '#/thema/' + id }, '← ' + t.titel)), h('div', { class: 'card' }, x.flat().filter(Boolean)))); window.scrollTo(0, 0); };
  const punkte = res => h('div', { class: 'dots', 'aria-label': 'Ergebnis pro Aufgabe' }, res.map((r, k) => h('span', { class: 'dot ' + (r.s === 1 ? 'ok' : r.s > 0 ? 'part' : 'bad') }, k + 1, h('span', { class: 'sr' }, r.s === 1 ? ' richtig' : r.s > 0 ? ' teilweise' : ' falsch'))));

  function verbessert(tasks, res) {
    const falsch = fehlerVon(tasks, res), frei = !falsch.length && spielMoeglich(t);
    if (frei) spielFreischalten(id);
    if (!falsch.length) konfetti();
    zeige(begleiter(falsch.length ? `${res.length - falsch.length} von ${res.length} hast du verbessert. Den Rest schaffst du auch noch!` : 'Alle Fehler verbessert! ' + (done(id) ? 'Genau so lernt man Mathematik.' : 'Jetzt bist du bereit für eine neue Runde.'), falsch.length ? 'denk' : 'jubel'),
      punkte(res), frei ? spielKasten() : null,
      h('div', { class: 'btnrow' }, falsch.length ? verbessern(falsch) : null, !falsch.length && done(id) ? naechstes() : null, nochmal(falsch.length || done(id) ? 'sec' : ''), h('a', { class: 'btn sec', href: '#/' }, 'Lernpfad')));
  }

  function ergebnis(tasks, res) {
    const sum = res.reduce((a, r) => a + r.s, 0), p = sum / res.length;
    const alt = (prog.themen[id] || {}).best || 0, sternVor = sternSumme();
    prog.themen[id] = { best: Math.max(alt, p), versuche: ((prog.themen[id] || {}).versuche || 0) + 1, datum: new Date().toISOString().slice(0, 10) };
    saveProg();
    const neuAv = avNeu(sternVor, sternSumme()), plus = sternSumme() - sternVor;
    const falsch = fehlerVon(tasks, res), spielNeu = (p >= SPIEL_AB || !falsch.length) && spielMoeglich(t);
    if (spielNeu) spielFreischalten(id);
    const schaffe = p >= STUFEN[0], n = sterneFuer(p), nb = avNaechstes();
    const vor = t.voraus.filter(v => !done(v) && verfuegbar(BY[v]));
    const bisStufe = STUFEN[sterneFuer(Math.max(alt, p))], fehlen = bisStufe ? bisStufe * res.length - sum : 0;
    if (plus || p === 1) konfetti();
    zeige(
      begleiter(p === 1 ? 'Perfekt, alles richtig! Drei Sterne!' : n === 2 ? 'Fantastisch! Das sind zwei Sterne.' : schaffe ? 'Sehr gut! Das Kapitel ist geschafft.'
        : p > alt && alt ? `Du wirst besser: ${pct(alt)} % waren es bisher, jetzt sind es ${pct(p)} %.` : 'Der Anfang ist gemacht! Verbessere jetzt deine Fehler, dann klappt die nächste Runde leichter.', schaffe ? 'jubel' : 'denk'),
      h('div', { class: 'score' }, `${pct(p)} %`, h('span', { class: 'stern', 'aria-label': `${n} von 3 Sternen` }, ' ' + sternText(n))),
      zielBalken(p),
      h('p', null, `${res.filter(r => r.ok).length} von ${res.length} Aufgaben gelöst, ${round2(sum)} ${sum === 1 ? 'Punkt' : 'Punkte'}.`, res.some(r => r.ok && r.s < 1) ? ' Im zweiten Versuch gibt es einen halben Punkt.' : '', fehlen > 0 ? ` Für ${'★'.repeat(sterneFuer(Math.max(alt, p)) + 1)} ${fehlen < 1.01 ? `fehlt dir nur noch ${fehlen < .99 ? 'ein halber Punkt' : 'ein Punkt'}` : `fehlen dir noch ${round2(fehlen)} Punkte`}.` : ''),
      punkte(res),
      neuAv.length ? h('div', { class: 'zusatz', style: 'margin:0 0 12px' }, h('p', null, '🎁 ', h('strong', null, 'Neu für deinen Avatar: '), neuAv.join(', ') + '.'), h('div', { class: 'btnrow' }, h('a', { class: 'btn sec', href: '#/avatar' }, 'Gleich anprobieren')))
        : plus && nb ? h('p', { class: 'small' }, `🎁 Noch ${nb.fehlt} ★ bis: ${nb.name}`) : null,
      spielNeu ? spielKasten() : spielMoeglich(t) ? h('p', null, '🎮 ', h('strong', null, 'Dein Lernspiel ist ganz nah: '), 'Verbessere deine Fehler, dann ist es freigeschaltet.') : null,
      h('div', { class: 'btnrow' },
        falsch.length ? verbessern(falsch) : null,
        !falsch.length && schaffe ? naechstes() : null,
        nochmal(falsch.length || schaffe ? 'sec' : ''),
        h('a', { class: 'btn sec', href: '#/thema/' + id }, 'Zur Erklärung'),
        h('a', { class: 'btn sec', href: '#/' }, 'Lernpfad')),
      !schaffe && vor.length ? h('div', null, h('p', null, 'Vielleicht hilft dir auch:'), h('div', { class: 'chips' }, vor.map(chip))) : null);
  }

  if (alte) starte(alte.tasks, alte.art, alte.res); else starte(rundeAufgaben(t));
}

/* Datenschutz ------------------------------------------------------------------------- */
function datenschutzPage() {
  document.title = 'Datenschutz und Offenlegung – Mathe-Lernpfad';
  const d = document.createElement('div');
  d.className = 'card';
  d.style.maxWidth = '760px';
  d.style.margin = '0 auto';
  d.innerHTML = `
    <h1>Datenschutz und Offenlegung</h1>
    <p><b>Kurz gesagt:</b> Es gibt keine Konten, keine Cookies, keine Werbung und kein Tracking. Was du hier lernst und eintippst, bleibt in deinem Browser.</p>
    <h2>Was auf deinem Gerät gespeichert wird</h2>
    <ul>
      <li>Dein Lernfortschritt, deine Sterne, eine begonnene Übungsrunde, wie viele Aufgaben du gelöst hast, dein Avatar, der Stand deiner Merkkarten und des Rechentrainers, dein Skatepark-Plan, im Speicher deines Browsers (<code>localStorage</code>, Schlüssel <code>mat.v1</code>). Diese Daten verlassen dein Gerät nicht.</li>
      <li>Antworten, die du in Aufgaben tippst, werden nicht gespeichert. Es gibt keinen Abgleich über das Internet.</li>
      <li>Ein Name wird nur gespeichert, wenn du ihn selbst bei deinem Avatar einträgst (freiwillig, höchstens 14 Zeichen). Sonst fragt diese Seite nirgends nach einem Namen.</li>
      <li>Löschen kannst du alles mit „Fortschritt in diesem Browser löschen“ unten auf der Seite oder über die Browser-Einstellungen.</li>
    </ul>
    <h2>Hosting</h2>
    <p>Die Seite liegt bei GitHub Pages (GitHub Inc., USA, ein Unternehmen von Microsoft). Beim Aufruf verarbeitet GitHub technisch nötige Daten wie die IP-Adresse in Server-Protokollen. Mehr dazu in der <a href="https://docs.github.com/de/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noopener noreferrer">Datenschutzerklärung von GitHub</a>. Die Schriften sind in die Seite eingebettet, es gibt keine Anfrage an Google oder andere Dienste.</p>
    <h2>Links</h2>
    <p>Links zu anderen Seiten öffnen sich erst, wenn du sie antippst. Dort gelten die Regeln dieser Seiten.</p>
    <h2>Deine Rechte</h2>
    <p>Der Betreiber dieser Seite bekommt keine Daten von dir. Für die Server-Protokolle ist GitHub zuständig. Beschweren kannst du dich bei der <a href="https://www.dsb.gv.at/" target="_blank" rel="noopener noreferrer">Österreichischen Datenschutzbehörde</a>.</p>
    <h2>Inhalte</h2>
    <p>Alle Erklärungen, Beispiele, Aufgaben und Zeichnungen sind eigene, erfundene Beispiele. Die Bereiche richten sich nach dem österreichischen Lehrplan (Verordnung im Rechtsinformationssystem des Bundes), Reihenfolge und Titel der Kapitel sind selbst entwickelt. Die Inhalte sind mit Unterstützung von Claude (Anthropic) entstanden und sollen von einer Mathematik-Lehrkraft fachlich geprüft werden. Fehler bitte melden.</p>
    <p>Diese Seite ist ein privates Angebot. Sie ist kein Angebot der Schule.</p>
    <h2>Schriften</h2>
    <p>Fira Sans (The Mozilla Foundation und Telefonica S.A.) und Ubuntu (Canonical Ltd.) sind in die Seite eingebaut; dafür wird nichts von einem fremden Server geladen. Hier stehen die Lizenztexte:</p>
    <div id="lizenzen"></div>
    <h2>Offenlegung nach § 25 Mediengesetz</h2>
    <p>Medieninhaber: Mag. Harald Schmidt, ${OFFENLEGUNG_ORT}.<br>Nichtkommerzielles Lernangebot, privat erstellt (kein Angebot der Schule).</p>`;
  d.querySelector('#lizenzen').append(...LIZENZEN.map(([titel, text]) => h('details', { class: 'lizenz' }, h('summary', null, titel), h('pre', null, text))));
  app.append(d);
}
