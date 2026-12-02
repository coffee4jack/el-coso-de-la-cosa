import { DialogBody, DialogHead, useUI } from '../../components/overlays';
import { Avatar, Btn, Field, Kpi, KpiGrid, KIcon, PageHead, Panel, Reason, Status, Table } from '../../components/ui';
import Icon from '../../components/Icon';
import { L, initials } from '../../lib/format';

/** [nombre, vehículo, zona, entregas, aceptación, calificación, por rendir, verificación, estado] */
const RIDERS = [
  ['Carlos Martínez', 'Moto', 'Centro', 48, '96 %', 4.9, 515.4, 'Selfie ok 9:02', 'Activo'], ['Sofía Aguilar', 'Moto', 'Palmira', 132, '94 %', 4.8, 1240, 'Selfie ok 8:41', 'Activo'],
  ['Óscar López', 'Moto', 'Kennedy', 210, '92 %', 4.6, 2310.5, 'Selfie ok 7:30', 'Activo'], ['Luis Paz', 'Moto', 'Centro', 15, '71 %', 4.2, 0, 'Selfie no coincide', 'Suspendido'],
  ['Daniela Cruz', 'Bicicleta', '—', 0, '—', 0, 0, 'Pendiente', 'En revisión'],
];

function DocsDrawer() {
  const { close, toast } = useUI();
  return (
    <>
      <DialogHead title="Daniela Cruz" subtitle="Solicitud · bicicleta · zonas Centro y Palmira" />
      <DialogBody>
        {[['Identidad', 'Coincide con la selfie', 'Aprobado'], ['Antecedentes penales', 'Emitido 10 nov', 'En revisión'], ['Foto de la bicicleta', '—', 'Pendiente']].map(([t, d, s]) => (
          <div key={t} className="row border-b border-line py-2.5"><KIcon n="doc" /><div className="flex-1"><b className="text-[13.5px]">{t}</b><div className="small">{d}</div></div><Status s={s} /></div>
        ))}
        <Reason label="Comentario" placeholder="Comentario para la repartidora…" />
        <div className="mt-4 flex gap-2">
          <Btn variant="red" icon="x" onClick={() => { close(); toast('Solicitud rechazada', 'x'); }}>Rechazar</Btn>
          <Btn className="flex-1 justify-center" icon="check" onClick={() => { close(); toast('Repartidora aprobada · ya puede conectarse'); }}>Aprobar</Btn>
        </div>
      </DialogBody>
    </>
  );
}

function PayModel() {
  const { close, toast } = useUI();
  return (
    <>
      <DialogHead title="Modelo de pago · Tegucigalpa · moto" />
      <DialogBody>
        <div className="grid grid-cols-2 gap-x-3">
          <Field label="Tarifa base por entrega" value="L 20.00" /><Field label="Por kilómetro" value="L 3.50" /><Field label="Espera: umbral" value="5 min" />
          <Field label="Espera: por minuto extra" value="L 1.00" /><Field label="Incentivo hora pico" value="Hasta L 8.00" /><Field label="Vigente desde" value="1 nov 2026 · v4" />
        </div>
        <div className="small mt-3"><Icon n="info" /> El repartidor ve el pago estimado antes de aceptar. Las propinas van 100 % al repartidor.</div>
        <div className="mt-4 flex justify-end gap-2"><Btn variant="line" onClick={close}>Cancelar</Btn><Btn onClick={() => { close(); toast('Nueva versión enviada a aprobación'); }}>Guardar versión 5</Btn></div>
      </DialogBody>
    </>
  );
}

export default function Repartidores() {
  const { openDrawer, openModal } = useUI();
  return (
    <>
      <PageHead title="Repartidores" subtitle="312 independientes · 86 en línea ahora" actions={<Btn variant="line" icon="wallet" onClick={() => openModal(<PayModel />, { wide: true })}>Modelo de pago</Btn>} />
      <KpiGrid>
        <Kpi label="En línea" value={86} delta="41 en entrega" icon="scooter" up={null} />
        <Kpi label="Aceptación promedio" value={91} suf=" %" delta="▲ 3 pts" icon="check" />
        <Kpi label="Documentos por vencer" value={12} delta="Próximos 30 días" icon="doc" up={false} />
        <Kpi label="Selfies fallidas hoy" value={2} delta="Cuentas bloqueadas para revisar" icon="user" up={false} />
      </KpiGrid>
      <Panel>
        <Table cols={['Repartidor', 'Vehículo', 'Zona', 'Entregas', 'Aceptación', 'Calificación', 'Por rendir>', 'Verificación', 'Estado', '']}
          rows={RIDERS.map(([n, v, z, d, a, r, c, ver, e]) => [<div className="row"><Avatar text={initials(n)} size={32} /><b>{n}</b></div>, <span className="small">{v}</span>, <span className="small">{z}</span>, d, a, r ? '★ ' + r : '—',
            c ? <span className={c > 2000 ? '!font-bold !text-danger' : ''}>{L(c)}</span> : '—',
            <span className={`small ${ver.includes('no coincide') ? '!font-bold !text-danger' : ''}`}>{ver}</span>, <Status s={e} />,
            e === 'En revisión' ? <Btn size="sm" onClick={() => openDrawer(<DocsDrawer />)}>Revisar documentos</Btn> : ''])} />
      </Panel>
    </>
  );
}
