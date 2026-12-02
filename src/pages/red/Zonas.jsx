import { useState } from 'react';
import MapSVG from '../../components/MapSVG';
import { useUI } from '../../components/overlays';
import { Btn, Chip, Legend, PageHead, Panel, Status, Table } from '../../components/ui';

const VERTICALS = [['Restaurantes', true], ['Súper', true], ['Farmacias', true], ['Licores', false], ['Mascotas', true]];

export default function Zonas() {
  const { toast } = useUI();
  const [on, setOn] = useState(Object.fromEntries(VERTICALS));
  return (
    <>
      <PageHead title="Zonas y cobertura" subtitle="Tegucigalpa · 3 zonas activas"
        actions={<Btn variant="line" icon="edit" onClick={() => toast('Modo dibujo: haz clic en el mapa para agregar vértices', 'edit')}>Dibujar zona</Btn>} />
      <div className="grid gap-4 xl:grid-cols-[1fr_380px]">
        <Panel className="relative h-[620px] overflow-hidden">
          <MapSVG zones pins={[[150, 200, '#010F1C'], [300, 420, '#010F1C'], [120, 650, '#010F1C']]} />
          <div className="absolute left-3.5 top-3.5 rounded-xl bg-white p-2.5 shadow-card"><Legend items={[['#3BB77E', 'Centro'], ['#3B82F6', 'Palmira'], ['#E29A2D', 'Kennedy']]} /></div>
        </Panel>
        <Panel className="self-start p-[18px]">
          <div className="between"><h3 className="!text-base">Zona Centro</h3><Status s="Activa" /></div>
          <div className="small mb-3.5">14.2 km² · 86 comercios · 41 repartidores ahora</div>
          <div className="lbl mb-2">Verticales habilitadas</div>
          <div className="mb-3.5 flex flex-wrap gap-1.5">{VERTICALS.map(([t]) => <Chip key={t} tone="green" on={on[t]} onClick={() => setOn({ ...on, [t]: !on[t] })}>{t}</Chip>)}</div>
          <div className="lbl mb-2">Modalidades de entrega</div>
          <Table cols={['Modalidad', 'Tarifa', 'Tiempo']} rows={[['Prioritaria (sin agrupar)', '+ L 18', '15–20 min'], ['Estándar', 'Base', '20–30 min'], ['Económica (agrupable)', '- L 12', '35–50 min']].map((r) => [<b className="text-[13px]">{r[0]}</b>, r[1], <span className="small">{r[2]}</span>])} />
          <div className="lbl mb-2 mt-3.5">Agrupación de pedidos</div>
          {[['Desvío máximo', '1.5 km'], ['Retraso máximo por pedido', '8 min']].map(([a, b]) => <div key={a} className="between small py-1.5"><span>{a}</span><b className="text-ink">{b}</b></div>)}
          <div className="lbl mb-2 mt-3.5">Demanda ahora</div>
          <div className="between small"><span>Pedidos pendientes / repartidores libres</span><b className="text-danger">2.4 → ×1.2</b></div>
        </Panel>
      </div>
    </>
  );
}
