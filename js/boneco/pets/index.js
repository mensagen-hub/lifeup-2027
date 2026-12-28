// Pets grátis: PETS[id]() devolve o pet, cada um no próprio arquivo.
export const PETS = Object.fromEntries(['caramelo', 'gatinho', 'capivara', 'ovni', 'tpendencias', 'tpreguica', 'pet-tijolo', 'pet-susto', 'pet-pitanga', 'pet-upa100'].map(id => [id, () => import(`./${id}.js`).then(m => m.default)]));
export default PETS;
