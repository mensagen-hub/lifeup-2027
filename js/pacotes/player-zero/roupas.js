// PLAYER ZERO: roupas de bastidor. O que ainda é rascunho fica no lápis azul; onde o desenho termina, brilha.
import * as m from '../../boneco/moldes.js';
import { CAMISETAS } from '../../boneco/index.js';
import { rot, filho, vai, norma, menos, soma, lerp } from '../../boneco/motor.js';
import { escreve } from '../../mundo/letra.js';
import { C, folha, bordado, miudo, ponto, DESENHOS, risca, estrela, holo } from './lapis.js';
const { sin, cos, abs, min, max, PI, floor, round, sign } = Math, DOIS = [['E', -1], ['D', 1]];

/* ---------- jaqueta ---------- */
const AB = .42; // meia abertura da frente, em radianos
// ponto do casaco: ângulo a (0 = frente), altura y, folga f
const casca = (c, a, y, f) => { const e = c.em(y), q = c.em(17), k = y < 17 ? 1 : 0, W = lerp(e[0], max(e[0], q[0] * .985), k) + f * (y > 21 ? max(.2, 1 - (y - 21) * .2) : 1), Z = lerp(e[1], max(e[1], q[1]), k) + f * .8, s = sin(a), o = cos(a); return [sign(s) * abs(s) ** .84 * W, y, sign(o) * abs(o) ** .84 * Z + e[2]]; };
export const jaqueta = { slot: 'torso', monta: (c, op) => {
  const t = c.tronco, md = c.med, H = folha(c), L = c.mat('l', 'pz-lapis'), az = c.mat(C.lapis, 'chapado'), azE = c.mat(C.risco, 'chapado'), sol = c.mat(C.sol), solE = c.mat(C.sol, 'normal', { teto: 2 }), ro = c.mat(C.roxo, 'cetim'), roE = c.mat(C.roxo, 'normal', { teto: 2 }), ac = c.mat('a', 'pz-acetato'), F = 4.2, y0 = -7, y1 = 23.4;
  const base = CAMISETAS[c.v.camiseta]; m.antigaBlusa({ ...base, folga: min(1, base.folga || 0), gola: ['polo', 'capuz'].includes(base.gola) ? 0 : base.gola, aberta: 0 })(c);
  const ang = u => u * 2 * (PI - AB) + PI, G = (y, f = 0) => casca(c, 0, y, F + f);
  // corpo em acetato: deixa ver a camiseta de baixo
  c.malhaPano(t, (u, v) => casca(c, ang(u), lerp(y0, y1, v), F), 12, 34, { mat: ac, g: 'acetato', fora: 1, vidro: .46, brilho: 0, pinta: (u, v) => { const q = ((u * 3 + v * 1.1 + 9) % 1); return q < .1 ? c.mat('#ffffff', 'chapado') : q < .34 ? H(u, v, .7) : ac; } });
  // costas forradas, onde vai o número
  c.malhaPano(t, (u, v) => casca(c, PI + u * 2.5, lerp(y0 + 2.6, 21.6 - abs(u) ** 2 * 6, v), F + .5), 10, 20, { mat: ro, g: 'costas', nome: 'forro', fora: 1, pinta: (u, v) => abs(u) > .455 || v > .95 ? H(u, v, 1.4) : abs(u) > .42 && floor(v * 26) & 1 ? sol : undefined });
  c.decalque({ osso: t, pos: [0, 12.2, -md.zp - F], n: [0, 0, -1], tan: [-1, 0, 0], sprite: bordado(op?.numero), mats: { x: c.mat(C.sol, 'normal', { teto: 4 }) }, em: ['costas'], folga: 16, reto: 1, min: .3 });
  c.decalque({ osso: t, pos: [0, 4.6, -md.zp - F], n: [0, 0, -1], tan: [-1, 0, 0], sprite: ['A.A.AAAA.A.A'], mats: { A: c.mat(C.ciano, 'chapado') }, em: ['costas'], folga: 16, reto: 1, min: .3 });
  // barra larga com os três furos de registro da folha de animação
  const barra = (f, g, k) => c.malhaPano(t, (u, v) => casca(c, ang(u), lerp(y0 - 1.4, y0 + 4, v), F + f + sin(v * PI) * .5), 5, 34, { mat: ac, g, fora: k, pinta: k ? (u, v) => { const x = abs(u); return v > .9 || v < .08 ? sol : H(u, v * .3, 1.5); } : () => roE });
  barra(.5, 'barra', 1); barra(-1.2, 'barra2', 0);
  const furo = c.mat(C.fundo, 'chapado'); for (const [a, s] of [[-.98, ['AAAA', 'AAAA']], [.98, ['AAAA', 'AAAA']]]) { const p = casca(c, a, y0 + 1.4, F); c.decalque({ osso: t, pos: p, n: norma([sin(a), 0, cos(a)]), sprite: ['.AA.', 'AAAA', '.AA.'], mats: { A: furo }, em: ['barra'], reto: 1, folga: 8 }); } c.decalque({ osso: t, pos: casca(c, PI, y0 + 1.4, F), n: [0, 0, -1], tan: [-1, 0, 0], sprite: ['AA..AA..AA', 'AA..AA..AA'], mats: { A: furo }, em: ['barra'], reto: 1, folga: 10 });
  // vista da frente: filete holográfico e zíper
  for (const s of [-1, 1]) { const Y = [y0 - 1, 2, 9, 16, 21, 24], P = Y.map(y => casca(c, s * (AB - .02), y, F + .5)); c.tubo(t, P, [[0, 1.5, 1], [1, 1.5, 1]], { mat: ac, g: 'vista', lados: 8, ref: [1, 0, 0], pinta: (u, v) => (s > 0 ? u : -u) < -.1 && abs(u) < .4 ? (floor(v * 30) & 1 ? sol : solE) : H(v * .7, s * .2, 1.2) }); }
  // recortes costurados em amarelo: pala e lateral
  const cost = (pts) => c.tubo(t, pts, [[0, .55], [1, .55]], { mat: sol, g: 'costura', lados: 4, semLinha: 1 }); cost([...Array(9)].map((_, i) => casca(c, AB + .1 + i / 8 * (PI - 1.6 - AB), 16.6 - i * .15, F + .35))); cost([...Array(9)].map((_, i) => casca(c, -(AB + .1 + i / 8 * (PI - 1.6 - AB)), 16.6 - i * .15, F + .35)));
  // gola alta, forrada
  const r = md.pes + 4.4, gl = d => (u, v) => { const a = u * 2 * (PI - .56) + PI, k = max(0, cos(a)), R = r + 1.2 - 1.8 * v + 2.2 * v * v - d; return [sin(a) * (R + .8), 20.8 + v * 9 - k * k * (1.6 + v * 2), cos(a) * R - .4 + k * 1.8]; };
  c.malhaPano(t, gl(0), 6, 26, { mat: ac, g: 'gola', fora: 1, pinta: (u, v) => abs(u) > .465 || v > .84 ? H(u, v * .3, 1.5) : v > .1 && v < .2 ? sol : c.mat(C.acetato) }); c.malhaPano(t, gl(1.4), 6, 26, { mat: ro, g: 'gola2', fora: 0 });
  c.malhaPano(t, (u, v) => { const A = gl(0)(u, 1), B = gl(1.4)(u, 1); return [lerp(A[0], B[0], v), A[1] + .3 * sin(v * PI), lerp(A[2], B[2], v)]; }, 3, 26, { mat: c.mat('#ffffff', 'chapado'), g: 'gola', fora: 1 });
  // manga pronta, em acetato, com punho brilhante
  const br = md.br * 1.06 + 4, perf = [[.02, .1], [.021, br * .8], [.1, br * .84], [.2, br * 1.02], [.34, br * 1.12], [.46, br], [.56, br * 1.08], [.74, br * 1.06], [.88, br], [.96, br * .8], [1, br * .4]];
  c.tubo(null, c.viaBraco('D'), perf, { mat: ac, g: 'mangaD', lados: 16, ref: c.ref(), vidro: .46, brilho: 0, pinta: (u, v) => { const q = ((u * 1.4 + v * 2 + 9) % 1); return q < .1 ? c.mat('#ffffff', 'chapado') : q < .4 ? H(u, v, .7) : ac; } });
  const punho = (k, mt, pinta) => c.tubo(null, c.viaBraco(k), [[0, .1], [.002, br * .82], [.03, br * .92], [.1, br * .92], [.125, br * .8], [.126, .1]], { mat: mt, g: 'punho' + k, lados: 14, ref: c.ref(), pinta });
  punho('D', ac, (u, v) => v > .86 || v < .06 ? sol : H(u, v * .1, 1.4)); for (const v of [.52]) c.tubo(null, c.viaBraco('D'), [[v - .012, br * .9], [v - .01, br * 1.1], [v + .012, br * 1.1], [v + .014, br * .9]], { mat: sol, g: 'costura', lados: 12, ref: c.ref(), semLinha: 1 });
  // manga que ainda é lápis. Na festa ela se pinta do ombro para o punho e depois volta
  const n = c.quadro, k = c.anim === 'pz-soco' ? n < 4 ? 0 : n < 10 ? (n - 4) / 6 : n < 20 ? 1 : max(0, 1 - (n - 20) / 4) : 0, tinta = 1 - k;
  c.tubo(null, c.viaBraco('E'), perf, { mat: L, g: 'mangaE', lados: 16, ref: c.ref(), li: .9, pinta: (u, v) => { if (v > tinta) return v < tinta + .05 ? c.mat('#ffffff', 'chapado') : abs(v - .52) < .012 ? sol : H(u * .5, v * .8); const q = abs(u); return abs(v - .52) < .016 || abs(v - .56) < .01 && (floor(u * 30) & 1) || q < .018 && floor(v * 24) % 3 ? az : abs(q - .26 - v * .06) < .014 ? azE : undefined; } });
  punho('E', L, (u, v) => floor(u * 26 + 40) % 3 === 0 ? az : undefined);
  c.folgaRoupa = 3.8;
}, atras(im, x, y, t, b, op) { if (b._pz !== op.numero) { b._pz = op.numero; b.guarda.clear(); } } };

/* ---------- tênis ---------- */
const NOTAS = ['mais alto?', 'assim!', 'boa'];
export const tenis = { slot: 'pes', monta: c => {
  const az = c.mat(C.lapis, 'chapado'), azE = c.mat(C.risco, 'chapado'), e = .96 + c.med.br * .012, lona = c.mat(C.papel, 'brim'), cl = c.mat(C.claro, 'chapado');
  m.tenis({ cor: C.papel, tipo: 'brim', sola: C.sol, risca: '#e89a2c', detalhe: C.papel, alto: 1, plat: 1, cadarco: C.lapis, lingua: '#ffffff', marca: 0, bico: '#ffffff',
    pinta: (u, v) => { const a = abs(u); return abs(a - .2 - v * .1) < .016 || abs(a - .41) < .014 && v > .15 ? az : abs(v - .36 - a * .3) < .03 && a > .08 && a < .4 && floor(a * 60) % 3 ? cl : undefined; } })(c);
  for (const [k, s] of DOIS) { const o = c.lado[k].pe, h = 5;
    c.torno(o, [[h + 5.4, 5.6, 6, 2.3, 0, -3], [h + 7.4, 6.5, 6.9, 2.3, 0, -3.4], [h + 11, 6.7, 7, 2.3, 0, -3.8], [h + 12.4, 6.1, 6.4, 2.3, 0, -3.9], [h + 12.5, 4.6, 5, 2.3, 0, -3.9]].map(a => [a[0], a[1] * e, a[2] * e, a[3], 0, a[5]]), { mat: lona, g: 'cano' + k, lados: 20, pinta: (u, v) => v > .84 ? c.mat(C.sol) : abs(u) > .46 || v > .72 && v < .77 ? az : undefined });
    // cota a lápis: seta de medida do lado de fora
    c.decalque({ osso: o, pos: [s * 6.6 * e, 11.6, -3], n: norma([s, 0, .1]), tan: [0, 0, -s], sprite: ['...A...', '..AAA..', '...A...', '...A...', '...A...', '..AAA..', '...A...'], mats: { A: azE }, em: ['tenis' + k, 'cano' + k], folga: 6, reto: 1 });
    c.decalque({ osso: o, pos: [0, 6.4, 12.4], n: [0, .5, .8], sprite: ['A.A.A', '.A.A.'], mats: { A: cl }, em: ['tenis' + k + 'b'], folga: 6, reto: 1 }); }
}, atras(im, x, y, t, b, op) { // a pegada fica: uma seta de luz sob cada pé que encosta
  if (!im.vela) return; const f = ponto(b, op, x, y); for (const [k] of DOIS) { const p = b.lado[k].pe.p; if (p[1] > 3) continue; const [X] = f(p), v = .5 + .3 * sin(t * 2 + (k === 'E' ? 0 : 1.6)), Y = y + 1; for (const [j, w] of [[0, 2], [1, 5], [2, 8], [3, 3], [4, 3]]) for (let i = -w; i <= w; i++) im.vela(X + i, Y + j, C.sol, v); }
}, frente(im, x, y, t, b, op) { // alguém ainda está anotando
  const k = t % 9; if (!im.vela || k < 5.4) return; const s = NOTAS[floor(t / 9) % 3], n = min(s.length, floor((k - 5.4) * 12)), X = min(im.w - 50, round(x + 24)), Y = y - 15; if (n < 1) return; escreve(im, s.slice(0, n), X, Y, C.lapis, { borda: '#fff3e2' }); for (const [a, z] of [[-1, 4], [-2, 5], [-3, 5], [-4, 6]]) im.px(X + a - 1, Y + z, C.lapis);
}, mini: { giro: .95, y: 12, esc: 1.5 } };

/* ---------- boné ---------- */
const lapisinho = (c, h, a, b, r = 1.15) => c.tubo(h, [a, b], [[0, .1], [.01, r], [.12, r], [.8, r], [.98, .3], [1, .1]], { mat: c.mat(C.sol, 'chapado'), g: 'lapis', lados: 6, pinta: (u, v) => v < .1 ? c.mat('#ff7fa0') : v < .16 ? c.mat('#d6cbf3', 'metal') : v > .93 ? c.mat(C.lapis, 'chapado') : v > .82 ? c.mat('#ffe2bc') : abs(u) < .1 ? c.mat('#e8a030') : undefined });
export const bone = { slot: 'cabeca', chapeu: 6, monta: c => {
  m.bone({ cor: '#ece6fb', tipo: 'brim', aba: C.brasa, tipoAba: 'brim', frente: '#fffaf2' })(c); const h = filho(c.cabeca, [0, 0, 0], rot(-.06, 0, 0)), r = c.raioCab(8), az = c.mat(C.lapis, 'chapado'), fita = c.mat('#ffe9a8', 'normal', { teto: 4 }), W = r[0] + 2.4;
  // a marca ainda no lápis: seta com linha de construção
  m.emblema(c, h, ['.....A.....', '....ABA....', '...ABBBA...', '..ABBBBBA..', '.AAABBBAAA.', '...ABBBA...', '...ABBBA...', '...AAAAA...'], { A: C.risco, B: '#ffcf4a' }, [0, 12.6, 18]);
  m.emblema(c, h, ['A', 'A', '.', 'A', 'A', '.', 'A', 'A', '.', 'A', 'A'], { A: C.claro }, [9, 12.4, 16]);
  // lápis preso com fita adesiva na lateral
  lapisinho(c, h, [-W - .6, 7, -14], [-W - 1.2, 12.4, 14]); for (const z of [-4, 4]) c.tubo(h, [[.8 - W, 6 + (z + 14) * .2, z], [-W - 2.4, 9.2 + (z + 14) * .2, z], [1.6 - W, 13 + (z + 14) * .2, z]], [[0, 1.7, .4], [1, 1.7, .4]], { mat: fita, g: 'fita' + z, lados: 6, ref: [0, 0, 1] });
  // etiqueta de papel pendurada atrás
  const b = c.bal, z = -r[1] - 3.6, E = filho(h, [-7 + b[0] * .6, -4 - abs(b[0]) * .2, z - 1.4 + b[2] * .4], rot(.1, PI, sin(c.quadro / 8 * 2 * PI) * .05 + b[0] * .03)); c.tubo(h, [[-4, 7, -r[1] - 1.6], [-7 + b[0] * .5, 2.6, z]], [[0, .5], [1, .5]], { mat: c.mat(C.brasa), g: 'barbante', lados: 4 });
  c.placa(E, [[-7, -5], [7, -5], [7, 3.6], [4.6, 6.4], [-4.6, 6.4], [-7, 3.6]], .8, { mat: c.mat('#fff3e2'), g: 'etiqueta' }); for (const s of [1, -1]) c.decalque({ osso: E, pos: [0, -.6, s], n: [0, 0, s], tan: [s, 0, 0], sprite: ['#.#.###', '#.#.#.#', '#.#.#.#', '#.#.#.#', '.#..###', '.......', 'aaaaaaa'], mats: { '#': c.mat(C.risco, 'chapado'), a: c.mat(C.brasa, 'chapado') }, em: ['etiqueta'], reto: 1, folga: 8 });
}, mini: { giro: .9, y: 107, esc: 1.05 } };

/* ---------- a primeira ficha ---------- */
export const ficha = { slot: 'pescoco', vivo: 1, monta: (c, op) => {
  const z = c.em(12)[1] + 1.6 + (c.folgaRoupa || 0) * .55 + c.med.bar * .5, co = c.mat('#7d57c2'), ce = c.mat('#54309a'), p = [], q = 13.4, ps = c.med.pes + 2.4;
  for (let i = 0; i <= 12; i++) { const a = (i / 12 - .5) * 1.8 * PI, k = (cos(a) + 1) / 2; p.push([sin(a) * (ps + (1 - abs(k * 2 - 1)) * 1.4) * (1 - k ** 3 * .5), 26 - k ** 1.8 * q, k * (z + 5) - 5]); } c.tubo(c.tronco, p, [...Array(21)].map((_, i) => [i / 20, .9]), { mat: co, g: 'cordao', lados: 6, pinta: (u, v) => floor(v * 40) & 1 ? ce : undefined });
  // gira devagar, para de frente, gira de novo
  const t = c.t % 5, v = t < 3.2 ? sin(t * 1.4) * .22 : (t - 3.2) / 1.8, g = t < 3.2 ? v : v * v * (3 - 2 * v) * 2 * PI, b = filho(c.tronco, [c.bal[0] * .5, 26 - q - 5.6 + abs(c.bal[0]) * .15, z + 2.4], rot(0, g, c.bal[0] * .04)), O = c.mat('ouro', 'ouro'), n = 16, R = 6.6;
  c.placa(b, [...Array(n)].map((_, i) => [sin(i / n * 2 * PI) * R, cos(i / n * 2 * PI) * R]).reverse(), 2, { mat: O, g: 'ficha', chanfro: .5 });
  for (const s of [1, -1]) c.decalque({ osso: b, pos: [0, 0, s * 1.4], n: [0, 0, s], tan: [s, 0, 0], sprite: s > 0 ? ['..LLLLL..', '.LLLxLLL.', 'LLLxxxLLL', 'LLxxxxxLL', 'LxxxxxxxL', 'LLLxxxLLL', 'LLLxxxLLL', '.LLxxxLL.', '..LLLLL..'] : ['..LLLLLLL..', '.LLLLLLLLL.', ...miudo(op?.numero).map(l => l.replaceAll('.', 'L')), '.LLLLLLLLL.', '..LLLLLLL..'], mats: { x: c.mat('#7a3226', 'chapado'), L: c.mat('#ffd75e', 'normal', { teto: 4 }) }, em: ['ficha'], folga: 6, reto: 1 });
  c.tubo(b, [[0, R - .6, 0], [0, R + 2, 0]], [[0, .9], [1, .9]], { mat: c.mat('#fff3e2', 'metal'), g: 'argola', lados: 6 });
}, frente(im, x, y, t, b, op) { const k = t % 5; if (!im.vela || k < 4.7 && k > .3) return; const f = ponto(b, op, x, y), z = b.em(12)[1] + 6, [X, Y, d] = f(vai(b.tronco, [2, 9.6, z])); if (b.raiz.R[8] > .3) estrela(im, X, Y, k > 4.85 || k < .15 ? 4 : 2, '#ffffff', '#ffe99a'); }, mini: { y: 68, esc: 1.6, giro: .1, x: 0 } };

/* ---------- lápis que virou luz ---------- */
export const lapis = { slot: 'mao', pega: 1, monta: c => { // apoiado na mão, ponta de luz para cima
  const o = c.pega('D'), b = filho(o, [0, 0, 0], rot(0, 0, -.12)); const aco = c.mat('#d6cbf3', 'metal'), M = c.mat(C.sol), Me = c.mat('#e8a030'), Mc = c.mat('#ffe48a');
  c.torno(b, [[-15, .1, .1], [-14.8, 1.9, 1.9], [-13, 2.3, 2.3], [-10.4, 2.3, 2.3], [-10.3, 2.5, 2.5], [-6.6, 2.5, 2.5], [-6.5, 2.2, 2.2], [24, 2.2, 2.2], [24.1, 2.1, 2.1], [30, .9, .9]], { mat: M, g: 'lapis', lados: 12, pinta: (u, v) => { const y = -15 + v * 45; return y < -10.2 ? c.mat('#ff7fa0') : y < -6.4 ? (floor(y * 1.4) & 1 ? c.mat('#d6cbf3', 'metal', { teto: 2 }) : aco) : y > 24 - (floor(u * 12) & 1 ? 1.4 : 0) ? c.mat('#ffe2bc') : u > .02 && u < .16 ? Mc : u < -.12 && u > -.3 || u > .34 ? Me : undefined; } });
  c.torno(b, [[29.4, 1.2, 1.2], [31, 1.4, 1.4], [34.6, .5, .5], [35.4, .1, .1]], { mat: c.mat(C.ciano, 'neon'), g: 'ponta', lados: 8 });
}, frente(im, x, y, t, b, op) {
  if (!im.vela) return; const f = ponto(b, op.pose || !b.eq.mao ? op : op, x, y), p = f.p, k = t % 6.2;
  // ponta acesa: calcula com a mão que segura
  const Y0 = y - 82, X0 = x + 27, nomes = Object.keys(DESENHOS), d = DESENHOS[nomes[floor(t / 6.2) % nomes.length]], v = min(1, k / 1.9), some = k > 4.9 ? min(1, (k - 4.9) / .9) : 0; if (k > 5.8 || op.giro && cos(op.giro) < -.2) return;
  const ox = min(im.w - 32, X0), oy = max(4, Y0 - 26); const fim = risca(d, v, (a, c, i) => { if (some && (i * 7 % 11) / 11 < some) return; const q = v < 1 ? 0 : 1; for (const [e, g] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) im.vela(ox + a + e, oy + c + g, C.ciano, .35); im.px(ox + a, oy + c, i % 9 === floor(t * 12) % 9 ? '#ffffff' : '#c8f6fb'); });
  if (v < 1) { estrela(im, ox + fim[0], oy + fim[1], 3, '#ffffff', C.ciano); for (let i = 0; i < 3; i++) im.vela(ox + fim[0] + sin(t * 20 + i * 2) * 4, oy + fim[1] + 3 + i * 2, C.sol, .8); }
}, mini: { x: 14, y: 52, esc: .95, giro: .2 } };

export default { 'pz-jaqueta': jaqueta, 'pz-tenis': tenis, 'pz-bone': bone, 'pz-ficha': ficha, 'pz-lapis': lapis };
