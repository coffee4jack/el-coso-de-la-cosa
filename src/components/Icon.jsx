import { P } from './icons';

/** Ícono de trazo. `size` en px (opcional: hereda el font-size del padre). */
export default function Icon({ n, size, className = '', style }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={`inline-block h-[1em] w-[1em] flex-none fill-none stroke-current stroke-[1.7] [stroke-linecap:round] [stroke-linejoin:round] ${className}`}
      style={size ? { fontSize: size, ...style } : style}
    >
      <path d={P[n] || P.info} />
    </svg>
  );
}
