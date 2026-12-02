import { Suspense, useEffect, useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import Icon from '../components/Icon';
import { useUI } from '../components/overlays';
import { MENU, SCREENS } from '../screens';
import CommandPalette from './CommandPalette';

const Brand = () => (
  <div className="flex items-center gap-2 px-2.5 pb-4 text-[21px] font-bold">
    <span className="inline-flex items-start gap-[3px] leading-none">delivra<span className="mt-1 h-[7px] w-[7px] rounded-full bg-accent" /></span>
    <small className="rounded-md bg-accent/20 px-[7px] py-0.5 text-[11px] font-bold tracking-[.02em] text-[#7FE0B0]">Backoffice</small>
  </div>
);

function Sidebar({ onNavigate }) {
  return (
    <nav aria-label="Menú principal" className="flex h-full w-[244px] flex-col gap-px overflow-y-auto bg-ink px-3 pb-3 pt-[18px] text-white [scrollbar-width:none]">
      <Brand />
      {MENU.map(({ group, items }) => (
        <div key={group || 'root'}>
          {group && <div className="px-2.5 pb-1 pt-3 text-[10.5px] font-bold uppercase tracking-[.09em] text-white/40">{group}</div>}
          {items.map((s) => (
            <NavLink key={s.id} to={'/' + s.path} onClick={onNavigate}
              className={({ isActive }) => `flex w-full items-center gap-2.5 rounded-[10px] px-2.5 py-[7px] text-left text-[13.5px] transition ${isActive ? 'bg-accent font-bold text-white' : 'text-white/65 hover:bg-white/5 hover:text-white'}`}>
              <Icon n={s.icon} className="text-[18px]" /><span className="truncate">{s.title}</span>
              {s.badge && <span className="ml-auto rounded-[9px] bg-danger px-[7px] py-px text-[11px] font-bold text-white">{s.badge}</span>}
            </NavLink>
          ))}
        </div>
      ))}
      <div className="min-h-[14px] flex-1" />
      <div className="row rounded-xl bg-white/5 p-2.5">
        <div className="grid h-[34px] w-[34px] flex-none place-items-center rounded-full bg-accent text-[13px] font-bold">AD</div>
        <div className="min-w-0 text-[12.5px] leading-tight"><b>Andrea Díaz</b><div className="truncate opacity-60">Operaciones · Tegucigalpa</div></div>
      </div>
    </nav>
  );
}

export default function AppShell() {
  const { openPalette, toast } = useUI();
  const [open, setOpen] = useState(false);
  const loc = useLocation();
  const current = SCREENS.find((s) => '/' + s.path === loc.pathname);

  useEffect(() => { setOpen(false); document.getElementById('main')?.scrollTo(0, 0); document.title = `${current?.title ?? 'Delivra'} · Backoffice`; }, [loc.pathname, current]);
  useEffect(() => {
    const onKey = (e) => { if (e.key.toLowerCase() === 'k' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); openPalette(); } };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [openPalette]);

  const today = new Date().toLocaleDateString('es-HN', { day: 'numeric', month: 'short' });

  return (
    <div className="flex h-full">
      <aside className="hidden flex-none lg:block"><Sidebar /></aside>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-ink/50" onClick={() => setOpen(false)} />
          <div className="relative h-full w-[244px] animate-drawer"><Sidebar onNavigate={() => setOpen(false)} /></div>
        </div>
      )}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-[62px] flex-none items-center gap-3 border-b border-line bg-white px-4 sm:px-[26px]">
          <button className="grid h-[38px] w-[38px] place-items-center rounded-lg text-xl hover:bg-subtle lg:hidden" onClick={() => setOpen(true)} aria-label="Abrir menú"><Icon n="list" /></button>
          <button onClick={openPalette} className="flex h-[38px] w-full max-w-[360px] items-center gap-2 rounded-[10px] bg-subtle px-3 text-[13px] text-muted">
            <Icon n="search" size={16} /><span className="truncate">Buscar pantallas, pedidos, comercios…</span>
            <kbd className="ml-auto hidden rounded-[5px] bg-white px-1.5 py-px font-sans text-[11px] text-text2 shadow-[0_1px_0_rgba(1,15,28,.16)] sm:block">Ctrl K</kbd>
          </button>
          <div className="flex-1" />
          <span className="hidden h-9 items-center gap-1.5 rounded-full bg-white px-3.5 text-[13.5px] shadow-[inset_0_0_0_1px_rgba(1,15,28,.08)] md:inline-flex"><Icon n="globe" />Honduras · Tegucigalpa</span>
          <span className="hidden h-9 items-center gap-1.5 rounded-full bg-white px-3.5 text-[13.5px] shadow-[inset_0_0_0_1px_rgba(1,15,28,.08)] md:inline-flex"><Icon n="cal" />Hoy, {today}</span>
          <button onClick={() => toast('Tienes 3 notificaciones nuevas', 'bell')} aria-label="Notificaciones" className="relative grid h-[38px] w-[38px] place-items-center rounded-lg text-[19px] hover:bg-subtle">
            <Icon n="bell" /><span className="absolute right-[9px] top-2 h-2 w-2 rounded-full bg-danger" />
          </button>
        </header>
        <main id="main" className="flex-1 overflow-auto px-4 pb-8 pt-6 sm:px-[26px]">
          <Suspense fallback={<div className="small p-6">Cargando…</div>}>
            <div key={loc.pathname} className="animate-fadein"><Outlet /></div>
          </Suspense>
          {current?.reqs.length > 0 && (
            <div className="mt-8 flex flex-wrap items-center gap-1.5 border-t border-line pt-4">
              <span className="small mr-1">Requisitos cubiertos:</span>
              {current.reqs.map((r) => <span key={r} className="rounded-md bg-subtle px-2 py-0.5 font-mono text-[11px] text-text2">{r}</span>)}
            </div>
          )}
        </main>
      </div>
      <CommandPalette />
    </div>
  );
}
