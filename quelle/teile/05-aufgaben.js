/* TEIL 5: AUFGABEN-ENGINE. Jede Aufgabe ergibt 0 bis 1 Punkte; „gleichwertig, aber noch nicht in der verlangten Form“ zählt halb. */
const FAST_PUNKTE = .5, ZWEITER_VERSUCH = .5;
const hashStr = s => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
const pct = x => Math.round(x * 100);
const round2 = x => fz(x, 2);
const loesungText = x => x.zeig || (fz(x.loes, x.r !== undefined ? x.r : 4) + (x.e ? ' ' + x.e : ''));
const termAnzeige = s => s.replace(/\^2/g, '²').replace(/\^3/g, '³').replace(/\*/g, '·').replace(/-/g, '−');

function exAuswahl(ex, box) {
  let sel = -1, locked = false;
  const order = ex.fix ? ex.opt.map((_, i) => i) : shuffle(ex.opt.map((_, i) => i));
  const btns = order.map(i => {
    const b = h('button', { type: 'button', class: 'opt', role: 'radio', 'aria-checked': 'false', onclick: () => {
      if (locked) return;
      sel = i;
      btns.forEach(x => { x.b.classList.toggle('sel', x.i === i); x.b.setAttribute('aria-checked', String(x.i === i)); });
    }, html: ex.opt[i] });
    return { b, i };
  });
  box.append(h('div', { class: 'opts', role: 'radiogroup' }, btns.map(x => x.b)));
  return {
    answered: () => sel >= 0,
    score: () => sel === ex.ok ? 1 : 0,
    lock: () => { locked = true; },
    reveal: () => { btns.forEach(x => { if (x.i === ex.ok) x.b.classList.add('ok'); else if (x.i === sel) x.b.classList.add('bad'); }); return ''; }
  };
}

/* Zahl, Term oder mehrere Felder */
function exEingabe(ex, box) {
  const term = ex.t === 'term';
  let extra = [];
  if (term) {
    const v = parseAusdruck(ex.loes), roh = String(ex.loes) + String(ex.zeig || '');
    extra = [...(v ? v.vars : ['x'])];
    if (/π|pi/.test(roh)) extra.push('π');
    if (/\^\(?[4-9]|[⁴-⁹]/.test(roh)) extra.push('^');
  }
  const felder = ex.t === 'felder' ? ex.felder : [['', ex.loes]];
  const teile = felder.map(([name, loes, opt]) => {
    const o = ex.t === 'felder' ? { r: ex.r, ...opt } : ex;
    const inp = eingabeFeld({ label: name || 'Antwort', size: term ? 18 : 9 });
    box.append(h('div', { class: 'feld' }, name ? h('span', { class: 'fname', html: name }) : null, inp, o.e ? h('span', { class: 'einheit' }, o.e) : null));
    return { inp, loes, o };
  });
  const prozentAntwort = teile.some(x => x.o.w || x.o.e === '%');
  if (!term && (prozentAntwort || /%|[Pp]rozent|Rabatt|Steuer|Zins/.test(ex.frage))) extra.push('%');
  const pad = rechentastatur(teile.map(x => x.inp), extra, !term, prozentAntwort);
  box.append(pad);
  const bewerte = x => term ? pruefeTerm(x.inp.value, x.loes, ex.form) : pruefeZahl(x.inp.value, x.loes, x.o);
  const punkte = { richtig: 1, fast: FAST_PUNKTE, falsch: 0 };
  const stimmt = x => bewerte(x).stufe === 'richtig';
  const alles = () => teile.every(stimmt);
  const score = () => teile.reduce((a, x) => a + punkte[bewerte(x).stufe] * (x.nochmal && stimmt(x) ? ZWEITER_VERSUCH : 1), 0) / teile.length;
  /* Erster Fehler: Hinweis und zweiter Versuch im selben Feld, ohne die Lösung zu verraten.
     Unfertiger Term: Die erste Eingabe bleibt stehen, umgeformt wird in einem eigenen, leeren Feld;
     dort wird so lange weiter gefragt, bis es stimmt oder die Lösung gewünscht wird. */
  let zweiter = false, aufgegeben = false, vorher = null, hinweisVor = '';
  return {
    pad,
    answered: () => aufgegeben || teile.every(x => x.inp.value.trim() !== ''),
    nachfrage: weiter => {
      if (aufgegeben || alles()) return null;
      const aufgeben = () => { aufgegeben = !alles(); weiter(); };
      const t = teile[0], r = bewerte(t);
      if (zweiter) return { text: r.unlesbar ? r.hinweis : r.stufe === 'fast' ? 'Noch nicht fertig. ' + r.frage : 'Das stimmt noch nicht. Rechne den 2. Schritt noch einmal nach.', aufgeben };
      if (term && r.stufe === 'fast') {
        zweiter = true;
        const erster = t.inp;
        erster.disabled = true; erster.classList.remove('bad'); erster.classList.add('part');
        erster.parentNode.prepend(h('span', { class: 'fname' }, '1. Schritt:'));
        t.inp = eingabeFeld({ label: '2. Schritt', size: 18 });
        box.insertBefore(h('div', { class: 'feld' }, h('span', { class: 'fname' }, '2. Schritt:'), t.inp), pad);
        pad.ziel(t.inp);
        t.inp.addEventListener('keydown', ev => { if (ev.key === 'Enter') { ev.preventDefault(); weiter(); } });
        t.inp.focus({ preventScroll: true });
        return { text: r.frage + ' Rechne den 2. Schritt selbst und tippe auf „Prüfen“.', aufgeben };
      }
      const falsch = teile.filter(x => !stimmt(x)), titel = '🔎 Noch nicht richtig. ';
      const unlesbar = falsch.map(bewerte).find(b => b.unlesbar);
      if (unlesbar) return { titel: '✏️ ', text: unlesbar.hinweis, aufgeben };       /* zählt nicht als Versuch */
      const stand = teile.map(x => x.inp.value.trim()).join('|');
      if (vorher !== null) return stand === vorher ? { titel, text: 'Ändere deine Antwort und tippe dann auf „Prüfen“. ' + hinweisVor, aufgeben, tipp: true } : null;
      vorher = stand;
      teile.forEach(x => {
        if (stimmt(x)) { x.inp.disabled = true; x.inp.classList.add('ok'); return; }
        x.nochmal = true; x.inp.classList.add('bad');
        x.inp.addEventListener('input', () => x.inp.classList.remove('bad'), { once: true });
      });
      pad.ziel(falsch[0].inp); falsch[0].inp.focus({ preventScroll: true });
      hinweisVor = [...new Set(falsch.map(x => bewerte(x).hinweis).filter(Boolean))].join(' ');
      return { titel, text: (falsch.length < teile.length ? 'Was grün ist, stimmt schon. ' : '') + (hinweisVor || 'Lies die Angabe noch einmal genau und rechne nach.') + ' Du hast noch einen Versuch.', aufgeben, tipp: true };
    },
    score: () => aufgegeben && zweiter ? FAST_PUNKTE : score(),
    gut: () => !aufgegeben && alles(),
    titel: () => aufgegeben ? 'Lösung angezeigt. ' : alles() && score() < 1 ? '✓ Im zweiten Versuch richtig! ' : '',
    lock: () => { teile.forEach(x => { x.inp.disabled = true; }); pad.sperren(); },
    reveal: () => {
      const hinweise = [];
      if (aufgegeben && zweiter) { const f = teile[0].inp; if (f.value.trim()) f.classList.add('bad'); return 'Richtig wäre: ' + termAnzeige(ex.zeig || ex.loes) + '. Dein 1. Schritt hat gestimmt, dafür gibt es die halbe Wertung. '; }
      teile.forEach(x => {
        const r = bewerte(x);
        x.inp.classList.remove('bad', 'ok', 'part');
        x.inp.classList.add(r.stufe === 'richtig' ? 'ok' : r.stufe === 'fast' ? 'part' : 'bad');
        if (r.hinweis && !aufgegeben && !hinweise.includes(r.hinweis)) hinweise.push(r.hinweis);
      });
      const soll = alles() ? '' : 'Richtig wäre: ' + (ex.t === 'felder' ? felder.map(([n, l, o]) => `${n} ${loesungText({ r: ex.r, ...o, loes: l })}`).join('  und  ') : term ? termAnzeige(ex.zeig || ex.loes) : loesungText(ex)) + '. ';
      return [...hinweise, soll].join(' ') + (hinweise.length || soll ? ' ' : '');
    }
  };
}

function exZuordnen(ex, box) {
  let locked = false;
  const rows = ex.items.map(([text, k]) => {
    const r = { k, w: -1 };
    r.btns = ex.kat.map((c, i) => h('button', { type: 'button', class: 'kat', role: 'radio', 'aria-checked': 'false', onclick: () => {
      if (locked) return;
      r.w = i; r.btns.forEach((b, j) => b.setAttribute('aria-checked', String(j === i)));
    } }, c));
    r.row = h('div', { class: 'zrow' }, h('span', { class: 'ztext', html: text }), h('div', { class: 'kats', role: 'radiogroup', 'aria-label': text.replace(/<[^>]+>/g, ' ') }, r.btns));
    return r;
  });
  shuffle(rows).forEach(r => box.append(r.row));
  const right = r => r.w === r.k;
  return {
    answered: () => rows.every(r => r.w >= 0),
    score: () => rows.filter(right).length / rows.length,
    lock: () => { locked = true; },
    reveal: () => { rows.forEach(r => { const ok = right(r); r.row.classList.add(ok ? 'ok' : 'bad'); if (!ok) r.row.append(h('span', { class: 'zl' }, '→ ' + ex.kat[r.k])); }); return ''; }
  };
}

function exAnklicken(ex, box) {
  let locked = false;
  const toks = shuffle(ex.items).map(([x, ok]) => {
    const t = { on: false, ok: !!ok };
    t.b = h('button', { type: 'button', class: 'tok', 'aria-pressed': 'false', html: x, onclick: () => {
      if (locked) return;
      t.on = !t.on; t.b.classList.toggle('sel', t.on); t.b.setAttribute('aria-pressed', String(t.on));
    } });
    return t;
  });
  box.append(h('div', { class: 'toks' }, toks.map(t => t.b)));
  return {
    answered: () => toks.some(t => t.on),
    score: () => {
      const nOk = toks.filter(t => t.ok).length;
      const right = toks.filter(t => t.on && t.ok).length, wrong = toks.filter(t => t.on && !t.ok).length;
      return Math.max(0, (right - wrong) / nOk);
    },
    lock: () => { locked = true; },
    reveal: () => { toks.forEach(t => { t.b.classList.remove('sel'); if (t.on && t.ok) t.b.classList.add('ok'); else if (t.on) t.b.classList.add('bad'); else if (t.ok) t.b.classList.add('miss'); }); return ''; }
  };
}

function exSortieren(ex, box) {
  const n = ex.items.length;
  let ans = [], locked = false;
  const order = shuffle(ex.items.map((_, i) => i));
  if (n > 1 && order.every((v, i) => v === i)) order.push(order.shift());
  const pool = h('div', { class: 'sort-pool' });
  const out = h('ol', { class: 'sort-out' });
  function draw() {
    pool.replaceChildren(...order.filter(i => !ans.includes(i)).map(i =>
      h('button', { type: 'button', class: 'tok block', html: ex.items[i], onclick: () => { if (!locked) { ans.push(i); draw(); } } })));
    out.replaceChildren(...ans.map((i, p) => h('li', null, h('button', { type: 'button', class: 'tok sel block', html: ex.items[i], onclick: () => { if (!locked) { ans.splice(p, 1); draw(); } } }))));
  }
  draw();
  box.append(h('p', { class: 'small' }, 'Tippe die Schritte in der richtigen Reihenfolge an. Zum Zurücknehmen tippe den Schritt in der Liste an.'), pool, out);
  return {
    answered: () => ans.length === n,
    score: () => ans.filter((v, p) => v === p).length / n,
    lock: () => { locked = true; },
    reveal: () => {
      [...out.children].forEach((li, p) => li.firstChild.classList.add(ans[p] === p ? 'ok' : 'bad'));
      return ans.every((v, p) => v === p) ? '' : h('span', null, 'So ist es richtig:', h('ol', null, ex.items.map(s => h('li', { html: s }))));
    }
  };
}

/* Begründen und Konstruieren: eigene Antwort, Musterlösung, Selbsteinschätzung */
function exOffen(ex, box) {
  let note = null;
  const ta = h('textarea', { rows: 4, 'aria-label': 'Deine Antwort (freiwillig; du kannst auch ins Heft schreiben oder zeichnen)', placeholder: 'Schreib hier mit den Tasten oder ins Heft …' });
  const platz = h('div');
  const pad = schreibtastatur(ta, { vars: ex.vars });
  box.append(ta, pad, platz);
  return {
    answered: () => true,
    score: () => note ?? 0,
    lock: () => { ta.readOnly = true; pad.sperren(); },
    bewerte: w => { note = w; },
    reveal: () => {
      platz.append(h('div', { class: 'muster' }, h('h3', null, 'Musterlösung'), h('div', { html: ex.muster }),
        ex.punkte ? h('div', null, h('p', null, h('strong', null, 'Das sollte bei dir vorkommen:')), h('ul', { html: ex.punkte.map(p => `<li>${p}</li>`).join('') })) : null));
      return null;
    }
  };
}

/* Lösungsweg Schritt für Schritt */
function schrittweg(schritte, sofort, start) {
  const ol = h('ol', { class: 'weg' });
  let n = 0;
  const knopf = h('button', { type: 'button', class: 'btn sec', onclick: () => zeige() }, start || 'Lösungsweg Schritt für Schritt');
  function zeige() {
    if (n >= schritte.length) return;
    ol.append(h('li', { html: schritte[n++] }));
    knopf.textContent = 'Nächster Schritt';
    if (n >= schritte.length) knopf.remove();
  }
  const d = h('div', { class: 'wegbox' }, ol, knopf);
  if (sofort) zeige();
  return d;
}

/* Koordinatensystem zum Antippen: Punkte rasten am Gitter ein, zwei Punkte ergeben eine Gerade */
function exGraph(ex, box) {
  const [von, bis] = ex.bereich || [-6, 6], W = 360, R = 16, e = (W - 2 * R) / (bis - von);
  const X = x => +(R + (x - von) * e).toFixed(1), Y = y => +(W - R - (y - von) * e).toFixed(1);
  const teile = ex.teile.map((t, i) => ({ ...t, i, n: t.p ? 1 : 2, pts: [], fest: false, nochmal: false, marke: '' }));
  const titelVon = t => (t.p ? 'Punkt ' : 'Gerade ') + t.name;
  let raster = '';
  for (let v = von; v <= bis; v++) {
    raster += sL(X(v), Y(von), X(v), Y(bis), 'g-g') + sL(X(von), Y(v), X(bis), Y(v), 'g-g');
    if (v && v > von && v < bis) raster += sT(X(v), Y(0) + 13, fz(v), 'middle', 'g-k') + sT(X(0) - 4, Y(v) + 3.5, fz(v), 'end', 'g-k');
  }
  raster += sL(X(von) - 8, Y(0), X(bis) + 10, Y(0), 'g-a') + sL(X(0), Y(von) + 8, X(0), Y(bis) - 10, 'g-a') + sT(X(bis) + 8, Y(0) - 7, 'x') + sT(X(0) + 9, Y(bis) - 4, 'y');
  const wrap = h('div', { class: 'graph', html: svg(W, W, raster + '<g></g>', 'Koordinatensystem: tippe, um Punkte zu setzen') });
  const bild = wrap.firstChild, eigen = bild.querySelector('g');
  /* Gerade durch zwei Punkte, auf das Quadrat zugeschnitten */
  const linie = (a, b, cls) => {
    if (a[0] === b[0]) return sL(X(a[0]), Y(von), X(a[0]), Y(bis), cls);
    const k = (b[1] - a[1]) / (b[0] - a[0]), d = a[1] - k * a[0];
    const xs = [von, bis, ...(k ? [(von - d) / k, (bis - d) / k] : [])].filter(x => x >= von - 1e-9 && x <= bis + 1e-9 && k * x + d >= von - 1e-9 && k * x + d <= bis + 1e-9);
    const l = Math.min(...xs), r = Math.max(...xs);
    return sL(X(l), Y(k * l + d), X(r), Y(k * r + d), cls);
  };
  const punkt = ([x, y], cls, name) => `<circle cx="${X(x)}" cy="${Y(y)}" r="6" class="${cls}"/>` + (name ? sT(X(x) + 9, Y(y) - 8, name, 'start', 'g-t gn ' + cls) : '');

  let aktiv = 0, zeigeLoesung = false, gesperrt = false;
  const verlauf = [], status = h('p', { class: 'graph-status', role: 'status' });
  const wahl = teile.length > 1 ? teile.map(t => h('button', { type: 'button', class: 'sz', onclick: () => { aktiv = t.i; male(); } })) : [];
  function male() {
    let s = '';
    teile.forEach(t => {
      const cls = 'gt' + (t.marke || t.i % 3);
      if (!t.p && t.pts.length === 2) s += linie(t.pts[0], t.pts[1], 'gl ' + cls);
      t.pts.forEach(p => { s += punkt(p, cls, t.p ? t.name : ''); });
    });
    if (zeigeLoesung) teile.filter(t => !graphTrifft(t, t.pts)).forEach(t => {
      if (t.p) s += punkt(t.p, 'gt-loes', t.name);
      else { const g = graphGitter(t, von, bis); s += linie(g[0], g[g.length - 1], 'gl gt-loes'); }
    });
    eigen.innerHTML = s;
    const t = teile[aktiv], da = t.pts.map(([x, y]) => `(${fz(x)} | ${fz(y)})`).join(' und ');
    status.textContent = gesperrt ? '' : `${titelVon(t)}: ${t.pts.length >= t.n ? 'gesetzt ' + da : t.p ? 'Tippe den Punkt an.' : t.pts.length ? `${da} gesetzt, noch ein Punkt.` : 'Tippe zwei Punkte an.'}`;
    wahl.forEach((b, i) => { b.textContent = titelVon(teile[i]) + (teile[i].marke === '-ok' ? ' ✓' : teile[i].marke === '-bad' ? ' ✗' : '');   /* Haken erst nach dem Prüfen */ b.className = 'sz gw' + (i % 3); b.setAttribute('aria-pressed', String(i === aktiv && !gesperrt)); });
  }
  const merke = () => verlauf.push({ aktiv, pts: teile.map(t => t.pts.slice()) });
  const weiterZu = () => { const n = teile.find(t => !t.fest && t.pts.length < t.n); if (n) aktiv = n.i; };
  bild.addEventListener('click', ev => {
    if (gesperrt) return;
    const r = bild.getBoundingClientRect(), f = W / r.width;
    const x = Math.round(von + ((ev.clientX - r.left) * f - R) / e), y = Math.round(von + (W - R - (ev.clientY - r.top) * f) / e);
    const t = teile[aktiv];
    if (t.fest || x < von || x > bis || y < von || y > bis) return;
    merke();
    const j = t.pts.findIndex(p => p[0] === x && p[1] === y);
    if (j >= 0) t.pts.splice(j, 1);                                    /* nochmal antippen = entfernen */
    else if (t.pts.length < t.n) t.pts.push([x, y]);
    else {                                                              /* voll: den nächstgelegenen Punkt verschieben */
      const ab = t.pts.map(([a, b]) => (a - x) ** 2 + (b - y) ** 2);
      t.pts[ab.indexOf(Math.min(...ab))] = [x, y];
    }
    t.marke = '';
    if (j < 0 && t.pts.length >= t.n) weiterZu();
    male();
  });
  const zurueck = () => {
    if (gesperrt) return;
    const alt = verlauf.pop(); if (!alt) return;
    teile.forEach((t, i) => { if (!t.fest) t.pts = alt.pts[i]; });
    if (!teile[alt.aktiv].fest) aktiv = alt.aktiv;
    male();
  };
  const leeren = () => { if (gesperrt) return; merke(); teile.forEach(t => { if (!t.fest) { t.pts = []; t.marke = ''; } }); weiterZu(); male(); };
  const pad = h('div', { class: 'graph-knoepfe' },
    h('button', { type: 'button', class: 'sz weg', 'aria-label': 'Letzten Punkt zurücknehmen', onclick: zurueck }, '⌫ zurück'),
    h('button', { type: 'button', class: 'sz weg', 'aria-label': 'Alles löschen', onclick: leeren }, 'C'));
  box.append(...[wahl.length ? h('div', { class: 'graph-wahl' }, wahl) : null, status, wrap, pad].filter(Boolean));
  male();

  const stimmt = t => graphTrifft(t, t.pts), alles = () => teile.every(stimmt);
  const score = () => teile.reduce((a, t) => a + (stimmt(t) ? (t.nochmal ? ZWEITER_VERSUCH : 1) : 0), 0) / teile.length;
  const hinweis = t => t.p ? (t.name === 'S' ? 'Der Schnittpunkt liegt auf beiden Geraden.' : 'Achte auf (x | y): zuerst nach rechts oder links, dann nach oben oder unten.')
    : t.senk !== undefined ? 'Bei x = … haben alle Punkte dieselbe x-Koordinate.' : 'Prüfe zuerst, wo die Gerade die y-Achse schneidet, dann die Steigung: nach rechts gehen, dann hinauf oder hinunter.';
  let vorher = null, aufgegeben = false, hinweisVor = '';
  return {
    pad,
    answered: () => aufgegeben || teile.every(t => t.pts.length === t.n),
    nachfrage: weiter => {
      if (aufgegeben || alles()) return null;
      const aufgeben = () => { aufgegeben = !alles(); weiter(); }, titel = '🔎 Noch nicht richtig. ';
      const stand = JSON.stringify(teile.map(t => t.pts.map(String).sort()));
      if (vorher !== null) return stand === vorher ? { titel, text: 'Ändere deine Punkte und tippe dann auf „Prüfen“. ' + hinweisVor, aufgeben, tipp: true } : null;
      vorher = stand;
      teile.forEach(t => { if (stimmt(t)) { t.fest = true; t.marke = '-ok'; } else { t.nochmal = true; t.marke = '-bad'; } });
      const falsch = teile.filter(t => !t.fest);
      aktiv = falsch[0].i; male();
      hinweisVor = [...new Set(falsch.map(hinweis))].join(' ');
      return { titel, text: (falsch.length < teile.length ? 'Was grün ist, stimmt schon. ' : '') + hinweisVor + ' Du hast noch einen Versuch.', aufgeben, tipp: true };
    },
    score,
    gut: () => !aufgegeben && alles(),
    titel: () => aufgegeben ? 'Lösung angezeigt. ' : alles() && score() < 1 ? '✓ Im zweiten Versuch richtig! ' : '',
    lock: () => { gesperrt = true; pad.style.display = 'none'; },
    reveal: () => {
      teile.forEach(t => { t.marke = stimmt(t) ? '-ok' : '-bad'; });
      zeigeLoesung = true; male();
      return alles() ? '' : 'Die richtige Lösung ist grün gestrichelt. ';
    }
  };
}

const LOB = ['Richtig!', 'Genau!', 'Stimmt!', 'Sehr gut!', 'Stark!', 'Super!'];
const ZUERST = { auswahl: 'Tippe zuerst eine Antwort an.', felder: 'Fülle zuerst alle Felder aus.', zuordnen: 'Ordne zuerst jede Zeile zu.', anklicken: 'Tippe zuerst mindestens ein Feld an.', sortieren: 'Tippe zuerst alle Schritte an.', graph: 'Setze zuerst alle Punkte ins Koordinatensystem.' };

function buildEx(ex, opt = {}) {
  const box = h('div', { class: 'ex' });
  box.append(h('div', { class: 'ex-frage', html: ex.frage }));
  if (ex.svg) box.append(h('div', { class: 'figbox', html: ex.svg }));
  const api = ({ auswahl: exAuswahl, zahl: exEingabe, term: exEingabe, felder: exEingabe, zuordnen: exZuordnen, anklicken: exAnklicken, sortieren: exSortieren, offen: exOffen, graph: exGraph })[ex.t](ex, box);
  const fb = h('div', { class: 'feedback', role: 'status', 'aria-live': 'polite' });
  box.insertBefore(fb, api.pad || null);       /* bei Rechenfeldern direkt unter der Eingabe, über den Tasten */
  const gut = api.gut || (() => api.score() === 1);
  const zeigeStelle = el => el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  let tipp = false;
  return {
    node: box,
    answered: api.answered,
    zuerst: ZUERST[ex.t] || 'Tippe zuerst deine Antwort ein.',
    score: api.score,
    gut,
    bewerte: api.bewerte,
    nachfrage(weiter) {
      const n = api.nachfrage ? api.nachfrage(weiter) : null;
      if (!n) return false;
      const tippText = h('p', { class: 'tipp', html: ex.s ? '💡 So fängst du an: ' + ex.s[0] : '' });
      const kannTipp = n.tipp && !opt.ohneTipp && ex.s && ex.s.length > 1;
      fb.className = 'feedback part';
      fb.replaceChildren(...[h('strong', null, n.titel || '✏️ Jetzt du: '), n.text, kannTipp && tipp ? tippText : '',
        h('div', { class: 'fb-knoepfe' }, kannTipp && !tipp ? h('button', { type: 'button', class: 'btn sec', onclick: ev => { tipp = true; ev.currentTarget.parentNode.before(tippText); ev.currentTarget.remove(); } }, '💡 Tipp') : null,
          h('button', { type: 'button', class: 'btn sec', onclick: n.aufgeben }, 'Lösung zeigen'))].filter(Boolean));
      zeigeStelle(api.pad); return true;
    },
    reveal() {
      api.lock();
      const extra = api.reveal();
      if (ex.t === 'offen') { zeigeStelle(box.querySelector('.muster')); return; }
      const s = api.score(), g = gut();
      fb.className = 'feedback ' + (g ? 'ok' : s > 0 ? 'part' : 'bad');
      fb.replaceChildren(...[h('span', { class: 'fb-av', 'aria-hidden': 'true' }, avatarNode(avCfg(), 46, g ? 'jubel' : s === 0 ? 'trost' : 'denk', true)),
        h('strong', null, (api.titel && api.titel()) || (g ? '✓ ' + zpick(LOB) + ' ' : s > 0 ? '≈ Zum Teil richtig. ' : '✗ Noch nicht richtig. ')), extra || '',
        ex.erkl ? h('span', { html: ex.erkl }) : ''].filter(Boolean));
      if (ex.s && ex.s.length) box.append(schrittweg(ex.s, !g));
      zeigeStelle(fb);
    }
  };
}

/* Gemeinsamer Ablauf: eine Runde mit Rückmeldung nach jeder Aufgabe.
   opt.res: schon gelöste Aufgaben (Runde fortsetzen), opt.merken(res): nach jeder Aufgabe aufgerufen, opt.hilfe: Knoten unter der Aufgabe */
function runner(tasks, onFinish, headNode, opt = {}) {
  const res = opt.res || [];
  const wrap = h('div', { class: 'runner' });
  app.append(wrap);
  const notiere = (t, cur) => {
    res.push({ tid: t.tid, s: cur.score(), ok: cur.gut() || t.ex.t === 'offen' });
    zaehle(cur.gut()); if (opt.merken) opt.merken(res); saveProg();
  };
  function step() {
    const i = res.length;
    if (i >= tasks.length) return onFinish(res);
    const t = tasks[i], cur = buildEx(t.ex), last = i === tasks.length - 1;
    let shown = false;
    const hint = h('p', { class: 'hint', 'aria-live': 'polite' });
    const btn = h('button', { type: 'button', class: 'btn', onclick: () => {
      if (shown) return step();
      if (!cur.answered()) { hint.textContent = cur.zuerst; return; }
      hint.textContent = ''; if (cur.nachfrage(() => btn.click())) return;
      shown = true; cur.reveal();
      if (t.ex.t === 'offen') {
        leiste.replaceChildren(h('p', { class: 'frage' }, 'Vergleiche ehrlich: Wie gut war deine Lösung?'), h('div', { class: 'btnrow' },
          [['✓ Passt', 1], ['≈ Teilweise', .5], ['✗ Noch nicht', 0]].map(([x, w]) => h('button', { type: 'button', class: 'btn sec', onclick: () => { cur.bewerte(w); notiere(t, cur); step(); } }, x))));
        return;
      }
      notiere(t, cur);
      btn.textContent = last ? 'Ergebnis ansehen →' : 'Weiter →';
      btn.focus({ preventScroll: true });
    } }, t.ex.t === 'offen' ? 'Musterlösung zeigen' : 'Prüfen');
    const leiste = aktion(hint, btn);
    wrap.replaceChildren(...[
      headNode,
      h('div', { class: 'runner-head' }, h('strong', null, `Aufgabe ${i + 1} von ${tasks.length}`),
        h('span', { class: 'small' }, last && i ? 'Letzte Aufgabe, gleich geschafft!' : i > 2 && i === Math.floor(tasks.length / 2) ? 'Die Hälfte hast du schon!' : '')),
      h('div', { class: 'seg', 'aria-hidden': 'true' }, tasks.map((_, k) => h('i', { class: k === i ? 'jetzt' : k > i ? '' : res[k].ok ? 'ok' : 'part' }))),
      cur.node, opt.hilfe, leiste].filter(Boolean));
    enterPrueft(cur.node, btn);
    window.scrollTo(0, 0);
    fokusFeld(cur.node);
  }
  step();
}
/* Echte Tastatur: Enter prüft; am Computer steht der Cursor gleich im Feld */
const enterPrueft = (node, btn) => node.querySelectorAll('input').forEach(inp => inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); if (!e.repeat) btn.click(); } }));
const fokusFeld = node => { const f = node.querySelector('input.gap'); if (f && window.matchMedia('(hover:hover)').matches) f.focus({ preventScroll: true }); };
