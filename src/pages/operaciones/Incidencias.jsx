import { useState } from 'react';
import { DialogBody, DialogFoot, DialogHead, useUI } from '../../components/overlays';
import { Btn, Field, FieldLabel, Kpi, KpiGrid, PageHead, Panel, Radio, Reason, Status, Table } from '../../components/ui';

const INC = [
  ['INC-311', 'Cliente ausente', '#1031', 'Carlos M.', 'GPS en destino · 3 llamadas', '8 min', 'Nuevo'],
  ['INC-310', 'Accidente', '#1028', 'Kevin R.', 'Botón de emergencia', '2 min', 'Aceptado'],
  ['INC-309', 'Comercio cerrado', '#1025', 'Sistema', 'Geocerca sin apertura', '15 min', 'En revisión'],
  ['INC-307', 'Artículo faltante', '#1019', 'Cliente', 'Foto adjunta', '—', 'Resuelto'],
  ['INC-305', 'Dirección incorrecta', '#1014', 'Sofía A.', 'Pin a 600 m', '—', 'Resuelto'],
];
const OPTIONS = ['Devolver el pedido al comercio', 'Marcar entrega fallida y compensar al repartidor', 'Reintentar entrega más tarde'];

function ResolveDialog({ inc, onResolve }) {
  const [opt, setOpt] = useState(1);
  const { close } = useUI();
  return (
    <>
      <DialogHead title={`Resolver ${inc[0]} · ${inc[1]}`} />
      <DialogBody>
        <FieldLabel first>Resolución</FieldLabel>
        {OPTIONS.map((t, i) => <button key={t} onClick={() => setOpt(i)} className="row w-full py-[9px] text-left"><Radio on={opt === i} />{t}</button>)}
        <Field label="Compensación al repartidor" value="L 35.00 (dentro de tu límite de L 100)" />
        <Reason />
      </DialogBody>
      <DialogFoot><Btn variant="line" onClick={close}>Cancelar</Btn><Btn onClick={onResolve}>Resolver</Btn></DialogFoot>
    </>
  );
}

export default function Incidencias() {
  const { openModal, close, toast } = useUI();
  const [rows, setRows] = useState(INC);
  const resolve = (inc) => openModal(<ResolveDialog inc={inc} onResolve={() => {
    setRows((r) => r.map((x) => (x[0] === inc[0] ? [...x.slice(0, 6), 'Resuelto'] : x))); close();
    toast('Incidencia resuelta · ajuste enviado al libro financiero');
  }} />);
  return (
    <>
      <PageHead title="Incidencias" subtitle="Reportadas por repartidores, comercios o el sistema" />
      <KpiGrid>
        <Kpi label="Abiertas" value={9} delta="3 fuera de SLA" icon="alert" up={false} />
        <Kpi label="Cliente ausente" value={4} delta="Hoy" icon="user" up={null} />
        <Kpi label="Accidentes" value={1} delta="Atendido por operaciones" icon="shield" up={null} />
        <Kpi label="Resueltas hoy" value={22} delta="Tiempo medio 11 min" icon="check" />
      </KpiGrid>
      <Panel>
        <Table cols={['ID', 'Tipo', 'Pedido', 'Reporta', 'Evidencia', 'SLA', 'Estado', '']}
          rows={rows.map((r) => [<b>{r[0]}</b>, r[1], <span className="font-bold text-accent-text">{r[2]}</span>, r[3], <span className="small">{r[4]}</span>,
            <b className={`mono ${parseInt(r[5]) > 10 ? 'down' : ''}`}>{r[5]}</b>, <Status s={r[6]} />,
            r[6] === 'Resuelto' ? '' : <Btn size="sm" onClick={() => resolve(r)}>Resolver</Btn>])} />
      </Panel>
    </>
  );
}
