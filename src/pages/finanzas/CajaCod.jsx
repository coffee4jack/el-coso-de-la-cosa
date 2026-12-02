import { useState } from 'react';
import Icon from '../../components/Icon';
import { DialogBody, DialogFoot, DialogHead, useUI } from '../../components/overlays';
import { Avatar, Btn, Chip, Field, FieldLabel, Kpi, KpiGrid, PageHead, Panel, Reason, Status, Table } from '../../components/ui';
import { L, initials } from '../../lib/format';

/** [repartidor, pedidos, esperado, declarado, recibido|null, punto de caja, estado] */
const INIT = [
  ['Carlos M.', 5, 515.4, 515.4, 515.4, 'Caja Centro', 'Conciliado'], ['Sofía A.', 9, 1240, 1240, 1240, 'Caja Palmira', 'Conciliado'],
  ['Óscar L.', 14, 2310.5, 2310.5, null, '—', 'Por rendir'], ['Kevin R.', 6, 688, 568, 568, 'Caja Centro', 'Diferencia'], ['Ana R.', 4, 402, 362, 362, 'Caja Kennedy', 'Diferencia'],
];

function CaseDialog({ row }) {
  const [who, setWho] = useState('Repartidor');
  const { close, toast } = useUI();
  const diff = row[4] - row[2];
  return (
    <>
      <DialogHead title={`Caso de diferencia · ${row[0]}`} />
      <DialogBody>
        <div className="row mb-3 !gap-2.5">{[['Esperado', row[2]], ['Declarado', row[3]], ['Diferencia', diff]].map(([t, v]) => (
          <Panel key={t} className="flex-1 p-3"><div className="small">{t}</div><b className={`mono text-lg ${v < 0 ? 'text-danger' : ''}`}>{v < 0 ? '- ' : ''}{L(Math.abs(v))}</b></Panel>
        ))}</div>
        <FieldLabel first>Responsable</FieldLabel>
        <div className="flex gap-2">{['Repartidor', 'Cliente', 'Operaciones'].map((t) => <Chip key={t} tone="green" on={who === t} onClick={() => setWho(t)}>{t}</Chip>)}</div>
        <FieldLabel>Evidencia</FieldLabel>
        <div className="grid h-[70px] place-items-center rounded-xl border-2 border-dashed border-line2 text-[13px] text-text2"><span><Icon n="upload" /> Adjuntar foto o comprobante</span></div>
        <Reason placeholder="Ej.: billete falso detectado al contar…" />
      </DialogBody>
      <DialogFoot><Btn variant="line" onClick={close}>Cancelar</Btn><Btn variant="red" onClick={() => { close(); toast('Caso abierto · el cierre queda bloqueado hasta resolverlo', 'alert'); }}>Abrir caso</Btn></DialogFoot>
    </>
  );
}

function ReceiveDialog({ row, onDone }) {
  const { close } = useUI();
  return (
    <>
      <DialogHead title={`Recibir efectivo · ${row[0]}`} />
      <DialogBody>
        <Field label="Monto recibido (contado)" value={L(row[2])} /><Field label="Punto de caja" value="Caja Centro" /><Field label="Recibe" value="Paola R. (Finanzas)" />
        <div className="small mt-3"><Icon n="check" /> Coincide con lo declarado y lo esperado: se conciliará automáticamente.</div>
      </DialogBody>
      <DialogFoot><Btn variant="line" onClick={close}>Cancelar</Btn><Btn onClick={() => { onDone(); close(); }}>Confirmar recepción</Btn></DialogFoot>
    </>
  );
}

export default function CajaCod() {
  const { openModal, toast } = useUI();
  const [rows, setRows] = useState(INIT);
  const receive = (n) => setRows((rs) => rs.map((r) => (r[0] === n ? [r[0], r[1], r[2], r[3], r[2], 'Caja Centro', 'Conciliado'] : r)));
  return (
    <>
      <PageHead title="Caja COD" subtitle="Efectivo contra entrega · hoy" actions={<Btn variant="line" icon="download" onClick={() => toast('Conciliación exportada', 'download')}>Exportar</Btn>} />
      <KpiGrid>
        <Kpi label="Efectivo esperado" value={38450} pre="L " delta="14 repartidores" icon="cash" up={null} />
        <Kpi label="Rendido y conciliado" value={24880} pre="L " delta="9 cierres" icon="check" />
        <Kpi label="Por rendir" value={13450} pre="L " delta="Antes de las 6:00 p. m." icon="clock" up={false} />
        <Kpi label="Diferencias abiertas" value={2} delta="L 160.00 en total" icon="alert" up={false} />
      </KpiGrid>
      <Panel>
        <Table cols={['Repartidor', 'Pedidos COD', 'Esperado>', 'Declarado>', 'Recibido>', 'Diferencia>', 'Punto de caja', 'Estado', '']}
          rows={rows.map((r) => {
            const [n, p, e, d, rc, c, s] = r; const df = rc == null ? null : rc - e;
            return [<div className="row"><Avatar text={initials(n)} size={30} /><b>{n}</b></div>, p, L(e), L(d), rc == null ? '—' : L(rc),
              <b className={df ? 'down' : ''}>{df == null ? '—' : df ? '- ' + L(-df) : L(0)}</b>, <span className="small">{c}</span>, <Status s={s} />,
              s === 'Diferencia' ? <Btn variant="red" size="sm" onClick={() => openModal(<CaseDialog row={r} />)}>Abrir caso</Btn>
                : s === 'Por rendir' ? <Btn size="sm" onClick={() => openModal(<ReceiveDialog row={r} onDone={() => { receive(n); toast('Rendición registrada y conciliada'); }} />)}>Recibir</Btn> : ''];
          })} />
      </Panel>
    </>
  );
}
