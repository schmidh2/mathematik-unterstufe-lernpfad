/* TEIL 11: ROUTER UND START */
function route() {
  const [path, qs] = (location.hash || '#/').slice(1).split('?');
  const seg = path.split('/').filter(Boolean);
  const q = new URLSearchParams(qs || '');
  const s0 = seg[0], s1 = seg[1];
  /* Beim Rechnen ist die Kopfzeile am Handy kleiner; der aktuelle Bereich ist im Menü markiert */
  document.body.classList.toggle('uebt', s0 === 'ueben' || s0 === 'spiel' || (s0 === 'rechnen' && !!s1));
  const bereich = '#/' + (['rechnen', 'karten', 'eltern', 'avatar'].includes(s0) ? s0 : '');
  document.querySelectorAll('nav.barnav a').forEach(a => a.getAttribute('href') === bereich ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  if (s0 === 'thema') return view(() => themaPage(s1));
  if (s0 === 'ueben') return view(() => ueben(s1));
  if (s0 === 'spiel') return view(() => spielPage(s1));
  if (s0 === 'karten') return view(() => kartenPage(q));
  if (s0 === 'rechnen') return view(() => s1 ? rechnenUeben(s1) : rechnenPage());
  if (s0 === 'eltern') return view(() => s1 === 'abfrage' ? elternAbfrage(q) : elternPage());
  if (s0 === 'avatar') return view(avatarPage);
  if (s0 === 'skatepark') return view(() => parkPage(s1));
  if (s0 === 'datenschutz') return view(datenschutzPage);
  view(home);
}
window.addEventListener('hashchange', route);
avatarKopf();
document.getElementById('reset').addEventListener('click', () => {
  if (!confirm('Willst du wirklich alles löschen, was diese Seite auf diesem Gerät gespeichert hat? Dann sind Fortschritt, Sterne, Merkkarten-Stand und Avatar (samt Namen) weg.')) return;
  try { localStorage.removeItem(KEY); } catch (e) {}
  location.reload();
});
route();
