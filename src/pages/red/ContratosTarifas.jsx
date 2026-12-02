import { useState } from 'react';
import Icon from '../../components/Icon';
import { DialogBody, DialogHead, useUI } from '../../components/overlays';
import { Btn, Chip, Field, Grid2, KIcon, Kv, PageHead, Panel, Pill, Status, Table, Toggle } from '../../components/ui';
import { L } from '../../lib/format';

const PRECEDENCE = ['Global', 'País', 'Ciudad', 'Zona', 'Vertical', 'Comercio', 'Sucursal', 'Promoción'];
const VERSIONS = [['v7', 'Vigente', 'L 6.00/km · mín. L 25', 'Mario F. · aprobada por Paola R.', '1 nov 2026'], ['v6', 'Archivada', 'L 5.50/km · mín. L 25', 'Mario F.', '1 sep 2026'], ['v5', 'Archivada', 'L 5.50/km · mín. L 20', 'Andrea D.', '1 jun 2026']];

/** Simulador: tarifa = máx(mínima, base + por km × distancia) × demanda (tope ×1.5). */
function Simulator() {
  const [v, setV] = useState({ b: '20', k: '6', m: '25', f: '1.3' });
  const [dist, setDist] = useState(3.2);
  const [surge, setSurge] = useState(1);
  const n = (x) => parseFloat(x) || 0;
  const base = Math.max(n(v.m), n(v.b) + n(v.k) * dist);
  const fee = Math.min(base * surge, base * 1.5);
  const fields = [['Tarifa base', 'b', 'L'], ['Por kilómetro', 'k', 'L'], ['Tarifa mínima', 'm', 'L'], ['Factor si falla el proveedor de rutas', 'f', '×']];
  return (
    <>
      <div className="grid grid-cols-2 gap-x-3.5">{fields.map(([t, k, p]) => <Field key={k} label={t} prefix={p} inputMode="decimal" value={v[k]} onChange={(x) => setV({ ...v, [k]: x })} />)}</div>
      <div className="mt-4 rounded-[14px] bg-accent-sub p-3.5">
        <div className="between"><b className="text-accent-text">Simulador</b><span className="small">Distancia: <b>{dist.toFixed(1)}</b> km</span></div>
        <input type="range" min="0.5" max="12" step="0.1" value={dist} onChange={(e) => setDist(+e.target.value)} aria-label="Distancia en km" className="my-2 w-full accent-accent" />
        <div className="flex flex-wrap gap-2">
          <Chip tone="green" on={surge === 1} onClick={() => setSurge(1)}>Demanda normal</Chip>
          <Chip tone="green" on={surge === 1.2} onClick={() => setSurge(1.2)}><Icon n="bolt" /> Alta ×1.2</Chip>
          <Chip tone="green" on={surge === 1.5} onClick={() => setSurge(1.5)}>Muy alta ×1.5 (tope)</Chip>
        </div>
        <div className="between mt-3"><span className="small">máx(L {n(v.m)}, L {n(v.b)} + L {n(v.k)} × {dist.toFixed(1)}) {surge > 1 ? `× ${surge}` : ''}</span><b className="text-[22px]">{L(fee)}</b></div>
      </div>
    </>
  );
}

export default function ContratosTarifas() {
  const { openDrawer, toast } = useUI();
  const versions = () => openDrawer(<>
    <DialogHead title="Versiones · tarifa de entrega Tegucigalpa" />
    <DialogBody>
      {VERSIONS.map(([v, s, d, a, f]) => (
        <div key={v} className="border-b border-line py-3"><div className="between"><b>{v}</b><Status s={s} /></div><div className="small mt-[3px]">{d}</div><div className="small">{a} · {f}</div></div>
      ))}
      <div className="small mt-3"><Icon n="info" /> Cada pedido guarda la versión con la que se cotizó.</div>
    </DialogBody>
  </>);
  return (
    <>
      <PageHead title="Contratos y tarifas" subtitle="Configuración sin código · cada cambio se versiona y no recalcula pedidos cerrados"
        actions={<><Btn variant="line" icon="history" onClick={versions}>Versiones</Btn><Btn icon="check" onClick={() => toast('Enviado a aprobación de Finanzas', 'shield')}>Enviar a aprobación</Btn></>} />
      <Panel className="mb-4 px-[18px] py-4">
        <div className="lbl mb-2.5">Precedencia (gana la más específica)</div>
        <div className="flex flex-wrap items-center gap-1.5">{PRECEDENCE.map((t, i) => (
          <span key={t} className="flex items-center gap-1.5"><Pill tone={i === 5 ? 'ink' : 'gray'} className="!h-[30px] !px-3">{t}</Pill>{i < PRECEDENCE.length - 1 && <Icon n="fwd" className="text-muted" />}</span>
        ))}</div>
      </Panel>
      <Grid2>
        <Panel className="self-start p-[18px]">
          <div className="between"><h3>Tarifa de entrega · Tegucigalpa · moto</h3><Pill>v7 · vigente</Pill></div>
          <div className="small mb-3.5 mt-1">máx(mínima, base + por km × distancia de ruta) × demanda + recargos</div>
          <Simulator />
        </Panel>
        <div className="flex flex-col gap-4">
          <Panel className="p-[18px]"><h3 className="mb-2.5">Cargo por pedido pequeño</h3>
            <Kv rows={[['Umbral de subtotal', 'L 120.00'], ['Cargo', 'L 15.00'], ['Mostrar «te faltan…» al cliente', <Toggle on label="Mostrar te faltan" />]]} />
          </Panel>
          <Panel className="p-[18px]"><h3 className="mb-2.5">Recargos operativos activos</h3>
            {[['Lluvia · Centro y Palmira', '+ L 10', 'Hasta 6:00 p. m.', true], ['Feriado 25 dic', '+ L 15', 'Programado', false]].map(([t, v, d, on]) => (
              <div key={t} className="row border-b border-line py-[9px]"><KIcon n="bolt" className="!bg-warn-sub !text-warn-text" /><div className="flex-1"><b className="text-[13.5px]">{t}</b><div className="small">{d}</div></div><b>{v}</b><Toggle on={on} label={t} /></div>
            ))}
            <Btn variant="line" size="sm" icon="plus" className="mt-3" onClick={() => toast('Recargo temporal: formulario en preparación', 'bolt')}>Recargo temporal</Btn>
          </Panel>
          <Panel className="p-[18px]"><h3 className="mb-2.5">Responsabilidad de cobro (contrato Burger Patio v3)</h3>
            <Table cols={['Componente', 'Cobra', 'Guarda el efectivo', 'Remite a']}
              rows={[['Productos', 'Repartidor', 'Repartidor', 'Plataforma → comercio'], ['Envío y servicio', 'Repartidor', 'Repartidor', 'Plataforma'], ['Propina', 'Repartidor', 'Repartidor', '— (es suya)']]
                .map((r) => r.map((x, i) => (i ? <span className="small">{x}</span> : <b className="text-[13px]">{x}</b>)))} />
          </Panel>
          <Panel className="p-[18px]"><h3 className="mb-2.5">Contratos por comercio</h3>
            {[['Burger Patio', '18 % sobre subtotal · v3', 'Desde 1 nov'], ['Sushi Kōen', '16 % + L 5 por pedido · v2', 'Desde 1 oct'], ['Súper Fresco', '10 % · tope L 80 · v1', 'Desde 15 sep']].map(([n, c, d]) => (
              <div key={n} className="between border-b border-line py-2 text-[13.5px] last:border-b-0"><span><b>{n}</b><div className="small">{c}</div></span><span className="small">{d}</span></div>
            ))}
          </Panel>
        </div>
      </Grid2>
    </>
  );
}
