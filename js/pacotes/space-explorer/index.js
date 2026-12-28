// Space Explorer: letreiro e capa (a capa busca o resto só quando alguém pede). SPACE em chapa de nave, EXPLORER em etiqueta torta. Só o A se mexe: a cada 7 s decola, dá a volta e encaixa.
import { Tela, cor, poligono, cresce, desloca, lim } from '../../mundo/tela.js';
const W = 150, H = 44, { floor, round, sin, cos, PI, hypot } = Math, K = '#231A5E', suave = k => k * k * (3 - 2 * k);
// letras em caixa de 25 x 20, quina chanfrada e traço de 6. Primeiro o contorno, depois os furos
const L = {
  S: [[4, 0, 25, 0, 25, 6, 7, 6, 7, 7.4, 21, 7.4, 25, 11, 25, 16, 21, 20, 0, 20, 0, 14, 18, 14, 18, 12.6, 4, 12.6, 0, 9, 0, 4]],
  P: [[0, 0, 21, 0, 25, 4, 25, 10, 21, 14, 7, 14, 7, 20, 0, 20], [7, 5.4, 18, 5.4, 18, 8.8, 7, 8.8]],
  C: [[4, 0, 25, 0, 25, 6, 7, 6, 7, 14, 25, 14, 25, 20, 4, 20, 0, 16, 0, 4]],
  E: [[0, 0, 25, 0, 25, 5.4, 7, 5.4, 7, 7.4, 21, 7.4, 21, 12.6, 7, 12.6, 7, 14.6, 25, 14.6, 25, 20, 0, 20]],
};
const X = { S: 3, P: 31, A: 57, C: 90, E: 118 }, Y0 = 3;
const G = { E: ['######', '##....', '##....', '#####.', '##....', '##....', '######'], X: ['##..##', '##..##', '.####.', '..##..', '.####.', '##..##', '##..##'], P: ['#####.', '##..##', '##..##', '#####.', '##....', '##....', '##....'], L: ['##....', '##....', '##....', '##....', '##....', '##....', '######'], O: ['.####.', '##..##', '##..##', '##..##', '##..##', '##..##', '.####.'], R: ['#####.', '##..##', '##..##', '#####.', '####..', '##.##.', '##..##'] };
const DEG = [0, 0, 1, 1, 2, 3, 3, 4]; let base, nave;
function monta() {
  const h = H + 6, t = new Tela(W, h), n = W * h, m = new Uint8Array(n), poe = (p, v, dx) => { const P = []; for (let i = 0; i < p.length; i += 2) P.push([p[i] + dx, p[i + 1] + Y0]); const q = poligono(t, P); for (let i = 0; i < n; i++) if (q[i]) m[i] = v; };
  for (const l of 'SPCE') L[l].forEach((p, i) => poe(p, i ? 0 : 1, X[l]));
  const tinta = (q, f) => { for (let i = 0; i < n; i++) if (q[i]) t.p[i] = cor(typeof f === 'string' ? f : f(i % W, floor(i / W))); }, l1 = desloca(m, W, 1, 1), l2 = desloca(m, W, 2, 2);
  tinta(cresce(m, W, 1), K); tinta(cresce(l2, W, 1), K); tinta(l2, '#4a3f9c'); tinta(l1, '#5A4FA8'); tinta(cresce(m, W, 1), K);
  tinta(m, (x, y) => { const v = y - Y0; return v < 10 ? '#ffffff' : v < 11 ? '#c9c2ea' : v < 15 ? '#E9E4F6' : '#cfc6ec'; }); for (let i = 0; i < n; i++) if (m[i] && m[i + W] && !m[i + 2 * W]) t.p[i + W] = cor('#a79bdc');
  // faixa de segurança e rebites
  for (const [a, b] of [[X.S, 0], [X.P, 0], [X.C, 0], [X.E, 0]]) for (let y = 0; y < 20; y++) for (let x = 0; x < 3; x++) { const i = (y + Y0) * W + a + x + 2; if (y > 15 && m[i] && m[i - 1]) t.p[i] = cor('#FF9A5C'); } for (const [a, y] of [[X.S + 22, 2], [X.S + 2, 5], [X.P + 2, 2], [X.P + 22, 7], [X.C + 22, 2], [X.C + 3, 10], [X.E + 2, 2], [X.E + 22, 2]]) t.px(a, y + Y0, '#9c90d6');
  // etiqueta torta, colada com pressa
  const e = new Tela(82, 13); e.ret(0, 0, 82, 13, K).ret(1, 1, 80, 11, '#FF9A5C').ret(1, 11, 80, 1, '#d8683c').ret(1, 1, 80, 1, '#ffc48f'); [...'EXPLORER'].forEach((c, i) => e.mapa(6 + i * 9, 3, G[c], { '#': K })); e.px(81, 0, 0).px(0, 12, 0).px(81, 12, 0).px(0, 0, 0);
  for (let x = 0; x < 82; x++) for (let y = 0; y < 13; y++) { const c = e.p[y * 82 + x], v = Y0 + 27 + y - round(DEG[floor((x - 5) / 9)] ?? (x < 5 ? 0 : 4)); if (c) t.px(x + 38, v, c); }
  return base = t;
}
// foguete em forma de A: casco menta, vigia rosa e dois pés laranja
const N = 34; function montaNave() {
  const t = new Tela(N, 22), n = N * 22, q = (p, c) => { const m = poligono(t, p); for (let i = 0; i < n; i++) if (m[i]) t.p[i] = cor(typeof c === 'string' ? c : c(i % N, floor(i / N))); return m; }, F = [[14, 1], [20, 1], [31, 21], [21.6, 21], [20, 17], [14, 17], [12.4, 21], [3, 21]], m = poligono(t, F);
  q(F, (x, y) => { const a = 14 - (y - 1) * .55, b = 20 + (y - 1) * .55; return y > 15 ? (y > 18 ? '#d8683c' : '#FF9A5C') : y > 14 ? K : x < a + 1.8 ? '#e2fff4' : x > b - 3.4 ? '#3fae9c' : '#7CF0C8'; }); const b = new Tela(N, 22), g = cresce(m, N, 1); for (let i = 0; i < n; i++) if (g[i]) b.p[i] = m[i] ? t.p[i] : cor(K); b.disco(17, 10, 3.6, 3.6, K).disco(17, 10, 2.5, 2.5, '#ff8ac8').px(16, 8, '#ffe0f2').px(15, 9, '#ffe0f2'); return b;
}
// a volta inteira do A: sobe, faz um laço por cima do letreiro e desce no encaixe
const voo = k => { const a = suave(k) * PI * 2; return [sin(a) * 44, -(1 - cos(a)) * 15, sin(a) * .5]; };
function logo(T, x, y, t = 0) {
  x = round(x); y = round(y); T.cola(base || monta(), x, y); nave ||= montaNave(); const r = t % 7, k = lim((r - 5) / 2, 0, 1), [dx, dy, g] = k > 0 && k < 1 ? voo(k) : [0, 0, 0], X0 = x + X.A - 1 + dx, Y1 = y + Y0 - 1 + dy;
  if (!g) { T.cola(nave, X0, Y1 + (r < .3 && t > 7 ? 1 : 0)); return; }
  const c = cos(g), s = sin(g); for (let j = -5; j < 28; j++) for (let i = -2; i < 36; i++) { const a = i - 16.5, b = j - 10.5, q = nave.le(floor(a * c + b * s + 17), floor(-a * s + b * c + 11)); if (q) T.px(round(X0) + i, round(Y1) + j, q); }
}
export default { id: 'space-explorer', logo, tamanhoLogo: [W, H], capa: async (w, h, op) => (await import('./capa.js')).default(w, h, op) };
