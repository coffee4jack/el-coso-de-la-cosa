import { useState } from 'react';
import { useUI } from '../../components/overlays';
import { Bar, Btn, Grid2, Kpi, KpiGrid, PageHead, Panel, Status, Table } from '../../components/ui';
import { L } from '../../lib/format';

const INIT = [
  ['Burger Patio', 'Inicio · banner 1', '1–30 nov', 2900, '28,410', 198, 'Activa'], ['Sushi Kōen', 'Búsqueda «sushi»', '1–30 nov', 1640, '14,220', 131, 'Activa'],
  ['Farmacia Salud+', 'Vertical Farmacias', '1–15 dic', 0, '—', '—', 'Pendiente'], ['Ramen Kazu', 'Restaurantes · Centro', '—', 0, '—', '—', 'Pausada'],
];
const PLACEMENTS = [['Inicio · banner (3 posiciones)', 'L 0.12 por impresión', 72], ['Comercio destacado por vertical', 'L 0.08 por impresión', 45], ['Resultados de búsqueda', 'L 1.50 por clic', 38], ['Producto en categoría', 'L 0.06 por impresión', 21]];

export default function Publicidad() {
  const { toast } = useUI();
  const [rows, setRows] = useState(INIT);
  const approve = (n) => { setRows((r) => r.map((x) => (x[0] === n ? [...x.slice(0, 6), 'Programada'] : x))); toast('Campaña aprobada · se publica el 1 dic'); };
  return (
    <>
      <PageHead title="Publicidad" subtitle="Siempre etiquetada como «Patrocinado» · solo comercios activos y productos disponibles" />
      <KpiGrid>
        <Kpi label="Ingresos por publicidad (mes)" value={41200} pre="L " delta="▲ 18 %" icon="wallet" />
        <Kpi label="Impresiones válidas" value={1.2} dec={1} suf=" M" delta="Sin duplicados ni bots" icon="eye" up={null} />
        <Kpi label="CTR promedio" value={6.8} dec={1} suf=" %" delta="Banners 8.1 % · productos 5.2 %" icon="nav" up={null} />
        <Kpi label="Por aprobar" value={4} delta="Campañas de comercios" icon="flag" up={false} />
      </KpiGrid>
      <Grid2>
        <Panel>
          <Table cols={['Anunciante', 'Ubicación', 'Vigencia', 'Gasto>', 'Impresiones>', 'Conversiones>', 'Estado', '']}
            rows={rows.map(([a, u, v, g, i, cv, s]) => [<b>{a}</b>, <span className="small">{u}</span>, <span className="small">{v}</span>, L(g), i, cv, <Status s={s} />,
              s === 'Pendiente' ? <Btn size="sm" onClick={() => approve(a)}>Aprobar</Btn> : s === 'Pausada' ? <span className="small">Comercio suspendido</span> : ''])} />
        </Panel>
        <Panel className="self-start p-[18px]"><h3 className="mb-3">Ubicaciones disponibles</h3>
          {PLACEMENTS.map(([t, p, o]) => (
            <div key={t} className="mb-3"><div className="between small mb-1"><b className="text-ink">{t}</b><span>{p}</span></div><Bar value={o} /><div className="small mt-[3px]">{o} % ocupado</div></div>
          ))}
        </Panel>
      </Grid2>
    </>
  );
}
