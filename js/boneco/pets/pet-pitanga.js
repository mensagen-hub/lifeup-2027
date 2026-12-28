// Pitanga, o panda vermelho: levanta os braços para parecer maior. Não funciona.
import { pet, filho, rot, solta, pico, BASES } from './_kit.js';
const { sin, abs, PI, cos } = Math;
export default pet({
  id: 'pet-pitanga', nome: 'Pitanga', jeito: 'Coragem de tamanho grande em corpo de almofada.', tipo: 'quadrupede', brilho: '#7fdc6a',
  medidas: [
    { cab: [9.6, 7.8, 7.8], foc: [4.4, 3, 3, -2.6, 5.8], boch: 1.08, comp: 5.6, rq: 5.2, rp: 4.4, pf: 5, pt: 3.4, rm: 2, pata: 2.3, alto: 8.4, avanco: 1.4, tam: 'p', rb: 17 },
    { cab: [11.8, 9.4, 9.4], foc: [5.4, 3.6, 3.6, -3.2, 7], boch: 1.08, comp: 8.6, rq: 7, rp: 5.8, pf: 8, pt: 5.4, rm: 2.5, pata: 2.9, alto: 10.4, avanco: 1.8, tam: 'm', rb: 21 },
    { cab: [14, 11.2, 11.2], foc: [6.4, 4.2, 4.2, -3.8, 8.4], boch: 1.08, comp: 11.4, rq: 8.8, rp: 7.4, pf: 11, pt: 7.2, rm: 3.1, pata: 3.5, alto: 12.6, avanco: 2.2, tam: 'g', rb: 26 }],
  desenha(c, m, e, p) {
    const K = c.mat('#d2602f'), S = c.mat('#5e3452'), W = c.mat('#fff3e2'), Y = c.mat('#f3a45a'), [a, b] = m.cab, f = m.foc;
    c.rabo({ mat: K, compr: m.rb, r: m.rb * .27, forma: 'felpa', listra: Y, voltas: 5.4, ponta: S });
    c.pernas({ mat: S, pata: S }); c.tronco({ mat: K, pinta: (u, v, i, P) => { const l = P.local(i, c.peito); return l[1] < -m.rp * .16 || l[2] > m.rp * .4 && l[1] < m.rp * .3 && abs(l[0]) < m.rp * .6 ? S : undefined; } }); c.pescocao({ mat: K });
    if (e === 1) c.lenco({ mat: c.mat('#25aeaa'), tam: 5.4 }); else { // cachecol com ponta solta
      const A = c.mat('#25aeaa'), B = c.mat('#8fe0d0'); c.coleira({ mat: A, r: m.rp * .72 + 2.2 }); const F = { R: c.raiz.R, p: c.frenteColar }, w = sin((c.k || 0) * PI * 2) * 1.2, L = m.rp * 1.5; c.torno(filho(F, [0, 2.4, -1], rot(.1, 0, 0)), [[-1.6, .1, .1, 2.4], [-1.4, 3, 2, 2.4], [1.4, 3, 2, 2.4], [1.6, .1, .1, 2.4]], { mat: A, g: 'no', lados: 12 }); c.tubo(F, [[2, 2, -.4], [3.4 + w * .3, 2 - L * .5, 0], [3.6 + w, 2 - L, -.6]], [[0, 1.6, 1], [.6, 2.4, .9], [.99, 2.6, .9], [1, .1]], { mat: A, g: 'pontal', lados: 8, pinta: (u, v) => (v > .5 && v < .64 || v > .78 && v < .9) ? B : undefined }); }
    c.cranio({ mat: K, focinho: W, pinta: (u, v, i, P) => { const l = P.local(i, c.cabeca), x = abs(l[0]) / a, y = l[1] / b; if (l[2] < 0) return undefined; if ((l[0] / (f[0] * 1.1)) ** 2 + ((l[1] - f[3]) / (f[1] * 1.15)) ** 2 < 1) return W; if (((x - .4) / .15) ** 2 + ((y - .5) / .13) ** 2 < 1) return W; if (((x - .74) / .22) ** 2 + ((y + .24) / .36) ** 2 < 1) return W; return abs(x - .6 - (y + .3) * -.2) < .07 && y < -.22 && y > -.8 ? S : undefined; } });
    c.orelhas({ mat: W, forma: 'redonda', tam: b * .92, ang: .82, dentro: S, dr: .2 }); c.rosto({ y: .06, afasta: .48, iris: '#5e3452', iris2: '#a0607a', nariz: '#33183a', traco: '#5e2440' });
    // mochila de folha com um broto que floresce no nível novo
    if (e === 3) { const G = c.mat('#4fae5c'), g2 = c.mat('#8fe07a'), h = filho({ R: c.peito.R, p: c.peito.p }, [0, m.rp * .8, -m.rp * .7]); c.bola(h, [0, 1, 0], [6, 4.6, 5.4], { mat: G, g: 'mochila', pinta: (u, v) => abs(u) > .485 || abs(u) < .012 ? g2 : undefined }); const d = c.anim === 'nivel' ? 1 : 0; for (const s of [-1, 1]) c.mecha(h, [[0, 5, 0], [s * 2.4, 8.4, 0], [s * 5.6, 8, 0]], 1.9, .5, { mat: g2, g: 'broto' + s, ref: [0, 1, 0] }); if (d) for (let i = 0; i < 5; i++) c.bola(h, [sin(i * 1.257) * 2.6, 9.6 + cos(i * 1.257) * 2.6, 0], [1.8, 1.8, 1.4], { mat: c.mat('#ff8fb8'), g: 'flor' }); }
  },
  anims: {
    parado: { f: (k, m, q, p) => { p.r = [.95 + sin(k * PI * 2) * .1, .42, .9]; return p; } },
    anda: { f: (k, m, q, p) => { p.gi *= 2.2; p.rol *= 1.6; p.r = [sin(k * PI * 2) * .5, .42, .2]; return p; } },
    dorme: { f: (k, m, q, p) => { p.r = [1.05, .16, 1.5]; return p; } },
    // tenta assustar, reconhece e pede colo
    carinho: { n: 20, fps: 10, f: (k, m, q, p) => { const s = sin(k * PI * 6) * .8; if (k < .34) { const T = m.pt + m.comp + m.pf * .7; return { ...p, ...ergue(m), FE: [m.cab[0] + m.pata * .7, T + s, 2], FD: [m.cab[0] + m.pata * .7, T - s, 2], olho: 'bravo', boca: 'reta', c: [0, 0, 0], rol: 0 }; } return { ...p, ...ergue(m), FE: [m.rp * .8, m.pt + m.comp + 1, m.rp + 5], FD: [m.rp * .8, m.pt + m.comp + 1, m.rp + 5], olho: 'feliz', boca: 'ri', c: [-.12, 0, s * .1], rol: s * .03 }; } },
    // braços no alto e cai sentada
    festa: { n: 20, fps: 11, f: (k, m, q, p) => { if (k < .62) { p.pulo *= .3; p.olho = 'aberto'; p.boca = 'ri'; return p; } const z = BASES.senta(m), i = pico(k, .62, .8); z.pulo = i * 3; z.est = k > .8 ? -pico(k, .78, 1) * .12 : 0; z.olho = k > .76 ? 'susto' : 'aberto'; z.boca = 'o'; z.FE = [m.rp * 1.6, m.rq * 1.2, z.q[2] + m.comp]; z.FD = [...z.FE]; return z; } },
  },
  gesto: { cada: 14, n: 20, fps: 10, f: (k, m, q, p) => { const a = pico(k, .05, .95) > .3; if (!a) return p; const T = m.pt + m.comp + m.pf * .7, s = sin(k * 40) * .7; return { ...p, ...ergue(m), FE: [m.cab[0] + m.pata * .7, T + s, 2], FD: [m.cab[0] + m.pata * .7, T - s, 2], olho: k > .7 ? 'pidao' : 'bravo', boca: 'reta', c: [0, 0, 0] }; } },
  frente(T, x, y, { anim, t, g }) { if (anim !== 'nivel') return; for (let i = 0; i < 6; i++) { const k = (t / 1.5 + i / 6) % 1, a = i * 1.05 + t * 3; solta(T, ['.xx', 'xx.'], x + cos(a) * (g.w * .5 + 6), y - k * 56, i & 1 ? '#7fdc6a' : '#ffb25a', undefined, '#33505a'); } },
  // levou as almofadas para o alto e mora lá
  arte(T, x, y, t, op, r) { x = Math.round(x); const C = ['#7d57c2', '#ff627d', '#25aeaa', '#ffcf4a']; for (let i = 0; i < 4; i++) { const w = 22 - i * 2, X = x + (i & 1 ? 2 : -2), l = 'x'.repeat(w), b = '.' + 'x'.repeat(w - 2) + '.'; solta(T, [b, '.ooo' + l.slice(4), l, l, l, b], X, y - 4 - i * 7, C[i], '#fff3e2', '#33205e'); } r.pinta(T, x, y - 28, { ...op, anim: 'dorme', t, giro: .4 }); },
});
const ergue = m => { const b = BASES.ergue(m); return { ...b, vira: .16 }; };
