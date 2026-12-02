import { PageHead, Panel, Pill, Table } from '../../components/ui';
import { L, N } from '../../lib/format';

/** [concepto, importe]; positivos suman, negativos restan. El último es el total (contribución). */
const STEPS = [['Comisión', 67.5], ['Tarifa de entrega', 46.24], ['Tarifa de servicio', 7], ['Publicidad', 4.1], ['Pago al repartidor', -53.68], ['Descuentos de plataforma', -30], ['Incentivos', -6.2], ['Soporte y reembolsos', -4.6]];
const ZONES = [['Centro', 12480, 128.2, 94.1, 34.1, 26.6], ['Palmira', 6210, 121.4, 92.8, 28.6, 23.6], ['Kennedy', 3120, 112.9, 101.2, 11.7, 10.4], ['El Hatillo', 640, 108.3, 118.9, -10.6, -9.8]];
const H = 160, K = 1.1;

/** Cascada (waterfall): del ingreso por pedido a la contribución neta de la plataforma. */
function Waterfall() {
  let run = 0;
  const bars = STEPS.map(([t, v]) => {
    const start = v >= 0 ? run : run + v; run += v;
    return { t, v, bottom: start, h: Math.abs(v), color: v < 0 ? '#E5484D' : '#3BB77E' };
  });
  bars.push({ t: 'Contribución', v: run, bottom: 0, h: run, color: '#010F1C' });
  return (
    <div className="flex items-end gap-3 overflow-x-auto pb-1">
      {bars.map((b, i) => (
        <div key={b.t} className="min-w-[70px] flex-1 text-center">
          <b className={`mono mb-1 block text-xs ${b.v < 0 ? 'text-danger' : ''}`}>{b.v < 0 ? '- ' : ''}{Math.abs(b.v).toFixed(2)}</b>
          <div className="relative" style={{ height: H }}>
            <div className="absolute inset-x-0 animate-grow rounded-md" style={{ bottom: b.bottom * K, height: b.h * K, background: b.color, animationDelay: `${i * 50}ms`, transformOrigin: 'bottom' }} />
          </div>
          <div className="mt-1.5 text-[11px] leading-tight text-text2">{b.t}</div>
        </div>
      ))}
    </div>
  );
}

export default function Rentabilidad() {
  return (
    <>
      <PageHead title="Rentabilidad" subtitle="Promedio por pedido · noviembre · Tegucigalpa" />
      <Panel className="mb-4 p-5"><h3 className="mb-4">De cada pedido promedio (L 380.24 cobrados)</h3><Waterfall />
        <div className="small mt-3">Las propinas (L 20) y los cobros por cuenta del comercio no son ingreso de la plataforma.</div></Panel>
      <Panel>
        <Table cols={['Zona', 'Pedidos', 'Ingreso por pedido>', 'Costo por pedido>', 'Contribución>', 'Margen']}
          rows={ZONES.map(([z, n, i, c, m, p]) => [<b>{z}</b>, N(n), L(i), L(c), <b className={m < 0 ? 'down' : ''}>{m < 0 ? '- ' : ''}{L(Math.abs(m))}</b>, <Pill tone={p < 0 ? 'red' : p < 15 ? 'warn' : 'ok'}>{p} %</Pill>])} />
      </Panel>
    </>
  );
}
