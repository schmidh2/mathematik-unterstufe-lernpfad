/* Wochenpflege: zusätzliche Aufgaben und Merkkarten (lädt nach allen Kapiteln). */
const plus = (id, pool, karten) => { const t = THEMEN.find(x => x.id === id); t.pool.push(...pool); t.karten.push(...karten); };

/* 23.12.2026 */
plus('m05', [
N(`Wert von ${br('2x + 4', 'x − 3')} für x = 5?`, 7, 'Zähler 14, Nenner 2.'),
T(`Kürze: ${br('x² + 4x', 'x + 4')} (x ≠ −4)`, 'x', 'Erst herausheben: x(x + 4).', { form: 'kurz', q: '(x^2+4x)/(x+4)' }),
T(`Berechne: ${br('7', '2a')} − ${br('3', '2a')}`, '2/a', 'Gleicher Nenner: 4/(2a), dann durch 2 kürzen.', { form: 'kurz', q: '7/(2a)-3/(2a)' }),
T(`Kürze: ${br('3a − 3b', '6a − 6b')} (a ≠ b)`, '1/2', 'Oben 3(a − b), unten 6(a − b).', { form: 'kurz', q: '(3a-3b)/(6a-6b)' }),
A(`Für welche x ist ${br('5', 'x² + 3x')} nicht definiert?`, ['für x = 0 und x = −3', 'nur für x = −3', 'nur für x = 0', 'für x = 3 und x = −3'], 'Der Nenner x(x + 3) ist bei beiden Werten null.')
], [['Vor dem Kürzen muss man Zähler und Nenner …', 'in Faktoren zerlegen']]);

plus('m12', [
N('c = 41 cm, a = 9 cm. Wie lang ist b?', 40, '1681 − 81 = 1600.', { e: 'cm' }),
N('Die Katheten sind 1,5 m und 2 m lang. Wie lang ist die Hypotenuse?', 2.5, '2,25 + 4 = 6,25.', { e: 'm' }),
N('Ein Drachen hängt an einer gespannten, 65 m langen Schnur. Waagrecht ist er 39 m vom Kind entfernt. Wie hoch ist er über der Hand?', 52, '4225 − 1521 = 2704.', { e: 'm' }),
N('Ein Rechteck hat eine 15 cm lange Diagonale und eine 9 cm lange Seite. Wie groß ist sein Flächeninhalt?', 108, 'Die andere Seite ist 12 cm lang, 9 · 12.', { e: 'cm²' }),
A('Wie weit sind die Punkte (1|2) und (4|6) im Koordinatensystem voneinander entfernt?', ['5 Einheiten', '7 Einheiten', '3 Einheiten', '25 Einheiten'], 'Waagrecht 3, senkrecht 4, also √25 = 5.'),
W('Sind beide Katheten 3 cm lang, ist die Hypotenuse 6 cm lang.', false, 'c = √18 ≈ 4,24 cm.'),
S('Prüfe, ob das Dreieck mit den Seiten 10, 24 und 27 rechtwinkelig ist.', ['Die längste Seite bestimmen: 27', 'Die anderen Quadrate addieren: 100 + 576 = 676', 'Mit 27² = 729 vergleichen', 'Nicht gleich, also nicht rechtwinkelig'], 'Die längste Seite muss die Hypotenuse sein.')
], [['c zu a = 7, b = 24?', '25'], ['Gegeben c und b: a = ?', '√(c² − b²)'], ['Abstand zweier Gitterpunkte: waagrechter und senkrechter Unterschied sind die …', 'Katheten']]);

plus('m13', [
N('Rechteck 24 cm × 7 cm. Länge der Diagonale?', 25, '576 + 49 = 625.', { e: 'cm' }),
N('Gleichschenkeliges Dreieck: Schenkel 17 cm, Basis 16 cm. Höhe auf die Basis?', 15, '289 − 64 = 225.', { e: 'cm' }),
N('Quader 2 cm × 3 cm × 6 cm. Raumdiagonale?', 7, '4 + 9 + 36 = 49.', { e: 'cm' }),
N('Quadratische Pyramide: a = 16 cm, Höhe der Seitenfläche 10 cm. Wie hoch ist die Pyramide?', 6, '100 − 64 = 36.', { e: 'cm' }),
N('Trapez mit zwei rechten Winkeln: parallele Seiten 11 cm und 5 cm, Höhe 8 cm. Wie lang ist der schräge Schenkel?', 10, 'Unterschied 6 cm und Höhe 8 cm: √(36 + 64).', { e: 'cm' }),
N('Ein Quadrat hat eine 10 cm lange Diagonale. Wie groß ist sein Flächeninhalt?', 50, 'a² + a² = 100, also a² = 50.', { e: 'cm²' })
], [['Pyramidenhöhe, halbe Grundkante und Höhe der Seitenfläche bilden …', 'ein rechtwinkeliges Dreieck'], ['Flächeninhalt eines Quadrats mit Diagonale d', 'd² : 2']]);

plus('m14', [
N('Ein Baumstamm hat 157 cm Umfang. Wie dick ist er, also welchen Durchmesser hat er (ganze cm)?', 157 / Math.PI, 'd = u : π.', { e: 'cm', r: 0, pi: 1 }),
N('Ein Rad hat r = 35 cm. Wie viele Meter rollt es bei 50 Umdrehungen (ganze m)?', 35 * Math.PI, '50 · 2π · 0,35 m.', { e: 'm', r: 0, pi: 1 }),
N('Der Minutenzeiger einer Turmuhr ist 1,2 m lang. Welchen Weg legt seine Spitze in 15 Minuten zurück (2 Stellen)?', 0.6 * Math.PI, 'Ein Viertel des Umfangs: 2π · 1,2 : 4.', { e: 'm', r: 2, pi: 1 }),
N('Ein Halbkreis hat d = 10 cm. Wie lang ist sein gesamter Rand, also Bogen und Durchmesser (1 Stelle)?', 5 * Math.PI + 10, 'Bogen 5π, dazu 10 cm.', { e: 'cm', r: 1, pi: 1 }),
A('Der Radius eines Kreises wird um 1 cm größer. Um wie viel wächst der Umfang?', ['um 2π cm, egal wie groß der Kreis ist', 'um 1 cm', 'um π cm', 'das hängt vom Radius ab'], '2π(r + 1) = 2πr + 2π.')
], [['Durchmesser aus dem Umfang', 'd = u : π'], ['Ganzer Rand eines Halbkreises', 'r · π + 2r']]);

plus('m15', [
N('Ein runder Tisch hat d = 1,2 m. Wie groß ist die Tischplatte (2 Stellen)?', 0.36 * Math.PI, 'r = 0,6 m: π · 0,36.', { e: 'm²', r: 2, pi: 1 }),
N('Ein Kreis hat 31,4 cm Umfang. Wie groß ist seine Fläche (1 Stelle)?', 31.4 * 31.4 / (4 * Math.PI), 'Zuerst r = u : (2π) ≈ 5 cm.', { e: 'cm²', r: 1, pi: 1 }),
N('Sektor: r = 6 cm, α = 150°. Fläche (1 Stelle)?', 15 * Math.PI, '36π · 150 : 360.', { e: 'cm²', r: 1, pi: 1 }),
N('Ein rundes Beet (r = 3 m) bekommt rundherum einen 1 m breiten Weg. Wie groß ist der Weg (1 Stelle)?', 7 * Math.PI, 'π · (16 − 9).', { e: 'm²', r: 1, pi: 1 }),
N('Aus einem Quadrat mit 20 cm Seitenlänge werden vier Kreise mit r = 5 cm ausgeschnitten. Wie viel bleibt übrig (1 Stelle)?', 400 - 100 * Math.PI, '400 − 4 · 25π.', { e: 'cm²', r: 1, pi: 1 }),
A('Was hat die größere Fläche: ein Quadrat mit 9 cm Seitenlänge oder ein Kreis mit r = 5 cm?', ['das Quadrat', 'der Kreis', 'beide sind gleich groß', 'das hängt von der Lage ab'], 'Quadrat 81 cm², Kreis ungefähr 78,5 cm².'),
Z('Länge oder Fläche?', ['Länge', 'Fläche'], [['2πr', 0], ['πr²', 1], ['πd', 0], ['π(R² − r²)', 1]], 'Bei Flächen werden zwei Längen multipliziert.')
], [['Fläche eines Halbkreises', 'πr² : 2'], ['Kreisfläche bei r = 10, ungefähr', '314']]);

plus('m16', [
N('r = 10 cm, h = 20 cm. Volumen in Litern (1 Stelle)?', 2 * Math.PI, 'π · 100 · 20 cm³, 1000 cm³ sind 1 l.', { e: 'l', r: 1, pi: 1 }),
N('Eine Plakatsäule ist 3 m hoch und hat d = 1,2 m. Wie groß ist die Fläche zum Bekleben (1 Stelle)?', 3.6 * Math.PI, 'Mantel: π · 1,2 · 3.', { e: 'm²', r: 1, pi: 1 }),
N('Ein Glas hat innen d = 6 cm. Wie hoch stehen 0,25 l Saft darin (1 Stelle)?', 250 / (9 * Math.PI), '250 cm³ : (π · 9).', { e: 'cm', r: 1, pi: 1 }),
N('Ein Drehzylinder hat V = 200π cm³ und h = 8 cm. Wie groß ist der Radius?', 5, '200π : (8π) = 25, also r = 5.', { e: 'cm' }),
W('Ein Zylinder mit r = 2 cm und h = 4 cm fasst gleich viel wie einer mit r = 4 cm und h = 2 cm.', false, '16π cm³ gegen 32π cm³.'),
T('Stelle M = 2πrh nach h um: h = …', 'M/(2π r)', 'Durch 2πr teilen.', { q: 'M/(2*π*r)', zeig: 'M/(2π·r)' }),
A('Rollt man den Mantel eines Drehzylinders ab, erhält man …', ['ein Rechteck mit den Seiten 2πr und h', 'einen Kreis mit dem Radius h', 'ein Dreieck', 'ein Rechteck mit den Seiten r und h'], 'Eine Rechteckseite ist der Kreisumfang.')
], [['Lange Seite des Mantelrechtecks', '2πr (der Umfang)'], ['1 Liter in cm³', '1000 cm³']]);

plus('m17', [
N('Kegel: r = 6 cm, h = 8 cm. Volumen (1 Stelle)?', 96 * Math.PI, 'π · 36 · 8 : 3.', { e: 'cm³', r: 1, pi: 1 }),
N('Kegel: r = 9 cm, s = 15 cm. Oberfläche (1 Stelle)?', 216 * Math.PI, '81π + 135π.', { e: 'cm²', r: 1, pi: 1 }),
N('Eine Kugel hat 12 cm Durchmesser. Oberfläche (1 Stelle)?', 144 * Math.PI, 'r = 6 cm: 4π · 36.', { e: 'cm²', r: 1, pi: 1 }),
N('Ein Glaswürfel (ρ = 2,5 g/cm³) hat die Masse 540 g. Welches Volumen hat er?', 216, '540 : 2,5.', { e: 'cm³' }),
N('Ein Drehkegel hat V = 100π cm³ und r = 5 cm. Wie hoch ist er?', 12, '3 · 100π : (25π) = 12.', { e: 'cm' }),
A('Zylinder und Kegel haben den Radius r und die Höhe 2r, die Kugel hat den Radius r. Wer hat das größte Volumen?', ['der Zylinder', 'die Kugel', 'der Kegel', 'alle gleich'], 'Zylinder 2πr³, Kugel 4πr³ : 3, Kegel 2πr³ : 3.')
], [['Kugel : Zylinder : Kegel bei gleichem r und h = 2r', '2 : 3 : 1']]);

plus('m18', [
N('Berechne das Mittel der Werte 2,5 / 3,5 / 4 / 6.', 4, '16 : 4.'),
N('Fünf Kinder zählen ihre Schritte (in Tausend): 8, 12, 7, 15, 9. Median?', 9, 'Geordnet: 7, 8, 9, 12, 15.'),
N('Noten: 1, 2, 2, 3, 3, 3, 4, 5. Welche Note ist der Modus?', 3, 'Die 3 kommt am häufigsten vor.'),
N('20 von 80 Befragten fahren mit dem Rad zur Schule. Wie viel Prozent sind das?', 25, '20 : 80 = 0,25.', { e: '%' }),
N('Fünf Werte haben das Mittel 12. Als sechster Wert kommt 30 dazu. Wie groß ist das neue Mittel?', 15, '(60 + 30) : 6.'),
W('Wird jeder Wert um 3 erhöht, bleibt die Spannweite gleich.', true, 'Größter und kleinster Wert wachsen um dasselbe.')
], [['Alle Werte um 3 erhöht: Das Mittel …', 'steigt um 3']]);

plus('m19', [
N('Fairer Würfel: P(Zahl ist durch 3 teilbar)?', 1 / 3, 'Die 3 und die 6, also 2 von 6.', { w: 1 }),
N('In einer Trommel sind 40 Lose, davon 8 Treffer. P(Niete)?', 0.8, '32 : 40.', { w: 1 }),
N('Urne mit 4 grünen und 6 gelben Kugeln, zweimal ohne Zurücklegen: P(zweimal grün)?', 2 / 15, '4/10 · 3/9 = 12/90.', { w: 1 }),
N('Ein Glücksrad hat 4 gleich große Felder, eines gewinnt. Zweimal drehen: P(mindestens ein Gewinn)?', 7 / 16, '1 − 3/4 · 3/4.', { w: 1 }),
A('In einer Urne sind 2 rote und 2 blaue Kugeln. Die erste gezogene ist rot und bleibt draußen. Wie groß ist jetzt P(rot)?', ['1/3', '1/2', '2/3', '1/4'], 'Übrig sind 1 rote und 2 blaue Kugeln.')
], [['„Mindestens einmal“ rechnet man oft leichter über …', 'das Gegenereignis']]);
