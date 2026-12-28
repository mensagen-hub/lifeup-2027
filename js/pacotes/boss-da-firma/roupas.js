// Roupas do Boss da Firma. Alfaiataria de verdade, com um detalhe que entrega a preguiça. Medido pelo corpo.
import * as m from '../../boneco/moldes.js';
import { filho, vai, norma, lerp, soma, menos, base, caminho } from '../../boneco/motor.js';
import { mangas } from '../../boneco/roupas.js';
import { PELES, CABELOS_COR } from '../../boneco/rosto.js';
import { TINTA, PAPEL, SOL, MENTA, TERNO, RISCA, PAU, CAFE, CORAL, ACO, palavra, ossos, rot, gira } from './firma.js';
const { sin, cos, abs, min, max, floor, round, PI, sqrt, hypot } = Math, DOIS = [['E', -1], ['D', 1]], ANDA = ['anda', 'entrada', 'esteira', 'bf-entra'], FESTA = ['danca', 'danca2', 'danca3', 'festa', 'bf-chuva', 'bf-sexta'];
const volta = c => c.t ? c.t * 1.2 % 1 : (c.quadro % 8) / 8, onda = (c, f = 0) => sin((volta(c) + f) * 2 * PI), cha = (c, cor) => c.mat(cor, 'chapado');
// perfil de um fio liso: o tubo só faz curva onde o perfil tem anel
const fio = (r, n = 14, e = r) => Array.from({ length: n + 1 }, (_, i) => [i / n, r, e]);
const XIC = ['WWWW.', 'WWWWW', 'WWWWW', '.WW..'];

// ---------- Terno de Dizer Não: ombro de general, cintura fina, manga dobrada uma vez mostrando o forro
const terno = c => {
  const la = c.mat(TERNO, 'bfla'), li = c.mat(RISCA, 'bfla', { teto: 4 }), es = c.mat(TERNO, 'bfla', { teto: 2 }), fo = c.mat(CORAL, 'bfpano'), W = c.mat('#fff0e0', 'chapado'), md = c.med, t = c.tronco, ab = .07, zf = 12 + md.bar;
  const risca = u => { const k = ((u * 15 + 30.5) % 1); return k < .13 ? li : undefined; };
  m.blusa({ cor: TERNO, tipo: 'bfla', folga: 2.3, caimento: .12, compr: -9.4, rodada: 2.6, manga: 0, gola: 0, aberta: '#fffaf0', larg: ab, dobras: [[-.16, .1, -.34, .2, -.03], [.16, .3, .34, .24, -.03]],
    pinta: (u, v, k, i, P, y) => { const a = abs(u); if (a > ab + .016 && a < ab + .016 + max(0, 4 - y) * .0042) return fo; if (y < -8.2) return es; if (abs(a - .5) < .008 && y < 3) return es; return risca(u); } })(c);
  // manga até o antebraço, com a dobra coral de xicarazinhas
  mangas(c, { cor: TERNO, tipo: 'bfla', mm: la, manga: .74, folga: 1.8, mangaFolga: 1.9, ombreira: 1.5, boca: .5, pintaManga: (u, v) => { const k = ((u * 7 + 20.5) % 1); return k < .14 ? li : undefined; } });
  for (const [k, s] of DOIS) {
    const V = c.viaBraco(k), r = md.br * 1.06 + 3; c.tubo(null, [.21, .27, .33, .39].map(q => caminho(V, q)), [[0, r - 2.6], [.02, r - .1], [.12, r + .7], [.86, r + 1.1], [.98, r + .4], [1, r - 1.6]], { mat: fo, g: 'dobra' + k, lados: 16, ref: c.ref(), pinta: (u, v) => { const X = floor(u * 45 + 63), Y = floor(v * 8), q = X % 9, l = XIC[5 - Y]; return v < .06 || v > .94 ? c.mat('#d8504e') : l && l[q] === 'W' ? W : undefined; } });
    // ombro marcado: uma almofada discreta que passa da linha do braço
    c.bola(t, [s * (md.om - 1.2), 21.6, -.4], [md.br + 2.5, 3.5, md.br + 2.7], { mat: la, g: 'manga' + k, forte: 9 });
    // lapela larga de bico
    const z = c.em(20)[1] + 2, L = [[1.6, -7.6], [2, .6], [5.6, 12.6], [10.4, 9.4], [8, 7.2], [10.8, 4.6], [4.6, -5.4]].map(([x, y]) => [s * x, y]);
    c.placa(filho(t, [s * .6, 11.4, zf + .5], rot(-.02, s * .34, 0)), L, 1.4, { mat: la, g: 'lapela' + s, pinta: (u, v, i, P) => undefined });
    c.tubo(t, [[0, 26.6, -md.pes - 1.8], [s * (md.pes + 3), 26.4, -1.4], [s * 7.4, 22.6, z * .86]], [[0, 2.2, 1.4], [.5, 2.5, 1.2], [1, 2.4, .8]], { mat: la, g: 'golat', lados: 8, ref: [s, -.6, .2] });
    // gola da camisa por dentro
    c.tubo(t, [[0, 27.4, -md.pes - .8], [s * (md.pes + 1.6), 27, 0], [s * 3.6, 22.4, z * .8 + 2.4]], [[0, 1.6, .9], [.6, 2, .8], [.9, 1.9, .7], [1, .2, .2]], { mat: c.mat('#fffaf0'), g: 'golac', lados: 7, ref: [s, -.6, .2] });
  }
  // botões e o lenço, que é um post-it dobrado
  for (const y of [1.4, -4]) c.bola(t, [md.pe * .62, y, c.em(y)[1] + c.em(y)[2] + 4.6], [1.6, 1.6, .9], { mat: c.mat(SOL, 'ouro'), g: 'botao' });
  c.placa(filho(t, [md.pe * .74, 14.6, zf - .1], rot(-.05, .5, .1)), [[-3.4, -2], [3.4, -2], [3.4, 3.4], [.8, 4.8], [-1, 2.8], [-3.4, 4.4]], 1.2, { mat: c.mat('#ffe27a'), g: 'postit', pinta: (u, v, i, P) => undefined }); c.folgaRoupa = 2.6;
};

// ---------- Camisa de Meio Expediente: colete aberto, manga arregaçada, para dentro na frente e para fora atrás
const camisa = c => {
  const W = c.mat(PAPEL, 'bfpano'), es = c.mat(PAPEL, 'bfpano', { teto: 3 }), ve = c.mat(MENTA, 'bfla'), ve2 = c.mat('#5fb0a4', 'bfla'), md = c.med, t = c.tronco, zf = 12 + md.bar, B = c.mat(PAU);
  m.blusa({ cor: PAPEL, tipo: 'bfpano', folga: 1.5, caimento: .5, compr: 3.6, manga: .72, mangaFolga: 2.6, gola: 0, mangaCor: PAPEL, dobrasManga: [[-.3, .5, .14, .44, .05], [.05, .3, .34, .24, .03], [-.2, .2, .2, .16, .03]], pinta: (u, v, k, i, P, y) => { const a = abs(u); if (y > 17 && a < .03 + (y - 17) * .012) return c.mPele; if (a < .012) return es; } })(c);
  for (let i = 0; i < 3; i++) c.decalque({ osso: t, pos: [0, 14.6 - i * 4.4, zf], sprite: ['BB', 'BB'], mats: { B }, em: ['tronco'], so: 'roupa', folga: 14, reto: 1 });
  // punho enrolado três vezes, um mais grosso que o outro
  for (const [k] of DOIS) for (let j = 0; j < 2; j++) { const V = c.viaBraco(k), r = md.br * 1.06 + 2.6 - j * .3, a = .27 + j * .07; c.tubo(null, [a, a + .045, a + .09].map(q => caminho(V, q)), [[0, r - 1.6], [.1, r + .4], [.5, r + 1], [.9, r + .4], [1, r - 1.4]], { mat: j ? W : es, g: 'punho' + k + j, lados: 14, ref: c.ref() }); }
  // colete: casca aberta, barra em duas pontas
  const f = 3, H = y => { const a = c.em(max(-2, y)); return [max(a[0], md.pe * .96) + f + (y < 6 ? (6 - y) * .06 : 0), max(a[1], c.em(17)[1]) + f, a[2]]; };
  for (const s of [-1, 1]) {
    c.pano(t, (u, v) => { const q = u + .5, ang = s * lerp(.36 + (1 - v) * .12, PI, q), y0 = -5.4 - (1 - q) ** 3 * 4 * (q < .3 ? 1 : 1) + q * 2.4, y = lerp(y0, 24.4 - max(0, sin(q * PI)) * 1.2, v), h = H(min(20, y)), cava = y > 11 ? ((y - 11) / 13.4) ** 1.5 * sin(min(1, q * 1.05) * PI) * 5.5 : 0, e = abs(cos(ang)) ** .8 * Math.sign(cos(ang)), x = sin(ang), su = y > 20 ? (y - 20) * .8 : 0; return [s * abs(x) ** .8 * (h[0] - cava - su * .9), y, e * (h[1] - su * .7) + h[2]]; }, 14, 14, { mat: ve, g: 'colete', forte: 9, pinta: (u, v) => { const q = u + .5; if (q < .07) return ve2; if (v < .05) return ve2; return abs(v - .3) < .02 && q > .16 && q < .34 ? c.mat('#3f8f88') : q > .62 ? undefined : undefined; } });
    for (let i = 0; i < 3; i++) if (s > 0) c.bola(t, [s * (6.6 + i * .1), 9.4 - i * 5, zf + 2.4], [1.4, 1.4, .8], { mat: B, g: 'botao' });
    // colarinho aberto, uma ponta para cima
    const z = c.em(20)[1]; c.tubo(t, [[0, 27, -md.pes - 1.2], [s * (md.pes + 2.8), 26.6, -1], [s * 6, 22.6, z * .84 + 2.2], [s * (s < 0 ? 7.4 : 9), s < 0 ? 16.4 : 18.6, z + 3.4]], [[0, 1.9, 1.2], [.35, 2.4, 1], [.7, 2.9, .8], [.9, 2.3, .7], [1, .1, .1]], { mat: W, g: 'gola', lados: 8, ref: [s, -.6, .2] });
  }
  // a fralda que escapou atrás
  const zb = c.em(-2)[1]; c.pano(t, (u, v) => { const a = PI + u * 2.5; return [-sin(a) * (md.qu + 2.6 + v * 1.6), -1 - v * (10.4 - abs(u) * 6), cos(a) * (zb + 2.4 + v * 2)]; }, 6, 14, { mat: W, g: 'fralda', pinta: (u, v) => v > .9 ? es : undefined }); c.folgaRoupa = 3;
};

// ---------- Gravata Frouxa: nó caído, ponta na cintura. Com vento vai para o ombro; na festa vira faixa
const gravata = c => {
  const G = c.mat(CORAL, 'bfla'), P = cha(c, SOL), no = c.mat('#e8505a', 'bfla'), t = c.tronco, md = c.med, fo = max(c.folgaRoupa || 0, .6) + 1, bol = o => (u, v, i, Q) => { const l = Q.local(i, o), X = floor(l[0] - l[2] * .4 + 80.5), Y = floor(l[1] + 80), f = floor(Y / 4) & 1; return Y % 4 < 2 && (X + f * 3) % 6 < 2 ? P : undefined; };
  if (FESTA.includes(c.anim)) { // faixa na testa, com as duas pontas voando do lado
    const h = c.cabeca, y = 7.6, r = c.raioCab(y), e = 3; c.torno(h, [[y - 2.6, r[0] + e - 1, r[1] + e - 1, 2.2, 0, 0], [y - 2.2, r[0] + e, r[1] + e, 2.2], [y + 1.8, r[0] + e - .4, r[1] + e - .4, 2.2], [y + 2.2, r[0] + e - 1.6, r[1] + e - 1.6, 2.2]], { mat: G, g: 'faixa', lados: 26, pinta: bol(h) });
    const x = r[0] + e; c.bola(h, [x, y, -3], [2.4, 2.6, 2.4], { mat: no, g: 'no' }); for (const [a, L] of [[0, 15], [1, 11]]) { const w = onda(c, a * .3) * 2.4; c.tubo(h, [[x, y, -3], [x + L * .5, y - 2 - a * 3 + w, -5], [x + L, y - 6 - a * 5 - w, -5]], [[0, 1.4, .7], [.7, 3.2 - a * .6, .8], [.86, 3.4 - a * .6, .8], [1, .3, .3]], { mat: G, g: 'ponta' + a, lados: 8, ref: [0, 1, .2], pinta: bol(h) }); } return;
  }
  // volta no pescoço, larga
  const q = []; for (let i = 0; i <= 12; i++) { const a = i / 12 * 2 * PI, k = (cos(a) + 1) / 2; q.push([sin(a) * (md.pes + 3.6 + fo * .3), 26.6 - k ** 1.8 * 8, -1.4 + cos(a) * (md.pes + 2.6) + k * (c.em(18)[1] - md.pes + fo + .2)]); } c.tubo(t, q, fio(1.2, 22, 1.9), { mat: G, g: 'volta', lados: 7, ref: [0, 1, 0] });
  const z = c.em(17)[1] + fo + 1.4, vento = ANDA.includes(c.anim), X = vento ? 0 : -1; c.torno(filho(t, [X, 17.6, z], rot(.05, 0, .16)), [[-3, .1, .1], [-2.8, 2.6, 1.6], [2, 4, 2.2], [2.8, 3.4, 1.8], [3, .1, .1]], { mat: no, g: 'no', lados: 12 });
  const w = onda(c) * 1.6, zc = c.em(4)[1] + fo + c.em(4)[2] + 1, p = vento ? [[0, 16, z], [-4.6, 17, z + 2], [-md.om * .74, 24.6, z - 3], [-md.om * .86, 29.4 + w * .5, -4], [-md.om * .9 - 1, 27 - w, -13]] : [[X, 15.4, z - .4], [X - .4 + c.bal[0] * .2, 8, max(z, zc) + .4], [X + .4 + c.bal[0] * .6, 0, zc + 1 + c.bal[2] * .4], [X + c.bal[0] * .8, -5.4, zc + .8 + c.bal[2] * .6]];
  c.tubo(t, p, [[0, 1.9, .8], [.3, 2.8, .9], [.72, 4.3, 1], [.84, 4.6, 1], [.93, 2.8, .8], [1, .2, .3]], { mat: G, g: 'gravata', lados: 8, ref: vento ? [0, 1, .3] : [1, 0, 0], pinta: bol(t) });
  if (!vento) c.tubo(t, [[X + 1.4, 15.4, z - 1], [X + 3.4, 9, zc - .4], [X + 4.4 + c.bal[0] * .6, 4.6, zc - .2]], [[0, 1.4, .6], [.8, 2.2, .7], [1, .2, .3]], { mat: no, g: 'rabicho', lados: 7, ref: [1, 0, 0] });
};

// ---------- Calça de Alfaiate: pregas, perna reta e larga, barra curta. A meia de gato só tem de um lado
const GATO = ['Y...Y', 'YYYYY', 'YKYKY', 'YYYYY', '.YYY.'];
const calca = c => {
  const E = c.mat(TERNO, 'bfla', { teto: 1 }), cl = c.mat(RISCA, 'bfla', { teto: 4 }), md = c.med, q = c.quadril;
  // meias
  for (const [k, s] of DOIS) { const V = c.viaPerna(k), A = c.mat(s < 0 ? CORAL : MENTA, 'bfpano'), Y = cha(c, SOL), K = cha(c, TINTA), W = c.mat(PAPEL); c.tubo(null, [-.04, .08, .18, .28, .4].map(v => caminho(V, v)), [[0, 5.4], [.3, md.pr * .72 + .9], [.7, md.pr * .82 + 1], [1, md.pr * .84 + .8]], { mat: A, g: 'meia' + k, lados: 14, ref: c.ref(q), pinta: s < 0 ? (u, v) => { const X = floor(u * 30 + 32.5), Yy = floor((.72 - v) * 17), l = GATO[Yy]?.[X % 10 < 5 ? X % 10 : 9]; return l === 'Y' ? Y : l === 'K' ? K : undefined; } : (u, v) => floor(v * 9) & 1 ? W : undefined }); }
  m.calca({ cor: TERNO, tipo: 'bfla', larga: 3.4, compr: .73, cos: 4.4, sino: .5, dobras: [[-.14, .9, -.05, .62, -.03], [.14, .9, .05, .62, -.03], [-.24, .16, .2, .12, .02]], pinta: (u, v, k) => { if (abs(u) < .016 && v < .9) return cl; const s = k === 'E' ? -1 : 1, d = u * s; return v > .8 && abs(d - .12 - (v - .8) * .3) < .012 ? E : undefined; } })(c);
  // barra italiana
  for (const [k] of DOIS) { const V = c.viaPerna(k), r = md.pr * .9 + 4.2; c.tubo(null, [.26, .3, .34].map(v => caminho(V, v)), [[0, r - 2], [.08, r], [.9, r + .3], [1, r - 1.6]], { mat: c.mat(TERNO, 'bfla'), g: 'barra' + k, lados: 16, ref: c.ref(q), pinta: (u, v) => v > .84 ? E : undefined }); }
  const w = c.em(3); c.torno(q, [[.6, w[0] + .4, w[1] + .4, 2.5, 0, w[2]], [.9, w[0] + 1.6, w[1] + 1.3, 2.5, 0, w[2]], [4.2, w[0] + 1.3, w[1] + 1, 2.5, 0, w[2]], [4.6, w[0], w[1], 2.5, 0, w[2]]], { mat: c.mat(PAU, 'couro'), g: 'cinto', lados: 24, pinta: (u, v) => abs(v - .5) < .1 && floor(abs(u) * 50) % 3 === 0 && abs(u) > .08 ? c.mat('#d9966a') : undefined });
  c.placa(filho(q, [0, 2.6, w[1] + w[2] + .5]), [[-3, -2.2], [3, -2.2], [3, 2.2], [-3, 2.2]], 1.4, { mat: c.mat(SOL, 'ouro'), g: 'fivela', pinta: (u, v, i, P) => { const [x, y] = P.local(i, { R: q.R, p: vai(q, [0, 2.6, w[1] + w[2] + .5]) }); return abs(x) < 1.6 && abs(y) < 1 ? c.mat(CAFE) : undefined; } });
};

// ---------- Social com Mola: sapato de reunião em cima, tênis de corrida embaixo, mola no calcanhar
const tenis = c => {
  const S = c.mat(SOL), O = c.mat('#e88a3a'), W = c.mat('#fff6e4'), K = c.mat(TINTA), M = c.mat('#eef2ff', 'metal'), B = c.mat('#d99470', 'couro'), E = c.mat('#7a3f38', 'couro');
  m.tenis({ cor: PAU, tipo: 'couro', plat: 3.6, solado: .9, sola: SOL, bico: PAU, marca: 0, alto: 0, detalhe: '#8a4a3c', cadarco: '#5a2f34', pintaSola: (u, v) => { const a = abs(u); if (v < .12) return floor(u * 34 + 40) & 1 ? O : undefined; if (v > .84) return W; if (a > .19 && a < .36 && v > .22 && v < .8) return K; if (v > .36 && v < .5 && a < .17) return O; }, pinta: (u, v) => { const a = abs(u); if (v > .93) return E; if (v > .05 && v < .5) { const y = .16 + abs(((a * 9) % 1) - .5) * .16; if (abs(v - y - .12) < .035) return B; } if (a > .36 && v > .5) return E; } })(c);
  for (const [k, s] of DOIS) { const b = c.lado[k].pe; // mola à vista dos dois lados do salto
    for (const l of [-1, 1]) { const p = []; for (let i = 0; i <= 7; i++) p.push([l * 8.9, 1.7 + (i & 1 ? 4.6 : 0), -6.6 + i * 1.5]); c.tubo(b, p, fio(.85, 14), { mat: M, g: 'mola' + k + l, lados: 5 }); }
    // biqueira furadinha
    c.torno(b, [[7, 6.6, 5, 2.4, 0, 9.6], [9, 6.3, 4.8, 2.3, 0, 9.4], [10.6, 4.8, 3.7, 2.2, 0, 8.8], [11.4, .1, .1, 2, 0, 8.4]].map(r => [r[0], r[1] * 1.1, r[2] * 1.1, r[3], 0, r[5] * 1.06]), { mat: c.mat(PAU, 'couro'), g: 'biq' + k, lados: 16, pinta: (u, v) => v > .52 && v < .68 && floor(u * 26 + 40) & 1 ? E : v < .1 ? E : undefined }); void s; }
};

// ---------- Óculos de Ler Contrato: meia-lua na ponta do nariz, corrente balançando
const oculos = c => {
  const h = c.cabeca, y = -5.4, z = 20.2, A = c.mat(SOL, 'ouro'), L = c.mat('#d6f2ff', 'vidro'), W = cha(c, '#ffffff'), r = c.raioCab(-3)[0];
  for (const s of [-1, 1]) {
    const b = filho(h, [s * 6.8, y, z - 1.4], rot(-.12, s * .26, 0)), P = [[-5, 1.8], [5, 1.8]]; for (let i = 1; i < 9; i++) { const a = i / 9 * PI; P.push([cos(a) * 5, 1.8 - sin(a) * 3.9]); }
    c.placa(b, P, .6, { mat: L, g: 'lente' + s, vidro: .3, brilho: 0, pinta: (u, v, i, Q) => { const l = Q.local(i, b); return abs(l[0] + l[1] - 1.4) < .7 ? W : undefined; } });
    const aro = [[-5.8, 1.8, 1], ...Array.from({ length: 9 }, (_, i) => { const a = PI - i / 8 * PI; return [cos(a) * 5.8, 1.8 - sin(a) * 4.4, 1]; }), [5.8, 1.8, 1]]; c.tubo(b, aro, fio(.8, 20), { mat: A, g: 'aro' + s, lados: 6 }); c.tubo(b, [[-6.4, 1.8, 1], [6.4, 1.8, 1]], [[0, 1], [1, 1]], { mat: A, g: 'aro' + s, lados: 6 });
    c.tubo(h, [[s * 12.2, y + 2.4, z - 4], [s * (r + 1.6), y + 4, 6], [s * (r + 1), y + 5, -4]], fio(.85, 5), { mat: A, g: 'haste', lados: 5 });
    // corrente: sai da haste, faz barriga ao lado do rosto e some na nuca
    const w = onda(c, s * .1) * .9 + c.bal[0] * .3, p = [[s * (r + 1.8), y + 3.6, 5], [s * (r + 3.4) + w, y - 7, 6 + c.bal[2] * .3], [s * (r + 2) + w, y - 14, 0], [s * 9, y - 13, -11]]; c.tubo(h, p, fio(.95, 16), { mat: A, g: 'conta' + s, lados: 5, pinta: (u, v) => floor(v * 22) & 1 ? c.mat('#c8803a') : undefined }); c.bola(h, caminho(p, .5), [1.5, 1.7, 1.5], { mat: c.mat(MENTA), g: 'pedra' + s });
  }
  c.tubo(h, [[-1.6, y + 1.6, z + .2], [0, y + 2.6, z + 1], [1.6, y + 1.6, z + .2]], fio(.9, 4), { mat: A, g: 'ponte', lados: 5 });
};

// ---------- Relógio de Sair às Seis: quadrado, elos de aço. Depois das 17h30 o ponteiro tem pressa
const relogio = c => {
  const l = c.lado.E, b = l.ante, r = c.med.br * .86 + 1.4 + min(1.4, (c.folgaRoupa || 0) * .4), A = c.mat(ACO, 'metal'), A2 = c.mat('#8f9cc0', 'metal'), y = 4.6, R = 4.7, D = new Date(), cedo = D.getHours() * 60 + D.getMinutes(), pressa = cedo >= 1050 && cedo < 1080 ? c.t * 1.4 : 0, hh = (cedo / 720 + pressa / 12) * 2 * PI, mm = (cedo % 60 / 60 + pressa) * 2 * PI, K = cha(c, TINTA), V = cha(c, CORAL), F = cha(c, MENTA), W = cha(c, '#ffffff');
  c.torno(b, [[y - 3.4, r - .4, r - .4], [y - 3, r + .6, r + .6], [y + 3, r + .6, r + .6], [y + 3.4, r - .4, r - .4]], { mat: A, g: 'pulseira', lados: 16, pinta: (u, v) => abs(((u * 12 + 12.5) % 1) - .5) < .12 ? A2 : abs(v - .5) < .16 ? A2 : undefined });
  const f = norma([l.s * .74, .1, .74]), n = [c.raiz.R[0] * f[0] + c.raiz.R[2] * f[2], f[1], c.raiz.R[6] * f[0] + c.raiz.R[8] * f[2]], o = base(n, [0, 1, 0]), q = { R: [o[2], o[0], o[1], o[5], o[3], o[4], o[8], o[6], o[7]], p: soma(vai(b, [0, y, 0]), n, r + .2) }; // x lado, y cima, z para fora
  const cx = (e, x = R) => [[-x + 1, -x], [x - 1, -x], [x, -x + 1], [x, x - 1], [x - 1, x], [-x + 1, x], [-x, x - 1], [-x, -x + 1]].map(p => p.map(v => v + e * 0));
  c.placa(q, cx(0), 2.6, { mat: A, g: 'caixa', pinta: (u, v, i, P) => { const [X, Y, Z] = P.local(i, q); if (Z < .9) return; if (max(abs(X), abs(Y)) > R - 1.3) return; const mao = (a, L, g) => { const d = X * sin(a) + Y * cos(a), e = X * cos(a) - Y * sin(a); return d > -.5 && d < L && abs(e) < g; }; if (mao(hh, 2.2, .6)) return K; if (mao(mm, 3.4, .55)) return V; return (abs(X) < .55 || abs(Y) < .55) && max(abs(X), abs(Y)) > 2.7 ? K : X + Y > 4.6 ? W : F; } });
  c.bola(q, [R + .5, 0, 0], [1, 1.2, 1], { mat: c.mat(SOL, 'ouro'), g: 'coroa' });
};

// ---------- Caneca do Tamanho do Problema
const TXT = [...palavra('CHEFE'), '', ...palavra('DA'), '', '#...#.###.###.###', '##.##.#...#...#.#', '#.#.#.##..###.###', '#...#.#.....#.#.#', '#...#.###.###.#.#'], LARG = max(...TXT.map(l => l.length));
export const xicara = (c, b, esc = 1, liso, cor = CORAL) => {
  const R = 10.4 * esc, H = 23 * esc, L = c.mat('#fff6e8', 'couro'), I = c.mat('#e4d3c0'), C = c.mat(CAFE, 'couro'), T = cha(c, '#c8404a'), F = c.mat(cor), y0 = -H * .5;
  c.torno(b, [[y0, .1, .1], [y0 + .2, R - 1.6, R - 1.6], [y0 + 1.6, R, R], [y0 + H - 1, R, R], [y0 + H, R - .5, R - .5], [y0 + H - .2, R - 1.8, R - 1.8], [y0 + H - 2.4, R - 2, R - 2], [y0 + H - 2.3, .1, .1]], { mat: L, g: 'caneca', lados: 26, pinta: (u, v, i, P) => { const [X, Y, Z] = P.local(i, b); if (Y > y0 + H - 2.6 && hypot(X, Z) < R - 1.6) return hypot(X, Z) > R - 2.6 ? c.mat('#c08a62') : C; if (Y > y0 + H - 1.2) return; if (Y < y0 + 2.4) return F; if (Z < 0) return; if (liso) return liso[floor(H * .1 - Y)]?.[floor(X + liso[0].length / 2)] === '#' ? T : undefined; const gx = floor(X / esc / 1.02 + 60.5) - 60, gy = floor((y0 + H - 2.8 * esc - Y) / esc), l = TXT[gy]; if (!l) return; const k = gx + (l.length >> 1); return l[k] === '#' ? (gy > 5 && gy < 11 ? c.mat(PAU, 'chapado') : T) : undefined; } });
  return { R, H, y0, L, F };
};
const caneca = c => {
  const pg = c.pega('D'), b = { R: c.anim === 'bf-capa' ? rot(0, .05, -.06) : c.tronco.R, p: soma(pg.p, gira(c.tronco.R, [11.6, 1.4, 2.4])) }, { R } = xicara(c, b), F = c.mat(CORAL);
  c.tubo(b, [90, 126, 162, 198, 234, 270].map(g => [-R + .4 + cos(g * PI / 180) * 7, sin(g * PI / 180) * 6.6, 0]), fio(2, 12), { mat: F, g: 'asa', lados: 8, ref: [0, 0, 1] });
};
// um fio de vapor: interrogação de manhã, sorriso depois do meio-dia
const VAPOR = [['.##.', '#..#', '...#', '..#.', '.#..', '....', '.#..'], ['#...#', '#...#', '.....', '#...#', '.###.']];
const vapor = (T, x, y, t, b, op) => { if (op.obj === 0) return; const c = ossos(b, op), q = c.tela(soma(c.pega('D').p, gira(c.tronco.R, [11.6, 14, 2.4]))); if (q[2] < -14) return; const k = t % 6 / 4; if (k > 1) return; const s = VAPOR[new Date().getHours() < 12 ? 0 : 1], X = round(x + q[0] - 2 + sin(k * 6) * 1.4), Y = round(y + q[1] - 7 - k * 12), C = k < .12 || k > .8 ? '#d8cfe0' : '#a89cc0'; s.forEach((l, j) => [...l].forEach((z, i) => { if (z === '#') T.px(X + i, Y + j, C); })); };

// ---------- Notebook de Adesivo: fechado ao lado do corpo; aberto na palma quando é hora de mostrar serviço
const ADES = [['..KKK..', '.KYYYK.', 'KYKYKYK', 'KYYYYYK', 'KYKKKYK', '.KYYYK.', '..KKK..'], ['.R...R.', 'RRR.RRR', 'RRRRRRR', '.RRRRR.', '..RRR..', '...R...'], ['K...K', 'KK.KK', 'KGKGK', 'KKKKK', '.KKK.'], ['....K..', '...KMK.', '..KMMMK', '.KKKMKK', '...KMK.', '...KKK.'], ['PPPPPPPPP', 'PKPKKPKKP', 'PKPKPPPKP', 'PKPKKPKKP', 'PPPPPPPPP']];
const LUG = [[-9.6, 7], [2.4, 7], [-2, 0], [5, -1.4], [-10.4, -2]], LUGP = [[-7, 11], [1, 10.4], [-6.4, 2.4], [1, 2], [-3.6, -5]], ACID = { K: TINTA, Y: SOL, R: CORAL, G: '#9adb7a', M: MENTA, P: '#ff9ab8' };
export const tampa = (c, b, { W = 12.6, H = 9, e = 1.5, tela = 0 } = {}) => { const A = c.mat(ACO, 'metal'), pt = [[-W + 1.4, -H], [W - 1.4, -H], [W, -H + 1.4], [W, H - 1.4], [W - 1.4, H], [-W + 1.4, H], [-W, H - 1.4], [-W, -H + 1.4]]; c.placa(b, pt, e, { mat: A, g: 'tampa', pinta: (u, v, i, P) => { const [X, Y, Z] = P.local(i, b); if (tela && Z > e * .3) { if (abs(X) > W - 1.4 || abs(Y) > H - 1.4) return c.mat(TINTA); const x = X, g = -5 + (x + W) / (2 * W) * 9 + sin(x * .9) * 1.4; return abs(Y - g) < .9 ? cha(c, CORAL) : Y < g ? cha(c, '#5fb0a4') : cha(c, '#e8fbf4'); } if (Z < e * .3) return; for (let k = 0; k < 5; k++) { const s = ADES[k], [ax, ay] = (H > W ? LUGP : LUG)[k], l = s[floor(ay - Y)]?.[floor(X - ax)]; if (l && l !== '.') return cha(c, ACID[l]); } } }); };
const MOSTRA = ['mostra', 'digita', 'le', 'relaxa'];
const notebook = c => {
  const l = c.lado.D, t = c.tronco;
  if (MOSTRA.includes(c.anim)) { const R = t.R, q = { R, p: soma(l.mao.p, gira(R, [5, 8, 3])) }, bs = filho(q, [0, 0, 0], rot(-PI / 2 + .12, 0, 0)); c.placa(bs, [[-11, -8], [11, -8], [11, 8], [-11, 8]], 1.6, { mat: c.mat(ACO, 'metal'), g: 'teclado', pinta: (u, v, i, P) => { const [X, Y, Z] = P.local(i, bs); return Z > .4 && abs(X) < 9 && Y > -2 && Y < 6.4 && (floor(X + 40) % 3 && floor(Y + 40) % 3) ? c.mat(TINTA) : undefined; } }); tampa(c, filho(q, [0, 7.4, -7.4], rot(-.24, 0, 0)), { W: 11, H: 7.6, tela: 1 }); return; }
  const y = norma([.1, 1, .02]), n = norma([.4, .02, .92]), z = gira(t.R, n), x = gira(t.R, norma([n[2], 0, -n[0]])), Y = gira(t.R, y); // de pé, ao lado do corpo, adesivos para a frente
  tampa(c, { R: [x[0], Y[0], z[0], x[1], Y[1], z[1], x[2], Y[2], z[2]], p: soma(l.mao.p, gira(t.R, [4.6, 8, 1])) }, { W: 9.2, H: 12.6, e: 2.6 });
};

// ---------- Caneta de Assinar Embaixo: grossa como varinha. De vez em quando assina o ar, com floreio
export const canetao = (c, b, L = 1) => {
  const A = c.mat(TERNO, 'couro'), O = c.mat(SOL, 'ouro'), V = c.mat(CORAL); c.torno(b, [[-11, .1, .1], [-10.8, 2.2, 2.2], [-9, 2.9, 2.9], [3, 3, 3], [3.2, 3.5, 3.5], [5.2, 3.5, 3.5], [5.4, 2.8, 2.8], [11, 2.2, 2.2], [11.2, 1.5, 1.5], [15.6, .5, .5], [15.8, .1, .1]].map(r => r.map(v => v * L)), { mat: A, g: 'caneta', lados: 14, pinta: (u, v) => v > .52 && v < .62 || v < .07 ? O : v > .83 ? (v > .92 ? V : O) : undefined });
  c.tubo(b, [[0, -10 * L, 2.8 * L], [0, -9.6 * L, 4.4 * L], [0, 0, 4 * L]], [[0, 1], [.9, 1], [1, 1.5]], { mat: O, g: 'clipe', lados: 6 });
};
const caneta = c => { const p = c.anim === 'parado' || c.anim === 'relaxa' ? [0, .06, .1, .06, 0, -.06, -.1, -.06][c.quadro % 8] : 0; canetao(c, filho(c.pega('D'), [0, 3.4, 0], rot(.3, 0, -.5 + p))); };
// a assinatura: um risco só, que se escreve e depois some
export const RISCO = (() => { const p = []; for (let i = 0; i <= 400; i++) { const k = i / 400, f = k < .74, a = k / .74, w = a * PI * 7, A = (a < .3 ? 7 : 3.4) - a * 1.4, X = f ? a * 24 + sin(w) * 2.4 : 23 - (k - .74) / .26 * 22, Y = f ? -A * .4 - cos(w) * A : 5.4 + sin((k - .74) / .26 * PI) * 2; const x = round(X), y = round(Y), u = p[p.length - 1]; if (!u || u[0] !== x || u[1] !== y) p.push([x, y]); } return p; })();
const assina = (T, x, y, t, b, op) => {
  if (op.anim !== 'parado' && op.anim !== 'relaxa' || op.obj === 0) return; const k = t % 10; if (k > 3.4 || cos(op.giro || 0) < -.1) return; const c = ossos(b, op), q = c.tela(vai(c.pega('D'), [0, 18, 0])), X = round(x + q[0] + 7), Y = round(y + q[1] - 13), n = floor(min(1, k / 1.5) * RISCO.length), some = k > 2.7;
  for (let i = 0; i < n; i++) { const [a, d] = RISCO[i]; if (some && (a + d * 2 & 3) < (k - 2.7) * 6) continue; T.px(X + a, Y + d, CORAL).px(X + a, Y + d + 1, '#d8404a'); }
};

// ---------- Crachá VIP do Bandejão: vai jogado para trás, com a cara de segunda-feira da própria pessoa
const cracha = c => {
  const t = c.tronco, md = c.med, fo = (c.folgaRoupa || 0) + .8, zb = -c.em(12)[1] - fo - 1.6, F = c.mat(CORAL, 'bfpano'), zf = c.em(19)[1] + fo, G = c.mat(SOL, 'ouro'), gira3 = ANDA.includes(c.anim) && (c.quadro % 8) > 3, w = onda(c) * .8 + c.bal[0] * .5;
  const a = [[-2.6, 7, zb - 1], [-6.4, 15, -c.em(15)[1] - fo - 1.8], [-(md.pes + 4.6), 22, -md.pes - fo * .7 - 1], [-(md.pes + 5.6), 27 + fo * .3, 1], [-md.pes - 1, 20.6, zf + 1.6], [0, 16.6, zf + 3], [md.pes + 1, 20.6, zf + 1.6], [md.pes + 5.6, 27 + fo * .3, 1], [md.pes + 4.6, 22, -md.pes - fo * .7 - 1], [6.4, 15, -c.em(15)[1] - fo - 1.8], [2.6, 7, zb - 1]];
  c.tubo(t, a, fio(1.9, 26, .8), { mat: F, g: 'cordao', lados: 7, ref: [1, 0, .2], pinta: (u, v) => floor(v * 40) % 4 === 0 ? c.mat('#ffd0c0') : undefined }); c.bola(t, [0, 6, zb - 1.6], [2, 1.7, 1.4], { mat: G, g: 'argola' });
  const v = c.v, pele = cha(c, PELES[v.pele]), cab = cha(c, (c.corPelo || CABELOS_COR[v.corCabelo][1])), P = cha(c, '#fffaf0'), K = cha(c, TINTA), R = cha(c, CORAL), Fd = cha(c, MENTA), b = filho(t, [w, -5, zb - 2.4], rot(.06 - abs(c.bal[2] || 0) * .02, PI, w * .03)), W = 8.4, H = 10.6;
  const S = gira3 ? null : ['.HHHHHHH.', 'HHHHHHHHH', 'HHPPPPPHH', 'HPPPPPPPH', 'HKKPPPKKH', 'PPKPPPKPP', 'PPPPPPPPP', 'PPPKKKPPP', '.PKPPPKP.', '..PPPPP..', '.TTTTTTT.', 'TTTTTTTTT'], M = { H: cab, P: pele, K, T: cha(c, TERNO) }, T1 = palavra('VIP'), T2 = palavra('VOLTO'), T3 = palavra('JA');
  c.placa(b, [[-W + 1, -H], [W - 1, -H], [W, -H + 1], [W, H - 1], [W - 1, H], [-W + 1, H], [-W, H - 1], [-W, -H + 1]], 1.6, { mat: c.mat(PAPEL), g: 'cartao', pinta: (u, z, i, Q) => { const [X, Y, Z] = Q.local(i, b); if (Z < .3) return; const no = (s, ax, ay) => s[floor(ay - Y)]?.[floor(X - ax)] === '#'; if (max(abs(X) - W, abs(Y) - H) > -1.1) return R; if (!S) return no(T2, -9 + .5, 5) || no(T3, -3.5, -1) ? K : P; if (Y > H - 3 && abs(X) < 2) return K; if (no(T1, -4.5, -3.8)) return R; if (abs(X) < 6 && Y < 7.4 && Y > -3) { const l = S[floor(7.6 - Y)]?.[floor(X + 4.5)]; return M[l] || Fd; } return P; } });
};

export default {
  'bf-terno': { slot: 'torso', monta: terno, mini: { y: 60, esc: 1 } },
  'bf-camisa': { slot: 'torso', monta: camisa, mini: { y: 60, esc: 1 } },
  'bf-gravata': { slot: 'pescoco', monta: gravata, mini: { y: 62, esc: 1.35 } },
  'bf-calca': { slot: 'pernas', monta: calca, mini: { y: 26, esc: 1, giro: .5 } },
  'bf-tenis': { slot: 'pes', monta: tenis, mini: { y: 12, esc: 1.3, giro: .8 } },
  'bf-oculos': { slot: 'olhos', monta: oculos, mini: { y: 92, esc: 1.35 } },
  'bf-relogio': { slot: 'pulso', monta: relogio, mini: { x: -18, y: 45, esc: 1.9, giro: .1 } },
  'bf-caneca': { slot: 'mao', pega: 1, monta: caneca, frente: vapor, mini: { x: 26, y: 48, esc: 1.35, giro: .1 } },
  'bf-notebook': { slot: 'mao', pega: 1, monta: notebook, mini: { x: 22, y: 54, esc: 1.25, giro: .1 } },
  'bf-caneta': { slot: 'mao', pega: 1, monta: caneta, frente: assina, mini: { x: 22, y: 54, esc: 1.6, giro: .1 } },
  'bf-cracha': { slot: 'costas', monta: cracha, mini: { y: 60, esc: 1.1, giro: PI } },
};
