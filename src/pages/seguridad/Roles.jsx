import { useUI } from '../../components/overlays';
import { Avatar, Btn, Cbox, Grid3, PageHead, Panel, Table } from '../../components/ui';
import { initials } from '../../lib/format';

const ROLES = ['Admin', 'Despacho', 'Soporte', 'Marketing', 'Comercial', 'Finanzas', 'Auditor'];
const PERMS = [['Ver pedidos', 1, 1, 1, 0, 1, 1, 1], ['Reasignar repartidor', 1, 1, 0, 0, 0, 0, 0], ['Compensar a clientes (≤ L 500)', 1, 0, 1, 0, 0, 1, 0], ['Editar contratos y tarifas', 1, 0, 0, 0, 1, 0, 0],
  ['Aprobar ajustes financieros', 1, 0, 0, 0, 0, 1, 0], ['Crear campañas', 1, 0, 0, 1, 0, 0, 0], ['Ver liquidaciones', 1, 0, 0, 0, 1, 1, 1], ['Configurar verticales y temas', 1, 0, 0, 1, 0, 0, 0], ['Gestionar roles', 1, 0, 0, 0, 0, 0, 0]];
const STAFF = [['Andrea Díaz', 'Operador de despacho', 'Activo · sesión en 2 equipos'], ['Paola Rivas', 'Finanzas', 'Activo · reautentica para aprobar'], ['Mario Flores', 'Gestor comercial', 'Suspendido · licencia']];

export default function Roles() {
  const { toast } = useUI();
  return (
    <>
      <PageHead title="Roles y permisos" subtitle="Se aplican en el servidor por rol, recurso, acción, país, comercio y sucursal"
        actions={<Btn icon="mail" onClick={() => toast('Invitación enviada · rol Operador de despacho', 'mail')}>Invitar operador</Btn>} />
      <Panel><Table cols={['Permiso', ...ROLES]} rows={PERMS.map(([p, ...v]) => [<b className="text-[13px]">{p}</b>, ...v.map((x, i) => <Cbox key={i} on={!!x} label={`${p}: ${ROLES[i]}`} />)])} /></Panel>
      <Grid3 className="mt-4">{STAFF.map(([n, r, s]) => (
        <Panel key={n} className="row p-4"><Avatar text={initials(n)} /><div className="flex-1"><b>{n}</b><div className="small">{r}</div><div className="small">{s}</div></div>
          <button onClick={() => toast('Sesiones revocadas', 'lock')} className="small font-bold !text-danger">Revocar</button></Panel>
      ))}</Grid3>
    </>
  );
}
