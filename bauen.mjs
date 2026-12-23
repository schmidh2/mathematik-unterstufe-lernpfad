#!/usr/bin/env node
/* Baut index.html (eine Datei, keine externen Anfragen).  node bauen.mjs  |  node bauen.mjs --pruefen
   Quellen: quelle/app.template.html, schriften.css, stil.css, teile/01–02 (Werkzeuge, Kapitelliste; hier geprüft),
   module/<id>.js (ein Kapitel je Datei), teile/04–11 (Browser). */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const lies = (...p) => fs.readFileSync(path.join(ROOT, 'quelle', ...p), 'utf8');
const liste = d => fs.readdirSync(path.join(ROOT, 'quelle', d)).filter(f => f.endsWith('.js')).sort();
const teile = liste('teile');
const code = (d, fs_) => fs_.map(f => `/* ===== ${d}/${f} ===== */\n` + lies(d, f)).join('\n');
const codeA = code('teile', teile.filter(f => /^0[1-3]/.test(f)));
const codeM = liste('module').map(f => `{\n/* ===== module/${f} ===== */\n${lies('module', f)}\n}\n`).join('');
const codeB = code('teile', teile.filter(f => !/^0[1-3]/.test(f)));

const fehler = [];
const ctx = vm.createContext({});
try { vm.runInContext(codeA + codeM + '\nglobalThis.__R={THEMEN,PARK,PARK_BUDGET,pruefeZahl,pruefeTerm,graphTrifft,graphGitter,fz,loesung:null};', ctx, { filename: 'teile+module' }); }
catch (e) { console.error('Fehler beim Ausführen:\n', e.stack.split('\n').slice(0, 6).join('\n')); process.exit(1); }
const { THEMEN, PARK, PARK_BUDGET, pruefeZahl, pruefeTerm, graphTrifft, graphGitter, fz } = ctx.__R;

function pruefeAufgabe(x, w) {
  const text = JSON.stringify(x);
  if (/NaN|undefined|Infinity|\[object/.test(text)) w('NaN/undefined im Text: ' + text.slice(0, 200));
  if (!x.frage) w('Frage fehlt');
  if (x.t !== 'offen' && !x.erkl && !(x.s && x.s.length)) w('Erklärung fehlt');
  const zahl = (l, o, name = '') => {
    if (!Number.isFinite(l)) return w('Lösung ist keine Zahl ' + name);
    const eingabe = o.r !== undefined ? fz(l, o.r) : fz(l, 8);
    const r = pruefeZahl(eingabe + (o.e ? ' ' + o.e : ''), l, o);
    if (r.stufe !== 'richtig') w(`Lösung ${eingabe} wird nicht erkannt ${name}: ${r.hinweis}`);
    if (o.r === undefined && Math.abs(l * 1e6 - Math.round(l * 1e6)) > 1e-3 && !o.pi && !o.w) w(`Lösung ${l} ist nicht abbrechend, r angeben ${name}`);
  };
  switch (x.t) {
    case 'auswahl': if (x.opt.length < 2) w('zu wenige Optionen'); if (new Set(x.opt).size !== x.opt.length) w('doppelte Optionen: ' + x.opt.join(' | ')); break;
    case 'zahl': zahl(x.loes, x); break;
    case 'felder': x.felder.forEach(([n, l, o]) => zahl(l, { r: x.r, ...o }, n)); break;
    case 'term': {
      const r = pruefeTerm(x.loes, x.loes, x.form); if (r.stufe !== 'richtig') w(`Term ${x.loes} (${x.form}): ${r.stufe} ${r.hinweis}`);
      const fehlt = [...new Set(String(x.loes).replace(/sqrt|pi/g, '').match(/[a-zA-Z]/g) || [])].filter(v => !String(x.frage).replace(/<[^>]*>/g, ' ').includes(v));
      if (x.t === 'term' && fehlt.length) w('Variable ' + fehlt.join(', ') + ' kommt in der Aufgabe nicht vor: ' + x.frage.slice(0, 80));
      if (x.q && x.form && pruefeTerm(x.q, x.loes, x.form).stufe === 'richtig') w(`Abgetippte Angabe ${x.q} gilt als richtig (${x.form})`);
      if (x.q && pruefeTerm(x.loes, x.q).stufe !== 'richtig') w(`Lösung ${x.loes} passt nicht zur Angabe ${x.q}`);
      break;
    }
    case 'zuordnen': if (x.items.some(([, k]) => !(k >= 0 && k < x.kat.length))) w('Kategorie ungültig'); if (x.items.length < 3) w('zu wenige Einträge'); break;
    case 'anklicken': if (!x.items.some(i => i[1]) || x.items.every(i => i[1])) w('Anklicken: braucht richtige und falsche'); break;
    case 'sortieren': if (x.items.length < 3 || new Set(x.items).size !== x.items.length) w('Sortieren: Teile doppelt oder zu wenige'); break;
    case 'offen': if (!x.muster) w('Musterlösung fehlt'); break;
    case 'graph': {
      const [von, bis] = x.bereich || [-6, 6];
      x.teile.forEach(t => {
        const pts = t.p ? [t.p] : graphGitter(t, von, bis);
        if (t.p ? !t.p.every(v => Number.isInteger(v) && v >= von && v <= bis) : pts.length < 2) w(`${t.name}: im Bereich ${von}…${bis} nicht antippbar`);
        else if (!graphTrifft(t, t.p ? pts : [pts[0], pts[pts.length - 1]])) w(`${t.name}: eigene Lösung wird nicht erkannt`);
      });
      break;
    }
    default: w('unbekannter Typ ' + x.t);
  }
  if (x.chk && !x.chk()) w('Probe schlägt fehl: ' + x.frage);
}

let aufgaben = 0, gens = 0, karten = 0;
for (const t of THEMEN) {
  if (!t.pool) { console.log(`  ${t.id}: noch ohne Inhalt`); continue; }
  const meld = new Set(), f = m => meld.add(`${t.id}: ${m}`);
  for (const k of ['inhalt', 'merke', 'fehler', 'eltern', 'karten', 'gen']) if (!t[k] || !t[k].length) f(k + ' fehlt');
  if (t.pool.length < 18) f(`nur ${t.pool.length} feste Aufgaben (mindestens 18)`);
  if (t.karten.length < 8) f('zu wenige Merkkarten');
  t.karten.forEach((k, i) => { if (k.length !== 2 || !k[0] || !k[1]) f(`Karte ${i + 1} unvollständig`); });
  t.pool.forEach((x, i) => pruefeAufgabe(x, m => f(`Aufgabe ${i + 1}: ${m}`)));
  (t.gen || []).forEach(g => { for (let i = 0; i < 400 && meld.size < 8; i++) { try { pruefeAufgabe(g.make(), m => f(`Zufall „${g.titel}“: ${m}`)); } catch (e) { f(`Zufall „${g.titel}“ wirft: ${e.message}`); break; } } });
  fehler.push(...[...meld].slice(0, 8));
  aufgaben += t.pool.length; gens += (t.gen || []).length; karten += t.karten.length;
}
/* Skatepark: jede Kombination rechnen und prüfen */
{
  let kombis = [{}];
  for (const e of PARK) kombis = kombis.flatMap(w => e.varianten.map(v => ({ ...w, [e.id]: v })));
  const meld = new Set(), summen = kombis.map(w => {
    PARK.forEach(e => e.aufgaben(w).forEach((x, i) => pruefeAufgabe(x, m => meld.add(`Skatepark ${e.id}/${w[e.id].id} Aufgabe ${i + 1}: ${m}`))));
    return PARK.reduce((a, e) => a + e.kosten(w), 0);
  });
  const passt = summen.filter(s => s <= PARK_BUDGET).length;
  if (!passt || passt === summen.length) meld.add(`Skatepark: ${passt} von ${summen.length} Kombinationen im Budget, es soll beides geben`);
  if (summen.some(s => !Number.isInteger(s) || s <= 0)) meld.add('Skatepark: krumme oder unmögliche Summe');
  fehler.push(...[...meld].slice(0, 10));
  console.log(`Skatepark: ${kombis.length} Kombinationen, ${passt} im Budget (${Math.min(...summen)} bis ${Math.max(...summen)} €).`);
}
/* Selbsttest der Eingabeprüfung */
const Z = (e, l, soll, o) => { const r = pruefeZahl(e, l, o).stufe; if (r !== soll) fehler.push(`pruefeZahl „${e}“ gegen ${l}: ${r}, erwartet ${soll}`); };
Z('12,5', 12.5, 'richtig'); Z('12.5', 12.5, 'richtig'); Z('−3', -3, 'richtig'); Z('3/4', .75, 'richtig'); Z('1 1/2', 1.5, 'richtig'); Z('x = 5', 5, 'richtig'); Z('1.000', 1000, 'richtig'); Z('12 000', 12000, 'richtig');
Z('0,12 m', 12, 'richtig', { e: 'cm' }); Z('12 cm2', 12, 'richtig', { e: 'cm²' }); Z('12 cm', 12, 'falsch', { e: 'cm²' }); Z('2,5 l', 2.5, 'richtig', { e: 'l' }); Z('6π', 6 * Math.PI, 'richtig'); Z('3√2', Math.sqrt(18), 'richtig');
Z('25 %', .25, 'richtig', { w: 1 }); Z('1/4', .25, 'richtig', { w: 1 }); Z('314', 100 * Math.PI, 'richtig', { pi: 1, r: 1 }); Z('5', 6, 'falsch'); Z('abc', 6, 'falsch');
const Tm = (e, l, soll, form) => { const r = pruefeTerm(e, l, form).stufe; if (r !== soll) fehler.push(`pruefeTerm „${e}“ gegen ${l}: ${r}, erwartet ${soll}`); };
Tm('x² + 6x + 9', 'x^2+6x+9', 'richtig', 'aus'); Tm('(x+3)^2', 'x^2+6x+9', 'fast', 'aus'); Tm('x^2+3x+3x+9', 'x^2+6x+9', 'fast', 'aus'); Tm('(x+3)(x-3)', '(x-3)(x+3)', 'richtig', 'faktor'); Tm('x^2-9', '(x-3)(x+3)', 'fast', 'faktor'); Tm('x+2', 'x-2', 'falsch'); Tm('2(x', '2x', 'falsch'); Tm('−x²', '-x^2', 'richtig');
Tm('2(4a^2-6a)', '4a(2a-3)', 'fast', 'faktor'); Tm('4(2a²−3a)', '4a(2a-3)', 'fast', 'faktor'); Tm('4a(2a−3)', '4a(2a-3)', 'richtig', 'faktor'); Tm('6x/9', '2x/3', 'fast', 'kurz'); Tm('3/x+5/x', '8/x', 'fast', 'kurz'); Tm('(2x)/3', '2x/3', 'richtig', 'kurz');

if (fehler.length) { console.error('PRÜFUNG FEHLGESCHLAGEN:\n - ' + fehler.join('\n - ')); process.exit(1); }
console.log(`Prüfung bestanden: ${THEMEN.filter(t => t.pool).length} Kapitel, ${aufgaben} feste Aufgaben, ${gens} Zufallsgeneratoren, ${karten} Merkkarten.`);
if (process.argv.includes('--pruefen')) process.exit(0);

let html = lies('app.template.html');
const setze = (marke, text) => { if (!html.includes(marke)) throw new Error('Marke fehlt: ' + marke); html = html.replace(marke, () => text); };
setze('/*SCHRIFTEN*/', lies('schriften.css'));
setze('/*STIL*/', lies('stil.css'));
setze('/*TEILE-A*/', codeA);
setze('/*MODULE-DATEN*/', codeM);
const lizenz = f => fs.readFileSync(path.join(ROOT, 'lizenzen', f), 'utf8');
setze('/*TEILE-B*/', `const LIZENZEN = ${JSON.stringify([['Fira Sans: SIL Open Font License 1.1', lizenz('OFL-FiraSans.txt')], ['Ubuntu: Ubuntu Font Licence 1.0', lizenz('UFL-Ubuntu.txt')]])};\n` + codeB);
const extern = [...new Set(html.match(/https?:\/\/[^\s"'`)<]+/g) || [])].filter(u => !/^https:\/\/(docs\.github\.com|www\.dsb\.gv\.at|claude\.ai|openfontlicense\.org)/.test(u) && !u.startsWith('http://www.w3.org/'));
if (extern.length) { console.error('Unerwartete externe Adressen:\n - ' + extern.join('\n - ')); process.exit(1); }
if (/@import|<link[^>]+href=|<script[^>]+src=|\(\?<[=!]/i.test(html)) { console.error('Externe Ressource oder Regex-Lookbehind (Safari) gefunden.'); process.exit(1); }
fs.writeFileSync(path.join(ROOT, 'index.html'), html);
console.log(`Fertig: index.html (${(html.length / 1024).toFixed(0)} KB)`);
