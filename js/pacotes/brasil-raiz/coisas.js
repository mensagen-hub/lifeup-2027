// Coisas do quintal em 3D: a cadeira, o copo e a bola aparecem na roupa, na pose, na entrada e na festa.
import { filho, rot, vai, mul } from '../../boneco/motor.js';
import { cil } from '../../boneco/moldes.js';
const { sin, cos, abs, min, max, PI, floor } = Math;
const FITA = ['#ff9a78', '#fff3d2', '#3f8fd8', '#fff3d2'], cano = (c, b, p, g, r = 1.5) => c.tubo(b, p, [[0, .2], [.02, r], [.98, r], [1, .2]], { mat: c.mat('#c9d3ea', 'metal'), g, lados: 7, ref: [.2, .3, 1] });
const fitas = c => (u, v) => { const k = ((v * 8) % 1 + 1) % 1; return k < .14 ? c.mat('#c98a8a', 'normal', { teto: 2 }) : c.mat(FITA[floor(v * 8) % 4]); };
// chapa trançada w x h, de (0, 0) para cima
const lona = (c, b, w, h, g, bal = 0) => c.pano(b, (u, v) => [u * w * 2, v * h, -sin(v * PI) * bal - (1 - (u * 2) ** 2) * bal * .4], 8, 6, { mat: c.mat('#fff3d2'), g, pinta: fitas(c) });
const braco = (c, b, p, g) => c.tubo(b, p, [[0, .2], [.04, 2], [.96, 2], [1, .2]], { mat: c.mat('#fff8ee'), g, lados: 8, n: 3 });
export const cadeiraFechada = (c, b) => { // dois quadros dobrados um sobre o outro
  const W = 12.4; for (const s of [-1, 1]) { cano(c, b, [[s * W, -25, 1.4], [s * W, 35, 1.4]], 'cad1'); cano(c, b, [[s * (W - 2.6), -29, -2.4], [s * (W - 2.6), 18, -2.4]], 'cad2', 1.3); braco(c, b, [[s * (W + 1.6), -8, -1], [s * (W + 1.6), 12, -1]], 'cad3'); }
  cano(c, b, [[-W, 35, 1.4], [W, 35, 1.4]], 'cad1'); cano(c, b, [[-W + 2.6, -29, -2.4], [W - 2.6, -29, -2.4]], 'cad2', 1.3); lona(c, filho(b, [0, 4, 1.2]), W - 1, 29.4, 'lona1'); lona(c, filho(b, [0, -23, -1.6]), W - 3, 24, 'lona2');
  c.bola(b, [0, 31, -.4], [3.4, 2.4, 1], { mat: c.mat('#ff5b52'), g: 'adesivo' });
};
// assento em y = 25 (chão em 0), z do assento para a frente; k = trava (0 aberta, 1 fechada)
export const cadeiraAberta = (c, o = {}) => {
  const b = filho(c.raiz, [o.x || 0, 0, o.z || 0], rot(0, o.giro || 0, 0)), W = max(15, c.med.qu + 5), y = o.y ?? 24, k = o.k || 0, i = lerp(o.inc ?? .42, -.22, k), Z = o.fundo ?? 15; const enc = filho(b, [0, y + 1, -9], rot(-i, 0, 0)), as = filho(b, [0, y, -9], rot(PI / 2 - .1 - k * 1.15, 0, 0));
  for (const s of [-1, 1]) { cano(c, b, [[s * W, .8, 12], [s * W, y, -8]], 'cad1'); cano(c, b, [[s * (W - .4), .8, -17], [s * (W - .4), y + 12, 7]], 'cad2'); cano(c, enc, [[s * W, -2, 0], [s * W, 42, 0]], 'cad4'); cano(c, as, [[s * (W - 1), 0, 0], [s * (W - 1), 24, 0]], 'cad5'); braco(c, b, [[s * (W + 1.4), y + 13, -14], [s * (W + 1.4), y + 12.4, 12]], 'cad3'); }
  cano(c, enc, [[-W, 42, 0], [W, 42, 0]], 'cad4'); cano(c, b, [[-W, .8, -17], [W, .8, -17]], 'cad2'); cano(c, b, [[-W, .8, 12], [W, .8, 12]], 'cad1'); lona(c, filho(enc, [0, 6, 0]), W - 1, 34, 'lona1', 2); lona(c, filho(as, [0, 1, 0]), W - 2, 22, 'lona2', -1.6);
};
const lerp = (a, b, k) => a + (b - a) * k;
export const SENTADAS = { sentado: () => ({ z: -4, y: 23, inc: .2 }), trono: () => ({ z: -4, y: 25, inc: .3 }), joga: () => ({ z: -4, y: 23, inc: .2 }), digita: () => ({ z: -4, y: 23, inc: .2 }) };
// copo de caldo: cheio de 0 a 1
export const copo = (c, b, cheio = 1, o = {}) => {
  const H = 17, y0 = -7, h = max(1.4, (H - 2.6) * cheio), r = y => 4.6 + (y - y0) * .13, ca = c.mat('#dfe36a'), cs = c.mat('#b4bf4a'), es = c.mat('#fff6d8');
  c.torno(b, [[y0 + .8, .1, .1, 2], [y0 + .9, 3.7, 3.7, 2], [y0 + h, r(y0 + h) - .5, r(y0 + h) - .5, 2], [y0 + h + .1, .1, .1, 2]], { mat: ca, g: 'caldo', lados: 14, pinta: (u, v) => v < .16 ? cs : undefined });
  if (cheio > .1) c.torno(b, [[y0 + h - .4, .1, .1, 2], [y0 + h - .3, r(y0 + h) - .4, r(y0 + h) - .4, 2], [y0 + h + 1.8, r(y0 + h) - .2, r(y0 + h) - .2, 2], [y0 + h + 2.4, 3, 3, 2], [y0 + h + 2.5, .1, .1, 2]], { mat: es, g: 'espuma', lados: 12 });
  c.torno(b, [[y0, .1, .1, 2], [y0, 4.3, 4.3, 2], [y0 + H, r(y0 + H) + .3, r(y0 + H) + .3, 2], [y0 + H + .1, r(y0 + H) - .6, r(y0 + H) - .6, 2]], { mat: c.mat('#f4f8dc', 'vidro'), g: 'copo', lados: 16, vidro: .12, brilho: 0 });
  c.tubo(b, [[-1, 2, 0], [-3.2, 16, -1], [-7, 19, -.4]], [[0, .9], [.7, .9], [1, .9]], { mat: c.mat('#ff5b52'), g: 'canudo', lados: 6, pinta: (u, v) => (v * 7 % 1) < .4 ? c.mat('#fff8ee') : undefined });
  const l = filho(b, [5, y0 + H + 1.4, 1.2], rot(0, .3, .5)); c.torno(l, [[-.8, .1, .1, 2], [-.7, 3, 3, 2], [.7, 3, 3, 2], [.8, .1, .1, 2]], { mat: c.mat('#5fae3f'), g: 'limao', lados: 14, giro: [PI / 2, 0, 0], pinta: () => undefined }); c.bola(l, [0, 0, .9], [2.2, 2.2, .7], { mat: c.mat('#e6f59a'), g: 'limao', forte: .5 });
};
// bola de couro com um gomo de camisa florida
const F = (1 + Math.sqrt(5)) / 2, GOMOS = [[0, 1, F], [0, 1, -F], [0, -1, F], [0, -1, -F], [1, F, 0], [1, -F, 0], [-1, F, 0], [-1, -F, 0], [F, 0, 1], [F, 0, -1], [-F, 0, 1], [-F, 0, -1]].map(p => p.map(v => v / Math.hypot(1, F)));
export const bolaRemendada = (c, o, r = 8) => {
  const co = c.mat('#ff9a78'), re = c.mat('#12958c'), fl = c.mat('#ffcb2e'), li = c.mat('#fff3d2', 'normal', { teto: 2 }), pt = c.mat('#fff8ee'), R = o.R;
  c.bola(o, [0, 0, 0], [r, r, r], { mat: c.mat('#fff3d2'), g: 'bola', pinta: (u, v, i, P) => { const B = P.base, x = B.nx[i], y = B.ny[i], z = B.nz[i], a = R[0] * x + R[3] * y + R[6] * z, b = R[1] * x + R[4] * y + R[7] * z, d = R[2] * x + R[5] * y + R[8] * z; let m1 = -1, m2 = -1, k = 0; GOMOS.forEach((p, n) => { const q = p[0] * a + p[1] * b + p[2] * d; if (q > m1) { m2 = m1; m1 = q; k = n; } else if (q > m2) m2 = q; });
    if (k === 0) { if (m1 > .84) { const X = floor((a + 1) * r * .8), Y = floor((b + 1) * r * .8); return ((X * 3 + Y * 5) % 7) < 2 ? fl : re; } if (m1 > .79) return pt; }
    return m1 > .915 ? co : m1 - m2 < .035 ? li : undefined; } });
};
export { cil };
