// Compila el prototipo en un solo archivo HTML portátil (estilos, scripts y fotos embebidos).
// Uso: node build.js   →   ../Delivra - Prototipo.html
const fs = require('fs');
const path = require('path');
const here = __dirname;
const read = f => fs.readFileSync(path.join(here, f), 'utf8');

const FILES = {burger: 'hero-4', chicken: 'before-after-studio-burger', wings: 'hero-2', wrap: 'hero-6', sushi: 'hero-1', pizza: 'hero-3', tacos: 'hero-5', ramen: 'hero-7',
  combo: 'use-case-delivery-apps-food-photo', pastries: 'use-case-cafe-bakery-pastries', cocktail: 'noir-diagonal', dessert: 'studio-cover'};
const IMG = Object.fromEntries(Object.entries(FILES).map(([k, f]) => [k, 'data:image/jpeg;base64,' + fs.readFileSync(path.join(here, 'img', f + '.jpg')).toString('base64')]));
const scripts = ['core.js', 'cliente.js', 'repartidor.js', 'desk.js', 'comercio.js', 'comercio2.js', 'backoffice.js', 'backoffice2.js'].map(read).join('\n');

const html = `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Delivra · Prototipo interactivo</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=PT+Sans:wght@400;700&display=swap" rel="stylesheet">
<style>
${read('styles.css')}
</style>
</head>
<body>
<div class="shell" id="shell">
  <aside class="side">
    <div class="side-head" data-go="inicio" style="cursor:pointer"><span style="font-weight:700;font-size:26px;letter-spacing:-.5px;display:inline-flex;align-items:flex-start;gap:4px">delivra<span style="width:9px;height:9px;border-radius:50%;background:var(--accent);margin-top:4px"></span></span></div>
    <div class="side-sub">Prototipo interactivo · todas las pantallas</div>
    <nav class="side-nav" id="nav"></nav>
    <div class="side-foot">← → avanzar · F pantalla completa · Esc cerrar</div>
  </aside>
  <main class="main">
    <header class="top">
      <div style="min-width:0"><div class="crumb" id="crumb"></div><div class="ttl" id="ttl"></div><div class="desc" id="desc"></div></div>
      <div class="top-act"><button class="ctl" id="prev" title="Anterior"></button><span class="count" id="count"></span><button class="ctl" id="next" title="Siguiente"></button><button class="ctl" id="fs" title="Pantalla completa"></button></div>
    </header>
    <section class="stage" id="stage"></section>
  </main>
</div>
<script>
const IMG = ${JSON.stringify(IMG)};
${scripts}
boot();
</script>
</body>
</html>`;
const out = path.join(here, '..', 'Delivra - Prototipo.html');
fs.writeFileSync(out, html);
console.log('ok', Math.round(html.length / 1024) + ' KB', '→', out);
