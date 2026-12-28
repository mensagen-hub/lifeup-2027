// Kit de pets: esqueleto, seis animações, rosto e peças prontas no motor do boneco. Guia: docs/BONECO.md, parte Pets.
// x para a direita de quem vê, y para cima, z para o focinho. 1 unidade = 1 px. Chão em y 0.
import { Palco, rot, mul, gira, vai, filho, soma, menos, norma, dot, lerp, meio, dobra, base } from '../motor.js';
import { ESTUDIO, u32, hex } from '../cor.js';
import { Mats } from '../materiais.js';
import { Corpo } from '../corpo.js';
import '../brilhos.js';
const { sin, cos, abs, min, max, round, floor, PI, sqrt } = Math, TAU = PI * 2;
export { rot, mul, gira, vai, filho, soma, menos, norma, dot, lerp, meio, base };
export const W = 160, H = 150, PX = 80, PY = 126; // caixa de trabalho do pet: pés em (80, 126)
const presa = (v, a, b) => max(a, min(b, v));
// onda 0..1..0; pico entre a e b
export const onda = k => (1 - cos(k * TAU)) / 2, trecho = (k, a, b) => presa((k - a) / (b - a), 0, 1), suave = k => k * k * (3 - 2 * k), pico = (k, a, b) => k < a || k > b ? 0 : sin((k - a) / (b - a) * PI);
// mistura duas poses número a número
export const mescla = (a, b, k) => { const r = { ...a }; for (const i in b) { const x = a[i], y = b[i]; r[i] = typeof y === 'number' ? lerp(x ?? 0, y, k) : Array.isArray(y) ? y.map((v, j) => typeof v === 'number' ? lerp(x?.[j] ?? 0, v, k) : v) : k < .5 && x !== undefined ? x : y; } return r; };

// ---------- olhos e bocas em letras. K traço, W brilho, B íris, b íris clara. Três tamanhos: p m g
const OLHO = {
  aberto: { p: ['.KK.', 'KWKK', 'KKKK', 'KBBK', '.KK.'], m: ['.KKK.', 'KWWKK', 'KWWKK', 'KKKKK', 'KBBWK', '.KKK.'], g: ['..KKK.', '.KWWKK', 'KKWWKK', 'KKKKKK', 'KBBKKK', 'KBbBWK', '.KKKK.'] },
  pidao: { p: ['.KK.', 'KWWK', 'KWKK', 'KBbK', '.KK.'], m: ['.KKKK.', 'KWWWKK', 'KWWKKK', 'KKKKKK', 'KBbBWK', '.KKKK.'], g: ['..KKKK.', '.KWWWKK', 'KKWWWKK', 'KKWWKKK', 'KBBKKKK', 'KBBbBWK', '.KBbbK.', '..KKKK.'] },
  feliz: { p: ['....', '.KK.', 'K..K'], m: ['.....', '.KKK.', 'KK.KK', 'K...K'], g: ['......', '..KKK.', '.KKKKK', 'KK...K', 'K.....'] },
  fecha: { p: ['....', '....', 'K..K', '.KK.'], m: ['.....', '.....', 'K...K', '.KKK.'], g: ['......', '......', '......', 'K....K', 'KK..KK', '.KKKK.'] },
  meio: { p: ['....', 'KKKK', 'KKKK', '.BK.'], m: ['.....', 'KKKKK', 'KKKKK', '.BBK.'], g: ['......', '......', 'KKKKKK', 'KKWKKK', '.BBKK.', '..KK..'] },
  bravo: { p: ['K...', 'KKK.', 'KWKK', '.KK.'], m: ['KK...', 'KKKK.', 'KWWKK', 'KKKKK', '.KKK.'], g: ['KK....', 'KKKK..', '.KWWKK', 'KKWWKK', 'KBBKKK', '.KKKK.'] },
  susto: { p: ['.KK.', 'KWWK', 'WKKW', 'KWWK', '.KK.'], m: ['.KKK.', 'KWWWK', 'KWKWK', 'KWWWK', '.KKK.'], g: ['..KKK..', '.KWWWK.', 'KWWWWWK', 'KWWKWWK', 'KWWWWWK', '.KWWWK.', '..KKK..'] },
};
const BOCA = {
  quieta: { p: ['K.K.K', '.K.K.'], m: ['K..K..K', '.KK.KK.'], g: ['K...K...K', '.KKK.KKK.'] },
  ri: { p: ['KKKKK', '.RRR.', '.KPK.'], m: ['K..K..K', '.KKKKK.', '.KRRRK.', '..KPK..'], g: ['K...K...K', '.KKKKKKK.', '.KRRRRRK.', '..KPPPK..', '...KKK...'] },
  lingua: { p: ['KKKKK', '..PP.', '..PP.'], m: ['K..K..K', '.KKKKK.', '..PPP..', '...P...'], g: ['K...K...K', '.KKKKKKK.', '...PPP...', '...PPP...', '....P....'] },
  triste: { p: ['.KKK.', 'K...K'], m: ['..KKK..', '.K...K.'], g: ['..KKKKK..', '.K.....K.'] },
  o: { p: ['.K.', 'KRK', '.K.'], m: ['.KK.', 'KRRK', '.KK.'], g: ['.KKK.', 'KRRRK', 'KRPRK', '.KKK.'] },
  reta: { p: ['KKK'], m: ['KKKKK'], g: ['KKKKKKK'] },
};
const NARIZ = { p: ['KKKK', '.KK.'], m: ['.KKK.', 'KSKKK', '.KKK.'], g: ['.KKKKK.', 'KKSSKKK', 'KKKKKKK', '.KKKKK.'] };

// ---------- o bicho: ossos e formas (as mesmas do boneco: mat torno mecha tubo bola placa pano decalque)
export class Bicho {
  constructor() { this.M = new Mats(); }
  // monta os ossos da pose p com as medidas m
  ossos(P, m, p, giro, olha = giro) {
    this.P = P; this.m = m; this.p = p; this.giro = giro; const r = this.raiz = { R: rot(0, giro + (p.gi || 0), 0), p: [0, p.pulo || 0, 0] }, e = p.est || 0; // est: estica (+) ou achata (-)
    this.larg = 1 - e * .5; this.alt = 1 + e;
    const w = q => vai(r, [q[0] * this.larg, q[1] * this.alt, q[2]]), R = this.R = mul(r.R, rot(-(p.inc || 0), 0, p.rol || 0));
    this.quadril = { R, p: w(p.q) }; this.peito = { R: mul(r.R, rot(-(p.inc || 0) * (p.curva ?? 1), p.torce || 0, p.rol || 0)), p: vai(this.quadril, [0, 0, m.comp]) };
    if (p.peito) this.peito.p = w(p.peito);
    const cp = w([0, 0, 0]), pc = soma(this.peito.p, gira(r.R, [p.co[0] * this.larg, p.co[1] * this.alt, p.co[2]])); this.cabeca = { R: mul(rot(0, lerp(giro, olha, p.encara ?? .9) + (p.gi || 0), 0), rot(...(p.c || [0, 0, 0]))), p: pc };
    this.pescoco = meio(this.peito.p, pc, .45); this.membro = {};
    for (const [k, s] of [['FE', -1], ['FD', 1], ['TE', -1], ['TD', 1]]) {
      const f = k[0] === 'F', o = f ? this.peito : this.quadril, rr = f ? m.rp : m.rq, L = f ? m.pf : m.pt, topo = vai(o, [s * rr * (f ? .62 : .58), -rr * .12, f ? rr * .1 : -rr * .05]), a = p[k], alvo = a[3] === 'c' ? vai(o, [s * a[0], a[1], a[2]]) : w([s * a[0], a[1], a[2]]), d = menos(alvo, topo), D = sqrt(dot(d, d)), l = max(L, D * 1.01) / 2;
      const [j, pe] = dobra(topo, alvo, l, l, gira(r.R, p['j' + k] ? [s * p['j' + k][0], p['j' + k][1], p['j' + k][2]] : f ? [s * .25, .1, -1] : [s * .3, .1, 1])); this.membro[k] = { k, s, topo, junta: j, pe, frente: f, alto: a[1] > 2 || a[3] === 'c' };
    }
    P.sombra(this.cabeca, [0, 0, 0], m.cab.map(x => x * .96), ['corpo', 'perna', 'lenco']); void cp; return this;
  }
  // tronco: quadril e peito se fundem. pinta(u, v, i, P) opcional
  tronco(o = {}) {
    const m = this.m, q = { g: 'corpo', forte: 9, ...o }, p = this.p.resp || 0, a = [0, 0, 0];
    this.bola(this.quadril, [0, 0, 0], [m.rq * this.larg, m.rq * .97, m.rq * 1.02], q); this.bola(this.peito, a, [(m.rp + p) * this.larg, m.rp + p, m.rp * 1.02], q);
    const n = 5, r = this.peito, ps = []; for (let i = 1; i < n; i++) { const k = i / n, R = lerp(m.rq, m.rp, k) * (1 - sin(k * PI) * (m.cintura ?? .06)); ps.push([k, R]); }
    this.tubo(null, [this.quadril.p, r.p], [[0, m.rq * .8], ...ps, [1, m.rp * .8]], { ...q, lados: 16, ref: [this.R[0], this.R[3], this.R[6]] });
  }
  pescocao(o = {}) { const m = this.m, r = m.rn || m.rp * .72; this.tubo(null, [this.peito.p, this.cabeca.p], [[0, r * 1.15], [.5, r], [1, r]], { g: 'corpo', forte: 9, lados: 12, ref: [this.raiz.R[0], this.raiz.R[3], this.raiz.R[6]], ...o }); }
  // pernas e patas. o = { mat, pata: material da pata, coxa: 1, dedos: material, so: ['FE', ...], luva: material da canela }
  pernas(o = {}) {
    const m = this.m, pa = m.pata; for (const k of o.so || ['TE', 'TD', 'FE', 'FD']) {
      const l = this.membro[k], f = l.frente, r = m.rm * (f ? 1 : 1.12), g = 'perna' + k, u = norma(menos(l.junta, l.pe)), pe = l.alto ? soma(l.pe, u, -pa * .2) : soma(l.pe, [0, pa * .62, 0]);
      this.tubo(null, [pe, l.junta, l.topo], [[0, r * .92], [.45, r], [.8, r * 1.2], [1, r * 1.1]], { mat: o.mat, g: f && l.alto ? g : g, lados: 10, li: 1.2, ref: [this.raiz.R[0], this.raiz.R[3], this.raiz.R[6]], pinta: o.luva != null ? (a, v) => v < (o.luvaAte ?? .5) ? o.luva : undefined : o.pinta });
      if (!f && o.coxa !== 0) this.bola({ R: this.R, p: meio(l.topo, l.junta, .42) }, [l.s * .3, 0, 0], [r * 1.5, m.rq * .66, m.rq * .74], { mat: o.mat, g: 'coxa' + k, forte: 1.2, li: .8, pinta: o.pintaCoxa });
      if (o.pata === 0) continue; const b = l.alto ? { R: base(u, [this.raiz.R[0], this.raiz.R[3], this.raiz.R[6]]), p: pe } : { R: mul(this.raiz.R, rot(0, l.s * (this.p.abre ?? .12), 0)), p: pe };
      this.bola(b, l.alto ? [0, 0, 0] : [0, 0, pa * .34], l.alto ? [pa, pa * 1.08, pa * .95] : [pa * .98, pa * .68, pa * 1.18], { mat: o.pata ?? o.mat, g: 'pata' + k });
      if (o.dedos != null) for (const x of m.dedos || [-.36, .36]) this.decalque({ osso: b, pos: l.alto ? [x * pa, -pa * .5, pa * .7] : [x * pa, -pa * .1, pa * 1.45], n: l.alto ? [0, -.3, 1] : [0, .1, 1], sprite: pa > 3.4 ? ['A', 'A'] : ['A'], mats: { A: o.dedos }, em: ['pata' + k], reto: 1, folga: 6 });
    }
  }
  // crânio e focinho. o = { mat, focinho: material, pinta }
  cranio(o = {}) {
    const [a, b, c] = this.m.cab, f = this.m.foc, h = this.cabeca, q = { g: 'cab', forte: 9, mat: o.mat, pinta: o.pinta };
    this.bola(h, [0, 0, 0], [a, b, c], q); if (this.m.boch) this.bola(h, [0, -b * .36, c * .12], [a * this.m.boch, b * .62, c * .82], q); if (f) this.bola(h, [0, f[3], f[4]], [f[0], f[1], f[2]], { g: 'cab', forte: 9, mat: o.focinho ?? o.mat, nome: 'focinho', pinta: o.pintaFocinho });
  }
  // rosto. o = { cor: traço, iris, iris2, y, afasta, nariz: cor ou 0, boca: 1, bochecha: cor, tam: 'p' | 'm' | 'g', olhos, bocas, narizes: sprites próprios, mats: letras a mais }
  rosto(o = {}) {
    const m = this.m, p = this.p, h = this.cabeca, [a, b, c] = m.cab, f = m.foc, T = o.tam || m.tam || 'm', K = this.mat(o.cor || '#2c1030', 'chapado'), ch = x => this.mat(x, 'chapado'), mt = { K, W: ch('#ffffff'), B: ch(o.iris || '#a35a3c'), b: ch(o.iris2 || '#d98a4e'), R: ch('#b8284e'), P: ch('#ff8fa4'), S: ch('#b38ac0'), ...o.mats };
    let e = p.olho || 'aberto'; if (this.pisca && ['aberto', 'pidao', 'bravo'].includes(e)) e = 'fecha'; const [A, B] = e.split('|'), ang = o.afasta ?? .5, oy = o.y ?? .08, dec = q => this.decalque({ osso: h, mats: mt, em: ['cab'], reto: 1, folga: 10, min: .3, ...q }), em = (g, y) => { const w = sqrt(max(.05, 1 - y * y)); return [sin(g) * a * w, y * b, cos(g) * c * w]; };
    for (const s of [-1, 1]) { const n = s < 0 ? A : B || A, sp = (o.olhos?.[n] || OLHO[n])[T], q = em(s * ang, oy), ol = p.olhar || [0, 0]; dec({ pos: [q[0] + ol[0], q[1] + ol[1], q[2]], n: norma([s * sin(ang) * .7, 0, 1]), sprite: n === 'bravo' && s > 0 ? sp.map(l => [...l].reverse().join('')) : sp }); if (o.bochecha && (T !== 'p' || o.bochecha2)) { const z = em(s * (ang + .3), oy - .42); dec({ pos: z, n: norma([s * .5, 0, 1]), sprite: T === 'g' ? ['RRRR', '.RR.'] : ['RR'], mats: { R: ch(o.bochecha) } }); } }
    const fz = f ? f[4] + f[2] : c, fy = f ? f[3] : -b * .3, ny = o.narizY ?? (f ? fy + f[1] * .42 : fy + 1); if (o.nariz !== 0) dec({ pos: [0, ny, fz * .97], sprite: o.narizes?.[T] || NARIZ[T], mats: { ...mt, K: ch(o.nariz || '#2c1030') }, min: .02, folga: 14 });
    if (o.boca !== 0) { const s = (o.bocas?.[p.boca || 'quieta'] || BOCA[p.boca || 'quieta'])[T]; dec({ pos: [0, ny - (o.nariz === 0 ? 0 : { p: 1.4, m: 2, g: 2.6 }[T]) - s.length / 2, fz * .94], sprite: s, mats: { ...mt, K: ch(o.traco || '#5a2436') }, min: .3, folga: 14 }); }
  }
  // orelha dos dois lados. forma: caida, pe, redonda, coelho. ang em radianos a partir do topo; o.e / o.d: abertura de cada uma (0 caída, 1 em pé)
  orelhas(o = {}) {
    const [a, b, c] = this.m.cab, t = o.tam || b, h = this.cabeca, p = this.p, l = o.larg || .42;
    for (const s of [-1, 1]) {
      const k = (s < 0 ? p.oE : p.oD) ?? o.abre ?? 0, g = 'orelha' + s, bal = p.orb || 0, G = o.ang ?? .85, bx = sin(G) * a * .92, by = cos(G) * b * .92, at = o.z ?? -c * .08, q = { mat: o.mat, g, forte: 3, pinta: o.dentro != null ? (u, v) => (abs(u) < (o.miolo ?? .16)) && v > .12 && v < .86 ? o.dentro : o.ponta != null && v > .72 ? o.ponta : undefined : o.ponta != null ? (u, v) => v > .72 ? o.ponta : undefined : undefined, ref: [lerp(.7, 1, k), 0, lerp(-.75, .1, k) * s], lados: 10 };
      if (o.forma === 'redonda') { q.pinta = undefined; this.bola(h, [s * bx * 1.02, by * 1.08, at], [t * .5, t * .52, t * .24], q); if (o.dentro != null) this.bola(h, [s * bx * 1.03, by * 1.06, at + t * .14], [t * (o.dr || .3), t * (o.dr || .3) * 1.05, t * .16], { mat: o.dentro, g: g + 'd', semLinha: 1 }); continue; }
      const cai = [[s * bx * .86, by * 1.02, at], [s * (bx + t * .5), by * .86 + bal, at + 1], [s * (bx + t * .42), by * .86 - t * .62 + bal * 2, at + 2], [s * (bx + t * .2), by * .86 - t * 1.28 + bal * 2.4, at + 2.4]], pe = [[s * bx * .78, by * .86, at], [s * (bx + t * .08), by + t * .34, at + .6], [s * (bx + t * .26), by + t * .82, at + .4], [s * (bx + t * (o.bico ?? .3)), by + t * (o.alta || 1.25), at]];
      this.mecha(h, cai.map((x, i) => meio(x, pe[i], k)), t * l, .34, { ...q, gota: o.gota || (k > .5 || o.forma === 'pe' ? [[0, .5], [.05, .86], [.3, 1], [.6, .74], [.85, .34], [1, .04]] : [[0, .3], [.08, .72], [.3, .94], [.6, 1.04], [.82, .86], [.95, .48], [1, .06]]) });
    }
  }
  // rabo: nasce no quadril. o = { mat, compr, r, ponta, forma: gota | fio | felpa, listra }
  rabo(o = {}) {
    const m = this.m, L = o.compr || m.rq * 2, r = o.r || m.rm, [s0, up, cv] = this.p.r || [0, .9, .3], sd = this.p.rl === 0 ? s0 : s0 * -(sin(this.giro + 1e-6) < 0 ? -1 : 1), b = vai(this.quadril, [0, m.rq * .3, -m.rq * .8]), q = [[0, 0, 0], [sd * L * .22, up * L * .3, -L * .34], [sd * L * .62, up * L * .72, -L * (.42 - cv * .1)], [sd * L * (1 + abs(cv) * .1), up * L * (1.05 - cv * .1), -L * (.34 - cv * .5)]].map(x => soma(b, gira(this.raiz.R, x))).map(x => [x[0], max(r * .7 + (this.raiz.p[1] || 0) * 0, x[1]), x[2]]);
    const pinta = o.pinta || (o.listra != null ? (u, v) => v > .16 && (v * (o.voltas || 5) % 1) < .46 ? o.listra : v > .94 && o.ponta != null ? o.ponta : undefined : o.ponta != null ? (u, v) => v > (o.ate ?? .72) ? o.ponta : undefined : undefined);
    this.mecha(null, q, r, 1, { mat: o.mat, g: 'rabo', pinta, forte: 3, lados: 12, gota: o.gota || (o.forma === 'fio' ? [[0, .9], [.5, .95], [.9, .9], [.98, .6], [1, .05]] : o.forma === 'felpa' ? [[0, .34], [.12, .6], [.35, .95], [.62, 1.06], [.82, .86], [.94, .46], [1, .04]] : [[0, .9], [.25, 1], [.55, .92], [.8, .62], [.94, .3], [1, .04]]) }); this.pontaRabo = q[3];
  }
  // asas nas costas. o = { mat, dentro, tam, forma: 'ave' | 'morcego' }; p.asa 0 fechada .. 1 aberta para cima
  asas(o = {}) {
    const m = this.m, t = o.tam || m.rp * 2, a = this.p.asa ?? .3, b = this.peito; for (const s of [-1, 1]) {
      const R = { R: mul(b.R, mul(rot(this.p.inc || 0, 0, 0), rot(0, s * -(.5 + (1 - a) * .5), s * (a * 1.3 - .55)))), p: vai(b, [s * m.rp * .5, m.rp * .5, -m.rp * .5]) };
      if (o.forma === 'morcego') this.placa(R, [[0, -t * .12], [s * t * .3, -t * .3], [s * t * .46, -t * .12], [s * t * .74, -t * .28], [s * t * .84, 0], [s * t * 1.12, -t * .06], [s * t * .78, t * .5], [s * t * .3, t * .34]], 1.3, { mat: o.mat, g: 'asa' + s, pinta: (u, v) => o.dentro != null && v < .62 && v > .02 ? o.dentro : undefined });
      else for (let i = 0; i < 3; i++) this.mecha(R, [[0, t * .06 * i, -i * .4], [s * t * (.55 - i * .08), t * (.14 - i * .16), -i * .4], [s * t * (1 - i * .16), -t * (.05 + i * .2), -i * .4]], t * (.24 - i * .02), .3, { mat: i && o.dentro != null ? o.dentro : o.mat, g: 'asa' + s + i, ref: [0, 1, 0] });
    }
  }
  chifres(o = {}) { const [a, b] = this.m.cab, t = o.tam || b * .7, G = o.ang ?? .5; for (const s of [-1, 1]) this.mecha(this.cabeca, [[s * sin(G) * a * .86, cos(G) * b * .86, 0], [s * (sin(G) * a + t * .22), cos(G) * b + t * .5, -t * .1], [s * (sin(G) * a + t * (o.abre ?? .1)), cos(G) * b + t, -t * (o.tras ?? .3)]], o.r || t * .3, 1, { mat: o.mat, g: 'chifre' + s, gota: [[0, 1], [.5, .72], [1, .08]] }); }
  // placas ou espinhos nas costas, do pescoço ao quadril. o = { mat | mats(i), n, tam }
  crista(o = {}) { const m = this.m, n = o.n || 4; for (let i = 0; i < n; i++) { const k = i / max(1, n - 1), c = meio(this.peito.p, this.quadril.p, k), r = lerp(m.rp, m.rq, k), t = (o.tam || m.rp * .7) * (1 - abs(k - .4) * .5), up = norma([this.R[1], this.R[4], this.R[7]]), b = { R: this.R, p: soma(c, up, r * .86) }; this.placa({ R: mul(b.R, rot(0, PI / 2, 0)), p: b.p }, [[-t * .6, -t * .3], [t * .6, -t * .3], [t * .3, t * .5], [0, t], [-t * .4, t * .5]], 1.8, { mat: o.mats ? o.mats(i) : o.mat, g: 'crista' + i }); } }
  // lenço no pescoço, com nó atrás. o = { mat, estrela: material, desenho, tam }
  lenco(o = {}) {
    const m = this.m, r = o.r || (m.rn || m.rp * .72) + 1.6, d = norma(menos(this.cabeca.p, this.peito.p)), b = { R: base(d, [this.raiz.R[0], this.raiz.R[3], this.raiz.R[6]]), p: o.em || meio(this.peito.p, this.cabeca.p, o.k ?? .26) }, t = o.tam || r * 1.5, q = { mat: o.mat, g: 'lenco' };
    this.torno(b, [[-1.6, r * .8, r * .8, 2], [-1.3, r + .9, r + .9, 2], [.9, r + .7, r + .7, 2], [1.5, r * .8, r * .8, 2]], { ...q, lados: 16 }); const F = { R: mul(this.raiz.R, rot(o.cai ?? -.12, 0, (this.p.rol || 0) * .5)), p: vai({ R: this.raiz.R, p: b.p }, [0, -.2, r * .55]) }, z = x => r * .5 + .6 - x * x / (t * 1.6);
    this.placa(F, [[-t * .82, 1.6], [-t * .3, 2], [t * .3, 2], [t * .82, 1.6], [t * .42, -t * .5], [0, -t], [-t * .42, -t * .5]], 1.6, { ...q, z, k: 'l' + round(t * 9) + '|' + round(r * 9), pinta: o.pinta }); if (o.estrela != null) this.decalque({ osso: F, pos: [0, -t * .28, z(0)], sprite: o.desenho || (t > 8 ? ['..Y..', '.YYY.', 'YYYYY', '..Y..'] : ['.Y.', 'YYY', '.Y.']), mats: { Y: o.estrela }, em: ['lenco'], reto: 1, folga: 8 });
  }
  coleira(o = {}) { const m = this.m, r = (o.r || (m.rn || m.rp * .72) + 1.2), b = { R: base(norma(menos(this.cabeca.p, this.peito.p)), [this.raiz.R[0], this.raiz.R[3], this.raiz.R[6]]), p: meio(this.peito.p, this.cabeca.p, o.k ?? .3) }; this.torno(b, [[-1.3, r * .8, r * .8, 2], [-1, r + .6, r + .6, 2], [1, r + .6, r + .6, 2], [1.3, r * .8, r * .8, 2]], { mat: o.mat, g: 'lenco', lados: 16 }); const f = this.frenteColar = vai({ R: this.raiz.R, p: b.p }, [0, -2.6, r + 1.2]); if (o.pingente != null) this.bola({ R: this.raiz.R, p: f }, [0, 0, 0], [o.rp || 2.2, o.rp || 2.2, 1.4], { mat: o.pingente, g: 'pingente' }); return b; }
}
for (const n of ['mat', 'torno', 'mecha', 'tubo', 'bola', 'placa', 'pano', 'malhaPano', 'decalque']) Bicho.prototype[n] = Corpo.prototype[n];

// ---------- poses de base, tiradas das medidas
export const BASES = {
  dePe: m => ({ q: [0, m.pt + m.rq * .3, -m.comp * .5], inc: .04, co: [0, m.alto * .8, m.avanco * 1.5], FE: [m.rp * .6, 0, m.comp * .5 + .5], FD: [m.rp * .6, 0, m.comp * .5 + .5], TE: [m.rq * .66, 0, -m.comp * .5 - 1], TD: [m.rq * .66, 0, -m.comp * .5 - 1], r: [.1, 1, .5], vira: .55 }),
  senta: m => { const a = m.sobe ?? 1.02, z = -m.comp * .3; return { q: [0, m.rq * .92, z], inc: a, co: [0, m.alto, m.avanco], FE: [m.rp * .5, 0, z + cos(a) * m.comp + m.rp * .55], FD: [m.rp * .5, 0, z + cos(a) * m.comp + m.rp * .55], TE: [m.rq * .98, 0, z + m.rq * .95], TD: [m.rq * .98, 0, z + m.rq * .95], r: [.55, .85, .4], vira: .28 }; },
  deita: m => ({ q: [0, m.rq * .86, -m.comp * .5], inc: -.04, co: [0, m.cab[1] * .92 - m.rp * .86, m.avanco * 2.1 + m.cab[2] * .3], FE: [m.rp * .95, 0, m.comp * .5 + m.rp * 1.1], FD: [m.rp * .95, 0, m.comp * .5 + m.rp * 1.1], TE: [m.rq * 1.02, 0, -m.comp * .3], TD: [m.rq * 1.02, 0, -m.comp * .3], r: [.9, .1, 1.2], vira: .6, abre: .3 }),
  ergue: m => ({ q: [0, m.pt * .9 + m.rq * .3, 0], inc: 1.5, co: [0, m.alto, m.avanco * .5], FE: [m.rp + m.pf * .55, m.pt + m.comp + m.rp * .2, 2], FD: [m.rp + m.pf * .55, m.pt + m.comp + m.rp * .2, 2], TE: [m.rq * .62, 0, 1], TD: [m.rq * .62, 0, 1], r: [.5, .5, .5], vira: .12 }),
};
// braços do bípede em repouso, ao lado do corpo
const solto = m => ({ FE: [m.rp * 1.05, -m.pf * .1, -m.pf * .74, 'c'], FD: [m.rp * 1.05, -m.pf * .1, -m.pf * .74, 'c'] });
const alto = (m, y, x) => ({ FE: [m.rp * .6 + m.pf * x, y, 2], FD: [m.rp * .6 + m.pf * x, y, 2] });
const topoPeito = m => m.pt * .9 + m.rq * .3 + m.comp;
// cada animação: { n quadros, fps, f(k 0..1, m, q) -> pose }. k dá a volta sem emenda
export const ANDA = {
  quadrupede: {
    parado: { n: 16, fps: 8, f: (k, m, q) => { const p = BASES.senta(m), r = onda(k); p.co[1] += r * .8; p.resp = r * .35; p.r[0] += sin(k * TAU * 2) * .34; p.orb = -r * .5; if (q === 11 || q === 12) p.oE = .35; return p; } },
    anda: { n: 8, fps: 12, f: (k, m) => { const p = BASES.dePe(m), s = m.passo || m.comp * .42, pe = (l, f) => { const a = (k + f) * TAU; l = [...l]; l[2] += cos(a) * s; l[1] = max(0, -sin(a)) * s * .75; return l; }; p.FE = pe(p.FE, 0); p.TD = pe(p.TD, .06); p.FD = pe(p.FD, .5); p.TE = pe(p.TE, .56); const b = abs(sin(k * TAU)); p.pulo = b * 1.6; p.co[1] += sin(k * TAU * 2 + 1) * .8; p.gi = sin(k * TAU) * .07; p.rol = sin(k * TAU) * .05; p.orb = sin(k * TAU * 2) * 1.6; p.r = [sin(k * TAU) * .5, 1.05, .5]; p.c = [.02, 0, sin(k * TAU) * .04]; return p; } },
    dorme: { n: 12, fps: 4, f: (k, m, q) => { const p = BASES.deita(m), r = onda(k); p.resp = r * .5; p.est = r * .02; p.co[1] += r * .3; p.olho = 'fecha'; p.boca = 'quieta'; p.c = [.06, 0, .1]; p.orb = -.4; return p; } },
    carinho: { n: 8, fps: 10, f: (k, m, q) => { const p = BASES.senta(m), s = sin(k * TAU); p.c = [-.12, 0, .3 + s * .05]; p.co[0] += 1.6; p.co[1] -= .6; p.olho = 'feliz'; p.boca = 'ri'; p.oE = .15; p.r = [.5 + s * .5, .8, .4]; p.TE = [m.rq * 1.5, m.rq * .9 + abs(sin(k * TAU * 2)) * 2.4, p.q[2] + m.rq * .9]; p.rol = -.05; return p; } },
    festa: { n: 12, fps: 14, f: (k, m) => { const p = BASES.ergue(m), j = abs(sin(k * TAU)), s = sin(k * TAU), T = topoPeito(m) + m.pf * .75; Object.assign(p, alto(m, T + j * 2, .62)); p.FE[0] = p.FD[0] = max(p.FE[0], m.cab[0] + m.pata * .7); p.FE[1] += s * 1.6; p.FD[1] -= s * 1.6; p.pulo = j * m.rq * .85; p.est = (j - .5) * .09; p.rol = s * .07; p.c = [-.14, 0, s * .1]; p.olho = 'feliz'; p.boca = 'ri'; p.oE = p.oD = .55 + j * .4; p.r = [s * .8, .8, .5]; if (j > .3) { p.TE[1] = p.TD[1] = 0; p.TE[2] -= 1; } return p; } },
    nivel: { n: 20, fps: 14, f: (k, m) => { const a = trecho(k, 0, .2), j = pico(k, .2, .78), c = pico(k, .78, 1), p = mescla(BASES.senta(m), BASES.ergue(m), k > .16 && k < .84 ? 1 : 0); p.est = k < .2 ? -a * .16 : j * .1 - c * .14; if (k > .2 && k < .8) { Object.assign(p, alto(m, topoPeito(m) + m.pf * .8, .5)); p.FE[0] = p.FD[0] = max(p.FE[0], m.cab[0] + m.pata * .7); p.pulo = j * m.rq * 2.5; p.gi = suave(trecho(k, .24, .76)) * TAU; } p.olho = j > .1 ? 'feliz' : 'aberto'; p.boca = j > .1 ? 'ri' : 'quieta'; p.oE = p.oD = j; p.luz = j; p.r = [0, .9, .4]; p.vira = .2; return p; } },
  },
  bipede: {
    parado: { n: 16, fps: 8, f: (k, m, q) => { const p = { ...BASES.ergue(m), ...solto(m) }, r = onda(k); p.co[1] += r * .8; p.resp = r * .3; p.r = [.5 + sin(k * TAU) * .2, .3, .6]; p.FE[0] += r * .5; p.FD[0] += r * .5; p.c = [0, 0, 0]; p.vira = .2; return p; } },
    anda: { n: 8, fps: 11, f: (k, m) => { const p = { ...BASES.ergue(m), ...solto(m) }, s = sin(k * TAU), c = cos(k * TAU), st = m.passo || m.pt * .7 + 1.5; p.TE = [m.rq * .6, max(0, -s) * st * .6, 1 + c * st]; p.TD = [m.rq * .6, max(0, s) * st * .6, 1 - c * st]; p.rol = c * .13; p.pulo = abs(s) * 1.4; p.inc = 1.42; p.FE[1] = -c * m.pf * .5; p.FD[1] = c * m.pf * .5; p.c = [.06, 0, -c * .08]; p.co[2] += 1; p.r = [c * .5, .35, .5]; p.vira = .45; return p; } },
    dorme: { n: 12, fps: 4, f: (k, m) => { const p = BASES.deita(m), r = onda(k); p.resp = r * .5; p.co[1] += r * .4; p.olho = 'fecha'; p.c = [.04, 0, .08]; p.r = [.7, .15, .9]; return p; } },
    carinho: { n: 8, fps: 9, f: (k, m) => { const p = { ...BASES.ergue(m), ...solto(m) }, s = sin(k * TAU); p.c = [-.1, 0, .22 + s * .07]; p.co[0] += 1.2; p.rol = -.06 + s * .03; p.olho = 'feliz'; p.boca = 'ri'; const y = topoPeito(m) + m.rp * .2; p.FE = [m.rp * .5, y, m.rp + 1.6]; p.FD = [m.rp * .5, y, m.rp + 1.6]; p.r = [s * .8, .4, .5]; return p; } },
    festa: null, nivel: null,
  },
  // sem pernas: a pose só move o corpo. q = [x, altura, z]
  flutuante: {
    parado: { n: 16, fps: 8, f: (k, m) => { const r = sin(k * TAU); return flu(m, { pulo: m.voo + r * 1.8, est: r * .025, c: [0, 0, 0], rol: sin(k * TAU + 1) * .04 }); } },
    anda: { n: 12, fps: 11, f: (k, m) => flu(m, { pulo: m.voo + sin(k * TAU) * 2.2, inc: 0, rol: sin(k * TAU) * .06, c: [.16, 0, 0], vira: .5, tomba: .22 }) },
    dorme: { n: 12, fps: 4, f: (k, m) => flu(m, { pulo: m.voo * .2 + onda(k) * 1.2, est: onda(k) * .03 - .06, olho: 'fecha', c: [.1, 0, .1] }) },
    carinho: { n: 10, fps: 10, f: (k, m) => flu(m, { pulo: m.voo * .8 + sin(k * TAU), rol: .16 + sin(k * TAU) * .06, olho: 'feliz', boca: 'ri', c: [0, 0, .1] }) },
    festa: { n: 14, fps: 14, f: (k, m) => { const j = abs(sin(k * TAU)); return flu(m, { pulo: m.voo + j * 9, rol: sin(k * TAU) * .24, est: (j - .5) * .12, olho: 'feliz', boca: 'ri' }); } },
    nivel: { n: 20, fps: 14, f: (k, m) => { const j = pico(k, .18, .84); return flu(m, { pulo: m.voo + j * 14 - pico(k, 0, .2) * 3, est: k < .2 ? -pico(k, 0, .2) * .16 : j * .1, gi: suave(trecho(k, .2, .82)) * TAU, olho: j > .1 ? 'feliz' : 'aberto', boca: j > .1 ? 'ri' : 'quieta', luz: j }); } },
  },
};
const flu = (m, p) => ({ q: [0, m.rq, 0], inc: 0, co: [0, 0, 0], c: [0, 0, 0], FE: [m.rp, m.rq, 0], FD: [m.rp, m.rq, 0], TE: [m.rq * .5, 0, 0], TD: [m.rq * .5, 0, 0], r: [0, .5, .4], vira: .2, ...p });
ANDA.bipede.festa = ANDA.quadrupede.festa; ANDA.bipede.nivel = { ...ANDA.quadrupede.nivel, f: (k, m, q) => { const p = ANDA.quadrupede.nivel.f(k, m, q); if (k <= .2 || k >= .8) { const b = { ...BASES.ergue(m), ...solto(m) }; b.est = p.est; b.olho = p.olho; return b; } return p; } };
// voador: bípede que bate asa e não encosta no chão
ANDA.voador = Object.fromEntries(Object.entries(ANDA.bipede).map(([n, a]) => [n, n === 'dorme' ? a : { ...a, f: (k, m, q) => { const p = a.f(n === 'anda' ? 0 : k, m, q), b = sin(k * TAU * (n === 'parado' ? 4 : 3)); p.asa = .5 + b * .5; p.pulo = (p.pulo || 0) + (m.voo ?? 6) - b * 1.4; for (const i of ['TE', 'TD']) p[i] = [m.rq * .5, m.pt * .25, n === 'anda' ? -3 : 1]; if (n === 'anda') { p.inc = .95; p.vira = .6; p.rol = 0; } return p; } }]));

// ---------- desenhos soltos por cima: coração, z, faísca
const SOLTOS = { coracao: ['.xx.xx.', 'xoxxxxx', 'xxxxxxx', '.xxxxx.', '..xxx..', '...x...'], coracaozinho: ['x.x', 'xxx', '.x.'], z: ['xxxxxx', 'xxxxxx', '...xx.', '..xx..', '.xx...', 'xxxxxx', 'xxxxxx'], zz: ['xxxx', '..x.', '.x..', 'xxxx'], faisca: ['..x..', '..x..', 'xxoxx', '..x..', '..x..'], ponto: ['xx', 'xx'], tira: ['xx', 'xx', 'xx'] };
export function solta(T, nome, x, y, cor, cor2 = '#ffffff', borda) {
  const s = typeof nome === 'string' ? SOLTOS[nome] : nome, a = u32(...hex(cor)), b = u32(...hex(cor2)), W = s[0].length; x = round(x - W / 2); y = round(y - s.length / 2); const p = (i, j, c) => { if (i >= 0 && j >= 0 && i < T.w && j < T.h) T.p[j * T.w + i] = c; };
  if (borda) { const c = u32(...hex(borda)); s.forEach((l, j) => [...l].forEach((v, i) => { if (v !== '.') for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) p(x + i + dx, y + j + dy, c); })); }
  s.forEach((l, j) => [...l].forEach((v, i) => { if (v === 'x') p(x + i, y + j, a); else if (v === 'o') p(x + i, y + j, b); }));
}
const CONFETE = ['#ff5b52', '#ffcf4a', '#25aeaa', '#f07cb4', '#7d57c2'];
// poucos e lentos: o bicho é que chama a atenção
function efeitos(T, x, y, anim, t, alto, larg, f) {
  if (anim === 'dorme') for (let i = 0; i < 1; i++) { const k = (t / 3.2) % 1; if (k < .85) solta(T, k > .45 ? 'z' : 'zz', x + larg * .5 + 2 + k * 7 + sin(k * 7) * 1.5, y - alto * .7 - k * 16, k > .6 ? '#b8a0f0' : '#7d57c2', undefined, k > .45 ? '#33205e' : undefined); }
  if (anim === 'carinho') for (let i = 0; i < 1; i++) { const k = (t / 1.9) % 1; if (k < .8) solta(T, k > .2 && k < .62 ? 'coracao' : 'coracaozinho', x + (i ? -1 : 1) * larg * .42 + sin(k * 8 + i) * 2, y - alto * .82 - k * 14, f.amor || '#ff627d', '#ffd0dc', k > .2 && k < .62 ? '#5a1f4a' : undefined); }
  // festa e nível: um sopro só, 5 brilhos em 0,8 s, e depois o bicho comemora sozinho. O relógio é o da cena, então o começo fica guardado na ficha
  if (anim === 'festa' || anim === 'nivel') {
    const b = f._sopro ||= {}; if (b.anim !== anim || t < b.t || t - b.t > .5) b.ini = t < .8 ? 0 : t; b.anim = anim; b.t = t; const k = (t - b.ini) / .8;
    if (k < 1) for (let i = 0; i < 5; i++) { const a = PI * (.08 + i * .21), v = 1 - (1 - k) ** 2; solta(T, k < .16 || k > .72 ? 'ponto' : 'faisca', x + cos(a) * (larg * .5 + 3 + v * 9), y - alto * .56 - sin(a) * (alto * .5 + 2 + v * 9), f.brilho || '#ffcf4a', '#ffffff'); }
  }
}

// ---------- ficha -> pet do contrato
/* f = { id, nome, jeito, tipo: quadrupede | bipede | voador | flutuante, medidas: [E1, E2, E3], desenha(c, m, e, p),
         anims: { nome: { n, fps, f(k, m, q, antes) } } (antes = a pose do kit), gesto: { n, fps, cada: 14, f }, solto(T, x, y, op), brilho, amor, arte } */
export function pet(f) {
  const c = new Bicho(), guarda = new Map(); let P; const base = ANDA[f.tipo || 'quadrupede'], ANIM = { ...base }; c.f = f;
  for (const [n, a] of Object.entries(f.anims || {})) { const b = base[n]; ANIM[n] = { n: 8, fps: 10, ...b, ...a, f: a.f ? (k, m, q) => a.f(k, m, q, b && b.f(b.n === (a.n || b.n) ? k : k, m, b ? floor(k * b.n) : q)) : b.f }; }
  if (f.gesto) ANIM.gesto = { n: 16, fps: 9, ...f.gesto, f: (k, m, q) => f.gesto.f(k, m, q, base.parado.f(k, m, floor(k * base.parado.n))) };
  const eco = {}; // último tamanho desenhado, para efeitos
  const quadro = (anim, q, e, o) => {
    const A = ANIM[anim], n = A.n, k = [anim, q, e, round((o.giro || 0) * 32), o.pisca, o.luz && (o.luz._pet ??= ++conta)].join('|'); let g = guarda.get(k); if (g) { guarda.delete(k); guarda.set(k, g); return g; }
    P ??= new Palco(W, H, PX, PY); P.limpa(); const m = f.medidas[e - 1], p = A.f(q / n, m, q), G = (o.giro || 0) + (p.vira || 0) * presa(sin(o.giro || 0) * 3.4, -1, 1); c.pisca = o.pisca; c.t = q / A.fps; c.anim = anim; c.q = q; c.k = q / n; c.e = e; const og = o.giro || 0; c.ossos(P, m, p, G, og - .5 * og * max(0, cos(og))); f.desenha(c, m, e, p);
    P.pinta(o.luz || ESTUDIO, c.M.l, c.t); g = recorta(P); if (guarda.size > (o.eco ? 90 : 240)) guarda.delete(guarda.keys().next().value); guarda.set(k, g); return g;
  };
  const acha = (op) => { let anim = ANIM[op.anim] && op.anim !== 'gesto' ? op.anim : 'parado', t = op.t || 0, A = ANIM[anim]; if (anim === 'parado' && ANIM.gesto) { const G = ANIM.gesto, d = G.n / G.fps, c = G.cada || 14, r = t % c; if (t > c && r < d) { t = r; A = G; anim = 'gesto'; } } let q = floor(t * A.fps) % A.n; if (op.quadro != null) q = op.quadro % A.n; if (op.eco) q &= ~1; return { anim, q }; };
  // no navegador, os quadros que vêm a seguir ficam prontos na folga: um por vez, só do estado e da luz de agora
  let fila = '', vez = 0; const folga = globalThis.requestIdleCallback; const adianta = (op, e) => { if (!folga || op.eco) return; const k = [e, round((op.giro || 0) * 32), op.luz?._pet, op.anim].join('|'); if (k === fila) return; fila = k; const eu = ++vez, L = []; for (const a of new Set([op.anim || 'parado', 'parado', 'carinho'])) if (ANIM[a]) for (let q = 0; q < ANIM[a].n; q++) L.push([a, q]); const passo = p => { while (eu === vez && L.length && p.timeRemaining() > 5) { const [a, q] = L.shift(); quadro(a, q, e, { giro: op.giro, luz: op.luz, pisca: 0 }); } if (eu === vez && L.length) folga(passo); }; folga(passo); };
  const r = {
    id: f.id, nome: f.nome, jeito: f.jeito, estagios: f.medidas.length, anims: Object.keys(ANIM), ficha: f,
    pinta(T, x, y, op = {}) {
      const e = presa(op.estagio || 1, 1, f.medidas.length), t = op.t || 0; if (op.anim === 'cresce') return cresce(r, quadro, T, x, y, e, op, f);
      const { anim, q } = acha(op), pi = t % 3.9 < .15 || t % 8.7 > 8.55 ? 1 : 0, g = quadro(anim, q, e, { giro: op.giro, luz: op.luz, pisca: anim === 'dorme' ? 0 : pi, eco: op.eco }); x = round(x); y = round(y);
      f.atras?.(T, x, y, { ...op, anim, t, estagio: e, g }); cola(T, g, x + g.x, y + g.y); adianta(op, e); if (anim !== 'parado' && op.efeitos !== 0) { const z = quadro('parado', 0, e, { giro: op.giro, luz: op.luz, pisca: 0 }); eco.a = -z.y; efeitos(T, x + (anim === 'dorme' ? g.x + g.w * .5 : 0), y, anim, t, anim === 'dorme' ? -g.y : -z.y, anim === 'dorme' ? g.w * .5 : z.w, f); } f.frente?.(T, x, y, { ...op, anim, t, estagio: e, g }); return g;
    },
    // imagem recortada { w, h, x, y, p } do quadro, sem efeito solto
    quadro: (op = {}) => { const a = acha(op); return quadro(a.anim, a.q, presa(op.estagio || 1, 1, f.medidas.length), { giro: op.giro, luz: op.luz, pisca: 0 }); },
    // miniatura para loja e armário
    mini(lado = 60, op = {}) { const g = r.quadro({ estagio: 2, giro: .4, ...op }), T = { w: lado, h: lado, p: new Uint32Array(lado * lado) }; cola(T, g, round((lado - g.w) / 2), max(1, round((lado - g.h) / 2 + 1))); return T; },
  };
  if (f.arte) r.arte = (T, x, y, t = 0, op = {}) => f.arte(T, x, y, t, op, r);
  return r;
}
let conta = 0;
const recorta = P => { const x0 = max(0, P.x0 - 1), x1 = min(W - 1, P.x1 + 1), y0 = max(0, P.y0 - 1), y1 = min(H - 1, P.y1 + 1), w = max(0, x1 - x0 + 1), h = max(0, y1 - y0 + 1), p = new Uint32Array(w * h); for (let y = 0; y < h; y++) p.set(P.cor.subarray((y + y0) * W + x0, (y + y0) * W + x0 + w), y * w); return { w, h, x: x0 - PX, y: y0 - PY, p }; };
export function cola(T, g, X, Y, muda) { for (let y = max(0, -Y), n = min(g.h, T.h - Y); y < n; y++) for (let x = max(0, -X), o = min(g.w, T.w - X); x < o; x++) { const v = g.p[y * g.w + x]; if (v) T.p[(y + Y) * T.w + x + X] = muda ? muda(v, x, y) : v; } }
// objeto solto em 3D para a travessura e o cenário do pet: desenha(c) -> imagem recortada
export function cena3d(desenha, luz) { const P = new Palco(W, H, PX, PY), c = new Bicho(); P.limpa(); c.P = P; c.raiz = { R: rot(0, 0, 0), p: [0, 0, 0] }; desenha(c); P.pinta(luz || ESTUDIO, c.M.l, 0); return recorta(P); }
// troca de estágio, 1,6 s: op.k de 0 a 1 (ou t). Mostra o estágio anterior, a bola de luz e o novo
function cresce(r, quadro, T, x, y, e, op, f) {
  const k = op.k ?? min(1, (op.t || 0) / 1.6), a = quadro('parado', 0, max(1, e - 1), op), b = quadro('festa', 3, e, op), c = u32(...hex(f.brilho || '#ffcf4a')), br = u32(255, 255, 255), R = max(a.w, a.h) * .42; x = round(x); y = round(y);
  if (k < .3) return cola(T, a, x + a.x + (k > .12 ? round(sin(k * 90)) : 0), y + a.y, (v, i, j) => (j / a.h) > 1 - k / .28 ? c : v);
  if (k < .68) { const u = (k - .3) / .38, rx = R * (1 + sin(u * 22) * .12), ry = R * (1 - sin(u * 22) * .12) + u * 2, cy = y - R - pico(u, 0, 1) * 10; for (let j = floor(-ry - 1); j <= ry + 1; j++) for (let i = floor(-rx - 1); i <= rx + 1; i++) { const d = (i / rx) ** 2 + (j / ry) ** 2, X = x + i, Y = round(cy) + j; if (d < 1 && X >= 0 && Y >= 0 && X < T.w && Y < T.h) T.p[Y * T.w + X] = d < .42 ? br : c; } for (let i = 0; i < 6; i++) solta(T, 'faisca', x + cos(i * 1.05 + u * 7) * (rx + 7), cy + sin(i * 1.05 + u * 7) * (ry + 7), f.brilho || '#ffcf4a'); return; }
  const u = (k - .68) / .32; cola(T, b, x + b.x, y + b.y, v => u < .18 ? br : u < .34 ? c : v); for (let i = 0; i < 8; i++) if (u < .8) solta(T, i & 1 ? 'ponto' : 'faisca', x + cos(i * .785) * (12 + u * 26), y - b.h / 2 - sin(i * .785) * (12 + u * 26), f.brilho || '#ffcf4a');
}
