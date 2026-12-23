/* TEIL 10: ELTERN-MODUS (abfragen ohne eigene Mathekenntnisse) */
function elternPage() {
  document.title = 'Eltern-Modus – ' + TITEL;
  const wahl = kapitelWahl(vorwahlKapitel());
  const schwer = h('input', { type: 'checkbox' });
  const hint = h('p', { class: 'hint', 'aria-live': 'polite' });
  app.append(h('div', { class: 'titelblock' }, h('h1', null, '👨‍👩‍👦 Eltern-Modus'),
      h('p', { class: 'lead' }, 'Sie müssen nicht rechnen können, um zu helfen: Die Seite zeigt Ihnen die Frage und die Lösung.')),
    h('div', { class: 'card' }, h('h2', null, 'So geht’s'), h('ol', null,
      h('li', null, 'Lesen Sie die Frage vor (Formeln darf Ihr Kind auch selbst ansehen).'),
      h('li', null, 'Ihr Kind antwortet laut oder schreibt auf.'),
      h('li', null, 'Zeigen Sie die Lösung und tippen Sie „Gewusst“ oder „Nochmal“.')),
      h('p', null, 'Zum gemeinsamen Rechnen eignet sich der ', h('a', { href: '#/rechnen' }, 'Rechentrainer'), ': Er zeigt jeden Lösungsweg Schritt für Schritt. Fragen Sie nach jedem Schritt „Warum darf man das?“, das hilft mehr als jede Erklärung.')),
    h('div', { class: 'card' }, h('h2', null, 'Kapitel wählen'), wahl.node,
      h('div', { class: 'checks' }, h('label', null, schwer, h('span', null, 'Nur Karten, die zuletzt nicht gewusst wurden'))), hint,
      h('div', { class: 'btnrow' }, h('button', { type: 'button', class: 'btn', onclick: () => {
        const ids = wahl.ids(); if (!ids.length) { hint.textContent = 'Bitte mindestens ein Kapitel wählen.'; return; }
        location.hash = '#/eltern/abfrage?k=' + ids.join(',') + (schwer.checked ? '&s=1' : '');
      } }, 'Abfrage starten'))));
}

function elternAbfrage(q) {
  document.title = 'Abfragen – ' + TITEL;
  const ids = (q.get('k') || '').split(',').filter(id => BY[id] && verfuegbar(BY[id]));
  if (!ids.length) return elternPage();
  prog.eltern.schwer = prog.eltern.schwer || {};
  let stapel = shuffle(kartenVon(ids).filter(c => !q.get('s') || prog.eltern.schwer[c.k]));
  const gesamt = stapel.length, buehne = h('div');
  let gewusst = 0;
  app.append(h('p', { class: 'crumb' }, h('a', { href: '#/eltern' }, '← Eltern-Modus')), h('h1', null, 'Abfragen'), ...ids.map(id => h('p', { class: 'small' }, h('strong', null, BY[id].titel + ': '), h('span', { html: BY[id].eltern }))), buehne);
  function zeige() {
    const c = stapel[0];
    if (!c) { buehne.replaceChildren(h('div', { class: 'card' }, h('p', null, gesamt ? `Fertig. ${gewusst} Karten gewusst.` : 'In dieser Auswahl gibt es keine schwierigen Karten.'), h('div', { class: 'btnrow' }, h('a', { class: 'btn', href: '#/eltern' }, 'Neue Abfrage')))); return; }
    const loes = h('div', { class: 'loesung' }), reihe = h('div', { class: 'btnrow' });
    reihe.append(h('button', { type: 'button', class: 'btn', onclick: () => {
      loes.append(h('p', { class: 'gross', html: c.a }));
      reihe.replaceChildren(
        h('button', { type: 'button', class: 'btn', onclick: () => { gewusst++; delete prog.eltern.schwer[c.k]; saveProg(); stapel.shift(); zeige(); } }, '✓ Gewusst'),
        h('button', { type: 'button', class: 'btn sec', onclick: () => { prog.eltern.schwer[c.k] = 1; saveProg(); stapel.push(stapel.shift()); zeige(); } }, '✗ Nochmal'));
    } }, 'Lösung zeigen'));
    buehne.replaceChildren(h('div', { class: 'card' }, h('p', { class: 'small' }, `Noch ${stapel.length} ${stapel.length === 1 ? 'Karte' : 'Karten'}`), h('p', { class: 'vok-frage', html: c.f }), loes, reihe));
  }
  zeige();
}
