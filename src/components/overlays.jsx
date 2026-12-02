import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import Icon from './Icon';

const UICtx = createContext(null);
export const useUI = () => useContext(UICtx);

/**
 * Proveedor de overlays: modal, drawer lateral, toast y paleta de comandos.
 * openModal/openDrawer reciben un nodo o una función (close) => nodo.
 */
export function UIProvider({ children }) {
  const [modal, setModal] = useState(null);
  const [drawer, setDrawer] = useState(null);
  const [toastState, setToast] = useState(null);
  const [palette, setPalette] = useState(false);

  const close = useCallback(() => { setModal(null); setDrawer(null); setPalette(false); }, []);
  const openModal = useCallback((content, opts = {}) => { setDrawer(null); setModal({ content, wide: !!opts.wide }); }, []);
  const openDrawer = useCallback((content) => { setModal(null); setDrawer({ content }); }, []);
  const toast = useCallback((msg, icon = 'check') => setToast({ msg, icon, id: Date.now() }), []);
  const openPalette = useCallback(() => { setModal(null); setDrawer(null); setPalette(true); }, []);

  useEffect(() => {
    if (!toastState) return;
    const t = setTimeout(() => setToast(null), 2400);
    return () => clearTimeout(t);
  }, [toastState]);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && close();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [close]);

  const api = useMemo(() => ({ close, openModal, openDrawer, toast, openPalette, palette }), [close, openModal, openDrawer, toast, openPalette, palette]);
  const render = (c) => (typeof c === 'function' ? c(close) : c);

  return (
    <UICtx.Provider value={api}>
      {children}
      {(modal || drawer) && <div className="fixed inset-0 z-[70] bg-ink/40" onClick={close} />}
      {modal && (
        <div role="dialog" aria-modal="true"
          className={`fixed left-1/2 top-1/2 z-[71] max-h-[86vh] w-[92vw] animate-pop overflow-auto rounded-[18px] bg-white shadow-modal ${modal.wide ? 'max-w-[820px]' : 'max-w-[560px]'}`}>
          {render(modal.content)}
        </div>
      )}
      {drawer && (
        <aside role="dialog" aria-modal="true"
          className="fixed bottom-0 right-0 top-0 z-[71] w-[480px] max-w-full animate-drawer overflow-auto bg-white shadow-[-20px_0_50px_rgba(1,15,28,.18)]">
          {render(drawer.content)}
        </aside>
      )}
      {toastState && (
        <div key={toastState.id} role="status"
          className="fixed bottom-5 right-5 z-[80] flex animate-toast items-center gap-2.5 rounded-xl bg-ink px-4 py-3 text-[13.5px] font-bold text-white shadow-[0_12px_28px_rgba(1,15,28,.25)]">
          <Icon n={toastState.icon} className="text-lg text-accent" /> <span>{toastState.msg}</span>
        </div>
      )}
    </UICtx.Provider>
  );
}

/** Cabecera de modal/drawer: título, subtítulo opcional y botón de cierre. */
export function DialogHead({ title, subtitle }) {
  const { close } = useUI();
  return (
    <div className="sticky top-0 z-[2] flex items-center justify-between gap-3 border-b border-line bg-white px-[22px] py-[18px]">
      <div>
        <h3 className="!text-[17px]">{title}</h3>
        {subtitle && <div className="small">{subtitle}</div>}
      </div>
      <button onClick={close} aria-label="Cerrar" className="grid h-[34px] w-[34px] place-items-center rounded-lg text-base text-text2 hover:bg-subtle"><Icon n="x" /></button>
    </div>
  );
}
export const DialogBody = ({ children, className = '' }) => <div className={`px-[22px] py-[18px] ${className}`}>{children}</div>;
export const DialogFoot = ({ children }) => (
  <div className="sticky bottom-0 flex justify-end gap-2 border-t border-line bg-white px-[22px] py-3.5">{children}</div>
);
