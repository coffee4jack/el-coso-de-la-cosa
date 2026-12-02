import { useState } from 'react';
import { Donut, Funnel, VBars } from '../../components/charts';
import { Grid2, Kpi, KpiGrid, PageHead, Panel, Tabs } from '../../components/ui';

const LADDER = [['1', 'Radio 3 km', 'Mejor candidato por distancia, carga y calificación'], ['2', 'Radio 5 km', 'Se repite con nuevos candidatos'], ['3', 'Radio 8 km + L 5', 'Incentivo automático'], ['4', 'Aviso a zona caliente', 'Push a repartidores cercanos'], ['5', 'Intervención manual', 'Despacho decide, con motivo']];

export default function MetricasDespacho() {
  const [range, setRange] = useState('7');
  return (
    <>
      <PageHead title="Métricas de despacho" subtitle="Tegucigalpa · últimos 7 días"
        actions={<Tabs value={range} onChange={setRange} tabs={[{ id: 'h', label: 'Hoy' }, { id: '7', label: '7 días' }, { id: '30', label: '30 días' }]} />} />
      <KpiGrid>
        <Kpi label="Tiempo hasta asignar" value={48} suf=" s" delta="Mediana · p90 2 min 10 s" icon="clock" />
        <Kpi label="Aceptación de ofertas" value={82} suf=" %" delta="▲ 4 pts" icon="check" />
        <Kpi label="Reasignaciones" value={3.1} dec={1} suf=" %" delta="Del total de pedidos" icon="history" up={null} />
        <Kpi label="Llegan a intervención manual" value={0.6} dec={1} suf=" %" delta="18 pedidos" icon="user" up={false} />
      </KpiGrid>
      <Grid2>
        <Panel className="p-[18px]"><h3 className="mb-3.5">Embudo de ofertas</h3>
          <Funnel rows={[['Ofertas enviadas', 41200, 100], ['Vistas a tiempo', 39100, 95], ['Aceptadas', 33800, 82], ['Recogidas', 33200, 81], ['Entregadas', 32950, 80]]} />
        </Panel>
        <Panel className="p-[18px]"><h3 className="mb-3">Si nadie acepta: escalamiento</h3>
          {LADDER.map(([n, t, d], i) => (
            <div key={n} className="flex items-start gap-3 py-2">
              <span className={`grid h-[26px] w-[26px] flex-none place-items-center rounded-full text-xs font-bold text-white ${i === 4 ? 'bg-danger' : 'bg-accent'}`}>{n}</span>
              <div><b className="text-[13.5px]">{t}</b><div className="small">{d}</div></div>
            </div>
          ))}
        </Panel>
      </Grid2>
      <Grid2 className="mt-4">
        <Panel className="p-[18px]"><h3 className="mb-3">Aceptación por hora</h3>
          <VBars vals={[88, 86, 84, 72, 64, 70, 80, 86, 78, 66, 69, 82]} labels={['8', '9', '10', '11', '12', '1', '2', '3', '4', '5', '6', '7']} hl={4} />
        </Panel>
        <Panel className="p-[18px]"><h3 className="mb-3">Motivos de rechazo</h3>
          <Donut size={120} parts={[['Muy lejos', 41, '#E29A2D'], ['Pago bajo', 27, '#E5484D'], ['Voy a desconectarme', 19, '#3B82F6'], ['Otro', 13, '#010F1C']]} />
        </Panel>
      </Grid2>
    </>
  );
}
