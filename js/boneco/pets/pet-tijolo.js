// Tijolo, o dinossauro bebê: acha que é feroz e pede desculpa depois de rugir.
import { pet, filho, rot, solta, pico } from './_kit.js';
const { sin, abs, floor } = Math;
export function tijolo(c, b, r, g = 'tijolo') { const T = c.mat('#d0694a'), E = c.mat('#8f3f3a'); c.torno(b, [[-r * .5, .1, .1, 9], [-r * .5 + .1, r, r * .56, 9], [r * .5 - .1, r, r * .56, 9], [r * .5, .1, .1, 9]], { mat: T, g, lados: 20 }); for (const x of [-.38, .02, .42]) c.decalque({ osso: b, pos: [x * r, 0, r * .56], sprite: ['A', 'A'], mats: { A: E }, em: [g], reto: 1 }); }
export default pet({
  id: 'pet-tijolo', nome: 'Tijolo', jeito: 'Acha que é feroz. Pede desculpa depois de rugir.', tipo: 'bipede', brilho: '#ffb27a',
  medidas: [
    { cab: [8.2, 7.6, 8], foc: [6.4, 4.4, 4.6, -2.4, 5.6], comp: 5, rq: 5.6, rp: 4.2, pf: 4.4, pt: 3, rm: 1.7, pata: 2, alto: 7.8, avanco: 2, tam: 'p' },
    { cab: [10, 9.2, 9.8], foc: [8, 5.4, 5.8, -3, 7], comp: 7.4, rq: 7.4, rp: 5.4, pf: 5.6, pt: 4.4, rm: 2.2, pata: 2.6, alto: 9.8, avanco: 2.6, tam: 'm' },
    { cab: [12, 11, 11.6], foc: [9.6, 6.4, 7, -3.6, 8.2], comp: 10, rq: 9.4, rp: 6.8, pf: 7, pt: 5.6, rm: 2.7, pata: 3.2, alto: 12, avanco: 3.2, tam: 'g' }],
  desenha(c, m, e, p) {
    const V = c.mat('#5fb88a'), B = c.mat('#f4e0a8'), Bs = c.mat('#f4e0a8', 'normal', { teto: 2 }), L = c.mat('#ff9a5c'), W = c.mat('#fffaf0'), [a, b, z] = m.cab, pista = c.anim === 'nivel' ? floor((c.k || 0) * 16) % 4 : -1;
    c.rabo({ mat: V, compr: m.rq * 1.9, r: m.rq * .58, gota: [[0, 1.1], [.3, .86], [.65, .48], [1, .06]] }); c.crista({ n: 4, tam: m.rq * .66, mats: i => i === pista ? c.mat('#fff0a0', 'neon') : L });
    c.pernas({ mat: V, pata: V }); for (const k of ['TE', 'TD']) for (const x of [-1, 0, 1]) c.bola({ R: c.raiz.R, p: c.membro[k].pe }, [x * m.pata * .6, m.pata * .4, m.pata * 1.5], [m.pata * .24, m.pata * .24, m.pata * .24], { mat: W, g: 'unha' + k + x, semLinha: 1 });
    c.tronco({ mat: V, pinta: (u, v, i, P) => { const l = P.local(i, c.peito); return l[0] ** 2 < (m.rq * .64) ** 2 && l[1] < m.rp * .1 ? ((l[2] * -.5 + 40) % 1.9 < .45 ? Bs : B) : undefined; } }); c.pescocao({ mat: V });
    // cabeçona de tiranossauro com o queixo para fora
    c.cranio({ mat: V }); const fz = m.foc[4] + m.foc[2], aberta = p.boca === 'ri' || p.boca === 'o' ? 1 : 0; c.bola(c.cabeca, [0, m.foc[3] - m.foc[1] * (.5 + aberta * .3), m.foc[4] - .4], [m.foc[0] * .92, m.foc[1] * .66, m.foc[2] * .98], { mat: B, g: 'queixo', li: .4 });
    for (const s of [-1, 1]) c.bola(c.cabeca, [s * a * .46, b * .5, z * .56], [a * .34, b * .34, z * .34], { mat: V, g: 'cab', forte: 9 });
    c.rosto({ nariz: 0, boca: aberta ? 1 : 0, y: .36, afasta: .5, bochecha: '#ff9d8a', iris: '#7a3a5a', iris2: '#c06a8a' });
    const n = c.mat('#2f6a5a', 'chapado'), oN = m.tam === 'p' ? ['K.K'] : ['K..K']; c.decalque({ osso: c.cabeca, pos: [0, m.foc[3] + m.foc[1] * .5, fz], sprite: oN, mats: { K: n }, em: ['cab'], reto: 1, folga: 10 });
    c.mecha(c.cabeca, [[-m.foc[0] * .42, m.foc[3] - m.foc[1] * .34, fz * .9], [-m.foc[0] * .44, m.foc[3] + m.foc[1] * .42, fz * .97]], .8 + e * .28, 1, { mat: W, g: 'dente', lados: 6, gota: [[0, 1], [.5, .8], [1, .1]] });
    if (e === 1) { const C = c.mat('#fff6e4'), M = c.mat('#ffcf8a'); c.torno(c.cabeca, [[b * .3, a * 1.1, z * 1.08, 2], [b * .62, a * 1.06, z * 1.02, 2], [b * 1.02, a * .7, z * .7, 2], [b * 1.26, a * .3, z * .3, 2], [b * 1.32, .1, .1, 2]], { mat: C, g: 'casca', ambos: 1, lados: 20, rel: (u, v, i) => i === 0 ? 1.02 + .1 * (floor((u + .5) * 10) & 1) : 1, k: 'casca', pinta: (u, v, i) => ((u * 7 + 9) % 1 < .3 && v > .3 && v < .56) ? M : undefined, giro: [-.3, 0, .16] }); }
    if (e === 2) c.lenco({ mat: c.mat('#6a46ad'), estrela: c.mat('#ffcf4a', 'chapado'), tam: 7.4, k: .3 });
    if (e === 3) { const A = c.mat('#f7ae22'), h = filho(c.cabeca, [0, b * .5, -1], rot(-.12, 0, 0)); c.torno(h, [[-.6, a * 1.3, z * 1.36, 2], [.4, a * 1.34, z * 1.4, 2], [1, a * 1.02, z * 1.04, 2], [b * .5, a * .96, z * .96, 2], [b * .82, a * .62, z * .62, 2], [b * .96, .1, .1, 2]], { mat: A, g: 'capacete', lados: 24, pinta: (u, v) => abs(abs(u) - .5) < .05 && v > .3 ? c.mat('#d9822a') : undefined }); c.decalque({ osso: h, pos: [0, b * .4, z], sprite: ['...A...', '..AAA..', '.AAAAA.', 'AAAAAAA', '..AAA..', '..AAA..'], mats: { A: c.mat('#a8502f', 'chapado') }, em: ['capacete'], reto: 1, folga: 10 }); }
    // o tijolo de estimação
    if (c.anim === 'dorme') tijolo(c, filho(c.raiz, [m.cab[0] * 1.35, 2.4 + e * .4, m.comp * .5], rot(0, .3, 0)), 3.6 + e * .6);
    else if (c.anim === 'carinho' || c.anim === 'parado' || c.anim === 'gesto') { tijolo(c, filho(c.raiz, [m.rq * 1.85, 2.2 + e * .4, 1], rot(0, -.3, 0)), 3.4 + e * .7); }
    if (e === 3 && ['parado', 'gesto', 'carinho'].includes(c.anim)) { // carrinho de mão atrás
      const h = filho(c.raiz, [-m.rq * 2.35, 0, 4], rot(0, .25, 0)), F = c.mat('#ff7a4a'), ma = c.mat('#8a5a3a'), P = c.mat('#33224a'); c.torno(h, [[4.6, .1, .1, 6], [4.7, 4.4, 3, 6, .4], [10, 7.6, 4.6, 6, -.6], [10.6, 7, 4, 6, -.6], [10.7, .1, .1, 6, -.6]], { mat: F, g: 'carrinho', lados: 20 });
      const rd = filho(h, [-6.4, 3.6, 0], rot(Math.PI / 2, 0, 0)); c.torno(rd, [[-1.2, .1, .1], [-1.1, 3.6, 3.6], [1.1, 3.6, 3.6], [1.2, .1, .1]], { mat: P, g: 'roda', lados: 14 }); c.torno(rd, [[1, 1.5, 1.5], [1.7, 1.4, 1.4], [1.8, .1, .1]], { mat: c.mat('#ffcf4a'), g: 'eixo', lados: 10 });
      for (const s of [-1, 1]) { c.tubo(h, [[-5, 4.4, s * 3], [3, 6, s * 3.4], [11.4, 9, s * 3.4]], [[0, .9], [1, .9]], { mat: ma, g: 'cabo' + s, lados: 6 }); c.tubo(h, [[4.4, 6, s * 3], [5.2, .4, s * 3]], [[0, .8], [1, .8]], { mat: P, g: 'pezinho' + s, lados: 6 }); } tijolo(c, filho(h, [-2.6, 12, 0], rot(0, .2, .06)), 3, 'tj2'); tijolo(c, filho(h, [2.4, 11.6, 1], rot(0, -.3, -.1)), 2.7, 'tj3'); }
  },
  anims: {
    anda: { n: 12, fps: 12, f: (k, m, q, p) => { p.co[2] += 1.6; p.c[0] = .16; p.inc = 1.2; return p; } },
    festa: { f: (k, m, q, p) => { p.pulo *= .6; return p; } },
  },
  gesto: { cada: 13, n: 22, fps: 10, f: (k, m, q, p) => { const a = pico(k, .06, .5), d = pico(k, .56, .98); p.boca = a > .25 ? 'ri' : 'quieta'; p.olho = a > .25 ? 'bravo' : d > .2 ? 'pidao' : 'aberto'; p.c = [-.2 * a + .16 * d, 0, .16 * d]; p.FE = [m.rp + 2, m.pt + m.comp + 2 + a * 3 + sin(k * 60) * a, m.rp + 1]; p.FD = [...p.FE]; if (a < .1) { p.FE = [m.rp * .4, m.pt + m.comp, m.rp + 1.6]; p.FD = [...p.FE]; } return p; } },
  frente(T, x, y, { anim, t, g }) { const r = t % 13; if (anim === 'gesto' && r < 1.1 && r > .2) for (let i = 0; i < 3; i++) solta(T, ['x...', '.x..', '..x.', '..x.', '.x..', 'x...'], x + g.x + g.w * .82 + i * 4 + (r * 10 % 3), y + g.y + g.h * .34, i & 1 ? '#ffcf4a' : '#fff3e2'); },
  // construiu uma casinha e cobra visita em carinho
  arte(T, x, y, t, op, r) { x = Math.round(x); for (let l = 0; l < 6; l++) for (let i = 0; i < 6 - (l > 3 ? (l - 3) * 2 : 0); i++) { const w = 7, X = x - 34 + i * w + (l & 1 ? 3 : 0) + (l > 3 ? (l - 3) * w : 0), Y = y - 4 - l * 4, porta = l < 3 && (i === 2 || i === 3); if (!porta) solta(T, ['xxxxxxo', 'xxxxxx.', '......x'].slice(0, 3), X, Y, l & 1 ? '#c9694a' : '#d97a58', '#ffb48a', '#7a3038'); } r.pinta(T, x + 26, y, { ...op, anim: 'parado', t, giro: -.3 }); },
});
