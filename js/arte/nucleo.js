// Núcleo da pixel art: uma grade de pixels com formas, sombreamento em faixas e contorno.
// Não usa DOM, para poder ser testada e fotografada em Node.
export const COR = { noite: '#10152b', roxo: '#30265f', violeta: '#8054ff', verde: '#aeff58', ouro: '#ffd54a', coral: '#ff627d', ciano: '#49d9ff', branco: '#fff7e8', tinta: '#1a1230' };

const cache = new Map();
// '#rrggbb' ou '#rrggbbaa' -> inteiro na ordem do ImageData
export function cor(h) {
  if (typeof h === 'number') return h; let v = cache.get(h);
  if (v === undefined) { const n = i => parseInt(h.slice(i, i + 2), 16); v = (((h.length > 7 ? n(7) : 255) << 24) | (n(5) << 16) | (n(3) << 8) | n(1)) >>> 0; cache.set(h, v); }
  return v;
}
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
export const mistura = (a, b, t) => { const x = rgb(a), y = rgb(b); return '#' + x.map((v, i) => Math.max(0, Math.min(255, Math.round(v + (y[i] - v) * t))).toString(16).padStart(2, '0')).join(''); };
// Cinco tons: contorno, sombra, base, luz, brilho. A sombra esfria para o roxo e a luz esquenta.
export const rampa = (b, f = 1) => [mistura(b, '#1a1038', .7), mistura(b, '#3a1f66', .36 * f), b, mistura(b, '#ffeec0', .28 * f), mistura(b, '#fffbea', .58 * f)];
export function semente(s) { let h = 2166136261; for (const c of String(s)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); h ^= h >>> 16; return (h >>> 0) / 4294967296; }; }
export const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(v => (v + .5) / 16);

export class Grade {
  constructor(w, h) { this.w = w; this.h = h; this.p = new Uint32Array(w * h); }
  limpa() { this.p.fill(0); return this; }
  le(x, y) { return x < 0 || y < 0 || x >= this.w || y >= this.h ? 0 : this.p[y * this.w + x]; }
  px(x, y, c) { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.p[y * this.w + x] = c ? cor(c) : 0; return this; }
  ret(x, y, w, h, c) { x = Math.round(x); y = Math.round(y); w = Math.round(w); h = Math.round(h); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.px(x + i, y + j, c); return this; }
  linha(x1, y1, x2, y2, c, esp = 1) {
    x1 = Math.round(x1); y1 = Math.round(y1); x2 = Math.round(x2); y2 = Math.round(y2); const dx = Math.abs(x2 - x1), dy = -Math.abs(y2 - y1), sx = x1 < x2 ? 1 : -1, sy = y1 < y2 ? 1 : -1; let e = dx + dy;
    for (;;) { if (esp === 1) this.px(x1, y1, c); else this.ret(x1 - (esp >> 1), y1 - (esp >> 1), esp, esp, c); if (x1 === x2 && y1 === y2) return this; const d = 2 * e; if (d >= dy) { e += dy; x1 += sx; } if (d <= dx) { e += dx; y1 += sy; } }
  }
  // c pode ser cor ou função (x, y, u, v) com u,v em -1..1
  elipse(cx, cy, rx, ry, c) {
    for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) { const u = (x - cx) / (rx + .25), v = (y - cy) / (ry + .25); if (u * u + v * v <= 1) { const k = typeof c === 'function' ? c(x, y, u, v) : c; if (k) this.px(x, y, k); } } return this;
  }
  // pontos [[x,y],...]; c cor ou função (x, y)
  poli(pts, c) {
    let y0 = Infinity, y1 = -Infinity; for (const [, y] of pts) { y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    for (let y = Math.ceil(y0 - .5); y <= Math.floor(y1 + .5); y++) { const xs = [], yy = Math.min(y1 - .001, Math.max(y0 + .001, y)); for (let i = 0; i < pts.length; i++) { const [ax, ay] = pts[i], [bx, by] = pts[(i + 1) % pts.length]; if ((ay <= yy) !== (by <= yy)) xs.push(ax + (yy - ay) / (by - ay) * (bx - ax)); } xs.sort((a, b) => a - b); for (let i = 0; i + 1 < xs.length; i += 2) for (let x = Math.round(xs[i]); x <= Math.round(xs[i + 1]); x++) { const k = typeof c === 'function' ? c(x, y) : c; if (k) this.px(x, y, k); } } return this;
  }
  // membro arredondado com volume; R = rampa de 5 tons; luz de cima e da esquerda
  capsula(x1, y1, x2, y2, r1, r2, R) {
    const dx = x2 - x1, dy = y2 - y1, L = dx * dx + dy * dy || 1, m = Math.max(r1, r2) + 1;
    for (let y = Math.floor(Math.min(y1, y2) - m); y <= Math.max(y1, y2) + m; y++) for (let x = Math.floor(Math.min(x1, x2) - m); x <= Math.max(x1, x2) + m; x++) { const t = Math.max(0, Math.min(1, ((x - x1) * dx + (y - y1) * dy) / L)), r = r1 + (r2 - r1) * t, ex = x - x1 - dx * t, ey = y - y1 - dy * t; if (ex * ex + ey * ey <= r * r + .3) { const l = (-ex * .8 - ey * .45) / r; this.px(x, y, typeof R === 'string' ? R : R[l > .5 ? 3 : l > -.35 ? 2 : 1]); } } return this;
  }
  // desenho por letras: mapa {letra: cor}; '.' e ' ' são vazios
  mapa(x, y, linhas, cores, espelho) { linhas.forEach((l, j) => { for (let i = 0; i < l.length; i++) { const k = cores[l[i]]; if (k) this.px(x + (espelho ? l.length - 1 - i : i), y + j, k); } }); return this; }
  // cola outra grade; op: {espelho, tinge: cor, so: só onde já há pixel, atras: só onde não há}
  cola(g, dx = 0, dy = 0, op = {}) {
    dx = Math.round(dx); dy = Math.round(dy); for (let y = 0; y < g.h; y++) for (let x = 0; x < g.w; x++) { const v = g.p[y * g.w + (op.espelho ? g.w - 1 - x : x)]; if (!v) continue; const X = x + dx, Y = y + dy; if (X < 0 || Y < 0 || X >= this.w || Y >= this.h) continue; const i = Y * this.w + X; if (op.so && !this.p[i]) continue; if (op.atras && this.p[i]) continue; this.p[i] = op.tinge ? cor(op.tinge) : v; } return this;
  }
  // contorno externo de 1 px
  contorno(c = COR.tinta, diagonal = false) { const s = this.p.slice(), w = this.w, h = this.h, k = cor(c), em = (x, y) => x >= 0 && y >= 0 && x < w && y < h && s[y * w + x]; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x; if (s[i]) continue; if (em(x - 1, y) || em(x + 1, y) || em(x, y - 1) || em(x, y + 1) || (diagonal && (em(x - 1, y - 1) || em(x + 1, y - 1) || em(x - 1, y + 1) || em(x + 1, y + 1)))) this.p[i] = k; } return this; }
  troca(de, para) { const a = cor(de), b = para ? cor(para) : 0; for (let i = 0; i < this.p.length; i++) if (this.p[i] === a) this.p[i] = b; return this; }
  // céu ou parede em degradê pontilhado: cores de cima para baixo
  degrade(x, y, w, h, cores, passos = cores.length * 3) { const n = cores.length - 1, P = []; for (let i = 0; i <= passos; i++) { const v = i / passos * n, k = Math.min(n - 1, Math.floor(v)); P.push(cor(mistura(cores[k], cores[k + 1], v - k))); } for (let j = 0; j < h; j++) { const v = j / Math.max(1, h - 1) * passos; for (let i = 0; i < w; i++) this.px(x + i, y + j, P[Math.min(passos, Math.floor(v) + (v % 1 > BAYER[(j & 3) * 4 + (i & 3)] ? 1 : 0))]); } return this; }
  copia() { const g = new Grade(this.w, this.h); g.p.set(this.p); return g; }
  // só no navegador
  tela() { const c = document.createElement('canvas'); c.width = this.w; c.height = this.h; c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(this.p.buffer.slice(0)), this.w, this.h), 0, 0); return c; }
}
