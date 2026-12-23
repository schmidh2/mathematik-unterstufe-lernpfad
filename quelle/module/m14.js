Object.assign(BY.m14, {
inhalt: [
['Ein Verhältnis, das immer gleich ist', P('Miss bei mehreren runden Gegenständen (Becher, Teller, Dose) Umfang und Durchmesser und teile den Umfang durch den Durchmesser. Du erhältst immer ungefähr 3,14. Diese Zahl heißt <strong>π (Pi)</strong>. Sie ist irrational: 3,14159265…')],
['Die Formeln', `<p class="formel">u = π · d = 2 · π · r</p>` + P('r ist der <strong>Radius</strong> (Mittelpunkt bis Rand), d = 2r der <strong>Durchmesser</strong>. Umgekehrt: d = u : π und r = u : (2π).') + svgKreis({ r: 'r' })],
['Kreisbogen', P('Ein <strong>Kreisbogen</strong> ist ein Stück des Kreisrands. Zum Mittelpunktswinkel α gehört der Anteil α/360 des ganzen Umfangs:') + `<p class="formel">b = ${br('α', '360°')} · 2πr</p>` + Bsp('Halbkreis und Viertelkreis', ['α = 180°: b = π·r', 'α = 90°: b = π·r/2']) + P('Gib Ergebnisse gerundet ein (zum Beispiel 31,4) oder genau mit π, etwa 10π.')]
],
merke: ul(['π ≈ 3,14159', 'u = π·d = 2πr', 'b = α/360 · u', 'Radius und Durchmesser nicht verwechseln: d = 2r.']),
fehler: P('Der Durchmesser wird statt des Radius in u = 2πr eingesetzt. Dann ist das Ergebnis doppelt so groß.'),
eltern: 'Miss mit einer Schnur gemeinsam den Umfang eines Tellers und teile durch den Durchmesser: Kommt etwa 3,14 heraus?',
karten: [['Verhältnis Umfang zu Durchmesser', 'π'], ['Umfang mit r', '2πr'], ['Umfang mit d', 'πd'], ['π auf zwei Stellen', '3,14'], ['Die Strecke Mittelpunkt–Rand heißt …', 'Radius'], ['Die Strecke durch den Mittelpunkt von Rand zu Rand heißt …', 'Durchmesser'], ['Ein Stück des Kreisrands heißt …', 'Kreisbogen'], ['Der Rand des Kreises heißt …', 'Kreislinie'], ['Halbkreisbogen mit r', 'πr'], ['Der Winkel am Mittelpunkt heißt …', 'Mittelpunktswinkel']],
pool: [
N('r = 10 cm. Umfang (1 Stelle)?', 20 * Math.PI, 'u = 2·π·10.', { e: 'cm', r: 1, pi: 1, svg: svgKreis({ r: '10' }) }),
N('d = 7 m. Umfang (1 Stelle)?', 7 * Math.PI, 'u = π·7.', { e: 'm', r: 1, pi: 1 }),
N('u = 62,8 cm. Durchmesser (ganze cm)?', 20, '62,8 : π ≈ 20.', { e: 'cm', r: 0 }),
N('u = 31,4 m. Radius (1 Stelle)?', 31.4 / (2 * Math.PI), 'r = u : (2π).', { e: 'm', r: 1 }),
N('Halbkreisbogen mit r = 4 cm (2 Stellen)?', 4 * Math.PI, 'b = π·r.', { e: 'cm', r: 2, pi: 1 }),
N('Viertelkreisbogen mit r = 8 cm (2 Stellen)?', 4 * Math.PI, 'b = 2π·8/4.', { e: 'cm', r: 2, pi: 1 }),
N('r = 6 cm, α = 60°. Bogenlänge (2 Stellen)?', 2 * Math.PI, 'b = 60/360 · 12π = 2π.', { e: 'cm', r: 2, pi: 1, svg: svgKreis({ w: 60, r: '6' }) }),
N('Ein Rad hat d = 70 cm. Wie weit kommt man bei 100 Umdrehungen (ganze m)?', 70 * Math.PI, 'u = 219,9 cm, mal 100 = 219,9 m.', { e: 'm', r: 0, pi: 1 }),
N('Wie viele volle Umdrehungen macht ein Rad mit u = 2 m auf 500 m?', 250, '500 : 2.'),
N('Die Lauffläche: ein Kreis mit r = 30 m. Wie lang sind 3 Runden (ganze m)?', 180 * Math.PI, '3 · 2π·30.', { e: 'm', r: 0, pi: 1 }),
T('Stelle u = 2πr nach r um: r = …', 'u/(2π)', 'Durch 2π dividieren.', { q: 'u/(2π)', zeig: 'u/(2π)' }),
A('Was passiert mit dem Umfang, wenn man den Radius verdoppelt?', ['Er verdoppelt sich.', 'Er vervierfacht sich.', 'Er bleibt gleich.', 'Er wächst um 2.'], 'u ist direkt proportional zu r.'),
A('Welche Aussage über π ist richtig?', ['π ist eine irrationale Zahl.', 'π = 3,14 genau.', 'π = 22/7 genau.', 'π hängt von der Größe des Kreises ab.'], '3,14 und 22/7 sind Näherungen.'),
W('Bei jedem Kreis ist u : d derselbe Wert.', true, 'Das ist die Definition von π.'),
W('Die Bogenlänge bei α = 180° ist halb so lang wie der Umfang.', true, '180/360 = 1/2.'),
W('Der Radius ist doppelt so lang wie der Durchmesser.', false, 'Umgekehrt: d = 2r.'),
Z('Ordne zu.', ['2πr', 'πr', 'πr/2'], [['ganzer Kreisumfang', 0], ['Halbkreisbogen', 1], ['Viertelkreisbogen', 2], ['u für r', 0]], 'Anteil α/360 verwenden.'),
K('Klicke alle richtigen Gleichungen an.', [['u = π·d', true], ['u = π·r', false], ['d = u/π', true], ['r = u·2π', false], ['b = α/360·2πr', true]], 'u = 2πr = πd.'),
S('Berechne den Bogen zu r = 9 cm und α = 120°.', ['Anteil: 120/360 = 1/3', 'Umfang: u = 2π·9 = 18π', 'Bogen: 18π/3 = 6π', 'Näherung: ≈ 18,85 cm'], 'Erst Anteil, dann Umfang.'),
O('Wie kann man π experimentell bestimmen? Beschreibe und nenne zwei Fehlerquellen.', P('Man misst bei mehreren runden Gegenständen den Durchmesser und den Umfang (Schnur oder Rollen) und teilt u durch d. Fehlerquellen: Die Schnur dehnt sich oder liegt nicht genau am Rand; der Durchmesser wird nicht durch den Mittelpunkt gemessen; ungenaues Ablesen. Mehrere Messungen mitteln verringert den Fehler.'), ['u messen und d messen, dann teilen', 'zwei Fehlerquellen', 'mehrere Messungen'], { vars: ['u', 'd'] }),
O('Um einen kreisrunden Teich führt ein Uferweg mit dem Umfang U. Ein zweiter Kreisweg verläuft überall 1 m weiter außen. Um wie viel ist er länger, und hängt das von der Größe des Teichs ab? Begründe (Radius des Uferwegs: r).', P('Der äußere Weg hat den Radius r + 1, also die Länge 2π(r + 1) = 2πr + 2π = U + 2π. Er ist um 2π m ≈ 6,28 m länger. Der Radius r fällt beim Unterschied weg, deshalb ist es bei jedem Teich gleich viel.'), ['neuer Radius r + 1', 'Unterschied 2π m, etwa 6,28 m', 'unabhängig von der Größe'], { vars: ['U', 'r'] })
],
gen: [
G('Umfang', () => { const d = Math.random() < .5, x = zi(2, 30), u = d ? Math.PI * x : 2 * Math.PI * x; return N(`${d ? 'd' : 'r'} = ${x} cm. Umfang (1 Stelle)?`, u, '', { e: 'cm', r: 1, pi: 1, s: [d ? `u = π · d = π · ${x}` : `u = 2 · π · r = 2 · π · ${x}`, `≈ ${fz(u, 1)} cm`] }); }),
G('Radius aus Umfang', () => { const r = zi(2, 40), u = +(2 * Math.PI * r).toFixed(1); return N(`u = ${fz(u)} cm. Radius (ganze cm)?`, r, '', { e: 'cm', r: 0, s: [`r = u : (2π)`, `r = ${fz(u)} : 6,2832 ≈ ${r} cm`] }); }),
G('Bogenlänge', () => { const r = zi(3, 20), w = zpick([30, 45, 60, 90, 120, 135, 150, 210, 270]), b = w / 360 * 2 * Math.PI * r; return N(`r = ${r} cm, α = ${w}°. Bogenlänge (2 Stellen)?`, b, '', { e: 'cm', r: 2, pi: 1, svg: svgKreis({ w, r: r + ' cm' }), s: [`Anteil: ${w}/360`, `u = 2π · ${r} ≈ ${fz(2 * Math.PI * r, 2)} cm`, `b = ${w}/360 · u ≈ ${fz(b, 2)} cm`] }); })
]
});
