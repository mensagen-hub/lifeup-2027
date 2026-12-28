// Street Kings 90: letreiro de grafite e capa. Leve: a capa busca o resto só quando alguém pede.
import { Tela } from '../../mundo/tela.js';
const { max, min, round, floor, hypot, sin, abs } = Math, W = 128, H = 44, TINTA = '#2e1760', CREME = '#fff1d6';
// traços de pincel chato num quadro de 10 x 14. O T e o K terminam em seta
const L = {
  S: [[[8.6, 2.6], [4.6, 1.8], [1.8, 4.4], [8, 8.6], [6, 12], [1.2, 11.4]]], T: [[[.6, 2.4], [9.8, 1.8]], [[5.2, 2.4], [4.8, 12.4]]], R: [[[2, 2], [2, 12.4]], [[2, 2.2], [7.6, 2.6], [7.8, 5.6], [3, 7.2]], [[4.4, 7.2], [8.8, 12.2]]],
  E: [[[8.6, 1.8], [2, 2.2], [2, 12], [8.8, 12]], [[2.4, 7], [7.4, 6.8]]], K: [[[2, 1.6], [2, 12.4]], [[8.6, 1.6], [3, 7.2]], [[4, 6.8], [9.2, 12.2]]], I: [[[3, 1.8], [3, 12.4]]], N: [[[2, 12.4], [2, 2], [8, 12], [8, 1.6]]], G: [[[8.6, 3], [4.8, 1.8], [1.8, 5], [2.2, 10.4], [5.4, 12.2], [8.6, 11.4], [8.6, 8.4]], [[9.4, 7.8], [6, 7.8]]],
};
// 9 e 0 de camisa de basquete: 12 x 22, cantos cortados
const NUM = (zero, x, y) => { const p = []; for (let j = 0; j < 22; j++) for (let i = 0; i < 12; i++) { const canto = min(i, 11 - i) + min(j, 21 - j) < 2, buraco = zero ? i > 3 && i < 8 && j > 3 && j < 18 : i > 3 && i < 8 && j > 3 && j < 8 || i < 8 && j > 11 && j < 18 && !(i < 4 && j > 14); if (!canto && !buraco) p.push([x + i, y + j]); } return p; };
let pronta;
function placa() {
  if (pronta) return pronta; const t = new Tela(W, H), M = new Uint8Array(W * H), C = new Int16Array(W * H); let n = 0;
  const traço = (p, x, y, e, g, tor) => { n++; const novo = []; for (let i = 0; i + 1 < p.length; i++) { const [a, b] = p[i], [c, d] = p[i + 1], q = max(1, round(hypot(c - a, d - b) * e * 2)); for (let s = 0; s <= q; s++) { const X = x + (a + (c - a) * s / q) * e, Y = y + (b + (d - b) * s / q) * e + (a - 5) * tor; for (let v = floor(Y - g); v <= Y + g; v++) for (let u = floor(X - g); u <= X + g; u++) if (abs((u + .5 - X) / g) ** 2.4 + abs((v + .5 - Y) / g / .9) ** 2.4 <= 1 && u >= 0 && v >= 0 && u < W && v < H) novo.push(v * W + u); } } for (const i of novo) { M[i] = 1; C[i] = n; } };
  const ponta = (pts) => { n++; for (const [x, y] of pts) { const i = y * W + x; M[i] = 1; C[i] = n; } };
  const palavra = (s, x, y, e, g, passo) => { [...s].forEach((l, i) => { for (const p of L[l]) traço(p, x, y + (i & 1 ? 1 : 0), e, g, i & 1 ? .16 : -.16); x += l === 'I' ? passo * .6 : passo; }); };
  palavra('STREET', 5, 4, 1.16, 2.5, 16); palavra('KINGS', 15, 22, 1.16, 2.5, 16.4);
  // seta para cima saindo do último T; seta para a esquerda saindo do K
  const sobe = []; for (let j = 0; j < 6; j++) for (let i = -j; i <= j; i++) sobe.push([102 + i, 1 + j]); for (let j = 6; j < 10; j++) for (let i = -1; i < 2; i++) sobe.push([102 + i, j]); ponta(sobe);
  const sai = []; for (let i = 0; i < 6; i++) for (let j = -i; j <= i; j++) sai.push([2 + i, 34 + j]); for (let i = 7; i < 18; i++) for (let j = -1; j < 2; j++) sai.push([i, 34 + j]); ponta(sai);
  const viz = (r, f) => { for (let i = 0; i < M.length; i++) if (M[i]) for (let b = -r; b <= r; b++) for (let a = -r; a <= r; a++) if (a * a + b * b <= r * r + 1) f(i % W + a, floor(i / W) + b); };
  viz(2, (a, b) => t.px(a, b, CREME)); viz(1, (a, b) => t.px(a, b, TINTA));
  for (let i = 0; i < M.length; i++) if (M[i]) { const x = i % W, y = floor(i / W), alto = y < 22 + (x & 1 && y < 23), v = ((y - (alto ? 4 : 22)) + (x + y & 1) * 2) / 18, risco = M[i - W] && C[i - W] !== C[i] || M[i - 1] && C[i - 1] !== C[i]; t.px(x, y, risco ? TINTA : !M[i - W] ? '#ffffff' : alto ? v < .34 ? '#ffe07a' : v < .7 ? '#ffcb3d' : '#ff9a4d' : v < .34 ? '#ffb8a0' : v < .7 ? '#ff8f7a' : '#e85a78'); }
  // 90 de camisa de basquete, com sombra de tecido
  const todos = [...NUM(0, 97, 17), ...NUM(1, 112, 18)]; for (const [r, c] of [[2, CREME], [1, TINTA]]) for (const [a, b] of todos) for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) if (i * i + j * j <= r * r + 1) t.px(a + i, b + j, c); for (const [a, b] of todos) t.px(a, b, (a + b) % 4 === 0 && b & 1 ? '#8fe0d0' : '#34b8a6');
  return pronta = t;
}
export default {
  id: 'street-kings-90', tamanhoLogo: [W, H],
  // a tinta escorre do G, devagar, e recolhe
  logo(T, x, y, t = 0) { x = round(x); y = round(y); T.cola(placa(), x, y); const k = t % 7 / 7, n = round(8 * (k < .5 ? sin(k * Math.PI) : k < .8 ? 1 : 1 - (k - .8) / .2)); for (let j = 0; j < n; j++) T.px(x + 67, y + 38 + min(5, j), TINTA).px(x + 68, y + 38 + min(5, j), j === n - 1 ? '#ffb8a0' : '#e85a78').px(x + 69, y + 38 + min(5, j), TINTA); },
  capa: async (w, h, op) => (await import('./capa.js')).default(w, h, op),
};
