/* TEIL 3: ZUSATZPROJEKT „DEIN SKATEPARK“ (Daten und Rechnungen, ohne Browser; bauen.mjs prüft alle Varianten).
   Alle Preise sind erfunden und für das Rechnen vereinfacht. */
const PARK_BUDGET = 90000;
const euro = v => `${fz(v)} €`;
const runde2 = v => Math.round(v * 100) / 100;

/* w: die gewählten Varianten-Objekte nach Etappen-id. braucht: Etappen, deren Wahl die Rechnung mitbestimmt. */
const parkFlaeche = w => (w.gelaende.a * w.gelaende.massstab / 100) * (w.gelaende.b * w.gelaende.massstab / 100);
const parkBelag = w => {
  const netto = parkFlaeche(w) * w.belag.preis, rabatt = parkFlaeche(w) > 500, nach = rabatt ? netto * 95 / 100 : netto;
  return { netto, rabatt, nach, brutto: Math.round(nach * 120 / 100) };
};
const parkRampe = w => {
  const s = runde2(Math.hypot(w.rampe.b, w.rampe.h)), a = runde2(s * w.rampe.breit);
  return { s, a, kosten: Math.round(a * 450) };
};
const parkRail = w => ({ k: (w.rail.ende - w.rail.d) / w.rail.l, kosten: w.rail.preis * w.rail.l + 500 });
const parkBowl = w => {
  const { r, t } = w.bowl, g = Math.round(Math.PI * r * r), m = Math.round(2 * Math.PI * r * t), v = Math.round(Math.PI * r * r * t);
  return { g, m, v, kosten: (g + m) * 150 + v * 40 };
};
const parkFest = w => {
  const f = w.fest;
  if (f.werte) {
    const s = f.werte.slice().sort((a, b) => a - b), mittel = s.reduce((a, b) => a + b, 0) / s.length, n = s.length;
    return { mittel, median: n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2, einnahmen: mittel * f.gaeste };
  }
  const x = (f.erw * f.karten - f.summe) / (f.erw - f.jug);
  return { x, y: f.karten - x, einnahmen: f.summe };
};

const PARK = [
  { id: 'gelaende', titel: 'Gelände', icon: '🗺️', thema: 'Maßstab und Fläche', frage: 'Wo soll dein Park stehen?', braucht: [],
    varianten: [
      { id: 'wiese', name: 'Wiese beim Sportplatz', massstab: 200, a: 12, b: 8, preis: 40, info: 'Am Plan 12 cm × 8 cm, Maßstab 1 : 200. Unterbau 40 € je m². Ruhig und günstig, aber eher klein.' },
      { id: 'parkplatz', name: 'Alter Parkplatz', massstab: 500, a: 6, b: 4, preis: 35, info: 'Am Plan 6 cm × 4 cm, Maßstab 1 : 500. Unterbau 35 € je m². Viel Platz: Mehr Fläche braucht aber auch mehr Belag.' },
      { id: 'eck', name: 'Eckgrundstück am Radweg', massstab: 250, a: 8, b: 8, preis: 45, info: 'Am Plan 8 cm × 8 cm, Maßstab 1 : 250. Unterbau 45 € je m². Gut mit dem Rad erreichbar.' }],
    aufgaben: w => {
      const g = w.gelaende, l = g.a * g.massstab / 100, b = g.b * g.massstab / 100, f = parkFlaeche(w);
      return [
        F(`${g.name}: Der Plan hat den Maßstab 1 : ${g.massstab}. Das Grundstück misst am Plan ${g.a} cm × ${g.b} cm. Wie lang und wie breit ist es wirklich?`, [['Länge', l, { e: 'm' }], ['Breite', b, { e: 'm' }]], '',
          { s: [`1 cm am Plan sind ${g.massstab} cm in Wirklichkeit, also ${fz(g.massstab / 100)} m.`, `${g.a} · ${fz(g.massstab / 100)} m = ${fz(l)} m und ${g.b} · ${fz(g.massstab / 100)} m = ${fz(b)} m`] }),
        N(`Dein Grundstück ist ${fz(l)} m lang und ${fz(b)} m breit. Wie groß ist die Fläche?`, f, '', { e: 'm²', s: ['Rechteck: A = Länge · Breite', `A = ${fz(l)} · ${fz(b)} = ${fz(f)} m²`] }),
        N(`Der Unterbau kostet ${g.preis} € je m². Was kostet er für ${fz(f)} m²?`, f * g.preis, '', { e: '€', s: ['Fläche mal Preis je m²', `${fz(f)} · ${g.preis} = ${euro(f * g.preis)}`] })];
    },
    kosten: w => parkFlaeche(w) * w.gelaende.preis,
    fakt: w => `${fz(w.gelaende.a * w.gelaende.massstab / 100)} m × ${fz(w.gelaende.b * w.gelaende.massstab / 100)} m = ${fz(parkFlaeche(w))} m²` },

  { id: 'belag', titel: 'Belag und Budget', icon: '🧱', thema: 'Prozentrechnung', frage: 'Worauf soll gefahren werden?', braucht: ['gelaende'],
    varianten: [
      { id: 'asphalt', name: 'Asphalt', preis: 55, info: '55 € je m² (ohne Umsatzsteuer). Etwas rau, hält rund 12 Jahre.' },
      { id: 'beton', name: 'Beton', preis: 90, info: '90 € je m² (ohne Umsatzsteuer). Glatt, hält rund 25 Jahre.' },
      { id: 'feinbeton', name: 'Geschliffener Beton', preis: 105, info: '105 € je m² (ohne Umsatzsteuer). Sehr glatt und leise, hält rund 25 Jahre.' }],
    aufgaben: w => {
      const f = parkFlaeche(w), b = parkBelag(w), p = w.belag.preis;
      return [
        N(`Deine Fläche hat ${fz(f)} m². ${w.belag.name} kostet ${p} € je m² ohne Umsatzsteuer. Wie viel ist das zusammen (netto)?`, b.netto, '', { e: '€', s: ['Fläche mal Preis je m²', `${fz(f)} · ${p} = ${euro(b.netto)}`] }),
        b.rabatt ? N(`Weil du mehr als 500 m² bestellst, bekommst du 5 % Rabatt auf ${euro(b.netto)}. Wie viel zahlst du netto?`, b.nach, '', { e: '€', s: ['5 % Rabatt: Du zahlst 95 %.', `${euro(b.netto)} · 0,95 = ${euro(b.nach)}`] }) : null,
        N(`Dazu kommen 20 % Umsatzsteuer auf ${euro(b.nach)}. Wie hoch ist der Preis mit Steuer (brutto)?`, b.brutto, '', { e: '€', r: 0, s: ['Mit 20 % Steuer sind es 120 %.', `${euro(b.nach)} · 1,2 = ${euro(b.brutto)}`] })].filter(Boolean);
    },
    kosten: w => parkBelag(w).brutto,
    fakt: w => `${fz(parkFlaeche(w))} m² · ${w.belag.preis} €${parkBelag(w).rabatt ? ', 5 % Rabatt' : ''}, plus 20 % USt.` },

  { id: 'rampe', titel: 'Rampe', icon: '📐', thema: 'Satz des Pythagoras', frage: 'Welche Rampe baust du?', braucht: [],
    varianten: [
      { id: 'mini', name: 'Mini-Rampe', h: .9, b: 1.2, breit: 4, info: '0,9 m hoch, 1,2 m Grundlänge, 4 m breit. Gut zum Lernen.' },
      { id: 'mittel', name: 'Mittlere Rampe', h: 1.6, b: 3, breit: 5, info: '1,6 m hoch, 3 m Grundlänge, 5 m breit. Schon mit Schwung.' },
      { id: 'gross', name: 'Große Rampe', h: 2.5, b: 6, breit: 6, info: '2,5 m hoch, 6 m Grundlänge, 6 m breit. Für Geübte.' }],
    aufgaben: w => {
      const v = w.rampe, r = parkRampe(w);
      return [
        N(`Die Rampe ist ${fz(v.h)} m hoch, am Boden ${fz(v.b)} m lang und steigt gerade an. Wie lang ist die schräge Fahrfläche?`, r.s, '', { e: 'm', s: ['Höhe und Grundlänge stehen im rechten Winkel: s² = h² + b²', `s² = ${fz(v.h)}² + ${fz(v.b)}² = ${fz(runde2(v.h * v.h + v.b * v.b))}`, `s = √${fz(runde2(v.h * v.h + v.b * v.b))} = ${fz(r.s)} m`] }),
        N(`Die Fahrfläche ist ${fz(r.s)} m lang und ${v.breit} m breit. Wie groß ist sie?`, r.a, '', { e: 'm²', s: [`A = ${fz(r.s)} · ${v.breit} = ${fz(r.a)} m²`] }),
        N(`Deine Rampe hat ${fz(r.a)} m² Fahrfläche. Ein Quadratmeter kostet samt Unterkonstruktion 450 €. Was kostet deine Rampe?`, r.kosten, '', { e: '€', s: [`${fz(r.a)} · 450 = ${euro(r.kosten)}`] })];
    },
    kosten: w => parkRampe(w).kosten,
    fakt: w => `Fahrfläche ${fz(parkRampe(w).s)} m lang, ${fz(parkRampe(w).a)} m²` },

  { id: 'rail', titel: 'Geländer', icon: '📈', thema: 'Lineare Funktion', frage: 'Welches Geländer (Rail) zum Sliden?', braucht: [],
    varianten: [
      { id: 'flach', name: 'Flaches Rail', d: 6, ende: 3, l: 3, preis: 600, info: 'Von 6 dm auf 3 dm Höhe, 3 m lang (waagrecht). Stahlrohr, 600 € je m plus 500 € Montage.' },
      { id: 'treppe', name: 'Langes Rail', d: 12, ende: 4, l: 4, preis: 600, info: 'Von 12 dm auf 4 dm Höhe, 4 m lang (waagrecht). Stahlrohr, 600 € je m plus 500 € Montage.' },
      { id: 'steil', name: 'Steiles Rail', d: 15, ende: 6, l: 3, preis: 900, info: 'Von 15 dm auf 6 dm Höhe, 3 m lang (waagrecht). Edelstahl, 900 € je m plus 500 € Montage.' }],
    aufgaben: w => {
      const v = w.rail, r = parkRail(w);
      return [
        N(`Das Rail beginnt in ${v.d} dm Höhe und endet ${v.l} m weiter in ${v.ende} dm Höhe. Wie groß ist die Steigung k (in dm je Meter)?`, r.k, '', { s: ['k = Höhenänderung : waagrechte Länge', `k = (${v.ende} − ${v.d}) : ${v.l} = ${fz(r.k)}`] }),
        Gr(`Zeichne die Gerade, auf der dein Rail liegt: h(x) = ${poly([[r.k, 'x'], [v.d, '']])} (x in Metern, y in Dezimetern).`, [{ name: 'g', k: r.k, d: v.d }], { bereich: [-1, v.d + 1] }),
        N(`Die Kosten sind K(x) = ${v.preis}x + 500 (x = Länge in m). Was kostet dein Rail mit x = ${v.l}?`, r.kosten, '', { e: '€', s: [`K(${v.l}) = ${v.preis} · ${v.l} + 500 = ${euro(r.kosten)}`] })];
    },
    kosten: w => parkRail(w).kosten,
    fakt: w => `h(x) = ${poly([[parkRail(w).k, 'x'], [w.rail.d, '']])} (dm), ${w.rail.l} m lang` },

  { id: 'bowl', titel: 'Bowl', icon: '⭕', thema: 'Kreis und Zylinder', frage: 'Wie groß wird die Bowl (die Mulde zum Fahren)?', braucht: [],
    varianten: [
      { id: 'klein', name: 'Kleine Bowl', r: 3, t: 1.2, info: 'Radius 3 m, Tiefe 1,2 m.' },
      { id: 'mittel', name: 'Mittlere Bowl', r: 3.5, t: 1.5, info: 'Radius 3,5 m, Tiefe 1,5 m.' },
      { id: 'gross', name: 'Große Bowl', r: 4, t: 1.8, info: 'Radius 4 m, Tiefe 1,8 m.' }],
    aufgaben: w => {
      const { r, t } = w.bowl, b = parkBowl(w);
      return [
        F(`Deine Bowl ist ein Zylinder mit r = ${fz(r)} m und Tiefe h = ${fz(t)} m. Berechne die Grundfläche G und die Mantelfläche M. Runde auf ganze m².`, [['G', b.g, { e: 'm²' }], ['M', b.m, { e: 'm²' }]], '',
          { r: 0, s: ['G = r²π und M = 2rπ · h', `G = ${fz(r)}² · π ≈ ${b.g} m²`, `M = 2 · ${fz(r)} · π · ${fz(t)} ≈ ${b.m} m²`] }),
        N(`Wie viel Erde muss für die Bowl ausgehoben werden? (r = ${fz(r)} m, h = ${fz(t)} m, auf ganze m³ runden)`, b.v, '', { e: 'm³', r: 0, s: ['V = G · h = r²π · h', `V = ${fz(r)}² · π · ${fz(t)} ≈ ${b.v} m³`] }),
        N(`Die Oberfläche (${b.g} m² Boden und ${b.m} m² Wand) kostet 150 € je m², der Aushub (${b.v} m³) 40 € je m³. Was kostet die Bowl?`, b.kosten, '', { e: '€', s: [`Oberfläche: (${b.g} + ${b.m}) · 150 = ${euro((b.g + b.m) * 150)}`, `Aushub: ${b.v} · 40 = ${euro(b.v * 40)}`, `Zusammen: ${euro(b.kosten)}`] })];
    },
    kosten: w => parkBowl(w).kosten,
    fakt: w => `r = ${fz(w.bowl.r)} m, h = ${fz(w.bowl.t)} m, Aushub ${parkBowl(w).v} m³` },

  { id: 'fest', titel: 'Eröffnung', icon: '🎉', thema: 'Gleichungssystem oder Statistik', frage: 'Wie bringt das Eröffnungsfest Geld ins Budget?', braucht: [],
    varianten: [
      { id: 'karten', name: 'Kleines Fest mit Eintritt', jug: 3, erw: 5, karten: 150, summe: 590, was: 'Die Musikanlage', ausgabe: 150, info: 'Jugendkarte 3 €, Erwachsene 5 €. Erwartet: 150 Karten und 590 € Einnahmen. Musikanlage: 150 €.' },
      { id: 'gross', name: 'Großes Fest mit Band', jug: 4, erw: 7, karten: 200, summe: 1040, was: 'Die Band', ausgabe: 700, info: 'Jugendkarte 4 €, Erwachsene 7 €. Erwartet: 200 Karten und 1040 € Einnahmen. Die Band kostet 700 €: mehr Stimmung, weniger Gewinn.' },
      { id: 'spende', name: 'Eintritt frei, Spendenbox', werte: [2, 5, 1, 10, 2, 4, 3, 5], gaeste: 200, was: 'Gratisgetränke', ausgabe: 250, info: 'Du schätzt aus einer kleinen Umfrage, was rund 200 Gäste spenden. Gratisgetränke: 250 €.' }],
    aufgaben: w => {
      const f = w.fest, e = parkFest(w), rest = e.einnahmen - f.ausgabe;
      const gewinn = N(`Du nimmst ${euro(e.einnahmen)} ein. ${f.was} ${f.was === 'Gratisgetränke' ? 'kosten' : 'kostet'} ${euro(f.ausgabe)}. Wie viel Gewinn bleibt für den Park?`, rest, '', { e: '€', s: [`Gewinn = Einnahmen − Ausgaben = ${e.einnahmen} − ${f.ausgabe} = ${euro(rest)}`] });
      if (f.werte) return [
        F(`In einer Umfrage sagen acht Leute, wie viel sie spenden würden (in €): ${f.werte.join(', ')}. Bestimme Mittelwert und Median.`, [['Mittelwert', e.mittel, { e: '€' }], ['Median', e.median, { e: '€' }]], '',
          { s: [`Mittelwert: Summe : Anzahl = ${f.werte.reduce((a, b) => a + b, 0)} : ${f.werte.length} = ${fz(e.mittel)}`, `Geordnet: ${f.werte.slice().sort((a, b) => a - b).join(', ')}`, `Median: Mitte zwischen den beiden mittleren Werten = ${fz(e.median)}`] }),
        N(`${f.gaeste} Gäste kommen und spenden im Schnitt so viel wie in der Umfrage (${fz(e.mittel)} €). Mit wie viel Geld rechnest du?`, e.einnahmen, '', { e: '€', s: [`${f.gaeste} · ${fz(e.mittel)} = ${euro(e.einnahmen)}`] }), gewinn];
      return [F(`${f.karten} Karten werden verkauft: Jugendkarten zu ${f.jug} € und Erwachsenenkarten zu ${f.erw} €. Zusammen kommen ${euro(f.summe)} herein. Wie viele Karten jeder Art sind es?`, [['Jugendkarten', e.x], ['Erwachsene', e.y]], '',
        { s: [`x + y = ${f.karten} und ${f.jug}x + ${f.erw}y = ${f.summe}`, `y = ${f.karten} − x einsetzen: ${f.jug}x + ${f.erw}(${f.karten} − x) = ${f.summe}`, `x = ${e.x}, y = ${e.y}`] }), gewinn];
    },
    kosten: w => w.fest.ausgabe - parkFest(w).einnahmen,      /* Gewinn verringert die Kosten */
    fakt: w => { const f = w.fest, e = parkFest(w); return (f.werte ? `Spenden: im Schnitt ${fz(e.mittel)} € von ${f.gaeste} Gästen` : `${e.x} Jugend- und ${e.y} Erwachsenenkarten`) + `, minus ${euro(f.ausgabe)} Ausgaben`; } }
];
