/** Fotos de apoyo (public/img). Si la clave no existe, el componente Thumb muestra un emoji. */
const KEYS = ['burger', 'chicken', 'wings', 'wrap', 'sushi', 'pizza', 'tacos', 'ramen', 'combo', 'pastries', 'cocktail', 'dessert'];
const ALIAS = { baleada: 'burger', pollo: 'chicken', tajada: 'wings', horchata: 'cocktail', cafe: 'dessert', pan: 'pastries' };
export const pic = (k) => {
  const key = ALIAS[k] || k;
  return KEYS.includes(key) ? `/img/${key}.jpg` : null;
};
