/* TEIL 1: Mathe-Werkzeuge (läuft im Browser und in Node): Zufall, Schreibweisen, Eingabeprüfung, Aufgaben-Kurzschreibweisen, Grafiken */

/* Zufall */
const zi = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const zpick = a => a[Math.floor(Math.random() * a.length)];
function shuffle(a) { const x = a.slice(); for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; } return x; }
const znz = (a, b) => { let v; do v = zi(a, b); while (!v); return v; };

/* Schreibweisen (österreichisch: Komma, schmales Leerzeichen als Tausendertrennung) */
function fz(x, n = 4) {
  let s = (Math.round((x + Number.EPSILON) * 10 ** n) / 10 ** n).toFixed(n);
  if (s.includes('.')) s = s.replace(/0+$/, '').replace(/\.$/, '');
  if (s === '-0') s = '0';
  let [g, d] = s.split('.');
  const neg = g.startsWith('-'); if (neg) g = g.slice(1);
  if (g.length > 4) g = g.replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f');
  return (neg ? '−' : '') + g + (d ? ',' + d : '');
}
const kl = x => x < 0 ? '(' + fz(x) + ')' : fz(x);
/* Glied mit Vorzeichen: vz(3,'x') → „+ 3x“, vz(-1,'x') → „− x“ */
const vz = (a, v = '') => (a < 0 ? '− ' : '+ ') + (Math.abs(a) === 1 && v ? '' : fz(Math.abs(a))) + v;
/* erstes Glied: erst(-1,'x') → „−x“ */
const erst = (a, v = '') => (a < 0 ? '−' : '') + (Math.abs(a) === 1 && v ? '' : fz(Math.abs(a))) + v;
/* Term aus Gliedern [[3,'x²'],[-2,'x'],[1,'']] */
const poly = gl => { const g = gl.filter(x => x[0] !== 0); return g.length ? g.map(([a, v], i) => i ? vz(a, v) : erst(a, v)).join(' ') : '0'; };
const br = (z, n) => `<span class="br"><span>${z}</span><span>${n}</span></span>`;
const wz = x => `√<span class="ov">${x}</span>`;
const M = s => `<span class="mm">${s}</span>`;
const ggt = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
const kgv = (a, b) => Math.abs(a * b) / ggt(a, b);
/* gekürzter Bruch als [Zähler, Nenner] und als Eingabetext */
const bk = (z, n) => { const g = ggt(z, n) * (n < 0 ? -1 : 1); return [z / g, n / g]; };
const bt = (z, n) => { const [a, b] = bk(z, n); return b === 1 ? String(a) : a + '/' + b; };

/* Ausdrücke lesen: Zahlen (Komma oder Punkt), Variablen, π, √, ∛, Klammern, + − · * : / ^ ² ³, Malpunkt darf fehlen */
function parseAusdruck(text) {
  let s = String(text).replace(/[−–]/g, '-').replace(/[·×∙⋅]/g, '*').replace(/[:÷]/g, '/').replace(/²/g, '^2').replace(/³/g, '^3').replace(/\[/g, '(').replace(/\]/g, ')').replace(/\bpi\b/gi, 'π').replace(/\bsqrt\b/gi, '√').replace(/(\d),(\d)/g, '$1.$2').replace(/[\s\u00a0\u202f]/g, '');
  const tok = s.match(/\d+(\.\d+)?|\.\d+|[a-zA-Z]|π|√|∛|[()+\-*/^]|./g) || [];
  if (!tok.length) return null;
  let i = 0; const vars = new Set();
  const peek = () => tok[i];
  function summe() {
    let f = produkt();
    while (peek() === '+' || peek() === '-') { const op = tok[i++], a = f, b = produkt(); f = op === '+' ? v => a(v) + b(v) : v => a(v) - b(v); }
    return f;
  }
  function produkt() {
    let f = vorz();
    for (;;) {
      const t = peek();
      if (t === '*' || t === '/') { i++; const a = f, b = vorz(); f = t === '*' ? v => a(v) * b(v) : v => a(v) / b(v); }
      else if (t !== undefined && /^(\d|\.\d|[a-zA-Z(π√∛])/.test(t)) { const a = f, b = potenz(); f = v => a(v) * b(v); }
      else return f;
    }
  }
  function vorz() {
    if (peek() === '-') { i++; const a = vorz(); return v => -a(v); }
    if (peek() === '+') { i++; return vorz(); }
    return potenz();
  }
  function potenz() {
    let f = atom();
    while (peek() === '%') { i++; const a = f; f = v => a(v) / 100; }   /* „200 · 20 %“ */
    if (peek() === '^') { i++; const a = f, b = vorz(); f = v => a(v) ** b(v); }
    return f;
  }
  function atom() {
    const t = tok[i++];
    if (t === undefined) throw 0;
    if (/^[\d.]/.test(t)) { const n = parseFloat(t); if (Number.isNaN(n)) throw 0; return () => n; }
    if (t === '(') { const wurzel = tok[i - 2] === '√' || tok[i - 2] === '∛', f = summe(), zu = tok[i++]; if (zu === undefined && wurzel) i--; else if (zu !== ')') throw 0; return f; }   /* nach „√(“ (√-Taste) darf „)“ am Ende fehlen */
    if (t === 'π') return () => Math.PI;
    if (t === '√') { const a = potenz(); return v => Math.sqrt(a(v)); }
    if (t === '∛') { const a = potenz(); return v => Math.cbrt(a(v)); }
    if (/^[a-zA-Z]$/.test(t)) { vars.add(t); return v => v[t]; }
    throw 0;
  }
  try { const f = summe(); return i === tok.length ? { f, vars } : null; } catch (e) { return null; }
}

/* Einheiten: [Größenart, Faktor zur Grundeinheit] */
const EINHEITEN = { mm: ['l', .001], cm: ['l', .01], dm: ['l', .1], m: ['l', 1], km: ['l', 1000], 'mm²': ['a', 1e-6], 'cm²': ['a', 1e-4], 'dm²': ['a', .01], 'm²': ['a', 1], a: ['a', 100], ha: ['a', 1e4], 'km²': ['a', 1e6], 'mm³': ['v', 1e-9], 'cm³': ['v', 1e-6], 'dm³': ['v', .001], 'm³': ['v', 1], ml: ['v', 1e-6], cl: ['v', 1e-5], l: ['v', .001], hl: ['v', .1], mg: ['g', 1e-6], g: ['g', .001], dag: ['g', .01], kg: ['g', 1], t: ['g', 1000], '€': ['e', 1], '%': ['p', 1], '°': ['w', 1], s: ['z', 1], min: ['z', 60], h: ['z', 3600], 'km/h': ['s', 1], 'm/s': ['s', 3.6], 'g/cm³': ['d', 1000], 'kg/dm³': ['d', 1000], 'kg/m³': ['d', 1] };
const EINHEIT_LISTE = Object.keys(EINHEITEN).sort((a, b) => b.length - a.length);

function teileEinheit(text) {
  let s = String(text).trim().replace(/[.;]+$/, '').replace(/euro/i, '€').replace(/prozent/i, '%').replace(/grad$/i, '°').replace(/(mm|cm|dm|km|m)\s*\^?\s*([23])(?![\d,.])/g, (x, e, p) => e + (p === '2' ? '²' : '³'));
  if (s.startsWith('€')) s = s.slice(1).trim() + ' €';
  for (const e of EINHEIT_LISTE) {
    if (s.endsWith(e)) {
      const rest = s.slice(0, -e.length);
      if (/[\dπ)²³\s]$/.test(rest) && /[\dπ]/.test(rest)) return [rest.trim(), e];
    }
  }
  return [s, ''];
}

/* Liest eine getippte Zahl; gibt alle sinnvollen Deutungen zurück (z. B. 1.000 als eins oder tausend) */
/* prozent: Die Antwort selbst ist in Prozent. Sonst ist ein „%“ mitten in einer Rechnung ein Rechenzeichen. */
function leseZahl(text, prozent) {
  let s = String(text).replace(/[−–]/g, '-').replace(/≈/g, '=').replace(/\bca\.?/i, '').trim();
  if (s.includes('=')) s = s.slice(s.lastIndexOf('=') + 1).trim();
  const rechnung = !prozent && s.includes('%') && /[\d)²³π%]\s*[·*×∙⋅:÷\/+\-]\s*[\d(√∛π]/.test(s);
  const [zahl, einheit] = rechnung ? [s, ''] : teileEinheit(s);
  const werte = [];
  const gem = /^(-)?\s*(\d+)\s+(\d+)\s*\/\s*(\d+)$/.exec(zahl);
  if (gem) werte.push((gem[1] ? -1 : 1) * (+gem[2] + gem[3] / gem[4]));
  else {
    const p = parseAusdruck(zahl.replace(/(\d)[\s\u00a0\u202f]+(?=\d{3}(\D|$))/g, '$1'));
    if (p && !p.vars.size) werte.push(p.f({}));
    if (/^-?\d{1,3}(\.\d{3})+$/.test(zahl)) werte.push(+zahl.replace(/\./g, ''));
  }
  return { werte: werte.filter(Number.isFinite), einheit };
}

/* Zahl prüfen. opt: e Einheit, r gerundet auf r Stellen, pi (π oder 3,14 erlaubt), w Wahrscheinlichkeit (Bruch, Dezimalzahl oder %) */
function pruefeZahl(eingabe, loes, opt = {}) {
  const { werte, einheit } = leseZahl(eingabe, opt.w || opt.e === '%');
  if (!werte.length) return { stufe: 'falsch', unlesbar: true, hinweis: 'Ich konnte keine Zahl lesen. Schreibe zum Beispiel 12,5 oder 3/4 oder −7.' };
  let faktor = 1, hinweis = '';
  if (opt.w) faktor = einheit === '%' ? .01 : 1;
  else if (opt.e && einheit && einheit !== opt.e) {
    const a = EINHEITEN[einheit], b = EINHEITEN[opt.e];
    if (!b || a[0] !== b[0]) return { stufe: 'falsch', hinweis: `Die Einheit passt nicht: Gefragt ist ${opt.e}.` };
    faktor = a[1] / b[1];
  } else if (opt.e && !einheit) hinweis = `Vergiss im Heft die Einheit nicht (${opt.e}).`;
  let tol = Math.max(1e-9, Math.abs(loes) * 1e-9);
  if (opt.r !== undefined) tol = .5 * 10 ** -opt.r * 1.0001;
  if (opt.pi) tol = Math.max(tol, Math.abs(loes) * .002);
  if (opt.w) tol = .005;
  const passt = werte.some(w => Math.abs(w * faktor - loes) <= tol);
  return passt ? { stufe: 'richtig', hinweis } : { stufe: 'falsch', hinweis: werte.some(w => Math.abs(w * faktor + loes) <= tol) ? 'Prüfe das Vorzeichen.'
    : loes && werte.some(w => [.001, .01, .1, 10, 100, 1000].some(z => Math.abs(w * faktor - loes * z) <= tol * z)) ? 'Prüfe, wo das Komma steht und wie viele Nullen du brauchst.'
    : opt.r !== undefined && loes && werte.some(w => Math.abs(w * faktor - loes) <= Math.max(tol * 6, Math.abs(loes) * .01)) ? 'Ganz knapp daneben. Hast du richtig gerundet, und zwar erst am Schluss?' : '' };
}

const summandenZahl = s => {
  let t = 0, n = 1;
  const x = String(s).replace(/\s/g, '').replace(/[−–]/g, '-');
  for (let i = 0; i < x.length; i++) {
    if (x[i] === '(') t++; else if (x[i] === ')') t--;
    else if (!t && i && (x[i] === '+' || x[i] === '-') && !/[+\-*/^(·:]/.test(x[i - 1])) n++;
  }
  return n;
};
/* Herausheben ist erst fertig, wenn in keiner Klammer noch ein gemeinsamer Faktor (Zahl oder Variable) steckt */
function nochHerauszuheben(text) {
  const s = String(text).replace(/[−–]/g, '-').replace(/²/g, '^2').replace(/³/g, '^3').replace(/[\s·*]/g, '');
  return (s.match(/\([^()]*\)/g) || []).some(k => {
    const glieder = k.slice(1, -1).match(/[+\-]?[^+\-]+/g) || [];
    if (glieder.length < 2 || /[.,/]/.test(k)) return false;
    const zahl = glieder.map(g => +((/^[+\-]?(\d+)/.exec(g) || [0, 1])[1]));
    const buchstaben = glieder.map(g => g.match(/[a-zA-Z]/g) || []);
    return zahl.reduce((a, b) => ggt(a, b)) > 1 || buchstaben[0].some(v => buchstaben.every(l => l.includes(v)));
  });
}
function gleichwertig(a, b) {
  let geprueft = 0;
  for (let k = 0; k < 40 && geprueft < 6; k++) {
    const v = {}; [...b.vars, ...a.vars].forEach(n => { if (!(n in v)) v[n] = 1.13 + Math.random() * 3.7; });
    const x = a.f(v), y = b.f(v);
    if (!Number.isFinite(y)) continue;
    if (!Number.isFinite(x) || Math.abs(x - y) > 1e-7 * Math.max(1, Math.abs(y))) return false;
    geprueft++;
  }
  return geprueft > 0;
}
/* Term prüfen. form: 'aus' (ausmultipliziert und zusammengefasst), 'faktor' (als Produkt), 'kurz' (gekürzt) */
function pruefeTerm(eingabe, loes, form) {
  let s = String(eingabe).trim();
  if (s.includes('=')) s = s.slice(s.lastIndexOf('=') + 1);
  s = s.replace(/[:÷]/g, '/');   /* „:“ zählt wie der Bruchstrich */
  const a = parseAusdruck(s), b = parseAusdruck(loes);
  if (!a) return { stufe: 'falsch', unlesbar: true, hinweis: 'Ich kann den Term nicht lesen. Schreibe zum Beispiel 2x² + 3x − 1 und setze Klammern vollständig.' };
  if ([...a.vars].some(v => !b.vars.has(v)) || !gleichwertig(a, b)) return { stufe: 'falsch', hinweis: '' };
  const laenge = x => (x.replace(/\s/g, '').replace(/\^/g, '').match(/\d+([.,]\d+)?|\S/g) || []).length;
  if (form === 'aus' && /[([]/.test(s)) return { stufe: 'fast', hinweis: 'Gleichwertig, aber löse noch alle Klammern auf.', frage: 'Wie sieht der Term ohne Klammern aus?' };
  if (form === 'aus' && summandenZahl(s) > summandenZahl(loes)) return { stufe: 'fast', hinweis: 'Gleichwertig, aber fasse noch gleichartige Glieder zusammen.', frage: 'Wie kannst du die gleichartigen Glieder zusammenfassen?' };
  if (form === 'faktor' && (!/\(/.test(s) || summandenZahl(s) > 1)) return { stufe: 'fast', hinweis: 'Gleichwertig, aber schreibe als Produkt (mit Klammern).', frage: 'Wie schreibst du das als Produkt (mit Klammern)?' };
  if (form === 'faktor' && nochHerauszuheben(s)) return { stufe: 'fast', hinweis: 'Gleichwertig, aber es lässt sich noch mehr herausheben.', frage: 'Was kannst du noch aus der Klammer herausheben?' };
  if (form === 'kurz') {
    /* noch mehrere Brüche, größere Zahlen als nötig oder viel zu lang = noch nicht fertig */
    const groesste = x => Math.max(0, ...(x.match(/\d+/g) || []).map(Number));
    if (summandenZahl(s) > summandenZahl(loes)) return { stufe: 'fast', hinweis: 'Gleichwertig, aber fasse noch zusammen.', frage: s.includes('/') ? 'Wie wird daraus ein einziger Bruch?' : 'Wie kannst du das noch zusammenfassen?' };
    if (laenge(s) > laenge(loes) + 4 || (s.includes('/') && groesste(s) > groesste(String(loes)))) return { stufe: 'fast', hinweis: 'Gleichwertig, aber es lässt sich noch weiter vereinfachen.', frage: 'Wie kannst du das noch weiter kürzen oder vereinfachen?' };
  }
  return { stufe: 'richtig', hinweis: '' };
}

/* Aufgaben-Kurzschreibweisen. Bei A steht die richtige Antwort immer an erster Stelle (wird beim Anzeigen gemischt). */
const A = (frage, opt, erkl, x) => ({ t: 'auswahl', frage, opt, ok: 0, erkl, ...x });
const W = (aussage, wahr, erkl, x) => A(`Stimmt das? <em>${aussage}</em>`, wahr ? ['Ja, das stimmt', 'Nein, das stimmt nicht'] : ['Nein, das stimmt nicht', 'Ja, das stimmt'], erkl, x);
const N = (frage, loes, erkl, x) => ({ t: 'zahl', frage, loes, erkl, ...x });
const T = (frage, loes, erkl, x) => ({ t: 'term', frage, loes, erkl, ...x });
const F = (frage, felder, erkl, x) => ({ t: 'felder', frage, felder, erkl, ...x });
const Z = (frage, kat, items, erkl, x) => ({ t: 'zuordnen', frage, kat, items, erkl, ...x });
const K = (frage, items, erkl, x) => ({ t: 'anklicken', frage, items, erkl, ...x });
const S = (frage, items, erkl, x) => ({ t: 'sortieren', frage, items, erkl, ...x });
const O = (frage, muster, punkte, x) => ({ t: 'offen', frage, muster, punkte, erkl: '', ...x });
const G = (titel, make) => ({ titel, make });
/* ---------- Grafikaufgaben: Punkte und Geraden ins Koordinatensystem tippen ----------
   Teil: { name, p: [x, y] } Punkt · { name, k, d } Gerade y = kx + d · { name, senk: c } Gerade x = c. x.bereich: [von, bis], sonst [−6, 6]. */
const schrittX = k => { let n = 1; while (n < 12 && Math.abs(k * n - Math.round(k * n)) > 1e-9) n++; return n; };
const graphTrifft = (t, pts) => t.p ? pts.length === 1 && pts[0][0] === t.p[0] && pts[0][1] === t.p[1]
  : pts.length === 2 && (pts[0][0] !== pts[1][0] || pts[0][1] !== pts[1][1]) && pts.every(([x, y]) => t.senk !== undefined ? x === t.senk : Math.abs(y - (t.k * x + t.d)) < 1e-9);
/* Gitterpunkte einer Geraden im Bereich (für Lösungsanzeige und Prüfung) */
const graphGitter = (t, von, bis) => Array.from({ length: bis - von + 1 }, (_, i) => von + i)
  .map(v => t.senk !== undefined ? [t.senk, v] : [v, t.k * v + t.d]).filter(([x, y]) => Number.isInteger(y) && x >= von && x <= bis && y >= von && y <= bis);
function graphWeg(t) {
  if (t.p) {
    const [x, y] = t.p, w = x ? `${Math.abs(x)} nach ${x > 0 ? 'rechts' : 'links'}` : 'nicht zur Seite', s = y ? `${Math.abs(y)} nach ${y > 0 ? 'oben' : 'unten'}` : 'nicht nach oben oder unten';
    return [`${t.name}(${fz(x)} | ${fz(y)}): vom Ursprung ${w}, dann ${s}.`];
  }
  if (t.senk !== undefined) return [`${t.name}: Alle Punkte haben x = ${fz(t.senk)}, die Gerade steht senkrecht.`];
  const n = schrittX(t.k), h_ = Math.round(t.k * n);
  return [`${t.name}: d = ${fz(t.d)}, also geht die Gerade durch (0 | ${fz(t.d)}).`,
    `k = ${n > 1 ? (t.k < 0 ? '−' : '') + br(Math.abs(h_), n) : fz(t.k)}: von dort ${n} nach rechts und ${h_ ? `${Math.abs(h_)} nach ${h_ > 0 ? 'oben' : 'unten'}` : 'gleich hoch bleiben'}. Durch beide Punkte geht die Gerade.`];
}
const Gr = (frage, teile, x) => ({ t: 'graph', frage, teile, erkl: '', s: teile.flatMap(graphWeg), ...x });
const Gg = (titel, make) => ({ titel, make, graph: true });

/* ---------- Grafiken (SVG als Text) ---------- */
const svg = (w, hh, inhalt, titel) => `<svg class="fig" viewBox="0 0 ${w} ${hh}" style="max-width:${w}px" role="img" aria-label="${titel || 'Skizze'}">${inhalt}</svg>`;
const sL = (x1, y1, x2, y2, c = 'g-l') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${c}"/>`;
const sT = (x, y, t, a = 'middle', c = 'g-t') => `<text x="${x}" y="${y}" text-anchor="${a}" class="${c}">${t}</text>`;
const sP = (x, y, c = 'g-p') => `<circle cx="${x}" cy="${y}" r="3.5" class="${c}"/>`;

/* Koordinatensystem. o: x:[von,bis], y:[von,bis], dx, dy, f:[Funktion, …], pts:[[x,y,Name]], xl, yl */
function svgKS(o) {
  const [x0, x1] = o.x, [y0, y1] = o.y, dx = o.dx || 1, dy = o.dy || 1, W = 320, H = o.h || 300, P = 26;
  const X = x => +(P + (x - x0) / (x1 - x0) * (W - 2 * P)).toFixed(1), Y = y => +(H - P - (y - y0) / (y1 - y0) * (H - 2 * P)).toFixed(1);
  const ax = Math.min(Math.max(0, y0), y1), ay = Math.min(Math.max(0, x0), x1);
  let s = '';
  for (let x = Math.ceil(x0 / dx) * dx; x <= x1 + 1e-9; x += dx) { s += sL(X(x), P, X(x), H - P, 'g-g'); if (Math.abs(x) > 1e-9) s += sT(X(x), Y(ax) + 13, fz(x, 2), 'middle', 'g-k'); }
  for (let y = Math.ceil(y0 / dy) * dy; y <= y1 + 1e-9; y += dy) { s += sL(P, Y(y), W - P, Y(y), 'g-g'); if (Math.abs(y) > 1e-9) s += sT(X(ay) - 4, Y(y) + 3, fz(y, 2), 'end', 'g-k'); }
  s += sL(P - 8, Y(ax), W - P + 12, Y(ax), 'g-a') + sL(X(ay), H - P + 8, X(ay), P - 12, 'g-a') + sT(W - P + 16, Y(ax) - 6, o.xl || 'x') + sT(X(ay) + 6, P - 12, o.yl || 'y', 'start');
  (o.f || []).forEach((f, i) => {
    let d = '', an = false;
    for (let k = 0; k <= 120; k++) {
      const x = x0 + (x1 - x0) * k / 120, y = f(x);
      if (!Number.isFinite(y) || y < y0 - (y1 - y0) * .001 || y > y1 + (y1 - y0) * .001) { an = false; continue; }
      d += (an ? 'L' : 'M') + X(x) + ' ' + Y(y); an = true;
    }
    s += `<path d="${d}" class="g-f g-f${i % 3}"/>`;
  });
  (o.pts || []).forEach(([x, y, n]) => { s += sP(X(x), Y(y)) + (n ? sT(X(x) + 6, Y(y) - 6, n, 'start') : ''); });
  return svg(W, H, s, o.titel || 'Koordinatensystem');
}
/* Zahlengerade. o: min, max, step, pts:[[x,Name]] */
function svgZG(o) {
  const W = 340, P = 18, X = x => +(P + (x - o.min) / (o.max - o.min) * (W - 2 * P)).toFixed(1);
  let s = sL(4, 40, W - 4, 40, 'g-a');
  for (let k = 0; o.min + k * o.step <= o.max + 1e-9; k++) { const x = o.min + k * o.step; s += sL(X(x), 35, X(x), 45, 'g-a') + sT(X(x), 60, fz(x, 2), 'middle', 'g-k'); }
  (o.pts || []).forEach(([x, n]) => { s += sP(X(x), 40) + sT(X(x), 26, n); });
  return svg(W, 66, s, 'Zahlengerade');
}
/* Rechtwinkeliges Dreieck, rechter Winkel unten links. o: a (senkrecht), b (waagrecht), c (schräg): Beschriftungen; v Verhältnis */
function svgRW(o) {
  const v = Math.min(1.6, Math.max(.45, o.v || .7)), b = v > 1 ? 170 / v : 190, a = b * v;
  const x = Math.max(50, 14 + 7.5 * String(o.a || 'a').length), y = a + 20, ww = Math.max(300, x + b + 12, x + b / 2 + 16 + 7.5 * String(o.c || 'c').length);
  return svg(Math.round(ww), y + 34, `<polygon points="${x},${y} ${x + b},${y} ${x},${y - a}" class="g-fl"/>` + `<path d="M${x + 16} ${y}A16 16 0 0 0 ${x} ${y - 16}" class="g-l"/>` + sP(x + 6, y - 6, 'g-p2') +
    sT(x - 8, y - a / 2, o.a || 'a', 'end') + sT(x + b / 2, y + 20, o.b || 'b') + sT(x + b / 2 + 8, y - a / 2 - 6, o.c || 'c', 'start'), 'Rechtwinkeliges Dreieck');
}
/* Kreis oder Kreissektor. o: w Mittelpunktswinkel, r Beschriftung, ring innerer Anteil */
function svgKreis(o = {}) {
  const c = 100, R = 80, w = o.w ?? 360, rad = w * Math.PI / 180, ex = c + R * Math.cos(rad), ey = c - R * Math.sin(rad);
  let s = `<circle cx="${c}" cy="${c}" r="${R}" class="${w >= 360 ? 'g-fl' : 'g-l'}"/>`;
  if (w < 360) s += `<path d="M${c} ${c}L${c + R} ${c}A${R} ${R} 0 ${w > 180 ? 1 : 0} 0 ${ex.toFixed(1)} ${ey.toFixed(1)}Z" class="g-fl"/>` + sT(c + (w > 300 ? 0 : 18), c - 8, fz(w) + '°');
  if (o.ring) s += `<circle cx="${c}" cy="${c}" r="${R * o.ring}" class="g-loch"/>`;
  s += sL(c, c, c + R, c, 'g-l2') + sP(c, c) + sT(c + R / 2 + 4, c + 16, o.r || 'r');
  return svg(200, 200, s, 'Kreis');
}
/* Drehzylinder und Drehkegel */
function svgZyl(o = {}) {
  return svg(230, 200, `<path d="M40 40V160A60 18 0 0 0 160 160V40" class="g-fl"/><ellipse cx="100" cy="40" rx="60" ry="18" class="g-fl"/><path d="M40 160A60 18 0 0 1 160 160" class="g-d"/>` + sL(100, 40, 160, 40, 'g-l2') + sP(100, 40) + sT(130, 34, o.r || 'r') + sT(172, 104, o.h || 'h', 'start'), 'Drehzylinder');
}
function svgKegel(o = {}) {
  return svg(230, 210, `<path d="M40 165L100 25L160 165A60 18 0 0 1 40 165Z" class="g-fl"/><path d="M40 165A60 18 0 0 1 160 165" class="g-d"/>` + sL(100, 25, 100, 165, 'g-d') + sL(100, 165, 160, 165, 'g-l2') + sP(100, 165) + sT(130, 160, o.r || 'r') + sT(94, 108, o.h || 'h', 'end') + sT(138, 90, o.s || 's', 'start'), 'Drehkegel');
}
/* Quader mit Raumdiagonale */
function svgQuader(o = {}) {
  return svg(280, 190, `<path d="M30 60H190V160H30ZM30 60L80 25H240L190 60M240 25V125L190 160" class="g-l"/><path d="M30 160L80 125H240M80 125V25" class="g-d"/>` + sL(30, 160, 240, 25, 'g-l2') + sL(30, 160, 240, 125, 'g-d') + sT(110, 178, o.a || 'a') + sT(226, 152, o.b || 'b', 'start') + sT(22, 115, o.c || 'c', 'end') + sT(150, 82, o.d || 'd'), 'Quader');
}
/* Zweistufiges Baumdiagramm. a: [[Name, p], …] erste Stufe, b: je Ast die zweite Stufe */
function svgBaum(a, b) {
  const enden = b.reduce((n, x) => n + x.length, 0), H = Math.max(150, enden * 40 + 20), W = 320, y0 = H / 2;
  let s = sP(20, y0), y = 0;
  a.forEach(([n, p], i) => {
    const k = b[i].length, ym = 10 + (y + k / 2) * 40;
    s += sL(20, y0, 135, ym) + sT(76, (y0 + ym) / 2 - 4, p, 'middle', 'g-k') + sT(150, ym + 4, n);
    b[i].forEach(([m, q], j) => { const ye = 30 + (y + j) * 40; s += sL(166, ym, 275, ye) + sT(222, (ym + ye) / 2 - 4, q, 'middle', 'g-k') + sT(292, ye + 4, m); });
    y += k;
  });
  return svg(W, H, s, 'Baumdiagramm');
}
/* Säulendiagramm */
function svgBalken(namen, werte, o = {}) {
  const max = o.max || Math.max(...werte), min = o.min || 0, W = 320, H = 200, bw = 280 / werte.length;
  let s = sL(30, 170, 312, 170, 'g-a') + sL(30, 170, 30, 12, 'g-a') + sT(26, 174, fz(min), 'end', 'g-k') + sT(26, 22, fz(max), 'end', 'g-k');
  werte.forEach((w, i) => { const hh = (w - min) / (max - min) * 150, x = 34 + i * bw; s += `<rect x="${x}" y="${170 - hh}" width="${bw * .7}" height="${hh}" class="g-fl"/>` + sT(x + bw * .35, 186, namen[i], 'middle', 'g-k') + (o.ohne ? '' : sT(x + bw * .35, 164 - hh, fz(w), 'middle', 'g-k')); });
  return svg(W, H, s, 'Säulendiagramm');
}
/* Tabelle als HTML: tab([[kopf…],[zeile…]]) */
const tab = z => `<div class="tablewrap"><table class="reg">${z.map((r, i) => '<tr>' + r.map((c, j) => i === 0 || j === 0 ? `<th>${c}</th>` : `<td>${c}</td>`).join('') + '</tr>').join('')}</table></div>`;
const ul = a => '<ul>' + a.map(x => `<li>${x}</li>`).join('') + '</ul>';
const P = s => `<p>${s}</p>`;
const Bsp = (titel, zeilen) => `<div class="bsp"><p><strong>${titel}</strong></p>${zeilen.map(z => `<p>${z}</p>`).join('')}</div>`;
