// Gym Beast: figurino da academia da rua. Moldes em docs/BONECO.md. Sem número de peso, sem corpo ideal: a piada é o cachorro.
import * as m from '../../boneco/moldes.js';
import { filho, rot, norma, lerp } from '../../boneco/motor.js';
import { correia } from '../../boneco/itens-base.js';
const { sin, cos, abs, min, max, PI, floor } = Math;
export const C = { sol: '#ffc23d', tinta: '#3b1746', agua: '#7fd6d0', tijolo: '#e8503a', creme: '#ffebdd', borracha: '#5c4a72', ferro: '#8c86a8', felpa: '#ff8c6b', lona: '#3f7f96', pelo: '#f2e2cc', mancha: '#c98a62' };
const DOIS = [['E', -1], ['D', 1]];

// ---------- regata do Supino: cava funda, costas em nadador, cara dele mastigando uma anilha
const CARA = [
'..kkk........kkk..', '.kmmmkkkkkkkkpppk.', 'kmmmmmmppppppppppk', 'kmmmmmmppppppppppk', 'kkkmmmmppppppppkkk', '..kmkkmmppppkkpk..', '..kmkkmmppppkkpk..', '..kmmmmwwwwwpppk..', '..kpwwwkkkkwwwpk..', '..kwwwwwkkwwwwwk..', '.kkwwkwwkkwwkwwkk.', 'krrkwwkkkkkkwwkrrk', 'krrrkkkkkkkkkkrrrk', 'krrraaaaaaaaaarrrk', 'krrrkkkkkkkkkkrrrk', 'krrk..kttttk..krrk', '.kk....kttk....kk.', '........kk........'];
const regata = c => {
  const V = c.mat(C.tinta, 'normal', { teto: 3 }), P = c.mPele;
  m.blusa({ cor: C.sol, manga: 0, gola: 'regata', golaCor: C.tinta, folga: 1.7, caimento: 1, compr: -7, pinta: (u, v, k, i, Q, y) => {
    const a = abs(u); if (v < .05) return V; // cava desce até a costela; nas costas sobra uma tira no meio
    const cava = lerp(.02, .125, max(0, min(1, (y - 9) / 11))), d = abs(a - .25), costas = a > .3 && y > 11 ? .5 - lerp(.17, .05, min(1, (y - 11) / 8)) : 0;
    if (y > 9 && d < cava || costas && a > .25 && a < costas) return d > cava - .02 && a < .25 ? V : P; if (costas && a < costas + .022 && a > .25) return V; return undefined; } })(c);
  m.estampa(c, CARA, { k: C.tinta, m: C.mancha, p: '#fff6e6', w: '#ffffff', r: '#e8503a', a: C.ferro, t: '#ff8fa4' }, { y: 7.6, tipo: 'chapado' });
  // a orelha dá a volta e termina nas costas
  c.decalque({ osso: c.tronco, pos: [-c.med.pe * .8, 6, -9], n: norma([-.45, 0, -1]), tan: [-1, 0, .4], sprite: ['.....kkk', '...kkmmk', '.kkmmmmk', 'kmmmmmk.', 'kmmmkk..', '.kkk....'], mats: { k: V, m: c.mat(C.mancha, 'normal', { teto: 4 }) }, em: ['tronco'], so: 'roupa', folga: 12 });
};
// ---------- três números maior: cada linha mais torta
const FRASE = ['.......aa............', '.....................', 'aaaa.aaaaa........aa', 'aa...aa.aa..aa...aaa', 'aaaa.aa.aa.aaaa...aa', '..aa.aa.aa..aa....aa', 'aaaa.aaaaa........aa'];
const linha = n => { const W = 21, g = Array.from({ length: 11 }, () => Array(W).fill('.')); FRASE.forEach((r, j) => [...r].forEach((q, i) => { if (q === 'a') g[j + 2 + Math.round((i - 9) * n * .055)][i] = 'a'; })); return g.map(r => r.join('')); };
const oversized = c => { c.folgaRoupa = 3.4; // quem vai por cima precisa saber
  const es = c.mat(C.agua, 'normal', { teto: 2 });
  m.blusa({ cor: C.agua, manga: .6, folga: 4.2, mangaFolga: 2.6, boca: .3, caimento: 1, compr: -15, gola: 0, pinta: (u, v) => v > .035 && v < .055 ? es : undefined, pintaManga: (u, v) => v > .07 && v < .1 ? es : undefined })(c);
  m.colar(c, { mat: c.mat('#a8ece4'), r: 3.4, rz: 2.6, frente: 22.8, tras: 25.4, gros: 1.7, alto: 1.7 });
  m.estampa(c, ['..kk...........kk..', '.kyyk.........kyyk.', 'kyyyykkkkkkkkkyyyyk', 'kyyyyaaaaaaaaayyyyk', 'kyyyykkkkkkkkkyyyyk', '.kyyk.........kyyk.', '..kk...........kk..'], { k: C.tinta, y: C.tijolo, a: C.creme }, { y: 10, tipo: 'chapado' });
  for (let i = 0; i < 4; i++) m.estampa(c, linha(i * (i & 1 ? 1 : -1)), { a: i === 3 ? C.tijolo : C.tinta }, { costas: 1, y: 15.4 - i * 7.7, tipo: 'chapado' });
};
// ---------- moletom de manga cortada, com a banana no bolso
const moletom = c => { c.folgaRoupa = 2;
  const t = c.tronco, Y = c.mat('#ffd84a'), Yk = c.mat('#8a5a2a');
  m.blusa({ cor: C.tijolo, manga: .14, mangaFolga: 1.4, boca: 0, folga: 2.6, caimento: .7, compr: -5, gola: 'capuz', forro: '#ffb08a', cordao: C.creme, barra: true, pintaManga: (u, v) => v < .5 && sin(u * 75) > .2 ? c.mat('#ffc0a0', 'normal', { teto: 4 }) : undefined })(c);
  const z = c.em(3); c.torno(filho(t, [0, 0, z[1] + z[2] + 2.2]), [[-4.6, .1, .1, 3], [-4.4, 9.6, 1.6, 3.4], [2, 8.4, 1.7, 3.2], [5.4, 5.6, 1.4, 3], [5.6, .1, .1, 3]], { mat: c.mat(C.tijolo), g: 'bolso', lados: 20, pinta: (u, v) => v > .9 ? c.mat(C.tijolo, 'normal', { teto: 1 }) : undefined });
  c.tubo(t, [[2.6, 3, z[1] + z[2] + 3], [5.4, 8, z[1] + z[2] + 3.8], [5.2, 12.6, z[1] + z[2] + 3.6]], [[0, 1.4], [.3, 2.1], [.8, 1.9], [.9, 1], [1, .8]], { mat: Y, g: 'banana', lados: 8, pinta: (u, v) => v > .9 ? Yk : abs(u - .1) < .05 ? c.mat('#e8a82e', 'chapado') : undefined });
};
// ---------- calça de agachar: três listras desiguais, uma perna arregaçada que troca de lado nos dias pares
const calca = c => {
  const L = c.mat(C.sol, 'normal', { teto: 4 }); const q = new Date().getDate() % 2 ? 'E' : 'D', e = c.med, es = c.mat('#8a74a6'), li = (u, v, k) => { const w = u * (k === 'E' ? -1 : 1); return w > .085 && w < .115 || w > .15 && w < .215 || w > .25 && w < .275 ? L : undefined; };
  for (const [k] of DOIS) m.calca({ cor: C.borracha, tipo: 'cetim', larga: 2.3, so: k, compr: k === q ? .66 : 1, punho: k !== q, cos: 5, pinta: (u, v) => li(u, v, k) })(c);
  c.torno(c.quadril, [[2.6, .1, .1, 2.5], [2.7, c.em(4)[0] + 1.4, c.em(4)[1] + 1.4, 2.5, 0, c.em(4)[2]], [5.4, c.em(5)[0] + 1.4, c.em(5)[1] + 1.4, 2.5, 0, c.em(5)[2]], [5.5, .1, .1, 2.5]], { mat: es, g: 'cos', lados: 20, pinta: u => abs(sin(u * 60)) < .3 ? c.mat('#8a74a6', 'normal', { teto: 2 }) : undefined });
  // a barra enrolada
  const r = e.pr * (.86 + .34 * .26) + 2.6; c.tubo(null, c.viaPerna(q), [[.325, .1], [.33, r + .6], [.35, r + 1.4], [.39, r + 1.5], [.41, r + .8], [.415, .1]], { mat: es, g: 'dobra', lados: 16, ref: c.ref(c.quadril), pinta: (u, v) => abs(v - .5) < .1 ? c.mat('#8a74a6', 'normal', { teto: 2 }) : undefined });
};
// ---------- pisa firme: baixo, chato, com fita larga
const tenis = c => {
  const T = c.mat(C.tijolo), H = c.mat('#ff9a80', 'normal', { teto: 4 });
  m.tenis({ cor: C.creme, sola: C.agua, detalhe: C.sol, cadarco: C.creme, lingua: C.tijolo, marca: 0, liso: 1, bico: C.creme, pinta: (u, v) => v > .4 && v < .66 && abs(u) < .4 ? (abs(u + .2) < .02 ? H : T) : (floor(u * 44) + floor(v * 16)) % 3 === 0 ? c.mat(C.creme, 'normal', { teto: 2 }) : undefined })(c);
};
// ---------- faixa de felpa: o cabelo salta por cima
const faixa = c => {
  const h = c.cabeca, y = c.topo > 20 ? 7.4 : 9, a = c.raioCab(y), v = c.topo > 20 ? 4.2 : 2.2, F = c.mat(C.felpa), D = c.mat('#ffb096', 'normal', { teto: 4 }), S = c.mat('#d9583e', 'normal', { teto: 4 });
  c.torno(h, [[y - 3.4, a[0] + v - 1, a[1] + v - 1, 2.3], [y - 2.6, a[0] + v, a[1] + v, 2.3], [y, a[0] + v + .5, a[1] + v + .5, 2.3], [y + 2.6, a[0] + v - .2, a[1] + v - .2, 2.3], [y + 3.4, a[0] + v - 1.4, a[1] + v - 1.4, 2.3]], { mat: F, g: 'faixa', lados: 26, giro: [-.1, 0, 0], pinta: (u, w) => { const X = floor(u * 90), Y = floor(w * 6); return (X * 7 + Y * 5) % 9 === 0 ? D : (X * 5 + Y * 3) % 11 === 0 ? S : undefined; } });
  c.decalque({ osso: h, pos: [0, y + 1.4, a[1] + v], sprite: ['..kkk..', '.kwwwk.', 'kwwwwwk', 'kkwwwkk', '.kwwwk.', '.kkkkk.'], mats: { k: c.mat(C.tinta, 'chapado'), w: c.mat('#fff8ee', 'chapado') }, em: ['faixa'], reto: 1, folga: 8 });
};
// ---------- fone: no pescoço no descanso, na orelha no treino. As barrinhas sobem e descem com calma
const fone = c => {
  const k = c.t || c.quadro / 8, barra = (q, n, s) => { const A = 2 + Math.round(1 + sin(k * 3 + s)), B = 2 + Math.round(1 + sin(k * 3 + s + 2)), L = Array.from({ length: 5 }, (_, j) => [A, B].map(z => 5 - j <= z ? 'w' : '.').join('.')); c.decalque({ osso: q, pos: n, n, tan: n[2] > n[0] * n[0] ? [1, 0, 0] : [.3, 0, -s], sprite: L, mats: { w: c.mat('#fff0c0', 'chapado') }, em: ['fone3'], folga: 6 }); };
  if (['malha', 'gb-pose', 'esteira'].includes(c.anim)) { m.fone({ cor: C.tijolo, escuro: C.borracha, arco: C.sol })(c); const r = c.raioCab(0)[0] + 2.6; for (const s of [-1, 1]) barra(filho(c.cabeca, [s * r, -3.4, -.6]), [s * 4.4, 0, .5], s); return; }
  // largado no pescoço, com as conchas deitadas no peito
  const t = c.tronco, e = c.med, z = c.em(18), f = z[1] + z[2] + 1.6 + (c.folgaRoupa || 0), P = [[-8.6, 17, f + 1], [-e.pes - 6, 23.6, 3], [-e.pes - 3, 26.4, -5], [0, 26.6, -e.pes - 5], [e.pes + 3, 26.4, -5], [e.pes + 6, 23.6, 3], [8.6, 17, f + 1]]; c.tubo(t, P, [[0, 1.4, 2.2], [1, 1.4, 2.2]], { mat: c.mat(C.sol), g: 'fone', lados: 8, ref: [0, 1, 0] });
  for (const s of [-1, 1]) { const q = filho(t, [s * 8.4, 15.4, f + .4], rot(.16, s * .34, 0)); c.bola(q, [0, 0, 0], [5.8, 6.4, 2.6], { mat: c.mat(C.borracha), g: 'fone2' + s }); c.bola(q, [0, 0, 1.8], [4.9, 5.5, 2.3], { mat: c.mat(C.tijolo), g: 'fone3' }); barra(q, [0, 0, 4], s); }
};
// ---------- luva de meio dedo com palma amarela
const luvas = c => {
  const A = c.mat(C.borracha, 'couro'), Y = c.mat(C.sol, 'normal', { teto: 4 }), T = c.mat(C.tijolo); for (const [k] of DOIS) { if (c.lado[k].forma === 'some') continue; const b = c.lado[k].ante, r = c.med.br * .84 + 1;
    c.torno(b, [[-4.4, .1, .1], [-4.2, r * 1.16, r * 1.16], [-1.6, r * 1.12, r * 1.12], [-.4, r * .96, r * .96], [1, r + .7, r + .7], [5.6, r + 1.1, r + 1.1], [6.4, r + .5, r + .5], [6.5, .1, .1]], { mat: A, g: 'luva' + k, lados: 12, pinta: (u, v) => v < .1 ? Y : v > .6 && v < .84 ? (abs(u) < .06 ? Y : T) : undefined }); }
};
// ---------- garrafão: dá para ver a água, que acompanha a hora do dia
const NIVEL = () => { const d = new Date(), h = d.getHours() + d.getMinutes() / 60; return max(.12, min(.94, (h - 6) / 15)); };
const garrafa = c => {
  const b = filho({ R: c.raiz.R, p: c.pega('D').p }, [3.4, -9.4, 2.4], rot(0, 0, c.bal[0] * .02)), n = NIVEL(), A = c.mat('#d8fbf4', 'chapado'), G = c.mat('#35b2c4'), T = c.mat(C.tijolo), W = c.mat('#ffffff', 'chapado'), K = c.mat(C.tinta, 'chapado');
  const H = 19, y0 = -9; c.torno(b, [[y0, .1, .1, 2.6], [y0 + .3, 5.2, 5, 2.6], [y0 + H * n * .8 + .6, 5.2, 5, 2.6], [y0 + H * n * .8 + .9, .1, .1, 2.6]], { mat: G, g: 'agua', lados: 16, pinta: (u, v) => v > .96 ? c.mat('#8ff0ee', 'chapado') : undefined });
  c.torno(b, [[y0 - .7, .1, .1, 2.6], [y0 - .4, 6, 5.8, 2.6], [y0 + 14, 6, 5.8, 2.6], [y0 + 16.6, 4.4, 4.2, 2.2], [y0 + 18, 2.8, 2.8, 2], [y0 + 18.1, .1, .1, 2]], { mat: c.mat(C.agua, 'chapado'), g: 'garrafa', vidro: .3, brilho: 0, lados: 18, pinta: (u, v) => abs(u + .13) < .02 && v > .1 && v < .7 ? W : undefined });
  c.torno(b, [[y0 + 17.4, .1, .1], [y0 + 17.5, 3.6, 3.6], [y0 + 21, 3.6, 3.6], [y0 + 21.8, 2.4, 2.4], [y0 + 21.9, .1, .1]], { mat: T, g: 'tampa', lados: 12, pinta: u => abs(sin(u * 40)) < .3 ? c.mat(C.tijolo, 'normal', { teto: 2 }) : undefined });
  c.tubo(b, [[4, y0 + 16.4, 0], [9, y0 + 15.4, 0], [9.2, y0 + 8, 0], [5.6, y0 + 6.4, 0]], [[0, 1.3], [1, 1.3]], { mat: c.mat('#49b8bc'), g: 'alca', lados: 7 });
  c.decalque({ osso: b, pos: [-.6, y0 + 8.4, 6], sprite: ['kkk....', '.......', 'kk.....', '.......', 'kkk....', '.......', 'kk.....', '.......', 'kkk....'], mats: { k: K, A }, em: ['garrafa', 'agua'], reto: 1, folga: 8 });
};
// ---------- bolsa que não fecha: cilindro atravessado nas costas
const bolsa = c => {
  const f = c.folgaRoupa || 0, L = c.mat(C.lona), Z = c.mat(C.sol, 'chapado'), D = c.mat(C.lona, 'normal', { teto: 2 }), A = c.mat(C.tijolo), z = -c.em(9)[1] - 7.6 - f, b = filho(c.tronco, [0, 8, z], rot(0, 0, PI / 2 - .34)), W = c.med.om + 9; correia(c, A, 2, (u) => abs(u) < .05 ? c.mat('#ff9a80', 'normal', { teto: 4 }) : undefined);
  // o que não coube: toalha, corda, patinha
  c.mecha(b, [[4, 9, -2], [11, 11, -5], [9 + c.bal[0] * .4, 13, -10], [-1, 14, -10]], 4.6, .6, { mat: c.mat(C.creme), g: 'toalha', pinta: (u, v) => v > .74 && v < .84 ? A : undefined });
  c.tubo(b, [[4, -8, -2], [10, -10, -2], [9, -5, -3], [4, -4, -3]], [[0, 1.3], [1, 1.3]], { mat: Z, g: 'corda', lados: 6, pinta: (u, v) => (v * 9 % 1) < .4 ? c.mat('#e8952e', 'chapado') : undefined });
  c.torno(b, [[-W - .2, .1, .1], [-W, 5.6, 5.4], [-W + 1.6, 7, 6.8], [W - 1.6, 7, 6.8], [W, 5.6, 5.4], [W + .2, .1, .1]], { mat: L, g: 'bolsa', lados: 22, pinta: (u, v) => { const q = abs(v - .5); if (q > .27 && q < .33) return A; if (q > .47) return D; const d = abs(u - .34); return d < .03 && q < .27 ? D : d < .05 && q < .28 ? Z : undefined; } });
  const p = filho(b, [7.6, 1, -5.6], rot(0, 0, -1.2)), F = c.mat(C.pelo), R = c.mat('#ff8fa4', 'chapado'); c.tubo(p, [[0, -4, 0], [0, 2.6, 0]], [[0, 2.4], [1, 2.6]], { mat: F, g: 'pata', lados: 9 }); c.bola(p, [0, 4.4, -.4], [3.4, 3.2, 3], { mat: F, g: 'pata', forte: 5 }); c.decalque({ osso: p, pos: [0, 4.6, -3.4], n: [0, .1, -1], tan: [-1, 0, 0], sprite: ['r.r.r', '.....', '.rrr.', '.rrr.'], mats: { r: R }, em: ['pata'], folga: 8 });
};
export default {
  'gb-regata': { slot: 'torso', monta: regata, mini: { x: 0, y: 58, esc: 1.1 } },
  'gb-oversized': { slot: 'torso', monta: oversized, mini: { x: 0, y: 54, esc: 1, giro: PI - .3 } },
  'gb-moletom': { slot: 'torso', monta: moletom, mini: { x: 0, y: 58, esc: 1.05 } },
  'gb-calca': { slot: 'pernas', monta: calca },
  'gb-tenis': { slot: 'pes', monta: tenis },
  'gb-faixa': { slot: 'cabeca', monta: faixa },
  'gb-fone': { slot: 'pescoco', vivo: 1, monta: fone },
  'gb-luvas': { slot: 'pulso', monta: luvas },
  'gb-garrafa': { slot: 'mao', pega: 1, monta: garrafa, mini: { x: 17, y: 42, esc: 1.2, giro: .2 } },
  'gb-bolsa': { slot: 'costas', solto: 1, monta: bolsa, mini: { x: 0, y: 58, esc: .95, giro: PI - .4 } },
};
