// Cenários e pets por id. O contrato do cenário está em docs/DIRECAO.md; o do pet, em docs/BONECO.md.
import { ITEM } from '../arte/catalogo.js';
import { carregaCenario, temCenario } from '../cenario/index.js';
const pets = new Map();
/** Promessa do cenário liso. Aceita o próprio objeto no lugar do id. Id desconhecido ou sem rede: só céu e chão. */
export const pegaCena = id => id?.fundo ? Promise.resolve(id) : carregaCenario(temCenario(id) ? id : 'simples', { reserva: 'simples' });

/** Pet: { id, nome, estagios, pinta(imagem, x, y, { anim, t, estagio, luz, giro }) }. null se não existir. */
export function pegaPet(id) {
  let p = pets.get(id); if (p) return p; const c = ITEM[id]; if (!c) return Promise.resolve(null);
  p = (c.pacote ? import(`../pacotes/${c.pacote}/pet.js`).then(m => m.pets?.[id] || m.default) : import(`../boneco/pets/${id}.js`).then(m => m.default)).catch(e => { console.warn('pet', id, e.message); pets.delete(id); return null; }); pets.set(id, p); return p;
}
