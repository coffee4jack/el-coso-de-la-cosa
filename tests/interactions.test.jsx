import { act, fireEvent, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { renderAt } from './helpers';

beforeEach(() => { vi.spyOn(console, 'warn').mockImplementation(() => {}); });
afterEach(() => vi.useRealTimers());

describe('Navegación y paleta de comandos', () => {
  it('Ctrl+K abre la paleta, filtra y navega con Enter', async () => {
    const user = userEvent.setup();
    renderAt('/resumen');
    await screen.findByRole('heading', { level: 1 });
    await user.keyboard('{Control>}k{/Control}');
    const input = await screen.findByRole('textbox', { name: 'Buscar pantallas' });
    await user.type(input, 'fraude');
    await user.keyboard('{Enter}');
    expect(await screen.findByRole('heading', { level: 1, name: /Fraude y riesgo/ })).toBeInTheDocument();
    expect(screen.queryByRole('dialog', { name: 'Buscar pantallas' })).not.toBeInTheDocument();
  });
  it('Escape cierra un drawer abierto', async () => {
    const user = userEvent.setup();
    renderAt('/pedidos');
    await user.click(await screen.findByRole('tab', { name: /Tabla/ }));
    await user.click(screen.getByText('#1045'));
    expect(await screen.findByText(/Línea de tiempo/)).toBeInTheDocument();
    await user.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByText(/Línea de tiempo/)).not.toBeInTheDocument());
  });
});

describe('Pedidos', () => {
  it('el tablero reparte los pedidos por estado de entrega', async () => {
    renderAt('/pedidos');
    await screen.findByRole('heading', { level: 1, name: 'Pedidos' });
    expect(screen.getByText('Sin asignar').closest('div').parentElement.textContent).toMatch(/2/);
    expect(screen.getAllByText('Burger Patio').length).toBeGreaterThanOrEqual(2);
  });
  it('la tabla filtra por chip y por búsqueda', async () => {
    const user = userEvent.setup();
    renderAt('/pedidos');
    await user.click(await screen.findByRole('tab', { name: /Tabla/ }));
    await user.click(screen.getByRole('button', { name: 'Cancelado' }));
    expect(screen.getAllByRole('row')).toHaveLength(2); // encabezado + 1 pedido
    await user.click(screen.getByRole('button', { name: 'Todos' }));
    await user.type(screen.getByRole('textbox', { name: /Buscar #pedido/ }), 'sushi');
    expect(screen.getAllByRole('row')).toHaveLength(2);
  });
  it('arrastrar una tarjeta a otra columna dispara el aviso de intervención', async () => {
    renderAt('/pedidos');
    await screen.findByRole('heading', { level: 1, name: 'Pedidos' });
    const card = screen.getByText('#1046').closest('[data-card]');
    const target = screen.getByText('En ruta', { selector: 'b' }).closest('div[class*="rounded-[18px]"]');
    const dt = { effectAllowed: '', setData() {}, getData: () => '1046' };
    fireEvent.dragStart(card, { dataTransfer: dt });
    fireEvent.dragOver(target, { dataTransfer: dt });
    fireEvent.drop(target, { dataTransfer: dt, clientY: 10 });
    expect(await screen.findByText(/intervención registrada/)).toBeInTheDocument();
  });
});

describe('Kanban de soporte', () => {
  it('agrega un ticket con Enter y lo cuenta en la columna', async () => {
    const user = userEvent.setup();
    renderAt('/soporte');
    await screen.findByRole('heading', { level: 1, name: 'Soporte' });
    await user.click(screen.getAllByRole('button', { name: 'Agregar ticket' })[0]);
    await user.type(screen.getByRole('textbox', { name: 'Título' }), 'Ticket de prueba{Enter}');
    expect(screen.getByText('Ticket de prueba')).toBeInTheDocument();
  });
  it('marcar una tarjeta como hecha la tacha', async () => {
    const user = userEvent.setup();
    renderAt('/soporte');
    await screen.findByRole('heading', { level: 1, name: 'Soporte' });
    await user.click(screen.getAllByRole('button', { name: 'Marcar como hecho' })[0]);
    expect(document.querySelector('.line-through')).toBeTruthy();
  });
});

describe('Despacho', () => {
  it('asignar un pedido exige el modal y lo retira de la lista', async () => {
    const user = userEvent.setup();
    renderAt('/despacho');
    await screen.findByRole('heading', { level: 1 });
    await user.click(screen.getAllByRole('button', { name: 'Asignar' })[0]);
    const dlg = await screen.findByRole('dialog');
    expect(within(dlg).getByText(/Asignar #1046 a Carlos M\./)).toBeInTheDocument();
    await user.click(within(dlg).getAllByRole('button', { name: 'Asignar' }).at(-1));
    expect(await screen.findByText(/#1046 asignado a Carlos M\./)).toBeInTheDocument();
    expect(screen.queryByText('Intento 3 de 6 · radio 8 km')).not.toBeInTheDocument();
  });
});

describe('Demanda en vivo', () => {
  it('los valores cambian solos cada 2 s y el recargo se puede activar', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    renderAt('/demanda-en-vivo');
    await screen.findByRole('heading', { level: 1 });
    const before = [...document.querySelectorAll('.mono.text-\\[34px\\]')].map((e) => e.textContent).join();
    await act(async () => { vi.advanceTimersByTime(2100); });
    const after = [...document.querySelectorAll('.mono.text-\\[34px\\]')].map((e) => e.textContent).join();
    expect(after).not.toBe(before);
    fireEvent.click(screen.getByRole('button', { name: /Activar recargo/ }));
    expect(screen.getByText(/Aplicado · registrado en auditoría/)).toBeInTheDocument();
  });
});

describe('Contratos y tarifas', () => {
  it('el simulador calcula máx(mínima, base + km × distancia) × demanda con tope ×1.5', async () => {
    const user = userEvent.setup();
    renderAt('/contratos-tarifas');
    await screen.findByRole('heading', { level: 1 });
    expect(screen.getByText(/L 39\.20/)).toBeInTheDocument(); // 20 + 6 × 3.2
    await user.click(screen.getByRole('button', { name: /Muy alta/ }));
    expect(screen.getByText(/L 58\.80/)).toBeInTheDocument(); // 39.2 × 1.5
    fireEvent.change(screen.getByRole('slider', { name: /Distancia/ }), { target: { value: '0.5' } });
    expect(screen.getByText(/L 37\.50/)).toBeInTheDocument(); // máx(25, 23) × 1.5 = 37.5
  });
});

describe('Campañas', () => {
  it('el asistente recorre los 4 pasos y programa la campaña', async () => {
    const user = userEvent.setup();
    renderAt('/campanas-cupones');
    await user.click(await screen.findByRole('button', { name: 'Nueva campaña' }));
    for (const n of ['1. Beneficio', '2. Audiencia', '3. Condiciones', '4. Calendario']) {
      expect(await screen.findByText(n)).toBeInTheDocument();
      await user.click(screen.getByRole('button', { name: n.startsWith('4') ? 'Programar campaña' : 'Siguiente' }));
    }
    expect(await screen.findByText(/Campaña programada/)).toBeInTheDocument();
  });
});

describe('Aprobaciones', () => {
  it('aprobar retira la solicitud y actualiza el contador', async () => {
    const user = userEvent.setup();
    renderAt('/aprobaciones');
    await screen.findByRole('heading', { level: 1 });
    expect(screen.getByText(/4 esperan tu firma/)).toBeInTheDocument();
    await user.click(screen.getAllByRole('button', { name: 'Aprobar' })[0]);
    expect(screen.getByText(/3 esperan tu firma/)).toBeInTheDocument();
    expect(screen.queryByText('Ajuste de L 640.00 a Sushi Kōen')).not.toBeInTheDocument();
  });
  it('filtrar por grupo muestra solo ese grupo', async () => {
    const user = userEvent.setup();
    renderAt('/aprobaciones');
    await user.click(await screen.findByRole('button', { name: 'Tarifas' }));
    expect(screen.getByText(/Tarifa de entrega v8/)).toBeInTheDocument();
    expect(screen.queryByText(/Tema «Navidad»/)).not.toBeInTheDocument();
  });
});

describe('Caja COD', () => {
  it('recibir efectivo concilia al repartidor', async () => {
    const user = userEvent.setup();
    renderAt('/caja-cod');
    await user.click(await screen.findByRole('button', { name: 'Recibir' }));
    const dlg = await screen.findByRole('dialog');
    await user.click(within(dlg).getByRole('button', { name: 'Confirmar recepción' }));
    expect(await screen.findByText(/Rendición registrada y conciliada/)).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Recibir' })).not.toBeInTheDocument();
  });
});

describe('Temas, rentabilidad y otras vistas', () => {
  it('elegir un tema cambia las variables de la vista previa', async () => {
    const user = userEvent.setup();
    renderAt('/temas');
    await user.click(await screen.findByRole('button', { name: /Navidad/ }));
    const pv = document.querySelector('[style*="--a"]');
    expect(pv.style.getPropertyValue('--a')).toBe('#C0392B');
  });
  it('la cascada de rentabilidad termina en la contribución de L 30.36', async () => {
    renderAt('/rentabilidad');
    await screen.findByRole('heading', { level: 1 });
    expect(screen.getAllByText('30.36').length).toBeGreaterThan(0);
  });
  it('Notificaciones: editar la plantilla actualiza la vista previa con variables', async () => {
    const user = userEvent.setup();
    renderAt('/notificaciones');
    const title = await screen.findByRole('textbox', { name: 'Título' });
    await user.clear(title);
    await user.type(title, 'Hola {{{{repartidor}}');
    expect(screen.getByText('Hola Carlos')).toBeInTheDocument();
  });
  it('Fidelización: el flag se enciende y se apaga', async () => {
    const user = userEvent.setup();
    renderAt('/fidelizacion');
    const sw = await screen.findByRole('switch', { name: 'Fidelización' });
    await user.click(sw);
    expect(screen.getByText(/Encendido para 10 % de recurrentes/)).toBeInTheDocument();
    await user.click(sw);
    expect(screen.getByText(/Apagado · flag fidelizacion_puntos/)).toBeInTheDocument();
  });
  it('Comercios: las pestañas filtran por estado', async () => {
    const user = userEvent.setup();
    renderAt('/comercios');
    expect(await screen.findByText('Sushi Kōen')).toBeInTheDocument();
    await user.click(screen.getByRole('tab', { name: /Solicitudes/ }));
    expect(screen.getByText('Dulcería Miel')).toBeInTheDocument();
    expect(screen.queryByText('Sushi Kōen')).not.toBeInTheDocument();
  });
  it('Reportes: cambia de pestaña', async () => {
    const user = userEvent.setup();
    renderAt('/reportes');
    await user.click(await screen.findByRole('tab', { name: 'Finanzas' }));
    expect(screen.getByText('Por pagar a comercios')).toBeInTheDocument();
  });
});
