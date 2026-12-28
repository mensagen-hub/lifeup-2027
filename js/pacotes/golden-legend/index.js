// Golden Legend: letreiro de placa de joalheria e capa. Leve: a capa busca o resto só quando alguém pede.
import { Tela, poligono } from '../../mundo/tela.js';
import { escreve, largura } from '../../mundo/letra.js';
const { sin, abs, min, max, round, floor, PI } = Math, W = 146, H = 44, LY = 13, LH = 24;
const O = ['#4a1a36', '#74304a', '#a34f42', '#d2832b', '#f2b233', '#ffd964', '#fff8d0'], VINHO = '#2b1a38';

// letras de 24 de altura com serifa em triângulo. cada uma é uma soma de polígonos
const HA = (x, l = 6) => [[[x, 0], [x + l, 0], [x + l, LH], [x, LH]], [[x - 3, 0], [x + l + 3, 0], [x + l, 4], [x, 4]], [[x, LH - 4], [x + l, LH - 4], [x + l + 3, LH], [x - 3, LH]]], BASE = [[[3, LH - 4], [17, LH - 4], [18, LH - 10], [20, LH], [3, LH]]];
const LETRA = {
  L: [20, HA(3).concat(BASE)],
  E: [20, HA(3).concat(BASE, [[[3, 0], [19, 0], [17.5, 9], [16, 4], [3, 4]], [[8, 10], [13, 10], [15, 6.6], [15, 17], [13, 13.6], [8, 13.6]]])],
  N: [24, HA(3, 4).concat([[[0, 0], [8, 0], [21, LH], [15, LH]], [[17, 0], [21, 0], [21, LH], [17, LH]], [[14, 0], [24, 0], [21, 4], [17, 4]]])],
  D: [23, HA(3)],
  G: [23, [[[12, 12], [23, 12], [20.6, 15], [20.6, LH - 1], [14.6, LH - 1], [14.6, 15]], [[17, 1], [20.6, 0], [20.6, 9], [17, 5.6]]]],
};
let pronta = null;
function placa() {
  if (pronta) return pronta; const t = new Tela(W, H), M = new Uint8Array(W * H); let x = 3;
  for (const l of 'LEGEND') { const [w, ps] = LETRA[l]; for (const p of ps) { const m = poligono(t, p.map(([a, b]) => [a + x, b + LY])); for (let i = 0; i < m.length; i++) if (m[i]) M[i] = 1; }
    if (l === 'G' || l === 'D') for (let j = 0; j < LH; j++) for (let i = 0; i < w; i++) { const g = l === 'G', cx = g ? 11.5 : 8, rx = g ? 11.5 : 14, v = (j + .5 - LH / 2) / (LH / 2), d = ((i + .5 - cx) / rx) ** 2 + v * v, e = ((i + .5 - cx - (g ? .6 : 0)) / (rx - 6)) ** 2 + (v * (LH / 2) / (LH / 2 - 3.4)) ** 2; if (d <= 1 && e > 1 && !(g && i > 13 && j > 6 && j < 12) && !(!g && i < 8)) M[(j + LY) * W + x + i] = 1; } x += w + (l === 'N' ? 1 : 2) - (l === 'L' ? 1 : 0); }
  // a perna do G vira o rabo do dragão: desce, corre por baixo do nome e termina em folha
  const R = new Uint8Array(W * H), gx = 3 + 20 + 1 + 20 + 2 + 18; for (let i = 0; i <= 300; i++) { const k = i / 300, X = gx + k * 72 - sin(min(1, k * 3) * PI) * 3, Y = LY + LH - 4 + min(1, k * 7) * 6.5 + sin(k * 7.4) * 1.9, r = 3 * (1 - k * .7); for (let b = -4; b <= 4; b++) for (let a = -4; a <= 4; a++) if (a * a + b * b < r * r) { const p = round(Y + b) * W + round(X + a); if (p < R.length) R[p] = 1; } }
  for (const m of [poligono(t, [[gx + 69, 40], [gx + 74, 34], [gx + 81, 38], [gx + 74, 43]])]) for (let i = 0; i < m.length; i++) if (m[i]) R[i] = 2;
  const vivo = (m, i) => i >= 0 && i < m.length && m[i];
  // contorno e espessura
  const pinta = (m, tom, prof) => { for (let i = 0; i < m.length; i++) if (m[i]) for (let b = -1; b <= 1 + prof; b++) for (let a = -1; a <= 1; a++) { const p = i + b * W + a; if (p >= 0 && p < m.length && !m[p]) t.p[p] = b > 1 ? 0xff361a4a : 0xff381a2b; } for (let i = 0; i < m.length; i++) if (m[i]) t.px(i % W, i / W | 0, tom(i % W, i / W | 0, i)); };
  pinta(R, (a, b, i) => R[i] === 2 ? (vivo(R, i - W) ? '#c0406e' : '#ff8a7a') : !vivo(R, i - W) ? O[6] : !vivo(R, i + W) ? O[2] : (a + b) % 4 === 0 ? O[3] : O[4], 0);
  pinta(M, (a, b, i) => { const v = (b - LY + .5) / LH, e = !vivo(M, i - 1), d = !vivo(M, i + 1), c = !vivo(M, i - W), s = !vivo(M, i + W), hz = .5 + sin(a * .16) * .035; if (s) return O[2]; if (c || e && v < hz) return O[6]; if (d) return v < hz ? O[3] : O[2]; return v < .2 ? O[5] : v < hz - .12 ? O[4] : v < hz - .03 ? O[5] : v < hz + .04 ? O[0] : v < hz + .16 ? O[2] : v < hz + .32 ? O[3] : O[5]; }, 1);
  // GOLDEN miúdo e espaçado entre dois filetes
  const s = 'GOLDEN', lw = [...s].reduce((a, c) => a + largura(c, { forte: 1 }) + 6, -6), x0 = round((W - lw) / 2); let X = x0; for (const c of s) { for (const [a, b] of [[-1, 0], [1, 0], [0, -1], [0, 1], [1, 1], [0, 2]]) escreve(t, c, X + a, 2 + b, VINHO, { forte: 1 }); escreve(t, c, X, 2, O[5], { forte: 1 }); X += largura(c, { forte: 1 }) + 6; }
  for (let i = 0; i < W; i++) for (let j = 2; j < 9; j++) { const p = j * W + i; if (t.p[p] && t.le(i, j) === t.p[p] && (t.p[p] & 255) > 200) t.px(i, j, j < 4 ? O[6] : j < 6 ? O[5] : O[3]); }
  for (const [a, b] of [[8, x0 - 6], [x0 + lw + 5, W - 9]]) { t.ret(a, 4, b - a, 3, VINHO).ret(a, 5, b - a, 1, O[4]); const q = a < 20 ? b : a; t.disco(q, 5.5, 2.6, 2.6, VINHO).disco(q, 5.5, 1.6, 1.6, '#9fe8dc'); }
  t.M = M; return pronta = t;
}
export default {
  id: 'golden-legend', tamanhoLogo: [W, H],
  // o brilho cruza da esquerda para a direita a cada 5 s
  logo(T, x, y, t = 0) { const g = placa(); x = round(x); y = round(y); T.cola(g, x, y); const k = t % 5 / .9, b = k * (W + 40) - 20; if (k < 1) for (let j = LY; j < LY + LH; j++) for (let i = max(0, floor(b - 12)); i < min(W, b + 14); i++) { const d = i + (j - LY) * .5 - b; if (g.M[j * W + i] && (d > 0 && d < 5 || d > 7 && d < 9)) T.px(x + i, y + j, d < 5 ? '#ffffff' : O[6]); } if (k > .7 && k < 1.5) { const s = sin((k - .7) / .8 * PI) * 3; for (let i = -3; i <= 3; i++) if (abs(i) <= s) T.px(x + W - 14 + i, y + LY + 2, '#ffffff').px(x + W - 14, y + LY + 2 + i, '#ffffff'); } },
  capa: async (w, h) => (await import('./capa.js')).default(w, h),
};
