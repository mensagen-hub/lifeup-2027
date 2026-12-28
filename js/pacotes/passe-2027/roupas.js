// Roupas do Passe 2027: uma coisa esquecida no banco por mês, de janeiro a dezembro. Medido pelo corpo.
import * as m from '../../boneco/moldes.js';
import { filho, vai, norma, lerp, soma, menos, base, caminho } from '../../boneco/motor.js';
import { mangas } from '../../boneco/roupas.js';
import { cabelo } from '../../boneco/cabelos.js';
import { TINTA, CREME, SOL, PESSEGO, AGUA, BANCO, CORAL, AGUA2, PAU, SEIS, agora, ceuDe, palavra, ossos, rot, gira } from './ponto.js';
const { sin, cos, abs, min, max, floor, round, PI, hypot } = Math, TAU = PI * 2, DOIS = [['E', -1], ['D', 1]], cha = (c, cor) => c.mat(cor, 'chapado');
const volta = c => c.t ? c.t * 1.1 % 1 : (c.quadro % 8) / 8, onda = (c, f = 0) => sin((volta(c) + f) * TAU);
const fio = (r, n = 12, e = r) => Array.from({ length: n + 1 }, (_, i) => [i / n, r, e]);
const senta = c => c.quadril.p[1] < 38;

// ---------- Janeiro. Toalha de Herança: felpa de praia nos ombros, listras e um peixe que já foi azul
const PEIXE = ['.......AAA...........', '.....AAAAAA.......AA.', '...AAAAAAAAAA....AAA.', '..AAAAAAAAAAAA..AAAA.', '.AA..AAAAA.AAAAAAAA..', 'AAA..AAAA.AAAAAAAA...', 'AAAAAAAAA.AAAAAAAAA..', '.AAAAAAAAA.AAA..AAAA.', '..AAAAAAAAAAA....AAA.', '....AAAAAAA.......AA.', '......AAA............'];
const toalha = c => {
  const F = c.mat(PESSEGO, 'psfe'), L = c.mat(AGUA, 'psfe'), W = c.mat(CREME, 'psfe'), X = c.mat('#5fa39c', 'psfe'), md = c.med, t = c.tronco, f = (c.folgaRoupa || 0) + 1, faixa = y => y < 1 ? W : y < 3.4 ? undefined : y < 6.4 ? L : y < 8 ? undefined : y < 9.6 ? L : undefined;
  m.capa({ cor: PESSEGO, tipo: 'psfe', dentro: '#f7b795', compr: 41, abre: 6, vento: .35, gola: 0, pinta: (u, v) => { const y = (1 - v) * 41; if (y < 1.2) return floor(u * 60 + 90) & 1 ? W : F; const q = faixa(y - .6); if (q) return q; const l = PEIXE[floor((v - .24) * 41 / 1.1)]?.[floor((u * 40 + 11.5) / 1.1)]; return l === 'A' ? X : undefined; } })(c);
  // as duas pontas que caem no peito, uma mais comprida
  for (const s of [-1, 1]) { const C = s < 0 ? 24 : 18, z = c.em(18)[1] + f, x = md.pes + 6.4; c.tubo(t, [[s * 3, 27.4, -md.pes - 3], [s * (md.pes + 5.4), 28, -2.6], [s * (x + .6), 25, z * .7], [s * x, 17, z + 1.8], [s * (x - .4) + c.bal[0] * .4, 25 - C, max(z, c.em(4)[1] + f) + 2.4 + c.bal[2] * .3]], [[0, 5, 1.6], [.25, 5.4, 1.9], [.45, 5.6, 1.7], [.7, 5.6, 1.4], [.97, 5.8, 1.3], [1, 5.4, .3]], { mat: F, g: 'toalha' + s, lados: 10, n: 3.4, ref: [1, 0, .25 * -s], pinta: (u, v, i, P) => { const y = P.local(i, t)[1] - (25 - C); return y < 1.2 ? (floor(P.local(i, t)[0] + 60) & 1 ? W : undefined) : y > 15 ? undefined : faixa(y - .6); } }); }
};
// areia que ainda não saiu: só cai no pulo
const areia = (T, x, y, t, b, op) => { if (op.anim !== 'pulo') return; for (let i = 0; i < 3; i++) { const k = (t * .9 + i / 3) % 1; T.px(x - 9 + i * 8 + (i & 1), y - 44 + k * 42, '#e8b878'); } };

// ---------- Fevereiro. Restos de Confete: o cabelo é o da pessoa; os pontinhos não saem mais
const PONTO = [[-.52, .62, .6], [.3, .84, .42], [.74, .42, .5], [-.86, .3, .36], [-.14, .97, .14], [.62, .74, -.2], [-.66, .7, -.24], [.94, .06, .1], [-.95, -.1, .06], [.1, .7, -.7], [-.46, .3, -.84], [.54, .2, -.82], [-.1, -.3, -.95], [.12, .86, .56]], CC = [CORAL, SOL, AGUA2, '#ff9ab8'];
const confete = c => {
  cabelo(c); const h = c.cabeca, g = max(0, (c.topo || 20) - 20), n = c.nCabelo ?? c.v.cabelo;
  PONTO.forEach(([x, y, z], i) => { const r = 18.6 + (n === 13 ? 4 : g * .34), p = [x * r, y * (r + g * .3) + 1.5, z * r]; c.decalque({ osso: h, pos: p, n: norma([x, max(0, y) * .5, z]), sprite: i % 3 === 1 ? ['AAA.', 'AAAA'] : i % 3 ? ['AAA', 'AAA'] : ['.AA', 'AAA', 'AA.'], mats: { A: cha(c, CC[i % 4]) }, em: y > .55 ? ['cabelo', 'pele'] : ['cabelo'], reto: 1, folga: 16, min: .02 }); });
  // serpentina: mola de papel atrás da orelha
  const X = c.raioCab(0)[0] + 3 + (n === 13 ? 4.4 : n === 11 || n === 12 ? 2.4 : 0), P = [], w = c.bal[0] * .5; for (let i = 0; i <= 26; i++) { const a = i / 26 * TAU * 3.4, k = i / 26; P.push([X + 1.6 + cos(a) * (2.6 + k * 1.8) + w * k * k * 2, 5 - k * 29, 1 + sin(a) * 2.6 + c.bal[2] * k * k]); }
  c.tubo(h, P, fio(1.3, 52, 1.9), { mat: c.mat(CORAL, 'psfe'), g: 'serpentina', lados: 6, ref: [0, 1, 0], pinta: (u, v) => floor(v * 26) % 3 === 0 ? c.mat(CREME) : undefined });
};
// de vez em quando solta mais um. Dura até dezembro
const solta1 = (T, x, y, t) => { const k = t % 5 / 1.8, n = floor(t / 5); if (k >= 1) return; const X = round(x + (n & 1 ? 17 : -18) + sin(k * 7 + n) * 4), Y = round(y - 104 + k * 98), v = floor(k * 9) % 3; T.ret(X, Y, v ? 2 : 3, v === 1 ? 1 : 2, CC[n % 4]); };

// ---------- Março. Galocha de Temporal: borracha amarela, boca larga, sola roxa que faz chlap
const galocha = c => {
  const S = c.mat(SOL, 'psbo'), E = c.mat('#e8a22e', 'psbo'), R = c.mat(BANCO), W = cha(c, '#fff6cf');
  m.bota({ cor: SOL, tipo: 'psbo', sola: BANCO, cano: 17, boca: 4, plat: 1.2, detalhe: '#f0b238', pintaSola: (u, v) => v > .7 ? c.mat('#8f6fd0') : v < .5 && floor(u * 22 + 40) & 1 ? c.mat('#4c2f86') : undefined, pinta: (u, v) => v > .84 ? R : u > -.2 && u < -.15 && v > .34 && v < .7 ? W : undefined })(c);
  for (const [k, s] of DOIS) { const b = c.lado[k].pe; // bico redondo com brilho e uma gota
    c.torno(b, [[5, 7.4, 5.6, 2.3, 0, 9.4], [7.4, 7.2, 5.4, 2.2, 0, 9.2], [9.8, 5.6, 4.4, 2.1, 0, 8.4], [11.2, 3, 2.4, 2, 0, 7.8], [11.5, .1, .1, 2, 0, 7.6]], { mat: S, g: 'bico' + k, lados: 18, pinta: (u, v) => v < .16 ? E : v > .46 && v < .62 && u > -.17 && u < -.09 ? W : undefined });
    const V = c.viaPerna(k), a = caminho(V, .36), q = c.quadril; c.placa({ R: q.R, p: soma(a, gira(q.R, [s * 11, 2.4, -1])) }, [[-1.2, -3.4], [1.2, -3.4], [1.2, 3], [0, 4], [-1.2, 3]], 1.4, { mat: R, g: 'puxador' + k }); }
};

// ---------- Abril. Cachecol Infinito: três voltas, e a ponta ainda está na agulha
const cachecol = c => {
  const t = c.tronco, md = c.med, A = c.mat('#e8657a', 'psfe'), B = c.mat('#c84a68', 'psfe'), W = c.mat(CREME, 'psfe'), W2 = c.mat('#e8d4c4', 'psfe'), f = (c.folgaRoupa || 0) * .5, malha = (n, l, k = 3) => (u, v) => { const V = v * n, i = floor(V), cr = i % l < l - k; const p = ((u * 8 + (i & 1) * .5) % 1 + 1) % 1; return p < .3 ? cr ? B : W2 : cr ? undefined : W; };
  // voltas: cada uma torta para um lado
  [[4.8, 19.6, 25.4, 3.2, .1, 0], [3.6, 23.2, 27.6, 3.1, -.12, .3], [1.9, 26.4, 29, 2.7, .08, .6]].forEach(([r, fr, tr, g, tomba, fase], j) => { const p = []; for (let i = 0; i <= 16; i++) { const a = i / 16 * TAU + fase, k = (cos(a) + 1) / 2; p.push([sin(a) * (md.pes + r + f), lerp(tr, fr, k) + sin(a) * tomba * 9, cos(a) * (md.pes + r + f * .6) - 1 + k * (j ? j === 1 ? 2.6 : 1.4 : c.em(18)[1] - md.pes - 1 + f)]); } c.tubo(t, p, Array.from({ length: 25 }, (_, i) => [i / 24, g + sin(i * 2.1 + j) * .28, g + cos(i * 1.7) * .22]), { mat: A, g: 'volta' + j, lados: 10, ref: [0, 1, 0], pinta: malha(26, 9) }); });
  // a ponta: desce até o joelho; sentada, fica no colo
  const z = c.em(16)[1] + 4 + f, zb = c.em(0)[1] + c.em(0)[2] + 4 + (c.folgaRoupa || 0), se = senta(c), w = c.bal[0] * .7 + onda(c) * .5, L = se ? 1 : -23, X = md.pe * .5 + 1.5, P = [[X - 1, 21, z - 1], [X + .6, 12, max(z, zb)], [X + .4 + w * .4, 2, zb + 1], ...(se ? [[X + 1, 1, zb + 7]] : [[X + 1 + w, -11, zb + 1.4 + c.bal[2] * .5], [X + 1.4 + w * 1.6, L, zb + 1.8 + c.bal[2]]])];
  c.tubo(t, P, [[0, 3.4, 1.8], ...Array.from({ length: 9 }, (_, i) => [.1 + i * .097, 4.6 + (i & 1) * .5, 1.5]), [.985, 4.9, 1.4], [1, 4.6, .3]], { mat: A, g: 'ponta', lados: 9, n: 3.4, ref: [1, 0, 0], pinta: malha(se ? 18 : 28, 9) });
  const e = P.at(-1), M = c.mat('#e8c08a'), N = c.mat(AGUA2, 'ouro'); // duas agulhas cruzadas e o novelo pendurado
  for (const s of [-1, 1]) { const a = [e[0] - s * 7.4, e[1] + 4.4, e[2] + 1.8], b = [e[0] + s * 8, e[1] - 1.6, e[2] + 2.2]; c.tubo(t, [a, b], [[0, .3], [.12, .95], [1, .95]], { mat: M, g: 'agulha' + s, lados: 6 }); c.bola(t, b, [1.8, 1.8, 1.8], { mat: N, g: 'cabeca' + s }); }
  const n = se ? [e[0] - 8, e[1] + .4, e[2] + 4] : [e[0] + 5.4 + w * .6, e[1] - 11, e[2] + 2]; c.tubo(t, [[e[0] + 1, e[1], e[2] + 1], [e[0] + 4, e[1] - 3, e[2] + 2.4], n], fio(.6, 8), { mat: W, g: 'linha', lados: 5 });
  c.bola(t, n, [5, 4.8, 5], { mat: A, g: 'novelo', pinta: (u, v, i, Q) => { const l = Q.local(i, { R: t.R, p: vai(t, n) }), q = l[0] + l[1] * .5 > 0 ? l[0] - l[1] : l[0] + l[1] * 1.4; return abs(((q + 40) % 2.6) - 1.3) < .42 ? B : undefined; } });
};

// ---------- Maio. Poncho de Cobertor: flanela xadrez, capuz com orelha e um pão de queijo por bolso
const cobertor = c => {
  const O = '#7a56bd', md = c.med, t = c.tronco, A = c.mat(O, 'psfe'), L = c.mat(PESSEGO, 'psfe'), D = c.mat('#54378f', 'psfe'), W = c.mat(CREME, 'psfe'), z0 = 12 + md.bar;
  const xad = (X, Y) => { const a = (X + 98) % 14 < 5, b = (Y + 95) % 14 < 5; return a && b ? L : a || b ? D : undefined; };
  m.blusa({ cor: O, tipo: 'psfe', folga: 4.6, caimento: 1, compr: -13, rodada: 5, manga: 0, gola: 0, dobras: [[-.2, .1, -.12, .5, .05], [.2, .1, .14, .5, .05], [-.36, .1, -.3, .4, .04], [.36, .1, .3, .4, .04]], pinta: (u, v, k, i, P, y) => y < -11.4 ? (floor(P.local(i, t)[0] * .8 + P.local(i, t)[2] * .8 + 60) & 1 ? W : D) : xad(P.local(i, t)[0] + (abs(u) > .25 ? 5 : 0), y) })(c);
  // asas do poncho: pano largo até depois do cotovelo; a mão aparece
  mangas(c, { cor: O, tipo: 'psfe', mm: A, manga: .7, folga: 4, mangaFolga: 4, ombreira: .6, boca: 3, dobrasManga: [[-.2, .1, -.1, .6, .05]], pintaManga: (u, v) => v < .07 ? W : xad(u * 44, v * 40) });
  // bolsos: remendo coral com o pão de queijo saindo
  for (const s of [-1, 1]) { const b = filho(t, [s * (md.pe * .56 + 1.6), 0, c.em(0)[1] + c.em(0)[2] + 7.4], rot(-.1, s * .42, 0)), Q = c.mat('#f2b75c', 'psfe'), Qe = c.mat('#d98f3a', 'psfe'); c.bola(b, [s * .4, 4.6, .2], [4.6, 4, 3], { mat: Q, g: 'pao' + s, pinta: (u, v, i, P) => { const l = P.local(i, b); return (floor(l[0] * .7 + 30) * 7 + floor(l[1] * .7 + 30) * 5) % 11 === 0 ? Qe : undefined; } }); c.placa(b, [[-5.6, 3.6], [5.6, 3.6], [5.6, -4], [4, -5.8], [-4, -5.8], [-5.6, -4]], 2, { mat: L, g: 'bolso' + s, pinta: (u, v) => abs(u) > .41 || v < .12 ? c.mat('#d9764e', 'psfe') : undefined }); }
  c.folgaRoupa = 5;
  // capuz: na cabeça, com orelhas; se já tem chapéu, cai nas costas
  const or = (h, p, k) => { for (const s of [-1, 1]) { const q = p.map(a => [s * a[0], a[1], a[2]]), g = [[0, .9], [.4, 1], [.75, .74], [1, .08]]; c.mecha(h, q, 6.4 * k, .5, { mat: A, g: 'orelha' + s, gota: g, pinta: (u, v) => v > .7 ? D : undefined }); c.mecha(h, q.map(a => [a[0], a[1] - .6, a[2] + 2.2]), 3.7 * k, .34, { mat: L, g: 'orelha' + s, gota: g }); } };
  if (c.eq?.cabeca || c.eq?.cabelo) { m.colar(c, { mat: A, r: 6, rz: 5, frente: 22, tras: 26, gros: 3.4, alto: 3, g: 'gola', pinta: (u, v) => xad(v * 70, u * 20) }); c.mecha(t, [[0, 26, -8], [0, 21, -16], [0, 11, -14]], 11, .5, { mat: A, g: 'gola', ref: [1, 0, 0], pinta: (u, v) => xad(u * 40, v * 20) }); or(t, [[7, 23, -17], [11, 27, -20], [13, 31, -21]], .8); return; }
  m.capuz({ cor: O, tipo: 'psfe', forro: '#f7cdb2', folga: 4.6, debrum: CREME, pinta: (u, v, k, i, P) => { const l = P.local(i, c.cabeca); return xad(abs(u) > .12 && abs(u) < .38 ? l[2] : l[0], l[1]); } })(c); or(c.cabeca, [[9.6, 18, -1], [13.6, 26, -1], [15, 32.6, -2]], 1);
};

// ---------- Junho. Lampião de Papel: varinha no alto, balão recortado com luz dentro
const lampiao = c => {
  const pg = c.pega('D'), R = c.tronco.R, em = (x, y, z) => soma(pg.p, gira(R, [x, y, z])), V = c.mat(PAU, 'psbo'), b = { R, p: em(15.4 + c.bal[0] * .8, 7, 3.4 + c.bal[2] * .5) }, P = c.mat('#ffab3d', 'psce'), E = c.mat('#dc7a34', 'psce'), N = c.mat('#fff3b0', 'neon'), F = c.mat(CORAL, 'psfe');
  c.tubo(null, [em(-3.4, -12, -2), em(1, 6, 1), em(7, 22, 2.6), em(14.6, 28.6, 3.4)], [[0, .9], ...fio(1.35, 9).map(r => [.05 + r[0] * .85, r[1], r[2]]), [1, .8]], { mat: V, g: 'varinha', lados: 7, pinta: (u, v) => floor(v * 11) % 4 === 0 ? c.mat('#6e3440') : undefined });
  c.tubo(null, [em(14.6, 28.6, 3.4), vai(b, [0, 10.6, 0])], fio(.5, 3), { mat: c.mat(CREME), g: 'barbante', lados: 4 });
  c.torno(b, [[-10.2, .1, .1], [-10, 4.4, 4.4], [-8.4, 4.8, 4.8], [-8.2, 6.4, 6.4], [-4, 9.8, 9.8], [0, 10.8, 10.8], [4, 9.8, 9.8], [8.2, 6.4, 6.4], [8.4, 4.8, 4.8], [10, 4.4, 4.4], [10.2, .1, .1]], { mat: P, g: 'balao', lados: 24, pinta: (u, v, i, Q) => { const l = Q.local(i, b), y = l[1], a = u * 6; if (abs(y) > 8.2) return F; const q = ((a % 1) + 1) % 1 - .5, d = abs(q) * 9; if (abs(y) < 5.4 && d + abs(y) * .72 < 3.3) return N; return abs(q) > .45 ? E : undefined; } });
  // franja de papel
  for (let i = -1; i <= 1; i++) c.tubo(b, [[i * 2.4, -10, 1], [i * 3 + c.bal[0] * .3, -14, 1.4], [i * 3.4 + c.bal[0] * .7 + onda(c, i * .2) * .7, -18 + abs(i) * 1.6, 1]], [[0, 1.2, .4], [.9, 1.5, .4], [1, .3, .2]], { mat: c.mat([CORAL, AGUA2, '#ff9ab8'][i + 1], 'psfe'), g: 'franja' + i, lados: 6, ref: [1, 0, 0] });
};

// ---------- Julho. Pipa de Laje: maior que as costas, rabiola até o tornozelo
const pipa = c => {
  const t = c.tronco, z = -c.em(12)[1] - 4.6 - (c.folgaRoupa || 0), b = filho(t, [0, 17, z], rot(.05, PI, .14 + c.bal[0] * .01)), A = c.mat(AGUA2, 'psce'), R = c.mat(CORAL, 'psce'), W = c.mat(CREME, 'psce'), V = c.mat('#c98a52'), Y = c.mat(SOL, 'psce'), W1 = 31, H1 = 30, H2 = 36;
  c.placa(b, [[0, H1], [W1, 0], [0, -H2], [-W1, 0]], 1, { mat: A, g: 'pipa', pinta: (u, v, i, Q) => { const [X, Yy] = Q.local(i, b), k = abs(X) / W1 + abs(Yy) / (Yy > 0 ? H1 : H2); if (k > .93) return W; if (abs(X) < .8 || abs(Yy) < .8) return V; if (k < .34) return Y; return X * Yy > 0 ? R : undefined; } });
  m.alcas(c, c.mat(PAU)); // rabiola: linha com laços
  const n = 6, se = senta(c), P = []; for (let i = 0; i <= n; i++) { const k = i / n; P.push([5 * (1 - k) + sin(k * 5 + volta(c) * TAU) * k * 3 + c.bal[0] * k * 2 + 25 * k, lerp(-17, se ? -22 : -53, k), z - 1.4 - k * (se ? 9 : 3) + c.bal[2] * k]); } c.tubo(t, P, fio(.7, 20), { mat: W, g: 'rabiola', lados: 5 });
  for (let i = 1; i <= n; i++) for (const s of [-1, 1]) { const p = P[i], M = c.mat([CORAL, SOL, AGUA2, '#ff9ab8'][i % 4], 'psce'); c.placa(filho(t, p, rot(0, 0, s * .3)), [[0, -.6], [s * 4.6, -2.8], [s * 4.6, 2.8], [0, .6]], .9, { mat: M, g: 'laco' + i }); }
};

// ---------- Agosto. Óculos de Dormir no Ônibus: a máscara tem olhos melhores que os da pessoa
const OLHAO = ['L...L...L...L..', '.L..L...L..L...', '...WWWWWWWWW...', '.WWWWWWWWWWWWW.', 'WWWWIIIIIIWWWWW', 'WWWIIPPPIIIWWWW', 'WWWIIPPPWIIWWWW', 'WWWIIPPPIIIWWWW', '.WWWIIIIIIWWWW.', '...WWWWWWWWW...'], FECHO = ['...............', '...............', '...............', '...............', '...............', 'L.............L', '.LL.........LL.', '...LLLLLLLLL...', '..L...L.L...L..', '.L...L...L...L.'];
const dormir = c => {
  const h = c.cabeca, M = c.mat(BANCO, 'psfe'), E = c.mat('#4c2f86', 'psfe'), casca = (y0, y1, a0, e, mat, g, pinta) => c.pano(h, (u, v) => { const an = u * a0, k = abs(u) * 2, nz = max(0, 1 - k * 5) * max(0, 1 - v * 1.7) * 3.4, y = lerp(y0 + nz + k ** 4 * 1.6, y1 - k ** 4 * 2, v), q = c.raioCab(max(-17, y)); return [sin(an) * (q[0] + e), y, cos(an) * (q[1] + e + (1 - k) * .8) + q[2]]; }, 8, 20, { mat, g, pinta });
  // elástico em volta da cabeça
  const r = c.raioCab(0), e = 1.5; c.torno(h, [[-1.8, r[0] + e - .6, r[1] + e - .6, 2.2], [-1.4, r[0] + e, r[1] + e, 2.2], [1.6, r[0] + e, r[1] + e, 2.2], [2, r[0] + e - .6, r[1] + e - .6, 2.2]], { mat: E, g: 'elastico', lados: 28, pinta: (u, v) => abs(v - .5) < .16 ? M : undefined });
  casca(-8.8, 7.4, 2.9, 2.4, M, 'mascara', (u, v) => v < .1 || v > .9 || abs(u) > .47 ? E : undefined);
  const sp = c.pisca ? FECHO : OLHAO, mt = { W: cha(c, CREME), I: cha(c, '#2f9ea0'), P: cha(c, '#1d1238'), L: cha(c, '#24103f') }; for (const s of [-1, 1]) c.decalque({ osso: h, pos: [s * 8, -.2, 19], n: norma([s * .3, 0, 1]), sprite: s < 0 || c.pisca ? sp : sp.map(l => l[0] === 'L' || l[1] === 'L' ? [...l].reverse().join('') : l), mats: mt, em: ['mascara'], reto: 1, folga: 14, min: .3 });
};

// ---------- Setembro. Coroa de Mato: trança de folha, flores e uma alta demais. À noite elas fecham
const raioCoroa = c => { const r = c.raioCab(8), X = max(0, (c.topo || 20) - 24) * .3; return [r[0] + 2.6 + X, r[1] + 2.6 + X * .7]; };
const coroa = c => {
  const h = filho(c.cabeca, [0, 9.4, 0], rot(-.16, 0, .05)), G = c.mat('#4fa86a', 'psfe'), G2 = c.mat('#2f7f58', 'psfe'), G3 = c.mat('#8fce74', 'psfe'), [rx, rz] = raioCoroa(c), em = a => [sin(a) * rx, 0, cos(a) * rz - .4], noite = ceuDe(agora()) === 'noite';
  for (const f of [0, PI]) { const p = []; for (let i = 0; i <= 48; i++) { const a = i / 48 * TAU, q = em(a), w = a * 9 + f; p.push([q[0] * (1 + cos(w) * .05), sin(w) * 1.6, q[2] * (1 + cos(w) * .05)]); } c.tubo(h, p, fio(1.7, 72), { mat: f ? G : G2, g: 'tranca' + (f ? 1 : 0), lados: 7, ref: [0, 1, 0] }); }
  for (let i = 0; i < 16; i++) { const a = i / 16 * TAU + .1, q = em(a), s = i & 1 ? 1 : -.7, d = [sin(a + .5), cos(a + .5)]; c.mecha(h, [q, [q[0] + d[0] * 3.4, s * 3, q[2] + d[1] * 3.4], [q[0] + d[0] * 6, s * 5.6, q[2] + d[1] * 5.6]], 2.5, .4, { mat: i % 3 ? G : G3, g: 'folha' + i, gota: [[0, .3], [.4, 1], [.8, .6], [1, .05]], ref: [0, 1, 0] }); }
  const flor = (p, n, r, cor, g) => { const M = c.mat(cor, 'psfe'), z = norma(n), x = norma([z[2], 0, -z[0]]), P = (a, k, e) => soma(p, [x[0] * cos(a) * k + z[0] * e, sin(a) * k + z[1] * e, x[2] * cos(a) * k + z[2] * e]); if (noite) { c.bola(h, soma(p, [0, r * .5, 0]), [r * .8, r * 1.4, r * .8], { mat: M, g }); return; } for (let i = 0; i < 5; i++) { const q = i / 5 * TAU + PI / 2; c.bola(h, P(q, r * .86, 0), [r * .7, r * .7, r * .5], { mat: M, g: g + 'p' + (i & 1), forte: 1.2 }); } c.bola(h, P(0, 0, r * .5), [r * .56, r * .56, r * .5], { mat: c.mat(SOL), g: g + 'm' }); };
  [[-.55, 3.2, '#ffb5d8'], [.12, 3.8, CREME], [1.5, 3.1, '#ffb5d8'], [2.7, 3.4, CREME], [3.9, 3.2, '#ffb5d8'], [-1.35, 2.8, CREME]].forEach(([a, r, cor], i) => { const q = em(a); flor([q[0] * 1.1, .8, q[2] * 1.12], [sin(a), .1, cos(a)], r, cor, 'flor' + i); });
  // a alta demais, que balança
  const a = .72, q = em(a), w = c.bal[0] * .8 + onda(c) * .7, topo = [q[0] * .98 + 4 + w, 21, q[2] * .6 + c.bal[2] * .4]; c.tubo(h, [q, [q[0] + 1.4, 9, q[2] * .8], topo], fio(.95, 10), { mat: G, g: 'caule', lados: 6 }); c.mecha(h, [[q[0] + 1.4, 9, q[2] * .8], [q[0] + 5, 12, q[2] * .8], [q[0] + 8, 11.4, q[2] * .8]], 2, .4, { mat: G3, g: 'folhaalta', gota: [[0, .3], [.4, 1], [1, .05]] }); flor(topo, [.2, .1, 1], 4.4, '#ff9cc8', 'alta');
};
// joaninha: uma volta a cada 12 s, some quando passa por trás
const joaninha = (T, x, y, t, b, op) => { const c = ossos(b, op), n = b.eq?.cabelo?.cabelo ?? b.v.cabelo; c.topo = [19, 19, 27, 30, 32, 41, 24, 24, 24, 24, 24, 30, 30, 35, 22, 25, 36, 35][n]; const [rx, rz] = raioCoroa(c), h = filho(c.cabeca, [0, 9.4, 0], rot(-.16, 0, .05)), a = t * TAU / 12, p = c.tela(vai(h, [sin(a) * rx * 1.1, 3.4, cos(a) * rz * 1.12])), o = c.tela(vai(h, [0, 3.4, 0])); if (p[2] < o[2] + 3) return; T.mapa(round(x + p[0]) - 2, round(y + p[1]) - 2, ['.kk.', 'rrkr', 'rkrr', '.rr.'], { k: '#2c1450', r: '#f0483e' }, cos(a + (op.giro || 0)) < 0); };

// ---------- Outubro. Pijama de Bicho: pelúcia, barriga creme, pata no pé e o rabo dela
const pijama = c => {
  const O = c.mat(PESSEGO, 'psfe'), E = c.mat('#e8865c', 'psfe'), W = c.mat(CREME, 'psfe'), md = c.med, q = c.quadril;
  m.calca({ cor: PESSEGO, tipo: 'psfe', larga: 4, sino: 0, cos: 6.4, dobras: [[-.2, .5, .1, .46, .05], [.1, .3, -.16, .26, .05], [-.1, .74, .14, .7, .03]], pinta: (u, v, k) => { void k; return (u / .13) ** 2 + ((v - .47) / .12) ** 2 < 1 ? W : undefined; } })(c);
  const w = c.em(4), wq = c.em(-2); c.torno(q, [[-6, wq[0] + 1.4, wq[1] + 1.2, 2.4, 0, wq[2]], [0, wq[0] + 1.8, wq[1] + 1.6, 2.5, 0, wq[2]], [4, w[0] + 1, w[1] + .9, 2.5, 0, w[2]], [5.2, w[0] + .4, w[1] + .4, 2.5, 0, w[2]]], { mat: O, g: 'cos', lados: 22, pinta: (u, v, i, P) => { const l = P.local(i, q); void l; return v > .84 ? E : undefined; } });
  for (const [k] of DOIS) { const b = c.lado[k].pe, V = c.viaPerna(k); // punho fofo e a pata por cima do sapato
    c.tubo(null, [-.04, .02, .08, .14].map(v => caminho(V, v)), [[0, 6.6], [.1, md.pr * .8 + 4.4], [.5, md.pr * .8 + 5.4], [.9, md.pr * .8 + 4.6], [1, md.pr * .8 + 2.4]], { mat: E, g: 'punho' + k, lados: 16, ref: c.ref(q) });
    c.bola(b, [0, 8.4, 6.6], [9, 6.6, 10.6], { mat: W, g: 'pata' + k, pinta: (u, v, i, P) => { const l = P.local(i, b); return l[2] > 12.4 && l[1] > 6 && l[1] < 13 && (abs(l[0] - 2.8) < .55 || abs(l[0] + 2.8) < .55) ? c.mat('#d9a48a') : undefined; } }); }
  // rabo de raposa: grande, com a ponta creme
  const z = -c.em(-1)[1] - 2 - (c.folgaRoupa || 0) * .4, w1 = onda(c) * 2.4, B = c.bal, se = senta(c), P = se ? [[0, 0, z], [8, -5, z - 6], [20 + w1, -3, z - 4], [27 + w1, 7, z]] : [[0, 1, z], [7 + B[0] * .4, -6, z - 10], [21 + w1 + B[0], -6, z - 12], [31 + w1 * 1.6 + B[0] * 1.4, 7, z - 6], [29 + w1 * 2 + B[0] * 1.6, 23, z - 4]];
  c.tubo(q, P, [[0, 2], [.12, 4], [.3, 7.2], [.5, 9], [.66, 9], [.78, 7.6], [.9, 4.4], [1, .1]], { mat: O, g: 'rabo', lados: 12, pinta: (u, v) => v > .7 + (floor(u * 9 + 20) & 1) * .05 ? W : undefined });
};

// ---------- Novembro. Guarda-Chuva Emprestado: apoiado no ombro, e por dentro são sempre seis da tarde
const guarda = c => {
  const pg = c.pega('D'), R = c.tronco.R, a = pg.p, alvo = vai(c.cabeca, [5, 6, -25]), d = norma(menos(alvo, a)), L = hypot(...menos(alvo, a)), y = norma(d), x0 = gira(R, [1, 0, 0]), b = { R: base(y, x0), p: a }, K = { R: base(norma(soma(gira(c.raiz.R, [.12, 0, -.88]), [0, .56, 0])), x0), p: alvo }, r = 37, A = c.mat(AGUA, 'psce'), A2 = c.mat('#14747f', 'psce'), M = c.mat('#e4d9f2', 'metal'), W = c.mat(PAU, 'psbo'), Cr = cha(c, CREME), gomo = 8;
  c.torno(b, [[-7, .1, .1], [-6.9, 1.7, 1.7], [4.6, 1.6, 1.6], [4.8, .9, .9], [L + 5, .8, .8], [L + 7, .1, .1]], { mat: M, g: 'haste', lados: 8, pinta: (u, v, i, P) => P.local(i, b)[1] < 4.8 ? W : undefined });
  // gomos: a borda desce entre as varetas; a terceira vareta está torta para fora
  const f = (e, s) => (u, v) => { const an = u * TAU * s, q = (u * s + .5) * gomo, k = abs(((q % 1) + 1) % 1 - .5) * 2, tor = max(0, 1 - abs(((q - 5.4 + 12) % 8) - 4) * 1.3), rr = r * v * (.93 + .07 * k ** 2) * (1 + tor * v * .1); return [sin(an) * rr, 4 - v * v * 13 * (1 - tor * v * v * 1.3) - e, cos(an) * rr]; };
  const T1 = palavra('DEVOLVER'); c.pano(K, f(0, -1), 9, 48, { mat: A, g: 'guarda', ambos: 0, pinta: (u, v, i, P) => { const q = ((u + .5) * gomo % 1 + 1) % 1; if (v > .95) return A2; const l = P.local(i, K); if (l[2] < -8 && l[2] > -34) { const w = T1[floor((-l[2] - 20) / 1.5 + 2.5)]?.[floor(-l[0] / 1.35 + 15.5)]; if (w === '#') return Cr; } return q < .04 || q > .96 ? A2 : undefined; } });
  // forro: faixas duras das seis, sol, nuvem e as varetas
  const cor = SEIS.slice(1).map(k => c.mat(k, 'chapado')), sol = cha(c, '#fff0b0'), nu = cha(c, '#ffd9c0'), V = c.mat('#c9b8e0', 'metal'); c.pano(K, f(1.2, 1), 9, 48, { mat: cor[3], g: 'guarda', ambos: 0, pinta: (u, v, i, P) => { const q = ((u + .5) * gomo % 1 + 1) % 1; if (q < .025 || q > .975) return V; const l = P.local(i, K), X = l[0], Y = l[2]; if (v > .965) return A2; if ((X + 21) ** 2 + (Y - 5) ** 2 < 34) return sol; const n = (cx, cy, s) => Y > cy && ((X - cx) ** 2 + (Y - cy) ** 2 < 20 * s || (X - cx - 5) ** 2 + (Y - cy) ** 2 < 9 * s || (X - cx + 5) ** 2 + (Y - cy) ** 2 < 11 * s); if (n(22, 13, 1) || n(-16, 20, .8)) return nu; return cor[max(0, min(7, floor((31 - Y) / 6.4)))]; } });
  // etiqueta pendurada no cabo
  const e = vai(b, [0, -5, 0]), g = { R, p: soma(e, gira(R, [3.6 + c.bal[0] * .5, -9, 1.6])) }; c.tubo(null, [e, vai(g, [0, 4.4, 0])], fio(.5, 3), { mat: c.mat(CREME), g: 'barbante', lados: 4 }); c.placa(g, [[-3.6, -5], [3.6, -5], [3.6, 3], [1.8, 5], [-1.8, 5], [-3.6, 3]], 1, { mat: c.mat(CREME), g: 'etiqueta', pinta: (u, v, i, P) => { const l = P.local(i, g); return abs(l[1] - 3) < .7 && abs(l[0]) < .7 ? c.mat(CORAL) : abs(l[0]) < 2.4 && (abs(l[1]) < .5 || abs(l[1] + 2.2) < .5) ? c.mat(CORAL) : undefined; } });
};

// ---------- Dezembro. Jaqueta das Seis: nove faixas, prédios na barra, forro creme na manga dobrada
const PREDIO = [5, 5, 5, 5, 9, 9, 9, 9, 9, 4, 4, 11, 11, 11, 11, 7, 7, 7, 7, 3, 3, 8, 8, 8, 8, 8, 5];
const jaqueta = c => {
  const md = c.med, t = c.tronco, F = SEIS.map(k => c.mat(k, 'psce')), N = c.mat('#2c1a52', 'psce'), W = c.mat('#fff0dc', 'psfe'), LZ = cha(c, SOL), LZ2 = cha(c, '#7a5a9a'), sol = cha(c, '#fff0b4'), y0 = -10, h = agora(), acesa = h >= 17 || h < 6, k = min(1, max(0, (h - 9) / 9)), sy = lerp(19, 3, k), zf = 12 + md.bar;
  const faixa = y => F[max(0, min(8, floor((25 - y) / 3.55)))], cidade = (X, y, u) => { const i = floor(X + 270), H = PREDIO[i % 27]; if (y - y0 - 3 > H) return; const a = i % 27, b = floor(y - y0); return b > 3 && b < H + 2 && b % 2 && a % 2 && (a * 7 + b * 5) % 3 ? acesa ? LZ : LZ2 : N; };
  m.blusa({ cor: SEIS[4], tipo: 'psce', folga: 3.4, caimento: 1, compr: y0, rodada: .6, manga: 0, gola: 0, dobras: [[-.2, .3, -.1, .6, .02], [.2, .3, .12, .6, .02]], pinta: (u, v, q, i, P, y) => { const l = P.local(i, t), X = abs(u) > .25 ? 60 - l[0] : l[0]; if (y < y0 + 2.6) return N; const z = cidade(X * .98, y, u); if (z !== undefined) return z; if (abs(u) > .25 && l[0] ** 2 + (y - sy) ** 2 < 42) return sol; if (abs(u) < .011) return W; return faixa(y); } })(c);
  // mangas: as faixas continuam na mesma altura do corpo quando o braço está solto
  mangas(c, { cor: SEIS[3], tipo: 'psce', mm: F[3], manga: .8, folga: 2.8, mangaFolga: 3, ombreira: .8, boca: .6, pintaManga: (u, v) => F[max(0, min(8, floor((1.02 - v) * 10.4)))] });
  for (const [s] of DOIS) { const V = c.viaBraco(s), r = md.br * 1.06 + 3.9; c.tubo(null, [.17, .23, .29, .35].map(q => caminho(V, q)), [[0, r - 2.4], [.03, r], [.14, r + .7], [.86, r + 1], [.97, r + .3], [1, r - 1.6]], { mat: W, g: 'dobra' + s, lados: 16, ref: c.ref(), pinta: (u, v) => v > .12 && v < .24 ? c.mat(SOL, 'psce') : undefined }); }
  // capuz caído, forrado; gola alta aberta e dois cordões
  m.colar(c, { mat: F[0], r: 5.6, rz: 5.2, frente: 21.4, tras: 27, gros: 3.4, alto: 3.4, avanca: 3.2, g: 'gola', forma: q => [.6 + .5 * q, .8 + .4 * q], pinta: (u, v) => u > .1 && u < .4 ? W : undefined }); c.mecha(t, [[0, 27, -7], [0, 22, -15], [0, 12, -13.4]], 11, .5, { mat: F[0], g: 'gola', ref: [1, 0, 0], pinta: (u, v) => abs(u) < .012 ? F[1] : undefined });
  for (const s of [-1, 1]) { c.tubo(t, [[s * 4.6, 20, zf - .6], [s * 5 + c.bal[0] * .3, 14, zf + 2.2], [s * 5 + c.bal[0] * .6, s < 0 ? 8 : 10, zf + 2.4]], fio(.8, 6), { mat: W, g: 'cordao' + s, lados: 6 }); c.bola(t, [s * 5 + c.bal[0] * .6, s < 0 ? 7.4 : 9.4, zf + 2.4], [1.3, 1.8, 1.3], { mat: c.mat(SOL, 'ouro'), g: 'ponta' + s }); c.tubo(t, [[s * (md.pe * .6 + 1), 6.4, c.em(6)[1] + c.em(6)[2] + 4.2], [s * (md.pe * .86 + 2), 1.4, c.em(2)[1] + c.em(2)[2] + 2.6]], [[0, .1], [.02, 1], [.98, 1], [1, .1]], { mat: W, g: 'bolso' + s, lados: 6 }); }
  c.bola(t, [0, 15.6, c.em(15)[1] + 4], [1.6, 2, 1.2], { mat: c.mat(SOL, 'ouro'), g: 'ziper' }); c.folgaRoupa = 3.6;
};

export default {
  'ps-01-toalha': { slot: 'costas', solto: 1, monta: toalha, atras: areia, mini: { y: 50, esc: .82, giro: PI - .4 } },
  'ps-02-confete': { slot: 'cabelo', monta: confete, frente: solta1, mini: { y: 98, esc: .98, giro: .5 } },
  'ps-03-galocha': { slot: 'pes', monta: galocha, mini: { y: 13, esc: 1.2, giro: .7 } },
  'ps-04-cachecol': { slot: 'pescoco', monta: cachecol, mini: { x: 2, y: 48, esc: .9, giro: .2 } },
  'ps-05-cobertor': { slot: 'torso', touca: 2.6, monta: cobertor, mini: { y: 80, esc: .62, giro: .3 } },
  'ps-06-lampiao': { slot: 'mao', pega: 1, monta: lampiao, mini: { x: 30, y: 58, esc: 1.05, giro: .1 } },
  'ps-07-pipa': { slot: 'costas', monta: pipa, mini: { y: 46, esc: .66, giro: PI - .3 } },
  'ps-08-oculos': { slot: 'olhos', monta: dormir, mini: { y: 96, esc: 1.3, giro: .15 } },
  'ps-09-coroa': { slot: 'cabeca', monta: coroa, frente: joaninha, mini: { y: 108, esc: .98 } },
  'ps-10-pijama': { slot: 'pernas', monta: pijama, mini: { x: 5, y: 28, esc: .9, giro: .45 } },
  'ps-11-guarda': { slot: 'mao', pega: 1, monta: guarda, mini: { x: 4, y: 82, esc: .62, giro: .15 } },
  'ps-12-jaqueta': { slot: 'torso', monta: jaqueta, mini: { y: 60, esc: .98 } },
};
