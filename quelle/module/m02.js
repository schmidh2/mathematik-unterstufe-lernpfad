Object.assign(BY.m02, {
inhalt: [
['Die Zahlenbereiche', P('Im Laufe der Schule ist dein Zahlenvorrat gewachsen:') + tab([['Bereich', 'Zeichen', 'Beispiele'], ['natürliche Zahlen', 'ℕ', '0, 1, 2, 3, …'], ['ganze Zahlen', 'ℤ', '…, −2, −1, 0, 1, 2, …'], ['rationale Zahlen', 'ℚ', '−3/4, 0,2, 7, 0,333…'], ['reelle Zahlen', 'ℝ', 'alle rationalen Zahlen und √2, π, …']]) + P('Jeder Bereich enthält den vorigen: Jede natürliche Zahl ist auch ganz, jede ganze Zahl auch rational (7 = 7/1), jede rationale auch reell.')],
['Woran erkennt man rationale Zahlen?', P('Eine rationale Zahl kann als Bruch zweier ganzer Zahlen geschrieben werden. Ihre Dezimaldarstellung <strong>bricht ab</strong> (3/8 = 0,375) oder ist <strong>periodisch</strong> (2/11 = 0,181818…).') + P('Eine <strong>irrationale</strong> Zahl lässt sich nicht als Bruch schreiben. Ihre Dezimaldarstellung geht unendlich weiter, ohne sich periodisch zu wiederholen. Beispiele: √2 = 1,41421356…, √3, π = 3,14159265…, aber auch die Zahl 0,101001000100001… (immer eine Null mehr).') + P('Achtung: Nicht jede Wurzel ist irrational. √9 = 3 und √0,25 = 0,5 sind rational.')],
['Warum √2 kein Bruch ist', P('Angenommen, √2 wäre ein vollständig gekürzter Bruch p/q. Dann wäre p² = 2 · q². Also ist p² gerade, damit ist auch p gerade, etwa p = 2k. Eingesetzt: 4k² = 2q², also q² = 2k². Dann ist auch q gerade. Aber wenn p und q beide gerade sind, war der Bruch nicht gekürzt. Das ist ein Widerspruch, also gibt es keinen solchen Bruch.')],
['Die Zahlengerade ohne Lücken', P('Zeichne ein Quadrat mit Seite 1. Seine Diagonale hat die Länge √2. Trägst du sie mit dem Zirkel auf der Zahlengeraden ab, triffst du einen Punkt, an dem keine rationale Zahl liegt. Erst die reellen Zahlen füllen die Zahlengerade lückenlos aus.') + svgZG({ min: 0, max: 3, step: 1, pts: [[Math.SQRT2, '√2'], [Math.sqrt(5), '√5']] })]
],
merke: ul(['ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ', 'rational: abbrechende oder periodische Dezimalzahl, als Bruch schreibbar.', 'irrational: unendlich und nicht periodisch.', 'Die reellen Zahlen füllen die Zahlengerade lückenlos.']),
fehler: P('„Jede Wurzel ist irrational“ oder „jede unendliche Dezimalzahl ist irrational“. Beides ist falsch: √16 = 4 ist rational, und 1/3 = 0,333… ist unendlich, aber periodisch, also rational.'),
eltern: 'Ihr Kind soll bei jeder Zahl begründen: Bruch möglich? Periode? Dann ist sie rational.',
karten: [['Das Zeichen ℕ steht für die … Zahlen.', 'natürlichen'], ['Zahlen, die kein Bruch sind, heißen …', 'irrational'], ['Zahlen, die als Bruch schreibbar sind, heißen …', 'rational'], ['Alle Zahlen auf der Zahlengeraden heißen …', 'reell'], ['Eine Dezimalzahl mit sich wiederholendem Ziffernblock heißt …', 'periodisch'], ['Ist π rational?', 'nein'], ['Ist √49 rational?', 'ja, 7'], ['Ist 0,272727… rational?', 'ja, 3/11'], ['Kleinster Bereich, der −5 enthält?', 'ℤ'], ['Kleinster Bereich, der −0,5 enthält?', 'ℚ'], ['Kleinster Bereich, der √3 enthält?', 'ℝ']],
pool: [
A('Welche Zahl ist irrational?', ['√7', '√64', '0,7', '7/9'], '√7 ist keine ganze Zahl und kein Bruch.'),
A('Welche Zahl ist rational?', ['√1,21', '√5', 'π', '2·π'], '√1,21 = 1,1.'),
A('Welcher ist der kleinste Zahlenbereich, in dem 6/3 liegt?', ['ℕ', 'ℤ', 'ℚ', 'ℝ'], '6/3 = 2 ist eine natürliche Zahl.'),
A('Welcher ist der kleinste Zahlenbereich, in dem −√25 liegt?', ['ℤ', 'ℕ', 'ℚ', 'ℝ'], '−√25 = −5.'),
A('0,101001000100001… (immer eine Null mehr) ist …', ['irrational', 'rational', 'eine ganze Zahl', 'periodisch'], 'Unendlich und ohne Periode.'),
W('Jede natürliche Zahl ist auch eine reelle Zahl.', true, 'ℕ liegt in ℝ.'),
W('Jede unendliche Dezimalzahl ist irrational.', false, 'Periodische Dezimalzahlen sind rational.'),
W('Die Summe zweier rationaler Zahlen ist immer rational.', true, 'Brüche addiert ergeben wieder einen Bruch.'),
W('Das Produkt zweier irrationaler Zahlen ist immer irrational.', false, 'Gegenbeispiel: √2 · √2 = 2.'),
W('Zwischen zwei rationalen Zahlen liegt immer noch eine rationale Zahl.', true, 'Etwa ihr Mittelwert.'),
W('√2 = 1,414213562', false, 'Das ist nur ein Näherungswert: √2 hat unendlich viele Stellen.'),
K('Klicke alle irrationalen Zahlen an.', [['√2', true], ['√4', false], ['π', true], ['0,5', false], ['∛8', false], ['√12', true], ['22/7', false]], '22/7 ist nur eine Näherung für π, selbst aber rational.'),
K('Klicke alle Zahlen an, die in ℤ liegen.', [['−8', true], ['√81', true], ['1,5', false], ['−∛27', true], ['√2', false], ['12/4', true]], '√81 = 9, −∛27 = −3, 12/4 = 3.'),
Z('Ordne jeder Zahl den kleinsten passenden Bereich zu.', ['ℕ', 'ℤ', 'ℚ', 'ℝ (irrational)'], [['√100', 0], ['−4', 1], ['0,6', 2], ['√10', 3], ['−9/3', 1], ['1/7', 2]], 'Zuerst ausrechnen, dann einordnen.'),
S('Ordne von klein nach groß.', ['−√2', '−1,4', '0', '√0,5', '1,5', '√3'], '−√2 ≈ −1,414 liegt links von −1,4. √0,5 ≈ 0,707.'),
S('Bringe den Beweis, dass √2 irrational ist, in die richtige Reihenfolge.', ['Annahme: √2 = p/q, vollständig gekürzt', 'Quadrieren: p² = 2q², also ist p gerade', 'p = 2k einsetzen: q² = 2k², also ist q gerade', 'Widerspruch: p/q war doch nicht gekürzt'], 'Das ist ein Beweis durch Widerspruch.'),
N('Schreibe 0,375 als gekürzten Bruch.', .375, '375/1000 = 3/8.', { zeig: '3/8' }),
N('Schreibe die periodische Zahl 0,7777… als Bruch.', 7 / 9, '10x − x = 7, also 9x = 7.', { r: 4, zeig: '7/9' }),
N('Welche Zahl liegt genau in der Mitte zwischen 1,4 und 1,5?', 1.45, '(1,4 + 1,5) : 2.'),
A('Wo liegt √5 ≈ 2,236 auf der Zahlengeraden?', ['zwischen 2,2 und 2,3', 'zwischen 2,4 und 2,5', 'zwischen 2,0 und 2,1', 'zwischen 2,5 und 2,6'], '2,2² = 4,84 und 2,3² = 5,29.'),
O('Erkläre, wie man √2 auf der Zahlengeraden konstruieren kann.', P('Über der Strecke von 0 bis 1 ein Quadrat mit Seitenlänge 1 zeichnen. Die Diagonale vom Nullpunkt aus hat die Länge √2 (Satz des Pythagoras: 1² + 1² = 2). Mit dem Zirkel im Nullpunkt einstechen, die Diagonale als Radius nehmen und einen Kreisbogen auf die Zahlengerade zeichnen.'), ['Einheitsquadrat', 'Diagonale hat Länge √2', 'Zirkel im Nullpunkt, Bogen auf die Gerade']),
O('Begründe: Ist 0,9999… (immer weiter Neunen) kleiner als 1 oder gleich 1?', P('Gleich 1. Setze x = 0,999…, dann ist 10x = 9,999…, also 10x − x = 9, daher 9x = 9 und x = 1. Außerdem gibt es zwischen 0,999… und 1 keine weitere Zahl.'), ['Antwort: gleich 1', 'Rechnung 10x − x oder 3 · 0,333… = 1'], { vars: ['x'] })
],
gen: [
G('Rational oder irrational?', () => { const n = zi(2, 200), q = Number.isInteger(Math.sqrt(n)); return A(`Ist √${n} rational oder irrational?`, q ? ['rational', 'irrational'] : ['irrational', 'rational'], q ? `√${n} = ${Math.sqrt(n)} ist eine natürliche Zahl.` : `${n} ist keine Quadratzahl, also ist √${n} irrational.`); }),
G('Bruch als Dezimalzahl', () => { const n = zpick([4, 5, 8, 20, 25, 40, 50]), z = zi(1, n - 1); return N(`Schreibe ${br(z, n)} als Dezimalzahl.`, z / n, `${z} : ${n} = ${fz(z / n)}`); }),
G('Periodische Zahl als Bruch', () => { const z = zi(1, 98), a = String(z).padStart(2, '0'); return N(`Schreibe 0,${a}${a}${a}… als Bruch.`, z / 99, '', { r: 5, zeig: bt(z, 99), s: [`x = 0,${a}${a}…`, `100x = ${z},${a}${a}…`, `100x − x = ${z}, also x = ${z}/99` + (ggt(z, 99) > 1 ? ` = ${bt(z, 99)}` : '')] }); })
]
});
