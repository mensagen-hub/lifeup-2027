// Upa, a vira-lata caramelo com a seta do U na testa. A mesma de site/js/mundo/upa.js, agora em 3D.
import { pet, filho, rot, pico, onda, cena3d, cola } from './_kit.js';
const SETA = {
  p: ['...K...', '..KWK..', '.KWWWK.', 'KWWWWWK', '.KKWKK.', '..KWK..'],
  m: ['....K....', '...KWK...', '..KWWWK..', '.KWWWWWK.', 'KKKWWWKKK', '..KWWWK..', '..KWWWK..', '..KWWWK..'],
  g: ['.....K.....', '....KWK....', '...KWWWK...', '..KWWWWWK..', '.KWWWWWWWK.', '.KKKWWWKKK.', '...KWWWK...', '...KWWWK...', '...KWWWK...', '...WWWWW...'],
};
export const MEDIDAS = [
  { cab: [9.4, 7.8, 8.2], foc: [5, 3.7, 4, -2.9, 5.6], boch: .98, comp: 6, rq: 5, rp: 4.3, pf: 5.4, pt: 3.6, rm: 1.9, pata: 2.3, alto: 8.6, avanco: 1.7, tam: 'p', orelha: 9 },
  { cab: [11.8, 9.6, 10], foc: [6.4, 4.7, 5.2, -3.6, 6.8], boch: .98, comp: 9, rq: 6.4, rp: 5.6, pf: 8.6, pt: 6, rm: 2.4, pata: 2.9, alto: 10.6, avanco: 2.4, tam: 'm', orelha: 9.4 },
  { cab: [14, 11.2, 11.8], foc: [7.6, 5.5, 6.2, -4.3, 8], boch: .98, comp: 12, rq: 8.2, rp: 7.2, pf: 12, pt: 8, rm: 3, pata: 3.6, alto: 12.6, avanco: 3, tam: 'g', orelha: 11 },
];
export function desenhaUpa(c, m, e, p, o = {}) {
  const K = c.mat(o.pelo || '#eb9b48'), W = c.mat('#ffeccc'), O = c.mat('#b0592f'), Wd = c.mat('#ffeccc', 'normal', { teto: 1 }), B = c.mat('#ff5b52');
  c.rabo({ mat: K, compr: m.rq * 2.1, r: m.rm * .92 });
  c.pernas({ mat: K, pata: W, dedos: Wd });
  c.tronco({ mat: K, pinta: (u, v, i, P) => { const l = P.local(i, c.peito), y = l[1], z = l[2], x = l[0]; return (y < -m.rp * .2 || z > m.rp * .5 && y < m.rp * .5) && x * x < m.rp * m.rp * .3 && z > -m.comp * .7 ? W : undefined; } });
  c.pescocao({ mat: K });
  if (e === 3 && !o.veste && ['parado', 'gesto', 'dorme'].includes(c.anim)) tenisVelho(c, m);
  if (o.veste) o.veste(c, m, e, p); else c.lenco({ mat: B, estrela: c.mat('#ffe07a', 'chapado'), tam: e === 1 ? 8 : e === 2 ? 8.6 : 11, desenho: e === 3 ? ['..Y..', '.YYY.', 'YYYYY', '..Y..', '..Y..'] : 0, cai: p.inc < .5 ? .5 : -.12 });
  c.cranio({ mat: K, focinho: W, pinta: (u, v, i, P) => { const l = P.local(i, c.cabeca), f = m.foc; return l[2] > 0 && (l[0] / (f[0] * 1.06)) ** 2 + ((l[1] - f[3]) / (f[1] * 1.16)) ** 2 < 1 ? W : undefined; } });
  c.orelhas({ mat: O, tam: m.orelha, abre: 0, larg: .4 });
  c.rosto({ bochecha: '#f58a62', y: .1, afasta: .52 });
  const S = SETA[m.tam], b = m.cab, a = .56; c.decalque({ osso: c.cabeca, pos: [0, b[1] * a, b[2] * Math.sqrt(1 - a * a)], n: [0, .5, .85], sprite: S, mats: { K: c.mat('#a8502f', 'chapado'), W: p.luz > .3 ? c.mat('#ffe07a', 'neon') : c.mat('#fff6e4', 'chapado') }, em: ['cab'], reto: 1, folga: 14 });
}
// o brinquedo que vai junto para todo canto
function tenisVelho(c, m) {
  const b = filho(c.raiz, [m.rq * 2.15, 0, m.rq * .4], rot(0, .9, .06)), A = c.mat('#25aeaa'), S = c.mat('#fff3e2'), L = c.mat('#ff5b52');
  c.torno(b, [[0, 2.6, 5.4, 2.6, 0, .6], [.4, 2.9, 5.8, 2.6, 0, .6], [1.6, 2.9, 5.8, 2.6, 0, .6], [1.7, .1, .1, 2]], { mat: S, g: 'sola', lados: 14 });
  c.torno(b, [[1.4, 2.5, 5.2, 2.5, 0, .4], [2.8, 2.5, 4.4, 2.4, 0, -.2], [4.4, 2.3, 2.8, 2.2, 0, -2], [6.4, 2.2, 2.5, 2.2, 0, -2.4], [6.5, 1.4, 1.6, 2, 0, -2.4], [5, .1, .1, 2, 0, -2.4]], { mat: A, g: 'tenis', lados: 14 });
  c.tubo(b, [[0, 3.6, 2.4], [2.8, 5, 3.4], [4.8, 2.4, 4.6], [6, .6, 4]], [[0, .5], [1, .5]], { mat: L, g: 'cadarco', lados: 5 });
}
// cama feita com toda a roupa limpa
function monte(c) {
  const C = ['#7d57c2', '#ff627d', '#25aeaa', '#fff3e2', '#ffcf4a', '#3f8fd8']; for (let i = 0; i < 11; i++) { const a = i * 2.4, l = i < 6 ? 0 : 1, x = Math.sin(a) * (l ? 11 : 20), z = Math.cos(a) * (l ? 4 : 8); c.bola({ R: rot(0, a, Math.sin(i) * .3), p: [x, 4 + l * 5, z] }, [0, 0, 0], [10, 4.4, 7], { mat: c.mat(C[i % 6]), g: 'roupa' + i, dobras: [[-.2, .4, .2, .6, .05]] }); }
  c.tubo(null, [[-26, 2, 8], [-31, 2.4, 11], [-30, 1.6, 17]], [[0, 2.4], [.9, 2.2], [1, .1]], { mat: c.mat('#fff3e2'), g: 'meia', lados: 8, pinta: (u, v) => v < .2 ? c.mat('#ff5b52') : undefined });
}
let monteFeito;
const TAU = Math.PI * 2;
export const ANIMS = {
  // sonha que corre: a pata chuta e a orelha treme
  dorme: { n: 24, fps: 7, f: (k, m, q, p) => { const s = pico(k, .5, .92); p.FE[1] += s * Math.abs(Math.sin(k * 50)) * 2.6; p.FE[2] += s * 1.6; p.oE = s * .3 * Math.abs(Math.sin(k * 40)); p.boca = s > .3 ? 'ri' : 'quieta'; return p; } },
  anda: { f: (k, m, q, p) => { p.gi = .16 + Math.sin(k * TAU) * .1; p.boca = 'lingua'; return p; } },
};
export const ficha = { id: 'caramelo', nome: 'Upa', jeito: 'Otimista profissional. Acha que toda pessoa voltou da guerra.', tipo: 'quadrupede', medidas: MEDIDAS, desenha: desenhaUpa, anims: ANIMS,
  // ouviu alguma coisa: orelha em pé, cabeça de lado, e aí o rabo dispara
  gesto: { cada: 13, n: 22, fps: 10, f: (k, m, q, p) => { const a = pico(k, .02, .98) > .25 ? 1 : pico(k, .02, .98) * 4, l = k < .5 ? 1 : -1; p.oE = a * .95; p.oD = k > .5 ? a * .6 : a * .15; p.c = [-.04, 0, .26 * a * l]; p.olho = 'pidao'; p.boca = k > .55 ? 'lingua' : 'quieta'; if (k > .5) p.r[0] += Math.sin(k * TAU * 6) * .7; p.co[1] += onda(k * 2 % 1) * .6; return p; } },
  arte(T, x, y, t, op, r) { monteFeito ??= cena3d(monte, op.luz); cola(T, monteFeito, Math.round(x) + monteFeito.x, Math.round(y) + monteFeito.y); r.pinta(T, x, y - 11, { ...op, anim: 'festa', t }); } };
export default pet(ficha);
