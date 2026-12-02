import { useState } from 'react';
import { useUI } from '../../components/overlays';
import { Btn, Chips, KIcon, PageHead, Panel, Pill } from '../../components/ui';

/** [id, ícono, título, detalle, hace, grupo, valor] */
const INIT = [
  [1, 'ledger', 'Ajuste de L 640.00 a Sushi Kōen', 'Soporte · reembolso tardío del pedido #0988', 'Hace 2 h', 'Finanzas', 'L 640.00'],
  [2, 'doc', 'Tarifa de entrega v8 · Tegucigalpa', 'Mario F. · L 6.00 → L 6.50 por km desde el 1 dic', 'Hace 5 h', 'Tarifas', '+8 %'],
  [3, 'palette', 'Tema «Navidad» v13', 'Marketing · publicar el 1 dic a las 00:00', 'Ayer', 'Marketing', 'Contraste AA ok'],
  [4, 'store', 'Alta de Dulcería Miel', 'Gestión comercial · documentos completos', 'Ayer', 'Red comercial', 'Comisión 15 %'],
];

export default function Aprobaciones() {
  const { toast } = useUI();
  const [items, setItems] = useState(INIT);
  const [f, setF] = useState('Todas');
  const decide = (id, ok) => { setItems((x) => x.filter((i) => i[0] !== id)); toast(ok ? 'Aprobado · registrado en auditoría' : 'Rechazado con motivo', ok ? 'shield' : 'x'); };
  const shown = items.filter((i) => f === 'Todas' || i[5] === f);
  return (
    <>
      <PageHead title="Aprobaciones" subtitle={`${items.length} esperan tu firma · las de más de 24 h se escalan solas`} />
      <Chips className="mb-3.5" items={['Todas', 'Finanzas', 'Tarifas', 'Marketing', 'Red comercial']} value={f} onChange={setF} />
      {shown.map(([id, i, t, d, h, c, v]) => (
        <Panel key={id} className="row mb-2.5 flex-wrap px-[18px] py-4 animate-fadein">
          <KIcon n={i} className="!h-11 !w-11 !text-xl" />
          <div className="min-w-[200px] flex-1"><div className="row !gap-2"><b>{t}</b><Pill tone="gray">{c}</Pill></div><div className="small">{d} · {h}</div></div>
          <b className="mono mr-3">{v}</b>
          <Btn variant="line" size="sm" onClick={() => decide(id, false)}>Rechazar</Btn><Btn size="sm" onClick={() => decide(id, true)}>Aprobar</Btn>
        </Panel>
      ))}
      {!shown.length && <Panel className="p-10 text-center"><div className="small">Nada pendiente en esta vista 🎉</div></Panel>}
    </>
  );
}
