// Mesa de desenho (peças com luz, sombra e contorno próprios, que giram e esticam sem borrar), ícones das áreas (32x32) e fichas das metas prontas (24x24).
import { escreve } from './letra.js';
import { Tela, cor, mistura, curva, poligono, borda, MAT, TINTA, SETA } from './tela.js';

const { sin, cos, PI, abs, round, max, min } = Math, V = (a, b, k) => a + (b - a) * k, CLARO = '#fff6ea', OURO = '#ffcf4a', { uva: UVA } = MAT;
const roxo = new Map(), apaga = v => { let r = roxo.get(v); if (r === undefined) roxo.set(v, r = mistura(v, '#3a1468', .36)); return r; };
/* Luz sempre de cima e da direita. Material = { k contorno, z funda, s sombra, b base, l luz, h brilho }.
   Opções da peça: s, l, z = largura da sombra, da luz e da sombra funda; S, L, Z, H = formas a mais; d = riscos; c = sombra que cai no que está atrás; reta; k: 0 tira o contorno */
export class Mesa {
  constructor(w, h, queda = 2, s = 3, l = 2) { this.s0 = s; this.l0 = l; this.t = new Tela(w, h); this.w = w; this.h = h; this.M = [1, 0, 0, 1, 0, 0]; this.queda = queda; }
  // junta um movimento: gira a, estica sx sy em torno de (x, y) e desloca dx dy
  com({ x = 0, y = 0, a = 0, sx = 1, sy = 1, dx = 0, dy = 0 }, f) { const m = this.M, c = Math.cos(a), s = Math.sin(a), A = c * sx, B = s * sx, C = -s * sy, D = c * sy, E = x + dx - A * x - C * y, F = y + dy - B * x - D * y; this.M = [m[0] * A + m[2] * B, m[1] * A + m[3] * B, m[0] * C + m[2] * D, m[1] * C + m[3] * D, m[0] * E + m[2] * F + m[4], m[1] * E + m[3] * F + m[5]]; f(); this.M = m; return this; }
  q(p) { const m = this.M; return [m[0] * p[0] + m[2] * p[1] + m[4], m[1] * p[0] + m[3] * p[1] + m[5], p[2]]; }
  T(l) { return l.map(p => this.q(p)); }
  forma(p, reta) { p = this.T(p); return poligono(this.t, reta ? p : curva(p)); }
  oval(x, y, rx, ry = rx) { const p = []; for (let i = 0; i < 28; i++) p.push([x + Math.cos(i * .2244) * rx, y + Math.sin(i * .2244) * ry]); return this.forma(p, 1); }
  cano(p, r0, r1 = r0) { const m = new Uint8Array(this.w * this.h), q = curva(this.T(p), true), n = q.length - 1, e = Math.sqrt(Math.abs(this.M[0] * this.M[3] - this.M[1] * this.M[2])); q.forEach(([x, y], i) => { const r = (typeof r0 === 'function' ? r0(i / n) : r0 + (r1 - r0) * i / n) * e; for (let b = Math.max(0, Math.ceil(y - r - .5)); b <= Math.min(this.h - 1, y + r - .5); b++) for (let a = Math.max(0, Math.ceil(x - r - .5)); a <= Math.min(this.w - 1, x + r - .5); a++) if ((a + .5 - x) ** 2 + (b + .5 - y) ** 2 <= r * r) m[b * this.w + a] = 1; }); return m; }
  // pinta a máscara como peça
  faz(R, m, o = {}) {
    const { w, h } = this, P = this.t.p, c = o.c ?? this.queda, s = o.s ?? this.s0, l = o.l ?? this.l0, z = o.z ?? 0, K = {}; for (const k in R) K[k] = cor(R[k]);
    if (c) for (let y = c; y < h; y++) for (let x = 0; x < w - c; x++) { const i = y * w + x; if (P[i] && !m[i] && m[i - c * w + c]) P[i] = apaga(P[i]); }
    const tem = (x, y) => x >= 0 && y >= 0 && x < w && y < h && m[y * w + x];
    for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) if (m[i]) P[i] = z && !tem(x - z, y + z) ? K.z : s && !tem(x - s, y + s) ? K.s : l && !tem(x + l, y - l) ? K.l : K.b;
    for (const k of ['L', 'S', 'Z', 'H']) for (const f of o[k] || []) this.t.pinta(f instanceof Uint8Array ? f : this.forma(f), K[k.toLowerCase()], m);
    for (const d of o.d || []) this.l(d.c || K.z, d, m);
    if (o.k !== 0) this.t.pinta(borda(m, w), o.k ? cor(o.k) : K.k); return m;
  }
  p(R, pts, o = {}) { return this.faz(R, this.forma(pts, o.reta), o); }
  e(R, x, y, rx, ry, o) { return this.faz(R, this.oval(x, y, rx, ry), o); }
  tubo(R, pts, r0, r1, o) { return this.faz(R, this.cano(pts, r0, r1), o); }
  // chapados: mancha, disco, retângulo e risco
  f(c, pts, onde, reta) { this.t.pinta(this.forma(pts, reta), c, onde); return this; }
  b(c, x, y, rx, ry, onde) { this.t.pinta(this.oval(x, y, rx, ry), c, onde); return this; }
  r(c, x, y, w, h, onde) { return this.f(c, [[x, y], [x + w, y], [x + w, y + h], [x, y + h]], onde, 1); }
  l(c, pts, onde) { const q = curva(this.T(pts), true), { w, h, t } = this; c = cor(c); for (let i = 1; i < q.length; i++) { const a = q[i - 1], b = q[i], n = Math.max(1, Math.ceil(Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1])))); for (let k = 0; k <= n; k++) { const x = Math.round(a[0] + (b[0] - a[0]) * k / n), y = Math.round(a[1] + (b[1] - a[1]) * k / n); if (x >= 0 && y >= 0 && x < w && y < h && (!onde || onde[y * w + x])) t.p[y * w + x] = c; } } return this; }
  m(x, y, linhas, pal, esp) { [x, y] = this.q([x, y]); this.t.mapa(Math.round(x), Math.round(y), linhas, pal, esp); return this; }
  brilho(c, x, y, n = 2) { [x, y] = this.q([x, y]).map(Math.round); this.t.ret(x - n, y, n * 2 + 1, 1, c).ret(x, y - n, 1, n * 2 + 1, c); return this; }
  // luz das seis: filete dourado na direita e em cima, violeta na esquerda, tinta por fora
  fecha(ouro = '#ffd670', ceu = '#a97cf0', fora = TINTA) {
    const { w, h } = this, p = this.t.p, s = p.slice(), k = cor(fora);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = y * w + x, d = x < w - 1 && s[i + 1], e = x && s[i - 1], a = y && s[i - w], b = y < h - 1 && s[i + w];
      if (!s[i]) { if (d || e || a || b) p[i] = k; } else if (ouro && !d) p[i] = mistura(e ? s[i - 1] : s[i], ouro, .72); else if (ouro && !a) p[i] = mistura(b ? s[i + w] : s[i], ouro, .42); else if (ceu && !e) p[i] = mistura(d ? s[i + 1] : s[i], ceu, .55); else if (ouro && w > 60 && !s[i + 2]) p[i] = mistura(s[i], ouro, .3);
    }
    return this.t;
  }
  // desenho pequeno: a beira da silhueta vira tinta (um pixel só) e o filete entra logo dentro
  fechaFino(ouro = '#ffe9a0', ceu = '#a97cf0') {
    const { w, h } = this, p = this.t.p, s = p.slice(), k = cor(TINTA), t = (x, y) => x >= 0 && y >= 0 && x < w && y < h && s[y * w + x], b = (x, y) => t(x, y) && !(t(x - 1, y) && t(x + 1, y) && t(x, y - 1) && t(x, y + 1));
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (s[y * w + x]) { const i = y * w + x; if (b(x, y)) p[i] = k; else if (s[i] === k) continue; else if (ouro && b(x + 1, y)) p[i] = mistura(s[i], ouro, .5); else if (ouro && b(x, y - 1)) p[i] = mistura(s[i], ouro, .35); else if (ceu && b(x - 1, y)) p[i] = mistura(s[i], ceu, .3); } return this.t;
  }
}

export const PRETO = { k: '#1c0e34', z: '#2a1a4a', s: '#38265e', b: '#4d3a7c', l: '#7a66b0', h: '#b8a6e4' }, PAPEL = { k: '#6b4a78', z: '#a98fc0', s: '#d3c0de', b: '#fff1e2', l: '#ffffff', h: '#ffffff' }, OUROM = { k: '#7a3226', z: '#a8502f', s: '#e08a2c', b: '#ffc640', l: '#ffec9a', h: '#ffffff' };

/* ---------- rosto e mãos ---------- */
// olho: v olhar, cima e baixo = pálpebras (0 a 1), inc = inclinação da pálpebra, R = cor da pele, i = íris
export function olho(o, x, y, rx, ry, e = {}) {
  const T = e.t; if (T) {
    const c = e.c || TINTA; if (T === 'x') return o.l(c, [[x - rx * .7, y - ry * .6], [x + rx * .7, y + ry * .6]]).l(c, [[x - rx * .7 + 1, y - ry * .6], [x + rx * .7 + 1, y + ry * .6]]).l(c, [[x + rx * .7, y - ry * .6], [x - rx * .7, y + ry * .6]]).l(c, [[x + rx * .7 + 1, y - ry * .6], [x - rx * .7 + 1, y + ry * .6]]);
    if (T === 'espiral') { o.b(TINTA, x, y, rx + 1, ry + 1).b(CLARO, x, y, rx, ry); const p = []; for (let i = 0; i < 22; i++) p.push([x + cos(i * .75 + (e.g || 0)) * rx * i / 22, y + sin(i * .75 + (e.g || 0)) * ry * i / 22]); return o.l(e.i || '#8a2f9a', p); }
    const k = T === 'feliz' ? -1 : 1, a = [[x - rx, y + k * -ry * .3], [x, y + k * ry * .5], [x + rx, y + k * -ry * .3]]; return o.l(c, a).l(c, a.map(p => [p[0], p[1] + 1]));
  }
  const fora = o.oval(x, y, rx + 1, ry + 1), m = o.oval(x, y, rx, ry), [vx, vy] = e.v || [0, 0], r = e.r || min(rx, ry) * .62, R = e.R || UVA, iy = e.inc || 0, X = x + vx, Y = y + vy;
  o.t.pinta(fora, TINTA); o.t.pinta(m, CLARO); o.f('#d9c6ee', [[x - rx - 1, y - ry - 1], [x + rx + 1, y - ry - 1], [x + rx + 1, y - ry * .5], [x - rx - 1, y - ry * .5]], m, 1);
  if (e.i) o.b(TINTA, X, Y, r + .8, r + 1, m).b(e.i, X, Y, r, r + .2, m).b(mistura(e.i, '#ffffff', .45), X - r * .2, Y + r * .5, r * .55, r * .4, m).b(TINTA, X, Y, r * .5, r * .6, m); else o.b(TINTA, X, Y, r, r + .4, m);
  if (e.cima >= .9) { o.t.pinta(fora, R.b); o.f(R.s, [[x - rx, y + ry * .1], [x, y + ry * .75], [x + rx, y + ry * .1], [x, y + ry * 1.3]], fora); return traco2(o, TINTA, [[x - rx - 1, y], [x, y + ry * .55], [x + rx + 1, y]], 2); }
  if (r > 1.6) o.r('#ffffff', X + r * .1, Y - r * .8, max(1.5, r * .5), max(1.5, r * .5), m);
  for (const [k, s] of [[e.cima, 1], [e.baixo, -1]]) if (k) { const b = y - s * ry + s * 2 * ry * k, j = s > 0 ? iy : -iy * .3, p = d => [[x - rx - 2, y - s * (ry + 3)], [x + rx + 2, y - s * (ry + 3)], [x + rx + 2, b + d + j * (rx + 2)], [x - rx - 2, b + d - j * (rx + 2)]]; o.f(TINTA, p(s * 1.2), fora, 1).f(s > 0 ? R.b : R.s, p(-s * .4), fora, 1); if (s > 0) o.f(R.l, [[x - rx - 2, y - ry - 2], [x + rx + 2, y - ry - 2], [x + rx + 2, y - ry + 1.4], [x - rx - 2, y - ry + .4]], fora, 1); for (let i = 0; i < fora.length; i++) if (fora[i] && !m[i] && o.t.p[i] !== cor(TINTA)) o.t.p[i] = cor(R.k); }
}
// boca aberta: c = curva (positivo sorri), d = dentes: reto, presa, os dois; ln = língua
export function boca(o, x, y, w, h, e = {}) {
  const c = e.c ?? 3, m = o.forma([[x - w, y - c, 1], [x, y + (e.t ?? c * .3)], [x + w, y - c, 1], [x + w * .62, y + h * .7], [x, y + h], [x - w * .62, y + h * .7]]);
  o.t.pinta(m, e.f || '#4a0f3c'); if (e.ln !== 0) o.b('#c22d58', x + (e.lx || 0), y + h * .98, w * .6, h * .42, m).b('#ff6f86', x + 1 + (e.lx || 0), y + h * 1.04, w * .5, h * .38, m);
  const D = e.d ?? 'reto', n = e.n || 5, a = e.a || max(2, h * .3), topo = X => { const k = (X - x) / w; return y - c * k * k + (e.t ?? c * .3) * (1 - k * k); };
  if (D === 'reto') { for (let X = -w; X < w; X += .5) o.r(CLARO, x + X, topo(x + X) - 1, 1, a + 1, m); for (let i = 1; i < n; i++) { const X = x - w + 2 * w * i / n; o.l('#b79cc8', [[X, topo(X) + 1], [X, topo(X) + a - .5]], m); } }
  if (D === 'presa') for (let i = 0; i < n; i++) { const L = 2 * w / n, X = x - w + L * i; o.f(CLARO, [[X, topo(X) - 1], [X + L, topo(X + L) - 1], [X + L / 2, topo(X + L / 2) + a]], m, 1); if (e.b) { const Y = X => y + h * (1 - ((X - x) / w) ** 2 * .75); o.f('#e6d4ea', [[X + L / 2, Y(X) + 2], [X + L * 1.5, Y(X + L) + 2], [X + L, Y(X + L) - a * .8]], m, 1); } }
  const b = m, W = o.w; for (let i = 0; i < b.length; i++) if (b[i] && (!b[i - 1] || !b[i + 1] || !b[i - W] || !b[i + W])) o.t.p[i] = cor(TINTA); return m;
}
export const traco2 = (o, c, p, e = 2) => { for (let i = 0; i < e; i++) o.l(c, p.map(a => [a[0], a[1] + i])); return o; };
// mão: 0 punho, 1 aberta, 2 apontando. a = giro, s = lado do dedão
export function mao(o, R, x, y, r, tipo = 0, a = 0, s = 1) {
  o.com({ x, y, a, sx: s }, () => {
    if (tipo) for (const [i, g] of tipo === 2 ? [[1, 0]] : [[0, -.62], [1, -.2], [2, .2], [3, .6]]) { const L = r * (tipo === 2 ? 2.5 : [1.9, 2.25, 2.2, 1.9][i]); o.tubo(R, [[x + sin(g) * r * .5, y - cos(g) * r * .5], [x + sin(g) * L, y - cos(g) * L]], r * .4, r * .42, { s: 1, l: 1, c: 0 }); }
    if (tipo !== 0) o.tubo(R, [[x - r * .4, y + r * .3], [x - r * 1.45, y - r * .25]], r * .42, r * .42, { s: 1, l: 1, c: 0 });
    o.e(R, x, y, r, r * .95, { s: 2, l: 1, c: 0 }); if (tipo !== 1) { for (const i of [-1, 0, 1]) if (tipo === 0 || i) o.l(R.z, [[x + i * r * .5, y - r * .7], [x + i * r * .5, y - r * .05]]); if (tipo === 0) o.tubo(R, [[x - r * .7, y + r * .1], [x + r * .25, y + r * .25]], r * .34, r * .34, { s: 1, l: 1, c: 0 }); }
  });
}
export const gota = (o, x, y, r = 3, c = '#6fd0ee') => { o.f(TINTA, [[x, y - r * 2.3, 1], [x + r + 1, y], [x, y + r + 1], [x - r - 1, y]]).f(c, [[x, y - r * 1.6, 1], [x + r, y], [x, y + r], [x - r, y]]).r('#ffffff', x, y - 1, 1.5, 1.5); };
export const zz = (o, x, y, n, c) => { [x, y] = o.q([x, y]).map(round); const f = (a, b, w, h, k) => o.t.ret(x + a, y + b, w, h, k); for (const [e, k] of [[1, TINTA], [0, c]]) { f(-e, -e, n + 2 * e, 2 + 2 * e, k); for (let i = 0; i < n - 2; i++) f(n - 3 - i - e, 1 + i - e, 3 + 2 * e, 2 + e, k); f(-e, n - 1 - e, n + 2 * e, 2 + 2 * e, k); } };
export const estrela = (o, x, y, r, c = OURO, a = 0) => { const p = k => [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => { const R = (i & 1 ? r * .45 : r) + k; return [x + sin(i * PI / 5 + a) * R, y - cos(i * PI / 5 + a) * R]; }); o.f(TINTA, p(1.5), 0, 1).f(c, p(0), 0, 1); };
export const txt = (o, s, x, y, c, e = {}) => { [x, y] = o.q([x, y]).map(round); escreve(o.t, s, x, y, c, e); };

// letreiro dobrado
export const letrona = (o, s, x, y, c, e = {}) => { const g = new Tela(s.length * 8 + 4, 12), k = e.x || 2; escreve(g, s, 1, 4, '#ffffff', { forte: e.forte }); [x, y] = o.q([x, y]).map(round); for (let j = 0; j < 12; j++) for (let i = 0; i < g.w; i++) if (g.le(i, j)) o.t.ret(x + i * k, y + (j - 4) * k, k, k, c); };

// categorias: as sete áreas, 32x32
const { mar: MAR, brasa: BR, giz: GIZ, sol: SOL, ceu: CEU, pau: PAU, folha: FO, rosa: RS, lata: LT } = MAT, ponto = (o, x, y) => o.r(TINTA, x, y, 2, 3).r('#ffffff', x + 1, y, 1, 1), riso = (o, x, y) => o.l(TINTA, [[x, y], [x + 1, y + 1], [x + 3, y + 1], [x + 4, y]]);
const CAT = {
  // coração de testeira levantando os braços
  saude(o) { for (const s of [-1, 1]) { o.tubo(BR, [[16 + s * 9, 17], [16 + s * 13, 16], [16 + s * 12, 8]], 2.6, 2.4); o.e(BR, 16 + s * 12, 6, 3, 3); } o.p(BR, [[16, 30, 1], [6, 22], [4, 14], [8, 8], [13, 8], [16, 11, 1], [19, 8], [24, 8], [28, 14], [26, 22]], { s: 4, l: 3 }); o.p(MAR, [[5, 12, 1], [16, 13], [27, 11, 1], [28, 15, 1], [16, 17], [4, 16, 1]], { s: 1 }); o.r('#ffffff', 21, 13, 4, 1); ponto(o, 12, 19); ponto(o, 19, 19); o.f('#4a0f3c', [[14, 23, 1], [20, 23, 1], [17, 27]]); },
  // livro de capa dura com a lâmpada nascendo do meio
  saber(o) { for (const [a, b, c, d] of [[6, 9, 4, 8], [8, 3, 7, 1], [24, 3, 25, 1], [26, 9, 28, 8]]) o.l('#ffcf4a', [[a, b], [c, d]]); o.e(SOL, 16, 8, 6.6, 6.6, { s: 3, l: 2 }); o.p(LT, [[13, 13, 1], [19, 13, 1], [19, 18, 1], [13, 18, 1]], { reta: 1, s: 1 }); o.l('#b4552b', [[14, 8], [15, 11], [16, 9], [17, 11], [18, 8]]); o.p(BR, [[1, 17, 1], [31, 17, 1], [31, 30, 1], [18, 31, 1], [14, 31, 1], [1, 30, 1]], { s: 2 }); for (const s of [-1, 1]) { o.p(GIZ, [[16, 18, 1], [16 + s * 6, 15], [16 + s * 13, 16, 1], [16 + s * 13, 27, 1], [16 + s * 6, 26], [16, 29, 1]], { s: s < 0 ? 2 : 3, l: 0 }); for (const y of [19, 22]) o.l('#8a6aa0', [[16 + s * 4, y + 1], [16 + s * 10, y]]); } },
  // porquinho de óculos escuros engolindo a moeda
  grana(o) { o.tubo(RS, [[27, 18], [30, 16], [29, 13]], 1.4, 1.4, { s: 0 }); for (const x of [10, 23]) o.p(RS, [[x - 3, 23, 1], [x + 3, 23, 1], [x + 3, 30, 1], [x - 3, 30, 1]], { reta: 1 }); o.e(SOL, 17, 5, 5, 5, { s: 2 }); o.r('#b4552b', 17, 3, 1, 5); o.p(RS, [[17, 8], [26, 12], [29, 19], [25, 26], [15, 28], [6, 25], [3, 18], [8, 11]], { s: 5, z: 2, l: 3 }); o.r('#6a1a58', 13, 9, 9, 2); o.p(RS, [[6, 14, 1], [6, 6, 1], [12, 10, 1]], { reta: 1, s: 1 }); o.p(RS, [[19, 11, 1], [25, 5, 1], [26, 13, 1]], { reta: 1, s: 1 }); o.e({ ...RS, b: '#ffaccd' }, 10, 21, 5, 4, { s: 1 }); o.r('#6a1a58', 8, 20, 1, 2).r('#6a1a58', 11, 20, 1, 2); o.p(PRETO, [[4, 13, 1], [10, 14, 1], [11, 14, 1], [19, 13, 1], [18, 17], [13, 18, 1], [11, 15, 1], [8, 18, 1], [5, 17]], { s: 0, l: 0 }); o.l('#b8a6e4', [[14, 16], [16, 14]]).l('#b8a6e4', [[6, 16], [7, 14]]); },
  // maleta que virou base de foguete
  carreira(o) { o.com({ x: 18, y: 12, a: .4 }, () => { o.f('#ff8f66', [[14, 19], [18, 26, 1], [22, 19]]).f('#ffe07a', [[16, 19], [18, 23, 1], [20, 19]]); for (const s of [-1, 1]) o.p(BR, [[18 + s * 3, 10], [18 + s * 8, 17, 1], [18 + s * 3, 18, 1]], { s: 1 }); o.p(GIZ, [[18, -2, 1], [23, 6], [22, 18, 1], [14, 18, 1], [13, 6]], { s: 3, l: 2 }); o.f('#fb5b52', [[18, -2, 1], [21, 3], [15, 3]]); o.e(CEU, 18, 9, 2.6, 2.6, { s: 1 }); }); o.tubo(PAU, [[9, 18], [9, 15], [15, 15], [15, 18]], 1.4, 1.4, { s: 0 }); o.p(PAU, [[2, 17, 1], [27, 17, 1], [28, 30, 1], [2, 30, 1]], { s: 3, l: 2 }); o.r('#4b1f3c', 3, 22, 24, 1).r('#eaa878', 3, 23, 24, 1); o.p(OUROM, [[12, 20, 1], [17, 20, 1], [17, 25, 1], [12, 25, 1]], { reta: 1, s: 1 }); },
  // lótus de olhos fechados
  bem(o) { const P = (a, L, w, R) => o.com({ x: 16, y: 26, a }, () => o.p(R, [[16, 27], [16 - w, 26 - L * .5], [16, 26 - L, 1], [16 + w, 26 - L * .5]], { s: 2 })), C = { ...RS, b: '#ffaccd', s: '#f07cb4', l: '#ffdcea' }; for (const s of [-1, 1]) o.p({ ...RS, b: '#d65597', l: '#f07cb4' }, [[16, 29], [16 + s * 11, 28], [16 + s * 16, 18, 1], [16 + s * 7, 20]], { s: 1 }); for (const s of [-1, 1]) o.p(RS, [[16, 28], [16 + s * 10, 23], [16 + s * 12, 9, 1], [16 + s * 4, 15]], { s: 2 }); P(0, 22, 7, C); o.p(FO, [[2, 27], [10, 24], [16, 26], [22, 24], [30, 27], [24, 31], [8, 31]], { s: 2 }); o.l(TINTA, [[11, 17], [13, 18], [15, 17]]).l(TINTA, [[18, 17], [20, 18], [22, 17]]); riso(o, 14, 21); o.brilho('#ffcf4a', 7, 3, 1).brilho('#ffcf4a', 27, 5, 1); },
  // mochila com pipa: sair de casa
  viver(o) { o.com({ x: 23, y: 9, a: .3 }, () => { o.p(BR, [[23, -1, 1], [31, 9, 1], [23, 20, 1], [15, 9, 1]], { reta: 1, s: 0, l: 0 }); o.f('#ffcf4a', [[23, 1], [29, 9], [23, 9]], 0, 1).f('#25aeaa', [[17, 9], [23, 18], [23, 9]], 0, 1).f('#fff6ea', [[29, 9], [23, 18], [23, 9]], 0, 1); }); o.tubo(BR, [[20, 19], [25, 22], [21, 26], [27, 30]], 1.3, 1.3, { s: 0 }); o.tubo(BR, [[6, 15], [6, 10], [13, 10], [13, 15]], 1.5, 1.5, { s: 0 }); o.p(MAR, [[1, 19], [4, 14], [15, 14], [18, 19], [18, 29], [15, 31], [4, 31], [1, 29]], { s: 3, l: 2 }); o.p(SOL, [[3, 22, 1], [16, 22, 1], [16, 30, 1], [3, 30, 1]], { s: 1 }); o.t.mapa(6, 23, ['...#...', '..###..', '.#####.', '..###..', '..###..'], { '#': '#7a3226' }); o.r('#c2f3c9', 5, 18, 9, 1); },
  // lápis mágico: a meta é você que inventa
  livre(o) { o.com({ x: 16, y: 16, a: .78 }, () => { o.p(RS, [[12, 0, 1], [20, 0, 1], [20, 5, 1], [12, 5, 1]], { s: 1 }); o.r(LT.b, 12, 5, 8, 2); o.p(SOL, [[12, 7, 1], [20, 7, 1], [20, 24, 1], [12, 24, 1]], { reta: 1, s: 3 }); o.p({ ...GIZ, b: '#ffeccb' }, [[12, 24, 1], [20, 24, 1], [16, 32, 1]], { reta: 1, s: 1 }); o.f(TINTA, [[14, 28], [18, 28], [16, 32]], 0, 1); }); estrela(o, 7, 8, 5); estrela(o, 26, 24, 4.4, '#66d6b8'); o.brilho('#f07cb4', 17, 3, 1); },
};
const feitos = new Map();
export function categoria(id) { let g = feitos.get(id); if (g) return g; const o = new Mesa(32, 32, 1, 2, 1); (CAT[id] || CAT.livre)(o); feitos.set(id, g = o.fechaFino()); return g; }

// fichas das metas prontas, 24x24. A chave é o id do modelo em conteudo.js
const reta = (x, y, w, h) => [[x, y, 1], [x + w, y, 1], [x + w, y + h, 1], [x, y + h, 1]];
const FI = {
  academia(o) { o.com({ x: 12, y: 12, a: -.6 }, () => { o.p(LT, reta(4, 10, 16, 4), { reta: 1, s: 1 }); for (const s of [-1, 1]) { o.p(BR, reta(12 + s * 6 - 2, 4, 4, 16), { s: 1 }); o.p(BR, reta(12 + s * 9.5 - 1.5, 7, 3, 10), { s: 1 }); } }); },
  caminhar(o) { o.p(MAR, [[3, 6, 1], [9, 5, 1], [12, 10], [20, 13], [21, 18, 1], [3, 18, 1]], { s: 2 }); o.p(GIZ, [[2, 17, 1], [21, 17, 1], [22, 20], [20, 21, 1], [2, 21, 1]], { s: 1 }); for (const x of [10, 13, 16]) o.l('#ffffff', [[x, 11 + (x - 10) * .3], [x - 2, 13 + (x - 10) * .3]]); o.r('#ffcf4a', 5, 12, 4, 2); },
  correr(o) { o.p(LT, reta(10, 0, 5, 4), { reta: 1, s: 1 }); o.com({ x: 19, y: 5, a: .7 }, () => o.p(LT, reta(17, 3, 4, 4), { reta: 1, s: 1 })); o.e(BR, 12, 13, 9.6, 9.6, { s: 2 }); o.b(TINTA, 12, 13, 7, 7).b('#fff6ea', 12, 13, 6, 6).f('#ffcf4a', [[12, 13], [12, 7], [16, 8], [18, 12]], 0, 1); o.l('#97214a', [[12, 13], [16, 9]]).r(TINTA, 11, 12, 2, 2).r(TINTA, 11, 8, 1, 1).r(TINTA, 7, 12, 1, 1).r(TINTA, 11, 17, 1, 1); },
  esportes(o) { o.e(GIZ, 12, 12, 10, 10, { s: 3 }); const m = o.oval(12, 12, 9, 9); o.p(PRETO, [[12, 8, 1], [16, 11, 1], [14, 16, 1], [10, 16, 1], [8, 11, 1]], { reta: 1, s: 0, l: 0 }); for (const [a, b] of [[12, 2], [21, 9], [18, 20], [6, 20], [3, 9]]) o.b('#4d3a7c', a, b, 3, 3, m).l('#4d3a7c', [[a, b], [12, 12]], m); },
  dormir(o) { o.p(SOL, [[14, 2, 1], [9, 6], [8, 13], [12, 18], [20, 18, 1], [15, 22], [7, 21], [2, 14], [4, 6]], { s: 3 }); o.l(TINTA, [[4, 12], [6, 13], [8, 12]]); o.p(BR, [[3, 7, 1], [9, 1], [17, 2], [21, 9, 1], [15, 6], [12, 8, 1]], { s: 1 }); o.e(GIZ, 20, 11, 2.6, 2.6, { s: 1 }); o.p(GIZ, [[2, 8], [12, 7, 1], [13, 10, 1], [2, 11]], { s: 1 }); },
  agua(o) { o.p({ ...CEU, b: '#dff6fa', s: '#a8d8ea', l: '#ffffff' }, [[5, 2, 1], [19, 2, 1], [17, 21, 1], [7, 21, 1]], { reta: 1 }); o.p({ ...CEU, b: '#4fb8e8', s: '#2f86c8', l: '#a8e8ff' }, [[6, 8, 1], [18, 8, 1], [17, 20, 1], [7, 20, 1]], { reta: 1, c: 0 }); o.tubo(BR, [[13, 14], [17, 0]], 1, 1, { s: 0, l: 0 }); },
  livros(o) { o.p(CEU, reta(2, 16, 19, 6), { reta: 1, s: 1 }); o.p(SOL, reta(4, 10, 18, 6), { reta: 1, s: 1 }); o.com({ x: 12, y: 8, a: -.12 }, () => o.p(BR, reta(3, 4, 17, 6), { reta: 1, s: 1 })); o.r('#ffffff', 5, 18, 2, 2).r('#7a3226', 17, 12, 2, 2); },
  ingles(o) { o.p(MAR, [[2, 3], [17, 3], [18, 12], [9, 13], [5, 17, 1], [5, 13], [2, 12]], { s: 1 }); o.p(BR, [[9, 9], [22, 9], [22, 18], [20, 18], [20, 22, 1], [16, 18], [9, 18]], { s: 1 }); txt(o, 'hi', 7, 3, '#ffffff'); txt(o, 'oi', 12, 10, '#ffffff'); },
  curso(o) { o.p(PRETO, [[6, 11, 1], [18, 11, 1], [18, 18], [12, 20], [6, 18]], { s: 1 }); o.p(PRETO, [[12, 4, 1], [23, 10, 1], [12, 15, 1], [1, 10, 1]], { reta: 1, s: 0, l: 2 }); o.tubo(SOL, [[12, 9], [20, 11], [20, 18]], .8, .8, { s: 0 }); o.e(SOL, 20, 19, 2.2, 3, { s: 1 }); },
  habilidade(o) { o.com({ x: 12, y: 12, a: .7 }, () => { o.tubo(PAU, [[12, 12], [12, -2]], 1.6, 1.6, { s: 0 }); o.p(CARAM, [[12, 9], [16, 11], [15, 15], [18, 19], [12, 24], [6, 19], [9, 15], [8, 11]], { s: 2 }); o.b(TINTA, 12, 16, 2, 2); o.r(TINTA, 9, 20, 6, 1); }); },
  economizar(o) { o.p({ ...CEU, b: '#dff0fa', s: '#a8c8e8', l: '#ffffff' }, [[5, 6, 1], [19, 6, 1], [21, 10], [21, 20], [19, 22], [5, 22], [3, 20], [3, 10]], {}); for (const [x, y] of [[8, 19], [15, 19], [11, 15], [17, 14], [7, 14]]) o.e(SOL, x, y, 3, 3, { s: 1, c: 0 }); o.p(BR, reta(5, 2, 14, 5), { reta: 1, s: 1 }); },
  gastos(o) { o.p(PAPEL, [[3, 1, 1], [15, 1, 1], [15, 21, 1], [12, 19, 1], [9, 21, 1], [6, 19, 1], [3, 21, 1]], { reta: 1 }); for (const y of [5, 8, 11]) o.r('#a98fc0', 5, y, y === 8 ? 5 : 8, 1); o.tubo(PAU, [[19, 19], [23, 23]], 1.6, 1.6, { s: 0 }); o.e(SOL, 16, 15, 5.6, 5.6, { s: 1 }); o.b('#dff6fa', 16, 15, 3.4, 3.4).r('#ffffff', 16, 12, 2, 2); },
  reserva(o) { o.p(MAR, [[2, 4, 1], [22, 4, 1], [22, 20, 1], [2, 20, 1]], { s: 2 }); o.r(MAR.k, 5, 20, 3, 3).r(MAR.k, 17, 20, 3, 3); o.p(MAR, reta(5, 7, 14, 10), { reta: 1, s: 1 }); o.e(LT, 12, 12, 4, 4, { s: 1 }); o.l(TINTA, [[12, 9], [12, 15]]).l(TINTA, [[9, 12], [15, 12]]); },
  divida(o) { for (const [x, y, a] of [[7, 14, -.5], [17, 10, -.5]]) o.com({ x, y, a }, () => { o.p(LT, [[x - 6, y - 3], [x + 6, y - 3], [x + 6, y + 3], [x - 6, y + 3]], { s: 1 }); o.r(0, x - 3, y - 1, 6, 2); }); for (const [a, b, c, d] of [[12, 3, 11, 0], [8, 5, 5, 3], [14, 19, 16, 22], [10, 20, 9, 23]]) o.l('#fb5b52', [[a, b], [c, d]]); o.f('#ece6fb', [[10, 7], [15, 17], [13, 18], [8, 8]], 0, 1); o.f(0, [[10, 7], [15, 17], [13, 18], [8, 8]], 0, 1); },
  projeto(o) { o.p(CEU, [[1, 5, 1], [9, 5, 1], [11, 8, 1], [22, 8, 1], [22, 21, 1], [1, 21, 1]], { s: 2 }); o.p(PAPEL, reta(5, 3, 14, 10), { reta: 1, s: 1 }); o.p({ ...CEU, b: '#8fb2e6' }, [[1, 11, 1], [23, 11, 1], [21, 21, 1], [2, 21, 1]], { s: 1 }); o.t.mapa(8, 12, SETA.slice(1, 8).map(l => l.slice(1, 8)), { '#': '#ffffff' }); },
  portfolio(o) { o.p(PAU, reta(1, 3, 22, 18), { reta: 1, s: 1 }); o.r('#8fb2e6', 4, 6, 16, 12).b('#ffcf4a', 15, 9, 2, 2).f('#3fae84', [[4, 18], [9, 10], [13, 15], [16, 12], [20, 18]], 0, 1); },
  ferramenta(o) { o.com({ x: 12, y: 12, a: .8 }, () => { o.p(LT, [[9, 23], [9, 9], [6, 6], [7, 1, 1], [10, 5, 1], [14, 5, 1], [17, 1, 1], [18, 6], [15, 9], [15, 23]], { s: 2 }); }); o.com({ x: 12, y: 12, a: -.8 }, () => { o.p(SOL, reta(9, 12, 6, 11), { s: 2 }); o.r(LT.b, 11, 2, 2, 10).r(TINTA, 10, 2, 1, 10).r(TINTA, 13, 2, 1, 10); }); },
  promocao(o) { for (const [x, h, R] of [[1, 5, CEU], [8, 9, MAR], [15, 13, SOL]]) o.p(R, reta(x, 22 - h, 7, h), { reta: 1, s: 1 }); o.p(BR, [[1, 12, 1], [10, 5, 1], [8, 2, 1], [18, 0, 1], [16, 9, 1], [13, 7, 1], [3, 15, 1]], { reta: 1, s: 1 }); },
  meditar(o) { for (const [y, w, R] of [[19, 10, LT], [13, 7, PRETO], [8, 5, LT]]) o.e(R, 12, y, w, 3.6, { s: 1 }); o.p(FO, [[12, 6], [10, 2], [14, 0, 1], [15, 4]], { s: 0 }); },
  familia(o) { o.p(CEU, [[2, 22, 1], [3, 15], [8, 13], [12, 16], [12, 22, 1]], { s: 1 }); o.p(BR, [[11, 22, 1], [12, 14], [17, 12], [22, 15], [22, 22, 1]], { s: 1 }); o.e(PAU, 7, 8, 5, 5, { s: 1 }); o.e(PELE, 17, 7, 5, 5, { s: 1 }); o.p(PRETO, [[2, 7], [6, 1], [12, 5], [7, 5]], { s: 0 }); o.p(CARAM, [[12, 7], [16, 0], [22, 6], [17, 5]], { s: 0 }); for (const x of [5, 8, 15, 18]) o.r(TINTA, x, 8, 1, 2); o.f('#ffaccd', [[12, 23], [9, 19], [12, 18], [15, 19]]); },
  redes(o) { o.p(PRETO, reta(4, 1, 15, 21), { s: 1 }); o.r('#54309a', 6, 4, 11, 14); o.t.mapa(8, 7, ['#######', '.....#.', '....#..', '...#...', '..#....', '.#.....', '#######'], { '#': '#ffcf4a' }); o.r('#b8a6e4', 10, 19, 3, 1); },
  descanso(o) { o.p(LT, [[1, 5, 1], [3, 5, 1], [3, 23, 1], [1, 23, 1]], { s: 0 }); o.p(LT, [[21, 5, 1], [23, 5, 1], [23, 23, 1], [21, 23, 1]], { s: 0 }); o.p(BR, [[2, 7, 1], [12, 14], [22, 7, 1], [20, 14], [12, 20], [4, 14]], { s: 2 }); for (const x of [7, 12, 17]) o.l('#ffe07a', [[x, 11], [x, 18]]); },
  viajar(o) { o.tubo(LT, [[8, 6], [8, 2], [16, 2], [16, 6]], 1, 1, { s: 0 }); o.p(MAR, [[4, 5, 1], [20, 5, 1], [21, 21, 1], [3, 21, 1]], { s: 2 }); o.r(MAR.s, 8, 6, 1, 14).r(MAR.s, 15, 6, 1, 14); o.e(SOL, 12, 12, 3.6, 3.6, { s: 1 }); o.r(TINTA, 5, 21, 3, 2).r(TINTA, 16, 21, 3, 2); o.r('#fb5b52', 5, 16, 3, 3); },
  lugares(o) { o.p(FO, [[2, 15, 1], [9, 12, 1], [15, 14, 1], [22, 11, 1], [22, 21, 1], [15, 23, 1], [9, 21, 1], [2, 23, 1]], { reta: 1, s: 1 }); o.l('#1f5f68', [[9, 13], [9, 21]]).l('#1f5f68', [[15, 14], [15, 23]]); o.p(BR, [[12, 18, 1], [6, 9], [8, 3], [12, 1], [16, 3], [18, 9]], { s: 2 }); o.b('#ffffff', 12, 8, 2.6, 2.6); },
  hobby(o) { o.p(PAU, [[12, 3], [21, 6], [22, 14], [17, 16], [17, 20], [11, 21], [3, 17], [2, 9]], { s: 2 }); for (const [x, y, c] of [[8, 8, '#fb5b52'], [14, 6, '#ffcf4a'], [18, 10, '#25aeaa'], [6, 13, '#5e83cb']]) o.b(TINTA, x, y, 2.6, 2.6).b(c, x, y, 2, 2); o.b('#4b1f3c', 12, 16, 2, 2); },
  primeira(o) { o.com({ x: 12, y: 9, a: -.3 }, () => { o.p(BR, reta(3, 8, 16, 4), { reta: 1, s: 1 }); o.r(OURO, 10, 9, 3, 2); }); o.p(ROX, reta(4, 14, 16, 8), { reta: 1, s: 2 }); o.r(OURO, 11, 15, 3, 6); o.p(OUROM, [[17, -1, 1], [18.6, 3, 1], [23, 3.4, 1], [19.6, 6, 1], [20.8, 10, 1], [17, 8, 1], [13.2, 10, 1], [14.4, 6, 1], [11, 3.4, 1], [15.4, 3, 1]], { reta: 1, s: 1 }); },
  casa(o) { o.com({ x: 12, y: 12, a: .5 }, () => { o.tubo(PAU, [[12, 12], [12, -3]], 1.3, 1.3, { s: 0 }); o.p(BR, reta(8, 10, 8, 4), { reta: 1, s: 1 }); o.p(SOL, [[8, 14, 1], [16, 14, 1], [19, 23, 1], [5, 23, 1]], { reta: 1, s: 2 }); for (const x of [9, 12, 15]) o.l('#b4552b', [[12 + (x - 12) * .6, 16], [x, 22]]); }); o.brilho('#66d6b8', 5, 6, 1); },
  enrolada(o) { o.p(PAPEL, [[4, 2, 1], [20, 2, 1], [20, 22, 1], [4, 22, 1]], { reta: 1 }); for (const y of [12, 15, 18]) o.r('#a98fc0', 7, y, 10, 1); o.e({ ...BR }, 12, 6, 4, 4, { s: 1 }); o.r('#ffffff', 13, 4, 1, 1); o.tubo(FO, [[7, 14], [11, 18], [19, 9]], 1.4, 1.4, { s: 0 }); },
};
const { caramelo: CARAM, uva: ROX } = MAT, PELE = { k: '#5a2436', z: '#94452f', s: '#d08a5c', b: '#f4bc8c', l: '#ffdcb0', h: '#ffffff' };
export const FICHAS = Object.keys(FI);
export function ficha(id) { const k = 'f' + id; let g = feitos.get(k); if (g) return g; if (!FI[id]) id = 'enrolada'; const o = new Mesa(24, 24, 1, 2, 1); FI[id](o); feitos.set(k, g = o.fechaFino()); return g; }
