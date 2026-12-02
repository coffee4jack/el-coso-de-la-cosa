// Lee el registro src/screens.js sin ejecutar React (análisis de texto): fuente única para docs y QA.
import { readFileSync } from 'node:fs';

const RE = /s\('([^']+)',\s*'([^']+)',\s*'([^']+)',\s*'([^']+)',\s*(null|'[^']+'),\s*\(\)\s*=>\s*import\('\.\/([^']+)'\),\s*\[([^\]]*)\](?:,\s*(\d+))?\)/g;

export function parseScreens(file = 'src/screens.js') {
  const src = readFileSync(file, 'utf8');
  return [...src.matchAll(RE)].map(([, id, path, title, icon, group, page, reqs, badge]) => ({
    id, path, title, icon, group: group === 'null' ? null : group.slice(1, -1), page,
    reqs: reqs.split(',').map((r) => r.trim().replace(/'/g, '')).filter(Boolean), badge: badge ? Number(badge) : null,
  }));
}
