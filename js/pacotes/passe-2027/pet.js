// Tardinha: raposa de poucas palavras. O rabo tem a cor da hora; o biscoito some e ninguém viu.
import { pet, pico, rot, filho, gira, soma, vai } from '../../boneco/pets/_kit.js';
import { CREME, SOL, AGUA, BANCO, CORAL, PELO, SEIS, agora, ceuDe } from './ponto.js';
const { sin, cos, abs, min, max, floor, round, PI } = Math, TAU = PI * 2, LADO = [-1, 1], ORDEM = ['manha', 'tarde', 'seis', 'noite'];
const CEU = { manha: ['#ffe3c4', '#ffd6b0', '#ffc9a0'], tarde: ['#f4eeff', '#e6e6ff', '#d3e2fb'], seis: SEIS.slice(1).reverse(), noite: ['#7a5cc0', '#6244a8', '#4b3490'] }, PREDIO = [3, 3, 5, 5, 2, 6, 6, 4, 4, 3];
const FELPA = [[0, .3], [.1, .56], [.3, .96], [.52, 1.14], [.7, 1.08], [.84, .8], [.94, .42], [1, .03]];
// o céu dentro do rabo: v vai da raiz à ponta. E1 só a ponta; E2 inteiro; E3 com paisagem
function ceu(c, e, hora) {
  const M = CEU[hora].map(k => c.mat(k, 'psfe')), n = M.length, O = c.mat(PELO, 'psfe'), S = c.mat(hora === 'noite' ? '#fff6cf' : hora === 'tarde' ? SOL : '#fff3b8', 'chapado'), N = c.mat(hora === 'noite' ? '#2c1a52' : '#5a3a94', 'chapado'), ini = e === 1 ? .56 : .14;
  return (u, v) => { const d = v + (abs(((u * 6 + 9) % 1) - .5) - .25) * .07; if (d < ini) return O; const k = (v - ini) / (1 - ini); if (e === 3) { const i = floor(u * 20 + 40), H = .08 + PREDIO[i % 10] * .03; if (k < H) return N; if (((u - .02) / .1) ** 2 + ((v - .64) / .085) ** 2 < 1) { if (hora === 'noite' && ((u - .06) / .09) ** 2 + ((v - .67) / .075) ** 2 < 1) return M[min(n - 1, floor(k * n))]; return S; } } if (hora === 'noite' && e > 1 && (floor(u * 20 + 40) * 7 + floor(v * 24) * 11) % 29 === 0) return S; return M[max(0, min(n - 1, floor(k * n)))]; };
}
function desenha(c, m, e, p) {
  const K = c.mat(PELO, 'psfe'), W = c.mat(CREME, 'psfe'), R = c.mat(BANCO, 'psfe'), E = c.mat('#c8623a', 'psfe'), H = c.cabeca, [ra, rb, rc] = m.cab, chao = c.raiz.R, dorme = c.anim === 'dorme', hora = p.hora || ceuDe(agora()), rr = m.rm * (e === 1 ? 2.1 : e === 2 ? 2.5 : 3), L = m.rq * (e === 1 ? 2.9 : 3.3);
  // rabo
  const rabo = (h, pts, k = 1, g = 'rabo') => c.mecha(null, pts.map(q => soma(c.raiz.p, gira(chao, [q[0], max(q[1], rr * .7), q[2]]))), rr * k, .86, { mat: K, g, forte: 3, lados: 14, gota: FELPA, pinta: ceu(c, e, h), ref: [chao[0], chao[3], chao[6]] });
  if (dorme) { const z = m.comp * .5 + m.rp + 3; rabo(hora, [[-m.rq * .6, m.rq * .8, -m.comp * .5 - m.rq * .8], [-m.rq * 2.6, rr, -m.comp * .3], [-m.rq * 2.2 - 1, rr * .9, z * .8], [ra * .1, rr * .86, z + rc * .8]]); }
  else if (p.leque) { const b = vai(c.quadril, [0, m.rq * .2, -m.rq * .8]), l = L * 2.05; ORDEM.forEach((h, i) => { const a = ((i - 1.5) * .8) * p.leque, x = sin(a), y = cos(a); c.mecha(null, [b, soma(b, gira(chao, [x * l * .3, y * l * .36, -3])), soma(b, gira(chao, [x * l * .72, y * l * .74, -4 - i])), soma(b, gira(chao, [x * l * 1.05, y * l * 1.05, -3 - i]))], rr * .86, .7, { mat: K, g: 'rabo' + i, forte: 3, lados: 12, gota: FELPA, pinta: ceu(c, e, h), ref: [chao[0], chao[3], chao[6]] }); }); }
  else { c.rabo({ mat: K, compr: L * (p.estica || 1), r: rr, gota: FELPA, pinta: ceu(c, e, hora) }); }
  c.pernas({ mat: K, pata: R, luva: R, luvaAte: .5 });
  c.tronco({ mat: K, pinta: (u, v, i, P) => { const l = P.local(i, c.peito); return (l[2] > m.rp * .2 || l[1] < -m.rp * .5) && l[0] ** 2 < m.rp ** 2 * (.34 + (abs(((l[1] + 40) % 2.4) - 1.2) < .6 ? .12 : 0)) && l[2] > -m.comp * .5 ? W : undefined; } }); c.pescocao({ mat: K });
  if (!dorme) c.mecha(H, [[0, -rb * .5, rc * .2], [0, -rb * .95, rc * .52], [0, -rb * 1.36, rc * .62]], m.rp * .78, .66, { mat: W, g: 'peitilho', gota: [[0, .6], [.4, 1], [.75, .7], [1, .06]], ref: [1, 0, 0] });
  // cabeça de raposa: bochecha creme em bico, focinho fino
  for (const s of LADO) c.mecha(H, [[s * ra * .5, -rb * .3, rc * .3], [s * ra * .98, -rb * .42, rc * .12], [s * ra * 1.32, -rb * .5, -rc * .06]], rb * .5, .7, { mat: W, g: 'cab', forte: 3, gota: [[0, .7], [.4, 1], [.75, .6], [1, .05]], ref: [0, 1, 0] });
  c.cranio({ mat: K, focinho: W, pinta: (u, v, i, P) => { const l = P.local(i, H), x = abs(l[0]) / ra, y = l[1] / rb; return l[2] > -rc * .1 && y < -.06 - max(0, .34 - x) * 1.1 + max(0, x - .5) * .3 ? W : undefined; } });
  c.orelhas({ mat: K, forma: 'pe', tam: m.orelha, abre: 1, ang: .62, larg: .5, dentro: W, miolo: .17, alta: 1.1, bico: .2 });
  for (const s of LADO) { const k = (s < 0 ? p.oE : p.oD) ?? 1; if (k > .8) { const G = .62, bx = sin(G) * ra * .92, by = cos(G) * rb * .92, t = m.orelha; c.mecha(H, [[s * (bx + t * .2), by + t * .7, -rc * .08 + .5], [s * (bx + t * .22), by + t * 1.12, -rc * .08]], t * .26, .5, { mat: R, g: 'orelha' + s, forte: 3, gota: [[0, .9], [.4, .8], [1, .05]], ref: [.98, 0, .1 * s] }); } }
  c.rosto({ iris: '#ffb45c', iris2: '#ffe0a0', cor: '#2a1238', nariz: '#3a1a34', traco: '#6a3450', y: .06, afasta: .54, bochecha: '#ff8f78', narizes: { p: ['KK'], m: ['KKK', '.K.'], g: ['KKKK', '.KK.'] } });
  // brinco de bilhete, com picote
  if (e === 3) { const b = filho(H, [ra * .98, rb * .5, rc * .16], rot(0, .5, -.16 + sin(c.k * TAU) * .06)); c.placa(b, [[-2.6, -7], [2.6, -7], [2.6, 0], [-2.6, 0]], .8, { mat: c.mat(CREME), g: 'bilhete', pinta: (u, v, i, P) => { const l = P.local(i, b); return l[1] > -2 && l[1] < -.8 ? c.mat(AGUA, 'chapado') : l[1] < -3 && l[1] > -5.8 && abs(l[0]) < 1.4 ? c.mat(CORAL, 'chapado') : undefined; } }); c.bola(b, [0, .6, 0], [1.1, 1.1, 1.1], { mat: c.mat(SOL, 'ouro'), g: 'argola' }); }
}
const solE = (T, x, y, r, k, larg = 2) => { // risca o sol: a volta e depois os raios
  const n = round(TAU * r * 1.3), fim = n * min(1, k / .7); for (let i = 0; i < fim; i++) { const a = -PI / 2 + i / n * TAU, X = round(x + cos(a) * r), Y = round(y + sin(a) * r); T.ret(X, Y, larg, larg, i > fim - 3 && k < .7 ? '#fff6cf' : '#ffb545'); }
  const q = max(0, (k - .7) / .3); if (q) for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; for (let d = 0; d < 4 * q; d++) T.ret(round(x + cos(a) * (r + 4 + d)), round(y + sin(a) * (r + 4 + d)), larg, larg, '#ffb545'); }
};
const pisadas = []; let farelo;
export const ficha = {
  id: 'ps-tardinha', nome: 'Tardinha', jeito: 'Fala pouco, chega na hora e não sabe de biscoito nenhum.', tipo: 'quadrupede', brilho: SOL, amor: '#ff8f66', desenha,
  medidas: [
    { e: 1, cab: [8.4, 6.7, 7], foc: [3.2, 2.3, 3.4, -2.4, 5.6], boch: 1, comp: 4.8, rq: 4, rp: 3.4, pf: 4.2, pt: 2.8, rm: 1.5, pata: 1.8, alto: 6.4, avanco: 1.4, tam: 'm', orelha: 9.6 },
    { e: 2, cab: [9.8, 7.8, 8.2], foc: [3.7, 2.7, 4.2, -2.8, 6.8], boch: 1, comp: 8, rq: 5, rp: 4.2, pf: 7.8, pt: 5, rm: 1.8, pata: 2.2, alto: 8.8, avanco: 1.7, tam: 'm', orelha: 9.2 },
    { e: 3, cab: [11.8, 9.2, 9.8], foc: [4.5, 3.2, 5.2, -3.4, 8.2], boch: 1, comp: 10.6, rq: 6.4, rp: 5.3, pf: 10.6, pt: 6.6, rm: 2.2, pata: 2.7, alto: 10.6, avanco: 2.1, tam: 'g', orelha: 11 }],
  anims: {
    parado: { f: (k, m, q, p) => { p.oE = q === 11 ? .7 : 1; p.oD = 1; p.r = [1, .74 + sin(k * TAU) * .05, .7]; return p; } },
    // passo leve, uma pata na frente da outra
    anda: { f: (k, m, q, p) => { p.oE = p.oD = 1; for (const i of ['FE', 'FD', 'TE', 'TD']) p[i][0] *= .3; p.pulo *= .6; p.r = [.3 + sin(k * TAU) * .2, .62, .4]; return p; } },
    dorme: { f: (k, m, q, p) => { p.oE = p.oD = .92; p.c = [.16, 0, .1]; p.vira = .5; return p; } },
    // orelha para baixo; o rabo não decide que horas são
    carinho: { n: 32, fps: 8, f: (k, m, q, p) => { p.oE = p.oD = .12; p.hora = ORDEM[floor(k * 4) % 4]; p.TE = [m.rq * .98, 0, p.q[2] + m.rq]; p.rol = 0; p.c = [-.06, 0, .2 + sin(k * TAU * 2) * .05]; p.r = [1, .8, .7]; return p; } },
    festa: { n: 24, fps: 10, f: (k, m, q, p) => { const a = min(1, k / .7) * TAU - PI / 2, f = k > .7; return { ...p, q: [0, m.rq * .95, -m.comp * .4], inc: 1, pulo: f ? pico(k, .7, .95) * 5 : 0, est: 0, rol: 0, gi: 0, oE: 1, oD: 1, co: [0, m.alto, m.avanco], c: [-.16, 0, -.12 + sin(a) * .05], FE: [m.rp * .5, 0, m.comp * .5 + m.rp * .5], FD: [m.rp * .5, 0, m.comp * .5 + m.rp * .5], TE: [m.rq * .98, 0, m.rq * .7], TD: [m.rq * .98, 0, m.rq * .7], r: [1.1 + cos(a) * .22, 1.05 - sin(a) * .22, .1], rl: 0, estica: 1.6, olho: f ? 'feliz' : 'aberto', boca: f ? 'ri' : 'quieta' }; } },
    nivel: { n: 24, fps: 10, f: (k, m, q, p) => { const a = min(1, pico(k, .04, .98) * 1.7); return { ...p, q: [0, m.rq * .95, -m.comp * .4], inc: 1, pulo: 0, est: a * .04, rol: 0, gi: 0, oE: 1, oD: 1, leque: max(.06, a), co: [0, m.alto + a, m.avanco], c: [-.1 * a, 0, 0], FE: [m.rp * .5, 0, m.comp * .5 + m.rp * .5], FD: [m.rp * .5, 0, m.comp * .5 + m.rp * .5], TE: [m.rq * .98, 0, m.rq * .7], TD: [m.rq * .98, 0, m.rq * .7], olho: a > .5 ? 'feliz' : 'aberto', boca: a > .5 ? 'ri' : 'quieta' }; } },
  },
  // olha para o lado, com cara de quem não comeu nada
  gesto: { cada: 12, n: 20, fps: 8, f: (k, m, q, p) => { const a = min(1, pico(k, .02, .98) * 2.4); p.oE = p.oD = 1; p.r = [1, .74, .7]; p.c = [0, a * .55, a * .06]; p.olhar = [a * 1, 0]; p.olho = a > .6 ? 'meio' : 'aberto'; return p; } },
  // pegadas de luz que somem em 1 s
  atras(T, x, y, { anim, t }) { if (anim !== 'anda') return; const u = pisadas.at(-1); if (!u || abs(u[0] - x) > 5 || t < u[2]) pisadas.push([x, y, t]); while (pisadas.length > 8) pisadas.shift(); for (const [X, Y, s] of pisadas) { const k = t - s; if (k < 0 || k > 1 || abs(X - x) < 3) continue; for (let j = 0; j < 2; j++) for (let i = -2; i < 2; i++) T.vela(X + i, Y - 1 + j, '#ffb545', .8 * (1 - k)); } },
  frente(T, x, y, { anim, t, estagio: e }) { if (anim !== 'festa') return; const k = t % 2.4 / 2.4; if (k > .96) return; solE(T, x + [21, 25, 31][e - 1], y - [30, 38, 48][e - 1], [5, 6, 8][e - 1], min(1, k / .75)); },
  arte(T, x, y, t, op = {}, eu) { // guardou o lugar com um farelo. Era um biscoito inteiro
    farelo ||= ['.kkk......', 'kbbbk.....', 'kbcbbk..k.', 'kbbbck.kbk', '.kbbk...k.', '..kk......']; T.mapa(round(x) - 24, round(y) - 5, farelo, { k: '#8a4a2c', b: '#f2b75c', c: '#8a4a2c' }); eu.pinta(T, x + 6, y, { ...op, anim: 'parado', t: 12.6 + t % 1, giro: .3 });
  },
};
export default pet(ficha);
