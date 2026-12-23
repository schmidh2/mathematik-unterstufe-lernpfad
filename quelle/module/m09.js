Object.assign(BY.m09, {
inhalt: [
['Zuordnung und Funktion', P('Eine Zuordnung verbindet Größen: jedem Tag eine Temperatur, jeder Anzahl ein Preis. Eine Zuordnung heißt <strong>Funktion</strong>, wenn zu jedem x <strong>genau ein</strong> y gehört. Man schreibt y = f(x).') + P('„Jeder Person ihre Körpergröße“ ist eine Funktion. „Jeder Körpergröße eine Person“ nicht, denn mehrere Personen sind gleich groß.')],
['Vier Darstellungen', ul(['<strong>Worte:</strong> „Das Doppelte der Zahl, plus 1.“', '<strong>Term:</strong> f(x) = 2x + 1', '<strong>Wertetabelle:</strong> x = 0, 1, 2 → y = 1, 3, 5', '<strong>Graph:</strong> Punkte (x | f(x)) im Koordinatensystem']) + P('Du solltest von jeder Form in jede andere wechseln können.')],
['Graphen lesen', P('Ablesen heißt: von einem Wert auf der Achse senkrecht zum Graphen, dann waagrecht zur anderen Achse. Ein Graph gehört zu einer Funktion, wenn <strong>jede senkrechte Linie ihn höchstens einmal trifft</strong> (Senkrechtentest).') + P('Beispiel: Eine Radtour als Zeit-Weg-Diagramm. Steiler Anstieg bedeutet schnelle Fahrt, waagrechtes Stück bedeutet Pause.') + svgKS({ x: [0, 6], y: [0, 60], dy: 10, xl: 'h', yl: 'km', f: [x => x < 2 ? 15 * x : x < 3 ? 30 : x < 5 ? 30 + 12 * (x - 3) : 54] })]
],
merke: ul(['Funktion: jedem x genau ein y.', 'f(3) heißt: x = 3 einsetzen.', 'Senkrechtentest: höchstens ein Schnittpunkt.', 'Waagrecht = keine Änderung, steil = schnelle Änderung.']),
fehler: P('f(−2) für f(x) = x² wird als −4 berechnet. Richtig: (−2)² = 4. Setze negative Zahlen in Klammern ein.'),
eltern: 'Lassen Sie Ihr Kind eine Kurve „erzählen“: Was passiert wann, wo geht es schnell, wo steht alles still?',
karten: [['Jedem x genau ein y: das ist eine …', 'Funktion'], ['Die Punkte (x | f(x)) bilden den …', 'Graphen'], ['Eine Liste zusammengehöriger Werte heißt …', 'Wertetabelle'], ['f(2) für f(x) = 3x − 1?', '5'], ['f(−3) für f(x) = x²?', '9'], ['Der Test mit der senkrechten Linie heißt …', 'Senkrechtentest'], ['Im Weg-Zeit-Diagramm heißt ein waagrechtes Stück …', 'Pause'], ['Der Wert auf der x-Achse heißt auch …', 'Argument'], ['Nullstelle: f(x) = ?', '0'], ['Unabhängige Größe liegt meist auf der … Achse', 'x-Achse']],
pool: [
N('f(x) = 2x + 3. Berechne f(4).', 11, '2 · 4 + 3.'), N('f(x) = x² − 1. Berechne f(−3).', 8, '9 − 1.'), N('f(x) = 10 − 3x. Berechne f(−2).', 16, '10 + 6.'), N('g(x) = 12/x. Berechne g(4).', 3, '12 : 4.'),
N('f(x) = 3x − 6. Für welches x ist f(x) = 0?', 2, '3x = 6. Das ist die Nullstelle.'),
N('f(x) = 2x + 1. Für welches x ist f(x) = 15?', 7, '2x = 14.'),
F('f(x) = x² − 4: Wo liegen die Nullstellen?', [['x₁ =', 2], ['x₂ =', -2]], 'x² = 4.'),
A('Welche Zuordnung ist eine Funktion?', ['jeder Ware ihr Preis', 'jedem Preis eine Ware', 'jeder Note ein Schüler', 'jeder Schuhgröße ein Mensch'], 'Jede Ware hat genau einen Preis.'),
A('Welche Gleichung beschreibt „Das Dreifache, vermindert um 2“?', ['y = 3x − 2', 'y = 2x − 3', 'y = 3(x − 2)', 'y = x³ − 2'], 'Erst verdreifachen, dann 2 abziehen.'),
A('Welche Tabelle gehört zu y = x + 4?', ['x: 0, 1, 2 → y: 4, 5, 6', 'x: 0, 1, 2 → y: 0, 4, 8', 'x: 0, 1, 2 → y: 4, 8, 12', 'x: 4, 5, 6 → y: 0, 1, 2'], 'Jeweils 4 dazu.'),
W('Ein Kreis im Koordinatensystem ist der Graph einer Funktion.', false, 'Eine senkrechte Linie kann ihn zweimal treffen.'),
W('Jede Gerade, die nicht senkrecht ist, ist der Graph einer Funktion.', true, 'Zu jedem x gehört genau ein y.'),
W('Bei einer Funktion darf zu verschiedenen x dasselbe y gehören.', true, 'Verboten ist nur: ein x mit zwei y.'),
N('Lies ab: Wie groß ist f(2)?', 3, 'Von x = 2 senkrecht zum Graphen.', { svg: svgKS({ x: [-1, 5], y: [-1, 6], f: [x => .5 * x + 2] }) }),
N('Für welches x ist f(x) = 4?', 2, 'Bei y = 4 waagrecht zum Graphen, dann nach unten.', { svg: svgKS({ x: [-1, 5], y: [-1, 7], f: [x => 2 * x] }) }),
N('Wie viele Kilometer sind nach 2 Stunden gefahren?', 30, 'Am Diagramm bei x = 2 ablesen.', { svg: svgKS({ x: [0, 4], y: [0, 50], dy: 10, xl: 'h', yl: 'km', f: [x => x < 2 ? 15 * x : x < 3 ? 30 : 30 + 20 * (x - 3)] }), e: 'km' }),
A('Was bedeutet das waagrechte Stück im Weg-Zeit-Diagramm?', ['Die Person bleibt stehen.', 'Sie fährt gleichmäßig schnell.', 'Sie fährt zurück.', 'Sie wird schneller.'], 'Der Weg ändert sich nicht.'),
N('Im Term V(s) = s³ (Würfelvolumen) ist V(5) = ?', 125, '5³.'),
Z('Verbinde Text und Term.', ['y = 2x', 'y = x + 2', 'y = x²', 'y = 2 − x'], [['das Doppelte', 0], ['um 2 mehr', 1], ['das Quadrat', 2], ['2 vermindert um die Zahl', 3], ['die Zahl mal 2', 0]], 'Die Reihenfolge der Rechnung beachten.'),
K('Klicke alle Wertepaare von f(x) = 2x − 1 an.', [['(0 | −1)', true], ['(1 | 1)', true], ['(2 | 4)', false], ['(3 | 5)', true], ['(−1 | −3)', true], ['(5 | 10)', false]], 'Einsetzen.'),
S('Zeichne den Graphen zu f(x) = x² − 2.', ['Wertetabelle anlegen', 'x-Werte wählen, auch negative', 'f(x) berechnen', 'Punkte eintragen und zu einer Kurve verbinden'], 'Erst rechnen, dann zeichnen.'),
O('Beschreibe eine Situation aus deinem Alltag, die eine Funktion ist, und eine, die keine ist. Begründe.', P('Funktion: Jedem Zeitpunkt wird die Außentemperatur an einem Ort zugeordnet, es gibt genau einen Wert. Keine Funktion: Jeder Temperatur wird der Zeitpunkt zugeordnet, denn 15 °C kann es mehrmals am Tag geben.'), ['je ein Beispiel', 'Begründung mit „genau ein“']),
Gr('Trage die Punkte A(3 | 2), B(−2 | 4), C(0 | −3) und D(−4 | −1) ein.', [{ name: 'A', p: [3, 2] }, { name: 'B', p: [-2, 4] }, { name: 'C', p: [0, -3] }, { name: 'D', p: [-4, -1] }]),
Gr('f(x) = 2x − 1. Trage die Punkte des Graphen für x = −1 (A), x = 0 (B) und x = 2 (C) ein.', [{ name: 'A', p: [-1, -3] }, { name: 'B', p: [0, -1] }, { name: 'C', p: [2, 3] }]),
Gr('f(x) = x² − 3. Trage die Punkte des Graphen für x = −2 (A), x = 0 (B) und x = 2 (C) ein.', [{ name: 'A', p: [-2, 1] }, { name: 'B', p: [0, -3] }, { name: 'C', p: [2, 1] }]),
Gr('f(x) = −x + 2. Trage die Punkte des Graphen für x = −2 (A), x = 1 (B) und x = 4 (C) ein.', [{ name: 'A', p: [-2, 4] }, { name: 'B', p: [1, 1] }, { name: 'C', p: [4, -2] }]),
Gr('Spiegle P(2 | 3): Trage den Spiegelpunkt an der x-Achse (A) und an der y-Achse (B) ein.', [{ name: 'A', p: [2, -3] }, { name: 'B', p: [-2, 3] }]),
Gr('f(x) = 0,5x + 1. Trage die Punkte des Graphen für x = −4 (A), x = 0 (B) und x = 4 (C) ein.', [{ name: 'A', p: [-4, -1] }, { name: 'B', p: [0, 1] }, { name: 'C', p: [4, 3] }])
],
gen: [
Gg('Punkte eintragen', () => { const pts = shuffle(Array.from({ length: 121 }, (_, i) => [i % 11 - 5, Math.floor(i / 11) - 5])).slice(0, 3); return Gr(`Trage die Punkte ${pts.map(([x, y], i) => `${'ABC'[i]}(${fz(x)} | ${fz(y)})`).join(', ')} ein.`, pts.map((p, i) => ({ name: 'ABC'[i], p }))); }),
G('Funktionswert', () => { const a = znz(-4, 4), b = zi(-8, 8), x = zi(-5, 5); return N(`f(x) = ${poly([[a, 'x'], [b, '']])}. Berechne f(${fz(x)}).`, a * x + b, '', { s: [`Einsetzen: ${a} · ${kl(x)} ${vz(b)}`, `= ${fz(a * x + b)}`] }); }),
G('Quadratisch einsetzen', () => { const x = znz(-6, 6), b = zi(-9, 9); return N(`f(x) = x² ${vz(b)}. Berechne f(${fz(x)}).`, x * x + b, '', { s: [`${kl(x)}² = ${x * x}`, `${x * x} ${vz(b)} = ${x * x + b}`] }); }),
G('Umkehrfrage', () => { const a = zi(2, 6), x = zi(-6, 9), b = zi(-9, 9); return N(`f(x) = ${poly([[a, 'x'], [b, '']])}. Für welches x ist f(x) = ${fz(a * x + b)}?`, x, '', { s: [`${a}x ${vz(b)} = ${fz(a * x + b)}`, `${a}x = ${fz(a * x)}`, `x = ${fz(x)}`] }); })
]
});
