import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../components/Icon';
import { useUI } from '../components/overlays';
import { Btn, Grid, Grid3, Kpi, KpiGrid, Legend, PageHead, Panel, PanelHead, Pill, Tabs } from '../components/ui';
import { Donut, LineChart } from '../components/charts';
import { goTo } from '../screens';

const ALERTS = [
  ['alert', '3 pedidos sin repartidor > 5 min', 'Zona Centro · intento 3 de 6', 'red', 'despacho'],
  ['clock', 'Farmacia Salud+ tarda en aceptar', 'Promedio 6 min · umbral 3 min', 'warn', 'comercios'],
  ['crosshair', '2 repartidores con GPS desactualizado', 'Última señal hace 4 min', 'warn', 'repartidores'],
  ['cash', 'Diferencia de caja: L 120.00', 'Kevin R. · Caja Centro', 'red', 'caja'],
  ['plug', 'Cola de notificaciones con retraso', '412 mensajes en espera', 'warn', 'integraciones'],
];

export default function Dashboard() {
  const nav = useNavigate();
  const { toast } = useUI();
  const [range, setRange] = useState('h');
  return (
    <>
      <PageHead title="Buenos días, Andrea" subtitle="Tegucigalpa · hoy hasta las 9:41 a. m."
        actions={<>
          <Tabs tabs={[{ id: 'h', label: 'Hoy' }, { id: '7', label: '7 días' }, { id: '30', label: '30 días' }]} value={range} onChange={setRange} />
          <Btn variant="line" icon="download" onClick={() => toast('Exportación registrada en auditoría', 'download')}>Exportar</Btn>
        </>} />
      <KpiGrid>
        <Kpi label="Pedidos" value={1284} delta="▲ 11 % vs. ayer" icon="receipt" />
        <Kpi label="Ventas brutas (GMV)" value={148920} delta="▲ 9 %" icon="trend" pre="L " />
        <Kpi label="Ingresos de plataforma" value={24310} delta="Comisión 18.2k · tarifas 4.9k · ads 1.2k" icon="wallet" up={null} pre="L " />
        <Kpi label="Efectivo pendiente" value={38450} delta="14 repartidores por rendir" icon="cash" up={false} pre="L " />
      </KpiGrid>
      <Grid>
        <Panel>
          <PanelHead title="Pedidos por hora" right={<Legend items={[['#3BB77E', 'Hoy'], ['rgba(1,15,28,.5)', 'Mismo día, semana pasada']]} />} />
          <div className="px-3 pb-3"><LineChart w={760} h={230} /></div>
        </Panel>
        <Panel>
          <PanelHead title="Alertas operativas" right={<Pill tone="red">{ALERTS.length - 1}</Pill>} />
          <div className="px-[18px] pb-3.5">
            {ALERTS.map(([i, t, s, c, to]) => (
              <button key={t} onClick={() => nav(goTo(to))} className="row w-full border-b border-line py-2.5 text-left last:border-b-0">
                <span className="kico" style={{ background: c === 'red' ? '#FCE9EA' : '#FBF1E2', color: c === 'red' ? '#E5484D' : '#B9741A' }}><Icon n={i} /></span>
                <span className="flex-1"><b className="block text-[13.5px]">{t}</b><span className="small">{s}</span></span>
                <Icon n="fwd" className="text-muted" />
              </button>
            ))}
          </div>
        </Panel>
      </Grid>
      <Grid3 className="mt-4">
        <Panel className="p-[18px]">
          <h3 className="mb-3">Pedidos por vertical</h3>
          <Donut size={120} parts={[['Restaurantes', 68, '#3BB77E'], ['Súper', 14, '#3B82F6'], ['Farmacias', 11, '#E29A2D'], ['Mascotas y tiendas', 7, '#010F1C']]} />
        </Panel>
        <Panel className="p-[18px]">
          <h3 className="mb-3">Tiempos de servicio (mediana)</h3>
          {[['Aceptación del comercio', '1 min 40 s', 1], ['Preparación', '14 min', 1], ['Asignación de repartidor', '48 s', 1], ['Entrega total', '31 min', 0]].map(([a, b, ok]) => (
            <div key={a} className="between border-b border-line py-2 text-[13.5px]"><span className="small">{a}</span><b className={ok ? '' : 'down'}>{b}</b></div>
          ))}
          <div className="small mt-2">Cancelaciones: <b>1.9 %</b> · objetivo &lt; 3 %</div>
        </Panel>
        <Panel className="p-[18px]">
          <h3 className="mb-3">Flota ahora</h3>
          <div className="row !gap-5">
            {[[86, 'En línea', '#3BB77E'], [41, 'En entrega', '#3B82F6'], [3, 'Sin señal', '#E5484D']].map(([a, b, c]) => (
              <div key={b}><div className="text-[28px] font-bold" style={{ color: c }}>{a}</div><div className="small">{b}</div></div>
            ))}
          </div>
          <div className="mt-3.5 flex h-2.5 overflow-hidden rounded-lg"><i className="w-[48%] bg-accent" /><i className="w-[46%] bg-info" /><i className="w-[6%] bg-danger" /></div>
          <button onClick={() => nav(goTo('demanda'))} className="small mt-2.5 flex items-center gap-1.5 text-left hover:text-ink"><Icon n="bolt" />Recargo sugerido en Centro: ver demanda en vivo</button>
        </Panel>
      </Grid3>
    </>
  );
}
