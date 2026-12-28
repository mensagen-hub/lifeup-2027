// Dragon Master: letreiro talhado a cinzel e capa.
import { Tela, cor, mistura, bayer, lim } from '../../mundo/tela.js';
const W = 150, H = 44, { floor, round, min, max, sin, cos, hypot, PI } = Math;
// letra em caixa de 22 x 20: topo reto, pernas que afinam, lascas nas quinas. Primeiro contorno cheio, os outros são furos.
const LETRA = {
  D: [[0, 0, 14, 0, 18, 1.6, 22, 6, 21.4, 12, 16, 18.4, 11, 20, 4.4, 19.4, 5, 16, 3.4, 5.4, 0, 4], [9, 5, 12.6, 5, 15, 7.4, 14.8, 11.4, 11.6, 14.8, 9.6, 14.8]],
  R: [[0, 0, 15, 0, 20, 1.6, 21.6, 6, 19.4, 10, 16, 11.8, 22.6, 20, 18.6, 19.4, 10, 12.6, 8.4, 20, 5.8, 20, 3.4, 5.4, 0, 4], [8.8, 4.8, 13, 4.8, 14.8, 6.6, 13.2, 8.6, 9.3, 8.8]],
  A: [[4, 0, 17.4, 0, 18.4, 3.4, 22.6, 20, 18.8, 20, 15.6, 15.4, 7, 15.4, 3.6, 20, 0, 20, 5.6, 4.4, 4.4, 3.4], [10.4, 5, 12.4, 5, 14, 11, 8.7, 11]],
  G: [[4, 0, 21.4, 0, 20.4, 5.8, 17.4, 4.8, 9, 5.2, 6.8, 8, 7.2, 12.6, 10, 15, 14.6, 14.6, 15, 12.6, 11.4, 12.2, 12, 8.4, 22, 8.4, 20.4, 16.4, 14.6, 20, 7, 19.4, 1.6, 14, .4, 5]],
  O: [[5, 0, 17.6, 0, 22, 5, 21, 14, 15, 20, 7.6, 20, 1.4, 14, .4, 5], [9, 5, 13.6, 5, 15.6, 7.6, 14.8, 12.4, 12.4, 15, 10, 15, 7.4, 12.4, 6.6, 7.6]],
  N: [[0, 0, 8, 0, 15, 9.4, 14.6, 4.6, 12.4, 3.6, 12.4, 0, 22.4, 0, 20.4, 4.6, 19, 20, 16.2, 20, 8, 9.8, 7.4, 20, 4.8, 20, 3.2, 5, 0, 4]],
  M: [[0, 0, 7.4, 0, 11.6, 7, 15.6, 0, 23, 0, 23, 3.6, 20.8, 4.6, 21.4, 20, 18, 20, 16.4, 9.6, 11.6, 16.6, 6.8, 9.6, 5.6, 20, 2.6, 20, 2.8, 4.6, 0, 3.6]],
  T: [[0, 0, 22.4, 0, 21.4, 6.6, 18, 5, 14.6, 5.2, 12.8, 20, 9.6, 20, 7.8, 5.2, 4, 5, .8, 6.6]],
  E: [[0, 0, 20.4, 0, 19.4, 5.8, 16, 4.6, 9, 4.8, 9.2, 7.8, 16.4, 7.4, 15.4, 12, 9.4, 11.8, 9.6, 15.2, 15.6, 15, 20.6, 13.4, 19, 20, 5, 19.6, 3.4, 5, 0, 4]],
};
const LINHAS = [['DRAGON', 5, 3.4], ['MASTER', 4, 24]], PASSO = 23.7, ALT = .9, LUZ = [-.55, -.83], K = '#3d1650', COR = [['#fff8e6', '#ffe2b0', '#ffc07c', '#ee7f58', '#b8455c'], ['#fff3dc', '#ffd59c', '#ffa468', '#dc6350', '#983458']];
// sopé da letra: distância e normal da quina mais perto dão a faceta do cinzel
function talha(T, R, X, Y, i) {
  const S = []; for (const r of R) for (let a = 0; a < r.length; a += 2) { const b = (a + 2) % r.length; S.push([r[a], r[a + 1] * ALT, r[b], r[b + 1] * ALT]); }
  for (let y = 0; y < 20; y++) for (let x = 0; x < 24; x++) {
    const px = x + .5, py = y + .5; let den = 0, d = 99, nx = 0, ny = 0; for (const [a, b, c, e] of S) { if ((b > py) !== (e > py) && px < (c - a) * (py - b) / (e - b) + a) den ^= 1; const u = lim(((px - a) * (c - a) + (py - b) * (e - b)) / ((c - a) ** 2 + (e - b) ** 2), 0, 1), dx = a + (c - a) * u - px, dy = b + (e - b) * u - py, q = hypot(dx, dy); if (q < d - .01) { d = q; nx = dx; ny = dy; } }
    if (!den) continue; const f = (nx * LUZ[0] + ny * LUZ[1]) / (d || 1), P = COR[y > 9 ? 1 : 0]; let n = d > 2.7 ? 1.6 : f > .5 ? .4 : f > 0 ? 1.4 : f > -.55 ? 2.7 : 3.5; n += y / 20 * .7 + (bayer(x, y) - .5) * .5; T.px(X + x, Y + y, P[lim(round(n), 0, 4)]);
  }
  // risco do cinzel e lasca solta
  const a = 5 + (i * 5) % 9, b = 6 + (i * 7) % 7; for (let q = 0; q < 3; q++) if (T.le(X + a + q, Y + b + q)) T.px(X + a + q, Y + b + q, COR[1][3]);
}
let base, cobra; const CORPO = ['#1c5a66', '#2e8f8a', '#4fb79a', '#8fe8bc'];
function dragoa(T, X, Y) { // o S: barriga clara por dentro, crina por fora, rabo com tufo
  const P = [[17, 4.6], [12.6, 1.6], [6.4, 1.8], [3.6, 5.2], [6.4, 8.8], [12.6, 9.6], [18, 11.4], [19, 14.6], [15.6, 17], [9, 17], [4, 16.4], [.4, 14.6]], N = 60, C = []; for (let i = 0; i <= N; i++) { const u = i / N * (P.length - 1), k = min(P.length - 2, floor(u)), f = u - k, g = [P[max(0, k - 1)], P[k], P[k + 1], P[min(P.length - 1, k + 2)]], cr = j => .5 * (2 * g[1][j] + (g[2][j] - g[0][j]) * f + (2 * g[0][j] - 5 * g[1][j] + 4 * g[2][j] - g[3][j]) * f * f + (3 * g[1][j] - g[0][j] - 3 * g[2][j] + g[3][j]) * f ** 3); C.push([cr(0), cr(1), i < 42 ? 2.6 : 2.6 - (i - 42) / 18 * 1.7]); }
  for (const i of [9, 13, 17, 21, 36, 40, 44]) { const [x, y] = C[i], [a, b] = C[i + 1], l = hypot(a - x, b - y) || 1, s = i < 27 ? -1 : 1, nx = (b - y) / l * s, ny = -(a - x) / l * s; for (let q = 0; q < 3; q++) T.disco(X + x + nx * (2.2 + q * .9), Y + y + ny * (2.2 + q * .9), 1.5 - q * .4, 1.5 - q * .4, q > 1 ? '#ffd98a' : '#ff7a5c'); }
  for (let i = N; i >= 0; i--) { const [x, y, r] = C[i]; T.disco(X + x, Y + y, r, r, (a, b) => { const dx = (a + .5 - X - x) / r, dy = (b + .5 - Y - y) / r, v = -dx * .5 - dy * .8; return v < -.45 ? CORPO[1] : v < .2 ? ((a + b * 2) % 4 ? CORPO[2] : CORPO[1]) : v < .62 ? CORPO[2] : CORPO[3]; }); if (i % 5 === 0 && i > 8) T.disco(X + x, Y + y + r * .55, r * .5, .8, '#fce6c8'); }
  T.mapa(X - 3, Y + 10, ['.R..', 'RO..', 'ROY.', '.ROR', '..RO'], { R: '#ff7a5c', O: '#ffa468', Y: '#ffd98a' });
}
const CARA = ['....W...W.', '..W.W..WW.', '..WWR.RW..', '.RRMMMMM..', 'RRMMMMMMM.', 'RMMKMMKMMC', '.MMMMMMCCC', 'ORMCCCCCNC', '..JCCCRRC.', '...JCCCC..'], CP = { W: '#fff0d8', R: '#ff7a5c', M: '#6fd4ac', J: '#2e8f8a', C: '#fff0dc', N: '#7a3a5c', K: '#2a1240', O: '#ffa468' };
function monta() {
  const t = new Tela(W, H); for (const [s, x, y] of LINHAS) [...s].forEach((l, i) => { if (l !== 'S') talha(t, LETRA[l], round(x + i * PASSO + (y > 9 && i > 2 ? 2 : 0)), round(y), i + y); });
  const q = new Tela(W, H), sx = round(4 + 2 * PASSO), sy = 24; dragoa(q, sx, sy); q.mapa(sx + 14, sy - 3, CARA, CP); cobra = [sx + 14, sy - 3];
  // contorno e sombra de talho embaixo
  const f = new Tela(W, H), m = t.mascara(), n = q.mascara(), poe = (M, c) => { for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (M[y * W + x]) for (const [a, b] of [[-1, 0], [1, 0], [0, -1], [0, 1], [1, 1], [-1, 1], [0, 2], [-1, -1], [1, -1]]) f.px(x + a, y + b, c); }; poe(m, K); f.cola(t); poe(n, K); f.cola(q); return base = f;
}
const PETALA = [['LM.', 'MMK', '.K.'], ['.LM', 'LMK', 'MK.'], ['.L.', 'LMM', '.MK']], PP = { L: '#ffe4ea', M: '#f9a8c6', K: '#c8558a' };
export function logo(T, x, y, t = 0) {
  x = round(x); y = round(y); T.cola(base || monta(), x, y);
  // brilho que corre na talha
  const g = (t % 5) * 90 - 40; for (let j = 0; j < H; j++) for (let i = max(0, floor(g - j * .5)); i < min(W, g - j * .5 + 5); i++) { const c = base.le(i, j); if (c && c !== cor(K)) T.px(x + i, y + j, mistura(c, '#fff8d8', .6)); }
  if (t % 4.2 > 4) for (const i of [3, 6]) T.px(x + cobra[0] + i, y + cobra[1] + 5, '#2e8f8a').px(x + cobra[0] + i, y + cobra[1] + 6, '#2a1240'); // pisca
  if (t % 7 > 5.6) for (let i = 0; i < 4; i++) { const v = (t * 1.6 + i / 4) % 1; T.disco(x + cobra[0] + 11 + v * 9, y + cobra[1] + 7 - v * 3, 1 + v * 1.6, 1 + v * 1.6, v < .4 ? '#ffd98a' : v < .75 ? '#ff8a5c' : '#f28bb0'); }
  // pétalas caem no topo reto, pousam, escorregam e largam
  for (let i = 0; i < 4; i++) { const c = 6.5, u = (t + i * 1.7) % c, v = floor((t + i * 1.7) / c), X0 = 12 + ((i * 41 + v * 29) % 104);let X, Y, q; if (u < 1.6) { X = X0 - 10 + u * 6 + sin(u * 5) * 3; Y = -12 + u * 7.6; q = floor(u * 5); } else if (u < 4.4) { const s = (u - 1.6) / 2.8; X = X0 + s * s * 14; Y = .4; q = 1; } else { const s = u - 4.4; X = X0 + 14 + s * 8 + sin(s * 6) * 2; Y = .4 + s * s * 13; q = floor(s * 6); } if (Y < 46) T.mapa(round(x + X), round(y + Y), PETALA[q % 3], PP); }
}
export default { id: 'dragon-master', logo, tamanhoLogo: [W, H], capa: async (w = 195, h = 260) => (await import('./capa.js')).default(w, h, logo) };
