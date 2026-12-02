import { useState } from 'react';
import Icon from '../../components/Icon';
import { useUI } from '../../components/overlays';
import { Btn, Field, Grid3, PageHead, Panel, Photo, Status } from '../../components/ui';
import { THEMES } from '../../data/themes';

const EXCEPTIONS = [['Octubre rosa en Farmacias', 'Solo el banner y los botones de la vertical Farmacias usan rosa', 'Finalizada'], ['Black Friday', 'Etiquetas de precio en negro, el resto del tema intacto', 'Programada']];

/** Elegir un tema cambia la vista previa del teléfono (variables CSS --a, --b, --s con transición). */
export default function Temas() {
  const { toast } = useUI();
  const [i, setI] = useState(0);
  const [, a, b, s] = THEMES[i];
  const t = THEMES[i];
  return (
    <>
      <PageHead title="Temas" subtitle="Cambia la apariencia de las apps y la web sin publicar una nueva versión"
        actions={<><Btn variant="line" icon="history" onClick={() => toast('Rollback disponible a la versión 12', 'history')}>Versiones</Btn><Btn icon="check" onClick={() => toast('Tema programado · se restaura el anterior al terminar')}>Programar publicación</Btn></>} />
      <div className="grid gap-[18px] xl:grid-cols-[1fr_330px]">
        <div>
          <Grid3>{THEMES.map(([n, pa, pb, ps, d, st], k) => (
            <button key={n} onClick={() => setI(k)} className={`panel overflow-hidden text-left transition-shadow ${k === i ? '!shadow-[0_0_0_2.5px_#3BB77E,0_0_0_1px_rgba(1,15,28,.08)]' : ''}`}>
              <div className="relative h-[110px] p-3.5 text-white" style={{ background: pb }}>
                <b className="text-lg">delivra</b>
                <div className="absolute bottom-3.5 right-3.5 h-[52px] w-[52px] rounded-full" style={{ background: pa }} />
                <div className="absolute bottom-3.5 left-3.5 grid h-7 place-items-center rounded-full px-3 text-xs font-bold" style={{ background: pa }}>Pedir ahora</div>
              </div>
              <div className="px-3.5 py-3"><div className="between"><b>{n}</b><Status s={st} /></div><div className="small mt-[3px]">{d}</div>
                <div className="mt-1.5 flex gap-1.5">{[pa, pb, ps, '#fff'].map((c, j) => <i key={j} className="h-[22px] w-[22px] rounded-[7px] shadow-[inset_0_0_0_1px_rgba(0,0,0,.06)]" style={{ background: c }} />)}</div></div>
            </button>
          ))}</Grid3>
          <Panel className="mt-4 p-[18px]"><h3 className="mb-3">Tokens del tema «{t[0]}»</h3>
            <div className="grid grid-cols-2 gap-x-3 md:grid-cols-4">
              {[['Primario', t[1]], ['Fondo de encabezado', t[2]], ['Destacado', t[3]], ['Tipografía', 'PT Sans']].map(([l, v]) => <Field key={l + v} label={l} value={v} />)}
            </div>
            <div className="mt-3.5 flex items-center gap-2.5 rounded-xl bg-accent-sub px-3 py-2.5 text-[13px] text-accent-text"><Icon n="check" />Contraste AA en botones y texto · si falla la descarga, la app mantiene el último tema válido</div>
          </Panel>
          <Panel className="mt-4 p-[18px]"><h3 className="mb-2.5">Excepciones por campaña</h3>
            {EXCEPTIONS.map(([n, d, st]) => <div key={n} className="between border-b border-line py-[9px] last:border-b-0"><span><b className="text-[13.5px]">{n}</b><div className="small">{d}</div></span><Status s={st} /></div>)}
            <div className="small mt-2.5">Las excepciones solo cambian lo indicado; los tokens globales no se tocan.</div>
          </Panel>
        </div>
        <Panel className="grid place-items-center self-start p-4">
          <div className="lbl mb-2.5 justify-self-start">Vista previa · app del cliente</div>
          <div className="h-[520px] w-[260px] rounded-[36px] bg-[#0B0F14] p-[9px]" style={{ '--a': a, '--b': b, '--s': s }}>
            <div className="relative h-full w-full overflow-hidden rounded-[28px] bg-canvas">
              <div className="rounded-b-3xl px-3.5 pb-[34px] pt-[34px] transition-colors duration-[400ms]" style={{ background: 'var(--b)' }}>
                <div className="row !gap-2"><div className="grid h-[30px] w-[30px] place-items-center rounded-full text-[13px] font-bold text-white transition-colors duration-[400ms]" style={{ background: 'var(--a)' }}>A</div><b className="text-sm text-white">Ana López</b></div>
                <div className="mt-3 flex h-[34px] items-center rounded-full bg-white px-3 text-[11px] text-muted">Buscar comercios…</div>
              </div>
              <div className="p-3">
                <div className="relative h-[100px] overflow-hidden rounded-2xl p-3.5 transition-colors duration-[400ms]" style={{ background: 'var(--s)' }}>
                  <b className="block max-w-[110px] text-sm">Ofertas de temporada</b>
                  <span className="mt-2 inline-block rounded-full px-2.5 py-[5px] text-[10px] font-bold text-white transition-colors duration-[400ms]" style={{ background: 'var(--a)' }}>Pedir ahora</span>
                  <div className="absolute -bottom-3.5 -right-3.5 h-[86px] w-[86px] overflow-hidden rounded-full"><Photo k="burger" h={86} /></div>
                </div>
                <div className="mt-2.5 overflow-hidden rounded-[14px] bg-white"><Photo k="sushi" h={90} /><div className="px-2.5 py-2 text-xs"><b>Sushi Kōen</b></div></div>
              </div>
              <div className="absolute inset-x-0 bottom-0 flex h-[52px] items-center justify-around bg-white text-[#9AA1A9]">
                {['home', 'search', 'receipt', 'user'].map((n, k) => <span key={n} className="text-lg transition-colors duration-[400ms]" style={k ? undefined : { color: 'var(--a)' }}><Icon n={n} /></span>)}
              </div>
            </div>
          </div>
        </Panel>
      </div>
    </>
  );
}
