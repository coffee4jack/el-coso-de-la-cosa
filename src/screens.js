import { lazy } from 'react';

/**
 * Registro único de pantallas: de aquí salen el menú lateral, las rutas, la paleta Ctrl+K
 * y la trazabilidad de requisitos. Para agregar una pantalla: crear el componente en src/pages
 * y añadir UNA entrada aquí (ver contexto.md → "Cómo agregar una pantalla").
 *  - group: sección del menú (null = sin sección, va arriba)
 *  - badge: número rojo del menú (opcional)
 *  - reqs: IDs de requisitos funcionales que cubre (RF-*, RNF-*)
 */
const s = (id, path, title, icon, group, load, reqs = [], badge) => ({ id, path, title, icon, group, Component: lazy(load), reqs, badge });

export const SCREENS = [
  s('dashboard', 'resumen', 'Resumen ejecutivo', 'grid', null, () => import('./pages/Dashboard.jsx'), ['RF-ADM-001', 'RF-ADM-013', 'RF-FIN-013']),

  s('pedidos', 'pedidos', 'Pedidos', 'receipt', 'Operaciones', () => import('./pages/operaciones/Pedidos.jsx'), ['RF-ADM-005', 'RF-ORD-003', 'RF-ORD-012', 'RF-ORD-014', 'RF-ORD-002']),
  s('despacho', 'despacho', 'Despacho', 'map', 'Operaciones', () => import('./pages/operaciones/Despacho.jsx'), ['RF-ADM-006', 'RF-LOG-004', 'RF-LOG-005', 'RF-LOG-007', 'RF-LOG-009', 'RF-LOG-025'], 3),
  s('demanda', 'demanda-en-vivo', 'Demanda en vivo', 'bolt', 'Operaciones', () => import('./pages/operaciones/DemandaEnVivo.jsx'), ['RF-COM-017', 'RF-COM-018', 'RF-LOG-026', 'RF-ADM-006']),
  s('metricas', 'metricas-despacho', 'Métricas de despacho', 'chart', 'Operaciones', () => import('./pages/operaciones/MetricasDespacho.jsx'), ['RF-LOG-012', 'RF-LOG-008', 'RF-ORD-013', 'RF-REP-002']),
  s('incidencias', 'incidencias', 'Incidencias', 'alert', 'Operaciones', () => import('./pages/operaciones/Incidencias.jsx'), ['RF-ORD-010', 'RF-LOG-015', 'RF-LOG-022', 'RF-COMM-005', 'RF-ORD-013']),
  s('cancelaciones', 'cancelaciones', 'Cancelaciones', 'x', 'Operaciones', () => import('./pages/operaciones/Cancelaciones.jsx'), ['RF-ORD-008', 'RF-CLI-010', 'RF-COMM-002']),
  s('direcciones', 'correcciones-direccion', 'Correcciones de dirección', 'pin', 'Operaciones', () => import('./pages/operaciones/CorreccionesDireccion.jsx'), ['RF-ORD-017', 'RF-CLI-015']),
  s('soporte', 'soporte', 'Soporte', 'chat', 'Operaciones', () => import('./pages/operaciones/Soporte.jsx'), ['RF-ADM-010', 'RF-COMM-004', 'RF-CLI-020'], 5),

  s('comercios', 'comercios', 'Comercios y sucursales', 'store', 'Red comercial', () => import('./pages/red/Comercios.jsx'), ['RF-ADM-003', 'RF-MER-001', 'RF-MER-006', 'RF-COM-014']),
  s('calidad', 'calidad-comercios', 'Calidad de comercios', 'star', 'Red comercial', () => import('./pages/red/CalidadComercios.jsx'), ['RF-REP-003', 'RF-ADM-003', 'RF-MER-008']),
  s('contratos', 'contratos-tarifas', 'Contratos y tarifas', 'doc', 'Red comercial', () => import('./pages/red/ContratosTarifas.jsx'), ['RF-FIN-003', 'RF-COM-006', 'RF-COM-007', 'RF-COM-008', 'RF-COM-011', 'RF-COM-012', 'RF-COM-013', 'RF-COM-015', 'RF-COM-016', 'RF-COM-017', 'RF-COM-018', 'RF-ADM-008']),
  s('zonas', 'zonas', 'Zonas y cobertura', 'layers', 'Red comercial', () => import('./pages/red/Zonas.jsx'), ['RF-ADM-007', 'RF-COM-009', 'RF-COM-019', 'RF-LOG-024', 'RF-COM-017']),

  s('verticales', 'verticales', 'Verticales y políticas', 'grid', 'Catálogo', () => import('./pages/catalogo/Verticales.jsx'), ['RF-COM-001', 'RF-COM-002', 'RF-COM-003', 'RF-COM-004', 'RF-COM-005', 'RF-COM-010']),
  s('catalogo', 'catalogo', 'Categorías y productos', 'box', 'Catálogo', () => import('./pages/catalogo/Catalogo.jsx'), ['RF-CAT-001', 'RF-CAT-011', 'RF-CAT-014']),

  s('ledger', 'libro-financiero', 'Libro financiero', 'ledger', 'Finanzas', () => import('./pages/finanzas/LibroFinanciero.jsx'), ['RF-FIN-001', 'RF-FIN-002', 'RF-FIN-012', 'RF-FIN-013', 'RF-FIN-017', 'RF-FIN-018']),
  s('caja', 'caja-cod', 'Caja COD', 'cash', 'Finanzas', () => import('./pages/finanzas/CajaCod.jsx'), ['RF-FIN-004', 'RF-FIN-006', 'RF-FIN-007', 'RF-FIN-008', 'RF-FIN-010'], 2),
  s('liquidaciones', 'liquidaciones', 'Liquidaciones', 'wallet', 'Finanzas', () => import('./pages/finanzas/Liquidaciones.jsx'), ['RF-FIN-009', 'RF-FIN-014', 'RF-FIN-015', 'RF-ADS-007']),

  s('campanas', 'campanas-cupones', 'Campañas y cupones', 'mega', 'Marketing', () => import('./pages/marketing/Campanas.jsx'), ['RF-MKT-001', 'RF-MKT-002', 'RF-MKT-005', 'RF-MKT-008', 'RF-MKT-006', 'RF-MKT-009', 'RF-MKT-010', 'RF-MKT-018']),
  s('fidelizacion', 'fidelizacion', 'Fidelización', 'gift', 'Marketing', () => import('./pages/marketing/Fidelizacion.jsx'), ['RF-GRO-004', 'RF-INT-009']),
  s('email', 'segmentos-correo', 'Segmentos y correo', 'mail', 'Marketing', () => import('./pages/marketing/SegmentosCorreo.jsx'), ['RF-MKT-003', 'RF-MKT-011', 'RF-MKT-012', 'RF-MKT-013', 'RF-MKT-014', 'RF-MKT-015', 'RF-MKT-016', 'RF-MKT-017']),
  s('notificaciones', 'notificaciones', 'Centro de notificaciones', 'bell', 'Marketing', () => import('./pages/marketing/Notificaciones.jsx'), ['RF-COMM-001', 'RF-COMM-006', 'RF-COMM-007', 'RF-INT-003', 'RF-MKT-015']),

  s('ads', 'publicidad', 'Campañas patrocinadas', 'ad', 'Publicidad', () => import('./pages/publicidad/Publicidad.jsx'), ['RF-ADS-002', 'RF-ADS-004', 'RF-ADS-005', 'RF-ADS-006', 'RF-ADS-007', 'RF-ADS-008', 'RF-ADS-009']),

  s('temas', 'temas', 'Temas', 'palette', 'Diseño y contenido', () => import('./pages/diseno/Temas.jsx'), ['RF-UI-001', 'RF-UI-002', 'RF-UI-007', 'RF-UI-003', 'RF-UI-004', 'RF-UI-005', 'RF-UI-006', 'RF-UI-008']),
  s('contenido', 'banners-paginas', 'Banners y páginas', 'doc', 'Diseño y contenido', () => import('./pages/diseno/Contenido.jsx'), ['RF-ADM-009', 'RF-WEB-012', 'RF-WEB-013']),

  s('clientes', 'clientes', 'Clientes', 'users', 'Clientes y repartidores', () => import('./pages/personas/Clientes.jsx'), ['RF-ADM-002', 'RF-INT-010', 'RNF-002', 'RF-GRO-005']),
  s('repartidores', 'repartidores', 'Repartidores', 'scooter', 'Clientes y repartidores', () => import('./pages/personas/Repartidores.jsx'), ['RF-ADM-004', 'RF-LOG-001', 'RF-LOG-002', 'RF-LOG-017', 'RF-LOG-021', 'RF-REP-004']),
  s('incentivos', 'incentivos', 'Incentivos a repartidores', 'trend', 'Clientes y repartidores', () => import('./pages/personas/Incentivos.jsx'), ['RF-LOG-017', 'RF-COM-018']),

  s('analitica', 'reportes', 'Reportes', 'chart', 'Analítica', () => import('./pages/analitica/Reportes.jsx'), ['RF-REP-001', 'RF-REP-002', 'RF-REP-005', 'RF-REP-006', 'RF-REP-007', 'RF-ADM-011']),
  s('rentabilidad', 'rentabilidad', 'Rentabilidad', 'wallet', 'Analítica', () => import('./pages/analitica/Rentabilidad.jsx'), ['RF-FIN-013', 'RF-REP-006']),

  s('regional', 'regional', 'Regional', 'globe', 'Configuración', () => import('./pages/config/Regional.jsx'), ['RF-ADM-012', 'RF-INT-001', 'RF-FIN-016', 'RF-FIN-017', 'RNF-020']),
  s('integraciones', 'integraciones', 'Integraciones y flags', 'plug', 'Configuración', () => import('./pages/config/Integraciones.jsx'), ['RF-INT-002', 'RF-INT-003', 'RF-INT-004', 'RF-INT-005', 'RF-INT-006', 'RF-INT-007', 'RF-INT-008', 'RF-INT-009', 'RF-ADM-013']),
  s('salud', 'salud-sistema', 'Salud del sistema', 'plug', 'Configuración', () => import('./pages/config/Salud.jsx'), ['RNF-004', 'RNF-005', 'RNF-010', 'RNF-011', 'RNF-012', 'RNF-019', 'RF-INT-006']),

  s('roles', 'roles-permisos', 'Roles y permisos', 'key', 'Seguridad y auditoría', () => import('./pages/seguridad/Roles.jsx'), ['RF-IAM-002', 'RF-IAM-003', 'RF-IAM-004', 'RNF-003']),
  s('aprobaciones', 'aprobaciones', 'Aprobaciones', 'check', 'Seguridad y auditoría', () => import('./pages/seguridad/Aprobaciones.jsx'), ['RF-COM-008', 'RF-UI-005', 'RF-ADM-014', 'RNF-018'], 3),
  s('fraude', 'fraude-riesgo', 'Fraude y riesgo', 'flag', 'Seguridad y auditoría', () => import('./pages/seguridad/Fraude.jsx'), ['RF-GRO-005', 'RF-MKT-010', 'RF-LOG-021'], 4),
  s('auditoria', 'auditoria', 'Auditoría', 'shield', 'Seguridad y auditoría', () => import('./pages/seguridad/Auditoria.jsx'), ['RF-ADM-014', 'RNF-018', 'RF-COM-008']),
];

export const byId = Object.fromEntries(SCREENS.map((x) => [x.id, x]));
export const goTo = (id) => `/${byId[id].path}`;

/** Menú agrupado en el orden de SCREENS: [{ group, items }] (group null = sin título). */
export const MENU = SCREENS.reduce((acc, sc) => {
  const last = acc[acc.length - 1];
  if (last && last.group === sc.group) last.items.push(sc);
  else acc.push({ group: sc.group, items: [sc] });
  return acc;
}, []);
