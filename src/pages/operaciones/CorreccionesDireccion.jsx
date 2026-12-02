import { useState } from 'react';
import MapSVG from '../../components/MapSVG';
import { useUI } from '../../components/overlays';
import { Btn, Legend, PageHead, Panel, Table } from '../../components/ui';

const ROWS = [
  ['Ana López', 'Casa · Col. Palmira', '180 m', 4, 'Sugerir'], ['Marco Torres', 'Trabajo · Torre Morazán', '420 m', 7, 'Sugerir'],
  ['Rosa Valle', 'Casa · Res. Honduras', '650 m', 3, 'Revisar'], ['Pedro A.', 'Casa · Kennedy', '90 m', 2, 'Sin cambio'],
];

export default function CorreccionesDireccion() {
  const { toast } = useUI();
  const [sel, setSel] = useState(0);
  return (
    <>
      <PageHead title="Correcciones de dirección" subtitle="El punto real de cada entrega mejora las direcciones de los clientes" />
      <div className="grid gap-4 xl:grid-cols-[1fr_420px]">
        <Panel>
          <Table cols={['Cliente', 'Dirección guardada', 'Distancia al punto real', 'Entregas', 'Acción']}
            rows={ROWS.map(([n, d, m, e, a], i) => ({
              sel: i === sel, onClick: () => setSel(i),
              cells: [<b>{n}</b>, <span className="small">{d}</span>, <b className={`mono ${parseInt(m) > 400 ? 'down' : ''}`}>{m}</b>, e,
                a === 'Sin cambio' ? <span className="small">—</span>
                  : <Btn size="sm" variant={a === 'Revisar' ? 'line' : 'primary'} icon="pin" onClick={(ev) => { ev.stopPropagation(); toast(a === 'Sugerir' ? 'Se le preguntará al cliente en su próximo pedido' : 'Caso enviado a soporte', 'pin'); }}>{a}</Btn>],
            }))} />
        </Panel>
        <Panel className="overflow-hidden">
          <div className="h-[320px]"><MapSVG dense pins={[[180, 420, '#E5484D'], [240, 330, '#3BB77E']]} linkLine="M180 392 L240 302" /></div>
          <div className="p-4">
            <Legend items={[['#E5484D', 'Pin del cliente'], ['#3BB77E', 'Donde se entregó (4 veces)']]} />
            <div className="small mt-2.5">Los repartidores terminan 180 m al noreste del pin guardado. Le proponemos a Ana mover el pin en su próximo pedido.</div>
          </div>
        </Panel>
      </div>
    </>
  );
}
