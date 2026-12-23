/* TEIL 8: MERKKARTEN (Karteikasten): richtig → nächstes Fach und später wieder, falsch → Fach 0 */
const INTERVALL = [0, 1, 3, 7, 14, 30];
const KARTEN_RUNDE = 20;
const kartenVon = ids => ids.flatMap(id => (BY[id].karten || []).map(([f, a], i) => ({ k: id + ':' + i, f, a, id })));
const faellig = c => ((prog.karten[c.k] || {}).faellig || 0) <= heute();
const kapitelWahl = (vorwahl, geaendert) => {
  const boxen = THEMEN.filter(verfuegbar).map(t => ({ t, cb: h('input', { type: 'checkbox', checked: vorwahl.includes(t.id) }) }));
  const ids = () => boxen.filter(b => b.cb.checked).map(b => b.t.id), kopf = h('summary');
  const zeige = () => { const n = ids(); kopf.textContent = 'Kapitel: ' + (!n.length ? 'noch keines gewählt' : n.length === boxen.length ? 'alle' : n.length === 1 ? BY[n[0]].titel : n.length + ' gewählt') + ' (ändern)'; if (geaendert) geaendert(n); };
  const node = h('details', { class: 'wahl', onchange: zeige }, kopf, h('div', { class: 'btnrow' }, alle(true), alle(false)), h('div', { class: 'checks' }, boxen.map(b => h('label', null, b.cb, h('span', null, `${b.t.nr}. ${b.t.titel}`)))));
  function alle(v) { return h('button', { type: 'button', class: 'btn sec', onclick: () => { boxen.forEach(b => { b.cb.checked = v; }); zeige(); } }, v ? 'Alle' : 'Keine'); }
  zeige();
  return { node, ids };
};
/* Vorauswahl: geübte Kapitel, sonst das empfohlene */
const vorwahlKapitel = () => { const g = THEMEN.filter(t => prog.themen[t.id]).map(t => t.id), e = empfohlen(); return g.length ? g : e ? [e.id] : []; };

function kartenPage(q) {
  document.title = 'Merkkarten – ' + TITEL;
  const k = q.get('k');
  const knopf = h('button', { type: 'button', class: 'btn', onclick: () => start() });
  const wahl = kapitelWahl(k && BY[k] ? [k] : vorwahlKapitel(), ids => { const n = Math.min(KARTEN_RUNDE, kartenVon(ids).filter(faellig).length); knopf.textContent = n ? `${n} Karten üben →` : 'Karten üben →'; });
  const hint = h('p', { class: 'hint', 'aria-live': 'polite' });
  const buehne = h('div');
  const start = () => {
    const karten = kartenVon(wahl.ids());
    if (!karten.length) { hint.textContent = 'Bitte wähle mindestens ein Kapitel.'; return; }
    const offen = shuffle(karten.filter(faellig)).slice(0, KARTEN_RUNDE);
    if (!offen.length) { hint.textContent = 'In dieser Auswahl ist heute nichts fällig. Gut gemacht! Morgen wieder.'; return; }
    hint.textContent = '';
    kartenRunde(buehne, offen);
    wahlBox.remove();
  };
  const wahlBox = h('div', { class: 'card' }, h('div', { class: 'btnrow' }, knopf), hint, wahl.node);
  const gesamt = kartenVon(THEMEN.filter(verfuegbar).map(t => t.id));
  const sitzt = gesamt.filter(c => (prog.karten[c.k] || {}).box >= 3).length;
  app.append(h('div', { class: 'titelblock' }, h('h1', null, '🗂 Merkkarten'),
    h('p', { class: 'lead' }, `Formeln, Regeln und Fachbegriffe. Überlege dir die Antwort, sieh dann nach. Was du weißt, kommt immer seltener, was du nicht weißt, bald wieder. ${sitzt} von ${gesamt.length} Karten sitzen schon.`)), wahlBox, buehne);
}

function kartenRunde(buehne, stapel) {
  const gesamt = stapel.length; let richtig = 0, gesehen = 0;
  const wieder = new Set();
  function zeige() {
    const c = stapel[0];
    if (!c) {
      buehne.replaceChildren(h('div', { class: 'card' }, begleiter(`Fertig! ${richtig} von ${gesamt} hast du beim ersten Mal gewusst.`, 'jubel'),
        h('div', { class: 'btnrow' }, h('a', { class: 'btn', href: '#/karten', onclick: () => setTimeout(route, 0) }, 'Neue Runde'), h('a', { class: 'btn sec', href: '#/' }, 'Lernpfad'))));
      return;
    }
    const antwort = h('div', { class: 'loesung' });
    const reihe = h('div', { class: 'btnrow' });
    const werten = gut => {
      const s = prog.karten[c.k] || { box: 0 };
      if (!wieder.has(c.k)) { if (gut) { s.box = Math.min(s.box + 1, INTERVALL.length - 1); richtig++; } else s.box = 0; s.faellig = heute() + INTERVALL[s.box]; prog.karten[c.k] = s; saveProg(); }
      stapel.shift(); if (!gut) { wieder.add(c.k); stapel.push(c); } else gesehen++;
      zeige();
    };
    reihe.append(h('button', { type: 'button', class: 'btn', onclick: () => {
      antwort.append(h('p', { class: 'gross', html: c.a }));
      reihe.replaceChildren(h('button', { type: 'button', class: 'btn', onclick: () => werten(true) }, '✓ Gewusst'), h('button', { type: 'button', class: 'btn sec', onclick: () => werten(false) }, '✗ Nochmal'));
    } }, 'Antwort zeigen'));
    buehne.replaceChildren(h('div', { class: 'card' }, h('p', { class: 'small' }, `${BY[c.id].titel} · noch ${stapel.length} ${stapel.length === 1 ? 'Karte' : 'Karten'}`), balken((gesamt - stapel.length) / gesamt, `${gesamt - stapel.length} von ${gesamt} Karten fertig`), h('p', { class: 'vok-frage', html: c.f }), antwort, reihe));
  }
  zeige();
}
