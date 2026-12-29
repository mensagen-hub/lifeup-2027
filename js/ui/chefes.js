
import { coisa } from './palco.js';
import { gente, palco } from './pano.js';
import { h } from './base.js';

 
export const FICHA = {
  boleto: ['Boleto', 'O Boleto Supremo caiu.', 'Pago'], segunda: ['Segunda', 'O Imperador da Segunda caiu.', 'Já foi'], carrinho: ['Carrinho', 'O Carrinho caiu.', 'Pago'], pendencias: ['Fantasma', 'O Fantasma sumiu.', 'Feito'], edredom: ['Edredom', 'Lorde Edredom caiu.', 'Dobrado'], cincominutos: ['Doutor', 'O Doutor deu alta.', 'De pé'],
  soneca: ['Soneca', 'O Monstrinho dormiu.', 'De pé'], preguica: ['Dragão', 'O Dragão descarregou.', 'Caiu'], louca: ['Kraken', 'O Kraken foi pelo ralo.', 'Lavado'], procrastinacao: ['Amanhã', 'O Monstro se organizou.', 'Feito'], scroll: ['Scroll', 'O Scroll acabou.', 'Fim'], delivery: ['Delivery', 'O Rei do Delivery caiu.', 'Jantado'],
};
 
export const figuraChefe = (id = 'carrinho', alt = '', caiu = false) => { const e = coisa(`chefe-${id}${caiu ? '-caiu' : ''}`, { alt }); e.classList.add('ch-figura'); return e; };
 
const COLA = { boleto: [54, 27], carrinho: [82, 45], cincominutos: [66, 74], delivery: [74, 25], edredom: [36, 86], louca: [24, 84], pendencias: [40, 91], preguica: [68, 76], procrastinacao: [85, 60], scroll: [72, 47], segunda: [76, 84], soneca: [50, 84] };
 
export function derrotado(id) {
  const quem = gente({ so: 'pessoa', gesto: 'festa' }), [x, y] = COLA[id] || [50, 80];
  return { el: palco({ classe: '.do-chefe', quem, coisa: h('span.fs-caido', figuraChefe(id, '', true), h('b.fs-carimbo', { 'aria-hidden': 'true', style: `left:${x}%;top:${y}%` }, FICHA[id]?.[2] || 'Caiu')) }), fim: quem.fim };
}
