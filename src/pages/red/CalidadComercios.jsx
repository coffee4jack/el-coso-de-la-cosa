import { DialogBody, DialogFoot, DialogHead, useUI } from '../../components/overlays';
import Icon from '../../components/Icon';
import { Bar, Btn, Kpi, KpiGrid, PageHead, Panel, Reason, Table } from '../../components/ui';

const ROWS = [
  [1, 'Sushi Kōen', 96, '58 s', '0.4 %', '97 %', 4.9], [2, 'Burger Patio', 91, '1:12', '2.1 %', '94 %', 4.8], [3, 'Súper Fresco', 84, '2:05', '1.0 %', '90 %', 4.5],
  [41, 'Farmacia Salud+', 58, '6:10', '3.8 %', '81 %', 4.7], [42, 'Ramen Kazu', 41, '4:40', '7.2 %', '72 %', 3.9],
];
const scoreColor = (s) => (s < 60 ? 'bg-danger' : s < 80 ? 'bg-warn' : 'bg-accent');

function SeeAs({ name }) {
  const { close, toast } = useUI();
  return (
    <>
      <DialogHead title={`Ver como ${name}`} />
      <DialogBody>
        <div className="row rounded-xl bg-info-sub p-3 text-[13.5px] text-info"><Icon n="eye" size={20} /><span>Entrarás a su portal en <b>solo lectura</b> para dar soporte. No podrás aceptar pedidos ni cambiar precios.</span></div>
        <Reason placeholder="Motivo, ej.: el comercio no ve sus pedidos nuevos…" />
      </DialogBody>
      <DialogFoot><Btn variant="line" onClick={close}>Cancelar</Btn><Btn icon="eye" onClick={() => { close(); toast('Sesión de soporte iniciada · registrada en auditoría', 'eye'); }}>Entrar en solo lectura</Btn></DialogFoot>
    </>
  );
}

export default function CalidadComercios() {
  const { openModal, toast } = useUI();
  return (
    <>
      <PageHead title="Calidad de comercios" subtitle="Puntaje de 0 a 100 · se recalcula cada noche" />
      <KpiGrid>
        <Kpi label="Puntaje promedio" value={82} delta="▲ 3 vs. octubre" icon="star" />
        <Kpi label="En riesgo" value={7} delta="Puntaje < 60" icon="alert" up={false} />
        <Kpi label="Advertidos este mes" value={4} delta="2 mejoraron" icon="flag" up={null} />
        <Kpi label="Suspendidos" value={1} delta="Ramen Kazu" icon="x" up={null} />
      </KpiGrid>
      <Panel>
        <Table cols={['#', 'Comercio', 'Puntaje', 'Aceptación', 'Rechazos', 'A tiempo', 'Reseñas', 'Acción']}
          rows={ROWS.map(([p, n, s, a, r, t, rv]) => [
            <b>{p}</b>, <b>{n}</b>,
            <div className="row !gap-2"><Bar value={s} color={scoreColor(s)} className="w-[90px]" /><b className="mono">{s}</b></div>,
            <span className="mono small">{a}</span>, <span className={`mono small ${parseFloat(r) > 3 ? 'down' : ''}`}>{r}</span>, <span className="mono small">{t}</span>, `★ ${rv}`,
            <div className="row !gap-1.5">
              {s < 60 && <>
                <Btn variant="line" size="sm" icon="flag" onClick={() => toast('Advertencia enviada al comercio', 'flag')}>Advertir</Btn>
                <Btn variant="line" size="sm" icon="down" onClick={() => toast('Posición reducida 7 días', 'down')}>Bajar posición</Btn>
              </>}
              <Btn variant="line" size="sm" icon="eye" onClick={() => openModal(<SeeAs name={n} />)}>Ver como</Btn>
            </div>])} />
      </Panel>
    </>
  );
}
