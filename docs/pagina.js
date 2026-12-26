// Idioma: ?lang= na URL, depois a escolha salva (a mesma da página inicial), depois o navegador.
const raiz = document.documentElement;
const META = JSON.parse(document.getElementById('meta-idiomas').textContent);
const L = (pt, en) => (raiz.lang === 'en' ? en : pt);
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const nf = (v, d = 0) => v.toLocaleString(raiz.lang === 'en' ? 'en-US' : 'pt-BR', { minimumFractionDigits: d, maximumFractionDigits: d });
const redesenhar = [];
function aplicarIdioma(id) {
  raiz.lang = id === 'en' ? 'en' : 'pt-BR';
  document.title = META[id].titulo;
  $('meta[name="description"]').content = META[id].descricao;
  for (const b of $$('.idiomas button')) b.setAttribute('aria-pressed', String(b.dataset.lang === id));
  for (const el of $$('[data-en]')) {
    const attr = el.dataset.attr || 'alt';
    if (el.dataset.pt === undefined) el.dataset.pt = el.getAttribute(attr);
    el.setAttribute(attr, id === 'en' ? el.dataset.en : el.dataset.pt);
  }
  redesenhar.forEach((f) => f());
}
let salvo = null;
try { salvo = localStorage.getItem('idioma'); } catch (e) { /* armazenamento bloqueado */ }
const daUrl = new URLSearchParams(location.search).get('lang');
const inicial = [daUrl, salvo].find((x) => x === 'pt' || x === 'en') || ((navigator.language || 'pt').toLowerCase().startsWith('pt') ? 'pt' : 'en');
for (const b of $$('.idiomas button')) b.addEventListener('click', () => {
  aplicarIdioma(b.dataset.lang);
  try { localStorage.setItem('idioma', b.dataset.lang); } catch (e) { /* ignora */ }
  const u = new URL(location.href);
  if (u.searchParams.has('lang')) { u.searchParams.set('lang', b.dataset.lang); history.replaceState(null, '', u); }
});
const pouco = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Três rotas fictícias entre A e B.
const r1 = $('#r1'), r2 = $('#r2');
const liga = (r) => r.getAttribute('aria-pressed') === 'true';
function desenhar() {
  const semEscada = liga(r1), verificada = liga(r2);
  const escolha = semEscada ? (verificada ? 2 : 3) : 1;
  const cor = (n) => (n === escolha ? '#f2f3e4' : '#91c4a9');
  const op = (n) => (n === escolha ? 1 : 0.65), lg = (n) => (n === escolha ? 16 : 7);
  const via = (n, d, extra = '') => `<path d="${d}" fill="none" stroke="${cor(n)}" stroke-width="${lg(n)}" opacity="${op(n)}" stroke-linejoin="round" ${extra}/>`;
  const degraus = [0, 1, 2, 3, 4, 5].map((i) => `<path d="M${296 + i * 16} 206v48" stroke="#0d392f" stroke-width="5"/>`).join('');
  $('#mapa-g').innerHTML =
    via(2, 'M60 230V80H620V230') + via(3, 'M60 230V390H250') + via(3, 'M250 390H420', 'stroke-dasharray="1 24" stroke-linecap="round"') + via(3, 'M420 390H620V230') + via(1, 'M60 230H620') +
    `<rect x="284" y="204" width="108" height="52" fill="${cor(1)}" opacity="${escolha === 1 ? 1 : 0.6}"/>${degraus}` +
    '<circle cx="60" cy="230" r="27" fill="#f2f3e4"/><circle cx="620" cy="230" r="27" fill="#f2f3e4"/>' +
    '<text x="60" y="237" text-anchor="middle" style="fill:#0d392f;font-weight:600">A</text><text x="620" y="237" text-anchor="middle" style="fill:#0d392f;font-weight:600">B</text>' +
    `<text x="340" y="52" text-anchor="middle" opacity="${escolha === 2 ? 1 : 0.8}">${L('510 m, com rampa', '510 m, with a ramp')}</text>` +
    `<text x="340" y="186" text-anchor="middle" opacity="${escolha === 1 ? 1 : 0.8}">${L('400 m, com escada', '400 m, with stairs')}</text>` +
    `<text x="340" y="436" text-anchor="middle" opacity="${escolha === 3 ? 1 : 0.8}">${L('440 m, 90 m sem vistoria', '440 m, 90 m not inspected')}</text>`;
  const t = escolha === 1
    ? L('A mais curta tem 400 metros e uma escada. É a que um aplicativo comum entregaria.', 'The shortest is 400 metres and has stairs. It is the one a common app would give you.')
    : escolha === 3
      ? L('Sem escada, a mais curta passa a ter 440 metros. Só que 90 deles ninguém vistoriou.', 'Without stairs, the shortest is now 440 metres. But nobody has inspected 90 of them.')
      : L('Sobra a rota de 510 metros, com rampa. São 110 metros a mais, todos vistoriados.', 'What is left is the 510-metre route, with a ramp. It is 110 metres longer, and all of it has been inspected.');
  $('#ver').textContent = !semEscada && verificada ? L('A de 400 metros foi vistoriada, então continua valendo, mesmo com a escada.', 'The 400-metre one has been inspected, so it still counts, even with the stairs.') : t;
  $('#mapa-t').textContent = $('#ver').textContent;
}
for (const r of [r1, r2]) r.addEventListener('click', () => { r.setAttribute('aria-pressed', String(!liga(r))); desenhar(); });
redesenhar.push(desenhar);

aplicarIdioma(inicial);
