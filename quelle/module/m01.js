Object.assign(BY.m01, {
inhalt: [
['Vom Flächeninhalt zur Seite', P('Ein quadratisches Beet hat 49 m². Wie lang ist eine Seite? Gesucht ist die positive Zahl, die mit sich selbst multipliziert 49 ergibt: 7. Man schreibt') + `<p class="formel">${wz('49')} = 7, weil 7² = 49 und 7 ≥ 0</p>` + P('Die Zahl unter dem Wurzelzeichen heißt <strong>Radikand</strong>. Die Quadratwurzel ist immer nicht negativ: Zwar ist auch (−7)² = 49, aber √49 bedeutet nur die 7. Die Gleichung x² = 49 hat dagegen zwei Lösungen, x = 7 und x = −7.') + P('Aus einer negativen Zahl kann man keine Quadratwurzel ziehen, denn ein Quadrat ist nie negativ.')],
['Quadratzahlen auswendig, Kommazahlen mit Gefühl', tab([['x', '11', '12', '13', '14', '15', '16', '17', '18', '19', '20', '25'], ['x²', '121', '144', '169', '196', '225', '256', '289', '324', '361', '400', '625']]) + P('Bei Dezimalzahlen halbiert sich die Zahl der Nachkommastellen: 1,44 hat zwei Stellen, √1,44 = 1,2 hat eine. Genauso √0,0049 = 0,07. Und bei Brüchen zieht man Zähler und Nenner einzeln: √(9/16) = 3/4.')],
['Wurzeln schätzen und eingrenzen', P('√50 ist keine ganze Zahl. Du findest sie durch Einschachteln: 7² = 49 und 8² = 64, also liegt √50 zwischen 7 und 8. Weil 50 ganz nah bei 49 ist, liegt sie knapp über 7.') + Bsp('Auf eine Nachkommastelle', ['7,0² = 49,00 (zu klein)', '7,1² = 50,41 (zu groß)', '7,05² = 49,70 (zu klein), also √50 ≈ 7,1'])],
['Die Kubikwurzel', P('Ein Würfel hat ein Volumen von 64 cm³. Welche Kantenlänge hat er? Gesucht ist die Zahl, die dreimal mit sich selbst multipliziert 64 ergibt: ∛64 = 4, weil 4³ = 64.') + P('Anders als bei der Quadratwurzel darf der Radikand hier negativ sein: ∛(−8) = −2, denn (−2)³ = −8. Wichtige Kubikzahlen: 1, 8, 27, 64, 125, 216, 343, 512, 729, 1000.')]
],
merke: ul(['√a ist die nicht negative Zahl, deren Quadrat a ist. Nur für a ≥ 0.', 'x² = a hat für a > 0 zwei Lösungen: √a und −√a.', '∛a ist die Zahl, deren dritte Potenz a ist, auch für negative a.', 'Zum Schätzen zwischen zwei Quadratzahlen einschachteln.']),
fehler: P('√(9 + 16) wird als 3 + 4 = 7 gerechnet. Richtig: zuerst addieren, dann Wurzel ziehen: √25 = 5. Die Wurzel darf man nicht auf Summanden aufteilen.'),
eltern: 'Fragen Sie die Quadratzahlen bis 25² durcheinander ab, das spart in den Aufgaben viel Zeit.',
karten: [['Die Zahl unter dem Wurzelzeichen heißt …', 'Radikand'], ['√144 = ?', '12'], ['√225 = ?', '15'], ['√0,25 = ?', '0,5'], ['∛125 = ?', '5'], ['∛(−27) = ?', '−3'], ['Lösungen von x² = 81?', '9 und −9'], ['13² = ?', '169'], ['17² = ?', '289'], ['Wie heißt die Umkehrung des Quadrierens?', 'Wurzelziehen'], ['Wie heißt eine Zahl mit ganzzahliger Wurzel?', 'Quadratzahl'], ['Wie heißt 2³ = 8 in Worten: 8 ist die … von 2', 'dritte Potenz']],
pool: [
N('√81 = ?', 9, '9² = 81.'), N('√196 = ?', 14, '14² = 196.'), N('√400 = ?', 20, '20² = 400.'), N('√1,69 = ?', 1.3, '1,3² = 1,69.'), N('√0,09 = ?', .3, '0,3² = 0,09 (nicht 0,03).'),
N(`√${br(25, 49)} = ?`, 5 / 7, 'Zähler und Nenner einzeln: 5/7.', { r: 3, zeig: '5/7' }), N('√2500 = ?', 50, '50² = 2500.'), N('∛216 = ?', 6, '6³ = 216.'), N('∛1000 = ?', 10, '10³ = 1000.'), N('∛(−64) = ?', -4, '(−4)³ = −64.'), N('∛0,008 = ?', .2, '0,2³ = 0,008.'),
F('Gib beide Lösungen von x² = 121 an.', [['x₁ =', 11], ['x₂ =', -11]], 'Positive zuerst eingeben: 11 und −11.'),
N('Ein quadratischer Platz hat 324 m². Wie lang ist eine Seite?', 18, '18² = 324.', { e: 'm' }),
N('Ein Würfel fasst 27 dm³. Wie lang ist eine Kante?', 3, '∛27 = 3.', { e: 'dm' }),
A('Zwischen welchen ganzen Zahlen liegt √70?', ['zwischen 8 und 9', 'zwischen 7 und 8', 'zwischen 9 und 10', 'zwischen 35 und 36'], '8² = 64 und 9² = 81.'),
A('Zwischen welchen ganzen Zahlen liegt ∛100?', ['zwischen 4 und 5', 'zwischen 3 und 4', 'zwischen 5 und 6', 'zwischen 9 und 10'], '4³ = 64 und 5³ = 125.'),
A('Welche Aussage ist richtig?', ['√36 = 6', '√36 = ±6', '√36 = 18', '√36 = −6'], 'Die Wurzel ist die nicht negative Zahl. Zwei Lösungen hat nur die Gleichung x² = 36.'),
W('√(−16) = −4', false, '(−4)² = +16. Aus negativen Zahlen gibt es keine Quadratwurzel.'),
W('√(9 + 16) = √9 + √16', false, 'Links steht √25 = 5, rechts 3 + 4 = 7.'),
W('Wird der Flächeninhalt eines Quadrats vervierfacht, verdoppelt sich die Seitenlänge.', true, '√(4·A) = 2·√A.'),
Z('Ordne die Wurzeln dem passenden Bereich zu.', ['zwischen 3 und 4', 'zwischen 5 und 6', 'zwischen 10 und 11'], [['√10', 0], ['√30', 1], ['√110', 2], ['√15', 0], ['∛130', 1]], 'Quadrat- bzw. Kubikzahlen davor und danach suchen.'),
K('Klicke alle Zahlen an, deren Quadratwurzel eine ganze Zahl ist.', [['64', true], ['32', false], ['100', true], ['1000', false], ['289', true], ['50', false]], '64 = 8², 100 = 10², 289 = 17².'),
S('Ordne der Größe nach, mit der kleinsten beginnend.', ['√3', '1,8', '∛8', '√5', '2,5'], '√3 ≈ 1,73, ∛8 = 2, √5 ≈ 2,24.'),
O('Warum hat die Gleichung x² = −9 keine Lösung (mit den Zahlen, die du kennst)?', P('Eine Zahl mal sich selbst hat immer gleiche Vorzeichen bei beiden Faktoren. Gleiche Vorzeichen ergeben ein positives Produkt, und 0² = 0. Ein Quadrat ist also nie negativ, deshalb kann x² nie −9 sein.'), ['positiv mal positiv = positiv', 'negativ mal negativ = positiv', 'Sonderfall 0'], { vars: ['x'] })
],
gen: [
G('Quadratwurzeln', () => { const n = zi(4, 30), k = zpick([1, 10, 100]); return N(`√${fz(n * n / (k * k))} = ?`, n / k, `Denn ${fz(n / k)}² = ${fz(n * n / (k * k))}.`); }),
G('Kubikwurzeln', () => { const n = znz(-10, 10); return N(`∛${kl(n ** 3)} = ?`, n, `Denn ${kl(n)}³ = ${fz(n ** 3)}.`); }),
G('Zwischen welchen Zahlen?', () => { const n = zi(3, 19), r = n * n + zi(1, 2 * n); return F(`√${r} liegt zwischen zwei aufeinanderfolgenden ganzen Zahlen. Welchen?`, [['von', n], ['bis', n + 1]], '', { s: [`Suche Quadratzahlen rund um ${r}.`, `${n}² = ${n * n} und ${n + 1}² = ${(n + 1) ** 2}`, `Also ${n} < √${r} < ${n + 1}.`] }); }),
G('Quadrat und Würfel', () => { if (Math.random() < .5) { const a = zi(5, 30); return N(`Ein Quadrat hat ${fz(a * a)} cm². Wie lang ist die Seite?`, a, '', { e: 'cm', s: ['A = a², also a = √A', `a = √${a * a} = ${a} cm`] }); } const a = zi(2, 10); return N(`Ein Würfel hat ${fz(a ** 3)} cm³. Wie lang ist eine Kante?`, a, '', { e: 'cm', s: ['V = a³, also a = ∛V', `a = ∛${a ** 3} = ${a} cm`] }); })
]
});
