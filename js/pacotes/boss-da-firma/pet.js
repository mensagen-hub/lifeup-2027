// Prazo: gato cinza, estagiário há nove vidas. Ocupadíssimo com nada; quem decide o almoço é ele.
import { pet, onda, pico, rot, filho, gira, soma } from '../../boneco/pets/_kit.js';
import { TINTA, PAPEL, SOL, MENTA, TERNO, PAU, CORAL, ACO, CARIMBO, palavra, Tela } from './firma.js';
import { xicara } from './roupas.js';
const { sin, cos, abs, min, max, floor, round, PI } = Math, TAU = PI * 2, LADO = [-1, 1], fio = (r, n = 10, e = r) => Array.from({ length: n + 1 }, (_, i) => [i / n, r, e]);
const PATINHA = ['.#.#.', '#####', '#####', '.###.', '..#..'];
// folha de papel com linhas e uma assinatura coral
const folha = (c, b, w, h) => { const P = c.mat('#fffaf0'), L = c.mat('#b8b0d0', 'chapado'), R = c.mat(CORAL, 'chapado'); c.placa(b, [[-w, -h], [w, -h], [w, h], [-w, h]], .7, { mat: P, g: 'folha', pinta: (u, v, i, Q) => { const [X, Y] = Q.local(i, b); if (abs(X) > w - 1.2) return; const y = floor(h - Y); return y > h * 2 - 4 && y < h * 2 - 1 ? X > 0 ? R : undefined : y > 1 && y % 3 === 0 && X < w - 2 - (y % 2) * 3 ? L : undefined; } }); };

function desenha(c, m, e, p) {
  const K = c.mat('#8f8cb4'), W = c.mat(PAPEL), S = c.mat('#6c6896'), R = c.mat('#ff9fb4'), H = c.cabeca, [ra, rb, rc] = m.cab, an = c.anim, chao = c.raiz.R, deita = an === 'dorme', caneca = e === 1 && ['parado', 'dorme', 'carinho'].includes(an);
  if (!caneca) {
    c.rabo({ mat: K, compr: m.rq * 2.8, r: m.rm * .86, forma: 'fio', ponta: S, ate: .8 });
    c.pernas({ mat: K, pata: W, luva: W, luvaAte: .24 });
    c.tronco({ mat: K, pinta: (u, v, i, P) => { const l = P.local(i, c.peito); return (l[2] > m.rp * .3 || l[1] < -m.rp * .5) && l[0] ** 2 < m.rp ** 2 * .36 && l[2] > -m.comp * .5 ? W : l[1] > m.rp * .3 && abs(((l[2] / m.comp * 3) % 1 + 1) % 1 - .5) < .13 ? S : undefined; } }); c.pescocao({ mat: K });
  } else { // E1 mora na caneca: só cabeça, patinhas na borda e a ponta do rabo
    const b = { R: chao, p: soma(c.raiz.p, gira(chao, [0, 7.6, 0])) }, { R: r, y0, H: h } = xicara(c, b, .66, PATINHA, MENTA), t = y0 + h;
    c.tubo(b, [90, 126, 162, 198, 234, 270].map(g => [r - .4 - cos(g * PI / 180) * 4.6, sin(g * PI / 180) * 4.2, 0]), fio(1.4, 12), { mat: c.mat(MENTA), g: 'asa', lados: 7, ref: [0, 0, 1] });
    c.bola(b, [0, t - 3, 0], [r - 2, 4, r - 2], { mat: K, g: 'corpo', pinta: (u, v, i, P) => { const l = P.local(i, b); return l[2] > 1 && abs(l[0]) < 3.4 ? W : undefined; } });
    if (!deita) for (const s of LADO) c.bola(b, [s * 4, t + .1, r * .72], [2, 1.7, 1.9], { mat: W, g: 'patinha' + s });
    const w = sin(c.k * TAU) * 1.6; c.tubo(b, [[-r + 3, t - 2, -4], [-r - 2, t + 3, -5], [-r - 3 + w, t + 7, -4], [-r + w * 1.4, t + 10, -4]], [[0, 1.6], [.4, 1.6], [.8, 1.5], [1, .5]], { mat: K, g: 'rabo', lados: 8, pinta: (u, v) => v > .7 ? S : undefined });
  }
  // cabeça larga, com três riscos na testa e o M de Muito ocupado
  c.cranio({ mat: K, focinho: W, pinta: (u, v, i, P) => { const l = P.local(i, H); if (l[2] > 0 && abs(l[0]) < m.foc[0] * 1.15 && l[1] < -rb * .06) return W; return l[1] > rb * .52 && l[2] > -rc * .4 && (abs(l[0]) < ra * .07 || abs(abs(l[0]) - ra * .3) < ra * .07) ? S : l[2] < rc * .3 && abs(l[1] + rb * .1) < rb * .09 && abs(l[0]) > ra * .8 ? S : undefined; } });
  c.orelhas({ mat: K, forma: 'pe', tam: rb * .98, abre: 1, ang: .66, larg: .54, dentro: R, miolo: .15, alta: 1.02, bico: .12 });
  c.rosto({ iris: '#ffc857', iris2: '#ffe6a0', cor: '#2b1c4c', nariz: '#ff7d9c', traco: '#6a5480', y: .02, afasta: .54, bochecha: e < 3 && '#f0a0b8', narizes: { p: ['KK'], m: ['KKK', '.K.'], g: ['KKKK', '.KK.'] } });
  if (e > 1) for (const s of LADO) for (const d of [0, 1]) c.tubo(H, [[s * m.foc[0] * .9, m.foc[3] + .6 - d * 1.8, rc * .78], [s * (ra + 3.2), m.foc[3] + 1.4 - d * 2.8, rc * .5]], [[0, .45], [1, .3]], { mat: c.mat('#e8e4f4', 'chapado'), g: 'bigode', lados: 4, semLinha: 1 });
  // gravata e crachá de estagiário
  const q = c.frenteColar || soma(c.pescoco, gira(chao, [0, -1, m.rp * .9])), G = c.mat(CORAL), Y = c.mat(SOL, 'chapado');
  if (e > 1) {
    c.coleira({ mat: c.mat(e === 3 ? PAPEL : '#e8505a'), r: (m.rn || m.rp * .72) + 1.6, k: .3 }); const f = c.frenteColar || q, b = { R: chao, p: soma(f, gira(chao, [0, -.6, 1.2])) }, L = deita ? 5 : e === 3 ? 11 : 8.4, z = deita ? 3 : 1.6;
    c.torno(filho(b, [0, 0, 0]), [[-1.8, .1, .1], [-1.7, 1.5, 1.2], [1.4, 2.5, 1.5], [1.5, .1, .1]], { mat: c.mat('#e8505a'), g: 'no', lados: 10 });
    c.tubo(b, [[0, -1.6, .4], [-.4, -L * .5, z], [.6, -L, z - .4]], [[0, 1.3, .7], [.4, 2.1, .8], [.78, 3, .8], [.9, 2, .7], [1, .2, .3]], { mat: G, g: 'gravata', lados: 8, ref: [1, 0, 0], pinta: (u, v, i, P) => { const l = P.local(i, b), x = floor(l[0] + 40.5), y = floor(l[1] + 40); return y % 4 < 1.5 && (x + (y >> 2 & 1) * 2) % 4 < 1.4 ? Y : undefined; } });
    if (!deita) { const w = e === 3 ? 3.6 : 3, t = p.cargo || 0, h = filho(b, [m.rp * .9 + 2.4, -L * .5 - 1.4, z - 2.4], rot(0, .5, -.1)); c.placa(h, [[-w, -w * 1.3], [w + t, -w * 1.3], [w + t, w * 1.3], [-w, w * 1.3]], 1, { mat: c.mat('#fffaf0'), g: 'cracha', pinta: (u, v, i, P) => { const [X, Yy] = P.local(i, h); return Yy > w * .75 ? c.mat('#2f9e94', 'chapado') : Yy > -w * .3 && Yy < w * .5 && abs(X) < 1.3 ? c.mat('#6c6896', 'chapado') : Yy < -w * .55 && Yy > -w * .95 && X > -w * .6 && X < w * .6 + t ? c.mat(CARIMBO, 'chapado') : undefined; } }); }
  }
  // terceiro estágio: óculos de leitura, maleta de sachê e cadeira própria
  if (e === 3) {
    const A = c.mat(SOL, 'ouro'), V = c.mat('#3a3568'); for (const s of LADO) { const b = filho(H, [s * ra * .4, m.foc[3] + m.foc[1] * .62, rc * 1.12], rot(-.1, s * .3, 0)), P = [[-3.6, 1.6, .6], ...Array.from({ length: 7 }, (_, i) => { const a = PI - i / 6 * PI; return [cos(a) * 3.6, 1.6 - sin(a) * 3.4, .6]; }), [3.6, 1.6, .6]]; c.tubo(b, P, fio(.55, 14), { mat: V, g: 'aro' + s, lados: 5 }); c.tubo(b, [[-4.4, 1.6, .6], [4.4, 1.6, .6]], fio(.7, 2), { mat: V, g: 'aro' + s, lados: 5 }); }
    if (an === 'parado' || an === 'carinho') { const b = { R: chao, p: soma(c.raiz.p, gira(chao, [-m.rq - 9, 6.2, 3])) }, M = c.mat(PAU, 'couro'), E = c.mat('#7a3f38', 'couro'); c.placa(b, [[-7, -6], [7, -6], [7, 4.6], [6, 5.4], [-6, 5.4], [-7, 4.6]], 5, { mat: M, g: 'maleta', pinta: (u, v, i, P) => { const [X, Yy, Z] = P.local(i, b); if (Z < 1.6) return; return abs(Yy - 1) < .7 ? E : abs(X) < 1.4 && abs(Yy - .6) < 1.8 ? A : (abs(X) - 2.6) ** 2 + (Yy + 3) ** 2 < 1.6 && X > 0 || X > 3.4 && X < 5.2 && abs(Yy + 3) < 1.6 - (X - 3.4) * -.2 ? c.mat('#ff9ab8', 'chapado') : undefined; } }); c.tubo(b, [[-3, 5, 0], [-2.6, 8, 0], [2.6, 8, 0], [3, 5, 0]], fio(.9, 10), { mat: E, g: 'alca', lados: 6 }); }
  }
  // dorme em cima do que é urgente: papelada no E2, cadeira da presidência no E3
  if (deita && e > 1) {
    const b = { R: chao, p: [0, 0, 0] }, w = m.comp * .8 + 8; if (e === 2) for (let i = 0; i < 3; i++) folha(c, filho(b, [[-1, 2, 0][i], .8 + i * 1.5, 1 - i * .6], rot(-PI / 2, 0, [.16, -.12, .05][i])), w * .74, w * .92);
    else { const C = c.mat(TERNO, 'couro'), M = c.mat(ACO, 'metal'); for (let i = 0; i < 5; i++) { const a = i / 5 * TAU + .3; c.tubo(b, [[0, 4, 0], [sin(a) * 13, 2, cos(a) * 11]], fio(1.3, 3), { mat: M, g: 'pe' + i, lados: 6 }); c.bola(b, [sin(a) * 13.4, 1.6, cos(a) * 11.4], [1.7, 1.6, 1.7], { mat: c.mat(TINTA), g: 'rodinha' + i }); } c.torno(b, [[3, 1.8, 1.8], [9, 1.8, 1.8]], { mat: M, g: 'coluna', lados: 8 }); c.torno(b, [[8.4, .1, .1, 3], [8.6, 14.6, 14, 3], [10, 16.6, 15.4, 3], [12.4, 16.4, 15.2, 3], [13.4, 13, 12, 3], [13.5, .1, .1, 3]], { mat: C, g: 'assento', lados: 20 }); const k = filho(b, [0, 13, -14.6], rot(-.12, 0, 0)); c.placa(k, [[-13, 0], [13, 0], [15, 6], [14, 20], [9, 25], [-9, 25], [-14, 20], [-15, 6]], 4, { mat: C, g: 'encosto', chanfro: 1.4, pinta: (u, v, i, P) => { const [X, Yy, Z] = P.local(i, k), x = ((X + 40) % 8) - 4, y = ((Yy + 40) % 8) - 4; return Z > 1 && x * x + y * y < 1.2 ? c.mat(SOL, 'ouro') : undefined; } }); }
  }
  // anda com um papel na boca; na festa carimba
  if (an === 'anda') folha(c, filho(H, [0, m.foc[3] - m.foc[1] * .5 - 3.4, m.foc[4] + m.foc[2] * .7 + 1], rot(.2, .1, .08)), 3.6 + e, 4.4 + e * .8);
  if (p.carimbo) { const o = c.membro.FD.pe, b = { R: chao, p: soma(o, [0, -1.6, 0]) }, M = c.mat(PAU), t = 1 + e * .16; c.torno(b, [[-5, .1, .1], [-4.9, 3.6, 2.8, 4], [-2.6, 3.6, 2.8, 4], [-2.4, 1.5, 1.5], [1.6, 1.3, 1.3], [2.6, 2.5, 2.5], [4.4, 2.3, 2.3], [5.2, .1, .1]].map(r => r.map((v, i) => i === 3 ? v : v * t)), { mat: M, g: 'carimbo', lados: 12, pinta: (u, v) => v < .3 ? c.mat(CARIMBO) : undefined }); }
}
const naCaneca = p => ({ ...p, q: [0, 8, -1], co: [0, 14.4, 3.4], inc: .9, FE: p.FE, FD: p.FD, pulo: 0 });
const senta = (k, m, p) => m.e === 1 ? { ...naCaneca(p), co: [0, 6.9 + sin(k * TAU) * .4, 2], q: [0, 6.6, 0] } : p, orel = p => { p.oE = p.oD = 1; return p; };
let papeis;
export const ficha = {
  id: 'bf-prazo', nome: 'Prazo', jeito: 'Estagiário há nove vidas. Ocupadíssimo com nada.', tipo: 'quadrupede', brilho: SOL, amor: CORAL, desenha,
  medidas: [
    { e: 1, cab: [10, 8.2, 8.4], foc: [4.2, 2.9, 2.6, -3, 6.4], boch: 1.03, comp: 6, rq: 4.6, rp: 4, pf: 5, pt: 3.4, rm: 1.7, pata: 2.1, alto: 8.2, avanco: 1.6, tam: 'm' },
    { e: 2, cab: [11.4, 9, 9.4], foc: [4.9, 3.3, 3, -3.4, 7], boch: 1.03, comp: 9, rq: 6, rp: 4.9, pf: 8.4, pt: 5.6, rm: 2, pata: 2.5, alto: 10.4, avanco: 1.8, tam: 'm' },
    { e: 3, cab: [13.2, 10.2, 10.8], foc: [5.8, 3.9, 3.6, -4, 8], boch: 1.03, comp: 11.4, rq: 7.4, rp: 6, pf: 10.8, pt: 7, rm: 2.5, pata: 3, alto: 12, avanco: 2.2, tam: 'g' }].map((m, i) => { const f = [.86, .9, .93][i]; return Object.fromEntries(Object.entries(m).map(([n, v]) => [n, n === 'e' || n === 'tam' || n === 'boch' ? v : Array.isArray(v) ? v.map(q => q * f) : v * f])); }),
  anims: {
    parado: { f: (k, m, q, p) => { orel(p); p.r = [.8, .35, 1.1 + sin(k * TAU) * .5]; return senta(k, m, p); } },
    // de um lado para o outro com um papel que não é dele
    anda: { f: (k, m, q, p) => { orel(p); p.pulo *= .35; p.rol *= .5; p.r = [sin(k * TAU) * .25, 1.35, .9]; p.olho = 'aberto'; p.boca = 'quieta'; p.c = [-.06, 0, 0]; return p; } },
    dorme: { f: (k, m, q, p) => { p.oE = p.oD = .9; if (m.e === 1) return { ...senta(k, m, p), co: [0, 4.6 + sin(k * TAU) * .3, 3.8], c: [.3, 0, .16], olho: 'fecha' }; p.r = [1, .05, 1.8]; p.pulo = m.e === 3 ? 13 : 5; return p; } },
    // aceita o carinho, mas finge que está conferindo a agenda
    carinho: { f: (k, m, q, p) => { p.oE = p.oD = .8; p.boca = 'quieta'; if (m.e === 1) return { ...senta(k, m, p), c: [0, 0, sin(k * TAU) * .16], olho: 'feliz' }; p.TE = [m.rq * .98, 0, p.q[2] + m.rq]; p.co[0] += sin(k * TAU) * 1.4; p.r = [sin(k * TAU) * .4, 1.3, .8]; return p; } },
    // carimba APROVADO: ergue a pata, segura e desce
    festa: { n: 20, fps: 10, f: (k, m, q, p) => { orel(p); const a = k < .4 ? pico(k, 0, .8) : k < .52 ? 1 - (k - .4) / .12 : 0; return { ...p, q: [0, m.rq * .95, -m.comp * .4], inc: .95, pulo: 0, est: 0, rol: 0, gi: 0, carimbo: 1, co: [0, m.alto * .8 + a * 1.2, m.avanco + 1], c: [.1 - a * .2, 0, a * .1], FE: [m.rp * .55, 0, m.comp * .5 + m.rp * .6], FD: [m.rp * .95, 7 + a * (m.pf + m.alto * .8), m.comp * .5 + m.rp + 2], TE: [m.rq * .9, 0, m.rq * .6], TD: [m.rq * .9, 0, m.rq * .6], r: [.7, .5, 1], olho: k > .5 && k < .95 ? 'feliz' : 'aberto', boca: k > .5 ? 'ri' : 'quieta' }; } },
    // o cargo cresce, o salário não: a plaquinha do crachá estica
    nivel: { n: 20, fps: 10, f: (k, m, q, p) => { orel(p); const a = pico(k, .1, .9); return { ...p, q: [0, m.rq * .95, -m.comp * .4], inc: .95, pulo: 0, est: a * .06, rol: 0, gi: 0, cargo: round(min(1, a * 1.8) * 6), co: [0, m.alto * .85 + a * 1.6, m.avanco + 1], c: [-.12 * a, 0, 0], FE: [m.rp * .55, 0, m.comp * .5 + m.rp * .6], FD: [m.rp * .55, 0, m.comp * .5 + m.rp * .6], TE: [m.rq * .9, 0, m.rq * .6], TD: [m.rq * .9, 0, m.rq * .6], r: [.6, 1.2, .6], olho: 'feliz', boca: 'quieta' }; } },
  },
  // empurra devagar uma coisa invisível para fora da mesa, olhando nos olhos
  gesto: { cada: 13, n: 20, fps: 9, f: (k, m, q, p) => { orel(p); const a = pico(k, .04, .96); if (m.e === 1) return { ...senta(k, m, p), c: [0, a * .4, 0], olho: a > .4 ? 'meio' : 'aberto' }; p.FD = [m.rp * .5 + min(1, a * 1.4) * 5, 3 * min(1, a * 3), p.FD[2] + 3 * a]; p.olho = a > .3 ? 'meio' : 'aberto'; p.c = [.04, 0, -.08 * a]; return p; } },
  frente(T, x, y, { anim, t, estagio: e, giro }) { // a marca do carimbo fica no chão um instante
    if (anim !== 'festa') return; const k = t % 2 / 2; if (k < .52) return; const X = round(x + cos(giro || 0) * (6 + e * 2) + sin(giro || 0) * 12) - 8, s = palavra('OK'); T.ret(X, y + 2, 13, 1, CARIMBO).ret(X, y + 10, 13, 1, CARIMBO).ret(X, y + 2, 1, 9, CARIMBO).ret(X + 12, y + 2, 1, 9, CARIMBO).mapa(X + 3, y + 4, s, { '#': CARIMBO });
  },
  // convocou 14 reuniões e cancelou todas
  arte(T, x, y, t, op = {}, eu) {
    if (!papeis) { papeis = new Tela(60, 40); for (const [a, b, w, h, c] of [[4, 8, 18, 14, '#ffe27a'], [38, 4, 18, 14, MENTA], [22, 18, 18, 14, '#ffb0c0']]) { papeis.ret(a - 1, b - 1, w + 2, h + 2, TINTA).ret(a, b, w, h, c).ret(a + 2, b + 3, w - 6, 1, TINTA).ret(a + 2, b + 6, w - 9, 1, TINTA); papeis.linha(a + 3, b + h - 3, a + w - 4, b + 2, CARIMBO).linha(a + 4, b + h - 3, a + w - 3, b + 2, CARIMBO); } }
    T.cola(papeis, round(x) - 30, round(y) - 78); eu.pinta(T, x, y, { ...op, anim: 'parado', t, giro: .3 });
  },
};
export default pet(ficha);
