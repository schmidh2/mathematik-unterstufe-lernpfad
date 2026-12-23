const daten = (n, a, b) => Array.from({ length: n }, () => zi(a, b));
const median = l => { const s = l.slice().sort((x, y) => x - y), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
const vfTab = (a, b, c, d) => tab([['', 'mit Rad', 'ohne Rad', 'Summe'], ['Gruppe A', a, b, a + b], ['Gruppe B', c, d, c + d], ['Summe', a + c, b + d, a + b + c + d]]);
Object.assign(BY.m18, {
inhalt: [
['Mittelwert und Median', P('Das <strong>arithmetische Mittel</strong> ist die Summe aller Werte durch ihre Anzahl. Der <strong>Median</strong> ist der Wert in der Mitte der geordneten Liste (bei gerader Anzahl der Mittelwert der beiden mittleren).') + Bsp('Werte 2, 3, 3, 4, 28', ['Mittel: 40 : 5 = 8', 'Median: 3', 'Der Ausreißer 28 zieht das Mittel nach oben, den Median nicht.']) + P('Deshalb beschreibt der Median oft besser, was „typisch“ ist, zum Beispiel bei Einkommen.')],
['Verteilungen vergleichen', P('Zwei Klassen mit dem gleichen Mittel können ganz verschieden sein: eine eng beisammen, die andere weit gestreut. Schau dir auch die <strong>Spannweite</strong> (größter minus kleinster Wert) und die Form der Darstellung an.') + svgBalken(['1', '2', '3', '4', '5'], [3, 7, 9, 5, 1])],
['Die Vierfeldertafel', P('Zwei Merkmale mit je zwei Ausprägungen ordnet man in einer <strong>Kreuztabelle</strong>. Die Ränder sind Summen. Beispiel: Wer aus zwei Jugendgruppen kommt mit dem Rad zum Treffen?') + vfTab(14, 6, 9, 11) + P('<strong>Relative Häufigkeit</strong> = absolute Häufigkeit : Bezugsgröße. Achtung, welche Bezugsgröße gemeint ist: „Aus Gruppe A kommen 14 von 20 (70 %) mit dem Rad.“ „Von allen, die mit dem Rad kommen, sind 14 von 23 aus Gruppe A.“ Das sind verschiedene Fragen.')]
],
merke: ul(['Mittel = Summe : Anzahl.', 'Median = Mitte der geordneten Liste.', 'Ausreißer beeinflussen das Mittel, den Median kaum.', 'Bei Kreuztabellen: erst die Bezugsgruppe bestimmen.']),
fehler: P('Der Median wird ohne Ordnen der Liste abgelesen. Immer zuerst sortieren.'),
eltern: 'Fragen Sie bei Prozentangaben aus Tabellen: „Von wem sind diese Prozent?“',
karten: [['Summe durch Anzahl', 'arithmetisches Mittel'], ['Wert in der Mitte der geordneten Liste', 'Median'], ['Größter minus kleinster Wert', 'Spannweite'], ['Häufigster Wert', 'Modus'], ['Untypisch großer oder kleiner Wert', 'Ausreißer'], ['Anzahl des Auftretens', 'absolute Häufigkeit'], ['Anteil am Ganzen', 'relative Häufigkeit'], ['Tabelle mit zwei Merkmalen', 'Kreuztabelle'], ['Tafel mit 2 × 2 Feldern', 'Vierfeldertafel'], ['Mittel von 4 und 10', '7'], ['Median von 9, 1, 5', '5']],
pool: [
N('Mittel von 4, 7, 9, 12?', 8, '32 : 4.'), N('Median von 5, 1, 8, 3, 9?', 5, 'Geordnet: 1, 3, 5, 8, 9.'), N('Median von 2, 6, 4, 10?', 5, '(4 + 6) : 2.'), N('Spannweite von 13, 7, 25, 9?', 18, '25 − 7.'),
N('Ein Kind hat 3, 4, 2, 3 (Noten). Mittel?', 3, '12 : 4.'),
N('Vier Zahlen haben das Mittel 7. Drei davon sind 5, 6, 9. Wie groß ist die vierte?', 8, '4·7 − 20.'),
N(`Wie viel Prozent der Gruppe A kommen mit dem Rad? ${vfTab(14, 6, 9, 11)}`, 70, '14 von 20.', { e: '%' }),
N(`Wie viel Prozent aller Befragten sind aus Gruppe B und kommen ohne Rad? ${vfTab(14, 6, 9, 11)}`, 27.5, '11 von 40.', { e: '%' }),
N(`Wie viele kommen insgesamt mit dem Rad? ${vfTab(14, 6, 9, 11)}`, 23, '14 + 9.'),
F('Ergänze die Vierfeldertafel: Bei einer Sternennacht sind 60 Gäste, 35 haben ein Fernglas mit. 24 Gäste sind Kinder, 9 davon mit Fernglas. Wie viele Erwachsene sind mit und ohne Fernglas da?', [['Erwachsene mit', 26], ['Erwachsene ohne', 10]], 'Erwachsene: 36, mit Fernglas 35 − 9 = 26.'),
A('Gehälter: 2000, 2100, 2200, 2300, 15000 €. Welches Maß beschreibt das Typische besser?', ['der Median (2200 €)', 'das Mittel (4720 €)', 'das Maximum', 'die Spannweite'], 'Der Ausreißer verzerrt das Mittel.'),
A('Zwei Klassen haben denselben Mittelwert 3. Was folgt daraus?', ['Über die Streuung weiß man damit nichts.', 'Alle haben dieselben Noten.', 'Der Median ist auch gleich.', 'Die Klassen sind gleich groß.'], 'Mittel allein beschreibt nicht die Verteilung.'),
W('Der Median ist immer ein Wert aus der Liste.', false, 'Bei gerader Anzahl kann er dazwischen liegen.'),
W('Ein Ausreißer verändert den Median meist weniger als das Mittel.', true, 'Der Median hängt nur von der Mitte ab.'),
W('Ein Diagramm, dessen y-Achse nicht bei 0 beginnt, kann Unterschiede übertrieben wirken lassen.', true, 'Ein beliebter Darstellungstrick.'),
A('Welche Säule zeigt den häufigsten Wert?', ['Wert 3', 'Wert 1', 'Wert 4', 'Wert 5'], 'Die höchste Säule.', { svg: svgBalken(['1', '2', '3', '4', '5'], [3, 7, 9, 5, 1]) }),
Z('Welches Maß passt?', ['Mittel', 'Median', 'Spannweite'], [['Durchschnittstemperatur einer Woche', 0], ['typisches Gehalt mit Ausreißern', 1], ['Unterschied zwischen heißestem und kältestem Tag', 2], ['Punktezahl im Schnitt', 0]], 'Was soll ausgesagt werden?'),
K('Klicke alle Listen an, deren Median 6 ist.', [['1, 6, 9', true], ['6, 2, 8, 6', true], ['3, 4, 12', false], ['5, 7, 6, 1, 10', true], ['2, 9, 10', false]], 'Zuerst sortieren.'),
S('Bestimme den Median von 9, 2, 7, 4, 11, 3.', ['Liste ordnen: 2, 3, 4, 7, 9, 11', 'Anzahl 6: die zwei mittleren sind 4 und 7', 'Mittel davon: (4 + 7) : 2', 'Median = 5,5'], 'Ordnen, Mitte suchen.'),
O('Zwei Gruppen haben das Mittel 10. Gruppe A: 9, 10, 11. Gruppe B: 0, 10, 20. Beschreibe den Unterschied.', P('Gleiches Mittel und gleicher Median, aber Spannweite A: 2, B: 20. In A liegen alle Werte nah beim Mittel, in B weit auseinander. Das Mittel allein verschweigt die Streuung.'), ['Spannweite genannt', 'A eng, B weit gestreut']),
O('Nenne zwei Tricks, mit denen ein Diagramm in die Irre führen kann.', P('Beispiele: Die y-Achse beginnt nicht bei 0; die Abstände auf der x-Achse sind ungleich; 3D-Säulen oder Bilder mit verdoppelter Breite und Höhe wirken viermal so groß; nur ein günstiger Zeitraum wird gezeigt.'), ['zwei Tricks genannt', 'mit Erklärung, warum sie täuschen'])
],
gen: [
G('Mittelwert', () => { const n = zi(4, 6); let l; do l = daten(n, 1, 20); while (l.reduce((a, b) => a + b) % n && (l.reduce((a, b) => a + b) * 10) % n); const s = l.reduce((a, b) => a + b); return N(`Arithmetisches Mittel von ${l.join(', ')}?`, s / n, '', { s: [`Summe: ${s}`, `${s} : ${n} = ${fz(s / n)}`] }); }),
G('Median', () => { const l = daten(zi(5, 8), 1, 30); return N(`Median von ${l.join(', ')}?`, median(l), '', { s: [`Geordnet: ${l.slice().sort((a, b) => a - b).join(', ')}`, `Mitte: ${fz(median(l))}`] }); }),
G('Vierfeldertafel', () => { const a = zi(3, 20), b = zi(3, 20), c = zi(3, 20), d = zi(3, 20), m = a + b; return N(`Wie viel Prozent der Gruppe A kommen mit dem Rad? (1 Stelle)${vfTab(a, b, c, d)}`, 100 * a / m, '', { e: '%', r: 1, s: [`Bezugsgruppe: ${m} aus Gruppe A`, `davon ${a} mit dem Rad`, `${a} : ${m} ≈ ${fz(100 * a / m, 1)} %`] }); })
]
});
