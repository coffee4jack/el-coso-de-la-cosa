import { useState } from 'react';
import Icon from '../../components/Icon';
import { Field, Grid, PageHead, Panel, Status, Table } from '../../components/ui';

const COUNTRIES = [['🇭🇳 Honduras', 'HNL · L', 3, 'Activo'], ['🇸🇻 El Salvador', 'USD · $', 0, 'Borrador'], ['🇬🇹 Guatemala', 'GTQ · Q', 0, 'Borrador']];

export default function Regional() {
  const [sel, setSel] = useState(0);
  return (
    <>
      <PageHead title="Configuración regional" subtitle="Cada mercado se habilita solo cuando sus reglas legales y fiscales están validadas" />
      <Grid cols="grid-cols-1 xl:grid-cols-[1fr_1.2fr]">
        <Panel className="self-start">
          <Table cols={['País', 'Moneda', 'Ciudades', 'Estado']}
            rows={COUNTRIES.map(([p, m, c, s], i) => ({ sel: i === sel, onClick: () => setSel(i), cells: [<b>{p}</b>, <span className="mono small">{m}</span>, c, <Status s={s} />] }))} />
        </Panel>
        <Panel className="p-[18px]">
          <h3 className="mb-1.5 !text-base">{COUNTRIES[sel][0].slice(3)}</h3>
          <div className="grid grid-cols-1 gap-x-3.5 md:grid-cols-2">
            {sel === 0 ? <>
              <Field label="Moneda" value="Lempira (HNL) · 2 decimales" /><Field label="Idioma" value="Español (es-HN)" /><Field label="Zona horaria" value="America/Tegucigalpa (UTC−6)" />
              <Field label="Formato de fecha" value="dd/mm/aaaa · 12 h" /><Field label="Impuesto sobre ventas" value="15 % · incluido en precios" /><Field label="Pago" value="Solo efectivo contra entrega" />
            </> : <div className="small col-span-full py-6">Mercado en borrador: faltan validar impuestos y textos legales antes de habilitarlo.</div>}
          </div>
          {sel === 0 && <>
            <div className="lbl mb-2 mt-4">Ciudades</div>
            {[['Tegucigalpa', '3 zonas', 'Activa'], ['San Pedro Sula', '2 zonas', 'Activa'], ['La Ceiba', '1 zona', 'Programada']].map(([c, z, s]) => (
              <div key={c} className="between border-b border-line py-2 text-[13.5px]"><span><b>{c}</b> · <span className="small">{z}</span></span><Status s={s} /></div>
            ))}
          </>}
          <div className="mt-3.5 flex items-center gap-2.5 rounded-xl bg-warn-sub px-3 py-2.5 text-[13px] text-[#8A5A14]"><Icon n="alert" size={18} />Pagos digitales preparados pero desactivados hasta su aprobación.</div>
        </Panel>
      </Grid>
    </>
  );
}
