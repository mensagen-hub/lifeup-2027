// Space Explorer: roupas. Lona fofa, anel de lata e remendo laranja. Em cada peça só uma coisa se mexe, devagar, e nada pisca.
// op.painel (0, 1, 2) gira as cores do traje. op.jato acende a mochila. op.embaca embaça o aquário.
import * as m from '../../boneco/moldes.js';
import { vai, filho, rot, soma, menos, norma, lerp, base, gira, meio } from '../../boneco/motor.js';
const { sin, cos, abs, min, max, PI, floor, sqrt, hypot } = Math, DOIS = [['E', -1], ['D', 1]], TAU = PI * 2;
export const COR = { lona: '#E9E4F6', laranja: '#FF9A5C', menta: '#7CF0C8', rosa: '#FFB5E0', roxo: '#5A4FA8', malha: '#6A5CE0', vidro: '#BFE6FF', lata: '#8F86C0', calca: '#D3CDEA' };
const K = COR, fase = c => (c.t ? c.t * 1.2 : (c.quadro % 8) / 8) * TAU, lim = (v, a, b) => max(a, min(b, v));
// gomo: perfil estofado entre v0 e v1. n almofadas, r(v) raio, alt volume. A costura fica funda
const gomos = (v0, v1, n, r, alt, por = 5) => { const L = []; for (let i = 0; i < n; i++) for (let j = 0; j < por; j++) { const f = j / por, v = lerp(v0, v1, (i + f) / n); L.push([v, r(v) + alt * sqrt(sin(f * PI))]); } L.push([v1, r(v1)]); return L; };
const costura = (v, v0, v1, n, k = .1) => { const f = ((v - v0) / (v1 - v0) * n % 1 + 1) % 1; return v > v0 && v < v1 && (f < k || f > 1 - k); };
// caixinha de quina redonda na frente de um osso (z para fora)
const caixa = (c, b, w, h, e, o) => c.torno(filho(b, [0, 0, 0], rot(PI / 2, 0, 0)), [[-.4, w - .3, h - .3, 4], [e * .6, w, h, 4], [e, w - .7, h - .7, 4], [e + .05, .1, .1, 4]], { lados: 20, ...o });
const mats = c => ({ lona: c.mat(K.lona), sulco: c.mat('#8d82c4'), sulco2: c.mat(K.lona, 'normal', { teto: 2 }), roxo: c.mat(K.roxo), roxoE: c.mat(K.roxo, 'normal', { teto: 1 }), lata: c.mat('#c9c6e8', 'metal'), lataE: c.mat(K.lata, 'metal', { teto: 1 }), lar: c.mat(K.laranja), larE: c.mat('#d8683c'), men: c.mat(K.menta), menE: c.mat('#3fae9c'), rosa: c.mat(K.rosa) });

/* ---------- Traje Astral Modular ---------- */
function traje(c, op) {
  const { lona, sulco, sulco2, roxo, roxoE, lata, lataE, lar, men, menE } = mats(c), t = c.tronco, md = c.med, w = fase(c), folga = 3.1;
  const Y0 = -6.4, Y1 = 21.4, n = 4, A = gomos(Y0, Y1, n, () => 0, 1.7).map(([y, g]) => { const a = c.em(y), p = c.em(16), q = y < 9 ? .55 : .2, sp = sin(w) * .14, dm = y > 18 ? (y - 18) * .5 : 0; return [y, lerp(a[0], max(a[0], p[0] * .96), q) + folga + g + sp - dm, lerp(a[1], max(a[1], p[1] * .96), q) + folga - .2 + g + sp - dm, 2.5, 0, a[2]]; });
  A.unshift([Y0 - .1, .1, .1, 2]); A.push([23.4, md.om * .74, md.zp + 1.4, 2.3, 0, -.3], [24.6, md.pes + 3.4, md.pes + 3, 2.2, 0, -.3], [24.7, .1, .1]);
  c.torno(t, A, { mat: lona, g: 'tronco', nome: 'roupa', lados: 26, li: 1, pinta: (u, v, i, P) => { const y = P.local(i, t)[1], a = abs(u); if (costura(y, Y0, Y1, n, .085)) return sulco; if (a > .205 && a < .295 && y < 17.6) return a < .216 || a > .284 ? sulco2 : lar; if (abs(a - .5) < .012) return sulco2; } });
  { const a = c.em(0), f = folga; c.torno(t, [[-2.6, a[0] + f, a[1] + f, 2.5, 0, a[2]], [-2, a[0] + f + 2.2, a[1] + f + 2.2, 2.5, 0, a[2]], [1.6, a[0] + f + 2.1, a[1] + f + 2.1, 2.5, 0, a[2]], [2.2, a[0] + f, a[1] + f, 2.5, 0, a[2]]], { mat: roxo, g: 'cinto', lados: 24, pinta: (u, v) => v < .24 || v > .8 ? roxoE : abs(abs(u) - .13) < .012 ? lata : undefined }); caixa(c, filho(t, [0, -.2, a[1] + a[2] + f + 1.6]), 4, 2.6, 1.8, { mat: lata, g: 'fivela' }); c.bola(t, [0, -.2, a[1] + a[2] + f + 3.6], [1.5, 1.5, .8], { mat: men, g: 'luzinha' }); }
  for (const [k, s] of DOIS) { const r = v => md.br * (.9 + v * .24) + 1.9, P = [[-.02, .1], [-.018, r(0) + .5], [.03, r(0) + 1.3], [.1, r(0) + 1.3], [.13, r(0) + .2], ...gomos(.17, .98, 5, r, 1.5).slice(0, -1), [.985, r(1) - 1.6], [1, r(1) * .4]];
    c.tubo(null, c.viaBraco(k), P, { mat: lona, g: 'manga' + k, nome: 'manga', lados: 16, ref: c.ref(), li: 1, pinta: (u, v) => v < .004 ? sulco : v < .115 ? (v < .03 || v > .095 ? lataE : lata) : costura(v, .17, .98, 5, .09) || v < .16 ? sulco : v > .68 && v < .8 ? (s < 0 ? lar : roxo) : undefined }); }
  { const p = [], R = md.pes + 6.2; for (let i = 0; i <= 18; i++) { const a = i / 18 * TAU; p.push([sin(a) * (R + 1), 23.4 - cos(a) * 1.2, cos(a) * R - .2]); } c.tubo(t, p, p.map((_, i) => [i / 18, 2.7, 2.2]), { mat: lata, g: 'anel', lados: 10, ref: [0, 1, 0], pinta: (u, v) => { const f = (v * 9 + .5) % 1; return f < .07 || f > .93 ? lataE : undefined; } }); c.torno(t, [[23.4, md.pes + 4.4, md.pes + 3.8], [27, md.pes + 2.2, md.pes + 2], [27.6, md.pes + 1.2, md.pes + 1.2], [27.7, .1, .1]], { mat: roxo, g: 'golinha', lados: 18, pinta: (u, v) => v > .8 ? roxoE : undefined }); }
  // peito: moldura com três encaixes. Mostrador, botões e sorriso
  const z = max(c.em(12)[1] + c.em(12)[2], c.em(9)[1] + c.em(9)[2]) + folga + 1, b = filho(t, [0, 12.6, z], rot(.05, 0, 0)), X = lim(md.pe * .74, 8.4, 11.4), q = op?.painel ?? 0, CO = [K.laranja, K.menta, K.rosa], ch = x => c.mat(x, 'chapado');
  caixa(c, b, X, 6.8, 1.6, { mat: roxo, g: 'moldura' });
  const mod = (i, x, y, W, H, sp, M) => { const o = filho(b, [x, y, 1.6]); caixa(c, o, W, H, 1.7, { mat: c.mat(CO[(i + q) % 3]), g: 'mod' + i, forte: 1 }); c.decalque({ osso: o, pos: [0, 0, 2.8], sprite: sp, mats: M, em: ['mod' + i], reto: 1, folga: 5 }); };
  mod(0, -X * .4, 0, X * .48, 5.4, ['.WWWWW.', 'WWWWWKW', 'WWWWKWW', 'WWWKWWW', 'WWWWWWW', '.WWWWW.'], { W: ch('#fffaf0'), K: ch('#e0405c') }); mod(1, X * .5, 2.9, X * .4, 2.5, ['A.B.B', 'A.B.B'], { A: ch('#fff6c8'), B: ch('#3f3580') }); mod(2, X * .5, -2.9, X * .4, 2.5, ['K...K', '.KKK.'], { K: ch('#5a2f8c') });
  // tubo de ar: sai do peito, passa por baixo do braço e entra nas costas
  { const e = c.em(8), rx = e[0] + folga + 3.2; c.tubo(t, [[X - 1.4, 8, z + 1.6], [X + 3, 3.4, z + 1.2], [rx + 1.4, 5.4, 3], [rx, 9, -5], [md.pe * .5, 13, -e[1] - folga - 2]], [...Array(29)].map((_, i) => [i / 28, i & 1 ? 1.35 : 1.9]), { mat: men, g: 'tubo', lados: 8, ref: [0, 1, 0], pinta: (u, v) => (v * 14 % 1) > .55 ? menE : undefined }); c.bola(t, [X - 1.6, 8.2, z + 1.4], [2.3, 2.3, 1.7], { mat: lata, g: 'bocal' }); }
  // costas: tampa de escotilha com volante, some debaixo da mochila
  { const o = filho(t, [0, 12, -c.em(12)[1] - folga - 1.2], rot(0, PI, 0)), g = filho(o, [0, 0, 0], rot(PI / 2, 0, 0)); c.torno(g, [[-.6, 7.4, 7.4], [1.2, 7.2, 7.2], [1.8, 6.4, 6.4], [1.9, .1, .1]], { mat: roxo, g: 'tampa', lados: 24, pinta: (u, v) => v > .34 ? undefined : roxoE }); c.torno(g, [[1.6, 4.8, 4.8], [2.8, 4.6, 4.6], [3, 3, 3], [2.4, 2.8, 2.8], [2.3, .1, .1]], { mat: lar, g: 'volante', lados: 20, pinta: (u, v) => v > .72 ? (abs(((u * 3) % 1 + 1) % 1 - .5) < .1 ? lar : roxoE) : undefined }); c.bola(o, [0, 0, 3], [1.5, 1.5, 1], { mat: men, g: 'volante2' }); }
  // bolso pela metade com o lanche
  { const o = filho(t, [-md.pe * .62, -2, c.em(1)[1] + c.em(1)[2] + folga + 2.4], rot(0, -.3, .06)); for (const [x, y, zz, a, e, mt] of [[-.4, 3.6, .3, .2, 1.4, c.mat('#D99A5C')], [.2, 3.4, 1.5, .1, .7, men], [.6, 2.8, 2.6, .05, 1.2, c.mat('#f0b878')]]) c.placa(filho(o, [x, y, zz], rot(0, 0, a)), [[-3.4, -3], [3.4, -3], [2.6, 2.9], [-2.5, 2.7]], e, { mat: mt, g: 'pao' + zz }); caixa(c, filho(o, [0, -.8, 1.4]), 4.8, 3.6, 2.4, { mat: lona, g: 'bolso', pinta: (u, v, i, P) => P.local(i, o)[1] > 1.4 ? lar : undefined }); }
}

/* ---------- Camiseta Mapa Estelar ---------- */
const MAPA = ['...Y............', '....a......y....', '.....a..........', '..o...aa........', '......WaaaaY....', '.....a......a..o', '.....a.......a..', '....Y....o...Y..', '....a........a..', 'y....a......a...', '.....WaaaaaaW...', '......a....a....', '.....Y......Y...'];
function camiseta(c) {
  const v = c.mat(K.rosa), w = fase(c), t = c.tronco, md = c.med, malE = c.mat(K.malha, 'normal', { teto: 1 }); m.blusa({ cor: K.malha, folga: 1.9, caimento: .95, compr: -5.4, manga: .46, boca: 1.2, golaCor: K.rosa, debrum: K.rosa, pinta: (u, q) => q < .062 ? v : q < .085 ? malE : undefined })(c);
  c.decalque({ osso: t, pos: [0, 9, 9.4 + md.bar * .6], sprite: MAPA, mats: { Y: c.mat('#fff8d0', 'neon'), W: c.mat(K.menta, 'neon'), o: c.mat(K.rosa, 'neon'), y: c.mat(K.rosa, 'neon'), a: c.mat('#c9c4ff', 'chapado') }, em: ['tronco'], so: 'roupa', folga: 14 });
  c.decalque({ osso: t, pos: [0, 10, -9], n: [0, 0, -1], tan: [-1, 0, 0], sprite: ['.....RRRR....A', '...RRRRRRRAAA.', '..RRRRRRRAAR..', '..RRRRRAARRR..', '..RRRAARRRRR..', '..AAARRRRRRR..', 'AAARRRRRRRR...', 'A....RRRR.....'], mats: { R: v, A: c.mat(K.menta, 'neon') }, em: ['tronco'], so: 'roupa', folga: 14 });
  // bolso com a caneta que não aceita a gravidade
  const o = filho(t, [md.pe * .52, 15.6, c.em(15)[1] + 2.6], rot(-.1, .34, 0)); caixa(c, o, 3.3, 3.2, .8, { mat: c.mat(K.malha, 'normal', { contraste: 1.1 }), g: 'bolso', pinta: (u, q, i, P) => P.local(i, o)[1] > 1.7 ? v : undefined });
  const y = 5 + sin(w) * 1.1, x = 1.4 + cos(w) * .7, ca = filho(o, [x + 1, y + 2.4, 3.4], rot(.1, 0, -.5 + sin(w) * .12)); c.tubo(o, [[0, 1.6, 1.4], [-1.6, 3.4, 3.2], [x - 1, y - .6, 3.4]], [[0, .45], [.5, .45], [1, .45]], { mat: c.mat('#fff7e8', 'normal', { teto: 4 }), g: 'fio', lados: 5 }); c.torno(ca, [[-4.4, .1, .1], [-3, 1, 1], [-2.8, 1.3, 1.3], [3.6, 1.3, 1.3], [3.8, 1.5, 1.5], [5, 1.3, 1.3], [5.2, .1, .1]], { mat: c.mat(K.laranja), g: 'caneta', lados: 8, pinta: (u, q) => q < .16 ? c.mat('#fff7e8') : q > .78 ? c.mat(K.roxo) : undefined });
}

/* ---------- Calça de Expedição Lunar ---------- */
function calca(c) {
  const { sulco, roxo, lata, lar, larE, men, rosa } = mats(c), md = c.med, q = c.quadril, pano = c.mat(K.calca), sulco2 = c.mat(K.calca, 'normal', { teto: 2 }), h = c.em(-2), e = c.em(5), w = fase(c);
  c.torno(q, [[-9.4, md.qu * .5, md.zq * .7, 2.2], [-6.4, h[0] + 1.4, h[1] + 1.4], [-3, h[0] + 2.4, h[1] + 2.4, 2.5, 0, h[2]], [1, h[0] + 1.8, h[1] + 1.9, 2.5, 0, h[2]], [2.4, e[0] + 1.6, e[1] + 1.6, 2.5, 0, e[2]], [3, e[0] + 2.2, e[1] + 2.2, 2.5, 0, e[2]], [5.6, e[0] + 2, e[1] + 2, 2.5, 0, e[2]], [6, e[0] + 1, e[1] + 1, 2.5, 0, e[2]], [6.1, .1, .1]], { mat: pano, g: 'perna', nome: 'bacia', lados: 22, forte: 3, pinta: (u, v) => v > .8 ? (abs(u) < .03 ? lata : roxo) : v > .765 ? sulco : abs(u) < .009 && v > .3 ? sulco2 : undefined });
  for (const [k, s] of DOIS) { const r = v => md.pr * (.88 + v * .24) + 1.2, V = c.viaPerna(k), P = [[-.03, .1], [-.028, r(0) + 1.4], [.03, r(0) + 1.9], [.09, r(0) + 1.2], [.12, r(0) + .3], ...gomos(.13, .4, 2, r, 1.5), ...gomos(.415, .56, 1, r, .6, 4), ...gomos(.575, .96, 3, r, 1.7), [1, r(1) * .8]];
    c.tubo(null, V, P, { mat: pano, g: 'perna', nome: 'perna' + k, lados: 18, ref: c.ref(q), li: 1.1, forte: 2.4, pinta: (u, v) => v < .11 ? (v < .012 || v > .085 ? sulco : abs(v - .045) < .018 ? lar : roxo) : costura(v, .13, .4, 2, .085) || costura(v, .575, .96, 3, .08) || abs(v - .408) < .01 || abs(v - .568) < .01 ? sulco : abs(u * s - .25) < .035 && v > .57 ? lar : undefined });
    // joelheira de disco com lanterninha, sempre acesa
    const l = c.lado[k], up = norma(menos(l.quad, l.torn)), f0 = gira(q.R, [0, 0, 1]), d = f0[0] * up[0] + f0[1] * up[1] + f0[2] * up[2], fr = norma(soma(f0, up, -d)), kb = { R: base(fr, up), p: soma(l.joe, fr, md.pr * .7 + 1.6) }, a = md.pr;
    c.torno(kb, [[-2.4, a + .6, a + .8], [.4, a + .4, a + .6], [1.8, a - .6, a - .4], [2.8, a * .55, a * .55], [3, .1, .1]], { mat: lar, g: 'joelho' + k, lados: 18, forte: 1.2, pinta: (u, v) => v < .4 ? larE : undefined }); c.torno(kb, [[2, 2.9, 2.9], [3.4, 2.7, 2.7], [4.2, 1.7, 1.7], [4.4, .1, .1]], { mat: c.mat('#fff2b0', 'neon'), g: 'luzj' + k, lados: 12, pinta: (u, v) => v < .45 ? lata : undefined }); }
  // chaveiro de planeta que boia na ponta do cordão, na frente do quadril
  const x = c.em(-1)[0] * .56, z = c.em(-1)[1] + 6, Y = -9 + sin(w) * .8; c.tubo(q, [[x, 3, z - 3.4], [x + 1.6, -2, z - 1], [x, Y + 3, z]], [[0, .7], [.5, .7], [1, .7]], { mat: c.mat('#fff7e8', 'normal', { teto: 4 }), g: 'cordinha', lados: 5 }); c.bola(q, [x, Y, z], [3.6, 3.6, 3], { mat: men, g: 'chav' }); c.tubo(q, [[x - 6, Y - 1.6, z + .6], [x, Y - .8, z + 4], [x + 6, Y + 1.8, z + .6]], [[0, .5], [.5, 1.1], [1, .5]], { mat: rosa, g: 'chav2', lados: 6, ref: [0, 1, 0] });
}

/* ---------- Botas de Baixa Gravidade ---------- */
function botas(c) {
  const { roxo: sola, roxoE: solaE, sulco, lar, menE } = mats(c), casco = c.mat(K.lona, 'normal', { contraste: 1.1 }), luz = c.mat(K.menta, 'neon'), w = fase(c), cai = ['pulo', 'nivel', 'festa'].includes(c.anim) ? 1 : 0;
  for (const [k, s] of DOIS) { const b = c.lado[k].pe, pr = c.med.pr, g = 'tenis' + k, V = c.viaPerna(k), e = .98 + c.med.br * .014, W = a => a.map(r => [r[0], r[1] * e, r[2] * e, r[3], 0, r[5] || 0]);
    c.torno(b, W([[.1, 5.4, 10.4, 2.4, 0, 2.4], [.5, 6.2, 11.4, 2.4, 0, 2.4], [1.4, 6, 11.2, 2.4, 0, 2.4], [1.5, .1, .1, 2, 0, 2]]), { mat: luz, g: g + 'luz', lados: 20, semLinha: 1 }); // almofada de luz: a sola não encosta no chão
    c.torno(b, W([[1.9, 7, 12.8, 2.6, 0, 2.4], [2.4, 8.6, 14.8, 2.6, 0, 2.5], [4.4, 9, 15.4, 2.6, 0, 2.6], [6, 8.6, 14.8, 2.6, 0, 2.5], [6.1, .1, .1, 2]]), { mat: sola, g: g + 's', lados: 24, pinta: (u, v) => v < .72 && (floor(u * 22 + 40) & 1) ? solaE : v > .74 && v < .9 ? c.mat('#8f84dc') : undefined });
    c.torno(b, W([[5, 7.8, 13.6, 2.5, 0, 2.2], [7.6, 8.4, 14, 2.4, 0, 2.2], [10.6, 8.2, 12.8, 2.3, 0, 1.4], [13.2, 7.2, 9.6, 2.2, 0, -.6], [15.4, 6.4, 7, 2.1, 0, -2.6], [17, 6, 6.2, 2, 0, -3.4], [17.1, .1, .1]]), { mat: casco, g, lados: 24, li: 1.2, pinta: (u, v, i, P) => { const [x, y, z] = P.local(i, b), a = abs(x); if (y < 6.8) return sulco; if (z > 4) { const q = z + (y - 6) * .5; if (q > 13.5) return q < 15.2 ? sulco : lar; if (a < 2.6 && z < 12 && z > 5) return (floor(z * .8) & 1) ? sulco : undefined; } return z < -4 && a < 3 ? lar : undefined; } });
    const rc = v => pr * .86 + 1.3 + v * 7, Q = [[-.1, 5.8], ...gomos(-.04, .3, 2, rc, 1.5), [.305, rc(.3) + .8], [.33, rc(.3) + 1.4], [.36, rc(.3) + .9], [.362, .1]]; c.tubo(null, V, Q, { mat: casco, g, nome: 'cano', lados: 18, ref: c.ref(), li: 1, forte: 3, pinta: (u, v) => v > .985 ? sulco : v > .86 ? lar : costura(v * .462 - .1, -.04, .3, 2, .1) ? sulco : undefined });
    // anel solto em volta do tornozelo: sobe e desce devagar, achata na queda
    const o = filho({ R: c.raiz.R, p: meio(V[0], V[1], (.13 + sin(w + s) * .025 - cai * .07)) }, [0, 0, 0], rot(.2, 0, s * .16)), R = 13.4 * e, T = []; for (let i = 0; i <= 20; i++) { const a = i / 20 * TAU; T.push([sin(a) * R, 0, cos(a) * R]); } c.tubo(o, T, T.map((_, i) => [i / 20, 1.25, 1.5]), { mat: c.mat(K.menta), g: 'anel' + k, lados: 8, ref: [0, 1, 0], forte: 1.5, pinta: u => abs(u) < .16 ? menE : undefined }); }
}

/* ---------- Capacete Aquário ---------- */
function capacete(c, op) {
  const { lar, larE, lata } = mats(c), h = c.cabeca, w = fase(c), R = 27.4, br = c.mat('#ffffff', 'chapado'), emb = op?.embaca ?? ['triste', 'cochilo', 'suspiro'].includes(c.anim);
  c.bola(h, [0, 2, 0], [R, R, R - .4], { mat: c.mat('#8fb8ea', 'chapado'), g: 'vidro', vidro: .08, brilho: 0 });
  // dois brilhos presos ao olhar, não à cabeça: a bolha gira e eles ficam
  const O = { R: [1, 0, 0, 0, 1, 0, 0, 0, 1], p: vai(h, [0, 2, 0]) }, arco = (a0, a1, r, g) => { const p = [], n = 8; for (let i = 0; i <= n; i++) { const a = lerp(a0, a1, i / n); p.push([cos(a) * R * .8, sin(a) * R * .8, R * .62]); } c.tubo(O, p, p.map((_, i) => [i / n, max(.3, r * sqrt(sin(lerp(.12, .88, i / n) * PI)))]), { mat: br, g, vidro: .95, brilho: 0, lados: 7, ref: [0, 0, 1] }); }; arco(1.98, 2.72, 1.9, 'br1'); arco(2.94, 3.14, 1.5, 'br2');
  if (emb) { const ou = (x, y) => hypot(abs(x) - 2.6, y - 2.4) < 1.1 || abs(hypot(x, y - .4) - 4) < .8 && y < -1; c.pano(O, (u, v) => { const a = u * 2 * 1.15, y = -8.6 + sin(u * 11) * 1.2 - v * 11, r = sqrt(max(0, (R + .4) ** 2 - y * y)); return [sin(a) * r, y, cos(a) * r]; }, 8, 18, { mat: c.mat('#eef4ff', 'chapado'), g: 'bafo', vidro: .62, brilho: 0, pinta: (u, v) => ou(u * 48 - 13, 7.4 - v * 12) ? c.mat('#8ea6d8', 'chapado') : undefined }); }
  c.torno(h, [[-22.6, 12, 11.4], [-22, 16.4, 15.8], [-18.8, 19, 18.4], [-17.4, 18.6, 18], [-17, 16.6, 16]], { mat: lar, g: 'aro', lados: 28, pinta: (u, v) => v > .86 || v < .16 ? larE : abs(((u * 10 + .5) % 1 + 1) % 1 - .5) < .07 && v > .4 && v < .7 ? lata : undefined });
  for (const s of [-1, 1]) c.torno(filho(h, [s * (R - .8), 0, -1], rot(0, 0, -s * PI / 2)), [[-2, 6.4, 6.4], [1.4, 6.6, 6.6], [2.4, 5.8, 5.8], [2.5, 3.8, 3.8], [4.4, 3.6, 3.6], [4.8, 2.8, 2.8], [4.9, .1, .1]], { mat: lar, g: 'orelha' + s, lados: 16, pinta: (u, v) => v > .55 ? lata : v < .2 ? larE : undefined });
  c.tubo(h, [[R + 1, 5, -1], [R + 2.4, 15, -2], [R + 1 + sin(w) * .7, 27, -3]], [[0, 1.3], [.3, .8], [1, .7]], { mat: lata, g: 'antena', lados: 6, ref: [0, 0, 1] }); c.bola(h, [R + 1 + sin(w) * .8, 29, -3], [2.8, 2.8, 2.8], { mat: c.mat(K.menta, 'neon'), g: 'antena2' });
}

/* ---------- Mochila de Impulso ---------- */
function mochila(c, op) {
  const { lona: casco, sulco2: casE, men, lar, larE, lata, roxo } = mats(c), latE = c.mat(K.lata, 'metal'), pap = c.mat('#fff7e8'), t = c.tronco, md = c.med, w = fase(c), b = filho(t, [0, 0, -c.em(12)[1] - 5.6 - (c.folgaRoupa || 0)]), jato = op?.jato ?? ['pulo', 'nivel', 'festa', 'se-festa'].includes(c.anim), X = max(8.6, md.om * .62);
  c.torno(b, [[-1.4, .1, .1, 3.2], [-1, X - 2.4, 4.4, 3.2], [1.4, X - .4, 6, 3.2], [16, X - .6, 6, 3.2], [19.4, X - 3, 4.6, 3], [19.6, .1, .1]], { mat: casco, g: 'casco', lados: 22, pinta: (u, v, i, P) => { const [x, y, Z] = P.local(i, b); if (Z < 0) { const a = abs(x * .8 - (y - 9)), d = abs(x * .8 + (y - 9)); if (hypot(x, y - 9) < 7.4 && min(a, d) < 1.5) return min(a, d) > 1 ? larE : lar; } return y < 1 ? roxo : abs(y - 16.4) < .5 ? casE : undefined; } }); // fita em cruz
  c.torno(filho(b, [0, 9, -5.8], rot(-PI / 2, 0, 0)), [[-.4, 3.4, 3.4], [1, 3.2, 3.2], [1.6, 2.2, 2.2], [1.7, .1, .1]], { mat: lata, g: 'valvula', lados: 14, pinta: (u, v) => v > .8 ? c.mat(K.rosa) : undefined });
  for (const s of [-1, 1]) { const o = filho(b, [s * (X + 2.4), 1, -.6], rot(0, 0, -s * .09)), T = 30; // tanque que passa do ombro
    c.torno(o, [[-2, .1, .1], [-1.6, 3, 3], [0, 5, 5], [2, 6, 6], [T - 5, 6, 6], [T - 2, 5, 5], [T, 2.8, 2.8], [T + .4, 1.8, 1.8], [T + 2.6, 1.8, 1.8], [T + 2.8, .1, .1]], { mat: men, g: 'tanque' + s, lados: 18, li: 1.1, pinta: (u, v, i, P) => { const y = P.local(i, o)[1], q = abs(y - (y < 14 ? 7 : 21)); return y > T ? lata : q < 1.8 ? (q > 1.2 ? larE : lar) : y > 12.2 && y < 15.8 && abs(((u * 9) % 1 + 1) % 1 - .5) < .28 ? pap : undefined; } });
    c.torno(o, [[-8.4, 5.4, 5.4], [-7.6, 5.2, 5.2], [-5, 3.6, 3.6], [-2.6, 2.2, 2.2], [-1, 2.6, 2.6], [-.9, .1, .1]], { mat: latE, g: 'sino' + s, lados: 16, pinta: (u, v) => v < .12 ? lata : v > .7 ? roxo : undefined });
    if (jato) { const L = 18 + sin(w) * 1.4, f1 = c.mat('#ff7a4a', 'chapado'), f2 = c.mat('#ffc65a', 'chapado'), f3 = c.mat('#fffbe0', 'chapado'); c.mecha(o, [[0, -7.4, 0], [.4, -7.4 - L * .5, 0], [0, -7.4 - L, 0]], 4.9, .95, { mat: f1, g: 'fogo' + s, gota: [[0, .72], [.22, 1], [.6, .66], [1, .05]], semLinha: 1, pinta: (u, v, i, P) => { const q = P.base.nz[i] - v * .42; return q > .56 ? f3 : q > .26 ? f2 : undefined; } }); } }
  m.alcas(c, roxo);
}

/* ---------- Luvas de Escotilha ---------- */
function luvas(c) {
  const { lar: bo, larE: boE, lata, lataE, lona } = mats(c);
  for (const [k] of DOIS) { const l = c.lado[k]; if (l.forma === 'some') continue; const r = c.med.br * .84 + 1.6, q = l.palma || 1, e = .9 + c.med.br * .035;
    c.torno(l.ante, [[-2.4, r * .9, r * .9], [-1.6, r + .4, r + .4], [.4, r + 1, r + 1], [.8, r + 2.6, r + 2.6], [4.4, r + 2.8, r + 2.8], [4.9, r + 1.4, r + 1.4], [8.4, r + 2, r + 2], [9.2, r + 1.6, r + 1.6], [9.3, .1, .1]], { mat: bo, g: 'luva' + k, lados: 18, pinta: (u, v) => v > .3 && v < .62 ? (abs(((u * 8) % 1 + 1) % 1 - .5) < .12 ? lataE : lata) : v > .9 ? boE : undefined });
    c.bola(l.mao, [0, 3.6 * e, -1.6 * e * q], [4.8 * e, 4.8 * e, 3.4 * e], { mat: bo, g: 'dorso' + k, forte: .4 }); c.bola(l.mao, [0, 4 * e, -4.6 * e * q], [2.6 * e, 2.6 * e, e], { mat: lona, g: 'placa' + k }); }
}

/* ---------- Sanduíche Gravitacional ---------- */
function lanche(c) {
  const { men } = mats(c), b = c.pega('D'), w = fase(c), O = { R: c.raiz.R, p: soma(soma(b.p, [0, 14.6, 0]), gira(c.raiz.R, [5, 0, 3])) }, abre = .5 + .5 * sin(w), pao = c.mat('#D99A5C'), miolo = c.mat('#ffe6b4'), tom = c.mat('#ff6a5a');
  const L = [[pao, 9.6, 2.6], [c.mat('#8fd86a'), 10.6, .8], [c.mat('#ff9ab8'), 9.4, 1.3], [men, 10.2, 1.3], [tom, 8.6, 1.1], [pao, 9.6, 2.6]]; // as fatias se afastam e se encaixam, e só isso se mexe
  L.forEach(([mt, r, e], i) => { const f = filho(O, [0, (i - 2.5) * (2.5 + abre * 1.1), 0], rot(.4 + PI / 2, 0, 0)); c.placa(f, i === 1 ? [[-r, -r * .6], [-r * .3, -r * .8], [r * .4, -r * .56], [r, -r * .7], [r * .5, r * .2], [0, r], [-r * .6, r * .1]] : [[-r, -r * .62], [r, -r * .62], [0, r * .9]], e, { mat: mt, g: 'fatia' + i, chanfro: .4, pinta: mt === pao ? (u, v, k, P) => { const [x, y, z] = P.local(k, f); return y > -r * .44 && abs(x) < (r * .74 - y) * .56 && abs(z) > e * .4 ? miolo : undefined; } : undefined }); });
  c.torno(O, [[-12.6, .1, .1], [-12.2, 4.4, 3.8], [-7, 9, 7.6], [-6.8, 8.6, 7.2]], { mat: c.mat(K.vidro), g: 'plast', vidro: .3, brilho: 0, lados: 14 });
  const y = 2.5 * (2.5 + abre * 1.1); c.tubo(O, [[0, y, 0], [0, y + 7, 1]], [[0, .5], [1, .5]], { mat: c.mat('#fff0d0'), g: 'palito', lados: 5 }); c.bola(O, [0, y + 7.4, 1.2], [2.2, 2, 2.2], { mat: c.mat('#6fb84a'), g: 'azeitona' }); c.bola(O, [.6, y + 7.6, 3], [.8, .8, .6], { mat: tom, g: 'azeitona2' });
}

/* ---------- Luneta de Bolso ---------- */
function luneta(c) {
  const { roxo: rx, roxoE: rxE } = mats(c), b = c.pega('D'), w = fase(c), ab = .55 + .45 * sin(w), lat = c.mat('#E8B45A', 'ouro'), O = filho({ R: c.raiz.R, p: b.p }, [0, 0, 1.4], rot(.42, 0, -.62)), s1 = 7, s2 = s1 + 5 + ab * 4, s3 = s2 + 4 + ab * 4.6;
  c.torno(O, [[-9, .1, .1], [-8.8, 3.6, 3.6], [-7.8, 3.8, 3.8], [-7, 2.7, 2.7], [-6, 3, 3], [s1 - .8, 3.5, 3.5], [s1 - .7, 4.2, 4.2], [s1 + .8, 4.2, 4.2], [s1 + .9, .1, .1]], { mat: rx, g: 'tubo1', lados: 16, pinta: (u, v) => v < .16 || v > .9 ? lat : v > .3 && v < .82 && abs(((v * 7 + u * 2) % 1 + 1) % 1 - .5) < .14 ? rxE : undefined });
  c.torno(O, [[s1 - 3, 4.3, 4.3], [s2 - .9, 4.3, 4.3], [s2 - .8, 5.2, 5.2], [s2 + .8, 5.2, 5.2], [s2 + .9, .1, .1]], { mat: lat, g: 'tubo2', lados: 16, pinta: (u, v) => v > .8 ? c.mat('#b8782e', 'ouro') : undefined });
  c.torno(O, [[s2 - 3, 5.2, 5.2], [s3 - 2, 5.6, 5.6], [s3 - 1.8, 6.8, 6.8], [s3 + .9, 7, 7], [s3 + 1, 5.6, 5.6], [s3 + .4, .1, .1]], { mat: rx, g: 'tubo3', lados: 18, pinta: (u, v) => v > .9 ? c.mat(K.menta) : v > .56 ? lat : undefined });
  c.bola(O, [0, s3 + .8, 0], [5.4, 1.8, 5.4], { mat: c.mat(K.menta, 'vidro'), g: 'lente' }); c.bola(O, [-1.8, s3 + 2.2, 1.8], [1.2, .7, 1.2], { mat: c.mat('#ffffff', 'chapado'), g: 'lente' });
}

export default {
  'se-traje': { slot: 'torso', monta: traje }, 'se-camiseta': { slot: 'torso', monta: camiseta }, 'se-calca': { slot: 'pernas', monta: calca }, 'se-botas': { slot: 'pes', monta: botas },
  'se-capacete': { slot: 'cabeca', touca: 6.4, monta: capacete, mini: { x: 3, y: 103, esc: .74 } }, 'se-mochila': { slot: 'costas', vivo: 1, monta: mochila },
  'se-luvas': { slot: 'pulso', mini: { x: -15, y: 47, esc: 1.7, giro: .3 }, luva: { cor: K.laranja, tipo: 'normal' }, monta: luvas }, 'se-lanche': { slot: 'mao', pega: 1, vivo: 1, monta: lanche, mini: { x: 14, y: 66, esc: 1.2, giro: .1, quadro: 6 } }, 'se-binoculo': { slot: 'mao', pega: 1, vivo: 1, monta: luneta, mini: { x: 20, y: 58, esc: 1.2, giro: .1 } },
};
