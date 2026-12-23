const TRIPEL = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [9, 40, 41]];
const tripel = () => { const [a, b, c] = zpick(TRIPEL), k = zi(1, a < 8 ? 6 : 2); return Math.random() < .5 ? [a * k, b * k, c * k] : [b * k, a * k, c * k]; };
Object.assign(BY.m12, {
inhalt: [
['Katheten und Hypotenuse', P('In einem <strong>rechtwinkeligen</strong> Dreieck heißen die beiden Seiten, die den rechten Winkel bilden, <strong>Katheten</strong>. Die längste Seite liegt gegenüber dem rechten Winkel: die <strong>Hypotenuse</strong>.') + svgRW({ a: 'Kathete a', b: 'Kathete b', c: 'Hypotenuse c' })],
['Der Satz', `<p class="formel">a² + b² = c²</p>` + P('Die Quadrate über den beiden Katheten haben zusammen denselben Flächeninhalt wie das Quadrat über der Hypotenuse.') + svg(260, 260, '<polygon points="100,150 160,150 100,70" class="g-fl"/><rect x="100" y="150" width="60" height="60" class="g-fl"/><rect x="20" y="70" width="80" height="80" class="g-fl"/><polygon points="100,70 180,10 240,90 160,150" class="g-fl"/>' + sT(130, 186, 'b² = 9') + sT(60, 115, 'a² = 16') + sT(170, 82, 'c² = 25'), 'Quadrate über den Seiten eines 3-4-5-Dreiecks') + Bsp('Hypotenuse berechnen', ['a = 6 cm, b = 8 cm', 'c² = 36 + 64 = 100', 'c = √100 = 10 cm']) + Bsp('Kathete berechnen', ['c = 13 cm, a = 5 cm', 'b² = 169 − 25 = 144', 'b = 12 cm'])],
['Die Umkehrung', P('Gilt in einem Dreieck a² + b² = c² (c ist die längste Seite), dann ist es rechtwinkelig. So prüft man rechte Winkel auf Baustellen: 3 m, 4 m, 5 m.')],
['Ein Beweis durch Zerlegen', P('Lege vier gleiche Dreiecke in ein Quadrat mit der Seite a + b. Bei der einen Anordnung bleibt ein Quadrat mit der Seite c übrig, bei der anderen zwei Quadrate mit den Seiten a und b. In beiden Fällen ist die Restfläche dieselbe: c² = a² + b².')]
],
merke: ul(['a² + b² = c², c gegenüber dem rechten Winkel.', 'Kathete: a = √(c² − b²).', 'Umkehrung: Gleichung erfüllt → rechtwinkelig.', 'Typische Tripel: 3-4-5, 5-12-13, 8-15-17.']),
fehler: P('Bei der gesuchten Kathete wird addiert statt subtrahiert. Gegeben Hypotenuse 13 und Kathete 5: b² = 13² − 5², nicht 13² + 5². Die Hypotenuse ist immer die längste Seite.'),
eltern: 'Lassen Sie zuerst zeigen, wo der rechte Winkel ist, erst dann darf gerechnet werden.',
karten: [['Die längste Seite im rechtwinkeligen Dreieck heißt …', 'Hypotenuse'], ['Die zwei Seiten am rechten Winkel heißen …', 'Katheten'], ['Satz des Pythagoras', 'a² + b² = c²'], ['c zu a = 3, b = 4?', '5'], ['c zu a = 5, b = 12?', '13'], ['c zu a = 8, b = 15?', '17'], ['Gegeben c und a: b = ?', '√(c² − a²)'], ['Wo liegt die Hypotenuse?', 'gegenüber dem rechten Winkel'], ['Drei ganze Zahlen mit a² + b² = c² heißen …', 'pythagoräisches Tripel'], ['Der Winkel von 90° heißt …', 'rechter Winkel']],
pool: [
N('a = 6 cm, b = 8 cm. Wie lang ist c?', 10, '36 + 64 = 100.', { e: 'cm', svg: svgRW({ a: '6', b: '8', c: '?', v: .75 }) }),
N('c = 25 cm, a = 7 cm. Wie lang ist b?', 24, '625 − 49 = 576.', { e: 'cm' }),
N('a = 9 m, b = 12 m. Wie lang ist c?', 15, '81 + 144 = 225.', { e: 'm' }),
N('a = 2 cm, b = 3 cm. Wie lang ist c? (2 Stellen)', Math.sqrt(13), 'c = √13 ≈ 3,61.', { e: 'cm', r: 2, wurzel: 1 }),
N('c = 10 cm, b = 4 cm. Wie lang ist a? (2 Stellen)', Math.sqrt(84), '√84 ≈ 9,17.', { e: 'cm', r: 2, wurzel: 1 }),
A('Welches Dreieck ist rechtwinkelig?', ['9, 12, 15', '4, 5, 6', '6, 7, 9', '2, 3, 4'], '81 + 144 = 225.'),
A('Welches Dreieck ist rechtwinkelig?', ['20, 21, 29', '10, 11, 15', '5, 6, 8', '7, 9, 12'], '400 + 441 = 841.'),
W('Die Hypotenuse kann kürzer sein als eine Kathete.', false, 'Sie ist immer die längste Seite.'),
W('Ein Dreieck mit den Seiten 6, 8 und 10 ist rechtwinkelig.', true, '36 + 64 = 100.'),
W('Verdoppelt man alle Seiten eines rechtwinkeligen Dreiecks, ist es wieder rechtwinkelig.', true, '(2a)² + (2b)² = (2c)².'),
A('In einem Dreieck mit rechtem Winkel bei C ist die Hypotenuse …', ['die Seite c, gegenüber von C', 'die Seite a, gegenüber von A', 'die kürzeste Seite', 'die Seite, die mit C beginnt'], 'Gegenüber dem rechten Winkel.'),
T('Stelle den Satz für ein Dreieck mit Katheten u und v nach der Hypotenuse w um: w = …', '√(u^2+v^2)', 'w² = u² + v².', { q: '√(u^2+v^2)', zeig: '√(u² + v²)' }),
N('Ein 6,5 m langes Seil ist von der Spitze eines Zeltmasts zu einem Hering gespannt, der 2,5 m vom Mast entfernt im Boden steckt. Wie hoch ist der Mast?', 6, '42,25 − 6,25 = 36.', { e: 'm' }),
N('Eine Fahne ist 120 cm breit und 90 cm hoch. Wie lang ist die Diagonale?', 150, '14400 + 8100 = 22500.', { e: 'cm' }),
Z('Welche Gleichung gehört zu welcher Aufgabe? (c ist die Hypotenuse)', ['c = √(a² + b²)', 'a = √(c² − b²)', 'b = √(c² − a²)'], [['a und b gegeben', 0], ['c und b gegeben, gesucht a', 1], ['c und a gegeben, gesucht b', 2], ['Diagonale eines Rechtecks', 0]], 'Gesucht und gegeben unterscheiden.'),
K('Klicke alle pythagoräischen Tripel an.', [['(3, 4, 5)', true], ['(4, 5, 6)', false], ['(12, 16, 20)', true], ['(5, 12, 13)', true], ['(6, 7, 8)', false], ['(10, 24, 26)', true]], 'Prüfe a² + b² = c².'),
S('Berechne die Kathete b bei c = 17 und a = 8.', ['Formel: a² + b² = c²', 'Umstellen: b² = c² − a²', 'Einsetzen: b² = 289 − 64 = 225', 'Wurzel: b = 15'], 'Erst umstellen, dann rechnen.'),
O('Du hast nur ein Maßband. Beschreibe, wie du prüfst, ob die Ecke eines Beets rechtwinkelig ist.', P('Miss von der Ecke aus auf einer Seite a = 60 cm und auf der anderen b = 80 cm ab und markiere beide Punkte. Miss dann den Abstand c der Punkte. Bei c = 100 cm ist die Ecke rechtwinkelig, weil 60² + 80² = 100² (Umkehrung des Satzes). Bei jedem anderen Abstand ist sie es nicht.'), ['zwei Längen an den Seiten abmessen', 'Abstand der Punkte mit der Rechnung vergleichen', 'Begründung mit der Umkehrung'], { vars: ['a', 'b', 'c'] }),
O('Erkläre den Zerlegungsbeweis für a² + b² = c² in eigenen Worten (Katheten a und b, Hypotenuse c).', P('Zwei gleich große Quadrate mit der Seite a + b enthalten je vier gleiche rechtwinkelige Dreiecke. In einem Quadrat liegen die Dreiecke so, dass ein Quadrat c² übrig bleibt, im anderen so, dass a² und b² übrig bleiben. Da die Gesamtfläche und die vier Dreiecke gleich sind, gilt c² = a² + b².'), ['gleich große Quadrate', 'vier gleiche Dreiecke', 'Restflächen sind gleich'], { vars: ['a', 'b', 'c'] })
],
gen: [
G('Hypotenuse', () => { const [a, b, c] = tripel(); return N(`Katheten a = ${a} cm, b = ${b} cm. Wie lang ist c?`, c, '', { e: 'cm', svg: svgRW({ a: a + ' cm', b: b + ' cm', c: '?', v: a / b }), s: [`c² = a² + b²`, `c² = ${a * a} + ${b * b} = ${c * c}`, `c = √${c * c} = ${c} cm`] }); }),
G('Kathete', () => { const [a, b, c] = tripel(); return N(`Hypotenuse c = ${c} cm, Kathete a = ${a} cm. Wie lang ist b?`, b, '', { e: 'cm', svg: svgRW({ a: a + ' cm', b: '?', c: c + ' cm', v: a / b }), s: [`b² = c² − a²`, `b² = ${c * c} − ${a * a} = ${b * b}`, `b = √${b * b} = ${b} cm`] }); }),
G('Mit Näherung', () => { const a = zi(2, 9), b = zi(2, 9), c = Math.sqrt(a * a + b * b); return N(`Katheten ${a} cm und ${b} cm. Berechne die Hypotenuse (2 Stellen).`, c, '', { e: 'cm', r: 2, wurzel: 1, s: [`c² = ${a * a} + ${b * b} = ${a * a + b * b}`, `c = √${a * a + b * b} ≈ ${fz(c, 2)} cm`] }); }),
G('Rechtwinkelig oder nicht?', () => { const t = tripel(), ja = Math.random() < .5, s = ja ? t : [t[0], t[1], t[2] + zpick([-1, 1])]; return A(`Ist das Dreieck mit den Seiten ${s.join(', ')} rechtwinkelig?`, ja ? ['Ja', 'Nein'] : ['Nein', 'Ja'], `${s[0]}² + ${s[1]}² = ${s[0] ** 2 + s[1] ** 2}, die längste Seite zum Quadrat ist ${s[2] ** 2}.`); })
]
});
