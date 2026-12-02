// Genera docs/PANTALLAS.md desde src/screens.js. Con --check solo verifica que esté al día (lo usa el QA).
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { parseScreens } from './lib/screens.mjs';

const screens = parseScreens();
const groups = [...new Set(screens.map((s) => s.group ?? 'General'))];

export function render() {
  const out = [
    '# Inventario de pantallas',
    '',
    '> **Archivo generado** por `npm run docs` desde `src/screens.js`. No lo edites a mano: cambia el registro y vuelve a generarlo (el QA falla si está desactualizado).',
    '',
    `El backoffice tiene **${screens.length} pantallas** en ${groups.length} secciones del menú.`,
    '',
  ];
  for (const g of groups) {
    out.push(`## ${g}`, '', '| Pantalla | Ruta | Archivo | Requisitos que cubre |', '|---|---|---|---|');
    for (const s of screens.filter((x) => (x.group ?? 'General') === g)) {
      out.push(`| ${s.title}${s.badge ? ` (insignia ${s.badge})` : ''} | \`/${s.path}\` | \`src/${s.page}\` | ${s.reqs.map((r) => `\`${r}\``).join(' ')} |`);
    }
    out.push('');
  }
  const all = [...new Set(screens.flatMap((s) => s.reqs))].sort();
  out.push('## Requisitos cubiertos', '', `${all.length} requisitos distintos referenciados por las pantallas (IDs heredados del prototipo; el documento de requisitos original no venía en el zip).`, '', all.map((r) => `\`${r}\``).join(' · '), '');
  return out.join('\n');
}

if (process.argv[1].endsWith('gen-docs.mjs')) {
  const text = render();
  if (process.argv.includes('--check')) {
    const cur = existsSync('docs/PANTALLAS.md') ? readFileSync('docs/PANTALLAS.md', 'utf8') : '';
    if (cur !== text) { console.error('✗ docs/PANTALLAS.md está desactualizado: ejecuta `npm run docs`'); process.exit(1); }
    console.log('✓ docs/PANTALLAS.md está al día');
  } else { writeFileSync('docs/PANTALLAS.md', text); console.log(`✓ docs/PANTALLAS.md (${screens.length} pantallas)`); }
}
