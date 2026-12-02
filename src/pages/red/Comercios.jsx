import { useState } from 'react';
import { DialogBody, DialogHead, useUI } from '../../components/overlays';
import Icon from '../../components/Icon';
import { Btn, KIcon, PageHead, Panel, Reason, SearchBox, Status, Table, Tabs, Thumb } from '../../components/ui';

/** [foto, nombre, vertical, sucursales, contrato, pedidos 30 d, calificación, documentos, estado] */
const ROWS = [
  ['combo', 'Burger Patio', 'Restaurantes', 3, '18 % · v3', 842, 4.8, 'Al día', 'Activo'],
  ['sushi', 'Sushi Kōen', 'Restaurantes', 2, '16 % · v2', 1204, 4.9, 'Al día', 'Activo'],
  ['med', 'Farmacia Salud+', 'Farmacias', 2, '12 % · v1', 388, 4.7, 'Permiso vence en 15 d', 'Activo'],
  ['pastries', 'Súper Fresco', 'Súper', 1, '10 % · v1', 276, 4.5, 'Al día', 'Activo'],
  ['dessert', 'Dulcería Miel', 'Postres', 1, 'Borrador', 0, 0, 'Falta RTN', 'En revisión'],
  ['ramen', 'Ramen Kazu', 'Restaurantes', 2, '18 % · v1', 96, 3.9, 'Al día', 'Suspendido'],
];
const TAB_STATE = { a: 'Activo', r: 'En revisión', s: 'Suspendido' };

function ReviewDrawer({ name }) {
  const { close, toast } = useUI();
  return (
    <>
      <DialogHead title={name} subtitle="Solicitud de afiliación · Postres" />
      <DialogBody>
        <div className="row mb-4 !gap-1.5">{['Solicitud', 'Revisión', 'Aprobado', 'Activo'].map((t, i) => (
          <div key={t} className="flex-1"><div className={`h-1 rounded ${i < 2 ? 'bg-accent' : 'bg-subtle'}`} /><div className={`small mt-[5px] ${i === 1 ? '!font-bold !text-accent-text' : ''}`}>{t}</div></div>
        ))}</div>
        <div className="lbl mb-2">Datos legales</div>
        {[['Razón social', 'Dulcería Miel S. de R. L.'], ['RTN', 'Pendiente'], ['Representante', 'Sara Méndez'], ['Teléfono', '+504 9988-1122']].map(([a, c]) => (
          <div key={a} className="between small border-b border-line py-1.5"><span>{a}</span><b className={c === 'Pendiente' ? 'text-danger' : 'text-ink'}>{c}</b></div>
        ))}
        <div className="lbl mb-2 mt-4">Documentos</div>
        {[['Permiso de operación', 'Vence 3 mar 2027', 'Aprobado'], ['Constancia RTN', '—', 'Pendiente'], ['Licencia sanitaria', 'Vence 1 ene 2027', 'En revisión']].map(([t, d, s]) => (
          <div key={t} className="row border-b border-line py-2"><KIcon n="doc" /><div className="flex-1"><b className="text-[13.5px]">{t}</b><div className="small">{d}</div></div><Status s={s} /></div>
        ))}
        <div className="lbl mb-2 mt-4">Contrato propuesto</div>
        <div className="small">Comisión 15 % sobre subtotal · tarifa de servicio L 7 · vigencia desde la aprobación</div>
        <Reason label="Motivo" placeholder="Comentario para el comercio…" />
        <div className="mt-4 flex gap-2">
          <Btn variant="red" icon="x" onClick={() => { close(); toast('Solicitud rechazada · motivo enviado', 'x'); }}>Rechazar</Btn>
          <Btn variant="line" icon="mail" onClick={() => { close(); toast('Se pidió el RTN al comercio', 'mail'); }}>Pedir documentos</Btn>
          <Btn className="flex-1 justify-center" icon="check" onClick={() => { close(); toast('Comercio aprobado · registrado en auditoría', 'shield'); }}>Aprobar</Btn>
        </div>
      </DialogBody>
    </>
  );
}

export default function Comercios() {
  const { openDrawer, toast } = useUI();
  const [tab, setTab] = useState('a');
  const [q, setQ] = useState('');
  const rows = ROWS.filter((r) => r[8] === TAB_STATE[tab] && r.join(' ').toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <PageHead title="Comercios y sucursales" subtitle="214 comercios · 9 solicitudes por revisar"
        actions={<Btn icon="plus" onClick={() => toast('Alta de comercio: formulario en preparación', 'store')}>Alta de comercio</Btn>} />
      <div className="row mb-3.5 flex-wrap">
        <Tabs value={tab} onChange={setTab} tabs={[{ id: 'a', label: 'Activos · 198' }, { id: 'r', label: 'Solicitudes · 9' }, { id: 's', label: 'Suspendidos · 7' }]} />
        <div className="flex-1" /><SearchBox placeholder="Buscar comercio" value={q} onChange={setQ} />
      </div>
      <Panel>
        <Table cols={['Comercio', 'Vertical', 'Sucursales', 'Contrato', 'Pedidos (30 d)', 'Calificación', 'Documentos', 'Estado']}
          rows={rows.map(([k, n, v, s, c, o, r, d, e]) => ({
            onClick: () => openDrawer(<ReviewDrawer name={n} />),
            cells: [<div className="row"><Thumb k={k} />{<b>{n}</b>}</div>, <span className="small">{v}</span>, s, <span className="small">{c}</span>, o, r ? '★ ' + r : '—',
              <span className={`small ${d !== 'Al día' ? '!font-bold !text-warn-text' : ''}`}>{d}</span>, <Status s={e} />],
          }))} />
        {!rows.length && <div className="small p-8 text-center"><Icon n="store" /> Sin comercios en esta vista</div>}
      </Panel>
    </>
  );
}
