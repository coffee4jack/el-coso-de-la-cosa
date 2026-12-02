import { useState } from 'react';
import Icon from '../../components/Icon';
import { Field, Grid2, PageHead, Panel, PanelHead, Pill, Status, Table, Tabs, Toggle } from '../../components/ui';

/** [evento, push, sms, correo] — el último es de marketing, el resto transaccional. */
const NOTIF = [['Pedido aceptado', 1, 0, 0], ['Repartidor asignado', 1, 0, 0], ['Repartidor cerca', 1, 1, 0], ['Pedido entregado', 1, 0, 1], ['Pedido cancelado', 1, 1, 1], ['Nueva oferta (repartidor)', 1, 0, 0], ['Pedido nuevo (comercio)', 1, 1, 0], ['Promociones', 1, 0, 1]];
const LOG = [['9:58', 'Pedido entregado', 'Ana L.', 'Push', '1', 'Entregado'], ['9:57', 'Repartidor cerca', 'Ana L.', 'Push', '1', 'Entregado'], ['9:51', 'Nueva oferta', 'Carlos M.', 'Push', '3 (2 s · 4 s · 8 s)', 'Entregado'], ['9:44', 'Pedido nuevo', 'Burger Patio', 'SMS', '5', 'Fallido'], ['9:40', 'Promociones', 'Segmento sushi', 'Correo', '1', 'Programada']];
const fill = (s) => s.replace(/{{repartidor}}/g, 'Carlos').replace(/{{codigo}}/g, '4827').replace(/{{total}}/g, 'L 380.24').replace(/{{comercio}}/g, 'Burger Patio');

export default function Notificaciones() {
  const [title, setTitle] = useState('{{repartidor}} está a 2 minutos');
  const [body, setBody] = useState('Ten listo tu código {{codigo}} y {{total}} en efectivo.');
  const [ch, setCh] = useState('p');
  return (
    <>
      <PageHead title="Centro de notificaciones" subtitle="Push, SMS y correo · los avisos del pedido no se pueden desactivar por una baja de marketing" />
      <Grid2>
        <Panel>
          <Table cols={['Evento', 'Push', 'SMS', 'Correo', 'Tipo']}
            rows={NOTIF.map(([e, p, s, m], i) => [<b className="text-[13px]">{e}</b>, <Toggle on={!!p} label={`Push ${e}`} />, <Toggle on={!!s} label={`SMS ${e}`} />, <Toggle on={!!m} label={`Correo ${e}`} />,
              i === 7 ? <Pill tone="warn">Marketing</Pill> : <Pill tone="gray">Transaccional</Pill>])} />
        </Panel>
        <Panel className="p-[18px]">
          <div className="between"><h3>Plantilla · Repartidor cerca</h3><Tabs value={ch} onChange={setCh} tabs={[{ id: 'p', label: 'Push' }, { id: 's', label: 'SMS' }]} /></div>
          <Field label="Título" value={title} onChange={setTitle} /><Field label="Texto" value={body} onChange={setBody} />
          <div className="mt-4 rounded-[18px] p-4" style={{ background: 'linear-gradient(135deg,#2C3A48,#0B141C)' }}>
            <div className="flex gap-2.5 rounded-[14px] bg-white/90 p-3">
              <span className="grid h-[34px] w-[34px] flex-none place-items-center rounded-[9px] bg-accent text-white"><Icon n={ch === 'p' ? 'scooter' : 'chat'} /></span>
              <div className="text-[13px]"><div className="between"><b>Delivra</b><span className="small">ahora</span></div><b>{fill(title)}</b><div className="small !text-ink">{fill(body)}</div></div>
            </div>
          </div>
          <div className="row mt-2.5 flex-wrap !gap-1.5"><span className="small">Variables:</span>{['{{repartidor}}', '{{codigo}}', '{{total}}', '{{comercio}}'].map((t) => <Pill key={t} tone="gray" className="mono">{t}</Pill>)}</div>
        </Panel>
      </Grid2>
      <Panel className="mt-4">
        <PanelHead title="Bitácora de envíos" right={<span className="small">Reintentos con espera creciente · máximo 5 · sin duplicar avisos críticos</span>} />
        <Table cols={['Hora', 'Evento', 'Destinatario', 'Canal', 'Intentos', 'Estado']}
          rows={LOG.map(([h, e, d, c, n, s]) => [<span className="small mono">{h}</span>, e, <span className="small">{d}</span>, c, <span className="small mono">{n}</span>, <Status s={s} />])} />
      </Panel>
    </>
  );
}
