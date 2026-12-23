Object.assign(BY.m13, {
inhalt: [
['Das Dreieck suchen', P('In fast jeder Figur versteckt sich ein rechtwinkeliges Dreieck. Vorgehen: (1) Skizze, (2) rechten Winkel markieren, (3) Hypotenuse benennen, (4) rechnen.')],
['Ebene Figuren', ul(['<strong>Rechteck:</strong> Diagonale d² = a² + b²', `<strong>Quadrat:</strong> d = a·${wz('2')}`, `<strong>Gleichschenkeliges Dreieck:</strong> Die Höhe halbiert die Basis c: h² = s² − (c/2)²`, `<strong>Gleichseitiges Dreieck:</strong> h = ${br('a', '2')}·${wz('3')}`, '<strong>Raute:</strong> Die Diagonalen halbieren einander rechtwinkelig: a² = (e/2)² + (f/2)²', '<strong>Trapez:</strong> Höhe abschneiden, dann ein rechtwinkeliges Dreieck an der schrägen Seite']) + svg(260, 160, '<path d="M20 130H240L130 20Z" class="g-fl"/><path d="M130 20V130" class="g-l2"/><path d="M130 118H142V130" class="g-l"/>' + sT(75, 70, 's') + sT(188, 70, 's') + sT(75, 148, 'c/2') + sT(188, 148, 'c/2') + sT(122, 90, 'h', 'end'), 'Gleichschenkeliges Dreieck mit Höhe')],
['Körper', P('<strong>Raumdiagonale eines Quaders:</strong> zuerst die Diagonale der Grundfläche (e² = a² + b²), dann d² = e² + c², also d² = a² + b² + c².') + svgQuader({ a: 'a', b: 'b', c: 'c', d: 'd' }) + P('<strong>Quadratische Pyramide:</strong> Für die Oberfläche braucht man die Höhe h<sub>a</sub> einer Seitenfläche: h<sub>a</sub>² = h² + (a/2)². Dann O = a² + 4 · a · h<sub>a</sub> / 2.')]
],
merke: ul(['Höhe halbiert beim gleichschenkeligen Dreieck die Basis.', 'Quadrat: d = a·√2.', 'Quader: d² = a² + b² + c².', 'Immer zuerst Skizze, dann rechtwinkeliges Dreieck markieren.']),
fehler: P('Beim gleichschenkeligen Dreieck wird mit c statt mit c/2 gerechnet. Die Höhe trifft die Basis in der Mitte.'),
eltern: 'Bitten Sie um eine Skizze mit markiertem rechten Winkel, bevor gerechnet wird.',
karten: [['Diagonale im Quadrat mit Seite a', 'a·√2'], ['Höhe im gleichseitigen Dreieck mit Seite a', 'a·√3/2'], ['Raumdiagonale im Quader', '√(a² + b² + c²)'], ['Die Höhe im gleichschenkeligen Dreieck halbiert die …', 'Basis'], ['Raumdiagonale im Würfel mit Kante a', 'a·√3'], ['Diagonalen der Raute stehen …', 'normal aufeinander'], ['Die Linie vom Eck zum gegenüberliegenden Eck eines Rechtecks heißt …', 'Diagonale'], ['Der senkrechte Abstand der Spitze von der Grundfläche heißt …', 'Höhe'], ['Körper mit quadratischer Grundfläche und Spitze', 'Pyramide'], ['Rechteckiger Körper mit 6 Rechtecken', 'Quader']],
pool: [
N('Rechteck 12 cm × 5 cm. Länge der Diagonale?', 13, '144 + 25 = 169.', { e: 'cm' }),
N('Quadrat mit Seite 10 cm. Diagonale (2 Stellen)?', 10 * Math.SQRT2, 'd = 10·√2.', { e: 'cm', r: 2, wurzel: 1 }),
N('Gleichschenkeliges Dreieck: s = 13 cm, c = 10 cm. Höhe?', 12, 'h² = 169 − 25 = 144.', { e: 'cm' }),
N('Dasselbe Dreieck (c = 10, h = 12): Flächeninhalt?', 60, 'A = c·h/2.', { e: 'cm²' }),
N('Gleichseitiges Dreieck mit a = 8 cm. Höhe (2 Stellen)?', 4 * Math.sqrt(3), 'h = 8·√3/2.', { e: 'cm', r: 2, wurzel: 1 }),
N('Raute mit Diagonalen e = 16 cm, f = 12 cm. Seite a?', 10, '8² + 6² = 100.', { e: 'cm' }),
N('Raute e = 16, f = 12: Flächeninhalt?', 96, 'A = e·f/2.', { e: 'cm²' }),
N('Quader 3 cm × 4 cm × 12 cm. Raumdiagonale?', 13, '9 + 16 + 144 = 169.', { e: 'cm', svg: svgQuader({ a: '3', b: '4', c: '12', d: '?' }) }),
N('Würfel mit a = 5 cm. Raumdiagonale (2 Stellen)?', 5 * Math.sqrt(3), 'd = 5·√3.', { e: 'cm', r: 2, wurzel: 1 }),
N('Quadratische Pyramide: a = 10 m, h = 12 m. Höhe der Seitenfläche?', 13, 'h_a² = 144 + 25.', { e: 'm' }),
N('Dieselbe Pyramide (a = 10, h_a = 13): Mantelfläche?', 260, '4 · 10·13/2.', { e: 'm²' }),
N('Trapez: parallele Seiten 14 cm und 8 cm, Schenkel je 5 cm. Höhe?', 4, 'Überstand 3 cm, h² = 25 − 9.', { e: 'cm' }),
N('Ein Fußballfeld ist 105 m × 68 m. Diagonale (1 Stelle)?', Math.sqrt(105 ** 2 + 68 ** 2), 'd = √(11025 + 4624).', { e: 'm', r: 1, wurzel: 1 }),
A('Welche Formel gilt für die Höhe eines gleichschenkeligen Dreiecks mit Schenkel s und Basis c?', ['h = √(s² − (c/2)²)', 'h = √(s² − c²)', 'h = √(s² + (c/2)²)', 'h = s − c/2'], 'Kathete aus Hypotenuse s und halber Basis.'),
A('Wie lang ist die Diagonale eines Quadrats mit Seite a?', ['a·√2', '2a', 'a·√3', 'a²'], 'd² = 2a².'),
W('Die Raumdiagonale eines Würfels ist länger als die Flächendiagonale.', true, '√3 > √2.'),
W('Ein 2,10 m langer Stab passt in einen Quader 1 m × 1 m × 1,5 m.', false, 'Raumdiagonale: √(1 + 1 + 2,25) ≈ 2,06 m.'),
Z('Welches Dreieck hilft?', ['Rechteck: Diagonale', 'Halbe Basis und Schenkel', 'Höhe und halbe Grundkante'], [['Länge einer Bildschirmdiagonale', 0], ['Höhe eines gleichschenkeligen Dreiecks', 1], ['Seitenhöhe einer Pyramide', 2], ['Leiter über die Diagonale eines Fensters', 0]], 'Skizze machen.'),
S('Berechne die Raumdiagonale eines Quaders.', ['Skizze und Kanten beschriften', 'Diagonale der Grundfläche: e² = a² + b²', 'Raumdiagonale: d² = e² + c²', 'Wurzel ziehen und Einheit angeben'], 'Zweimal Pythagoras.'),
K('In welchen Figuren braucht man die halbe Seite für die Höhe?', [['gleichschenkeliges Dreieck', true], ['gleichseitiges Dreieck', true], ['allgemeines Dreieck', false], ['Rechteck', false]], 'Nur bei Symmetrie halbiert die Höhe die Basis.'),
O('Begründe die Formel h = a·√3/2 für das gleichseitige Dreieck mit der Seitenlänge a und der Höhe h.', P('Die Höhe halbiert die Grundseite. Es entsteht ein rechtwinkeliges Dreieck mit Hypotenuse a, Kathete a/2 und Höhe h: h² = a² − a²/4 = 3a²/4, also h = a·√3/2.'), ['halbe Grundseite', 'Pythagoras', 'Wurzel aus 3a²/4'], { vars: ['a', 'h'] })
],
gen: [
G('Diagonale im Rechteck', () => { const [a, b, c] = tripel13(); return N(`Rechteck ${a} cm × ${b} cm. Diagonale?`, c, '', { e: 'cm', s: [`d² = ${a}² + ${b}² = ${c * c}`, `d = ${c} cm`] }); }),
G('Höhe im Dreieck', () => { const [p, h, s] = tripel13(); return N(`Gleichschenkeliges Dreieck: Schenkel ${s} cm, Basis ${2 * p} cm. Wie hoch ist es?`, h, '', { e: 'cm', s: [`Halbe Basis: ${p} cm`, `h² = ${s}² − ${p}² = ${h * h}`, `h = ${h} cm`] }); }),
G('Raumdiagonale', () => { const a = zi(2, 9), b = zi(2, 9), c = zi(2, 9), d = Math.sqrt(a * a + b * b + c * c); return N(`Quader ${a} × ${b} × ${c} cm. Raumdiagonale (2 Stellen)?`, d, '', { e: 'cm', r: 2, wurzel: 1, s: [`d² = a² + b² + c²`, `d² = ${a * a} + ${b * b} + ${c * c} = ${a * a + b * b + c * c}`, `d ≈ ${fz(d, 2)} cm`] }); })
]
});
function tripel13() { const [a, b, c] = zpick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]), k = zi(1, a < 6 ? 4 : 2); return [a * k, b * k, c * k]; }
