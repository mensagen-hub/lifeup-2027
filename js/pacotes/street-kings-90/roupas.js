// Roupas do Street Kings 90. Tudo largo, tudo com história. Medido pelo corpo; cores e artes em rua.js.
import * as m from '../../boneco/moldes.js';
import { filho, vai, norma, lerp, soma, menos, base, caminho } from '../../boneco/motor.js';
import { TINTA, CREME, SOL, CORAL, PESSEGO, AZUL, MENTA, ROXO, SPRAY, ARTE, TINTAS, dupla, ossos, rot, gira, seta, bayer } from './rua.js';
const { sin, cos, abs, min, max, floor, round, PI, sqrt, hypot } = Math, DOIS = [['E', -1], ['D', 1]], ANDA = ['anda', 'entrada', 'esteira'], DANCA = ['danca', 'danca2', 'danca3', 'festa', 'sk-festa'];
const volta = c => c.t ? c.t * 1.2 % 1 : (c.quadro % 8) / 8, onda = (c, f = 0) => sin((volta(c) + f) * 2 * PI), cha = (c, cor) => c.mat(cor, 'chapado');

// ---------- Boné de Lado: copa alta, aba reta a 40 graus. Quem fica confiante vira a aba para trás
const bone = c => {
  const h = filho(c.cabeca, [0, 0, 0], rot(-.07, ['confia', 'piscadela'].includes(c.ex) ? PI - .5 : .7, 0)), e = 2.6, y0 = 5.6, cor = c.mat(AZUL, 'brim'), l = c.mat(AZUL, 'brim', { teto: 2 }), pes = c.mat('#8fc0ff'), aba = c.mat(SOL, 'brim'), sob = c.mat('#4fae8e', 'normal', { teto: 3 }), fr = c.mat(CREME, 'brim');
  const A = [[y0 - .4, 1], [y0, 1], [9, 1.02], [12, 1.02], [16.4, .98], [20.4, .84], [23, .56], [24.2, .16]].map(([y, k]) => { const r = c.raioCab(min(9, y)); return [y, (r[0] + e) * k, (r[1] + e) * k, 2.3, 0, -.4]; }); A[0][1] -= 1.6; A[0][2] -= 1.6; A.push([24.5, .1, .1, 2]);
  c.torno(h, A, { mat: cor, g: 'chapeu', lados: 28, pinta: (u, v) => { const q = abs(u); if (q > .43 && v < .34) return q > .47 && v > .1 ? c.mPele : l; if (v < .1) return l; const g = abs(((u * 6 + 6.5) % 1) - .5); if (g < .035) return pes; return q < .165 && v < .9 ? q > .155 ? pes : fr : undefined; } });
  // sigla do time na frente: a coroa de rua
  c.decalque({ osso: h, pos: [0, 13.4, 19], n: [0, .1, 1], sprite: ['R...R...R', 'RR.RRR.RR', 'RRRRRRRRR', 'RYRRYRRYR', 'RRRRRRRRR', '.........', '.RRRRRRR.'], mats: { R: cha(c, CORAL), Y: cha(c, SOL) }, em: ['chapeu'], reto: 1, folga: 14 });
  const r = c.raioCab(6), L = 17, P = (d, s) => (u, v) => { const x = u * 2 * (r[0] + .6) * (1 - v ** 3 * .16), z = sqrt(max(0, 1 - (u * 1.72) ** 2)) * r[1] * .98 + v * L * sqrt(max(.16, 1 - (u * 1.5) ** 2)); return [x, 7.4 - d - (u * 2) ** 2 * .9 - v * 4.4, z + s]; };
  // adesivo redondo na aba, com a seta
  c.pano(h, P(0, 0), 7, 16, { mat: aba, g: 'aba', pinta: (u, v) => { const X = u * 2 * r[0] - 6.4, Z = (v - .56) * L, d = hypot(X, Z); if (d < 4.6) return d > 3.7 ? cha(c, CREME) : abs(X) < 1.1 && Z > -2.6 && Z < 2.8 || Z > .2 && abs(X) < 3 - Z ? cha(c, CREME) : cha(c, CORAL); return v > .93 || abs(v - .84) < .022 ? c.mat('#e08a2c') : undefined; } });
  c.pano(h, P(1.5, -.2), 5, 14, { mat: sob, g: 'aba' }); c.bola(h, [0, 24.6, -.4], [2.2, 1.4, 2.2], { mat: c.mat(CORAL), g: 'botao' });
};

// ---------- letras miúdas de feltro: 3 x 5
const F5 = { R: 'aabacaacbacbacc', A: '.a.a.aaaaa.aa.a', D: 'aa.a.aa.aa.aaa.', U: 'a.aa.aa.aa.aaaa', E: 'aaaa..aa.a..aaa', B: 'aa.a.aaa.a.aaa.', I: 'aaaaa', X: 'a.aa.a.a.a.aa.a', O: 'aaaa.aa.aa.aaaa', ' ': '' }; F5.R = 'aa.a.aaa.a.aa.a';
const palavra = (s, C) => Array.from({ length: 5 }, (_, j) => [...s].map(l => { const n = F5[l].length / 5; return F5[l].slice(j * n, j * n + n).replace(/a/g, C); }).join('.'));
const REIS = ['AAA..AAAA.AAA..AAAA', 'A..A.A.....A...A...', 'A..A.AAA...A...AAAA', 'AAA..A.....A......A', 'A.A..A.....A......A', 'A..A.AAAA.AAA..AAAA'];
// arco: o meio sobe
const arco = (ls, f) => { const w = ls[0].length, s = Array.from({ length: w }, (_, i) => round(f * (1 - ((i - (w - 1) / 2) / (w / 2)) ** 2))), H = ls.length + f; return Array.from({ length: H }, (_, j) => Array.from({ length: w }, (_, i) => ls[j - f + s[i]]?.[i] ?? '.').join('')); };
const PASTEL = ['...KKKKK...', '..KYYYYYK..', '.KYWYYYYYK.', 'KYWYYYOYYYK', 'KYYYOYYYYYK', 'KKYKYKYKYKK', '.KKKKKKKKK.'], PONTE = ['BBBBBBBBB', 'BBBWWWBBB', 'BBWWWWWBB', 'KKKKKKKKK', 'YKYYKYYKY', 'KKKKKKKKK', 'BKKBBBKKB', 'BKKBBBKKB', 'BKKBBBKKB'], FICHA = ['..KKKKK..', '.KSSSSSK.', 'KSWSKSSSK', 'KSSKKKSSK', 'KSKKKKKSK', 'KSSSKSSSK', 'KSSSKSSSK', '.KSSSSSK.', '..KKKKK..'];
const jaqueta = c => {
  const la = ROXO, pc = '#e8a02c', o = c.mat(SOL, 'normal'), cs = c.mat(pc, 'normal', { teto: 2 }), K = cha(c, TINTA), W = cha(c, CREME), zf = 12 + c.med.bar;
  m.blusa({ cor: la, tipo: 'skla', mangaCor: CREME, folga: 3.2, caimento: 1, compr: -6.4, manga: .76, mangaFolga: 2.8, ombreira: .8, boca: .8, gola: 0, barra: SOL, dobrasManga: [[-.3, .5, .1, .44, .05], [.06, .3, .34, .24, .03], [-.2, .24, .16, .2, -.03], [-.3, .72, .06, .8, .03]],
    pinta: (u, v, k, i, P, y) => { const a = abs(u); if (y < -3) { const z = y + 6.4; return z > 1.1 && z < 2 ? c.mat(CORAL) : abs(sin(u * 74)) < .32 ? cs : o; } if (a < .011) return K; if (a > .012 && a < .022) return c.mat(la, 'skla', { teto: 2 }); if (y < 6 && y > -1 && abs(a - .17 - (y + 1) * .006) < .011) return W; },
    pintaManga: (u, v) => v > .86 ? c.mat(la, 'skla') : v > .83 ? K : abs(abs(u) - .25) < .018 ? c.mat('#e8cfae') : undefined })(c);
  // punho empurrado até o antebraço: canelado grosso com vinco em cima
  for (const [k] of DOIS) { const V = c.viaBraco(k), p = [.2, .27, .34, .4].map(q => caminho(V, q)), r = c.med.br + 3.2; c.tubo(null, p, [[0, .1], [.02, r - .8], [.2, r + .3], [.5, r - .5], [.62, r + .5], [.86, r + 1.2], [1, r]], { mat: o, g: 'punho' + k, lados: 14, ref: c.ref(), pinta: (u, v) => v > .26 && v < .42 ? c.mat(CORAL) : abs(sin(u * 44)) < .32 ? cs : undefined }); }
  const t = c.tronco; c.torno(t, [[20.6, c.med.pes + 5.6, c.med.pes + 4.6, 2.2, 0, -.2], [23, c.med.pes + 4, c.med.pes + 3.8], [26, c.med.pes + 3.4, c.med.pes + 3.4], [27.4, c.med.pes + 3.8, c.med.pes + 3.8], [27.5, c.med.pes + 2.2, c.med.pes + 2.2], [23, c.med.pes + 1.4, c.med.pes + 1.4]], { mat: o, g: 'gola', lados: 18, pinta: (u, v) => v > .3 && v < .44 ? c.mat(CORAL) : abs(sin(u * 40)) < .3 ? cs : undefined });
  const S = { K, Y: cha(c, SOL), W, O: cha(c, '#e0803c'), B: cha(c, '#6ab0f0'), S: cha(c, MENTA) }, dc = (x, y, s, mt = S) => c.decalque({ osso: t, pos: [x, y, zf], n: norma([x * .02, 0, 1]), sprite: s, mats: mt, em: ['tronco'], so: 'roupa', folga: 18, reto: 1 }), q = c.med.pe * .54;
  dc(q, 14.6, PASTEL); dc(q - .4, 4.6, FICHA); dc(-q, 13.6, PONTE); for (let i = 0; i < 4; i++) dc(0, 17 - i * 5.4, ['YY', 'YY'], { Y: cha(c, SOL) });
  // costas: feltro em arco
  const co = (y, s, C) => c.decalque({ osso: t, pos: [0, y, -zf - 2], n: [0, 0, -1], tan: [-1, 0, 0], sprite: s, mats: { A: cha(c, C), a: cha(c, CREME) }, em: ['tronco'], so: 'roupa', folga: 20, reto: 1 });
  co(17, arco(REIS, 2), SOL); co(8.6, palavra('DA RUA', 'a'), CREME); co(2, palavra('DE BAIXO', 'a'), CREME); c.folgaRoupa = 3.4;
};

// ---------- Regata 27: tela furadinha por cima de camiseta branca. O número foi bordado torto e ficou
const N2 = ['.WWWWW.', 'WWWWWWW', 'WWK.WWW', 'KK..WWW', '...WWWK', '..WWWK.', '.WWWK..', 'WWWK...', 'WWWWWWW', 'WWWWWWW', 'KKKKKKK'], N7 = ['WWWWWWW', 'WWWWWWW', 'KKKKWWW', '...WWWK', '...WWWK', '..WWWK.', '..WWWK.', '.WWWK..', '.WWWK..', '.WWK...', '.KK....'];
const regata = c => {
  const tela = c.mat(PESSEGO), dentro = c.mat('#fff8ec', 'normal'), fu = c.mat('#ffd6c4', 'normal', { teto: 4 }), som = c.mat(PESSEGO, 'normal', { teto: 2 }), deb = c.mat(CREME), az = c.mat(AZUL);
  m.blusa({ cor: '#fff8ec', folga: 1.2, caimento: .8, compr: -7, manga: .46, mangaFolga: 2, gola: 'careca', golaCor: CREME })(c);
  const R = c.med.pe + 3.4; m.blusa({ cor: PESSEGO, folga: 3.4, caimento: 1, compr: -13, rodada: 1.2, manga: 0, gola: 'regata', pinta: (u, v, k, i, P, y) => { const a = abs(u); if (y < -11.4) return deb; if (y < -9.6) return az; if (y < -8.6) return deb; if (abs(a - .25) < .035) return abs(a - .25) < .02 ? az : deb; const X = floor(u * 2 * PI * R / 1.5 + 80), Y = floor(y / 1.5 + 40); return (X + Y) % 2 === 0 && Y % 2 === 0 ? P.base.z[i] ? fu : undefined : (X & 1) && Y % 4 === 1 ? som : undefined; } })(c);
  for (const s of [-1, 1]) c.tubo(c.tronco, [[s * (c.med.pes + 5.6), 25.4, -4.6], [s * (c.med.pes + 6.4), 25.8, 0], [s * (c.med.pes + 5.2), 23.6, 5.4], [s * (c.med.pes + 4.6), 18.6, c.em(17)[1] + 3]], [[0, 2.9, 1], [.5, 3, 1.2], [1, 2.8, .9]], { mat: tela, g: 'tronco', lados: 8, ref: [1, 0, 0], pinta: u => abs(u) > .2 && abs(u) < .3 ? deb : undefined }); void dentro;
  const n = Array.from({ length: 12 }, (_, j) => (N2[j - 1] || '.......') + '..' + (N7[j] || '.......')), M = { W: cha(c, CREME), K: c.mat('#c4486a', 'chapado') };
  for (const f of [1, -1]) c.decalque({ osso: c.tronco, pos: [0, 8.4, f * (13 + c.med.bar)], n: [0, 0, f], tan: norma([f, f * .1, 0]), sprite: n, mats: M, em: ['tronco'], so: 'roupa', folga: 20, reto: 1 }); c.folgaRoupa = 3;
};

// ---------- Calça Para Dois: cabem duas pessoas. Barra embolada no tênis, cós de elástico, fita no bolso de trás
const calca = c => {
  const az = '#4f78c8', J = c.mat(az, 'brim'), e = c.mat(az, 'brim', { teto: 1 }), cl = c.mat('#8fb4ee', 'brim'), li = c.mat(SOL, 'normal', { teto: 4 }), W = c.mat(CREME), R = c.mat(CORAL);
  m.calca({ cor: az, jeans: 1, costura: SOL, larga: 3.9, sino: 0, compr: .86, cos: 5, dobras: [[-.3, .3, .2, .24, .05], [-.1, .22, .34, .16, .04], [-.34, .14, .1, .1, .03], [-.2, .5, .24, .45, .04], [.02, .62, .3, .56, .02]], pinta: (u, v, k) => { const s = k === 'E' ? -1 : 1, d = u * s; if (v > .4 && v < .56 && abs(u) < .15) return abs(u) > .138 || v < .412 || v > .548 ? li : v > .47 && v < .478 ? e : cl; if (d > .13 && d < .2 && abs(v - .84 + (d - .13) * .8) < .012) return li; } })(c);
  // a sobra de pano dorme em três pregas por cima do cano
  for (const [k] of DOIS) { const V = c.viaPerna(k), f = c.med.pr + 3.2; for (let i = 0; i < 3; i++) { const a = .15 + i * .08, g = i * .5; c.tubo(null, [a, a + .05, a + .1].map(q => caminho(V, q)), [[0, f - 2 - g], [.3, f + .9 - g], [.66, f + .6 - g], [1, f - 1.8 - g]], { mat: J, g: 'barra' + k + i, lados: 16, ref: c.ref(c.quadril), pinta: (u, v) => v < .14 ? e : !i && abs(v - .34) < .08 && floor(u * 40) & 1 ? li : undefined }); } }
  const q = c.quadril, w = c.em(5); c.torno(q, [[2.6, w[0] + .4, w[1] + .4, 2.5, 0, w[2]], [3, w[0] + 1.2, w[1] + 1.2, 2.5, 0, w[2]], [6, w[0] + 1, w[1] + .9, 2.5, 0, w[2]], [6.4, w[0], w[1], 2.5, 0, w[2]]], { mat: W, g: 'cos', lados: 24, pinta: (u, v) => v > .28 && v < .5 ? R : v > .6 && v < .8 ? c.mat(AZUL) : abs(sin(u * 60)) < .24 ? c.mat('#e0b89a') : undefined });
  c.bolsoFora = c.skBarra = 1;
  // fita cassete espiando do bolso de trás, com o fio do fone saindo
  const zb = -c.em(-3)[1] - 4.2, b = filho(q, [7.4, -7, zb], rot(.1, PI - .1, .14)); c.placa(b, [[-6, -5], [6, -5], [6, 4.4], [-6, 4.4]], 2.2, { mat: c.mat(MENTA), g: 'fita', pinta: (u, v, i, P) => { const [X, Y, Zz] = P.local(i, b); if (Zz < .4) return; if (abs(X) < 4.6 && Y > .2 && Y < 3) return hypot(abs(X) - 2.6, Y - 1.6) < 1 ? W : c.mat(TINTA, 'normal'); return Y < -1 ? undefined : W; } });
  c.placa(filho(q, [7.4, -11.4, zb - 1], rot(.1, PI - .1, .02)), [[-7.4, 3.6], [7.4, 3.6], [7, -5], [0, -7.4], [-7, -5]], 1.4, { mat: J, g: 'bolso', pinta: (u, v) => v > .86 || abs(u) > .44 ? li : undefined });
  const s = w[0] + 4.6; c.tubo(q, [[12, -4, zb + 1], [s, -2, zb * .5], [s + 2, -4 + onda(c) * .6, 2], [s - 1, 1.6, 8], [w[0] - 2, 4.6, w[1] + 1.6]], [[0, .8], [1, .8]], { mat: W, g: 'fio', lados: 6 });
};

// ---------- Cano Alto de Domingo: língua enorme, sola em dois andares, estrela de ar que murcha
const tenis = c => {
  const P = { cor: CREME, tipo: 'couro', alto: 1.6, plat: 3.2, solado: .8, sola: CREME, bico: CORAL, marca: 0, lingua: CORAL, detalhe: AZUL }, E = c.mat(CORAL, 'couro'), A = c.mat(AZUL, 'couro'), S = c.mat(SOL), z = c.mat('#c4486a'), W = c.mat(CREME, 'couro');
  for (const [k, s] of DOIS) {
    m.tenis({ ...P, so: k, cadarco: k === 'E' ? MENTA : SOL, pintaSola: (u, v) => v < .1 ? undefined : v < .36 ? (floor(u * 44 + 40) & 1 ? c.mat('#e0803c') : S) : v < .46 ? c.mat(TINTA) : v > .7 && v < .8 ? E : undefined, pinta: (u, v) => { const q = abs(u); if (v > .96) return z; if (v > .7) return q > .06 ? v > .74 && v < .8 || v > .88 && v < .92 ? W : A : undefined; if (q > .38 && v > .08) return v > .5 ? A : E; if (q > .13 && q < .37 && v > .1 && v < .62) { const x = (q - .13) / .24, y = (v - .1) / .52; if (y > x * .8 + .02 && y < x * .8 + .5) return y > x * .8 + .4 || y < x * .8 + .1 ? S : E; } } })(c);
    const b = c.lado[k].pe, tp = 20.6; // língua para fora
    const f = c.skBarra ? 1 : 0; c.torno(b, [[9, 4.6, 2.6, 2.6, 0, 4.6 + f * 2], [13, 5.4, 2.6, 2.6, 0, 4.2 + f * 4.6], [17, 6.2, 2.4, 2.8, 0, 5.4 + f * 5], [tp - .6, 6.6, 2.2, 3, 0, 7 + f * 4.6], [tp + .4, 5.2, 1.4, 2.6, 0, 7.2 + f * 4.6], [tp + .5, .1, .1, 2, 0, 7.2 + f * 4.6]], { mat: E, g: 'lingua' + k, lados: 16, pinta: (u, v) => abs(u) > .27 ? z : v > .87 || abs(abs(u) - .2) < .02 && v > .3 ? S : v > .62 && v < .8 && abs(u) < .1 ? W : undefined });
    const q = c.quadro % 8, pisa = ANDA.includes(c.anim) && (k === 'E' ? q < 3 : q > 3 && q < 7) ? .62 : 1; for (const l of [s]) { const o = filho(b, [l * 7.2, 6.6 * (.5 + pisa * .5), -5.6], rot(0, l * (PI / 2 + .25), 0)), R = 4.8 * (1.3 - pisa * .3), pt = []; for (let i = 0; i < 10; i++) { const a = i / 10 * 2 * PI, r = i & 1 ? R * .5 : R; pt.push([sin(a) * r, cos(a) * r * pisa]); } c.placa(o, pt, 1.8, { mat: c.mat('#7ff0e0', 'chapado'), g: 'ar' + k + l }); }
  }
};

// ---------- Óculos de Locutor: baixos e largos; a lente laranja deixa ver o olho. Sobem e descem no ritmo
const oculos = c => {
  const h = c.cabeca, y = -1.6 + (DANCA.includes(c.anim) ? onda(c) * 2 : onda(c) > .5 ? 1 : 0), z = 18.4, a = c.mat(MENTA, 'couro'), d = c.mat('#1d7f8c'), r = c.raioCab(-1)[0], W = cha(c, '#fff3d0'), L = c.mat('#ff9a4d', 'vidro');
  for (const s of [-1, 1]) {
    const b = filho(h, [s * 8.2, y, z - 1], rot(-.03, s * .3, 0)), X = 8, Y = 5, g = 1.15; c.placa(b, [[-X, -Y], [X, -Y], [X, Y], [-X, Y]].map(([p, q]) => [p + s * .2, q]), .7, { mat: L, g: 'lente' + s, vidro: .4, brilho: 0, pinta: (u, v, i, P) => { const l = P.local(i, b); return abs(l[0] + l[1] * .8 - 5.4) < .7 ? W : undefined; } });
    for (const [p, q, e, f] of [[0, Y, X + .6, g], [0, -Y, X + .6, g * .7], [-X, 0, g * .7, Y + .6], [X, 0, g * .7, Y + .6]]) c.placa(filho(b, [p + s * .2, q, .5]), [[-e, -f], [e, -f], [e, f], [-e, f]].map(([m, n]) => [m, n * (q ? .8 : 1)]), 2, { mat: a, g: 'aro' + s, pinta: q < 0 ? () => d : undefined });
    c.tubo(h, [[s * (r - .6), y + 2.4, 12.6], [s * (r + 1.8), y + 2, 5], [s * (r + 1.2), y + .4, -5]], [[0, 1.4, 2.4], [.6, 1.2, 2.2], [1, .9, 1.4]], { mat: a, g: 'haste', lados: 6 });
  }
  c.tubo(h, [[-2, y + 2, z + .2], [0, y + 2.4, z + .8], [2, y + 2, z + .2]], [[0, 1.4], [1, 1.4]], { mat: a, g: 'ponte', lados: 6 });
};

// ---------- Corrente de Bicicleta: elo reto, rolete e a coroa da pedivela pendurada
const corrente = c => {
  const fo = max(c.folgaRoupa || 0, .4) + 1.4, z = c.em(18)[1] + fo, q = 10.6, a = c.mat('#b8b4d0', 'metal'), e = c.mat('#6a5f94', 'metal'), p = [];
  for (let i = 0; i <= 14; i++) { const g = (i / 14 - .5) * 1.74 * PI, k = (cos(g) + 1) / 2; p.push([sin(g) * (c.med.pes + 4.8 + fo * .3) * (1 - .08 * k), 26 - k ** 1.7 * q + (k < .3 ? .6 : 0), k * (z + 1.4) - (1 - k) * 6 + c.bal[2] * .3 * k]); }
  const N2 = 13, cl = c.mat('#ecebf8', 'metal'); for (let i = 0; i < N2; i++) { const a0 = caminho(p, (i + .06) / N2), a1 = caminho(p, (i + .94) / N2), g = i & 1; c.tubo(c.tronco, [a0, a1], [[0, 1.1, .9], [.14, g ? 1.7 : 2.6, 1.2], [.5, g ? 1.4 : 2.2, 1.2], [.86, g ? 1.7 : 2.6, 1.2], [1, 1.1, .9]], { mat: g ? e : a, g: 'elo' + i, lados: 6, n: 4, pinta: g ? undefined : (u, v) => abs(v - .5) < .16 ? e : v < .3 ? cl : undefined }); }
  const b = filho(c.tronco, [c.bal[0] * .3, 26 - q - 9, c.em(12)[1] + c.em(12)[2] + fo + 1.8 + c.bal[2] * .4], rot(-.06, 0, (DANCA.includes(c.anim) ? c.quadro * .4 : 0) + c.bal[0] * .06)), D = [], N = 12; for (let i = 0; i < N * 4; i++) { const g = i / (N * 4) * 2 * PI, r = i % 4 < 2 ? 9.2 : 7.4; D.push([sin(g) * r, cos(g) * r]); }
  c.placa(b, D, 1.6, { mat: c.mat(SOL, 'cetim'), g: 'coroa', pinta: (u, v, i, P) => { const [X, Y] = P.local(i, b), d = hypot(X, Y), g = Math.atan2(X, Y), k = abs(((g / (2 * PI) * 5 + 5.5) % 1) - .5); return d < 6.2 && d > 4 && k > .1 || d < 1.5 ? c.mat(TINTA) : d > 8 ? c.mat('#e08a2c') : undefined; } });
};

// ---------- Skate de Garagem: arte para fora, quatro shapes e quatro cores de roda
export const prancha = (c, b, arte, L = 23, X = 6.8) => {
  const A = ARTE[arte], f = c.mat(A.fundo, 'couro'), mad = c.mat('#d99a5c'), P = []; for (let i = 0; i < 28; i++) { const a = i / 28 * 2 * PI, x = sin(a), y = cos(a); P.push([Math.sign(x) * min(1, abs(x) * 1.5) * X * (abs(y) > .93 ? .8 : 1), y * L * (abs(x) < .4 ? 1 : .985)]); }
  const s = A.s, w = s[0].length, h = s.length; c.placa(b, P, 1.8, { mat: f, g: 'skate', pinta: (u, v, i, Pp) => { const [x, y, z] = Pp.local(i, b); if (z < .3) return z > -.6 ? mad : c.mat('#5a4a80'); if (abs(x) > X - 1) return mad; const cx = floor(x + w / 2), cy = floor(h / 2 - y), l = s[cy]?.[cx]; if (l && l !== '.') return cha(c, TINTAS[l]); return abs(y) > L - 4.4 ? c.mat(CREME) : undefined; } });
  c.placa(filho(b, [0, 0, -1.4]), P.map(p => [p[0] * .96, p[1] * .98]), 1, { mat: c.mat('#5a4a80'), g: 'lixa' });
  const me = c.mat('#d8d4ea', 'metal'), rd = c.mat(A.roda), cu = c.mat(TINTA); for (const y of [-1, 1]) { const o = filho(b, [0, y * L * .62, 2.6]); c.tubo(o, [[-X + .6, 0, 0], [X - .6, 0, 0]], [[0, 1.3], [.3, 1.1], [.5, 1.9], [.7, 1.1], [1, 1.3]], { mat: me, g: 'eixo' + y, lados: 7 }); for (const x of [-1, 1]) { const r = filho(o, [x * (X - .4), 0, .8], rot(0, 0, PI / 2)); c.torno(r, [[-1.8, .1, .1], [-1.7, 2.6, 2.6], [1.7, 2.6, 2.6], [1.8, .1, .1]], { mat: rd, g: 'roda' + y + x, lados: 12, pinta: (u, v, i, Q) => { const l = Q.local(i, r); return hypot(l[0], l[2]) < 1.1 ? cu : undefined; } }); } }
};
const skate = arte => c => { const l = c.lado.D, t = c.tronco, n = norma([.42, .06, .9]), y = norma([.1, 1, -.04]); const R = base(gira(t.R, y), gira(t.R, [1, 0, 0])), o = { R: base(gira(t.R, y), gira(t.R, norma([n[2], 0, -n[0]]))), p: soma(l.mao.p, gira(t.R, [3.4, 11, -1])) }; void R; prancha(c, o, arte); };

// ---------- Som de Ombro: duas caixas que pulsam, fita rodando, antena. Mora no ombro direito
const RADIO = { w: 17, h: 9.4, z: 5.4 };
export const radio = (c, b, q = 0, porta = 0) => {
  const { w, h, z } = RADIO, cs = c.mat(CORAL), es = c.mat('#c4405a'), me = c.mat('#d8d4ea', 'metal'), K = c.mat(TINTA), pu = q & 1 ? 1.1 : 1, W = c.mat(CREME);
  c.placa(b, [[-w, -h + 1.4], [-w + 1.4, -h], [w - 1.4, -h], [w, -h + 1.4], [w, h - 1.4], [w - 1.4, h], [-w + 1.4, h], [-w, h - 1.4]], z * 2, { mat: cs, g: 'radio', pinta: (u, v, i, P) => { const [X, Y, Zz] = P.local(i, b); if (Zz < z - .6) return abs(Y) > h - 1.6 ? es : undefined; if (Y > h - 5) { if (abs(X) < w - 1.6 && Y > h - 4.2 && Y < h - 1.4) return abs(X) < 7 ? (floor(X + 40) % 3 === 0 ? K : (X + 7) / 14 * 4 > ((q * 5 + 2) % 4) ? c.mat('#1d7f8c') : cha(c, '#8ff0d0')) : floor(X + 60) % 4 < 2 ? c.mat(SOL) : es; return; } if (abs(X) < 4.8) return; const d = hypot(abs(X) - 10.6, Y + 2.2); return d < 6.4 && d > 5.6 ? me : undefined; } });
  for (const s of [-1, 1]) { const o = filho(b, [s * 10.6, -2.2, z], rot(PI / 2, 0, 0)), r = 5.4; c.torno(o, [[-.4, r, r], [.5, r * .96, r * .96], [.2, r * .7, r * .7], [.8 * pu, r * .42 * pu, r * .42 * pu], [1.3 * pu, .1, .1]], { mat: K, g: 'falante' + s, lados: 18, pinta: (u, v) => v > .7 ? c.mat(SOL) : v > .5 ? c.mat('#5a4a90') : undefined }); }
  const p = filho(b, [0, -6.6, z + .3], rot(porta * .8, 0, 0)); c.placa(p, [[-4.4, 0], [4.4, 0], [4.4, 7.6], [-4.4, 7.6]], 1, { mat: me, g: 'porta', pinta: (u, v, i, P) => { const [X, Y] = P.local(i, p); if (abs(X) > 3.4 || Y < 1.4 || Y > 6.4) return; const x = abs(X) - 1.8, y = Y - 3.8, d = hypot(x, y); if (d < 1.5) return abs(((Math.atan2(x, y) / PI * 1.5 + q * .25) % 1 + 1) % 1 - .5) < .2 ? K : W; return c.mat(MENTA); } });
  c.tubo(b, [[-w + 3, h - .4, 0], [-w + 4.4, h + 4.6, 0], [w - 4.4, h + 4.6, 0], [w - 3, h - .4, 0]], [[0, 1.4], [.2, 1.5], [.8, 1.5], [1, 1.4]], { mat: me, g: 'alca', lados: 7, pinta: (u, v) => v > .3 && v < .7 ? K : undefined }); c.tubo(b, [[w - 2.4, h, -3], [w + 4.6, h + 17, -4]], [[0, 1], [.5, .7], [1, .5]], { mat: me, g: 'antena', lados: 5 }); c.bola(b, [w + 4.8, h + 17.6, -4], [1.4, 1.4, 1.4], { mat: c.mat(SOL), g: 'antena' });
};
const som = c => { const x = c.med.om + 14.4, b = filho(c.tronco, [x, 21.6 + RADIO.h + (c.folgaRoupa || 0) * .3 + (DANCA.includes(c.anim) ? abs(onda(c)) * 1.2 : 0), -4.4], rot(0, .22, -.07)); radio(c, b, c.quadro, ['danca', 'relaxa', 'bolso'].includes(c.anim) && c.quadro % 8 > 5 ? 1 : 0); c.tubo(c.tronco, [[c.med.om + 8, 23, 2], [c.med.om + 3, 17, 7], [c.med.om - 1, 9, 3], [c.med.om + 1, 15, -9], [c.med.om + 8, 23, -8]], [[0, 1.7, .7], [1, 1.7, .7]], { mat: c.mat(TINTA), g: 'correia', lados: 6 }); };
// notas que saem do alto-falante
const NOTA = [['..KK.', '..KWK', '..K.K', '..K..', 'KKK..', 'KKK..', '.K...'], ['.KKKK', '.K..K', '.K..K', 'KK.KK', 'KK.KK']];
const notas = (T, x, y, t, b, op) => { const c = ossos(b, op), g = op.giro || 0; if (cos(g) < -.2) return; const q = c.tela(vai(c.tronco, [c.med.om + 24, 38, 2])); { const i = floor(t * .3) % 3, k = t * .3 % 1; if (k > .86) return; const X = round(x + q[0] + 6 + k * 14 + sin(k * 9 + i) * 3), Y = round(y + q[1] - k * 30); T.mapa(X, Y, NOTA[i & 1], { K: k > .66 ? '#e0803c' : [SOL, MENTA, PESSEGO][i], W: CREME }); } };

// ---------- Lata de Spray: chacoalha parada e, de vez em quando, assina o ar com uma seta que escorre
const lata = c => {
  const pa = c.anim === 'parado' || c.anim === 'relaxa', b = filho(c.pega('D'), [0, pa ? [0, 1.4, 0, -1.2, 0, 1.4, 0, 0][c.quadro % 8] : 0, 0], rot(.12, 0, -.34 + (pa ? [0, .2, 0, -.2, 0, .2, 0, 0][c.quadro % 8] : 0))), me = c.mat('#d8d4ea', 'metal'), M = c.mat(MENTA), W = c.mat(CREME);
  c.torno(b, [[-9.4, .1, .1], [-9.3, 4.6, 4.6], [-8.6, 5.1, 5.1], [-7.8, 4.8, 4.8], [8.4, 4.8, 4.8], [9, 5.1, 5.1], [9.8, 4.6, 4.6], [11.4, 3, 3], [12, 2.6, 2.6], [12.1, .1, .1]], { mat: me, g: 'lata', lados: 18, pinta: (u, v) => v > .1 && v < .78 ? v > .16 && v < .2 || v > .68 && v < .72 ? W : abs(sin(u * PI * 2)) * .2 + .3 > abs(v - .44) * 2 ? c.mat(PESSEGO) : M : undefined });
  c.torno(b, [[11.8, 2.5, 2.5], [12.4, 3.2, 3.2], [15, 3.1, 3.1], [16.2, 2.4, 2.4], [16.4, .1, .1]], { mat: c.mat(SOL), g: 'tampa', lados: 12 }); c.bola(b, [0, 14.4, 3], [.9, .8, .8], { mat: c.mat(TINTA), g: 'bico' });
};
const assina = (T, x, y, t, b, op) => {
  if (op.anim !== 'parado' && op.anim !== 'relaxa' || op.obj === 0) return; const k = t % 9; if (k > 2.8 || cos(op.giro || 0) < -.1) return; const c = ossos(b, op), q = c.tela(vai(c.pega('D'), [0, 14, 5])), X = round(x + q[0] + 17), Y = round(y + q[1] - 22), C = SPRAY[floor(t / 9) % 4];
  if (k < .5) { for (let i = 0; i < 14; i++) { const u = (i * .37 + t * 5) % 1; T.px(round(x + q[0] + u * 15 + (i % 3) * u), round(y + q[1] - u * 19 + ((i * 5) % 7 - 3) * u), C[i % 2]); } }
  const some = k > 2 ? (k - 2) / .8 : 0, D = new Map(), S = { w: 999, px(a, b2, z) { D.set(b2 * 4096 + a, z); } }; seta.call(0, { mapa: (a, b2, l, p) => l.forEach((s, j) => [...s].forEach((z, i) => p[z] && S.px(a + i, b2 + j, p[z]))) }, X, Y, C, 1);
  for (const [z, v] of D) { const a = z % 4096, b2 = floor(z / 4096); if ((a - X + 7) / 14 < k / .5 && bayer(a, b2) >= some) T.px(a, b2, v); } for (const [i, l] of [[-2, 9], [1, 13], [3, 6]]) { const q2 = round(min(1, max(0, k - .5) / 1.4) * l); for (let j = 0; j < q2; j++) if (bayer(X + i, Y + j) >= some) T.px(X + i, Y + 4 + j, j === q2 - 1 ? C[1] : C[0]); }
};

// ---------- Munhequeira Listrada: 7 px de felpa, um pulso só. A cor do dia é a mesma da bandana do Fiapo
const munheca = c => { const b = c.lado.E.ante, r = c.med.br * .86 + 1.7, [p, q] = dupla(), W = c.mat(CREME, 'skla'); c.torno(b, [[.8, r - 1, r - 1], [1.2, r + .5, r + .5], [2.4, r + .9, r + .9], [6.8, r + .9, r + .9], [8, r + .5, r + .5], [8.4, r - 1, r - 1]], { mat: W, g: 'munheca', lados: 16, pinta: (u, v) => v > .26 && v < .44 ? c.mat(p, 'skla') : v > .56 && v < .74 ? c.mat(q, 'skla') : undefined }); };

const NOMES = { raio: 'Raio', pastel: 'Pastel', olho: 'Olho', viaduto: 'Viaduto' }, base0 = { slot: 'mao', pega: 1, mini: { x: 22, y: 63, esc: 1, giro: .15 } };
export default {
  'sk-bone': { slot: 'cabeca', chapeu: 6, monta: bone, mini: { y: 106, esc: 1.08 } },
  'sk-jaqueta': { slot: 'torso', monta: jaqueta },
  'sk-regata': { slot: 'torso', monta: regata, mini: { y: 58, esc: 1 } },
  'sk-calca': { slot: 'pernas', monta: calca, mini: { y: 26, esc: 1, giro: .5 } },
  'sk-tenis': { slot: 'pes', monta: tenis, mini: { y: 14, esc: 1.2, giro: .7 } },
  'sk-oculos': { slot: 'olhos', monta: oculos, mini: { y: 95, esc: 1.35 } },
  'sk-corrente': { slot: 'pescoco', monta: corrente, mini: { y: 66, esc: 1.5 } },
  'sk-skate': { ...base0, monta: skate('raio'), variantes: Object.keys(ARTE).map(a => ({ id: a, nome: NOMES[a], monta: skate(a) })) },
  'sk-boombox': { slot: 'costas', solto: 1, monta: som, frente: notas, mini: { x: 20, y: 82, esc: .92, giro: .1 } },
  'sk-spray': { slot: 'mao', pega: 1, monta: lata, frente: assina, mini: { x: 20, y: 52, esc: 1.5 } },
  'sk-bandana': { slot: 'pulso', monta: munheca, mini: { x: -19, y: 48, esc: 1.9, giro: .1 } },
};
