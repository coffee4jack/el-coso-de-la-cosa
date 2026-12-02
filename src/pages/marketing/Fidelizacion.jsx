import { useState } from 'react';
import Icon from '../../components/Icon';
import { useUI } from '../../components/overlays';
import { Bar, Field, Grid2, Grid3, PageHead, Panel, Pill, Toggle } from '../../components/ui';

const TIERS = [['Bronce', '0–499 pts', '#B87333', 'Puntos normales'], ['Plata', '500–1,499', '#9AA1A9', 'Envío gratis 1 vez al mes'], ['Oro', '1,500+', '#F5B301', 'Envío gratis siempre + soporte prioritario']];

/** Módulo listo pero apagado por feature flag `fidelizacion_puntos`. */
export default function Fidelizacion() {
  const { toast } = useUI();
  const [on, setOn] = useState(false);
  return (
    <>
      <PageHead title="Fidelización" subtitle="Puntos y recompensas · listo para activar cuando se decida"
        actions={<span className="row !gap-2 text-[13px] font-bold">
          <Toggle label="Fidelización" onChange={(v) => { setOn(v); toast(v ? 'Fidelización activada para el segmento de prueba' : 'Fidelización apagada', 'gift'); }} />
          <span>{on ? 'Encendido para 10 % de recurrentes' : 'Apagado · flag fidelizacion_puntos'}</span>
        </span>} />
      <Grid2>
        <div className="flex flex-col gap-4">
          <Panel className="p-[18px]"><h3 className="mb-3">Reglas</h3>
            <div className="grid grid-cols-2 gap-x-3"><Field label="Puntos por cada L 10" value="1 punto" /><Field label="Valor de 100 puntos" value="L 25.00" /><Field label="Vencimiento" value="12 meses" /><Field label="Activar en" value="Segmento: recurrentes · 10 %" /></div>
          </Panel>
          <Panel className="p-[18px]"><h3 className="mb-3">Niveles</h3>
            <Grid3>{TIERS.map(([n, r, c, b]) => (
              <div key={n} className="rounded-[14px] p-3.5" style={{ background: c + '1F', boxShadow: `inset 0 0 0 1px ${c}55` }}>
                <div className="grid h-[34px] w-[34px] place-items-center rounded-full text-white" style={{ background: c }}><Icon n="star" /></div>
                <b className="mt-2 block">{n}</b><div className="small">{r}</div><div className="small mt-1.5 !text-ink">{b}</div>
              </div>
            ))}</Grid3>
          </Panel>
        </div>
        <Panel className="grid place-items-center p-4">
          <div className="lbl mb-2.5 justify-self-start">Vista previa en la app</div>
          <div className="w-[250px] rounded-[28px] bg-[#0B0F14] p-2">
            <div className="overflow-hidden rounded-[22px] bg-canvas">
              <div className="px-4 py-[22px] text-white" style={{ background: 'linear-gradient(135deg,#F5B301,#E29A2D)' }}>
                <div className="text-xs opacity-90">Nivel Oro</div><div className="text-[30px] font-bold">1,840 pts</div><div className="text-xs opacity-90">= L 460.00 para usar</div>
                <Bar value={70} color="bg-white" className="mt-2.5 !bg-white/30" />
              </div>
              <div className="p-3">{[['Envío gratis', '200 pts'], ['L 50 de descuento', '200 pts'], ['Postre gratis', '120 pts']].map(([a, b]) => (
                <div key={a} className="between mb-2 rounded-xl bg-white px-3 py-2.5 text-[13px]"><b>{a}</b><Pill>{b}</Pill></div>
              ))}</div>
            </div>
          </div>
        </Panel>
      </Grid2>
    </>
  );
}
