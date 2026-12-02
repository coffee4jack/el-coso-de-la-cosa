import { useState } from 'react';
import Icon from '../../components/Icon';
import { useUI } from '../../components/overlays';
import { Btn, Chip, Grid2, Grid3, Kpi, KpiGrid, PageHead, Panel, Tabs } from '../../components/ui';
import { Donut, HBar, LineChart, VBars } from '../../components/charts';

export default function Reportes() {
  const { toast } = useUI();
  const [tab, setTab] = useState('v');
  return (
    <>
      <PageHead title="Reportes" subtitle="Noviembre 2026 · Honduras"
        actions={<><Chip><Icon n="globe" /> Todas las ciudades</Chip><Chip><Icon n="grid" /> Todas las verticales</Chip>
          <Btn variant="line" icon="download" onClick={() => toast('Exportación XLSX registrada en auditoría', 'download')}>Exportar</Btn></>} />
      <div className="mb-4"><Tabs value={tab} onChange={setTab} tabs={[{ id: 'v', label: 'Ventas' }, { id: 'o', label: 'Operaciones' }, { id: 'm', label: 'Marketing' }, { id: 'f', label: 'Finanzas' }]} /></div>
      {tab === 'v' && (<>
        <KpiGrid>
          <Kpi label="GMV" value={3.42} dec={2} pre="L " suf=" M" delta="▲ 12 % vs. octubre" icon="trend" />
          <Kpi label="Pedidos" value={29840} delta="▲ 9 %" icon="receipt" />
          <Kpi label="Ticket promedio" value={114.6} dec={1} pre="L " delta="▲ 2.7 %" icon="tag" />
          <Kpi label="Cancelaciones" value={2.1} dec={1} suf=" %" delta="▼ 0.4 pts" icon="x" />
        </KpiGrid>
        <Grid2>
          <Panel><div className="px-[18px] pb-1 pt-4"><h3>GMV diario</h3></div>
            <div className="px-3 pb-3"><LineChart w={760} h={240} a={[80, 92, 88, 104, 98, 120, 132, 110, 118, 126, 140, 152]} b={[70, 74, 80, 86, 84, 96, 104, 98, 100, 108, 112, 120]} labels={['1', '3', '5', '7', '9', '11', '13', '15', '17', '19', '21', '23']} /></div></Panel>
          <Panel className="p-[18px]"><h3 className="mb-3">Por ciudad</h3>
            <HBar label="Tegucigalpa" v={68} right="68 %" /><HBar label="San Pedro Sula" v={24} color="#3B82F6" right="24 %" /><HBar label="La Ceiba" v={8} color="#E29A2D" right="8 %" />
            <div className="divider" /><h3 className="mb-3">Top comercios</h3>
            {[['Sushi Kōen', 'L 142k'], ['Burger Patio', 'L 98k'], ['Súper Fresco', 'L 71k']].map(([a, b]) => <div key={a} className="between small py-[5px]"><span className="text-ink">{a}</span><b>{b}</b></div>)}
          </Panel>
        </Grid2>
      </>)}
      {tab === 'o' && (<>
        <Grid3>{[['Aceptación', '1:40', 'min'], ['Asignación', '0:48', 'min'], ['Entrega total', '31', 'min']].map(([a, b, c]) => (
          <Panel key={a} className="px-[18px] py-4"><div className="small">{a} (mediana)</div><div className="mono mt-1.5 text-[26px] font-bold">{b} <span className="small">{c}</span></div></Panel>
        ))}</Grid3>
        <Panel className="mt-4 p-[18px]"><h3 className="mb-3">Pedidos por hora del día</h3><VBars vals={[12, 18, 40, 70, 96, 120, 84, 60, 72, 110, 130, 90]} labels={['8', '9', '10', '11', '12', '1', '2', '3', '4', '5', '6', '7']} hl={10} h={180} /></Panel>
      </>)}
      {tab === 'm' && (
        <Grid2>
          <Panel className="p-[18px]"><h3 className="mb-3">Gasto vs. ventas atribuidas (miles de L)</h3><VBars vals={[14, 202, 8, 128]} labels={['Costo campañas', 'Ventas atribuidas', 'Costo ads', 'Ventas por ads']} hl={1} h={180} /></Panel>
          <Panel className="p-[18px]"><h3 className="mb-3">Redenciones por cupón</h3><Donut size={130} parts={[['Martes de burgers', 1212, '#3BB77E'], ['BIENVENIDA', 684, '#010F1C'], ['ENVIOGRATIS', 310, '#3B82F6']]} /></Panel>
        </Grid2>
      )}
      {tab === 'f' && (
        <Grid2>
          <Panel className="p-[18px]"><h3 className="mb-3">Ingresos de plataforma</h3><Donut size={130} parts={[['Comisiones', 71, '#3BB77E'], ['Tarifas de servicio', 21, '#010F1C'], ['Publicidad', 8, '#E29A2D']]} /></Panel>
          <Panel className="p-[18px]"><h3 className="mb-3">Cuentas</h3>
            {[['Por pagar a comercios', 'L 412,840'], ['Por pagar a repartidores', 'L 96,300'], ['Efectivo por rendir', 'L 38,450'], ['Ajustes del mes', '- L 2,140']].map(([a, b]) => <div key={a} className="between border-b border-line py-[9px] text-[13.5px] last:border-b-0"><span>{a}</span><b>{b}</b></div>)}
          </Panel>
        </Grid2>
      )}
    </>
  );
}
