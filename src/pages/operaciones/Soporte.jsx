import { useMemo, useState } from 'react';
import { DialogBody, DialogHead, useUI } from '../../components/overlays';
import Icon from '../../components/Icon';
import Kanban from '../../components/Kanban';
import { Btn, Chip, FieldLabel, PageHead, Pill, Reason, SearchBox, Status, Tabs } from '../../components/ui';
import { TICKETS } from '../../data/tickets';

const COLS = [['nuevo', 'Nuevos', '#E29A2D'], ['prog', 'En progreso', '#3B82F6'], ['esp', 'Esperando al cliente', '#999999'], ['res', 'Resueltos', '#3BB77E']];
const prioLabel = { alta: 'Alta', media: 'Media', baja: 'Baja' };

function TicketDrawer({ id }) {
  const t = TICKETS.find((x) => x[1] === id) || TICKETS[0];
  const { close, toast } = useUI();
  const [who, setWho] = useState('Andrea D.');
  return (
    <>
      <DialogHead title={`${t[1]} · ${t[2]}`} subtitle={`${t[9]} · ${t[5]}`} />
      <DialogBody>
        <div className="row mb-3.5 !gap-2"><Status s={prioLabel[t[8]]} /><Pill tone="gray">Pedido #1042 · Burger Patio</Pill></div>
        <div className="rounded-xl bg-subtle p-3 text-[13.5px]">"{t[3]}"</div>
        <div className="my-3 flex flex-wrap gap-2">
          <Pill tone="gray" icon="camera">1 foto</Pill><Pill tone="gray" icon="star">Confianza alta (98)</Pill>
          {t[1] === 'T-882' && <Pill icon="check">Crédito automático: L 45</Pill>}
        </div>
        <FieldLabel>Asignado a</FieldLabel>
        <div className="flex gap-2">{['Andrea D.', 'Pedro R.', 'Mario F.'].map((n) => <Chip key={n} tone="green" on={who === n} onClick={() => setWho(n)}>{n}</Chip>)}</div>
        <Reason label="Respuesta" rows={3} defaultValue="Hola, lamentamos lo ocurrido. Ya lo estamos revisando." placeholder="Respuesta al cliente…" />
        <FieldLabel>Compensación (tu límite: L 500)</FieldLabel>
        <input defaultValue="L 45.00 como saldo a favor" aria-label="Compensación" className="h-10 w-full rounded-[10px] px-3 text-[13.5px] shadow-[inset_0_0_0_1px_rgba(1,15,28,.16)]" />
        <div className="lbl mb-2 mt-4">Historial</div>
        {[['9:52', 'Ticket creado por el cliente'], ['9:52', 'Crédito automático evaluado'], ['9:58', 'Asignado a Andrea D.']].map(([h, e]) => (
          <div key={e} className="row !gap-2.5 py-1 text-[13px]"><Pill tone="gray" className="mono w-[52px] justify-center">{h}</Pill>{e}</div>
        ))}
        <div className="mt-[18px] flex gap-2">
          <Btn variant="line" icon="flag" onClick={() => { close(); toast('Escalado a supervisión', 'flag'); }}>Escalar</Btn>
          <Btn className="flex-1 justify-center" icon="check" onClick={() => { close(); toast('Ticket resuelto · el cliente fue notificado'); }}>Responder y resolver</Btn>
        </div>
      </DialogBody>
    </>
  );
}

export default function Soporte() {
  const { openDrawer, toast } = useUI();
  const [q, setQ] = useState('');
  const [view, setView] = useState('Tablero');
  const columns = useMemo(() => COLS.map(([key, title, color]) => ({
    key, title, color,
    cards: TICKETS.filter((t) => t[0] === key && (t.join(' ').toLowerCase().includes(q.toLowerCase())))
      .map((t) => ({ id: t[1], title: t[2], desc: t[3], date: t[4], ago: t[5], who: t[6], whoColor: t[7], prio: t[8], tag: <span className="small mono font-bold">{t[1]}</span> })),
  })), [q]);
  return (
    <>
      <PageHead title="Soporte" subtitle="Tickets de clientes, comercios y repartidores · 5 abiertos"
        actions={<><Tabs tabs={['Tablero', 'Lista']} value={view} onChange={setView} /><SearchBox placeholder="Buscar ticket" value={q} onChange={setQ} /></>} />
      {view === 'Tablero' ? (
        <Kanban key={q} columns={columns} addLabel="Agregar ticket" emptyLabel="Sin tickets"
          onOpen={(id) => openDrawer(<TicketDrawer id={id} />)}
          onMove={(id, f, t) => toast(`${id} → ${COLS.find((c) => c[0] === t)[1]}`, t === 'res' ? 'check' : 'arrowR')} />
      ) : (
        <div className="panel divide-y divide-line">
          {TICKETS.map((t) => (
            <button key={t[1]} onClick={() => openDrawer(<TicketDrawer id={t[1]} />)} className="row w-full px-4 py-3 text-left">
              <span className="small mono w-14 font-bold">{t[1]}</span><b className="flex-1 text-[13.5px]">{t[2]}</b>
              <Status s={prioLabel[t[8]]} /><span className="small w-24 text-right">{t[5]}</span><Icon n="fwd" className="text-muted" />
            </button>
          ))}
        </div>
      )}
    </>
  );
}
