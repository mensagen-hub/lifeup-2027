// Susto, o fantasminha: morre de medo de gente e adora gente.
import { pet, filho, rot, solta, pico, mul, vai } from './_kit.js';
const { sin, cos, abs, PI, floor } = Math;
export default pet({
  id: 'pet-susto', nome: 'Susto', jeito: 'Tem medo de gente e adora gente.', tipo: 'flutuante', brilho: '#ffe9a8', amor: '#ffb5d8',
  medidas: [
    { cab: [8, 8, 7.4], comp: 0, rq: 5, rp: 5, pf: 5, pt: 2, rm: 1.6, pata: 1.8, tam: 'p', voo: 5, a: 19 },
    { cab: [10, 10, 9.2], comp: 0, rq: 6, rp: 6, pf: 6, pt: 2, rm: 2, pata: 2.2, tam: 'm', voo: 7, a: 25 },
    { cab: [12, 12, 11], comp: 0, rq: 7, rp: 7, pf: 7, pt: 2, rm: 2.3, pata: 2.6, tam: 'g', voo: 8, a: 31 }],
  desenha(c, m, e, p) {
    const W = c.mat(['#6a5a9c', '#9a88cc', '#b7a6e4', '#f2ecff', '#ffffff', '#ffffff']), k = (c.k || 0) * PI * 2, [a, b, z] = m.cab, d = { R: c.R, p: c.quadril.p }, A = m.a, est = c.mat('#f5a623', 'normal', { teto: 3 }), up = c.anim === 'festa' || c.anim === 'nivel' ? 1 : 0;
    // meias listradas balançando
    if (e > 1) for (const s of [-1, 1]) { const x = s * a * .36, w = sin(k + s) * 1.6; c.tubo(d, [[x, A * .1, 0], [x + w * .3, -A * .08, 0], [x + w, -A * .2, 1]], [[0, m.rm], [.98, m.rm], [1, .1]], { mat: c.mat('#fff3e2'), g: 'meia' + s, lados: 8, pinta: (u, v) => (v * 3.4 % 1) < .5 ? c.mat('#ff627d') : undefined }); c.bola(d, [x + w, -A * .2, 2], [m.rm * 1.15, m.rm * .9, m.rm * 1.7], { mat: c.mat('#ff627d'), g: 'pe' + s }); }
    c.cabeca = filho(d, [0, A * .6, 0], rot(...(p.c || [0, 0, 0]).map(x => x * .5)));
    const o = { mat: W, g: 'cab', forte: 9, lados: 28 }, ond = (u, v) => 1 + (1 - v) ** 2 * .13 * sin(u * PI * 2 * 5 + k);
    if (e === 1) { // guardanapo de quatro pontas
      c.torno(d, [[A * .02, a * 1.22, z * 1.2, 3.4], [A * .3, a * .98, z, 2.8], [A * .6, a, z, 2.3], [A * .84, a * .78, z * .78, 2.1], [A * .98, a * .3, z * .3, 2], [A, .1, .1, 2]], { ...o, ambos: 1, rel: (u, v) => 1 + (1 - v) ** 2 * .24 * cos(u * PI * 8), k: 'g', pinta: (u, v) => v < .08 ? c.mat('#ff9fc0') : undefined }); }
    else c.torno(d, [[-A * .02, a * 1.12, z * 1.14, 2.2], [A * .12, a * 1.02, z * 1.02, 2.2], [A * .34, a * .96, z * .96, 2.2], [A * .6, a, z, 2.2], [A * .8, a * .84, z * .84, 2.1], [A * .94, a * .5, z * .5, 2], [A, .1, .1, 2]], { ...o, ambos: 1, rel: ond, pinta: e === 3 ? (u, v) => { const U = u * 8, V = v * 5.4 + (floor(U + 50) & 1) * .5, x = U - floor(U) - .5, y = V - floor(V) - .5; return v < .5 && abs(x) + abs(y) < .27 ? est : undefined; } : undefined });
    // bracinhos embaixo do lençol
    for (const s of [-1, 1]) { const y = up ? A * .74 : c.anim === 'carinho' ? A * .4 : A * .34 + sin(k + s) * .8, x = up ? a * 1.3 : c.anim === 'carinho' ? a * .5 : a * 1.12, zz = c.anim === 'carinho' ? z * 1.05 : z * .3; c.mecha(d, [[s * a * .74, A * .42, 0], [s * (a + x) * .5, (y + A * .42) / 2, zz * .7], [s * x, y, zz]], m.pata * 1.25, .9, { mat: W, g: 'cab', forte: 2, gota: [[0, .8], [.6, 1], [.9, .8], [1, .1]] }); }
    c.rosto({ y: -.02, afasta: .44, nariz: 0, bochecha: '#ffb5d8', bochecha2: 1, cor: '#33205e', iris: '#33205e', iris2: '#7d57c2', traco: '#54309a' });
    if (e === 3) { // coroa de papel e lanterninha
      const O = c.mat('#ffcf4a'), h = filho(c.cabeca, [0, b * .92, 0], rot(-.1, 0, -.14)); c.torno(h, [[0, a * .56, z * .56, 2], [2.8, a * .6, z * .6, 2]], { mat: O, g: 'coroa', ambos: 1, lados: 20 });
      for (let i = 0; i < 6; i++) { const g = i * PI / 3 + .3; c.placa({ R: mul(h.R, rot(0, g, 0)), p: vai(h, [sin(g) * a * .58, 2.6, cos(g) * z * .58]) }, [[-3, -.6], [3, -.6], [0, 4.4]], 1, { mat: O, g: 'coroa' }); }
      const l = filho(d, [a * 1.12 + 1, (up ? A * .74 : A * .34) + sin(k + 1) * .8 - 4.4, z * .3 + 1]); c.torno(l, [[-3, 1.4, 1.4, 4], [-2.6, 2.4, 2.4, 4], [2, 2.4, 2.4, 4], [2.6, 1.2, 1.2, 4], [3.4, .1, .1, 4]], { mat: c.mat('#ffe48a', 'neon'), g: 'lanterna', lados: 12, pinta: (u, v) => v < .14 || v > .76 ? c.mat('#54309a') : undefined }); }
  },
  anims: {
    // de costas, tromba e pede licença
    anda: { n: 16, fps: 10, f: (k, m, q, p) => { p.gi = sin(k * PI * 2) * .5; p.olho = k > .4 && k < .7 ? 'susto' : 'aberto'; return p; } },
  },
  gesto: { cada: 12, n: 20, fps: 10, f: (k, m, q, p) => { const a = pico(k, .04, .4), b = pico(k, .45, .98); p.olho = a > .15 ? 'susto' : b > .2 ? 'pidao' : 'aberto'; p.boca = a > .15 ? 'o' : 'quieta'; p.pulo += a * 5; p.est = a * .1; p.gi = -b * .5; return p; } },
  frente(T, x, y, { anim, t, g }) { const r = t % 12; if (anim === 'gesto' && r > .1 && r < .9) solta(T, ['xx', 'xx', 'xx', '..', 'xx'], x + g.x + g.w + 3, y + g.y + 4, '#ffcf4a', undefined, '#33205e'); },
  // vestiu os móveis de fantasma para fazer amigos
  arte(T, x, y, t, op, r) { for (const [dx, w, h] of [[-34, 11, 26], [-14, 8, 18]]) { const X = Math.round(x + dx), Y = Math.round(y), put = (i, j, c) => { if (i >= 0 && j >= 0 && i < T.w && j < T.h) T.p[j * T.w + i] = c; }; for (let j = 0; j <= h; j++) { const q = j / h, l = Math.round(w * (q < .2 ? .62 + q * 1.4 : .9 + q * .16)); for (let i = -l; i <= l; i++) if (j < h || ((i + 40) >> 1) & 1) put(X + i, Y - h + j, abs(i) === l || j === 0 ? 0xff9c5a6a : i > l * .4 ? 0xffe4a6b7 : 0xffffecf2); } for (const s of [-1, 1]) for (let i = 0; i < 2; i++) for (let j = 0; j < 3; j++) put(X + s * 3 + i - 1, Y - h + 7 + j, 0xff5e2033); } r.pinta(T, x + 22, y, { ...op, anim: 'parado', t, giro: -.3 }); },
});
