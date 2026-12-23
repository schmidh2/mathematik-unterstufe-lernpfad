/* TEIL 2: Kapitelliste der 4. Klasse. Reihenfolge, Titel und Beschreibungen sind eigene Didaktik nach den
   Kompetenzbereichen des Lehrplans (Regeln dazu: CLAUDE.md, „Urheberrecht“). Die Kapitelnummer ist die Stelle in dieser Liste.
   Die IDs (m01 …) sind nur interne Namen: nie ändern, daran hängt der gespeicherte Lernfortschritt.
   `kb`: Kompetenzbereich laut Lehrplan. `voraus`: empfohlene Vorkenntnisse (stehen immer weiter vorne). */
const KB = {
  W: { titel: 'Zum Einsteigen', frage: 'Sitzt das Werkzeug aus den letzten Jahren?' },
  K4: { titel: 'Daten und Zufall', frage: 'Was verraten Daten, und wie wahrscheinlich ist etwas?' },
  K1: { titel: 'Zahlen und Maße', frage: 'Welche Zahlen gibt es, und wie rechnet man mit ihnen?' },
  K3: { titel: 'Figuren und Körper', frage: 'Wie misst man Längen, Flächen und Rauminhalte, die man nicht einfach abmessen kann?' },
  K2: { titel: 'Variablen und Funktionen', frage: 'Wie beschreibt man Zusammenhänge mit Buchstaben, Gleichungen und Graphen?' }
};
const THEMEN = [
  ['m00', 'W', 'Startklar: Brüche, Vorzeichen, Klammern', 'Die wichtigsten Rechenwerkzeuge auffrischen, bevor es losgeht.', []],
  /* Daten und Zufall: braucht nur Brüche und Prozente, gut zum Hineinkommen */
  ['m18', 'K4', 'Was Daten erzählen: Mittelwert, Median, Vierfeldertafel', 'Gruppen fair vergleichen und Tabellen mit zwei Merkmalen lesen.', ['m00']],
  ['m19', 'K4', 'Wie wahrscheinlich ist das?', 'Chancen berechnen, bei einem Versuch und bei zwei hintereinander.', ['m18']],
  /* Zahlen: zuerst mit Wurzeln rechnen, dann fragen, was für Zahlen das sind */
  ['m01', 'K1', 'Wurzeln: von der Fläche zur Seite', 'Quadrat- und Kubikwurzeln ziehen, schätzen und einschachteln.', ['m00']],
  ['m03', 'K1', 'Mit Wurzeln rechnen und richtig runden', 'Wurzeln zerlegen, zusammenfassen und erst am Schluss runden.', ['m01']],
  ['m02', 'K1', 'Rational oder irrational?', 'Zahlen, die kein Bruch sind, und die lückenlose Zahlengerade.', ['m01']],
  /* Figuren und Körper: Kreis, dann rechtwinkeliges Dreieck, dann Körper, die beides brauchen */
  ['m14', 'K3', 'Rund herum: die Zahl π', 'Warum bei jedem Kreis dasselbe Verhältnis herauskommt: Umfang und Bogen.', ['m00']],
  ['m15', 'K3', 'Kreisfläche, Tortenstück und Ring', 'Runde Flächen und ihre Teile berechnen.', ['m14', 'm01']],
  ['m12', 'K3', 'Rechter Winkel, drei Seiten: Pythagoras', 'Aus zwei Seiten die dritte berechnen und rechte Winkel nachweisen.', ['m01']],
  ['m13', 'K3', 'Versteckte rechtwinkelige Dreiecke', 'Diagonalen und Höhen in Figuren, Quadern und Pyramiden finden.', ['m12']],
  ['m16', 'K3', 'Dosen, Rollen, Rohre: der Drehzylinder', 'Wie viel hineinpasst und wie viel Material man braucht.', ['m15']],
  ['m17', 'K3', 'Kegel, Kugel und wie schwer sie sind', 'Spitze und runde Körper berechnen und mit der Dichte ihre Masse bestimmen.', ['m16', 'm12']],
  /* Variablen und Funktionen: erst Handwerk, dann Graphen, dann beides zusammen */
  ['m04', 'K2', 'Terme umbauen mit drei Formeln', 'Klammern auflösen, herausheben und binomische Formeln sicher anwenden.', ['m00']],
  ['m06', 'K2', 'Gleichungen im Gleichgewicht', 'Schritt für Schritt zur Lösung, auch bei Textaufgaben.', ['m04']],
  ['m09', 'K2', 'Was ist eine Funktion?', 'Zusammenhänge als Worte, Term, Tabelle und Graph darstellen.', ['m00']],
  ['m10', 'K2', 'Geraden beschreiben: Start und Steigung', 'Lineare Funktionen zeichnen, ablesen und im Alltag anwenden.', ['m09', 'm06']],
  ['m07', 'K2', 'Zwei Unbekannte, viele Lösungen', 'Lösungspaare finden und als Gerade darstellen.', ['m06', 'm10']],
  ['m08', 'K2', 'Wo sich zwei Geraden treffen: Gleichungssysteme', 'Zwei Bedingungen gleichzeitig erfüllen, zeichnerisch und rechnerisch.', ['m07']],
  ['m05', 'K2', 'Bruchterme: Variablen im Nenner', 'Was darf man einsetzen, was darf man kürzen?', ['m04']],
  ['m11', 'K2', 'Wenn die Gerade nicht passt', 'Quadratische und indirekt proportionale Zusammenhänge erkennen und Modelle prüfen.', ['m10']]
].map(([id, kb, titel, kurz, voraus], nr) => ({ id, nr, kb, titel, kurz, voraus }));
const BY = Object.fromEntries(THEMEN.map(t => [t.id, t]));
const verfuegbar = t => !!(t && t.pool);
