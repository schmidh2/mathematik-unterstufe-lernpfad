Object.assign(BY.m17, {
inhalt: [
['Der Drehkegel', P('Dreht sich ein rechtwinkeliges Dreieck um eine Kathete, entsteht ein <strong>Drehkegel</strong> mit Radius r, Höhe h und der <strong>Mantellinie</strong> s. Die drei bilden ein rechtwinkeliges Dreieck:') + `<p class="formel">s² = r² + h²</p>` + svgKegel({ r: 'r', h: 'h', s: 's' })],
['Volumen und Oberfläche', P('Ein Kegel fasst genau ein Drittel so viel wie ein Zylinder mit gleicher Grundfläche und Höhe:') + `<p class="formel">V = ${br('π r² h', '3')}</p>` + P('Der abgerollte Mantel ist ein Kreissektor mit Radius s:') + `<p class="formel">M = π r s &nbsp; und &nbsp; O = π r² + π r s</p>`],
['Kugel (zum Kennenlernen)', P('Auch eine gedrehte Halbkreisfläche gibt einen Rotationskörper: die Kugel. Ihre Formeln darfst du dir merken:') + `<p class="formel">V = ${br('4 π r³', '3')} &nbsp; O = 4 π r²</p>`],
['Dichte und Masse', P('Die <strong>Dichte</strong> ρ sagt, wie schwer 1 cm³ eines Stoffs ist. Wasser: 1 g/cm³, Eisen: etwa 7,9 g/cm³, Holz meist unter 1 g/cm³ (deshalb schwimmt es).') + `<p class="formel">m = ρ · V &nbsp;&nbsp; ρ = ${br('m', 'V')}</p>`]
],
merke: ul(['s² = r² + h²', 'Kegel: V = πr²h/3, M = πrs', 'Kugel: V = 4πr³/3, O = 4πr²', 'Masse = Dichte · Volumen']),
fehler: P('In M = πrs wird h statt s eingesetzt. Die Mantellinie ist die schräge Länge.'),
eltern: 'Lassen Sie zuerst zeigen, welche Strecke r, h und s ist.',
karten: [['Volumen des Kegels', 'πr²h/3'], ['Mantel des Kegels', 'πrs'], ['Mantellinie aus r und h', '√(r² + h²)'], ['Kegel zu Zylinder (gleiche G und h)', '1/3'], ['Volumen der Kugel', '4πr³/3'], ['Oberfläche der Kugel', '4πr²'], ['Masse pro Volumen heißt …', 'Dichte'], ['Dichte von Wasser', '1 g/cm³'], ['Die schräge Strecke am Kegel heißt …', 'Mantellinie'], ['Die Form eines Balls heißt …', 'Kugel'], ['Spitzer Rotationskörper', 'Drehkegel']],
pool: [
N('r = 6 cm, h = 8 cm. Mantellinie s?', 10, 's² = 36 + 64.', { e: 'cm', svg: svgKegel({ r: '6', h: '8', s: '?' }) }),
N('r = 3 cm, h = 4 cm. Volumen (1 Stelle)?', 12 * Math.PI, 'π·9·4/3.', { e: 'cm³', r: 1, pi: 1 }),
N('r = 5 cm, h = 12 cm. Volumen (1 Stelle)?', 100 * Math.PI, 'π·25·12/3.', { e: 'cm³', r: 1, pi: 1 }),
N('r = 5 cm, s = 13 cm. Mantelfläche (1 Stelle)?', 65 * Math.PI, 'π·5·13.', { e: 'cm²', r: 1, pi: 1 }),
N('r = 3 cm, s = 5 cm. Oberfläche (1 Stelle)?', 24 * Math.PI, '9π + 15π.', { e: 'cm²', r: 1, pi: 1 }),
N('r = 8 cm, h = 15 cm: Mantelfläche (1 Stelle)?', 136 * Math.PI, 's = 17, M = π·8·17.', { e: 'cm²', r: 1, pi: 1 }),
N('Kugel r = 3 cm: Volumen (1 Stelle)?', 36 * Math.PI, '4π·27/3.', { e: 'cm³', r: 1, pi: 1 }),
N('Kugel r = 5 cm: Oberfläche (1 Stelle)?', 100 * Math.PI, '4π·25.', { e: 'cm²', r: 1, pi: 1 }),
N('Ein Eisenwürfel mit 5 cm Kante (ρ = 7,9 g/cm³). Masse (ganze g)?', 987.5, 'V = 125 cm³.', { e: 'g', r: 0 }),
N('Ein Holzklotz wiegt 480 g und hat 800 cm³. Dichte?', .6, '480 : 800.', { e: 'g/cm³' }),
N('Eistüte (Kegel) r = 3 cm, h = 10 cm. Fassungsvermögen in ml (1 Stelle)?', 30 * Math.PI, 'π·9·10/3 cm³ = ml.', { e: 'ml', r: 1, pi: 1 }),
N('Ein Zylinder fasst 900 cm³. Wie viel fasst ein Kegel mit gleicher Grundfläche und Höhe?', 300, 'Ein Drittel.', { e: 'cm³' }),
T('Stelle V = πr²h/3 nach h um: h = …', '3V/(π r^2)', 'Mit 3 multiplizieren, durch πr² teilen.', { q: '3V/(π*r^2)', zeig: '3V/(π·r²)' }),
A('Schwimmt ein Körper mit ρ = 0,7 g/cm³ im Wasser?', ['Ja, er ist leichter als Wasser gleichen Volumens.', 'Nein, er sinkt.', 'Er schwebt genau.', 'Nur wenn er groß ist.'], 'ρ < 1 g/cm³ schwimmt.'),
A('Wie viel Liter fasst ein Kegel im Vergleich zum Zylinder mit gleichen r und h?', ['ein Drittel', 'die Hälfte', 'gleich viel', 'doppelt so viel'], 'V_Kegel = V_Zyl/3.'),
W('Verdoppelt man den Kugelradius, wird das Volumen achtmal so groß.', true, 'r³ → 8r³.'),
W('Ein Kilogramm Federn hat mehr Masse als ein Kilogramm Eisen.', false, 'Beide haben 1 kg Masse, die Federn nur ein viel größeres Volumen.'),
Z('Welche Größe berechnet die Formel?', ['Kegelvolumen', 'Kegelmantel', 'Kugeloberfläche'], [['πr²h/3', 0], ['πrs', 1], ['4πr²', 2], ['V_Zylinder : 3', 0]], 'Fläche: Produkt zweier Längen. Volumen: drei.'),
S('Berechne die Masse einer Eisenkugel mit r = 2 cm.', ['Volumen: 4π·8/3 ≈ 33,5 cm³', 'Dichte Eisen: 7,9 g/cm³', 'm = ρ·V', 'm ≈ 265 g'], 'Erst Volumen, dann Masse.'),
K('Klicke alle Rotationskörper an.', [['Kugel', true], ['Drehzylinder', true], ['Drehkegel', true], ['Würfel', false], ['quadratische Pyramide', false]], 'Rotationskörper entstehen durch Drehen einer Fläche.'),
O('Beschreibe, wie man nachprüfen kann, dass der Kegel ein Drittel des Zylinders fasst.', P('Man nimmt einen hohlen Kegel und einen hohlen Zylinder mit gleicher Grundfläche und Höhe. Man füllt den Kegel mit Wasser (oder Sand) und leert ihn in den Zylinder. Nach genau drei Füllungen ist der Zylinder voll.'), ['gleiche Grundfläche und Höhe', 'dreimal umfüllen'])
],
gen: [
G('Mantellinie', () => { const [a, b, c] = zpick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]), k = zi(1, a < 6 ? 3 : 2); return N(`Kegel: r = ${a * k} cm, h = ${b * k} cm. Mantellinie?`, c * k, '', { e: 'cm', s: [`s² = r² + h² = ${(a * k) ** 2} + ${(b * k) ** 2} = ${(c * k) ** 2}`, `s = ${c * k} cm`] }); }),
G('Kegelvolumen', () => { const r = zi(2, 10), hh = zi(3, 21), v = Math.PI * r * r * hh / 3; return N(`Kegel: r = ${r} cm, h = ${hh} cm. Volumen (1 Stelle)?`, v, '', { e: 'cm³', r: 1, pi: 1, svg: svgKegel({ r: r + ' cm', h: hh + ' cm' }), s: [`V = π r² h : 3`, `= π · ${r * r} · ${hh} : 3`, `≈ ${fz(v, 1)} cm³`] }); }),
G('Masse', () => { const [stoff, d] = zpick([['Eisen', 7.9], ['Aluminium', 2.7], ['Glas', 2.5], ['Gold', 19.3], ['Kupfer', 8.9]]), a = zi(2, 8), v = a ** 3; return N(`Ein Würfel aus ${stoff} (ρ = ${fz(d)} g/cm³) hat die Kante ${a} cm. Masse (ganze g)?`, v * d, '', { e: 'g', r: 0, s: [`V = ${a}³ = ${v} cm³`, `m = ρ · V = ${fz(d)} · ${v}`, `≈ ${fz(v * d, 0)} g`] }); }),
G('Kugel', () => { const r = zi(2, 12), v = 4 / 3 * Math.PI * r ** 3; return N(`Kugel mit r = ${r} cm. Volumen (ganze cm³)?`, v, '', { e: 'cm³', r: 0, pi: 1, s: [`V = 4πr³ : 3 = 4π · ${r ** 3} : 3`, `≈ ${fz(v, 0)} cm³`] }); })
]
});
