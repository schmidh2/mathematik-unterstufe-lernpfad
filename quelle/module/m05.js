Object.assign(BY.m05, {
inhalt: [
['Was ist ein Bruchterm?', P('Steht eine Variable im Nenner, spricht man von einem <strong>Bruchterm</strong>, zum Beispiel ' + br('5', 'x − 2') + '. Durch null darf man nie dividieren. Deshalb gehört zu jedem Bruchterm eine <strong>Definitionsmenge</strong>: Welche Zahlen dürfen eingesetzt werden?') + Bsp('Beispiel', [`Bei ${br('5', 'x − 2')} wird der Nenner für x = 2 null. Also: x ≠ 2.`, `Bei ${br('1', 'x² − 9')} gilt x ≠ 3 und x ≠ −3.`])],
['Kürzen und erweitern', P('Kürzen darf man nur <strong>Faktoren</strong>, die in Zähler und Nenner vorkommen. Deshalb zuerst faktorisieren, dann kürzen:') + Bsp('Kürzen', [`${br('x² − 9', '3x + 9')} = ${br('(x+3)(x−3)', '3(x+3)')} = ${br('x − 3', '3')} für x ≠ −3`]) + P('Einzelne Summanden darfst du nicht streichen: In ' + br('x + 3', '3') + ' darfst du die 3 nicht wegstreichen.')],
['Addieren und Multiplizieren', P('Wie bei Zahlenbrüchen: Zum Addieren braucht man einen gemeinsamen Nenner, beim Multiplizieren rechnet man oben mal oben und unten mal unten, beim Dividieren mit dem Kehrwert.') + `<p class="formel">${br('2', 'x')} + ${br('3', '2x')} = ${br('4', '2x')} + ${br('3', '2x')} = ${br('7', '2x')}</p>` + P('Eingabe: Schreibe Brüche mit Schrägstrich und setze Klammern, zum Beispiel (x+1)/(x−2).')]
],
merke: ul(['Nenner ≠ 0: Definitionsmenge angeben.', 'Vor dem Kürzen faktorisieren.', 'Nur Faktoren kürzen, nie Summanden.', 'Addieren: gemeinsamer Nenner.']),
fehler: P(`Aus ${br('x + 6', 'x + 2')} wird fälschlich 3 („x gekürzt, 6 : 2“). Probe mit x = 1: 7/3, nicht 3. In Summen darf nichts gekürzt werden.`),
eltern: 'Fragen Sie immer zuerst: „Was darf man nicht einsetzen?“',
karten: [['Ein Term mit Variable im Nenner heißt …', 'Bruchterm'], ['Die erlaubten Einsetzungen bilden die …', 'Definitionsmenge'], ['Durch welche Zahl darf man nie dividieren?', 'null'], ['Definitionslücke von 1/(x − 4)?', 'x = 4'], ['Definitionslücke von 2/(x + 7)?', 'x = −7'], ['Zähler und Nenner durch denselben Faktor teilen heißt …', 'Kürzen'], ['Zähler und Nenner mit demselben Faktor multiplizieren heißt …', 'Erweitern'], ['Wie dividiert man durch einen Bruchterm?', 'mit dem Kehrwert multiplizieren'], ['Kürzen aus Summen ist …', 'verboten'], ['Kleinster gemeinsamer Nenner von 1/x und 1/(2x)?', '2x']],
pool: [
N(`Welche Zahl darf man in ${br('3', 'x − 5')} nicht einsetzen?`, 5, 'Dann wäre der Nenner null.'),
N(`Welche Zahl darf man in ${br('x', '2x + 8')} nicht einsetzen?`, -4, '2x + 8 = 0 für x = −4.'),
F(`Welche zwei Zahlen darf man in ${br('1', 'x² − 16')} nicht einsetzen?`, [['x₁ =', 4], ['x₂ =', -4]], 'x² = 16; die positive zuerst.'),
N(`Wert von ${br('2x + 1', 'x − 1')} für x = 4?`, 3, '9 : 3 = 3.'),
T(`Kürze: ${br('6x', '9')}`, '2x/3', 'Durch 3 kürzen.', { form: 'kurz', q: '6x/9' }),
T(`Kürze: ${br('12a²', '4a')} (a ≠ 0)`, '3a', 'Durch 4a kürzen.', { form: 'kurz', q: '12a^2/(4a)' }),
T(`Kürze: ${br('2x + 6', '2')}`, 'x+3', 'Erst herausheben: 2(x + 3).', { form: 'kurz', q: '(2x+6)/2' }),
T(`Kürze: ${br('x² − 4', 'x + 2')} (x ≠ −2)`, 'x-2', '(x + 2)(x − 2), dann kürzen.', { form: 'kurz', q: '(x^2-4)/(x+2)' }),
T(`Kürze: ${br('5x − 10', 'x² − 4x + 4')} (x ≠ 2)`, '5/(x-2)', '5(x − 2) / (x − 2)².', { form: 'kurz', q: '(5x-10)/(x^2-4x+4)' }),
T(`Berechne: ${br('3', 'x')} + ${br('5', 'x')}`, '8/x', 'Gleicher Nenner: Zähler addieren.', { form: 'kurz', q: '3/x+5/x' }),
T(`Berechne: ${br('1', 'x')} + ${br('1', '2x')}`, '3/(2x)', 'Nenner 2x.', { form: 'kurz', q: '1/x+1/(2x)' }),
T(`Berechne: ${br('4', 'a')} · ${br('a²', '8')}`, 'a/2', '4a² / 8a = a/2.', { form: 'kurz', q: '(4/a)*(a^2/8)' }),
T(`Berechne: ${br('x', '3')} : ${br('x²', '6')}`, '2/x', 'x/3 · 6/x².', { form: 'kurz', q: '(x/3)/(x^2/6)' }),
A(`Gekürzt ist ${br('x² + 3x', 'x')} (x ≠ 0) gleich …`, ['x + 3', 'x² + 3', '3x + x', '4'], 'x(x + 3) / x.'),
A('Für welches x ist 7/(3x − 12) nicht definiert?', ['x = 4', 'x = 12', 'x = −4', 'x = 0'], '3x = 12.'),
W(`${br('x + 5', '5')} = x + 1`, false, 'Nur Faktoren darf man kürzen.'),
W(`${br('5x + 5', '5')} = x + 1`, true, '5(x + 1) / 5.'),
W(`${br('1', 'x − 1')} ist für x = −1 nicht definiert.`, false, 'Die Lücke liegt bei x = 1.'),
Z('Welche Einschränkung gehört zu welchem Term?', ['x ≠ 0', 'x ≠ 3', 'x ≠ −3'], [['4/x', 0], ['x/(x−3)', 1], ['2/(x+3)', 2], ['1/(2x−6)', 1], ['5/(3x)', 0]], 'Nenner null setzen.'),
K('In welchen Brüchen darf man die x direkt kürzen?', [['(3x)/(5x)', true], ['(x+3)/(x+5)', false], ['x²/x', true], ['(x−1)/x', false], ['(2x)/(x·7)', true]], 'Nur wenn x Faktor in Zähler und Nenner ist.'),
S(`Vereinfache ${br('x² − 1', '2x + 2')} Schritt für Schritt.`, ['Definitionsmenge: x ≠ −1', 'Zähler zerlegen: (x+1)(x−1)', 'Nenner herausheben: 2(x+1)', 'Kürzen: (x−1)/2'], 'Zuerst die Einschränkung, denn nach dem Kürzen sieht man sie nicht mehr.'),
O(`Warum gilt ${br('x² − 1', 'x − 1')} = x + 1 nicht für alle x?`, P('Für x = 1 ist der linke Term nicht definiert (Division durch null), der rechte ergibt 2. Die Gleichheit gilt also nur für x ≠ 1.'), ['x = 1 als Ausnahme', 'Division durch null'], { vars: ['x'] })
],
gen: [
G('Definitionslücke', () => { const a = zi(2, 6), x = znz(-9, 9); return N(`Welche Zahl darf man in ${br('7', poly([[a, 'x'], [-a * x, '']]))} nicht einsetzen?`, x, '', { s: [`Nenner null setzen: ${poly([[a, 'x'], [-a * x, '']])} = 0`, `${a}x = ${fz(a * x)}`, `x = ${fz(x)}`] }); }),
G('Kürzen mit 3. Formel', () => { const a = zi(2, 9), p = Math.random() < .5 ? 1 : -1; return T(`Kürze: ${br('x² − ' + a * a, 'x ' + vz(p * a))}`, `x ${vz(-p * a)}`, '', { form: 'kurz', q: `(x^2-${a * a})/(x${p > 0 ? '+' : '-'}${a})`, s: [`x² − ${a * a} = (x + ${a})(x − ${a})`, `Faktor (x ${vz(p * a)}) kürzen`, `Ergebnis: x ${vz(-p * a)}`] }); }),
G('Addieren', () => { const a = zi(1, 9), b = zi(1, 9), k = zi(2, 5), z = a * k + b, [u, v] = bk(z, k); return T(`Berechne: ${br(a, 'x')} + ${br(b, k + 'x')}`, v === 1 ? `${u}/x` : `${u}/(${v}x)`, '', { form: 'kurz', q: `${a}/x+${b}/(${k}x)`, s: [`Gemeinsamer Nenner: ${k}x`, `${br(a * k, k + 'x')} + ${br(b, k + 'x')}`, `= ${br(z, k + 'x')}`] }); }),
G('Einsetzen', () => { const x = zi(3, 9), a = zi(2, 5), n = x - 2, w = zi(2, 9), b = w * n - a * x; return N(`Berechne ${br(poly([[a, 'x'], [b, '']]), 'x − 2')} für x = ${x}.`, w, '', { s: [`Zähler: ${a} · ${x} ${vz(b)} = ${w * n}`, `Nenner: ${x} − 2 = ${n}`, `${w * n} : ${n} = ${w}`] }); })
]
});
