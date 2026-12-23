const gs = () => { const x = zi(-6, 6), y = zi(-6, 6); let a, b, c, d; do { a = znz(-4, 4); b = znz(-4, 4); c = znz(-4, 4); d = znz(-4, 4); } while (a * d - b * c === 0); return { x, y, a, b, c, d, e: a * x + b * y, f: c * x + d * y }; };
Object.assign(BY.m08, {
inhalt: [
['Zwei Bedingungen zugleich', P('Ein <strong>lineares Gleichungssystem</strong> besteht aus zwei Gleichungen mit denselben zwei Variablen. Gesucht ist ein Paar, das <strong>beide</strong> erfüllt. Zeichnerisch ist das der Schnittpunkt der zwei Geraden.') + svgKS({ x: [-1, 6], y: [-1, 7], f: [x => 6 - x, x => 2 * x], pts: [[2, 4, '(2|4)']] }) + P('Schneiden sich die Geraden, gibt es genau eine Lösung. Sind sie parallel, gibt es keine. Sind sie identisch, unendlich viele.')],
['Einsetzungsverfahren', Bsp('y = 2x und x + y = 6', ['Die erste Gleichung in die zweite einsetzen: x + 2x = 6', '3x = 6, x = 2, dann y = 2 · 2 = 4']) + P('Es passt gut, wenn eine Gleichung schon nach x oder y aufgelöst ist.')],
['Gleichsetzungsverfahren', Bsp('y = 3x − 1 und y = x + 5', ['3x − 1 = x + 5', '2x = 6, x = 3, y = 8'])],
['Additionsverfahren', P('Multipliziere so, dass eine Variable in beiden Gleichungen entgegengesetzte Zahlen hat, und addiere die Gleichungen.') + Bsp('2x + 3y = 13 und 4x − 3y = 5', ['Addieren: 6x = 18, x = 3', 'Einsetzen: 6 + 3y = 13, y = 7/3']) + P('Am Ende immer die Probe in <em>beiden</em> Gleichungen.')]
],
merke: ul(['Lösung erfüllt beide Gleichungen.', 'Geraden schneiden sich: eine Lösung; parallel: keine; gleich: unendlich viele.', 'Einsetzen, Gleichsetzen oder Addieren: das Günstigste wählen.', 'Probe in beiden Gleichungen.']),
fehler: P('Nach dem Finden von x wird y vergessen. Die Lösung ist immer ein Paar.'),
eltern: 'Fragen Sie nach der Probe: Passt das Paar auch in die zweite Gleichung?',
karten: [['Zwei Gleichungen mit zwei Variablen bilden ein …', 'Gleichungssystem'], ['Zeichnerisch ist die Lösung der …', 'Schnittpunkt'], ['Geraden parallel und verschieden: wie viele Lösungen?', 'keine'], ['Identische Geraden: wie viele Lösungen?', 'unendlich viele'], ['Ist y = … gegeben, nimmt man gern das …', 'Einsetzungsverfahren'], ['Beide nach y aufgelöst: …', 'Gleichsetzungsverfahren'], ['Entgegengesetzte Koeffizienten: …', 'Additionsverfahren'], ['Lösung von x + y = 4 und x − y = 2?', '(3 | 1)'], ['Die Kontrolle heißt …', 'Probe'], ['Parallele Geraden haben die gleiche …', 'Steigung']],
pool: [
F('Löse: x + y = 10 und x − y = 4', [['x =', 7], ['y =', 3]], 'Addieren: 2x = 14.'),
F('Löse: y = 2x und x + y = 9', [['x =', 3], ['y =', 6]], 'Einsetzen: 3x = 9.'),
F('Löse: y = x + 3 und y = 3x − 1', [['x =', 2], ['y =', 5]], 'Gleichsetzen: x + 3 = 3x − 1.'),
F('Löse: 2x + y = 7 und x − y = 2', [['x =', 3], ['y =', 1]], 'Addieren: 3x = 9.'),
F('Löse: x + 2y = 12 und x = y + 3', [['x =', 6], ['y =', 3]], '(y + 3) + 2y = 12.'),
F('Löse: 3x − 2y = 8 und x + 2y = 8', [['x =', 4], ['y =', 2]], 'Addieren: 4x = 16.'),
F('Löse: 2x + 3y = 1 und 4x − y = 9', [['x =', 2], ['y =', -1]], 'Zweite · 3, dann addieren: 14x = 28.'),
A('Wie viele Lösungen hat y = 2x + 1 und y = 2x − 3?', ['keine', 'genau eine', 'unendlich viele', 'zwei'], 'Gleiche Steigung, verschiedene Abschnitte.'),
A('Wie viele Lösungen hat x + y = 2 und 3x + 3y = 6?', ['unendlich viele', 'keine', 'genau eine', 'zwei'], 'Die zweite ist das Dreifache der ersten.'),
A('Wie viele Lösungen hat y = x und y = −x?', ['genau eine', 'keine', 'unendlich viele', 'zwei'], 'Sie schneiden sich im Ursprung.'),
W('(1 | 2) löst x + y = 3 und 2x − y = 0.', true, '1 + 2 = 3 und 2 − 2 = 0.'),
W('(2 | 1) löst x + y = 3 und 2x − y = 0.', false, '4 − 1 = 3, nicht 0.'),
F('Am Radweg zählt Ida Fahrräder (2 Räder) und Lastenräder (3 Räder): 22 Fahrzeuge, 51 Räder. Wie viele von jeder Art?', [['Fahrräder', 15], ['Lastenräder', 7]], 'f + l = 22 und 2f + 3l = 51.'),
F('Zwei Zahlen haben die Summe 50 und den Unterschied 14. Wie heißen sie?', [['größere', 32], ['kleinere', 18]], 'Addieren: 2x = 64.'),
F('3 Äpfel und 2 Bananen kosten 3,40 €, 1 Apfel und 2 Bananen 1,80 €. Preise?', [['Apfel (€)', .8], ['Banane (€)', .5]], 'Subtrahieren: 2a = 1,60.'),
F('Für ein Gartenfest: 3 große und 2 kleine Lampions kosten 31 €, 1 großer und 4 kleine kosten 27 €. Preise?', [['Groß (€)', 7], ['Klein (€)', 5]], 'g = 27 − 4k einsetzen.'),
A('3 Glasperlen und 1 Holzperle wiegen zusammen 11 Gramm, 1 Glasperle und 2 Holzperlen 7 Gramm. Welches System passt? (g: Masse einer Glasperle, h: Masse einer Holzperle)', ['3g + h = 11 und g + 2h = 7', 'g + h = 11 und g + h = 7', '3g + h = 7 und g + 2h = 11', '4g + 3h = 18 und g = h'], 'Jede Wägung ergibt eine Gleichung.'),
Z('Welches Verfahren bietet sich an?', ['Gleichsetzen', 'Einsetzen', 'Addieren'], [['y = 3x und y = 2x + 1', 0], ['x = 2y und 3x + y = 7', 1], ['4x + 3y = 1 und 2x − 3y = 5', 2], ['y = x − 4 und 5x + y = 8', 1], ['x = y + 1 und x = 4 − y', 0]], 'Auf die Form der Gleichungen achten.'),
S('Löse y = 4x − 5 und 2x + y = 7 schrittweise.', ['Einsetzen: 2x + 4x − 5 = 7', 'Zusammenfassen: 6x = 12', 'x = 2', 'y = 4·2 − 5 = 3', 'Probe: 2·2 + 3 = 7 ✓'], 'Erst x, dann y, dann Probe.'),
S('Löse mit dem Additionsverfahren: 3x + y = 11 und x − y = 1.', ['Gleichungen addieren', '4x = 12', 'x = 3', 'In x − y = 1 einsetzen: y = 2'], 'y fällt beim Addieren weg.'),
O('Ein Gleichungssystem besteht aus y = 2x + 1 und 4x − 2y = 6. Untersuche, wie viele Lösungen es hat, und begründe mit den Geraden.', P('4x − 2y = 6 umgeformt: y = 2x − 3. Beide Geraden haben die Steigung 2, aber verschiedene Abschnitte (1 und −3). Sie sind parallel, also gibt es keine Lösung.'), ['zweite Gleichung nach y umgeformt', 'gleiche Steigung, verschiedener Abschnitt', 'keine Lösung'], { vars: ['x', 'y'] }),
Gr('Löse grafisch: g: y = x + 1 und h: y = −x + 3. Zeichne beide Geraden und setze den Schnittpunkt S.', [{ name: 'g', k: 1, d: 1 }, { name: 'h', k: -1, d: 3 }, { name: 'S', p: [1, 2] }]),
Gr('Löse grafisch: g: y = 2x − 2 und h: y = −x + 4. Zeichne beide Geraden und setze den Schnittpunkt S.', [{ name: 'g', k: 2, d: -2 }, { name: 'h', k: -1, d: 4 }, { name: 'S', p: [2, 2] }]),
Gr('Löse grafisch: g: y = x − 3 und h: y = −2x + 3. Zeichne beide Geraden und setze den Schnittpunkt S.', [{ name: 'g', k: 1, d: -3 }, { name: 'h', k: -2, d: 3 }, { name: 'S', p: [2, -1] }]),
Gr('Löse grafisch: g: y = 0,5x + 1 und h: y = −x + 4. Zeichne beide Geraden und setze den Schnittpunkt S.', [{ name: 'g', k: 0.5, d: 1 }, { name: 'h', k: -1, d: 4 }, { name: 'S', p: [2, 2] }]),
Gr('Löse grafisch: g: x + y = 5 und h: x − y = 1. Zeichne beide Geraden und setze den Schnittpunkt S.', [{ name: 'g', k: -1, d: 5 }, { name: 'h', k: 1, d: -1 }, { name: 'S', p: [3, 2] }]),
Gr('Löse grafisch: g: y = −x − 1 und h: y = 2x + 5. Zeichne beide Geraden und setze den Schnittpunkt S.', [{ name: 'g', k: -1, d: -1 }, { name: 'h', k: 2, d: 5 }, { name: 'S', p: [-2, 1] }])
],
gen: [
Gg('Grafisch lösen', () => { const sx = zi(-3, 3), sy = zi(-3, 3), ks = shuffle([-2, -1, 1, 2]).filter(k => Math.abs(sy - k * sx) <= 5), [k1, k2] = ks.length > 1 ? ks : [1, -1], d1 = sy - k1 * sx, d2 = sy - k2 * sx; return Gr(`Löse grafisch: g: y = ${poly([[k1, 'x'], [d1, '']])} und h: y = ${poly([[k2, 'x'], [d2, '']])}. Zeichne beide Geraden und setze den Schnittpunkt S.`, [{ name: 'g', k: k1, d: d1 }, { name: 'h', k: k2, d: d2 }, { name: 'S', p: [sx, sy] }]); }),
G('System lösen', () => { const g = gs(); return F(`Löse: ${poly([[g.a, 'x'], [g.b, 'y']])} = ${fz(g.e)} und ${poly([[g.c, 'x'], [g.d, 'y']])} = ${fz(g.f)}`, [['x =', g.x], ['y =', g.y]], '', { chk: () => g.a * g.x + g.b * g.y === g.e && g.c * g.x + g.d * g.y === g.f, s: [`Erste Gleichung mit ${kl(g.d)}, zweite mit ${kl(g.b)} multiplizieren`, `Subtrahieren: ${erst(g.a * g.d - g.b * g.c, 'x')} = ${fz(g.e * g.d - g.f * g.b)}`, `x = ${fz(g.x)}`, `In die erste Gleichung einsetzen: y = ${fz(g.y)}`] }); }),
G('Gleichsetzen', () => { const x = zi(-5, 5), k1 = znz(-4, 4); let k2; do k2 = znz(-4, 4); while (k2 === k1); const d1 = zi(-6, 6), y = k1 * x + d1, d2 = y - k2 * x; return F(`Schnittpunkt von y = ${poly([[k1, 'x'], [d1, '']])} und y = ${poly([[k2, 'x'], [d2, '']])}`, [['x =', x], ['y =', y]], '', { s: [`Gleichsetzen: ${poly([[k1, 'x'], [d1, '']])} = ${poly([[k2, 'x'], [d2, '']])}`, `${erst(k1 - k2, 'x')} = ${fz(d2 - d1)}`, `x = ${fz(x)}, y = ${fz(y)}`], svg: svgKS({ x: [-6, 6], y: [-10, 10], dy: 2, f: [t => k1 * t + d1, t => k2 * t + d2] }) }); }),
G('Zahlenpaar', () => { const a = zi(5, 30), b = zi(1, a - 1); return F(`Zwei Zahlen haben die Summe ${a + b} und den Unterschied ${a - b}. Wie heißen sie?`, [['größere', a], ['kleinere', b]], '', { s: [`x + y = ${a + b} und x − y = ${a - b}`, `Addieren: 2x = ${2 * a}`, `x = ${a}, y = ${b}`] }); })
]
});
