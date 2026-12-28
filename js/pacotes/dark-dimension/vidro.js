// O que o castelo inteiro usa: luz por senha, céu que mora dentro das coisas e vidro vulcânico lapidado.
import { TIPOS } from '../../boneco/materiais.js';
import { QUADROS, pose } from '../../boneco/poses.js';
import { filho, norma } from '../../boneco/motor.js';
import { bayer } from '../../mundo/tela.js';
const { sin, cos, abs, min, max, PI, floor, round, hypot } = Math;
export const P = { obs: '#4b3f78', vel: '#5a3f8f', vinho: '#7a2450', lilas: '#c09bff', gelo: '#8fd8e8', lua: '#f4e9c8', couro: '#5a4a8a', tinta: '#3a2468', giz: '#ede4ff' };
export const n32 = h => { const n = parseInt(h.slice(1), 16); return (0xff000000 | (n & 255) << 16 | n & 0xff00 | n >> 16) >>> 0; };
// n cores que o olho não separa: o gancho troca cada uma a cada instante, como paleta de fliperama
export const familia = (h, n) => { const v = parseInt(h.slice(1), 16); return Array.from({ length: n }, (_, i) => '#' + ((v & 0xf8f8f8) + ((i & 7) << 16) + ((i >> 3 & 7) << 8)).toString(16).padStart(6, '0')); };
export const cicla = (im, x, y, tab, x0 = 60, y0 = 150) => { const a = max(0, round(x - x0)), b = min(im.w, round(x + x0)), c = max(0, round(y - y0)), d = min(im.h, round(y + 6)), p = im.p, f = typeof tab === 'function'; for (let j = c; j < d; j++) for (let i = j * im.w + a, X = a; X < b; i++, X++) { const v = f ? tab(p[i], X - x, j - y) : tab.get(p[i]); if (v !== undefined) p[i] = v; } };
export const liso = (c, cor) => c.mat(cor, 'chapado');
export const fase = c => { const n = QUADROS[c.anim] || 8; return ((c.quadro % n + n) % n) / n; };
const mudo = { sombra() {}, malha() {}, bola() {} };
// põe o esqueleto na pose do quadro e devolve onde um ponto cai na imagem
export function acha(b, op, x, y) {
  const g = b.P, q = op.quadro | 0; let p = op.pose && typeof op.pose === 'object' ? op.pose : pose(op.anim, q); b.esqueleto(mudo, p, { giro: (op.giro || 0) + (p.vira || 0), pos: [p.dx || 0, 0, 0] }); b.P = g;
  const c = cos(.15), s = sin(.15); return Object.assign(v => [round(x + v[0]), round(y - 2 - (v[1] * c - v[2] * s)), v[1] * s + v[2] * c], { p });
}
/* ---------- céu de dentro: preso na tela, não no corpo. Quem se mexe é a janela ---------- */
export const CEU = ['#261a62', '#2f2074', '#3b288a', '#4a329e', '#5f3fb2', '#7a52c4', '#cdb4fc', '#fff6dc'];
const furo = (a, b) => { const v = sin(a * 127.1 + b * 311.7) * 43758.5453; return v - floor(v); };
export function ceuDe(x, y, t = 0) {
  const X = x + 300 + t * 1.1, Y = y + 300 + t * .4, a = floor(X / 9), b = floor(Y / 9), h = furo(a, b); if (h > .42) { const u = X - a * 9 - 1 - floor(furo(b, a) * 7), v = Y - b * 9 - 1 - floor(furo(a + 5, b) * 7), g = h > .9, d = abs(floor(u)) + abs(floor(v)); if (d === 0) return g || h > .7 ? 7 : 6; if (g && d === 1) return 6; }
  const k = 1.1 + (y + 118) / 46 + sin(X * .052 + Y * .03) * .7 + sin(X * .021 - Y * .066 + 2) * 1; return max(0, min(5, floor(k + bayer(x & 3, y & 3) * .8 - .4)));
}
export const matCeu = c => { const M = CEU.map(h => liso(c, h)); return (i, Q) => M[ceuDe(i % Q.w - Q.ox | 0, (i / Q.w | 0) - Q.oy | 0, c.t || 0)]; };
const CS = new Set(CEU.map(n32)), CN = CEU.map(n32);
export const giraCeu = (im, x, y, t, x0 = 78, y0 = 150) => cicla(im, x, y, (v, a, b) => CS.has(v) ? CN[ceuDe(round(a), round(b), t)] : undefined, x0, y0);

/* ---------- materiais ---------- */
const tri = l => l.map(h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)));
// veludo: escuro de frente, aceso na beira, como pano de verdade
TIPOS['dd-veludo'] = c => { const b = c === P.vel ? { r: tri(['#2a1a58', '#3a2674', '#4c348c', '#5f45a4', '#7c60c8', '#b69cf0']) } : TIPOS.normal(c); return { ...b, lim: [-.6, .1, .6, .95], fx: (nx, ny, nz, u, v, f) => nz < .42 && f > 1 ? min(5, f + 1) : f }; };
const TOM = [['#271a54', '#342a71', '#3f3482', '#4a3d94', '#5a4dab', '#7667c8'], ['#271a54', '#403685', '#4f459f', '#6054b3', '#7769cc', '#988ae8'], ['#271a54', '#54489f', '#6a5eba', '#8274d2', '#9b8fe7', '#beb3fa'], ['#2f2164', '#7064be', '#8d82d9', '#aaa1ef', '#c7c0fd', '#e5e0ff'], ['#33407c', '#5fa8cc', '#7cd0ea', '#96e6f8', '#c0f6ff', '#f4ffff']];
for (let i = 0; i < 5; i++) TIPOS['dd-v' + i] = () => ({ r: tri(TOM[i]), semAro: 0 });
export const vidros = c => TOM.map((_, i) => c.mat('v' + i, 'dd-v' + i));
// couro que não vira cinza na luz lilás
TIPOS['dd-couro'] = () => ({ r: tri(['#21174a', '#2e2166', '#3e2f80', '#4f3e98', '#6b57b8', '#a08cec']), lim: [-.3, .26, .66, .84] });
TIPOS['dd-bota'] = () => ({ r: tri(['#251a52', '#392878', '#4d389a', '#644cb8', '#8a72de', '#cdbcff']), lim: [-.3, .2, .6, .8] });
const LZ = norma([-.55, .72, .42]);
// chapa lapidada: cada lado do contorno vira um corte que sobe até o ápice. pts em xy do osso, convexo
export function lasca(c, b, pts, g, o = {}) {
  const V = vidros(c), n = pts.length; if (pts.reduce((s, p, i) => { const q = pts[(i + 1) % n]; return s + p[0] * q[1] - q[0] * p[1]; }, 0) < 0) pts = pts.slice().reverse();
  const cx = pts.reduce((s, p) => s + p[0], 0) / n + (o.ax || 0), cy = pts.reduce((s, p) => s + p[1], 0) / n + (o.ay || 0), R = b.R, E = pts.map((p, i) => { const q = pts[(i + 1) % n], l = hypot(q[0] - p[0], q[1] - p[1]) || 1, nx = (q[1] - p[1]) / l, ny = (p[0] - q[0]) / l, N = norma([nx * .62, ny * .62, .8]), w = [R[0] * N[0] + R[1] * N[1] + R[2] * N[2], R[3] * N[0] + R[4] * N[1] + R[5] * N[2], R[6] * N[0] + R[7] * N[1] + R[8] * N[2]], d = w[0] * LZ[0] + w[1] * LZ[1] + abs(w[2]) * LZ[2]; return { p, nx, ny, H: (cx - p[0]) * -nx + (cy - p[1]) * -ny || 1, d }; });
  c.placa(b, pts, o.esp || 1.6, { mat: V[1], g, chanfro: .3, forte: o.forte, pinta: (u, v, i, Q) => { const [x, y] = Q.local(i, b); let m = 9, m2 = 9, k = 0, dist = 9; for (let j = 0; j < n; j++) { const e = E[j], D = -((x - e.p[0]) * e.nx + (y - e.p[1]) * e.ny), q = D / e.H; if (q < m) { m2 = m; m = q; k = j; dist = D; } else if (q < m2) m2 = q; } const e = E[k], s = e.d; if (dist < 1.15 && s > .5) return V[4]; const f = s > .86 ? 3 : s > .7 ? 2 : s > .34 ? 1 : 0; return m2 - m < .06 && m > .2 ? V[min(3, f + 1)] : V[f]; } });
}
// cristal: prisma de n lados que afina; ponta dos dois lados se solto
export function cristal(c, b, r, h, g, o = {}) {
  const V = vidros(c), n = o.n || 5, R = b.R, L = Array.from({ length: n }, (_, i) => { const a = (i + .5) / n * 2 * PI - PI, N = [sin(a) * .96, .28, cos(a) * .96]; return (R[0] * N[0] + R[1] * N[1] + R[2] * N[2]) * LZ[0] + (R[3] * N[0] + R[4] * N[1] + R[5] * N[2]) * LZ[1] + (R[6] * N[0] + R[7] * N[1] + R[8] * N[2]) * LZ[2]; });
  c.torno(b, [[o.dupla ? -h * .36 : -1, .1, .1, 2], [o.dupla ? 0 : -.9, r, r * (o.ach || 1), 2], [h * .3, r * .96, r * .96 * (o.ach || 1), 2], [h * .62, r * .66, r * .66 * (o.ach || 1), 2], [h, .1, .1, 2]], { mat: V[1], g, lados: n * 3, pinta: (u, v) => { const q = ((u + .5) * n % n + n) % n, k = floor(q), f = q - k, s = L[k]; if ((f < .14 && s > L[(k + n - 1) % n] || f > .86 && s > L[(k + 1) % n]) && s > .1) return V[4]; return V[s > .8 ? 3 : s > .52 ? 2 : s > .1 ? 1 : 0]; } });
}
export { filho };
