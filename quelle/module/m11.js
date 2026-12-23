Object.assign(BY.m11, {
inhalt: [
['Direkte und indirekte Proportion', P('<strong>Direkt proportional:</strong> y = k·x. Verdoppelt sich x, verdoppelt sich y. Der Quotient y : x bleibt gleich.') + P('<strong>Indirekt proportional:</strong> y = k/x. Verdoppelt sich x, halbiert sich y. Das Produkt x · y bleibt gleich. Beispiel: Ein Sack Vogelfutter reicht bei 3 Futterhäusern 4 Wochen, bei 6 Futterhäusern 2 Wochen. Der Graph ist eine Kurve (Hyperbel).') + svgKS({ x: [0, 10], y: [0, 12], dy: 2, f: [x => 12 / x] })],
['Quadratische Zusammenhänge', P('Die Fläche eines Quadrats A(a) = a² wächst nicht gleichmäßig: doppelte Seite, <strong>vierfache</strong> Fläche. Der Graph ist eine <strong>Parabel</strong>.') + svgKS({ x: [-4, 4], y: [-1, 10], f: [x => x * x] })],
['Modelle prüfen', P('Ein mathematisches Modell vereinfacht. Frage immer: Passt die Art des Wachsens zur Situation? Ein Baum wächst nicht unbegrenzt linear, eine Fallbewegung ist quadratisch (nicht linear), und die Zeit für eine Arbeit hängt nicht beliebig indirekt proportional von der Zahl der Helfenden ab, weil sie einander irgendwann im Weg stehen.')]
],
merke: ul(['direkt: y = kx, y/x konstant.', 'indirekt: y = k/x, x·y konstant.', 'quadratisch: y = ax², doppeltes x → vierfaches y.', 'Modell immer mit dem Alltag vergleichen.']),
fehler: P('Jeder Zusammenhang „mehr führt zu mehr“ wird als direkte Proportion behandelt. Bei y = x² stimmt das nicht: doppelte Seite gibt die vierfache Fläche.'),
eltern: 'Fragen Sie: Was passiert mit dem einen Wert, wenn man den anderen verdoppelt?',
karten: [['Graph von y = x² heißt …', 'Parabel'], ['Graph von y = 12/x heißt …', 'Hyperbel'], ['x · y bleibt gleich: …', 'indirekt proportional'], ['y / x bleibt gleich: …', 'direkt proportional'], ['Seite verdoppeln, Quadratfläche wird …', 'vervierfacht'], ['Kante verdoppeln, Würfelvolumen wird …', 'verachtfacht'], ['Eine vereinfachte Beschreibung der Wirklichkeit heißt …', 'Modell'], ['Eine Gerade durch den Ursprung ist eine … Proportion', 'direkte'], ['Ist y = x² symmetrisch zur y-Achse?', 'ja'], ['Kann y = 6/x bei x = 0 berechnet werden?', 'nein']],
pool: [
N('5 Kilo Erdäpfel kosten 7 €. Was kosten 8 Kilo?', 11.2, '7 : 5 = 1,40 je kg.', { e: '€' }),
N('Ein Heuvorrat reicht 5 Ziegen 12 Tage lang. Wie viele Tage reicht er 15 Ziegen?', 4, 'Dreimal so viele Tiere, ein Drittel der Zeit.'),
N('6 Arbeiter brauchen 10 Tage. Wie lange brauchen 15 Arbeiter?', 4, '60 Arbeitstage : 15.'),
N('Quadrat: Seite 5 cm. Um welchen Faktor wächst die Fläche, wenn man die Seite verdreifacht?', 9, '3² = 9.'),
N('f(x) = x². f(6) = ?', 36, '6².'), N('f(x) = 2x². f(−3) = ?', 18, '2 · 9.'), N('f(x) = 24/x. f(8) = ?', 3, '24 : 8.'),
N('Die Fallstrecke ist s = 5t² (s in m, t in s). Wie weit fällt ein Stein in 3 s?', 45, '5 · 9.', { e: 'm' }),
N('s = 5t². Wie lange dauert ein Fall aus 80 m?', 4, 't² = 16.', { e: 's' }),
A('Welcher Zusammenhang ist indirekt proportional?', ['Geschwindigkeit und Fahrzeit für eine feste Strecke', 'Menge und Preis', 'Seite und Umfang eines Quadrats', 'Alter und Körpergröße'], 'Doppelt so schnell, halbe Zeit.'),
A('Welcher Zusammenhang ist quadratisch?', ['Seitenlänge und Flächeninhalt eines Quadrats', 'Seitenlänge und Umfang', 'Benzinmenge und Preis', 'Zahl der Gäste und Anteil am Kuchen'], 'A = a².'),
A('Welche Gleichung gehört zum Graphen?', ['y = x²', 'y = x', 'y = 4/x', 'y = 2x'], 'Parabel durch (2 | 4).', { svg: svgKS({ x: [-3, 3], y: [-1, 8], f: [x => x * x] }) }),
W('Bei einer indirekten Proportion kann der Graph durch den Ursprung gehen.', false, 'Bei x = 0 ist k/x nicht definiert.'),
W('Bei y = x² haben x = 3 und x = −3 denselben Funktionswert.', true, 'Beide ergeben 9.'),
W('Wenn zwei Größen gleichzeitig größer werden, sind sie immer direkt proportional.', false, 'Sie können z. B. quadratisch zusammenhängen.'),
Z('Welche Art von Zusammenhang?', ['direkt', 'indirekt', 'quadratisch'], [['Zahl der Brötchen und Preis', 0], ['Zahl der Geschwister, die 24 € gleich teilen, und Anteil', 1], ['Radius und Kreisfläche', 2], ['Kilometer und Benzinverbrauch (gleichmäßig)', 0], ['Breite eines Rechtecks bei fester Fläche und Länge', 1]], 'Verdopple eine Größe und überlege, was mit der anderen passiert.'),
K('Klicke alle Tabellen an, die eine indirekte Proportion zeigen (x | y).', [['(2|12), (4|6), (8|3)', true], ['(2|4), (4|8), (8|16)', false], ['(1|20), (5|4), (10|2)', true], ['(1|1), (2|4), (3|9)', false]], 'Das Produkt x·y muss konstant sein.'),
S('Untersuche, ob eine Tabelle indirekt proportional ist.', ['Zahlenpaare ablesen', 'Für jedes Paar x · y berechnen', 'Produkte vergleichen', 'Gleiche Produkte: indirekt proportional'], 'Nur wenn alle Produkte gleich sind.'),
N('Eine Zuordnung ist indirekt proportional mit x · y = 36. Wie groß ist y für x = 9?', 4, '36 : 9.'),
N('Ein Würfel mit Kante 2 cm hat 8 cm³. Welches Volumen hat ein Würfel mit doppelter Kante?', 64, '4³ = 64, also das Achtfache.', { e: 'cm³' }),
O('Warum ist es kein gutes Modell, dass 60 Leute eine Torte 60-mal schneller verzieren als eine Person?', P('Indirekte Proportion nimmt an, dass alle ungestört gleichzeitig arbeiten. Rund um eine Torte haben aber nur wenige Platz, es gibt nicht genug Spritzbeutel, und manche Schichten müssen erst fest werden. Ab einer bestimmten Zahl hilft jede weitere Person nicht mehr. Das Modell gilt nur in einem kleinen Bereich.'), ['Modell nimmt Unmögliches an', 'Beispiel für eine Grenze']),
Gr('1 kg Äpfel kostet 2 €. Zeichne den Preis y (in €) für x Kilogramm als Gerade.', [{ name: 'g', k: 2, d: 0 }], { bereich: [-1, 10] }),
Gr('Ein Hahn füllt 3 Liter in der Minute. Zeichne die Menge y (in Litern) nach x Minuten.', [{ name: 'g', k: 3, d: 0 }], { bereich: [-1, 10] }),
Gr('Ein Schneemann ist 8 dm hoch und schrumpft in der Sonne je Stunde um 1 dm. Zeichne die Höhe y nach x Stunden.', [{ name: 'g', k: -1, d: 8 }], { bereich: [-1, 10] }),
Gr('Indirekte Proportion x · y = 12: Trage die Punkte für x = 2 (A), 3 (B), 4 (C) und 6 (D) ein.', [{ name: 'A', p: [2, 6] }, { name: 'B', p: [3, 4] }, { name: 'C', p: [4, 3] }, { name: 'D', p: [6, 2] }], { bereich: [-1, 10] })
],
gen: [
Gg('Proportion zeichnen', () => { const k = zpick([.5, 1, 1.5, 2, 3]), ware = zpick(['Semmel', 'Kugel Eis', 'Banane']); return Gr(`Eine ${ware} kostet ${fz(k, 2)} €. Zeichne den Preis y (in €) für x Stück als Gerade.`, [{ name: 'g', k, d: 0 }], { bereich: [-1, 10] }); }),
G('Indirekte Proportion', () => { const a = zi(2, 8), t = zi(2, 12), prod = a * t * zi(1, 3), tn = prod / a; const b = zpick(Array.from({ length: prod }, (_, i) => i + 1).filter(n => n !== a && prod % n === 0)); return N(`${a} Personen brauchen ${tn} Stunden. Wie lange brauchen ${b} Personen (gleiche Leistung)?`, prod / b, '', { e: 'h', s: [`Gesamtarbeit: ${a} · ${tn} = ${prod} Personenstunden`, `${prod} : ${b} = ${fz(prod / b)} h`] }); }),
G('Direkte Proportion', () => { const n = zi(2, 8), p = zi(2, 25) / 2, m = zi(9, 20); return N(`${n} Stück kosten ${fz(n * p, 2)} €. Was kosten ${m} Stück?`, m * p, '', { e: '€', s: [`Ein Stück: ${fz(n * p)} : ${n} = ${fz(p)} €`, `${m} · ${fz(p)} = ${fz(m * p)} €`] }); }),
G('Quadratisch', () => { const a = zi(2, 5), x = znz(-6, 6); return N(`f(x) = ${a}x². Berechne f(${fz(x)}).`, a * x * x, '', { s: [`${kl(x)}² = ${x * x}`, `${a} · ${x * x} = ${a * x * x}`] }); })
]
});
