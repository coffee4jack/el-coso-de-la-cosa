import { useState } from 'react';
import { useUI } from '../../components/overlays';
import { Btn, Grid, KIcon, PageHead, Panel, SearchBox, Table } from '../../components/ui';

const LOG = [
  ['9:38', 'Andrea D.', 'Reasignó repartidor', 'Pedido #1037', 'Luis P. → Carlos M.', 'Sin señal GPS'], ['9:12', 'Mario F.', 'Cambió comisión', 'Contrato Burger Patio', '16 % → 18 % (v3)', 'Renegociación'],
  ['8:55', 'Paola R.', 'Aprobó ajuste', 'Caja · Kevin R.', 'L 120.00', 'Billete falso'], ['8:20', 'Andrea D.', 'Suspendió comercio', 'Ramen Kazu', 'Activo → Suspendido', 'Calificación < 4.0'],
  ['Ayer', 'Sistema', 'Publicó tema', 'Navidad', 'v12 → v13', 'Programado'], ['Ayer', 'Marketing', 'Exportó reporte', 'Campañas noviembre', '—', 'Reunión semanal'],
];
const PENDING = [['Tarifa de entrega v8', 'Mario F. · L 6.50/km', 'doc'], ['Ajuste L 640.00', 'Soporte · reembolso tardío', 'ledger'], ['Tema «Navidad» v13', 'Marketing · publicar 1 dic', 'palette']];

export default function Auditoria() {
  const { toast } = useUI();
  const [q, setQ] = useState('');
  const rows = LOG.filter((r) => r.join(' ').toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <PageHead title="Auditoría" subtitle="Inmutable · actor, acción, recurso, valor previo y nuevo, y motivo"
        actions={<Btn variant="line" icon="download" onClick={() => toast('Exportación registrada', 'download')}>Exportar</Btn>} />
      <Grid cols="grid-cols-1 xl:grid-cols-[1.6fr_1fr]">
        <Panel>
          <div className="border-b border-line px-4 py-3.5"><SearchBox placeholder="Buscar actor, recurso o acción" value={q} onChange={setQ} /></div>
          <Table cols={['Fecha', 'Actor', 'Acción', 'Recurso', 'Antes → después', 'Motivo']}
            rows={rows.map(([a, b, c, d, e, f]) => [<span className="small mono">{a}</span>, <b>{b}</b>, c, <span className="small">{d}</span>, <span className="small mono">{e}</span>, <span className="small">{f}</span>])} />
        </Panel>
        <Panel className="self-start p-[18px]"><h3 className="mb-2.5">Aprobaciones pendientes</h3>
          {PENDING.map(([t, d, i]) => (
            <div key={t} className="border-b border-line py-3 last:border-b-0">
              <div className="row"><KIcon n={i} /><div className="flex-1"><b className="text-[13.5px]">{t}</b><div className="small">{d}</div></div></div>
              <div className="row mt-2 !gap-1.5"><Btn variant="line" size="sm" onClick={() => toast('Rechazado con motivo', 'x')}>Rechazar</Btn><Btn size="sm" onClick={() => toast('Aprobado · registrado', 'shield')}>Aprobar</Btn></div>
            </div>
          ))}
        </Panel>
      </Grid>
    </>
  );
}
