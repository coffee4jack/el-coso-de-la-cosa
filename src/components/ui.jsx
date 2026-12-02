import { useState } from 'react';
import Icon from './Icon';
import { useCountUp } from '../lib/hooks';
import { L, N } from '../lib/format';
import { usePhoto } from '../lib/usePhoto';
import { useUI } from './overlays';

/* ───────── Botones ───────── */
const BTN = {
  primary: 'bg-accent text-white hover:bg-accent-hover',
  line: 'bg-white text-ink shadow-[inset_0_0_0_1px_rgba(1,15,28,.16)] hover:bg-subtle',
  ink: 'bg-ink text-white hover:bg-[#0B2236]',
  red: 'bg-danger text-white hover:opacity-90',
};
export function Btn({ variant = 'primary', size = 'md', icon, className = '', children, ...p }) {
  const sz = size === 'sm' ? 'h-[30px] px-[11px] text-[12.5px] rounded-lg' : 'h-[38px] px-[15px] text-[13.5px] rounded-[10px]';
  return (
    <button type="button" {...p}
      className={`inline-flex items-center gap-[7px] whitespace-nowrap font-bold transition active:scale-[.97] ${sz} ${BTN[variant]} ${className}`}>
      {icon && <Icon n={icon} className="text-[17px]" />}{children}
    </button>
  );
}

/* ───────── Pastillas y estados ───────── */
const PILL = {
  ok: 'bg-accent-sub text-accent-text', warn: 'bg-warn-sub text-warn-text', red: 'bg-danger-sub text-danger',
  info: 'bg-info-sub text-info', gray: 'bg-subtle text-text2', ink: 'bg-ink text-white',
};
export const Pill = ({ tone = 'ok', icon, className = '', children }) => (
  <span className={`inline-flex h-6 items-center gap-[5px] whitespace-nowrap rounded-full px-2.5 text-xs font-bold ${PILL[tone]} ${className}`}>
    {icon && <Icon n={icon} />}{children}
  </span>
);
const STATUS = {
  Pendiente: 'warn', Nuevo: 'warn', 'En revisión': 'warn', 'Por rendir': 'warn', Media: 'warn',
  Programada: 'info', Aceptado: 'info', Preparando: 'info', Asignado: 'info', 'En ruta': 'info',
  Borrador: 'gray', Pausado: 'gray', Pausada: 'gray', Finalizada: 'gray', Cerrado: 'gray', Archivada: 'gray', Inactivo: 'gray', Baja: 'gray',
  Cancelado: 'red', Suspendido: 'red', Diferencia: 'red', Rechazado: 'red', 'Sin asignar': 'red', Fallido: 'red', Vencido: 'red', Degradado: 'red', Alta: 'red',
};
/** Pastilla con color según el estado (los no listados son verdes: Activo, Entregado, Aprobado…). */
export const Status = ({ s, label }) => <Pill tone={STATUS[s] ?? 'ok'}>{label ?? s}</Pill>;

/* ───────── Estructura ───────── */
export const Panel = ({ className = '', children, ...p }) => <div className={`panel ${className}`} {...p}>{children}</div>;
export const PanelHead = ({ title, right }) => (
  <div className="flex items-center justify-between gap-2.5 px-[18px] pb-2.5 pt-4"><h3>{title}</h3>{right}</div>
);
export const PageHead = ({ title, subtitle, actions }) => (
  <div className="mb-[18px] flex flex-wrap items-end justify-between gap-3">
    <div><h1 className="text-2xl font-bold">{title}</h1><div className="mt-0.5 text-[13.5px] text-text2">{subtitle}</div></div>
    {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
  </div>
);
export const Grid = ({ cols = 'grid-cols-1 lg:grid-cols-[1.6fr_1fr]', className = '', children }) => (
  <div className={`grid gap-4 ${cols} ${className}`}>{children}</div>
);
export const Grid3 = ({ className = '', children }) => <div className={`grid grid-cols-1 gap-4 md:grid-cols-3 ${className}`}>{children}</div>;
export const Grid2 = ({ className = '', children }) => <div className={`grid grid-cols-1 gap-4 lg:grid-cols-2 ${className}`}>{children}</div>;
export const KpiGrid = ({ children }) => <div className="mb-4 grid grid-cols-2 gap-3.5 lg:grid-cols-4">{children}</div>;

/** Indicador: `up` true = verde, false = rojo, null = neutro. */
export function Kpi({ label, value, delta, icon, up = true, dec = 0, pre = '', suf = '' }) {
  const animated = useCountUp(typeof value === 'number' ? value : 0);
  const shown = typeof value === 'number' ? pre + N(animated, dec) + suf : value;
  return (
    <Panel className="px-[18px] py-4">
      <div className="flex items-center gap-[7px] text-[12.5px] text-text2">{icon && <span className="kico"><Icon n={icon} /></span>}{label}</div>
      <div className="mono mt-1.5 text-[26px] font-bold">{shown}</div>
      <div className={`mt-0.5 text-xs font-bold ${up === null ? 'text-text2' : up ? 'text-accent-text' : 'text-danger'}`}>{delta}</div>
    </Panel>
  );
}

/* ───────── Tablas ───────── */
/** cols: ['Pedido', 'Total>'] — el sufijo '>' alinea la columna a la derecha.
 *  rows: [{ cells: [nodo…], onClick, sel }] o directamente arreglos de celdas. */
export function Table({ cols, rows }) {
  const right = cols.map((c) => c.endsWith('>'));
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-[13.5px]">
        <thead><tr>{cols.map((c, i) => (
          <th key={i} className={`whitespace-nowrap border-b border-line bg-[#FBFBFC] px-4 py-2.5 text-[11px] font-bold uppercase tracking-[.06em] text-muted ${right[i] ? 'text-right' : 'text-left'}`}>{c.replace(/>$/, '')}</th>
        ))}</tr></thead>
        <tbody>{rows.map((r, ri) => {
          const row = Array.isArray(r) ? { cells: r } : r;
          return (
            <tr key={ri} onClick={row.onClick} className={`group ${row.onClick ? 'cursor-pointer' : ''} ${row.hidden ? 'hidden' : ''}`}>
              {row.cells.map((c, i) => (
                <td key={i} className={`border-b border-line px-4 py-[11px] align-middle group-last:border-b-0 ${row.sel ? 'bg-accent-sub' : row.onClick ? 'group-hover:bg-[#FAFBFB]' : ''} ${right[i] ? 'mono text-right' : ''}`}>{c}</td>
              ))}
            </tr>
          );
        })}</tbody>
      </table>
    </div>
  );
}
export const Pager = ({ text = '1–8 de 214' }) => (
  <div className="between border-t border-line px-4 py-3 text-[12.5px] text-text2">
    <span>{text}</span>
    <div className="flex gap-1.5">
      {['back', 'fwd'].map((n) => <span key={n} className="grid h-[30px] w-[30px] place-items-center rounded-lg text-[15px] hover:bg-subtle"><Icon n={n} /></span>)}
    </div>
  </div>
);

/* ───────── Controles ───────── */
export function Tabs({ tabs, value, onChange }) {
  return (
    <div className="inline-flex gap-1 rounded-xl bg-subtle p-1" role="tablist">
      {tabs.map((t) => {
        const o = typeof t === 'string' ? { id: t, label: t } : t;
        return (
          <button key={o.id} role="tab" aria-selected={value === o.id} onClick={() => onChange(o.id)}
            className={`flex items-center gap-1.5 whitespace-nowrap rounded-[9px] px-3.5 py-[7px] text-[13px] font-bold transition ${value === o.id ? 'bg-white text-ink shadow-[0_1px_3px_rgba(1,15,28,.08)]' : 'text-text2'}`}>
            {o.icon && <Icon n={o.icon} />}{o.label}
          </button>
        );
      })}
    </div>
  );
}
export const Chip = ({ on, tone = 'ink', onClick, className = '', children }) => (
  <button type="button" onClick={onClick}
    className={`inline-flex h-8 items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-3.5 text-[13px] transition active:scale-[.96] ${on ? (tone === 'green' ? 'bg-accent text-white' : 'bg-ink text-white') : 'bg-white shadow-[inset_0_0_0_1px_rgba(1,15,28,.08)]'} ${className}`}>
    {children}
  </button>
);
/** Grupo de chips de selección única. */
export function Chips({ items, value, onChange, tone = 'green', className = '' }) {
  return <div className={`flex flex-wrap items-center gap-2 ${className}`}>{items.map((t) => <Chip key={t} tone={tone} on={value === t} onClick={() => onChange(t)}>{t}</Chip>)}</div>;
}
export function Toggle({ on: init = false, onChange, label }) {
  const [on, setOn] = useState(init);
  return (
    <button type="button" role="switch" aria-checked={on} aria-label={label}
      onClick={(e) => { e.stopPropagation(); setOn(!on); onChange?.(!on); }}
      className={`relative inline-block h-[23px] w-10 flex-none rounded-xl transition-colors ${on ? 'bg-accent' : 'bg-[#D5D9DE]'}`}>
      <span className={`absolute left-[3px] top-[3px] h-[17px] w-[17px] rounded-full bg-white shadow transition-transform duration-200 ${on ? 'translate-x-[17px]' : ''}`} />
    </button>
  );
}
export function Cbox({ on: init = false, onChange, label }) {
  const [on, setOn] = useState(init);
  return (
    <button type="button" role="checkbox" aria-checked={on} aria-label={label} onClick={() => { setOn(!on); onChange?.(!on); }}
      className={`grid h-[22px] w-[22px] flex-none place-items-center rounded-[7px] text-sm text-white transition ${on ? 'bg-accent' : 'shadow-[inset_0_0_0_2px_rgba(1,15,28,.16)]'}`}>
      <Icon n="check" className={`transition ${on ? 'scale-100 opacity-100' : 'scale-50 opacity-0'}`} />
    </button>
  );
}
export const Radio = ({ on }) => (
  <span className={`h-[22px] w-[22px] flex-none rounded-full transition ${on ? 'shadow-[inset_0_0_0_7px_#3BB77E]' : 'shadow-[inset_0_0_0_2px_rgba(1,15,28,.16)]'}`} />
);
export const SearchBox = ({ placeholder, value, onChange, width = 'w-[280px]' }) => (
  <label className={`flex h-10 max-w-full items-center gap-2 rounded-[10px] bg-white px-3 text-[13.5px] shadow-[inset_0_0_0_1px_rgba(1,15,28,.16)] focus-within:shadow-[inset_0_0_0_2px_#3BB77E] ${width}`}>
    <Icon n="search" className="text-base text-muted" />
    <input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className="h-full min-w-0 flex-1 bg-transparent" aria-label={placeholder} />
  </label>
);
/** Campo de formulario con etiqueta. */
export function Field({ label, value, onChange, prefix, wide, mono, ...p }) {
  return (
    <div className={wide ? 'col-span-full' : ''}>
      <span className="mb-1.5 mt-3 block text-xs font-bold text-text2">{label}</span>
      <label className="flex h-10 items-center gap-2 rounded-[10px] bg-white px-3 text-[13.5px] shadow-[inset_0_0_0_1px_rgba(1,15,28,.16)] focus-within:shadow-[inset_0_0_0_2px_#3BB77E]">
        {prefix && <span className="small">{prefix}</span>}
        <input aria-label={label} {...p} value={value} onChange={(e) => onChange?.(e.target.value)} readOnly={!onChange} className={`h-full min-w-0 flex-1 bg-transparent ${mono ? 'mono' : ''}`} />
      </label>
    </div>
  );
}
export const Reason = ({ placeholder = 'Motivo (obligatorio, queda en auditoría)…', label = 'Motivo', rows = 2, defaultValue }) => (
  <div>
    <span className="mb-1.5 mt-3 block text-xs font-bold text-text2">{label}</span>
    <textarea rows={rows} defaultValue={defaultValue} placeholder={placeholder}
      className="w-full resize-none rounded-[10px] bg-white px-3 py-2.5 text-[13.5px] shadow-[inset_0_0_0_1px_rgba(1,15,28,.16)] focus:shadow-[inset_0_0_0_2px_#3BB77E]" />
  </div>
);
export const FieldLabel = ({ children, first }) => <span className={`mb-1.5 block text-xs font-bold text-text2 ${first ? '' : 'mt-3'}`}>{children}</span>;

export const Bar = ({ value, color = 'bg-accent', h = 'h-2', className = '' }) => (
  <div className={`overflow-hidden rounded-lg bg-subtle ${h} ${className}`}>
    <i className={`block h-full rounded-lg transition-[width] duration-[400ms] ease-out ${color}`} style={{ width: `${Math.min(100, value)}%` }} />
  </div>
);
export const Avatar = ({ text, bg = '#010F1C', size = 34 }) => (
  <div className="grid flex-none place-items-center rounded-full font-bold text-white" style={{ width: size, height: size, fontSize: size * 0.38, background: bg }}>{text}</div>
);
const swapToFallback = (fallback) => (e) => { if (fallback && !e.currentTarget.src.endsWith(fallback)) e.currentTarget.src = fallback; };

export function Thumb({ k, size = 38, r = 10 }) {
  const { src, fallback, credit } = usePhoto(k);
  return (
    <div className="grid flex-none place-items-center overflow-hidden bg-[#F3F4F6]" style={{ width: size, height: size, borderRadius: r, fontSize: size * 0.5 }}>
      {src ? <img src={src} alt="" title={credit} loading="lazy" onError={swapToFallback(fallback)} className="h-full w-full object-cover" /> : '🛍️'}
    </div>
  );
}
export function Photo({ k, h, className = '' }) {
  const { src, fallback, credit } = usePhoto(k);
  return <img src={src} alt="" title={credit} loading="lazy" onError={swapToFallback(fallback)} style={{ height: h }} className={`block w-full object-cover ${className}`} />;
}
export const KIcon = ({ n, className = '', style }) => <span className={`kico ${className}`} style={style}><Icon n={n} /></span>;
export const Legend = ({ items }) => (
  <div className="legend">{items.map(([c, t]) => <span key={t}><i style={{ background: c }} />{t}</span>)}</div>
);
export const Note = ({ icon = 'info', tone = 'ok', children }) => {
  const t = { ok: 'bg-accent-sub text-accent-text', warn: 'bg-warn-sub text-[#8A5A14]', info: 'bg-info-sub text-info' }[tone];
  return <div className={`flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-[13px] ${t}`}><Icon n={icon} className="text-lg" />{children}</div>;
};
export const Kv = ({ rows, className = '' }) => (
  <div className={className}>{rows.map(([a, b]) => (
    <div key={a} className="between border-b border-line py-[9px] text-[13.5px] last:border-b-0"><span>{a}</span><b>{b}</b></div>
  ))}</div>
);
/** Botón que muestra un toast al pulsarlo (acciones aún sin backend). */
export function ToastBtn({ msg, toastIcon = 'check', ...p }) {
  const { toast } = useUI();
  return <Btn {...p} onClick={() => toast(msg, toastIcon)} />;
}
export { L, N };
