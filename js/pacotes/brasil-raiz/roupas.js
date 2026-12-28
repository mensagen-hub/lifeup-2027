// Brasil Raiz: roupas e objetos. Quintal, feira e camelô. Moldes em docs/BONECO.md.
import * as m from '../../boneco/moldes.js';
import { filho, rot, vai, norma, soma, menos, lerp, base } from '../../boneco/motor.js';
import { TIPOS } from '../../boneco/materiais.js';
import { rampa } from '../../boneco/cor.js';
import { cadeiraFechada, cadeiraAberta, copo, bolaRemendada, SENTADAS } from './coisas.js';
// malha de time: brilho macio em listras largas, sem estourar
TIPOS.malha ||= c => ({ r: rampa(c, { contraste: .95 }), lim: [-.62, -.1, .72, .95], fx: (nx, ny, nz, u, v, f) => f === 3 && Math.sin(nx * 4 + v * 5) > .82 ? 4 : f });
const { sin, cos, abs, min, max, PI, floor, sqrt } = Math;
export const C = { mar: '#0e80a8', sol: '#ffcb2e', creme: '#fff3d2', coral: '#ff9a78', caixa: '#3f8fd8', brasa: '#ff5b52', cana: '#c9d66b', areia: '#ebc48a', tinta: '#3c1b4e' };
const VIES = '#ff6f52'; // coral mais fundo: não some na pele
const vaivem = (c, f = 0) => sin((c.quadro / 8 + f) * 2 * PI);

// ---------- camisa do Quintal F.C.
const N27 = ['.kkkkkk.kkkkkkk', 'kcccccckcccccck', 'kcckkcckkkkkcck', '.kk.kcck..kcck.', '...kcck...kcck.', '..kcck...kcck..', '.kcck....kcck..', 'kccckkk.kcck...', 'kccccck.kcck...', 'kkkkkkk.kkkk...'];
const TITULAR = ['ccc.c.ccc.c.c.c..ccc.cc.', '.c..c..c..c.c.c..c.c.c.c', '.c..c..c..c.c.c..ccc.cc.', '.c..c..c..ccc.cc.c.c.c.c'];
const PREGADOR = ['kk.....kk', 'kakk.kkbk', '.kaakbbk.', '..kakbk..', '.kmmmmmk.', '.kmwkwmk.', '.kmmmmmk.', '..kakbk..', '..kakbk..', '..kakbk..', '..kakbk..', '..kkkkk..'];
const camisa = c => {
  const e = c.med, mar = c.mat(C.mar, 'malha'), sol = c.mat(C.sol, 'malha'), cr = c.mat(C.creme), co = c.mat(VIES), t = c.tronco;
  m.blusa({ cor: C.mar, tipo: 'malha', folga: 2.4, caimento: .9, compr: -4, manga: .6, boca: 1.2, gola: 'polo', golaCor: C.creme, debrum: VIES,
    pinta: (u, v, k, i, P, y) => { const [x] = P.local(i, t), q = x * .9 + y - 10, f = abs(u) > .25 ? -x * .9 + y - 10 : q; return abs(f) < 1.7 ? co : abs(f) < 2.9 ? cr : f > 0 ? sol : mar; },
    pintaManga: (u, v, k) => v < .13 ? undefined : k === 'D' ? sol : mar })(c);
  // barra solta de um lado só
  const h = c.em(-4), L = h[0] + 4.4, Z = h[1] + 4;
  c.pano(t, (u, v) => { const a = .15 + (u + .5) * 1.9; return [sin(a) * (L + v * 1.6) + c.bal[0] * v * .5, -3 - v * (6.6 - abs(u) * 3), cos(a) * (Z + v * 1.4) + h[2] + c.bal[2] * v * .5]; }, 5, 12, { mat: mar, g: 'fralda', pinta: (u, v) => v > .8 ? co : undefined });
  m.estampa(c, PREGADOR, { k: '#5a2a2a', a: '#ffe8b0', b: '#e8ae62', m: '#c9d3ea', w: '#ffffff' }, { x: -e.pe * .52, y: 10.6 });
  m.estampa(c, N27, { k: C.tinta, c: C.creme }, { costas: 1, y: 8.4 });
  m.estampa(c, TITULAR, { c: C.tinta }, { costas: 1, y: 17.8 });
};

// ---------- regata de domingo
const MOLHO = ['.mm.mmm.', 'mnmmmmmm', 'mmmmmmm.', '.mmmmmm.', '..mmmm.m', '...mm...', '....m...'];
const regata = c => {
  const vi = c.mat(VIES), so = c.mat(C.creme, 'normal', { teto: 2 }), t = c.tronco, e = c.med;
  m.blusa({ cor: C.creme, manga: 0, gola: 'regata', golaCor: VIES, folga: 1, caimento: .5, rodada: 1, compr: -7, lisa: 1,
    pinta: (u, v, k, i, P, y) => { if (v < .06) return vi; if (y > 12) { const [x] = P.local(i, t); if (abs(x) > lerp(e.pe + 1, e.pes + 4.6, min(1, (y - 13) / 7)) - 2.4) return vi; } return abs(((u * 30 + 60) % 1) - .5) < .17 ? so : undefined; } })(c);
  m.estampa(c, MOLHO, { m: '#d9502f', n: '#ff8f5a' }, { x: e.pe * .32, y: 9.6 });
};

// ---------- bermuda de cordão
const FOLHA = [[-.3, .9, .5], [.06, .76, 2.2], [-.14, .62, -.5], [.3, .68, 1.2], [.42, .86, -.9], [-.42, .74, 2.6], [.16, .93, -.3], [.24, .52, .3], [-.36, .5, .9], [0, .5, -1.1]];
const bermuda = c => {
  const am = c.mat(C.sol), cr = c.mat(C.creme), q = c.quadril, w = c.em(4), fo = (u, v, d) => { for (const [a, b, g] of FOLHA) { let x = u - a - d; x -= Math.round(x); x *= 30; const y = (v - b) * 38, X = x * cos(g) + y * sin(g), Y = -x * sin(g) + y * cos(g); if (abs(Y) < 1.9 * (1 - (X / 5) ** 2) && abs(X) < 5) return abs(Y) < .45 && X < 3 ? undefined : am; } };
  m.calca({ cor: C.caixa, larga: 2.6, compr: .56, bolso: 1, elastico: 1, barra: C.creme, pinta: (u, v, k) => fo(u, v, k === 'E' ? .1 : .37) })(c);
  const z = w[1] + w[2] + 2, b = c.bal, s = vaivem(c) * .9;
  for (const [x, L] of [[-1, 9], [1, 16]]) { const p = [[x * .6, 3.2, z], [x * 2 + b[0] * .4 + s * .4, 3.2 - L * .5, z + 2 + c.med.pr * .1], [x * 2.2 + b[0] * 1.1 + s * x, 3 - L, z + 1.8 + b[2] * .8]]; c.tubo(q, p, [[0, .9], [.9, .9], [1, .9]], { mat: cr, g: 'cordao', lados: 6 }); c.bola(q, p[2], [1.3, 1.6, 1.3], { mat: c.mat(C.coral), g: 'cordao', forte: .8 }); }
  for (const x of [-1, 1]) c.mecha(q, [[0, 3.4, z], [x * 3.6, 5.2, z + 1], [x * 4.6, 2.2, z + .8]], 1.2, .7, { mat: cr, g: 'cordao', gota: [[0, .8], [.5, 1], [1, .7]] });
};

// ---------- chinelo de prego
const chinelo = c => {
  const so = c.mat(C.sol), cl = c.mat(C.creme), ti = c.mat(C.mar), me = c.mat('#dfe6f6', 'metal');
  for (const [k, s] of [['E', -1], ['D', 1]]) {
    const b = c.lado[k].pe, pr = c.tem(10) && k === 'D', pe = pr ? c.mat('#4a4f6b') : c.mPele, g = 'pe' + k;
    c.torno(b, [[0, .1, .1, 2.7, 0, 2], [0, 7, 13.8, 2.5, 0, 2], [.5, 7.6, 14.6, 2.5, 0, 2.2], [3.8, 7.6, 14.6, 2.5, 0, 2.2], [4.2, 7, 14, 2.5, 0, 2.2], [4.3, .1, .1, 2, 0, 2]], { mat: so, g: 'tenis' + k, lados: 24, pinta: (u, v) => v > .3 && v < .62 ? cl : undefined });
    c.torno(b, [[4, 4.8, 10.4, 2.6, 0, 1.6], [5, 5.6, 11, 2.5, 0, 1.8], [6.8, 5.2, 9.6, 2.3, 0, 1.2], [9.2, 4.2, 5.8, 2.2, 0, -2], [11.4, 3.5, 3.9, 2.1, 0, -4], [14, 3.4, 3.6, 2, 0, -4.4]], { mat: pe, g, lados: 18 });
    if (!pr) { c.bola(b, [-s * 3.2, 5.9, 11.6], [2.3, 1.7, 2.6], { mat: pe, g, forte: 9 }); for (let i = 0; i < 3; i++) c.decalque({ osso: b, pos: [-s * (1 - i * 2.2), 5.6, 12.4 - i * .7], sprite: ['A', 'A', 'A'], mats: { A: c.mat(c.corPele, 'pele', { teto: 1 }) }, em: [g], reto: 1, folga: 7 }); }
    for (const q of [-1, 1]) c.tubo(b, [[-s * 1, 6.8, 9.6], [q * 3, 9.4, 4.6], [q * 5.4, 8, -.4], [q * 6.4, 4.2, -4]], [[0, 1.1], [.35, 1.3], [.8, 1.4], [1, 1.1]], { mat: ti, g, forte: 9, lados: 8 });
    c.bola(b, [-s * 1, 7.2, 10], [1.4, 1.5, 1.4], { mat: ti, g, forte: 9 });
    // o prego que segura a tira atravessa a sola e aparece do lado de fora
    if (k === 'E') { c.tubo(b, [[0, 2.2, 10], [-8.4, 2.2, 8.4]], [[0, .9], [1, .9]], { mat: me, g: 'prego', lados: 6, ref: [0, 1, 0] }); c.bola(b, [-8.7, 2.2, 8.4], [.8, 1.7, 1.6], { mat: me, g: 'prego' }); }
  }
};
// "plec": três risquinhos no calcanhar a cada passo
const plec = (im, x, y, t, b, op) => { if (op.anim !== 'anda' && op.anim !== 'entrada' || !im.px) return; const q = op.quadro % 4; if (q > 1) return; const d = cos(op.giro || 0) > .3 ? 0 : (sin(op.giro || 0) > 0 ? -1 : 1), X = x + d * 13 + (op.quadro % 8 < 4 ? -9 : 9) * (d ? .3 : 1), c = '#fff3d2'; for (const [a, e] of [[-6, -3], [0, 1], [6, -3]]) { im.px(X + a, y + e, c); im.px(X + a + Math.sign(a) * (1 + q), y + e + (a ? -1 : 1 + q), c); } };

// ---------- boné de feira
const CANA = ['.vv...v...vv...', 'vVVv.vVv.vVVv..', '...VvVVVvV.....', '....vVVVv......', '.....kkkk......', '.kk..kygk..kk..', 'kmmk.kygk.kmmk.', 'kpmk.knnk.kmpk.', '.kpmkkygkkmpk..', '..kpmkewkmpk...', '...kkkyekkk....', '.....knnk......', '.....kygk......', '.....kygk......', '.....knnk......', '......kk.......'];
const bone = c => {
  const pelo = c.corPelo, h = filho(c.cabeca, [0, 0, 0], rot(-.08, 0, 0)), co = c.mat(C.coral), es = c.mat(C.coral, 'normal', { teto: 2 }), fr = c.mat(C.creme), pe = c.mat(pelo, 'cabelo', { teto: 3 }), e = 2.4;
  const A = [[5, .98], [5.4, 1], [9, 1.02], [13, 1.02], [18, .99], [22, .9], [25, .7], [27, .38], [27.8, .1]].map(([y, k]) => { const r = c.raioCab(min(9, max(y, 5))); return [y, (r[0] + e) * k, (r[1] + e) * k, 2.3, 0, y > 9 ? -.4 + (y - 9) * .06 : -.4]; }); A.unshift([4.9, .1, .1, 2]);
  c.torno(h, A, { mat: co, g: 'chapeu', lados: 30, pinta: (u, v) => { const q = abs(u); if (v < .14 && q > .2) return q > .44 ? es : undefined; if (q < .205) return q > .193 ? es : v > .9 ? co : fr; if (q > .45 && v < .3) return pe; return (floor(u * 56 + 56) + floor(v * 17)) & 1 ? pe : undefined; } });
  const r = c.raioCab(6), aba = d => (u, v) => { const a = u * 1.9, k = abs(u * 2); return [sin(a) * (r[0] + 2.2 - v * v * 1.2), 8 - d - k ** 2.4 * (2.4 + v * 2.2) - v * 1.8, cos(a) * (r[1] + 1.4) + v * 12.8 * sqrt(max(0, 1 - (u * 1.98) ** 2))]; };
  c.pano(h, aba(0), 6, 16, { mat: co, g: 'aba', pinta: (u, v) => v > .8 && v < .9 ? es : undefined }); c.pano(h, aba(1.3), 6, 16, { mat: c.mat(C.mar, 'normal', { teto: 3 }), g: 'aba' });
  c.bola(h, [0, 27.8, 0], [1.8, 1.1, 1.8], { mat: co, g: 'chapeu', forte: 1 });
  m.emblema(c, h, CANA, { k: C.tinta, y: '#e6e86a', g: '#a8c23e', n: '#6f8f2a', e: C.tinta, w: '#fff8ee', v: '#2fa866', V: '#1d7a58', p: '#c8622e', m: '#ff9a5a' }, [.5, 16.2, 19]);
};

// ---------- óculos de camelô
const JURO = ['.................', '.t.tt.t.tt.t.tt..', '.................', '...x.x.x.xx..xx..', '...x.x.x.x.x.x.x.', '...x.x.x.xx..x.x.', '.x.x.x.x.x.x.x.x.', '..x...x..x.x..x..'];
const oculos = c => {
  const h = c.cabeca, y = -1.6, r = c.raioCab(-1), am = c.mat(C.sol), ce = ['#7a3f8f', '#b04f8c', '#e8687c', '#ff9a78', '#ffc46a'].map(k => c.mat(k, 'chapado')), so = c.mat('#fff2b0', 'chapado'), br = c.mat('#ffffff', 'chapado'), ma = c.mat('#5a3580', 'chapado'), p = [];
  for (let i = 0; i <= 12; i++) { const a = (i / 12 - .5) * 3.3; p.push([sin(a) * (r[0] + 1.5), y + abs(a) * .9, cos(a) * (r[1] + 2)]); }
  c.tubo(h, p, [...Array(19)].map((_, i) => { const v = i / 18, k = abs(v - .5) * 2; return [v, k < .1 ? 3.6 : k < .74 ? 5.6 - max(0, k - .4) * 5 : lerp(3.6, 1.5, (k - .74) * 3.8), 1.6]; }), { mat: am, g: 'oculos', lados: 14, n: 3, ref: [0, 1, 0], pinta: (u, v) => {
    const k = (v - .5) * 2, a = abs(k), fr = abs(u); if (a > .66 || a < .035) return; const b = u < 0 ? -u : u, al = u > 0 ? 1 - abs(u - .25) * 4 : 0; const f = fr; // u .25 = frente do tubo
    return undefined; } });
  // lente: uma folha curva por olho, com o pôr do sol pintado
  for (const s of [-1, 1]) c.pano(h, (u, v) => { const a = s * (.5 + u * .88), H = (v - .5) * 2; return [sin(a) * (r[0] + 3.2), y + abs(a) * .9 + H * (3.9 - max(0, abs(a) - .5) * 3.2), cos(a) * (r[1] + 3.8)]; }, 7, 10, { mat: ce[3], g: 'lente', semLinha: 1, pinta: (u, v) => { const X = u * s; if (v < .26) return abs(X + .05) < .16 && v < .2 ? ce[4] : ma; if ((X + .05) ** 2 * 9 + (v - .3) ** 2 * 2.4 < .17) return so; if (X > .16 && X < .3 && v > .6 && v < .92 || X > .36 && X < .42 && v > .5 && v < .8) return br; return ce[min(4, floor((1 - v) * 5.6))]; } });
  if (c.ex === 'riso' || c.ex === 'feliz' || c.ex === 'dorme') for (const s of [-1, 1]) c.decalque({ osso: h, pos: [s * 7.8, y, 20], n: norma([s * .4, 0, .92]), sprite: c.ex === 'dorme' ? ['w.....w', '.wwwww.'] : ['..www..', '.w...w.', 'w.....w'], mats: { w: br }, em: ['lente'], reto: 1, folga: 12 });
  // etiqueta de camelô, presa por barbante
  const g = vaivem(c), e = filho(h, [r[0] + 3 + c.bal[0] * .3, y - 1, 7], rot(0, .35 + g * .5, (c.bal[0] || 0) * -.05 + g * .05)); c.tubo(e, [[0, 1, 0], [.6, -4, .4]], [[0, .5], [1, .5]], { mat: c.mat('#fff3d2'), g: 'barbante', lados: 5 });
  c.placa(e, [[-2, -3], [2, -3], [9.6, -5], [9.6, -15], [-9.6, -15], [-9.6, -5]], .9, { mat: c.mat('#fff8e4'), g: 'etiqueta', chanfro: .1 }); c.decalque({ osso: e, pos: [0, -10.2, .6], sprite: JURO, mats: { x: c.mat('#d8323a', 'chapado'), t: c.mat('#7a5a9a', 'chapado') }, em: ['etiqueta'], reto: 1, folga: 9 });
};

// ---------- cordão de semente
const colar = c => {
  const n = 14, e = c.med, z = c.em(20)[1], R = e.pes + 3.4, sm = c.mat('#8f4a4a'), am = c.mat(C.sol), vd = c.mat(C.mar, 'cetim'), via = a => { const k = (cos(a) + 1) / 2; return [sin(a) * R, 25.2 - k * k * 5.6, cos(a) * R - .6 + k * k * (z - R + 3.6)]; };
  for (let i = 0; i < n; i++) { const a = i / n * 2 * PI + .18; c.bola(c.tronco, via(a), [2.3, 2.1, 2.1], { mat: i % 4 ? sm : am, g: i % 2 ? 'conta1' : 'conta2' }); }
  c.bola(c.tronco, soma(via(vaivem(c) * .42), [0, -.6, 1]), [2.8, 2.6, 2.4], { mat: vd, g: 'conta3' });
};

// ---------- caldo de cana: o copo esvazia um dedo por vez, sem repintar tudo o tempo todo
const caldo = { slot: 'mao', pega: 1, monta: m.objeto((c, o) => copo(c, filho(o, [0, 1, 2]), 1 - (c.gole || 0) * .17)), atras(im, x, y, t, b) { const g = floor(t / 7) % 5; if (b.gole !== g) { b.gole = g; b.guarda.clear(); } }, mini: { x: 17, y: 55, esc: 1.3, giro: .2 } };

// ---------- cadeira nas costas; senta, abre
const cadeira = c => SENTADAS[c.anim] ? cadeiraAberta(c, SENTADAS[c.anim](c)) : cadeiraFechada(c, { R: base(gdir(c, [.72, 1, -.04]), c.ref()), p: vai(c.tronco, [2, 9, -c.em(12)[1] - 4.4 - (c.folgaRoupa || 0)]) });
const gdir = (c, v) => { const R = c.tronco.R; return [R[0] * v[0] + R[1] * v[1] + R[2] * v[2], R[3] * v[0] + R[4] * v[1] + R[5] * v[2], R[6] * v[0] + R[7] * v[1] + R[8] * v[2]]; };
const alcaCadeira = c => { const e = c.med, a = c.mat(C.creme), t = c.tronco; c.tubo(t, [[e.om * .2, 23, -e.zp - 3], [e.om * .5, 25.2, 0], [e.om * .3, 19, e.zp + 2.4], [-e.pe * .3, 9, e.zp + 3 + e.bar], [-e.pe - 1.6, 0, 2], [-e.qu * .7, -2, -e.zq - 3]], [0, .15, .3, .45, .6, .75, .9, 1].map(v => [v, 1.9, .9]), { mat: a, g: 'alca', lados: 6, pinta: (u, v) => (v * 26 % 1) < .34 ? c.mat(C.coral) : undefined }); };

// ---------- bola: na cintura, ou girando no dedo quando a mão sobe
const bola = c => { const l = c.lado.D, t = c.tronco, alto = l.pulso[1] > l.omb[1] - 3, r = 8.4; const p = alto ? soma(vai(l.mao, [0, 5, 0]), [0, r + 6, 0]) : soma(vai(l.mao, [0, 5, 2.4 * l.palma]), [t.R[2] * 5 - t.R[0] * 1, r * .55, t.R[8] * 5 - t.R[6] * 1]); bolaRemendada(c, { R: m.rotm(c.raiz.R, rot(alto ? .3 : -.2, alto ? c.quadro / 8 * 2 * PI : .5, .2)), p }, r); };

export default {
  'br-camisa': { slot: 'torso', monta: camisa },
  'br-regata': { slot: 'torso', monta: regata },
  'br-bermuda': { slot: 'pernas', monta: bermuda },
  'br-chinelo': { slot: 'pes', monta: chinelo, frente: plec, mini: { y: 10, esc: 1.5, giro: .75 } },
  'br-bone': { slot: 'cabeca', chapeu: 6, monta: bone, mini: { y: 109, esc: 1 } },
  'br-oculos': { slot: 'olhos', monta: oculos, mini: { y: 95, x: 3, esc: 1.15 } },
  'br-colar': { slot: 'pescoco', monta: colar },
  'br-caldo': caldo,
  'br-cadeira': { slot: 'costas', monta: c => { if (c.anim === 'br-pose' || c.anim === 'br-cai') return; cadeira(c); if (!SENTADAS[c.anim]) alcaCadeira(c); }, mini: { x: 0, y: 66, esc: .62, giro: PI - .4 } },
  'br-bola': { slot: 'mao', pega: 1, monta: bola, mini: { x: 17, y: 56, esc: 1.1, giro: .2 } },
};
