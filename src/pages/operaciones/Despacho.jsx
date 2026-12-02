import { useState } from 'react';
import Icon from '../../components/Icon';
import MapSVG from '../../components/MapSVG';
import { DialogBody, DialogFoot, DialogHead, useUI } from '../../components/overlays';
import { Avatar, Bar, Btn, Chip, FieldLabel, Legend, PageHead, Panel, PanelHead, Pill, Reason, Status, Toggle } from '../../components/ui';

const PENDING = [
  ['#1046', 'Burger Patio', 'Intento 3 de 6 · radio 8 km', '5:12'],
  ['#1044', 'Farmacia Salud+', 'Requiere verificación de edad', '9:30'],
  ['#1037', 'Súper Fresco', 'Requiere vehículo grande', '12:04'],
];
const CANDIDATES = [
  ['Carlos M.', '0.8 km · moto', 4.9, 'Libre', 96], ['Sofía A.', '1.4 km · moto', 4.8, 'Libre', 91],
  ['Kevin R.', '2.1 km · termina en 4 min', 4.7, 'En entrega', 84], ['Óscar L.', '2.9 km · bicicleta', 4.6, 'Libre', 70],
  ['Luis P.', 'GPS hace 4 min', 4.5, 'Sin señal', 0],
];
const PINS = [[120, 220, '#E5484D', '!'], [300, 480, '#E5484D', '!'], [200, 640, '#E5484D', '!'], [260, 150, '#3BB77E', 'R'], [90, 400, '#3BB77E', 'R'], [330, 300, '#3B82F6', 'R'], [160, 540, '#3B82F6', 'R'], [240, 700, '#3BB77E', 'R']];

function AssignDialog({ order, name, onDone }) {
  const [kind, setKind] = useState('Asignar');
  const { close } = useUI();
  return (
    <>
      <DialogHead title={`Asignar ${order} a ${name}`} />
      <DialogBody>
        <div className="row mb-2.5"><Avatar text={name[0]} bg="#3BB77E" size={40} /><div><b>{name}</b><div className="small">0.8 km del comercio · llega en 4 min · ★ 4.9</div></div></div>
        <FieldLabel>Tipo de intervención</FieldLabel>
        <div className="flex flex-wrap gap-2">{['Asignar', 'Reasignar', 'Cancelar asignación'].map((t) => <Chip key={t} tone="green" on={kind === t} onClick={() => setKind(t)}>{t}</Chip>)}</div>
        <Reason />
      </DialogBody>
      <DialogFoot><Btn variant="line" onClick={close}>Cancelar</Btn><Btn onClick={() => { onDone(); close(); }}>{kind}</Btn></DialogFoot>
    </>
  );
}

export default function Despacho() {
  const { openModal, toast } = useUI();
  const [pending, setPending] = useState(PENDING);
  const [sel, setSel] = useState(0);
  const cur = pending[sel] || pending[0];
  const assign = (name) => openModal(<AssignDialog order={cur?.[0]} name={name} onDone={() => {
    setPending((p) => p.filter((x) => x[0] !== cur[0])); setSel(0);
    toast(`${cur[0]} asignado a ${name} · motivo registrado`, 'shield');
  }} />);

  return (
    <>
      <PageHead title="Centro de despacho" subtitle="Asignación automática activa · intervén solo en excepciones"
        actions={<>
          <span className="row !gap-2 text-[13px] font-bold"><Toggle on label="Despacho automático" onChange={() => toast('Cambio registrado en auditoría', 'shield')} />Despacho automático</span>
          <Pill tone="info" className="!h-8" icon="layers">Ciclo por lotes: 20 s</Pill>
        </>} />
      <div className="grid gap-4 xl:h-[660px] xl:grid-cols-[320px_1fr_300px]">
        <Panel className="flex max-h-[660px] flex-col overflow-hidden">
          <PanelHead title="Sin repartidor" right={<Pill tone="red">{pending.length}</Pill>} />
          <div className="overflow-auto px-3.5 pb-3.5">
            {pending.map(([id, c, s, t], i) => (
              <button key={id} onClick={() => setSel(i)} className={`mb-2.5 w-full rounded-xl bg-white p-3 text-left ${i === sel ? 'shadow-[0_0_0_2px_#E5484D]' : 'shadow-[0_0_0_1px_rgba(1,15,28,.08)]'}`}>
                <div className="between"><b>{id}</b><b className="down mono">{t}</b></div>
                <div className="my-1 text-[13.5px]">{c}</div><div className="small">{s}</div>
              </button>
            ))}
            {!pending.length && <div className="small py-8 text-center">Todo asignado 🎉</div>}
            <div className="small mt-1.5 text-center"><Icon n="shield" /> Una entrega nunca queda con dos repartidores a la vez.</div>
          </div>
        </Panel>
        <Panel className="relative min-h-[420px] overflow-hidden">
          <div className="absolute inset-0"><MapSVG pins={PINS} dense zones /></div>
          <div className="absolute left-3.5 top-3.5 rounded-xl bg-white p-2.5 text-[12.5px] shadow-card"><Legend items={[['#E5484D', 'Sin asignar'], ['#3BB77E', 'Libre'], ['#3B82F6', 'En entrega']]} /></div>
          <div className="absolute bottom-3.5 right-3.5 rounded-xl bg-ink px-3.5 py-2.5 text-[12.5px] text-white"><Icon n="layers" /> Zonas · Centro ×1.2 por demanda</div>
        </Panel>
        <Panel className="flex max-h-[660px] flex-col overflow-hidden">
          <PanelHead title="Candidatos" right={<span className="small">{cur?.[0]}</span>} />
          <div className="overflow-auto px-3.5 pb-3.5">
            {CANDIDATES.map(([n, s, r, e, sc]) => (
              <div key={n} className="row border-b border-line py-2.5">
                <Avatar text={n[0]} size={36} bg={e === 'Libre' ? '#3BB77E' : e === 'En entrega' ? '#3B82F6' : '#C5CAD0'} />
                <div className="min-w-0 flex-1"><b className="text-[13.5px]">{n}</b><div className="small">{s} · ★ {r}</div>{sc > 0 && <Bar value={sc} h="h-[5px]" className="mt-[5px]" />}</div>
                {e === 'Libre' ? <Btn size="sm" disabled={!cur} onClick={() => assign(n)}>Asignar</Btn> : <Status s={e === 'Sin señal' ? 'Pausado' : 'Asignado'} />}
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </>
  );
}
