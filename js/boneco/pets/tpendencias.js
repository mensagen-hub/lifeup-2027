// Fantasminha de post-it: um bloco inteiro de "depois eu faço".
import { pet, filho, rot } from './_kit.js';
const { sin, PI } = Math;
export default pet({
  id: 'tpendencias', nome: 'Pendência', jeito: 'Era uma lista. Agora só quer companhia.', tipo: 'flutuante', brilho: '#ffe07a', amor: '#ff8fb8',
  medidas: [
    { cab: [7.6, 8, 4.6], comp: 0, rq: 5, rp: 5, pf: 5, pt: 2, rm: 1.3, pata: 1.7, tam: 'p', voo: 5, l: 8, a: 17 },
    { cab: [9.6, 10, 5.4], comp: 0, rq: 6, rp: 6, pf: 6, pt: 2, rm: 1.6, pata: 2.1, tam: 'm', voo: 6, l: 10.4, a: 22 },
    { cab: [12, 12.4, 6.4], comp: 0, rq: 7, rp: 7, pf: 8, pt: 2, rm: 1.9, pata: 2.5, tam: 'g', voo: 7, l: 13, a: 28 }],
  desenha(c, m, e, p) {
    const A = c.mat('#ffd95a'), B = c.mat('#ff9d2e'), l = m.l, a = m.a, k = (c.k || 0) * PI * 2, d = { R: c.R, p: c.quadril.p }, wz = l * .5, tr = c.mat('#e0a030', 'normal', { teto: 2 });
    c.cabeca = filho(d, [0, a * .42, 0], rot(...(p.c || [0, 0, 0]).map(x => x * .4)));
    // bloco: quina viva em cima, franja picotada embaixo
    c.torno(d, [[-a * .22, l * .5, wz * .5, 4], [-a * .06, l * .86, wz * .9, 7], [a * .1, l * .98, wz, 9], [a * .74, l, wz, 9], [a * .75, l * 1.01, wz * 1.02, 9], [a * .87, l * 1.01, wz * 1.02, 9], [a * .9, l * .96, wz * .92, 9], [a * .91, l * .5, wz * .4, 9], [a * .92, .1, .1, 9]], { mat: A, g: 'cab', lados: 28, forte: 9, pinta: (u, v) => v > .85 ? B : undefined });
    for (let i = 0; i < 5; i++) { const x = (i / 2 - 1) * l * .74, z = i & 1 ? -wz * .3 : wz * .3, b = sin(k + i * 1.3) * 1.4; c.mecha(d, [[x, a * .1, z], [x + b * .4, -a * .14, z], [x * .9 + b, -a * (i & 1 ? .34 : .42), z - 1]], l * .26, .7, { mat: A, g: 'franja' + (i & 1), ref: [1, 0, 0], gota: [[0, 1], [.5, .9], [1, .08]] }); }
    // canto que descola
    c.mecha(c.cabeca, [[l * .5, -a * .28, wz], [l * .82, -a * .26, wz + 2.2], [l * .98, -a * .16, wz + 3.4]], 2 + e * .4, .3, { mat: c.mat('#fff0a8'), g: 'canto', ref: [.4, 1, 0] });
    // bracinhos de papel, cada um com um recado
    const up = c.anim === 'festa' || c.anim === 'nivel' ? 1 : 0, cor = ['#ff8fb8', '#6fd0f0']; for (const s of [-1, 1]) { const b = sin(k * 1 + s) * 1.2, P = [s * (l + m.pf * .85), (up ? a * .62 : a * .16) + b, 2]; c.tubo(d, [[s * l * .9, a * .34, 0], [s * (l + m.pf * .4), a * (up ? .36 : .2) + b * .5, 1], P], [[0, m.rm * 1.3], [1, m.rm]], { mat: A, g: 'braco' + s, lados: 8 }); c.bola(d, P, [m.pata, m.pata, m.pata], { mat: A, g: 'braco' + s });
      const f = filho(d, [P[0] + s * m.pata * 1.1, P[1] + m.pata * .6, P[2] + 1], rot(0, s * .2, s * (up ? -.2 : .24) + b * .06)), t = m.pata * 2; c.placa(f, [[-t * .6, -t * .6], [t * .6, -t * .6], [t * .6, t * .6], [-t * .6, t * .6]], 1, { mat: c.mat(cor[s < 0 ? 0 : 1]), g: 'bilhete' + s }); c.decalque({ osso: f, pos: [0, 0, .6], sprite: e === 1 ? ['AAA'] : ['AAAA', '....', 'AAA.'], mats: { A: c.mat(s < 0 ? '#a83a70' : '#2a70a8', 'chapado') }, em: ['bilhete' + s], reto: 1 }); }
    c.rosto({ y: 0, afasta: .42, nariz: 0, bochecha: '#ff9d6a', cor: '#4a2350', iris: '#4a2350', iris2: '#8a4a7a' });
    if (e > 1) c.decalque({ osso: c.cabeca, pos: [-l * .3, -a * .3, wz], sprite: ['..A.A', 'AAAAA', '.....', 'AAA..'].slice(1), mats: { A: tr }, em: ['cab'], reto: 1, folga: 8 });
    // estágio 3: tarefa feita vira medalha
    if (e === 3) { const f = filho(c.cabeca, [l * .5, a * .36, wz + 1], rot(0, 0, -.2)); c.placa(f, [[-4, -4], [4, -4], [4, 4], [-4, 4]], 1, { mat: c.mat('#7fdc8a'), g: 'feito' }); c.decalque({ osso: f, pos: [0, 0, .6], sprite: ['.....A', '....A.', 'A..A..', '.AA...'], mats: { A: c.mat('#1f6a4a', 'chapado') }, em: ['feito'], reto: 1 }); }
  },
});
