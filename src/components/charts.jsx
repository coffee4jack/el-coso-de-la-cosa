import { N } from '../lib/format';

/** Línea con área (serie `a` verde, `b` punteada de referencia). */
export function LineChart({ w = 720, h = 220, a = [38, 52, 47, 63, 58, 76, 72, 88, 81, 97, 92, 110], b = [30, 36, 40, 44, 42, 55, 50, 60, 64, 70, 66, 78], labels = ['8a', '9a', '10a', '11a', '12p', '1p', '2p', '3p', '4p', '5p', '6p', '7p'] }) {
  const max = Math.max(...a, ...b) * 1.1;
  const pts = (arr) => arr.map((v, i) => `${30 + (i * (w - 50)) / (arr.length - 1)},${h - 26 - (v * (h - 50)) / max}`).join(' ');
  const id = `g${w}${h}`;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="block w-full" style={{ height: h }} role="img" aria-label="Gráfico de líneas">
      {[0, 1, 2, 3].map((k) => <line key={k} x1="30" x2={w - 20} y1={24 + (k * (h - 50)) / 3} y2={24 + (k * (h - 50)) / 3} stroke="rgba(1,15,28,.06)" />)}
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3BB77E" stopOpacity=".22" /><stop offset="1" stopColor="#3BB77E" stopOpacity="0" /></linearGradient></defs>
      <polygon points={`30,${h - 26} ${pts(a)} ${w - 20},${h - 26}`} fill={`url(#${id})`} />
      <polyline points={pts(b)} fill="none" stroke="#010F1C" strokeWidth="2" strokeDasharray="5 5" opacity=".45" />
      <polyline points={pts(a)} fill="none" stroke="#3BB77E" strokeWidth="3" strokeLinejoin="round" />
      {labels.map((t, i) => <text key={i} x={30 + (i * (w - 50)) / (labels.length - 1)} y={h - 4} fontSize="11" textAnchor="middle" fill="#999">{t}</text>)}
    </svg>
  );
}

/** Barras verticales; `hl` resalta una posición. */
export function VBars({ vals, labels, hl = -1, h = 150 }) {
  const max = Math.max(...vals);
  return (
    <div className="flex items-end gap-2.5 px-1" style={{ height: h }}>
      {vals.map((v, i) => (
        <div key={i} className="flex h-full flex-1 flex-col justify-end text-center" title={String(v)}>
          <div className="origin-bottom animate-grow rounded-md" style={{ height: `${(v / max) * 82}%`, animationDelay: `${i * 35}ms`, background: i === hl ? '#3BB77E' : '#BFE6D2' }} />
          <div className="mt-1.5 text-[11px] text-text2">{labels[i]}</div>
        </div>
      ))}
    </div>
  );
}

/** Barra horizontal con etiqueta y valor. */
export const HBar = ({ label, v, max = 100, color = '#3BB77E', right }) => (
  <div className="mb-[11px]">
    <div className="between small mb-[5px]"><span className="text-ink">{label}</span><b>{right ?? v}</b></div>
    <div className="h-2 overflow-hidden rounded-lg bg-subtle"><i className="block h-full rounded-lg transition-[width] duration-500" style={{ width: `${(v / max) * 100}%`, background: color }} /></div>
  </div>
);

/** Dona con leyenda de porcentajes. parts: [[nombre, valor, color]] */
export function Donut({ parts, size = 150 }) {
  const total = parts.reduce((a, p) => a + p[1], 0);
  const r = 54, c = 2 * Math.PI * r;
  let acc = 0;
  return (
    <div className="flex flex-wrap items-center gap-[18px]">
      <svg viewBox="0 0 140 140" style={{ width: size, height: size, transform: 'rotate(-90deg)' }} role="img" aria-label="Gráfico de dona">
        {parts.map(([, v, col]) => {
          const len = (v / total) * c;
          const el = <circle key={col + v} cx="70" cy="70" r={r} fill="none" stroke={col} strokeWidth="20" strokeDasharray={`${len} ${c - len}`} strokeDashoffset={-acc} />;
          acc += len;
          return el;
        })}
      </svg>
      <div>{parts.map(([l, v, col]) => (
        <div key={l} className="mb-[7px] flex items-center gap-2 text-[13px]">
          <i className="h-2.5 w-2.5 rounded-[3px]" style={{ background: col }} /><span className="min-w-[110px] flex-1">{l}</span><b>{Math.round((v / total) * 100)} %</b>
        </div>
      ))}</div>
    </div>
  );
}

/** Embudo horizontal: rows [[etiqueta, cantidad, porcentaje]] */
export const Funnel = ({ rows, hl = 2 }) => rows.map(([t, n, p], i) => (
  <div key={t} className="mb-2.5 flex items-center gap-3">
    <span className="w-[140px] text-[13px]">{t}</span>
    <div className="h-[30px] flex-1 overflow-hidden rounded-lg bg-subtle">
      <div className="h-full origin-left animate-growx" style={{ width: `${p}%`, background: i === hl ? '#3BB77E' : '#E6F6EE', animationDelay: `${i * 60}ms` }} />
    </div>
    <b className="mono w-[110px] text-right">{N(n)} · {p} %</b>
  </div>
));
