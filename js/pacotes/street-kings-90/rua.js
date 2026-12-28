// O que roupas, cena, extras e pet do Street Kings 90 dividem: cores, forno 3D, letra de grafite e as artes do skate.
import { TIPOS } from '../../boneco/materiais.js';
import { rampa } from '../../boneco/cor.js';
import { Palco, rot, gira } from '../../boneco/motor.js';
import { Corpo } from '../../boneco/corpo.js';
import { pose } from '../../boneco/poses.js';
import { Tela, bayer, mistura } from '../../mundo/tela.js';
import '../../boneco/brilhos.js';
const { sin, cos, abs, floor, max, min, PI, round, hypot } = Math;
export const TINTA = '#2e1760', CREME = '#fff1d6', SOL = '#ffcb3d', CORAL = '#ff6a5a', PESSEGO = '#ff8f7a', AZUL = '#2f73d0', MENTA = '#34b8a6', ROXO = '#7a3fb0', PAPELAO = '#d99a5c';
export const SPRAY = [[MENTA, '#8ff0d0', '#1d7f8c'], [PESSEGO, '#ffd0b0', '#c4486a'], [SOL, '#fff3a8', '#e0803c'], ['#8a5ae0', '#c8a4ff', '#5a2f9c']];
Object.assign(TIPOS, {
  // lã batida: borda que acende e grão miúdo na passagem de tom
  skla: c => ({ r: rampa(c, { contraste: 1.15 }), fx: (nx, ny, nz, u, v, f, t, x, y) => f > 1 && f < 4 && (x * 3 + y * 5) % 7 === 0 ? f - 1 : 1 - abs(nz) > .72 && f > 1 ? min(4, f + 1) : min(4, f) }),
});
// a munhequeira da pessoa e a bandana do Fiapo trocam de cor juntas, a cada dia
export const DUPLA = [[CORAL, AZUL], [MENTA, ROXO], [SOL, CORAL], [AZUL, MENTA]], DIA = { fixo: null };
export const dupla = () => DUPLA[DIA.fixo ?? floor(Date.now() / 864e5) % DUPLA.length];

// ---------- forno: monta(c) em 3D vira imagem com os pés em (x, y); guarda por nome e luz
const fornos = new Map(), assados = new WeakMap();
export function forno(w, h, x, y, { giro = 0, inc = .15, esc = 1, luz, t = 0 } = {}, monta) {
  const k = [w, h, x, y].join(); let P = fornos.get(k); if (!P) { if (fornos.size > 12) fornos.clear(); fornos.set(k, P = new Palco(w, h, x, y)); }
  P.inc = inc; P.esc = esc; P.aperta = P.touca = null; P.limpa(); const c = new Corpo({ corpo: 1, pele: 3, rosto: 0, acess: [] }); c.P = P; c.t = t; c.quadro = 0; c.bal = [0, 0, 0]; c.raiz = { R: rot(0, giro, 0), p: [0, 0, 0] }; monta(c);
  const im = new Tela(w, h); im.p.set(P.pinta(luz, c.M.l, t)); return apara(im, x, y);
}
export function apara(g, px, py) {
  let a = g.w, b = -1, c = g.h, d = -1; for (let y = 0, i = 0; y < g.h; y++) for (let x = 0; x < g.w; x++, i++) if (g.p[i]) { if (x < a) a = x; if (x > b) b = x; if (y < c) c = y; if (y > d) d = y; }
  if (b < a) return Object.assign(new Tela(1, 1), { x: 0, y: 0 }); const r = g.pedaco(a, c, b - a + 1, d - c + 1); r.x = a - px; r.y = c - py; return r;
}
export function assa(nome, luz, giro, w, h, x, y, monta, op) { let m = assados.get(luz); if (!m) assados.set(luz, m = new Map()); const k = nome + '|' + giro + '|' + (op ? JSON.stringify(op) : ''); let g = m.get(k); if (!g) { if (m.size > 160) m.clear(); m.set(k, g = forno(w, h, x, y, { giro, luz, ...op }, monta)); } return g; }
export const poe = (T, g, x, y, op) => T.cola(g, round(x) + g.x, round(y) + g.y, op);

// ---------- esqueleto fora do quadro: diz onde está a mão, a cabeça e o ombro
const SEM = { sombra() {} }, CP = cos(.15), SP = sin(.15), memo = new WeakMap();
export function ossos(b, op = {}) {
  const k = [op.anim, op.quadro, round((op.giro || 0) * 40)].join(), m = memo.get(b); if (m?.k === k) return m.c;
  const p = op.pose && typeof op.pose === 'object' ? op.pose : pose(op.anim || 'parado', op.quadro | 0), c = m?.c || new Corpo(b.v); c.v = b.v; c.med = b.med; c.esqueleto(SEM, p, { giro: (op.giro || 0) + (p.vira || 0), pos: [p.dx || 0, 0, 0] }); c.tela = q => [q[0], -2 - (q[1] * CP - q[2] * SP), q[1] * SP + q[2] * CP]; memo.set(b, { k, c }); return c;
}

// ---------- letra de grafite: traços gordos de pincel chato, um por cima do outro. Quadro 0 a 10 de largura, 0 a 14 de altura
const GLIFO = {
  0: [[[2, 3], [5, 1.6], [8, 3], [8.4, 8], [7.4, 12], [4.6, 12.6], [1.8, 11], [1.6, 6], [2, 3]]], 1: [[[2, 4], [5.6, 1.6]], [[5.6, 1.6], [5.4, 12.4]], [[2.4, 12.4], [8.6, 12]]],
  2: [[[1.6, 4], [4, 1.6], [7.6, 2.2], [8, 5], [2, 11.8]], [[2, 12], [8.8, 11.6]]], 3: [[[1.8, 2], [8, 2], [5, 6]], [[5, 6], [8.4, 8.2], [7, 12], [1.8, 11.8]]], 4: [[[4.6, 1.6], [1.2, 9], [9.6, 8.8]], [[7, 5], [6.8, 13]]],
  5: [[[8.2, 2], [2.6, 2], [2.2, 6.4]], [[2.2, 6.4], [7.4, 6.2], [8.4, 9.4], [6, 12.4], [1.6, 11.8]]], 6: [[[7.6, 2], [3.4, 4], [1.8, 8.4], [3.6, 12.2], [7.4, 11.8], [8.2, 8.6], [5, 7], [2.4, 8.8]]], 7: [[[1.6, 2], [8.6, 2]], [[8.4, 2.2], [4, 12.8]]],
  8: [[[5, 6.8], [2.4, 5.6], [2.2, 3.2], [4.4, 1.4], [6.8, 1.8], [7.8, 4], [7, 6], [5, 6.8]], [[5, 6.8], [2, 8.2], [1.4, 10.6], [3.4, 12.8], [6.6, 12.8], [8.6, 10.6], [8, 8.2], [5, 6.8]]], 9: [[[7.8, 5.4], [5, 7.2], [2, 5.2], [3.4, 2], [7.4, 2.2], [8, 6], [6.4, 12.6]]],
  S: [[[8.4, 3], [5, 1.4], [1.8, 3.8], [4.6, 6.6], [8.2, 9], [6, 12.6], [1.4, 11.2]]], T: [[[.6, 2.2], [9.6, 1.8]], [[5, 2], [4.8, 12.8]]], R: [[[2.2, 2.4], [2, 12.8]], [[1.4, 2], [7.4, 2.2], [8.2, 5.2], [3, 7.4]], [[4.6, 7.2], [8.8, 12.6]]],
  E: [[[8.6, 2], [2.4, 2.2], [2, 12.2], [8.8, 12]], [[2.6, 7], [7.6, 6.8]]], K: [[[2, 1.4], [2, 12.8]], [[8.4, 1.8], [2.8, 7.2]], [[3.6, 6.6], [8.8, 12.8]]], I: [[[5, 1.8], [5, 12.6]], [[2.6, 2], [7.6, 2]], [[2.4, 12.4], [7.8, 12.2]]],
  N: [[[2, 12.8], [2, 2]], [[2, 2], [8, 12.4]], [[8.2, 12.6], [8.2, 1.4]]], G: [[[8.4, 3.4], [5, 1.6], [1.8, 5], [2, 10], [5, 12.6], [8.4, 11], [8.2, 7.6], [5.4, 7.6]]], U: [[[1.8, 1.6], [2, 10], [5, 12.6], [8, 10], [8.2, 1.6]]], P: [[[2.2, 2.4], [2, 12.8]], [[1.4, 2], [7.6, 2.2], [8.2, 5.4], [3, 7.6]]], A: [[[1.4, 12.8], [5, 1.6]], [[5, 1.6], [8.8, 12.6]], [[2.8, 8.8], [7.4, 8.6]]],
};
// devolve { w, h, m } com m = 0 vazio, 1..n = traço (o maior fica por cima), 128 = risco entre traços
const letras = new Map();
export function letra(ch, alt, gros, torto = 0) {
  const k = [ch, alt, gros, torto].join('|'); if (letras.has(k)) return letras.get(k); const e = alt / 14, w = Math.ceil(10 * e + gros * 2), h = Math.ceil(alt + gros * 2), m = new Uint8Array(w * h), ps = GLIFO[ch] || GLIFO.S;
  ps.forEach((p, n) => { const novo = new Uint8Array(w * h); for (let i = 0; i + 1 < p.length; i++) { const a = p[i].map(v => v * e + gros), b = p[i + 1].map(v => v * e + gros), q = max(1, Math.ceil(hypot(b[0] - a[0], b[1] - a[1]) * 2)); for (let s = 0; s <= q; s++) { const X = a[0] + (b[0] - a[0]) * s / q, Y = a[1] + (b[1] - a[1]) * s / q + (X - w / 2) * torto; for (let y = floor(Y - gros); y <= Y + gros; y++) for (let x = floor(X - gros); x <= X + gros; x++) { const u = (x + .5 - X) / gros, v = (y + .5 - Y) / (gros * .86), d = abs(u) ** 2.6 + abs(v) ** 2.6; if (d <= 1 && x >= 0 && y >= 0 && x < w && y < h) novo[y * w + x] = 1; } } }
    for (let i = 0; i < m.length; i++) if (!novo[i] && m[i] && m[i] !== 128) { const x = i % w; if (x && novo[i - 1] || x < w - 1 && novo[i + 1] || novo[i - w] || novo[i + w]) m[i] = 128; } for (let i = 0; i < m.length; i++) if (novo[i]) m[i] = n + 1; });
  const r = { w, h, m }; letras.set(k, r); return r;
}
// pinta uma palavra: contorno duplo, degradê duro de spray, brilho e risco. ate = fração já pintada (0 a 1)
export function grafite(T, txt, x, y, { alt = 30, gros = 5, C = SPRAY[0], junto = -.3, fora = CREME, linha = TINTA, sobe = 2, ate = 1, sombra = 2 } = {}) {
  const gs = [...txt].map((c, i) => letra(c, alt, gros, (i % 2 ? 1 : -1) * .06)); let X = 0; const pos = gs.map((g, i) => { const r = [X, round((i % 2 ? 1 : -1) * sobe)]; X += round(g.w + gros * junto * 2 - gros * .4); return r; }), W = X + gros, x0 = round(x - W / 2), M = new Set();
  const cada = f => gs.forEach((g, n) => { for (let i = 0; i < g.m.length; i++) if (g.m[i]) { const a = x0 + pos[n][0] + i % g.w, b = round(y) + pos[n][1] + floor(i / g.w); if ((a - x0) / W + bayer(a, b) * .1 <= ate * 1.12) f(a, b, g, i); } });
  if (sombra) cada((a, b) => { for (let k = 1; k <= sombra; k++) T.px(a + k + 1, b + k + 2, linha); }); if (fora) cada((a, b) => { for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) if (i * i + j * j < 11) T.px(a + i, b + j, fora); });
  gs.forEach((g, n) => { const vale = (a, b) => (a - x0) / W + bayer(a, b) * .1 <= ate * 1.12; for (const passo of [0, 1]) for (let i = 0; i < g.m.length; i++) if (g.m[i]) { const gx = i % g.w, gy = floor(i / g.w), a = x0 + pos[n][0] + gx, b = round(y) + pos[n][1] + gy; if (!vale(a, b)) continue; if (!passo) { for (const [p, q] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]]) T.px(a + p, b + q, linha); continue; } const v = gy / g.h, c = g.m[i] === 128 ? linha : gy && g.m[i - g.w] && gx && g.m[i - 1] ? v + bayer(a, b) * .16 < .42 ? C[1] : v + bayer(a, b) * .16 < .8 ? C[0] : C[2] : '#ffffff'; T.px(a, b, c); M.add(b * T.w + a); } });
  return { x: x0, w: W, M };
}

// ---------- as quatro artes do shape: 11 x 23. W creme, Y sol, R coral, B azul, M menta, K tinta, O laranja
export const ARTE = {
  raio: { fundo: AZUL, roda: SOL, s: ['......YYYY.', '.....KYYYK.', '.....YYYYK.', '....KYYYK..', '....YYYYK..', '...KYYYK...', '...YYYYK...', '..KYYYYYYY.', '..YYYYYYYK.', '..KKKYYYK..', '....KYYYK..', '....YYYK...', '...KYYK....', '...YYYK....', '...YYK.....', '..KYK......', '..YYK......', '..YK.......', '..K........'] },
  pastel: { fundo: MENTA, roda: CORAL, s: ['...........', '...KKKKK...', '..KYYYYYK..', '.KYWWYYYYK.', '.KYWYYYOYK.', 'KYYYYYYYYYK', 'KYYOYYYYOYK', 'KYYYYYYYYYK', 'KYKYKYKYKYK', '.KKKKKKKKK.', '...........', '..K..K..K..', '.K..K..K...', '..K..K..K..', '...........', '..WWW.WWW..', '..W...W.W..', '..WW..WWW..', '..W...W....', '..W...W....'] },
  olho: { fundo: '#8a5ae0', roda: MENTA, s: ['.K..K..K...', '..K.K.K....', '...........', '...KKKKK...', '..KWWWWWK..', '.KWWMMMWWK.', 'KWWMKKKMWWK', 'KWWMKWKMWWK', 'KWWMKKKMWWK', '.KWWMMMWWK.', '..KWWWWWK..', '...KKKKK...', '...........', '....KRK....', '...KRRRK...', '...KRRRK...', '....KRK....', '.....K.....'] },
  viaduto: { fundo: CORAL, roda: AZUL, s: ['....WWW....', '...WWWWW...', '...WWWWW...', '....WWW....', '...........', 'KKKKKKKKKKK', 'YYKYYKYYKYY', 'KKKKKKKKKKK', '.KKK...KKK.', '.KBK...KBK.', '.KBK...KBK.', '.KBKK.KKBK.', '.KBK...KBK.', '.KBK...KBK.', '.KBK...KBK.', 'KKKKKKKKKKK', '..W.W.W.W..', '...........'] },
};
export const TINTAS = { W: CREME, Y: SOL, R: CORAL, B: AZUL, M: MENTA, K: TINTA, O: '#e0803c' };
// seta de adesivo e gota de spray em 2D
export function seta(T, x, y, C = SPRAY[2], e = 0) { T.mapa(round(x) - 6, round(y) - 7, ['.....KK......', '....KLLK.....', '...KLCCCK....', '..KLCCCCCK...', '.KLCCCCCCCK..', 'KKKKCCCCKKKK.', '...KLCCDK....', '...KLCCDK....', '...KLCCDK....', '...KCCDDK....', '...KKKKKK....'].map(l => e ? l : l.replace(/K/g, 'k')), { K: TINTA, k: C[2], L: C[1], C: C[0], D: C[2] }); }
export const mancha = (T, x, y, r, c, k = 1, s = 0) => { for (let j = -round(r); j <= r; j++) for (let i = -round(r * 1.1); i <= r * 1.1; i++) { const d = hypot(i / 1.1, j) / r; if (d < 1 && bayer(round(x) + i + s, round(y) + j) < (1.15 - d) * k) T.px(round(x) + i, round(y) + j, c); } };
export { rot, gira, Tela, bayer, mistura };
