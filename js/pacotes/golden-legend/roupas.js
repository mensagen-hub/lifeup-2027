// Roupas do Golden Legend. Cada peça é medida pelo corpo; materiais em ouro.js.
import * as m from '../../boneco/moldes.js';
import { filho, vai, norma, lerp, soma, menos, base, caminho } from '../../boneco/motor.js';
import { TIPOS, fixa } from '../../boneco/materiais.js';
import { OURO, AMEIXA, VINHO, AGUA, CREME, ouro, chapa, ossos, rot, fagulha, G } from './ouro.js';
const { sin, cos, abs, min, max, floor, round, PI, sqrt, hypot } = Math, DOIS = [['E', -1], ['D', 1]];
const volta = c => c.t ? c.t * 1.2 % 1 : (c.quadro % 8) / 8, onda = (c, f = 0) => sin((volta(c) + f) * 2 * PI);

// ---------- Coroa Convencida: o aro veste a testa e o cabelo; cinco pontas, a da frente é a seta. Inclinada de lado, se ajeita sozinha
const coroa = c => {
  const h = filho(c.cabeca, [c.bal[0] * .12, 0, 0], rot(-.13 + c.bal[2] * .012, 0, .13 + c.bal[0] * .014 + (c.quadro % 8 === 6 ? -.035 : 0))), o = ouro(c), p = chapa(c), z = ouro(c, { teto: 2 }), v = c.mat(VINHO, 'glveludo'), q = c.raioCab(9), R = q[0] + 3.7, r = q[1] + 3.5, y = 12.8;
  c.bola(h, [0, y + 5, -.6], [R - 1.2, 11.6, r - 1.2], { mat: v, g: 'forro' });
  c.torno(h, [[y - 1.8, R - 1.6, r - 1.6], [y - 1.6, R + .2, r + .2], [y - .2, R + 1.3, r + 1.3], [y + 1.2, R + .5, r + .5], [y + 5, R + .8, r + .8], [y + 6.2, R + 1.7, r + 1.7], [y + 7.2, R + 1.2, r + 1.2], [y + 7.3, R - 1.4, r - 1.4]], { mat: o, g: 'coroa', lados: 32, pinta: (u, w) => w > .34 && w < .6 ? z : undefined });
  for (let i = 0; i < 5; i++) {
    const a = i / 5 * 2 * PI, f = i === 0, b = filho(h, [sin(a) * (R + .6), y + 6, cos(a) * (r + .6)], rot(0, a, 0)), k = filho(b, [0, 0, 0], rot(.1, 0, 0));
    if (f) c.placa(k, [[-3.6, -.4], [3.6, -.4], [3.6, 6.4], [9.4, 6.4], [0, 17], [-9.4, 6.4], [-3.6, 6.4]], 2.6, { mat: c.mat('ouro', 'glseta'), g: 'ponta' + i });
    else c.torno(k, [[-.4, 8.8, 1.6], [2.4, 6.6, 2.2], [5, 3.8, 2.4], [7.6, 2.2, 1.9], [10.6, 1.2, 1.2]], { mat: o, g: 'ponta' + i, lados: 12 });
    if (!f) c.bola(k, [0, 12.2, 0], [2.6, 2.6, 2.6], { mat: o, g: 'pomo' + i });
    c.bola(h, [sin(a) * (R + 1), y + 3, cos(a) * (r + 1)], f ? [3.4, 2.5, 2] : [2.4, 2.1, 1.8], { mat: c.mat(i % 2 ? '#ff7a8a' : AGUA, 'cetim'), g: 'pedra' });
    for (const s of [-1, 1]) c.bola(h, [sin(a + s * .42) * (R + 1), y + 3, cos(a + s * .42) * (r + 1)], [1.2, 1.2, 1.2], { mat: c.mat(CREME, 'chapado'), g: 'pedra' });
  }
};

// ---------- bordado: o dragão nasce no peito, dá a volta pelo lado e fecha a espiral nas costas
// pinta um corpo de dragão ao longo de V num mapa w x h (volta = o x dá a volta). 1 escama, 2 barriga, 3 risco da barriga, 4 escama escura, 5 crista
const serpente = (w, h, V, r0, r1, volta) => {
  const g = new Uint8Array(w * h), S = []; for (let i = 0; i <= 260; i++) S.push(caminho(V, i / 260)); let L = 0; const D = S.map((p, i) => i ? L += hypot(p[0] - S[i - 1][0], p[1] - S[i - 1][1]) : 0);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let d = 99, q = 0, dx = 0; for (let k = 0; k <= 260; k++) { let x = i + .5 - S[k][0]; if (volta && x < -w / 2) x += w; const e = hypot(x, j + .5 - S[k][1]); if (e < d) { d = e; q = k; dx = x; } }
    const a = S[max(0, q - 1)], b = S[min(260, q + 1)], l = ((b[0] - a[0]) * (j + .5 - S[q][1]) - (b[1] - a[1]) * dx) / (hypot(b[0] - a[0], b[1] - a[1]) || 1), r = lerp(r0, r1, max(0, q / 260 - .25) / .75), n = D[q];
    if (d < r) g[j * w + i] = l < -r * .3 && r > 2 ? (n % 3.4 < 1.1 ? 3 : 2) : ((n / 2.6 + (l > r * .3 ? .5 : 0)) % 1) < .34 && r > 1.6 ? 4 : 1; else if (d < r + 2.6 && l > 0 && q > 8 && q < 250) { const z = n % 5 / 5; if (d - r < 2.6 * (1 - z)) g[j * w + i] = 5; } }
  return g;
};
let bord = null; const BW = 116, BH = 29, CW = 33, CH = 25, X = u => (u + .5) * BW;
const bordado = () => {
  if (bord) return bord; const g = serpente(BW, BH, [[X(.16), 14], [X(.19), 9], [X(.235), 7], [X(.29), 12], [X(.33), 17], [X(.38), 16], [X(.42), 11]], 3.3, 3.1, 1);
  const c = serpente(CW, CH, [[-2, 10], [3, 17], [11, 20.6], [20, 20], [27, 15], [27.6, 8], [21, 3.6], [13, 4.4], [9.6, 9], [12, 13.4], [17.4, 13.4], [19, 10]], 3, .8);
  const p = [[0, -3], [0, -2], [-1, -1], [0, -1], [1, -1], [-1, 0], [0, 0], [1, 0], [0, 1]]; for (const [x, y] of [[3, 7], [30, 21], [4, 23]]) for (const [a, b] of p) if (x + a >= 0 && x + a < CW && y + b >= 0 && y + b < CH && !c[(y + b) * CW + x + a]) c[(y + b) * CW + x + a] = 6;
  for (const [x, y] of [[X(-.12), 8], [X(-.2), 16], [X(-.28), 7], [X(.33), 5], [X(-.07), 18]]) for (const [a, b] of p) g[(y + b) * BW + round(x + a)] = 6;
  return bord = { g, costas: Array.from({ length: CH }, (_, j) => Array.from({ length: CW }, (_, i) => '.abckde'[c[(CH - 1 - j) * CW + CW - 1 - i]]).join('')) };
};
const CABECA = ['.........b....b....', '..........bb...bb..', '.......kk..bba..bb.', '.kk..kaaakkdaaaadd.', 'kaakkaaaaaadaaacaad', 'akaaaawwkaaadaacaaa', 'aaaaaaEwkaaaacaaaad', 'aaaaaaaaaaacaaacaad', 'wawawaacaacaaacaaaa', '.rrrrraaaaacaaacaad', '.wawawaaaaacaaacaaa', '.bbbbbaacddkaacaaad', '..bbbb.d..d.kdaaaca', '.............kdaaad'];
export const PANO_OURO = [OURO[0], OURO[2], OURO[3], OURO[4], OURO[5], OURO[6]]; // malha canelada: ouro sem espelho
const jaqueta = c => {
  const { g, costas } = bordado(), fio = c.mat('ouro', 'glfio'), cr = c.mat(CREME, 'normal', { teto: 4 }), cob = c.mat(PANO_OURO, 'normal', { teto: 2 }), esc = c.mat('#c4702c', 'normal', { teto: 4 }), cri = c.mat('#e8603c', 'normal', { teto: 4 }), T = [0, fio, cr, cob, cob, cri, fio], cana = c.mat(PANO_OURO, 'normal'), cana2 = c.mat(PANO_OURO, 'normal', { teto: 1 }), K = c.mat('#46182f', 'chapado');
  m.blusa({ cor: '#4d3069', tipo: 'cetim', folga: 2.6, caimento: 1, compr: -4.6, manga: 1, mangaFolga: 2, ombreira: .3, gola: 'alta', golaAlta: 3, golaCor: PANO_OURO, barra: PANO_OURO, punho: PANO_OURO, dobrasManga: [[-.3, .5, .12, .46, .04], [.1, .66, .34, .6, .02], [-.24, .3, .16, .26, -.03]],
    pinta: (u, v, k, i, P, y) => { const a = abs(u); if (y < -1.4) return abs(sin(u * 74)) < .34 ? cana2 : cana; if (a < .012) return K; if (y > 20) return; if (a > .4) return; const q = g[max(0, min(BH - 1, floor(y + 5))) * BW + ((floor((u + .5) * BW) % BW) + BW) % BW]; return q ? T[q] : undefined; },
    pintaManga: (u, v, k) => { const a = abs(u); if (v > .105 && v < .13 || v > .15 && v < .17) return fio; return k === 'E' && v > .56 && v < .76 && (v > .66 ? a < (.76 - v) * 2.1 : a < .075) ? fio : undefined; } })(c);
  const ms = { a: fio, b: cr, c: cob, d: cob, k: K, w: c.mat('#fff8ee', 'chapado'), r: c.mat('#c0406e', 'chapado'), E: c.mat(c.pisca ? '#d2832b' : AGUA, 'chapado') }, zf = c.em(14)[1];
  c.decalque({ osso: c.tronco, pos: [c.med.pe * .5, 12.6, zf + 1.6], n: norma([.16, 0, .98]), tan: [1, 0, 0], sprite: CABECA, mats: { ...ms, d: cri, c: esc }, em: ['tronco'], so: 'roupa', folga: 18, reto: 1 });
  c.decalque({ osso: c.tronco, pos: [0, 10, -zf - 2.6], n: [0, 0, -1], tan: [-1, 0, 0], sprite: costas, mats: { ...ms, k: cob, d: cri, e: fio }, em: ['tronco'], so: 'roupa', folga: 18, reto: 1 });
  for (let i = 0; i < 4; i++) c.decalque({ osso: c.tronco, pos: [0, 17.4 - i * 5.6, zf + 2], sprite: ['Aa', 'aA'], mats: { A: c.mat('#fff3b0', 'chapado'), a: fio }, em: ['tronco'], so: 'roupa', folga: 14, reto: 1 });
  c.folgaRoupa = 3;
};

// ---------- Camisa de Varanda: seda creme com folha e moeda. A onda de brilho anda com a brisa
const FOLHA = ['......aa..................', '.....aaba......mmmm.......', '..aa.aaba.aa..mlllkm......', '.aaba.aba.aba.mlkklm......', '.aaaba.b.abaa.mlklkm..v...', '..aaaba.abaaa.mkllkm..vv..', 'aaa.aabbaaa.aaammmm..vvv..', 'aabaa.abaa.aaba.....vvv...', '.aabbaabaaabba...v.vvv....', '..aaabbbbbaaa...vv.vv.....', '....aaaba.......vvv.v.....', '......b..........vvvv.....', '.....b.......a.....vv.....', '....b......a.aa.....v.....', '......mm...aaaba...v......', '.....mllm...aaba..........', '.....mklm..aaabaaa........', '......mm....aaabaaa.......', '..............aabaa.......', '...............b..........', '..........................', '..........................'];
const estampado = (c, X, y, q) => { const l = FOLHA[21 - ((floor(y) % 22) + 22) % 22][((floor(X) % 26) + 26) % 26]; return l === '.' ? undefined : q[l]; };
const camisa = c => {
  const q = b => ({ a: c.mat(b ? '#ffc64a' : '#dc8a24', 'normal', { teto: 4 }), b: c.mat(b ? '#fff3b0' : '#ffc64a', b ? 'chapado' : 'normal'), m: c.mat('#a34f42', 'normal', { teto: 3 }), l: c.mat(b ? '#fff3b0' : '#f2b233', b ? 'chapado' : 'normal'), k: c.mat('#b5622f', 'normal', { teto: 3 }), v: c.mat(b ? '#b07ac0' : '#8a4a86', 'normal', { teto: 4 }) }), A = q(0), B = q(1), w = volta(c) * 26, R = c.med.pe + 3, br = (u, y) => ((y + u * 9 + w) % 26 + 26) % 26 < 5;
  m.blusa({ cor: CREME, tipo: 'cetim', folga: 2.6, caimento: 1, compr: -7.4, rodada: .8, manga: .54, mangaFolga: 2.2, boca: 1.8, gola: 'v', pinta: (u, v, k, i, P, y) => abs(u) < .012 && y < 16 ? c.mat('#c79a7e') : estampado(c, u * 2 * PI * R + 68, y + 33, br(u * 6, y) ? B : A), pintaManga: (u, v, k) => v < .1 ? c.mat(PANO_OURO, 'normal') : estampado(c, u * 34 + (k === 'E' ? 8 : 22), v * 17 + 4, br(u, v * 16) ? B : A) })(c);
  m.gola(c, { mat: c.mat('#fff7e4', 'cetim'), pe: 8, larg: 5.4, abre: 3.2, folga: .5 });
  for (let i = 0; i < 4; i++) c.decalque({ osso: c.tronco, pos: [.6, 12.4 - i * 5, 11], sprite: ['A'], mats: { A: c.mat('#8a3f4e', 'chapado') }, em: ['tronco'], so: 'roupa', folga: 14 }); c.folgaRoupa = 2.4;
};

// ---------- Calça de Cobertura: cintura alta, duas pregas, friso que acende a cada passo
const calca = c => {
  const an = ['anda', 'entrada', 'esteira'].includes(c.anim), f = c.mat('ouro', 'glfio'), ac = c.mat('#fff3b0', 'chapado'), pg = c.mat('#6d4a8c'), sb = c.mat('#4a2f66', 'normal', { teto: 1 }), q = c.quadro % 8;
  m.calca({ cor: '#4a2f66', larga: 2.5, sino: .9, cos: 8.4, dobras: [[-.2, .47, .2, .44, .02], [-.22, .2, .24, .17, .02], [.02, .13, .3, .1, .02], [-.26, .06, .12, .04, .01]],
    pinta: (u, v, k) => { const s = k === 'E' ? -1 : 1, d = abs(u * s - .25), on = an && (k === 'E' ? q < 3 : q > 3 && q < 7); if (d < .042) return on && abs(v - (k === 'E' ? q : q - 4) * .3) < .22 ? ac : f; if (d < .066) return sb; if (abs(u - s * .015) < .014 && v < .8) return pg; if (v > .8 && (abs(u - s * .07) < .014 || abs(u + s * .05) < .012)) return sb; } })(c);
  const w = c.em(6.4), e = c.em(8.6); c.torno(c.quadril, [[5, w[0] + .5, w[1] + .5, 2.5, 0, w[2]], [5.3, w[0] + 1.1, w[1] + 1.1, 2.5, 0, w[2]], [8.4, e[0] + 1, e[1] + 1, 2.5, 0, e[2]], [8.7, e[0] + .4, e[1] + .4, 2.5, 0, e[2]]], { mat: c.mat('#5b3f73', 'couro'), g: 'cos', lados: 22, pinta: u => abs(abs(u) - .13) < .012 ? sb : undefined });
  const z = c.em(6.8), b = filho(c.quadril, [0, 6.8, z[1] + z[2] + .3]); c.placa(b, [[-3.4, -2], [3.4, -2], [3.4, 2], [-3.4, 2]], 1, { mat: chapa(c), g: 'fivela' }); c.decalque({ osso: b, pos: [0, .2, 1], sprite: ['..k..', '.kkk.', 'kkkkk'], mats: { k: c.mat('#74304a', 'chapado') }, em: ['fivela'], reto: 1 });
};

// ---------- Quilate: cano alto com casca dourada e asinha no calcanhar
const tenis = c => {
  const o = ouro(c), p = chapa(c), z = ouro(c, { teto: 2 }), W = c.mat('#fff8d0', 'chapado');
  m.tenis({ cor: '#5a3f70', tipo: 'couro', sola: CREME, alto: 1.3, plat: 2.8, solado: .5, cadarco: CREME, lingua: '#7a2f6b', marca: 0, detalhe: '#8a5a9c', bico: PANO_OURO,
    pintaSola: (u, v) => v > .16 && v < .56 ? (abs(u) > .3 && abs(u) < .33 ? z : o) : undefined,
    pinta: (u, v) => { const q = abs(u); if (q > .34 && v < .62) return q < .37 ? z : o; if (q < .15 && v < .2) return o; if (v > .62 && v < .72 && q > .16) return o; if (q > .19 && q < .33 && v > .06 && v < .54) { const x = (q - .19) / .14, y = (v - .06) / .48; if (abs(x - .5) < .15 && y < .66 || y > .42 && abs(x - .5) < (1 - y) * .9) return p; } } })(c);
  const ar = ['pulo', 'voa', 'flutua', 'gol', 'gl-festa', 'gl-nivel'].includes(c.anim), bt = ar ? sin(c.quadro * 2.1) * .5 + .25 : onda(c) * .05;
  for (const [k, s] of DOIS) for (const l of [-1, 1]) { const b = filho(c.lado[k].pe, [l * 5.8, 12.6, -4], rot(0, l * .2, l * (bt - .1))); for (let i = 0; i < 3; i++) { const a = 1.15 - i * .42, L = 13.6 - i * 2.8; c.mecha(b, [[0, -i * 2.2, 0], [l * cos(a) * L * .5, sin(a) * L * .5 - i * 2.2, -L * .3], [l * (cos(a) * L * .4 + 3), sin(a) * L - i * 2.2, -L * .5]], 2.6, .4, { mat: i ? o : W, g: 'asinha' + i, gota: [[0, .6], [.35, 1], [.75, .8], [1, .1]] }); } c.bola(b, [0, -1.4, 0], [1.5, 2.6, 2.2], { mat: o, g: 'asinha0' }); }
};
// pegada dourada: nasce no toque do pé e esfarela em 2 s
const PASSO = { anda: [11, 8], entrada: [12, 8], esteira: [14, 8] };
const pegadas = (T, x, y, t, b, op) => {
  const g = op.giro || 0, an = PASSO[op.anim]; if (!an) return; const s = an[1] / an[0], v = 46; // px por segundo que o chão corre
  for (let n = 0; n < 6; n++) for (const [f, l] of [[0, -1], [.5, 1]]) { const id = floor(t / s - f) - n, a = t - (id + f) * s; if (a < 0 || a > 2) continue; const k = 1 - a / 2, zz = -a * v + 9, X = l * 5.6, sx = x + X * cos(g) + zz * sin(g), sy = y - 1 + (zz * cos(g) - X * sin(g)) * .3; if (abs(sx - x) < 3 && k > .98) continue;
    const c = k > .6 ? '#fff3b0' : k > .3 ? '#ffc64a' : '#d2832b'; T.disco(sx, sy, 5.2 * (.7 + .3 * k), 2.2, (i, j, d) => ((i * 7 + j * 5 + id * 3) % 8) / 8 < k * 1.3 ? c : 0); if (k > .3 && (n + id) % 2) fagulha(T, sx + 4 * sin(id), sy - 3 - a * 6, k * .7); }
};

// ---------- Óculos Sem Boleto: chapa reta em cima, ponte dupla, degradê duro. Descem quando a pessoa sorri
const oculos = c => {
  const h = c.cabeca, sr = ['riso', 'sorri', 'feliz'].includes(c.ex), y = -1.2 - (sr ? 2.6 : 0), z = 18.2 + (sr ? .8 : 0), o = ouro(c), p = c.mat('ouro', 'glfio'), g = h.R[2], L = ['#2c1c46', '#4a3170', '#8a4a86', '#ff9a6a', '#ffe0a0'].map(x => c.mat(x, 'chapado')), W = c.mat('#ffffff', 'chapado'), r = c.raioCab(-1)[0];
  for (const s of [-1, 1]) {
    const b = filho(h, [s * 8.1, y, z - .9], rot(sr ? .12 : -.04, s * .3, 0)), q = [[-7.4, 4.6], [7.4, 4.6], [7.2, 0], [5.4, -4.4], [2.4, -5.8], [-3.4, -5.8], [-6.4, -3.6], [-7.6, 1]].map(([a, d]) => [a * s, d]);
    c.placa(b, q, 1.5, { mat: o, g: 'oculos', pinta: (u, v, i, P) => { const [X, Y, Z] = P.local(i, b), ax = X * s; if (Z < .2 || Y > 3.5 || Y < -4.9 || ax > 6.4 || ax < -6.6 || ax > 5.9 - max(0, -2 - Y) * .6 || ax < -6.2 + max(0, -1.6 - Y) * .7) return Y > 3.5 ? p : undefined; const hz = .2 + sin(X * .5 + g * 6) * .9 + g * s; if (abs(X + Y * .8 + 3.4 + g * 9) < .8 || abs(X + Y * .8 + 1.2 + g * 9) < .5) return W; return Y > hz + 2.2 ? L[0] : Y > hz + .6 ? L[1] : Y > hz - .4 ? L[4] : Y > hz - 1.8 ? L[3] : L[2]; } });
    c.tubo(h, [[s * (r - 1), y + 3, 12.6], [s * (r + 1.2), y + 2.6, 5], [s * (r + .8), y + .8, -4]], [[0, 1], [.6, 1], [1, .8]], { mat: o, g: 'haste', lados: 6 });
  }
  for (const d of [3.7, 1.2]) c.tubo(h, [[-2.4, y + d, z], [0, y + d + .4, z + .6], [2.4, y + d, z]], [[0, .7], [1, .7]], { mat: d > 2 ? o : p, g: 'ponte' + d, lados: 6 });
};

// ---------- Corrente da Seta: elos grossos e pingente que chega atrasado
const corrente = c => {
  const fo = max(c.folgaRoupa || 0, .4) + 1.6, z = c.em(18)[1] + fo, q = 11, o = ouro(c), e = ouro(c, { teto: 1 }), p = [], n = 15, a0 = sin((volta(c) - .25) * 2 * PI) * .05 + c.bal[0] * .06;
  for (let i = 0; i <= 12; i++) { const a = (i / 12 - .5) * 1.74 * PI, k = (cos(a) + 1) / 2; p.push([sin(a) * (c.med.pes + 4.6 + fo * .3) * (1 - .1 * k), 26 - k ** 1.7 * q + (k < .3 ? .6 : 0), k * (z + 1.6) - (1 - k) * 6 + c.bal[2] * .3 * k]); }
  c.tubo(c.tronco, p, [...Array(31)].map((_, i) => [i / 30, i & 1 ? 2.3 : 1.5, i & 1 ? 1.9 : 1.3]), { mat: o, g: 'corrente', lados: 8, pinta: (u, v) => { const k = v * n % 1; return k < .16 || abs(k - .55) < .1 && abs(u) < .16 ? e : undefined; } });
  const b = filho(c.tronco, [0, 26 - q - 1, c.em(14)[1] + c.em(14)[2] + fo + 1.4 + c.bal[2] * .4], rot(-.08, 0, a0)); c.bola(b, [0, 0, 0], [1.4, 1.6, 1.4], { mat: o, g: 'argola' });
  c.placa(b, [[0, 0], [7, -8], [3, -8], [3, -12.6], [-3, -12.6], [-3, -8], [-7, -8]], 2.2, { mat: c.mat('ouro', 'glseta'), g: 'pingente' }); c.bola(b, [0, -5, 1.2], [1.2, 1.2, 1], { mat: c.mat(AGUA, 'cetim'), g: 'pedra2' });
};

// ---------- Relógio de Gente Pontual: grande de propósito, com a hora de verdade
const agora = c => c._hora ??= (() => { const d = new Date(); return [d.getHours() % 12 + d.getMinutes() / 60, d.getMinutes()]; })();
const relogio = c => {
  const l = c.lado.E, b = l.ante, mk = c.mat('ouro', 'glchapa'), r = c.med.br * .86 + 1.4 + min(1.4, (c.folgaRoupa || 0) * .5), o = ouro(c), R = 4.9, y = 4.6, [hh, mm] = agora(c), P = l.palma, am = c.mat('#2b1a38', 'chapado'), W = c.mat('#fff8d0', 'chapado'), A = c.mat(AGUA, 'chapado');
  c.torno(b, [[y - 3.2, r - .4, r - .4], [y - 2.8, r + .5, r + .5], [y + 2.8, r + .5, r + .5], [y + 3.2, r - .4, r - .4]], { mat: o, g: 'pulseira', lados: 14, pinta: (u, v) => abs(sin(u * 40)) < .24 || abs(v - .5) < .06 ? ouro(c, { teto: 2 }) : undefined });
  // a caixa olha para fora e um pouco para a frente
  const f = norma(menos([l.s * .74, .1, .74], [0, 0, 0])), n = [c.raiz.R[0] * f[0] + c.raiz.R[2] * f[2], f[1], c.raiz.R[6] * f[0] + c.raiz.R[8] * f[2]], cx = soma(vai(b, [0, y, 0]), n, r + .6), q = { R: base(n, [0, 1, 0]), p: cx }; // y = para fora, x = para cima
  c.torno(q, [[-1.4, R - .6, R - .6], [-.8, R, R], [.8, R, R], [1.6, R - .8, R - .8], [1.62, .1, .1]], { mat: o, g: 'caixa', lados: 18, pinta: (u, v, i, Pp) => { const [X, Y, Z] = Pp.local(i, q); if (Y < 1.1) return; const d = hypot(X, Z); if (d > R - 1.5) return; const mao = (ang, L, g) => { const a = X * cos(ang) + -Z * P * 0 + Z * sin(ang), e = -X * sin(ang) + Z * cos(ang); return a > -.4 && a < L && abs(e) < g; }; if (d < .5) return W; if (d > R - 2.1 && (abs(X) < .5 || abs(Z) < .5)) return mk; return mao(hh / 12 * 2 * PI, 2, .5) ? W : mao(mm / 60 * 2 * PI, 3.4, .42) ? A : am; } });
  c.bola(q, [0, 0, R + .6], [1, 1, 1], { mat: o, g: 'caixa' });
};
const coracao = (T, x, y, t, b, op) => { const d = new Date(); if (d.getHours() !== 18 || d.getMinutes() > 1) return; const c = ossos(b, op), [X, Y] = c.tela(c.lado.E.pulso), k = (t * .5) % 1; if (k > .8) return; const c0 = k < .5 ? '#ff7a8a' : '#ffc64a', px = round(x + X + sin(k * 9) * 3), py = round(y + Y - 6 - k * 26); T.mapa(px - 3, py - 3, ['.AA.AA.', 'AWAAAAA', 'AAAAAAA', '.AAAAA.', '..AAA..', '...A...'], { A: c0, W: '#fff8d0' }); };

// ---------- Asas de Domingo: três fileiras de penas de metal. 0 = fechada até o joelho, 1 = 120 px
const ABRE = { voa: () => .9, 'gl-festa': q => q < 3 ? .04 : q < 8 ? min(1.08, (q - 2) / 4.4) : 1 + sin(q * 1.05) * .05, 'gl-capa': () => 1, 'gl-nivel': q => max(0, min(1.05, (q - 5) / 7.4)), festa: q => .8, nivel: q => min(1, q / 3), vitoria: () => .72, pulo: q => [0, 0, .5, .9, .95, .7, .3, .1][q] ?? 0, flutua: q => .7 + sin(q / 12 * 6.28) * .14, gol: () => .8, surge: q => .4 };
const abre = c => (ABRE[c.anim]?.(c.quadro) ?? (.13 + onda(c) * .012)) + (c.bal[1] || 0) * -.012;
const asas = c => {
  const A = max(0, abre(c)), o = ouro(c), w = c.mat('ouro', 'glpena'), raiz = c.mat('#8a3f4e', 'glpena2'), zb = -c.em(16)[1] - 3.4 - (c.folgaRoupa || 0);
  for (const s of [-1, 1]) {
    const b = filho(c.tronco, [s * 4.4, 17, zb], rot(0, s * lerp(.3, .2, min(1, A)), 0)), at = (k, d) => { const x = max(0, min(1.1, A - (1 - k) * d)); return x; };
    // braço da asa: ombro, punho, ponta
    const ab = min(1.05, A), cot = [s * lerp(14, 19, ab), lerp(12.5, 15, ab), -2], pt = [s * lerp(23.5, 41, ab), lerp(3, 24, ab), -1.4];
    const fila = (n, L0, L1, r, z, d, mt, g, comeco) => { for (let i = n - 1; i >= 0; i--) { const k = i / (n - 1), q = at(k, d), p = k < .5 ? [0, 1, 2].map(j => lerp([0, 0, 0][j], cot[j], k * 2)) : [0, 1, 2].map(j => lerp(cot[j], pt[j], k * 2 - 1)), a = lerp(lerp(-1.7, -1.2, k), lerp(-1.9, .26, k ** 1.15), q), L = lerp(L0, L1, k) * lerp(1, 1.06, q), x = cos(a) * s, y = sin(a), cur = lerp(2.4, 3.4, q); 
      c.mecha(b, [[p[0], p[1] - comeco, z], [p[0] + x * L * .55 - y * cur * s * .4, p[1] + y * L * .55 - comeco + (q > .5 ? 1.6 : 0), z - .9 - i * .06], [p[0] + x * L, p[1] + y * L - comeco, z - .4 - i * .08]], r, .3, { mat: mt, g: g + (i & 1), ref: [-y, x, 0], gota: [[0, .5], [.12, .86], [.4, 1], [.72, .96], [.9, .62], [1, .08]], forte: .5, li: .35 }); } };
    fila(9, 26, 41, 3.5, -2.2, .34, w, 'penaA', 1); fila(8, 15, 25, 3.3, -.2, .2, w, 'penaB', .4); fila(7, 8, 12, 3, 1.6, .1, raiz, 'penaC', -.6);
    c.tubo(b, [[0, 0, 1.6], [cot[0], cot[1] + 1, 2], [pt[0], pt[1] + .6, 1.4]], [[0, 2.6], [.3, 3], [.5, 3.2], [.8, 2.6], [1, .8]], { mat: o, g: 'braco', lados: 9 }); c.bola(b, [cot[0], cot[1] + 1.6, 2.6], [2, 2, 1.8], { mat: c.mat(AGUA, 'cetim'), g: 'pedraA' }); c.mecha(b, [[cot[0], cot[1] + 3, 1.6], [cot[0] + s * 1, cot[1] + 7, 2], [cot[0] + s * 3.4, cot[1] + 10.4, 2]], 1.6, .9, { mat: o, g: 'garra' });
  }
};
const pena = (k0, r) => () => ({ r: fixa(r), fx: (nx, ny, nz, u, v, f) => { const a = abs(u); let q = v < k0 ? 2 : v < k0 + .14 ? 3 : v < .7 ? 4 : v < .86 ? 5 : 6; if (nz * nz < .1) q = min(q, 3); const L = ((u + 1) % 1); if (L > .46 && L < .54 && v > k0) q = min(6, q + 1); if (L > .58 && L < .8) q = max(1, q - 1); return f < 2 ? max(1, q - 1) : q; } });
TIPOS.glpena = pena(.2, OURO); TIPOS.glpena2 = pena(.26, ['#4a1a36', '#74304a', '#8a3f4e', '#b85f3c', '#e39a30', '#ffcf55', '#fff3b0', '#bfe6b4']);

// ---------- Taça de Guaraná: cristal, bolha e canudo torto
const taca = c => {
  const b = filho(c.pega('D'), [0, 0, 0], rot(0, 0, 0)), o = ouro(c), vi = c.mat('#d8f6f0', 'vidro'), g = c.mat('#c25a22', 'normal'), gl = c.mat('#ffb84a', 'chapado'), W = c.mat('#fff8d0', 'chapado'), t = volta(c);
  c.torno(b, [[-7.4, .1, .1], [-7.3, 5.4, 5.4], [-6.6, 5.6, 5.6], [-5.8, 2.2, 2.2], [-5, 1.1, 1.1], [3, 1, 1], [4, 2, 2], [5, 1.2, 1.2], [6.4, 1.8, 1.8], [6.5, .1, .1]], { mat: o, g: 'pe', lados: 14 });
  c.torno(b, [[7.4, .1, .1], [7.6, 3, 3], [10, 5.8, 5.8], [14, 6.9, 6.9], [18.4, 6.7, 6.7], [18.5, .1, .1]], { mat: g, g: 'guarana', lados: 18, pinta: (u, v) => { if (v > .95) return gl; const X = floor(u * 24 + 40), Y = floor(v * 11 - t * 11 + 110); return (X * 7 + Y * 5) % 19 === 0 ? W : v > .84 ? gl : undefined; } });
  c.torno(b, [[6.6, 1.8, 1.8], [7, 3.4, 3.4], [10, 6.8, 6.8], [14, 8, 8], [22, 7.6, 7.6], [22.6, 7.2, 7.2]], { mat: vi, g: 'cristal', lados: 18, vidro: .2 });
  c.torno(b, [[21.8, 7, 7], [22, 7.9, 7.9], [22.6, 7.9, 7.9], [22.8, 7, 7]], { mat: c.mat('#eafffa', 'chapado'), g: 'beira', lados: 18 });
  const a = t * 2 * PI, k = [1.5, 16, 1]; c.tubo(b, [k, [3, 24, .4], [3.4, 29, 0], [3.4 + cos(a) * 7, 31.6, sin(a) * 7]], [[0, 1.6], [.33, 1.6], [.66, 1.6], [1, 1.6]], { mat: c.mat('#fff8ee'), g: 'canudo', lados: 7, pinta: (u, v) => (v * 7 + u) % 1 < .4 ? c.mat('#c0406e') : undefined });
  c.torno(filho(b, [-7, 22.6, 1.6], rot(1.4, .3, .3)), [[-.8, .1, .1], [-.7, 4.2, 4.2], [.7, 4.2, 4.2], [.8, .1, .1]], { mat: c.mat('#9ad85a'), g: 'limao', lados: 14, pinta: (u, v, i, P) => { return v > .02 && v < .98 ? undefined : c.mat('#eaffb0'); } });
};
const bolhas = (T, x, y, t, b, op) => { if (op.obj === 0) return; const c = ossos(b, op), p = c.pega('D'), q = c.tela(vai(p, [0, 22, 0])); if (q[2] < -16) return; for (let i = 0; i < 4; i++) { const k = (t * .9 + i * .27) % 1; if (k < .7) T.px(round(x + q[0] - 5 + i * 3.1 + sin(t * 4 + i * 2)), round(y + q[1] - k * 8), k < .4 ? '#fff8d0' : '#ffc64a'); } };

export default {
  'gl-coroa': { slot: 'cabeca', chapeu: 14, monta: coroa, mini: { y: 108, esc: .98 } },
  'gl-jaqueta': { slot: 'torso', monta: jaqueta },
  'gl-camisa': { slot: 'torso', monta: camisa },
  'gl-calca': { slot: 'pernas', monta: calca, mini: { y: 26, esc: 1, giro: .95 } },
  'gl-tenis': { slot: 'pes', monta: tenis, atras: pegadas, mini: { y: 12, esc: 1.25, giro: .7 } },
  'gl-oculos': { slot: 'olhos', monta: oculos, mini: { y: 95, esc: 1.35 } },
  'gl-corrente': { slot: 'pescoco', monta: corrente, mini: { y: 68, esc: 1.5 } },
  'gl-relogio': { slot: 'pulso', monta: relogio, frente: coracao, mini: { x: -18, y: 45, esc: 1.9, giro: .1 } },
  'gl-asas': { slot: 'costas', monta: asas, mini: { y: 86, esc: .46, giro: PI, anim: 'voa', quadro: 2 } },
  'gl-taca': { slot: 'mao', pega: 1, monta: taca, frente: bolhas, mini: { x: 19, y: 60, esc: 1.35 } },
};
