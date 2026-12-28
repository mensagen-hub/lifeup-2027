// Ouro da casa: sombra vinho, corte de horizonte, reflexo verde-água da piscina e brilho só na quina.
// Aqui ficam os materiais do pacote e o que roupas, cena, extras e pet dividem.
import { TIPOS, fixa } from '../../boneco/materiais.js';
import { rampa } from '../../boneco/cor.js';
import { Palco, rot, gira } from '../../boneco/motor.js';
import { Corpo } from '../../boneco/corpo.js';
import { pose } from '../../boneco/poses.js';
import { Tela } from '../../mundo/tela.js';
import '../../boneco/brilhos.js';
const { sin, cos, abs, floor, max, min, PI, round } = Math;

// linha, vinho fundo, vinho, cobre, ouro, luz, brilho, verde-água
export const OURO = ['#4a1a36', '#74304a', '#a34f42', '#d2832b', '#f2b233', '#ffd964', '#fff8d0', '#bfe6b4'];
// escuro usa m.n; o corte mora na normal, então o reflexo corre quando o corpo gira
const corte = (nx, ny, nz, f) => {
  const k = ny * 1.02 - nx * .34 + (nz < .5 ? .04 : 0);
  let q = k > .93 ? 4 : k > .72 ? 5 : k > .58 ? 6 : k > .2 ? 5 : k > -.14 ? 4 : k > -.27 ? 1 : k > -.44 ? 3 : k > -.6 ? 4 : k > -.76 ? 2 : k > -.88 ? 7 : 2;
  return f < 2 && q > 3 && q < 7 ? q - 1 : q;
};
Object.assign(TIPOS, {
  glouro: () => ({ r: fixa(OURO), fx: (nx, ny, nz, u, v, f) => corte(nx, ny, nz, f) }),
  // chapa: ouro quase plano (placa, pena, letra). O corte vem da posição na peça e não da normal
  glchapa: () => ({ r: fixa(OURO), fx: (nx, ny, nz, u, v, f) => { if (nz < .55) return corte(nx, ny, nz, f); const k = v * 1.5 - u * .7 + nx * .8 + ny * .5; return k > 1.3 ? 5 : k > 1.12 ? 6 : k > .72 ? 5 : k > .56 ? 4 : k > .44 ? 2 : k > .1 ? 4 : 3; } }),
  // seta: três faixas limpas, para ler de longe
  glseta: () => ({ r: fixa(OURO), fx: (nx, ny, nz, u, v, f) => nz < .5 && ny < .2 ? 2 : v > .8 ? 6 : v > .42 ? (u < -.06 ? 6 : 5) : v > .34 ? 3 : u < 0 ? 5 : 4 }),
  // fio de bordado: relevo em diagonal
  glfio: () => ({ r: fixa(OURO), fx: (nx, ny, nz, u, v, f, t, x, y) => f < 2 ? 3 : f === 2 ? 4 : (x + y * 2) % 4 ? 5 : f > 3 ? 6 : 4 }),
  // veludo: acende na beira e afunda no meio
  glveludo: c => ({ r: rampa(c, { contraste: 1.25 }), fx: (nx, ny, nz, u, v, f) => { const e = 1 - abs(nz); return f < 2 ? (e > .7 ? 2 : 1) : e > .82 ? 5 : e > .6 ? 4 : e > .34 ? 3 : f > 3 ? 3 : 2; } }),
});
export const VINHO = '#7a2f6b', AMEIXA = '#46305a', AGUA = '#9fe8dc', CREME = '#fff0cf';
export const ouro = (c, o) => c.mat('ouro', 'glouro', o), chapa = (c, o) => c.mat('ouro', 'glchapa', o);

// ---------- recado entre os módulos: quem já apareceu na tela agora há pouco
export const VISTO = { trono: new WeakMap(), pet: new WeakMap(), senta: new WeakMap() };
export const marca = (q, T, t) => VISTO[q].set(T.p.buffer, t);
export const viu = (q, T, t, s = .6) => { const v = VISTO[q].get(T.p.buffer); return v !== undefined && abs(t - v) < s; };

// ---------- esqueleto fora do quadro, para o efeito saber onde está a mão, o pé e o peito
const SEM = { sombra() {} }, CP = cos(.15), SP = sin(.15), ossoMemo = new WeakMap();
export function ossos(b, op = {}) {
  const k = [op.anim, op.quadro, round((op.giro || 0) * 40)].join(), m = ossoMemo.get(b); if (m?.k === k) return m.c;
  const p = op.pose && typeof op.pose === 'object' ? op.pose : pose(op.anim || 'parado', op.quadro | 0), c = m?.c || new Corpo(b.v); c.v = b.v; c.med = b.med; c.esqueleto(SEM, p, { giro: (op.giro || 0) + (p.vira || 0), pos: [p.dx || 0, 0, 0] }); c.tela = q => [q[0], -2 - (q[1] * CP - q[2] * SP), q[1] * SP + q[2] * CP]; ossoMemo.set(b, { k, c }); return c;
}

// ---------- forno: monta(c) em 3D vira imagem. w, h, pés em (x, y)
const fornos = new Map();
export function forno(w, h, x, y, { giro = 0, inc = .15, esc = 1, luz, t = 0, eixo = 0 } = {}, monta) {
  const k = w + '|' + h + '|' + x + '|' + y; let P = fornos.get(k); if (!P) { if (fornos.size > 12) fornos.clear(); fornos.set(k, P = new Palco(w, h, x, y)); }
  P.inc = inc; P.esc = esc; P.aperta = P.touca = null; P.limpa(); const c = new Corpo({ corpo: 1, pele: 3, rosto: 0, acess: [] }); c.P = P; c.t = t; c.quadro = 0; c.raiz = { R: rot(eixo, giro, 0), p: [0, 0, 0] }; monta(c);
  const im = new Tela(w, h); im.p.set(P.pinta(luz, c.M.l, t)); return im;
}
// corta a sobra e guarda onde fica o pé: { w, h, p, x, y }
export function apara(g, px, py) {
  let a = g.w, b = -1, c = g.h, d = -1; for (let y = 0, i = 0; y < g.h; y++) for (let x = 0; x < g.w; x++, i++) if (g.p[i]) { if (x < a) a = x; if (x > b) b = x; if (y < c) c = y; if (y > d) d = y; }
  if (b < a) return Object.assign(new Tela(1, 1), { x: 0, y: 0 }); const r = g.pedaco ? g.pedaco(a, c, b - a + 1, d - c + 1) : new Tela(b - a + 1, d - c + 1).cola(g, -a, -c); r.x = a - px; r.y = c - py; return r;
}
export const poe = (T, g, x, y, op) => T.cola(g, round(x) + g.x, round(y) + g.y, op);

// ---------- ouro em 2D: barra, filete, moeda e estrelinha
export const G = OURO;
export function fagulha(T, x, y, k = 1, c = '#fff8d0') { x = round(x); y = round(y); if (k > .75) { T.px(x, y, '#ffffff').px(x - 1, y, c).px(x + 1, y, c).px(x, y - 1, c).px(x, y + 1, c).px(x - 2, y, G[5]).px(x + 2, y, G[5]).px(x, y - 2, G[5]).px(x, y + 2, G[5]); if (k > .92) T.px(x, y - 3, G[4]).px(x, y + 3, G[4]).px(x - 3, y, G[4]).px(x + 3, y, G[4]); } else if (k > .4) T.px(x, y, '#ffffff').px(x - 1, y, G[5]).px(x + 1, y, G[5]).px(x, y - 1, G[5]).px(x, y + 1, G[5]); else if (k > .12) T.px(x, y, c); }
// moeda que gira; r até 5, k = volta de 0 a 1, choco = moeda de chocolate com a seta
export function moeda(T, x, y, r, k, choco) {
  const q = cos(k * 2 * PI), w = max(.9, abs(q) * r), a = abs(q); x += .001; T.disco(x + .5, y + .5, w + 1.1, r + 1.1, G[0]);
  T.disco(x + .5, y + .5, w, r, (i, j) => { const u = (i + .5 - x - .5) / w, v = (j - y) / r; if (a < .3) return v < -.2 ? G[6] : G[3]; const d = (u * u + v * v); if (d > .62) return u + v < -.5 ? G[6] : u + v > .7 ? G[2] : G[4]; return u - v * .6 > .1 ? G[4] : G[5]; });
  if (choco !== 0 && a > .72 && r >= 4) T.mapa(round(x) - 2, round(y) - 1, ['..k..', '.kkk.', 'kkkkk'], { k: G[2] });
}
// moeda deitada, para monte e piso
export function deitada(T, x, y, r = 4) { x = round(x) + .5; y = round(y); T.disco(x, y + 1, r + 1, 2.6, G[0]).disco(x, y + 1, r, 1.7, G[2]).disco(x, y, r, 1.7, G[4]).disco(x - .5, y - .3, r - 1.4, 1, G[5]).px(x - r * .5, y - 1, G[6]); }
export { rot, gira };
