import { useRef, useState } from 'react';
import Icon from './Icon';
import { useUI } from './overlays';

const PRIO = { alta: '#E5484D', media: '#E29A2D', baja: '#3B82F6' };

/**
 * Tablero kanban con arrastrar y soltar (HTML5 DnD), marcar como hecho, abrir detalle y agregar tarjetas.
 * columns: [{ key, title, color, cards: [{ id, title, desc, date, ago, who, whoColor, prio, tag }] }]
 */
export default function Kanban({ columns, addLabel = 'Agregar tarea', emptyLabel = 'Sin tareas', min = 260, onOpen, onMove, onAdd }) {
  const [cols, setCols] = useState(columns);
  const [dragId, setDragId] = useState(null);
  const [over, setOver] = useState(null);
  const [adding, setAdding] = useState(null);
  const { toast } = useUI();
  const bodies = useRef({});

  const drop = (e, to) => {
    e.preventDefault();
    setOver(null);
    if (!dragId) return;
    const from = cols.find((c) => c.cards.some((k) => k.id === dragId))?.key;
    if (!from || from === to) return;
    const card = cols.find((c) => c.key === from).cards.find((k) => k.id === dragId);
    const els = [...(bodies.current[to]?.querySelectorAll('[data-card]') || [])];
    let idx = els.findIndex((el) => e.clientY < el.getBoundingClientRect().top + el.offsetHeight / 2);
    if (idx < 0) idx = els.length;
    setCols(cols.map((c) => {
      if (c.key === from) return { ...c, cards: c.cards.filter((k) => k.id !== dragId) };
      if (c.key === to) { const cards = [...c.cards]; cards.splice(idx, 0, { ...card, fresh: true }); return { ...c, cards }; }
      return c;
    }));
    onMove?.(dragId, from, to);
    setDragId(null);
  };
  const toggleDone = (id) => setCols(cols.map((c) => ({ ...c, cards: c.cards.map((k) => (k.id === id ? { ...k, done: !k.done } : k)) })));
  const add = (key, title) => {
    const id = 'n' + Date.now();
    setCols(cols.map((c) => (c.key === key ? { ...c, cards: [{ id, title, date: 'Hoy', ago: 'ahora', who: 'AD', whoColor: '#010F1C', fresh: true }, ...c.cards] } : c)));
    setAdding(null);
    onAdd?.(id, key);
    toast('Agregado');
  };

  return (
    <div className="grid items-start gap-3.5 overflow-x-auto pb-1" style={{ gridTemplateColumns: `repeat(${cols.length}, minmax(${min}px, 1fr))` }}>
      {cols.map((col) => (
        <div key={col.key}
          onDragOver={(e) => { e.preventDefault(); setOver(col.key); }}
          onDragLeave={(e) => !e.currentTarget.contains(e.relatedTarget) && setOver(null)}
          onDrop={(e) => drop(e, col.key)}
          className={`flex min-h-[440px] flex-col rounded-[18px] border transition ${over === col.key ? 'border-accent bg-accent-sub' : 'border-line bg-[#F8F9FA]'}`}>
          <div className="flex items-center gap-2 px-3.5 pb-2.5 pt-3.5">
            <span className="h-2 w-2 rounded-full" style={{ background: col.color }} />
            <b className="text-[14.5px]">{col.title}</b>
            <span className="rounded-[7px] bg-white px-[7px] py-px text-[11.5px] font-bold text-text2 shadow-[inset_0_0_0_1px_rgba(1,15,28,.08)]">{col.cards.length}</span>
            <button onClick={() => setAdding(col.key)} aria-label="Agregar" className="ml-auto grid h-7 w-7 place-items-center rounded-lg text-base text-text2 hover:bg-white"><Icon n="plus" className="stroke-[3]" /></button>
          </div>
          <div ref={(el) => (bodies.current[col.key] = el)} className="flex flex-1 flex-col gap-2.5 px-2.5 py-1">
            {adding === col.key && <NewCard onSave={(t) => add(col.key, t)} onCancel={() => setAdding(null)} />}
            {col.cards.map((c) => (
              <div key={c.id} data-card draggable
                onDragStart={(e) => { setDragId(c.id); e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', String(c.id)); }}
                onDragEnd={() => { setDragId(null); setOver(null); }}
                className={`cursor-grab rounded-tile border border-line bg-white px-[13px] py-3 shadow-[0_1px_2px_rgba(1,15,28,.05)] transition active:cursor-grabbing hover:shadow-card ${dragId === c.id ? 'rotate-[1.5deg] opacity-40' : ''} ${c.fresh ? 'animate-newcard' : ''}`}>
                <div className="between">
                  <div className="row !gap-2">
                    <button onClick={() => toggleDone(c.id)} aria-label="Marcar como hecho"
                      className={`grid h-5 w-5 place-items-center rounded-full text-xs text-white transition ${c.done ? 'bg-accent' : 'shadow-[inset_0_0_0_1.6px_rgba(1,15,28,.16)]'}`}>
                      <Icon n="check" className={c.done ? 'opacity-100' : 'opacity-0'} />
                    </button>
                    {c.prio && <i className="inline-block h-[7px] w-[7px] rounded-full" title={`Prioridad ${c.prio}`} style={{ background: PRIO[c.prio] }} />}
                    {c.tag}
                  </div>
                  {onOpen && <button onClick={() => onOpen(c.id)} aria-label="Abrir" className="grid h-[22px] w-[26px] place-items-center rounded-[7px] text-base text-muted hover:bg-subtle"><Icon n="more" className="stroke-[3]" /></button>}
                </div>
                <b onClick={() => onOpen?.(c.id)} className={`my-[9px] mb-1 block cursor-pointer text-[14.5px] leading-tight ${c.done ? 'text-muted line-through' : ''}`}>{c.title}</b>
                {c.desc && <div className={`line-clamp-2 text-[12.5px] leading-snug text-text2 ${c.done ? 'opacity-50' : ''}`}>{c.desc}</div>}
                <div className="mt-2.5 flex flex-wrap items-center gap-2">
                  {c.date && <span className="rounded-md bg-subtle px-[7px] py-0.5 text-[11.5px] font-bold text-text2">{c.date}</span>}
                  {c.ago && <span className="inline-flex items-center gap-1 text-xs text-text2"><Icon n="clock" size={13} />{c.ago}</span>}
                  {c.who && <span className="ml-auto grid h-[22px] w-[22px] place-items-center rounded-full text-[11px] font-bold text-white" style={{ background: c.whoColor || '#3BB77E' }} title="Responsable">{c.who}</span>}
                </div>
              </div>
            ))}
            {!col.cards.length && adding !== col.key && (
              <div className="rounded-tile border-[1.5px] border-dashed border-line2 px-2.5 py-[22px] text-center text-[13px] text-text2">
                <Icon n="download" className="mx-auto mb-2 block text-2xl text-muted" />{emptyLabel}
              </div>
            )}
          </div>
          <button onClick={() => setAdding(col.key)} className="m-2.5 h-10 rounded-xl border-[1.5px] border-dashed border-line2 text-[13px] font-bold text-text2 hover:bg-white hover:text-ink">{addLabel}</button>
        </div>
      ))}
    </div>
  );
}

function NewCard({ onSave, onCancel }) {
  const [v, setV] = useState('');
  return (
    <div className="animate-fadein rounded-tile border-[1.5px] border-accent bg-white px-3 py-2.5">
      <input autoFocus value={v} onChange={(e) => setV(e.target.value)} placeholder="Título…" aria-label="Título"
        onKeyDown={(e) => { e.stopPropagation(); if (e.key === 'Escape') onCancel(); if (e.key === 'Enter' && v.trim()) onSave(v.trim()); }}
        className="w-full bg-transparent text-sm font-bold" />
      <div className="small mt-1.5">Enter para guardar · Esc para cancelar</div>
    </div>
  );
}
