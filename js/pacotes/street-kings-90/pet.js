// Fiapo: vira-lata comprido de pelo arame, veterano da rua. Sabe doze truques e não faz nenhum quando pedem.
import { pet, onda, pico, rot, filho, gira, soma } from '../../boneco/pets/_kit.js';
import { TINTA, CREME, SOL, CORAL, AZUL, MENTA, PESSEGO, dupla, Tela } from './rua.js';
import { prancha } from './roupas.js';
const { sin, cos, abs, min, max, floor, round, PI, sqrt } = Math, TAU = PI * 2, LADO = [-1, 1];
export const MEDIDAS = [
  { e: 1, cab: [9.6, 8, 8.2], foc: [5.2, 4, 4.8, -2.8, 6], boch: .96, comp: 7, rq: 5, rp: 4.4, pf: 5, pt: 3.4, rm: 1.8, pata: 2.4, alto: 8.6, avanco: 2, tam: 'p', orelha: 8.4 },
  { e: 2, cab: [11, 9, 9.6], foc: [6, 4.8, 6.6, -3.4, 7], boch: .95, comp: 12, rq: 6, rp: 5.4, pf: 8, pt: 5.6, rm: 2.2, pata: 2.9, alto: 11, avanco: 3, tam: 'm', orelha: 10 },
  { e: 3, cab: [12.6, 10.2, 11], foc: [7, 5.6, 8, -4, 8], boch: .94, comp: 15, rq: 7.4, rp: 6.6, pf: 11, pt: 7.4, rm: 2.7, pata: 3.4, alto: 12.8, avanco: 3.6, tam: 'g', orelha: 12 },
].map(m => Object.fromEntries(Object.entries(m).map(([n, v]) => [n, ['e', 'tam', 'boch'].includes(n) ? v : Array.isArray(v) ? v.map(q => q * .92) : v * .92])));
const COLA = (c, b, r) => { const l = c.mat('#e0703c'), k = c.mat(TINTA, 'chapado'); c.torno(b, [...Array(9)].map((_, i) => { const a = (i / 8 - .5) * PI; return [sin(a) * r, max(.1, cos(a) * r), max(.1, cos(a) * r)]; }), { mat: l, g: 'bola', lados: 16, pinta: (u, v, i, P) => { const [x, y, z] = P.local(i, b); return abs(x) < .55 || abs(y) < .5 || abs(abs(x) - r * .62 - z * z * .012) < .5 && r > 4.6 ? k : undefined; } }); };

export function desenha(c, m, e, p) {
  const K = c.mat('#a8a0b8'), W = c.mat('#e9e2ee'), D = c.mat('#6d6288'), P2 = c.mat('#c9c2d4'), S = c.mat('#857b9c', 'normal', { teto: 4 }), H = c.cabeca, [ra, rb, rc] = m.cab, f = m.foc, deitado = p.inc < .4;
  // pelo arame: fiapos claros e escuros, cada um torto para um lado
  const arame = (r, base) => (u, v, i, P) => { const l = P.local(i, r), a = l[2] * .9 + l[1] * .35, b = l[1] * 1.1 - l[2] * .2 + l[0] * .3, h = (floor(a / 1.7) * 7 + floor(b / 3.4) * 13) & 15; return h === 3 || h === 9 ? S : h === 6 ? P2 : base?.(l); };
  c.rabo({ mat: K, forma: 'felpa', compr: m.rq * 2.1, r: m.rm * 1.35, ponta: W }); c.pernas({ mat: K, pata: W, dedos: D });
  c.tronco({ mat: K, pinta: arame(c.peito, l => l[1] < -m.rp * .35 || l[2] > m.rp * .5 && abs(l[0]) < m.rp * .55 ? W : l[1] > m.rp * .5 && l[2] < -m.rp * 1.3 ? D : undefined) }); c.pescocao({ mat: K, r: 0, pinta: (u, v) => abs(u) < .13 ? W : undefined });
  const tufo = (o, a, d, r, mt, g) => c.mecha(o, [a, soma(a, d.map(v => v * .55)), soma(a, [d[0], d[1] - r * .5, d[2]])], r, .62, { mat: mt, g });
  // franja do peito e do cotovelo
  if (!deitado) for (const s of [-1, 0, 1]) tufo(c.peito, [s * m.rp * .4, -m.rp * .1, m.rp * .74], [s * 1.4, -3 - e, 1.4], 1.6 + e * .3, W, 'franja' + s);
  // cabeça: topete, bochecha, orelha peluda, bigode de general e barbicha
  c.cranio({ mat: K, focinho: W, pinta: arame(H, l => l[2] < 0 && l[1] > 0 ? D : undefined) });
  c.orelhas({ mat: D, tam: m.orelha, abre: 0, larg: .46, ponta: S }); for (const s of LADO) for (let i = 0; i < 2; i++) tufo(H, [s * ra * .84, -rb * (.1 + i * .3), rc * (.24 - i * .1)], [s * (3 + e * .8), -1.6 - i * 1.4, .4], 1.7 + e * .35, K, 'boch' + s + i);
  c.rosto({ iris: '#8a5a2c', iris2: '#ffb84a', cor: '#2b1c4c', bochecha: '#e8849a', y: -.02, afasta: .54, nariz: '#2b1c4c' });
  const by = f[3] + f[1] * .08, bz = f[4] + f[2] * .62; for (const s of LADO) { tufo(H, [s * f[0] * .34, by, bz], [s * (3.4 + e * 1.1), -3 - e * .8, -.4], 1.9 + e * .4, W, 'bigode' + s); if (e > 1) tufo(H, [s * f[0] * .6, by - 1, bz - 2.4], [s * (3 + e), -2.4 - e * .4, -1], 1.7 + e * .3, P2, 'bigodeB' + s); }
  // sobrancelha: o rosto dele inteiro mora nela
  const br = p.olho === 'bravo' || p.olho === 'meio' ? -1.2 : p.olho === 'pidao' || p.olho === 'susto' ? 1.6 : 0, ey = rb * (e === 1 ? .46 : .52) + br * .5, Bw = c.mat('#5f5180'); for (const s of LADO) tufo(H, [s * ra * .2, ey + (br > 0 ? 1.4 : 0), rc * .92], [s * (ra * .5), 1 - br * .8, -1.4], 1.2 + e * .3, Bw, 'sobr' + s);
  for (let i = 0; i < 3; i++) if (e < 3) tufo(H, [(i - 1) * 2.2, rb * .86, rc * .1], [(i - 1) * 3.4 + 1, 4 + e, 2 - i], 1.7 + e * .3, i & 1 ? P2 : K, 'topete' + i);
  // bandana: no olho, na testa e, no veterano, no pescoço, com boné, corrente e um pastel de reserva
  const [p1, p2] = dupla(), B = c.mat(p1), Bb = c.mat(p2), W1 = c.mat(CREME, 'chapado');
  if (e < 3) { const y = rb * (e === 1 ? .5 : .72), t = e === 1 ? -.4 : .06, R = v => sqrt(max(.1, 1 - (v / rb) ** 2)); c.torno(filho(H, [0, 0, 0], rot(-.1, 0, t)), [[y - 1.8, ra * R(y - 1.8) + .5, rc * R(y - 1.8) + .5], [y - 1.4, ra * R(y - 1.4) + 1.3, rc * R(y - 1.4) + 1.3], [y + 1.6, ra * R(y + 1.6) + 1.3, rc * R(y + 1.6) + 1.3], [y + 2.2, ra * R(y + 2.2) + .4, rc * R(y + 2.2) + .4]], { mat: B, g: 'faixa', lados: 20, pinta: (u, v) => v > .4 && v < .66 && floor(abs(u) * 34) % 3 === 0 ? W1 : undefined }); for (const s of LADO) tufo(H, [s * 1 - ra * .5, y + 1, -rc * .8], [s * 2 - 4, -3 - e, -2], 1.6, B, 'no' + s); }
  else {
    c.torno(filho(H, [0, 0, 0], rot(-.12, .5, .05)), [[rb * .66, ra * .82 + .6, rc * .82 + .6], [rb * .66 + .5, ra * .82 + 1.6, rc * .82 + 1.6], [rb * 1.1, ra * .8 + 1, rc * .8 + 1], [rb * 1.4, ra * .54, rc * .54], [rb * 1.5, .1, .1]], { mat: c.mat(AZUL, 'brim'), g: 'bone', lados: 20, pinta: (u, v) => abs(u) < .12 && v > .2 && v < .9 ? c.mat(CREME) : v < .2 ? c.mat(AZUL, 'brim', { teto: 2 }) : undefined });
    const o = filho(H, [0, rb * .86, 0], rot(-.02, .5, 0)); c.pano(o, (u, v) => [u * 2 * ra * .82, 1.4 - v * 2.2 - (u * 2) ** 2 * .7, sqrt(max(0, 1 - (u * 1.5) ** 2)) * (rc * .84 + v * 8)], 7, 10, { mat: c.mat(SOL, 'brim'), g: 'aba' }); c.pano(o, (u, v) => [u * 2 * ra * .82, .3 - v * 2.2 - (u * 2) ** 2 * .7, sqrt(max(0, 1 - (u * 1.5) ** 2)) * (rc * .84 + v * 8)], 5, 8, { mat: c.mat('#4fae8e'), g: 'aba' });
    c.coleira({ mat: c.mat('#c8c4dc', 'metal'), r: (m.rn || m.rp * .72) + 1.8, k: .3 }); const q = c.frenteColar; if (q && !deitado) { const b = { R: c.raiz.R, p: soma(q, gira(c.raiz.R, [0, -3.4, 1.6])) }, O = c.mat('#fff6e4'); c.tubo(b, [[-3.4, 0, 0], [3.4, 0, 0]], [[0, 1.2], [1, 1.2]], { mat: O, g: 'osso', lados: 7 }); for (const s of LADO) for (const t of LADO) c.bola(b, [s * 3.6, t * 1.1, 0], [1.5, 1.4, 1.3], { mat: O, g: 'osso' }); }
    // o pastel fica preso na correia, para emergência
    if (!deitado && c.anim !== 'festa') { const r = { R: c.raiz.R, p: c.quadril.p }, b = filho(c.quadril, [m.rq * 1.02, m.rq * .5, m.comp * .3], rot(.1, PI / 2 - .2, .2)); void r; const pt = []; for (let i = 0; i <= 8; i++) { const a = PI * i / 8; pt.push([cos(a) * 5, sin(a) * 4.6]); } c.placa(b, pt.reverse(), 2.2, { mat: c.mat('#ffc65a'), g: 'pastel', pinta: (u, v, i, P) => { const l = P.local(i, b); return l[1] < 1 ? (floor(l[0] + 20) & 1 ? c.mat('#d98a3a') : undefined) : undefined; } }); }
  }
  // o skate que virou cama
  if (c.anim === 'dorme') { const b = { R: c.raiz.R, p: soma([0, 4.6, 0], gira(c.raiz.R, [0, 0, 1])) }; prancha(c, filho(b, [0, 0, 0], rot(PI / 2, 0, 0)), 'pastel', m.comp * .72 + 11 + e, 5 + e * 1.5); }
  if (p.bola) { const r = e === 1 ? 5 : e === 2 ? 5.6 : 6, onde = p.bola === 2 ? { R: c.raiz.R, p: soma([0, r, 0], gira(c.raiz.R, [0, 0, p.co[2] + rc + f[2] + r * .4])) } : filho(H, [0, f[3] - f[1] * .5, f[4] + f[2] * .6 + r * .6], rot(.3, .4, .2)); COLA(c, onde, r); }
}
const deCostas = (m, p, k, gi) => { const s = sin(k * TAU), w = (a, x) => [m.rp * a, -m.pf * (.8 + .16 * sin(k * TAU * 2 + x)), m.rp * .3, 'c']; return { ...p, q: [0, m.rq * .94, -m.comp * .4], inc: 0, rol: PI - .3, co: [-m.rp * .4, m.cab[1] * .2, m.avanco * 2 + m.cab[2] * .8], c: [-.1, 0, .5 + s * .06], FE: w(.7, 0), FD: w(.7, 2), TE: [m.rq * 1.1, m.rq * 2 + s, 2], TD: [m.rq * .5, m.rq * 2.1 - s, 2], r: [.6, .15, .8], olho: 'feliz', boca: 'ri', gi, pulo: 0, est: 0 }; };
let patas;
export const ficha = {
  id: 'sk-fiapo', nome: 'Fiapo', jeito: 'Veterano da rua: 12 truques e nenhum quando pedem.', tipo: 'quadrupede', medidas: MEDIDAS, desenha, brilho: SOL, amor: PESSEGO,
  anims: {
    parado: { f: (k, m, q, p) => { p.olho = m.e === 3 && p.olho === 'aberto' ? 'aberto' : p.olho; p.r = [sin(k * TAU) * .5, .5, .5]; return p; } },
    // ginga: o corpo comprido vai para um lado e a orelha bate do outro
    anda: { n: 12, fps: 12, f: (k, m, q, p) => { p.gi = sin(k * TAU) * .16; p.rol = cos(k * TAU) * .09; p.oE = max(0, sin(k * TAU * 2)) * .5; p.oD = max(0, -sin(k * TAU * 2)) * .5; p.r = [sin(k * TAU + 1) * .8, .7, .5]; p.boca = 'lingua'; return p; } },
    // dorme em cima do skate, que rola um tiquinho para lá e para cá
    dorme: { n: 24, fps: 5, f: (k, m, q, p) => ({ ...p, pulo: 6.4, c: [.12, 0, .12], r: [.9, .1, 1.2] }) },
    // entrega a bola, pensa melhor e pega de volta
    carinho: { n: 24, fps: 9, f: (k, m, q, p) => { const larga = k > .3 && k < .72, desce = pico(k, .14, .44) + pico(k, .6, .9); p.bola = larga ? 2 : 1; p.TE = [m.rq * .9, 0, p.TD?.[2] ?? 2]; p.rol = 0; p.co = [0, p.co[1] - desce * m.alto * .3, p.co[2] + desce * 2]; p.c = [.1 + desce * .3, 0, larga ? .16 : 0]; p.olho = larga ? k > .56 ? 'meio' : 'pidao' : k > .8 ? 'feliz' : 'aberto'; p.boca = larga ? 'quieta' : 'reta'; p.r = [sin(k * TAU * 4) * .6, .7, .4]; return p; } },
    // moinho de costas: uma volta por vez, sem pressa
    festa: { n: 24, fps: 12, f: (k, m, q, p) => deCostas(m, p, k, k * TAU) },
    nivel: { n: 22, fps: 13, f: (k, m, q, p) => { const j = pico(k, .22, .74); p.gi = 1.25 * min(1, k * 7, (1 - k) * 7); if (j > 0) Object.assign(p, { q: [0, m.rq + m.pt * .6, -m.comp * .5], inc: .16 - (k - .48) * .9, rol: 0, pulo: j * (m.alto + 9), FE: [m.rp * .6, -m.pf * .4, m.pf * .9, 'c'], FD: [m.rp * .6, -m.pf * .4, m.pf * .9, 'c'], TE: [m.rq * .6, 2, -m.comp - 4], TD: [m.rq * .6, 2, -m.comp - 4], oE: .7, oD: .7, boca: 'ri', olho: 'feliz' }); return p; } },
  },
  // olha de lado, ergue uma sobrancelha e finge que não ouviu
  gesto: { cada: 12, n: 22, fps: 9, f: (k, m, q, p) => { const a = pico(k, .04, .96) > .3 ? 1 : 0; p.c = [a * -.06, a * (k < .55 ? .5 : -.4), a * .1]; p.olho = a ? k > .55 && k < .7 ? 'fecha' : 'meio' : 'aberto'; p.oE = k > .2 && k < .34 ? .8 : .1; p.boca = 'quieta'; return p; } },
  atras(T, x, y, o) { if (o.anim === 'nivel') aro(T, x, y, o, 0); },
  frente(T, x, y, o) { if (o.anim === 'nivel') aro(T, x, y, o, 1); },
  // carimbou a pata na parede e assinou
  arte(T, x, y, t, op = {}, eu) {
    if (!patas) { patas = new Tela(74, 40); const C = [MENTA, PESSEGO, SOL, '#8a5ae0', CORAL]; [[6, 26], [18, 14], [32, 22], [45, 9], [57, 18]].forEach(([a, b], i) => { patas.disco(a, b + 3, 4.4, 3.6, C[i]); for (const [p, q] of [[-4, -2], [-1.4, -4.4], [1.6, -4.4], [4.2, -2]]) patas.disco(a + p, b + q, 1.5, 1.9, C[i]); if (i & 1) patas.ret(a, b + 6, 1, 5, C[i]).px(a, b + 11, C[i]); }); patas.mapa(26, 32, ['K.K...K..', 'KK..K.KK.', 'K...K.K.K', 'K.K.KKKKK'], { K: TINTA }); }
    T.cola(patas, round(x) - 30, round(y) - 74); eu.pinta(T, x, y, { ...op, anim: 'parado', t, giro: .3 });
  },
};
// o aro da cesta por onde ele passa: metade atrás, metade na frente
function aro(T, x, y, o, frente) {
  const e = o.estagio, k = o.t % 1.7 / 1.7, a = (k - .14) / .68, R = 15 + e * 4, cy = y - 17 - e * 7, L = cos(o.giro || 0) < 0 ? -1 : 1, X0 = x + L * (R + 26) * (1 - 2 * a), v = min(1, a * 6, (1 - a) * 6); if (v <= .1) return;
  for (const [g, c] of [[2, TINTA], [0, CORAL]]) for (let i = 0; i < 110; i++) { const q = i / 110 * TAU; if (cos(q) * L > 0 !== !!frente) continue; T.ret(round(X0 + cos(q) * R * .4) - g / 2, round(cy + sin(q) * R * v) - g / 2, 2 + g, 2 + g, !g && sin(q) < -.4 ? '#ffb08a' : c); }
}
export default pet(ficha);
