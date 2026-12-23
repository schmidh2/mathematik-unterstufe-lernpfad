Object.assign(BY.m16, {
inhalt: [
['Was ist ein Drehzylinder?', P('Dreht sich ein Rechteck um eine seiner Seiten, entsteht ein <strong>Drehzylinder</strong>. Er hat zwei gleiche Kreise als Grund- und Deckfläche, die parallel liegen, und eine gekrümmte <strong>Mantelfläche</strong>.') + svgZyl({ r: 'r', h: 'h' })],
['Volumen', `<p class="formel">V = G · h = π r² · h</p>` + P('Wie beim Prisma: Grundfläche mal Höhe. 1 dm³ = 1 Liter.')],
['Mantel und Oberfläche', P('Rollt man den Mantel ab, entsteht ein Rechteck: Breite = Umfang 2πr, Höhe h.') + `<p class="formel">M = 2πr · h &nbsp; und &nbsp; O = 2πr² + M</p>` + svg(300, 140, '<circle cx="35" cy="35" r="28" class="g-fl"/><rect x="72" y="18" width="180" height="80" class="g-fl"/><circle cx="35" cy="103" r="28" class="g-fl"/>' + sT(162, 115, '2πr') + sT(262, 62, 'h', 'start'), 'Netz eines Zylinders') + P('Manchmal ist ein Gefäß oben offen: Dann zählt nur ein Kreis. Lies genau, welche Flächen gebraucht werden.')]
],
merke: ul(['V = πr²h', 'M = 2πrh', 'O = 2πr² + 2πrh', '1 dm³ = 1 l = 1000 cm³']),
fehler: P('Volumen mit dem Durchmesser statt dem Radius: Dann wird es vierfach zu groß. Und offene Gefäße haben nur eine Kreisfläche.'),
eltern: 'Nehmen Sie eine Konservendose und lassen Sie Mantel und Deckel zeigen.',
karten: [['Volumen des Drehzylinders', 'πr²h'], ['Mantel des Drehzylinders', '2πrh'], ['Oberfläche (geschlossen)', '2πr² + 2πrh'], ['Die gekrümmte Fläche heißt …', 'Mantel'], ['1 Liter sind wie viele cm³?', '1000'], ['1 dm³ sind wie viele Liter?', '1'], ['Der ausgebreitete Mantel ist ein …', 'Rechteck'], ['Seine Breite ist der …', 'Umfang'], ['Körper, der durch Drehen eines Rechtecks entsteht', 'Drehzylinder'], ['Bei doppelter Höhe wird V …', 'verdoppelt']],
pool: [
N('r = 3 cm, h = 10 cm. Volumen (1 Stelle)?', 90 * Math.PI, 'π·9·10.', { e: 'cm³', r: 1, pi: 1, svg: svgZyl({ r: '3', h: '10' }) }),
N('r = 5 cm, h = 12 cm. Volumen (ganze cm³)?', 300 * Math.PI, 'π·25·12.', { e: 'cm³', r: 0, pi: 1 }),
N('r = 4 cm, h = 9 cm. Mantelfläche (1 Stelle)?', 72 * Math.PI, '2π·4·9.', { e: 'cm²', r: 1, pi: 1 }),
N('r = 2 cm, h = 5 cm. Oberfläche (1 Stelle)?', 28 * Math.PI, '8π + 20π.', { e: 'cm²', r: 1, pi: 1 }),
N('Eine Dose: d = 8 cm, h = 11 cm. Inhalt in Litern (2 Stellen)?', 176 * Math.PI / 1000, 'π·16·11 = 553 cm³ = 0,55 l.', { e: 'l', r: 2, pi: 1 }),
N('Eine Regentonne: d = 60 cm, h = 100 cm. Wie viele Liter (ganze)?', 90 * Math.PI, 'r = 3 dm, h = 10 dm: π·9·10 = 283 l.', { e: 'l', r: 0, pi: 1 }),
N('Ein offenes Rohr: r = 5 cm, Länge 2 m. Mantelfläche in m² (2 Stellen)?', 2 * Math.PI * .05 * 2, '2π·0,05·2.', { e: 'm²', r: 2, pi: 1 }),
N('V = 1000 cm³, r = 5 cm. Höhe (1 Stelle)?', 1000 / (25 * Math.PI), 'h = V : (πr²).', { e: 'cm', r: 1 }),
N('1,5 Liter in einem Zylinder mit r = 5 cm. Wie hoch steht das Wasser (1 Stelle)?', 1500 / (25 * Math.PI), '1500 cm³ : 78,54 cm².', { e: 'cm', r: 1 }),
N('Ein Zylinder hat M = 251 cm² und r = 4 cm. Höhe (ganze cm)?', 10, 'h = M : (2πr).', { e: 'cm', r: 0 }),
T('Stelle V = πr²h nach h um: h = …', 'V/(π r^2)', 'Durch πr² teilen.', { q: 'V/(π*r^2)', zeig: 'V/(π·r²)' }),
A('Was passiert mit dem Volumen, wenn man den Radius verdoppelt?', ['Es wird viermal so groß.', 'Es verdoppelt sich.', 'Es wird achtmal so groß.', 'Es bleibt gleich.'], 'r² wird vervierfacht.'),
A('Welche Fläche hat ein oben offener zylindrischer Becher?', ['πr² + 2πrh', '2πr² + 2πrh', '2πrh', 'πr²h'], 'Nur Boden und Mantel.'),
W('Verdoppelt man die Höhe, verdoppelt sich das Volumen.', true, 'V ist proportional zu h.'),
W('1 m³ sind 100 Liter.', false, '1 m³ = 1000 dm³ = 1000 l.'),
Z('Was wird berechnet?', ['Volumen', 'Mantelfläche', 'Kreisfläche'], [['Saft in einer Dose', 0], ['Etikett rund um die Dose', 1], ['Deckel', 2], ['Wasser in einer Tonne', 0]], 'Inhalt, Seite oder Boden?'),
K('Klicke alle richtigen Umrechnungen an.', [['1 l = 1 dm³', true], ['1 l = 100 cm³', false], ['1 ml = 1 cm³', true], ['1 m³ = 1000 l', true], ['1 hl = 10 l', false]], '1 hl = 100 l.'),
S('Berechne die Oberfläche einer Dose mit r = 4 cm, h = 10 cm.', ['Kreisfläche: π·16', 'Mantel: 2π·4·10 = 80π', 'O = 2·16π + 80π = 112π', '≈ 351,9 cm²'], 'Zwei Kreise und ein Rechteck.'),
O('Zwei Dosen fassen gleich viel. Dose A: r = 4 cm, h = 10 cm; Dose B: r = 5 cm, h = 6,4 cm. Welche braucht weniger Blech?', P('Volumen: A: 160π, B: 160π (gleich). Oberfläche A: 2π·16 + 2π·4·10 = 112π ≈ 352 cm². B: 2π·25 + 2π·5·6,4 = 114π ≈ 358 cm². A braucht etwas weniger.'), ['gleiches Volumen 160π', 'O_A = 112π', 'O_B = 114π', 'A braucht weniger'], { vars: ['r', 'h', 'V', 'O'] })
],
gen: [
G('Volumen', () => { const r = zi(2, 10), hh = zi(3, 20), v = Math.PI * r * r * hh; return N(`Drehzylinder: r = ${r} cm, h = ${hh} cm. Volumen (1 Stelle)?`, v, '', { e: 'cm³', r: 1, pi: 1, svg: svgZyl({ r: r + ' cm', h: hh + ' cm' }), s: [`V = π r² h = π · ${r * r} · ${hh}`, `= ${r * r * hh}π`, `≈ ${fz(v, 1)} cm³`] }); }),
G('Oberfläche', () => { const r = zi(2, 10), hh = zi(3, 20), o = 2 * Math.PI * r * (r + hh); return N(`Geschlossene Dose: r = ${r} cm, h = ${hh} cm. Oberfläche (1 Stelle)?`, o, '', { e: 'cm²', r: 1, pi: 1, s: [`O = 2πr² + 2πrh`, `= 2π·${r * r} + 2π·${r}·${hh} = ${2 * r * r + 2 * r * hh}π`, `≈ ${fz(o, 1)} cm²`] }); }),
G('Höhe gesucht', () => { const r = zi(2, 10), hh = zi(3, 25), v = Math.round(Math.PI * r * r * hh); return N(`V ≈ ${fz(v)} cm³, r = ${r} cm. Höhe (ganze cm)?`, hh, '', { e: 'cm', r: 0, s: [`h = V : (π r²)`, `= ${fz(v)} : ${fz(Math.PI * r * r, 2)} ≈ ${hh} cm`] }); })
]
});
