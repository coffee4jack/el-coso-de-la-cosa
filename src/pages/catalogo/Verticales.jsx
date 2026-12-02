import { useState } from 'react';
import { useUI } from '../../components/overlays';
import { Btn, KIcon, PageHead, Panel, Pill, Status, Table, Toggle } from '../../components/ui';

/** [ícono, nombre, comisión, entrega, recoger, programado, estado] */
const VERTICALS = [
  ['food', 'Restaurantes', '18 %', 1, 1, 1, 'Publicada'], ['basket', 'Súper', '10 %', 1, 1, 1, 'Publicada'], ['med', 'Farmacias', '12 %', 1, 1, 0, 'Publicada'],
  ['paw', 'Mascotas', '15 %', 1, 0, 1, 'Publicada'], ['gift', 'Licores', '15 %', 1, 0, 0, 'Borrador'],
];
const POLICIES = {
  Farmacias: ['v4 · publicada', [['Cancelación', 'Sin costo hasta que la farmacia acepte'], ['Sustituciones', 'Solo genéricos equivalentes, con aprobación del cliente'], ['Devoluciones', 'No se aceptan en medicamentos abiertos'], ['Productos con receta', 'Receta adjunta y validada antes de aceptar'], ['Restricción de edad', 'Verificar documento en la entrega (solo resultado)'], ['Retención de recetas', '90 días, acceso solo del personal autorizado']], ['Unidad', 'Caja', 'Presentación (mg)', 'Requiere receta', 'Principio activo', 'Advertencias']],
  default: ['v1 · demostración', [['Cancelación', 'Sin costo hasta que el comercio acepte'], ['Sustituciones', 'Con aprobación del cliente'], ['Devoluciones', 'Según política general de Delivra']], ['Unidad', 'Peso', 'Opciones', 'Extras']],
};

export default function Verticales() {
  const { toast } = useUI();
  const [sel, setSel] = useState('Farmacias');
  const [ver, pol, model] = POLICIES[sel] || POLICIES.default;
  return (
    <>
      <PageHead title="Verticales y políticas" subtitle="Restaurantes, súper, farmacias, tiendas y las que vengan"
        actions={<Btn icon="plus" onClick={() => toast('Nueva vertical: formulario en preparación', 'plus')}>Nueva vertical</Btn>} />
      <div className="grid gap-4 xl:grid-cols-[1fr_1.1fr]">
        <Panel className="self-start">
          <Table cols={['Vertical', 'Comisión', 'Entrega', 'Recoger', 'Programado', 'Estado']}
            rows={VERTICALS.map(([i, n, c, a, b, d, s]) => ({
              sel: n === sel, onClick: () => setSel(n),
              cells: [<div className="row"><KIcon n={i} /><b>{n}</b></div>, c, <Toggle on={!!a} label={`Entrega ${n}`} />, <Toggle on={!!b} label={`Recoger ${n}`} />, <Toggle on={!!d} label={`Programado ${n}`} />, <Status s={s} />],
            }))} />
        </Panel>
        <Panel className="p-[18px]">
          <div className="between"><h3 className="!text-base">{sel} · políticas</h3><Pill>{ver}</Pill></div>
          {pol.map(([a, b]) => <div key={a} className="border-b border-line py-2.5"><b className="text-[13.5px]">{a}</b><div className="small">{b}</div></div>)}
          <div className="lbl mb-2 mt-3.5">Modelo de catálogo</div>
          <div className="flex flex-wrap gap-1.5">{model.map((t) => <Pill key={t} tone="gray">{t}</Pill>)}</div>
        </Panel>
      </div>
    </>
  );
}
