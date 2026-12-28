// Gym Beast: letreiro prensado, com furo de anilha. A palavra assenta uma vez a cada tanto, como peso no chão.
import { Tela, cor, cresce, desloca } from '../../mundo/tela.js';
const W = 112, H = 46, K = '#3b1746', { round } = Math;
// letra de caixa de fósforo: 14 x 19, canto cortado, traço de 5. Desenhada por retângulos
const L = { // [x, y, w, h] cheio; o segundo grupo recorta
  G: [[[0, 0, 15, 19]], [[5, 5, 10, 2], [5, 7, 4, 7]]], Y: [[[0, 0, 5, 10], [10, 0, 5, 10], [2, 7, 11, 5], [5, 10, 5, 9]], []], M: [[[0, 0, 19, 19]], [[7, 0, 5, 3], [5, 9, 2, 10], [12, 9, 2, 10], [7, 13, 5, 6]]],
  B: [[[0, 0, 15, 19]], [[13, 8, 2, 2]]], E: [[[0, 0, 13, 19]], [[5, 5, 8, 2], [5, 11, 8, 3]]], A: [[[0, 0, 15, 19]], [[5, 15, 5, 4]]], S: [[[0, 0, 14, 19]], [[5, 5, 9, 2], [0, 12, 9, 2]]], T: [[[0, 0, 15, 6], [5, 0, 5, 19]], []] };
const FURO = { B: [[7.5, 5.4], [7.5, 13.4]], A: [[7.5, 8.4]] }, CANTO = 'GBASM';
let pronto;
function desenho() {
  if (pronto) return pronto; const t = new Tela(W, H), n = W * H, m = new Uint8Array(n), furo = []; const palavra = (s, x, y) => { for (const l of s) { const [c, v] = L[l], w = Math.max(...c.map(r => r[0] + r[2])); for (const [g, k] of [[c, 1], [v, 0]]) for (const [a, b, q, h] of g) for (let j = 0; j < h; j++) for (let i = 0; i < q; i++) m[(y + b + j) * W + x + a + i] = k; if (CANTO.includes(l)) for (const [a, b] of [[0, 0], [1, 0], [0, 1], [w - 1, 0], [w - 2, 0], [w - 1, 1], [0, 18], [1, 18], [0, 17], [w - 1, 18], [w - 2, 18], [w - 1, 17]]) m[(y + b) * W + x + a] = 0; for (const [a, b] of FURO[l] || []) furo.push([x + a, y + b]); x += w + 2; } };
  palavra('GYM', 28, 2); palavra('BEAST', 17, 23); for (const [x, y] of furo) for (let j = -3; j < 4; j++) for (let i = -3; i < 4; i++) if ((i - .5) ** 2 + (j - .1) ** 2 < 5.4) m[(round(y) + j) * W + Math.floor(x) + i] = 0;
  const pinta = (q, f) => { for (let i = 0; i < n; i++) if (q[i]) t.p[i] = cor(typeof f === 'function' ? f(i % W, (i / W) | 0) : f); }, a = desloca(m, W, 1, 1), b = desloca(m, W, 2, 2);
  pinta(cresce(b, W, 1), K); pinta(cresce(m, W, 1), K); pinta(b, '#8f2438'); pinta(a, '#bc412f'); pinta(cresce(m, W, 1), K); pinta(m, (x, y) => { const k = y < 22 ? y - 2 : y - 23; return k < 9 ? '#ffc23d' : k === 9 ? ((x & 1) ? '#ffc23d' : '#ff9f3a') : '#ff9f3a'; });
  for (let i = W; i < n; i++) if (m[i] && !m[i - W]) t.p[i] = cor('#fff0b8'); return pronto = t;
}
function logo(T, x, y, t = 0) { const k = t % 7, d = k < .12 ? -2 : k < .2 ? 0 : k < .3 ? -1 : 0; T.cola(desenho(), round(x), round(y) + 2 + (t < .3 ? d : 0)); }
export default { id: 'gym-beast', tamanhoLogo: [W, H + 2], logo, capa: async (w, h, op) => (await import('./capa.js')).default(w, h, op) };
