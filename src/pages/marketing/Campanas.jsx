import { useState } from 'react';
import Icon from '../../components/Icon';
import { DialogBody, DialogFoot, DialogHead, useUI } from '../../components/overlays';
import { Bar, Btn, Chip, Field, FieldLabel, Grid3, KIcon, PageHead, Panel, PanelHead, Radio, Status, Table } from '../../components/ui';
import { L, N } from '../../lib/format';

const CAMPAIGNS = [
  ['Martes de burgers', '20 % en hamburgueserías', 'Comercio 50 % · Plataforma 50 %', 62, 'Activa'],
  ['BIENVENIDA', '20 % primer pedido (máx. L 60)', 'Plataforma 100 %', 41, 'Activa'],
  ['Envío gratis farmacias', 'Envío subsidiado sobre L 200', 'Plataforma 100 %', 88, 'Programada'],
];
const RESULTS = [['Martes de burgers', 48210, 3904, 1212, 1180, 6240, 128400, '20.6×'], ['BIENVENIDA', 22980, 2110, 684, 684, 8120, 74210, '9.1×']];
const STEPS = ['Beneficio', 'Audiencia', 'Condiciones', 'Calendario'];

/** Asistente de 4 pasos: beneficio → audiencia → condiciones → calendario. */
function Wizard() {
  const [step, setStep] = useState(0);
  const [kind, setKind] = useState(0);
  const [fin, setFin] = useState('Compartido 50/50');
  const [seg, setSeg] = useState(['Usuarios nuevos', 'Tegucigalpa']);
  const [codes, setCodes] = useState('Lote de códigos únicos');
  const [acc, setAcc] = useState('No acumulable');
  const { close, toast } = useUI();
  const toggleSeg = (t) => setSeg(seg.includes(t) ? seg.filter((x) => x !== t) : [...seg, t]);
  const body = [
    <>
      <FieldLabel first>Tipo de beneficio</FieldLabel>
      <div className="grid grid-cols-2 gap-2">{[['percent', 'Descuento %'], ['tag', 'Monto fijo'], ['scooter', 'Envío subsidiado'], ['gift', 'Producto gratis']].map(([i, t], k) => (
        <button key={t} onClick={() => setKind(k)} className="row rounded-xl p-3 text-left shadow-[inset_0_0_0_1px_rgba(1,15,28,.08)]"><KIcon n={i} /><b className="flex-1 text-[13.5px]">{t}</b><Radio on={kind === k} /></button>
      ))}</div>
      <div className="grid grid-cols-2 gap-x-3"><Field label="Valor" value="20 %" /><Field label="Descuento máximo" value="L 60.00" /></div>
      <FieldLabel>¿Quién financia?</FieldLabel>
      <div className="flex gap-2">{['Plataforma', 'Comercio', 'Compartido 50/50'].map((t) => <Chip key={t} tone="green" on={fin === t} onClick={() => setFin(t)}>{t}</Chip>)}</div>
    </>,
    <>
      <FieldLabel first>Segmento</FieldLabel>
      <div className="flex flex-wrap gap-2">{['Usuarios nuevos', 'Recurrentes', 'Tegucigalpa', 'Restaurantes', 'Burger Patio'].map((t) => <Chip key={t} tone="green" on={seg.includes(t)} onClick={() => toggleSeg(t)}>{t}</Chip>)}</div>
      <Panel className="mt-3.5 p-3.5"><div className="small">Alcance estimado</div><b className="text-2xl">{N(seg.length * 6240)} clientes</b><div className="small">con consentimiento de marketing vigente</div></Panel>
    </>,
    <>
      <div className="grid grid-cols-2 gap-x-3"><Field label="Pedido mínimo" value="L 150.00" /><Field label="Presupuesto total" value="L 20,000.00" /><Field label="Límite global de usos" value="2,000" /><Field label="Límite por usuario" value="1" /></div>
      <FieldLabel>Acumulación</FieldLabel>
      <div className="flex gap-2">{['No acumulable', 'Acumulable con envío gratis'].map((t) => <Chip key={t} tone="green" on={acc === t} onClick={() => setAcc(t)}>{t}</Chip>)}</div>
    </>,
    <>
      <div className="grid grid-cols-2 gap-x-3"><Field label="Inicio" value="1 dic 2026 · 00:00" /><Field label="Fin" value="31 dic 2026 · 23:59" /><Field label="Zona horaria" value="America/Tegucigalpa" wide /></div>
      <FieldLabel>Códigos</FieldLabel>
      <div className="flex flex-wrap gap-2">{['Un código general', 'Lote de códigos únicos', 'Automático (sin código)'].map((t) => <Chip key={t} tone="green" on={codes === t} onClick={() => setCodes(t)}>{t}</Chip>)}</div>
    </>,
  ];
  return (
    <>
      <DialogHead title="Nueva campaña" />
      <DialogBody>
        <div className="row mb-[18px] !gap-1.5">{STEPS.map((t, i) => (
          <div key={t} className="flex-1"><div className={`h-1 rounded transition-colors ${i <= step ? 'bg-accent' : 'bg-subtle'}`} /><div className={`small mt-[5px] ${i === step ? '!font-bold !text-accent-text' : ''}`}>{i + 1}. {t}</div></div>
        ))}</div>
        <div key={step} className="animate-fadein">{body[step]}</div>
      </DialogBody>
      <DialogFoot>
        {step ? <Btn variant="line" onClick={() => setStep(step - 1)}>Atrás</Btn> : <Btn variant="line" onClick={close}>Cancelar</Btn>}
        <Btn onClick={() => (step === 3 ? (close(), toast('Campaña programada · zona America/Tegucigalpa', 'mega')) : setStep(step + 1))}>{step === 3 ? 'Programar campaña' : 'Siguiente'}</Btn>
      </DialogFoot>
    </>
  );
}

export default function Campanas() {
  const { openModal, toast } = useUI();
  return (
    <>
      <PageHead title="Campañas y cupones" subtitle="Beneficios validados en el servidor al cotizar y confirmar" actions={<Btn icon="plus" onClick={() => openModal(<Wizard />, { wide: true })}>Nueva campaña</Btn>} />
      <Grid3 className="mb-4">{CAMPAIGNS.map(([n, d, f, b, s]) => (
        <Panel key={n} className="p-[18px]">
          <div className="between"><KIcon n="mega" className="!h-[42px] !w-[42px] !text-xl" /><Status s={s} /></div>
          <b className="mt-3 block text-base">{n}</b><div className="small mb-3 mt-[3px]">{d}</div>
          <div className="between small mb-1.5"><span>Presupuesto usado</span><b>{b} %</b></div>
          <Bar value={b} color={b > 80 ? 'bg-warn' : 'bg-accent'} />
          <div className="small mt-2.5"><Icon n="wallet" /> {f}</div>
          <div className="row mt-3 !gap-1.5">
            <Btn variant="line" size="sm" onClick={() => toast('Campaña pausada · registrado', 'clock')}>Pausar</Btn>
            <Btn variant="line" size="sm" onClick={() => toast('Campaña duplicada como borrador', 'copy')}>Duplicar</Btn>
          </div>
        </Panel>
      ))}</Grid3>
      <Panel>
        <PanelHead title="Resultados" right={<span className="small"><Icon n="shield" /> 3 redenciones sospechosas en revisión (mismo dispositivo)</span>} />
        <Table cols={['Campaña', 'Impresiones>', 'Clics>', 'Redenciones>', 'Pedidos atribuidos>', 'Costo>', 'Ventas atribuidas>', 'Retorno>']}
          rows={RESULTS.map(([n, ...v]) => [<b>{n}</b>, N(v[0]), N(v[1]), N(v[2]), N(v[3]), L(v[4]), <b>{L(v[5])}</b>, v[6]])} />
      </Panel>
    </>
  );
}
