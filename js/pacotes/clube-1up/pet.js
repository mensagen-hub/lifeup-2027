// Upa Atendente: a Upa de sempre com colete da locadora, crachá e caneta na orelha.
import { pet, filho, rot, pico, onda, meio, vai } from '../../boneco/pets/_kit.js';
import { MEDIDAS, ANIMS, desenhaUpa, ficha } from '../../boneco/pets/caramelo.js';
import { C, fita } from './fita.js';
const { sin, abs, min, PI } = Math;
// colete aberto na frente, crachá, caneta; adulta ganha pochete de fichas; toda atendente tem carimbo
function veste(c, m, e, p) {
  const V = c.mat(C.mar), D = c.mat(C.sol, 'normal', { teto: 4 }), W = c.mat('#fff6e6', 'normal', { teto: 4 }), K = c.mat(C.tinta, 'chapado'), Y = c.mat(C.sol, 'chapado'), R = c.mat('#ff5b52', 'chapado');
  // tecido por cima do tronco: mesmas bolas, um dedo maiores
  const g = 'colete', f = 1.1, frente = P => i => P.local(i, c.peito), corta = (u, v, i, P) => { const l = frente(P)(i), y = l[1], z = l[2]; if (z > m.rp * .72) return c.mat('#ffeccc'); return z > m.rp * .5 || y < -m.rp * .74 ? D : undefined; };
  c.bola(c.peito, [0, 0, -.4], [m.rp + f, m.rp + f, m.rp * 1.02], { mat: V, g, forte: 9, pinta: corta }); c.tubo(null, [vai(c.quadril, [0, 0, m.comp * .28]), c.peito.p], [[0, .1], [.01, m.rq * .96 + f], [.12, m.rq * .98 + f], [1, m.rp + f]], { mat: V, g, forte: 9, lados: 16, ref: [c.R[0], c.R[3], c.R[6]], pinta: (u, v) => v < .1 ? D : undefined });
  c.coleira({ mat: c.mat(C.coral) });
  const cr = { R: c.raiz.R, p: vai({ R: c.raiz.R, p: meio(c.peito.p, c.cabeca.p, .22) }, [m.rp * .1, -m.rp * .5, m.rp * .98 + 1.4]) }; c.decalque({ osso: cr, pos: [0, 0, .6], sprite: e === 1 ? ['KKKKK', 'KWWWK', 'KRRRK', 'KKKKK'] : ['.KKKKKKK.', 'KYYYYYYYK', 'KWRWRWRWK', 'KWWWWWWWK', '.KKKKKKK.'], mats: { K, W, R, Y }, em: [g, 'corpo', 'lenco', 'cab'], reto: 1, folga: 14 });
  // caneta presa na orelha
  const a = m.cab, h = c.cabeca; c.tubo(h, [[a[0] * .84, a[1] * .52, a[2] * .74], [a[0] * 1.02, a[1] * .98, -a[2] * .5]], [[0, .1], [.02, .7], [.16, 1.15], [.84, 1.15], [.86, 1.3], [1, 1.2]], { mat: Y, g: 'caneta', lados: 7, pinta: (u, v) => v < .16 ? K : v > .84 ? R : undefined });
  if (e > 1 && p.fita) { const b = { R: c.cabeca.R, p: vai(c.cabeca, [0, m.foc[3] - m.foc[1] * .9, m.foc[4] + m.foc[2] + 1]) }; fita(c, b, { esc: e === 3 ? .56 : .5, txt: ' ', risca: C.coral, reto: 1 }); }
  if (e === 3) { const b = filho(c.quadril, [m.rq * .96 + 1.6, -m.rq * .1, m.rq * .5], rot(0, PI / 2 - .3, 0)); c.torno(b, [[-3.6, .1, .1, 3], [-3.4, 4.4, 1.8, 3], [2.4, 4.8, 2, 3], [3.4, 4, 1.4, 3], [3.5, .1, .1, 3]], { mat: c.mat(C.coral), g: 'pochete', lados: 14, pinta: (u, v) => abs(v - .72) < .09 ? Y : undefined }); }
}
// dorme dentro da caixa de devolução
const caixa = (c, m) => { const r = c.raiz, w = m.rq * 2.5, d = m.comp + m.rq * 1.1, V = c.mat('#ff5b52'), L = c.mat('#ff9a80'), K = c.mat('#5c1838'), h = m.rq * 1.05; for (const [x, z, a, b] of [[-w, 0, 1.1, d], [w, 0, 1.1, d], [0, -d, w + 1, 1.1], [0, d, w + 1, 1.1]]) c.torno(filho(r, [x, 0, z]), [[0, .1, .1, 9], [.1, a, b, 9], [h, a, b, 9], [h + .1, .1, .1, 9]], { mat: V, g: 'caixa', lados: 12, pinta: (u, v) => v > .8 ? L : undefined }); c.torno(r, [[0, .1, .1, 9], [.1, w, d, 9], [.8, w, d, 9], [.9, .1, .1, 9]], { mat: K, g: 'fundo', lados: 16 }); c.decalque({ osso: r, pos: [0, h * .45, d + 1.4], sprite: ['WWWWWWWWWWW', 'WKKKKKKKKKW', 'WWWWWWWWWWW'], mats: { W: c.mat('#fff3e2', 'chapado'), K }, em: ['caixa'], folga: 6 }); };
export default pet({ ...ficha, id: 'cl-upa', nome: 'Upa Atendente', jeito: 'Conhece todo filme pela capa. Pela capa mordida, principalmente.', medidas: MEDIDAS,
  desenha: (c, m, e, p) => { if (c.anim === 'dorme' && e > 1) caixa(c, m); desenhaUpa(c, m, e, p, { veste }); },
  anims: { ...ANIMS,
    carinho: { f: (k, m, q, p) => { p.boca = 'lingua'; return p; } } },
  // de vez em quando traz uma fita na boca e mostra
  gesto: { cada: 12, n: 24, fps: 9, f: (k, m, q, p) => { const a = min(1, pico(k, .02, .98) * 5), s = abs(sin(k * 2 * PI * 2)); p.fita = a > .5; p.c = [-.1 * a, 0, .1 * sin(k * 2 * PI) * a]; p.olho = 'pidao'; p.boca = 'quieta'; p.oE = a * .5; p.oD = a * .5; p.r[0] += sin(k * 2 * PI * 5) * .5; p.co[1] += onda(k * 2 % 1) * .6 * s; return p; } },
});
