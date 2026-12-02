import { useUI } from '../../components/overlays';
import { Btn, Kpi, KpiGrid, PageHead, Panel, Status, Table } from '../../components/ui';

const ROWS = [
  [1040, '9:30', 'Cliente · Karla S.', 'Pendiente', 'Tarda demasiado', 'Sin costo', 'Push al comercio'],
  [1036, '8:55', 'Cliente · Rosa V.', 'Pendiente', 'Me equivoqué de dirección', 'Sin costo', 'Push al comercio'],
  [1031, '8:40', 'Operaciones · Andrea D.', 'En ruta', 'Cliente ausente', 'Plataforma L 185 · repartidor compensado L 35', 'Push y correo al cliente'],
  [1027, '8:12', 'Comercio · Ramen Kazu', 'Aceptado', 'Producto agotado', 'Comercio: penalización por rechazo', 'Push al cliente · crédito L 20'],
  [1019, '7:50', 'Sistema', 'Pendiente', 'Sin aceptación en 5 min', 'Sin costo', 'Push al cliente'],
];

export default function Cancelaciones() {
  const { toast } = useUI();
  return (
    <>
      <PageHead title="Cancelaciones" subtitle="Hoy · 24 cancelaciones (1.9 %)"
        actions={<Btn variant="line" icon="download" onClick={() => toast('Exportación registrada en auditoría', 'download')}>Exportar</Btn>} />
      <KpiGrid>
        <Kpi label="Por clientes" value={13} delta="Mayoría antes de aceptar" icon="user" up={null} />
        <Kpi label="Por comercios" value={6} delta="Producto agotado" icon="store" up={false} />
        <Kpi label="Por operaciones" value={5} delta="Fallas de entrega" icon="shield" up={null} />
        <Kpi label="Costo absorbido por la plataforma" value={1240} dec={2} pre="L " delta="Hoy" icon="wallet" up={false} />
      </KpiGrid>
      <Panel>
        <Table cols={['Pedido', 'Hora', 'Actor', 'Estado previo', 'Motivo', 'Consecuencia financiera', 'Avisos enviados']}
          rows={ROWS.map(([id, h, a, e, m, f, n]) => [<b>#{id}</b>, <span className="small mono">{h}</span>, <span className="small">{a}</span>, <Status s={e} />, <span className="small">{m}</span>,
            <span className={`small ${f.startsWith('Sin') ? '' : '!font-bold !text-warn-text'}`}>{f}</span>, <span className="small">{n}</span>])} />
      </Panel>
    </>
  );
}
