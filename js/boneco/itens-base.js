// Pedaços usados pelos itens de sempre.
import { filho, rot } from './motor.js';
import { cil, rotm } from './objetos.js';
export const LADOS = [['E', -1], ['D', 1]];
/** Junta vários monta em um. */
export const junto = (...f) => c => f.forEach(g => g(c));
/** Osso pendurado na mão, sempre em pé, com o ponto de pegada na origem. */
export const pende = (c, k = 'D', d = [0, 0, 0], giro = 0) => { const p = c.pega(k).p, R = rotm(c.raiz.R, rot(0, giro, (c.bal[0] || 0) * .03)), b = { R, p }; return filho(b, [d[0], d[1], d[2]]); };
/** Moeda virada para o z do osso. */
export const disco = (c, b, r, e, mat, g, pinta) => c.torno(filho(b, [0, 0, 0], rot(Math.PI / 2, 0, 0)), [[0, r, r], [e - .4, r, r], [e, r - .5, r - .5], [e + .1, .1, .1]], { mat, g, lados: 18, pinta });
/** Rolo no eixo y do osso. */
export const rolo = (c, b, y0, y1, r, mat, g, lados = 12, pinta) => c.torno(b, cil(y0, y1, r, Math.min(.6, r * .4)), { mat, g, lados, pinta });
/** Cano, corda ou correia de grossura igual. */
export const tubinho = (c, b, pts, r, mat, g, pinta) => c.tubo(b, pts, [[0, .1], [.01, r], [.25, r], [.5, r], [.75, r], [.99, r], [1, .1]], { mat, g, lados: 7, pinta });
/** Correia atravessada no peito, para o que vai nas costas. */
export const correia = (c, mat, r = 1.7, pinta) => { const m = c.med, t = c.tronco, f = c.folgaRoupa || 0, p = [[.62 * m.om, 24.6, -3], [.58 * m.om, 24.8, 3], ...[[.5, 18.6], [.12, 13.4], [-.34, 8.4], [-.8, 3]].map(([k, y]) => { const e = c.em(y); return [k * e[0], y, (e[1] + 3 + f) * Math.sqrt(1 - Math.abs(k) ** 2.5 * .7) + e[2]]; }), [-c.em(0)[0] - 2, 0, 2], [-c.em(0)[0] + 2, 0, -8]]; c.tubo(t, p, [0, .2, .4, .6, .8, 1].map(v => [v, r, .9]), { mat, g: 'correia', lados: 6, ref: [0, 1, 0], pinta }); };
/** Desenho em letras no pinta(u, v) de uma capa, para ler de costas: centro v0, largura e altura em fração da peça. */
export const carimbo = (s, u, v, v0, larg, alto, cores, c, tipo) => { const H = s.length, W = s[0].length, x = Math.floor((.5 - u / larg) * W), y = Math.floor(((v - v0) / alto + .5) * H), l = x >= 0 && x < W && s[y]?.[x], k = l && cores[l]; return k ? c.mat(k, tipo) : undefined; };
