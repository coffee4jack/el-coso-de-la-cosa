import { useUI } from '../../components/overlays';
import Icon from '../../components/Icon';
import { Grid3, KIcon, PageHead, Panel, PanelHead, Pill, Status, Table, Toggle } from '../../components/ui';

const PROVIDERS = [['map', 'Mapas y rutas', 'Google Maps', 'Operativo', '99.98 % · 12 ms'], ['chat', 'SMS', 'Twilio', 'Operativo', '1,204 enviados hoy'], ['bell', 'Push', 'Firebase', 'Degradado', '412 en cola · reintentando'],
  ['mail', 'Correo', 'Proveedor transaccional', 'Operativo', '98.2 % entregados'], ['upload', 'Almacenamiento', 'Objetos con URL temporal', 'Operativo', 'Retención 90 d en recetas'], ['wallet', 'Pagos digitales', 'Adaptador listo', 'Inactivo', 'Desactivado por política']];
const FLAGS = [['pedido_grupal', 'Honduras · 10 % de clientes', 'Producción', true], ['agrupacion_pedidos', 'Tegucigalpa · Centro', 'Producción', true], ['fidelizacion_puntos', '—', 'Pruebas', false], ['asignacion_por_lotes', 'Tegucigalpa', 'Producción', true], ['pagos_digitales', '—', 'Pruebas', false]];
const QUEUES = [['Notificaciones', 412, 'Retraso', 'warn'], ['Campañas de correo', 0, 'Al día', 'ok'], ['Cálculo de liquidaciones', 0, 'Al día', 'ok'], ['Outbox de pedidos', 3, 'Al día', 'ok']];

export default function Integraciones() {
  const { toast } = useUI();
  return (
    <>
      <PageHead title="Integraciones y feature flags" subtitle="Proveedores intercambiables · secretos guardados por entorno" />
      <Grid3 className="mb-4">{PROVIDERS.map(([i, t, p, s, d]) => (
        <Panel key={t} className="row items-start p-4"><KIcon n={i} className="!h-[42px] !w-[42px] !text-xl" />
          <div className="flex-1"><div className="between"><b>{t}</b><Status s={s} /></div><div className="small">{p}</div><div className="small mt-1">{d}</div></div></Panel>
      ))}</Grid3>
      <div className="grid gap-4 xl:grid-cols-[1.2fr_1fr]">
        <Panel><PanelHead title="Feature flags" right={<span className="small">Con historial y reversión</span>} />
          <Table cols={['Flag', 'Alcance', 'Entorno', 'Activo']}
            rows={FLAGS.map(([f, a, e, on]) => [<b className="font-mono text-[13px]">{f}</b>, <span className="small">{a}</span>, <Pill tone={e === 'Producción' ? 'ink' : 'gray'}>{e}</Pill>, <Toggle on={on} label={f} onChange={() => toast('Flag actualizada · versión registrada', 'shield')} />])} />
        </Panel>
        <Panel className="self-start p-[18px]"><h3 className="mb-2.5">Colas y webhooks</h3>
          {QUEUES.map(([q, n, s, c]) => <div key={q} className="between border-b border-line py-[9px] text-[13.5px]"><span>{q}</span><span className="row !gap-2"><b className="mono">{n}</b><Pill tone={c}>{s}</Pill></span></div>)}
          <div className="small mt-3"><Icon n="shield" /> Webhooks con firma, marca de tiempo y protección contra repeticiones · procesamiento idempotente.</div>
        </Panel>
      </div>
    </>
  );
}
