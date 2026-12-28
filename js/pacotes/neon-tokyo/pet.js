// Fita, a gata robô: casco branco, cara de tela, uma orelha colada com fita isolante e muita opinião.
import { pet, solta, soma, gira } from '../../boneco/pets/_kit.js';
import { TIPOS } from '../../boneco/materiais.js';
import { vinil } from './roupas.js';
const { sin, cos, PI, abs, min, max, floor, round } = Math, TAU = PI * 2, pico = (k, a, b) => k < a || k > b ? 0 : sin((k - a) / (b - a) * PI);
const OLHOS = { // pupila em pé, pálpebra reta: ela não está impressionada
  aberto: { p: ['CCCC', 'CWKC', 'CCKC', '.CC.'], m: ['CCCCC', 'CWKCC', 'CCKCC', 'CCKCC', '.CCC.'], g: ['CCCCCC', 'CWWKCC', 'CWCKCC', 'CCCKCC', 'CCCKCC', '.CCCC.'] },
  meio: { p: ['....', 'CCCC', 'CCKC', '.CC.'], m: ['.....', '.....', 'CCCCC', 'CCKCC', '.CCC.'], g: ['......', '......', 'CCCCCC', 'CCCKCC', 'CCCKCC', '.CCCC.'] },
  feliz: { p: ['....', '.CC.', 'C..C'], m: ['.....', '.CCC.', 'CC.CC', 'C...C'], g: ['......', '..CC..', '.CCCC.', 'CC..CC', 'C....C'] }, fecha: { p: ['....', '....', 'CCCC'], m: ['.....', '.....', 'CCCCC'], g: ['......', '......', '......', 'CCCCCC'] },
};
const BOCAS = { quieta: { p: ['C.C.C', '.C.C.'], m: ['C..C..C', '.CC.CC.'], g: ['C...C...C', '.CCC.CCC.'] }, ri: { p: ['C.C.C', '.CCC.', '..C..'], m: ['C..C..C', '.CCCCC.', '..CCC..'], g: ['C...C...C', '.CCCCCCC.', '..CCCCC..', '...CCC...'] } };
const TELAS = { coracao: ['.RR.RR.', 'RRRRRRR', 'RRRRRRR', '.RRRRR.', '..RRR..', '...R...'], lua: ['..YYY..', '.YYY...', 'YYY....', 'YYY....', '.YYY..Y', '..YYYY.'], pilha: ['CCCCCCCC.', 'C......C.', 'CRR....CC', 'CRR....CC', 'C......C.', 'CCCCCCCC.'], versao: ['.C.CCC...CCC', 'CC...C...C.C', '.C.CCC...C.C', '.C.C.....C.C', 'CCCCCC.C.CCC'], carga1: ['CCCCCCCCCCC', 'CRR.......C', 'CCCCCCCCCCC'], carga2: ['CCCCCCCCCCC', 'CRRRRR....C', 'CCCCCCCCCCC'], carga3: ['CCCCCCCCCCC', 'CRRRRRRRRRC', 'CCCCCCCCCCC'], estrela: ['...Y...', '...Y...', 'YYYYYYY', '.YYYYY.', '.YY.YY.', 'YY...YY'] };
// fita isolante não perde o amarelo nem em luz rosa
TIPOS['nt-fita'] = () => ({ r: [[90, 48, 30], [196, 130, 30], [255, 196, 48], [255, 226, 84], [255, 240, 140], [255, 250, 210]] });
const fita = pet({
  id: 'nt-fita', nome: 'Fita', jeito: 'Esnobe com bateria fraca. Faz ronco de modem quando gosta.', tipo: 'flutuante', brilho: '#5ce1e6', amor: '#ff4fa8',
  medidas: [
    { cab: [11, 8.2, 8.4], comp: 0, rq: 8, rp: 8, pf: 4, pt: 2, rm: 1, pata: 1.6, tam: 'm', voo: 5 },
    { cab: [11.6, 8.6, 8.6], comp: 0, rq: 5.6, rp: 5.6, pf: 4, pt: 2, rm: 1, pata: 2.6, tam: 'm', voo: 6 },
    { cab: [14.2, 10.4, 10.2], comp: 0, rq: 7.2, rp: 7.2, pf: 4, pt: 2, rm: 1, pata: 3.3, tam: 'g', voo: 9 }],
  desenha(c, m, e, p) {
    const [a, b, d] = m.cab, W = c.mat('#f4eeff'), S = c.mat('#f4eeff', 'normal', { teto: 2 }), roxo = c.mat('#6a5cc0'), N = c.mat('#ff4fa8', 'neon'), Y = c.mat('#ffd84a', 'nt-fita'), Y2 = c.mat('#e8a020', 'chapado'), te = c.mat('#2a1b66', 'nt-acrilico'), brilha = c.mat('#5a48b8', 'chapado'), C = c.mat('#5ce1e6', 'chapado'), f = (c.k || 0) * TAU, V = e === 3 ? vinil(c) : null, h = c.cabeca, Q = c.quadril, dorme = c.anim === 'dorme';
    if (e > 1) { h.p = soma(Q.p, gira(c.R, [0, m.rq * .72 + b * .82, 1.2])); // corpo de feijão com uma luz no peito
      c.torno(Q, [[-m.rq, .1, .1, 2.4], [-m.rq * .92, m.rq * .5, m.rq * .48, 2.4], [-m.rq * .4, m.rq * .98, m.rq * .92, 2.4], [m.rq * .2, m.rq * .92, m.rq * .86, 2.4], [m.rq * .8, m.rq * .62, m.rq * .6, 2.2], [m.rq, .1, .1, 2]], { mat: W, g: 'corpo', lados: 20, pinta: (u, v, i, P) => v > .8 ? roxo : V ? V(u, v * .5, i, P) : v < .24 ? S : undefined });
      c.decalque({ osso: Q, pos: [0, m.rq * .06, m.rq * .9], sprite: e === 3 ? ['.KKKKK.', 'KKCKCKK', 'KCCCCCK', 'KKCCCKK', '.KKCKK.', '..KKK..'] : ['.KKK.', 'KKCKK', 'KCCCK', 'KKCKK', '.KKK.'], mats: { K: c.mat('#2a1b66'), C: N }, em: ['corpo'], reto: 1, folga: 8 });
      for (const s of [-1, 1]) { const al = c.anim === 'festa' ? m.rq * 1.5 + sin(f * 2 + s) * 2 : c.anim === 'carinho' ? m.rq * .4 : dorme ? -m.rq * .5 : sin(f + s * .9) * 1.3 - 1, o = { R: c.R, p: soma(Q.p, gira(c.R, [s * (m.rq + m.pata * 1.05), al, m.rq * (dorme ? .9 : .5)])) }; c.bola(o, [0, 0, 0], [m.pata, m.pata * .92, m.pata * 1.1], { mat: W, g: 'pata' + s, pinta: V ? (u, v, i, P) => V(u, v * .4 + .3 * s, i, P) : undefined }); c.decalque({ osso: o, pos: [0, m.pata * .1, m.pata], sprite: e === 3 ? ['A.A', 'AAA'] : ['AA'], mats: { A: N }, em: ['pata' + s], reto: 1, folga: 4 }); }
    }
    // cabeça de monitor
    const L = [[-b, .1, .1, 3], [-b * .97, a * .66, d * .6, 3], [-b * .72, a * .93, d * .9, 3.2], [-b * .1, a * 1.02, d, 3.2], [b * .5, a * .96, d * .92, 3.1], [b * .88, a * .72, d * .66, 2.8], [b, .1, .1, 2.4]], sx = a * .8, sy = b * .68, oy = -b * .06;
    c.torno(h, L, { mat: W, g: 'cab', lados: 28, forte: 6, pinta: (u, v, i, P) => { const l = P.local(i, h); if (l[2] > 0) { const q = abs(l[0] / sx) ** 3.4 + abs((l[1] - oy) / sy) ** 3.4; if (q < 1) return (l[0] + l[1] * .8 > a * .52 && l[0] + l[1] * .8 < a * .72) ? brilha : te; if (q < 1.42) return S; } if (l[0] > a * .3 && l[1] > b * .5 && abs(l[0] - l[1] * .7 - a * .1) < 2) return Y; return V ? V(u * .8, v * .5 + .2, i, P) : v < .16 ? S : undefined; } });
    for (const s of [-1, 1]) c.bola(h, [s * a * 1.02, -b * .1, -d * .05], [1.3, 2.4, 2.4], { mat: roxo, g: 'fone' + s });
    // orelhas: a da direita vive caindo
    const oE = p.oE ?? 1, oD = p.oD ?? .82, ore = (s, k) => { const t = b * (e === 1 ? .98 : 1.02), x = s * a * .6, y = b * .74, up = [[x, y, 0], [x + s * t * .1, y + t * .42, .4], [x + s * t * .16, y + t * .8, .2], [x + s * t * .24, y + t * 1.12, 0]], cai = [[x, y, 0], [x + s * t * .5, y + t * .2, 1], [x + s * t * .95, y - t * .1, 1.4], [x + s * t * 1.2, y - t * .52, 1.6]]; c.mecha(h, up.map((q, i) => q.map((v, j) => v * k + cai[i][j] * (1 - k))), t * .56, .42, { mat: W, g: 'orelha' + s, forte: 3, lados: 10, ref: [1, 0, 0], gota: [[0, .9], [.08, 1], [.35, .84], [.7, .44], [.93, .16], [1, .04]], pinta: (u, v, i, P) => s > 0 && v > .2 && v < .5 ? (v > .42 ? Y2 : Y) : abs(u) < .115 - v * .06 && v > .16 && v < .7 ? N : V ? V(u + s * .2, v * .3, i, P) : undefined }); }; ore(-1, oE); ore(1, oD);
    // cara: ou olhos, ou desenho
    if (p.tela) { const s = TELAS[p.tela]; c.decalque({ osso: h, pos: [0, oy, d], sprite: s, mats: { C, R: c.mat('#ff4fa8', 'chapado'), Y: c.mat('#ffe07a', 'chapado') }, em: ['cab'], reto: 1, folga: 12, min: .2 }); }
    else c.rosto({ nariz: 0, afasta: .47, y: .06, olhos: OLHOS, bocas: BOCAS, traco: '#5ce1e6', mats: { C, W: c.mat('#ffffff', 'chapado'), K: c.mat('#2a1b66', 'chapado') }, bochecha: 0 });
    // rabo de cabo com tomada
    c.rabo({ mat: c.mat(e === 3 ? '#ff6fae' : '#5a4bb4'), compr: e === 1 ? 13 : m.rq * 2.7, r: e === 3 ? 1.5 : 1.25, forma: 'fio' }); const t = { R: c.raiz.R, p: c.pontaRabo }; c.bola(t, [0, .8, 0], [2.3 + e * .15, 2.2, 2], { mat: W, g: 'tomada' }); for (const s of [-1, 1]) c.tubo(t, [[s, 2.4, 0], [s, 5, 0]], [[0, .7], [1, .7]], { mat: Y, g: 'pino' + s, lados: 5 });
    if (e === 3) { const y0 = -m.rq - 2.6, R = m.rq * 1.25; c.torno(Q, [[y0 - .9, R - 1, R - 1, 2], [y0 - .7, R + .6, R + .6, 2], [y0 + .5, R + .6, R + .6, 2], [y0 + .7, R - 1, R - 1, 2]], { mat: C, g: 'anel', lados: 26, pinta: u => abs(((u * 6 + (c.k || 0) * 3) % 1 + 1) % 1 - .5) < .16 ? c.mat('#ffffff', 'chapado') : undefined }); }
    else { const y0 = (e === 1 ? -b : -m.rq) - .4; c.torno(Q, [[y0 - 1, .1, .1], [y0 - .9, 2.6, 2.4], [y0 + .5, 3.4, 3.2], [y0 + .6, .1, .1]], { mat: dorme ? roxo : C, g: 'jato', lados: 12 }); }
  },
  anims: {
    parado: { f: (k, m, q, p) => { p.c = [0, sin(k * TAU) * .1, .03]; p.r = [.9 + sin(k * TAU + .8) * .22, .5, .9]; p.oD = .8 + (q === 5 || q === 6 ? -.24 : 0); p.olhar = [q > 9 ? 1 : 0, 0]; return p; } },
    anda: { f: (k, m, q, p) => { p.c = [.08, .42 + sin(k * TAU) * .08, .06]; p.rol = -.12 + sin(k * TAU) * .05; p.r = [1.2, .1 + sin(k * TAU - 1) * .3, .3]; p.oD = .55 + sin(k * TAU * 2) * .15; p.olho = 'meio'; return p; } },
    dorme: { f: (k, m, q, p) => { p.pulo = 1 + (1 - cos(k * TAU)) * .3; p.tela = 'lua'; p.oE = .72; p.oD = .02; p.c = [.1, 0, .12]; p.r = [1.1, -.2, 1.6]; return p; } },
    carinho: { f: (k, m, q, p) => { p.tela = 'coracao'; p.c = [-.06, sin(k * TAU) * .5, 0]; p.oD = .7 + abs(sin(k * TAU)) * .2; p.r = [sin(k * TAU) * .9, .9, .5]; return p; } },
    festa: { f: (k, m, q, p) => { p.r = [sin(k * TAU * 2) * .9, 1.1, .4]; p.oE = 1; p.oD = .6 + abs(sin(k * TAU)) * .4; p.c = [-.24, 0, sin(k * TAU) * .16]; return p; } },
    nivel: { n: 24, fps: 12, f: (k, m, q, p) => { p.gi = 0; p.est = 0; p.pulo = m.voo; p.rol = 0; const x = pico(k, .52, .92); if (k < .1) { p.pulo = m.voo * .4; p.olho = 'fecha'; p.oD = p.oE = .3; } else if (k < .34) { p.tela = 'carga' + (1 + min(2, floor((k - .1) / .08))); p.pulo = m.voo * (.4 + (k - .1) * 1.6); p.oE = .6; p.oD = .3; } else if (k < .62) { p.tela = 'versao'; p.gi = 0; } else { p.olho = 'feliz'; p.boca = 'ri'; } if (k > .5) { p.pulo += x * 12; p.est = x * .08; } p.r = [.9, .6 + x, .5]; return p; } },
  },
  // bateria fraca: apaga, despenca dois dedos e finge que foi de propósito
  gesto: { cada: 15, n: 24, fps: 9, f: (k, m, q, p) => { const b = pico(k, .1, .72); if (k > .08 && k < .66) p.tela = 'pilha'; p.pulo = m.voo * (1 - b * .8); p.oE = 1 - b * .5; p.oD = .8 - b * .7; p.c = [b * .24, 0, b * .14]; if (k > .7) { p.olho = 'meio'; p.c = [-.12, .4, 0]; p.olhar = [1, 0]; } p.r = [.9, .5 - b * .6, .9]; return p; } },
  atras(T, x, y, { t, anim, estagio: e }) { // luz que ela derrama no chão
    const R = [11, 12, 19][e - 1], k = anim === 'dorme' ? .22 : .55, px = (X, Y, c) => { if (X >= 0 && Y >= 0 && X < T.w && Y < T.h) T.p[Y * T.w + X] = c; }; if (e < 3 && anim !== 'nivel') { for (let i = -R; i <= R; i++) for (let j = -2; j <= 2; j++) if ((i / R) ** 2 + (j / 2.6) ** 2 < k && (i + j) & 1) px(x + i, y - 1 + j, 0xffe6e15c); return; }
    for (let a = 0; a < 90; a++) { const g = a / 90 * TAU, X = round(x + cos(g) * R), Y = round(y - 1 + sin(g) * R * .24); if (((g * 6 + t * 5) % TAU) < 4.4 * k * 1.6) { px(X, Y, 0xfff2f47f); px(X, Y + 1, 0xffc49f2f); } } if (anim === 'nivel') for (let i = -R; i <= R; i += 2) px(x + i, y - 2 - ((i * 7 + t * 60) % 44 + 44) % 44, i % 3 ? 0xffe6e15c : 0xffa84fff);
  },
  // a volta: bigode em todo letreiro. op.letreiros = lista da cena; sem ela, pinta uma plaquinha que trouxe
  arte(T, x, y, t, op = {}, eu) {
    const pinta = (cx, cy, w) => { const n = max(4, round(w / 2)), k = min(1, t / 1.2); for (const passa of [1, 0]) for (const s of [-1, 1]) for (let i = 0; i <= n * k; i++) { const u = i / n, h = max(1, round(sin(min(1, u * 1.15 + .3) * PI) * w * .2)), Y = round(cy + sin(u * PI * .9) * w * .1 - u * u * w * .26); for (let j = -passa; j < h + passa; j++) for (let e = -passa; e <= passa; e++) solta(T, ['x'], round(cx + s * (i + .5)) + e, Y + j, passa ? '#1d1450' : j ? '#ffc93c' : '#fff0a0'); } };
    if (op.letreiros?.length) { for (const l of op.letreiros) pinta(l.x + l.w / 2, l.y + l.h * .52, max(9, l.w * .5)); }
    else { const X = round(x - 44), Y = round(y - 42), px = (i, j, w, h, c) => { for (let b = 0; b < h; b++) for (let a = 0; a < w; a++) solta(T, ['x'], X + i + a, Y + j + b, c); }; px(2, 24, 2, 18, '#1d1450'); px(28, 24, 2, 18, '#1d1450'); px(0, 0, 32, 26, '#1d1450'); px(1, 1, 30, 24, '#2a1b66'); for (let i = 0; i < 96; i++) { const a = i / 96 * TAU, q = 1; solta(T, ['xx', 'xx'], X + 16 + cos(a) * 11 * q, Y + 12 + sin(a) * 8 * q, i % 24 < 3 ? '#ffffff' : '#ff4fa8'); } px(11, 8, 2, 3, '#5ce1e6'); px(19, 8, 2, 3, '#5ce1e6'); pinta(X + 16, Y + 15, 17); }
    eu.pinta(T, x, y, { estagio: 1, anim: 'parado', ...op, t }); solta(T, ['...rr'.replace(/r/g, 'x'), '..xx.', '.xx..', 'xx...'], x - 15, y - 16 + sin(t * 9) * 2, '#ffc93c');
  },
});
// sem confete nem faísca: a cara de tela já comemora
const pinta = fita.pinta; fita.pinta = (T, x, y, op = {}) => pinta(T, x, y, op.anim === 'festa' || op.anim === 'nivel' ? { ...op, efeitos: 0 } : op);
export default fita;
