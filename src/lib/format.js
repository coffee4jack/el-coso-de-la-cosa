/** Formato de moneda hondureña: L 1,234.00 */
export const L = (n) =>
  'L ' + Number(n).toLocaleString('es-HN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/** Número con separadores de miles */
export const N = (n, dec = 0) =>
  Number(n).toLocaleString('es-HN', { minimumFractionDigits: dec, maximumFractionDigits: dec });

export const initials = (name) =>
  name.split(' ').map((x) => x[0]).slice(0, 2).join('');

/** Importe con signo para libros contables: "- L 30.00" */
export const signed = (n) => (n < 0 ? '- ' : '') + L(Math.abs(n));
