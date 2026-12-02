import { useNavigate } from 'react-router-dom';
import { DialogBody, DialogHead, useUI, DialogFoot } from '../../components/overlays';
import { Btn, FieldLabel, Pill, Reason, Status } from '../../components/ui';
import { L } from '../../lib/format';
import { ORDERS } from '../../data/orders';
import { goTo } from '../../screens';

const EVENTS = [
  ['9:18', 'Pedido creado', 'Cliente', 'Clave de idempotencia ok'], ['9:19', 'Aceptado · 12 min', 'Comercio', ''],
  ['9:24', 'Búsqueda de repartidor (sincronizada)', 'Sistema', 'Llegada prevista 9:31'], ['9:25', 'Oferta aceptada', 'Kevin R.', '1 rechazo previo'],
  ['9:31', 'Llegada al comercio (geocerca)', 'Sistema', 'Espera 2 min'], ['9:33', 'Recogido', 'Kevin R.', ''], ['9:36', 'En ruta', 'Kevin R.', 'GPS cada 4 s'],
];

/** Modal «Acción de excepción»: exige permiso senior y motivo (queda en auditoría). */
export function ExceptionDialog() {
  const { close, toast } = useUI();
  return (
    <>
      <DialogHead title="Acción de excepción" />
      <DialogBody>
        <div className="small mb-1.5">Requiere permiso «Operador senior». Queda registrada con tu usuario, la hora y el valor anterior.</div>
        <Reason />
      </DialogBody>
      <DialogFoot>
        <Btn variant="line" onClick={close}>Cancelar</Btn>
        <Btn icon="shield" onClick={() => { close(); toast('Acción aplicada · registrada en auditoría', 'shield'); }}>Confirmar</Btn>
      </DialogFoot>
    </>
  );
}

/** Detalle del pedido: línea de tiempo de eventos, instantánea de importes y acciones con motivo. */
export default function OrderDrawer({ id }) {
  const nav = useNavigate();
  const { close, openModal } = useUI();
  const o = ORDERS.find((x) => x[0] === id) || ORDERS[3];
  return (
    <>
      <DialogHead title={`Pedido #${o[0]}`} subtitle={`${o[1]} · ${o[2]} · efectivo`} />
      <DialogBody>
        <div className="row mb-3.5 !gap-2"><Status s={o[3]} /><Status s={o[4]} /><Pill tone="gray">Pago: pendiente (COD)</Pill></div>
        <div className="lbl mb-2">Línea de tiempo (eventos)</div>
        {EVENTS.map(([t, e, a, n], i) => (
          <div key={t} className="flex items-start gap-3 py-1.5">
            <div className="flex flex-col items-center"><span className="h-3 w-3 rounded-full bg-accent" />{i < EVENTS.length - 1 && <span className="mt-0.5 h-6 w-0.5 bg-line" />}</div>
            <div className="text-[13px]"><b>{e}</b> <span className="small">· {a}</span><div className="small mono">{t}{n && ` · ${n}`}</div></div>
          </div>
        ))}
        <div className="lbl mb-2 mt-3.5">Instantánea del pedido</div>
        {[['Subtotal', 289], ['Envío (4.1 km, tarifa v7)', 44.6], ['Tarifa de servicio', 7], ['Comisión (contrato v2, 16 %)', 46.24]].map(([a, b]) => (
          <div key={a} className="between small py-1"><span>{a}</span><span className="mono">{L(b)}</span></div>
        ))}
        <FieldLabel>Acciones de excepción</FieldLabel>
        <div className="flex flex-wrap gap-2">
          <Btn variant="line" size="sm" icon="user" onClick={() => { close(); nav(goTo('despacho')); }}>Reasignar</Btn>
          <Btn variant="line" size="sm" icon="edit" onClick={() => openModal(<ExceptionDialog />)}>Corregir con motivo</Btn>
          <Btn variant="line" size="sm" icon="x" className="!text-danger" onClick={() => openModal(<ExceptionDialog />)}>Cancelar con motivo</Btn>
        </div>
      </DialogBody>
    </>
  );
}
