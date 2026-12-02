import { useState } from 'react';
import Icon from '../../components/Icon';
import { DialogBody, DialogFoot, DialogHead, useUI } from '../../components/overlays';
import { Btn, Chip, Field, KIcon, Kpi, KpiGrid, PageHead, Panel, Reason, SearchBox, Status, Table } from '../../components/ui';
import { signed } from '../../lib/format';

/** [id, hora, tipo, cuenta, referencia, actor, importe, estado] */
const ENTRIES = [
  ['LE-90412', '9:58', 'Cobro COD', 'Repartidor · Carlos M.', 'Pedido #1042', 'Sistema', 380.24, 'Aprobado'],
  ['LE-90413', '9:58', 'Comisión', 'Plataforma', 'Pedido #1042 · contrato v3', 'Sistema', 67.5, 'Aprobado'],
  ['LE-90414', '9:58', 'Pago repartidor', 'Repartidor · Carlos M.', 'Pedido #1042 · modelo v4', 'Sistema', -53.68, 'Aprobado'],
  ['LE-90415', '9:58', 'Descuento financiado', 'Plataforma', 'Cupón BIENVENIDA', 'Sistema', -60, 'Aprobado'],
  ['LE-90416', '10:02', 'Crédito a cliente', 'Cliente · Ana L.', 'Ticket T-882', 'Regla automática', -45, 'Aprobado'],
  ['LE-90417', '10:05', 'Reverso', 'Comercio · Burger Patio', 'Revierte LE-90388', 'Paola R.', -30, 'Pendiente'],
];

function Trace({ id }) {
  return (
    <>
      <DialogHead title={`${id} · Cobro COD`} subtitle="HNL · 380.24 · aprobado" />
      <DialogBody>
        <div className="lbl mb-2.5">Trazabilidad</div>
        {[['receipt', 'Pedido #1042', 'Burger Patio · entregado 9:58'], ['doc', 'Contrato Burger Patio v3', '18 % sobre subtotal'], ['ticket', 'Cupón BIENVENIDA', 'Financia plataforma 100 %'],
          ['user', 'Repartidor Carlos M.', 'Efectivo por rendir'], ['wallet', 'Liquidación 16–30 nov', 'Programada'], ['camera', 'Evidencia', 'Código 4827 confirmado · GPS en destino']].map(([i, t, d]) => (
          <div key={t} className="row border-b border-line py-2.5"><KIcon n={i} /><div className="flex-1"><b className="text-[13.5px] text-accent-text">{t}</b><div className="small">{d}</div></div><Icon n="fwd" /></div>
        ))}
        <div className="small mt-3"><Icon n="lock" /> Este movimiento no se puede editar ni borrar: solo se corrige con un ajuste compensatorio.</div>
      </DialogBody>
    </>
  );
}

function AdjustDialog() {
  const { close, toast } = useUI();
  return (
    <>
      <DialogHead title="Ajuste compensatorio" />
      <DialogBody>
        <div className="grid grid-cols-2 gap-x-3">
          <Field label="Cuenta" value="Comercio · Burger Patio" /><Field label="Importe (HNL)" value="- 30.00" />
          <Field label="Revierte el movimiento" value="LE-90388" wide />
        </div>
        <Reason />
        <div className="small mt-2.5"><Icon n="shield" /> Ajustes mayores a L 500 requieren aprobación de Finanzas.</div>
      </DialogBody>
      <DialogFoot><Btn variant="line" onClick={close}>Cancelar</Btn><Btn icon="ledger" onClick={() => { close(); toast('Ajuste creado · pendiente de aprobación', 'ledger'); }}>Crear ajuste</Btn></DialogFoot>
    </>
  );
}

export default function LibroFinanciero() {
  const { openDrawer, openModal, toast } = useUI();
  const [q, setQ] = useState('');
  const rows = ENTRIES.filter((r) => r.join(' ').toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <PageHead title="Libro financiero" subtitle="Fuente de verdad: los saldos son sumas de movimientos · nada se borra, solo se revierte"
        actions={<><Btn variant="line" icon="plus" onClick={() => openModal(<AdjustDialog />)}>Ajuste compensatorio</Btn><Btn variant="line" icon="download" onClick={() => toast('Exportación registrada en auditoría', 'download')}>Exportar</Btn></>} />
      <KpiGrid>
        <Kpi label="Por pagar a comercios" value={412840} dec={2} pre="L " delta="214 cuentas" icon="store" up={null} />
        <Kpi label="Por rendir (repartidores)" value={38450} dec={2} pre="L " delta="14 cuentas" icon="cash" up={false} />
        <Kpi label="Ingresos de plataforma (mes)" value={512300} dec={2} pre="L " delta="Comisión 71 % · tarifas 21 % · ads 8 %" icon="wallet" />
        <Kpi label="Por cuenta de terceros" value={96210} dec={2} pre="L " delta="Propinas y descuentos de comercios" icon="users" up={null} />
      </KpiGrid>
      <Panel>
        <div className="row flex-wrap border-b border-line px-4 py-3.5">
          <SearchBox placeholder="Buscar referencia, pedido o cuenta" value={q} onChange={setQ} /><div className="flex-1" />
          <Chip><Icon n="cal" /> Hoy</Chip><Chip><Icon n="filter" /> Tipo: todos</Chip>
        </div>
        <Table cols={['ID', 'Fecha', 'Tipo', 'Cuenta', 'Referencia', 'Actor', 'Importe>', 'Estado']}
          rows={rows.map(([id, f, t, c, r, a, v, s]) => ({
            onClick: () => openDrawer(<Trace id={id} />),
            cells: [<span className="mono small"><b>{id}</b></span>, <span className="small mono">{f}</span>, t, <span className="small">{c}</span>,
              <span className="small font-bold text-accent-text">{r}</span>, <span className="small">{a}</span>,
              <b className={v < 0 ? 'down' : ''}>{signed(v)}</b>, <Status s={s} />],
          }))} />
      </Panel>
    </>
  );
}
