/** Mapa ilustrado (sin proveedor externo). Sustituible por Leaflet/Google Maps cuando haya API key. */
const ROUTE_D = 'M110 600 C 120 470, 230 470, 250 330 S 300 200, 290 170';
const STREETS = ['M-20 120 C 120 100, 260 150, 420 110', 'M-20 300 C 140 280, 260 330, 420 290', 'M-20 470 C 120 500, 300 440, 420 480', 'M-20 640 C 160 610, 260 680, 420 640', 'M80 -20 C 100 200, 60 500, 110 900', 'M240 -20 C 220 260, 280 520, 250 900', 'M340 -20 C 360 200, 320 600, 360 900'];
const BLOCKS = [[14, 140, 70, 120], [124, 150, 100, 120], [270, 140, 60, 130], [14, 320, 70, 130], [124, 330, 100, 120], [270, 320, 60, 140], [124, 500, 100, 120], [14, 500, 70, 120], [270, 500, 60, 120], [124, 680, 110, 140], [14, 680, 80, 60]];

export default function MapSVG({ route = false, pins = [], dense = false, zones = false, linkLine, className = 'h-full w-full' }) {
  return (
    <svg viewBox="0 0 400 860" preserveAspectRatio="xMidYMid slice" className={className} role="img" aria-label="Mapa de la ciudad">
      <rect width="400" height="860" fill="#EDEAE3" />
      {BLOCKS.map(([x, y, w, h], i) => <rect key={i} x={x} y={y} width={w} height={h} rx="10" fill="#E4E0D6" />)}
      <rect x="130" y="160" width="80" height="60" rx="14" fill="#D7EBDD" /><rect x="275" y="520" width="50" height="60" rx="14" fill="#D7EBDD" />
      <path d="M-20 760 C 100 720, 200 800, 420 740" stroke="#CFE3F0" strokeWidth="26" fill="none" />
      {STREETS.map((d) => <path key={d} d={d} stroke="#fff" strokeWidth={dense ? 9 : 12} fill="none" strokeLinecap="round" />)}
      {zones && (<>
        <path d="M30 90 L 220 70 L 250 300 L 60 330 Z" fill="rgba(59,183,126,.14)" stroke="#3BB77E" strokeWidth="2.5" strokeDasharray="6 5" />
        <path d="M230 300 L 390 280 L 385 560 L 210 520 Z" fill="rgba(59,130,246,.12)" stroke="#3B82F6" strokeWidth="2.5" strokeDasharray="6 5" />
        <path d="M40 520 L 200 540 L 230 780 L 30 760 Z" fill="rgba(226,154,45,.12)" stroke="#E29A2D" strokeWidth="2.5" strokeDasharray="6 5" />
      </>)}
      {route && <path d={ROUTE_D} stroke="#3BB77E" strokeWidth="6" fill="none" strokeLinecap="round" />}
      {linkLine && <path d={linkLine} stroke="#010F1C" strokeWidth="3" strokeDasharray="6 6" fill="none" />}
      {pins.map(([x, y, c, t], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <path d="M0 0c-10-12-16-20-16-28a16 16 0 1 1 32 0c0 8-6 16-16 28z" fill={c} stroke="#fff" strokeWidth="3" />
          <circle cy="-28" r={t ? 11 : 6} fill="#fff" />
          {t && <text y="-24" textAnchor="middle" fontSize="11" fontWeight="700" fill={c}>{t}</text>}
        </g>
      ))}
    </svg>
  );
}
