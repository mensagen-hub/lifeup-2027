// Dragon Master: roupas. Tudo respira pelo quadro da pose (laço de 8), então cada quadro é pintado uma vez e guardado.
// Com op.t (segundos) as peças de tempo longo andam devagar; sem ele, fazem o laço curto.
import * as m from '../../boneco/moldes.js';
import { vai, filho, rot, soma, menos, norma, lerp, base, gira, meio } from '../../boneco/motor.js';
import { escama } from './escama.js';
const { sin, cos, abs, min, max, PI, floor, round, sqrt } = Math, DOIS = [['E', -1], ['D', 1]], TAU = PI * 2;
export const COR = { jade: '#4fb79a', escama: '#2e7f8f', menta: '#7fe0c8', coral: '#ff8a5c', creme: '#fcebd9', couro: '#8f4a4a', vinho: '#7a2f6b', cereja: '#f28bb0', fogo: '#ffd98a', roxo: '#5a3f78' };
const K = COR, fase = c => (c.t ? c.t * 1.2 : (c.quadro % 8) / 8) * TAU, rumo = c => Math.atan2(c.raiz.R[2], c.raiz.R[0]);

// materiais de escama: jade que esquenta para laranja do lado da luz
export function couraca(c, o = {}) {
  const e = o.base || K.escama, M = { f: c.mat(e, 'normal', { teto: 1 }), a: c.mat(e, 'normal', { contraste: 1.15 }), b: c.mat(o.meio || '#3a9a94', 'normal', { contraste: 1.15 }), q: c.mat('#e9806a', 'normal', { contraste: 1.15 }), ra: c.mat(o.beira || K.menta), rb: c.mat('#b4f2d8'), rq: c.mat('#ffc48f') };
  const g = rumo(c), w = fase(c);
  return (X, Y, n, solto = 0) => { const [p, k, r] = escama(X, Y); if (!p) return M.f; const th = (k + .5) / n * TAU + g, luz = -sin(th) * .75 + cos(th) * .25 + (r % 3) * .06 + sin(w - r * .8) * .16 + solto; return p === 2 ? luz > .62 ? M.rq : luz > -.1 ? M.rb : M.ra : luz > .62 ? M.q : luz > .1 ? M.b : M.a; };
}
// placa curva que abraça um osso: ang = para onde olha, ab = abertura, ponta para baixo como escama grande
function telha(c, b, { ang = 0, ab = 1.5, r0, r1, y0, y1, bico = 5, mat, forro, beira, g, veio }) {
  const f = d => (u, v) => { const a = ang + u * 2 * ab, q = (u * 2) ** 2, R = lerp(r0, r1, v ** .8) - d - q * v * 1.2; return [sin(a) * R, lerp(y0, y1 - bico * (1 - q) ** 1.3 * 1, v), cos(a) * R]; };
  c.pano(b, f(0), 7, 12, { mat, g, forte: 1.2, pinta: (u, v) => { const bd = v > .8 || abs(u) > .44; return bd ? beira : veio && abs(u) < .035 && v > .2 ? veio : undefined; } }); if (forro) c.pano(b, f(1.1), 5, 10, { mat: forro, g });
}
const couro = (c, o) => c.mat(K.couro, 'couro', o);

/* ---------- Armadura de Escama Trocada ---------- */
function armadura(c) {
  const t = c.tronco, md = c.med, esc = couraca(c), cr = c.mat(K.creme), crE = c.mat(K.creme, 'normal', { teto: 2 }), co = couro(c), coE = couro(c, { teto: 1 }), osso = c.mat('#fff3e2'), w = fase(c);
  // túnica do forro, manga até o cotovelo
  m.blusa({ cor: K.creme, manga: .66, folga: 1.5, caimento: .2, compr: -6, gola: 0, boca: .8 })(c);
  // peitoral em V
  const A = c.aneis(4.6, 23, 2.6, .25); A.forEach((a, i) => { const k = a[0] / 23; a[1] += sin(w - k * 4) * .22; a[2] += .5 + sin(w - k * 4) * .3; }); A.unshift([4.4, .1, .1, 2]); A.push([24.2, md.pes + 4.2, md.pes + 3.6, 2.3, 0, -.2]);
  const n = 14, H = 19.8; c.torno(t, A, { mat: c.mat(K.escama), g: 'peitoral', lados: 28, pinta: (u, v, i, P) => {
    const [x, y, z] = P.local(i, t), a = abs(x), fr = z > 0; if (fr && y > 12.4 + a * 1.05) return y < 14.6 + a * 1.05 ? co : y > 19.8 && a < 4.6 ? c.mPele : abs(a - (y - 12) * .32) < .6 ? crE : cr;
    const q = fr ? x * .72 + y - 11 : -x * .72 + y - 11; if (abs(q) < 2.3) return abs(q) > 1.5 ? coE : co; // tira do ombro ao quadril
    return esc(u * n, v * H / 4.1, n); } });
  // escama-mestra no peito: fecho da tira
  const zp = c.em(13)[1] + c.em(13)[2] + 3; c.torno(filho(t, [-1.2, 11.6, zp], rot(PI / 2 - .1, 0, 0)), [[-.6, .1, .1], [-.4, 3.6, 3.8, 2.2], [.8, 3.2, 3.4, 2.2], [1.7, 1.6, 1.8, 2], [1.9, .1, .1]], { mat: c.mat('ouro', 'ouro'), g: 'fecho', lados: 14 }); c.bola(t, [-1.2, 11.6, zp + 1.6], [1.8, 2, 1.2], { mat: c.mat(K.menta, 'vidro'), g: 'joia' });
  // cinto e saiote de escamas grandes
  const e = c.em(3); c.torno(t, [[1, e[0] + 1.6, e[1] + 1.8, 2.5, 0, e[2]], [1.6, e[0] + 2.9, e[1] + 3.1, 2.5, 0, e[2]], [5, e[0] + 2.9, e[1] + 3.1, 2.5, 0, e[2]], [5.6, e[0] + 1.6, e[1] + 1.8, 2.5, 0, e[2]]], { mat: co, g: 'cinto', lados: 22, pinta: (u, v) => abs(u) < .035 ? osso : v < .2 || v > .84 ? coE : undefined });
  const h = c.em(-3), sent = max(0, (max(c.lado.D.joe[1], c.lado.E.joe[1]) - c.quadril.p[1] + 12) * .06);
  for (const [i, g] of [[0, .52], [1, -.52], [2, 1.55], [3, -1.55], [4, 2.6], [5, -2.6]]) { const fr = cos(g) > .2, b = filho(c.quadril, [sin(g) * (h[0] + .6), 1.6, cos(g) * (h[1] + 1) + h[2]], rot(0, g, 0)), abre = fr ? .16 + sent * 1.1 : .2 + abs(c.bal[0]) * .02, q = filho(b, [0, 0, 0], rot(-abre, 0, 0)), L = fr ? 14 : 12.4, vira = i % 2 ? 1 : 0;
    c.pano(q, (u, v) => { const k = (u * 2) ** 2; return [u * 2 * lerp(5.2, 6.4, min(1, v * 1.6)), -v * (L - k * k * 5), 1.2 - k * 1.5 + sin(v * 3) * .5]; }, 6, 9, { mat: c.mat(K.escama), g: 'saiote' + (i % 2) + (fr ? 'f' : 't'), forte: 1.4, pinta: (u, v) => v > .86 || abs(u) > .44 ? c.mat(K.menta) : esc((u + .5) * 2.5 + i * 3 + vira * .5, 20 - v * 3.2, n) }); }
  // ombreira: só no lado esquerdo, três placas em cascata e um chifre
  { const l = c.lado.E, u = norma(menos(l.cot, l.omb)), b = { R: base([-u[0], -u[1], -u[2]], c.ref()), p: vai(t, [-(md.om - 1), m2(c), 0]) }, r = md.br + 4.2, G = rumo(c), cores = [c.mat('#48b8a4', 'normal', { contraste: 1.2 }), c.mat('#37979a', 'normal', { contraste: 1.2 }), c.mat(K.escama, 'normal', { contraste: 1.2 })], bei = c.mat('#c8f6e0'), veio = c.mat('#1f5f74');
    for (let i = 2; i >= 0; i--) telha(c, b, { ang: -PI / 2 + .12, ab: 1.75, r0: r - 1.6 + (i ? .4 : -2.4), r1: r + 3.8 - i * 1.1, y0: 3.4 - i * 4.4, y1: -3.2 - i * 4.8, bico: 4.6, mat: cores[i], forro: coE, beira: i === 0 && G > .5 ? c.mat('#ffc48f') : bei, g: 'omb' + i, veio });
    c.bola(b, [-1, 1.8, 0], [r - .2, 3.8, r - .4], { mat: cores[0], g: 'omb0' });
    for (const [x, y, z, L] of [[-r * .5, 3.6, 3.4, 9], [-r * .7, 2.6, -2.6, 11]]) c.mecha(b, [[x, y, z], [x - L * .55, y + L * .35, z * 1.1], [x - L * .78, y + L * 1.05, z * 1.1]], 2.3, .9, { mat: osso, g: 'chifre', gota: [[0, 1], [.5, .72], [1, .05]], pinta: (u2, v) => v < .16 ? c.mat('ouro', 'ouro') : undefined }); }
  // braceiras de couro com tira
  for (const [k] of DOIS) { const p = c.lado[k].ante, q = md.br + .9, esq = k === 'E'; c.torno(p, [[.6, q - .5, q - .5], [1.2, q, q], [9.4, q + 1.3, q + 1.3], [10.2, q + .9, q + .9], [10.3, .1, .1]], { mat: esq ? c.mat(K.escama) : co, g: 'braceira' + k, lados: 12, pinta: (x, v) => v > .86 || v < .1 ? (esq ? c.mat(K.menta) : coE) : esq ? esc(x * 6 + 40, v * 2.6 + 3, 6, -.5) : abs(((v * 3.2) % 1) - .5 + (abs(((x * 2 + 1) % 1) - .5) - .25) * .5) < .16 ? cr : undefined }); }
}
const m2 = c => 20.4;

/* ---------- Quimono do Vale ---------- */
const NUVEM = ['.......aaa........', '.....aabbbaa......', '..aaabbaaabbaaa...', '.abbbbabbbabbbba..', 'aabaabbbabbbaabbaa', '.aaaaaaaaaaaaaaaa.', '....ccccccccc.....'].map(l => l.padEnd(24, '.'));
const estampa = (c, X, Y) => { const a = c.t ? c.t * 1.2 : sin(fase(c)) * .9, r = floor(Y / 13), q = Y - r * 13 | 0, x = (((X + a + r * 11 + (r % 2) * 3) % 24) + 24) % 24 | 0, l = NUVEM[6 - q + 2]?.[x]; return l === 'a' ? c.mat(K.jade) : l === 'b' ? c.mat('#a5e2cb') : undefined; };
function quimono(c) {
  const t = c.tronco, md = c.med, cor = K.creme, mt = c.mat(cor), gola = c.mat(K.jade), golaE = c.mat('#2e7f8f'), fx = c.mat(K.coral), fxE = c.mat(K.coral, 'normal', { teto: 2 }), w = fase(c), e = c.em(6), osP = c.mat(K.roxo);
  // saia com barra e transpasse
  m.saia({ cor, compr: -15.4, rodada: 1.3, cos: 4.4, pregas: 0, pinta: (u, v) => { const y = v * 20; if (y < 1.6) return gola; if (y < 2.4) return golaE; const d = u - .055 + (1 - v) * .05; if (abs(d) < .012) return c.mat(cor, 'normal', { teto: 1 }); return estampa(c, u * 84 + (d > 0 ? 12 : 0), y - 1); } })(c);
  m.blusa({ cor, folga: 1.9, caimento: .6, compr: 1, manga: .3, gola: 0, lisa: 1, pinta: (u, v, k, i, P, y) => { const [x, Y, z] = P.local(i, t); if (z > 0 && Y > 6) { const s = (Y - 6.4) * .4, dir = x - s + 1, esq = -x - s + 1; // gola cruzada
      if (Y > 15.4 && dir < -1.4 && esq < -1.4) return Y < 18.6 && abs(x) > 1 - (Y - 15) * -.1 ? osP : c.mPele; if (abs(dir) < 1.8 && dir > -1.8 && x > -2) return dir < -.9 ? golaE : gola; if (abs(esq) < 1.8 && x < 1) return esq < -.9 ? golaE : gola; }
    return estampa(c, u * 84, y + 4); } })(c);
  // faixa larga, cordão e nó grande nas costas
  c.torno(t, [[1.2, e[0] + 2.4, e[1] + 2.6, 2.5, 0, e[2]], [1.8, e[0] + 3.4, e[1] + 3.6, 2.5, 0, e[2]], [9, e[0] + 3.3, e[1] + 3.5, 2.5, 0, e[2]], [9.7, e[0] + 2.4, e[1] + 2.6, 2.5, 0, e[2]]], { mat: fx, g: 'obi', lados: 24, pinta: (u, v) => abs(v - .5) < .1 ? c.mat(K.creme) : v > .3 && v < .7 && abs(v - .5) > .15 ? undefined : v < .1 ? fxE : undefined, dobras: [[-.2, .7, .1, .8, .03], [.12, .22, .3, .3, .02]] });
  c.bola(t, [0, 5.4, e[1] + e[2] + 4], [2.2, 2.4, 1.6], { mat: gola, g: 'no' });
  const Z = -e[1] - 4.4, b = c.bal; for (const s of [-1, 1]) { c.mecha(t, [[0, 6, Z], [s * 8, 12 + sin(w) * .5, Z - 4], [s * 13, 5 + sin(w) * .7, Z - 1]], 5.4, .5, { mat: fx, g: 'laco', gota: [[0, .3], [.4, .9], [.75, 1], [.95, .8], [1, .3]] }); c.tubo(t, [[s * 1, 5, Z], [s * 4 + b[0] * .4, -5, Z - 3], [s * 7 + b[0] + sin(w + s) * 1.2, -17, Z - 4 + b[2]]], [[0, 1.6, .8], [.4, 2.8, .7], [.94, 3.6, .7], [1, 3.4, .1]], { mat: fx, g: 'ponta' + s, lados: 8, n: 4, pinta: (u, v) => v > .84 && v < .92 ? c.mat(K.creme) : undefined }); } c.bola(t, [0, 6, Z - 1.4], [3.2, 3.6, 2.6], { mat: fxE, g: 'no2' });
  // mangas de sino que caem com o peso
  for (const [k, s] of DOIS) { const l = c.lado[k], om = vai(t, [s * (md.om - 2.6), 19.4, 0]), d = norma(menos(l.pulso, l.cot)), fora = norma(soma(soma(gira(t.R, [s * .9, 0, -.5]), [0, -1, 0], 0), d, 0)); let g = soma([0, -1, 0], d, -(-d[1])); const lg = sqrt(g[0] ** 2 + g[1] ** 2 + g[2] ** 2); g = norma(soma(g, fora, max(0, .75 - lg) * 1.6)); g = norma(soma(g, d, -(g[0] * d[0] + g[1] * d[1] + g[2] * d[2])));
    const P = [soma(soma(l.pulso, d, 1.6), g, 6.4), soma(l.cot, g, 1.6), om], r = md.br; const bl = sin(w + s) * .5;
    const perf = [[0, .1, .1], [.004, 10.6 + bl, 4.4], [.05, 11 + bl, 4.8], [.2, 9.4, 4.8], [.36, r + 3.6, r + 1.8], [.5, r + 2.4, r + 1.8], [.7, r + 2.4, r + 2.2], [.88, r + 2, r + 2], [.97, r + .6, r + .6], [1, r * .4, r * .4]];
    c.tubo(null, P, perf, { mat: mt, g: 'sino' + k, lados: 16, n: 2.6, ref: g, li: 1, pinta: (u, v) => v < .012 ? c.mat(K.vinho, 'normal', { teto: 2 }) : v < .06 ? gola : v < .085 ? golaE : estampa(c, u * 44 + 5 * s + 30, v * 44), dobras: [[-.1, .5, .16, .42, .04], [-.3, .3, -.06, .24, .03]] });
    // o pão que mora na manga aparece quando a mão sobe
    if (k === 'D' && ['aceno', 'mostra', 'festa', 'danca', 'vitoria', 'paz'].includes(c.anim)) { const p = soma(soma(l.pulso, d, 2.4), g, 9.4); c.bola({ R: base(g, [d[0], d[1], d[2] + .01]), p }, [0, 0, 0], [3.4, 4.4, 3.4], { mat: c.mat('#e8a050'), g: 'pao', pinta: (u, v) => abs(((v * 3) % 1) - .5) < .14 && abs(u) < .25 ? c.mat('#ffe2a8') : undefined }); } }
}

/* ---------- Calça de Subida ---------- */
function calca(c) {
  const cor = K.roxo, tira = c.mat(K.coral), tiraE = c.mat(K.coral, 'normal', { teto: 2 }), w = fase(c), pano = c.mat(cor), esc = c.mat(cor, 'normal', { teto: 1 }), pr = c.med.pr;
  m.calca({ cor, larga: 3.1, compr: .62, cinto: 0, dobras: [[-.26, .62, .2, .56, .04], [-.1, .9, .26, .82, .02], [-.3, .5, .1, .45, .03], [.06, .74, .34, .68, .03], [-.36, .8, -.12, .74, .02]], pinta: (u, v, k) => abs(u) < .012 && v > .8 ? esc : undefined })(c);
  const e = c.em(4); c.torno(c.quadril, [[2.2, e[0] + 1, e[1] + 1, 2.5, 0, e[2]], [2.6, e[0] + 1.8, e[1] + 1.8, 2.5, 0, e[2]], [5.4, e[0] + 1.7, e[1] + 1.7, 2.5, 0, e[2]], [5.9, e[0] + .9, e[1] + .9, 2.5, 0, e[2]]], { mat: tira, g: 'faixa', lados: 20 });
  for (const s of [-1, 1]) c.tubo(c.quadril, [[2.6, 3.6, e[1] + e[2] + 2], [2.6 + s * 2.6 + c.bal[0] * .3, -2, e[1] + e[2] + 3.4], [3 + s * 3.4 + c.bal[0] * .8 + sin(w + s) * .8, -9 - s, e[1] + e[2] + 2.6 + c.bal[2] * .4]], [[0, 1, .5], [.6, 1.4, .5], [.97, 1.7, .5], [1, 1.2, .1]], { mat: tira, g: 'nofaixa', lados: 6 });
  for (const [k, s] of DOIS) { const v = c.viaPerna(k), l = c.lado[k]; // franzido no joelho, canela enfaixada em X
    c.tubo(null, v, [[-.04, .1], [-.03, pr * .86 + .7], [.1, pr * .82 + 1], [.26, pr * .94 + 1.1], [.36, pr * .98 + 1.2], [.42, pr + 1], [.44, .1]], { mat: pano, g: 'canela' + k, lados: 16, ref: c.ref(c.quadril), pinta: (u, q) => { const z = q * 3.1, a = abs(((u * 2 + z) % 1 + 1) % 1 - .5), b = abs(((u * 2 - z) % 1 + 1) % 1 - .5); return a < .12 || b < .12 ? (abs(u) > .3 ? tiraE : tira) : q > .9 ? tira : undefined; } });
    const q = meio(v[0], v[1], .92), o = gira(c.raiz.R, [s * (pr + 1.6), 0, 1]), fx = gira(c.raiz.R, [s, 0, 0]); for (const i of [0, 1]) c.tubo(null, [soma(q, o), soma(soma(q, o, 1.2), [fx[0] * 2.2 + c.bal[0] * .4 + sin(w + i * 2) * .5, .6 - i * 3, fx[2] * 2 - .6]), soma(soma(q, o, 1.2), [fx[0] * (4.6 - i * 1.6) + c.bal[0] * 1.2 + sin(w + 1 + i * 2) * 1.3, -3.4 - i * 5, fx[2] * 4 - 1.6])], [[0, 1, .6], [.5, 1.9, .6], [.96, 2.3, .6], [1, 1.6, .1]], { mat: tira, g: 'tira' + k + i, lados: 7, n: 3, ref: [0, 1, 0] }); c.bola({ R: c.raiz.R, p: soma(q, o) }, [0, 0, 0], [1.9, 1.9, 1.9], { mat: tiraE, g: 'no' + k }); }
}

/* ---------- Botas de Telhado ---------- */
function botas(c) {
  const cor = '#a03c4c', m0 = c.mat(cor), m1 = c.mat(cor, 'normal', { teto: 1 }), unha = c.mat('#ffc2d8', 'normal', { contraste: 1.2 }), fel = c.mat(K.creme), felE = c.mat('#d8b0a8'), vz = c.mat('#fff0dc') , sola = c.mat('#e8cdb4'), solaE = c.mat('#9a6a6a');
  for (const [k, s] of DOIS) { const b = c.lado[k].pe, pr = c.med.pr, g = 'tenis' + k, V = c.viaPerna(k), e = 1 + c.med.br * .012;
    c.torno(b, [[0, 7, 12.4, 2.6, 0, 1.8], [.5, 7.8, 13.6, 2.6, 0, 2], [3, 8, 13.8, 2.6, 0, 2], [3.6, 7, 13, 2.6, 0, 2], [3.7, .1, .1, 2]], { mat: sola, g: g + 's', lados: 22, pinta: (u, v) => v > .55 && v < .8 && (floor(u * 34 + 40) & 1) ? solaE : undefined });
    // gáspea de feltro com vira costurada e bico que sobe
    c.torno(b, [[2.8, 6.8, 12.2, 2.5, 0, 1.8], [5, 7, 11.8, 2.4, 0, 1.7], [7.6, 6.4, 9.6, 2.3, 0, .2], [10, 5.8, 7, 2.2, 0, -2.4], [12.4, 5.6, 6, 2.1, 0, -3.8]].map(r => [r[0], r[1] * e, r[2], r[3], 0, r[5]]), { mat: m0, g, lados: 22, li: 1, pinta: (u, v) => { const a = abs(u); if (v < .16) return (floor(u * 40 + 40) & 1) ? vz : m1; if (a < .12 && v > .5) return (floor(v * 11) & 1) ? vz : m1; return abs(a - .3) < .014 ? m1 : undefined; } });
    c.torno(b, [[3.4, .1, .1, 2, 0, 10], [3.8, 5.4, 4.6, 2.2, 0, 11], [6.6, 5, 4.6, 2.2, 0, 11.8], [9, 3.4, 3, 2, 0, 12.8], [10.6, 1.4, 1.2, 2, 0, 13.4], [11, .1, .1, 2, 0, 13.4]], { mat: c.mat('#c25660'), g, lados: 14 });
    for (const i of [-1, 0, 1]) c.mecha(b, [[i * 4, 4.6, 13.6 - abs(i) * 1.6], [i * 5, 6.6, 17.6 - abs(i) * 2], [i * 5.2, 4, 20.6 - abs(i) * 2.4]], 2.3, 1, { mat: unha, g: 'unha' + k, gota: [[0, .9], [.35, 1], [.7, .7], [1, .1]], forte: .8 });
    // cano com escamas bordadas e gola de pelo
    c.tubo(null, V, [[-.08, 5.6], [0, 6], [.1, 6.2], [.22, pr + 2.1], [.32, pr + 2.5], [.33, .1]], { mat: m0, g, nome: 'cano', lados: 18, ref: c.ref(), li: 1, forte: 3, pinta: (u, v) => abs(u) < .1 && v > .3 ? (abs(((v * 7) % 1) - .5) < .17 ? vz : m1) : undefined });
    c.tubo(null, V, [[.27, .1], [.275, pr + 2.8], [.31, pr + 4.1], [.36, pr + 4.1], [.4, pr + 2.8], [.402, .1]], { mat: fel, g: 'gola' + k, lados: 20, ref: c.ref(), rel: (u, v) => 1 + .05 * sin(u * TAU * 9 + v * 9), k: 'pelo', pinta: (u, v) => sin(u * 56 + v * 7) < -.78 ? felE : undefined });
    const q = meio(V[0], V[1], .4), o = gira(c.raiz.R, [s * (pr + 3.4), 0, 2]); c.bola({ R: c.raiz.R, p: soma(q, o) }, [0, -1, 0], [2, 2.6, 2], { mat: c.mat('#d08a4c'), g: 'botao' + k, pinta: (u, v) => abs(v - .5) < .12 ? c.mat('#7a3f3a') : undefined }); }
}

/* ---------- Capa de Vento Próprio ---------- */
// dragoa enrolada, 26x26: bordado das costas (e sombra do forro). Linhas geradas uma vez
let _emb = null;
export function emblema() {
  if (_emb) return _emb; const N = 30, g = Array.from({ length: N }, () => Array(N).fill('.')), po = (x, y, r, l) => { for (let j = floor(y - r); j <= y + r; j++) for (let i = floor(x - r); i <= x + r; i++) if ((i + .5 - x) ** 2 + (j + .5 - y) ** 2 <= r * r && g[j]?.[i]) g[j][i] = l; };
  const pt = k => { const a = 1.1 + k * 8.4, R = 12.4 - k * 9.4; return [15 + cos(a) * R, 15.4 + sin(a) * R]; }; for (let i = 0; i <= 120; i++) { const k = i / 120, [x, y] = pt(1 - k), r = .7 + k * 1.7; po(x, y, r, 'a'); } // corpo em caracol, engrossa para fora
  for (let i = 3; i < 15; i++) { const [x, y] = pt(i / 17), dx = x - 15, dy = y - 15.4, l = Math.hypot(dx, dy); po(x + dx / l * 2.7, y + dy / l * 2.7, .75, 'b'); }
  const [hx, hy] = pt(0); po(hx + .4, hy + .2, 2.9, 'a'); po(hx - 2.6, hy + 1.6, 1.9, 'a'); for (const [x, y] of [[hx + 2, hy - 3], [hx + 3, hy - 4.2], [hx + 4, hy - 5]]) po(x, y, .8, 'b'); for (const [x, y] of [[hx + 3.6, hy - .4], [hx + 4.8, hy - .8]]) po(x, y, .8, 'b'); g[round(hy)][round(hx) - 1] = 'c';
  return _emb = g.map(l => l.join(''));
}
function capa(c) {
  const t = c.tronco, md = c.med, b = c.bal, w = fase(c), O = c.mat(K.coral, 'normal', { contraste: 1.12 }), F = c.mat(K.vinho), Fs = c.mat('#5a1f5c'), cr = c.mat(K.creme), ou = c.mat('#ffd98a'), bo = c.mat('#c23a5c'), E = emblema(), gr = c.folgaRoupa || 0;
  const L = u => u > .28 ? lerp(48, 17, min(1, (u - .28) / .2)) : lerp(60, 64, u + .5), ling = u => { const q = ((u + .5) * 3.4) % 1; return (1 - abs(q - .45) * 2) * 9; };
  const f = d => (u, v) => { const th = u > .1 ? lerp(PI * .82, .62, (u - .1) / .4) : lerp(PI + 1.12, PI * .82, (u + .5) / .6), sx = sin(th), cz = cos(th), k = v * v, o1 = sin(u * 9 - v * 4.6 + w), o2 = sin(v * 5 - w + u * 3), lado = max(0, sx), V = v ** .7;
    const x0 = sx * (md.om * .86 + 1), z0 = cz * (md.zp * .66 + 2) - 1.4, R = sx * (4 + V * 8.6 + lado * 3 * V) + sx * v * 5, len = L(u) + (v > .8 ? ling(u) * (v - .8) * 5 * (u > .3 ? .4 : 1) : 0);
    return [x0 + R + (k * 12 + o1 * v * 2) * (cz < .3 ? 1 : .2) + b[0] * k * 2.4 + d * sx * .6, 23.6 - abs(sx) * 2 - len * v * (1 - .1 * k) + o2 * k * 1.6 + (sx > .5 ? 1.6 * (1 - v) : 0), z0 + cz * (2.4 + V * 5 + gr) - k * (cz < 0 ? 9 : 0) + o1 * v * 1.7 + b[2] * k * 2.2 + d * cz]; };
  const emb = (u, v, l) => { const x = (u + .16) * 80 + 15, y = (v - .4) * 60 + 15; return E[floor(y)]?.[floor(x)]; };
  c.malhaPano(t, f(.35), 18, 26, { g: 'capa', li: .8, mat: O, fora: 1, pinta: (u, v) => { if (v > .95 || u > .485 || u < -.485) return cr; const l = emb(u, v); return l === 'a' ? bo : l === 'b' ? cr : l === 'c' ? cr : v > .9 && v < .925 ? bo : undefined; } });
  const pas = c.t ? (c.t * .11 % 1) * 2.4 - .7 : .1 + sin(w) * .02; c.malhaPano(t, f(-.35), 18, 26, { g: 'capa', li: .8, mat: F, fora: 0, pinta: (u, v) => { u = -u; const l = E[floor((v - .42) * 58 + 14)]?.[floor((u - pas + .1) * 70 + 15)]; return v > .96 ? cr : l && l !== '.' ? Fs : undefined; } });
  // gola de pelo em gomos e broche de escama no ombro direito
  const p = []; for (let i = 0; i <= 12; i++) { const a = i / 12 * TAU, k = (cos(a) + 1) / 2; p.push([sin(a) * (md.pes + 5.4), 25.6 - k * 4.4, cos(a) * (md.pes + 5) + k * 1.8 - .8]); }
  c.tubo(t, p, [...Array(25)].map((_, i) => { const q = i & 1 ? 1.12 : .88; return [i / 24, 3.5 * q, 3.3 * q]; }), { mat: cr, g: 'pelo', lados: 9, ref: [0, 1, 0], li: .5, pinta: (u, v) => abs(sin(v * 75 + u * 9)) < .2 ? c.mat('#d8b4b4') : undefined });
  const bp = [md.om * .52, 20.4, c.em(20)[1] + 4.6 + gr * .4]; c.bola(t, bp, [3.4, 3.8, 1.8], { mat: c.mat('ouro', 'ouro'), g: 'broche' }); c.bola(t, [bp[0], bp[1], bp[2] + 1.2], [2.1, 2.5, 1.5], { mat: c.mat(K.menta, 'vidro'), g: 'broche2' });
}

/* ---------- Chifres de Filhote ---------- op.estagio = estágio da Broa (1 a 3) */
const chifres = (c, op) => { const h = c.cabeca, es = max(1, min(3, op?.estagio || 1)), L = 11 + es * 3, sb = max(0, c.topo - 21.5) * .8, lx = max(0, c.topo - 24) * .5, y = c.topo > 20 ? 9.4 : 10.4, r = c.raioCab(y), v = c.topo > 20 ? 3.4 : 1.8, osso = c.mat('#fff0dc', 'normal', { contraste: 1.15 }), an = c.mat(K.jade), ou = c.mat('ouro', 'ouro');
  const P = []; for (let i = 0; i <= 14; i++) { const a = (i / 14 - .5) * 3.5, k = cos(a); P.push([sin(a) * (r[0] + v), y + 1.5 - max(0, k) * 2.6 + max(0, 1 - abs(a) * 2.6) * 1.8, k * (r[1] + v) - .4]); }
  c.tubo(h, P, [...Array(15)].map((_, i) => [i / 14, 1.5 + max(0, 1 - abs(i / 7 - 1) * 3.4) * 1.1, 1]), { mat: ou, g: 'tiara', lados: 7, ref: [0, 1, 0] }); c.bola(h, [0, y + 1, r[1] + v + .6], [2.2, 2.8, 1.6], { mat: c.mat(K.menta, 'vidro'), g: 'pedra' });
  for (const s of [-1, 1]) { const X = r[0] * .74 + lx, Y = 13.4 + sb * .7, p = [[s * X, Y - 1, 6.4], [s * (X + 5.4), Y + L * .56, 4], [s * (X + 7), Y + L * .95, -3.4], [s * (X + 4.2), Y + L * 1.5, -7]];
    c.mecha(h, p, 4.1 + es * .3, .95, { mat: osso, g: 'chifres', gota: [...Array(12)].map((_, i) => [i / 11, 1.02 - (i / 11) ** 1.5 * .98]), pinta: (u, q) => q < .2 ? (q < .1 || q > .16 ? an : c.mat('#a5e2cb')) : (q * 7 % 1) < .22 && q < .8 ? c.mat('#e0b89c') : q > .86 ? c.mat('#ff9a78') : undefined }); } };

/* ---------- Olhar de Brasa ---------- íris acesa, pupila em risco e um fio de luz que foge pelo canto */
const brasa = c => { const h = c.cabeca, R = h.R, ex = c.ex || '', fecha = c.pisca || ['riso', 'feliz', 'dorme', 'pisca', 'boceja', 'grito', 'lingua'].includes(ex); const luz = c.mat('#ffb03a', 'neon'), ver = c.mat('#ff8a4a', 'neon'), w = fase(c), g = c.bal[0];
  for (const s of [-1, 1]) { const r = c.raioCab(-1), x0 = s * (r[0] - 1.2), L = 5 + (s * g > 0 ? 0 : abs(g) * 1.6); c.mecha(h, [[x0 - s * 1.6, -.4, 13.6], [x0 + s * (L * .5), 1 + sin(w + s) * .5, 11], [x0 + s * L - g * .4, 4.6 + sin(w + 1 + s) * 1, 8]], 1.15, .8, { mat: luz, g: 'fio' + s, gota: [[0, .4], [.25, 1], [.6, .7], [1, .1]], pinta: (u, v) => v > .7 ? ver : undefined });
    if (fecha || (ex === 'piscadela' && s > 0)) continue; const n = norma([s * .4, 0, .92]), nz = R[6] * n[0] + R[7] * n[1] + R[8] * n[2], lado = max(0, 1 - nz * 1.15), o = c.olhar || [0, 0];
    c.decalque({ osso: h, pos: [s * (7.7 + lado * 4.4) + o[0], -1.4 - (o[1] || 0), 16 - lado * 5], n, sprite: ['YRY', 'YRY', 'YRY', '.R.'], mats: { R: c.mat('#8a1f3a', 'chapado'), Y: c.mat('#ffc64a', 'chapado') }, em: ['pele'], so: 'rosto', reto: 1, folga: 14, min: .3 }); } };

/* ---------- Espada das Quatro Horas ---------- */
const ELEM = { vento: ['#dff6ec', '#a5e2cb', '#ffffff', '#6fc4b0'], agua: ['#59b8e8', '#2f7fc8', '#d4f4ff', '#8fe0f4'], fogo: ['#ff8a3a', '#e8443f', '#fff0a8', '#ffc24a'], estrela: ['#3c2f8c', '#271a66', '#fff6d0', '#8f7ae8'] };
export const elemento = (h = new Date().getHours()) => h >= 5 && h < 12 ? 'vento' : h >= 12 && h < 17 ? 'agua' : h >= 17 && h < 19.3 ? 'fogo' : 'estrela';
function espada(c, op) {
  const b0 = c.pega('D'), b = filho(b0, [0, 0, 0], rot(0, 0, PI)), id = op?.elemento || elemento(op?.hora), [B, S, H, L] = ELEM[id].map(x => c.mat(x, 'chapado')), w = fase(c), T = 38, bd = c.mat('#e8fbff', 'chapado'), osso = c.mat('#fff0dc'), nu = c.mat(K.jade), nuC = c.mat('#a5e2cb');
  // punho de osso fica acima da mão; a lâmina desce
  c.torno(b, [[-9.6, .1, .1], [-9.4, 2.2, 2.2], [-7.6, 2.5, 2.5], [-6.2, 1.5, 1.5], [2.4, 1.6, 1.6], [2.6, .1, .1]], { mat: osso, g: 'cabo', lados: 9, pinta: (u, v) => v > .36 && (v * 9 + u * 2) % 1 < .3 ? c.mat(K.couro) : undefined }); c.bola(b, [0, -9.4, 0], [1.9, 1.9, 1.9], { mat: c.mat(K.cereja), g: 'pomo' });
  for (const [z, y, r] of [[0, 4.4, 3.6], [5.4, 3.8, 3], [-5.4, 3.8, 3], [9, 5, 2.1], [-9, 5, 2.1]]) c.bola(b, [0, y, z], [r * .8, r, r], { mat: nu, g: 'guarda', forte: 1, pinta: (u, v) => v < .34 ? nuC : undefined });
  const xf = p => p < .74 ? lerp(4.6, 6.2, p / .74) : 6.2 * sqrt(max(0, 1 - ((p - .74) / .27) ** 2)), A = [[5, .1, .1]]; for (let i = 0; i <= 12; i++) { const p = i / 12; A.push([5.4 + p * (T - 5.4), 1.3, max(.2, xf(p))]); } A.push([T + .4, .1, .1]);
  c.torno(b, A, { mat: B, g: 'lamina', lados: 18, pinta: (u, v, i, P) => { const [x, y, z] = P.local(i, b), p = (y - 5.4) / (T - 5.4), e = xf(min(1, max(0, p))) - abs(z), a = y * .42; if (e < 1.1) return bd; if (p < .05) return H;
    if (id === 'fogo') { const k = (1 - p) * 9.4 - 2.6 + sin(z * 1.5 + w) * 2 + sin(z * 2.7 - w * 2) * 1.2, q = y - 5 - (T * .1), alt = T - y; return alt < 9 + sin(z * 1.3 + w) * 3 + 3 * cos(z * .9) ? (alt < 5 + sin(z * 1.7 - w) * 2 ? H : L) : alt < 19 + sin(z * 1.1 + w) * 4 + 6 * cos(z * .6) ? B : S; }
    if (id === 'agua') { const k = sin(z * .9 + w) * 1.4 + 15; return y > k + 12 ? S : abs(((y + sin(z * .8 + w) * 1.5) % 8) - 4) < .7 ? H : y > k ? B : L; }
    if (id === 'vento') { const q = sin(a - z * .5 - w) + sin(a * .5 + z * .3) * .4; return q > .82 ? H : q > .2 ? B : q > -.7 ? L : S; }
    const h = (floor(y) * 73 ^ floor(z + 20) * 151) % 41; return h < 2 ? (sin(w + h * 3 + y) > -.2 ? H : L) : abs(z - sin(y * .2) * 3) < 1.6 ? S : L === 0 ? L : abs(z + 2 - sin(y * .2 + 1) * 3) < .8 ? L : B; } });
}

/* ---------- Colar de Escama ---------- */
const colar = (c, op) => { const z = c.em(16)[1] + c.em(16)[2] + 2.8 + (c.folgaRoupa || 0), t = c.tronco, quente = op?.carinho, cd = c.mat(K.couro), p = []; for (let i = 0; i <= 12; i++) { const a = (i / 12 - .5) * 1.8 * PI, k = (cos(a) + 1) / 2; p.push([sin(a) * (c.med.pes + 3), 25.6 - k ** 2 * 7, k * (z + .8) - (1 - k) * 5.4]); }
  c.tubo(t, p, [...Array(21)].map((_, i) => [i / 20, .95]), { mat: cd, g: 'cordao', lados: 6 }); for (const s of [-1, 1]) c.bola(t, [s * 2.6, 19.4, z + 1], [1.5, 1.5, 1.4], { mat: c.mat('ouro', 'ouro'), g: 'conta' });
  const b = filho(t, [c.bal[0] * .25, 19.4, z + 1.2], rot(-.06 + abs(c.bal[2]) * .02, 0, c.bal[0] * -.03)), be = c.mat(quente ? '#fff3b0' : '#d8fbea', quente ? 'neon' : 'normal'), me = c.mat(quente ? '#ff9a5c' : K.menta, quente ? 'neon' : 'normal', quente ? undefined : { contraste: 1.3 }), ni = c.mat(quente ? '#ff6a4a' : '#3fa89a', quente ? 'neon' : 'normal');
  c.pano(b, (u, v) => { const q = u * 2, larg = v < .4 ? lerp(5, 7, sin(v / .4 * PI / 2)) : 7 * (1 - ((v - .4) / .61) ** 1.9) + .3; return [q * larg, 2.6 - v * 16 + q * q * (1 - v) * 1.4, 2.4 * (1 - q * q) * sin(v * 2.6 + .3)]; }, 9, 10, { mat: me, g: 'escama', pinta: (u, v) => abs(u) > .4 || v > .86 || v < .06 ? be : abs(v - .36 - u * u * 2.2) < .035 || abs(v - .58 - u * u * 2.2) < .035 && abs(u) < .34 ? ni : undefined }); };

/* ---------- Ovo de Bolso ---------- a patinha cumprimenta quando a pessoa acena (ou com op.toca) */
function ovo(c, op) {
  const b0 = c.pega('D'), up = norma(soma([0, 1, 0], [b0.R[1], b0.R[4], b0.R[7]], .35)), w = fase(c), t = c.t, oi = op?.toca || ['aceno', 'mostra', 'festa', 'vitoria', 'joia', 'nivel', 'danca'].includes(c.anim) || (t && t % 12 > 10), tr = t ? (t % 5 > 4.4 ? sin(t * 40) * .12 : 0) : [0, 0, 0, 0, 0, .1, -.1, .05][c.quadro % 8], q = { R: base(up, [c.raiz.R[0], c.raiz.R[3], c.raiz.R[6]]), p: soma(b0.p, up, 6) }, b = filho(q, [0, 0, 0], rot(0, 0, tr));
  const cs = c.mat('#f7b7cf', 'normal', { contraste: 1.1 }), mn = c.mat(K.jade), mnC = c.mat(K.menta), pn = c.mat('#7a5aa8'), pnE = c.mat('#d8c4f0'), A = [[-7.6, .1, .1]]; for (let i = 1; i < 14; i++) { const k = i / 14, y = -7.6 + k * 20, r = 8.1 * sqrt(max(0, sin(PI * k ** .82))); A.push([y, r, r, 2]); } A.push([12.4, .1, .1]);
  c.torno(filho(b, [0, 6, 0]), A, { mat: cs, g: 'ovo', lados: 20, pinta: (u, v) => { for (const [a, d, r] of [[-.12, .62, 1], [.1, .8, .7], [.2, .5, .8], [-.3, .82, .7], [.38, .66, 1], [.02, .48, .6]]) { const e = ((u - a) * 5.4) ** 2 + ((v - d) * 7) ** 2; if (e < r * .5) return e < r * .16 ? mnC : mn; } if (oi && v > .74 && v < .79 && abs(u) < .16) return c.mat('#7a2f6b', 'chapado'); } });
  if (oi) { const a = sin(w * 2) * 3; c.tubo(filho(b, [0, 6, 0]), [[2, 7, 4], [5, 10, 7], [7.4 + a * .5, 13.6, 8]], [[0, 2.6], [.6, 2.7], [.84, 3.7], [1, 1.8]], { mat: mn, g: 'patinha', lados: 9 }); for (const i of [-1, 0, 1]) c.bola(filho(b, [0, 6, 0]), [7.6 + a * .5 + i * 2.6, 16.6 - abs(i) * .8, 9], [1.3, 1.5, 1.2], { mat: c.mat('#fff0dc'), g: 'unhinha' }); }
  // paninho com nó de orelhas
  c.torno(b, [[-3.4, .1, .1], [-3, 5.4, 5.4], [-1, 8, 8], [1.6, 9.2, 9.2], [3.6, 9.6, 9.6], [4.4, 8.8, 8.8]], { mat: pn, g: 'paninho', lados: 20, rel: (u, v) => 1 + .04 * sin(u * TAU * 7) * v, k: 'pano', pinta: (u, v) => v > .84 ? c.mat(K.coral) : (((u * 9 + 9.5) % 1) - .5) ** 2 + (((v * 3.4) % 1) - .5) ** 2 < .05 ? pnE : undefined }); for (const s of [-1, 1]) c.mecha(b, [[0, 1, 8.8], [s * 4.8, 4.6, 11.6], [s * 7.6, 1 + sin(w + s) * .5, 11]], 2.5, .5, { mat: c.mat(K.coral), g: 'orelhas', gota: [[0, .4], [.5, 1], [.85, .8], [1, .2]] }); c.bola(b, [0, 1.2, 9.8], [2.1, 1.9, 1.7], { mat: c.mat(K.coral, 'normal', { teto: 3 }), g: 'nozinho' });
}

export default {
  'dm-armadura': { slot: 'torso', monta: armadura },
  'dm-quimono': { slot: 'torso', monta: quimono, mini: { y: 58, esc: .92 } },
  'dm-calca': { slot: 'pernas', monta: calca },
  'dm-botas': { slot: 'pes', monta: botas },
  'dm-capa': { slot: 'costas', monta: capa, mini: { giro: PI - .5, y: 56, esc: .74 } },
  'dm-coroa': { slot: 'cabeca', monta: chifres, mini: { y: 108, esc: .92, giro: .35 } },
  'dm-olhos': { slot: 'olhos', olho: '#ffb03a', monta: brasa, mini: { y: 97, esc: 1.5, giro: .25 } },
  'dm-espada': { slot: 'mao', pega: 1, monta: espada, mini: { x: 16, y: 32, esc: .92, giro: .1 } },
  'dm-colar': { slot: 'pescoco', monta: colar, mini: { y: 66, esc: 1.7, giro: .2 } },
  'dm-ovo': { slot: 'mao', pega: 1, monta: ovo, mini: { x: 14, y: 58, esc: 1.4, giro: .1 } },
};
