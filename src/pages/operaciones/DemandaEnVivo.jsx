import { useState } from 'react';
import { useUI } from '../../components/overlays';
import { Btn, Legend, PageHead, Panel, Pill } from '../../components/ui';
import { useInterval } from '../../lib/hooks';

const INIT = [['Centro', 2.6], ['Palmira', 1.8], ['Los Próceres', 1.1], ['Kennedy', 0.7], ['Lomas', 1.4], ['Miraflores', 0.9], ['Res. Honduras', 2.1], ['El Hatillo', 0.4], ['San Felipe', 1.2]];
const heat = (r) => (r >= 2 ? '#E5484D' : r >= 1.3 ? '#E29A2D' : '#3BB77E');
const SUGGEST = [
  ['Centro', 'Activar recargo ×1.2 por 30 min', 'Estimado: +9 repartidores en 10 min'],
  ['Res. Honduras', 'Enviar aviso de zona caliente', 'A 14 repartidores cercanos'],
  ['El Hatillo', 'Ampliar radio de búsqueda a 8 km', 'Pocos repartidores en la zona'],
];

/** Mapa de calor por zona: pedidos pendientes ÷ repartidores libres, se actualiza cada 2 s (simulado). */
export default function DemandaEnVivo() {
  const { toast } = useUI();
  const [cells, setCells] = useState(INIT.map(([n, r]) => ({ n, r })));
  const [applied, setApplied] = useState({});
  useInterval(() => setCells((cs) => cs.map((c) => ({ ...c, r: Math.max(0.2, Math.min(3, c.r + (Math.random() - 0.5) * 0.5)) }))), 2000);
  const apply = (z) => { setApplied((a) => ({ ...a, [z]: true })); toast(`${z}: cambio aplicado`, 'bolt'); };

  return (
    <>
      <PageHead title="Demanda en vivo" subtitle="Pedidos pendientes ÷ repartidores libres · se actualiza cada 2 s"
        actions={<Pill tone="info" icon="info" className="!h-8">Recargo con tope ×1.5, mínimo 15 min y margen para no oscilar</Pill>} />
      <div className="grid gap-4 xl:grid-cols-[1fr_360px]">
        <Panel className="p-[18px]">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
            {cells.map(({ n, r }) => (
              <div key={n} className="flex h-[150px] flex-col justify-between rounded-2xl p-3.5 text-white transition-colors duration-700" style={{ background: heat(r) }}>
                <div className="between"><b>{n}</b>
                  <span className="rounded-lg bg-white/20 px-2 py-0.5 text-xs font-bold">{applied[n] ? '×1.2 activo' : r >= 2 ? 'Sugerido ×1.2' : 'Normal'}</span></div>
                <div><div className="mono text-[34px] font-bold">{r.toFixed(1)}</div><div className="text-xs opacity-85">{Math.round(r * 6)} pendientes · 6 libres</div></div>
              </div>
            ))}
          </div>
          <div className="mt-3.5"><Legend items={[['#3BB77E', 'Equilibrada (< 1.3)'], ['#E29A2D', 'Tensa (1.3–2)'], ['#E5484D', 'Saturada (> 2)']]} /></div>
        </Panel>
        <div className="flex flex-col gap-4">
          <Panel className="p-[18px]">
            <h3 className="mb-3">Sugerencias</h3>
            {SUGGEST.map(([z, t, d], i) => (
              <div key={z} className="border-b border-line py-3 last:border-b-0">
                <b className="text-[13.5px]">{z} · {t}</b><div className="small mb-2 mt-0.5">{d}</div>
                {applied[z] ? <Pill icon="check">Aplicado · registrado en auditoría</Pill>
                  : <Btn size="sm" variant={i ? 'line' : 'primary'} icon={i ? undefined : 'bolt'} onClick={() => apply(z)}>{i ? 'Aplicar' : 'Activar recargo'}</Btn>}
              </div>
            ))}
          </Panel>
          <Panel className="p-[18px]">
            <h3 className="mb-2.5">Ahora en la ciudad</h3>
            {[['Pedidos pendientes', 74], ['Repartidores libres', 45], ['Recargos activos', 2 + Object.keys(applied).length]].map(([a, b]) => (
              <div key={a} className="between border-b border-line py-2 text-[13.5px] last:border-b-0"><span>{a}</span><b className="mono">{b}</b></div>
            ))}
          </Panel>
        </div>
      </div>
    </>
  );
}
