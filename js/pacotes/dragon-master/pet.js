// Broa, guardiã do pão. Focinho largo de vaquinha, crina de brasa. Cresce: cabe na mão, voa em volta, vira sofá.
import { pet, solta, cena3d, rot, mul, filho, soma, menos, norma, lerp, meio, base, gira, vai, onda, trecho, suave, pico, BASES } from '../../boneco/pets/_kit.js';
import { escama } from './escama.js';
const { sin, cos, abs, min, max, PI, floor, round, sqrt } = Math, TAU = PI * 2, LADOS = [-1, 1];
export const CICLO = 14, ESPIRRO = 1.35; // a cada 14 s sai um espirro; o mirante usa o mesmo relógio para acender o forno
const JADE = '#4fb79a', CREME = '#fcebd9', BRASA = '#ff8a5c';

const OLHAO = Object.fromEntries(Object.entries({
  aberto: ['...KKKKK..', '..KKKKKKK.', '.KKWWWKKKK', '.KWWWWWKBK', 'KKWWWWWKBK', 'KKWWWWKKBK', 'KBKWWKKKbK', 'KBBKKKKbbK', 'KBBKKKBbWK', '.KBbbbbWK.', '..KBbbbK..', '...KKKK...'],
  pidao: ['..KKKKKK..', '.KKKKKKKK.', 'KKWWWWKKKK', 'KWWWWWWKKK', 'KWWWWWWKBK', 'KWWWWWWKBK', 'KKWWWWKKbK', 'KBKKKKKbbK', 'KBBKKBbWWK', '.KBbbbbWK.', '..KBbbbK..', '...KKKK...'],
  feliz: ['..........', '...KKKK...', '.KKKKKKKK.', 'KKKK..KKKK', 'KK......KK', 'K........K'], fecha: ['..........', '..........', '..........', 'K........K', 'KK......KK', '.KKK..KKK.', '..KKKKKK..'],
  meio: ['..........', '..........', '..........', 'KKKKKKKKKK', '.KKKKKKKKK', 'KKWWWKKKBK', 'KBWWWKKbbK', '.KBKKKbbK.', '..KBbbbK..', '...KKKK...'], susto: ['..KKKKKK..', '.KWWWWWWK.', 'KWWWWWWWWK', 'KWWWKKWWWK', 'KWWKKKKWWK', 'KWWKKKKWWK', 'KWWWKKWWWK', 'KWWWWWWWWK', '.KWWWWWWK.', '..KKKKKK..'],
}).map(([n, v]) => [n, { g: v }]));

/* ---------- peças ---------- */
function paozinho(c, b, r, o = {}) { const A = c.mat('#eda452'), L = c.mat('#fff0c4'), S = c.mat('#c8743e'); c.bola(b, [0, 0, 0], [r * 1.5, r * .92, r], { mat: A, g: o.g || 'pao', pinta: (u, v) => v < .3 ? S : v > .52 && v < .84 && abs(((u * 5 + v * 1.4) % 1 + 1) % 1 - .5) < .16 ? L : undefined }); if (o.mordida) c.bola(b, [r * 1.25, r * .2, r * .3], [r * .66, r * .7, r * .8], { mat: L, g: 'miolo' }); }
function chama(c, pts, r, g, frio, osso = null) { c.mecha(osso, pts, r, .8, { mat: c.mat(frio || BRASA), g, forte: 3, gota: [[0, .5], [.2, .95], [.45, 1], [.75, .6], [1, .04]], pinta: (u, v) => v > .72 ? c.mat('#ffd98a') : undefined }); }
// cabeça inteira. m.cab dá o tamanho; e = estágio
function cabeca(c, m, e, p) {
  const [a, b, z] = m.cab, f = m.foc, h = c.cabeca, J = c.mat(JADE, 'normal', { contraste: 1.08 }), JC = c.mat('#7ed6b0'), JE = c.mat('#2e8f8a'), C = c.mat(CREME), O = c.mat('#fff0d8', 'normal', { contraste: 1.1 }), F = c.mat(BRASA), FE = c.mat('#e2604f'), R = c.mat('#f7a8b8'), w = c.k * TAU, orb = p.orb || 0;
  c.bola(h, [0, 0, 0], [a, b, z], { mat: J, g: 'cab', forte: 9 }); c.bola(h, [0, -b * .34, z * .16], [a * 1.03, b * .62, z * .82], { mat: J, g: 'cab', forte: 9 }); // bochecha larga
  c.bola(h, [0, f[3], f[4]], [f[0], f[1], f[2]], { mat: C, g: 'cab', nome: 'focinho', forte: 9, pinta: (u, v) => v > .8 ? JC : undefined }); for (const s of LADOS) c.bola(h, [s * f[0] * .56, f[3] + f[1] * .3, f[4] + f[2] * .4], [f[0] * .48, f[1] * .66, f[2] * .7], { mat: C, g: 'cab', nome: 'focinho', forte: 9 }); // narinas gordas
  const T = m.tam; c.rosto({ olhos: m.cab[0] > 19 ? OLHAO : undefined, y: m.oy ?? .12, afasta: m.af ?? .56, tam: T, iris: '#e8663a', iris2: '#ffb45c', cor: '#2a1240', nariz: 0, boca: 0, bochecha: '#ff9a8a', bochecha2: 1 });
  const nz = c.mat('#8a3f58', 'chapado'), tr = c.mat('#5a2436', 'chapado'), ver = c.mat('#c8384e', 'chapado'), lin = c.mat('#ff9aa8', 'chapado'); for (const s of LADOS) c.decalque({ osso: h, pos: [s * f[0] * .56, f[3] + f[1] * .5, f[4] + f[2] * 1.05], n: norma([s * .3, .1, 1]), sprite: T === 'g' ? ['.N.', 'NNN', 'NN.'] : e === 1 ? ['N', 'N'] : ['NN', 'NN'], mats: { N: nz }, em: ['cab'], reto: 1, folga: 12, min: .2 });
  if (!p.pao) { const B = { quieta: T === 'g' ? ['K.......K', '.KK...KK.', '...KKK...'] : ['K.....K', '.KK.KK.', '...K...'], ri: T === 'g' ? ['KKKKKKKKK', '.KVVVVVK.', '.KVLLLVK.', '..KKKKK..'] : ['KKKKKKK', '.KVLVK.', '..KKK..'], o: T === 'g' ? ['.KKKK.', 'KVVVVK', 'KVVVVK', '.KKKK.'] : ['.KK.', 'KVVK', '.KK.'], lingua: T === 'g' ? ['K.......K', '.KKKKKKK.', '...LLL...', '...LLL...', '....L....'] : ['K.....K', '.KKKKK.', '..LLL..', '...L...'], torta: ['......K', 'K...KK.', '.KKK...'] }; c.decalque({ osso: h, pos: [0, f[3] - f[1] * .34, f[4] + f[2] * .98], sprite: B[p.boca] || B.quieta, mats: { K: tr, V: ver, L: lin }, em: ['cab'], reto: 1, folga: 14, min: .25 }); }
  // orelhas de vaca, deitadas para o lado
  for (const s of LADOS) { const q = (s < 0 ? p.oE : p.oD) ?? 0, L = a * m.or, x = a * .84, y = b * .4; c.mecha(h, [[s * x * .9, y, -z * .1], [s * (x + L * .5), y + L * (.16 + q * .4) + orb * .3, 0], [s * (x + L), y - L * .08 + L * q * .7 + orb, 1]], b * m.og, .42, { mat: J, g: 'orelha' + s, ref: [0, s * .3, 1], gota: [[0, .5], [.3, .95], [.6, 1], [.85, .6], [1, .08]], pinta: (u, v) => abs(u) < .15 && v > .22 && v < .86 ? R : undefined }); }
  // chifres: toquinho, meia-lua, galho com anel
  for (const s of LADOS) { const t = b * m.ch, x = a * .5, y = b * .82; if (e === 1) { c.mecha(h, [[s * x, y, -1], [s * (x + t * .3), y + t * .6, -1.4], [s * (x + t * .3), y + t, -1.8]], t * .44, 1, { mat: O, g: 'chifre' + s, gota: [[0, 1], [.6, .86], [1, .3]] }); continue; }
    c.mecha(h, [[s * x, y, -2], [s * (x + t * .5), y + t * .4, -t * .2], [s * (x + t * .62), y + t * .84, -t * .5], [s * (x + t * .3), y + t * 1.26, -t * .66]], t * .22, 1, { mat: O, g: 'chifre' + s, gota: [[0, 1.1], [.3, .92], [.7, .56], [1, .06]], pinta: (u, v) => v > .84 ? c.mat('#ffb48a') : e === 3 && v > .2 && v < .34 ? c.mat('ouro', 'ouro') : (v * 9 % 1) < .22 ? c.mat('#e4bfa4') : undefined }); if (e === 3) c.mecha(h, [[s * (x + t * .54), y + t * .56, -t * .3], [s * (x + t * .96), y + t * .8, -t * .3], [s * (x + t * 1.06), y + t * 1.1, -t * .36]], t * .13, 1, { mat: O, g: 'chifre' + s, gota: [[0, 1], [1, .08]] }); }
  // crina: topete de labaredas que balança
  const tuf = e === 1 ? [[0, 1, .3], [-.34, .78, .1], [.36, .8, .1]] : [[0, 1.05, .34], [-.3, .92, .2], [.32, .94, .2], [-.12, 1.1, -.3], [.16, 1, -.6]]; tuf.forEach(([x, k, q], i) => { const L = b * m.cr * k, y = b * .84, s = sin(w + i * 1.3) * L * .06; c.mecha(h, [[x * a, y, q * z], [x * a * 1.2 + s, y + L * .56, q * z + L * .1], [x * a * 1.7 + s * 2 + L * .16, y + L * .94, q * z - L * .2]], L * .34, .8, { mat: i & 1 ? FE : F, g: 'crina' + i, gota: [[0, .7], [.25, 1], [.6, .7], [1, .05]], pinta: (u, v) => v > .66 ? c.mat('#ffd98a') : undefined }); });
  // sobrancelha de pelo e bigode comprido
  if (e > 1) for (const s of LADOS) { c.mecha(h, [[s * a * .3, b * .7, z * .72], [s * a * .62, b * .78, z * .6], [s * a * .98, b * .5, z * .4]], b * .13, .8, { mat: F, g: 'sobr' + s, gota: [[0, .5], [.4, 1], [1, .1]] }); const L = a * (e === 3 ? 1.1 : 1), y = f[3] + f[1] * .1, B = []; for (let i = 0; i <= 8; i++) { const v = i / 8; B.push([s * (f[0] * .86 + L * v), y + sin(v * 4.4 + .3) * L * .24 - v * v * L * .1 + sin(w - v * 3 + s) * v * 2, f[4] + f[2] * .4 - v * v * L * .5]); } c.tubo(h, B, B.map((_, i) => [i / 8, b * lerp(.11, .05, i / 8)]), { mat: F, g: 'bigode' + s, lados: 6, n: 2, ref: [0, 1, 0] }); }
  if (p.pao) { const q = filho(h, [e === 1 ? 1 : 0, f[3] - f[1] * .5, f[4] + f[2] * 1.02], rot(.1, 0, p.paoR || .1)); paozinho(c, q, m.pao || 3.4, { mordida: 1 }); }
}
// asa de botão, asa média e asa de guardiã: três dedos e membrana em ondas. ab 0 fechada, 1 aberta
function asa(c, b, s, t, ab, lisa) {
  if (ab < .1 && !lisa) { const q = t * .62, M = c.mat('#ff9f7a'), D = c.mat('#2e8f8a'), L = { R: mul(b.R, rot(-.5, s * -.3, s * .5)), p: b.p }; for (const i of [2, 1, 0]) c.mecha(L, [[0, i * 1.2, -i * 2], [s * q * .5, q * .16 - i * 2, -i * 2], [s * q * (1 - i * .16), -q * .3 - i * 2.4, -i * 2]], q * .2, .4, { mat: i ? M : D, g: 'asad' + s + i, ref: [0, 1, .3], gota: [[0, .6], [.4, 1], [1, .1]] }); return; }
  const M = c.mat('#ff9f7a'), Mz = c.mat('#f7b7cf'), D = c.mat('#2e8f8a'), R = { R: mul(b.R, mul(rot(-.12, 0, 0), rot(0, s * -(.24 + (1 - ab) * .7), s * lerp(-.5, .5, ab)))), p: b.p }, P = [[0, -t * .06], [s * t * .16, -t * .3], [s * t * .4, -t * .2], [s * t * .58, -t * .36], [s * t * .82, -t * .1], [s * t * 1.12, -t * .12], [s * t * .98, t * .28], [s * t * .56, t * .66], [s * t * .16, t * .3]];
  c.placa(R, P, 1.1, { mat: M, g: 'asa' + s, pinta: (u, v) => v < .34 ? Mz : undefined }); if (lisa) return; const j = [s * t * .5, t * .6, .4]; c.tubo(R, [[0, 0, .6], [s * t * .2, t * .36, .6], j], [[0, t * .08], [.6, t * .06], [1, t * .05]], { mat: D, g: 'dedo' + s, lados: 7 }); for (const q of [[s * t * 1.1, -t * .1, .6], [s * t * .6, -t * .32, .8], [s * t * .18, -t * .26, .8]]) c.tubo(R, [j, meio(j, q, .55), q], [[0, t * .045], [1, t * .02]], { mat: D, g: 'dedo' + s, lados: 6 }); c.mecha(R, [j, [j[0] + s * t * .06, j[1] + t * .1, .6]], t * .05, 1, { mat: c.mat('#fff0d8'), g: 'unhaasa' + s });
}
/* ---------- quadro novo barato: o que não mexe é guardado já projetado, o que mexe usa malha sem lixo ---------- */
// a cor também se aprende: pixel da camada parada cuja vizinhança não mudou sai pronto da memória e o motor nem passa por ele
let mA, mB; const LUZES = new WeakMap();
function aprende(P) {
  if (P.par !== undefined) return; P.par = null; const pinta = P.pinta;
  P.pinta = function (luz, mats, t) {
    const g = this.par; this.par = null; if (!g) return pinta.call(this, luz, mats, t); let nl = LUZES.get(luz); if (!nl) LUZES.set(luz, nl = {}); let m = g.cor.get(nl); if (!m) { if (g.cor.size > 2) g.cor.delete(g.cor.keys().next().value); g.cor.set(nl, m = { c: new Uint32Array((g.w + 2) * (g.h + 2)), s: new Uint8Array((g.w + 2) * (g.h + 2)) }); }
    const id = this.base.id, w = this.w, W1 = g.w + 2, H1 = g.h + 2, n = W1 * H1, o = (g.y - 1) * w + g.x - 1; if (!mA || mA.length < n) { mA = new Uint8Array(n); mB = new Uint8Array(n); }
    for (let y = 0, k = 0; y < H1; y++) for (let x = 0, i = o + y * w; x < W1; x++, i++, k++) mA[k] = id[i] === (y && x && y <= g.h && x <= g.w ? g.id[(y - 1) * g.w + x - 1] : 0) ? 1 : 0;
    // mB: 1 vizinhança intacta, 2 intacta e com cor já sabida
    for (let y = 0, k = 0; y < H1; y++) for (let x = 0; x < W1; x++, k++) mB[k] = !y || !x || y === H1 - 1 || x === W1 - 1 ? 0 : mA[k] & mA[k - 1] & mA[k + 1] & mA[k - W1] & mA[k + W1] & mA[k - W1 - 1] & mA[k - W1 + 1] & mA[k + W1 - 1] & mA[k + W1 + 1] ? 1 + m.s[k] : 0;
    for (let y = 1; y < H1 - 1; y++) for (let x = 1, k = y * W1 + 1, i = o + y * w + 1; x < W1 - 1; x++, k++, i++) if (mB[k] === 2 && mB[k - 1] === 2 && mB[k + 1] === 2 && mB[k - W1] === 2 && mB[k + W1] === 2 && mB[k - W1 - 1] === 2 && mB[k - W1 + 1] === 2 && mB[k + W1 - 1] === 2 && mB[k + W1 + 1] === 2) id[i] = 0;
    const cor = pinta.call(this, luz, mats, t); for (let y = 1; y < H1 - 1; y++) for (let x = 1, k = y * W1 + 1, i = o + y * w + 1; x < W1 - 1; x++, k++, i++) if (mB[k] === 2) cor[i] = m.c[k]; else if (mB[k]) { m.c[k] = cor[i]; m.s[k] = 1; } return cor;
  };
}
// camada parada: devolve ao palco profundidade, normais e material prontos. Só vale como primeira peça do quadro
const PARADA = new Map(), CAMPOS = ['z', 'id', 'nx', 'ny', 'nz', 'u', 'v'];
function parada(c, chave, faz) {
  aprende(c.P); const P = c.P, B = P.base, w = P.w; if (P.pecas.length !== 1 || P.filtro) return faz(); const k = chave + '|' + c.raiz.R.map(x => round(x * 2048)).join() + c.raiz.p.map(x => round(x * 64)).join(); let g = PARADA.get(k);
  if (g) { PARADA.delete(k); PARADA.set(k, g); for (const n of CAMPOS) { const o = g[n], d = B[n]; for (let y = 0; y < g.h; y++) d.set(o.subarray(y * g.w, (y + 1) * g.w), (y + g.y) * w + g.x); } P.pecas.push(...g.pecas.map(q => ({ ...q }))); P.x0 = g.x; P.y0 = g.y; P.x1 = g.x + g.w - 1; P.y1 = g.y + g.h - 1; P.par = g; return; }
  faz(); if (P.x1 < P.x0) return; g = { cor: new Map(), x: P.x0, y: P.y0, w: P.x1 - P.x0 + 1, h: P.y1 - P.y0 + 1 }; for (const n of CAMPOS) { const o = g[n] = new B[n].constructor(g.w * g.h); for (let y = 0; y < g.h; y++) o.set(B[n].subarray((y + g.y) * w + g.x, (y + g.y) * w + g.x + g.w), y * g.w); }
  const lut = new Uint16Array(w * P.h); for (let y = 0; y < g.h; y++) for (let x = 0; x < g.w; x++) { const i = (y + g.y) * w + x + g.x, q = P.pecas[B.id[i]]; if (q) lut[i] = q.pinta?.(B.u[i], B.v[i], i, P) ?? q.mat; } for (const q of P.pecas) if (q) q.pinta = (u, v, i) => lut[i]; g.pecas = P.pecas.slice(1).map(q => ({ ...q })); PARADA.set(k, g); if (PARADA.size > 10) PARADA.delete(PARADA.keys().next().value);
}
// o mesmo tubo de anéis do motor, sem criar listas: seção de 16 lados com n 2.2 já calculada
const SEC = [...Array(17)].map((_, j) => { const a = (j / 16 - .5) * TAU, s = sin(a), k = cos(a), e = 2 / 2.2, p = x => (x < 0 ? -1 : 1) * abs(x) ** e; return [p(s), p(k)]; }), malhas = new Map(), ca = [0, 0, 0], cb = [0, 0, 0], cc = [0, 0, 0];
function no(o, p, t) { const n = p.length - 1, f = min(n - 1e-6, max(0, t * n)), i = floor(f), k = f - i, A = p[max(0, i - 1)], B = p[i], C = p[min(n, i + 1)], D = p[min(n, i + 2)], k2 = k * k, k3 = k2 * k; for (let d = 0; d < 3; d++) o[d] = .5 * (2 * B[d] + (C[d] - A[d]) * k + (2 * A[d] - 5 * B[d] + 4 * C[d] - D[d]) * k2 + (3 * B[d] - A[d] - 3 * C[d] + D[d]) * k3); return o; }
function tuboLeve(pts, nA, raio, ref) {
  let g = malhas.get(nA); if (!g) malhas.set(nA, g = { P: new Float32Array(nA * 51), N: new Float32Array(nA * 51), nA, nL: 16, V: [...Array(nA)].map((_, i) => i / (nA - 1)) }); const { P, N } = g;
  for (let i = 0; i < nA; i++) {
    const v = i / (nA - 1), r = raio(v); no(ca, pts, v); no(cb, pts, min(1, v + .03)); no(cc, pts, max(0, v - .03)); let tx = cb[0] - cc[0], ty = cb[1] - cc[1], tz = cb[2] - cc[2], l = sqrt(tx * tx + ty * ty + tz * tz) || 1; tx /= l; ty /= l; tz /= l;
    const d = ref[0] * tx + ref[1] * ty + ref[2] * tz; let x = ref[0] - tx * d, y = ref[1] - ty * d, z = ref[2] - tz * d; l = sqrt(x * x + y * y + z * z) || 1; x /= l; y /= l; z /= l; const X = y * tz - z * ty, Y = z * tx - x * tz, Z = x * ty - y * tx;
    for (let j = 0, q = i * 51; j < 17; j++, q += 3) { const a = SEC[j][0] * r, b = SEC[j][1] * r; P[q] = ca[0] + x * a + X * b; P[q + 1] = ca[1] + y * a + Y * b; P[q + 2] = ca[2] + z * a + Z * b; }
  }
  for (let i = 0; i < nA; i++) for (let j = 0; j < 17; j++) { const k = (i * 17 + j) * 3, a = (i * 17 + (j ? j - 1 : 15)) * 3, b = (i * 17 + (j < 16 ? j + 1 : 1)) * 3, e = (max(0, i - 1) * 17 + j) * 3, f = (min(nA - 1, i + 1) * 17 + j) * 3, ax = P[b] - P[a], ay = P[b + 1] - P[a + 1], az = P[b + 2] - P[a + 2], bx = P[f] - P[e], by = P[f + 1] - P[e + 1], bz = P[f + 2] - P[e + 2], x = ay * bz - az * by, y = az * bx - ax * bz, z = ax * by - ay * bx, l = sqrt(x * x + y * y + z * z) || 1; N[k] = x / l; N[k + 1] = y / l; N[k + 2] = z / l; }
  return g;
}
// corpo comprido por pontos no chão do mundo (x, y, z). r = raio máximo; barriga virada para ref
function serpente(c, pts, r, o = {}) {
  const J = c.mat(JADE, 'normal', { contraste: 1.08 }), JC = c.mat('#86dcb6'), JE = c.mat('#339a90'), C = c.mat(CREME), CE = c.mat('#e8c4b0'), W = pts.map(q => vai(c.raiz, q)), ref = gira(c.raiz.R, norma(o.ref || [0, -.6, 1])), N = o.comp || 60, n = floor(N / (r * .82)), perf = o.perf || [[0, .8], [.12, .92], [.4, 1.05], [.7, .74], [.9, .4], [1, .22]];
  const raio = k => { const i = max(1, perf.findIndex(q => q[0] >= k - 1e-6)), [a, x] = perf[i - 1], [d, y] = perf[i]; return r * lerp(x, y, (k - a) / (d - a)); }, nq = o.aneis || (o.fixo ? 54 : 27);
  const tubao = () => c.P.malha(tuboLeve(W, nq + 1, raio, ref), null, { mat: J, g: 'serp', forte: 2.6, pinta: (u, v) => { const l = abs(u); const bl = .16 * min(1, max(0, (o.barriga ?? .62) - v) * 5); if (l < bl) return (v * n * 1.4 % 1) < .2 ? CE : C; if (l < bl + .03 && bl > .05) return JE; const [p] = escama(u * 9 + 20, v * n * 1.15 + 6); return p === 2 ? JC : p === 0 ? JE : undefined; } }); if (o.fixo) parada(c, o.fixo, tubao); else tubao();
  // crina ao longo das costas
  const cam = k => { const q = k * (W.length - 1), i = min(W.length - 2, floor(q)); const f = q - i, A = W[max(0, i - 1)], B = W[i], D = W[i + 1], E = W[min(W.length - 1, i + 2)], at = t => B.map((b, j) => .5 * (2 * b + (D[j] - A[j]) * t + (2 * A[j] - 5 * b + 4 * D[j] - E[j]) * t * t + (3 * b - A[j] - 3 * D[j] + E[j]) * t ** 3)), P = at(f), Q = at(f + .06); return [P, norma(menos(Q, P))]; }, costa = o.costa ? gira(c.raiz.R, norma(o.costa)) : ref.map(x => -x); const nt = o.tufos ?? 7; for (let i = 0; i < nt; i++) { const k = .06 + i / nt * .8, [q, d] = cam(k), R = raio(k), L = R * 1.1 + 1; let u = costa; const dd = u[0] * d[0] + u[1] * d[1] + u[2] * d[2]; if (abs(dd) > .86) continue; u = norma(soma(u, d, -dd)); const s = soma(q, u, R * .5); chama(c, [s, soma(soma(s, u, L * .7), d, L * .35), soma(soma(s, u, L * .95), d, L * 1.05 + sin(c.k * TAU - i) * r * .12)], L * .42, 'tufo' + i, i & 1 ? '#e2604f' : 0); }
  const [fim, d] = cam(1); for (const [i, a] of [[0, 0], [1, .7], [2, -.7]]) { const l = norma(soma(d, costa, a)); chama(c, [fim, soma(fim, l, r * .9), soma(soma(fim, l, r * 1.8), costa, r * .3 * sin(c.k * TAU + i))], r * (.5 - abs(a) * .16), 'rabof' + i, i ? '#e2604f' : 0); } return cam;
}
function patinha(c, a, joelho, pe, r, g, planta) { const J = c.mat(JADE), C = c.mat(CREME), U = c.mat('#fff0d8'); c.tubo(null, [pe, joelho, a], [[0, r * .8], [.5, r], [1, r * 1.25]], { mat: J, g, lados: 10 }); const b = { R: c.raiz.R, p: pe }; c.bola(b, [0, planta ? r * .7 : 0, r * .3], [r * 1.24, r * .95, r * 1.4], { mat: C, g: g + 'p' }); for (const x of LADOS) c.mecha(b, [[x * r * .6, planta ? r * .5 : -r * .2, r * 1.4], [x * r * .7, planta ? r * .2 : -r * .7, r * 2.1]], r * .34, 1, { mat: U, g: g + 'u' }); }

/* ---------- medidas ---------- */
export const MEDIDAS = [
  { cab: [9.6, 8, 8.4], foc: [7.8, 4.5, 4.4, -3, 5.6], comp: 5, rq: 6.8, rp: 6, pf: 4.4, pt: 3.6, rm: 2.1, pata: 2.5, alto: 9, avanco: 2.6, tam: 'm', sobe: .9, af: .54, oy: .2, or: .56, og: .3, ch: .52, cr: .6, pao: 3.3 },
  { cab: [10.8, 9.2, 9.4], foc: [8.8, 5.2, 5.6, -3.2, 6.6], comp: 2, rq: 6, rp: 6.4, pf: 6, pt: 6, rm: 2.4, pata: 2.6, alto: 10, avanco: 3, tam: 'g', af: .56, oy: .2, or: .6, og: .28, ch: .95, cr: .72, pao: 3.8, serp: 1 },
  { cab: [14.6, 12.2, 12.4], foc: [12, 7, 7.6, -4.4, 8.6], comp: 2, rq: 8, rp: 8, pf: 8, pt: 8, rm: 3.2, pata: 3.4, alto: 14, avanco: 4, tam: 'g', af: .5, oy: .22, or: .56, og: .26, ch: 1.02, cr: .7, pao: 5, serp: 1 }];

/* ---------- caminhos do corpo: [cabeça, pontos do pescoço ao rabo] em coordenadas do chão ---------- */
const onde = (l, k, a, f = .9) => l.map(([x, y, z], i) => [x, y + sin(k * TAU - i * f) * a * min(1, i / 2), z]);
const VOO = k => [[-15, 33 + sin(k * TAU) * 1.6, 13], onde([[-14, 25, 8], [-9, 15, 5], [2, 11, 1], [13, 17, -3], [21, 27, -6], [30, 27, -8], [37, 18, -8], [44, 15, -8], [50, 21, -8]], k, 2.4)];
const ROLO = (R, r, voltas, alto, k, fim) => { const l = [], n = 18; for (let i = 0; i <= n; i++) { const v = i / n, a = -.5 * PI + .5 - v * voltas * TAU, q = R * lerp(.72, 1.12, v); l.push([sin(a) * q * 1.16, lerp(alto, r * .9, min(1, v * 1.5)), cos(a) * q * .74]); } return fim ? [...fim, ...l] : l; };
const POSE = { // estágio 2
  parado: k => ({ via: VOO(k), asa: .5 + sin(k * TAU * 2) * .5, c: [.04, .16, sin(k * TAU) * .05] }),
  anda: k => ({ via: [[-20, 26 + sin(k * TAU + .6) * 3, 8], onde([[-13, 22, 4], [-3, 21, 0], [8, 22, -2], [19, 23, -4], [30, 22, -5], [40, 22, -5], [49, 23, -5]], k, 6, 1.05)], asa: .5 + sin(k * TAU * 2) * .5, c: [.02, -.5, sin(k * TAU) * .08], boca: 'ri' }),
  dorme: k => ({ via: [[-9, 11.6 + onda(k) * .6, 17], ROLO(17, 6, 1.6, 7, k, [[-3, 8, 12]])], asa: .06, chao: 1, quente: 1, olho: 'fecha', c: [.2, .1, .1] }),
  carinho: k => ({ via: [[-6 + sin(k * TAU) * 1.4, 32, 15], onde([[-7, 24, 9], [-8, 14, 5], [2, 9, 1], [14, 12, -3], [21, 22, -6], [16, 31, -8], [22, 38, -8]], k, 1.4)], asa: .4 + onda(k) * .3, olho: 'feliz', boca: 'ri', c: [-.12, 0, .26 + sin(k * TAU) * .06], oE: -.3, oD: .3 }),
  festa: k => ({ via: [[-13, 36 + sin(k * TAU * 2) * 3, 13], onde([[-13, 28, 8], [-9, 17, 5], [2, 12, 1], [14, 18, -3], [21, 29, -6], [31, 29, -8], [39, 21, -8], [47, 26, -8]], k * 2, 3.4)], asa: .5 + sin(k * TAU * 3) * .5, olho: 'feliz', boca: 'ri', c: [-.1, .1, sin(k * TAU) * .14], entrega: k }),
  nivel: k => { const a = suave(trecho(k, .08, .9)) * TAU * 1.5, l = []; for (let i = 0; i < 9; i++) { const q = a - i * .42 + .2, d = 1 - pico(k, 0, 1) * .1; l.push([-sin(q) * 30 * d, 20 + pico(k, 0, 1) * 14 - i * 1.6 + cos(q) * -9, cos(q) * 13]); } const h = l.shift(); return { via: [[h[0], h[1] + 6, h[2] + 4], [soma(h, [0, 1, 0]), ...l]], asa: .5 + sin(k * TAU * 5) * .5, olho: 'feliz', boca: 'ri', c: [0, 0, 0], luz: 1 }; },
};
const GRANDE = { // estágio 3: enrolada como sofá
  parado: k => ({ via: [[-7, 47 + onda(k) * 1, 18], ROLO(24, 9, 1.93, 17, k, [[-6, 37, 12], [-3, 27, 2], [6, 20, -8]])], asa: .34 + onda(k) * .08, chao: 1, c: [.06, .1, sin(k * TAU) * .03], patas: 1 }),
  anda: k => { const p = POSE.anda(k); return { ...p, via: [[-26, 34 + sin(k * TAU + .6) * 3, 12], onde([[-16, 27, 6], [-4, 24, 0], [10, 25, -3], [23, 26, -5], [36, 24, -6], [48, 24, -6], [58, 27, -6]], k, 6, 1.05)] }; },
  dorme: k => ({ via: [[-12, 15.5 + onda(k) * .8, 24], ROLO(24, 9, 1.93, 13, k, [[-3, 14, 15]])], asa: .04, chao: 1, quente: 1, olho: 'fecha', c: [.2, .08, .08] }),
  carinho: k => ({ via: [[2 + sin(k * TAU) * 1.4, 43, 21], ROLO(24, 9, 1.93, 17, k, [[-2, 34, 14], [-3, 26, 2], [6, 20, -8]])], asa: .3 + onda(k) * .16, chao: 1, olho: 'feliz', boca: 'ri', c: [-.04, 0, .3 + sin(k * TAU) * .05], patas: 1, oE: -.3, oD: .3 }),
  festa: k => ({ via: [[-6, 48 + abs(sin(k * TAU)) * 4, 17], ROLO(24, 9, 1.93, 17, k, [[-6, 37, 12], [-3, 27, 2], [6, 20, -8]])], asa: .7 + sin(k * TAU * 2) * .3, chao: 1, olho: 'feliz', boca: 'ri', c: [-.14, .06, sin(k * TAU) * .12], entrega: k, patas: 1 }),
  nivel: k => { const p = POSE.nivel(k); return { ...p, via: [p.via[0].map((x, i) => x * (i ? 1.14 : 1.3)), p.via[1].map(([x, y, z]) => [x * 1.3, y * 1.14, z * 1.4])] }; },
};
// da pose do corpo comprido para a pose do kit: peito logo atrás da cabeça
const longa = (n, k, m) => { const g = m.cab[0] > 12 ? GRANDE : POSE, q = g[n](k), [h, l] = q.via; return { ...BASES.dePe(m), olho: 'aberto', ...q, corpo: l, q: [l[0][0], l[0][1], l[0][2] - 1], inc: 0, co: [h[0] - l[0][0], h[1] - l[0][1], h[2] - l[0][2] - 1], FE: [4, 4, 2], FD: [4, 4, 2], TE: [4, 4, 0], TD: [4, 4, 0], vira: 0, orb: sin(k * TAU * 2) * .8 }; };
const misto = (n, f) => (k, m, q, p) => m.serp ? longa(n, k, m) : f ? f(k, m, q, p) : p;
// o espirro: puxa o ar, segura, atchim, susto com a própria fumaça
const espirra = (k, p) => { const a = suave(trecho(k, .06, .42)), b = pico(k, .46, .7), z = trecho(k, .46, .5); p.pao = 0; p.olho = k < .44 ? (k > .16 ? 'fecha' : 'susto') : k < .68 ? 'feliz' : 'susto'; p.boca = k < .16 ? 'torta' : k < .44 ? 'o' : k < .66 ? 'ri' : 'o'; p.c = [(k < .46 ? -.36 * a : .22 * b), p.c?.[1] || 0, p.c?.[2] || 0]; p.co = [p.co[0], p.co[1] + (k < .46 ? a * 1.6 : -b * 2), p.co[2] + (k < .46 ? -a * 2 : b * 3)]; p.oE = p.oD = k < .46 ? a * .8 : -.4 * z; return p; };

function desenha(c, m, e, p) {
  if (!m.serp) { // filhote
    const J = c.mat(JADE, 'normal', { contraste: 1.08 }), C = c.mat(CREME), CE = c.mat('#eccbb4'), JE = c.mat('#3a9f90'), F = c.mat(BRASA), at = c.anim === 'parado' || c.anim === 'gesto' ? pico((c.k * 2) % 1, .1, .5) * .3 : .5 + sin(c.k * TAU * 2) * .5;
    c.rabo({ mat: J, compr: 13, r: 3, forma: 'fio', gota: [[0, 1.2], [.4, .9], [.8, .56], [1, .3]] }); const r = c.pontaRabo; for (const s of [-1, 0, 1]) chama(c, [r, soma(r, [s * 1.6, 2.4, 0]), soma(r, [s * 2.6 + sin(c.k * TAU) * .5, 5.6 - abs(s) * 1.6, 0])], 1.9 - abs(s) * .4, 'pr' + s, s ? '#e2604f' : 0);
    for (const s of LADOS) asa(c, { R: c.peito.R, p: vai(c.peito, [s * m.rp * .8, m.rp * .86, -m.rp * .5]) }, s, 10, .45 + at * .55, 1);
    c.pernas({ mat: J, pata: C }); c.tronco({ mat: J, pinta: (u, v, i, P) => { const [x, y, z] = P.local(i, c.peito); if (z > 0 && abs(x) < m.rp * .66 - y * .1) return ((y + 20) % 3) < .7 ? CE : C; return undefined; } }); c.pescocao({ mat: J }); void JE; void F; cabeca(c, m, e, p);
    if (c.anim === 'dorme') { paozinho(c, filho(c.raiz, [-11, 4, 12], rot(0, .4, 0)), 4.4, { g: 'paoq' }); } if (p.oferece) { const h = { R: c.raiz.R, p: soma(meio(c.membro.FE.pe, c.membro.FD.pe, .5), [0, 3.4, 0]) }; paozinho(c, h, 4 * p.oferece, { g: 'paof' }); } return;
  }
  const g = e === 3 ? 9.4 : 6.6, l = p.corpo, d = p.chao, perf = d ? [[0, .72], [.08, .82], [.2, .98], [.5, 1.02], [.76, .78], [.92, .42], [1, .24]] : undefined, comp = e === 3 ? (d ? 330 : 100) : d ? 200 : 96;
  const cam = serpente(c, l, g, { ref: d ? [0, -1, .4] : [-.1, -.8, .75], costa: d ? [0, 1, -.2] : [.1, 1, -.6], comp, perf, fixo: d ? 's' + e + l[0] + l[1] : 0, tufos: d ? 6 : 8, barriga: d ? .16 : .62 }), P0 = cam(0)[0]; c.pescoco = P0;
  const [ab, dir] = cam(d ? .1 : .2); void dir; for (const s of LADOS) asa(c, { R: c.raiz.R, p: soma(ab, gira(c.raiz.R, [s * g * .7, g * .5, -g * .7])) }, s, e === 3 ? 38 : 21, p.asa);
  // colarinho de crina
  for (let i = 0; i < 7; i++) { const a = (i / 6 - .5) * 4.6, z = -m.cab[2] * .5, q = [sin(a) * m.cab[0] * .72, cos(a) * m.cab[1] * .62, z], f = [sin(a) * m.cab[0] * 1.3, cos(a) * m.cab[1] * 1.2 - 1, z - 3], h = [sin(a) * m.cab[0] * 1.5 + round(sin(c.k * TAU + i) * 3.2) / 4, cos(a) * m.cab[1] * 1.3 - 3, z - 6]; chama(c, [q, f, h], m.cab[1] * .32, 'juba' + i, i & 1 ? '#e2604f' : 0, c.cabeca); }
  if (!d) { const W = (x, y, z) => gira(c.raiz.R, [x, y, z]), fr = cam(.17)[0], tr = cam(.52)[0], b = sin(c.k * TAU) * 1.2; for (const s of LADOS) { const a = soma(fr, W(s * g * .6, -g * .3, 2)); patinha(c, a, soma(a, W(s * 2.4, -3.4, 2)), soma(a, W(s * 1.6 + (p.entrega ? -s * 2 : 0), -6 + b, 5)), m.rm, 'pf' + s); const q = soma(tr, W(s * g * .5, -g * .4, 1)); patinha(c, q, soma(q, W(s * 2.4, -3.6, 0)), soma(q, W(s * 2 + 1, -7.4 - b, -1)), m.rm, 'pt' + s); } }
  if (p.patas) for (const s of LADOS) { const a = vai(c.raiz, [-6 + s * 9, 22, 12]), q = vai(c.raiz, [-6 + s * 10.5, 15.5, 25]); patinha(c, a, vai(c.raiz, [-6 + s * 13, 18, 19]), q, m.rm * 1.1, 'pf' + s, 1); }
  if (p.quente) paozinho(c, filho(c.raiz, [e === 3 ? 13 : 9, e === 3 ? 21 : 13, 4], rot(0, -.3, .1)), e === 3 ? 7 : 5, { g: 'paoq' }); cabeca(c, m, e, p);
  if (p.entrega != null) { const k = p.entrega, q = suave(trecho(k, .1, .4)) * (1 - trecho(k, .92, 1)), r = (e === 3 ? 6 : 4.6) * q; if (r > .6) paozinho(c, filho(c.raiz, e === 3 ? [-6, 24 + pico(k, .1, .5) * 6, 30] : [-13, 15 + pico(k, .1, .5) * 6, 20], rot(0, 0, sin(k * TAU * 2) * .12)), r, { g: 'paof' }); }
}
const MAPA_F = ['..A...', '.ABA..', 'ABBCB.', 'ABCCCB', '.ABCBA', '..AA..'];
const GIRO_FOGO = (T, x, y, k, s, q) => { for (let i = 0; i < 12; i++) { const v = i / 12, a = k - v * .34; if (a < 0 || a > 1) continue; const d = a * (30 + 14 * q), X = x + s * (3 + d) + sin(i * 9) * a * 4, Y = y + sin(i * 5 + a * 7) * a * 7 * q - a * 3, r = (1 - a) * (3.4 * q) + 1; for (let j = -r; j <= r; j++) for (let h = -r; h <= r; h++) if (h * h + j * j <= r * r) { const X1 = round(X + h), Y1 = round(Y + j); if (X1 >= 0 && Y1 >= 0 && X1 < T.w && Y1 < T.h) T.p[Y1 * T.w + X1] = a < .3 ? 0xffc4f0ff : a < .6 ? 0xff5cb4ff : a < .85 ? 0xff5c6aff : 0xffa892b4; } } };

const broa = pet({
  id: 'dm-broa', nome: 'Broa', jeito: 'Guardiã do pão. Cospe fogo, mas pede desculpa.', tipo: 'quadrupede', medidas: MEDIDAS, desenha, brilho: '#ffd98a', amor: '#ff7a7a',
  anims: {
    parado: { n: 16, fps: 8, f: misto('parado', (k, m, q, p) => { p.pao = 1; p.paoR = sin(k * TAU * 2) * .1; p.boca = 'quieta'; if (q === 5 || q === 6) p.oD = .7; return p; }) },
    anda: { n: 12, fps: 11, f: misto('anda', (k, m, q, p) => { p.pao = 1; p.r = [sin(k * TAU - 1.6) * .9, .8, .5]; return p; }) },
    dorme: { n: 12, fps: 4, f: misto('dorme', (k, m, q, p) => { p.co[0] -= 2; p.r = [1.1, .1, 1.3]; return p; }) },
    carinho: { n: 12, fps: 12, f: misto('carinho', (k, m, q, p) => { p.q[0] += q & 1 ? .5 : -.5; return p; }) },
    festa: { n: 24, fps: 12, f: misto('festa', (k, m, q, p) => { if (k < .3) { const b = espirra(.3 + k * 1.3, { ...BASES.senta(m) }); return b; } const j = abs(sin(k * TAU * 1.5)); p.oferece = suave(trecho(k, .3, .42)); p.olho = 'feliz'; p.boca = 'ri'; const y = m.pt + m.comp + m.rp * .3 + j * 2; p.FE = [2.4, y, m.rp + 3.5]; p.FD = [2.4, y, m.rp + 3.5]; p.pulo = j * 5; return p; }) },
    nivel: { n: 24, fps: 13, f: misto('nivel') },
  },
  gesto: { cada: CICLO, n: 18, fps: 9, f: (k, m, q, p) => espirra(k, m.serp ? longa('parado', k, m) : p) },
  frente(T, x, y, { anim, t, estagio: e, g }) {
    const m = MEDIDAS[e - 1], d = anim === 'gesto' ? (t % CICLO) / 2 : anim === 'festa' && e === 1 ? .3 + (t % 2) / 2 * 1.3 : 0; if (d > .46 && d < .82) { const h = e === 1 ? [x + 2, y - 15] : e === 2 ? [x - 8, y - 28] : [x + 2, y - 40]; GIRO_FOGO(T, h[0] + m.foc[0] * .5, h[1], (d - .46) / .36, 1, e === 1 ? 1 : e === 2 ? 1.2 : 1.5); }
    if (d > .7 && d < 1) for (const s of LADOS) { const k = (d - .7) / .3; solta(T, 'ponto', x + s * (4 + k * 5) + (e === 2 ? -14 : 0), y - (e === 1 ? 18 : e === 2 ? 30 : 42) - k * 12, '#e8dcec'); }
    if (anim === 'carinho') for (const s of LADOS) { const k = (t * 3) % 1; solta(T, ['x', 'x'], x + s * (12 + e * 5 + k * 4), y - 1, k < .5 ? '#fcebd9' : '#c8a4b4'); } if (anim === 'dorme' || (anim === 'festa' && e > 1 && (t % 2) > .7)) { const X = anim === 'dorme' ? x + [-11, 9, 13][e - 1] : x + (e === 2 ? -13 : -6), Y = y - (anim === 'dorme' ? [9, 20, 30][e - 1] : e === 2 ? 22 : 34); for (let i = 0; i < 9; i++) { const k = (t * .7 + i / 9) % 1; if (k < .8) solta(T, ['x'], X + sin(k * 9 + i) * 1.6 + (i % 3 - 1) * 3, Y - k * 12, '#fff6ec'); } }
    if (anim === 'nivel' && e > 1) for (let i = 0; i < 46; i++) { const n = t % (24 / 13) / (24 / 13), a = suave(trecho(n, .08, .9)) * TAU * 1.5 - 3.4 - i * .06, k = i / 46; if (cos(a) < 0) continue; const X = x - sin(a) * 30 * (e === 3 ? 1.3 : 1), Y = y - 18 - pico(n, 0, 1) * 16 - 6; solta(T, k < .4 ? 'ponto' : ['x'], X, Y - sin(a * 2) * 4, k < .3 ? '#fff6d0' : k < .65 ? '#ffd98a' : '#ff8a5c'); }
  },
  arte(T, x, y, t, op, r) { // assou uma padaria inteira enquanto a pessoa não vinha
    const e = op.estagio || 1, L = ['..KKKKK..', '.KLLBBBK.', 'KLwBwBwBK', 'KBBwBwBSK', 'KSBBBBSSK', '.KKKKKKK.'], c = { K: 0xff343a7a, L: 0xff8ad9ff, B: 0xff52a4ed, S: 0xff3e74c8, w: 0xffc8f0ff }, po = (X, Y) => L.forEach((l, j) => [...l].forEach((v, i) => { const a = round(X) + i, b = round(Y) + j; if (c[v] && a >= 0 && b >= 0 && a < T.w && b < T.h) T.p[b * T.w + a] = c[v]; })); for (let n = 0, q = 7; q > 0; q--) for (let i = 0; i < q; i++, n++) { const k = min(1, max(0, t * 5 - n * .12)); if (k > 0) po(x - q * 4.5 + i * 9 + (e > 1 ? 26 : 24), y - 6 - (7 - q) * 5 - (1 - k) * 40); } r.pinta(T, x - 20, y, { ...op, anim: t < 2.6 ? 'festa' : 'parado', t, efeitos: 0 });
  },
});
// no estágio 2 ela é comprida: a miniatura enquadra a cara, não o meio do corpo
const miniKit = broa.mini; broa.mini = function (lado = 60, op = {}) { if ((op.estagio ?? 2) !== 2) return miniKit.call(this, lado, op); const g = broa.quadro({ estagio: 2, giro: .4, ...op }), T = { w: lado, h: lado, p: new Uint32Array(lado * lado) }, X = g.w > lado - 2 ? 1 : (lado - g.w) >> 1, Y = max(1, (lado - g.h) >> 1); for (let y = 0; y < g.h && y + Y < lado; y++) for (let x = 0; x < g.w && x + X < lado; x++) { const c = g.p[y * g.w + x]; if (c) T.p[(y + Y) * lado + x + X] = c; } return T; };
export default broa;

/* ---------- a guardiã do mirante: cabeça de 48 px e anéis atrás do telhado. Usada pela cena, pela festa e pela capa ---------- */
const memo = new Map();
export function cabecona(luz, { olho = 'aberto', boca = 'quieta', esc = 1.55, giro = .5, inc = .1, tomba = 0, q = 0, orelha = 0, pao = 0 } = {}) {
  luz._pet ??= 'g' + memo.size; const k = [luz._pet, olho, boca, esc, giro, inc, tomba, q, orelha, pao].join(); let g = memo.get(k); if (g) return g; const m0 = MEDIDAS[2], m = { ...m0, cab: m0.cab.map(v => v * esc), foc: m0.foc.map(v => v * esc), pao: 6, tam: 'g' };
  g = cena3d(c => { c.k = q / 8; c.giro = giro; c.m = m; c.p = { olho, boca, oE: orelha, oD: 0, orb: sin(q / 8 * TAU) * .6, pao }; c.cabeca = { R: mul(rot(0, giro, 0), mul(rot(inc, 0, 0), rot(0, 0, tomba))), p: [0, 60, 0] }; for (let i = 0; i < 9; i++) { const a = (i / 8 - .5) * 4.9, b = c.cabeca, z = -m.cab[2] * .5; chama(c, [vai(b, [sin(a) * m.cab[0] * .7, cos(a) * m.cab[1] * .6, z]), vai(b, [sin(a) * m.cab[0] * 1.24, cos(a) * m.cab[1] * 1.2, z - 4]), vai(b, [sin(a) * m.cab[0] * 1.46 + sin(q / 8 * TAU + i) * 1.2, cos(a) * m.cab[1] * 1.34 - 4, z - 9])], m.cab[1] * .3, 'juba' + i, i & 1 ? '#e2604f' : 0); } cabeca(c, m, 3, c.p); }, luz); if (memo.size > 90) memo.delete(memo.keys().next().value); memo.set(k, g); return g;
}
// anéis do corpo por pontos na tela (x, y para baixo, z), pintados uma vez
export function aneis(luz, pts, r, comp, o = {}) { return cena3d(c => { c.k = 0; serpente(c, pts.map(([x, y, z]) => [x, y + 30, z]), r, { comp, ...o }); }, luz); }
