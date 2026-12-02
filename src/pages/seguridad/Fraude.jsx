import { useState } from 'react';
import Icon from '../../components/Icon';
import { useUI } from '../../components/overlays';
import { Bar, Btn, Grid, Kpi, KpiGrid, PageHead, Panel, Pill, Reason, Status, Table } from '../../components/ui';

/** [caso, quién, señales, riesgo, estado] */
const CASES = [
  ['FR-208', 'Cuenta #58120', '5 cuentas en el mismo dispositivo · 5 cupones BIENVENIDA', 92, 'Nuevo'],
  ['FR-207', 'Cliente · Luis G.', '3 pedidos COD rechazados en la puerta', 78, 'En revisión'],
  ['FR-205', 'Repartidor · Luis P.', 'Selfie no coincide · ruta imposible', 85, 'Suspendido'],
  ['FR-201', 'Comercio · Dulcería Miel', 'Pedidos propios con cupones', 61, 'En revisión'],
];
const SIGNALS = [['Dispositivo compartido', '5 cuentas creadas en 2 días desde el mismo teléfono'], ['Cupones', 'BIENVENIDA usado 5 veces (L 300)'], ['Dirección', 'Las 5 cuentas piden a la misma casa'], ['Pago', 'Todos COD, ninguno rechazado aún']];

export default function Fraude() {
  const { toast } = useUI();
  const [sel, setSel] = useState(0);
  const c = CASES[sel];
  return (
    <>
      <PageHead title="Fraude y riesgo" subtitle="El sistema marca, una persona decide · controles proporcionales" />
      <KpiGrid>
        <Kpi label="Casos abiertos" value={14} delta="4 de riesgo alto" icon="flag" up={false} />
        <Kpi label="Pedidos COD no recibidos" value={0.4} dec={1} suf=" %" delta="Del total del mes" icon="cash" up={null} />
        <Kpi label="Cupones bloqueados" value={37} delta="Multicuenta detectada" icon="ticket" />
        <Kpi label="Pérdida evitada (mes)" value={12480} pre="L " delta="Estimada" icon="shield" />
      </KpiGrid>
      <Grid cols="grid-cols-1 xl:grid-cols-2">
        <Panel>
          <Table cols={['Caso', 'Quién', 'Señales', 'Riesgo', 'Estado']}
            rows={CASES.map(([id, q, s, r, e], i) => ({ sel: i === sel, onClick: () => setSel(i),
              cells: [<b>{id}</b>, <span className="small">{q}</span>, <span className="small">{s}</span>, <div className="row !gap-1.5"><Bar value={r} color={r > 80 ? 'bg-danger' : 'bg-warn'} className="w-[70px]" /><b className="mono">{r}</b></div>, <Status s={e} />] }))} />
        </Panel>
        <Panel className="self-start p-[18px]">
          <div className="between"><b>{c[0]} · {c[1]}</b><Pill tone={c[3] > 80 ? 'red' : 'warn'}>Riesgo {c[3]}</Pill></div>
          <div className="small mb-3.5 mt-1">Detectado hoy 7:12 a. m.</div>
          {(sel === 0 ? SIGNALS : [['Señal principal', c[2]]]).map(([a, b]) => (
            <div key={a} className="row items-start border-b border-line py-2"><span className="kico !bg-danger-sub !text-danger"><Icon n="alert" /></span><div><b className="text-[13.5px]">{a}</b><div className="small">{b}</div></div></div>
          ))}
          <Reason label="Motivo" placeholder="Decisión y motivo…" />
          <div className="mt-3.5 flex flex-wrap gap-2">
            <Btn variant="line" icon="check" onClick={() => toast('Marcado como falso positivo', 'check')}>Falso positivo</Btn>
            <Btn variant="line" icon="ticket" onClick={() => toast('Cupones bloqueados para estas cuentas', 'ticket')}>Bloquear cupones</Btn>
            <Btn variant="red" icon="lock" onClick={() => toast('Cuentas suspendidas · registrado', 'lock')}>Suspender cuentas</Btn>
          </div>
        </Panel>
      </Grid>
    </>
  );
}
