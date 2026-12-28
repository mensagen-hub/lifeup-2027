// Supino, o bulldog: peito de portão, pernas de banquinho. Personal que chora em formatura.
import { pet, filho, rot, pico, suave, trecho, vai, meio, BASES } from '../../boneco/pets/_kit.js';
import { C } from './roupas.js';
const { sin, abs, PI, sqrt } = Math, TAU = PI * 2;
const MED = [
  { cab: [10.4, 8, 8.4], foc: [7.4, 4.4, 4, -3.2, 5.8], boch: 1.04, comp: 5, rq: 5, rp: 6, pf: 4.6, pt: 3, rm: 2.2, pata: 2.7, alto: 8, avanco: 2.4, tam: 'p', cintura: .1 },
  { cab: [12.6, 9.6, 10], foc: [9.2, 5.4, 5, -4, 6.8], boch: 1.05, comp: 8, rq: 6.2, rp: 8.6, pf: 6.8, pt: 4.4, rm: 3, pata: 3.5, alto: 9.6, avanco: 3.6, tam: 'm', cintura: .1 },
  { cab: [14.4, 11, 11.4], foc: [10.6, 6.4, 5.8, -4.6, 7.8], boch: 1.05, comp: 10, rq: 7.6, rp: 11, pf: 8.8, pt: 5.6, rm: 3.8, pata: 4.2, alto: 11, avanco: 4.6, tam: 'g', cintura: .12 }];
// boca de bulldog: beiço caído dos dois lados, dois dentinhos de baixo
const BOCA = { quieta: { p: ['..K..', '.K.K.', 'KW.WK'], m: ['...K...', '..K.K..', '.K...K.', 'KWK.KWK'], g: ['....K....', '...K.K...', '..K...K..', '.K.....K.', 'KKWK.KWKK'] }, ri: { p: ['..K..', 'KKKKK', 'KWRWK', '.KPK.'], m: ['...K...', 'KKKKKKK', 'KWRRRWK', '.KPPPK.', '..KPK..'], g: ['....K....', 'KKKKKKKKK', 'KRWRRRWRK', '.KRRRRRK.', '..KPPPK..', '...KPK...'] }, lingua: { p: ['..K..', '.K.K.', 'KWKWK', '..PP.', '..PP.'], m: ['...K...', '..K.K..', '.KKKKK.', 'KWKPPWK', '...PPP.', '...PPP.', '....P..'], g: ['....K....', '...K.K...', '..KKKKK..', '.KWKPPWK.', 'K...PPP.K', '....PPP..', '....PPP..', '.....P...'] } };
const SOBR = { p: ['KK.', '.KK'], m: ['KKK.', '..KK'], g: ['KKKK..', '..KKKK'] };
const anilha = (c, b, r, e) => { const g = { g: 'anilha', giro: [0, 0, PI / 2] }; c.torno(b, [[-e, .1, .1], [-e + .01, r * .86, r * .86], [-e * .5, r, r], [e * .5, r, r], [e - .01, r * .86, r * .86], [e, .1, .1]], { ...g, mat: c.mat(C.tijolo), lados: 18 }); c.torno(b, [[-e - .6, .1, .1], [-e - .5, r * .34, r * .34], [e + .5, r * .34, r * .34], [e + .6, .1, .1]], { ...g, mat: c.mat(C.ferro, 'metal'), lados: 10 }); };
function desenha(c, m, e, p) {
  const K = c.mat(C.pelo), S = c.mat(C.mancha), R = c.mat(C.sol), V = c.mat(C.tinta, 'normal', { teto: 3 }), T = c.mat(C.tijolo), W = c.mat('#fffaf0'), D = c.mat(C.pelo, 'normal', { teto: 2 }), [a, b, z] = m.cab, f = m.foc, h = c.cabeca;
  c.rabo({ mat: K, compr: m.rq * .7, r: m.rm * .8 });
  c.pernas({ mat: K, pata: W, dedos: D, luva: e > 1 ? T : undefined, luvaAte: p.halter ? .2 : .42 });
  c.tronco({ mat: K });
  if (e > 1) { // regata justa: cava, viés, seta no peito
    const F = .8, cor = P => i => { const l = P.local(i, c.peito), x = l[0], y = l[1], q = l[2]; if (abs(x) > m.rp * .82) return abs(x) > m.rp * .9 ? K : V; if (q > m.rp * .62 && y > m.rp * .52) return y > m.rp * .64 ? K : V; return undefined; };
    c.bola(c.peito, [0, 0, -.3], [m.rp + F, m.rp + F, m.rp * 1.03], { mat: R, g: 'regata', forte: 9, pinta: (u, v, i, P) => cor(P)(i) });
    c.tubo(null, [vai(c.quadril, [0, 0, m.comp * .34]), c.peito.p], [[0, .1], [.01, m.rq * .98 + F], [.14, m.rq + F], [1, m.rp + F * .8]], { mat: R, g: 'regata', forte: 9, lados: 16, ref: [c.R[0], c.R[3], c.R[6]], pinta: (u, v) => v < .12 ? V : undefined });
    c.decalque({ osso: { R: c.raiz.R, p: c.peito.p }, pos: [0, -m.rp * (p.inc > .9 ? .1 : .2), m.rp * 1.05], sprite: e === 3 ? ['..kk.kk..', '.kkk.kkk.', 'kk.....kk', 'kk.kkk.kk', '..kkkkk..', '..kkkkk..', '...k.k...'] : ['.k.k.', 'k...k', '.kkk.', '.kkk.'], mats: { k: c.mat(C.tinta, 'chapado') }, em: ['regata'], reto: 1, folga: 12 });
  }
  c.pescocao({ mat: K });
  if (e === 3) { // cinturão com placa de pata
    const cb = { R: c.R, p: vai(c.quadril, [0, 0, m.comp * .16]) }; c.torno(cb, [[-2.6, .1, .1], [-2.5, m.rq + 1.2, m.rq + 1.2], [2.5, m.rq + 1.9, m.rq + 1.9], [2.6, .1, .1]], { mat: c.mat(C.borracha, 'couro'), g: 'cinto', lados: 18, giro: [PI / 2, 0, 0], pinta: (u, v) => v < .14 || v > .86 ? c.mat('#8a74a6') : undefined });
  }
  // manchas: olho direito e lombo
  c.cranio({ mat: K, focinho: W, pinta: (u, v, i, P) => { const l = P.local(i, h); return l[2] > -z * .3 && ((l[0] - a * .54) / (a * .5)) ** 2 + ((l[1] - b * .2) / (b * .62)) ** 2 < 1 ? S : undefined; } });
  c.bola(h, [0, b * .34, -z * .06], [a * .76, b * .86, z * .82], { mat: K, g: 'cab', forte: 9, pinta: (u, v, i, P) => { const l = P.local(i, h); return l[2] > -z * .3 && ((l[0] - a * .54) / (a * .5)) ** 2 + ((l[1] - b * .2) / (b * .62)) ** 2 < 1 ? S : undefined; } });
  for (const s of [-1, 1]) c.bola(h, [s * f[0] * .56, f[3] - f[1] * .42, f[4] + f[2] * .24], [f[0] * .56, f[1] * .9, f[2] * .86], { mat: W, g: 'cab', forte: 9, li: .6 }); // beiço
  c.bola(h, [0, f[3] + f[1] * .55, f[4] + f[2] * .4], [f[0] * .5, f[1] * .42, f[2] * .6], { mat: K, g: 'cab', forte: 2 }); // ruga em cima do nariz
  // orelha em rosa: dobrada para trás
  for (const s of [-1, 1]) { const o = (s < 0 ? p.oE : p.oD) ?? 0; c.mecha(h, [[s * a * .62, b * .66, -z * .1], [s * a * (.98 + o * .04), b * (.98 + o * .36), -z * .02], [s * a * (1.24 - o * .1), b * (.62 + o * .7), z * .14]], b * .36, .5, { mat: s > 0 ? S : K, g: 'orelha' + s, gota: [[0, .8], [.4, 1], [.8, .7], [1, .1]] }); }
  c.rosto({ y: .16, afasta: .54, bochecha: '#f29a80', bocas: BOCA, traco: '#4a2436', iris: '#8a5a3c' });
  if (e > 1) { const F = c.mat(C.felpa), G = c.mat('#fff8ee'); c.torno(h, [[b * .55, a * .8, z * .82], [b * .57, a * .9, z * .92], [b * .84, a * .8, z * .84], [b * .87, a * .66, z * .7]], { mat: F, g: 'testeira', lados: 20, pinta: (u, v) => abs(u) < .035 && abs(v - .5) < .2 ? G : undefined }); }
  const q = p.sobr || 0; for (const s of [-1, 1]) { const g = s * .5, w = sqrt(1 - .62 ** 2); let sp = SOBR[m.tam]; if (s > 0) sp = sp.map(l => [...l].reverse().join('')); if (p.triste) sp = [...sp].reverse(); if (e === 3 && s > 0) sp = sp.map(l => l.replace(/^(..)./, '$1.')); c.decalque({ osso: h, pos: [sin(g) * a * w, b * (e > 1 ? .5 : .62) + q, z * w * .9], n: [s * .3, 0, 1], sprite: sp, mats: { K: c.mat('#5a3040', 'chapado') }, em: ['cab', 'testeira'], reto: 1, folga: 12, min: .2 }); }
  if (p.triste) for (const s of [-1, 1]) c.decalque({ osso: h, pos: [s * a * .5, -b * (.12 + (p.lagr || 0) * .5), z * .9], n: [s * .4, 0, 1], sprite: ['L', 'B', 'B'], mats: { L: c.mat('#ffffff', 'chapado'), B: c.mat('#6fc8f0', 'chapado') }, em: ['cab'], reto: 1, folga: 12, min: .1 });
  if (e === 3) { const L = c.mat('#ff7ab0'), l = filho(h, [-a * .66, b * 1.04, z * .3], rot(0, -.3, .4)); for (const s of [-1, 1]) c.mecha(l, [[0, 0, 0], [s * 3.4, 2, 0], [s * 5, -.4, 0]], 2.4, .5, { mat: L, g: 'laco' + s, gota: [[0, .3], [.6, 1], [1, .5]] }); c.bola(l, [0, .2, .8], [1.5, 1.5, 1.3], { mat: L, g: 'lacoN' }); }
  if (e === 1 && !['dorme', 'carinho', 'festa', 'nivel'].includes(c.anim)) anilha(c, filho(h, [0, f[3] - f[1] * .92, f[4] + f[2] * .96], rot(0, PI / 2, 0)), 3.6, 1.1);
  // conquista e nível: levanta o halter, que ele acha enorme
  if (p.halter) { const A = c.membro.FE.pe, B = c.membro.FD.pe, ce = { R: c.raiz.R, p: meio(A, B, .5) }, L = m.cab[0] + 5 + e; c.tubo({ R: c.raiz.R, p: [0, 0, 0] }, [[-L, 0, 0], [L, 0, 0]].map(x => { const k = vai(ce, x); return [k[0], k[1], k[2]]; }), [[0, 1], [1, 1]], { mat: c.mat('#b8b2d0', 'metal'), g: 'barra', lados: 7, mundo: 1 }); for (const s of [-1, 1]) anilha(c, filho(ce, [s * L, 0, 0]), 4 + e * 1.1, 1.5); }
}
const levanta = (k, m, q, p) => { const t = sin(k * TAU * 3) * (k < .5 ? .7 : 0); p.halter = 1; p.boca = k > .5 ? 'ri' : 'quieta'; p.olho = k > .5 ? 'feliz' : 'bravo'; p.rol = 0; p.gi = 0; p.c = [-.06, 0, 0]; p.pulo = 0; const y = lerp2(m, k) + t * .5; p.FE = [m.cab[0] * .74, y, m.rp * .4]; p.FD = [m.cab[0] * .74, y, m.rp * .4]; p.jFE = [1, .2, -.2]; p.jFD = [1, .2, -.2]; return p; };
const lerp2 = (m, k) => { const b = m.pt + m.rq + m.comp + m.rp * .4, a = b + m.alto + m.cab[1] * 1.7; const s = k < .5 ? suave(trecho(k, .04, .4)) : 1 - suave(trecho(k, .84, 1)); return b + (a - b) * s; };
export default pet({ id: 'gb-supino', nome: 'Supino', jeito: 'Conta as repetições. Sempre perde a conta.', tipo: 'quadrupede', medidas: MED, desenha,
  anims: {
    // ronca com o corpo todo, uma vez a cada respiro
    dorme: { n: 16, fps: 6, f: (k, m, q, p) => { const r = pico(k, .1, .6); p.resp = r * 1.1; p.boca = r > .4 ? 'lingua' : 'quieta'; p.co[1] += r * .8 + m.cab[1] * .62; return p; } },
    // peito aberto, sem dobrar o joelho
    anda: { f: (k, m, q, p) => { p.rol = sin(k * TAU) * .11; p.pulo *= .5; p.sobr = .6; p.boca = 'quieta'; p.co[1] += 1; return p; } },
    // tenta ficar sério; a língua escapa e o corpo inteiro abana
    carinho: { n: 16, fps: 10, f: (k, m, q, p) => { const s = k < .3; p.c = [s ? 0 : -.1, 0, s ? 0 : .2]; p.olho = s ? 'bravo' : 'feliz'; p.boca = s ? 'quieta' : 'lingua'; if (s) p.TE[1] = 0; p.co[0] = s ? 0 : 1; p.q = [...p.q]; p.q[0] += s ? 0 : sin(k * TAU * 5) * 1.1; p.rol = 0; return p; } },
    festa: { n: 20, fps: 9, f: levanta },
    nivel: { n: 20, fps: 9, f: (k, m, q, p) => { const b = BASES.ergue(m); p = { ...p, ...b, est: 0, vira: .2, r: [0, .9, .4], oE: 0, oD: 0 }; return levanta(k, m, q, p); } },
  },
  // lembrou da formatura: sobrancelha cai, uma lágrima, e disfarça
  gesto: { cada: 14, n: 24, fps: 8, f: (k, m, q, p) => { const t = k > .12 && k < .72; p.triste = t; p.lagr = trecho(k, .2, .7); p.olho = t ? 'pidao' : 'aberto'; p.c = [t ? .06 : -.08, t ? 0 : 0, t ? .08 : 0]; p.sobr = k > .76 ? 1 : 0; p.boca = 'quieta'; return p; } },
  arte: null });
