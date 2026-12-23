/* TEIL 9: RECHENTRAINER mit immer neuen Zahlen */
function rechnenPage() {
  document.title = 'Rechentrainer – ' + TITEL;
  const liste = THEMEN.filter(t => verfuegbar(t) && t.gen && t.gen.length);
  app.append(h('div', { class: 'titelblock' }, h('h1', null, '🎲 Rechentrainer'),
      h('p', { class: 'lead' }, 'Jede Aufgabe wird neu erzeugt, du kannst also so lange üben, wie du willst. Wenn du hängst, lass dir den Lösungsweg Schritt für Schritt zeigen.')),
    h('div', { class: 'btnrow' }, h('a', { class: 'btn', href: '#/rechnen/alle' }, 'Alles gemischt (Wiederholung für Schularbeiten)')),
    h('div', { class: 'kacheln' }, liste.map(t => {
      const s = prog.rechnen[t.id];
      return h('a', { class: 'kachel', href: '#/rechnen/' + t.id }, h('strong', null, `${t.nr}. ${t.titel}`), h('span', null, t.gen.map(g => g.titel).join(' · ')), s ? h('span', { class: 'small' }, `Bisher ${s.ok} von ${s.n} richtig`) : null);
    })));
}

function rechnenUeben(id) {
  const liste = id === 'alle' ? THEMEN.filter(t => verfuegbar(t) && t.gen) : [BY[id]].filter(t => t && verfuegbar(t) && t.gen);
  if (!liste.length) return rechnenPage();
  document.title = 'Rechentrainer – ' + TITEL;
  const gens = liste.flatMap(t => t.gen.map(g => ({ ...g, tid: t.id })));
  let art = 'alle', n = 0, ok = 0, letzte = null;
  const stand = h('p', { class: 'small', 'aria-live': 'polite' });
  const box = h('div', { class: 'runner' });
  const wahl = h('select', { 'aria-label': 'Aufgabenart', onchange: e => { art = e.target.value; neu(); } }, h('option', { value: 'alle' }, 'alle Aufgabenarten'),
    id === 'alle' ? null : gens.map((g, i) => h('option', { value: i }, g.titel)));
  app.append(h('p', { class: 'crumb' }, h('a', { href: '#/rechnen' }, '← Rechentrainer')), h('h1', null, id === 'alle' ? 'Alles gemischt' : BY[id].titel),
    h('div', { class: 'field' }, id === 'alle' ? null : wahl), stand, box);
  function neu() {
    let g = art === 'alle' ? zpick(gens) : gens[+art];
    if (art === 'alle' && gens.length > 1) while (g === letzte) g = zpick(gens);
    letzte = g;
    const ex = g.make(), cur = buildEx(ex, { ohneTipp: true });
    let shown = false;
    const hint = h('p', { class: 'hint', 'aria-live': 'polite' });
    const tipp = ex.s && ex.s.length ? schrittweg(ex.s.slice(0, -1), false, '💡 Tipp: erster Schritt') : null;
    const btn = h('button', { type: 'button', class: 'btn', onclick: () => {
      if (shown) return neu();
      if (!cur.answered()) { hint.textContent = cur.zuerst; return; }
      hint.textContent = ''; if (cur.nachfrage(() => btn.click())) return;
      shown = true; if (tipp) tipp.remove(); cur.reveal();
      const gut = cur.gut(), st = prog.rechnen[g.tid] || { ok: 0, n: 0 };
      n++; st.n++; if (gut) { ok++; st.ok++; }
      prog.rechnen[g.tid] = st; const ziel = zaehle(gut); saveProg();
      if (ziel) konfetti();
      stand.textContent = `Gelöst: ${ok} von ${n}` + (ziel ? ' · Tagesziel geschafft! 🎉' : gut && ok % 5 === 0 ? ` · Schon ${ok} richtige, weiter so!` : heuteGeloest() < TAGESZIEL ? ` · Heute ${heuteGeloest()} von ${TAGESZIEL} Aufgaben` : '');
      btn.textContent = 'Nächste Aufgabe →';
      btn.focus({ preventScroll: true });
    } }, 'Prüfen');
    box.replaceChildren(...[h('p', { class: 'small' }, id === 'alle' ? `${BY[g.tid].titel} · ${g.titel}` : g.titel), cur.node, tipp, aktion(hint, btn)].filter(Boolean));
    enterPrueft(cur.node, btn); fokusFeld(cur.node);
    if (box.getBoundingClientRect().top < 0) box.scrollIntoView({ block: 'start' });
  }
  neu();
}
