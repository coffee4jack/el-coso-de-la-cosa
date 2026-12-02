import { useState } from 'react';
import { Grid2, PageHead, Panel, Table, Tabs, Toggle, Pill, Photo } from '../../components/ui';
import { N } from '../../lib/format';

const SEGMENTS = [['Nuevos sin segundo pedido', 'Registro < 30 d · 1 pedido', 3120], ['Amantes del sushi', '≥ 3 pedidos de sushi', 1840], ['Inactivos 60 días', 'Sin pedidos en 60 d', 6210], ['Carrito abandonado', 'Carrito > 2 h sin pedir', 412]];
const AUTOS = [['Bienvenida', 'Al registrarse', true], ['Carrito abandonado', '2 h después', true], ['Reactivación', '60 días sin pedir', true], ['Después del pedido', 'Pide calificación al día siguiente', false]];

export default function SegmentosCorreo() {
  const [dev, setDev] = useState('d');
  return (
    <>
      <PageHead title="Segmentos y correo" subtitle="El correo de marketing respeta bajas y frecuencia; los avisos del pedido siempre se envían" />
      <Grid2>
        <div className="flex flex-col gap-4">
          <Panel><Table cols={['Segmento', 'Criterios', 'Personas>']} rows={SEGMENTS.map(([a, b, c]) => [<b>{a}</b>, <span className="small">{b}</span>, N(c)])} /></Panel>
          <Panel className="p-[18px]"><h3 className="mb-2.5">Automatizaciones</h3>
            {AUTOS.map(([t, d, on]) => <div key={t} className="between border-b border-line py-[9px] last:border-b-0"><span><b className="text-[13.5px]">{t}</b><div className="small">{d}</div></span><Toggle on={on} label={t} /></div>)}
          </Panel>
          <Panel className="p-[18px]"><h3 className="mb-3">Entregabilidad (30 d)</h3>
            <div className="row !gap-[18px]">{[['98.2 %', 'Entregados'], ['0.6 %', 'Rebotes'], ['0.02 %', 'Quejas'], ['0.4 %', 'Bajas']].map(([a, b]) => <div key={b}><b className="text-xl">{a}</b><div className="small">{b}</div></div>)}</div>
          </Panel>
        </div>
        <Panel className="self-start p-[18px]">
          <div className="between"><h3>Plantilla · Carrito abandonado</h3><Tabs value={dev} onChange={setDev} tabs={[{ id: 'd', label: 'Escritorio' }, { id: 'm', label: 'Móvil' }]} /></div>
          <div className={`mx-auto mt-3.5 overflow-hidden rounded-[14px] shadow-[0_0_0_1px_rgba(1,15,28,.08)] transition-all ${dev === 'm' ? 'max-w-[320px]' : ''}`}>
            <div className="bg-ink p-[18px] text-[22px] font-bold text-white">delivra<span className="ml-0.5 inline-block h-[5px] w-[5px] rounded-full bg-white align-top" /></div>
            <div className="p-[22px]">
              <div className="text-[22px] font-bold">¿Se te olvidó algo, <span className="rounded bg-warn-sub px-1">{'{{nombre}}'}</span>?</div>
              <div className="small mb-3.5 mt-2">Tu pedido de <b>{'{{comercio}}'}</b> sigue esperándote.</div>
              <div className="overflow-hidden rounded-xl"><Photo k="combo" h={140} /></div>
              <div className="mt-3.5 inline-block rounded-full bg-accent px-[18px] py-2.5 font-bold text-white">Terminar mi pedido</div>
              <div className="small mt-4 !text-[11px]">Recibes este correo porque aceptaste promociones. <u>Darme de baja</u></div>
            </div>
          </div>
          <div className="row mt-3.5 flex-wrap !gap-2"><span className="small">Variables permitidas:</span>{['{{nombre}}', '{{comercio}}', '{{cupon}}'].map((t) => <Pill key={t} tone="gray" className="mono">{t}</Pill>)}</div>
        </Panel>
      </Grid2>
    </>
  );
}
