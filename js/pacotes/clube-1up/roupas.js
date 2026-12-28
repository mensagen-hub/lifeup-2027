// Clube 1UP: figurino da locadora dos fundos. Moldes em docs/BONECO.md.
import * as m from '../../boneco/moldes.js';
import { filho, rot, norma, lerp } from '../../boneco/motor.js';
import { correia } from '../../boneco/itens-base.js';
import { PELES } from '../../boneco/rosto.js';
import { C, fita, gira } from './fita.js';
const { sin, cos, abs, min, max, PI, floor } = Math, canal = (u, n) => abs(((u * n + 99) % 1) - .5) < .22;

// ---------- jaqueta de sócio: cotelê, pelo na gola, chenile nas costas
// letras gordas de chenile: 5 de largura, 7 de altura, traço de 2
const G = { R: ['ccc.', 'c.cc', 'c.cc', 'ccc.', 'cc..', 'c.c.', 'c.cc'], E: ['cccc', 'cc..', 'cc..', 'ccc.', 'cc..', 'cc..', 'cccc'], B: ['ccc.', 'cc.c', 'cc.c', 'ccc.', 'cc.c', 'cc.c', 'ccc.'], O: ['.cc.', 'cc.c', 'cc.c', 'cc.c', 'cc.c', 'cc.c', '.cc.'], I: ['cc', 'cc', 'cc', 'cc', 'cc', 'cc', 'cc'], N: ['c..c', 'cc.c', 'cccc', 'cccc', 'c.cc', 'c..c', 'c..c'], ',': ['..', '..', '..', '..', '..', 'cc', '.c'] };
const chenile = (s, a = 'c') => { const w = [...s].reduce((n, l) => n + G[l][0].length + 1, 1), g = Array.from({ length: 9 }, () => Array(w).fill('.')); let x = 1; for (const l of s) { G[l].forEach((r, j) => [...r].forEach((q, i) => { if (q === 'c') g[j + 1][x + i] = a; })); x += G[l][0].length + 1; } for (let j = 0; j < 9; j++) for (let i = 0; i < w; i++) if (g[j][i] === '.' && [[0, 1], [0, -1], [1, 0], [-1, 0], [1, 1]].some(([p, q]) => g[j + q]?.[i + p] === a)) g[j][i] = 'k'; return g.map(r => r.join('')); };
const CARTAO = ['kkkkkkkkkkk', 'kyyyyyyyyyk', 'khhhywwwwyk', 'khppywyyyyk', 'kpppywwwyyk', 'kaaaywwwwyk', 'kyyyyyyyyyk', 'kkkkkkkkkkk'];
export const pelo = (c, o = {}) => { // gola grande de carneirinho, com a beira fofa
  const e = c.med, A = c.mat(C.creme), so = c.mat('#e2c9b4', 'normal', { teto: 4 }), t = c.tronco, z = c.em(18)[1] + 3.2, cacho = (u, v) => { const x = (u * 9 + 30) % 1, y = (v * (o.n || 15) + (floor(u * 9 + 30) & 1) * .5) % 1; return x > .55 && y > .5 && y < .86 || y > .74 && x > .2 && x < .6 ? so : undefined; };
  for (const s of [-1, 1]) { c.tubo(t, [[0, 26.8, -e.pes - 3], [s * (e.pes + 4.4), 26, -1.6], [s * (e.pes + 3.6), 22.6, z * .62], [s * 7, 18, z + .6], [s * 8, 14.6, z + .4]], [[0, 3.2, 2.4], [.18, 3.5, 2.6], [.34, 3.9, 2.5], [.48, 4.2, 2.3], [.6, 5, 2.2], [.72, 5.3, 2.1], [.84, 4.6, 1.9], [.94, 2.8, 1.5], [1, .4, .4]], { mat: A, g: 'gola', lados: 12, ref: [s, -.5, .2], forte: 1.4, pinta: cacho }); }
};
const jaqueta = c => {
  const e = c.med, t = c.tronco, mar = C.mar, es = c.mat(mar, 'normal', { teto: 2 }), li = c.mat('#5fd0c8', 'normal', { teto: 4 }), fo = c.mat(C.coral, 'normal', { teto: 3 });
  m.blusa({ cor: mar, folga: 3.4, caimento: .7, compr: -2, manga: 1, mangaFolga: 2.2, gola: 0, aberta: C.sol, larg: .05, lisa: 1,
    pinta: (u, v, k, i, P, y) => { const a = abs(u); if (a < .076) return fo; if (a < .088) return es; if (v < .13) return v > .105 ? es : undefined; if (abs(y - 13.2) < .55 && a < .25) return es; if (abs(a - lerp(.15, .2, v)) < .007 && y < 15) return li; return canal(u, 38) ? es : undefined; },
    pintaManga: (u, v) => v < .13 ? (v > .11 ? es : fo) : canal(u, 13) ? es : undefined })(c);
  pelo(c);
  for (const s of [-1, 1]) { // aba do bolso com botão grande
    const f = c.decalque.bind(c), x = s * e.pe * .84; if (s > 0) f({ osso: t, pos: [x, 9.4, 10], n: norma([s * .4, 0, 1]), sprite: ['kkkkkkkkk', 'kmmmmmmmk', 'kmmmymmmk', '.kmmmmmk.', '..kkkkk..'], mats: { k: es, m: c.mat('#2aa5a6', 'normal', { teto: 4 }), y: c.mat(C.sol, 'chapado') }, em: ['tronco'], so: 'roupa', folga: 14 });
  }
  // carteirinha com a foto de quem veste
  c.decalque({ osso: t, pos: [-e.pe * .84, 8.6, 10], n: norma([-.5, 0, 1]), sprite: CARTAO, mats: { k: c.mat(C.tinta, 'chapado'), y: c.mat(C.sol, 'chapado'), w: c.mat('#ffffff', 'chapado'), p: c.mat(c.mPele !== undefined ? PELE(c) : '#d99a6c', 'chapado'), h: c.mCab ?? c.mat(C.tinta), a: c.mat(C.mar, 'chapado') }, em: ['tronco'], so: 'roupa', folga: 14 });
  for (let i = 0; i < 4; i++) c.decalque({ osso: t, pos: [e.pe * .3, 16.6 - i * 5.4, 11], sprite: ['.y.', 'yYy', '.y.'], mats: { y: c.mat(C.sol, 'chapado'), Y: c.mat('#fff6d8', 'chapado') }, em: ['tronco'], so: 'roupa', folga: 12 });
  const k = { k: C.tinta, c: '#fff6e6', y: C.sol, a: C.coral, w: '#ffffff' }, op = { costas: 1, tipo: 'chapado' };
  m.estampa(c, chenile('REBO'), k, { ...op, y: 15.8 }); m.estampa(c, chenile('BINE'), { ...k, c: C.sol }, { ...op, y: 7.6 }); m.estampa(c, ['...a..a............', '..aa.aa.aaaaaaaaaaa', '...a..a............'], { a: C.coral }, { ...op, y: 1.4 });
};
const PELE = c => PELES[c.v.pele] || '#d99a6c';

// ---------- tênis de carpete: camurça fofa, sola com janelinha de fita, cadarço gordo
const tenis = c => {
  const K = c.mat(C.tinta, 'chapado'), W = c.mat('#fff6e6', 'chapado'), es = c.mat(C.carpete, 'normal', { teto: 2 }), cl = c.mat('#b98ad6', 'normal', { teto: 4 });
  m.tenis({ cor: C.carpete, sola: C.sol, detalhe: C.creme, cadarco: C.creme, lingua: C.coral, plat: 2.4, marca: 0, liso: 1, pinta: (u, v) => abs(((u * 9 + v * 6 + 60) % 1) - .5) < .09 ? es : abs(((u * 5 - v * 8 + 60) % 1) - .5) < .05 ? cl : undefined })(c);
  for (const k of ['E', 'D']) { const b = c.lado[k].pe; for (const q of [-1, 1]) c.decalque({ osso: b, pos: [q * 6, 3.2, 1], n: [q, 0, .1], tan: [0, 0, -q], sprite: ['KKKKKKKKKKK', 'KWWKKKKKWWK', 'KWWKKKKKWWK', 'KKKKKKKKKKK'], mats: { K, W }, em: ['tenis' + k + 's'], folga: 6 }); }
};
// ---------- viseira do balcão: acrílico amarelo que pinta a testa de sol
const viseira = c => {
  const h = c.cabeca, y = c.topo > 20 ? 6 : 8, a = c.raioCab(y), v = 1.8 + min(5.4, max(0, c.topo - 19.6) * .42), T = c.mat(C.mar), es = c.mat(C.creme, 'normal', { teto: 4 }), A = c.mat(C.sol, 'chapado'), B = c.mat('#fff0b0', 'chapado');
  c.torno(h, [[y - 3.4, a[0] + v - .5, a[1] + v - .5, 2.3], [y - 2.8, a[0] + v, a[1] + v, 2.3], [y + 2.8, a[0] + v - .4, a[1] + v - .4, 2.3], [y + 3.4, a[0] + v - 1.4, a[1] + v - 1.4, 2.3]], { mat: T, g: 'faixa', lados: 24, giro: [-.1, 0, 0], pinta: (u, w) => abs(w - .5) < .07 ? es : undefined });
  const aba = (u, w, k = 0) => { const g = u * 2.7, r = w * 15, f = cos(g * .82); return [sin(g) * (a[0] + v + r * .32), y - .8 - w * 5.4 * f + k, cos(g) * (a[1] + v) + max(0, f) * r]; };
  c.pano(h, (u, w) => aba(u, w), 6, 18, { mat: A, g: 'aba', vidro: .04, brilho: 0, pinta: (u, w) => w > .9 || abs(u) > .485 ? B : abs(u + .24 - w * .12) < .02 && w > .2 ? B : undefined });
  c.tubo(h, [...Array(13)].map((_, i) => aba(i / 12 - .5, 1)), [...Array(13)].map((_, i) => [i / 12, .75]), { mat: c.mat('#ffb52e', 'normal'), g: 'aba2', lados: 5 });
  c.decalque({ osso: h, pos: [0, y + 1.6, a[1] + v], sprite: ['..kkkkk..', '.kkkykkk.', 'kkkyyykkk', 'kkyyyyykk', 'kkkkykkkk', '.kkkykkk.'], mats: { k: c.mat(C.tinta, 'chapado'), y: A }, em: ['faixa'], reto: 1, folga: 8 });
};
// ---------- pochete 24 horas: cada dia da semana tem uma coisa saindo do zíper
const DIA = [ // domingo a sábado
  { d: ['..rrr....', '.rwrrr...', 'rrrrrrr..', '.wwwww...', '.wkwkw...'], n: 'cogumelo' }, { d: ['..w.w....', '.w.w.....', 'cccccc...', 'cwwwwcc..', 'ccccccc..'], n: 'café' }, { d: ['.gg..gg..', 'ggggggg..', '.ggggg...', '..gyg....', '...g.....'], n: 'planta' },
  { d: ['yyyyyyy..', 'ykykyky..', 'yyyyyyy..', 'ywwwwwy..', 'yyyyyyy..'], n: 'bloco' }, { d: ['..aaa....', '.aaaaa...', '.akaka...', '.aaaaa...', 'a.a.a.a..'], n: 'polvo' }, { d: ['w.y.w.y..', 'wywywyw..', 'rwrwrwr..', 'rwrwrwr..', 'rwrwrwr..'], n: 'pipoca' }, { d: ['.kkkkk...', 'kwkkkwk..', 'kkkkkkk..', '.........', '.........'], n: 'óculos' }];
const pochete = c => {
  const e = c.med, f = c.folgaRoupa || 0, P = c.mat(C.coral), Z = c.mat(C.sol, 'chapado'), es = c.mat(C.coral, 'normal', { teto: 2 }), t = c.tronco, cor = c.mat(C.mar), cc = c.mat(C.creme, 'normal', { teto: 4 }); correia(c, cor, 1.9, (u, v) => abs(u - .25) < .06 || abs(u + .25) < .06 ? cc : undefined);
  const Q = c.em(12), qz = -Q[1] - 2.4 - f; c.tubo(t, [[.62 * e.om, 24.8, -2], [.4 * e.om, 21, qz], [-.3 * e.om, 11, qz - .6], [-.8 * e.om, 5, qz + 1], [-c.em(3)[0] - 2.6, 2.4, -3], [-c.em(3)[0] - 2, 2.4, 2]], [0, .25, .5, .75, 1].map(v => [v, 1.9, .9]), { mat: cor, g: 'correia', lados: 6, ref: [0, 1, 0], pinta: (u, v) => abs(u - .25) < .06 || abs(u + .25) < .06 ? cc : undefined });
  const E = c.em(9), b = filho(t, [-1, 5, E[1] + E[2] + 4.4 + f], rot(-.06, 0, .46));
  c.torno(b, [[-5.4, .1, .1, 3], [-5.2, 9, 2.6, 3], [-2, 10.4, 4, 3], [2.6, 10, 3.8, 3], [4.8, 8.4, 2.6, 3], [5, .1, .1, 3]], { mat: P, g: 'pochete', lados: 24, pinta: (u, v) => abs(v - .7) < .05 ? Z : v < .16 ? es : undefined });
  c.torno(b, [[-4.2, .1, .1, 3], [-4, 6.4, 2, 3], [.6, 6.6, 2, 3], [1, .1, .1, 3]], { mat: c.mat('#ffb3a8'), g: 'pochete2', lados: 18, pos: [0, 0, 3.4] });
  c.bola(b, [7.6, 1.6, 4], [1.5, 1.5, 1], { mat: c.mat(C.sol, 'ouro'), g: 'puxador' }); c.tubo(b, [[7.6, 1.6, 4.6], [8 + c.bal[0] * .3, -2.4, 5]], [[0, .9], [1, 1.1]], { mat: c.mat(C.sol, 'ouro'), g: 'puxador', lados: 6 });
  const D = DIA[new Date().getDay()], q = filho(b, [-1, 7.6, .2]), M = { r: '#ff5b52', w: '#ffffff', k: C.tinta, c: '#fff3e2', g: '#3fae84', y: C.sol, a: '#8a5fd0' }; c.torno(q, [[-3.6, .1, .1, 5], [-3.5, 4.4, 1.2, 5], [2.4, 4.4, 1.2, 5], [2.5, .1, .1, 5]], { mat: c.mat('#fff3e2'), g: 'achado', lados: 14, vidro: 0 }); c.decalque({ osso: q, pos: [.6, -.4, 1.4], sprite: D.d, mats: Object.fromEntries(Object.entries(M).map(([k, v]) => [k, c.mat(v, 'chapado')])), em: ['achado'], reto: 1, folga: 6 });
};
// ---------- fita sem nome: roda entre os dedos e para de frente para a pessoa ler
const fitaNaMao = c => { if (c.anim === 'cl-pose') return; // a pose já traz duas
  const b = c.pega('D'), k = ((c.t || c.quadro / 8) % 5) / 5, g = k > .78 ? (1 - (1 - (k - .78) / .22) ** 2) * 2 * PI : 0; fita(c, gira(filho({ R: c.raiz.R, p: b.p }, [2, 4, 3.4]), g - (c.giro || 0) * .8, .1), { reto: k <= .78 }); };

export default {
  'cl-jaqueta': { slot: 'torso', monta: jaqueta, mini: { x: 0, y: 62, esc: 1.05 } },
  'cl-tenis': { slot: 'pes', monta: tenis },
  'cl-bone': { slot: 'cabeca', monta: viseira },
  'cl-pochete': { slot: 'costas', monta: pochete, solto: 1, mini: { x: 0, y: 58, esc: 1.05, giro: .2 } },
  'cl-fita': { slot: 'mao', pega: 1, vivo: 1, monta: fitaNaMao, mini: { x: 16, y: 52, esc: 1.1, giro: .2 } },
};
