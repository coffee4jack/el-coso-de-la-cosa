# Inventario de pantallas

> **Archivo generado** por `npm run docs` desde `src/screens.js`. No lo edites a mano: cambia el registro y vuelve a generarlo (el QA falla si está desactualizado).

El backoffice tiene **37 pantallas** en 12 secciones del menú.

## General

| Pantalla | Ruta | Archivo | Requisitos que cubre |
|---|---|---|---|
| Resumen ejecutivo | `/resumen` | `src/pages/Dashboard.jsx` | `RF-ADM-001` `RF-ADM-013` `RF-FIN-013` |

## Operaciones

| Pantalla | Ruta | Archivo | Requisitos que cubre |
|---|---|---|---|
| Pedidos | `/pedidos` | `src/pages/operaciones/Pedidos.jsx` | `RF-ADM-005` `RF-ORD-003` `RF-ORD-012` `RF-ORD-014` `RF-ORD-002` |
| Despacho (insignia 3) | `/despacho` | `src/pages/operaciones/Despacho.jsx` | `RF-ADM-006` `RF-LOG-004` `RF-LOG-005` `RF-LOG-007` `RF-LOG-009` `RF-LOG-025` |
| Demanda en vivo | `/demanda-en-vivo` | `src/pages/operaciones/DemandaEnVivo.jsx` | `RF-COM-017` `RF-COM-018` `RF-LOG-026` `RF-ADM-006` |
| Métricas de despacho | `/metricas-despacho` | `src/pages/operaciones/MetricasDespacho.jsx` | `RF-LOG-012` `RF-LOG-008` `RF-ORD-013` `RF-REP-002` |
| Incidencias | `/incidencias` | `src/pages/operaciones/Incidencias.jsx` | `RF-ORD-010` `RF-LOG-015` `RF-LOG-022` `RF-COMM-005` `RF-ORD-013` |
| Cancelaciones | `/cancelaciones` | `src/pages/operaciones/Cancelaciones.jsx` | `RF-ORD-008` `RF-CLI-010` `RF-COMM-002` |
| Correcciones de dirección | `/correcciones-direccion` | `src/pages/operaciones/CorreccionesDireccion.jsx` | `RF-ORD-017` `RF-CLI-015` |
| Soporte (insignia 5) | `/soporte` | `src/pages/operaciones/Soporte.jsx` | `RF-ADM-010` `RF-COMM-004` `RF-CLI-020` |

## Red comercial

| Pantalla | Ruta | Archivo | Requisitos que cubre |
|---|---|---|---|
| Comercios y sucursales | `/comercios` | `src/pages/red/Comercios.jsx` | `RF-ADM-003` `RF-MER-001` `RF-MER-006` `RF-COM-014` |
| Calidad de comercios | `/calidad-comercios` | `src/pages/red/CalidadComercios.jsx` | `RF-REP-003` `RF-ADM-003` `RF-MER-008` |
| Contratos y tarifas | `/contratos-tarifas` | `src/pages/red/ContratosTarifas.jsx` | `RF-FIN-003` `RF-COM-006` `RF-COM-007` `RF-COM-008` `RF-COM-011` `RF-COM-012` `RF-COM-013` `RF-COM-015` `RF-COM-016` `RF-COM-017` `RF-COM-018` `RF-ADM-008` |
| Zonas y cobertura | `/zonas` | `src/pages/red/Zonas.jsx` | `RF-ADM-007` `RF-COM-009` `RF-COM-019` `RF-LOG-024` `RF-COM-017` |

## Catálogo

| Pantalla | Ruta | Archivo | Requisitos que cubre |
|---|---|---|---|
| Verticales y políticas | `/verticales` | `src/pages/catalogo/Verticales.jsx` | `RF-COM-001` `RF-COM-002` `RF-COM-003` `RF-COM-004` `RF-COM-005` `RF-COM-010` |
| Categorías y productos | `/catalogo` | `src/pages/catalogo/Catalogo.jsx` | `RF-CAT-001` `RF-CAT-011` `RF-CAT-014` |

## Finanzas

| Pantalla | Ruta | Archivo | Requisitos que cubre |
|---|---|---|---|
| Libro financiero | `/libro-financiero` | `src/pages/finanzas/LibroFinanciero.jsx` | `RF-FIN-001` `RF-FIN-002` `RF-FIN-012` `RF-FIN-013` `RF-FIN-017` `RF-FIN-018` |
| Caja COD (insignia 2) | `/caja-cod` | `src/pages/finanzas/CajaCod.jsx` | `RF-FIN-004` `RF-FIN-006` `RF-FIN-007` `RF-FIN-008` `RF-FIN-010` |
| Liquidaciones | `/liquidaciones` | `src/pages/finanzas/Liquidaciones.jsx` | `RF-FIN-009` `RF-FIN-014` `RF-FIN-015` `RF-ADS-007` |

## Marketing

| Pantalla | Ruta | Archivo | Requisitos que cubre |
|---|---|---|---|
| Campañas y cupones | `/campanas-cupones` | `src/pages/marketing/Campanas.jsx` | `RF-MKT-001` `RF-MKT-002` `RF-MKT-005` `RF-MKT-008` `RF-MKT-006` `RF-MKT-009` `RF-MKT-010` `RF-MKT-018` |
| Fidelización | `/fidelizacion` | `src/pages/marketing/Fidelizacion.jsx` | `RF-GRO-004` `RF-INT-009` |
| Segmentos y correo | `/segmentos-correo` | `src/pages/marketing/SegmentosCorreo.jsx` | `RF-MKT-003` `RF-MKT-011` `RF-MKT-012` `RF-MKT-013` `RF-MKT-014` `RF-MKT-015` `RF-MKT-016` `RF-MKT-017` |
| Centro de notificaciones | `/notificaciones` | `src/pages/marketing/Notificaciones.jsx` | `RF-COMM-001` `RF-COMM-006` `RF-COMM-007` `RF-INT-003` `RF-MKT-015` |

## Publicidad

| Pantalla | Ruta | Archivo | Requisitos que cubre |
|---|---|---|---|
| Campañas patrocinadas | `/publicidad` | `src/pages/publicidad/Publicidad.jsx` | `RF-ADS-002` `RF-ADS-004` `RF-ADS-005` `RF-ADS-006` `RF-ADS-007` `RF-ADS-008` `RF-ADS-009` |

## Diseño y contenido

| Pantalla | Ruta | Archivo | Requisitos que cubre |
|---|---|---|---|
| Temas | `/temas` | `src/pages/diseno/Temas.jsx` | `RF-UI-001` `RF-UI-002` `RF-UI-007` `RF-UI-003` `RF-UI-004` `RF-UI-005` `RF-UI-006` `RF-UI-008` |
| Banners y páginas | `/banners-paginas` | `src/pages/diseno/Contenido.jsx` | `RF-ADM-009` `RF-WEB-012` `RF-WEB-013` |

## Clientes y repartidores

| Pantalla | Ruta | Archivo | Requisitos que cubre |
|---|---|---|---|
| Clientes | `/clientes` | `src/pages/personas/Clientes.jsx` | `RF-ADM-002` `RF-INT-010` `RNF-002` `RF-GRO-005` |
| Repartidores | `/repartidores` | `src/pages/personas/Repartidores.jsx` | `RF-ADM-004` `RF-LOG-001` `RF-LOG-002` `RF-LOG-017` `RF-LOG-021` `RF-REP-004` |
| Incentivos a repartidores | `/incentivos` | `src/pages/personas/Incentivos.jsx` | `RF-LOG-017` `RF-COM-018` |

## Analítica

| Pantalla | Ruta | Archivo | Requisitos que cubre |
|---|---|---|---|
| Reportes | `/reportes` | `src/pages/analitica/Reportes.jsx` | `RF-REP-001` `RF-REP-002` `RF-REP-005` `RF-REP-006` `RF-REP-007` `RF-ADM-011` |
| Rentabilidad | `/rentabilidad` | `src/pages/analitica/Rentabilidad.jsx` | `RF-FIN-013` `RF-REP-006` |

## Configuración

| Pantalla | Ruta | Archivo | Requisitos que cubre |
|---|---|---|---|
| Regional | `/regional` | `src/pages/config/Regional.jsx` | `RF-ADM-012` `RF-INT-001` `RF-FIN-016` `RF-FIN-017` `RNF-020` |
| Integraciones y flags | `/integraciones` | `src/pages/config/Integraciones.jsx` | `RF-INT-002` `RF-INT-003` `RF-INT-004` `RF-INT-005` `RF-INT-006` `RF-INT-007` `RF-INT-008` `RF-INT-009` `RF-ADM-013` |
| Salud del sistema | `/salud-sistema` | `src/pages/config/Salud.jsx` | `RNF-004` `RNF-005` `RNF-010` `RNF-011` `RNF-012` `RNF-019` `RF-INT-006` |

## Seguridad y auditoría

| Pantalla | Ruta | Archivo | Requisitos que cubre |
|---|---|---|---|
| Roles y permisos | `/roles-permisos` | `src/pages/seguridad/Roles.jsx` | `RF-IAM-002` `RF-IAM-003` `RF-IAM-004` `RNF-003` |
| Aprobaciones (insignia 3) | `/aprobaciones` | `src/pages/seguridad/Aprobaciones.jsx` | `RF-COM-008` `RF-UI-005` `RF-ADM-014` `RNF-018` |
| Fraude y riesgo (insignia 4) | `/fraude-riesgo` | `src/pages/seguridad/Fraude.jsx` | `RF-GRO-005` `RF-MKT-010` `RF-LOG-021` |
| Auditoría | `/auditoria` | `src/pages/seguridad/Auditoria.jsx` | `RF-ADM-014` `RNF-018` `RF-COM-008` |

## Requisitos cubiertos

152 requisitos distintos referenciados por las pantallas (IDs heredados del prototipo; el documento de requisitos original no venía en el zip).

`RF-ADM-001` · `RF-ADM-002` · `RF-ADM-003` · `RF-ADM-004` · `RF-ADM-005` · `RF-ADM-006` · `RF-ADM-007` · `RF-ADM-008` · `RF-ADM-009` · `RF-ADM-010` · `RF-ADM-011` · `RF-ADM-012` · `RF-ADM-013` · `RF-ADM-014` · `RF-ADS-002` · `RF-ADS-004` · `RF-ADS-005` · `RF-ADS-006` · `RF-ADS-007` · `RF-ADS-008` · `RF-ADS-009` · `RF-CAT-001` · `RF-CAT-011` · `RF-CAT-014` · `RF-CLI-010` · `RF-CLI-015` · `RF-CLI-020` · `RF-COM-001` · `RF-COM-002` · `RF-COM-003` · `RF-COM-004` · `RF-COM-005` · `RF-COM-006` · `RF-COM-007` · `RF-COM-008` · `RF-COM-009` · `RF-COM-010` · `RF-COM-011` · `RF-COM-012` · `RF-COM-013` · `RF-COM-014` · `RF-COM-015` · `RF-COM-016` · `RF-COM-017` · `RF-COM-018` · `RF-COM-019` · `RF-COMM-001` · `RF-COMM-002` · `RF-COMM-004` · `RF-COMM-005` · `RF-COMM-006` · `RF-COMM-007` · `RF-FIN-001` · `RF-FIN-002` · `RF-FIN-003` · `RF-FIN-004` · `RF-FIN-006` · `RF-FIN-007` · `RF-FIN-008` · `RF-FIN-009` · `RF-FIN-010` · `RF-FIN-012` · `RF-FIN-013` · `RF-FIN-014` · `RF-FIN-015` · `RF-FIN-016` · `RF-FIN-017` · `RF-FIN-018` · `RF-GRO-004` · `RF-GRO-005` · `RF-IAM-002` · `RF-IAM-003` · `RF-IAM-004` · `RF-INT-001` · `RF-INT-002` · `RF-INT-003` · `RF-INT-004` · `RF-INT-005` · `RF-INT-006` · `RF-INT-007` · `RF-INT-008` · `RF-INT-009` · `RF-INT-010` · `RF-LOG-001` · `RF-LOG-002` · `RF-LOG-004` · `RF-LOG-005` · `RF-LOG-007` · `RF-LOG-008` · `RF-LOG-009` · `RF-LOG-012` · `RF-LOG-015` · `RF-LOG-017` · `RF-LOG-021` · `RF-LOG-022` · `RF-LOG-024` · `RF-LOG-025` · `RF-LOG-026` · `RF-MER-001` · `RF-MER-006` · `RF-MER-008` · `RF-MKT-001` · `RF-MKT-002` · `RF-MKT-003` · `RF-MKT-005` · `RF-MKT-006` · `RF-MKT-008` · `RF-MKT-009` · `RF-MKT-010` · `RF-MKT-011` · `RF-MKT-012` · `RF-MKT-013` · `RF-MKT-014` · `RF-MKT-015` · `RF-MKT-016` · `RF-MKT-017` · `RF-MKT-018` · `RF-ORD-002` · `RF-ORD-003` · `RF-ORD-008` · `RF-ORD-010` · `RF-ORD-012` · `RF-ORD-013` · `RF-ORD-014` · `RF-ORD-017` · `RF-REP-001` · `RF-REP-002` · `RF-REP-003` · `RF-REP-004` · `RF-REP-005` · `RF-REP-006` · `RF-REP-007` · `RF-UI-001` · `RF-UI-002` · `RF-UI-003` · `RF-UI-004` · `RF-UI-005` · `RF-UI-006` · `RF-UI-007` · `RF-UI-008` · `RF-WEB-012` · `RF-WEB-013` · `RNF-002` · `RNF-003` · `RNF-004` · `RNF-005` · `RNF-010` · `RNF-011` · `RNF-012` · `RNF-018` · `RNF-019` · `RNF-020`
