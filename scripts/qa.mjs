// Auditoría estática de calidad (complementa lint + vitest). Genera qa-report/qa-report.md y sale con código 1 si algo falla.
// Uso: npm run build && node scripts/qa.mjs   (en Docker: docker compose --profile qa run --rm qa)
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join, extname } from 'node:path';
import { spawnSync } from 'node:child_process';
import { parseScreens } from './lib/screens.mjs';
import { render } from './gen-docs.mjs';

const read = (f) => readFileSync(f, 'utf8');
const walk = (d, acc = []) => { for (const n of readdirSync(d)) { const p = join(d, n); statSync(p).isDirectory() ? walk(p, acc) : acc.push(p); } return acc; };
const kb = (b) => +(b / 1024).toFixed(1);
const screens = parseScreens();
const srcFiles = walk('src').filter((f) => ['.js', '.jsx'].includes(extname(f)));
const srcText = srcFiles.map((f) => [f, read(f)]);
const pkg = JSON.parse(read('package.json'));

const checks = [];
const check = (area, name, fn) => checks.push({ area, name, fn });

/* ── Estructura ── */
check('Estructura', 'registro con 37 pantallas y archivos existentes', () => {
  if (screens.length !== 37) throw new Error(`hay ${screens.length}`);
  const missing = screens.filter((s) => !existsSync('src/' + s.page)).map((s) => s.page);
  if (missing.length) throw new Error('faltan: ' + missing.join(', '));
  return `${screens.length} pantallas`;
});
check('Estructura', 'ningún archivo de src/pages está huérfano (sin entrada en screens.js)', () => {
  const used = new Set(screens.map((s) => 'src/' + s.page));
  const orphan = walk('src/pages').filter((f) => f.endsWith('.jsx') && !used.has(f) && !/NotFound|OrderDrawer/.test(f));
  if (orphan.length) throw new Error(orphan.join(', '));
  return 'sin huérfanos';
});
check('Estructura', 'carpetas y archivos de contenedor presentes', () => {
  const need = ['Dockerfile', 'docker-compose.yml', '.dockerignore', '.env.example', 'docker/nginx.conf.template', 'docker/security-headers.conf', 'package-lock.json', 'README.md', 'contexto.md'];
  const miss = need.filter((f) => !existsSync(f)); if (miss.length) throw new Error('faltan: ' + miss.join(', ')); return `${need.length} archivos`;
});

/* ── Docker ── */
check('Docker', 'Dockerfile define las etapas base, dev, qa, build y prod', () => {
  const d = read('Dockerfile');
  const miss = ['base', 'dev', 'qa', 'build', 'prod'].filter((s) => !new RegExp(`AS ${s}\\b`).test(d)); if (miss.length) throw new Error('faltan etapas: ' + miss);
  if (!/HEALTHCHECK/.test(d)) throw new Error('sin HEALTHCHECK'); if (!/nginx-unprivileged/.test(d)) throw new Error('prod no usa nginx sin privilegios'); return 'etapas + healthcheck + sin root';
});
check('Docker', 'compose define app, dev (perfil) y qa (perfil) y endurece el contenedor de producción', () => {
  const c = read('docker-compose.yml');
  for (const s of ['app:', 'dev:', 'qa:']) if (!c.includes('\n  ' + s)) throw new Error('falta servicio ' + s);
  if (!/no-new-privileges/.test(c) || !/cap_drop/.test(c)) throw new Error('sin endurecimiento'); return 'servicios y endurecimiento ok';
});
check('Docker', '.dockerignore excluye node_modules, .env y .git; .gitignore excluye .env', () => {
  const d = read('.dockerignore'), g = read('.gitignore');
  for (const x of ['node_modules', '.env', '.git']) if (!d.includes(x)) throw new Error('.dockerignore sin ' + x);
  if (!g.includes('.env')) throw new Error('.gitignore sin .env'); return 'ok';
});
check('Docker', 'package-lock.json existe y las dependencias están fijadas sin ^ ni ~', () => {
  const bad = Object.entries({ ...pkg.dependencies, ...pkg.devDependencies }).filter(([, v]) => /^[\^~]/.test(v)).map(([k]) => k);
  if (bad.length) throw new Error('sin fijar: ' + bad.join(', ')); return `${Object.keys({ ...pkg.dependencies, ...pkg.devDependencies }).length} dependencias exactas`;
});

/* ── Seguridad ── */
check('Seguridad', 'nginx envía los headers de seguridad obligatorios', () => {
  const h = read('docker/security-headers.conf');
  const need = ['X-Content-Type-Options', 'X-Frame-Options', 'Referrer-Policy', 'Permissions-Policy', 'Content-Security-Policy', 'Cross-Origin-Opener-Policy', "frame-ancestors 'none'", "object-src 'none'", "script-src 'self'"];
  const miss = need.filter((x) => !h.includes(x)); if (miss.length) throw new Error('faltan: ' + miss.join(', ')); return `${need.length} directivas`;
});
check('Seguridad', 'la CSP no permite scripts inline ni eval ni orígenes comodín', () => {
  const csp = read('docker/security-headers.conf').match(/Content-Security-Policy "([^"]+)"/)[1];
  const script = csp.match(/script-src ([^;]+)/)[1];
  if (/unsafe-inline|unsafe-eval|\*/.test(script) || /(^|\s)\*(\s|;|$)/.test(csp)) throw new Error('CSP débil: ' + script); return `script-src ${script}`;
});
check('Seguridad', 'cada bloque location con add_header incluye los headers de seguridad', () => {
  const t = read('docker/nginx.conf.template');
  const blocks = [...t.matchAll(/location [^{]+\{([^}]*(?:\{[^}]*\}[^}]*)*)\}/g)].map((m) => m[1]).filter((b) => /add_header/.test(b));
  const bad = blocks.filter((b) => !b.includes('security-headers.conf')); if (bad.length) throw new Error(`${bad.length} bloque(s) sin include`); return `${blocks.length} bloques revisados`;
});
check('Seguridad', 'nginx: en cada location los `set` van antes de `rewrite … break` (si no, la variable queda vacía)', () => {
  const t = read('docker/nginx.conf.template');
  const bad = [...t.matchAll(/location [^{]+\{([\s\S]*?)\n {2}\}/g)].map((m) => m[1]).filter((b) => {
    const r = b.search(/rewrite [^\n]+ break;/); const lastSet = b.lastIndexOf('\n    set ');
    return r >= 0 && lastSet > r;
  });
  if (bad.length) throw new Error(`${bad.length} bloque(s) con set después de rewrite…break`); return 'orden correcto';
});
check('Seguridad', 'el navegador nunca envía Authorization ni claves (solo el proxy)', () => {
  const api = read('src/lib/imageApi.js');
  if (/['"]Authorization['"]/i.test(api.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, ''))) throw new Error('imageApi.js establece Authorization');
  const t = read('docker/nginx.conf.template'); if (!/proxy_set_header Authorization/.test(t)) throw new Error('el proxy no agrega Authorization');
  return 'Authorization solo en el proxy';
});
check('Seguridad', 'sin patrones peligrosos en src (eval, innerHTML, document.write, http://)', () => {
  const bad = [];
  for (const [f, t] of srcText) {
    const code = t.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
    if (/\beval\(|new Function\(|dangerouslySetInnerHTML|\.innerHTML\s*=|document\.write\(/.test(code)) bad.push(f + ': API insegura');
    if (/['"`]http:\/\/(?!localhost)/.test(code)) bad.push(f + ': URL http sin TLS');
    if (/console\.log\(/.test(code)) bad.push(f + ': console.log');
  }
  if (bad.length) throw new Error(bad.join('; ')); return `${srcFiles.length} archivos limpios`;
});
check('Seguridad', 'sin secretos en el código ni en dist', () => {
  const rx = /(Client-ID\s+[A-Za-z0-9_-]{20,}|sk-[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16}|-----BEGIN [A-Z ]*PRIVATE KEY-----)/;
  const files = [...srcFiles, ...(existsSync('dist') ? walk('dist').filter((f) => /\.(js|css|html)$/.test(f)) : []), 'docker-compose.yml', '.env.example'];
  const hit = files.filter((f) => rx.test(read(f))); if (hit.length) throw new Error(hit.join(', '));
  const env = read('.env.example').split('\n').filter((l) => /KEY=./.test(l)); if (env.length) throw new Error('.env.example trae una clave');
  return `${files.length} archivos revisados`;
});
check('Seguridad', 'npm audit (dependencias de producción, nivel alto)', () => {
  const r = spawnSync('npm', ['audit', '--omit=dev', '--audit-level=high'], { encoding: 'utf8' });
  const out = (r.stdout || '') + (r.stderr || '');
  if (r.status === 0) return 'sin vulnerabilidades altas';
  if (/ENOTFOUND|EAI_AGAIN|ECONN|ETIMEDOUT|network|audit endpoint/i.test(out)) return { skip: 'sin red para consultar el registro' };
  throw new Error(out.split('\n').slice(0, 6).join(' | '));
});

/* ── Rendimiento ── */
check('Rendimiento', 'dist/ existe (ejecuta npm run build antes)', () => { if (!existsSync('dist/index.html')) throw new Error('falta dist/index.html'); return 'dist/index.html'; });
check('Rendimiento', 'presupuesto de bundle: principal ≤ 250 KB, cada chunk de pantalla ≤ 40 KB, CSS ≤ 60 KB', () => {
  const files = walk('dist/assets'); const js = files.filter((f) => f.endsWith('.js')); const css = files.filter((f) => f.endsWith('.css'));
  const main = js.find((f) => /index-/.test(f)); const big = js.filter((f) => f !== main && statSync(f).size > 40 * 1024);
  if (statSync(main).size > 250 * 1024) throw new Error(`principal ${kb(statSync(main).size)} KB`);
  if (big.length) throw new Error('chunks grandes: ' + big.map((f) => `${f} ${kb(statSync(f).size)} KB`));
  const cssKb = css.reduce((a, f) => a + statSync(f).size, 0); if (cssKb > 60 * 1024) throw new Error(`CSS ${kb(cssKb)} KB`);
  return `principal ${kb(statSync(main).size)} KB · ${js.length} chunks · CSS ${kb(cssKb)} KB`;
});
check('Rendimiento', 'carga diferida: al menos 37 chunks de pantalla', () => {
  const n = walk('dist/assets').filter((f) => f.endsWith('.js')).length; if (n < 37) throw new Error(`solo ${n} chunks`); return `${n} chunks`;
});
check('Rendimiento', 'fotos locales ≤ 80 KB c/u y ≤ 900 KB en total', () => {
  const imgs = walk('public/img'); const big = imgs.filter((f) => statSync(f).size > 80 * 1024);
  const total = imgs.reduce((a, f) => a + statSync(f).size, 0);
  if (big.length) throw new Error('pesadas: ' + big.join(', ')); if (total > 900 * 1024) throw new Error(`total ${kb(total)} KB`); return `${imgs.length} fotos · ${kb(total)} KB`;
});
check('Rendimiento', 'index.html carga fuentes con preconnect y solo orígenes permitidos por la CSP', () => {
  const h = read('index.html'); if (!/rel="preconnect"/.test(h)) throw new Error('sin preconnect');
  const origins = [...h.matchAll(/https:\/\/([a-z.]+)/g)].map((m) => m[1]); const ok = ['fonts.googleapis.com', 'fonts.gstatic.com'];
  const bad = origins.filter((o) => !ok.includes(o)); if (bad.length) throw new Error('orígenes no permitidos: ' + bad); return 'ok';
});

/* ── Accesibilidad / Contenido ── */
check('Accesibilidad', 'index.html declara idioma es, viewport y título', () => { const h = read('index.html'); if (!/lang="es"/.test(h) || !/name="viewport"/.test(h) || !/<title>.+<\/title>/.test(h)) throw new Error('faltan metadatos'); return 'lang, viewport, title'; });
check('Accesibilidad', 'respeta prefers-reduced-motion en conteos animados', () => { if (!/prefers-reduced-motion/.test(read('src/lib/hooks.js'))) throw new Error('hooks.js no lo consulta'); return 'useCountUp lo consulta'; });
check('Accesibilidad', 'ninguna <img> sin atributo alt en src', () => {
  const bad = srcText.filter(([, t]) => /<img(?![^>]*\balt=)[^>]*>/.test(t)).map(([f]) => f); if (bad.length) throw new Error(bad.join(', ')); return 'todas con alt';
});

/* ── Documentación ── */
check('Documentación', 'existen README.md, contexto.md y docs/*.md', () => {
  const need = ['README.md', 'contexto.md', 'docs/ARQUITECTURA.md', 'docs/DISENO.md', 'docs/DOCKER.md', 'docs/API-HEADERS.md', 'docs/PANTALLAS.md', 'docs/QA.md'];
  const miss = need.filter((f) => !existsSync(f)); if (miss.length) throw new Error('faltan: ' + miss); return `${need.length} documentos`;
});
check('Documentación', 'docs/PANTALLAS.md está al día con screens.js', () => { if (read('docs/PANTALLAS.md') !== render()) throw new Error('ejecuta npm run docs'); return 'al día'; });
check('Documentación', 'README y contexto.md mencionan todas las secciones del menú y los comandos Docker clave', () => {
  const t = read('README.md') + read('contexto.md');
  const groups = [...new Set(screens.map((s) => s.group).filter(Boolean))]; const miss = groups.filter((g) => !t.includes(g));
  const cmds = ['docker compose up --build -d', '--profile dev', '--profile qa'].filter((c) => !t.includes(c));
  if (miss.length || cmds.length) throw new Error([...miss, ...cmds].join(', ')); return `${groups.length} secciones + 3 comandos`;
});
check('Documentación', 'API-HEADERS.md documenta cada header que usa el código y el proxy', () => {
  const doc = read('docs/API-HEADERS.md').toLowerCase();
  const used = new Set();
  for (const f of ['src/lib/imageApi.js', 'docker/nginx.conf.template', 'docker/security-headers.conf']) {
    for (const m of read(f).matchAll(/(?:proxy_set_header|add_header)\s+([A-Za-z-]+)/g)) used.add(m[1]);
  }
  ['Accept', 'Accept-Version', 'Authorization'].forEach((h) => used.add(h)); ['X-Ratelimit-Remaining', 'X-Ratelimit-Limit', 'X-Cache-Status'].forEach((h) => used.add(h));
  const miss = [...used].filter((h) => !doc.includes(h.toLowerCase())); if (miss.length) throw new Error('sin documentar: ' + miss.join(', ')); return `${used.size} headers documentados`;
});
check('Documentación', 'docs/ sin enlaces relativos rotos', () => {
  const bad = [];
  for (const f of ['README.md', 'contexto.md', ...walk('docs').filter((x) => x.endsWith('.md'))]) {
    for (const m of read(f).matchAll(/\]\((?!https?:|#|mailto:)([^)#\s]+)/g)) {
      const base = f.includes('/') ? f.slice(0, f.lastIndexOf('/') + 1) : ''; if (!existsSync(join(base, m[1]))) bad.push(`${f} → ${m[1]}`);
    }
  }
  if (bad.length) throw new Error(bad.join('; ')); return 'enlaces válidos';
});

/* ── Ejecución ── */
const rows = []; let failed = 0;
for (const c of checks) {
  let status = 'PASS', detail = '';
  try { const r = c.fn(); if (r && r.skip) { status = 'SKIP'; detail = r.skip; } else detail = r === true ? '' : String(r); }
  catch (e) { status = 'FAIL'; detail = e.message; failed++; }
  rows.push({ ...c, status, detail }); console.log(`${status === 'PASS' ? '✓' : status === 'SKIP' ? '–' : '✗'} [${c.area}] ${c.name}${detail ? '  → ' + detail : ''}`);
}
mkdirSync('qa-report', { recursive: true });
const pass = rows.filter((r) => r.status === 'PASS').length, skip = rows.filter((r) => r.status === 'SKIP').length;
writeFileSync('qa-report/qa-report.md', [
  '# Informe de auditoría estática', '', `Generado: ${new Date().toISOString()}`, '',
  `**Resultado: ${failed ? 'FALLÓ' : 'APROBADO'}** — ${pass} aprobadas, ${failed} fallidas, ${skip} omitidas de ${rows.length}.`, '',
  '| Estado | Área | Verificación | Detalle |', '|---|---|---|---|',
  ...rows.map((r) => `| ${r.status} | ${r.area} | ${r.name} | ${r.detail.replace(/\|/g, '\\|')} |`), '',
].join('\n'));
console.log(`\n${failed ? '✗ QA FALLÓ' : '✓ QA APROBADO'}: ${pass}/${rows.length} (${skip} omitidas) · informe en qa-report/qa-report.md`);
process.exit(failed ? 1 : 0);
