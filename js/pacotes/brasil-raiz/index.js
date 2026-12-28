// Brasil Raiz: letreiro de lanchonete e capa. O resto do pacote só carrega quando alguém pede.
import { Tela, cor, mistura } from '../../mundo/tela.js';
const { sin, cos, max, min, PI, round, floor } = Math;
// letras em traços de pincel, numa caixa de 1 por 1. ~ antes do traço troca o pincel fino
const LETRA = {
  B: [.98, [[.2, 0], [.16, .5], [.2, 1]], [[.14, .05], [.62, -.02], [.92, .2], [.66, .44], [.24, .48]], [[.55, .46], [1.02, .56], [1, .88], [.6, 1.01], [.16, .97]]],
  R: [1, [[.2, 0], [.16, .5], [.2, 1]], [[.14, .05], [.62, -.02], [.94, .22], [.66, .48], [.24, .52]], [[.5, .5], [.74, .78], [1.06, 1]]],
  A: [1.02, [[0, 1], [.24, .52], [.46, .02]], [[.46, 0], [.72, .5], [.98, 1]], [[.24, .67], [.76, .65]]],
  S: [.88, [[.94, .2], [.62, -.02], [.14, .12], [.22, .42], [.76, .56], [.96, .82], [.5, 1.03], [.02, .84]]],
  I: [.42, [[.24, 0], [.2, .5], [.24, 1]]], L: [.84, [[.2, 0], [.16, .5], [.2, .97], [.62, .98], [.98, .88]]] };
const RAIZ = [[[7, 2], [7, 9], [4, 17]], [[1, 5], [8, -.5], [18, 1], [17, 7], [8, 9]], [[10, 9], [14, 14], [20, 17], [26, 14]], [[38, 8.4], [31, 7], [26.6, 12], [30, 17], [36, 14], [39, 8]], [[39.4, 7], [38, 13], [41, 17], [46, 13]], [[48.6, 7], [47, 13], [50, 17], [54, 14]], [[55, 8.4], [61, 7.4], [66, 8]], [[66, 8], [60, 12.4], [54.6, 16.8]], [[54.6, 16.8], [62, 16.4], [70, 17], [79, 9]]];
const linha = (p, n = 60) => { const r = []; for (let i = 0; i <= n; i++) { const k = i / n * (p.length - 1), j = min(p.length - 2, floor(k)), t = k - j, a = p[max(0, j - 1)], b = p[j], c = p[j + 1], d = p[min(p.length - 1, j + 2)], f = q => .5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t * t + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t ** 3); r.push([f(0), f(1)]); } return r; };
const W = 146, H = 44; let pronto;
const carimba = (m, x, y, rx, ry) => { for (let j = floor(y - ry); j <= y + ry; j++) for (let i = floor(x - rx); i <= x + rx; i++) if (((i + .5 - x) / rx) ** 2 + ((j + .5 - y) / ry) ** 2 <= 1 && i >= 0 && j >= 0 && i < W && j < H) m[j * W + i] = 1; };
const cresce = (m, l) => { const r = m.slice(); for (let i = 0; i < m.length; i++) if (m[i]) for (const [a, b] of l) { const x = i % W + a, y = (i / W | 0) + b; if (x >= 0 && y >= 0 && x < W && y < H) r[y * W + x] = 1; } return r; };
const AO = [[1, 0], [-1, 0], [0, 1], [0, -1]];
function placa() {
  const t = new Tela(W, H), A = new Uint8Array(W * H), B = A.slice(), K = '#3c1b4e', put = (m, f) => { for (let i = 0; i < m.length; i++) if (m[i]) { const c = typeof f === 'function' ? f(i % W, i / W | 0) : f; if (c) t.p[i] = cor(c); } };
  let x = 6; [...'BRASIL'].forEach((l, n) => { const [w, ...s] = LETRA[l], L = w * 20, y = 4 + sin((n + .5) / 6 * PI) * -1.6, a = 22; for (const p of s) for (const [u, v] of linha(p)) carimba(A, x + u * 18.4 + (1 - v) * 2.4, y + v * a, 3.1, 2.1); x += L + 4.2; });
  for (const p of RAIZ) for (const [u, v] of linha(p)) carimba(B, 62 + u, 23.6 + v, 2, 1.35); carimba(B, 112, 26, 1.9, 1.6);
  // pincelada que sublinha: nasce gorda, falha no fim
  const U = new Uint8Array(W * H); for (let i = 0; i < 54; i++) { const k = i / 54, y = 37.5 - sin(k * PI) * 2.6 + k * 1.4, r = 2.6 * (1 - k * .55); for (let j = -r; j <= r; j++) if (k < .68 || (i * 7 + round(j) * 5) % 6 > (k - .68) * 14) { const q = round(y + j) * W + 6 + i; if (q >= 0 && q < U.length) U[q] = 1; } }
  put(cresce(U, AO), K); put(U, (a, b) => (a + b * 2) % 9 < 2 ? '#ff9a78' : '#ff5b52');
  // sombra em bloco, contorno, letra em dois tons com brilho de tinta esmalte
  let S = cresce(A, AO); const bl = []; for (let k = 1; k < 5; k++) for (const [a, b] of [[0, 0], ...AO]) bl.push([k + a, k + b]); put(cresce(A, bl), K); put(cresce(A, [[1, 1], [2, 2], [3, 3]]), (a, b) => (a + b) & 1 ? '#0f7a73' : '#158f86'); put(S, K);
  put(A, (a, b) => b < 13 ? (b < 8 ? '#ffe98a' : '#ffd83e') : b === 13 || b === 14 ? '#fff6d0' : b < 20 ? '#ffb52e' : '#ff8f3a'); for (let i = W; i < A.length - W; i++) if (A[i] && !A[i - W] && A[i + W] || A[i] && !A[i - 1] && (i / W | 0) < 14) t.p[i] = cor('#fff8dc');
  put(cresce(B, [...AO, [1, 1], [-1, 1], [1, -1], [-1, -1], [2, 0], [2, 1], [2, 2], [1, 2], [0, 2], [3, 2], [3, 3], [2, 3]]), K); put(B, (a, b) => b < 32 ? '#fff8e8' : b < 37 ? '#ffe2c4' : '#ffb99a'); return t;
}
// mosquinha: chega, pousa no pingo do i, esfrega as mãos e vai embora
const mosca = (T, x, y, t) => { const k = t % 9, P = [112, 23]; if (k > 6.4) return; let X = P[0], Y = P[1], v = 0; if (k < 1.6) { const q = 1 - k / 1.6; X += q * 34 * cos(q * 6) + q * 14; Y -= q * 18 - sin(q * 11) * 5 * q; v = 1; } else if (k > 5) { const q = (k - 5) / 1.4; X -= q * q * 90 - sin(q * 9) * 5; Y -= q * 22 + sin(q * 12) * 4; v = 1; } X = round(x + X); Y = round(y + Y); if (Y < y) return; const as = v && floor(t * 22) & 1; T.ret(X - 2, Y - 1, 5, 4, '#fff8e8').ret(X - 1, Y, 3, 2, '#3c1b4e').px(X + 1, Y, '#ff5b52'); if (as) T.px(X - 2, Y - 2, '#c4e4ff').px(X + 2, Y - 2, '#c4e4ff').px(X - 1, Y - 1, '#c4e4ff').px(X + 1, Y - 1, '#c4e4ff'); else T.ret(X - 2, Y - 1, 2, 1, '#c4e4ff').ret(X + 1, Y - 1, 2, 1, '#c4e4ff'); if (!v) T.px(X + 2 + (floor(t * 9) & 1), Y + 2, '#3c1b4e').px(X - 1, Y + 2, '#3c1b4e'); };
function logo(T, x, y, t = 0) {
  pronto ??= placa(); x = round(x); y = round(y); T.cola(pronto, x, y); // um brilho de esmalte passa de vez em quando
  const g = (t % 5.5) * 130 - 30; if (g < 190) for (let j = 2; j < 30; j++) for (let i = 0; i < 6; i++) { const X = round(g - j * .7 + i), v = X >= 0 && X < W ? pronto.p[j * W + X] : 0; if (v && (v & 255) > 240 && (v >> 8 & 255) > 130) T.px(x + X, y + j, mistura(v, '#ffffff', i > 1 && i < 4 ? .9 : .5)); }
  mosca(T, x, y, t);
}
export default { id: 'brasil-raiz', tamanhoLogo: [W, H], logo, capa: async (w = 160, h = 220, op) => (await import('./capa.js')).default(w, h, op) };
