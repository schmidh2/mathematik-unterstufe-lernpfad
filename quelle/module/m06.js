Object.assign(BY.m06, {
inhalt: [
['Die Waage im Gleichgewicht', P('Eine Gleichung ist wie eine Waage: Du darfst alles tun, solange du es auf <strong>beiden Seiten</strong> tust. Solche Schritte heißen <strong>Äquivalenzumformungen</strong>: dieselbe Zahl oder denselben Term addieren oder subtrahieren, oder beide Seiten mit derselben Zahl ≠ 0 multiplizieren oder durch sie dividieren.') + Bsp('Beispiel', ['5x − 7 = 2x + 8 &nbsp; | − 2x', '3x − 7 = 8 &nbsp; | + 7', '3x = 15 &nbsp; | : 3', 'x = 5 &nbsp; Probe: 5·5 − 7 = 18 und 2·5 + 8 = 18 ✓'])],
['Klammern, Brüche, Formeln', P('Löse zuerst Klammern auf und fasse jede Seite zusammen. Bei Brüchen multiplizierst du die ganze Gleichung mit dem gemeinsamen Nenner, dann verschwinden sie.') + Bsp('Mit Brüchen', [`${br('x', '2')} + ${br('x', '3')} = 10 &nbsp; | · 6`, '3x + 2x = 60, also x = 12']) + P('Formeln stellst du genauso um: aus A = a · b wird a = A : b.'), ],
['Manchmal keine oder unendlich viele Lösungen', P('Fällt x weg und bleibt etwas Falsches übrig (etwa 3 = 5), gibt es <strong>keine</strong> Lösung. Bleibt etwas Wahres übrig (etwa 4 = 4), ist <strong>jede</strong> Zahl eine Lösung.')],
['Textaufgaben in vier Schritten', ul(['1. Unbekannte benennen (x = …).', '2. Angaben in Terme übersetzen.', '3. Gleichung aufstellen und lösen.', '4. Probe am Text und Antwortsatz.'])]
],
merke: ul(['Auf beiden Seiten dasselbe tun.', 'Nicht mit 0 multiplizieren, nicht durch 0 dividieren.', 'Bei Brüchen: mit dem gemeinsamen Nenner multiplizieren.', 'Immer die Probe machen.']),
fehler: P('Beim Multiplizieren mit dem Nenner wird ein Glied vergessen: Aus x/2 + 1 = 5 wird x + 1 = 10. Richtig: x + 2 = 10. Jedes Glied wird multipliziert.'),
eltern: 'Setzen Sie das Ergebnis gemeinsam in die Ausgangsgleichung ein: Stimmen beide Seiten, ist alles richtig.',
karten: [['Umformungen, die die Lösung nicht ändern, heißen …', 'Äquivalenzumformungen'], ['Das Einsetzen zur Kontrolle heißt …', 'Probe'], ['Die gesuchte Größe nennt man die …', 'Unbekannte'], ['x + 7 = 3, x = ?', '−4'], ['−2x = 10, x = ?', '−5'], ['x/4 = 6, x = ?', '24'], ['Gleichung 0·x = 5 hat …', 'keine Lösung'], ['Gleichung 0·x = 0 hat …', 'unendlich viele Lösungen'], ['Menge aller Lösungen heißt …', 'Lösungsmenge'], ['Zwei Terme mit = verbunden heißen …', 'Gleichung']],
pool: [
N('Löse: 3x + 4 = 19', 5, '−4, dann : 3.', { chk: () => 3 * 5 + 4 === 19 }),
N('Löse: 7x − 12 = 4x + 9', 7, '3x = 21.'),
N('Löse: 2(x + 5) = 24', 7, 'x + 5 = 12.'),
N('Löse: 5 − 2x = 17', -6, '−2x = 12.'),
N('Löse: 3(2x − 1) = 4x + 11', 7, '6x − 3 = 4x + 11.'),
N(`Löse: ${br('x', '2')} + ${br('x', '3')} = 10`, 12, '· 6: 5x = 60.'),
N(`Löse: ${br('x − 1', '4')} = 3`, 13, '· 4: x − 1 = 12.'),
N('Löse: (x + 2)² = x² + 20', 4, 'x² + 4x + 4 = x² + 20, also 4x = 16.'),
N('Löse: 0,5x + 1,5 = 4', 5, '0,5x = 2,5.'),
A('Wie viele Lösungen hat 2(x + 3) = 2x + 6?', ['unendlich viele', 'keine', 'genau eine', 'genau zwei'], 'Beide Seiten sind immer gleich.'),
A('Wie viele Lösungen hat x + 4 = x − 1?', ['keine', 'eine', 'unendlich viele', 'fünf'], '4 = −1 ist falsch.'),
A('Welche Umformung ist nicht erlaubt?', ['beide Seiten mit 0 multiplizieren', 'auf beiden Seiten 3 addieren', 'beide Seiten durch 2 dividieren', 'auf beiden Seiten x abziehen'], 'Mit 0 geht die Information verloren.'),
N('Das Dreifache einer Zahl, vermehrt um 8, ergibt 35. Wie heißt die Zahl?', 9, '3x + 8 = 35.'),
N('Drei aufeinanderfolgende ganze Zahlen ergeben zusammen 72. Wie heißt die kleinste?', 23, 'x + (x+1) + (x+2) = 72.'),
N('Ein Rechteck hat 46 cm Umfang und ist um 5 cm länger als breit. Wie breit ist es?', 9, '2(b + b + 5) = 46, also 4b = 36.', { e: 'cm' }),
N('Anna ist dreimal so alt wie Ben. Zusammen sind sie 48. Wie alt ist Ben?', 12, '3b + b = 48.'),
N('Ein Zelt ist um 15 % billiger geworden und kostet jetzt 102 €. Wie viel kostete es vorher?', 120, '0,85 · x = 102.', { e: '€' }),
T('Stelle u = 2a + 2b nach a um: a = …', '(u-2b)/2', 'u − 2b = 2a, dann : 2.', { q: '(u-2b)/2' }),
T('Stelle A = a·h/2 nach h um: h = …', '2A/a', '· 2 und : a.', { q: '2A/a' }),
Z('Ordne jeder Gleichung die Lösung zu.', ['x = 2', 'x = −2', 'x = 4'], [['3x = 6', 0], ['x + 5 = 3', 1], ['2x − 3 = 5', 2], ['−4x = 8', 1], ['x/2 = 1', 0]], 'Jeweils umformen oder einsetzen.'),
S('Löse 4(x − 2) = 2x + 6 in der richtigen Reihenfolge.', ['Klammer auflösen: 4x − 8 = 2x + 6', '− 2x: 2x − 8 = 6', '+ 8: 2x = 14', ': 2: x = 7'], 'Klammer, x sammeln, Zahlen sammeln, teilen.'),
O('Erfinde zur Gleichung 2x + 10 = 40 eine Textaufgabe und löse sie.', P('Beispiel: Zwei gleich lange Leisten und ein 10 cm langes Reststück ergeben hintereinandergelegt 40 cm. Wie lang ist eine Leiste? 2x + 10 = 40, x = 15, eine Leiste ist 15 cm lang.'), ['x hat eine klare Bedeutung', 'die 2 und die 10 kommen im Text vor', 'Antwortsatz mit 15'], { vars: ['x'] })
],
gen: [
G('Gleichung lösen', () => { const x = znz(-9, 9), a = zi(3, 9), c = zi(1, a - 1), b = znz(-20, 20), d = (a - c) * x + b; return N(`Löse: ${poly([[a, 'x'], [b, '']])} = ${poly([[c, 'x'], [d, '']])}`, x, '', { chk: () => a * x + b === c * x + d, s: [`− ${erst(c, 'x')}: ${poly([[a - c, 'x'], [b, '']])} = ${fz(d)}`, `${vz(-b)}: ${erst(a - c, 'x')} = ${fz(d - b)}`, `: ${a - c}: x = ${fz(x)}`] }); }),
G('Mit Klammer', () => { const x = znz(-8, 8), a = zi(2, 7), b = znz(-9, 9), c = a * (x + b); return N(`Löse: ${a}(x ${vz(b)}) = ${fz(c)}`, x, '', { s: [`: ${a}: x ${vz(b)} = ${fz(x + b)}`, `x = ${fz(x)}`] }); }),
G('Mit Brüchen', () => { const a = zi(2, 5); let b = zi(2, 7); if (b === a) b++; const k = kgv(a, b), x = k * zi(1, 5), c = x / a + x / b; return N(`Löse: ${br('x', a)} + ${br('x', b)} = ${c}`, x, '', { s: [`Mit ${k} multiplizieren: ${k / a}x + ${k / b}x = ${c * k}`, `${k / a + k / b}x = ${c * k}`, `x = ${x}`] }); }),
G('Zahlenrätsel', () => { const x = zi(3, 30), f = zi(2, 6), s = zi(2, 25); return N(`Das ${f}-Fache einer Zahl, vermindert um ${s}, ergibt ${f * x - s}. Wie heißt die Zahl?`, x, '', { s: [`Ansatz: ${f}x − ${s} = ${f * x - s}`, `+ ${s}: ${f}x = ${f * x}`, `x = ${x}`] }); })
]
});
