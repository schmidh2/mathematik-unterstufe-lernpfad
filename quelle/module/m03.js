Object.assign(BY.m03, {
inhalt: [
['Zwei Regeln, mit denen man rechnen darf', `<p class="formel">${wz('a·b')} = ${wz('a')} · ${wz('b')} &nbsp; und &nbsp; ${wz('a/b')} = ${wz('a')} / ${wz('b')}</p>` + P('Sie gelten für a ≥ 0 und b ≥ 0 (beim Bruch b > 0). Mit ihnen kann man rechnen, ohne die Wurzel auszurechnen: √2 · √8 = √16 = 4, und √75 : √3 = √25 = 5.') + P('<strong>Für + und − gibt es so eine Regel nicht:</strong> √(9 + 16) = 5, aber √9 + √16 = 7.')],
['Teilweise die Wurzel ziehen', P('Suche im Radikanden die größte Quadratzahl als Faktor und ziehe sie heraus:') + Bsp('√72 vereinfachen', ['72 = 36 · 2', '√72 = √36 · √2 = 6√2']) + P('So lassen sich Wurzeln zusammenfassen, die vorher verschieden aussehen: √12 + √27 = 2√3 + 3√3 = 5√3. Zusammenfassen darfst du nur gleiche Wurzeln, so wie du 2x + 3x zusammenfasst.')],
['Näherungswerte und Runden', P('Taschenrechner liefern nur Näherungswerte: √2 ≈ 1,41. Rechnest du mit dem gerundeten Wert weiter, wächst der Fehler: 1,41² = 1,9881 statt 2. Deshalb gilt: <strong>so lange wie möglich mit dem genauen Wert rechnen und erst am Schluss runden.</strong>') + P('Zum Runden auf n Nachkommastellen schaust du die Stelle danach an: 0 bis 4 abrunden, 5 bis 9 aufrunden. 2,4495 auf zwei Stellen ist 2,45.')]
],
merke: ul(['√(a·b) = √a · √b, √(a/b) = √a / √b', '√(a + b) ist NICHT √a + √b', 'Teilweise Wurzelziehen: größte Quadratzahl herausholen, z. B. √50 = 5√2', 'Erst am Ende runden.']),
fehler: P('√50 wird zu 25√2. Richtig: Aus 25 wird beim Herausziehen die Wurzel, also 5: √50 = √25 · √2 = 5√2.'),
eltern: 'Überprüfen Sie Umformungen mit dem Taschenrechner: √72 und 6·√2 müssen dieselbe Anzeige geben.',
karten: [['√a · √b = ?', '√(a·b)'], ['√8 vereinfacht?', '2√2'], ['√18 vereinfacht?', '3√2'], ['√50 vereinfacht?', '5√2'], ['√27 vereinfacht?', '3√3'], ['√2 · √2 = ?', '2'], ['√2 · √8 = ?', '4'], ['Ein gerundeter Wert heißt …', 'Näherungswert'], ['3√5 + 4√5 = ?', '7√5'], ['Das Zeichen ≈ bedeutet …', 'ungefähr gleich']],
pool: [
N('√3 · √12 = ?', 6, '√36 = 6.'), N('√5 · √20 = ?', 10, '√100 = 10.'), N('√98 : √2 = ?', 7, '√49 = 7.'), N('√6 · √6 = ?', 6, 'Wurzel und Quadrat heben sich auf.'), N('(√11)² = ?', 11, 'Quadrieren macht das Wurzelziehen rückgängig.'),
N('√(36 · 49) = ?', 42, '6 · 7.'), N('√(100 − 64) = ?', 6, 'Zuerst subtrahieren: √36 = 6.'),
N('√2 ≈ ? (auf 2 Nachkommastellen)', 1.41, '√2 = 1,41421…', { r: 2 }), N('√10 ≈ ? (auf 3 Nachkommastellen)', 3.162, '√10 = 3,16228…', { r: 3 }), N('2 · √3 ≈ ? (auf 2 Nachkommastellen)', 3.464, '2 · 1,73205… = 3,4641…', { r: 2, zeig: '3,46' }),
N('√48 = a·√3. Wie groß ist a?', 4, '48 = 16 · 3.'), N('√200 = a·√2. Wie groß ist a?', 10, '200 = 100 · 2.'),
N('√12 + √27 = a·√3. Wie groß ist a?', 5, '2√3 + 3√3 = 5√3.'),
N('√75 − √12 = a·√3. Wie groß ist a?', 3, '5√3 − 2√3 = 3√3.'),
A('Vereinfache √45.', ['3√5', '9√5', '5√3', '15'], '45 = 9 · 5.'),
A('Welcher Term ist gleich 4√3?', ['√48', '√12', '√7', '√43'], '4√3 = √16 · √3 = √48.'),
A('Was ist größer?', ['3√2', '2√3', 'beide gleich', 'das hängt vom Runden ab'], '3√2 = √18 und 2√3 = √12.'),
W('√16 + √9 = √25', false, 'Links 7, rechts 5.'),
W('√(4a²) = 2a gilt für alle a ≥ 0.', true, '(2a)² = 4a² und 2a ≥ 0.'),
W('Wer früh rundet, bekommt am Ende das genauere Ergebnis.', false, 'Frühes Runden vergrößert den Fehler.'),
Z('Ordne gleiche Werte zu.', ['2√2', '3√2', '2√5'], [['√8', 0], ['√18', 1], ['√20', 2], ['√2 + √2', 0], ['√50 − √8', 1]], 'Überall teilweise die Wurzel ziehen.'),
K('Klicke alle richtigen Gleichungen an.', [['√2·√3 = √6', true], ['√2+√3 = √5', false], ['√20 : √5 = 2', true], ['√(9·x²) = 3x (x ≥ 0)', true], ['√10 − √6 = 2', false]], 'Nur · und : darf man unter eine Wurzel ziehen.'),
S('Bringe das Vereinfachen von √288 in die richtige Reihenfolge.', ['Größten Quadratfaktor suchen: 288 = 144 · 2', 'Aufteilen: √144 · √2', 'Wurzel ziehen: 12 · √2', 'Ergebnis: 12√2 ≈ 16,97'], '144 = 12².'),
O('Zeige mit einem Zahlenbeispiel und in Worten, dass √(a + b) im Allgemeinen nicht √a + √b ist.', P('Beispiel a = 9, b = 16: √(9 + 16) = √25 = 5, aber √9 + √16 = 3 + 4 = 7. Allgemein gilt für a, b > 0: (√a + √b)² = a + 2√(ab) + b. Das ist größer als a + b, deshalb ist √a + √b größer als √(a + b).'), ['Zahlenbeispiel mit zwei verschiedenen Ergebnissen', 'Schlussfolgerung: Wurzel nicht auf Summanden aufteilen'], { vars: ['a', 'b'] })
],
gen: [
G('Teilweise Wurzelziehen', () => { const a = zi(2, 9), b = zpick([2, 3, 5, 6, 7, 10, 11]); return N(`√${a * a * b} = a · √${b}. Wie groß ist a?`, a, '', { s: [`${a * a * b} = ${a * a} · ${b}`, `√${a * a * b} = √${a * a} · √${b}`, `= ${a}√${b}`] }); }),
G('Wurzeln zusammenfassen', () => { const b = zpick([2, 3, 5]), a = zi(2, 7), c = zi(1, a - 1), m = Math.random() < .5 ? 1 : -1; return N(`√${a * a * b} ${m > 0 ? '+' : '−'} √${c * c * b} = a · √${b}. Wie groß ist a?`, a + m * c, '', { s: [`√${a * a * b} = ${a}√${b}`, `√${c * c * b} = ${c === 1 ? '' : c}√${b}`, `${a}√${b} ${m > 0 ? '+' : '−'} ${c}√${b} = ${a + m * c}√${b}`] }); }),
G('Produkt und Quotient', () => { const a = zpick([2, 3, 5, 6, 7]), k = zi(2, 8); return Math.random() < .5 ? N(`√${a} · √${a * k * k} = ?`, a * k, `√(${a} · ${a * k * k}) = √${a * a * k * k} = ${a * k}`) : N(`√${a * k * k} : √${a} = ?`, k, `√(${a * k * k} : ${a}) = √${k * k} = ${k}`); }),
G('Näherungswert', () => { let n; do n = zi(2, 300); while (Number.isInteger(Math.sqrt(n))); return N(`√${n} ≈ ? (Taschenrechner, 2 Nachkommastellen)`, Math.sqrt(n), `√${n} = ${fz(Math.sqrt(n), 5)}…`, { r: 2 }); })
]
});
