Object.assign(BY.m00, {
inhalt: [
['Vorzeichen: Plus und Minus sicher rechnen', P('Fast jedes Thema der 4. Klasse braucht negative Zahlen. Zwei Regeln reichen:') + ul(['<strong>Addieren und Subtrahieren:</strong> Treffen zwei Zeichen direkt aufeinander, fasst du sie zusammen: gleiche Zeichen ergeben +, verschiedene ergeben −. Also 5 − (−3) = 5 + 3 = 8 und 5 + (−3) = 5 − 3 = 2.', '<strong>Multiplizieren und Dividieren:</strong> Gleiche Vorzeichen ergeben ein positives, verschiedene ein negatives Ergebnis. (−4) · (−5) = 20, aber (−4) · 5 = −20.']) + Bsp('Achtung beim Quadrieren', ['(−3)² = (−3) · (−3) = 9', '−3² = −(3 · 3) = −9. Ohne Klammer wird nur die 3 quadriert.'])],
['Brüche: die vier Rechenarten', ul([`<strong>Addieren/Subtrahieren:</strong> zuerst auf denselben Nenner bringen. ${br(1, 4)} + ${br(1, 6)} = ${br(3, 12)} + ${br(2, 12)} = ${br(5, 12)}`, `<strong>Multiplizieren:</strong> Zähler mal Zähler, Nenner mal Nenner. ${br(2, 3)} · ${br(9, 4)} = ${br(18, 12)} = ${br(3, 2)}`, `<strong>Dividieren:</strong> mit dem Kehrwert multiplizieren. ${br(3, 5)} : ${br(9, 10)} = ${br(3, 5)} · ${br(10, 9)} = ${br(2, 3)}`]) + P('Kürzen darfst du nur Faktoren, nie einzelne Summanden. Gib Brüche hier mit Schrägstrich ein, zum Beispiel <strong>−5/12</strong>.')],
['Reihenfolge und Klammern', P('Es gilt: zuerst Klammern, dann Potenzen, dann Punktrechnung (· und :), zuletzt Strichrechnung (+ und −). Gleichrangiges rechnest du von links nach rechts.') + P('Beim <strong>Ausmultiplizieren</strong> trifft der Faktor vor der Klammer jeden Summanden in der Klammer: 3 · (x − 4) = 3x − 12. Steht ein Minus vor der Klammer, drehen sich alle Vorzeichen um: −(2x − 7) = −2x + 7.')]
],
merke: ul(['Gleiche Vorzeichen bei · und : → plus, verschiedene → minus.', 'Brüche addieren: gleicher Nenner. Multiplizieren: oben mal oben, unten mal unten. Dividieren: Kehrwert.', 'Klammer vor Potenz vor Punkt vor Strich.', 'Minus vor der Klammer: alle Vorzeichen in der Klammer umdrehen.']),
fehler: P('−(x − 5) wird zu −x − 5 gerechnet. Richtig ist −x + 5, denn das Minus gilt für beide Glieder. Prüfe mit einer Zahl: x = 2 ergibt −(2 − 5) = 3, und −2 + 5 = 3.'),
eltern: 'Lassen Sie Ihr Kind bei jeder Rechnung laut sagen, welche Regel es gerade benutzt.',
karten: [['(−) · (−) ergibt?', 'plus'], ['Wie dividiert man durch einen Bruch?', 'mit dem Kehrwert multiplizieren'], ['Wie heißt die Zahl unter dem Bruchstrich?', 'Nenner'], ['Wie heißt die Zahl über dem Bruchstrich?', 'Zähler'], ['Was muss man vor dem Addieren von Brüchen tun?', 'auf gleichen Nenner bringen'], ['−3² ergibt?', '−9'], ['(−3)² ergibt?', '9'], ['Wie nennt man das Vertauschen von Zähler und Nenner?', 'Kehrwert'], ['Wie heißt das Ergebnis einer Multiplikation?', 'Produkt'], ['Wie heißt das Ergebnis einer Addition?', 'Summe'], ['Wie heißt das Ergebnis einer Division?', 'Quotient']],
pool: [
N('−7 + 12 = ?', 5, 'Von −7 zwölf Schritte nach rechts.'),
N('4 − (−9) = ?', 13, 'Minus eine negative Zahl wird zu Plus: 4 + 9.'),
N('(−6) · 7 = ?', -42, 'Verschiedene Vorzeichen: negativ.'),
N('(−48) : (−8) = ?', 6, 'Gleiche Vorzeichen: positiv.'),
N('(−5)² = ?', 25, '(−5) · (−5) = 25.'),
N('−5² = ?', -25, 'Ohne Klammer wird nur die 5 quadriert.'),
N('3 + 4 · 5 = ?', 23, 'Punkt vor Strich: 4 · 5 = 20, dann 3 + 20.'),
N('20 − (8 − 3) · 2 = ?', 10, 'Klammer: 5, dann 5 · 2 = 10, dann 20 − 10.'),
N(`${br(2, 3)} + ${br(1, 6)} = ? (als Bruch)`, 5 / 6, '2/3 = 4/6, also 4/6 + 1/6 = 5/6.', { r: 3, zeig: '5/6' }),
N(`${br(3, 4)} − ${br(5, 8)} = ?`, 1 / 8, '3/4 = 6/8, also 6/8 − 5/8 = 1/8.', { r: 3, zeig: '1/8' }),
N(`${br(5, 6)} · ${br(3, 10)} = ?`, .25, '15/60 = 1/4.', { zeig: '1/4' }),
N(`${br(4, 7)} : ${br(2, 21)} = ?`, 6, '4/7 · 21/2 = 84/14 = 6.'),
T('Löse die Klammer auf: 5 · (2x − 3)', '10x-15', 'Jedes Glied mit 5 multiplizieren.', { form: 'aus', q: '5*(2x-3)' }),
T('Löse die Klammer auf: −(4a − 7)', '-4a+7', 'Minus vor der Klammer dreht alle Vorzeichen.', { form: 'aus', q: '-(4a-7)' }),
T('Fasse zusammen: 3x + 8 − x − 11', '2x-3', 'x-Glieder und Zahlen getrennt zusammenfassen.', { form: 'aus', q: '3x+8-x-11' }),
T('Vereinfache: 2(x + 4) − 3(x − 1)', '-x+11', '2x + 8 − 3x + 3 = −x + 11.', { form: 'aus', q: '2(x+4)-3(x-1)' }),
W('(−2)³ = −8', true, 'Drei negative Faktoren ergeben ein negatives Ergebnis.'),
W(`${br(1, 2)} + ${br(1, 3)} = ${br(2, 5)}`, false, 'Zähler und Nenner dürfen nicht einfach addiert werden. Richtig: 5/6.'),
A('Welche Zahl ist am größten?', ['−0,5', '−1', '−2,5', '−10'], 'Auf der Zahlengeraden liegt −0,5 am weitesten rechts.'),
K('Klicke alle Rechnungen an, deren Ergebnis negativ ist.', [['(−3) · 4', true], ['(−3) · (−4)', false], ['5 − 9', true], ['(−2)⁴', false], ['−2⁴', true], ['−7 + 8', false]], 'Verschiedene Vorzeichen, Subtraktion über null und −2⁴ ohne Klammer sind negativ.'),
S('Bringe die Rechnung 2 + 3 · (10 − 4)² in die richtige Reihenfolge.', ['Klammer: 10 − 4 = 6', 'Potenz: 6² = 36', 'Punkt: 3 · 36 = 108', 'Strich: 2 + 108 = 110'], 'Klammer, Potenz, Punkt, Strich.'),
Z('Ordne zu: positiv oder negativ?', ['positiv', 'negativ'], [['(−8) : 2', 1], ['(−8) : (−2)', 0], ['(−1)⁵', 1], ['(−1)⁶', 0], ['−(−3)', 0]], 'Bei ungerader Anzahl negativer Faktoren ist das Ergebnis negativ.'),
O('Erkläre in eigenen Worten, warum man beim Addieren von Brüchen einen gemeinsamen Nenner braucht.', P('Ein Bruch zählt Teile einer bestimmten Größe: Der Nenner sagt, wie groß die Teile sind, der Zähler, wie viele es sind. Nur gleich große Teile kann man zusammenzählen. Drittel und Viertel werden deshalb zuerst in Zwölftel zerlegt: 1/3 + 1/4 = 4/12 + 3/12 = 7/12.'), ['Nenner = Größe der Teile', 'nur gleich große Teile kann man zählen', 'ein Beispiel'])
],
gen: [
G('Vorzeichen', () => { const a = znz(-12, 12), b = znz(-12, 12), c = znz(-9, 9); return N(`${fz(a)} − ${kl(b)} · ${kl(c)} = ?`, a - b * c, `Zuerst ${kl(b)} · ${kl(c)} = ${fz(b * c)}, dann ${fz(a)} − ${kl(b * c)}.`); }),
G('Brüche addieren', () => { const n = zi(2, 9), m = zi(2, 9), a = zi(1, 8), b = zi(1, 8), z = a * m + b * n, N_ = n * m; return N(`${br(a, n)} + ${br(b, m)} = ? (Bruch oder gemischte Zahl)`, z / N_, '', { r: 3, zeig: bt(z, N_), s: [`Gemeinsamer Nenner: ${kgv(n, m)}`, `${br(a * kgv(n, m) / n, kgv(n, m))} + ${br(b * kgv(n, m) / m, kgv(n, m))}`, `Ergebnis gekürzt: ${bt(z, N_)}`] }); }),
G('Brüche dividieren', () => { const a = zi(1, 9), b = zi(2, 9), c = zi(1, 9), d = zi(2, 9), z = a * d, n = b * c; return N(`${br(a, b)} : ${br(c, d)} = ?`, z / n, '', { r: 3, zeig: bt(z, n), s: [`Mit dem Kehrwert multiplizieren: ${br(a, b)} · ${br(d, c)}`, `= ${br(a * d, b * c)}`, `Gekürzt: ${bt(z, n)}`] }); }),
G('Klammern auflösen', () => { const a = znz(-6, 6), b = znz(-9, 9), c = znz(-6, 6), d = znz(-9, 9), x = a - c, k = a * b - c * d; return T(`Vereinfache: ${fz(a)}(x ${vz(b)}) − ${kl(c)}(x ${vz(d)})`, poly([[x, 'x'], [k, '']]).replace(/−/g, '-').replace(/\s/g, ''), '', { form: 'aus', s: [`Erste Klammer: ${poly([[a, 'x'], [a * b, '']])}`, `Zweite Klammer mit umgedrehten Vorzeichen: ${vz(-c, 'x')} ${vz(-c * d)}`, `Zusammenfassen: ${poly([[x, 'x'], [k, '']])}`] }); })
]
});
