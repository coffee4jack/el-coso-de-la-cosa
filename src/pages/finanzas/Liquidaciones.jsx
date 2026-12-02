import { useState } from 'react';
import Icon from '../../components/Icon';
import { DialogBody, DialogFoot, DialogHead, useUI } from '../../components/overlays';
import { Btn, Chip, Grid3, KIcon, Kv, PageHead, Panel, Status, Table, Tabs } from '../../components/ui';
import { L } from '../../lib/format';

/** [beneficiario, pedidos, bruto, comisión, descuentos, publicidad, ajustes, neto, estado] */
const MERCHANTS = [
  ['Burger Patio', 412, 49480, 8906.4, 1120, 0, 0, 39453.6, 'Programada'], ['Sushi Kōen', 598, 72110, 11537.6, 0, 2100, -120, 58352.4, 'Programada'],
  ['Farmacia Salud+', 190, 21880, 2625.6, 0, 0, 0, 19254.4, 'En revisión'], ['Súper Fresco', 136, 31200, 3120, 450, 0, 0, 27630, 'Programada'],
];
const RIDERS = [
  ['Carlos Martínez', 48, 3120, 0, 0, 0, 0, 3120, 'Programada'], ['Sofía Aguilar', 132, 8560, 0, 0, 0, 120, 8680, 'Programada'], ['Óscar López', 210, 13650, 0, 0, 0, 0, 13650, 'En revisión'],
];
const PERIODS = [['Periodo 1–15 nov', 'Conciliado · listo para cerrar', 'Conciliado'], ['Periodo 16–31 oct', 'Cerrado por Paola R. el 2 nov', 'Cerrado'], ['Periodo 1–15 oct', 'Reabierto y cerrado de nuevo · motivo: reembolso tardío', 'Cerrado']];

function CloseDialog() {
  const { close, toast } = useUI();
  return (
    <>
      <DialogHead title="Cerrar periodo 1–15 nov" />
      <DialogBody>
        <Kv rows={[['Movimientos', '41,220'], ['Diferencias de caja abiertas', '0'], ['Liquidaciones calculadas', '214 comercios · 312 repartidores']]} />
        <div className="small mt-3 !text-warn-text"><Icon n="alert" /> Una vez cerrado, reabrir requiere autorización de Finanzas y un motivo.</div>
      </DialogBody>
      <DialogFoot><Btn variant="line" onClick={close}>Cancelar</Btn><Btn variant="ink" icon="lock" onClick={() => { close(); toast('Periodo cerrado · reportes generados', 'lock'); }}>Cerrar periodo</Btn></DialogFoot>
    </>
  );
}

export default function Liquidaciones() {
  const { openModal } = useUI();
  const [tab, setTab] = useState('c');
  const rows = tab === 'c' ? MERCHANTS : RIDERS;
  return (
    <>
      <PageHead title="Liquidaciones" subtitle="Calculadas por contrato, periodo y movimientos del libro"
        actions={<Btn variant="ink" icon="lock" onClick={() => openModal(<CloseDialog />)}>Cerrar periodo 1–15 nov</Btn>} />
      <div className="row mb-3.5 flex-wrap"><Tabs value={tab} onChange={setTab} tabs={[{ id: 'c', label: 'Comercios' }, { id: 'r', label: 'Repartidores' }]} /><div className="flex-1" /><Chip><Icon n="cal" /> 16–30 nov</Chip></div>
      <Panel>
        <Table cols={['Beneficiario', 'Pedidos', 'Bruto>', 'Comisión / tarifas>', 'Descuentos financiados>', 'Publicidad>', 'Ajustes>', 'Neto>', 'Estado']}
          rows={rows.map(([n, o, b, c, d, a, j, net, s]) => [<b>{n}</b>, o, L(b), c ? '- ' + L(c) : '—', d ? '- ' + L(d) : '—', a ? '- ' + L(a) : '—', j ? (j < 0 ? '- ' : '+ ') + L(Math.abs(j)) : '—', <b>{L(net)}</b>, <Status s={s} />])} />
      </Panel>
      <Grid3 className="mt-4">{PERIODS.map(([t, d, s]) => (
        <Panel key={t} className="row p-4"><KIcon n={s === 'Cerrado' ? 'lock' : 'check'} className="!h-10 !w-10" /><div className="flex-1"><b>{t}</b><div className="small">{d}</div></div><Status s={s} /></Panel>
      ))}</Grid3>
    </>
  );
}
