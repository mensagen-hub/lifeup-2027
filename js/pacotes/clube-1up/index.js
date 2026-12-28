// Clube 1UP: letreiro. A única coisa que se mexe é a seta do U, bem devagar.
import { Tela, cor, poligono, cresce, desloca } from '../../mundo/tela.js';
import { escreve } from '../../mundo/letra.js';
const W = 115, H = 44, { sin, cos, PI, round, floor, max } = Math, K = '#3a1a5c', Y0 = 42, INC = .2;
const inc = p => p.map(([x, y]) => [x + (Y0 - y) * INC, y]), arco = (cx, cy, rx, ry, a, b, n = 14) => Array.from({ length: n + 1 }, (_, i) => { const g = (a + (b - a) * i / n) * PI; return [cx + cos(g) * rx, cy + sin(g) * ry]; });
// 1, U sem ponta, P (com o miolo), e a seta que sobe
const UM = [[3, 20], [11, 13], [19, 13], [19, 42], [10, 42], [10, 23], [3, 27]], U = [[24, 17], [33, 17], [33, 29], ...arco(39, 29, 6, 5, 1, 0, 8), [45, 14], [54, 14], [54, 29], ...arco(39, 29, 15, 13, 0, 1)], PE = [[67, 13], [81, 13], ...arco(81, 23, 13, 10, -.5, .5), [76, 33], [76, 42], [67, 42]], MIOLO = [[76, 19.4], [80, 19.4], ...arco(80, 23, 5, 3.6, -.5, .5), [76, 26.6]], SETA = s => [[49.5, 4 - s], [63, 15 - s], [54, 15 - s], [54, 20], [45, 20], [45, 15 - s], [36, 15 - s]];
const guarda = {};
function desenho(s) {
  if (guarda[s]) return guarda[s]; const t = new Tela(W, H + 4), n = W * (H + 4), m = new Uint8Array(n), poe = (p, v = 1) => { const q = poligono(t, inc(p)); for (let i = 0; i < n; i++) if (q[i]) m[i] = v; }; for (const p of [UM, U, PE]) poe(p); poe(MIOLO, 0); poe(SETA(s)); poe([[45, 14], [54, 14], [54, 29], [45, 29]]);
  const pinta = (q, f) => { for (let i = 0; i < n; i++) if (q[i]) t.p[i] = cor(typeof f === 'function' ? f(i % W, floor(i / W)) : f); }, lado = desloca(m, W, 1, 1), l2 = desloca(m, W, 2, 2), l3 = desloca(m, W, 3, 3);
  pinta(cresce(m, W, 2), K); pinta(cresce(l3, W, 1), K); pinta(cresce(l2, W, 1), K); pinta(l3, '#0f5c66'); pinta(l2, '#17777d'); pinta(lado, '#1b8f96'); pinta(cresce(m, W, 1), K);
  pinta(m, (x, y) => y < 11 ? '#ffe98f' : y < 27 ? '#ffcf4a' : y < 29 ? ((x + y) & 1 ? '#ffcf4a' : '#ffb443') : '#ffb443'); for (let i = W; i < n; i++) if (m[i] && !m[i - W]) t.p[i] = cor('#fff8dc'); // filete de cima
  // plaquinha CLUBE
  t.ret(1, 0, 40, 11, K).ret(0, 1, 42, 9, K).ret(1, 1, 40, 9, '#e3f7f2').ret(1, 1, 40, 1, '#ffffff'); escreve(t, 'CLUBE', 4, 2, '#17777d', { forte: 1 }); return guarda[s] = t;
}
function logo(T, x, y, t = 0) { T.cola(desenho(max(0, round(sin(t * 1.4) * 1.4 - .2))), round(x), round(y) + 1); }
export default { id: 'clube-1up', tamanhoLogo: [W, H + 2], logo, capa: async (w, h, op) => (await import('./capa.js')).default(w, h, op) };
