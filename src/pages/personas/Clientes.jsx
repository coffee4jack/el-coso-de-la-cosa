import { useState } from 'react';
import { useUI } from '../../components/overlays';
import { Avatar, Btn, Grid, KIcon, PageHead, Panel, Pill, SearchBox, Status, Table } from '../../components/ui';
import { L, initials } from '../../lib/format';

/** [nombre, pedidos, saldo, último pedido, riesgo, estado, gastado, reclamos] */
const CUSTOMERS = [
  ['Ana López', 12, 95, 'Hoy', 'Bajo', 'Activo', 4210, 1], ['Marco Torres', 48, 0, 'Hoy', 'Bajo', 'Activo', 17840, 0], ['Cuenta #58120', 3, 0, 'Ayer', 'Alto', 'En revisión', 560, 0],
  ['Rosa Valle', 7, 50, '20 nov', 'Bajo', 'Activo', 2380, 0], ['Luis Gómez', 0, 0, '—', 'Medio', 'Suspendido', 0, 2],
];
const RISK = { Alto: 'red', Medio: 'warn', Bajo: 'gray' };

export default function Clientes() {
  const { toast } = useUI();
  const [sel, setSel] = useState(0);
  const [q, setQ] = useState('');
  const rows = CUSTOMERS.filter((c) => c.join(' ').toLowerCase().includes(q.toLowerCase()));
  const c = CUSTOMERS[sel];
  return (
    <>
      <PageHead title="Clientes" subtitle="61,204 cuentas · 3 solicitudes de privacidad abiertas" />
      <Grid>
        <Panel>
          <div className="border-b border-line px-4 py-3.5"><SearchBox placeholder="Buscar por nombre, teléfono o correo" value={q} onChange={setQ} /></div>
          <Table cols={['Cliente', 'Pedidos', 'Saldo a favor>', 'Último pedido', 'Riesgo', 'Estado']}
            rows={rows.map((r) => ({
              sel: r === c, onClick: () => setSel(CUSTOMERS.indexOf(r)),
              cells: [<div className="row"><Avatar text={initials(r[0])} bg="#3BB77E" size={32} /><b>{r[0]}</b></div>, r[1], r[2] ? L(r[2]) : '—', <span className="small">{r[3]}</span>, <Pill tone={RISK[r[4]]}>{r[4]}</Pill>, <Status s={r[5]} />],
            }))} />
        </Panel>
        <Panel className="self-start p-[18px]">
          <div className="row"><Avatar text={initials(c[0])} bg="#3BB77E" size={52} /><div><b className="text-[17px]">{c[0]}</b><div className="small">Cliente desde marzo 2026 · +504 9999-****</div></div></div>
          <div className="row my-4 !gap-4">{[[c[1], 'Pedidos'], [L(c[6]).replace('.00', ''), 'Gastado'], [L(c[2]).replace('.00', ''), 'Saldo'], [c[7], 'Reclamos']].map(([a, b]) => <div key={b}><b className="text-lg">{a}</b><div className="small">{b}</div></div>)}</div>
          <div className="lbl mb-2">Consentimientos</div>
          {[['Avisos del pedido', 'Obligatorio', true], ['Promociones por push', '12 mar 2026 · app', true], ['Correo de marketing', 'Retirado el 2 nov', false]].map(([t, d, on]) => (
            <div key={t} className="between py-[7px] text-[13.5px]"><span>{t}<div className="small">{d}</div></span><Status s={on ? 'Activo' : 'Inactivo'} /></div>
          ))}
          <div className="lbl mb-2 mt-3.5">Solicitudes de privacidad</div>
          <div className="row py-2"><KIcon n="download" /><div className="flex-1"><b className="text-[13.5px]">Copia de mis datos</b><div className="small">Solicitada el 24 nov · vence en 13 días</div></div>
            <Btn size="sm" icon="mail" onClick={() => toast('Exportación enviada al correo del cliente', 'mail')}>Atender</Btn></div>
        </Panel>
      </Grid>
    </>
  );
}
