// Dragãozinho: um bicho-preguiça que jura ser dragão. A fantasia tem capuz, chifre e asa.
import { pet, solta, pico, trecho, suave } from './_kit.js';
const { sin, abs } = Math;
const OLHOS = { meio: { p: ['....', 'KKKK', 'KWKK', '.KK.'], m: ['.....', '.....', 'KKKKK', 'KWWKK', '.KKK.'], g: ['......', '......', 'KKKKKK', 'KWWKKK', 'KKKKKK', '.KKKK.'] } };
export default pet({
  id: 'tpreguica', nome: 'Dragãozinho', jeito: 'Cospe fogo amanhã, se der.', tipo: 'bipede', brilho: '#8fe85a',
  medidas: [
    { cab: [9, 8.2, 7.8], foc: [5.6, 3.6, 2.6, -1.6, 5.8], comp: 5, rq: 6, rp: 5, pf: 5.4, pt: 2.6, rm: 1.9, pata: 2.2, alto: 8.4, avanco: 1, tam: 'p', asa: 7 },
    { cab: [11, 10, 9.6], foc: [7, 4.6, 3.2, -2, 7.2], comp: 7, rq: 7.8, rp: 6.4, pf: 7.4, pt: 3.6, rm: 2.4, pata: 2.8, alto: 10.6, avanco: 1.2, tam: 'm', asa: 11 },
    { cab: [13, 11.8, 11.4], foc: [8.4, 5.6, 3.8, -2.4, 8.6], comp: 9.4, rq: 9.8, rp: 8, pf: 9.4, pt: 4.6, rm: 2.9, pata: 3.4, alto: 12.8, avanco: 1.4, tam: 'g', asa: 16 }],
  desenha(c, m, e, p) {
    const V = c.mat('#5cc04a'), B = c.mat('#f2e08a'), L = c.mat('#ff9a4a'), C = c.mat('#e8c8a0'), T = c.mat('#a8714a'), G = c.mat('#fff3e2'), A = c.mat('#8a58c8');
    c.rabo({ mat: V, compr: m.rq * 1.9, r: m.rm * 1.5, gota: [[0, 1.2], [.4, .9], [.8, .5], [1, .06]] }); c.crista({ mat: L, n: 3, tam: m.rp * .62 });
    c.asas({ mat: A, dentro: L, forma: 'morcego', tam: m.asa }); c.pernas({ mat: V, pata: V, coxa: 1 });
    for (const k of ['FE', 'FD', 'TE', 'TD']) { const l = c.membro[k]; for (const x of [-1, 0, 1]) { const f = l.frente && l.alto; c.mecha({ R: c.raiz.R, p: l.pe }, [[x * m.pata * .5, f ? -m.pata * .2 : m.pata * .5, m.pata * (f ? .7 : 1.2)], [x * m.pata * .62, f ? -m.pata * 1.2 : .5, m.pata * (f ? 1 : 1.9)]], .6 + m.pata * .1, 1, { mat: G, g: 'garra' + k, lados: 5 }); } }
    c.tronco({ mat: V, pinta: (u, v, i, P) => { const l = P.local(i, c.peito), h = l[2] * -1; return l[0] ** 2 < (m.rq * .66) ** 2 && l[1] < -m.rp * .1 ? ((h * .55 + 40) % 1.8 < .5 ? c.mat('#f2e08a', 'normal', { teto: 2 }) : B) : undefined; } });
    c.pescocao({ mat: V }); const f = m.cab;
    // capuz verde em volta da cara de preguiça
    c.cranio({ mat: V, focinho: C, pinta: (u, v, i, P) => { const l = P.local(i, c.cabeca), x = l[0] / f[0], y = (l[1] + f[1] * .1) / f[1]; if (l[2] < 0) return undefined; const d = (x / .8) ** 2 + (y / .7) ** 2; if (d > 1) return d < 1.22 ? c.mat('#5cc04a', 'normal', { teto: 1 }) : undefined; return ((abs(x) - .47 + (y - .1) * .3) / .27) ** 2 + ((y - .1) / .32) ** 2 < 1 ? T : C; } });
    c.chifres({ mat: G, tam: f[1] * .62, ang: .62, tras: .1, abre: .5 }); c.orelhas({ mat: L, forma: 'pe', tam: f[1] * .6, abre: .75, ang: 1.25, larg: .5, alta: .9 });
    c.rosto({ y: .1, afasta: .47, olhos: OLHOS, narizY: m.foc[3] - .4, narizes: { p: ['KK'], m: ['KKK', '.K.'], g: ['KKKK', 'KKKK', '.KK.'] }, nariz: '#4a2a3a', bochecha: '#ff8f7a', iris: '#4a2a3a', iris2: '#8a5a4a' });
    // broto na cabeça; no estágio 3 floresce
    const b = f[1] * .94, w = sin((c.k || 0) * 6.283) * .8, F = c.mat('#aeff58'); c.tubo(c.cabeca, [[0, b, 0], [w * .5, b + 2 + e, 0]], [[0, .8], [1, .7]], { mat: F, g: 'broto', lados: 5 }); for (const s of [-1, 1]) c.mecha(c.cabeca, [[w * .5, b + 1.6 + e, 0], [s * (2 + e) + w, b + 3.4 + e * 1.3, 0], [s * (4 + e * 1.3) + w, b + 1.8 + e, .6]], 1.4 + e * .35, .45, { mat: F, g: 'broto' + s, ref: [0, 1, 0] });
    if (e === 3) { const y = b + 6; for (let i = 0; i < 5; i++) c.bola(c.cabeca, [w + sin(i * 1.257) * 2.4, y + Math.cos(i * 1.257) * 2.4, 1], [1.7, 1.7, 1], { mat: c.mat('#ff8fb8'), g: 'flor' }); c.bola(c.cabeca, [w, y, 1.8], [1.4, 1.4, 1], { mat: c.mat('#ffcf4a'), g: 'miolo' }); }
  },
  anims: {
    parado: { fps: 5, f: (k, m, q, p) => { p.olho = 'meio'; p.asa = .35 + sin(k * 6.283) * .06; p.c[2] = sin(k * 6.283) * .05; return p; } },
    anda: { n: 12, fps: 6, f: (k, m, q, p) => { p.olho = 'meio'; p.asa = .3; return p; } },
    carinho: { f: (k, m, q, p) => { p.asa = .5 + sin(k * 6.283) * .4; return p; } },
    festa: { f: (k, m, q, p) => { p.asa = .5 + sin(k * 6.283 * 2) * .5; p.pulo *= .8; return p; } }, nivel: { f: (k, m, q, p) => { p.asa = .5 + sin(k * 6.283 * 4) * .5; return p; } },
  },
  // boceja e solta uma fumacinha: é o fogo de hoje
  gesto: { cada: 12, n: 22, fps: 9, f: (k, m, q, p) => { const a = pico(k, .05, .75); p.olho = a > .3 ? 'feliz' : 'meio'; p.boca = a > .3 ? 'o' : 'quieta'; p.c = [-.24 * a, 0, 0]; p.asa = .3 + a * .4; return p; } },
  frente(T, x, y, { anim, t, estagio: e, g }) { const r = t % 12; if (anim !== 'gesto' || r < .9) return; const k = suave(trecho(r, .9, 2.3)); if (k < 1) for (let i = 0; i < 3; i++) solta(T, i ? 'ponto' : 'coracaozinho', x + g.x + g.w * .7 + k * 12 + i * 3 - k * i, y + g.y + g.h * .42 - k * 9 - i * 2 * k, k < .3 ? '#ff9a4a' : '#e8dcff'); void e; },
});
