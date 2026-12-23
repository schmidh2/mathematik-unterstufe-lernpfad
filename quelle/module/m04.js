Object.assign(BY.m04, {
inhalt: [
['Gleichartiges zusammenfassen und ausmultiplizieren', P('Nur <strong>gleichartige</strong> Glieder darf man addieren: 3x + 5x = 8x, aber 3x + 5x² bleibt stehen. Beim Ausmultiplizieren zweier Klammern trifft <strong>jedes Glied der ersten jedes Glied der zweiten</strong>:') + `<p class="formel">(a + b)·(c + d) = ac + ad + bc + bd</p>` + Bsp('Beispiel', ['(x + 3)(x − 5) = x² − 5x + 3x − 15 = x² − 2x − 15'])],
['Die drei binomischen Formeln', tab([['', 'Formel', 'Beispiel'], ['1.', '(a + b)² = a² + 2ab + b²', '(x + 4)² = x² + 8x + 16'], ['2.', '(a − b)² = a² − 2ab + b²', '(3x − 2)² = 9x² − 12x + 4'], ['3.', '(a + b)(a − b) = a² − b²', '(5 + y)(5 − y) = 25 − y²']]) + P('Das mittlere Glied 2ab wird am häufigsten vergessen. Du kannst es an einem Quadrat mit Seite a + b sehen: Es besteht aus a², b² und zwei Rechtecken a · b.') + svg(220, 190, '<path d="M20 20H170V170H20ZM120 20V170M20 120H170" class="g-l"/>' + sT(70, 75, 'a²') + sT(145, 75, 'ab') + sT(70, 150, 'ab') + sT(145, 150, 'b²') + sT(70, 14, 'a') + sT(145, 14, 'b') + sT(12, 75, 'a') + sT(12, 150, 'b'), 'Quadrat mit Seite a plus b')],
['Rückwärts: Herausheben und Faktorisieren', P('<strong>Herausheben:</strong> Steckt in jedem Glied derselbe Faktor, zieht man ihn vor die Klammer: 6x² + 9x = 3x(2x + 3). Kontrolle: wieder ausmultiplizieren.') + P('<strong>Mit den Formeln:</strong> x² − 49 = (x + 7)(x − 7) und x² + 10x + 25 = (x + 5)². Prüfe dafür: Sind das erste und letzte Glied Quadrate und ist das mittlere genau 2ab?') + P('Eingabe: Schreibe Hochzahlen mit ² (Knopf unter dem Feld) oder mit ^2.')]
],
merke: ul(['(a ± b)² = a² ± 2ab + b²', '(a + b)(a − b) = a² − b²', 'Herausheben: größten gemeinsamen Faktor vor die Klammer.', 'Kontrolle immer durch Ausmultiplizieren oder Einsetzen einer Zahl.']),
fehler: P('(x + 3)² = x² + 9. Es fehlt das Glied 2ab = 6x. Probe mit x = 1: links 16, rechts 10.'),
eltern: 'Lassen Sie Ihr Kind Ergebnisse mit x = 1 oder x = 2 nachprüfen: Beide Seiten müssen dieselbe Zahl ergeben.',
karten: [['(a + b)² = ?', 'a² + 2ab + b²'], ['(a − b)² = ?', 'a² − 2ab + b²'], ['(a + b)(a − b) = ?', 'a² − b²'], ['(x + 1)² = ?', 'x² + 2x + 1'], ['x² − 25 als Produkt?', '(x + 5)(x − 5)'], ['Gemeinsamen Faktor vor die Klammer ziehen heißt …', 'Herausheben'], ['Ein Term mit zwei Gliedern heißt …', 'Binom'], ['Umwandeln in ein Produkt heißt …', 'Faktorisieren'], ['Buchstaben, die für Zahlen stehen, heißen …', 'Variablen'], ['Die Zahl vor der Variable heißt …', 'Koeffizient'], ['Die kleine Hochzahl heißt …', 'Exponent']],
pool: [
T('Multipliziere aus: (x + 5)²', 'x^2+10x+25', '1. Formel: 2 · x · 5 = 10x.', { form: 'aus', q: '(x+5)^2' }),
T('Multipliziere aus: (y − 3)²', 'y^2-6y+9', '2. Formel.', { form: 'aus', q: '(y-3)^2' }),
T('Multipliziere aus: (x + 8)(x − 8)', 'x^2-64', '3. Formel.', { form: 'aus', q: '(x+8)(x-8)' }),
T('Multipliziere aus: (2a + 3)²', '4a^2+12a+9', '(2a)² = 4a² und 2 · 2a · 3 = 12a.', { form: 'aus', q: '(2a+3)^2' }),
T('Multipliziere aus: (3x − 4y)²', '9x^2-24xy+16y^2', '2 · 3x · 4y = 24xy.', { form: 'aus', q: '(3x-4y)^2' }),
T('Multipliziere aus: (x + 2)(x + 7)', 'x^2+9x+14', 'x² + 7x + 2x + 14.', { form: 'aus', q: '(x+2)(x+7)' }),
T('Multipliziere aus und fasse zusammen: (x + 3)² − (x − 3)²', '12x', 'Nur die mittleren Glieder bleiben: 6x + 6x.', { form: 'aus', q: '(x+3)^2-(x-3)^2' }),
T('Hebe heraus: 6x + 15', '3(2x+5)', 'Gemeinsamer Faktor 3.', { form: 'faktor', q: '6x+15' }),
T('Hebe heraus: 8a² − 12a', '4a(2a-3)', 'Faktor 4a.', { form: 'faktor', q: '8a^2-12a' }),
T('Zerlege: x² − 36', '(x+6)(x-6)', '3. Formel rückwärts.', { form: 'faktor', q: 'x^2-36' }),
T('Zerlege: x² + 14x + 49', '(x+7)^2', '1. Formel rückwärts: 2 · x · 7 = 14x.', { form: 'faktor', q: 'x^2+14x+49' }),
T('Zerlege: 4x² − 25', '(2x+5)(2x-5)', '(2x)² − 5².', { form: 'faktor', q: '4x^2-25' }),
N('Berechne geschickt mit der 3. Formel: 103 · 97', 9991, '(100 + 3)(100 − 3) = 10000 − 9.'),
N('Berechne geschickt: 51²', 2601, '(50 + 1)² = 2500 + 100 + 1.'),
A('Welcher Term ist gleich (a − b)²?', ['a² − 2ab + b²', 'a² − b²', 'a² + 2ab + b²', 'a² − ab + b²'], 'Mittleres Glied −2ab, b² ist positiv.'),
A('Was fehlt? x² + ▢ + 81 = (x + 9)²', ['18x', '9x', '81x', '2x'], '2 · x · 9 = 18x.'),
W('(x + 4)² = x² + 16', false, 'Es fehlt 8x.'),
W('(a − b)² = (b − a)²', true, 'Beide ergeben a² − 2ab + b².'),
W('3x + 4x² = 7x³', false, 'Verschiedene Potenzen kann man nicht addieren.'),
Z('Ordne gleichwertige Terme zu.', ['x² − 4', 'x² + 4x + 4', 'x² − 4x + 4'], [['(x+2)(x−2)', 0], ['(x+2)²', 1], ['(x−2)²', 2], ['(2−x)²', 2], ['(−x−2)²', 1]], 'Vorzeichen innerhalb eines Quadrats darf man gemeinsam drehen.'),
S('Multipliziere (2x − 5)² Schritt für Schritt.', ['Formel wählen: (a − b)² mit a = 2x, b = 5', 'a² = 4x²', '2ab = 20x, mit Minus', 'b² = 25, mit Plus', 'Ergebnis: 4x² − 20x + 25'], 'Erst a und b benennen, dann einsetzen.'),
O('Begründe die 3. binomische Formel: Multipliziere (a + b)(a − b) aus und fasse zusammen.', P('(a + b)(a − b) = a·a − a·b + b·a − b·b = a² − ab + ab − b² = a² − b². Die beiden mittleren Glieder heben sich auf.'), ['alle vier Teilprodukte', '−ab und +ab heben sich auf'], { vars: ['a', 'b'] }),
O('Zeige: Das Quadrat einer ungeraden Zahl ist immer ungerade. Schreibe die ungerade Zahl als 2n + 1.', P('Jede ungerade Zahl lässt sich als 2n + 1 schreiben. (2n + 1)² = 4n² + 4n + 1 = 2·(2n² + 2n) + 1. Das ist eine gerade Zahl plus 1, also ungerade.'), ['Ansatz 2n + 1', 'binomische Formel', 'Form 2·(…) + 1'], { vars: ['n'] })
],
gen: [
G('Binomische Formeln', () => { const a = zi(1, 5), b = znz(-9, 9), v = zpick(['x', 'y', 'a']), av = erst(a, v); return T(`Multipliziere aus: (${av} ${vz(b)})²`, poly([[a * a, v + '²'], [2 * a * b, v], [b * b, '']]), '', { form: 'aus', q: `(${av} ${vz(b)})^2`, s: [`(u ${b > 0 ? '+' : '−'} w)² mit u = ${av}, w = ${Math.abs(b)}`, `u² = ${erst(a * a, v + '²')}`, `2uw = ${erst(2 * a * Math.abs(b), v)}`, `w² = ${b * b}`, poly([[a * a, v + '²'], [2 * a * b, v], [b * b, '']])] }); }),
G('Zwei Klammern', () => { const a = znz(-9, 9), b = znz(-9, 9); return T(`Multipliziere aus: (x ${vz(a)})(x ${vz(b)})`, poly([[1, 'x²'], [a + b, 'x'], [a * b, '']]), '', { form: 'aus', q: `(x ${vz(a)})(x ${vz(b)})`, s: [`x² ${vz(b, 'x')} ${vz(a, 'x')} ${vz(a * b)}`, poly([[1, 'x²'], [a + b, 'x'], [a * b, '']])] }); }),
G('Herausheben', () => { const k = zi(2, 9); let a, b; do { a = zi(2, 9); b = znz(-9, 9); } while (ggt(a, b) > 1); return T(`Hebe den größten Faktor heraus: ${poly([[k * a, 'x'], [k * b, '']])}`, `${k}(${poly([[a, 'x'], [b, '']])})`, '', { form: 'faktor', q: poly([[k * a, 'x'], [k * b, '']]), s: [`Größter gemeinsamer Faktor von ${k * a} und ${Math.abs(k * b)}: ${k}`, `${k}(${poly([[a, 'x'], [b, '']])})`] }); }),
G('Rückwärts mit Formeln', () => { const a = zi(2, 12); if (Math.random() < .5) return T(`Zerlege in Faktoren: x² − ${a * a}`, `(x+${a})(x-${a})`, `x² − ${a}²`, { form: 'faktor', q: `x^2-${a * a}` }); const b = Math.random() < .5 ? a : -a; return T(`Schreibe als Quadrat: ${poly([[1, 'x²'], [2 * b, 'x'], [b * b, '']])}`, `(x ${vz(b)})²`, `Mittleres Glied: 2 · x · ${a}.`, { form: 'faktor', q: poly([[1, 'x²'], [2 * b, 'x'], [b * b, '']]) }); })
]
});
