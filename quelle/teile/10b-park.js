/* TEIL 10b: ZUSATZPROJEKT „DEIN SKATEPARK“ (Seiten und Zeichnung). Gespeichert unter prog.park = { wahl, ok } in mat.v1. */
const parkStand = () => { const p = prog.park && prog.park.wahl ? prog.park : (prog.park = { wahl: {}, ok: {} }); p.ok = p.ok || {}; return p; };
const parkVar = (e, id) => e.varianten.find(v => v.id === id);
const parkWahl = () => { const w = {}; PARK.forEach(e => { const v = parkVar(e, parkStand().wahl[e.id]); if (v) w[e.id] = v; }); return w; };
const parkKey = e => [...e.braucht, e.id].map(id => e.id + ':' + parkStand().wahl[id]).join('|');
const parkBereit = e => e.braucht.every(id => parkFertig(PARK.find(x => x.id === id)));   /* erst rechnen, sonst verrät die nächste Etappe die Lösung */
const parkFertig = e => !!(parkStand().wahl[e.id] && parkBereit(e) && parkStand().ok[parkKey(e)]);
const parkSumme = () => { const w = parkWahl(); return PARK.filter(parkFertig).reduce((a, e) => a + e.kosten(w), 0); };
const parkBetrag = (e, w) => e.kosten(w) < 0 ? '+ ' + euro(-e.kosten(w)) : euro(e.kosten(w));

/* ---------- Zeichnung (schräg von oben); zeigt nur, was schon fertig geplant ist ---------- */
let parkBildNr = 0;
function parkBild() {
  const w = parkWahl(), da = id => parkFertig(PARK.find(e => e.id === id));
  const G = da('gelaende') ? w.gelaende : null;
  const B = G ? G.a * G.massstab / 100 : 24, T = G ? G.b * G.massstab / 100 : 16;
  const s = 330 / ((B + T) * .866), ox = 15 + T * .866 * s, oy = 44;
  const P = (x, y, z = 0) => [+(ox + (x - y) * .866 * s).toFixed(1), +(oy + (x + y) * .5 * s - z * s * 1.5).toFixed(1)];
  const poly_ = (pts, stil) => `<polygon points="${pts.map(p => P(...p).join(',')).join(' ')}" style="${stil}"/>`;
  const strich = (a, b, stil) => { const [x1, y1] = P(...a), [x2, y2] = P(...b); return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" style="${stil}"/>`; };
  const boden = [[0, 0], [B, 0], [B, T], [0, T]];
  let z = '';
  if (!G) z += poly_(boden, 'fill:none;stroke:#8b94a3;stroke-width:1.5;stroke-dasharray:6 5') + `<text x="180" y="${P(B / 2, T / 2)[1]}" text-anchor="middle" class="g-t">Hier entsteht dein Park</text>`;
  else {
    const farbe = da('belag') ? { asphalt: '#6b7280', beton: '#c4c9d1', feinbeton: '#dbe0e7' }[w.belag.id] : '#a7c98a';
    z += poly_([[B, 0], [B, T], [B, T, -.6], [B, 0, -.6]], 'fill:#7b6a55') + poly_([[0, T], [B, T], [B, T, -.6], [0, T, -.6]], 'fill:#94806a') + poly_(boden, `fill:${farbe};stroke:#4b5563;stroke-width:1`);
  }
  if (da('rampe')) {
    const { h: hh, b, breit } = w.rampe, x = 1, y = 1;
    z += poly_([[x, y + breit], [x, y + breit, hh], [x + b, y + breit]], 'fill:#8a5a2b') + poly_([[x, y, hh], [x + b, y], [x + b, y + breit], [x, y + breit, hh]], 'fill:#d9a066;stroke:#7c4a1e;stroke-width:1')
      + strich([x, y, hh], [x, y + breit, hh], 'stroke:#374151;stroke-width:3');
  }
  if (da('rail')) {
    const { d, ende, l } = w.rail, x = 9, y = 3, h0 = d / 10, h1 = ende / 10;
    [[x, h0], [x + l / 2, (h0 + h1) / 2], [x + l, h1]].forEach(([px, ph]) => { z += strich([px, y, 0], [px, y, ph], 'stroke:#374151;stroke-width:2'); });
    z += strich([x, y, h0], [x + l, y, h1], 'stroke:#0072AE;stroke-width:4;stroke-linecap:round');
  }
  if (da('bowl')) {
    const { r, t } = w.bowl, [cx, cy] = P(B - r - 1, T - r - 1), rx = +(r * s * 1.2247).toFixed(1), ry = +(r * s * .7071).toFixed(1), id = 'bowl' + (++parkBildNr);
    z += `<clipPath id="${id}"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/></clipPath><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" style="fill:#7c8696"/>`
      + `<ellipse cx="${cx}" cy="${+(cy + t * s * 1.1).toFixed(1)}" rx="${+(rx * .92).toFixed(1)}" ry="${+(ry * .92).toFixed(1)}" style="fill:#aeb6c2" clip-path="url(#${id})"/>`
      + `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" style="fill:none;stroke:#C2410C;stroke-width:2.5"/>`;
  }
  if (da('fest')) {
    const farben = ['#C2410C', '#0072AE', '#15803D', '#7C3AED', '#B45309'];
    [[[0, T, 2.4], [0, 0, 2.4]], [[0, 0, 2.4], [B, 0, 2.4]]].forEach(([a, b]) => {
      z += strich(a, b, 'stroke:#374151;stroke-width:1') + strich([a[0], a[1], 0], a, 'stroke:#374151;stroke-width:1.5') + strich([b[0], b[1], 0], b, 'stroke:#374151;stroke-width:1.5');
      for (let i = 1; i < 12; i++) { const [x, y] = P(a[0] + (b[0] - a[0]) * i / 12, a[1] + (b[1] - a[1]) * i / 12, 2.4); z += `<path d="M${x - 4} ${y}h8l-4 8z" style="fill:${farben[i % 5]}"/>`; }
    });
    const gaeste = w.fest.id === 'karten' ? 5 : 8;
    for (let i = 0; i < gaeste; i++) {
      const [x, y] = P(2 + (i % 4) * 1.8 + (i > 3 ? .9 : 0), T - 3.2 + (i > 3 ? 1.8 : 0));
      z += `<path d="M${x} ${y}v-9M${x} ${y - 7}l-4 3M${x} ${y - 7}l4 -4" style="stroke:${farben[i % 5]};stroke-width:2.2;fill:none;stroke-linecap:round"/><circle cx="${x}" cy="${y - 12}" r="3" style="fill:#374151"/>`;
    }
  }
  const hoehe = Math.ceil(P(B, T, -.6)[1] + 8);
  const teile = PARK.filter(parkFertig).map(e => e.titel);
  return h('div', { class: 'park-bild', html: svg(360, hoehe, z, 'Dein Skatepark. Fertig geplant: ' + (teile.join(', ') || 'noch nichts')) });
}

/* ---------- Budget ---------- */
function parkBudget() {
  const sum = parkSumme(), rest = PARK_BUDGET - sum, text = rest >= 0 ? `${euro(rest)} übrig` : `${euro(-rest)} über dem Budget`;
  return h('div', { class: 'park-budget' + (rest < 0 ? ' drueber' : '') },
    h('p', null, h('strong', null, 'Budget ' + euro(PARK_BUDGET)), h('span', null, `${sum < 0 ? 'Einnahmen ' + euro(-sum) : 'verplant ' + euro(sum)} · ${text}`)),
    balken(Math.max(0, sum) / PARK_BUDGET, `Vom Budget verplant: ${euro(sum)}`));
}
/* Bei Überschreitung: Welche andere Wahl würde wie viel sparen? (Rechnen muss man sie dann selbst.) */
function parkSpartipps() {
  const w = parkWahl(), jetzt = PARK.filter(parkFertig), tipps = [];
  jetzt.forEach(e => e.varianten.forEach(v => {
    if (v.id === w[e.id].id) return;
    const neu = { ...w, [e.id]: v };
    const spart = jetzt.reduce((a, x) => a + x.kosten(w) - x.kosten(neu), 0);
    if (spart > 0) tipps.push({ e, v, spart });
  }));
  const beste = PARK.map(e => tipps.filter(t => t.e === e).sort((a, b) => b.spart - a.spart)[0]).filter(Boolean).sort((a, b) => b.spart - a.spart).slice(0, 3);
  return h('div', { class: 'card park-tipp' }, h('p', null, h('strong', null, `Dein Plan ist um ${euro(parkSumme() - PARK_BUDGET)} zu teuer. `), 'Das passiert bei echten Projekten auch. Ändere eine oder mehrere Entscheidungen, zum Beispiel:'),
    h('ul', null, beste.map(t => h('li', null, h('a', { href: '#/skatepark/' + t.e.id }, `${t.e.titel}: ${t.v.name}`), ` spart ${t.spart < 1000 ? 'ein paar hundert Euro' : 'rund ' + euro(Math.round(t.spart / 1000) * 1000)}`))));
}

/* ---------- Seiten ---------- */
function parkPage(id) {
  const e = PARK.find(x => x.id === id);
  if (e) return parkEtappe(e);
  document.title = 'Dein Skatepark';
  const w = parkWahl(), fertig = PARK.filter(parkFertig).length, alles = fertig === PARK.length, drueber = parkSumme() > PARK_BUDGET;
  const offen = PARK.find(x => !parkFertig(x));
  const zustand = (x, i) => parkFertig(x) ? ['fertig', `✓ ${w[x.id].name} · ${parkBetrag(x, w)}`]
    : !parkBereit(x) ? ['zu', 'Zuerst das Gelände fertig planen'] : w[x.id] && Object.keys(parkStand().ok).some(k => k.split('|').pop().startsWith(x.id + ':')) ? ['neu', '↻ Geändert: neu rechnen'] : ['offen', x.thema];
  app.append(h('div', { class: 'park' },
    h('div', { class: 'noprint' },
      h('p', { class: 'crumb' }, h('a', { href: '#/' }, '← Lernpfad')),
      h('p', { class: 'eyebrow' }, 'Zusatzprojekt · freiwillig · ohne Noten und ohne Zeitdruck'),
      h('h1', null, '🛹 Dein Skatepark'),
      h('p', { class: 'lead' }, 'Die Gemeinde gibt dir ' + euro(PARK_BUDGET) + '. Du entscheidest, was gebaut wird, und rechnest nach, ob es sich ausgeht. Alle Preise sind erfunden.'),
      parkBild(), parkBudget(), drueber ? parkSpartipps() : null,
      h('ol', { class: 'park-wege' }, PARK.map((x, i) => {
        const [art, text] = zustand(x, i);
        return h('li', { class: art }, h('a', { href: '#/skatepark/' + x.id }, h('strong', null, `${x.icon} ${i + 1}. ${x.titel}`), h('span', null, text)));
      })),
      offen ? h('p', null, h('a', { class: 'btn', href: '#/skatepark/' + (parkBereit(offen) ? offen.id : 'gelaende') }, fertig ? `Weiter: ${offen.titel} →` : 'Los geht’s: Gelände wählen →')) : null),
    alles ? parkPlan() : h('p', { class: 'small noprint' }, `${fertig} von ${PARK.length} Etappen geplant. Sind alle fertig, bekommst du deinen Bauplan zum Ausdrucken.`)));
}
function parkPlan() {
  const w = parkWahl(), sum = parkSumme(), rest = PARK_BUDGET - sum;
  return h('section', { class: 'card park-plan' },
    h('h2', null, rest >= 0 ? 'Dein Bauplan steht!' : 'Dein Bauplan (noch über dem Budget)'),
    parkBild(),
    h('div', { class: 'tablewrap' }, h('table', { class: 'reg' },
      h('tr', null, h('th', null, 'Etappe'), h('th', null, 'Entscheidung'), h('th', null, 'Kosten')),
      PARK.map(e => h('tr', null, h('th', null, e.titel), h('td', null, h('strong', null, w[e.id].name), h('br'), e.fakt(w)), h('td', null, parkBetrag(e, w)))),
      h('tr', null, h('th', null, 'Summe'), h('td', null, 'Gewinn vom Fest schon abgezogen'), h('td', null, h('strong', null, euro(sum)))),
      h('tr', null, h('th', null, rest >= 0 ? 'Übrig' : 'Fehlt'), h('td', null, 'Budget ' + euro(PARK_BUDGET)), h('td', null, euro(Math.abs(rest)))))),
    h('p', { class: 'small' }, 'Selbst geplant und nachgerechnet. Alle Preise sind erfunden.'),
    h('div', { class: 'btnrow' }, h('button', { type: 'button', class: 'btn', onclick: () => window.print() }, '🖨 Plan drucken'),
      h('button', { type: 'button', class: 'btn sec', onclick: () => { if (confirm('Deinen Skatepark-Plan löschen und neu beginnen? Der Lernpfad bleibt erhalten.')) { delete prog.park; saveProg(); route(); } } }, 'Neu planen')));
}
function parkEtappe(e) {
  document.title = 'Skatepark: ' + e.titel;
  const nr = PARK.indexOf(e) + 1, stand = parkStand();
  const kopf = h('p', { class: 'crumb' }, h('a', { href: '#/skatepark' }, '← Dein Skatepark'));
  if (!parkBereit(e)) { app.append(kopf, h('div', { class: 'card' }, h('p', null, 'Dafür muss zuerst das Gelände fertig geplant sein (Fläche ausgerechnet).'), h('a', { class: 'btn', href: '#/skatepark/gelaende' }, 'Zum Gelände'))); return; }
  const w = parkWahl(), v = w[e.id];
  const naechste = PARK.find(x => x !== e && !parkFertig(x) && parkBereit(x));
  const rechnen = () => {
    const tasks = e.aufgaben(parkWahl()).map(ex => ({ tid: 'park', ex })), key = parkKey(e);
    app.replaceChildren();
    runner(tasks, () => {
      parkStand().ok[key] = true; saveProg(); route();
      if (PARK.every(parkFertig) && parkSumme() <= PARK_BUDGET) konfetti();
    }, h('p', { class: 'crumb' }, h('a', { href: '#/skatepark' }, '← Dein Skatepark'), ` · ${e.titel}: ${parkVar(e, stand.wahl[e.id]).name}`));
  };
  const waehle = x => { stand.wahl[e.id] = x.id; saveProg(); route(); };
  app.append(h('div', { class: 'park' }, kopf,
    h('p', { class: 'eyebrow' }, `Etappe ${nr} von ${PARK.length} · ${e.thema}`),
    h('h1', null, `${e.icon} ${e.titel}`),
    parkBild(), parkBudget(),
    h('h2', null, e.frage),
    h('div', { class: 'park-wahl', role: 'radiogroup', 'aria-label': e.frage }, e.varianten.map(x => h('button', { type: 'button', role: 'radio', 'aria-checked': String(v === x), class: 'opt', onclick: () => waehle(x) },
      h('strong', null, (v === x ? '● ' : '○ ') + x.name), h('span', null, x.info)))),
    !v ? h('p', { class: 'small' }, 'Tippe eine Möglichkeit an. Du kannst sie später jederzeit ändern.')
      : parkFertig(e) ? h('div', { class: 'card park-fertig' },
        h('p', null, h('strong', null, `✓ ${v.name}: ${parkBetrag(e, w)}`)), h('p', null, e.fakt(w)),
        h('div', { class: 'btnrow' }, h('a', { class: 'btn', href: '#/skatepark' + (naechste ? '/' + naechste.id : '') }, naechste ? `Weiter: ${naechste.titel} →` : 'Zum Bauplan →'),
          h('button', { type: 'button', class: 'btn sec', onclick: rechnen }, 'Noch einmal rechnen')))
        : h('p', null, h('button', { type: 'button', class: 'btn', onclick: rechnen }, `Jetzt rechnen: ${v.name} →`))));
}
