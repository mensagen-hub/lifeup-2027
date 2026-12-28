// Game Room: roupas de madrugada. Pano macio, plástico bege e botão grande. Em cada peça no máximo uma coisa se mexe, devagar, e nada pisca.
// op.missoes (0 a 9) enche as bolinhas da munhequeira. op.chefe (linhas de letras) troca a etiqueta do cartucho no moletom.
import * as m from '../../boneco/moldes.js';
import { vai, filho, rot, soma, menos, norma, gira, cruz, meio } from '../../boneco/motor.js';
const { sin, cos, abs, min, max, PI, floor, sqrt, hypot } = Math, DOIS = [['E', -1], ['D', 1]], TAU = PI * 2;
export const COR = { bege: '#D9CBB0', begeE: '#a8937c', ambar: '#FFB14A', menta: '#8FE3B8', rosa: '#FF8FB4', roxo: '#7B4FE0', moletom: '#6A48C8', lilas: '#A98BFF', creme: '#F2E8D5', tinta: '#2C1560', casco: '#5A4FA0', ouro: '#E8C25A', tela: '#C9D66B' };
const K = COR, fase = c => (c.t ? c.t * 1.2 : (c.quadro % 8) / 8) * TAU, um = v => ((v % 1) + 1) % 1;
// caixa de quina redonda deitada para a frente (z para fora)
export const caixa = (c, b, w, h, e, o) => c.torno(filho(b, [0, 0, 0], rot(PI / 2, 0, 0)), [[-.4, w - .4, h - .4, o.quina || 4], [e * .3, w, h, o.quina || 4], [e * .7, w, h, o.quina || 4], [e, w - .8, h - .8, o.quina || 4], [e + .05, .1, .1, 4]], { lados: 22, ...o });
// bichinho de 7 px que mora em tudo neste pacote
export const BICHO = ['.mmmmm.', 'mmmmmmm', 'mKmmmKm', 'mKmmmKm', 'mmmmmmm', 'mmmmmmm', 'm.m.m.m'], BICHINHO = ['.mmm.', 'mKmKm', 'mmmmm', 'm.m.m'];

/* ---------- Headset de Capitania ---------- */
function headset(c) {
  const h = c.cabeca, w = fase(c), bege = c.mat(K.bege), begeE = c.mat(K.begeE), rx = c.mat(K.roxo), rxE = c.mat(K.roxo, 'normal', { teto: 1 }), am = c.mat(K.ambar), amE = c.mat('#d9803a'), lar = max(0, c.topo - 24) * .42, r = c.raioCab(0)[0] + 2 + lar, al = max(24.6, c.topo + 2.4), p = [], n = 12;
  for (let i = 0; i <= n; i++) { const a = (i / n - .5) * PI; p.push([sin(a) * (r + 1.4), -2 + cos(a) * (al + 2), -.8]); }
  c.tubo(h, p, [...Array(17)].map((_, i) => [i / 16, 1.8 + sin(i / 16 * PI) * .5, 3 + sin(i / 16 * PI) * .8]), { mat: rx, g: 'arco', lados: 10, n: 3, ref: [0, 0, 1], pinta: (u, v) => v > .3 && v < .7 && abs(u) > .3 ? am : v < .12 || v > .88 ? rxE : undefined });
  for (const s of [-1, 1]) { const q = filho(h, [s * r, -3.4, -.8], rot(0, 0, -s * PI / 2));
    c.torno(q, [[-3, 6, 6.6], [-2.6, 8.4, 9], [.4, 8.8, 9.4], [1.2, 7.6, 8.2]], { mat: am, g: 'espuma' + s, lados: 20, pinta: (u, v) => v < .3 ? amE : undefined });
    c.torno(q, [[.8, 7.4, 8], [1.4, 8.8, 9.4], [4.8, 8.2, 8.8], [6.4, 6.2, 6.8], [6.6, 4.4, 4.8], [5.8, 3.8, 4.2], [5.7, .1, .1]], { mat: bege, g: 'concha' + s, lados: 22, li: 1, pinta: (u, v) => v > .93 ? c.mat(K.menta) : v > .84 ? begeE : v < .07 ? begeE : undefined });
    // orelhinha que serve de antena: a da direita vira devagar para o lado do som
    const a = .56, o = filho(h, [s * sin(a) * (r + 1), -2 + cos(a) * (al + 2.4), -.8], rot(0, s > 0 ? sin(w) * .3 : 0, -s * a * .8)); c.placa(o, [[-6, -1.6], [6, -1.6], [5.4, 3.6], [1.6, 9.8], [-1.6, 9.8], [-5.4, 3.6]], 3, { mat: bege, g: 'orelha' + s, chanfro: 1 }); c.placa(filho(o, [0, 0, 1.6]), [[-3.4, .4], [3.4, .4], [2.6, 3.4], [0, 7]], 1, { mat: c.mat(K.rosa), g: 'orelhad' + s, semLinha: 1 }); c.bola(o, [0, 10.6, 0], [1.7, 1.7, 1.7], { mat: am, g: 'orelhap' + s }); }
  // microfone comprido
  c.tubo(h, [[-r - 3, -7, 3], [-r - 1, -15, 12], [-10, -17.4, 20], [-5, -16.4, 22.4]], [0, .2, .4, .6, .8, 1].map(v => [v, 1.2]), { mat: rx, g: 'mic', lados: 7, ref: [0, 1, 0] }); c.bola(h, [-4.4, -16, 22.6], [3.3, 2.9, 2.9], { mat: am, g: 'mic2' });
}

/* ---------- Moletom de Madrugada ---------- */
const CART = ['.BBBBBBBBB.', 'BBBBBBBBBBB', 'BLLLLLLLLLB', 'BLLKLLLKLLB', 'BLLKLLLKLLB', 'BLLLLLLLLLB', 'BLLLKKKLLLB', 'BLLLLLLLLLB', 'BBBBBBBBBBB', '.BBOBOBOBB.', '.BBOBOBOBB.'];
function moletom(c, op) {
  const t = c.tronco, md = c.med, e = c.em(2), z = e[1] + e[2] + 4.2 + md.bar * .5, corE = c.mat(K.moletom, 'normal', { teto: 1 }), X = max(9.4, md.pe * .82), me = c.mat(K.menta);
  m.moletom({ cor: K.moletom, folga: 3.6, compr: -7, boca: .8, forro: K.menta, cordao: '#fff7e8', bolsoFrente: 0, pintaManga: (u, v) => v > .16 && v < .2 ? me : v > .23 && v < .27 ? me : undefined })(c);
  c.decalque({ osso: t, pos: [-1, 13.6, 13 + md.bar], sprite: op?.chefe || CART, mats: { B: c.mat(K.bege, 'normal', { teto: 4 }), L: c.mat(K.ambar, 'chapado'), K: c.mat(K.tinta, 'chapado'), O: c.mat('#b0793a', 'chapado') }, em: ['tronco'], so: 'roupa', reto: 1, folga: 14 });
  c.decalque({ osso: t, pos: [0, 10, -12], n: [0, 0, -1], tan: [-1, 0, 0], sprite: ['....mmmmm....', '..mmmmmmmmm..', '.mmmmmmmmmmm.', '.mmKKmmmKKmm.', '.mmKKmmmKKmm.', '.mmmmmmmmmmm.', '.mmmmmmmmmmm.', '.mm.mmm.mmm..'], mats: { m: me, K: c.mat(K.tinta, 'chapado') }, em: ['tronco'], so: 'roupa', folga: 14 });
  // salgadinho aberto dentro do bolso canguru
  { const o = filho(t, [X * .56, 1, z - 1], rot(-.12, .2, -.26)); c.placa(o, [[-4.6, -4], [4.6, -4], [4.4, 5.4], [2.6, 4.2], [.8, 5.8], [-1, 4.2], [-2.8, 5.6], [-4.4, 4.4]], 2.6, { mat: c.mat(K.rosa), g: 'pacote', chanfro: .9, pinta: (u, v) => v > .84 ? c.mat('#fff0f4') : abs(v - .7) < .05 ? c.mat('#fff0f4') : undefined }); for (const [x, y] of [[-2, 5.6], [1.2, 6.6]]) c.bola(o, [x, y, .3], [2, 1.5, 1], { mat: c.mat(K.ambar), g: 'chip' + x }); }
  { const o = filho(t, [0, -.6, z - 1.8]); c.torno(o, [[-4.6, .1, .1, 3.4], [-4.4, X, 2.2, 3.4], [-1, X + .3, 3.4, 3.2], [2.2, X - 2.4, 3, 3], [4.4, X - 4.8, 2, 3], [4.5, .1, .1, 3]], { mat: c.mat(K.moletom, 'normal', { contraste: 1.08 }), g: 'bolso', lados: 24, pinta: (u, v, i, P) => { const [x, y] = P.local(i, o); return abs(abs(x) - (X - 1.4 - max(0, y + 1) * .92)) < .7 && y > -1.6 ? corE : y < -3.7 ? corE : undefined; } }); }
}

/* ---------- Camiseta Jogador 1 ---------- */
const LET = { J: ['..R', '..R', '..R', 'R.R', 'RRR'], O: ['RRR', 'R.R', 'R.R', 'R.R', 'RRR'], G: ['RRR', 'R..', 'R.R', 'R.R', 'RRR'], A: ['RRR', 'R.R', 'RRR', 'R.R', 'R.R'], D: ['RR.', 'R.R', 'R.R', 'R.R', 'RR.'], R: ['RRR', 'R.R', 'RR.', 'R.R', 'R.R'] };
const palavra = s => [0, 1, 2, 3, 4].map(j => [...s].map(l => LET[l][j]).join('.'));
function camiseta(c) {
  const t = c.tronco, md = c.med, T = c.mat(K.tinta, 'normal', { teto: 3 }), R = c.mat('#f0648f', 'normal', { teto: 4 }), cr = c.mat('#fffaf0');
  m.blusa({ cor: K.creme, folga: 2, caimento: 1, compr: -5.4, manga: .44, boca: 1, golaCor: K.rosa, pintaManga: (u, v) => v < .055 ? cr : v < .075 ? c.mat(K.creme, 'normal', { teto: 1 }) : undefined })(c);
  const z = 10 + md.bar, un = ['TT.', '.T.', '.T.', '.T.', 'TTT']; c.decalque({ osso: t, pos: [0, 12.4, z], sprite: [...palavra('JOGA'), '...............', ...palavra('DOR').map((l, i) => l + '.' + un[i])], mats: { R: T, T: R }, em: ['tronco'], so: 'roupa', reto: 1, larg: 1, min: .5, folga: 14 });
  c.decalque({ osso: t, pos: [0, 12, -10], n: [0, 0, -1], tan: [-1, 0, 0], sprite: ['..TTTTTT..', '.TTTTTTTT.', '.TTTTTTTT.', '...TTTTT..', '...TTTTT..', '...TTTTT..', '...TTTTT..', '...TTTTT..', '...TTTTT..', '.TTTTTTTTT', '.TTTTTTTTT', '.TTTTTTTTT'], mats: { T: R }, em: ['tronco'], so: 'roupa', folga: 14 });
}

/* ---------- Calça de Pijama Oficial ---------- */
function calca(c) {
  const base1 = '#FFC06A', A = c.mat(K.roxo), Mi = c.mat('#d98a86'), Cl = c.mat('#ffd894'), xadrez = (x, y) => { const a = um(x), b = um(y), p = a < .36, q = b < .36; return p && q ? A : p || q ? Mi : abs(a - .68) < .055 || abs(b - .68) < .055 ? Cl : undefined; };
  m.calca({ cor: base1, larga: 2.5, sino: 1, elastico: 1, lisa: 1, compr: 1, pinta: (u, V) => V < .9 ? xadrez(u * 4 + .18, V * 4.8) : undefined })(c);
  const q = c.quadril, e = c.em(4); c.torno(q, [[1.4, e[0] + .6, e[1] + .6, 2.5, 0, e[2]], [1.8, e[0] + 1.3, e[1] + 1.3, 2.5, 0, e[2]], [5, e[0] + 1.2, e[1] + 1.2, 2.5, 0, e[2]], [5.6, e[0] + .6, e[1] + .6, 2.5, 0, e[2]], [5.7, .1, .1]], { mat: A, g: 'cos', lados: 24, pinta: u => abs(sin(u * 60)) < .3 ? c.mat(K.roxo, 'normal', { teto: 1 }) : undefined });
  for (const s of [-1, 1]) c.tubo(q, [[s * .6, 2, e[1] + e[2] - 1], [s * 1.8, -4, e[1] + e[2] + 1.6], [s * 2.6 + c.bal[0] * .4, -11, e[1] + e[2] + 1.8]], [[0, .8], [.8, .75], [.86, 1.2], [1, 1.1]], { mat: c.mat('#fff7e8', 'normal', { teto: 4 }), g: 'cordao' + s, lados: 6 });
  // quatro bichinhos escondidos no xadrez
  const B = { m: c.mat(K.menta, 'normal', { teto: 4 }), K: c.mat(K.tinta, 'chapado') }; for (const [k, s] of DOIS) { const l = c.lado[k]; for (const [v, x] of s < 0 ? [[.3, .4], [.74, -.2]] : [[.18, -.3], [.6, .3]]) { const p = v < .5 ? meio(l.torn, l.joe, v * 2) : meio(l.joe, l.quad, (v - .5) * 2); c.decalque({ osso: { R: q.R, p }, pos: [x * 5, 0, 9], sprite: BICHINHO, mats: B, em: ['perna'], reto: 1, folga: 12 }); } }
}

/* ---------- Pantufa de Monstrinho ---------- */
function pantufa(c) {
  const me = c.mat(K.menta), ba = c.mat('#dcfbe8'), cr = c.mat('#fffaf0'), ti = c.mat(K.tinta, 'chapado'), ro = c.mat(K.rosa), br = c.mat('#ffffff', 'normal', { contraste: .7 });
  for (const [k, s] of DOIS) { const b = c.lado[k].pe, e = (s < 0 ? 1.06 : .92) + c.med.br * .012, g = 'tenis' + k; // um maior que o outro
    c.torno(b, [[0, 6.6 * e, 11 * e, 2.4, 0, 2.6], [.5, 7.8 * e, 13 * e, 2.4, 0, 2.6], [1.8, 7.8 * e, 13 * e, 2.4, 0, 2.6], [2.2, .1, .1, 2, 0, 2]], { mat: c.mat(K.roxo), g: g + 's', lados: 22 });
    c.bola(b, [0, 6.2 * e, 4.4], [9 * e, 6.9 * e, 12.6 * e], { mat: me, g, forte: 3 }); c.bola(b, [0, 5 * e, 9.6 * e], [7.2 * e, 4.6 * e, 8.2 * e], { mat: ba, g, forte: 9 });
    c.torno(b, [[8 * e, 6.4, 7, 2, 0, -3], [9.4 * e, 7.6, 8, 2, 0, -3.2], [12 * e, 7.4, 7.8, 2, 0, -3.4], [13.4 * e, 6, 6.4, 2, 0, -3.4]], { mat: ba, g: g + 'p', lados: 16, rel: (u, v) => 1 + sin(u * 50) * .05, k: 'pelo', pinta: u => abs(sin(u * 25)) < .2 ? me : undefined });
    // olhos saltados, orelhas de botão, dentes para fora
    for (const q of [-1, 1]) { const g2 = g + 'o' + q, R = (q * s < 0 ? 3.7 : 3) * e; c.bola(b, [q * 4 * e, 12.4 * e, 8.4 * e], [R, R, R * .9], { mat: br, g: g2 }); c.decalque({ osso: b, pos: [q * 4 * e - s * .8, 12.2 * e, 8.4 * e + R], n: [0, .3, 1], sprite: q * s < 0 ? ['KK', 'KK', 'KK'] : ['KK', 'KK'], mats: { K: ti }, em: [g2], reto: 1, folga: 6 }); c.mecha(b, [[q * 6.6 * e, 9.6 * e, 1], [q * 10 * e, 13.6 * e, -.4], [q * 11.4 * e, 16.4 * e, -1]], 2.7 * e, .7, { mat: me, g: g + 'c' + q, gota: [[0, 1], [.5, .8], [1, .1]], pinta: (u, v) => v > .66 ? ro : undefined }); }
    c.decalque({ osso: b, pos: [0, 6.6 * e, 17 * e], n: [0, .35, 1], sprite: ['KKKKKKKKKK', 'KWWKKKKWWK', '.WWKKKKWW.'], mats: { K: ti, W: cr }, em: [g], reto: 1, larg: 1, min: .6, folga: 10 }); }
}

/* ---------- Óculos de Tela ---------- */
function oculos(c) {
  const h = c.cabeca, A = c.mat(K.rosa, 'normal', { teto: 4 }), Ae = c.mat('#d95f8c'), L = c.mat('#ffd59a', 'chapado'), r = c.raioCab(-1)[0], y = -2, M = { A: c.mat('#f0648f', 'chapado'), L, W: c.mat('#ffffff', 'chapado'), m: c.mat('#e08a3c', 'chapado'), P: c.mat(K.tinta, 'chapado') };
  // o olho da pessoa aparece por trás da lente clara
  for (const s of [-1, 1]) { const fe = c.pisca || ['riso', 'feliz', 'dorme'].includes(c.ex), sp = (fe ? ['AAAAAAAAAAA', 'ALWWLLLLLLA', 'ALWLLLLLLLA', 'ALLLPPPLLLA', 'ALLPLLLPLLA', 'ALLLLLLLLLA', 'ALLLLLLLLLA', '.AAAAAAAAA.'] : ['AAAAAAAAAAA', 'ALWWLLLLLLA', 'ALWLPPPLLLA', 'ALLLPWPLLLA', 'ALLLPPPLLLA', 'ALLLPPPLLLA', 'ALLLLLLLmLA', '.AAAAAAAAA.']); c.decalque({ osso: h, pos: [s * 8, y, 16.4], n: norma([s * .4, 0, .92]), tan: [.92, 0, -s * .4], sprite: sp, mats: M, em: ['pele', 'cabelo'], reto: 1, folga: 14, min: .26 }); c.tubo(h, [[s * (r - 1.8), y + 1.6, 10.4], [s * (r + .8), y + 1.4, 4], [s * (r + .6), y, -4]], [[0, 1.5], [1, 1.5]], { mat: A, g: 'oculos', lados: 6, pinta: (u, v) => v > .8 ? Ae : undefined }); }
  c.decalque({ osso: h, pos: [0, y + 1.6, 18], sprite: ['AAAAAAA', 'AAAAAAA'], mats: { A: M.A }, em: ['pele'], so: 'rosto', larg: 1, reto: 1, folga: 14 });
}

/* ---------- Munhequeira de Combo: o visor fica sempre virado para quem olha ---------- */
function munhequeira(c, op) {
  const n = op?.missoes ?? 3; for (const k of ['E', 'D']) { const l = c.lado[k]; if (l.forma === 'some') continue; const b = l.ante, r = c.med.br * .84 + 1.7, rx = c.mat(K.roxo), rxE = c.mat(K.roxo, 'normal', { teto: 1 });
    c.torno(b, [[.6, r - .8, r - .8], [1, r + .6, r + .6], [3.4, r + .9, r + .9], [6.6, r + .8, r + .8], [7, r - .4, r - .4]], { mat: rx, g: 'mun' + k, lados: 16, pinta: (u, v) => abs(sin(v * 13)) < .22 ? rxE : undefined }); if (k !== 'E') continue;
    const up = [b.R[1], b.R[4], b.R[7]], f0 = gira(c.raiz.R, [-.55, 0, 1]), z = norma(soma(f0, up, -(f0[0] * up[0] + f0[1] * up[1] + f0[2] * up[2]))), x = cruz(up, z), o = { R: [x[0], up[0], z[0], x[1], up[1], z[1], x[2], up[2], z[2]], p: soma(vai(b, [0, 2.8, 0]), z, r - .4 + min(2.4, (c.folgaRoupa || 0) * .6)) }; caixa(c, o, 4.8, 3.9, 2.6, { mat: c.mat(K.bege), g: 'visor', quina: 5 }); const o2 = filho(o, [0, 0, 1.9]); caixa(c, o2, 3.6, 2.8, 1, { mat: c.mat(K.ambar, 'chapado'), g: 'visor2', quina: 6 }); const s = ['K.K.K'.replace(/K/g, (l, i) => i / 2 < n ? l : '.'), '.....', 'K.K.K'.replace(/K/g, (l, i) => i / 2 + 3 < n ? l : '.')]; c.decalque({ osso: o2, pos: [0, 0, 2], sprite: s, mats: { K: c.mat(K.tinta, 'chapado') }, em: ['visor2'], reto: 1, larg: 1, folga: 6 }); }
}

/* ---------- Controle Cascudo ---------- */
// feijão translúcido com a placa à mostra. b = osso no meio do controle, z para a pessoa que olha
export function feijao(c, b, e = 1) {
  const lil = c.mat('#b9a2ff', 'normal', { contraste: 1.1 }), pl = c.mat('#4aa58a', 'chapado'), ti = c.mat(K.tinta, 'chapado'), q = { mat: lil, g: 'controle', forte: 9 };
  c.torno(filho(b, [0, 0, 0], rot(PI / 2, 0, 0)), [[-2.8 * e, 8 * e, 3 * e, 2.6], [-2 * e, 10.4 * e, 5 * e, 2.6], [1.4 * e, 10.4 * e, 5 * e, 2.6], [2.6 * e, 8.6 * e, 3.8 * e, 2.6], [2.7 * e, .1, .1, 2.6]], { ...q, lados: 24 });
  for (const s of [-1, 1]) c.bola(b, [s * 8.2 * e, -3.4 * e, -.2], [4.4 * e, 6 * e, 3 * e], q);
  c.decalque({ osso: b, pos: [0, .4 * e, 2.8 * e], sprite: e > 1.05 ? ['...ggggggggg...', '.A..gGgggGg..R.', 'AAA.ggKKKgg.R.M', '.A..gGgggGg..Y.', '....ggggggg....'] : ['..ggggggg..', '.A.gGgGg.R.', 'AAAgKKKgR.M', '.A.gGgGg.Y.', '...ggggg...'], mats: { g: pl, G: c.mat('#e8c25a', 'chapado'), K: ti, A: c.mat('#fff7e8', 'chapado'), R: c.mat(K.rosa, 'chapado'), M: c.mat(K.menta, 'chapado'), Y: c.mat(K.ambar, 'chapado') }, em: ['controle'], reto: 1, larg: 1, min: .6, folga: 6 });
}
const ocupada = c => ['gr-pose', 'gr-festa', 'joga'].includes(c.anim);
function controle(c) {
  if (ocupada(c)) return; const p = c.pega('D'), w = fase(c), b = filho({ R: c.raiz.R, p: p.p }, [-6.4, 4.6, 4.4], rot(-.24, .1, .16 + sin(w) * .06)); feijao(c, b, 1.1);
  // fio enrolado até o bolso
  const a = vai(b, [0, -5, -1]), z = vai(c.quadril, [-c.em(0)[0] * .62, 1, c.em(0)[1] + 3.4]), P = [], n = 34, d = menos(z, a); for (let i = 0; i <= n; i++) { const k = i / n, q = soma(a, d, k), am = sin(k * PI); P.push([q[0] + sin(k * TAU * 6) * 1.7 * min(1, am * 3), q[1] - am * 8 + cos(k * TAU * 6) * 1.5 * min(1, am * 3), q[2] + am * 5]); } c.tubo(null, P, P.map((_, i) => [i / n, .85]), { mat: c.mat(K.ambar), g: 'fio', lados: 5, ref: [0, 0, 1], vivo: 1 });
}

/* ---------- Portátil de Pilha ---------- */
const ANDA = [['.hhh.', 'hhhhh', 'hoooh', '.ooo.', '.TTT.', 'TTTTT', '.TTT.', '.P.P.', 'PP.PP'], ['.hhh.', 'hhhhh', 'hoooh', '.ooo.', 'TTTTT', 'T.T.T', '.TTT.', '.PPP.', '.P.PP']];
function portatil(c) {
  if (ocupada(c)) return; const p = c.pega('D'), b = filho({ R: c.raiz.R, p: p.p }, [-4.6, 6.4, 4], rot(-.16, .06, .08)), me = c.mat(K.menta);
  caixa(c, b, 8, 11, 4.4, { mat: me, g: 'port', quina: 5 }); caixa(c, filho(b, [0, 3.2, 3.6]), 6.8, 6.4, 1.2, { mat: c.mat(K.bege), g: 'port2', quina: 5 }); const t = filho(b, [0, 3.2, 4.4]); caixa(c, t, 5.4, 5.2, .7, { mat: c.mat(K.tela, 'chapado'), g: 'port3', quina: 7 });
  const q = floor(fase(c) / TAU * 4) & 1, s = ANDA[q], D = c.mat('#4a6a2a', 'chapado'); c.decalque({ osso: t, pos: [0, .2, 1.2], sprite: s, mats: { h: D, o: c.mat('#e6efa0', 'chapado'), T: D, P: D }, em: ['port3'], reto: 1, larg: 1, min: .5, folga: 9 });
  c.decalque({ osso: b, pos: [0, -7, 4.6], sprite: ['.K.......R', 'KKK....R..', '.K........'], mats: { K: c.mat(K.tinta, 'chapado'), R: c.mat(K.rosa, 'chapado') }, em: ['port'], reto: 1, larg: 1, min: .6, folga: 5 });
  c.tubo(b, [[-7, -9, 1], [-11, -14, 2], [-9, -21, 2], [-5.4, -14, 2], [-6, -10, 1]], [0, .2, .4, .6, .8, 1].map(v => [v, .9]), { mat: c.mat(K.ambar), g: 'alca9', lados: 6, ref: [0, 0, 1] });
}

/* ---------- Mochila Cartucho ---------- */
function mochila(c) {
  const t = c.tronco, md = c.med, X = max(12.4, md.om * .86), b = filho(t, [0, -4, -c.em(12)[1] - 6 - (c.folgaRoupa || 0)]), ca = c.mat(K.casco), caE = c.mat(K.casco, 'normal', { teto: 1 }), ou = c.mat(K.ouro, 'metal'), F = filho(b, [0, 14.4, -5.2], rot(0, PI, 0));
  c.torno(b, [[0, .1, .1, 7], [.4, X - 3.4, 3, 7], [.5, X - 3, 3.4, 7], [3.4, X - 3, 3.4, 7], [3.8, X - .4, 4.8, 7], [4.4, X, 5.2, 7], [28, X, 5.2, 7], [29.6, X - 1, 4.4, 7], [29.7, .1, .1, 7]], { mat: ca, g: 'cart', lados: 30, li: 1, pinta: (u, v, i, P) => { const [x, y, z] = P.local(i, b); if (y < 3.6) return um((x + 40) / 3.4) < .55 ? ou : caE; if (abs(x) > X - 3.6 && y > 6 && y < 26 && z < 0) return um(y / 2.6) < .4 ? caE : undefined; } });
  caixa(c, F, X - 4.4, 9, 1, { mat: c.mat(K.ambar), g: 'rotulo', quina: 6, pinta: (u, v, i, P) => { const y = P.local(i, F)[1]; return y > 5.4 ? c.mat(K.rosa) : y > 4.4 ? c.mat('#fff7e8') : y < -6.6 ? c.mat('#d9803a') : undefined; } });
  c.decalque({ osso: F, pos: [0, -1, 1.2], sprite: BICHO, mats: { m: c.mat(K.creme, 'chapado'), K: c.mat(K.tinta, 'chapado') }, em: ['rotulo'], folga: 6 }); m.alcas(c, c.mat(K.roxo));
}

export default {
  'gr-headset': { slot: 'cabeca', monta: headset, vivo: 1, mini: { x: -1, y: 104, esc: .84, giro: .3 } }, 'gr-moletom': { slot: 'torso', monta: moletom }, 'gr-camiseta': { slot: 'torso', monta: camiseta, mini: { x: 0, y: 63, esc: 1.08, giro: .25 } }, 'gr-calca': { slot: 'pernas', monta: calca }, 'gr-pantufa': { slot: 'pes', monta: pantufa },
  'gr-oculos': { slot: 'olhos', monta: oculos }, 'gr-luva': { slot: 'pulso', monta: munhequeira, mini: { x: -16, y: 49, esc: 1.8, giro: -.25 } }, 'gr-controle': { slot: 'mao', pega: 1, vivo: 1, monta: controle, mini: { x: 16, y: 54, esc: 1.2, giro: .1 } }, 'gr-portatil': { slot: 'mao', pega: 1, vivo: 1, monta: portatil, mini: { x: 16, y: 56, esc: 1.3, giro: .1 } }, 'gr-mochila': { slot: 'costas', monta: mochila },
};
