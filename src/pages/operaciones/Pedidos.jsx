import { useMemo, useState } from 'react';
import { useUI } from '../../components/overlays';
import Kanban from '../../components/Kanban';
import { Chips, Kpi, KpiGrid, PageHead, Panel, Pager, SearchBox, Status, Table, Tabs } from '../../components/ui';
import { L, initials } from '../../lib/format';
import { ORDERS } from '../../data/orders';
import OrderDrawer from './OrderDrawer';

const COLS = [['Sin asignar', '#E5484D'], ['Asignado', '#3B82F6'], ['En ruta', '#E29A2D'], ['Entregado', '#3BB77E']];

export default function Pedidos() {
  const { openDrawer, toast } = useUI();
  const [view, setView] = useState('tab');
  const [q, setQ] = useState('');
  const [f, setF] = useState('Todos');
  const columns = useMemo(() => COLS.map(([key, color]) => ({
    key, title: key, color,
    cards: ORDERS.filter((o) => o[4] === key).map((o) => ({
      id: o[0], title: o[1], tag: <b className="mono text-[13px]">#{o[0]}</b>,
      desc: `${o[2]} · ${L(o[6])} · comercio: ${o[3]}`, date: 'Hoy', ago: o[7] === '—' ? 'cerrado' : o[7] + ' min',
      prio: key === 'Sin asignar' ? 'alta' : parseFloat(o[7]) > 15 ? 'media' : '',
      who: o[5] === '—' ? '?' : initials(o[5]), whoColor: o[5] === '—' ? '#C5CAD0' : '#010F1C',
    })),
  })), []);
  const rows = ORDERS.filter((o) => (f === 'Todos' || o[4] === f) && (o.join(' ').toLowerCase().includes(q.toLowerCase())));

  return (
    <>
      <PageHead title="Pedidos" subtitle="Estados del comercio y de la entrega por separado · tiempo real" />
      <KpiGrid>
        <Kpi label="Activos" value={127} delta="18 programados" icon="receipt" up={null} />
        <Kpi label="Con problemas" value={6} delta="Sin progreso > umbral" icon="alert" up={false} />
        <Kpi label="Tiempo promedio" value={31} suf=" min" delta="Objetivo 35 min" icon="clock" />
        <Kpi label="Cancelados hoy" value={24} delta="1.9 % del total" icon="x" up={null} />
      </KpiGrid>
      <div className="mb-3.5"><Tabs value={view} onChange={setView} tabs={[{ id: 'tab', label: 'Tablero', icon: 'grid' }, { id: 'tabla', label: 'Tabla', icon: 'list' }]} /></div>
      {view === 'tab' ? (
        <Kanban columns={columns} addLabel="Pedido manual" emptyLabel="Sin pedidos"
          onOpen={(id) => openDrawer(<OrderDrawer id={id} />)}
          onMove={(id, from, to) => toast(`#${id} → ${to} · intervención registrada con tu usuario`, 'shield')} />
      ) : (
        <Panel>
          <div className="row flex-wrap border-b border-line px-4 py-3.5">
            <SearchBox placeholder="Buscar #pedido, comercio o cliente" value={q} onChange={setQ} />
            <div className="flex-1" />
            <Chips items={['Todos', 'Sin asignar', 'En ruta', 'Cancelado']} value={f} onChange={setF} />
          </div>
          <Table cols={['Pedido', 'Comercio', 'Cliente', 'Comercio', 'Entrega', 'Repartidor', 'Total COD>', 'Tiempo']}
            rows={rows.map(([id, c, cl, ms, ds, r, t, tm]) => ({
              onClick: () => openDrawer(<OrderDrawer id={id} />),
              cells: [<b>#{id}</b>, c, <span className="small">{cl}</span>, <Status s={ms} />, <Status s={ds} />, <span className="small">{r}</span>, L(t), <b className={`mono ${parseFloat(tm) > 15 ? 'down' : ''}`}>{tm}</b>],
            }))} />
          <Pager text="1–8 de 1,284 pedidos de hoy" />
        </Panel>
      )}
    </>
  );
}
