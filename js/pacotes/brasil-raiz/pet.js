// Domingo, a capivara que já está descansando, e a Upa de Folga. Feitos no kit de pets (docs/BONECO.md).
import { pet, pico, trecho, suave, filho, vai, rot, BASES, solta, cola, base, norma, menos, meio } from '../../boneco/pets/_kit.js';
import { MEDIDAS as MU, desenhaUpa } from '../../boneco/pets/caramelo.js';
const { sin, cos, abs, max, min, PI, sqrt, round, floor } = Math, TAU = PI * 2;
const PELO = '#b87a4a', ESC = '#8f5638', TOA = '#3f8fd8', CR = '#fff3d2';

// ---------- Domingo
const MED = [
  { cab: [8, 7, 7.6], foc: [6.2, 5.2, 4.6, -1.2, 5.8], comp: 5, rq: 6.4, rp: 5.8, pf: 4, pt: 3.2, rm: 2, pata: 2.2, alto: 7.6, avanco: 3, tam: 'p', sobe: .5, k: .74 },
  { cab: [9.6, 8.2, 9], foc: [7.6, 6.1, 5.8, -1.5, 7.2], comp: 9.4, rq: 8.6, rp: 7.6, pf: 5.8, pt: 4.6, rm: 2.5, pata: 2.8, alto: 9.4, avanco: 4, tam: 'm', sobe: .5, k: .92 },
  { cab: [11, 9.4, 10.2], foc: [8.8, 7, 6.6, -1.7, 8.2], comp: 12, rq: 10.6, rp: 9.4, pf: 7.6, pt: 6, rm: 3, pata: 3.3, alto: 11, avanco: 5, tam: 'g', sobe: .5, k: 1.08 }];
// olho de quem não tem pressa: pálpebra pesada e brilho grande
const OLHOS = { aberto: { p: ['KKKK', '.KWK', '.KK.'], m: ['KKKKKK', '.KKWK.', '.KKKK.', '..KK..'], g: ['KKKKKKK', 'KKKWWKK', '.KKWWK.', '.KKKKK.', '..KKK..'] }, meio: { p: ['....', 'KKKK', '.KK.'], m: ['......', 'KKKKKK', '.KKWK.', '..KK..'], g: ['.......', 'KKKKKKK', '.KKWWK.', '.KKKKK.', '..KKK..'] }, susto: { p: ['.KK.', 'KKWK', 'KKKK', '.KK.'], m: ['.KKKK.', 'KKKWWK', 'KKKWWK', 'KKKKKK', '.KKKK.'], g: ['..KKK..', '.KKWWK.', 'KKKWWKK', 'KKKKKKK', 'KBKKKKK', '.KBKKK.', '..KKK..'] } };
const FOCINHO = { p: ['K..K', '....', 'K..K', '.KK.'], m: ['KK..KK', '.K..K.', '......', '..KK..', 'KK..KK', '.KKKK.'], g: ['KK....KK', '.KK..KK.', '........', '...KK...', '...KK...', 'KKK..KKK', '.KKKKKK.'] }, RISO = { p: ['K..K', '....', 'KKKK', '.PP.'], m: ['KK..KK', '.K..K.', '......', 'K.KK.K', 'KKKKKK', '.KPPK.'], g: ['KK....KK', '.KK..KK.', '........', 'K..KK..K', 'KKKKKKKK', '.KRRRRK.', '..KPPK..'] };
const passarinho = (c, h, cor, o = {}) => { // redondo e convencido
  const A = c.mat(cor), k = o.k || 1, v = o.voa || 0; c.bola(h, [0, 2.6 * k, 0], [3 * k, 2.8 * k, 3 * k], { mat: A, g: 'ave' + cor, pinta: (u, w) => undefined }); c.bola(h, [0, 1.8 * k, 1.5 * k], [2 * k, 1.8 * k, 1.8 * k], { mat: c.mat(CR), g: 'ave' + cor, forte: 9 }); c.bola(h, [0, 6 * k, .6], [2.5 * k, 2.4 * k, 2.4 * k], { mat: A, g: 'ave' + cor }); c.mecha(h, [[0, 5.8 * k, 2.4 * k], [0, 5.3 * k, 4.8 * k]], 1.3 * k, 1, { mat: c.mat('#ffb02e'), g: 'bico' + cor });
  for (const s of [-1, 1]) { c.mecha(h, [[s * 2 * k, 3.4 * k, 0], [s * (3 + v * 3) * k, (1.6 + v * 4) * k, -2.4 * k]], 1.9 * k, .4, { mat: c.mat(o.asa || cor), g: 'asa' + cor + s }); c.decalque({ osso: h, pos: [s * 1.3 * k, 6.4 * k, 2.6 * k], sprite: ['K'], mats: { K: c.mat('#2a1030', 'chapado') }, em: ['ave' + cor], reto: 1, folga: 6 }); } c.mecha(h, [[0, 8 * k, 0], [-.6, 9.8 * k, -.8]], .8 * k, .5, { mat: A, g: 'ave' + cor });
};
function domingo(c, m, e, p) {
  const K = c.mat(PELO), E = c.mat(ESC), M = c.mat('#d69a68'), D = c.mat(ESC, 'normal', { teto: 2 }), B = c.mat(p.boia ? PELO : '#cf9560'), [a, b, z] = m.cab, f = m.foc, h = c.cabeca, s = m.k, w = (c.k || 0) * TAU;
  c.pernas({ mat: K, pata: E, coxa: 1, dedos: e > 1 ? D : undefined });
  // pelo grosso em risquinhos, barriga mais clara
  c.tronco({ mat: K, pinta: (u, v, i, P) => { const l = P.local(i, c.peito); if (l[1] < -m.rp * .5) return B; return ((i * 7919) % 61) < 3 || (((i * 7919) % 61) < 6 && l[1] > 0) ? D : undefined; } }); c.pescocao({ mat: K });
  c.orelhas({ mat: E, forma: 'redonda', tam: b * .66, ang: 1.02, z: -z * .2, dentro: c.mat('#e8a07a'), dr: .24 });
  // cabeça em caixa: comprida, reta em cima, focinho quadrado
  c.cranio({ mat: K }); c.torno(h, [[-z * .5, .1, .1, 3.4], [-z * .48, a * .8, b * .74, 3.4], [f[4] - 1, f[0] * 1.04, f[1] * 1.02, 3.6], [f[4] + f[2] * .7, f[0], f[1], 3.8], [f[4] + f[2], f[0] * .84, f[1] * .82, 3.4], [f[4] + f[2] + .3, .1, .1, 3]], { mat: K, g: 'cab', lados: 22, forte: 9, giro: [PI / 2, 0, 0], pos: [0, f[3], 0], pinta: (u, v, i, P) => v > .7 ? (P.local(i, h)[1] > f[3] - f[1] * .12 ? E : M) : undefined });
  c.rosto({ y: .2, afasta: .7, nariz: 0, boca: 0, bochecha: '#ee8a70', bochecha2: 1, cor: '#2a1030', iris: '#8a5a4a', olhos: OLHOS, mats: { e: E } });
  const fz = f[4] + f[2]; c.decalque({ osso: h, pos: [0, f[3] + f[1] * .1, fz], sprite: (p.boca === 'ri' ? RISO : FOCINHO)[m.tam], mats: { K: c.mat('#3c1828', 'chapado'), R: c.mat('#a82c4c', 'chapado'), P: c.mat('#ff8fa4', 'chapado') }, em: ['cab'], reto: 1, folga: 12, min: .3 });
  if (p.sobr) c.decalque({ osso: h, pos: [a * .62, b * .82 + p.sobr * 1.6, z * .7], sprite: m.tam === 'p' ? ['KKK'] : ['.KKK', 'KK..'], mats: { K: c.mat('#4a2030', 'chapado') }, em: ['cab'], reto: 1, folga: 14 });
  if (e === 3 && !p.semChapeu) chapeu(c, m, p);
  oculos(c, m, e, p); toalha(c, m, e, p); if (e === 3 && !p.semBoia) boia(c, m);
  // passarinhos: moram ali, um por conquista
  const topo = b * .96 + (e === 3 ? 6.6 : 0), bal = sin(w) * .4, pul = p.pass || 0;
  if (e > 1) passarinho(c, filho(h, [-a * (e === 3 ? .02 : .1), topo + pul, -z * (e === 3 ? .1 : .3)], rot(0, .2 + bal * .4, 0)), '#ffcb2e', { asa: '#ff9a3a', k: e === 3 ? 1 : .92, voa: pul > .5 ? 1 : 0 });
  if (e === 3) { const q = vai(c.quadril, [0, m.rq * .92, -m.rq * .2]); for (const [x, z2, cor, asa] of [[-sin(c.giro) * 2, -4, '#49c8f0', '#2f7fc4'], [-sin(c.giro) * 9, -8, '#ff7a6a', '#c8404a']]) passarinho(c, { R: c.raiz.R, p: vai({ R: c.raiz.R, p: q }, [x, pul * .7, z2]) }, cor, { asa, k: .9, voa: pul > .5 ? 1 : 0 }); }
  if (p.ave != null) passarinho(c, filho(h, [a * .66 + (1 - p.ave) * 22, topo * .98 + (1 - p.ave) * 26, 1]), e === 1 ? '#ffcb2e' : '#7cc86a', { asa: e === 1 ? '#ff9a3a' : '#3a9a6a', k: .9, voa: p.ave < .97 ? .5 + .5 * sin((c.q || 0) * 2.4) : 0 });
}
// óculos escuros: na testa quando acordado, no olho quando vai dormir (p.oc 0 a 1)
function oculos(c, m, e, p) {
  const [a, b, z] = m.cab, h = c.cabeca, s = m.k, k = p.oc || 0, y = b * (1.08 - k * .84), A = c.mat('#2c1a44'), L = c.mat('#5a3a8c', 'chapado'), R = c.mat('#ffb45c', 'chapado'), fr = (z * .5 + 1.2) * (1 - k) + (m.foc[4] + m.foc[2] + .4) * k;
  const o = filho(h, [0, y, fr], rot(-.62 * (1 - k), 0, 0)); c.tubo(o, [[-a * 1.02, .4, -z * (.5 + k * .5)], [-a * .86, .3, 0], [0, .4, 1.4], [a * .86, .3, 0], [a * 1.02, .4, -z * (.5 + k * .5)]], [0, .25, .5, .75, 1].map(v => [v, .95 * s]), { mat: A, g: 'oc', lados: 6 });
  for (const q of [-1, 1]) { const l = filho(o, [q * a * .48, -.7 * s, .8], rot(0, q * .3, 0)); c.torno(l, [[-.9, .1, .1, 2.8], [-.8, 3.8 * s, 3 * s, 2.8], [.8, 3.8 * s, 3 * s, 2.8], [.9, .1, .1, 2.8]], { mat: A, g: 'oc', lados: 16, giro: [PI / 2, 0, 0] }); c.decalque({ osso: l, pos: [0, 0, .9], sprite: m.tam === 'p' ? ['LRR', 'LLR'] : m.tam === 'm' ? ['LLRRL', 'LRRLL', 'LLLLL'] : ['LLLRRL', 'LLRRLL', 'LRRLLL', 'LLLLLL'], mats: { L, R }, em: ['oc'], reto: 1, folga: 8 }); }
}
// toalha no pescoço; no filhote é maior que o corpo: vira capa e arrasta
function toalha(c, m, e, p) {
  const T = c.mat(TOA), W = c.mat(CR), r = m.rp * .8 + 1.2, d = norma(menos(c.cabeca.p, c.peito.p)), b = { R: base(d, [c.raiz.R[0], c.raiz.R[3], c.raiz.R[6]]), p: meio(c.peito.p, c.cabeca.p, .2) }, li = v => v > .93 ? W : v > .62 && v < .72 || v > .79 && v < .85 ? W : undefined, k = m.k, F = { R: c.raiz.R, p: b.p }, chao = b.p[1], sw = sin((c.k || 0) * TAU) * .5;
  c.torno(b, [[-2 * k, r * .8, r * .8, 2], [-1.6 * k, r + 1, r + 1, 2], [1.4 * k, r + .8, r + .8, 2], [2 * k, r * .8, r * .8, 2]], { mat: T, g: 'toalha', lados: 18, pinta: (u, v) => abs(((u * 9 + 9) % 1) - .5) < .12 ? W : undefined });
  for (const s of [-1, 1]) { const L = m.rp * (s > 0 ? 1.45 : 1.05), wi = m.rp * .3; c.pano(F, (u, v) => { const y = -v * L, Y = max(y, -chao + .8); return [s * (r * .46 + v * 1.4) + u * 2 * wi * (.8 + v * .4) + sw * v, Y, r * .84 + 1.4 + v * 1.4 + max(0, Y - y) + (1 - abs(u) * 2) * .7]; }, 5, 8, { mat: T, g: 'toalha' + s, pinta: (u, v) => li(v) }); }
  if (e === 1) { const L = m.comp + m.rq * 2 + 5; c.pano(null, (u, v) => { const n = v * L, q = min(1, n / (m.comp + 2)), a = u * 2.9, R = m.rp + (m.rq - m.rp) * q + 1.5, cai = max(0, n - m.comp - 2), l = vai(c.peito, [sin(a) * R, cos(a) * R - (cai > 0 ? 0 : 0), 1.6 - min(n, m.comp + 2)]), t = vai({ R: c.raiz.R, p: [0, 0, 0] }, [0, 0, -cai * .8]); return [l[0] + t[0], max(.9 + abs(sin(u * 14)) * .5, l[1] - cai * 1.25), l[2] + t[2]]; }, 11, 12, { mat: T, g: 'capa', pinta: (u, v) => abs(u) > .44 ? W : li(v) }); }
}
function chapeu(c, m) { const [a, b, z] = m.cab, h = filho(c.cabeca, [0, b * .98, -z * .34], rot(-.34, 0, .05)), P = c.mat('#ecc06a'), Q = c.mat('#c8923e', 'normal', { teto: 2 }), F = c.mat('#ff7a5a'), pal = (u, v) => ((floor(u * 34 + 40) + floor(v * 12)) & 1) && v > .1 ? Q : undefined; c.torno(h, [[-.6, .1, .1, 2], [-.5, a * 1.2, a * 1.06, 2], [.7, a * 1.24, a * 1.1, 2], [.9, a * .5, a * .5, 2]], { mat: P, g: 'aba', lados: 22, pinta: (u, v) => (floor(u * 40 + 40) & 1) ? Q : undefined }); c.torno(h, [[.4, a * .62, a * .6, 2.2], [3.4, a * .6, a * .58, 2.2], [6.4, a * .52, a * .5, 2.2], [7.6, a * .24, a * .24, 2], [7.7, .1, .1, 2]], { mat: P, g: 'copa', lados: 18, pinta: (u, v) => v < .42 ? F : pal(u, v) }); }
// boia de pato na cintura
function boia(c, m) {
  const Y = c.mat('#ffd23a'), R = m.rq * 1.1, o = { R: c.R, p: meio(c.quadril.p, c.peito.p, .34) }, q = [], n = 20; for (let i = 0; i <= n; i++) { const a = i / n * TAU + PI / 2; q.push([cos(a) * R, sin(a) * R * .98, 0]); } c.tubo(o, q, q.map((_, i) => [i / n, 3.3]), { mat: Y, g: 'boia', lados: 10, li: .8, ref: [0, 0, 1], pinta: (u, v) => (v * 6 % 1) < .16 ? c.mat('#ffeaa0') : undefined });
  const l = sin(c.giro + 1e-6) < 0 ? 1 : -1, P = vai({ R: c.raiz.R, p: o.p }, [l * (R + 5.4), R * .16, R * .3]), H = { R: c.raiz.R, p: P }; c.tubo(H, [[0, -3, 0], [l * -1.6, 2.4, .6], [l * -1.2, 6.2, 1.6]], [[0, 3.6], [.6, 3], [1, 2.8]], { mat: Y, g: 'pato', lados: 10 }); c.bola(H, [l * .4, 8.4, 2.4], [4.8, 4.4, 4.8], { mat: Y, g: 'pato' }); c.bola(H, [l * .8, 7.2, 7.4], [2.8, 1.4, 2.6], { mat: c.mat('#ff7a3a'), g: 'patob' }); for (const s of [-1, 1]) c.decalque({ osso: H, pos: [l * .6 + s * 2.4, 9.6, 6.4], sprite: ['K', 'K'], mats: { K: c.mat('#2a1030', 'chapado') }, em: ['pato'], reto: 1, folga: 6 });
}
const calma = (p, o = 'aberto') => { p.olho = o; p.r = [0, 0, 0]; p.orb = 0; return p; };
const Domingo = pet({
  id: 'br-domingo', nome: 'Domingo', jeito: 'Nada é urgente.', tipo: 'quadrupede', medidas: MED, brilho: '#ffcb2e', amor: '#ff7a6a', desenha: domingo,
  anims: {
    parado: { n: 16, fps: 6, f: (k, m, q, p) => calma(p, q > 12 ? 'meio' : 'aberto') },
    // quatro passos e uma pausa para pensar
    anda: { n: 24, fps: 9, f: (k, m, q) => { const p = BASES.dePe(m), s = m.comp * .34, an = min(1, k / .64), v = suave(trecho(k, 0, .06)) * (1 - suave(trecho(k, .6, .68))), pe = (l, f) => { const a = (an * 2 + f) * TAU; return [l[0], max(0, -sin(a)) * s * .7 * v, l[2] + cos(a) * s * v]; }; p.FE = pe(p.FE, 0); p.TD = pe(p.TD, .12); p.FD = pe(p.FD, .5); p.TE = pe(p.TE, .62); p.pulo = abs(sin(an * 2 * TAU)) * .9 * v; p.rol = sin(an * 2 * TAU) * .05 * v; const pensa = pico(k, .66, 1); p.c = [-pensa * .16, pensa * .3, pensa * .1]; p.co[1] += pensa; p.olhar = [0, pensa > .4 ? 1 : 0]; return calma(p, k > .84 && k < .92 ? 'fecha' : 'aberto'); } },
    dorme: { n: 14, fps: 4, f: (k, m, q, p) => { p.oc = 1; p.c = [.04, 0, .06]; p.pass = 0; p.r = [0, 0, 0]; p.olho = 'fecha'; return p; } },
    // fecha os olhos e vai tombando de lado até o chão
    carinho: { n: 26, fps: 11, f: (k, m, q) => { const t = suave(trecho(k, .06, .5)) * (1 - suave(trecho(k, .88, 1))), p = BASES.senta(m), d = BASES.deita(m); calma(p, 'feliz'); p.q = p.q.map((v, i) => v + (d.q[i] - v) * t); p.inc = .5 * (1 - t); p.rol = -t * 1.12; p.co = [t * m.rq * .52, m.alto * (1 - t * .52), m.avanco + t * m.cab[2] * .55]; p.c = [0, 0, -t * .86]; p.boca = t > .3 ? 'ri' : 'quieta'; const g = pico((k * 5) % 1, 0, 1) * 1.6 * (t > .9 ? 1 : 0); p.FE = [m.rp * (.5 + t * .4), t * m.rp * .9 + g, p.FE[2] + t * 2]; p.TE = [m.rq * (.98 + t * .2), t * m.rq * .9 - g + 1.6 * t, p.TE[2]]; p.FD[1] = 0; p.oc = 0; return p; } },
    // só levanta uma sobrancelha. O resto quem faz é a plateia
    festa: { n: 20, fps: 10, f: (k, m) => { const p = calma(BASES.senta(m)), s = suave(trecho(k, .1, .24)) * (1 - suave(trecho(k, .84, .98))); p.sobr = s; p.c = [-.06 * s, .1 * s, .1 * s]; p.olho = s > .5 ? 'susto|meio' : 'aberto'; p.boca = s > .7 && k > .4 ? 'ri' : 'quieta'; p.pass = abs(sin(k * TAU * 2)) * 6 * (s > .3 ? 1 : 0); return p; } },
    nivel: { n: 26, fps: 12, f: (k, m) => { const p = calma(BASES.senta(m)); p.ave = suave(trecho(k, .04, .5)); p.co[1] -= pico(k, .48, .62) * 1.8; p.est = -pico(k, .48, .6) * .05; p.olhar = [k > .1 && k < .48 ? 1 : 0, k > .1 && k < .48 ? 1 : 0]; p.olho = k > .56 && k < .9 ? 'feliz' : 'aberto'; p.boca = k > .56 ? 'ri' : 'quieta'; p.luz = 1; return p; } },
  },
  // suspiro: baixa os óculos até o olho, espia por cima e devolve
  gesto: { cada: 15, n: 26, fps: 8, f: (k, m, q, p) => { calma(p, k > .36 && k < .68 ? 'meio' : 'aberto'); p.oc = suave(trecho(k, .1, .28)) * (1 - suave(trecho(k, .74, .92))) * .9; p.c = [pico(k, .3, .72) * .1, pico(k, .36, .7) * .34, 0]; return p; } },
  // plateia que aplaude a sobrancelha: três pares de mãozinhas e confete já do kit
  frente(T, x, y, { anim, t, g }) { if (anim !== 'festa') return; for (let i = 0; i < 4; i++) { const j = floor(t * 7 + i * .6) & 1, X = x + (i - 1.5) * 17, Y = y + 6 + (i % 3 ? 2 : 0); solta(T, j ? ['..xxoxx..', '..xxoxx..', '..xxoxx..', '..xxoxx..', '...xox...', '...xxx...', '...xxx...'] : ['xx.....xx', 'xxx...xxx', 'xxx...xxx', '.xxx.xxx.', '.xxx.xxx.', '..xx.xx..', '..xx.xx..'], X, Y - j * 2, ['#f2b58a', '#7a4630', '#c98556', '#a8643f'][i], '#4a1c30', '#4a1c30'); if (j) for (const s of [-1, 1]) solta(T, s < 0 ? ['x..', '.x.', '..x'] : ['..x', '.x.', 'x..'], X + s * 7, Y - 8, '#ffcb2e'); } },
  // voltou e já tinha chamado mais duas
  arte(T, x, y, t, op, r) { const a = r.quadro({ ...op, anim: 'dorme', t, estagio: 1, giro: -.5 }), b = r.quadro({ ...op, anim: 'parado', t: t + .7, estagio: 1, giro: .5 }), c = r.quadro({ ...op, anim: 'parado', t, estagio: op.estagio || 2, giro: .1 }); x = round(x); y = round(y); cola(T, c, x + c.x, y - 7 + c.y); cola(T, a, x - 31 + a.x, y + a.y); cola(T, b, x + 30 + b.x, y + b.y); solta(T, t % 2 < 1 ? 'zz' : 'z', x - 44, y - 32 - (t % 2) * 5, '#fff3d2', '#fff', '#5a3580'); },
});

// ---------- Upa de Folga: canga, viseira e areia no focinho
const folga = (c, m, e) => {
  const V = c.mat('#2f9fb8'), Y = c.mat('#ffcb2e'), F = c.mat(CR), s = [.8, .95, 1.15][e - 1]; // canga florida amarrada de lado
  c.lenco({ mat: V, tam: e === 1 ? 8.4 : e === 2 ? 9.6 : 12, cai: -.12, pinta: (u, v, i) => ((floor(u * 9 + 20) * 5 + floor(v * 7) * 3) % 7) === 0 ? F : undefined });
  const L = m.comp + m.rq * .75, k0 = sin((c.k || 0) * TAU) * .4; c.pano(null, (u, v) => { const a = u * 2.7, r = m.rp + (m.rq - m.rp) * v + 1.7 + v * 1.6, p = vai(c.peito, [sin(a) * r * (1 + v * .1), cos(a) * r + (abs(u) > .4 ? k0 * v : 0), m.rp * .35 - v * L]); return [p[0], max(.8, p[1]), p[2]]; }, 8, 12, { mat: V, g: 'canga', pinta: (u, v) => abs(u) > .465 || v > .94 ? Y : ((floor(u * 14 + 20) * 3 + floor(v * 8) * 5) % 9) === 0 ? F : undefined });
  const [a, b, z] = m.cab, h = filho(c.cabeca, [0, b * .66, 0], rot(-.1, 0, 0)); c.torno(h, [[-.4, a * .7, z * .7, 2], [-.3, a * .84, z * .86, 2], [2 * s, a * .76, z * .78, 2], [2.1 * s, a * .6, z * .6, 2]], { mat: V, g: 'viseira', lados: 24 });
  // aba virada para cima, como quem não está trabalhando
  c.pano(h, (u, v) => { const t = u * 2.1, q = sqrt(max(0, 1 - (u * 1.98) ** 2)); return [sin(t) * (a * .84 + v * 2), .4 + v * 7.4 * s * q, cos(t) * z * .86 + v * 3.6 * s * q + .8]; }, 6, 14, { mat: c.mat('#ffcb2e', 'chapado'), g: 'visaba', pinta: (u, v) => v > .76 ? c.mat('#ff9a3a', 'chapado') : v < .2 ? c.mat('#ffe48a', 'chapado') : undefined });
};
const areia = (c, m) => { const f = m.foc, A = c.mat('#f6dca0', 'chapado'), z = f[4] + f[2]; for (const [x, y, k] of [[-.62, .1, .7], [.5, -.2, .8], [.68, .34, .62], [-.3, -.62, .74]]) c.decalque({ osso: c.cabeca, pos: [f[0] * x, f[3] + f[1] * y, z * k + f[4] * .2], sprite: m.tam === 'g' ? ['AA', '.A'] : ['A'], mats: { A }, em: ['cab'], reto: 1, folga: 12 }); };
const BURACO = ['....kkkkkkkkk....', '..kkhhhhhhhhhkk..', '.khhhhhhhhhhhhhk.', '..kkhhhhhhhhhkk..'], CHIN = ['..KKKKK..', '.KYYTYYK.', 'KYYTYTYYK', '.KYTYTYK.', '..KKKKK..'];
export const upa = pet({
  id: 'br-upa', nome: 'Upa de Folga', jeito: 'Cava o buraco. Enterra o seu chinelo. Nega tudo.', tipo: 'quadrupede', medidas: MU, brilho: '#ffcb2e',
  desenha: (c, m, e, p) => { p.oD = max(.95, p.oD || 0); /* uma orelha sempre em pé */ desenhaUpa(c, m, e, p, { veste: folga }); areia(c, m); },
  // cava com as duas patas da frente, bumbum para cima
  gesto: { cada: 13, n: 24, fps: 11, f: (k, m, q) => { const p = BASES.dePe(m), a = suave(trecho(k, 0, .14)) * (1 - suave(trecho(k, .82, .96))), s = sin(k * TAU * 6); p.inc = -.34 * a; p.q[1] += a * m.pt * .2; p.co[1] -= a * m.alto * .5; p.co[2] += a * 2; p.c = [.3 * a, 0, s * .05 * a]; p.FE[2] += 2 + s * 3 * a; p.FE[1] = max(0, s) * 3 * a; p.FD[2] += 2 - s * 3 * a; p.FD[1] = max(0, -s) * 3 * a; p.r = [sin(k * TAU * 5) * .6, 1.1, .5]; p.olho = k > .9 ? 'feliz' : 'aberto'; p.boca = 'lingua'; p.cava = a; return p; } },
  atras(T, x, y, { anim, t, g }) { const d = t % 13; if (anim !== 'parado' || t < 13 || d > 3.4) return; const k = min(1, d / 1.6), X = round(x + g.w * .36), w = floor(17 * k); T.mapa?.(X - (w >> 1), y - 1, BURACO.map(l => l.slice((17 - w) >> 1, ((17 - w) >> 1) + w)), { k: '#b98a5a', h: '#5a3040' }); if (d < 2) for (let i = 0; i < 7; i++) { const v = (t * 2.2 + i / 7) % 1; solta(T, 'ponto', X - 6 - v * 26 - i, y - 3 - sin(v * PI) * (12 + i * 2), i & 1 ? '#ebc48a' : '#ffe4b4'); } if (d > .3 && d < 2.2) T.mapa?.(X - 4, y - 7 + floor(max(0, d - 1.2) * 7), CHIN.slice(0, max(1, 5 - floor(max(0, d - 1.2) * 5))), { K: '#4a1c30', Y: '#ffcb2e', T: '#0e80a8' }); },
  arte(T, x, y, t, op, r) { const g = r.quadro({ ...op, anim: 'parado', t, giro: .5 }); x = round(x); y = round(y); for (let i = 0; i < 4; i++) { const X = x + [-34, 26, 40, -48][i], Y = y + [3, 5, -2, -3][i]; T.mapa?.(X - 8, Y - 1, BURACO, { k: '#b98a5a', h: '#5a3040' }); if (i & 1) T.mapa?.(X - 4, Y - 5, CHIN.slice(0, 4), { K: '#4a1c30', Y: '#ffcb2e', T: '#0e80a8' }); } cola(T, g, x + g.x, y + g.y); },
});
export const pets = { 'br-domingo': Domingo, 'br-upa': upa };
export default Domingo;
