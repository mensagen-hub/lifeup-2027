// Tela: a superfície de pintura do mundo. Sem suavização, sem DOM: roda no navegador e no Node.
// Imagem = { w, h, p: Uint32Array } na ordem do ImageData, igual à Grade antiga.
const memo = new Map();
export function cor(h) { if (typeof h === 'number') return h >>> 0; let v = memo.get(h); if (v === undefined) { const n = parseInt(h.slice(1, 7), 16); v = (0xff000000 | ((n & 255) << 16) | (n & 0xff00) | (n >> 16)) >>> 0; memo.set(h, v); } return v; }
export const rgb = c => { c = cor(c); return [c & 255, (c >> 8) & 255, (c >> 16) & 255]; };
const li = v => v < 0 ? 0 : v > 255 ? 255 : v | 0;
export const junta = (r, g, b) => (0xff000000 | (li(b) << 16) | (li(g) << 8) | li(r)) >>> 0;
export const mistura = (a, b, k) => { a = cor(a); b = cor(b); const f = s => { const u = (a >> s) & 255; return u + (((b >> s) & 255) - u) * k + .5; }; return junta(f(0), f(8), f(16)); };
export const lim = (v, a, b) => Math.max(a, Math.min(b, v));
const B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(v => (v + .5) / 16);
export const bayer = (x, y) => B4[(y & 3) * 4 + (x & 3)];
export function sorteio(s = 7) { return () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; }; }

export class Tela {
  constructor(w, h, fundo) { this.w = w; this.h = h; this.p = new Uint32Array(w * h); if (fundo) this.p.fill(cor(fundo)); }
  limpa() { this.p.fill(0); return this; }
  copia() { const t = new Tela(this.w, this.h); t.p.set(this.p); return t; }
  le(x, y) { return x >= 0 && y >= 0 && x < this.w && y < this.h ? this.p[y * this.w + x] : 0; }
  px(x, y, c) { x |= 0; y |= 0; if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.p[y * this.w + x] = c ? cor(c) : 0; return this; }
  // soma de luz por transparência: k de 0 a 1
  vela(x, y, c, k) { x |= 0; y |= 0; if (x < 0 || y < 0 || x >= this.w || y >= this.h) return; const i = y * this.w + x; if (this.p[i] >>> 24) this.p[i] = mistura(this.p[i], c, k); }
  ret(x, y, w, h, c) { x = Math.round(x); y = Math.round(y); const x1 = Math.min(this.w, x + Math.round(w)), y1 = Math.min(this.h, y + Math.round(h)); x = Math.max(0, x); y = Math.max(0, y); if (x1 <= x) return this; const v = c ? cor(c) : 0; for (; y < y1; y++) this.p.fill(v, y * this.w + x, y * this.w + x1); return this; }
  linha(x0, y0, x1, y1, c) { x0 = Math.round(x0); y0 = Math.round(y0); x1 = Math.round(x1); y1 = Math.round(y1); const dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1; let e = dx + dy; for (;;) { this.px(x0, y0, c); if (x0 === x1 && y0 === y1) return this; const f = 2 * e; if (f >= dy) { e += dy; x0 += sx; } if (f <= dx) { e += dx; y0 += sy; } } }
  // disco pintado direto, sem máscara. c = cor ou função (x, y, d) com d = distância normalizada ao quadrado
  disco(cx, cy, rx, ry, c) { for (let y = Math.max(0, Math.floor(cy - ry)); y <= Math.min(this.h - 1, cy + ry); y++) for (let x = Math.max(0, Math.floor(cx - rx)); x <= Math.min(this.w - 1, cx + rx); x++) { const d = ((x + .5 - cx) / rx) ** 2 + ((y + .5 - cy) / ry) ** 2; if (d <= 1) { const v = typeof c === 'function' ? c(x, y, d) : c; if (v) this.p[y * this.w + x] = cor(v); } } return this; }
  // desenho por letras; '.' e ' ' são vazios
  mapa(x, y, linhas, pal, espelha) { for (let j = 0; j < linhas.length; j++) { const l = linhas[j]; for (let i = 0; i < l.length; i++) { const c = pal[l[i]]; if (c) this.px(espelha ? x + l.length - 1 - i : x + i, y + j, c); } } return this; }
  // cola outra imagem. op: { espelha, rec: [x0, y0, x1, y1] (só dentro), alfa }
  cola(o, X = 0, Y = 0, op = {}) {
    X = Math.round(X); Y = Math.round(Y); const [rx0, ry0, rx1, ry1] = op.rec || [0, 0, this.w, this.h], x0 = Math.max(0, rx0, X), x1 = Math.min(this.w, rx1, X + o.w), y0 = Math.max(0, ry0, Y), y1 = Math.min(this.h, ry1, Y + o.h), d = this.p, s = o.p;
    for (let y = y0; y < y1; y++) { let i = y * this.w + x0, k = (y - Y) * o.w + (op.espelha ? o.w - 1 - (x0 - X) : x0 - X); const v = op.espelha ? -1 : 1; for (let x = x0; x < x1; x++, i++, k += v) { const c = s[k]; if (c) d[i] = op.alfa ? mistura(d[i], c, op.alfa) : c; } } return this;
  }
  // fundo inteiro do mesmo tamanho: cópia direta
  fundo(o) { this.p.set(o.p); return this; }
  // máscaras: um byte por pixel
  pinta(m, c, onde) { c = c ? cor(c) : 0; for (let i = 0; i < m.length; i++) if (m[i] && (!onde || onde[i])) this.p[i] = c; return this; }
  mascara() { const m = new Uint8Array(this.p.length); for (let i = 0; i < m.length; i++) m[i] = this.p[i] ? 1 : 0; return m; }
  // recorta um pedaço
  pedaco(x, y, w, h) { return new Tela(w, h).cola(this, -x, -y); }
  // só no navegador
  tela() { const c = document.createElement('canvas'); c.width = this.w; c.height = this.h; c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(this.p.buffer.slice(0)), this.w, this.h), 0, 0); return c; }
}

/* ---------- formas ---------- */
// curva por pontos [x, y, quina?]; aberta = traço, fechada = silhueta
export function curva(pts, aberta) {
  const n = pts.length, r = [], tan = (i, sai) => { const a = pts[(i - 1 + n) % n], b = pts[i], c = pts[(i + 1) % n]; if (b[2] || (aberta && (i === 0 || i === n - 1))) return sai ? [c[0] - b[0], c[1] - b[1]] : [b[0] - a[0], b[1] - a[1]]; return [(c[0] - a[0]) / 2, (c[1] - a[1]) / 2]; };
  for (let i = 0; i < (aberta ? n - 1 : n); i++) { const p = pts[i], q = pts[(i + 1) % n], t0 = tan(i, 1), t1 = tan((i + 1) % n, 0), L = Math.max(2, Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / 1.5)); for (let k = 0; k < L; k++) { const t = k / L, t2 = t * t, t3 = t2 * t, a = 2 * t3 - 3 * t2 + 1, b = t3 - 2 * t2 + t, c = -2 * t3 + 3 * t2, d = t3 - t2; r.push([a * p[0] + b * t0[0] + c * q[0] + d * t1[0], a * p[1] + b * t0[1] + c * q[1] + d * t1[1]]); } }
  if (aberta) r.push(pts[n - 1]); return r;
}
export function poligono(t, pts) {
  const { w, h } = t, m = new Uint8Array(w * h), n = pts.length; let y0 = h, y1 = 0; for (const p of pts) { y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }
  for (let y = Math.max(0, Math.floor(y0)); y <= Math.min(h - 1, Math.ceil(y1)); y++) { const yc = y + .5, xs = []; for (let i = 0; i < n; i++) { const a = pts[i], b = pts[(i + 1) % n]; if ((a[1] <= yc) !== (b[1] <= yc)) xs.push(a[0] + (yc - a[1]) / (b[1] - a[1]) * (b[0] - a[0])); } xs.sort((a, b) => a - b); for (let i = 0; i + 1 < xs.length; i += 2) for (let x = Math.max(0, Math.ceil(xs[i] - .5)); x < Math.min(w, Math.ceil(xs[i + 1] - .5)); x++) m[y * w + x] = 1; }
  return m;
}
export const forma = (t, pts) => poligono(t, curva(pts));
export const elipse = (t, cx, cy, rx, ry) => { const m = new Uint8Array(t.w * t.h); for (let y = Math.max(0, Math.floor(cy - ry)); y <= Math.min(t.h - 1, cy + ry); y++) for (let x = Math.max(0, Math.floor(cx - rx)); x <= Math.min(t.w - 1, cx + rx); x++) if (((x + .5 - cx) / rx) ** 2 + ((y + .5 - cy) / ry) ** 2 <= 1) m[y * t.w + x] = 1; return m; };
export const borda = (m, w) => { const r = new Uint8Array(m.length); for (let i = 0; i < m.length; i++) if (m[i]) { const x = i % w; if (!m[i - w] || !m[i + w] || x === 0 || x === w - 1 || !m[i - 1] || !m[i + 1]) r[i] = 1; } return r; };
export const cresce = (m, w, n = 1) => { for (let k = 0; k < n; k++) { const r = m.slice(); for (let i = 0; i < m.length; i++) if (m[i]) { const x = i % w; if (x) r[i - 1] = 1; if (x < w - 1) r[i + 1] = 1; if (i >= w) r[i - w] = 1; if (i + w < m.length) r[i + w] = 1; } m = r; } return m; };
export const une = (...ms) => { const r = ms[0].slice(); for (const m of ms) for (let i = 0; i < r.length; i++) if (m[i]) r[i] = 1; return r; };
export const desloca = (m, w, dx, dy) => { const r = new Uint8Array(m.length), h = m.length / w; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (m[y * w + x]) { const a = x + dx, b = y + dy; if (a >= 0 && b >= 0 && a < w && b < h) r[b * w + a] = 1; } return r; };
export function traco(t, pts, c, onde) { const q = curva(pts, true); let a = q[0]; for (const b of q.slice(1)) { const n = Math.max(1, Math.round(Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1])))); for (let i = 0; i <= n; i++) { const x = Math.round(a[0] + (b[0] - a[0]) * i / n), y = Math.round(a[1] + (b[1] - a[1]) * i / n); if (x >= 0 && y >= 0 && x < t.w && y < t.h && (!onde || onde[y * t.w + x])) t.p[y * t.w + x] = cor(c); } a = b; } }
/* Peça em acetato: silhueta + sombras e luzes recortadas + dobras + contorno do próprio material.
   R = { k contorno, z sombra funda, s sombra, b base, l luz, h brilho }; o = { s, l, h, z: listas de formas, d: traços } */
export function peca(t, pts, R, o = {}) {
  const m = o.mascara || (o.reta ? poligono(t, pts) : forma(t, pts)), por = (l, c) => { for (const q of l || []) t.pinta(forma(t, q), c, m); };
  t.pinta(m, R.b); por(o.l, R.l); por(o.s, R.s); por(o.h, R.h); por(o.z, R.z); for (const d of o.d || []) traco(t, d, d.c || R.z || R.k, m); if (o.k !== 0) t.pinta(borda(m, t.w), R.k); return m;
}
// caixa reta com luz em cima e à direita, sombra embaixo e à esquerda
export function caixa(t, x, y, w, h, R) { t.ret(x, y, w, h, R.k).ret(x + 1, y + 1, w - 2, h - 2, R.b).ret(x + 1, y + 1, w - 2, 1, R.l).ret(x + w - 2, y + 1, 1, h - 2, R.l).ret(x + 1, y + h - 2, w - 2, 1, R.s).ret(x + 1, y + 2, 1, h - 3, R.s); return t; }
// filete de luz na beira: cima e direita acendem; a esquerda pega o céu
export function filete(t, luz, ceu) { const w = t.w, m = t.mascara(), s = t.p.slice(); for (let y = 0; y < t.h; y++) for (let x = 0; x < w; x++) { const i = y * w + x; if (!m[i]) continue; const cima = y && m[i - w], dir = x < w - 1 && m[i + 1]; if (!cima || (dir && !(x < w - 2 && m[i + 2]))) t.p[i] = cor(luz); else if (ceu && x > 1 && m[i - 1] && !m[i - 2]) t.p[i] = mistura(s[i], ceu, .5); } return t; }

/* ---------- materiais ---------- */
export const TINTA = '#3a1a5c';
export const MAT = {
  mar: { k: '#143058', z: '#175073', s: '#1b7f93', b: '#25aeaa', l: '#66d6b8', h: '#c2f3c9' }, uva: { k: '#2a1748', z: '#3a2563', s: '#4d3482', b: '#6b4ba6', l: '#8f6cc4', h: '#c0a0e0' },
  brasa: { k: '#64183e', z: '#97214a', s: '#cc3450', b: '#fb5b52', l: '#ff8f66', h: '#ffc894' }, giz: { k: '#4f2c5c', z: '#8a6aa0', s: '#bda3cb', b: '#efe2ee', l: '#ffffff', h: '#ffffff' },
  sol: { k: '#7a3226', z: '#b4552b', s: '#e58a2c', b: '#ffc244', l: '#ffe07a', h: '#fff6bf' }, ceu: { k: '#1c2358', z: '#2b3a7c', s: '#3f5aa6', b: '#5e83cb', l: '#8fb2e6', h: '#cde3f8' },
  pau: { k: '#4b1f3c', z: '#6e3046', s: '#96504e', b: '#c67c5c', l: '#eaa878', h: '#ffd2a0' }, folha: { k: '#1c4a55', z: '#1f5f68', s: '#23787a', b: '#3fae84', l: '#a4e07a', h: '#e0f0a0' },
  barro: { k: '#5a2436', z: '#8a3c3e', s: '#b85846', b: '#ea8258', l: '#ffb27e', h: '#ffd9ae' }, creme: { k: '#5a2436', z: '#b98468', s: '#e2b98f', b: '#ffeccb', l: '#ffffff', h: '#ffffff' },
  caramelo: { k: '#5a2436', z: '#94452f', s: '#c56a35', b: '#ee9f4c', l: '#ffc777', h: '#ffe7b0' }, orelha: { k: '#4a1c30', z: '#6b2c2c', s: '#87402e', b: '#ad5a35', l: '#cf7c47', h: '#ffc777' },
  rosa: { k: '#6a1a58', z: '#94307a', s: '#c44f98', b: '#f07cb4', l: '#ffaccd', h: '#ffdcea' }, lata: { k: '#33265e', z: '#54478a', s: '#8279b4', b: '#b6b2dc', l: '#dedcf4', h: '#ffffff' },
};
export const SETA = ['....#....', '...###...', '..#####..', '.#######.', '#########', '...###...', '...###...', '...###...', '...###...'];
export const MARCA = ['...........KK....', '..........KYYK...', '.........KYYYYK..', '........KYYYYYYK.', 'KKKKK..KYYYYYYYYK', 'KYYYK..KKKYYYYKKK', 'KYYYK....KYYYYK..', 'KYYYK....KYYYYK..', 'KYYYK....KYYYYK..', 'KYYYK....KYYYYK..', 'KYYYYKKKKYYYYOK..', '.KYYYYYYYYYYOK...', '..KOOOOOOOOOK....', '...KKKKKKKKK.....'];
