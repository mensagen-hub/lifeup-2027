// Pepita: comeu a conta de luz e nasceu brilhando. Guarda tampinha achando que é moeda.
import { pet, onda, pico, rot, filho, gira, soma } from '../../boneco/pets/_kit.js';
import { TIPOS, fixa } from '../../boneco/materiais.js';
import { OURO, VINHO, AGUA, CREME, VISTO, moeda, deitada, fagulha } from './ouro.js';
const { sin, cos, abs, min, max, floor, round, PI } = Math, TAU = PI * 2, LADO = [-1, 1];
// escama: luz de massa com meia-lua escura entre fileiras. A quina acende
TIPOS.glescama = () => ({ r: fixa(OURO), fx: (nx, ny, nz, u, v, f) => { const k = ny * .9 - nx * .3 + nz * .2; let q = f < 2 ? 2 : f === 2 ? 3 : k > .86 ? 5 : k > .72 ? 6 : f > 3 ? 5 : 4; if (ny < -.55 && nz > .1) q = f < 2 ? 2 : 7; return q; } });
TIPOS.glasa = () => ({ r: fixa(['#3a1238', '#5a1f52', '#7a2f6b', '#a03c78', '#d0587c', '#ff9a86', '#ffe0a0', '#8a78b4']), fx: (nx, ny, nz, u, v, f) => { const a = ((u + .5) * 3) % 1; return a < .12 ? 5 : f < 2 ? 1 : v > .8 ? 4 : v > .4 ? 3 : 2; } });
TIPOS.glasaacesa = () => ({ r: fixa(['#8a3f4e', '#c8606c', '#ff9a5a', '#ffb84a', '#ffd964', '#fff3b0', '#ffffff', '#ffd964']), fx: (nx, ny, nz, u, v, f) => { const a = ((u + .5) * 3) % 1; return a < .12 ? 1 : v > .8 ? 2 : v > .45 ? 3 : v > .2 ? 4 : 5; } });

export const MEDIDAS = [
  { e: 1, cab: [10, 8.4, 8.8], foc: [5.6, 3.6, 4, -2.8, 6.2], boch: 1, comp: 4.6, rq: 6.6, rp: 5.4, pf: 4.6, pt: 3, rm: 2, pata: 2.5, alto: 8.6, avanco: 1.6, tam: 'p', asa: 6 },
  { e: 2, cab: [11.6, 9.4, 9.8], foc: [6.6, 4.4, 5.6, -3.2, 7.2], boch: .98, comp: 8, rq: 7.4, rp: 5.8, pf: 7.4, pt: 5, rm: 2.5, pata: 3, alto: 16, avanco: 2.6, rn: 4.2, tam: 'm', asa: 15 },
  { e: 3, cab: [13.2, 10.6, 11.2], foc: [7.6, 5.2, 7, -3.8, 8.2], boch: .98, comp: 11, rq: 9, rp: 7.2, pf: 10.4, pt: 7, rm: 3.1, pata: 3.7, alto: 20, avanco: 3.4, rn: 5, tam: 'g', asa: 23 },
].map((m, i) => { const k = [.94, .9, .9][i], r = {}; for (const n in m) r[n] = n === 'e' || n === 'tam' || n === 'boch' ? m[n] : Array.isArray(m[n]) ? m[n].map(v => v * k) : m[n] * k; return r; });
const NAR = { p: ['K..K'], m: ['K...K'], g: ['KK...KK', '.K...K.'] };
const BOCAS = { quieta: { p: ['K...K', '.KKKW'], m: ['K.....K', '.KKKKK.', '.W...W.'], g: ['K.......K', '.KKKKKKK.', '..W...W..'] }, ri: { p: ['KKKKK', 'WRRRW', '.KPK.'], m: ['KKKKKKK', 'KWRRRWK', '.KRPRK.', '..KKK..'], g: ['KKKKKKKKK', 'KWRRRRRWK', '.KRRPPRK.', '..KRPRK..', '...KKK...'] } };

function desenha(c, m, e, p) {
  const O = c.mat('ouro', 'glescama'), B = c.mat('#ffeebc'), Bd = c.mat('#d99a58', 'normal', { teto: 3 }), V = c.mat(VINHO, 'glveludo'), ch = c.mat('#fff3d8'), aceso = e === 3 || p.luz > .3, esc = c.mat('#c4752e', 'normal', { teto: 3 });
  const onda1 = c.anim === 'carinho' ? c.k : -1, brilha = c.mat('#fff8d0', 'chapado');
  // escamas do dorso, barriga de placas; no carinho uma onda de brilho corre
  const corpo = (r, com) => (u, v, i, P) => { const l = P.local(i, c.peito), x = l[0], y = l[1], z = l[2], fr = z > m.rp * .3 && y > -m.rp * 3 || y < -m.rp * .32; if (fr && x * x < m.rp * m.rp * .42) { const k = (y - z * .7) / (e > 1 ? 3 : 2.4); return ((k % 1) + 1) % 1 < .26 ? Bd : B; }
    const a = (z + y * .4) / 3.2, b = Math.atan2(x, abs(y) + 2) * m.rp / 2.6, n = floor(a), q = a - n, w = abs(((b + (n & 1) * .5) % 1 + 1) % 1 - .5) * 2; if (onda1 >= 0 && abs(((a * .09 - onda1) % 1 + 1) % 1 - .5) < .1) return brilha; return q < .22 + w * w * .34 && q > w * w * .34 ? esc : undefined; };
  c.rabo({ mat: O, compr: m.rq * (1.5 + e * .32), r: m.rm * 1.15 }); const pt = c.pontaRabo, t = 2 + e * 1.3; c.placa({ R: c.raiz.R, p: pt }, [[-t, -.6], [0, -t * .5], [t, -.6], [0, t * 1.5]], 1.8, { mat: V, g: 'rabo' });
  // asas curtas de veludo com dedo de ouro
  const W = m.asa, a = p.asa ?? .2 + (c.anim === 'parado' ? .06 * sin(c.k * TAU) : 0), mt = c.mat('#7a2f6b', aceso ? 'glasaacesa' : 'glasa'); for (const s of LADO) {
    const R = filho(c.peito, [s * m.rp * .55, m.rp * .5, -m.rp * .4], rot(-(p.inc || 0) * 0, -s * (.35 + (1 - a) * .5), s * (a * 1.5 - .4))), cr = filho({ R: c.raiz.R, p: R.p }, [0, 0, 0], rot(-.1, s * (.5 - a * .3), s * (a * 1.25 - .5)));
    c.placa(cr, [[0, -W * .16], [s * W * .3, -W * .34], [s * W * .52, -W * .1], [s * W * .8, -W * .22], [s * W * .92, W * .1], [s * W * 1.16, W * .26], [s * W * .86, W * .64], [s * W * .3, W * .46]], 1.2, { mat: mt, g: 'asa' + s }); if (e > 1) { c.tubo(cr, [[0, 0, .6], [s * W * .3, W * .48, .8], [s * W * .88, W * .66, .6], [s * W * 1.2, W * .26, .4]], [[0, 1.3 + e * .2], [.35, 1.2 + e * .2], [1, .5]], { mat: O, g: 'dedo' + s, lados: 6 }); c.mecha(cr, [[s * W * .3, W * .46, .8], [s * W * .3, W * .6, .8], [s * W * .36, W * .72, 1]], 1 + e * .2, 1, { mat: ch, g: 'dedo' + s }); }
  }
  c.pernas({ mat: O, pata: O, dedos: ch }); c.tronco({ mat: O, pinta: corpo() });
  c.pescocao({ mat: O, r: 0, pinta: (u, v, i, P) => { const l = P.local(i, { R: c.raiz.R, p: c.pescoco }); return l[2] > 1.4 && abs(l[0]) < (m.rn || 4) * .62 ? ((l[1] / 2.6 % 1) + 1) % 1 < .3 ? Bd : B : undefined; } });
  // cabeça: chifres, orelha-nadadeira, crista
  c.chifres({ mat: ch, tam: 4 + e * 2.6, r: 1.5 + e * .5, ang: .62, tras: .5, abre: .3 }); const [ra, rb, rc] = m.cab, H = c.cabeca;
  for (const s of LADO) { const b = filho(H, [s * ra * .9, rb * .1, -rc * .12], rot(0, s * -.5, s * (-.1 + (p.orb || 0) * -.05 + ((s < 0 ? p.oE : p.oD) || 0) * .5))), L = 3.4 + e * 2; c.placa(b, [[-1, -L * .34], [s * L * .7, -L * .5], [s * L * .62, -L * .06], [s * L * 1.15, L * .2], [s * L * .74, L * .42], [s * L * .9, L * .95], [-1, L * .5]], 1.3, { mat: V, g: 'orelha' + s }); }
  const nc = e === 3 ? 7 : e === 2 ? 4 : 3; for (let i = 0; i < nc; i++) { if (e === 3) { const g = (i / 6 - .5) * 2.1, L = 13 - abs(i - 3) * 1.5; c.mecha(filho(H, [0, rb * .7, -rc * .5]), [[sin(g) * 2, 0, 0], [sin(g) * L * .7, cos(g) * L * .7, -2], [sin(g) * L * 1.1, cos(g) * L, -5]], 3, .36, { mat: i & 1 ? c.mat('#ff9a5a') : V, g: 'leque' + i, ref: [cos(g), -sin(g), 0], gota: [[0, .6], [.4, 1], [.8, .7], [1, .1]] }); } else c.mecha(H, [[0, rb * (.86 - i * .24), -rc * (.3 + i * .26)], [0, rb * (1.1 - i * .24) + e, -rc * (.5 + i * .3)], [0, rb * (1.12 - i * .26) + e * 1.4, -rc * (.76 + i * .3) - 1]], 1.6 + e * .5, .7, { mat: V, g: 'topete' + i }); }
  c.cranio({ mat: O, focinho: O, pintaFocinho: (u, v, i, P) => { const l = P.local(i, H); return l[1] < m.foc[3] - m.foc[1] * .28 ? B : undefined; } });
  c.rosto({ cor: '#3a1238', iris: '#2fa8a0', iris2: AGUA, nariz: '#8a3f4e', traco: '#74304a', y: .16, afasta: .56, narizes: NAR, bocas: BOCAS, narizY: m.foc[3] + m.foc[1] * .5, bochecha: '#ff8a5a' });
  if (e === 3) { const r = (m.rn || 5) + 1.4; c.coleira({ mat: c.mat('ouro', 'glouro'), r, k: .34 }); const f = c.frenteColar; c.placa({ R: c.raiz.R, p: soma(f, gira(c.raiz.R, [0, 0, 1])) }, [[0, 2], [5, -3], [1.8, -3], [1.8, -7.4], [-1.8, -7.4], [-1.8, -3], [-5, -3]], 1.6, { mat: c.mat('ouro', 'glseta'), g: 'pingente' }); }
  if (p.moeda) { const q = c.membro.FD.pe, b = { R: c.raiz.R, p: soma(q, gira(c.raiz.R, [-1.4, 3.4, 3.6])) }; c.torno({ R: b.R, p: b.p }, [[0, 0, 0], [.1, .1, .1]], { mat: O, g: 'n' }); const d = filho(b, [0, 0, 0], rot(PI / 2 - .2, 0, 0)), r = 3.2 + e * .9; c.torno(d, [[-.8, .1, .1], [-.7, r, r], [.7, r, r], [.8, .1, .1]], { mat: c.mat('ouro', 'glchapa'), g: 'moeda', lados: 14, pinta: (u, v, i, P) => { const l = P.local(i, d), q = Math.hypot(l[0], l[2]); return abs(l[1]) < .5 && q > r - .5 || q > r * .56 && l[2] < -r * .2 ? c.mat('#6a3040') : undefined; } }); }
}
const solo = m => m.e === 1;
export const ficha = {
  id: 'gl-pepita', nome: 'Pepita', jeito: 'Vaidosa. Guarda tampinha achando que é moeda.', tipo: 'quadrupede', medidas: MEDIDAS, desenha, brilho: '#ffc64a', amor: '#ff7a8a',
  anims: {
    parado: { f: (k, m, q, p) => { p.c = [-.04, 0, .05 * sin(k * TAU)]; p.r = [.9 + sin(k * TAU) * .2, .6, .9]; p.asa = .16 + onda(k) * .08; return p; } },
    // filhote anda de salto alto, na ponta do pé; adulta voa pesado, em zigue-zague, que nem piano caindo
    anda: { n: 16, fps: 13, f: (k, m, q, p) => { if (solo(m)) { p.pulo = (p.pulo || 0) * .8 + 1; p.rol = sin(k * TAU) * .16; p.c = [-.2, 0, -sin(k * TAU) * .12]; p.asa = .5 + sin(k * TAU * 4) * .4; return p; } const f = sin(k * TAU * 4), z = sin(k * TAU); return { ...p, inc: .5, q: [0, m.rq + 2, -m.comp * .5], co: [0, m.alto * .82, m.avanco * 2], pulo: 7 + z * 4 - f * 1.6, rol: cos(k * TAU) * .2, asa: .6 + f * .55, c: [.06, 0, -cos(k * TAU) * .12], FE: [m.rp * .7, -m.pf * .7, m.rp * .5, 'c'], FD: [m.rp * .7, -m.pf * .7, m.rp * .5, 'c'], TE: [m.rq * .7, 1, -m.comp * .5 + 3], TD: [m.rq * .7, 1, -m.comp * .5 + 3], r: [sin(k * TAU + 1) * .5, .2, .2], vira: .6, boca: f > .4 ? 'ri' : 'quieta' }; } },
    dorme: { f: (k, m, q, p) => ({ ...p, pulo: 4 + m.e, c: [.1, 0, .16], r: [1.2, .06, 1.7], asa: .02 }) },
    // barriga para cima, patas no ar
    carinho: { n: 12, fps: 10, f: (k, m, q, p) => { const s = sin(k * TAU), w = (a, x) => [m.rp * a, -m.pf * (.9 + .1 * sin(k * TAU * 2 + x)), m.rp * .3, 'c']; return { ...p, q: [0, m.rq * .92, -m.comp * .4], inc: 0, rol: PI - .5 + s * .08, co: [-m.rp * .9, m.cab[1] * .1, m.avanco * 2 + m.cab[2] * .5], c: [-.1, 0, .5 + s * .06], FE: w(.7, 0), FD: w(.7, 2), TE: [m.rq * 1.1, m.rq * 2 + s, 2], TD: [m.rq * .5, m.rq * 2.1 - s, 2], r: [.8 + s * .5, .15, 1], olho: 'feliz', boca: 'ri', asa: .1, vira: .9 }; } },
    festa: { f: (k, m, q, p) => { p.asa = .6 + sin(k * TAU * 3) * .5; return p; } }, nivel: { f: (k, m, q, p) => { p.asa = min(1.1, k * 4); return p; } },
  },
  gesto: { cada: 14, n: 24, fps: 10, f: (k, m, q, p) => { const a = pico(k, 0, 1) > .3, mo = k > .24 && k < .66; p.moeda = 1; p.FD = [m.cab[0] * .3, a ? m.alto + m.rp * .8 + (mo && q & 1 ? 1 : 0) : m.rp, p.co[2] + m.cab[2] * (mo ? .86 : 1.1)]; p.c = [mo ? -.12 : .1, 0, mo ? .14 : 0]; p.boca = mo ? 'ri' : 'quieta'; p.olho = k > .66 ? 'feliz' : mo ? 'meio' : 'aberto'; return p; } },
  // monte de moedas de chocolate debaixo de quem dorme; fumacinha a cada respiro
  atras(T, x, y, o) { VISTO.petT = o.t; const e = o.estagio; if (o.anim === 'dorme') { const g = o.g, X = x + g.x + g.w / 2, n = 12 + e * 5, L = g.w * .56; for (let j = 3; j >= 0; j--) { const m = L * (1.12 - j * .13), q = floor(m / 3.2); for (let i = 0; i <= q; i++) deitada(T, X - m + (i + (j & 1) * .5) / q * m * 2 + (i * 7 % 3) - 1, y - 1 - j * 2.2 - (i * 5 % 3) * .6, 4 + (i * 3 % 2)); } } if (e === 3 && o.anim !== 'dorme') { const g = o.g; for (let i = 0; i < 3; i++) { const k = (o.t * .4 + i / 3) % 1; fagulha(T, x + g.x + g.w * (.1 + i * .4), y + g.y + g.h * (.7 - k * .6), sin(k * PI) * .5); } } },
  frente(T, x, y, o) {
    const g = o.g, t = o.t, e = o.estagio;
    if (o.anim === 'dorme') { for (let i = 0; i < 3; i++) moeda(T, x + g.x + g.w * [.04, .55, 1.02][i], y - [2, 0, 3][i], 4, [.05, .1, .92][i]); for (let i = 0; i < 2; i++) { const k = (t / 2.6 + i / 2) % 1; if (k < .7) T.disco(x + g.x + g.w * .84 + k * 12, y + g.y + g.h * .74 - k * 15, 1.4 + k * 2.4, 1.2 + k * 2, k < .35 ? '#fff3d8' : k < .55 ? '#e0c8dc' : '#b8a0c8'); } }
    if (o.anim === 'festa') { const j = abs(sin(t * 7)), X = round(x), Y = round(y + g.y - 7 - j * 3); T.disco(X, Y, 6, 6, '#7a1f3a').disco(X, Y, 5, 5, (i, k) => (i + k * 3) % 4 === 0 ? '#fff0cf' : '#e84a5a').disco(X, Y, 3.4, 3.4, '#fff0cf').mapa(X - 2, Y - 1, ['..k..', '.kkk.', 'kkkkk'], { k: '#c0406e' }); fagulha(T, X + 6, Y - 5, .5 + .5 * sin(t * 9)); }
    if (o.anim === 'nivel') { const k = min(1, t % 1.45 / .5), a = max(0, sin(min(1, t % 1.45) * PI)); if (a > .1) for (let i = 0; i < 26; i++) { const q = i / 26 * TAU, R = 9 + 3 * k, X = x + cos(q) * (R + 5) * 1.1, Y = y + g.y - 13 + sin(q) * R; T.disco(X, Y - a * 2, 2.4 * a, 3.4 * a, i % 3 ? '#ff9a3a' : '#e8603c').disco(X, Y - a, 1.2 * a, 2 * a, '#ffe07a'); } }
  },
  // arte da volta: pôs preço nas tampinhas
  arte(T, x, y, t, op = {}, eu) {
    const L = [['#e84a5a', '2'], ['#3f9a8a', '5'], ['#ffc64a', '9'], ['#5e83cb', '1'], ['#c0406e', '7'], ['#f0e4d8', '3']]; eu.pinta(T, x - 20, y, { ...op, anim: t % 6 > 4.6 ? 'carinho' : 'parado', t, giro: .4 }); L.forEach(([c, n], i) => { const X = round(x + 12 + (i % 3) * 15), Y = round(y - 3 - (i / 3 | 0) * 14 - (floor(t * 1.6) % 6 === i ? 2 : 0)); T.disco(X, Y, 5, 5, '#4a1a36').disco(X, Y, 4, 4, (a, b) => (a * 3 + b) % 5 === 0 ? '#fff0cf' : c).px(X - 2, Y - 2, '#ffffff'); T.ret(X + 3, Y - 9, 9, 8, '#4a1a36').ret(X + 4, Y - 8, 7, 6, '#fff0cf'); T.mapa(X + 6, Y - 8, { 1: ['.k', 'kk', '.k', '.k', '.k'], 2: ['kkk', '..k', 'kkk', 'k..', 'kkk'], 3: ['kkk', '..k', '.kk', '..k', 'kkk'], 5: ['kkk', 'k..', 'kkk', '..k', 'kkk'], 7: ['kkk', '..k', '.k.', '.k.', '.k.'], 9: ['kkk', 'k.k', 'kkk', '..k', 'kkk'] }[n], { k: '#7a2f6b' }); }); fagulha(T, x + 27, y - 24, sin(t * 3));
  },
};
export default pet(ficha);
