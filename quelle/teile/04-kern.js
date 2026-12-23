/* ==========================================================================
   TEIL 4: KERN (Browser): Bauhilfen, Fortschritt, Bildschirmtasten
   ========================================================================== */
const app = document.getElementById('app');

function h(tag, attrs, ...kids) {
  const e = document.createElement(tag);
  if (attrs) for (const k in attrs) {
    const v = attrs[k];
    if (k === 'class') e.className = v;
    else if (k === 'html') e.innerHTML = v;
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (v === true) e.setAttribute(k, '');
    else if (v !== false && v != null) e.setAttribute(k, v);
  }
  for (const c of kids.flat()) if (c != null && c !== false) e.append(c);
  return e;
}

/* Fortschritt (nur lokal im Browser) ---------------------------------------- */
const KEY = 'mat.v1';
let prog = { themen: {}, karten: {}, rechnen: {}, eltern: {} };
try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.themen) prog = Object.assign(prog, s); } catch (e) {}
prog.karten = prog.karten || {}; prog.rechnen = prog.rechnen || {}; prog.eltern = prog.eltern || {};
let speichernOk = true;
function saveProg() { try { localStorage.setItem(KEY, JSON.stringify(prog)); speichernOk = true; } catch (e) { speichernOk = false; } }
const done = id => ((prog.themen[id] || {}).best || 0) >= 0.7;
/* Sterne: ★ ab 70 % (Kapitel geschafft), ★★ ab 90 %, ★★★ bei 100 % */
const STUFEN = [0.7, 0.9, 1];
const sterneFuer = p => STUFEN.filter(s => p >= s - 1e-9).length;
const sterne = id => sterneFuer((prog.themen[id] || {}).best || 0);
const sternText = n => '★'.repeat(n) + '☆'.repeat(3 - n);
/* Tagesziel und Gesamtzahl: zählt nur nach oben, es geht nie etwas verloren */
const TAGESZIEL = 10;
const heuteGeloest = () => (prog.tag && prog.tag.d === heute() ? prog.tag.n : 0);
function zaehle(gut) {
  prog.tag = { d: heute(), n: heuteGeloest() + 1 };
  const g = prog.gesamt || { n: 0, ok: 0 };
  prog.gesamt = { n: g.n + 1, ok: g.ok + (gut ? 1 : 0) };
  return prog.tag.n === TAGESZIEL;
}
const heute = () => { const d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 864e5); };

const lvl = (() => { const c = {}; const f = t => c[t.id] || (c[t.id] = 1 + Math.max(0, ...t.voraus.map(v => f(BY[v])))); return f; })();
const FOLGE = {};
THEMEN.forEach(t => t.voraus.forEach(v => (FOLGE[v] = FOLGE[v] || []).push(t.id)));
function status(t) {
  if (!verfuegbar(t)) return 'bald';
  if (done(t.id)) return 'fertig';
  const offen = t.voraus.map(v => BY[v]).filter(v => verfuegbar(v) && !done(v.id));
  return offen.length ? 'spaeter' : 'bereit';
}
/* Nächster Schritt: beim zuletzt geübten Kapitel bleiben, dann das nächste offene (wer später einsteigt, wird nicht zurückgeschickt) */
function empfohlen() {
  const offen = THEMEN.filter(t => verfuegbar(t) && !done(t.id));
  const datum = t => (prog.themen[t.id] || {}).datum || '';
  const z = BY[prog.zuletzt] || THEMEN.filter(datum).sort((a, b) => datum(a) < datum(b) ? 1 : datum(a) > datum(b) ? -1 : b.nr - a.nr)[0];
  return (z && (done(z.id) ? offen.find(t => t.nr > z.nr) : z)) || offen[0];
}
const offeneRunde = id => { const r = prog.runde; return r && BY[r.id] && Array.isArray(r.tasks) && Array.isArray(r.res) && r.tasks.length && (!id || r.id === id) ? r : null; };
const rundeStelle = r => `Aufgabe ${Math.min(r.res.length + 1, r.tasks.length)} von ${r.tasks.length}`;
const balken = (anteil, text) => h('div', { class: 'bar', role: 'img', 'aria-label': text }, h('span', { style: `width:${Math.min(100, anteil * 100)}%` }));
/* Balken mit den drei Sternmarken */
function zielBalken(p) {
  const n = sterneFuer(p);
  return h('div', { class: 'ziel' }, h('div', { class: 'ziel-bar' }, balken(p, `${Math.round(p * 100)} %, ${n} von 3 Sternen`), STUFEN.slice(0, 2).map(s => h('i', { style: `left:${s * 100}%` }))),
    h('div', { class: 'ziel-marken', 'aria-hidden': 'true' }, STUFEN.map((s, i) => h('span', { class: n > i ? 'da' : '' }, '★'.repeat(i + 1) + (s < 1 ? ' ab ' : ' ') + `${s * 100} %`))));
}
/* Leiste mit dem Hauptknopf, bleibt am unteren Rand sichtbar */
const aktion = (...x) => h('div', { class: 'aktion' }, x);
function konfetti() {
  if (window.matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  const k = h('div', { class: 'konfetti', 'aria-hidden': 'true' }, Array.from({ length: 26 }, (_, i) =>
    h('i', { style: `left:${Math.random() * 100}%;animation-delay:${(Math.random() * .7).toFixed(2)}s;color:${['#E0A100', '#0072AE', '#1F7A55', '#C2410C'][i % 4]}` }, i % 3 ? '★' : '●')));
  document.body.append(k); setTimeout(() => k.remove(), 3600);
}
function chip(id) {
  const t = BY[id], st = status(t);
  return h('a', { class: 'chip ' + st, href: '#/thema/' + id }, (st === 'fertig' ? '✓ ' : '') + t.titel + (st === 'bald' ? ' (bald)' : ''));
}
function copyText(text, btn) {
  const ok = () => { const o = btn.textContent; btn.textContent = 'Kopiert ✓'; setTimeout(() => btn.textContent = o, 1800); };
  const ersatz = () => {
    const ta = h('textarea', { style: 'position:fixed;top:0;left:0;width:1px;height:1px;opacity:0', readonly: true }, text);
    document.body.append(ta); ta.focus(); ta.select();
    let gut = false; try { gut = document.execCommand('copy'); } catch (e) {}
    ta.remove();
    if (gut) ok(); else window.prompt('Zum Kopieren Strg+C drücken (am Mac Cmd+C), dann Enter:', text);
  };
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(ok, ersatz);
  else ersatz();
}

function eingabeFeld(opt = {}) {
  const f = h('input', { type: 'text', class: 'gap', autocomplete: 'off', autocapitalize: 'off', autocorrect: 'off', spellcheck: 'false',
    'aria-label': opt.label || 'Antwort', size: opt.size || 12, enterkeyhint: 'done' });
  /* Wer am Computer * tippt, sieht das Malzeichen wie im Heft */
  f.addEventListener('input', () => {
    if (!f.value.includes('*')) return;
    const a = f.selectionStart, e = f.selectionEnd;
    f.value = f.value.replace(/\*/g, '·');
    try { f.setSelectionRange(a, e); } catch (x) {}
  });
  return f;
}
/* Zeichen an der Schreibmarke einfügen; ⌫ löscht links davon */
function einfuegen(feld, c) {
  let a = feld.selectionStart ?? feld.value.length;
  const e = feld.selectionEnd ?? a;
  if (c === '⌫') { if (a === e && a > 0) a--; c = ''; }
  const neu = feld.value.slice(0, a) + c + feld.value.slice(e);
  if (feld.maxLength > 0 && neu.length > feld.maxLength) return;
  feld.value = neu;
  feld.focus({ preventScroll: true });
  try { feld.setSelectionRange(a + c.length, a + c.length); } catch (x) {}
  feld.dispatchEvent(new Event('input', { bubbles: true }));
}
/* Bildschirmtaste; nimmt dem Feld nicht den Fokus (wichtig am iPad) */
function taste(c, fn, art = '') {
  const name = { '·': 'mal', ':': 'geteilt', '/': 'Bruchstrich', '^': 'hoch', '∛': 'dritte Wurzel', '⌫': 'Ein Zeichen zurück', 'C': 'Alles löschen', '␣': 'Leerzeichen', '↵': 'Neue Zeile', '⇧': 'Großbuchstabe' }[c];
  const zusatz = { '·': ' mal', ':': ' geteilt', '/': ' bruch', '^': ' hoch' }[c] || '';
  const b = h('button', { type: 'button', class: 'sz' + art + zusatz, 'aria-label': name || (/^[0-9a-zA-ZäöüÄÖÜß]$/.test(c) ? c : 'Zeichen ' + c) },
    { '⌫': '⌫ zurück', '␣': 'Leerzeichen' }[c] || c);
  b.addEventListener('pointerdown', ev => ev.preventDefault());
  b.addEventListener('mousedown', ev => ev.preventDefault());
  b.addEventListener('click', () => fn(c));
  return b;
}
/* Rechentastatur: Ziffern und Rechenzeichen direkt in der Seite. Die Gerätetastatur bleibt zu (inputmode none),
   eine echte Tastatur geht weiterhin. Mehrere Felder teilen sich die Tasten, sie schreiben ins zuletzt angetippte. */
function rechentastatur(felder, extra, mitGleich, prozentAntwort) {
  let aktiv = felder[0];
  const markiere = () => { if (felder.length > 1) felder.forEach(f => f.classList.toggle('aktiv', f === aktiv)); };
  felder.forEach(f => {
    f.setAttribute('inputmode', 'none');
    ['focus', 'pointerdown'].forEach(ev => f.addEventListener(ev, () => { aktiv = f; markiere(); }));
  });
  markiere();
  const meldung = h('p', { class: 'small tasten-info', role: 'status' });
  const schreibe = c => {
    if (aktiv.disabled) return;
    meldung.textContent = '';
    if (c === '=') {
      const { werte, einheit } = leseZahl(aktiv.value, prozentAntwort);
      const prozent = einheit === '%' && prozentAntwort;   /* „12 : 30 · 100 %“ bleibt eine Prozentangabe */
      if (!werte.length || (einheit && !prozent)) { meldung.textContent = 'Das kann ich so nicht ausrechnen. Prüfe Klammern und Zeichen.'; return; }
      aktiv.value = fz(werte[0], 10) + (prozent ? ' %' : '');
      aktiv.focus({ preventScroll: true });
      try { aktiv.setSelectionRange(aktiv.value.length, aktiv.value.length); } catch (x) {}
      return;
    }
    if (c === 'C') { aktiv.value = ''; aktiv.focus({ preventScroll: true }); aktiv.dispatchEvent(new Event('input', { bubbles: true })); return; }
    einfuegen(aktiv, c === '√' || c === '∛' ? c + '(' : c);
  };
  /* Alle Rechenzeichen sind immer da, damit keine Rechnung an einer fehlenden Taste scheitert.
     8 Spalten; „=“ rechnet das Feld aus (nicht bei Termen), extra (Variablen, %, hoch) hängt hinten an.
     „⌫ zurück“ steht per CSS fest rechts in der dritten Zeile, die übrigen Tasten fließen darum herum. */
  const fest = ['√', '∛', 'π'];
  const raster = ['7', '8', '9', '+', '−', '(', ')', 'C', '4', '5', '6', '·', ':', '/', '²', '³', '⌫', '1', '2', '3', '0', ',', ...(mitGleich ? ['='] : []), ...fest, ...extra.filter(c => !fest.includes(c))];
  const art = c => c === '⌫' ? ' weg zurueck' : c === 'C' ? ' weg' : /^[0-9,]$/.test(c) ? '' : ' op';
  const pad = h('div', { class: 'tasten', role: 'group', 'aria-label': 'Rechentastatur' }, raster.map(c => taste(c, schreibe, art(c))), meldung);
  pad.sperren = () => { pad.style.display = 'none'; };
  pad.ziel = f => { f.setAttribute('inputmode', 'none'); aktiv = f; markiere(); };
  return pad;
}
/* Schreibtastatur für Textfelder: „123 ² √“ (Zahlen, Rechenzeichen, Variablen) und „abc“ (Buchstaben).
   opt.vars: Variablen der Aufgabe (dann ist die Zahlenseite zuerst offen); opt.nurAbc: nur Buchstaben. */
function schreibtastatur(feld, opt = {}) {
  feld.setAttribute('inputmode', 'none');
  const mehrzeilig = feld.tagName === 'TEXTAREA';
  let gross = false;
  const buchstaben = [];
  const stelleGross = an => {
    gross = an;
    buchstaben.forEach(([b, c]) => { b.textContent = an ? c.toUpperCase() : c; });
    umschalt.setAttribute('aria-pressed', String(an));
  };
  const schreibe = c => {
    if (feld.disabled || feld.readOnly) return;
    if (c === '⇧') return stelleGross(!gross);
    einfuegen(feld, c === '␣' ? ' ' : c === '↵' ? '\n' : c === '√' || c === '∛' ? c + '(' : gross && c !== 'ß' ? c.toUpperCase() : c);
    if (gross) stelleGross(false);
  };
  let umschalt;
  const buchstabe = c => {
    const b = taste(c, schreibe, c === '⇧' ? ' op' : c === '⌫' ? ' weg zurueck' : c === '␣' ? ' leer' : '');
    if (c === '⇧') umschalt = b;
    else if (/^[a-zäöü]$/.test(c)) buchstaben.push([b, c]);
    return b;
  };
  const abc = h('div', { class: 'abc' }, [
    ['q', 'w', 'e', 'r', 't', 'z', 'u', 'i', 'o', 'p', 'ü'],
    ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', 'ö', 'ä'],
    ['⇧', 'y', 'x', 'c', 'v', 'b', 'n', 'm', 'ß', '⌫'],
    [',', '.', ';', '?', '!', ':', '-', '␣', ...(mehrzeilig ? ['↵'] : [])]
  ].map(reihe => h('div', { class: 'reihe' }, reihe.map(buchstabe))));
  const vars = opt.vars || [];
  const rechen = h('div', { class: 'tasten' }, ['7', '8', '9', '+', '−', '(', ')', '√', '4', '5', '6', '·', ':', '/', '²', '³', '⌫', '1', '2', '3', '0', ',', '=', '∛', '≈',
    '≠', '<', '>', '%', 'π', '°', '€', '|', ...vars, '␣', ...(mehrzeilig ? ['↵'] : [])].map(c => taste(c, schreibe,
    c === '⌫' ? ' weg zurueck' : c === '␣' ? ' breit' : /^[0-9,]$/.test(c) ? '' : ' op')));
  const seiten = opt.nurAbc ? [] : [['123 ² √', rechen], ['abc', abc]];
  const zeige = n => seiten.forEach(([, el], i) => { el.hidden = i !== n; wahl[i].setAttribute('aria-pressed', String(i === n)); });
  const wahl = seiten.map(([name], i) => taste(name, () => zeige(i), ' seite'));
  const pad = h('div', { class: 'schreibtasten', role: 'group', 'aria-label': 'Tasten zum Schreiben' },
    opt.nurAbc ? abc : [h('div', { class: 'seiten' }, wahl), rechen, abc]);
  if (!opt.nurAbc) zeige(vars.length ? 0 : 1);
  pad.sperren = () => { pad.style.display = 'none'; };
  return pad;
}

function view(fn) {
  if (cleanup) { cleanup(); cleanup = null; }
  document.querySelectorAll('.konfetti').forEach(k => k.remove());
  app.replaceChildren();
  window.scrollTo(0, 0);
  fn();
}
let cleanup = null;
