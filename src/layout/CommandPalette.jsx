import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../components/Icon';
import { useUI } from '../components/overlays';
import { SCREENS } from '../screens';

/** Paleta Ctrl/⌘+K: salta a cualquier pantalla del registro. */
export default function CommandPalette() {
  const { palette, close } = useUI();
  const nav = useNavigate();
  const [q, setQ] = useState('');
  const [i, setI] = useState(0);
  const ref = useRef(null);
  const items = useMemo(() => SCREENS.filter((s) => (s.title + ' ' + (s.group || '')).toLowerCase().includes(q.toLowerCase())), [q]);

  useEffect(() => { if (palette) { setQ(''); setI(0); setTimeout(() => ref.current?.focus(), 0); } }, [palette]);
  if (!palette) return null;

  const go = (s) => { nav('/' + s.path); close(); };
  const onKey = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setI((x) => Math.min(items.length - 1, x + 1)); }
    if (e.key === 'ArrowUp') { e.preventDefault(); setI((x) => Math.max(0, x - 1)); }
    if (e.key === 'Enter' && items[i]) go(items[i]);
  };

  return (
    <>
      <div className="fixed inset-0 z-[70] bg-ink/40" onClick={close} />
      <div role="dialog" aria-label="Buscar pantallas" className="fixed left-1/2 top-[110px] z-[71] w-[92vw] max-w-[600px] -translate-x-1/2 animate-fadein overflow-hidden rounded-2xl bg-white shadow-modal">
        <div className="row border-b border-line px-[18px] py-4">
          <Icon n="search" size={20} />
          <input ref={ref} value={q} onChange={(e) => { setQ(e.target.value); setI(0); }} onKeyDown={onKey}
            placeholder="Buscar pantallas…" aria-label="Buscar pantallas" className="flex-1 text-base" />
        </div>
        <div className="max-h-[360px] overflow-auto py-2">
          <div className="lbl px-[18px] py-1.5">Ir a</div>
          {items.map((s, k) => (
            <button key={s.id} onClick={() => go(s)} onMouseEnter={() => setI(k)}
              className={`flex w-full items-center gap-2.5 px-[18px] py-2.5 text-left text-sm ${k === i ? 'bg-accent-sub' : ''}`}>
              <Icon n={s.icon} />{s.title}<span className="small ml-auto">{s.group || 'General'}</span>
            </button>
          ))}
          {!items.length && <div className="small px-[18px] py-6 text-center">Sin resultados</div>}
        </div>
      </div>
    </>
  );
}
