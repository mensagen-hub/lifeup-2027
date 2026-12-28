// ETzinho de bolso: um disco com dono, do tamanho de um pires.
import { pet } from './_kit.js';
const { sin, cos, PI, round, floor } = Math, LUZES = ['#ff627d', '#ffcf4a', '#7cf06a', '#5ce1e6', '#f07cb4'];
const OLHOS = { aberto: { p: ['KKK.', 'KWKK', 'KKKK', '.KKK'], m: ['KKKK..', 'KWWKK.', 'KKWKKK', '.KKKKK', '..KKK.'], g: ['KKKK...', 'KWWKKK.', 'KWWKKKK', 'KKKKKKK', '.KKKKKK', '..KKKWK', '...KKK.'] } };
OLHOS.espelho = Object.fromEntries(Object.entries(OLHOS.aberto).map(([k, v]) => [k, v.map(l => [...l].reverse().join(''))]));
export default pet({
  id: 'ovni', nome: 'ETzinho', jeito: 'Veio estudar a Terra e ficou pelo pão de queijo.', tipo: 'flutuante', brilho: '#aeff58', amor: '#7cf06a',
  medidas: [
    { cab: [5.6, 5.2, 5], comp: 0, rq: 4, rp: 4, pf: 4, pt: 2, rm: 1, pata: 1.2, tam: 'p', voo: 7, R: 12 },
    { cab: [7, 6.6, 6.2], comp: 0, rq: 5, rp: 5, pf: 4, pt: 2, rm: 1, pata: 1.6, tam: 'm', voo: 9, R: 15.6 },
    { cab: [8.2, 7.8, 7.4], comp: 0, rq: 6, rp: 6, pf: 4, pt: 2, rm: 1, pata: 1.9, tam: 'g', voo: 11, R: 19.4 }],
  desenha(c, m, e, p) {
    const R = m.R, d = { R: c.R, p: c.quadril.p }, M = c.mat('#97a2e4'), M2 = c.mat('#6a70bc'), V = c.mat('#8fe85a'), h = R * .2, y0 = -m.rq * .4, s = p.est || 0;
    c.torno(d, [[y0 - h * 1.5, .1, .1, 2], [y0 - h * 1.4, R * .3, R * .3, 2], [y0 - h * .7, R * .62, R * .62, 2], [y0 - h * .1, R * .98, R * .98, 2], [y0 + h * .2, R, R, 2], [y0 + h * .5, R * .96, R * .96, 2], [y0 + h * 1.4, R * .56, R * .56, 2], [y0 + h * 1.5, .1, .1, 2]], { mat: M, g: 'disco', lados: 28, pinta: (u, v) => v < .42 ? M2 : undefined });
    const n = e + 5; for (let i = 0; i < n; i++) { const a = i / n * PI * 2, L = LUZES[i % 5], ac = c.anim === 'dorme' ? 0 : (i + floor((c.q || 0) / 2)) % 3 === 0; c.bola(d, [sin(a) * R * .8, y0 + h * .86, cos(a) * R * .8], [1.5, 1.2, 1.5], { mat: ac ? c.mat('#ffffff', 'neon') : c.mat(L, 'neon'), g: 'luz' + i }); }
    // o morador: cabeça grande, olho de noite e duas anteninhas
    c.cabeca.p = [d.p[0] + c.R[1] * (y0 + h * 1.4 + m.cab[1] * .86), d.p[1] + c.R[4] * (y0 + h * 1.4 + m.cab[1] * (.86 + s)), d.p[2] + c.R[7] * (y0 + h)];
    c.cranio({ mat: V }); const at = c.anim === 'dorme' ? 1 : 0, b = sin((c.k || 0) * PI * 2); for (const s of [-1, 1]) { const t = [s * m.cab[0] * (.7 + at * .5), m.cab[1] * (1.5 - at * .5) + b * .5 * s, 0]; c.tubo(c.cabeca, [[s * m.cab[0] * .3, m.cab[1] * .84, 0], [s * m.cab[0] * .5, m.cab[1] * 1.3, 0], t], [[0, .8], [1, .7]], { mat: V, g: 'antena' + s, lados: 6 }); c.bola(c.cabeca, t, [1.2 + e * .25, 1.2 + e * .25, 1.2 + e * .25], { mat: c.mat('#ffb5e0', 'neon'), g: 'pompom' + s }); }
    if (p.olho === undefined || p.olho === 'aberto') p.olho = 'aberto|espelho'; if (c.pisca) p.olho = 'fecha';
    c.rosto({ cor: '#1c1440', nariz: 0, traco: '#2a6a3a', afasta: .56, y: .06, olhos: OLHOS });
    if (e === 3) c.torno(d, [[y0 + h * 1.2, R * .6, R * .6, 2], [y0 + h * 1.8, R * .58, R * .58, 2], [y0 + h * 1.9, R * .5, R * .5, 2]], { mat: c.mat('#ffcf4a', 'ouro'), g: 'anel', lados: 24 });
    if (e > 1) c.bola(c.cabeca, [0, -m.cab[1] * .1, 0], [m.cab[0] * 1.5, m.cab[1] * 1.36, m.cab[2] * 1.5], { mat: c.mat('#c8f4ff', 'vidro'), g: 'bolha', vidro: .06, brilho: 0 });
  },
  // o raio que puxa coisas: pontilhado, atrás do disco
  atras(T, x, y, { t, anim, estagio: e, g }) { if (anim === 'dorme') return; const a = [0xff9affc8, 0xff6af0b8], h = -g.y - g.h, w = [5, 7, 9][e - 1]; for (let j = 0; j < h; j++) { const l = w + j * .7; for (let i = -round(l); i <= l; i++) if ((i + j * 3 + floor(t * 8)) % 4 === 0) { const X = x + i, Y = y - h + j; if (X >= 0 && Y >= 0 && X < T.w && Y < T.h) T.p[Y * T.w + X] = a[j & 1]; } } },
  gesto: { cada: 15, n: 20, fps: 10, f: (k, m, q, p) => { p.gi = (1 - cos(k * PI)) * PI; return p; } },
});
