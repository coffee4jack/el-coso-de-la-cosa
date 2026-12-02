import { useUI } from '../../components/overlays';
import Icon from '../../components/Icon';
import { Btn, Grid2, PageHead, Panel, PanelHead, Photo, Status, Table } from '../../components/ui';

const BANNERS = [['burger', 'Smash burgers recién hechas', 'Inicio · 1', '1–30 nov', 'Activa'], ['sushi', '2×1 en rolls los jueves', 'Inicio · 2', 'Jueves', 'Activa'], ['pizza', '30 % en pizzas familiares', 'Inicio · 3', 'Hasta el domingo', 'Activa'], ['pastries', 'Pan de Navidad', 'Vertical Súper', '1–24 dic', 'Programada']];
const LANDINGS = [['Navidad en Tegucigalpa', '/navidad', 'Programada'], ['Farmacias 24 h', '/farmacias', 'Publicada'], ['Delivra en San Pedro Sula', '/san-pedro-sula', 'Borrador']];

export default function Contenido() {
  const { toast } = useUI();
  return (
    <>
      <PageHead title="Banners y páginas" subtitle="Contenido que se ve en la app y la web pública" actions={<Btn icon="plus" onClick={() => toast('Nuevo banner: formulario en preparación', 'plus')}>Nuevo banner</Btn>} />
      <Grid2>
        <Panel>
          <PanelHead title="Banners del inicio" right={<span className="small">Arrastra para ordenar</span>} />
          <Table cols={['', 'Banner', 'Ubicación', 'Vigencia', 'Estado']}
            rows={BANNERS.map(([k, t, u, v, s]) => [<span className="cursor-grab text-muted"><Icon n="list" /></span>,
              <div className="row"><div className="h-[42px] w-[74px] overflow-hidden rounded-lg"><Photo k={k} h={42} /></div><b>{t}</b></div>, <span className="small">{u}</span>, <span className="small">{v}</span>, <Status s={s} />])} />
        </Panel>
        <div className="flex flex-col gap-4">
          <Panel className="p-[18px]"><h3 className="mb-2.5">Páginas institucionales</h3>
            {['Términos y condiciones', 'Política de privacidad', 'Política de cancelación', 'Preguntas frecuentes', 'Acerca de Delivra', 'Contacto'].map((t) => (
              <div key={t} className="between border-b border-line py-2 text-[13.5px] last:border-b-0"><span className="row !gap-2"><Icon n="doc" />{t}</span>
                <button onClick={() => toast(`Editor de «${t}» en preparación`, 'edit')} className="small font-bold !text-accent-text">Editar</button></div>
            ))}
          </Panel>
          <Panel className="p-[18px]"><h3 className="mb-2.5">Landing pages</h3>
            {LANDINGS.map(([t, u, s]) => <div key={t} className="between border-b border-line py-2 last:border-b-0"><span><b className="text-[13.5px]">{t}</b><div className="small mono">delivra.hn{u}</div></span><Status s={s} /></div>)}
          </Panel>
        </div>
      </Grid2>
    </>
  );
}
