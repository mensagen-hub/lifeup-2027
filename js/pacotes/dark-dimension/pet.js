// Nanquim, o corvo: mordomo do castelo. Feito de tinta, anda com as asas para trás e anota tudo.
import { pet, solta, soma, gira, lerp, rot, mul } from '../../boneco/pets/_kit.js';
import { TIPOS } from '../../boneco/materiais.js';
const { sin, cos, PI, abs, min, max, floor, round } = Math, TAU = PI * 2, lim = v => max(0, min(1, v)), sv = k => k * k * (3 - 2 * k), vai = (k, a, b) => sv(lim((k - a) / (b - a))), vem = (k, a, b, c, d) => vai(k, a, b) - vai(k, c, d);
// tinta que ainda pega luz: do anil ao lilás, nunca preto
TIPOS['dd-tinta'] = () => ({ r: [[44, 30, 96], [64, 47, 126], [86, 67, 158], [118, 96, 196], [166, 142, 238], [214, 198, 255]] });
const OLHOS = { // pálpebra reta de quem serviu três gerações
  aberto: { p: ['KKKK', 'LLKL', 'LLKL', '.LL.'], m: ['KKKKK', 'LLKKL', 'LLKKL', 'LLKKL', '.LLL.'], g: ['KKKKKK', 'LLLKKL', 'LLLKKL', 'LLLKKL', 'LLLLLL', '.LLLL.'] },
  meio: { p: ['....', 'KKKK', 'LLKL', '.LL.'], m: ['.....', '.....', 'KKKKK', 'LLKKL', '.LLL.'], g: ['......', '......', 'KKKKKK', 'LLLKKL', 'LLLKKL', '.LLLL.'] },
  baixo: { p: ['KKKK', 'LLLL', 'LKKL', '.KK.'], m: ['KKKKK', 'LLLLL', 'LLLLL', 'LLKKL', '.LKK.'], g: ['KKKKKK', 'LLLLLL', 'LLLLLL', 'LLKKLL', 'LLKKLL', '.LKKL.'] },
  feliz: { p: ['....', '.LL.', 'L..L'], m: ['.....', '.LLL.', 'LL.LL', 'L...L'], g: ['......', '..LL..', '.LLLL.', 'LL..LL', 'L....L'] },
  fecha: { p: ['....', '....', 'LLLL'], m: ['.....', '.....', 'LLLLL'], g: ['......', '......', '......', 'LLLLLL'] },
};
const M = [
  { cab: [9.4, 8.8, 8.6], comp: 0, rq: 7, rp: 7, pf: 4, pt: 5, rm: .8, pata: 2, tam: 'm', alto: 0, avanco: 0, bico: 5.4, asa: 13 },
  { cab: [9, 8.2, 8.2], comp: 4, rq: 7.4, rp: 6.6, pf: 4, pt: 6, rm: .9, pata: 2.4, tam: 'm', alto: 9, avanco: 1, bico: 7.8, asa: 23 },
  { cab: [10.2, 9.2, 9.2], comp: 6, rq: 8.6, rp: 7.6, pf: 5, pt: 7.4, rm: 1, pata: 2.8, tam: 'g', alto: 11, avanco: 1.4, bico: 9.6, asa: 30 }];
const nanquim = pet({
  id: 'dd-nanquim', nome: 'Nanquim', jeito: 'Mordomo do castelo. Educado, dramático e fofoqueiro, nessa ordem.', tipo: 'bipede', brilho: '#c09bff', amor: '#e078b0', medidas: M,
  desenha(c, m, e, p) {
    const T = c.mat('#4b3f78', 'dd-tinta'), T2 = c.mat('#4b3f78', 'dd-tinta', { teto: 2 }), B = c.mat('#d9a8c8'), B2 = c.mat('#a8749c'), L = c.mat('#f4e9c8', 'chapado'), K = c.mat('#2a1a58', 'chapado'), V = c.mat('#8a2c5c'), P2 = c.mat('#8f78cc'), O = c.mat('#f0c878', 'ouro'), [a, b, d] = m.cab, h = c.cabeca, r = c.raiz, w = q => soma(r.p, gira(r.R, q)), s0 = p.est || 0, dorme = c.anim === 'dorme', ar = p.arrepia || 0;
    const cartola = (o, y, t) => { const R0 = t, H = t * 1.6, q = { R: mul(o.R, rot(-.08, 0, -.26 - (p.torto || 0))), p: soma(o.p, gira(o.R, [a * .22 + (p.chapeu || 0) * a * 1.25, y + (p.chapeu || 0) * b * .9, 0])) }; c.torno(q, [[-.7, .1, .1, 2], [-.6, R0 * 1.62, R0 * 1.5, 2], [.4, R0 * 1.62, R0 * 1.5, 2], [.6, R0 * .96, R0 * .96, 2], [H * .5, R0 * .9, R0 * .9, 2], [H, R0 * 1.08, R0 * 1.08, 2], [H + .3, .1, .1, 2]], { mat: T2, g: 'chapeu', lados: 18, forte: 4, pinta: (u, v) => v > .3 && v < .56 ? V : undefined }); };
    if (dorme) { // vira mancha redonda. De chapéu, porque há limites
      const R = a * (e === 1 ? 1.05 : 1.32), H = b * (e === 1 ? 1 : 1.2) * (1 + (p.resp || 0) * .1), o = { R: r.R, p: [0, 0, 0] }; c.torno(o, [[0, R * 1.16, R * .9, 2], [.8, R * 1.2, R * .94, 2], [H * .2, R * 1.02, R * .84, 2], [H * .62, R * .82, R * .68, 2], [H * .92, R * .4, R * .34, 2], [H, .1, .1, 2]], { mat: T, g: 'cab', lados: 28 });
      for (const [x, z, q] of [[-1.35, .2, 2.4], [1.42, .34, 1.7]]) c.bola(o, [x * R, .5, z * R], [q, .9, q * .8], { mat: T, g: 'pingo' + x });
      c.decalque({ osso: o, pos: [-R * .1, H * .42, R * .86], n: [0, .25, 1], sprite: p.olho === 'fecha' ? ['........', '........', 'KKKKKKKK', '.KKKKKK.'] : ['KKKKKKKK', 'LLLKKKLL', 'LLLKKLLL', '.LLLLLL.'], mats: { L, K }, em: ['cab'], reto: 1, folga: 14, min: .1 }); if (e > 1) cartola({ R: r.R, p: [0, 0, 0] }, H * .94, a * .47); return;
    }
    /* pernas finas, dedos abertos */
    for (const k of ['TE', 'TD']) { const l = c.membro[k]; c.tubo(null, [soma(l.pe, [0, .5, 0]), l.junta, l.topo], [[0, m.rm], [1, m.rm * 1.1]], { mat: B2, g: 'perna' + k, lados: 6 }); for (const g of [-.6, 0, .6]) c.tubo(null, [soma(l.pe, [0, .7, 0]), soma(l.pe, gira(r.R, [sin(g) * m.pata * 1.4, .5, cos(g) * m.pata * 1.5]))], [[0, .9], [1, .6]], { mat: B2, g: 'dedo' + k, lados: 6 }); }
    /* cauda: pinga na 2, guarda estrelas na 3 */
    const q0 = c.quadril.p, yq = q0[1] - r.p[1]; if (e > 1) { const n = e === 3 ? 5 : 3, ce = e === 3 ? c.mat('#6a44b0') : 0, ca = (p.cauda || 0) + (e === 3 ? .5 : .3); for (let i = 0; i < n; i++) { const g = (i - (n - 1) / 2) * (e === 3 ? .24 : .3), C = m.rq * (e === 3 ? 3.1 : 1.6) * (1 - abs(g) * .4), x = sin(g + ca) * C; c.mecha(null, [w([0, yq, -m.rq * .6]), w([x * .5, e === 3 ? 4 + (n - 1 - i) * .9 : yq - m.rq * .25, -m.rq * .8 - C * .42]), w([x, e === 3 ? 3 + (n - 1 - i) * 3.4 : max(1.4, yq - m.rq * .8), -m.rq * .7 - C * .7])], m.rq * (e === 3 ? .29 : .34), e === 3 ? .5 : .34, { mat: ce || i & 1 ? ce || T2 : T, g: 'cauda' + i, ref: e === 3 ? [0, 1, 0] : gira(r.R, [1, 0, 0]), pinta: ce ? (u, v) => v > .9 ? P2 : undefined : undefined, gota: [[0, .8], [.4, 1], [.8, .9], [1, .1]] }); if (ce) for (const z of [.5 + i % 2 * .16, .84 - i % 3 * .06]) c.decalque({ osso: r, pos: [x * z, lerp(4, 3 + (n - 1 - i) * 3.4, z), -m.rq * .7 - C * .7 * z], n: [sin(c.giro) > 0 ? -.7 : .7, .2, cos(c.giro) < 0 ? -1 : 1], sprite: i === 2 && z > .7 ? ['.L.', 'LLL', '.L.'] : ['L'], mats: { L }, em: ['cauda' + i], reto: 1, folga: 14, min: 0 }); } }
    /* corpo */
    if (e > 1) { c.tronco({ mat: T }); const pt = w([p.co[0] * .4, c.peito.p[1] - r.p[1] + m.rp * .42, m.rp * .92]), n = { R: r.R, p: pt }; for (const s of [-1, 1]) c.placa(n, [[0, 0], [s * m.rp * .52, m.rp * .3], [s * m.rp * .52, -m.rp * .3]], 1.4, { mat: V, g: 'gravata' + s }); c.bola(n, [0, 0, .6], [1.2, 1.2, 1], { mat: O, g: 'no' });
      if (ar) for (let i = 0; i < 7; i++) { const g = (i - 3) * .5, y = c.peito.p[1] - r.p[1] - m.rp * .2; c.mecha(null, [w([sin(g) * m.rp * .8, y, cos(g) * m.rp * .8]), w([sin(g) * m.rp * (1.1 + ar * .5), y + ar * 2 - (i & 1) * 3, cos(g) * m.rp * 1.1])], 2.4, .5, { mat: T, g: 'corpo', ref: [0, 1, 0] }); } }
    /* asas: 0 atrás das costas, 1 abertas; frente traz a ponta para o peito */
    const ym = (e === 1 ? h.p[1] - r.p[1] - b * .02 : c.peito.p[1] - r.p[1] + m.rp * .25), rw = e === 1 ? a * .9 : m.rp * .92, W = m.asa; for (const s of [-1, 1]) { const ab = s < 0 ? p.aE ?? p.ab ?? 0 : p.aD ?? p.ab ?? 0, fr = s < 0 ? p.fE || 0 : p.fD || 0, n = e === 1 ? 3 : 4; for (let i = 0; i < n; i++) { const g = .95 - i * .42 - (1 - ab) * .3, Lw = W * (1 - i * .13), de = [[s * rw * .7, ym, 0], [s * (rw + 2.6 - i * .5), ym - W * (e === 1 ? .1 : .22) - i * 1.3, .6 - i * 1.4], [s * (rw * (.9 - i * .12)), ym - W * (e === 1 ? .2 : .46) - i * .8, -rw * (.7 + i * .1)]], at = [[s * rw * .7, ym, 0], [s * (rw * .8 + cos(g + .3) * Lw * .55), ym + sin(g + .3) * Lw * .55, -1.5 - i * .5], [s * (rw * .8 + cos(g) * Lw), ym + sin(g) * Lw, -2 - i * .5]], fo = [[s * rw * .7, ym, 0], [s * (rw + 2.4), ym - 5 - i, 3], [s * (rw * .34 + i * .8), ym - 4.6 - i * 1.4 + (p.risca || 0) * (s < 0 ? 1 : 0), rw * 1.32]]; c.mecha(null, de.map((q, j) => w(q.map((v, z) => { const u = lerp(v, at[j][z], ab); return lerp(u, fo[j][z], fr); }))), lerp(e === 1 ? 2.5 : e === 2 ? 3 : 3.7, W * .15, ab), .4, { mat: T2, g: 'asa' + s + (ab > .4 ? i : ''), forte: 3, ref: gira(r.R, [0, ab > .4 ? 1 : .2, 1 - ab]), gota: [[0, .8], [.4, 1.1], [.78, .9], [1, .14]], pinta: ab > .4 ? (u, v) => v > .84 ? P2 : undefined : undefined }); } }
    /* cabeça */
    if (e === 1) { h.p = w([p.co[0], m.pt + b * .92 + s0 * 3, 0]); c.cranio({ mat: T }); const v = sin((c.k || 0) * TAU) * .8; c.mecha(h, [[0, b * .5, 0], [.4, b * 1.16, -.4], [2.2 + v, b * 1.66, -1], [5 + v * 1.6, b * 1.74, -1.4]], a * .56, 1, { mat: T, g: 'cab', forte: 9, gota: [[0, 1.3], [.3, .84], [.7, .4], [1, .05]] }); } else { c.pescocao({ mat: T }); c.cranio({ mat: T }); }
    for (let i = 0; i < 3 && e > 1; i++) { const g = -.5 - i * .34, C = b * (.5 + ar * .5); c.mecha(h, [[0, cos(g) * b * .8, sin(g) * d * .8], [-(i - 1) * 1.6, cos(g) * b * (1 + ar * .2) + C * .5, sin(g) * d * 1.1 - C * .4], [-(i - 1) * 3, cos(g) * b + C * (.5 + ar * .5), sin(g) * d - C]], 2.5, .5, { mat: T, g: 'topete' + i, ref: [1, 0, 0] }); }
    if (ar) for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { const g = .5 + i * .5; c.mecha(h, [[s * sin(g) * a * .85, cos(g) * b * .85, 0], [s * sin(g) * (a + 5 * ar), cos(g) * (b + 5 * ar), -1]], 2.6, .5, { mat: T, g: 'cab', forte: 9, ref: [0, 0, 1] }); }
    const bk = m.bico, ab = p.bico || 0, by = -b * .2; if (ab > .05) c.mecha(h, [[0, by - 1.6, d * .72], [0, by - 2.4 - ab * 1.6, d + bk * .4], [0, by - 2.6 - ab * 3.6, d + bk * .72]], bk * .3, .7, { mat: B2, g: 'bicob', ref: [1, 0, 0], gota: [[0, 1], [.6, .8], [1, .1]] });
    c.mecha(h, [[0, by, d * .66], [0, by + .5, d + bk * .4], [0, by - .3, d + bk * .8], [0, by - 2, d + bk * 1.02]], bk * .42, .86, { mat: B, g: 'bico', forte: 4, lados: 12, ref: [1, 0, 0], gota: [[0, 1], [.35, .92], [.7, .56], [.92, .26], [1, .05]] });
    if (p.olho === undefined) p.olho = 'aberto'; c.rosto({ nariz: 0, boca: 0, afasta: e === 1 ? .52 : .54, y: .2, olhos: OLHOS, mats: { L, K, W: L } });
    if (e === 3) { const g = .6, cx = sin(g) * a, cz = cos(g) * d, o = { R: mul(h.R, mul(rot(0, g * .75, 0), rot(PI / 2, 0, 0))), p: soma(h.p, gira(h.R, [cx * 1.03, b * .2, cz * 1.06])) }; c.torno(o, [[-.5, 3.9, 3.9, 2], [-.4, 5, 5, 2], [.5, 5, 5, 2], [.6, 3.9, 3.9, 2]], { mat: O, g: 'monoculo', lados: 22 }); c.tubo(h, [[cx * 1.15, -b * .3, cz], [cx * 1.24, -b * .8, cz * .7], [cx * .9, -b * 1.35, cz * .7]], [[0, .55], [1, .55]], { mat: O, g: 'fio', lados: 5 }); }
    if (e > 1) cartola(h, b * .9, a * .47);
    /* caderninho: pendurado na 3, na asa quando anota */
    const livro = (o, t) => { c.placa(o, [[-t, -t * 1.2], [t, -t * 1.2], [t, t * 1.2], [-t, t * 1.2]], 2.2, { mat: V, g: 'livro' }); c.placa({ R: o.R, p: soma(o.p, gira(o.R, [.5, 0, 1.3])) }, [[-t * .74, -t * .96], [t * .7, -t * .96], [t * .7, t * .96], [-t * .74, t * .96]], .8, { mat: c.mat('#f4ece4'), g: 'folha' }); };
    if (p.livro) livro({ R: mul(r.R, rot(-.5, .5, .12)), p: w([rw * .42, ym - 4.4, rw * 1.6]) }, e === 1 ? 2.6 : 3.4); else if (e === 3) { const x = m.rq * .72, y = yq - 1, z = m.rq * .86; c.tubo(null, [w([m.rp * .2, ym - 1, m.rp * 1.02]), w([x * .8, y + 6, z * 1.12]), w([x, y + 2.6, z * 1.1])], [[0, .6], [1, .6]], { mat: O, g: 'corrente', lados: 5 }); livro({ R: mul(r.R, rot(0, .5, .1 + sin((c.k || 0) * TAU) * .05)), p: w([x, y - 1, z * 1.12]) }, 2.8); }
  },
  anims: {
    parado: { n: 24, fps: 8, f: (k, m, q, p) => { p.c = [0, vem(k, .5, .58, .86, .94) * .5, 0]; p.vira = .2; return p; } },
    anda: { f: (k, m, q, p) => { p.rol = cos(k * TAU) * .07; p.c = [-.08 + abs(sin(k * TAU)) * .12, 0, 0]; p.co[2] += 1 + sin(k * TAU * 2) * 1.4; p.cauda = cos(k * TAU) * .16; p.olho = 'meio'; return p; } },
    dorme: { n: 24, fps: 4, f: (k, m, q, p) => { p.resp = (1 - cos(k * TAU)) / 2; p.vira = 0; p.olho = q > 5 && q < 18 ? 'fecha' : 'espia'; return p; } },
    // arrepia inteiro, gosta, e depois finge que foi o vento
    carinho: { n: 24, fps: 9, f: (k, m, q, p) => { const g = vem(k, .02, .14, .52, .64); p.arrepia = g; p.ab = g * .22; p.c = [-.1 * g, vem(k, .64, .74, .9, 1) * .62, g * .12]; p.co = [0, m.alto, m.avanco]; p.rol = 0; p.olho = g > .4 ? 'feliz' : 'meio'; p.boca = 'quieta'; p.bico = g * .5; return p; } },
    // comemora como mordomo: tira a cartola e faz mesura
    festa: { n: 28, fps: 10, f: (k, m, q, p) => { const o = BASE(m), g = vem(k, .1, .32, .66, .88); return { ...o, inc: 1.5 - g * .34, co: [0, m.alto - g * m.alto * .22, m.avanco + g * m.alto * .5], c: [g * .5, 0, 0], aD: g * .72, fE: g, chapeu: m.comp ? g * .72 : 0, olho: g > .3 ? 'fecha' : 'aberto', cauda: 0 }; } },
    nivel: { n: 24, fps: 10, f: (k, m, q, p) => { const g = vem(k, .12, .36, .74, .94); return { ...BASE(m), ab: g, pulo: 0, est: g * .04, c: [-g * .16, 0, 0], bico: vem(k, .3, .4, .6, .7) * .8, olho: 'aberto' }; } },
  },
  // anota no caderno e confere se alguém viu
  gesto: { cada: 16, n: 40, fps: 9, f: (k, m, q, p) => { const g = vem(k, .04, .14, .88, .98); p.co[1] = m.alto; p.resp = 0; p.fD = g; p.fE = g; p.livro = g > .6; const l = vem(k, .6, .66, .84, .9); p.c = [(g - l) * .3, .1 + l * .7, 0]; p.risca = k > .16 && k < .58 ? sin(q * 1.6) * 1.3 : 0; p.olho = l > .3 ? 'meio' : g > .6 ? 'baixo' : 'aberto'; return p; } },
  // uma gota de cada vez cai da cauda e se desfaz
  atras(T, x, y, { t, anim, estagio: e, g, giro = 0 }) { if (e < 2 || anim !== 'parado') return; const k = (t % 5) / 1.6; if (k > 1) return; const X = round(x - sin(giro) * (e === 3 ? 22 : 13)), Y = y - 6; if (k < .4) solta(T, ['.x.', 'xxx', '.x.'], X, round(Y + k * 14), '#5a4aa0'); else for (let i = 0; i < 3; i++) if (k < .8 || i === 1) solta(T, k < .7 ? ['xx', 'xx'] : ['x'], X + (i - 1) * round(2 + k * 4), round(y - 1 - (k - .4) * 9), '#b89ce8'); },
  // a volta: poema de quatro versos sobre a maçaneta
  arte(T, x, y, t, op = {}, eu) {
    const X = round(x - 48), Y = round(y - 40), px = (i, j, w, h, c) => { for (let b = 0; b < h; b++) for (let a = 0; a < w; a++) solta(T, ['x'], X + i + a, Y + j + b, c); }; px(0, 0, 30, 40, '#3a2468'); px(1, 1, 28, 38, '#f4ece4'); px(1, 38, 28, 1, '#d0bcdc');
    px(12, 5, 6, 10, '#8a2c5c'); px(13, 6, 4, 8, '#b04a78'); px(11, 8, 5, 4, '#f0c878'); px(8, 9, 4, 2, '#d8a050'); px(14, 12, 1, 2, '#3a2468'); const V = [19, 15, 20, 12], n = min(1, t / 3) * 66; let s = 0; V.forEach((w, i) => { for (let a = 0; a < w && s < n; a++, s++) if ((a * 5 + i * 3) % 7) px(5 + a, 20 + i * 4 + ((a * 3 + i) % 4 === 0 ? -1 : 0), 1, 1, '#4b3f78'); }); if (n >= 66) px(20, 35, 5, 1, '#e078b0'); eu.pinta(T, x, y, { estagio: 2, anim: 'parado', ...op, t });
  },
});
const BASE = m => ({ q: [0, m.pt * .9 + m.rq * .3, 0], inc: 1.5, co: [0, m.alto, m.avanco * .5], c: [0, 0, 0], FE: [m.rp, m.pt, 0], FD: [m.rp, m.pt, 0], TE: [m.rq * .62, 0, 1], TD: [m.rq * .62, 0, 1], r: [.5, .3, .6], vira: .12 });
// sem confete nem faísca: a mesura já é a festa
const pinta = nanquim.pinta; nanquim.pinta = (T, x, y, op = {}) => pinta(T, x, y, op.anim === 'festa' || op.anim === 'nivel' ? { ...op, efeitos: 0 } : op);
export default nanquim;
