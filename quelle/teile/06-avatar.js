const avO = (id, n, c, ab) => ({ id, n, c, ab: ab || 0 });
const AV_FELDER = [
  { gruppe: 'Gesicht', felder: [
    { k: 'form', titel: 'Gesichtsform', opt: [avO('rund', 'Rund'), avO('oval', 'Oval'), avO('eckig', 'Eckig'), avO('herz', 'Herzförmig')] },
    { k: 'haut', titel: 'Hautton', farbe: true, opt: ['#FBE0CC', '#F5CDA8', '#E3A877', '#C68A5C', '#9A6340', '#6B4128'].map((c, i) => avO('h' + i, 'Hautton ' + (i + 1), c)) },
    { k: 'sommer', titel: 'Sommersprossen', opt: [avO('nein', 'Keine'), avO('ja', 'Sommersprossen')] } ] },
  { gruppe: 'Haare', felder: [
    { k: 'haar', titel: 'Haarfarbe', farbe: true, opt: [avO('schwarz', 'Schwarz', '#2B2B2B'), avO('dunkelbraun', 'Dunkelbraun', '#4A2F1E'), avO('braun', 'Braun', '#7A4B2A'), avO('hellbraun', 'Hellbraun', '#A9774B'),
      avO('blond', 'Blond', '#E2C06E'), avO('rot', 'Rot', '#B8481F'), avO('grau', 'Grau', '#B5B5BE'),
      avO('blau', 'Blau', '#2F7FE0', 2), avO('pink', 'Pink', '#E85AA7', 3), avO('gruen', 'Grün', '#35B36B', 5), avO('lila', 'Lila', '#8A5CD0', 6),
      avO('tuerkis', 'Türkis', '#1FB5B0', 15), avO('silber', 'Silber', '#D9DEE8', 30)] },
    { k: 'laenge', titel: 'Haarlänge', opt: [avO('kahl', 'Keine'), avO('kurz', 'Kurz'), avO('mittel', 'Mittel'), avO('lang', 'Lang')] },
    { k: 'stil', titel: 'Haarstil', opt: [avO('glatt', 'Glatt'), avO('wellig', 'Wellig'), avO('lockig', 'Lockig')] },
    { k: 'pony', titel: 'Pony', opt: [avO('nein', 'Ohne Pony'), avO('ja', 'Mit Pony')] } ] },
  { gruppe: 'Augen und Mund', felder: [
    { k: 'augen', titel: 'Augen', opt: [avO('rund', 'Rund'), avO('oval', 'Oval'), avO('froh', 'Fröhlich')] },
    { k: 'augenfarbe', titel: 'Augenfarbe', farbe: true, opt: [avO('braun', 'Braun', '#6B4226'), avO('blau', 'Blau', '#3B82C4'), avO('gruen', 'Grün', '#3F9B5F'), avO('grau', 'Grau', '#7F8C99'), avO('schwarz', 'Schwarz', '#2B2B2B')] },
    { k: 'mund', titel: 'Mund', opt: [avO('laecheln', 'Lächeln'), avO('grinsen', 'Grinsen'), avO('schmunzeln', 'Schmunzeln'), avO('staunen', 'Staunen')] } ] },
  { gruppe: 'Zubehör', felder: [
    { k: 'brille', titel: 'Brille', opt: [avO('keine', 'Keine'), avO('rund', 'Runde Brille'), avO('eckig', 'Eckige Brille'), avO('sonne', 'Sonnenbrille', null, 2)] },
    { k: 'hut', titel: 'Kopfbedeckung', opt: [avO('keiner', 'Keine'), avO('kappe', 'Kappe'), avO('muetze', 'Mütze'), avO('zauber', 'Zauberhut', null, 4), avO('krone', 'Krone', null, 9)] } ] },
  { gruppe: 'Kleidung und Hintergrund', felder: [
    { k: 'shirt', titel: 'Shirt', farbe: true, opt: [avO('blau', 'Blau', '#0E3C88'), avO('hellblau', 'Hellblau', '#009FE3'), avO('rot', 'Rot', '#D6423F'), avO('gelb', 'Gelb', '#F2B705'), avO('gruen', 'Grün', '#2E9E6B'),
      avO('orange', 'Orange', '#F28A1D'), avO('lila', 'Lila', '#7E57C2'), avO('schwarz', 'Schwarz', '#333333'), avO('weiss', 'Weiß', '#F5F5F5'),
      avO('pink', 'Pink', '#E85AA7', 1), avO('tuerkis', 'Türkis', '#1FB5B0', 12), avO('gold', 'Gold', '#D9A400', 25)] },
    { k: 'hg', titel: 'Hintergrund', farbe: true, opt: [avO('blau', 'Hellblau', '#D8E5F6'), avO('petrol', 'Petrol', '#D4EDF8'), avO('gelb', 'Gelb', '#FFF0C7'), avO('gruen', 'Grün', '#DFF1E8'), avO('rosa', 'Rosa', '#F8DDEA'), avO('lila', 'Lila', '#EADFF5'),
      avO('nacht', 'Nachthimmel', '#1F2A55', 4), avO('gold', 'Gold', '#F2D06B', 9), avO('abend', 'Abendrot', '#F4A27A', 20), avO('mitternacht', 'Mitternacht', '#3B1F5B', 40)] } ] }
];
const AV_ALLE = AV_FELDER.flatMap(g => g.felder);
const AV_STANDARD = { form: 0, haut: 1, sommer: 0, haar: 2, laenge: 2, stil: 0, pony: 0, augen: 0, augenfarbe: 0, mund: 0, brille: 0, hut: 0, shirt: 1, hg: 0, name: '' };

function sternSumme() { return Object.keys(prog.themen).reduce((a, id) => a + sterne(id), 0) ; }
const avFrei = o => !o.ab || sternSumme() >= o.ab;
function avCfg() {
  const c = Object.assign({}, AV_STANDARD, prog.avatar || {});
  AV_ALLE.forEach(f => { const v = +c[f.k]; c[f.k] = v >= 0 && v < f.opt.length ? Math.floor(v) : AV_STANDARD[f.k]; });
  c.name = String(c.name || '').slice(0, 14);
  return c;
}
const avCode = c => 'AV1-' + AV_ALLE.map(f => c[f.k].toString(36)).join('');
function avCodeLesen(s) {
  const m = /^AV1-([0-9a-z]+)$/i.exec(String(s).trim());
  if (!m || m[1].length !== AV_ALLE.length) return null;
  const c = Object.assign({}, AV_STANDARD);
  for (let i = 0; i < AV_ALLE.length; i++) {
    const v = parseInt(m[1][i], 36), f = AV_ALLE[i];
    if (!(v >= 0 && v < f.opt.length)) return null;
    c[f.k] = avFrei(f.opt[v]) ? v : 0;          /* noch nicht freigeschaltete Bausteine werden ersetzt */
  }
  return c;
}

const avShade = (hex, f) => {
  const n = parseInt(hex.slice(1), 16), m = f < 0 ? 0 : 255, a = Math.abs(f);
  return '#' + [16, 8, 0].map(s => Math.round(((n >> s) & 255) * (1 - a) + m * a).toString(16).padStart(2, '0')).join('');
};
const AV_FACE = {
  rund: { d: 'M100 40 C132 40 152 62 152 94 C152 126 130 150 100 150 C70 150 48 126 48 94 C48 62 68 40 100 40 Z', ohr: 48 },
  oval: { d: 'M100 36 C128 36 146 58 146 92 C146 128 128 154 100 154 C72 154 54 128 54 92 C54 58 72 36 100 36 Z', ohr: 54 },
  eckig: { d: 'M60 44 H140 Q152 44 152 56 V110 Q152 148 124 150 H76 Q48 148 48 110 V56 Q48 44 60 44 Z', ohr: 48 },
  herz: { d: 'M52 70 C52 48 74 38 100 38 C126 38 148 48 148 70 C148 100 126 136 100 154 C74 136 52 100 52 70 Z', ohr: 52 }
};
const avStern = (cx, cy, r) => Array.from({ length: 10 }, (_, i) => {
  const w = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * 0.42 : r;
  return (cx + q * Math.cos(w)).toFixed(1) + ',' + (cy + q * Math.sin(w)).toFixed(1);
}).join(' ');

/* Zeichnet den Avatar als SVG-Text. stimmung: null | 'jubel' | 'trost' | 'denk'; kopf: nur den Kopf zeigen (klein). */
function avatarSvg(c, stimmung, kopf) {
  const o = k => AV_ALLE.find(f => f.k === k).opt[c[k]];
  const face = AV_FACE[o('form').id];
  const haut = o('haut').c, hautD = avShade(haut, -0.12), kontur = avShade(haut, -0.28);
  const haar = o('haar').c, haarK = avShade(haar, -0.28), brau = avShade(haar, -0.3);
  const shirt = o('shirt').c, hg = o('hg').c, iris = o('augenfarbe').c;
  const laenge = o('laenge').id, stil = o('stil').id, pony = o('pony').id === 'ja';
  const ey = 96, ex = [78, 122];
  const st = `stroke="${haarK}" stroke-width="2" stroke-linejoin="round"`;

  /* Locken und Wellen: Kreise, die hinter dem Gesicht am Rand der Frisur hervorschauen */
  let hinten = '';
  if (laenge !== 'kahl' && stil !== 'glatt') {
    const n = stil === 'lockig' ? 8 : 4, r = stil === 'lockig' ? 13 : 9, pts = [];
    for (let i = 0; i <= n; i++) { const w = Math.PI + i * Math.PI / n; pts.push([100 + 52 * Math.cos(w), 64 + 36 * Math.sin(w)]); }
    if (laenge === 'mittel' || laenge === 'lang') {
      const bis = laenge === 'lang' ? 190 : 150, s = stil === 'lockig' ? 24 : 36;
      for (let y = 88; y <= bis; y += s) pts.push([44, y], [156, y]);
    }
    hinten += pts.map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${haar}" ${st}/>`).join('');
  }
  if (laenge === 'mittel') hinten += `<path d="M44 90 C38 40 68 22 100 22 C132 22 162 40 156 90 L160 152 Q100 170 40 152 Z" fill="${haar}" ${st}/>`;
  if (laenge === 'lang') hinten += `<path d="M42 90 C36 38 68 20 100 20 C132 20 164 38 158 90 L170 206 Q100 216 30 206 Z" fill="${haar}" ${st}/>`;

  const vorne = laenge === 'kahl' ? '' : `<path d="${pony
    ? 'M48 92 C42 44 68 26 100 26 C132 26 158 44 152 92 C150 80 146 74 140 72 Q100 84 60 72 C54 74 50 80 48 92 Z'
    : 'M48 92 C42 44 68 26 100 26 C132 26 158 44 152 92 C148 70 134 56 112 52 C94 62 66 66 48 92 Z'}" fill="${haar}" ${st}/>`;

  const augenArt = stimmung === 'jubel' ? 'froh' : o('augen').id;
  let augen;
  if (augenArt === 'froh') augen = ex.map(x => `<path d="M${x - 10} ${ey + 3} Q${x} ${ey - 11} ${x + 10} ${ey + 3}" fill="none" stroke="#2B2B2B" stroke-width="4" stroke-linecap="round"/>`).join('');
  else if (augenArt === 'oval') augen = ex.map(x => `<ellipse cx="${x}" cy="${ey}" rx="8" ry="10.5" fill="#fff" stroke="#2B2B2B" stroke-width="1.5"/><ellipse cx="${x}" cy="${ey}" rx="4.8" ry="6.8" fill="${iris}"/><ellipse cx="${x}" cy="${ey}" rx="2.4" ry="3.6" fill="#1B1B1B"/><circle cx="${x + 2}" cy="${ey - 3}" r="1.6" fill="#fff"/>`).join('');
  else augen = ex.map(x => `<circle cx="${x}" cy="${ey}" r="9" fill="#fff" stroke="#2B2B2B" stroke-width="1.5"/><circle cx="${x}" cy="${ey}" r="5.5" fill="${iris}"/><circle cx="${x}" cy="${ey}" r="2.6" fill="#1B1B1B"/><circle cx="${x + 2}" cy="${ey - 2.5}" r="1.5" fill="#fff"/>`).join('');

  const brauen = stimmung === 'trost'
    ? `<path d="M66 86 Q78 82 90 78" fill="none" stroke="${brau}" stroke-width="4" stroke-linecap="round"/><path d="M110 78 Q122 82 134 86" fill="none" stroke="${brau}" stroke-width="4" stroke-linecap="round"/>`
    : stimmung === 'denk'
      ? `<path d="M66 83 Q78 77 90 82" fill="none" stroke="${brau}" stroke-width="4" stroke-linecap="round"/><path d="M110 76 Q122 68 134 74" fill="none" stroke="${brau}" stroke-width="4" stroke-linecap="round"/>`
      : `<path d="M66 83 Q78 77 90 82" fill="none" stroke="${brau}" stroke-width="4" stroke-linecap="round"/><path d="M110 82 Q122 77 134 83" fill="none" stroke="${brau}" stroke-width="4" stroke-linecap="round"/>`;

  const mundArt = stimmung === 'jubel' ? 'grinsen' : stimmung === 'trost' ? 'traurig' : o('mund').id;
  const mund = {
    laecheln: '<path d="M84 124 Q100 140 116 124" fill="none" stroke="#7A2E2E" stroke-width="4" stroke-linecap="round"/>',
    grinsen: '<path d="M80 120 Q100 150 120 120 Z" fill="#fff" stroke="#7A2E2E" stroke-width="3" stroke-linejoin="round"/>',
    schmunzeln: '<path d="M86 127 Q100 131 114 120" fill="none" stroke="#7A2E2E" stroke-width="4" stroke-linecap="round"/>',
    staunen: '<ellipse cx="100" cy="128" rx="8" ry="10" fill="#8B2E3A"/>',
    traurig: '<path d="M86 134 Q100 120 114 134" fill="none" stroke="#7A2E2E" stroke-width="4" stroke-linecap="round"/>'
  }[mundArt];
  const sommer = o('sommer').id === 'ja'
    ? [[72, 106], [80, 110], [88, 106], [112, 106], [120, 110], [128, 106]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.7" fill="${avShade(haut, -0.4)}"/>`).join('') : '';

  const bril = { rund: ex.map(x => `<circle cx="${x}" cy="${ey}" r="16" fill="#fff" fill-opacity=".25" stroke="#333" stroke-width="3"/>`).join('') + '<path d="M94 94 Q100 89 106 94" fill="none" stroke="#333" stroke-width="3"/>',
    eckig: ex.map(x => `<rect x="${x - 16}" y="${ey - 12}" width="32" height="24" rx="5" fill="#fff" fill-opacity=".25" stroke="#333" stroke-width="3"/>`).join('') + '<path d="M94 92 H106" stroke="#333" stroke-width="3"/>',
    sonne: ex.map(x => `<rect x="${x - 17}" y="${ey - 12}" width="34" height="24" rx="8" fill="#1E2430" stroke="#111" stroke-width="2"/><path d="M${x - 11} ${ey - 6} l8 -2" stroke="#fff" stroke-opacity=".6" stroke-width="2" stroke-linecap="round"/>`).join('') + '<path d="M94 92 H106" stroke="#111" stroke-width="3"/>' }[o('brille').id] || '';

  const hut = { kappe: '<path d="M50 68 C50 8 150 8 150 68 Z" fill="#0E3C88" stroke="#08265A" stroke-width="2"/><path d="M44 68 H156 Q160 77 146 77 H54 Q40 77 44 68 Z" fill="#082F6B" stroke="#08265A" stroke-width="2"/>',
    muetze: '<path d="M50 72 C44 6 156 6 150 72 Z" fill="#D6423F" stroke="#9E2B29" stroke-width="2"/><rect x="46" y="62" width="108" height="16" rx="7" fill="#B02E2B" stroke="#9E2B29" stroke-width="2"/><circle cx="100" cy="18" r="10" fill="#fff" stroke="#C9C9C9" stroke-width="2"/>',
    zauber: `<path d="M54 62 Q100 50 146 62 L108 8 Q100 2 92 8 Z" fill="#5B3FA6" stroke="#3E2A78" stroke-width="2"/><ellipse cx="100" cy="62" rx="58" ry="10" fill="#4A3190" stroke="#3E2A78" stroke-width="2"/><polygon points="${avStern(100, 38, 9)}" fill="#F2D06B" stroke="#B98700" stroke-width="1"/>`,
    krone: '<path d="M58 56 L62 22 L82 40 L100 16 L118 40 L138 22 L142 56 Z" fill="#F2B705" stroke="#B98700" stroke-width="2" stroke-linejoin="round"/><circle cx="62" cy="22" r="4.5" fill="#D6423F"/><circle cx="100" cy="16" r="4.5" fill="#3B82C4"/><circle cx="138" cy="22" r="4.5" fill="#D6423F"/>' }[o('hut').id] || '';

  const ohr = `<circle cx="${face.ohr}" cy="100" r="9" fill="${haut}" stroke="${kontur}" stroke-width="2"/><circle cx="${200 - face.ohr}" cy="100" r="9" fill="${haut}" stroke="${kontur}" stroke-width="2"/>`;
  const vb = kopf ? '34 8 132 132' : '0 0 200 220';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" focusable="false" aria-hidden="true">`
    + '<defs><clipPath id="avclip"><rect width="200" height="220" rx="28"/></clipPath></defs>'
    + `<g clip-path="url(#avclip)"><rect width="200" height="220" fill="${hg}"/>`
    + `<path d="M24 220 C24 178 60 160 100 160 C140 160 176 178 176 220 Z" fill="${shirt}" stroke="${avShade(shirt, -0.25)}" stroke-width="2"/>`
    + hinten
    + `<path d="M86 130 V158 Q100 176 114 158 V130 Z" fill="${hautD}" stroke="${kontur}" stroke-width="2"/>`
    + ohr
    + `<path d="${face.d}" fill="${haut}" stroke="${kontur}" stroke-width="2"/>`
    + `<circle cx="70" cy="114" r="8" fill="#F0707A" opacity=".25"/><circle cx="130" cy="114" r="8" fill="#F0707A" opacity=".25"/>`
    + sommer + augen + brauen
    + `<path d="M100 100 Q95 112 102 113" fill="none" stroke="${kontur}" stroke-width="3" stroke-linecap="round"/>`
    + mund + vorne + bril + hut + '</g></svg>';
}
function avatarNode(c, breite, stimmung, kopf) {
  return h('span', { class: 'av' + (kopf ? ' kopf' : ''), style: `width:${breite}px`, html: avatarSvg(c, stimmung, kopf) });
}
function avatarKopf() {
  const a = document.getElementById('av-kopf');
  if (a) a.replaceChildren(avatarNode(avCfg(), 44, null, true));
}

/* Begleiter mit Sprechblase */
function begleiter(text, stimmung, ...extra) {
  const c = avCfg();
  return h('div', { class: 'begleiter' }, avatarNode(c, 104, stimmung),
    h('div', { class: 'blase' }, c.name ? h('strong', { class: 'bname' }, c.name) : null, h('p', null, text), extra));
}
const BEGLEITER_TIPPS = [
  'Lies zuerst die Erklärung und rechne die Beispiele selbst nach. Danach fallen dir die Aufgaben leichter.',
  'Fehler sind völlig okay! Nach dem Prüfen lernst du am meisten aus dem Lösungsweg.',
  'Schreib Zwischenschritte ins Heft. Wer nur im Kopf rechnet, findet seine Fehler schwerer.',
  'Überschlage vor dem Rechnen, was ungefähr herauskommen muss. So merkst du Ausreißer sofort.',
  'Für Sterne bekomme ich neue Haarfarben, Hüte und mehr. Ab 70 % gibt es ★, ab 90 % ★★ und bei 100 % ★★★.'
];
function avNeu(vorher, nachher) {
  return AV_ALLE.flatMap(f => f.opt.filter(o => o.ab > vorher && o.ab <= nachher).map(o => f.titel + ': ' + o.n));
}

/* Das nächste Stück, das man sich mit Sternen verdienen kann */
function avNaechstes() {
  const s = sternSumme();
  const n = AV_ALLE.flatMap(f => f.opt.filter(o => o.ab > s).map(o => ({ ab: o.ab, name: f.titel + ' „' + o.n + '“' }))).sort((a, b) => a.ab - b.ab)[0];
  return n ? { ...n, fehlt: n.ab - s, summe: s } : null;
}

/* Seite „Avatar“ */
function avatarPage() {
  document.title = 'Dein Avatar – Mathe-Lernpfad';
  const c = avCfg();
  const vorschau = h('div', { class: 'av-vorschau' });
  const knoepfe = [];
  const speichern = () => { prog.avatar = Object.assign({}, c); saveProg(); };
  function zeichne() {
    vorschau.replaceChildren(h('div', { class: 'av-gross', role: 'img', 'aria-label': 'Dein Avatar' }, avatarNode(c, 240)));
    avatarKopf();
    knoepfe.forEach(({ b, k, i }) => b.setAttribute('aria-pressed', String(c[k] === i)));
    codeAus.value = avCode(c);
    sterneBox.textContent = `Du hast ${sternSumme()} ★ gesammelt. ${avNaechstes() ? `Noch ${avNaechstes().fehlt} ★ bis: ${avNaechstes().name}.` : 'Du hast alles freigeschaltet!'} Sterne bekommst du beim Üben: ab 70 % ★, ab 90 % ★★, bei 100 % ★★★ je Kapitel.`;
  }
  function setze(k, i) { c[k] = i; speichern(); zeichne(); }
  const sterneBox = h('p', { class: 'small' });
  const felderNode = AV_FELDER.map(g => h('section', { class: 'card av-gruppe' }, h('h2', null, g.gruppe),
    g.felder.map(f => h('div', { class: 'av-feld' }, h('h3', null, f.titel),
      h('div', { class: 'av-opt', role: 'group', 'aria-label': f.titel }, f.opt.map((o, i) => {
        const frei = avFrei(o);
        const b = h('button', { type: 'button', class: 'av-b' + (f.farbe ? ' sw' : ''), disabled: !frei, 'aria-pressed': 'false',
          title: frei ? o.n : `${o.n} – ab ${o.ab} ★`, 'aria-label': frei ? o.n : `${o.n}, gesperrt ab ${o.ab} Sternen`,
          onclick: () => setze(f.k, i) },
          f.farbe ? h('span', { class: 'sw-f', style: `background:${o.c}` }) : o.n, frei ? null : h('span', { class: 'lock' }, '🔒' + (f.farbe ? '' : ' ' + o.ab + ' ★')));
        knoepfe.push({ b, k: f.k, i });
        return b;
      }))))));
  const nameFeld = h('input', { type: 'text', maxlength: '14', value: c.name, placeholder: 'z. B. Mia', autocomplete: 'off', 'aria-label': 'Name deines Begleiters',
    oninput: e => { c.name = e.target.value.slice(0, 14); speichern(); } });
  const zufall = () => {
    AV_ALLE.forEach(f => { const frei = f.opt.map((o, i) => [o, i]).filter(([o]) => avFrei(o)); c[f.k] = frei[Math.floor(Math.random() * frei.length)][1]; });
    speichern(); zeichne();
  };
  const codeAus = h('input', { type: 'text', readonly: true, class: 'av-code', 'aria-label': 'Dein Avatar-Code', value: avCode(c), onfocus: e => e.target.select() });
  const codeEin = h('input', { type: 'text', class: 'av-code', placeholder: 'AV1-…', 'aria-label': 'Avatar-Code eingeben', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false' });
  const codeMsg = h('p', { class: 'hint', 'aria-live': 'polite' });
  /* Tasten erst zeigen, wenn das Feld angetippt wird */
  const tastenBei = (feld, opt) => {
    const pad = schreibtastatur(feld, opt);
    pad.hidden = true;
    feld.addEventListener('focus', () => { pad.hidden = false; });
    return pad;
  };
  const nameTasten = tastenBei(nameFeld, { nurAbc: true }), codeTasten = tastenBei(codeEin, {});
  app.append(h('p', { class: 'crumb' }, h('a', { href: '#/' }, '← Zurück zum Lernpfad')),
    h('div', { class: 'titelblock' }, h('h1', null, 'Dein Avatar'),
      h('p', { class: 'lead' }, 'Gestalte deinen Begleiter. Er begleitet dich durch die Kapitel und freut sich mit dir. Alles wird sofort gespeichert – nur in diesem Browser.')),
    h('div', { class: 'av-editor' },
      h('div', { class: 'av-links' }, vorschau,
        h('div', { class: 'card' }, h('h3', null, 'Name (freiwillig)'), nameFeld, nameTasten,
          h('div', { class: 'btnrow' },
            h('button', { type: 'button', class: 'btn', onclick: zufall }, '🎲 Zufällig'),
            h('button', { type: 'button', class: 'btn sec', onclick: () => { Object.assign(c, AV_STANDARD, { name: c.name }); speichern(); zeichne(); } }, 'Zurücksetzen')),
          sterneBox)),
      h('div', { class: 'av-rechts' }, felderNode,
        h('section', { class: 'card' }, h('h2', null, 'Avatar mitnehmen'),
          h('p', { class: 'small' }, 'Mit diesem Code kannst du deinen Avatar auf einem anderen Gerät oder Browser wiederherstellen.'),
          codeAus, h('div', { class: 'btnrow' }, h('button', { type: 'button', class: 'btn sec', onclick: e => copyText(codeAus.value, e.currentTarget) }, 'Code kopieren')),
          h('h3', null, 'Code eingeben'), codeEin, codeTasten,
          h('div', { class: 'btnrow' }, h('button', { type: 'button', class: 'btn', onclick: () => {
            const n = avCodeLesen(codeEin.value);
            if (!n) { codeMsg.textContent = 'Dieser Code passt nicht. Hast du ihn vollständig kopiert?'; return; }
            Object.assign(c, n); speichern(); zeichne(); codeMsg.textContent = ''; codeEin.value = '';
          } }, 'Avatar laden')), codeMsg))));
  zeichne();
}

