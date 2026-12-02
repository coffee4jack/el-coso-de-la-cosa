import { useState } from 'react';
import { Chips, Kpi, KpiGrid, PageHead, Panel, Pager, Pill, SearchBox, Status, Table, Thumb } from '../../components/ui';
import { L } from '../../lib/format';

/** [foto, producto, comercio, vertical, regulación, precio, estado] */
const ROWS = [
  ['burger', 'Smash burger doble', 'Burger Patio', 'Restaurantes', '—', 165, 'Activo'],
  ['med', 'Amoxicilina 500 mg', 'Farmacia Salud+', 'Farmacias', 'Requiere receta', 185, 'Activo'],
  ['cocktail', 'Cerveza artesanal 6 pack', 'Súper Fresco', 'Súper', '18+ · verificar edad', 260, 'En revisión'],
  ['pastries', 'Pan dulce surtido', 'Panadería Trigal', 'Súper', '—', 145, 'Activo'],
  ['sushi', 'Roll especial', 'Sushi Kōen', 'Restaurantes', '—', 210, 'Activo'],
  ['sin-foto', 'Croquetas para perro 2 kg', 'Mascotas Plus', 'Mascotas', '—', 320, 'Activo'],
];
const FILTERS = { Todos: () => true, Regulados: (r) => r[4] !== '—', Reportados: (r) => r[6] === 'En revisión', 'Sin imagen': (r) => r[0] === 'sin-foto' };

export default function Catalogo() {
  const [f, setF] = useState('Todos');
  const [q, setQ] = useState('');
  const rows = ROWS.filter((r) => FILTERS[f](r) && r.join(' ').toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <PageHead title="Categorías y productos" subtitle="48,210 productos de 214 comercios" />
      <KpiGrid>
        <Kpi label="Productos activos" value={46880} delta="97 % con imagen" icon="box" up={null} />
        <Kpi label="Regulados" value={1240} delta="Receta o edad" icon="shield" up={null} />
        <Kpi label="Reportados" value={12} delta="Por revisar" icon="flag" up={false} />
        <Kpi label="Agotados ahora" value={318} delta="Ocultos en la app" icon="x" up={null} />
      </KpiGrid>
      <Panel>
        <div className="row flex-wrap border-b border-line px-4 py-3.5">
          <Chips items={Object.keys(FILTERS)} value={f} onChange={setF} /><div className="flex-1" />
          <SearchBox placeholder="Buscar producto, SKU o comercio" value={q} onChange={setQ} />
        </div>
        <Table cols={['Producto', 'Comercio', 'Vertical', 'Regulación', 'Precio>', 'Estado']}
          rows={rows.map(([k, n, c, v, r, p, s]) => [<div className="row"><Thumb k={k} /><b>{n}</b></div>, <span className="small">{c}</span>, <span className="small">{v}</span>,
            r === '—' ? <span className="small">—</span> : <Pill tone={r.startsWith('18') ? 'warn' : 'red'}>{r}</Pill>, L(p), <Status s={s} />])} />
        <Pager text={`1–${rows.length} de 48,210`} />
      </Panel>
    </>
  );
}
