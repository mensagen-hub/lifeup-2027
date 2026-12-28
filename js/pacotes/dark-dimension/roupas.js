// Dark Dimension: roupas. Nada é preto: o escuro começa no roxo e quem desenha é o filete da lua.
import * as m from '../../boneco/moldes.js';
import { OLHOS, OLHOS_COR, CARAS, estreita, espelha } from '../../boneco/rosto.js';
import { rot, vai, norma, menos, soma, lerp, base, caminho } from '../../boneco/motor.js';
import { mistura } from '../../mundo/tela.js';
import { P, n32, familia, cicla, liso, fase, acha, matCeu, giraCeu, vidros, lasca, cristal, filho } from './vidro.js';
const { sin, cos, abs, min, max, PI, floor, round, hypot, asin } = Math, DOIS = [['E', -1], ['D', 1]], TAU = PI * 2;
const senta = c => ['E', 'D'].every(k => c.lado[k].quad[1] - c.lado[k].joe[1] < 9) ? 1 : 0;
const joga = c => { const f = fase(c) * TAU; return [sin(f), cos(f)]; };

/* ---------- armadura ---------- */
const FEN = familia('#c89cff', 4);
export const armadura = { slot: 'torso', monta: c => {
  const t = c.tronco, md = c.med, V = vidros(c), fe = FEN.map(h => liso(c, h)), vi = c.mat(P.vinho, 'veludo2'), lu = c.mat(P.lua, 'metal'), [w1, w2] = joga(c);
  // malha por baixo: onde as placas não encostam, a luz de dentro aparece
  m.blusa({ cor: '#43376f', tipo: 'couro', folga: .7, caimento: .1, compr: -4, manga: 1, mangaFolga: .6, gola: 'alta', golaAlta: 4, golaCor: '#43376f', lisa: 1, pinta: (u, v, k, i, Q, y) => y > 6 && y < 23 ? fe[(floor(y / 4 + abs(u) * 6)) & 3] : undefined, pintaManga: (u, v) => v > .33 && v < .37 || v > .62 && v < .66 ? fe[2] : undefined })(c);
  const A = c.em(14), W = A[0] + 2.6, Z = A[1] + 3, z0 = A[2], pl = (pts, g, L = 1, sob = 0) => { const n = pts.length, cx = pts.reduce((s, p) => s + p[0], 0) / n, cy = pts.reduce((s, p) => s + p[1], 0) / n, a = asin(max(-.96, min(.96, cx * .86))), k = c.em(cy)[1] / A[1], b = filho(t, [sin(a) * W * .97, cy, (cos(a) * (Z * k + sob) + z0 * L) * L], rot((14 - cy) * .012 * L, L > 0 ? a : PI - a, 0)); lasca(c, b, pts.map(p => [(p[0] - cx) * W * 1.06 * L, (p[1] - cy) * .94]), g, { ax: .6, ay: 1.2, esp: 1.8 }); };
  // peito: cinco lascas, nenhuma igual
  pl([[-1.02, 20.6], [-.2, 23], [.02, 15.6], [-.32, 11.2], [-1.04, 14.4]], 'pl1'); pl([[-.1, 23], [.9, 21.4], [1.04, 15.6], [.42, 12.2], [.12, 15.2]], 'pl2'); pl([[-.26, 10.4], [.06, 14.2], [.36, 11.2], [.24, 6.2], [-.16, 5.6]], 'pl3', 1, 1); pl([[-1.02, 13], [-.36, 10], [-.24, 5.4], [-.9, 5.6]], 'pl4'); pl([[1.02, 14.4], [.46, 10.8], [.32, 5.6], [.92, 5.6]], 'pl5');
  pl([[-1, 21], [.1, 23.4], [.3, 14.4], [-.4, 10.4], [-1, 13]], 'pl6', -1); pl([[.2, 23.4], [1, 21], [1, 14.6], [.5, 9.8], [.38, 14]], 'pl7', -1); pl([[-1, 12], [-.46, 9.4], [.24, 13], [.4, 9.2], [.2, 5.4], [-.9, 5.4]], 'pl8', -1, .6); pl([[1, 13.4], [.5, 8.8], [.4, 5.4], [.92, 5.4]], 'pl9', -1);
  // faixa que marca a cintura, com a lua no fecho
  c.torno(t, c.aneis(.4, 5.8, 2.8, .1), { mat: c.mat(P.vinho, 'cetim'), g: 'faixa', lados: 22, pinta: (u, v) => v < .14 || v > .86 ? c.mat('#b04a72') : (v * 3 + u * 3) % 1 < .12 ? c.mat(P.vinho, 'normal', { teto: 2 }) : undefined });
  c.decalque({ osso: t, pos: [0, 3.2, c.em(3)[1] + 4], sprite: ['..LLL..', '.LLg...', 'LLg....', 'LLg...L', '.LLg.LL', '..LLLL.'], mats: { L: liso(c, P.lua), g: liso(c, '#d8b8a0') }, em: ['faixa'], reto: 1, folga: 12 });
  const q = c.quadril, e = c.em(0), pt = [[-e[0] * .55, 1, e[1] * .7 + 3], [-e[0] * .8 + c.bal[0], -7, e[1] * .7 + 4.4], [-e[0] * .86 + c.bal[0] * 2 + w1, -16, e[1] * .6 + 4]]; for (const [d, L] of [[0, 1], [4, .74]]) c.tubo(q, pt.map(p => [p[0] + d * L, p[1] * L, p[2] - d * .3]), [[0, 2.4, .7], [.5, 2.7, .7], [.97, 3, .6], [1, .2, .1]], { mat: c.mat(P.vinho, 'cetim'), g: 'ponta' + d, lados: 8, ref: [1, 0, .3], pinta: (u, v) => v > .86 && v < .93 ? lu : undefined });
  // saiote só do lado direito
  if (!senta(c)) for (const [a, h, k] of [[.5, 13, 0], [1.25, 17, 1], [2.1, 14, 2]]) { const b = filho(q, [sin(a) * (e[0] + 2.4), 1.6, cos(a) * (e[1] + 2.6)], rot(-.16, a, 0)); lasca(c, b, [[-4.8, 0], [4.6, .6], [5.4, -h * .6], [1, -h], [-4.4, -h * .5]], 'sai' + k, { esp: 1.4, ay: 2 }); }
  // ombros: o direito é uma torre
  const cr = (o, p, r, h, x, y, g, n = 5) => cristal(c, filho({ R: t.R, p: o }, p, rot(x, .3, y)), r, h, g, { n }), oD = c.lado.D.omb, oE = c.lado.E.omb, b = md.br;
  cr(oD, [1.5, -2, 0], b + 3.4, 10, .1, -.5, 'om1', 6); cr(oD, [b + .4, 1, -.6], 4.6, 31, -.08, -.36, 'om2'); cr(oD, [b + 4, -2, 1], 3.8, 20, .12, -.8, 'om3'); cr(oD, [b - 3.6, 2.4, -2], 2.8, 15, -.1, -.06, 'om4'); cr(oD, [b + 3, -5, 2.4], 2.6, 10, .3, -1.2, 'om5');
  cr(oE, [-1.5, -2.4, 0], b + 3, 8.4, .1, .6, 'on1', 6); cr(oE, [-b - 2, -1.6, .6], 3, 11, .1, .86, 'on2'); cr(oE, [-b + 1.6, 1, -1], 2.4, 8, -.1, .3, 'on3');
  // antebraços
  for (const [k, s] of DOIS) { const a = c.lado[k].ante, r = b + 1.6; c.torno(a, [[1, .1, .1, 2], [1.2, r - .6, r - .6, 2], [6, r + .8, r + .8, 2], [11, r + 1.4, r + 1.4, 2], [12, .1, .1, 2]], { mat: V[1], g: 'brac' + k, lados: 18, pinta: (u, v) => { const j = ((u + .5) * 6 + .2) % 6, f = j % 1; return v > .9 || f < .12 ? V[4] : V[[0, 1, 2, 3, 2, 1][floor(j)]]; } }); cristal(c, filho(a, [s * r * .8, 8, 0], rot(0, 0, -s * .5)), 2, 9, 'esp' + k, { n: 4 }); }
  // lascas que não quiseram grudar
  for (const [i, [x, y, z, r, h]] of [[W + 9, 30, -3, 1.8, 7], [W + 13, 19, 2, 1.5, 5.6], [-W - 9, 25, -2, 1.5, 5.6], [W + 6, 3, 4, 1.5, 5.6], [-W - 7, 6, -4, 1.7, 6.4]].entries()) cristal(c, filho(t, [x, y, z], rot(.2, i, .3 * (i & 1 ? 1 : -1))), r, h, 'solta' + i, { n: 4, dupla: 1 });
  c.folgaRoupa = 3;
}, frente(im, x, y, t) { const k = (sin(t * 1.5) + 1) / 2, C = mistura(mistura('#8a5cd0', '#e0c4ff', k), '#ffffff', k * .2), tab = new Map(FEN.map(h => [n32(h), C])); cicla(im, x, y, tab, 50, 110); }, mini: { y: 70, esc: .86 } };

/* ---------- manto ---------- */
const FUM = familia('#a884e0', 4), HUMOR = { riso: 1, feliz: 1, sorri: .7, grito: 1, lingua: 1, amor: 1, confia: .5, surpresa: 1.2, dorme: -1, sono: -.8, boceja: -.5, triste: -1.1 };
export const manto = { slot: 'torso', touca: 2.4, monta: c => {
  const t = c.tronco, q = c.quadril, md = c.med, vl = c.mat(P.vel, 'dd-veludo'), v2 = c.mat(P.vel, 'normal', { teto: 2 }), fo = c.mat(P.vinho, 'cetim'), f2 = c.mat(P.vinho, 'normal', { teto: 2 }), fi = c.mat(P.lilas), lua = c.mat(P.lua, 'metal'), fm = FUM.map(h => liso(c, h)), [w1, w2] = joga(c), B = c.bal, S = senta(c);
  m.blusa({ cor: P.vel, tipo: 'dd-veludo', folga: 2.4, caimento: .5, compr: -3, manga: 1, mangaCor: P.vel, mangaFolga: 1.6, boca: 5.4, gola: 0, aberta: '#3f3272', larg: .07, zip: P.lilas, pintaManga: (u, v) => v < .05 ? fi : v < .085 ? v2 : undefined })(c);
  for (const [k] of DOIS) { const a = c.lado[k].ante, r = md.br * .84 + 6; c.torno(a, [[-1.8, .1, .1], [-1.6, r - 1, r - 1], [2, r - 2, r - 2], [2.1, .1, .1]], { mat: fo, g: 'boca' + k, lados: 14, pinta: (u, v) => f2 }); } // forro da manga em sino
  // casaco comprido, aberto na frente: por fora veludo, por dentro vinho, e a barra desmancha
  const y0 = 2.6, L = S ? 13 : 37 + md.pe * .1, e = c.em(1), ab = .5, rx = e[0] + 3, rz = e[1] + 3.2, F = d => (u, v) => { const a = PI + u * 2 * (PI - ab - v * .2), o = sin(u * 25) * v * 1.5 + sin(u * 11 + 1 + fase(c) * TAU) * v * 1.3, k = v * v, ab2 = 5 * v + (S ? 6 * v : 7.6 * k), den = v > .99 ? (abs(((u * 9 + 20) % 1) - .5) * 9 - 2.2) : 0; return [sin(a) * (rx + ab2 + o - d) + B[0] * k * 2.4, y0 - L * v - den * (S ? .3 : 1), cos(a) * (rz + ab2 * .9 + o - d) + e[2] + B[2] * k * 2.4]; };
  const nu = v => max(0, (v - (1 - 10 / L)) * L / 10), pin = (u, v, i, Q) => { const k = S ? 0 : nu(v), x = i % Q.w, y = i / Q.w | 0; if (abs(u) > .485) return fi; if (k > 0) { const g = k + sin(u * 40 + v * 9) * .22 + ((x + y & 1) ? .12 : 0); if (g > .8) return fm[2 + (x >> 1 & 1)]; if (g > .42) return fm[x + (y >> 1) & 1]; } return undefined; };
  c.malhaPano(q, F(0), 14, 34, { mat: vl, g: 'saia', fora: 0, pinta: pin, dobras: [[-.3, .2, -.33, .9, .01], [.3, .25, .32, .92, -.01], [-.12, .3, -.14, .95, .01], [.13, .2, .15, .9]] }); c.malhaPano(q, F(1), 12, 28, { mat: fo, g: 'saia2', fora: 1, pinta: (u, v, i, Q) => nu(v) > .7 && !S ? fm[1] : (u * 14 + 20) % 1 < .16 ? f2 : undefined });
  // capinha nos ombros, em bicos
  const R = md.om * .5 + md.br, G = d => (u, v) => { const a = u * TAU, r = lerp(md.pes + 4.4, 1, 0), p = abs(((u * 6 + 6.5) % 1) - .5) * 2, X = lerp(md.pes + 4.8, md.om + md.br + 2.4, v ** .8), Zz = lerp(md.pes + 4, md.zp + 6.4, v ** .8); return [sin(a) * (X - d), 25 - v * 7 - (v > .5 ? (v - .5) * 2 * (1 - p) * 5.4 : 0) - (abs(sin(a)) > .6 ? v * v * 2 : 0), cos(a) * (Zz - d)]; };
  c.malhaPano(t, G(0), 8, 48, { mat: vl, g: 'capinha', fora: 0, pinta: (u, v) => v > .9 ? fi : v > .8 && v < .85 ? v2 : undefined }); c.malhaPano(t, G(.8), 6, 32, { mat: fo, g: 'capinha2', fora: 1 });
  // capuz fundo; as duas pontas têm opinião
  m.capuz({ cor: P.vel, tipo: 'dd-veludo', forro: P.vinho, folga: 4.4, pinta: (u, v) => abs(u) > .493 && v > .06 ? fi : abs(abs(u) - .5) < .02 ? v2 : undefined })(c);
  const h = c.cabeca, r0 = c.raioCab(0)[0], rim = []; for (let i = 0; i <= 20; i++) { const a = (i / 20 - .5) * 5.3; rim.push([sin(a) * (r0 + 3.6), cos(a) * 18.4 - 1.4, 11.6 + max(0, cos(a)) * 7.4 - max(0, -cos(a)) * 1.4]); }
  c.tubo(h, rim, [[0, .4], [.06, 2], [.3, 2.9], [.5, 3.8], [.7, 2.9], [.94, 2], [1, .4]], { mat: vl, g: 'aba', lados: 8, ref: [0, 0, 1], pinta: (u, v, i, Q) => { const [X, Y] = Q.local(i, h), d = hypot(X / (r0 + 3.6), (Y + 1.4) / 18.4); return d < .9 ? f2 : d < .97 ? fi : undefined; } });
  const hu = HUMOR[c.ex] ?? (c.anim === 'soneca' || c.pisca ? -.2 : .12), coch = !c.ex && (c.quadro & 7) > 5 ? .22 : 0; for (const s of [-1, 1]) { const sob = hu + (s > 0 ? coch : -coch * .3) + w1 * .05, p0 = [s * 8, 11, -3], p1 = [s * 14.6, 22 + sob * 3, -3], p2 = [s * (21 - sob * 3 - coch * 14), 26 + sob * 7, -5], p3 = [s * (28 - sob * 6 - coch * 26), 21 + sob * 16 - (sob < 0 ? 3 : 0), -6]; c.mecha(h, [p0, p1, p2, p3], 9.4, .8, { mat: vl, g: 'capuz', lados: 10, gota: [[0, 1], [.2, .94], [.5, .62], [.8, .28], [1, .04]], pinta: (u, v) => v > .84 ? fi : undefined }); }
  // broche de lua
  c.torno(filho(t, [0, 18.6, md.zp + 7], rot(PI / 2 - .2, 0, 0)), [[-.8, .1, .1], [-.7, 4, 4], [.6, 4, 4], [1.2, 3, 3], [1.3, .1, .1]], { mat: c.mat('#4b3f78'), g: 'broche', lados: 18 }); c.decalque({ osso: t, pos: [0, 18.4, md.zp + 8.4], sprite: ['..LLL.', '.LLg..', 'LLg...', 'LLg...', '.LLg.L', '..LLL.'], mats: { L: liso(c, P.lua), g: liso(c, '#d0ac98') }, em: ['broche'], reto: 1, folga: 8 });
  // nas costas, a lua bordada com quem mora nela
  c.decalque({ osso: q, pos: [0, -13, -12], n: [0, .05, -1], tan: [-1, 0, 0], sprite: ['.....LLLLL....', '...LLLLg......', '..LLLg........', '.LLLL.....L...', '.LLLg....LLL..', 'LLLL......L...', 'LLLL..........', 'LLLLg.......L.', '.LLLL.........', '.LLLLLg.......', '..LLLLLLgLLL..', '...LLLLLLLL...', '.....LLLL.....'], mats: { L: liso(c, P.lua), g: liso(c, '#cfa8c0') }, em: ['saia'], folga: 18, min: .55, reto: 1, larg: 1 });
  c.folgaRoupa = 4;
}, frente(im, x, y, t) { // a barra se desfaz devagar, sem soltar nada
  const C = ['#5f45a4', '#7c60c8', '#a884e0', '#cdb4fc'], sen = new Map(FUM.map((h, i) => [n32(h), i])); cicla(im, x, y, (v, a, j) => { const i = sen.get(v); if (i !== undefined) return n32(C[max(0, min(3, floor(i * .7 + 1 + (sin(a * .3 + t * .8) + sin(j * .6 + a * .12)) * .7)))]); }, 44, 60);
}, mini: { y: 62, esc: .6 } };

/* ---------- calça ---------- */
export const calca = { slot: 'pernas', monta: c => {
  const pr = c.med.pr, co = c.mat(P.obs, 'dd-couro'), e1 = c.mat(P.obs, 'dd-couro', { teto: 1 }), tr = c.mat('#8a6fd8'), lu = c.mat(P.lua, 'metal'), li = c.mat(P.lilas), q = c.quadril, B = c.bal, S = senta(c);
  m.calca({ cor: P.obs, tipo: 'dd-couro', larga: .5, cinto: P.vinho, pinta: (u, v, k) => { const s = k === 'E' ? -1 : 1, w = u * s; if (v > .6 && v < .88) { const a = abs((v - .74) * 3.4 - w), b = abs((v - .74) * 3.4 + w); if (a < .05 || b < .05) return tr; if (a < .085 || b < .085) return e1; } return abs(w - .25) < .018 ? e1 : undefined; } })(c);
  for (const [k, s] of DOIS) { const via = c.viaPerna(k), l = c.lado[k], up = norma(menos(l.quad, l.joe)), dn = norma(menos(l.joe, l.torn)), d = norma(soma(up, dn)), fr = [c.raiz.R[2], 0, c.raiz.R[8]], fz = norma(soma(fr, d, -(fr[0] * d[0] + fr[1] * d[1] + fr[2] * d[2]))), b = { R: base(d, norma([fz[2] * d[1] - fz[1] * d[2], fz[0] * d[2] - fz[2] * d[0], fz[1] * d[0] - fz[0] * d[1]])), p: soma(soma(l.joe, fz, pr * .7 + 1), d, 1.4) };
    // o joelho é um eclipse: pedra escura com a lua escapando pela beira
    c.torno(filho(b, [0, 0, 0], rot(PI / 2, 0, 0)), [[-1, .1, .1], [-.8, 6.4, 6.4], [1.2, 6.2, 6.2], [2.6, 4.4, 4.4], [3, .1, .1]], { mat: c.mat('#3b2f6c', 'dd-veludo'), g: 'joelho' + k, lados: 18, pinta: (u, v, i, Q) => { const [X, Y] = Q.local(i, b), h = hypot(X, Y), h2 = hypot(X - 1.3, Y - 1.1); return h > 5.8 ? e1 : h2 > 4.1 ? liso(c, h > 5 && X < 0 ? '#ffffff' : P.lua) : undefined; } }); }
  // saia-capa de um lado só, que voa contra o vento
  const e = c.em(0), Lg = S ? 12 : 29, [w1] = joga(c), F = d => (u, v) => { const a = lerp(.35, 3.3, u + .5), k = v * v, r = 2.4 + v * 4 + sin(a * 5 + 1) * v * 1.4; return [sin(a) * (e[0] + r - d) - B[0] * k * 3 - w1 * k * 1.6, 3 - Lg * v * (1 - .3 * abs(u + .1)) + (abs(((u * 4 + 8) % 1) - .5) - .25) * (v > .99 ? 6 : 0), cos(a) * (e[1] + r + 1 - d) + e[2] - B[2] * k * 3 + (a > 1.6 ? w1 * k : 0)]; };
  c.malhaPano(q, F(0), 10, 20, { mat: c.mat(P.vel, 'dd-veludo'), g: 'saiote', fora: 0, pinta: (u, v) => v > .9 || abs(u) > .475 ? li : undefined }); c.malhaPano(q, F(.9), 8, 16, { mat: c.mat(P.vinho, 'cetim'), g: 'saiote2', fora: 1 });
  c.bola(q, [e[0] * .6, 2, e[1] + 3.4], [2.2, 2.2, 1.2], { mat: lu, g: 'fecho' });
}, mini: { y: 34, esc: .98, giro: .5 } };

/* ---------- botas ---------- */
const NEV = familia('#c8a4ff', 3);
export const botas = { slot: 'pes', monta: c => {
  const co = c.mat(P.couro, 'dd-bota'), e1 = c.mat(P.couro, 'dd-bota', { teto: 1 }), l4 = c.mat(P.couro, 'dd-bota', { teto: 4 }), vi = c.mat(P.vinho, 'cetim'), lu = c.mat(P.lua, 'metal'), ne = NEV.map(h => liso(c, h)), li = c.mat(P.lilas), pr = c.med.pr, k0 = .94 + c.med.br * .012; void l4;
  for (const [k, s] of DOIS) { const b = c.lado[k].pe, via = c.viaPerna(k), A = [[2.4, .1, .1, 3, 0, 2], [2.5, 5.2, 9.4, 2.6, 0, 3.2], [4, 5.7, 10.4, 2.3, 0, 4], [6.4, 5.4, 9, 2.2, 0, 2.8], [9, 5, 6.8, 2.2, 0, .6], [12, 4.8, 5.4, 2.2, 0, -1.2], [14, 4.8, 5.2, 2.2, 0, -1.6], [14.1, .1, .1, 2, 0, -1.6]].map(a => [a[0], a[1] * k0, a[2] * k0, a[3], 0, a[5]]);
    c.torno(b, A, { mat: co, g: 'bota' + k, lados: 20, pinta: (u, v) => v < .07 ? e1 : abs(abs(u) - .22) < .014 && v > .12 ? e1 : v > .62 && v < .74 ? (abs(u) < .06 ? lu : vi) : undefined });
    c.mecha(b, [[0, 4.8, 8], [0, 4.2, 14], [0, 5, 21 * k0]], 5.3 * k0, .7, { mat: co, g: 'bota' + k, gota: [[0, .8], [.3, 1], [.6, .74], [.86, .36], [1, .08]], ref: [1, 0, 0], lados: 10, pinta: (u, v) => v > .7 ? lu : v > .63 ? e1 : undefined }); // bico fino, ponteira de lua
    c.torno(b, [[0, .1, .1, 3], [.1, 2.6, 2.4, 3], [2.8, 3.8, 3.2, 3], [2.9, .1, .1, 3]], { mat: e1, g: 'salto' + k, lados: 12, pos: [0, 0, -4.6] });
    c.torno(b, [[-.4, .1, .1, 2.6], [-.2, 5.6, 10.6, 2.6], [1.2, 6.4, 12, 2.4], [2.4, 5.8, 11, 2.4], [2.5, .1, .1, 2.4]].map(a => [a[0], a[1] * k0, a[2] * k0, a[3]]), { mat: ne[0], g: 'nevoa' + k, lados: 20, pos: [0, 0, 4.4], pinta: (u, v) => ne[floor((v + abs(sin(u * 19)) * .5) * 2.4) % 3] });
    c.tubo(null, via, [[-.02, .1], [0, pr + .8], [.16, pr + 1.2], [.3, pr + 1.8], [.31, .1]], { mat: co, g: 'bota' + k, lados: 16, ref: c.ref(), pinta: (u, v) => abs(u) < .012 ? e1 : undefined });
    c.tubo(null, via, [[.22, .1], [.23, pr + 2.6], [.27, pr + 3], [.33, pr + 2.6], [.34, pr + 1]], { mat: vi, g: 'dobra' + k, lados: 16, ref: c.ref(), pinta: (u, v) => v < .2 ? li : undefined }); }
}, atras(im, x, y, t, b, op) { // passo mudo: quem avisa é um anel de névoa, e só ao andar
  if (!im.vela) return; const f = acha(b, op, x, y), anda = op.anim === 'anda' || op.anim === 'esteira'; for (const [k, d] of [['E', 0], ['D', .5]]) { const [X] = f(b.lado[k].pe.p), v = (t * 1.4 + d) % 1, R = 9 + v * 13; for (let j = -7; j <= 7; j++) for (let i = -23; i <= 23; i++) { const q = hypot(i, j * 3.1); if (q < 15) im.vela(X + i, y + j, '#c09bff', .24 * (1 - q / 16)); if (anda && abs(q - R) < 1) im.vela(X + i, y + j, '#d8c0ff', (1 - v) * .5); } }
}, mini: { giro: .85, y: 16, esc: 1.22, x: 1 } };

/* ---------- máscaras ---------- */
export const mascara = { slot: 'rosto', monta: c => {
  const h = c.cabeca, po = c.mat(P.lua, 'dd-porc'), ri = liso(c, P.vinho), so = c.mat('#d0b0c4', 'dd-porc'), festa = ['danca', 'danca2', 'danca3', 'festa', 'vitoria', 'nivel', 'pulo'].includes(c.anim), s = festa ? -1 : 1;
  // lua crescente de porcelana: gorda no olho, fina na testa e no queixo
  const R = 18.6, r1 = 13.6, dx = 9.4, pon = (g, k) => { const S = sin(g), C = cos(g), q = -dx * C - Math.sqrt(max(0, r1 * r1 - (dx * S) ** 2)), i0 = abs(g) > 2.2 ? R : 0, dentro = max(-dx * C + Math.sqrt(max(0, r1 * r1 - dx * dx * S * S)), 0); return lerp(min(R, dentro), R, k); };
  c.malhaPano(h, (u, v) => { const g = (v - .5) * 4.5, d = pon(g, u + .5), x = d * cos(g) + .6, y = d * sin(g) - .4, r = c.raioCab(max(-16.6, min(12, y))), a = asin(max(-.99, min(.99, x / (r[0] + 2.4)))); return [s * sin(a) * (r[0] + 2.2), y, cos(a) * (r[1] + 2.4) + r[2] - max(0, y - 12) * .5]; }, 30, 10, { mat: po, g: 'mascara', ambos: 1, pinta: (u, v) => u < -.4 ? c.mat('#ffffff', 'dd-porc') : u > .36 ? so : undefined });
  const oc = c.t ? c.t % 7 : 1, ex = c.ex, boc = ['boceja', 'sono', 'dorme'].includes(ex) || oc > 6.1, pis = boc || c.pisca, sp = ex === 'riso' || ex === 'feliz' ? ['..KKKKK..', '.KK...KK.', 'KK.....KK'] : pis ? ['.........', 'KK.....KK', '.KKKKKKK.', '.K..K..K.'] : ['...KKKK..', '.KKKKKKKK', 'KKWVVWWK.', 'K.WVLWW..', '..WVVWW..', '...WWW...'], esp = l => s > 0 ? l.map(x => [...x].reverse().join('')) : l, dec = (x, y, S, m) => c.decalque({ osso: h, pos: [s * x, y, 18.4], n: norma([s * .4, 0, .92]), sprite: esp(S), mats: { K: liso(c, '#4a2a5e'), W: liso(c, '#ffffff'), V: ri, L: liso(c, P.lilas), O: liso(c, '#b88cc8'), ...m }, em: ['mascara'], reto: 1, folga: 14, min: .3 });
  dec(8, -1.6, sp); dec(8.4, -7.6, ['V', 'V', 'V', 'V', 'V', '.'].map((l, i) => i > 3 ? '.V.' : 'VVV')); dec(9.6, 7, ['..V..', '.VVV.', 'VVLVV', '.VVV.', '..V..']); if (boc) dec(8.4, -12.6, ['.KKK.', 'KVVVK', 'KVVVK', '.KKK.']); else dec(8.6, -13, ['K....', '.KKKK']); dec(12.4, -8.4, ['O.O', '.O.']);
}, mini: { y: 94, esc: 1.35 } };
const cor3 = l => l.map(h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)));
import { TIPOS } from '../../boneco/materiais.js';
TIPOS['dd-porc'] = () => ({ r: cor3(['#6a4a78', '#a88ab8', '#d8bcc8', '#f8ecd0', '#fffbf0', '#ffffff']), lim: [-.5, -.1, .55, .86], semAro: 0 });
export const bico = { slot: 'rosto', monta: c => {
  const h = c.cabeca, pa = c.mat(P.couro, 'normal'), es = c.mat('#3b2f6c'), li = c.mat(P.lilas), vi = c.mat(P.vinho, 'cetim'), bi = c.mat(P.lua), b2 = c.mat('#c09aa8'), f = fase(c), fala = !c.ex && ['aceno', 'mostra', 'aponta'].includes(c.anim) && floor(f * 4) & 1 || ['riso', 'boceja', 'grito', 'surpresa', 'lingua'].includes(c.ex), ab = fala ? 1 : 0;
  c.malhaPano(h, (u, v) => { const a = u * 3, k = abs(u) * 2, y = lerp(-7.6 + k * k * 4.6 - (k < .16 ? 2 : 0), 7.4 + sin(k * PI) * 2.6 + k * k * 3.4, v), r = c.raioCab(y); return [sin(a) * (r[0] + 1.8), y, cos(a) * (r[1] + 2.4) + r[2]]; }, 9, 26, { mat: pa, g: 'mascara', fora: 1, pinta: (u, v) => v > .9 || v < .07 ? li : abs(u) < .03 ? es : undefined });
  // os olhos são os da pessoa, vistos pelos furos
  const E = CARAS[c.ex] || {}, iris = c.olhoCor || OLHOS_COR[c.v.corOlho][1]; for (const s of [-1, 1]) { const n = norma([s * .4, 0, .92]), nz = h.R[6] * n[0] + h.R[8] * n[2], w = max(3, min(9, round(9.6 * max(0, nz)))); c.decalque({ osso: h, pos: [s * 7.9, -1.4, 18.4], n, sprite: ['..KKKKKKK..', '.KKKKKKKKK.', 'KKKKKKKKKKK', 'KKKKKKKKKKK', 'KKKKKKKKKKK', 'KKKKKKKKKKK', '.KKKKKKKKK.', '..KKKKKKK..'].map(l => l.slice(5 - (w + 1 >> 1), 6 + (w + 1 >> 1))), mats: { K: liso(c, '#33265e') }, em: ['mascara'], reto: 1, folga: 14, min: .26 }); let sp = s > 0 && E.olhoD || E.olho || (c.pisca ? CARAS.pisca.olho : OLHOS[c.v.olho][1]); sp = estreita(sp.map(l => l.replace(/[sK]/g, x => x === 's' ? '.' : 'K')), w); if (s > 0) sp = espelha(sp); const cl = E.olho || c.pisca || s > 0 && E.olhoD; c.decalque({ osso: h, pos: [s * 7.9, -1.6, 18.6], n, sprite: sp, mats: { K: liso(c, cl ? P.lilas : '#33265e'), B: liso(c, '#fff9f2'), b: liso(c, '#d8cce4'), P: liso(c, '#3a1a4c'), I: liso(c, iris), i: liso(c, c.clareia(iris, .4)), H: liso(c, '#ffffff'), V: liso(c, P.vinho), L: vi, D: bi, M: liso(c, '#33265e'), l: vi }, em: ['mascara'], reto: 1, folga: 14, min: .26 }); }
  // bico curto em duas partes; a de baixo fala
  c.mecha(h, [[0, -3.6, 17.6], [0, -4.8, 25], [0, -9.4, 30.4]], 4.8, .82, { mat: bi, g: 'bico', ref: [1, 0, 0], lados: 12, gota: [[0, 1], [.3, .9], [.65, .56], [.92, .2], [1, .04]], pinta: (u, v) => v < .1 ? li : v > .16 && v < .3 && abs(abs(u) - .2) < .04 ? c.mat('#6a4a78') : undefined }); c.mecha(h, [[0, -7.4, 18.4], [0, -9.2 - ab * 2.4, 23], [0, -10.6 - ab * 4.4, 26]], 3.4, .6, { mat: b2, g: 'bico2', ref: [1, 0, 0], lados: 10, gota: [[0, 1], [.4, .84], [.8, .4], [1, .06]] });
  // penas de um lado, laço atrás
  const r = c.raioCab(3)[0]; [[0, 17, P.obs], [.26, 21, P.vel], [.54, 19, P.lilas], [.86, 15, P.vinho]].forEach(([a, L, cr], i) => { const b = [r * .86 + i * .5, 4.6 - i * 1.8, 12 - i * 3], w = sin(f * TAU + i) * .8; c.mecha(h, [b, soma(b, [sin(a) * L * .5 + 2.6, cos(a) * L * .55, -1]), soma(b, [sin(a) * L + 4 + w, cos(a) * L, -3])], 3.4, .32, { mat: c.mat(cr, i === 2 ? 'normal' : 'dd-veludo'), g: 'pena' + i, lados: 8, gota: [[0, .3], [.2, .8], [.55, 1], [.85, .7], [1, .05]], pinta: (u, v) => abs(u) < .05 && v < .86 ? c.mat(P.giz) : undefined }); }); c.bola(h, [r + 1, 3.4, 11.6], [2.2, 2.2, 1.6], { mat: c.mat(P.lua, 'metal'), g: 'botao' });
  const n = filho(h, [0, 1, -c.raioCab(1)[1] - 4]); for (const s of [-1, 1]) { c.mecha(n, [[0, 0, 0], [s * 6, 4, -1], [s * 11, 1, 0], [s * 5, -2.4, 0]], 3, .6, { mat: vi, g: 'laco' }); c.mecha(n, [[0, 0, 0], [s * 3, -7, -1.6], [s * (5 + sin(f * TAU)), -15, -1]], 2.4, .4, { mat: vi, g: 'laco2' }); }
}, mini: { y: 95, esc: 1.14, giro: .5 } };

/* ---------- olhos ---------- */
export const olhos = { slot: 'olhos', olho: '#c09bff', monta: c => {
  const h = c.cabeca, ex = CARAS[c.ex] || {}, [lx, ly] = c.olhar || [0, 0], M = { L: liso(c, '#c8a4ff'), C: liso(c, '#8ff0ff'), W: liso(c, '#fffbe8'), V: liso(c, '#e0508c'), Y: liso(c, '#ffe9a0'), K: liso(c, '#33205c') };
  for (const s of [-1, 1]) { const n = norma([s * .4, 0, .92]), nz = h.R[6] * n[0] + h.R[8] * n[2]; if (nz < .3) continue; const w = nz > .7 ? 0 : 1, lado = max(0, 1 - nz * 1.15), x = s * (7.7 + lado * 4.4), z = 16 - lado * 5;
    if (!(c.pisca || ex.olho || s > 0 && ex.olhoD)) c.decalque({ osso: h, pos: [x + lx + (s > 0 ? .4 : -.4), -1.6 - ly, z], n, sprite: w ? ['KLK', 'WLC', 'LYV', 'KVK'] : ['.LLC.', 'LWLCC', 'LLKCW', 'VVKYY', '.VYY.'], mats: M, em: ['pele', 'mascara'], reto: 1, folga: 14, min: .3 });
    c.decalque({ osso: h, pos: [s * (12 + lado), -7, 13.6], n: norma([s * .62, 0, .78]), sprite: s > 0 ? ['C..', '.L.', '.L.', 'V..'] : ['..C', '.L.', '.L.', '..V'], mats: M, em: ['pele'], reto: 1, folga: 14, min: .3 }); }
}, frente(im, x, y, t, b, op) { // acendem no escuro e deixam um risco quando a cabeça vira
  if (!im.vela) return; const f = acha(b, op, x, y), h = b.cabeca, g = (op.giro || 0) + h.R[2] * .6, d = g - (im._ddg ?? g); im._ddg = g; if (op.pisca || ['dorme', 'riso', 'feliz'].includes(op.ex)) return; for (const s of [-1, 1]) { const p = f(vai(h, [s * 7.9, -1.8, 17])), q = f(vai(h, [s * 7.9, -1.8, 0])); if (p[2] - q[2] < 5) continue; const k = .9; for (let j = -5; j < 6; j++) for (let i = -8; i < 9; i++) { const e = hypot(i / 8, j / 5.4); if (e < 1 && e > .5) im.vela(p[0] + i, p[1] + j, '#c09bff', .34 * k * (1 - e)); } if (abs(d) > .02) for (let i = 1; i < 7; i++) for (let j = -1; j < 2; j++) im.vela(p[0] - Math.sign(d) * (i + 3), p[1] + j, j ? '#c09bff' : '#f4e9ff', .8 * (1 - i / 8)); }
}, mini: { y: 95, esc: 1.55 } };

/* ---------- coroa ---------- */
export const coroa = { slot: 'cabeca', monta: c => {
  const h = c.cabeca, t = c.t || 0, cz = c.P?.touca, top = cz ? 17 : max(13, min(26, (c.topo || 20) - 5)), r = cz ? cz[0] + 8.4 : max(c.raioCab(4)[0], 13) + 4.4, gi = t * .22; for (let i = 0; i < 7; i++) { const a = i / 7 * TAU + gi, fora = i === 3, y = top + (fora ? 6 : 0), R = r * .82 + (fora ? 4.6 : 0), H = i % 2 ? 9 : 12.6; cristal(c, filho(h, [sin(a) * R, y, cos(a) * R], rot(fora ? .5 : -.16 * cos(a), a, fora ? .9 : -.16 * sin(a))), 2.7, H, 'caco' + i, { n: 4, dupla: 1, ach: .7 }); }
}, mini: { y: 112, esc: 1.15 } };

/* ---------- asas ---------- */
const BEI = familia('#c89cff', 3); export const CONT = [[0, 1], [7, 14], [18, 27], [33, 35], [41, 46], [43, 35], [54, 30], [63, 17], [51, 13], [60, -3], [46, 1], [51, -18], [38, -7], [38, -29], [27, -13], [22, -34], [15, -15], [7, -26], [3, -8]];
const segs = CONT.map((p, i) => { const q = CONT[(i + 1) % CONT.length]; return [p[0], p[1], q[0] - p[0], q[1] - p[1], (q[0] - p[0]) ** 2 + (q[1] - p[1]) ** 2]; }); export const beira = (x, y) => { let d = 1e9; for (const [a, b, u, v, l] of segs) { const k = max(0, min(1, ((x - a) * u + (y - b) * v) / l)), e = (x - a - k * u) ** 2 + (y - b - k * v) ** 2; if (e < d) d = e; } return Math.sqrt(d); };
const FECHA = { anda: .12, sentado: .3, trono: .5, deitado: .2, esteira: .2, chao: .2, bolso: .1, triste: 0, soneca: 0, digita: .2, le: .12, celular: .12, malha: .3, 'dd-pose': .8 }, ABRE = { heroi: 1, festa: 1, vitoria: 1, pulo: 1, voa: 1, nivel: 1, flutua: 1, danca: .9, danca2: .9, danca3: .9 };
export const abertura = c => c.asaAberta ?? FECHA[c.anim] ?? ABRE[c.anim] ?? .74;
export const asas = { slot: 'costas', monta: c => {
  const t = c.tronco, ceu = matCeu(c), be = BEI.map(h => liso(c, h)), es = c.mat('#4b3f90', 'chapado'), A = abertura(c), f = fase(c), bt = sin(f * TAU) * (A > .8 ? .1 : .045) - (c.bal[1] || 0) * .03, k = lerp(.86, 1, A), um = c.anim === 'dd-pose';
  for (const s of [-1, 1]) { const a = um ? (s > 0 ? 1 : -.4) : A, b = filho(t, [s * 4, 17, -c.med.zp - 3 - (c.folgaRoupa || 0)], rot(lerp(.12, 0, a), s * lerp(-.72, .26, a), s * (lerp(-1.16, .02, a) + bt)));
    c.placa(b, CONT.map(p => [p[0] * s * k, p[1] * k]), .9, { mat: es, g: 'asa' + s, chanfro: .1, semLinha: 0, pinta: (u, v, i, Q) => { const [x, y] = Q.local(i, b), X = x * s / k, Y = y / k, d = beira(X, Y); if (d < 1.35) return be[floor((X + Y * .6 + 90) / 9) % 3]; // ossos da asa: três riscos que abrem do ombro
      for (const [p, q] of [[60, -3], [38, -29], [63, 17]]) { const l = hypot(p - 8, q - 12), e = ((X - 8) * (p - 8) + (Y - 12) * (q - 12)) / l; if (e > 4 && e < l * .72 && abs((X - 8) * (q - 12) - (Y - 12) * (p - 8)) / l < .55) return es; } return ceu(i, Q); } });
    c.mecha(b, [[0, 0, 1], [18 * s * k, 26 * k, 1.4], [41 * s * k, 45 * k, .8]], 2.2, .8, { mat: c.mat('#8a7cc6', 'dd-veludo'), g: 'braco-asa' + s, gota: [[0, 1], [.5, .8], [.9, .5], [1, .1]] }); }
}, frente(im, x, y, t) { giraCeu(im, x, y, t); }, mini: { x: 0, y: 74, esc: .5, giro: PI, anim: 'heroi' } };

/* ---------- garra e lanterna ---------- */
export const luva = { slot: 'pulso', luva: undefined, monta: c => {
  const l = c.lado.E, a = l.ante, V = vidros(c), r = c.med.br * .84 + 1.6; c.torno(a, [[-2, .1, .1], [-1.8, r, r], [3, r + .6, r + .6], [9, r + 2.6, r + 2.6], [9.6, .1, .1]], { mat: V[1], g: 'garra', lados: 18, pinta: (u, v) => { const j = ((u + .5) * 5 + .3) % 5, f = j % 1; return v > .9 || f < .13 ? V[4] : V[[1, 2, 3, 1, 0][floor(j)]]; } }); cristal(c, filho(a, [-r - .6, 7, 0], rot(0, 0, .6)), 1.8, 9, 'garra3', { n: 4 }); if (l.forma === 'some') return;
  const e = .9 + c.med.br * .035, q = l.palma, b = l.mao, p = v => [v[0] * e, v[1] * e, v[2] * e * q], f = l.forma, ab = f === 'aberta' || f === 'plano' || f === 'solta'; c.bola(b, p([0, 2.8, 0]), [3.9 * e, 4 * e, 3 * e], { mat: V[1], g: 'garra2', pinta: (u, v) => V[u > .1 ? 1 : u > -.2 ? 2 : 0] });
  // dedos compridos; o mindinho não abaixa nunca
  for (let i = 0; i < 4; i++) { const mind = i === 3, x = 2.6 - i * 1.75, pts = ab || mind ? [[x, 4.6, 0], [x * 1.4 - (mind ? 1 : 0), 9, .8], [x * 1.7 - (mind ? 2.4 : 0), 15.4 - (i === 0 ? 1 : 0), mind ? 1 : 2.6]] : [[x, 4.4, 0], [x, 8.8, 1.4], [x * .9, 5.6, 5.4]]; c.mecha(b, pts.map(p), 1.75, .9, { mat: V[2], g: 'dedo' + i, lados: 6, gota: [[0, 1], [.5, .92], [.62, .7], [.85, .4], [1, .06]], pinta: (u, v) => v > .6 ? V[4] : v > .3 && v < .38 ? V[0] : undefined }); }
  c.mecha(b, [[2.6, 1.6, .6], [5.6, 4, 1.4], [7, 8.4, 2]].map(p), 1.8, .9, { mat: V[2], g: 'polegar', lados: 6, gota: [[0, 1], [.5, .9], [.62, .7], [.85, .4], [1, .06]], pinta: (u, v) => v > .6 ? V[4] : undefined });
}, mini: { x: -20, y: 48, esc: 1.7, giro: .1 } };
const LUZ = familia('#f8ecc8', 2), balde = c => { const g = c.pega('D'), p = soma(g.p, [0, -1, 0]), B = c.bal, w = sin(fase(c) * TAU) * .7; return { p, b: { R: base(norma([-B[0] * .06 - w * .04, 1, 0]), [c.raiz.R[2], 0, c.raiz.R[8]]), p: soma(p, [B[0] * .8 + w, -9, B[2] * .8]) } }; };
export const lanterna = { slot: 'mao', pega: 1, monta: c => {
  const { p, b } = balde(c), fe = c.mat(P.couro, 'metal'), f2 = c.mat('#8a7cc6', 'metal'), l0 = liso(c, LUZ[0]), l1 = liso(c, '#d8b8a8'), som = liso(c, '#6a569c'), H = c.hora ?? new Date().getHours(), fz = ((H + 12) % 24) / 24; // cheia à meia-noite, um fio ao meio-dia
  for (let i = 0; i < 4; i++) c.torno(filho({ R: b.R, p: lerp3(p, vai(b, [0, 1, 0]), i / 4) }, [0, -1, 0], rot(PI / 2, i & 1 ? PI / 2 : 0, 0)), [[-.5, 1.7, 1.7], [.5, 1.7, 1.7]], { mat: f2, g: 'elo' + i, lados: 8, ambos: 1 });
  c.torno(b, [[-.4, .1, .1], [.8, 2, 2], [1, 1.2, 1.2], [1.2, .1, .1]], { mat: f2, g: 'argola', lados: 10 }); c.torno(b, [[-4.4, 7.6, 7.6, 2], [-3.8, 7.2, 7.2, 2], [-1.6, 4, 4, 2], [0, .1, .1, 2]], { mat: fe, g: 'tampa', lados: 18, pinta: (u, v) => v < .16 ? f2 : undefined }); c.torno(b, [[-21, .1, .1], [-20.6, 4.6, 4.6], [-19.4, 7.4, 7.4], [-17.8, 7.4, 7.4], [-17.6, .1, .1]], { mat: fe, g: 'pe', lados: 18, pinta: (u, v) => v > .7 ? f2 : undefined });
  const o = { R: c.raiz.R, p: vai(b, [0, -11, 0]) }; c.bola(o, [0, 0, 0], [6.6, 6.6, 6.6], { mat: l0, g: 'lua', pinta: (u, v, i, Q) => { const n = Q.base, X = n.nx[i], Y = n.ny[i], k = 1 - abs(fz * 2 - 1), corte = (1 - 2 * Math.pow(k, .8)) * Math.sqrt(max(0, 1 - Y * Y)); return X > corte - .02 && k < .97 ? som : hypot(X + .3, Y - .25) < .22 || hypot(X + .1, Y + .4) < .16 ? l1 : undefined; } });
  for (let i = 0; i < 4; i++) { const a = i / 4 * TAU + .78; c.tubo(b, [[sin(a) * 7, -4, cos(a) * 7], [sin(a) * 9.6, -11, cos(a) * 9.6], [sin(a) * 7, -18, cos(a) * 7]], [[0, .7], [1, .7]], { mat: f2, g: 'grade' + i, lados: 5 }); }
}, atras(im, x, y, t, b, op) { // claridade de lua em volta da gaiola
  if (!im.vela || op.obj === 0) return; const f = acha(b, op, x, y); if (f.p.obj || b.lado.D.forma === 'some') return; const { b: g } = balde({ __proto__: b, anim: op.anim, quadro: op.quadro | 0 }), [X, Y] = f(vai(g, [0, -11, 0])), R = 22; for (let j = -23; j < 24; j++) for (let i = -23; i < 24; i++) { const d = hypot(i, j); if (d < R) im.vela(X + i, Y + j, '#ffe9a8', d < 16 ? .26 : .13); }
}, mini: { x: 20, y: 36, esc: 1.2 } };
const lerp3 = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));

export default { 'dd-armadura': armadura, 'dd-manto': manto, 'dd-calca': calca, 'dd-botas': botas, 'dd-mascara': mascara, 'dd-bico': bico, 'dd-olhos': olhos, 'dd-coroa': coroa, 'dd-asas': asas, 'dd-luva': luva, 'dd-lanterna': lanterna };
