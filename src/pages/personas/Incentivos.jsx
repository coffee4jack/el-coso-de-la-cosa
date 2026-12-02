import { useUI } from '../../components/overlays';
import Icon from '../../components/Icon';
import { Bar, Btn, Grid3, KIcon, Kpi, KpiGrid, PageHead, Panel, Status } from '../../components/ui';

const INCENTIVES = [
  ['Almuerzo fuerte', '10 entregas entre 12:00 y 2:00 p. m.', 'L 100', 64, 'Activa', 'Centro y Palmira'],
  ['Lluvia', '+ L 8 por entrega mientras llueva', 'Variable', 100, 'Activa', 'Toda la ciudad'],
  ['Fin de semana', '25 entregas sáb–dom', 'L 250', 38, 'Programada', 'Toda la ciudad'],
];

export default function Incentivos() {
  const { toast } = useUI();
  return (
    <>
      <PageHead title="Incentivos a repartidores" subtitle="Se pagan junto con las ganancias · cada versión queda registrada" actions={<Btn icon="plus" onClick={() => toast('Nuevo incentivo: formulario en preparación', 'plus')}>Nuevo incentivo</Btn>} />
      <KpiGrid>
        <Kpi label="Costo de incentivos (semana)" value={18420} pre="L " delta="2.1 % del GMV" icon="wallet" up={null} />
        <Kpi label="Repartidores participando" value={128} delta="de 312" icon="users" up={null} />
        <Kpi label="Horas pico cubiertas" value={91} suf=" %" delta="▲ 12 pts" icon="clock" />
        <Kpi label="Costo por entrega extra" value={14.2} dec={1} pre="L " delta="Objetivo < L 18" icon="trend" />
      </KpiGrid>
      <Grid3>{INCENTIVES.map(([n, d, p, a, s, z]) => (
        <Panel key={n} className="p-[18px]">
          <div className="between"><KIcon n="trend" className="!h-[42px] !w-[42px] !text-xl" /><Status s={s} /></div>
          <b className="mt-3 block text-base">{n}</b><div className="small mb-1 mt-[3px]">{d}</div><div className="small"><Icon n="map" /> {z}</div>
          <div className="between mt-3"><span className="small">Premio</span><b className="text-lg text-accent-text">{p}</b></div>
          <div className="between small mb-1.5 mt-2.5"><span>Repartidores que ya cumplen</span><b>{a} %</b></div><Bar value={a} />
        </Panel>
      ))}</Grid3>
    </>
  );
}
