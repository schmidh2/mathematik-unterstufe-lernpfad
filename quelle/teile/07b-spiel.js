/* ==========================================================================
   TEIL 7b: LERNSPIEL (Belohnung nach einer Übungsrunde ab 90 % oder nach dem Verbessern aller Fehler)
   Wer so weit ist, schaltet ein kleines Lernspiel zum
   gleichen Thema frei. Es läuft SPIEL_MINUTEN Minuten, ab dem Druck auf „Spiel starten“. Alle Spiele benutzen die
   Abfragekarten (`karten`) des Kapitels, passen also immer zum Thema. Gespeichert wird nur in localStorage
   (prog.spiele: frei / bis, prog.spielBest: beste Punkte). Keine Töne, keine Spracherkennung.
   ========================================================================== */
const SPIEL_MINUTEN = 4;
const SPIEL_AB = 0.9;                /* oder: alle Fehler der Runde verbessert */
const SPIEL_FREI_STUNDEN = 24 * 30;       /* ein freigeschaltetes Spiel bleibt so lange bereit */

const spielMoeglich = t => !!(t && verfuegbar(t) && t.karten && t.karten.length >= 8);
function spielStatus(id) {
  const s = (prog.spiele || {})[id];
  if (!s) return 'gesperrt';
  if (s.bis) { if (s.bis > Date.now()) return 'laeuft'; delete prog.spiele[id]; saveProg(); return 'gesperrt'; }
  if (s.frei && s.frei > Date.now()) return 'bereit';
  delete prog.spiele[id]; saveProg(); return 'gesperrt';
}
function spielFreischalten(id) {
  prog.spiele = prog.spiele || {};
  prog.spiele[id] = { frei: Date.now() + SPIEL_FREI_STUNDEN * 3600000, bis: null };
  saveProg();
}
const mmss = ms => { const s = Math.max(0, Math.ceil(ms / 1000)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
const ohneTags = s => String(s).replace(/<[^>]+>/g, '');

/* Abschnitt „Zusatzlevel“ auf der Kapitelseite (wie in den Lernpfaden Deutsch und Digitale Grundbildung: immer sichtbar, gesperrt oder freigeschaltet) */
function spielHinweis(id) {
  const t = BY[id];
  if (!spielMoeglich(t)) return null;
  const st = spielStatus(id);
  const knopf = txt => h('div', { class: 'btnrow' }, h('a', { class: 'btn', href: '#/spiel/' + id }, txt));
  const inhalt = st === 'bereit' ? [h('p', null, '🎮 ', h('strong', null, 'Freigeschaltet! '), `Du hast es dir verdient: ${SPIEL_MINUTEN} Minuten Spielzeit.`), knopf('Zum Zusatzlevel')]
    : st === 'laeuft' ? [h('p', null, '🎮 Dein Lernspiel läuft gerade noch.'), knopf('Weiterspielen')]
    : [h('p', null, '🔒 ', h('strong', null, 'Noch gesperrt. '), `Mach eine Übungsrunde und verbessere danach deine Fehler (oder schaff gleich 90 %). Dann warten hier Spiele zu diesem Thema auf dich: ${SPIEL_MINUTEN} Minuten Spielzeit.`)];
  return h('section', { class: 'abschnitt' }, h('h2', null, 'Zusatzlevel'), h('div', { class: 'zusatz' + (st === 'gesperrt' ? ' gesperrt' : '') }, ...inhalt));
}

function spielPage(id) {
  const t = BY[id];
  if (!spielMoeglich(t)) return themaPage(id);
  document.title = 'Lernspiel: ' + t.titel;
  const wrap = h('div', { class: 'b-sp' });
  app.append(wrap);
  wrap.append(h('p', { class: 'crumb' }, h('a', { href: '#/thema/' + id }, '← ' + t.titel)), h('h1', null, '🎮 Lernspiel: ' + t.titel));
  let st = spielStatus(id);
  if (st === 'gesperrt') {
    wrap.append(h('div', { class: 'card' },
      h('p', null, h('strong', null, 'Das Lernspiel ist noch gesperrt. ')),
      h('p', null, `Mach die Übungsrunde zu diesem Kapitel und verbessere danach deine Fehler (oder schaff gleich 90 %). Dann schaltest du das Spiel frei und darfst ${SPIEL_MINUTEN} Minuten spielen. Das Spiel benutzt die Formeln und Begriffe aus diesem Kapitel.`),
      h('div', { class: 'btnrow' }, h('a', { class: 'btn', href: '#/ueben/' + id }, 'Üben starten'), h('a', { class: 'btn sec', href: '#/thema/' + id }, 'Zum Kapitel'))));
    return;
  }
  if (st === 'bereit') {
    wrap.append(h('div', { class: 'card' },
      h('p', null, h('strong', null, 'Gratuliere! '), `Du hast ${SPIEL_MINUTEN} Minuten Spielzeit zu diesem Thema. Die Zeit läuft ab dem Druck auf „Spiel starten“ und hält nicht an.`),
      h('div', { class: 'btnrow' }, h('button', { type: 'button', class: 'btn', onclick: () => {
        prog.spiele[id].bis = Date.now() + SPIEL_MINUTEN * 60000; saveProg(); route();
      } }, `▶ Spiel starten (${SPIEL_MINUTEN} Minuten)`), h('a', { class: 'btn sec', href: '#/thema/' + id }, 'Später'))));
    return;
  }
  spielLaeuft(t, wrap, prog.spiele[id].bis);
}

function spielLaeuft(t, wrap, bis) {
  const id = t.id;
  const paare = t.karten.map(k => ({ es: k[1], de: k[0] }));
  const punkte = { memory: 0, blitz: 0, salat: 0, ballon: 0, wahr: 0, rechnen: 0 };
  let ende = false, gen = 0;
  const zeit = h('strong', { class: 'spiel-zeit' }, mmss(bis - Date.now()));
  const kopf = h('div', { class: 'spiel-kopf' }, h('span', null, '⏱ Noch ', zeit), h('span', { class: 'sr', role: 'status', 'aria-live': 'polite', id: 'spiel-ansage' }));
  const buehne = h('div', { class: 'spiel-buehne' });
  wrap.append(kopf, buehne);
  const ansage = txt => { const a = document.getElementById('spiel-ansage'); if (a) a.textContent = txt; };
  let eineMinute = false;
  const tick = setInterval(() => {
    const rest = bis - Date.now();
    if (rest <= 0) return beenden();
    zeit.textContent = mmss(rest);
    if (rest < 60000 && !eineMinute) { eineMinute = true; ansage('Noch eine Minute.'); }
  }, 500);
  cleanup = () => { clearInterval(tick); gen++; };

  function beenden() {
    if (ende) return;
    ende = true; clearInterval(tick); gen++;
    delete prog.spiele[id];
    prog.spielBest = prog.spielBest || {};
    const neu = [];
    Object.keys(punkte).forEach(g => { const k = id + ':' + g; if (punkte[g] > (prog.spielBest[k] || 0)) { prog.spielBest[k] = punkte[g]; if (punkte[g] > 0) neu.push(g); } });
    saveProg();
    zeit.textContent = '0:00'; ansage('Die Zeit ist um.');
    const zeile = (name, p, g) => h('li', null, `${name}: `, h('strong', null, String(p)), (prog.spielBest[id + ':' + g] || 0) > 0 ? ` (Bestwert: ${prog.spielBest[id + ':' + g]})` : '');
    buehne.replaceChildren(h('div', { class: 'card' },
      begleiter('Die Spielzeit ist um. Gut gespielt!', 'jubel'),
      h('h2', null, 'Deine Punkte'),
      h('ul', null, zeile('Paare finden', punkte.memory, 'memory'), zeile('Blitz (richtige Antworten)', punkte.blitz, 'blitz'), zeile('Buchstabensalat (Punkte)', punkte.salat, 'salat'),
        zeile('Ballon-Rätsel (Punkte)', punkte.ballon, 'ballon'), zeile('Stimmt das? (richtige Antworten)', punkte.wahr, 'wahr'), zeile('Rechen-Blitz (richtige Antworten)', punkte.rechnen, 'rechnen')),
      h('p', null, 'Nach der nächsten Übungsrunde kannst du wieder spielen.'),
      h('div', { class: 'btnrow' }, h('a', { class: 'btn', href: '#/ueben/' + id }, 'Nochmal üben'), h('a', { class: 'btn sec', href: '#/thema/' + id }, 'Zum Kapitel'), h('a', { class: 'btn sec', href: '#/' }, 'Lernpfad'))));
  }
  const nach = (ms, fn) => { const g = gen; setTimeout(() => { if (g === gen && !ende) fn(); }, ms); };
  const punkteAnzeige = h('p', { class: 'spiel-punkte', 'aria-live': 'off' });
  const zeigePunkte = g => { punkteAnzeige.textContent = 'Punkte in diesem Spiel: ' + punkte[g]; };

  /* Menü ------------------------------------------------------------ */
  /* Hat ein Kapitel zu wenige passende Wörter, kommen welche aus den Kapiteln davor dazu (beim ersten Kapitel aus den folgenden). */
  const ergaenzt = bauen => {
    const eigene = bauen(paare);
    if (eigene.length >= 4) return eigene;
    const i = THEMEN.indexOf(t), abstand = x => { const j = THEMEN.indexOf(x); return j < i ? i - j : j - i + THEMEN.length; };
    const liste = eigene.slice(), da = new Set(liste.map(x => x.w.toLowerCase()));
    for (const x of THEMEN.filter(x => x !== t && verfuegbar(x) && x.karten).sort((a, b) => abstand(a) - abstand(b))) {
      for (const n of bauen(x.karten.map(c => ({ es: c[1], de: c[0] })))) if (!da.has(n.w.toLowerCase())) { da.add(n.w.toLowerCase()); liste.push(n); }
      if (liste.length >= 8) break;
    }
    return liste;
  };
  /* Wort-Spiele: nur Antworten, die ein einzelnes Wort bzw. wenige Wörter sind */
  const salatKand = ergaenzt(ps => ps.map(p => ({ w: p.es, de: p.de })).filter(k => /^[a-zäöüß]+$/i.test(k.w) && k.w.length >= 4 && k.w.length <= 14));
  const ballonKand = ergaenzt(ps => ps.map(p => ({ w: p.es, de: p.de })).filter(k => /^[a-zäöüß' -]+$/i.test(k.w) && k.w.replace(/[' -]/g, '').length >= 4 && k.w.replace(/[' -]/g, '').length <= 18 && k.w.split(' ').length <= 3));
  function menue() {
    gen++;
    buehne.replaceChildren(
      h('p', null, 'Wähle ein Spiel. Du kannst jederzeit wechseln, solange die Zeit läuft.'),
      h('div', { class: 'spiel-menue' },
        h('button', { type: 'button', class: 'opt spiel-wahl', onclick: memory }, h('strong', null, '🃏 Paare finden'), h('span', { class: 'small' }, 'Finde die Paare: Frage und Antwort.')),
        h('button', { type: 'button', class: 'opt spiel-wahl', onclick: blitz }, h('strong', null, '⚡ Blitz'), h('span', { class: 'small' }, 'Wähle schnell die richtige Antwort.')),
        h('button', { type: 'button', class: 'opt spiel-wahl', disabled: !(t.gen && t.gen.length), onclick: rechenblitz }, h('strong', null, '🎲 Rechen-Blitz'), h('span', { class: 'small' }, 'So viele Aufgaben mit neuen Zahlen wie möglich.')),
        h('button', { type: 'button', class: 'opt spiel-wahl', onclick: wahrfalsch }, h('strong', null, '✅ Stimmt das?'), h('span', { class: 'small' }, 'Passen Frage und Antwort zusammen?')),
        h('button', { type: 'button', class: 'opt spiel-wahl', disabled: ballonKand.length < 4, onclick: ballon }, h('strong', null, '🎈 Ballon-Rätsel'), h('span', { class: 'small' }, 'Errate den Fachbegriff Buchstabe für Buchstabe.')),
        h('button', { type: 'button', class: 'opt spiel-wahl', disabled: salatKand.length < 4, onclick: salat }, h('strong', null, '🔤 Buchstabensalat'), h('span', { class: 'small' }, 'Bring die Buchstaben eines Fachbegriffs in Ordnung.'))));
  }
  const zurueck = () => h('div', { class: 'btnrow' }, h('button', { type: 'button', class: 'btn sec', onclick: menue }, '← Anderes Spiel'));

  /* Paare finden ---------------------------------------------------------- */
  function memory() {
    gen++;
    const geeignet = shuffle(paare.filter(p => ohneTags(p.es).length <= 30 && ohneTags(p.de).length <= 40));
    const wahl = []; const vEs = new Set(), vDe = new Set();
    for (const p of (geeignet.length >= 4 ? geeignet : shuffle(paare))) { if (vEs.has(p.es) || vDe.has(p.de)) continue; vEs.add(p.es); vDe.add(p.de); wahl.push(p); if (wahl.length === 6) break; }
    const karten = shuffle(wahl.flatMap((p, i) => [{ i, txt: p.es }, { i, txt: p.de }]));
    let offen = [], sperre = false, gefunden = 0;
    const info = h('p', { role: 'status', 'aria-live': 'polite', class: 'spiel-info' }, 'Tippe zwei Karten an. Gehören sie zusammen?');
    const grid = h('div', { class: 'mem-grid' });
    karten.forEach(k => {
      k.btn = h('button', { type: 'button', class: 'mem-karte', 'aria-label': 'Verdeckte Karte' }, '❓');
      k.btn.onclick = () => klick(k);
      grid.append(k.btn);
    });
    const zeige = k => { k.btn.innerHTML = k.txt; k.btn.classList.add('auf'); k.btn.removeAttribute('aria-label'); };
    const verdecke = k => { k.btn.textContent = '❓'; k.btn.classList.remove('auf'); k.btn.setAttribute('aria-label', 'Verdeckte Karte'); };
    function klick(k) {
      if (ende || sperre || k.fertig || offen.includes(k)) return;
      zeige(k); offen.push(k);
      if (offen.length < 2) return;
      const [a, b] = offen; offen = [];
      if (a.i === b.i) {
        [a, b].forEach(x => { x.fertig = true; x.btn.classList.add('fertig'); x.btn.innerHTML = '✓ ' + x.txt; x.btn.disabled = true; });
        punkte.memory++; gefunden++; zeigePunkte('memory');
        info.innerHTML = '✓ Ein Paar: ' + a.txt + ' – ' + b.txt;
        if (gefunden === wahl.length) { info.textContent = '✓ Alle Paare gefunden! Neues Brett …'; nach(1500, memory); }
      } else {
        sperre = true; info.textContent = '✗ Das passt nicht zusammen.';
        nach(1100, () => { verdecke(a); verdecke(b); sperre = false; info.textContent = 'Versuche es weiter.'; });
        setTimeout(() => { if (sperre) { verdecke(a); verdecke(b); sperre = false; } }, 1300);
      }
    }
    zeigePunkte('memory');
    buehne.replaceChildren(h('h2', null, '🃏 Paare finden'), punkteAnzeige, info, grid, zurueck());
  }

  /* Blitz ----------------------------------------------------------- */
  function blitz() {
    gen++;
    let serie = 0;
    const box = h('div');
    function frage() {
      const k = paare[Math.floor(Math.random() * paare.length)];
      const falsch = []; for (const p of shuffle(paare)) { if (p.es !== k.es && !falsch.includes(p.es)) falsch.push(p.es); if (falsch.length === 3) break; }
      const opt = shuffle([k.es, ...falsch]);
      const fb = h('p', { role: 'status', 'aria-live': 'polite', class: 'spiel-info' });
      const btns = opt.map(o => h('button', { type: 'button', class: 'opt', html: o, onclick: () => {
        if (ende) return;
        btns.forEach(b => b.disabled = true);
        const gut = o === k.es;
        btns.forEach((b, i) => { if (opt[i] === k.es) b.classList.add('ok'); else if (opt[i] === o) b.classList.add('bad'); });
        if (gut) { punkte.blitz++; serie++; fb.textContent = '✓ Richtig!' + (serie >= 3 ? ` ${serie} in Folge!` : ''); } else { serie = 0; fb.innerHTML = '✗ Nicht ganz. Richtig ist: ' + k.es; }
        zeigePunkte('blitz');
        nach(gut ? 800 : 2400, frage);
      } }));
      box.replaceChildren(h('p', { class: 'blitz-wort', html: k.de }), h('div', { class: 'opts' }, btns), fb);
    }
    zeigePunkte('blitz');
    buehne.replaceChildren(h('h2', null, '⚡ Blitz'), punkteAnzeige, box, zurueck());
    frage();
  }

  function rechenblitz() {
    gen++;
    const box = h('div');
    function frage() {
      const rg = t.gen.filter(x => !x.graph), g = rg[Math.floor(Math.random() * rg.length)];   /* Zeichnen wäre im Blitz zu langsam */
      const cur = buildEx(g.make());
      let geprueft = false;
      const btn = h('button', { type: 'button', class: 'btn', onclick: () => {
        if (ende) return;
        if (geprueft) return frage();
        if (!cur.answered() || cur.nachfrage(() => btn.click())) return;
        geprueft = true; cur.reveal(); if (cur.gut()) punkte.rechnen++;
        zeigePunkte('rechnen'); btn.textContent = 'Weiter →';
      } }, 'Prüfen');
      box.replaceChildren(cur.node, aktion(btn));
      enterPrueft(cur.node, btn);
    }
    zeigePunkte('rechnen');
    buehne.replaceChildren(h('h2', null, '🎲 Rechen-Blitz'), punkteAnzeige, box, zurueck());
    frage();
  }

  /* Buchstabensalat --------------------------------------------------- */
  function salat() {
    gen++;
    let vorrat = shuffle(salatKand);
    const box = h('div');
    function neu() {
      if (!vorrat.length) vorrat = shuffle(salatKand);
      const k = vorrat.pop();
      let buch = k.w.toLowerCase().split('');
      for (let n = 0; n < 12; n++) { const m = shuffle(buch); buch = m; if (m.join('') !== k.w.toLowerCase()) break; }
      let tipp = false, fertig = false;
      const inp = eingabeFeld({ size: 14, label: 'Dein Wort' }), pad = schreibtastatur(inp, { nurAbc: true });
      const fb = h('p', { role: 'status', 'aria-live': 'polite', class: 'spiel-info' });
      const weiter = h('button', { type: 'button', class: 'btn', style: 'display:none', onclick: neu }, 'Weiter');
      const pruefen = h('button', { type: 'button', class: 'btn', onclick: () => {
        if (ende || fertig) return;
        const gleich = inp.value.trim().toLowerCase() === k.w.toLowerCase();
        if (!inp.value.trim()) { fb.textContent = 'Schreibe zuerst dein Wort.'; return; }
        if (!gleich) { fb.textContent = '✗ Das ist es noch nicht. Versuche es noch einmal oder nimm einen Tipp.'; return; }
        fertig = true; const p = tipp ? 1 : 2;
        punkte.salat += p; zeigePunkte('salat');
        fb.textContent = '✓ Richtig! ' + k.w + ` (+${p})`;
        inp.disabled = true; pruefen.style.display = 'none'; weiter.style.display = ''; weiter.focus();
      } }, 'Prüfen');
      const tippBtn = h('button', { type: 'button', class: 'btn sec', onclick: () => { tipp = true; fb.textContent = `Tipp: Das Wort beginnt mit „${k.w[0]}“ und hat ${k.w.length} Buchstaben.`; } }, 'Tipp (halbe Punkte)');
      const skip = h('button', { type: 'button', class: 'btn sec', onclick: () => { if (fertig) return; fertig = true; fb.textContent = 'Das Wort war: ' + k.w; inp.disabled = true; pruefen.style.display = 'none'; tippBtn.style.display = 'none'; weiter.style.display = ''; weiter.focus(); } }, 'Überspringen');
      inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); pruefen.click(); } });
      box.replaceChildren(
        h('p', { class: 'ex-frage' }, 'Welcher Fachbegriff ist gesucht? ', h('strong', { html: k.de })),
        h('p', { class: 'salat-buchstaben', 'aria-label': 'Buchstaben: ' + buch.join(', ') }, buch.join(' ').toUpperCase()),
        h('div', null, inp), pad, h('div', { class: 'btnrow' }, pruefen, tippBtn, skip, weiter), fb);
      if (window.matchMedia('(hover:hover)').matches) inp.focus();
    }
    zeigePunkte('salat');
    buehne.replaceChildren(h('h2', null, '🔤 Buchstabensalat'), punkteAnzeige, box, zurueck());
    neu();
  }

  /* Ballon-Rätsel (wie Galgenmännchen, aber freundlich): Buchstaben raten, sechs Fehler. Akzente zählen nicht: „e“ deckt auch é auf. */
  function ballon() {
    gen++;
    let vorrat = shuffle(ballonKand);
    const box = h('div');
    const grund = x => x;
    function neu() {
      if (!vorrat.length) vorrat = shuffle(ballonKand);
      const k = vorrat.pop(), wort = k.w.toLowerCase();
      const istBuchstabe = x => /[a-zäöüß]/.test(x);
      const geraten = new Set(); let fehler = 0, aus = false;
      const anzeige = h('p', { class: 'ballon-wort', 'aria-live': 'polite' });
      const ballons = h('p', { class: 'ballon-leben', 'aria-live': 'polite' });
      const fb = h('p', { role: 'status', 'aria-live': 'polite', class: 'spiel-info' });
      const weiter = h('button', { type: 'button', class: 'btn', style: 'display:none', onclick: neu }, 'Nächstes Wort');
      const zeigen = () => {
        anzeige.replaceChildren(...wort.split(' ').flatMap(teil => [h('span', { class: 'ballon-teil' }, teil.split('').map(x => !istBuchstabe(x) ? (x === ' ' ? '\u00a0\u00a0' : x) : geraten.has(grund(x)) ? x.toUpperCase() : '_').join(' ')), ' ']));   /* Wörter nicht mitten durchbrechen */
        ballons.textContent = '🎈'.repeat(6 - fehler) + '💨'.repeat(fehler);
        ballons.setAttribute('aria-label', (6 - fehler) + ' Ballons übrig');
      };
      const tasten = h('div', { class: 'tasten', role: 'group', 'aria-label': 'Buchstaben' });
      const knoepfe = [...'abcdefghijklmnopqrstuvwxyzäöüß'].map(x => h('button', { type: 'button', class: 'taste', 'aria-label': 'Buchstabe ' + x, onclick: ev => {
        if (ende || aus || geraten.has(x)) return;
        const knopf = ev.currentTarget;
        geraten.add(x); knopf.disabled = true;
        if (wort.split('').some(y => istBuchstabe(y) && grund(y) === x)) knopf.classList.add('ok'); else { fehler++; knopf.classList.add('bad'); }
        zeigen();
        if (wort.split('').every(y => !istBuchstabe(y) || geraten.has(grund(y)))) { aus = true; const p = 6 - fehler; punkte.ballon += p; zeigePunkte('ballon'); fb.textContent = `✓ Richtig: ${k.w} (+${p})`; weiter.style.display = ''; weiter.focus(); }
        else if (fehler >= 6) { aus = true; fb.textContent = 'Die Ballons sind weg. Das Wort war: ' + k.w; wort.split('').forEach(y => { if (istBuchstabe(y)) geraten.add(grund(y)); }); zeigen(); weiter.style.display = ''; weiter.focus(); }
        else { const n = knoepfe.find(b => !b.disabled); if (n && document.activeElement === document.body) n.focus({ preventScroll: true }); }
      } }, x === 'ß' ? 'ß' : x.toUpperCase()));
      tasten.append(...knoepfe);
      box.replaceChildren(h('p', { class: 'ex-frage' }, 'Welcher Fachbegriff ist gesucht? ', h('strong', { html: k.de })), ballons, anzeige, tasten, fb, h('div', { class: 'btnrow' }, weiter));
      zeigen();
    }
    zeigePunkte('ballon');
    buehne.replaceChildren(h('h2', null, '🎈 Ballon-Rätsel'), punkteAnzeige, box, zurueck());
    neu();
  }

  /* Stimmt das? */
  function wahrfalsch() {
    gen++;
    let serie = 0;
    const box = h('div');
    function frage() {
      const k = paare[Math.floor(Math.random() * paare.length)];
      const ander = shuffle(paare.filter(p => p.de !== k.de && p.es !== k.es));
      const stimmt = !ander.length || Math.random() < 0.5;
      const fb = h('p', { role: 'status', 'aria-live': 'polite', class: 'spiel-info' });
      const antwort = a => {
        if (ende) return;
        btns.forEach(b => { b.disabled = true; });
        const gut = a === stimmt;
        if (gut) { punkte.wahr++; serie++; fb.textContent = '✓ Richtig!' + (serie >= 3 ? ` ${serie} in Folge!` : ''); }
        else { serie = 0; fb.innerHTML = (stimmt ? '✗ Doch, das passt: ' : '✗ Nein. Richtig ist: ') + k.de + ' – ' + k.es; }
        zeigePunkte('wahr'); nach(gut ? 800 : 2200, frage);
      };
      const btns = [h('button', { type: 'button', class: 'opt', onclick: () => antwort(true) }, '✓ Passt'), h('button', { type: 'button', class: 'opt', onclick: () => antwort(false) }, '✗ Passt nicht')];
      const fragP = h('p', { class: 'ex-frage', tabindex: '-1' }, 'Passt diese Antwort zur Frage?');
      const hatFokus = !document.activeElement || document.activeElement === document.body || box.contains(document.activeElement);
      box.replaceChildren(fragP, h('p', { class: 'blitz-wort', html: k.de + '<br><strong>' + (stimmt ? k.es : ander[0].es) + '</strong>' }), h('div', { class: 'opts' }, btns), fb);
      if (hatFokus) fragP.focus({ preventScroll: true });
    }
    zeigePunkte('wahr');
    buehne.replaceChildren(h('h2', null, '✅ Stimmt das?'), punkteAnzeige, box, zurueck());
    frage();
  }

  menue();
}
