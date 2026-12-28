// Gato frajola: fraque preto, luvas brancas e guizo.
import { pet, onda, pico } from './_kit.js';
const OLHOS = { aberto: { p: ['BBBB', 'WKKB', 'BKKB', 'BBBB'], m: ['.BBB.', 'BWKBB', 'BKKBB', 'BKKbB', '.BBB.'], g: ['.BBBB.', 'BWKKBB', 'BKKKBB', 'BBKKBB', 'BBKKbB', '.BBBB.'] }, feliz: { p: ['....', '.CC.', 'C..C'], m: ['.....', '.CCC.', 'CC.CC', 'C...C'], g: ['......', '..CC..', '.CCCC.', 'CC..CC', 'C....C'] }, fecha: { p: ['....', 'C..C', '.CC.'], m: ['.....', 'C...C', '.CCC.'], g: ['......', 'C....C', 'CC..CC', '.CCCC.'] }, meio: { p: ['CCCC', 'BKKB'], m: ['CCCCC', 'BKKBB', '.BBB.'], g: ['CCCCCC', 'BWKKBB', '.BKKB.'] } };
export default pet({
  id: 'gatinho', nome: 'Gato frajola', jeito: 'Veste fraque até para derrubar copo.', tipo: 'quadrupede', brilho: '#c8ff6a',
  medidas: [
    { cab: [9.2, 7.4, 7.8], foc: [3.8, 2.7, 2.6, -2.8, 5.8], boch: 1.02, comp: 6, rq: 4.6, rp: 3.8, pf: 5.4, pt: 3.6, rm: 1.6, pata: 1.9, alto: 8.2, avanco: 1.4, tam: 'p' },
    { cab: [11, 8.8, 9.2], foc: [4.8, 3.3, 3.2, -3.4, 6.8], boch: 1.02, comp: 9.4, rq: 5.8, rp: 4.7, pf: 9, pt: 6, rm: 1.9, pata: 2.3, alto: 10.4, avanco: 1.8, tam: 'm' },
    { cab: [13, 10.4, 10.8], foc: [5.8, 4, 3.8, -4, 8], boch: 1.02, comp: 12.6, rq: 7.4, rp: 6, pf: 12.4, pt: 8, rm: 2.4, pata: 2.8, alto: 12.6, avanco: 2.2, tam: 'g' }],
  desenha(c, m, e, p) {
    const K = c.mat('#4a4180'), W = c.mat('#fff4ea'), R = c.mat('#ff9fb4'), cl = c.mat('#e8ffd0', 'chapado');
    c.rabo({ mat: K, compr: m.rq * 2.9, r: m.rm * .82, forma: 'fio', ponta: W, ate: .8 });
    c.pernas({ mat: K, pata: W, luva: W, luvaAte: .3 });
    c.tronco({ mat: K, pinta: (u, v, i, P) => { const l = P.local(i, c.peito); return (l[2] > m.rp * .3 || l[1] < -m.rp * .5) && l[0] ** 2 < m.rp ** 2 * .34 && l[2] > -m.comp * .5 ? W : undefined; } });
    c.pescocao({ mat: K }); c.coleira({ mat: c.mat('#49c8f0'), pingente: c.mat('#ffcf4a', 'ouro'), rp: 1.5 + e * .35 });
    if (e === 3) for (const s of [-1, 1]) c.placa({ R: c.raiz.R, p: c.frenteColar }, [[0, 1.6], [s * 5.4, 4.2], [s * 5.4, -1], [0, .4]], 1.6, { mat: c.mat('#ff5b52'), g: 'laco' + s });
    c.cranio({ mat: K, focinho: W, pinta: (u, v, i, P) => { const l = P.local(i, c.cabeca); return l[2] > 0 && Math.abs(l[0]) < (l[1] > m.foc[3] ? Math.max(.9, m.foc[0] * .9 - (l[1] - m.foc[3]) * .8) : m.foc[0] * 1.2) && l[1] < m.cab[1] * .62 ? W : undefined; } });
    c.orelhas({ mat: K, forma: 'pe', tam: m.cab[1] * .95, abre: 1, ang: .62, larg: .5, dentro: R, miolo: .15, alta: 1, bico: .1 });
    c.rosto({ iris: '#c8ff6a', iris2: '#8fd84a', nariz: '#ff7d9c', traco: '#8a6a9c', y: .04, afasta: .56, olhos: OLHOS, mats: { C: cl }, narizes: { p: ['KK'], m: ['KKK', '.K.'], g: ['KKKK', '.KK.'] } });
    if (e > 1) for (const s of [-1, 1]) for (const d of [0, 1]) c.tubo(c.cabeca, [[s * m.foc[0] * .9, m.foc[3] + .6 - d * 1.8, m.cab[2] * .78], [s * (m.cab[0] + 3.4), m.foc[3] + 1.4 - d * 2.8, m.cab[2] * .5]], [[0, .45], [1, .3]], { mat: c.mat('#e8e0ff', 'chapado'), g: 'bigode', lados: 4, semLinha: 1 });
  },
  anims: {
    parado: { f: (k, m, q, p) => { p.r = [.8, .35, 1.1 + Math.sin(k * 6.283) * .5]; p.oE = p.oD = 1; if (q > 11 && q < 14) p.oE = .8; return p; } },
    anda: { f: (k, m, q, p) => { p.pulo *= .4; p.rol *= .5; p.oE = p.oD = 1; p.r = [Math.sin(k * 6.283) * .25, 1.35, .9]; return p; } },
    dorme: { f: (k, m, q, p) => { p.oE = p.oD = .9; p.r = [1, .05, 1.8]; p.FE[2] -= m.rp * .8; p.FD[2] -= m.rp * .8; return p; } },
    carinho: { f: (k, m, q, p) => { p.TE = [m.rq * .98, 0, p.q[2] + m.rq]; p.oE = p.oD = .82; p.co[0] += Math.sin(k * 6.283) * 1.4; p.r = [Math.sin(k * 6.283) * .4, 1.3, .8]; p.boca = 'quieta'; return p; } },
    festa: { f: (k, m, q, p) => { p.oE = p.oD = 1; return p; } }, nivel: { f: (k, m, q, p) => { p.oE = p.oD = 1; return p; } },
  },
  // lambe a pata e passa na orelha
  gesto: { cada: 13, n: 20, fps: 9, f: (k, m, q, p) => { const a = pico(k, .04, .96), b = onda(k * 3 % 1); p.oE = p.oD = 1; p.FE = [m.cab[0] * .3 * a + m.rp * .5, (m.rq + m.comp * .8) * Math.min(1, a * 1.8) + b * 3 * a, p.FE[2] + 2 * a]; p.olho = a > .3 ? 'feliz' : 'aberto'; p.c = [.16 * a, 0, -.14 * a]; return p; } },
});
