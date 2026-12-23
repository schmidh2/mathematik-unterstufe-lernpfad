const urne = () => { const r = zi(2, 6), b = zi(2, 6), n = r + b; return { r, b, n }; };
Object.assign(BY.m19, {
inhalt: [
['Laplace: alle Ergebnisse gleich wahrscheinlich', `<p class="formel">P(E) = ${br('günstige Fälle', 'mögliche Fälle')}</p>` + P('Beim fairen Würfel: P(gerade Zahl) = 3/6 = 1/2. Eine Wahrscheinlichkeit liegt zwischen 0 (unmöglich) und 1 (sicher). Das <strong>Gegenereignis</strong> hat die Wahrscheinlichkeit 1 − P(E).') + P('Man kann Wahrscheinlichkeiten als Bruch (1/4), Dezimalzahl (0,25) oder Prozent (25 %) angeben.')],
['Zwei Stufen: das Baumdiagramm', P('In einer Urne liegen 3 rote und 2 blaue Kugeln. Zweimal wird gezogen, <strong>mit Zurücklegen</strong>:') + svgBaum([['R', '3/5'], ['B', '2/5']], [[['R', '3/5'], ['B', '2/5']], [['R', '3/5'], ['B', '2/5']]]) + ul(['<strong>Pfadregel (mal):</strong> Entlang eines Weges multiplizieren: P(RR) = 3/5 · 3/5 = 9/25.', '<strong>Summenregel (plus):</strong> Mehrere passende Wege addieren: P(genau eine rote) = 6/25 + 6/25 = 12/25.'])],
['Ohne Zurücklegen', P('Wird die Kugel nicht zurückgelegt, ändern sich die Wahrscheinlichkeiten in der zweiten Stufe: Nach einer roten sind nur noch 2 rote unter 4 Kugeln.') + svgBaum([['R', '3/5'], ['B', '2/5']], [[['R', '2/4'], ['B', '2/4']], [['R', '3/4'], ['B', '1/4']]]) + P('P(RR) = 3/5 · 2/4 = 3/10.')],
['Versuch und Theorie', P('Bei vielen Wiederholungen nähert sich die relative Häufigkeit der Wahrscheinlichkeit. Nach 5-mal Kopf ist Zahl bei der nächsten fairen Münze nicht wahrscheinlicher: Die Münze hat kein Gedächtnis.')]
],
merke: ul(['P = günstig : möglich (nur bei gleich wahrscheinlichen Fällen).', 'Entlang eines Pfades: mal.', 'Verschiedene Pfade: plus.', 'Gegenereignis: 1 − P.']),
fehler: P('Ohne Zurücklegen wird in der zweiten Stufe dieselbe Wahrscheinlichkeit verwendet. Nach dem ersten Zug sind eine Kugel weniger und eine Farbe seltener.'),
eltern: 'Zum Ausprobieren: zwei Münzen 40-mal werfen und zählen, wie oft „einmal Kopf, einmal Zahl“ vorkommt.',
karten: [['günstige : mögliche Fälle', 'Laplace-Wahrscheinlichkeit'], ['Alles, was nicht zum Ereignis gehört', 'Gegenereignis'], ['P eines unmöglichen Ereignisses', '0'], ['P eines sicheren Ereignisses', '1'], ['Zeichnung mit Ästen für mehrstufige Versuche', 'Baumdiagramm'], ['Entlang eines Pfades rechnet man …', 'mal'], ['Passende Pfade werden …', 'addiert'], ['Zurücklegen: Wahrscheinlichkeiten …', 'bleiben gleich'], ['Würfel: P(6)', '1/6'], ['Münze: P(Kopf)', '1/2'], ['Anteil bei vielen Versuchen', 'relative Häufigkeit']],
pool: [
N('Fairer Würfel: P(Zahl größer als 4)?', 1 / 3, '5 und 6 von 6.', { w: 1, zeig: '1/3' }),
N('Fairer Würfel: P(Primzahl)?', .5, '2, 3, 5.', { w: 1, zeig: '1/2' }),
N('Skatblatt mit 32 Karten, 4 Asse. P(Ass)?', .125, '4/32.', { w: 1, zeig: '1/8' }),
N('Glücksrad mit 8 gleichen Feldern, 3 sind rot. P(nicht rot)?', .625, '1 − 3/8.', { w: 1, zeig: '5/8' }),
N('Zwei Münzen: P(zweimal Kopf)?', .25, '1/2 · 1/2.', { w: 1, zeig: '1/4' }),
N('Zwei Münzen: P(genau einmal Kopf)?', .5, 'KZ und ZK.', { w: 1, zeig: '1/2' }),
N('Zwei Münzen: P(mindestens einmal Kopf)?', .75, '1 − P(ZZ).', { w: 1, zeig: '3/4' }),
N('Urne 3 rot, 2 blau, mit Zurücklegen: P(zweimal blau)?', 4 / 25, '2/5 · 2/5.', { w: 1, zeig: '4/25' }),
N('Urne 3 rot, 2 blau, ohne Zurücklegen: P(zweimal blau)?', .1, '2/5 · 1/4.', { w: 1, zeig: '1/10' }),
N('Urne 3 rot, 2 blau, ohne Zurücklegen: P(eine rot, eine blau)?', .6, '3/5·2/4 + 2/5·3/4.', { w: 1, zeig: '3/5' }),
N('Zwei Würfel: P(Augensumme 7)?', 1 / 6, '6 von 36 Paaren.', { w: 1, zeig: '1/6' }),
N('Zwei Würfel: P(Pasch)?', 1 / 6, '6 von 36.', { w: 1, zeig: '1/6' }),
N('Zwei Würfel: P(zweimal eine 6)?', 1 / 36, '1/6 · 1/6.', { w: 1, zeig: '1/36' }),
A('Eine faire Münze zeigte 5-mal Kopf. Wie wahrscheinlich ist beim 6. Wurf Zahl?', ['1/2', 'größer als 1/2', 'kleiner als 1/2', '1'], 'Die Münze erinnert sich nicht.'),
W('Ein Ereignis kann die Wahrscheinlichkeit 1,2 haben.', false, 'Wahrscheinlichkeiten liegen zwischen 0 und 1.'),
W('Bei Ziehen mit Zurücklegen sind die Stufen unabhängig.', true, 'Die Urne ist jedes Mal gleich.'),
W('P(E) + P(Gegenereignis) = 1.', true, 'Eines von beiden tritt ein.'),
Z('Ordne der Wahrscheinlichkeit zu.', ['unmöglich', 'eher unwahrscheinlich', 'sicher'], [['mit einem Würfel eine 7', 0], ['zweimal eine 6', 1], ['Zahl kleiner als 7', 2], ['aus einer Urne ohne Grün eine grüne ziehen', 0]], 'Größe von P abschätzen.'),
K('Klicke alle Wahrscheinlichkeiten an, die 1/4 entsprechen.', [['0,25', true], ['25 %', true], ['2/8', true], ['0,4', false], ['1/5', false]], '1/4 = 0,25 = 25 %.'),
S('Berechne P(zweimal rot) ohne Zurücklegen bei 4 rot, 1 blau.', ['Erste Stufe: P(R) = 4/5', 'Danach: 3 rote unter 4', 'Pfad multiplizieren: 4/5 · 3/4', 'Ergebnis: 3/5'], 'Zweite Stufe ändert sich.'),
O('Zeichne das Baumdiagramm für „eine Münze und dann ein Würfel“ und beschreibe, wie viele Ergebnisse es gibt.', P('Erste Stufe: Kopf oder Zahl (je 1/2). Zweite Stufe: 1 bis 6 (je 1/6). Es gibt 2 · 6 = 12 gleich wahrscheinliche Ergebnisse, jedes mit Wahrscheinlichkeit 1/12.'), ['zwei Stufen', '12 Pfade', 'jeder 1/12'])
],
gen: [
G('Ein Würfelwurf', () => { const k = zi(1, 5); return N(`Fairer Würfel: P(Zahl größer als ${k})?`, (6 - k) / 6, '', { w: 1, zeig: bt(6 - k, 6), s: [`Günstig: ${6 - k} Zahlen`, `Möglich: 6`, `P = ${bt(6 - k, 6)}`] }); }),
G('Ziehen mit Zurücklegen', () => { const { r, b, n } = urne(); return N(`Urne: ${r} rote, ${b} blaue Kugeln, mit Zurücklegen. P(zweimal rot)?`, r * r / (n * n), '', { w: 1, zeig: bt(r * r, n * n), svg: svgBaum([['R', r + '/' + n], ['B', b + '/' + n]], [[['R', r + '/' + n], ['B', b + '/' + n]], [['R', r + '/' + n], ['B', b + '/' + n]]]), s: [`P(R) = ${r}/${n}`, `Pfad: ${r}/${n} · ${r}/${n}`, `= ${bt(r * r, n * n)}`] }); }),
G('Ziehen ohne Zurücklegen', () => { const { r, b, n } = urne(); const z = r * (r - 1) / (n * (n - 1)); return N(`Urne: ${r} rote, ${b} blaue, ohne Zurücklegen. P(zweimal rot)?`, z, '', { w: 1, zeig: bt(r * (r - 1), n * (n - 1)), s: [`Erste Stufe: ${r}/${n}`, `Zweite Stufe: ${r - 1}/${n - 1}`, `Produkt: ${bt(r * (r - 1), n * (n - 1))}`] }); }),
G('Verschiedenfarbig', () => { const { r, b, n } = urne(); const z = 2 * r * b, nn = n * (n - 1); return N(`Urne: ${r} rote, ${b} blaue, ohne Zurücklegen. P(zwei verschiedene Farben)?`, z / nn, '', { w: 1, zeig: bt(z, nn), s: [`Pfad RB: ${r}/${n} · ${b}/${n - 1}`, `Pfad BR: ${b}/${n} · ${r}/${n - 1}`, `Summe: ${bt(z, nn)}`] }); })
]
});
