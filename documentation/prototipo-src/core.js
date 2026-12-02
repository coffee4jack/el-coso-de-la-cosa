/* ═══════════ Núcleo del prototipo: íconos, utilidades, registro de pantallas y navegación ═══════════ */
const P = {
  home:'M3 10.5 12 4l9 6.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z',
  box:'M21 8 12 3 3 8v8l9 5 9-5zM3 8l9 5 9-5M12 13v8',
  wallet:'M3 7a2 2 0 0 1 2-2h12v4M3 7v10a2 2 0 0 0 2 2h14a1 1 0 0 0 1-1v-3M3 7h16a1 1 0 0 1 1 1v3h-4a2 2 0 0 0 0 4h4',
  user:'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0',
  search:'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3',
  bell:'M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21h4',
  pin:'M12 21s-7-6.2-7-11a7 7 0 1 1 14 0c0 4.8-7 11-7 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
  cart:'M3 4h2l2.4 11.2a1 1 0 0 0 1 .8h9.2a1 1 0 0 0 1-.8L20 8H6M9 20.5a.6.6 0 1 0 0-1.2.6.6 0 0 0 0 1.2zM18 20.5a.6.6 0 1 0 0-1.2.6.6 0 0 0 0 1.2z',
  bag:'M5 8h14l-1 12H6zM9 8V6a3 3 0 0 1 6 0v2',
  clock:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2',
  star:'m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z',
  phone:'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2',
  back:'M15 18l-6-6 6-6', fwd:'M9 18l6-6-6-6', down:'M6 9l6 6 6-6', up:'M6 15l6-6 6 6',
  arrowR:'M5 12h14M13 6l6 6-6 6', arrowL:'M19 12H5M11 6l-6 6 6 6',
  check:'M5 12.5l4.5 4.5L19 7.5', x:'M6 6l12 12M18 6 6 18', plus:'M12 5v14M5 12h14', minus:'M5 12h14',
  filter:'M4 6h16M7 12h10M10 18h4', sliders:'M4 7h10M18 7h2M4 17h4M12 17h8M16 5v4M10 15v4', chart:'M4 20V10M10 20V4M16 20v-7M22 20H2',
  store:'M4 9l1.5-5h13L20 9M4 9v11h16V9M4 9a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0 2.7 2.7 0 0 0 5.3 0M10 20v-5h4v5',
  scooter:'M5.5 19a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM18.5 19a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM8 16.5h7l3.5-8H15M3 12h7v4.5',
  settings:'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM12 2v3M12 19v3M4.9 4.9 7 7M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1',
  shield:'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4',
  tag:'M3 12V4h8l10 10-8 8zM7.5 8.5h.01', ticket:'M3 8a2 2 0 0 0 0 4v4h18v-4a2 2 0 0 1 0-4V4H3zM9 4v16',
  cash:'M3 6h18v12H3zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 9v.01M18 15v.01',
  map:'M9 4 3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14',
  list:'M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01',
  cal:'M4 6h16v15H4zM4 10h16M8 3v4M16 3v4',
  heart:'M12 20s-8-4.6-8-10.5A4.5 4.5 0 0 1 12 6a4.5 4.5 0 0 1 8 3.5C20 15.4 12 20 12 20z',
  logout:'M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10',
  wifiOff:'M2 8.8A15 15 0 0 1 8 5.5M22 8.8A15 15 0 0 0 13 5M5 12.5a10 10 0 0 1 4-2.2M19 12.5a10 10 0 0 0-2-1.4M8.5 16a5 5 0 0 1 7 0M12 20h.01M3 3l18 18',
  receipt:'M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2zM9 8h6M9 12h6M9 16h3',
  users:'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21a7 7 0 0 1 14 0M16 3.2a4 4 0 0 1 0 7.6M22 21a7 7 0 0 0-4-6.3',
  percent:'M19 5 5 19M7 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
  edit:'M4 20h4L19 9l-4-4L4 16zM14 6l4 4', print:'M7 8V3h10v5M7 17H4v-7h16v7h-3M7 14h10v7H7z',
  eye:'M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  nav:'M3 11 21 3l-8 18-2-8z', alert:'M12 3 2 20h20zM12 9v5M12 17h.01', info:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 11v5M12 8h.01',
  grid:'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  mega:'M3 10v4h3l8 5V5l-8 5zM18 9a4 4 0 0 1 0 6',
  globe:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18',
  doc:'M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5',
  med:'M10.5 3.5a5 5 0 0 1 7 7l-7 7a5 5 0 0 1-7-7zM7 10l7 7',
  food:'M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M17 3c-2 0-3 2.5-3 6h3v12',
  crosshair:'M12 19a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM12 2v3M12 19v3M2 12h3M19 12h3M12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2z',
  chat:'M4 5h16v11H9l-5 4z', power:'M12 3v9M6.3 6.3a8 8 0 1 0 11.4 0',
  trend:'M3 17l6-6 4 4 8-8M15 7h6v6', layers:'M12 3 2 8l10 5 10-5zM2 13l10 5 10-5',
  palette:'M12 21a9 9 0 1 1 9-9c0 2-1.5 3-3.5 3H15a2 2 0 0 0-1 3.7A1.7 1.7 0 0 1 12 21zM7.5 11h.01M10 7h.01M15 7h.01',
  lock:'M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4', key:'M15 9a4 4 0 1 1-1.2-2.8M14 10l7 7v3h-3v-2h-2v-2l-3-3',
  flag:'M5 21V4h12l-2 4 2 4H5', bolt:'M13 3 4 14h7l-1 7 9-11h-7z', download:'M12 4v11M7 10l5 5 5-5M4 20h16', upload:'M12 20V9M7 14l5-5 5 5M4 4h16',
  paw:'M8 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM16 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM5 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM19 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM12 20c-3 0-5-1.5-5-3.5S9.5 12 12 12s5 2.5 5 4.5-2 3.5-5 3.5z',
  basket:'M3 10h18l-2 10H5zM7 10l4-6M17 10l-4-6M9 14v3M15 14v3',
  sound:'M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12',
  history:'M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5M12 7v5l3 2', fs:'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5',
  send:'M4 12 20 4l-6 16-3-7z', camera:'M4 8h3l2-3h6l2 3h3v12H4zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
  gift:'M4 11h16v10H4zM3 7h18v4H3zM12 7v14M12 7S10 3 8 4s0 3 4 3zM12 7s2-4 4-3 0 3-4 3z',
  help:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17h.01',
  moon:'M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z', copy:'M8 8h12v12H8zM4 16V4h12',
  link:'M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1',
  ledger:'M5 3h12a2 2 0 0 1 2 2v16H7a2 2 0 0 1-2-2zM5 17a2 2 0 0 1 2-2h12M9 7h6M9 11h4',
  scale:'M12 3v18M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0zM8 21h8',
  toggleI:'M7 7h10a5 5 0 0 1 0 10H7A5 5 0 0 1 7 7zM16 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  plug:'M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4', mail:'M3 5h18v14H3zM3 6l9 7 9-7',
  ad:'M3 5h18v14H3zM7 15l2.5-6 2.5 6M7.8 13h3.4M15 9v6h1.5a3 3 0 0 0 0-6z', building:'M4 21V4h11v17M15 9h5v12M8 8h3M8 12h3M8 16h3M3 21h18',
  more:'M5 12h.01M12 12h.01M19 12h.01',
  route:'M6 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM18 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM6 15V9a4 4 0 0 1 4-4h4M18 9v6a4 4 0 0 1-4 4h-4'
};
const ic = (n, s) => `<svg class="i" viewBox="0 0 24 24"${s ? ` style="font-size:${s}px"` : ''}><path d="${P[n] || P.info}"/></svg>`;
const L = n => 'L ' + Number(n).toLocaleString('es-HN', {minimumFractionDigits: 2, maximumFractionDigits: 2});
const go = (id, dir) => `data-go="${id}"${dir ? ` data-dir="${dir}"` : ''}`;
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));

/* fotos */
const ALIAS = {baleada: 'burger', pollo: 'chicken', tajada: 'wings', horchata: 'cocktail', cafe: 'dessert', pan: 'pastries'};
const pic = k => (typeof IMG !== 'undefined') && IMG[ALIAS[k] || k];
const photo = (k, h, r = 0) => `<img src="${pic(k)}" alt="" style="width:100%;height:${h};object-fit:cover;display:block;border-radius:${r}px">`;
const EMO = {manzana: '🍎', leche: '🥛', huevo: '🥚', arroz: '🍚', med: '💊', perro: '🐶', limpieza: '🧴', agua: '💧'};
const thumb = (k, size = 64, r = 14) => pic(k)
  ? `<div class="thumb" style="width:${size}px;height:${size}px;border-radius:${r}px"><img src="${pic(k)}" alt=""></div>`
  : `<div class="thumb" style="width:${size}px;height:${size}px;border-radius:${r}px;font-size:${size * .5}px">${EMO[k] || '🛍️'}</div>`;

/* piezas móviles comunes */
const sb = light => `<div class="sb${light ? ' light' : ''}"><span>9:41</span><span class="r"><svg class="i" viewBox="0 0 24 24" style="font-size:17px;stroke-width:2.2"><path d="M4 18v-2M9 18v-5M14 18v-8M19 18V7"/></svg><svg class="i" viewBox="0 0 24 24" style="font-size:17px;stroke-width:2.2"><path d="M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 19.5h.01M2 9a15 15 0 0 1 20 0"/></svg><span class="bat"></span></span></div>`;
const wordmark = (size = 40, color = '#fff') => `<span style="font-weight:700;font-size:${size}px;letter-spacing:-1px;color:${color};display:inline-flex;align-items:flex-start;gap:3px;line-height:1">delivra<span style="width:${size * .22}px;height:${size * .22}px;border-radius:50%;background:${color === '#fff' ? '#fff' : 'var(--accent)'};margin-top:${size * .06}px;display:inline-block"></span></span>`;
const topbar = (title, back, right = '<span style="width:44px"></span>') => `<div class="between" style="margin:4px 0 14px"><button class="icobtn press" ${go(back, 'back')}>${ic('arrowL')}</button><span class="h3">${title}</span>${right}</div>`;
const listRow = (i, t, right = '', attrs = '', sub = '') => `<div class="row" ${attrs} style="padding:13px 14px;border-top:1px solid var(--border)"><span class="kico">${ic(i)}</span><span style="flex:1;font-size:15px">${t}${sub ? `<div class="small">${sub}</div>` : ''}</span>${right}</div>`;

/* mapa ilustrado (sin proveedor externo) */
const ROUTE_D = 'M110 600 C 120 470, 230 470, 250 330 S 300 200, 290 170';
function mapSVG({route = false, pins = [], me = null, dense = false, mover = false, zones = false, id = 'm'} = {}) {
  const streets = ['M-20 120 C 120 100, 260 150, 420 110', 'M-20 300 C 140 280, 260 330, 420 290', 'M-20 470 C 120 500, 300 440, 420 480', 'M-20 640 C 160 610, 260 680, 420 640', 'M80 -20 C 100 200, 60 500, 110 900', 'M240 -20 C 220 260, 280 520, 250 900', 'M340 -20 C 360 200, 320 600, 360 900'];
  const blocks = [[14,140,70,120],[124,150,100,120],[270,140,60,130],[14,320,70,130],[124,330,100,120],[270,320,60,140],[124,500,100,120],[14,500,70,120],[270,500,60,120],[124,680,110,140],[14,680,80,60]];
  return `<svg viewBox="0 0 400 860" preserveAspectRatio="xMidYMid slice">
    <rect width="400" height="860" fill="#EDEAE3"/>
    ${blocks.map(([x,y,w,h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="#E4E0D6"/>`).join('')}
    <rect x="130" y="160" width="80" height="60" rx="14" fill="#D7EBDD"/><rect x="275" y="520" width="50" height="60" rx="14" fill="#D7EBDD"/>
    <path d="M-20 760 C 100 720, 200 800, 420 740" stroke="#CFE3F0" stroke-width="26" fill="none"/>
    ${streets.map(d => `<path d="${d}" stroke="#fff" stroke-width="${dense ? 9 : 12}" fill="none" stroke-linecap="round"/>`).join('')}
    ${zones ? `<path d="M30 90 L 220 70 L 250 300 L 60 330 Z" fill="rgba(59,183,126,.14)" stroke="#3BB77E" stroke-width="2.5" stroke-dasharray="6 5"/><path d="M230 300 L 390 280 L 385 560 L 210 520 Z" fill="rgba(59,130,246,.12)" stroke="#3B82F6" stroke-width="2.5" stroke-dasharray="6 5"/><path d="M40 520 L 200 540 L 230 780 L 30 760 Z" fill="rgba(226,154,45,.12)" stroke="#E29A2D" stroke-width="2.5" stroke-dasharray="6 5"/>` : ''}
    ${route ? `<path id="${id}-route" d="${ROUTE_D}" stroke="var(--accent)" stroke-width="6" fill="none" stroke-linecap="round"/><path d="${ROUTE_D}" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" stroke-dasharray="2 10"/>` : ''}
    ${pins.map(([x,y,c,t]) => `<g transform="translate(${x} ${y})"><path d="M0 0c-10-12-16-20-16-28a16 16 0 1 1 32 0c0 8-6 16-16 28z" fill="${c}" stroke="#fff" stroke-width="3"/><circle cy="-28" r="${t ? 11 : 6}" fill="#fff"/>${t ? `<text y="-24" text-anchor="middle" font-size="11" font-weight="700" fill="${c}" font-family="PT Sans">${t}</text>` : ''}</g>`).join('')}
    ${mover ? `<g><circle r="24" fill="rgba(59,183,126,.18)"><animate attributeName="r" values="14;26;14" dur="2s" repeatCount="indefinite"/></circle><circle r="13" fill="#fff"/><circle r="9" fill="var(--accent)"/><animateMotion dur="26s" repeatCount="indefinite" keyPoints="0.34;1" keyTimes="0;1" calcMode="linear"><mpath href="#${id}-route"/></animateMotion></g>` : ''}
    ${me ? `<g transform="translate(${me[0]} ${me[1]})"><circle r="26" fill="rgba(59,130,246,.15)"><animate attributeName="r" values="18;30;18" dur="2.4s" repeatCount="indefinite"/></circle><circle r="10" fill="#3B82F6" stroke="#fff" stroke-width="4"/></g>` : ''}
  </svg>`;
}

/* ilustraciones de presentación */
function scene(kind, size = 260) {
  const k = size / 260;
  const bubble = (n, x, y, d = 0) => `<div class="float" style="animation-delay:${d}s;position:absolute;left:${x * k}px;top:${y * k}px;width:${50 * k}px;height:${50 * k}px;border-radius:50%;background:#fff;display:grid;place-items:center;color:var(--accent);font-size:${24 * k}px;box-shadow:0 6px 14px rgba(1,15,28,.08)">${ic(n)}</div>`;
  const city = `<svg viewBox="0 0 260 260" style="position:absolute;inset:0;width:100%;height:100%"><clipPath id="cc${kind}"><circle cx="130" cy="130" r="130"/></clipPath><g clip-path="url(#cc${kind})"><rect width="260" height="260" fill="#E6F6EE"/>
    ${[[18,110,34,92],[56,128,30,74],[90,100,40,102],[134,120,28,82],[166,96,36,106],[206,124,40,78]].map(([x,y,w,h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="#fff" opacity=".9"/>`).join('')}
    <rect y="202" width="260" height="58" fill="#CBEBD9"/><path d="M10 230h240" stroke="#fff" stroke-width="3" stroke-dasharray="12 10"/></g></svg>`;
  const c = {
    stores: `<div class="float" style="position:absolute;left:50%;top:44%;transform:translate(-50%,-50%);font-size:${96 * k}px;color:var(--accent)">${ic('bag')}</div>${bubble('food', 18, 52)}${bubble('med', 196, 40, .6)}${bubble('basket', 26, 168, 1.2)}${bubble('paw', 196, 170, .3)}`,
    fast: `<div style="position:absolute;left:${40 * k}px;top:${118 * k}px;font-size:${104 * k}px;color:var(--accent);animation:ride 3s var(--ease-out) infinite alternate">${ic('scooter')}</div><div style="position:absolute;right:${40 * k}px;top:${132 * k}px;font-size:${64 * k}px;color:var(--ink)">${ic('home')}</div>${bubble('clock', 166, 36, .4)}`,
    cash: `<div class="float" style="position:absolute;left:50%;top:48%;margin:-${42 * k}px 0 0 -${75 * k}px;width:${150 * k}px;height:${84 * k}px;border-radius:14px;background:var(--accent);box-shadow:0 10px 24px rgba(59,183,126,.35);display:grid;place-items:center"><div style="width:${46 * k}px;height:${46 * k}px;border-radius:50%;background:rgba(255,255,255,.25);color:#fff;font-weight:700;font-size:${26 * k}px;display:grid;place-items:center">L</div></div>
      ${[[40,40],[110,26],[180,44]].map(([x,y],i) => `<div class="float" style="animation-delay:${i * .4}s;position:absolute;left:${x * k}px;top:${y * k}px;width:${32 * k}px;height:${32 * k}px;border-radius:50%;background:var(--star);color:#fff;font-weight:700;display:grid;place-items:center;box-shadow:0 0 0 3px rgba(255,255,255,.7)">L</div>`).join('')}`,
    rider: `<div style="position:absolute;left:${58 * k}px;top:${110 * k}px;font-size:${120 * k}px;color:var(--accent);animation:ride 3s var(--ease-out) infinite alternate">${ic('scooter')}</div>${bubble('wallet', 170, 40)}`,
    money: `<div class="float" style="position:absolute;left:50%;top:46%;transform:translate(-50%,-50%);font-size:${100 * k}px;color:var(--accent)">${ic('wallet')}</div>${bubble('chart', 30, 60, .5)}${bubble('clock', 190, 170, 1)}`,
    map: `<div style="position:absolute;left:50%;top:40%;transform:translate(-50%,-50%);font-size:${90 * k}px;color:var(--accent);animation:drop 1.6s var(--ease-out) infinite">${ic('pin')}</div>${bubble('nav', 36, 150, .2)}`
  }[kind];
  return `<div style="position:relative;width:${size}px;height:${size}px;margin:0 auto">${city}${c}</div>`;
}
document.head.insertAdjacentHTML('beforeend', '<style>@keyframes ride{from{transform:translateX(-8px)}to{transform:translateX(10px)}}@keyframes drop{0%,100%{transform:translate(-50%,-50%)}40%{transform:translate(-50%,-62%)}}</style>');

/* ═══════════ Registro de apps y pantallas ═══════════ */
const APPS = [];
const ORDER = [{id: 'inicio', title: 'Delivra', desc: 'Plataforma multivertical de comercio y entregas bajo demanda.', app: null}];
function defineApp(meta) { const a = {...meta, screens: []}; APPS.push(a); return a; }
function screen(app, id, title, desc, render, opts = {}) {
  const s = {id, title, desc, render, app, group: opts.group, reqs: opts.reqs || [], mount: opts.mount, sheets: opts.sheets || {}, actions: opts.actions || {}, bare: opts.bare, light: opts.light, bg: opts.bg, url: opts.url, active: opts.active, hint: opts.hint};
  if (opts.after) { /* se inserta junto a la pantalla relacionada, en el recorrido y en el índice */
    const ai = app.screens.findIndex(x => x.id === opts.after), oi = ORDER.findIndex(x => x.id === opts.after);
    app.screens.splice(ai + 1, 0, s); ORDER.splice(oi + 1, 0, s); return s;
  }
  app.screens.push(s); ORDER.push(s); return s;
}
/* agrega una opción al menú lateral de un sistema web, después de otra */
function addMenu(app, afterId, item) { const i = app.menu.findIndex(m => Array.isArray(m) && m[0] === afterId); app.menu.splice(i + 1, 0, item); }

/* ═══════════ Estado de la vista y temporizadores ═══════════ */
let cur = 0, timers = [];
const $ = id => document.getElementById(id);
const ctx = {
  every(ms, fn) { const t = setInterval(fn, ms); timers.push(() => clearInterval(t)); return t; },
  after(ms, fn) { const t = setTimeout(fn, ms); timers.push(() => clearTimeout(t)); return t; },
  clear() { timers.forEach(f => f()); timers = []; }
};
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const curScreen = () => ORDER[cur];
const root = () => $('stage').querySelector('.view:last-child') || $('stage').querySelector('.acontent') || $('stage');

/* ═══════════ Marcos ═══════════ */
function phoneShell(s) {
  return `<div class="phone fit" data-app="${s.app.key}"><div class="screen"><div class="island"></div><div class="homebar${s.light ? ' light' : ''}"></div></div></div>`;
}
function deskShell(s) {
  const a = s.app;
  return `<div class="browser fit" data-app="${a.key}"><div class="bbar"><span class="d" style="background:#FF5F57"></span><span class="d" style="background:#FEBC2E"></span><span class="d" style="background:#28C840"></span><span class="url">${ic('lock')} <span class="u"></span></span></div>
    <div class="app"><nav class="anav${a.dark ? ' dark' : ''}"><div class="brand">${wordmark(22, a.dark ? '#fff' : 'var(--text)')}<small>${a.brand}</small></div>
    ${a.menu.map(m => typeof m === 'string' ? `<div class="sec">${m}</div>` : `<button class="ai" data-nav="${m[0]}" ${go(m[0])}>${ic(m[1])}${m[2]}${m[3] ? `<span class="n">${m[3]}</span>` : ''}</button>`).join('')}
    <div style="flex:1;min-height:14px"></div><div class="row" style="padding:10px;border-radius:12px;${a.dark ? 'background:rgba(255,255,255,.06)' : 'background:var(--subtle)'}"><div class="av" style="width:34px;height:34px;font-size:13px">${a.user[0]}</div><div style="font-size:12.5px;line-height:1.25;min-width:0"><b>${a.user[1]}</b><div style="opacity:.6">${a.user[2]}</div></div></div></nav>
    <div class="amain"><div class="atop"><button class="asearch" data-act="cmdk">${ic('search', 16)} ${a.search}<kbd>Ctrl K</kbd></button><div style="flex:1"></div>${a.topRight || ''}
      <span class="icobtn flat" style="width:38px;height:38px;font-size:19px;position:relative" data-toast="Tienes 3 notificaciones nuevas">${ic('bell')}<span style="position:absolute;top:8px;right:9px;width:8px;height:8px;border-radius:50%;background:var(--danger)"></span></span></div>
    <div class="acontent"></div></div></div></div>`;
}
function bareDeskShell(s) {
  return `<div class="browser fit" data-app="${s.app.key}"><div class="bbar"><span class="d" style="background:#FF5F57"></span><span class="d" style="background:#FEBC2E"></span><span class="d" style="background:#28C840"></span><span class="url">${ic('lock')} <span class="u"></span></span></div><div class="bare" style="flex:1;display:flex;min-height:0"></div></div>`;
}

/* ═══════════ Navegación ═══════════ */
function fit() {
  const el = $('stage').querySelector('.fit'); if (!el) return;
  const st = $('stage'), w = st.clientWidth - 48, h = st.clientHeight - 64;
  el.style.setProperty('--s', Math.min(1, w / el.offsetWidth, h / el.offsetHeight));
}
function header(s) {
  $('crumb').textContent = s.app ? `${s.app.name} · ${s.app.sub}` : 'Ingeniería de Software I · 2026';
  $('ttl').textContent = s.title;
  $('desc').innerHTML = esc(s.desc) + (s.reqs?.length ?`<div class="reqs">${s.reqs.map(r => `<span class="req">${r}</span>`).join('')}</div>` : '');
  $('count').textContent = `${cur} / ${ORDER.length - 1}`;
}
function show(i, {animate = true, dir} = {}) {
  const prev = ORDER[cur];
  cur = Math.max(0, Math.min(ORDER.length - 1, i));
  const s = ORDER[cur];
  ctx.clear();
  header(s); buildNav();
  history.replaceState(null, '', '#' + s.id);
  const stage = $('stage');
  const sameMobile = s.app && s.app.kind === 'm' && prev !== s && prev.app === s.app && stage.querySelector('.phone');
  const sameDesk = s.app && s.app.kind === 'd' && prev.app === s.app && !s.bare && !prev.bare && stage.querySelector('.amain');
  if (sameMobile) return swapView(s, animate ? (dir || (ORDER.indexOf(s) < ORDER.indexOf(prev) ? 'back' : 'push')) : 'none');
  if (sameDesk) return swapDesk(s, animate);
  if (!s.app) stage.innerHTML = coverScreen();
  else if (s.app.kind === 'm') { stage.innerHTML = phoneShell(s); swapView(s, 'none'); }
  else if (s.bare) { stage.innerHTML = bareDeskShell(s); stage.querySelector('.bare').innerHTML = s.render(); stage.querySelector('.u').textContent = s.url; mountScreen(s, stage.querySelector('.bare')); }
  else { stage.innerHTML = deskShell(s); swapDesk(s, false); }
  if (s.app && s.app.kind === 'm') stage.insertAdjacentHTML('beforeend', `<div class="hint">${s.hint || 'Toca la pantalla para interactuar'} · <b>←</b> <b>→</b> para avanzar</div>`);
  fit();
  const el = stage.querySelector('.fit');
  if (animate && el && !reduced()) { el.classList.remove('enter'); void el.offsetWidth; el.classList.add('enter'); }
}
function swapView(s, mode) {
  const scr = $('stage').querySelector('.screen');
  scr.querySelector('.homebar').classList.toggle('light', !!s.light);
  const old = [...scr.querySelectorAll('.view')];
  const v = document.createElement('div'); v.className = 'view';
  if (s.bg) v.style.background = s.bg;
  v.innerHTML = s.render();
  scr.insertBefore(v, scr.querySelector('.homebar'));
  const done = () => old.forEach(o => o.remove());
  if (mode === 'none' || reduced() || !old.length) done();
  else if (mode === 'tab') { v.animate([{opacity: 0}, {opacity: 1}], {duration: 160, easing: 'ease-out'}); setTimeout(done, 160); }
  else {
    const back = mode === 'back', E = 'cubic-bezier(0.32,0.72,0,1)', D = 380;
    if (back) { scr.insertBefore(v, old[0]); v.animate([{transform: 'translateX(-28%)', filter: 'brightness(.92)'}, {transform: 'none', filter: 'none'}], {duration: D, easing: E});
      old.forEach(o => { o.style.zIndex = 2; o.animate([{transform: 'none'}, {transform: 'translateX(100%)'}], {duration: D, easing: E, fill: 'forwards'}); }); }
    else { v.style.zIndex = 2; v.animate([{transform: 'translateX(100%)', boxShadow: '-20px 0 40px rgba(1,15,28,.15)'}, {transform: 'none', boxShadow: '-20px 0 40px rgba(1,15,28,0)'}], {duration: D, easing: E});
      old.forEach(o => o.animate([{transform: 'none', filter: 'none'}, {transform: 'translateX(-28%)', filter: 'brightness(.92)'}], {duration: D, easing: E, fill: 'forwards'})); }
    setTimeout(() => { done(); v.style.zIndex = ''; }, D);
  }
  mountScreen(s, v);
}
function swapDesk(s, animate) {
  const st = $('stage'), c = st.querySelector('.acontent');
  st.querySelectorAll('.dscrim,.modal,.drawer,.cmdk,.alertov,.dtoast').forEach(e => e.remove());
  st.querySelector('.u').textContent = s.url || `${s.app.host}/${s.id.slice(2)}`;
  st.querySelectorAll('.ai').forEach(b => b.classList.toggle('on', b.dataset.nav === (s.active || s.id)));
  c.innerHTML = s.render(); c.scrollTop = 0;
  if (animate && !reduced()) c.animate([{opacity: 0, transform: 'translateY(4px)'}, {opacity: 1, transform: 'none'}], {duration: 180, easing: 'cubic-bezier(0.23,1,0.32,1)'});
  mountScreen(s, c);
}
function mountScreen(s, el) {
  el.querySelectorAll('[data-count]').forEach(countUp);
  if (s.mount) s.mount(el, ctx);
}
const indexOf = id => ORDER.findIndex(s => s.id === id);
const goTo = (id, dir) => { const i = indexOf(id); if (i >= 0) show(i, {dir}); };

/* ═══════════ Hojas, toasts, modales ═══════════ */
function openSheet(html) {
  const scr = $('stage').querySelector('.screen');
  if (scr) {
    closeSheet(true);
    scr.insertAdjacentHTML('beforeend', `<div class="scrim" data-close></div><div class="sheet"><div class="grab"></div>${html}</div>`);
    requestAnimationFrame(() => requestAnimationFrame(() => scr.querySelectorAll('.scrim,.sheet').forEach(e => e.classList.add('show'))));
    return scr.querySelector('.sheet');
  }
  return openModal(html);
}
function closeSheet(instant) {
  const st = $('stage');
  st.querySelectorAll('.scrim,.sheet,.dscrim,.modal,.drawer,.cmdk').forEach(e => { if (instant) e.remove(); else { e.classList.remove('show'); setTimeout(() => e.remove(), 380); } });
}
function openModal(html, cls = '') {
  const b = $('stage').querySelector('.browser'); closeSheet(true);
  b.insertAdjacentHTML('beforeend', `<div class="dscrim" data-close></div><div class="modal ${cls}">${html}</div>`);
  requestAnimationFrame(() => requestAnimationFrame(() => b.querySelectorAll('.dscrim,.modal').forEach(e => e.classList.add('show'))));
  return b.querySelector('.modal');
}
function openDrawer(html) {
  const b = $('stage').querySelector('.browser'); closeSheet(true);
  b.insertAdjacentHTML('beforeend', `<div class="dscrim" data-close style="top:42px"></div><div class="drawer">${html}</div>`);
  requestAnimationFrame(() => requestAnimationFrame(() => b.querySelectorAll('.dscrim,.drawer').forEach(e => e.classList.add('show'))));
  return b.querySelector('.drawer');
}
function toast(msg, icon = 'check') {
  const host = $('stage').querySelector('.screen') || $('stage').querySelector('.browser'); if (!host) return;
  const mobile = host.classList.contains('screen');
  host.querySelectorAll('.toast,.dtoast').forEach(t => t.remove());
  host.insertAdjacentHTML('beforeend', `<div class="${mobile ? 'toast' : 'dtoast'}">${ic(icon)}<span>${msg}</span></div>`);
  const t = host.querySelector(mobile ? '.toast' : '.dtoast');
  requestAnimationFrame(() => requestAnimationFrame(() => t.classList.add('show')));
  setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 400); }, 2200);
}
function confetti(el) {
  if (reduced()) return;
  const cols = ['#3BB77E', '#F5B301', '#3B82F6', '#E5484D', '#010F1C'];
  el.insertAdjacentHTML('beforeend', `<div class="confetti">${Array.from({length: 46}, (_, i) => `<i style="left:${Math.random() * 100}%;background:${cols[i % 5]};--dx:${(Math.random() - .5) * 160}px;--r:${Math.random() * 720}deg;animation-delay:${Math.random() * .4}s;animation-duration:${1.4 + Math.random()}s"></i>`).join('')}</div>`);
}
function countUp(el) {
  const to = parseFloat(el.dataset.count), dec = +(el.dataset.dec || 0), pre = el.dataset.pre || '', suf = el.dataset.suf || '';
  const fmt = v => pre + v.toLocaleString('es-HN', {minimumFractionDigits: dec, maximumFractionDigits: dec}) + suf;
  if (reduced()) { el.textContent = fmt(to); return; }
  const t0 = performance.now(), D = 700;
  const step = t => { const p = Math.min(1, (t - t0) / D), e = 1 - Math.pow(1 - p, 3); el.textContent = fmt(to * e); if (p < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}
const num = (v, dec = 0, pre = '', suf = '') => `<span class="mono" data-count="${v}" data-dec="${dec}" data-pre="${pre}" data-suf="${suf}">${pre}${Number(v).toLocaleString('es-HN', {minimumFractionDigits: dec, maximumFractionDigits: dec})}${suf}</span>`;
function typeInto(spans, digits, ms, done) {
  spans.forEach(s => { s.textContent = ''; s.classList.remove('on'); });
  digits.split('').forEach((d, i) => ctx.after(ms * (i + 1), () => { spans[i].textContent = d; spans[i].classList.add('pop'); spans.forEach((s, k) => s.classList.toggle('on', k === i + 1)); if (i === digits.length - 1 && done) done(); }));
  if (spans[0]) spans[0].classList.add('on');
}

/* ═══════════ Interacciones genéricas (delegadas) ═══════════ */
document.addEventListener('click', e => {
  const t = e.target;
  const close = t.closest('[data-close]'); if (close) { closeSheet(); return; }
  const g = t.closest('[data-go]'); if (g) { closeSheet(true); goTo(g.dataset.go, g.dataset.dir); return; }
  const sh = t.closest('[data-sheet]'); if (sh) { const f = curScreen().sheets[sh.dataset.sheet]; if (f) { const el = openSheet(f(sh)); el && el.querySelectorAll('[data-count]').forEach(countUp); } return; }
  const act = t.closest('[data-act]'); if (act) { const f = curScreen().actions[act.dataset.act] || ACTIONS[act.dataset.act]; if (f) f(act, e); if (!act.hasAttribute('data-toast')) return; }
  const tst = t.closest('[data-toast]'); if (tst) toast(tst.dataset.toast, tst.dataset.icon || 'check');
  const pk = t.closest('[data-pick]'); if (pk) { const grp = pk.closest('[data-group]') || pk.parentElement; grp.querySelectorAll('[data-pick]').forEach(x => x.classList.toggle('on', x === pk)); grp.dispatchEvent(new CustomEvent('pick', {bubbles: true, detail: pk.dataset.pick})); }
  const ck = t.closest('[data-check],.toggle'); if (ck && !pk) { ck.classList.toggle('on'); ck.dispatchEvent(new CustomEvent('check', {bubbles: true})); }
  const st = t.closest('[data-step]'); if (st) { const box = st.closest('.stepper'), b = box.querySelector('b'); const v = Math.max(+box.dataset.min || 0, +b.textContent + +st.dataset.step); b.textContent = v; b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); box.dispatchEvent(new CustomEvent('step', {bubbles: true, detail: v})); }
  const tb = t.closest('[data-tab]'); if (tb) { const sc = tb.closest('[data-tabs]'); sc.querySelectorAll('[data-tab]').forEach(x => x.classList.toggle('on', x === tb)); const scope = sc.closest('[data-scope]') || root(); scope.querySelectorAll('[data-panel]').forEach(p => { const on = p.dataset.panel === tb.dataset.tab; p.style.display = on ? '' : 'none'; if (on && !reduced()) p.animate([{opacity: 0}, {opacity: 1}], {duration: 160}); }); }
  const ac = t.closest('[data-acc]'); if (ac) ac.closest('.acc').classList.toggle('on');
});
const ACTIONS = {
  cmdk() {
    const b = $('stage').querySelector('.browser'); closeSheet(true);
    const items = curScreen().app.menu.filter(m => typeof m !== 'string');
    b.insertAdjacentHTML('beforeend', `<div class="dscrim" data-close></div><div class="cmdk"><div class="row" style="padding:16px 18px;border-bottom:1px solid var(--border)">${ic('search', 20)}<input placeholder="Buscar pantallas, pedidos, comercios…" style="flex:1;font-size:16px" autofocus></div>
      <div style="padding:8px 0;max-height:360px;overflow:auto"><div class="lbl" style="padding:6px 18px">Ir a</div>${items.map((m, i) => `<div class="ci ${i === 0 ? 'on' : ''}" ${go(m[0])}>${ic(m[1])}${m[2]}<span class="small" style="margin-left:auto">Abrir</span></div>`).join('')}</div></div>`);
    requestAnimationFrame(() => b.querySelectorAll('.dscrim,.cmdk').forEach(e => e.classList.add('show')));
    const inp = b.querySelector('.cmdk input'); inp.focus();
    inp.addEventListener('input', () => { const q = inp.value.toLowerCase(); let first = true; b.querySelectorAll('.cmdk .ci').forEach(ci => { const m = ci.textContent.toLowerCase().includes(q); ci.style.display = m ? '' : 'none'; ci.classList.toggle('on', m && first); if (m) first = false; }); });
    inp.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Enter') b.querySelector('.cmdk .ci.on')?.click(); if (e.key === 'Escape') closeSheet(true); });
  }
};

/* ═══════════ Índice lateral y portada ═══════════ */
function buildNav() {
  const s = ORDER[cur];
  $('nav').innerHTML = `<button class="sl ${cur === 0 ? 'on' : ''}" style="padding-left:12px;margin-bottom:4px" ${go('inicio')}>${ic('home')} &nbsp;Portada del prototipo</button>` +
    APPS.map(a => { let lastG; return `<div class="grp ${s.app === a ? 'on' : ''}"><button class="grp-h" ${go(a.screens[0].id)}><span class="ico">${ic(a.icon)}</span>${a.short}<span class="tag">${a.screens.length}</span></button><div class="grp-list">
      ${a.screens.map(x => { const gh = x.group && x.group !== lastG ? `<small class="sl" style="pointer-events:none">${x.group}</small>` : ''; lastG = x.group; return gh + `<button class="sl ${s.id === x.id ? 'on' : ''}" ${go(x.id)}>${x.title}</button>`; }).join('')}</div></div>`; }).join('');
  const on = $('nav').querySelector('.sl.on'); if (on) on.scrollIntoView({block: 'nearest'});
}
function coverScreen() {
  const total = ORDER.length - 1;
  return `<div class="cover fit">
  <div class="cv-h"><div><div class="cv-t">Delivra<span>.</span><br>Prototipo interactivo</div><div class="cv-p">Plataforma multivertical de comercio y entregas bajo demanda para Honduras, con pago en efectivo contra entrega. ${total} pantallas navegables en cuatro productos que comparten un mismo sistema visual.</div></div>
  <button class="dbtn" style="height:46px;padding:0 20px;font-size:15px" ${go(APPS[0].screens[0].id)}>Empezar recorrido ${ic('arrowR')}</button></div>
  <div style="display:grid;grid-template-columns:repeat(6,1fr);gap:12px;margin-bottom:18px">${['burger','sushi','pizza','tacos','ramen','pastries'].map(k => `<div style="height:104px;border-radius:18px;overflow:hidden;box-shadow:var(--shadow)">${photo(k, '104px')}</div>`).join('')}</div>
  <div class="cv-grid">${APPS.map(a => `<button class="cv-card" ${go(a.screens[0].id)}><div class="cv-ico" style="background:${a.color};color:#fff">${ic(a.icon)}</div><h3>${a.name}</h3><div class="small" style="font-weight:700;margin-top:-6px">${a.sub}</div><p>${a.desc}</p><div class="cv-meta"><span>${a.screens.length} pantallas</span><b>Ver ${ic('arrowR')}</b></div></button>`).join('')}</div>
  <div class="cv-foot"><div class="cv-f"><b>Color</b>Azul noche y verde de marca, arena para destacar.<div class="sw"><i style="background:#010F1C"></i><i style="background:#3BB77E"></i><i style="background:#EDE9E0"></i><i style="background:#F4F5F7"></i></div></div>
    <div class="cv-f"><b>Tipografía</b>PT Sans en todos los productos, con cifras tabulares en montos.</div>
    <div class="cv-f"><b>Interacción</b>Navegación con deslizamiento, hojas inferiores, toasts y estados vivos.</div>
    <div class="cv-f"><b>Movimiento</b>Curvas ease-out cortas; los sistemas web casi no animan: son de uso intensivo.</div></div></div>`;
}

/* ═══════════ Arranque ═══════════ */
function boot() {
  document.addEventListener('keydown', e => {
    if (e.target.matches('input,textarea')) return;
    /* atajos: sin animación, se sienten instantáneos */
    if (e.key === 'ArrowRight' || e.key === 'PageDown') show(cur + 1, {animate: false});
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') show(cur - 1, {animate: false});
    else if (e.key.toLowerCase() === 'f') toggleFull();
    else if (e.key === 'Escape') closeSheet();
    else if (e.key.toLowerCase() === 'k' && (e.ctrlKey || e.metaKey) && curScreen().app?.kind === 'd') { e.preventDefault(); ACTIONS.cmdk(); }
  });
  const toggleFull = () => { $('shell').classList.toggle('full'); if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {}); else document.exitFullscreen?.(); setTimeout(fit, 300); };
  $('prev').innerHTML = ic('back'); $('next').innerHTML = ic('fwd'); $('fs').innerHTML = ic('fs') + ' Presentar';
  $('prev').onclick = () => show(cur - 1); $('next').onclick = () => show(cur + 1); $('fs').onclick = toggleFull;
  document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement) $('shell').classList.remove('full'); setTimeout(fit, 300); });
  window.addEventListener('resize', fit);
  show(Math.max(0, indexOf(location.hash.slice(1))), {animate: false});
}
