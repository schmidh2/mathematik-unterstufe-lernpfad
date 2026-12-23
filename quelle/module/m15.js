Object.assign(BY.m15, {
inhalt: [
['Die Fläche des Kreises', P('Zerschneide einen Kreis in viele schmale Sektoren und lege sie abwechselnd nebeneinander. Es entsteht fast ein Rechteck mit der Höhe r und der Breite eines halben Umfangs π·r. Deshalb:') + `<p class="formel">A = π · r²</p>` + svgKreis({ r: 'r' })],
['Kreissektor und Kreisring', P('Ein <strong>Sektor</strong> ist ein „Tortenstück“. Er ist der Anteil α/360 der Kreisfläche:') + `<p class="formel">A<sub>S</sub> = ${br('α', '360°')} · πr²</p>` + svgKreis({ w: 100, r: 'r' }) + P('Ein <strong>Kreisring</strong> (Außenradius R, Innenradius r) ist der große Kreis ohne den kleinen:') + `<p class="formel">A = π(R² − r²)</p>` + svgKreis({ ring: .55, r: 'R' })],
['Umkehraufgaben', P('Ist die Fläche gegeben, stellt man um: r² = A/π, also r = √(A/π).')]
],
merke: ul(['A = πr²', 'Sektor: Anteil α/360 der Kreisfläche', 'Ring: π(R² − r²)', 'r = √(A/π)', 'Einheiten: Länge in cm, Fläche in cm².']),
fehler: P('π·r² wird als (π·r)² gerechnet. Nur r wird quadriert. Und bei gegebenem Durchmesser zuerst r = d/2.'),
eltern: 'Lassen Sie die Einheit mitsagen: Fläche ist immer „Quadrat…“.',
karten: [['Kreisfläche', 'πr²'], ['Sektor mit α', 'α/360 · πr²'], ['Kreisring', 'π(R² − r²)'], ['Radius aus A', '√(A/π)'], ['Das „Tortenstück“ heißt …', 'Sektor'], ['Fläche zwischen zwei Kreisen mit gleichem Mittelpunkt', 'Kreisring'], ['Einheit einer Fläche ist z. B. …', 'cm²'], ['Halber Kreis heißt …', 'Halbkreis'], ['Viertelkreisfläche', 'πr²/4'], ['Radius verdoppeln: Fläche wird …', 'vervierfacht']],
pool: [
N('r = 5 cm. Kreisfläche (1 Stelle)?', 25 * Math.PI, 'A = π·25.', { e: 'cm²', r: 1, pi: 1 }),
N('d = 12 m. Kreisfläche (1 Stelle)?', 36 * Math.PI, 'r = 6.', { e: 'm²', r: 1, pi: 1 }),
N('A = 314 cm². Radius (ganze cm)?', 10, '√(314 : π) ≈ 10.', { e: 'cm', r: 0 }),
N('Halbkreis mit r = 8 cm. Fläche (1 Stelle)?', 32 * Math.PI, 'π·64/2.', { e: 'cm²', r: 1, pi: 1 }),
N('Sektor r = 9 cm, α = 40°. Fläche (1 Stelle)?', 9 * Math.PI, '40/360 = 1/9 von 81π.', { e: 'cm²', r: 1, pi: 1, svg: svgKreis({ w: 40, r: '9' }) }),
N('Kreisring R = 10 cm, r = 6 cm. Fläche (1 Stelle)?', 64 * Math.PI, 'π(100 − 36).', { e: 'cm²', r: 1, pi: 1, svg: svgKreis({ ring: .6, r: '10' }) }),
N('Eine Pizza hat d = 32 cm. Fläche (ganze cm²)?', 256 * Math.PI, 'r = 16.', { e: 'cm²', r: 0, pi: 1 }),
N('Quadrat mit Seite 10 cm, Kreis innen (r = 5). Wie viel cm² liegen außerhalb des Kreises (1 Stelle)?', 100 - 25 * Math.PI, '100 − 25π.', { e: 'cm²', r: 1, pi: 1 }),
N('Ein Rasensprenger erreicht r = 6 m und dreht sich um 270°. Bewässerte Fläche (ganze m²)?', 27 * Math.PI, '270/360 = 3/4 von 36π.', { e: 'm²', r: 0, pi: 1 }),
A('Zwei Pizzen mit d = 24 cm oder eine mit d = 36 cm: Was ist mehr?', ['eine mit 36 cm', 'zwei mit 24 cm', 'beides gleich', 'kommt auf den Belag an, die Fläche ist gleich'], '2 · 144π = 288π, die große hat 324π.'),
T('Stelle A = πr² nach r um: r = …', '√(A/π)', 'Durch π teilen, Wurzel ziehen.', { q: '√(A/π)', zeig: '√(A/π)' }),
A('Welche Formel gilt für die Kreisfläche mit dem Durchmesser d?', ['A = π·d²/4', 'A = π·d²', 'A = π·d/2', 'A = 2π·d'], 'r = d/2 einsetzen.'),
W('Verdoppelt man den Radius, wird die Fläche viermal so groß.', true, 'r² wird vervierfacht.'),
W('Ein Sektor mit α = 90° ist ein Viertel des Kreises.', true, '90/360 = 1/4.'),
W('Der Ring π(R² − r²) ist dasselbe wie π(R − r)².', false, 'Probiere R = 10, r = 6: 64π gegenüber 16π.'),
Z('Welche Formel braucht man?', ['πr²', '2πr', 'π(R² − r²)'], [['Teppich für einen runden Tisch', 0], ['Zaun um ein rundes Beet', 1], ['Pflaster rund um einen Brunnen', 2], ['Farbe für eine runde Scheibe', 0], ['Borte am Rand eines Tellers', 1]], 'Fläche oder Rand?'),
K('Klicke alle Sektoren an, die genau ein Viertel oder die Hälfte sind.', [['α = 90°', true], ['α = 180°', true], ['α = 60°', false], ['α = 270°', false], ['α = 100°', false]], '90° und 180°.'),
S('Berechne die Fläche eines Kreisrings mit d = 20 cm außen und 8 cm innen.', ['Radien: R = 10, r = 4', 'R² − r² = 100 − 16 = 84', 'A = 84π', '≈ 263,9 cm²'], 'Zuerst halbieren.'),
O('Begründe mit der Zerlegung in Sektoren, warum für die Kreisfläche mit dem Radius r gilt: A = π r².', P('Die Sektoren, abwechselnd nach oben und unten gelegt, bilden annähernd ein Parallelogramm mit der Höhe r und der Grundseite „halber Umfang“ = πr. Fläche: πr · r = πr². Je mehr Sektoren, desto genauer.'), ['Parallelogramm/Rechteck', 'Höhe r, Breite πr', 'A = πr·r'], { vars: ['r', 'A'] })
],
gen: [
G('Kreisfläche', () => { const d = Math.random() < .4, x = zi(2, 20), r = d ? x / 2 : x, A2 = Math.PI * r * r; return N(`${d ? 'd' : 'r'} = ${x} cm. Fläche (1 Stelle)?`, A2, '', { e: 'cm²', r: 1, pi: 1, s: [d ? `r = d : 2 = ${fz(r)} cm` : `r = ${x} cm`, `A = π · r² = π · ${fz(r * r)}`, `≈ ${fz(A2, 1)} cm²`] }); }),
G('Kreissektor', () => { const r = zi(3, 15), w = zpick([30, 45, 60, 72, 90, 120, 150, 240]), a = w / 360 * Math.PI * r * r; return N(`Sektor mit r = ${r} cm und α = ${w}°. Fläche (1 Stelle)?`, a, '', { e: 'cm²', r: 1, pi: 1, svg: svgKreis({ w, r: r + ' cm' }), s: [`Ganzer Kreis: π · ${r}² ≈ ${fz(Math.PI * r * r, 2)} cm²`, `Anteil ${w}/360`, `≈ ${fz(a, 1)} cm²`] }); }),
G('Kreisring', () => { const r = zi(2, 9), R = r + zi(1, 8), a = Math.PI * (R * R - r * r); return N(`Kreisring: außen R = ${R} cm, innen r = ${r} cm. Fläche (1 Stelle)?`, a, '', { e: 'cm²', r: 1, pi: 1, svg: svgKreis({ ring: r / R, r: 'R = ' + R }), s: [`R² − r² = ${R * R} − ${r * r} = ${R * R - r * r}`, `A = π · ${R * R - r * r}`, `≈ ${fz(a, 1)} cm²`] }); }),
G('Radius aus Fläche', () => { const r = zi(2, 25), a = +(Math.PI * r * r).toFixed(1); return N(`Ein Kreis hat A = ${fz(a)} cm². Radius (ganze cm)?`, r, '', { e: 'cm', r: 0, s: [`r² = A : π ≈ ${r * r}`, `r = √${r * r} = ${r} cm`] }); })
]
});
