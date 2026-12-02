/* ═══════════ Piezas comunes de los sistemas web (comercio y backoffice) ═══════════ */
const head = (t, s, actions = '', crumbs = '') => `<div class="between" style="margin-bottom:18px;align-items:flex-end"><div>${crumbs ? `<div class="crumbs">${crumbs}</div>` : ''}<div class="pt">${t}</div><div class="ps">${s}</div></div><div class="row" style="gap:8px">${actions}</div></div>`;
const kpi = (l, v, d, i, up = true, dec = 0, pre = '', suf = '') => `<div class="panel kpi"><div class="l"><span class="kico">${ic(i)}</span>${l}</div><div class="v">${typeof v === 'number' ? num(v, dec, pre, suf) : v}</div><div class="d ${up === null ? '' : up ? 'up' : 'down'}" style="${up === null ? 'color:var(--text2)' : ''}">${d}</div></div>`;
const STATUS = {Pendiente: 'warn', Nuevo: 'warn', 'En revisión': 'warn', 'Por rendir': 'warn', Programada: 'info', Aceptado: 'info', Preparando: 'info', Asignado: 'info', 'En ruta': 'info', Borrador: 'gray', Pausado: 'gray', Pausada: 'gray', Finalizada: 'gray', Cerrado: 'gray', Archivada: 'gray', Inactivo: 'gray',
  Listo: '', Entregado: '', Activo: '', Activa: '', Conciliado: '', Aprobado: '', Abierto: '', Pagada: '', Publicada: '', Vigente: '', Operativo: '', Resuelto: '',
  Cancelado: 'red', Suspendido: 'red', Diferencia: 'red', Rechazado: 'red', 'Sin asignar': 'red', Fallido: 'red', Vencido: 'red', Degradado: 'red', Alta: 'red', Media: 'warn', Baja: 'gray'};
const st = s => `<span class="pill ${STATUS[s] ?? 'gray'}">${s}</span>`;
const table = (cols, rows, opts = {}) => `<table><thead><tr>${cols.map(c => `<th${c.endsWith('>') ? ' style="text-align:right"' : ''}>${c.replace(/>$/, '')}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody></table>`;
const tr = (cells, attrs = '') => `<tr ${attrs}>${cells.map(c => Array.isArray(c) ? `<td style="text-align:right" class="mono">${c[0]}</td>` : `<td>${c}</td>`).join('')}</tr>`;
const av = (txt, bg = 'var(--ink)', size = 34) => `<div class="av" style="width:${size}px;height:${size}px;font-size:${size * .38}px;background:${bg}">${txt}</div>`;
const initials = n => n.split(' ').map(x => x[0]).slice(0, 2).join('');
function lineChart(w = 720, h = 220, a = [38, 52, 47, 63, 58, 76, 72, 88, 81, 97, 92, 110], b = [30, 36, 40, 44, 42, 55, 50, 60, 64, 70, 66, 78], labels = ['8a', '9a', '10a', '11a', '12p', '1p', '2p', '3p', '4p', '5p', '6p', '7p']) {
  const max = Math.max(...a, ...b) * 1.1;
  const pts = arr => arr.map((v, i) => `${30 + i * (w - 50) / (arr.length - 1)},${h - 26 - v * (h - 50) / max}`).join(' ');
  return `<svg viewBox="0 0 ${w} ${h}" style="width:100%;height:${h}px;display:block">${[0, 1, 2, 3].map(k => `<line x1="30" x2="${w - 20}" y1="${24 + k * (h - 50) / 3}" y2="${24 + k * (h - 50) / 3}" stroke="rgba(1,15,28,.06)"/>`).join('')}
    <defs><linearGradient id="gg${w}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3BB77E" stop-opacity=".22"/><stop offset="1" stop-color="#3BB77E" stop-opacity="0"/></linearGradient></defs>
    <polygon points="30,${h - 26} ${pts(a)} ${w - 20},${h - 26}" fill="url(#gg${w})" style="animation:fadein 900ms 300ms var(--ease-out) both"/>
    <polyline class="chartline" points="${pts(b)}" fill="none" stroke="#010F1C" stroke-width="2" stroke-dasharray="5 5" opacity=".45" style="animation:none;stroke-dashoffset:0"/>
    <polyline class="chartline" points="${pts(a)}" fill="none" stroke="#3BB77E" stroke-width="3" stroke-linejoin="round"/>
    ${labels.map((t, i) => `<text x="${30 + i * (w - 50) / (labels.length - 1)}" y="${h - 4}" font-size="11" text-anchor="middle" fill="#999" font-family="PT Sans">${t}</text>`).join('')}</svg>`;
}
const vbars = (vals, labels, hl = -1, h = 150, fmt) => `<div style="display:flex;align-items:flex-end;gap:10px;height:${h}px;padding:0 4px">${vals.map((v, i) => `<div style="flex:1;text-align:center" title="${fmt ? fmt(v) : v}"><div class="grow" style="animation-delay:${i * 35}ms;height:${v / Math.max(...vals) * (h - 24)}px;border-radius:8px 8px 4px 4px;background:${i === hl ? 'var(--accent)' : 'var(--accentSub)'}"></div><div style="font-size:11.5px;color:var(--muted);margin-top:6px">${labels[i]}</div></div>`).join('')}</div>`;
const hbar = (label, v, max, color = 'var(--accent)', right) => `<div style="margin-bottom:11px"><div class="between small" style="margin-bottom:5px"><span style="color:var(--text)">${label}</span><b>${right ?? v}</b></div><div class="bar"><i style="width:${v / max * 100}%;background:${color}"></i></div></div>`;
function donut(parts, size = 150) {
  let acc = 0; const total = parts.reduce((a, p) => a + p[1], 0), r = 54, c = 2 * Math.PI * r;
  return `<div class="row" style="gap:18px"><svg viewBox="0 0 140 140" style="width:${size}px;height:${size}px;transform:rotate(-90deg)">${parts.map(([, v, col]) => { const len = v / total * c, s = `<circle cx="70" cy="70" r="${r}" fill="none" stroke="${col}" stroke-width="20" stroke-dasharray="${len} ${c - len}" stroke-dashoffset="${-acc}"/>`; acc += len; return s; }).join('')}</svg>
    <div>${parts.map(([l, v, col]) => `<div class="row" style="gap:8px;font-size:13px;margin-bottom:7px"><i style="width:10px;height:10px;border-radius:3px;background:${col}"></i><span style="flex:1;min-width:110px">${l}</span><b>${Math.round(v / total * 100)} %</b></div>`).join('')}</div></div>`;
}
const filterBar = (chips, right = '') => `<div class="row" style="margin-bottom:14px;gap:8px;flex-wrap:wrap" data-group>${chips.map((c, i) => `<span class="chip g ${i ? '' : 'on'}" data-pick="${c}" style="height:32px;font-size:13px">${c}</span>`).join('')}<div style="flex:1"></div>${right}</div>`;
const searchBox = (ph, cls = 'tq') => `<label class="dfield" style="width:280px">${ic('search', 16)}<input class="${cls}" placeholder="${ph}"></label>`;
const pager = (txt = '1–8 de 214') => `<div class="between" style="padding:12px 16px;border-top:1px solid var(--border);font-size:12.5px;color:var(--text2)"><span>${txt}</span><div class="row" style="gap:6px"><span class="icobtn flat" style="width:30px;height:30px;font-size:15px">${ic('back')}</span><span class="icobtn flat" style="width:30px;height:30px;font-size:15px;background:var(--ink);color:#fff">1</span><span class="icobtn flat" style="width:30px;height:30px;font-size:13px">2</span><span class="icobtn flat" style="width:30px;height:30px;font-size:15px">${ic('fwd')}</span></div></div>`;
const formRow = (label, value, wide) => `<div style="${wide ? 'grid-column:1/-1' : ''}"><span class="flabel">${label}</span><label class="dfield"><input value="${esc(value)}"></label></div>`;
const reason = (ph = 'Motivo (obligatorio, queda en auditoría)…') => `<span class="flabel">Motivo</span><label class="dfield" style="height:auto;padding:10px 12px"><textarea rows="2" placeholder="${ph}" style="flex:1;border:0;outline:0;resize:none;font:inherit"></textarea></label>`;
/* filtro en vivo de una tabla por texto */
function liveFilter(el, inputSel = '.tq', rowSel = 'tbody tr') { const q = el.querySelector(inputSel); if (q) q.addEventListener('input', () => { const v = q.value.toLowerCase(); el.querySelectorAll(rowSel).forEach(r => r.style.display = r.textContent.toLowerCase().includes(v) ? '' : 'none'); }); }

/* ═══════════ Tablero tipo kanban (tickets y pedidos) ═══════════
   cols: [{key, title, color, cards:[{id, title, desc, date, ago, who, whoColor, prio, extra, done}]}] */
const PRIO = {alta: 'var(--danger)', media: 'var(--warning)', baja: 'var(--info)'};
const kcard = (c, col) => `<div class="kc ${c.done ? 'done' : ''} ${c.fresh ? 'newcard' : ''}" draggable="true" data-id="${c.id}" data-col="${col}">
  <div class="between"><div class="row" style="gap:8px"><span class="kchk" data-done>${ic('check')}</span>${c.prio ? `<i class="kprio" style="background:${PRIO[c.prio] || c.prio}" title="Prioridad ${c.prio}"></i>` : ''}${c.tag || ''}</div><button class="kmore" data-open>${ic('more', 18)}</button></div>
  <b class="kt" data-open>${c.title}</b>${c.desc ? `<div class="kd">${c.desc}</div>` : ''}
  <div class="kf">${c.date ? `<span class="kdate">${c.date}</span>` : ''}${c.ago ? `<span class="kago">${ic('clock', 13)} ${c.ago}</span>` : ''}${c.who ? `<span class="kav" style="background:${c.whoColor || 'var(--accent)'}" title="Responsable">${c.who}</span>` : ''}${c.extra || ''}</div></div>`;
const kempty = (label = 'Sin tareas') => `<div class="kempty">${ic('download')}${label}</div>`;
function board(cols, {add = 'Agregar tarea', empty = 'Sin tareas', min = 260} = {}) {
  return `<div class="kb" style="grid-template-columns:repeat(${cols.length},minmax(${min}px,1fr))" data-add="${add}" data-empty="${empty}">${cols.map(c => `<div class="kcol" data-col="${c.key}">
    <div class="kh"><span class="dot" style="color:${c.color || 'var(--muted)'}"></span><b>${c.title}</b><span class="kn">${c.cards.length}</span><div class="kib"><button data-kadd title="Agregar">${ic('plus')}</button><button title="Más opciones" data-toast="Ordenar, filtrar o archivar columna" data-icon="list">···</button></div></div>
    <div class="kbody">${c.cards.map(x => kcard(x, c.key)).join('') || kempty(empty)}</div>
    <button class="kaddb" data-kadd>${add}</button></div>`).join('')}</div>`;
}
/* activa arrastrar y soltar, marcar como hecho, abrir y agregar; onMove(id, de, a) y onOpen(id) son opcionales */
function mountBoard(el, {onMove, onOpen, onAdd, newCard} = {}) {
  const kb = el.querySelector('.kb'); if (!kb) return;
  const emptyLabel = kb.dataset.empty;
  const recount = () => kb.querySelectorAll('.kcol').forEach(col => { const body = col.querySelector('.kbody'), n = body.querySelectorAll('.kc').length; col.querySelector('.kn').textContent = n; const e = body.querySelector('.kempty'); if (!n && !e && !body.querySelector('.knew')) body.innerHTML = kempty(emptyLabel); if (n && e) e.remove(); });
  let dragId = null;
  kb.addEventListener('dragstart', e => { const c = e.target.closest('.kc'); if (!c) return; dragId = c.dataset.id; c.classList.add('drag'); e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', dragId); });
  kb.addEventListener('dragend', e => { e.target.closest('.kc')?.classList.remove('drag'); kb.querySelectorAll('.kcol.over').forEach(c => c.classList.remove('over')); });
  kb.addEventListener('dragover', e => { const col = e.target.closest('.kcol'); if (!col) return; e.preventDefault(); kb.querySelectorAll('.kcol.over').forEach(c => c !== col && c.classList.remove('over')); col.classList.add('over'); });
  kb.addEventListener('dragleave', e => { const col = e.target.closest('.kcol'); if (col && !col.contains(e.relatedTarget)) col.classList.remove('over'); });
  kb.addEventListener('drop', e => { const col = e.target.closest('.kcol'); if (!col || !dragId) return; e.preventDefault(); col.classList.remove('over');
    const card = kb.querySelector(`.kc[data-id="${dragId}"]`), from = card.dataset.col, to = col.dataset.col; if (from === to) return;
    const body = col.querySelector('.kbody'), after = [...body.querySelectorAll('.kc')].find(c => e.clientY < c.getBoundingClientRect().top + c.offsetHeight / 2);
    body.insertBefore(card, after || null); card.dataset.col = to; card.classList.add('newcard'); recount(); onMove && onMove(dragId, from, to); dragId = null; });
  kb.addEventListener('click', e => {
    const chk = e.target.closest('[data-done]'); if (chk) { e.stopPropagation(); chk.closest('.kc').classList.toggle('done'); return; }
    const op = e.target.closest('[data-open]'); if (op && onOpen) { onOpen(op.closest('.kc').dataset.id); return; }
    const add = e.target.closest('[data-kadd]'); if (add) { const body = add.closest('.kcol').querySelector('.kbody'); if (body.querySelector('.knew')) return; body.querySelector('.kempty')?.remove();
      body.insertAdjacentHTML('afterbegin', `<div class="knew fadein"><input placeholder="Título…"><div class="small" style="margin-top:6px">Enter para guardar · Esc para cancelar</div></div>`); const inp = body.querySelector('.knew input'); inp.focus();
      inp.addEventListener('keydown', ev => { ev.stopPropagation(); if (ev.key === 'Escape') { body.querySelector('.knew').remove(); recount(); } if (ev.key === 'Enter' && inp.value.trim()) { const id = 'n' + Date.now(), col = add.closest('.kcol').dataset.col; body.querySelector('.knew').outerHTML = kcard({...(newCard ? newCard(inp.value) : {}), id, title: esc(inp.value), date: 'Hoy', ago: 'ahora', who: 'AD', whoColor: 'var(--ink)', fresh: 1}, col); recount(); onAdd && onAdd(id, col); toast('Agregado'); } }); }
  });
  return {recount};
}
