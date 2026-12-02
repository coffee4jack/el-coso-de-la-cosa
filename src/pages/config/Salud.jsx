import Icon from '../../components/Icon';
import { Grid2, Kpi, KpiGrid, Kv, PageHead, Panel, PanelHead, Pill, Status } from '../../components/ui';
import { LineChart } from '../../components/charts';

const ENVS = [['Producción', 'v2.14.0 · 26 nov', 'Operativo'], ['Pruebas', 'v2.15.0-rc1', 'Operativo'], ['Desarrollo', 'main', 'Operativo']];

export default function Salud() {
  return (
    <>
      <PageHead title="Salud del sistema" subtitle="Últimos 30 días · producción" actions={<Pill icon="check" className="!h-8">Todos los servicios operativos</Pill>} />
      <KpiGrid>
        <Kpi label="Disponibilidad" value={99.93} dec={2} suf=" %" delta="Objetivo 99.5 %" icon="shield" />
        <Kpi label="Latencia p95 de la API" value={212} suf=" ms" delta="Objetivo < 500 ms" icon="bolt" />
        <Kpi label="Errores" value={0.08} dec={2} suf=" %" delta="De las peticiones" icon="alert" />
        <Kpi label="Último respaldo" value={18} suf=" min" delta="Hace minutos · cifrado" icon="download" />
      </KpiGrid>
      <Grid2>
        <Panel><PanelHead title="Latencia p95 por hora (ms)" right={<span className="small">Línea punteada: objetivo 500 ms</span>} />
          <div className="px-3 pb-3"><LineChart w={760} h={220} a={[180, 190, 205, 230, 260, 240, 220, 215, 250, 280, 230, 210]} b={Array(12).fill(500)} /></div></Panel>
        <div className="flex flex-col gap-4">
          <Panel className="p-[18px]"><h3 className="mb-2.5">Recuperación</h3>
            <Kv rows={[['RPO (datos que se pueden perder)', '15 min'], ['RTO (tiempo para volver)', '1 hora'], ['Última prueba de restauración', '12 nov · exitosa'], ['Retención de respaldos', '35 días']]} /></Panel>
          <Panel className="p-[18px]"><h3 className="mb-2.5">Entornos</h3>
            {ENVS.map(([e, v, s]) => <div key={e} className="between border-b border-line py-2 text-[13.5px]"><span><b>{e}</b><div className="small mono">{v}</div></span><Status s={s} /></div>)}
            <div className="small mt-2.5"><Icon n="lock" /> Secretos separados por entorno · los registros no guardan datos personales.</div></Panel>
        </div>
      </Grid2>
    </>
  );
}
