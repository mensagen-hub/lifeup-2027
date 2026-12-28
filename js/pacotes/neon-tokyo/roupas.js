// Neon Tokyo: roupas. O que é luz usa cores-senha: tons quase iguais que o gancho troca a cada instante, como se fazia em paleta de fliperama.
import * as m from '../../boneco/moldes.js';
import { TIPOS } from '../../boneco/materiais.js';
import { QUADROS, pose } from '../../boneco/poses.js';
import { cabelo } from '../../boneco/cabelos.js';
import { rot, filho, vai, norma, menos, soma, lerp, base, gira, caminho } from '../../boneco/motor.js';
import { mistura } from '../../mundo/tela.js';
const { sin, cos, abs, min, max, PI, floor, round, hypot } = Math, DOIS = [['E', -1], ['D', 1]];
const P = { lilas: '#bfa8ff', ciano: '#7fe9f2', rosa: '#ff9bd0', forro: '#2a1b66', luz: '#5ce1e6', neon: '#ff4fa8', fita: '#ffc93c', giz: '#f4eeff', nailon: '#4a4190', casco: '#6a5cc0', janela: '#a8f3f2' };

/* ---------- luz por senha ---------- */
const n32 = h => { const n = parseInt(h.slice(1), 16); return (0xff000000 | (n & 255) << 16 | n & 0xff00 | n >> 16) >>> 0; };
// família de n cores que o olho não separa: muda só o último bit de cada canal
const familia = (h, n) => { const v = parseInt(h.slice(1), 16); return Array.from({ length: n }, (_, i) => '#' + ((v & 0xf8f8f8) + ((i & 7) << 16) + ((i >> 3 & 7) << 8)).toString(16).padStart(6, '0')); };
export const cicla = (im, x, y, tab, x0 = 60, y0 = 150) => { const a = max(0, round(x - x0)), b = min(im.w, round(x + x0)), c = max(0, round(y - y0)), d = min(im.h, round(y + 4)), p = im.p; for (let j = c; j < d; j++) for (let i = j * im.w + a, f = j * im.w + b; i < f; i++) { const v = tab.get(p[i]); if (v !== undefined) p[i] = v; } };
const liso = (c, cor) => c.mat(cor, 'chapado');
// fase da animação, de 0 a 1: fecha o laço junto com a pose
const fase = c => { const n = QUADROS[c.anim] || 8; return ((c.quadro % n + n) % n) / n; };
const palco = { sombra() {}, malha() {}, bola() {} };
// põe o esqueleto na pose do quadro e devolve onde um ponto cai na imagem
export function acha(b, op, x, y) {
  const g = b.P, q = op.quadro | 0; let p = op.pose && typeof op.pose === 'object' ? op.pose : pose(op.anim, q); b.esqueleto(palco, p, { giro: (op.giro || 0) + (p.vira || 0), pos: [p.dx || 0, 0, 0] }); b.P = g;
  const c = cos(.15), s = sin(.15); return Object.assign(v => [round(x + v[0]), round(y - 2 - (v[1] * c - v[2] * s)), v[1] * s + v[2] * c], { p });
}

/* ---------- vinil holográfico ---------- */
// três matizes, cada uma com sombra funda e estalo branco; passam de 255 de propósito: o vinil devolve cor mesmo em luz rosa
const cheio = l => l.map(h => { const n = parseInt(h.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; }), VINIL = { L: ['#2c1c70', '#6450c4', '#9a82f0', '#c4aeff', '#e4d8ff', '#ffffff'], C: ['#173a78', '#3486c4', '#52c6e0', '#86eef4', '#c8fbf6', '#ffffff'], R: ['#5c1c6c', '#b04696', '#ea74ba', '#ffa2d4', '#ffd2ea', '#ffffff'] };
for (const k in VINIL) TIPOS['nt-vinil' + k] = () => ({ r: cheio(VINIL[k]).map((c, i) => i ? c.map((v, j) => v * (k === 'C' ? [.94, 1.14, 1.08] : k === 'L' ? [1, 1.08, 1.04] : [1, 1, 1.02])[j]) : c), lim: [-.42, .02, .5, .86], fx: (nx, ny, nz, u, v, f) => { const k = nx * .7 - ny * .9; return f > 2 && k > -.52 && k < -.36 ? 5 : f > 2 && k > .1 && k < .3 ? f - 1 : f; } });
const vinil = c => { const L = c.mat('L', 'nt-vinilL'), C = c.mat('C', 'nt-vinilC'), R = c.mat('R', 'nt-vinilR'), X = c.mat('#ffffff', 'nt-estalo'), g = Math.atan2(c.raiz.R[2], c.raiz.R[0]), ORD = [L, C, R]; return (u, v, i, Q, k = 1) => { const n = Q.base, q = u * 1.9 * k + v * .72 + g * .55 + n.nx[i] * .16 + 40, f = (q % 1) * 3, e = f % 1; return e < .09 && n.nz[i] > .2 ? X : ORD[floor(f)]; }; };
TIPOS['nt-estalo'] = () => ({ r: cheio(['#4a3aa0', '#9a82f0', '#d8ccff', '#fbf6ff', '#ffffff', '#ffffff']) });
export { vinil };

/* ---------- jaqueta ---------- */
const OSSOS = 7, SO = familia('#ff58b0', OSSOS), SOa = '#7a3478';
// espinha deitada: cabeça clara com olho em X, cinco costelas, rabo aberto. Cada algarismo é um osso.
// Uma largura para cada quanto do giro, para nenhuma costela sumir na grade
const CAB = { 7: ['...0000', '.000000', '00.0.00', '000.000', '00.0.00', '0000000', '...0000', '.000000', '..0000.'], 6: ['..0000', '.00000', '0.0.00', '00.000', '0.0.00', '000000', '..0000', '.00000', '..000.'], 5: ['..000', '.0000', '0.0.0', '00.00', '0.0.0', '00000', '..000', '.0000', '..00.'] };
const peixe = w => { const h = w > 20 ? 7 : w > 18 ? 6 : 5, r = w > 21 ? 4 : 3, g = Array.from({ length: 9 }, (_, j) => [...CAB[h][j], ...'.'.repeat(w - h)]), n = w - h - r, q = min(5, floor(n / 2)), e = max(2, (n - 3) / (q - 1)); for (let i = 0; i < n; i++) g[4][h + i] = 1 + min(4, floor(i / n * 5)); for (let i = 0; i < q; i++) { const a = [4, 4, 3, 3, 2][i], x = h + min(n - 1, 1 + floor(i * e)); for (let d = -a; d <= a; d++) g[4 + d][x] = i + 1; } for (let i = 0; i < r; i++) for (let d = -4; d <= 4; d++) if (abs(d) <= (i + 1) * 4 / r && abs(d) >= (i - 1) * 1.4) g[4 + d][w - r + i] = 6; return g.map(l => l.join('')); };
export const jaqueta = { slot: 'torso', monta: c => {
  const V = vinil(c), md = c.med, t = c.tronco, fo = c.mat(P.forro), neon = c.mat(P.luz, 'chapado'), zi = c.mat(P.neon, 'chapado'), esc = c.mat(P.forro, 'normal', { teto: 1 }), pn = c.mat('#241658', 'couro');
  m.blusa({ cor: P.lilas, folga: 3.9, caimento: 1, compr: .4, manga: 1, mangaFolga: 4.2, mangaCor: P.lilas, gola: 0, aberta: P.forro, larg: .085, barra: P.forro, punho: P.forro, lisa: 1,
    pinta: (u, v, k, i, Q, y) => { const a = abs(u); if (v < .15) return v > .055 && v < .095 ? neon : undefined; if (a < .118) return a > .103 ? zi : esc; if (a > .5 - .2 * min(1, (1.02 - v) * 3) && a > .33 && v < .93) return a > .345 + max(0, v - .8) * .4 ? pn : zi; return V(u, v, i, Q); },
    pintaManga: (u, v, k, q, i, Q) => { if (v < .1) return undefined; const j = v > .5 && v < .545 || v > .27 && v < .3; return j && abs(sin(u * 9 + v * 3)) > .2 ? c.mat('L', 'nt-vinilL', { teto: 2 }) : V(u * .6 + (k === 'E' ? .1 : .3), v * .9, i, Q); } })(c);
  // gola em pé até o queixo, aberta na frente, forro escuro à mostra
  const r = md.pes + 4.6, gl = d => (u, v) => { const a = u * 2 * (PI - .5) + PI, k = max(0, cos(a)), R = r + 1.4 - 1.6 * v + 1.8 * v * v - d; return [sin(a) * (R + .8), 20.6 + v * 9.4 - k * k * (1.4 + v * 2.6), cos(a) * R - .4 + k * 1.6]; };
  c.malhaPano(t, gl(0), 6, 26, { mat: fo, g: 'gola', fora: 1, pinta: (u, v, i, Q) => abs(u) > .465 ? zi : v > .86 ? neon : V(u * 1.1, v * .4 + .5, i, Q) }); c.malhaPano(t, gl(1.5), 6, 26, { mat: fo, g: 'gola2', fora: 0 });
  c.malhaPano(t, (u, v) => { const A = gl(0)(u, 1), B = gl(1.5)(u, 1); return [lerp(A[0], B[0], v), A[1] + .3 * sin(v * PI), lerp(A[2], B[2], v)]; }, 3, 26, { mat: neon, g: 'gola', fora: 1 });
  // tigela no peito da camiseta de baixo
  c.decalque({ osso: t, pos: [0, 12.4, 10 + md.bar * .6], sprite: ['.x.x.x.', 'x.x.x..', '.......', 'yyyyyyy', '.yyyyy.', '..yyy..'], mats: { x: neon, y: zi }, em: ['dentro'], reto: 1, folga: 14 });
  const mats = {}; SO.forEach((h, i) => { mats[i] = liso(c, h); }); { const w = round(22 * max(.5, abs(t.R[0]))); c.decalque({ osso: t, pos: [0, 10.4, -10], n: [0, 0, -1], tan: [-1, 0, 0], sprite: peixe(w), mats, em: ['tronco'], so: 'roupa', folga: 16, min: .3, reto: 1, larg: 1 }); }
  c.folgaRoupa = 3.4;
}, frente(im, x, y, t) { // acende osso por osso, segura, e volta a escorrer
  const k = t * 3 % 22, tab = new Map(SO.map((h, i) => { const d = k - i; return [n32(h), n32(d < 0 && k < 9 ? SOa : d < 1 && k < 9 ? '#ffffff' : i ? P.neon : '#ffe3f1')]; })); cicla(im, x, y, tab, 40, 100);
}, mini: { x: 0, y: 66, esc: 1.02, giro: .5 } };

/* ---------- calça ---------- */
export const calca = { slot: 'pernas', monta: c => {
  const co = c.mat(P.luz, 'normal', { teto: 4 }), e2 = c.mat(P.nailon, 'normal', { teto: 2 }), e1 = c.mat(P.nailon, 'normal', { teto: 1 }), ami = c.mat('#ffd84c', 'plastico'), pr = c.med.pr;
  m.cargo({ cor: P.nailon, larga: 1.9, punho: 1, dobras: [[-.22, .56, .22, .52, .03, 2], [-.2, .47, .2, .5, -.03, 2], [-.24, .2, .2, .17, .02], [.02, .3, .3, .26, .02], [-.1, .86, .22, .93, .02]],
    pinta: (u, v, k) => { const s = k === 'E' ? -1 : 1, a = u * s; if (abs(a - .235) < .022 && v > .1 && v < .97) return floor(v * 38) % 5 === 4 ? e2 : co; if (v > .44 && v < .455 && abs(u) < .2 || v > .585 && v < .6 && abs(u) < .2) return e1; } })(c);
  // tira solta na coxa esquerda, com fivela: o balanço chega depois
  const q = c.viaPerna('E'), a = caminho(q, .84), b = caminho(q, .5), l = c.ref(), f = [c.raiz.R[2], 0, c.raiz.R[8]], B = c.bal, z = pr + 3.4, w = sin(fase(c) * 2 * PI) * .9, pt = (p, x, d) => soma(soma(p, l, x), f, d);
  c.tubo(null, [pt(a, -3.4, z - 1), soma(pt(caminho(q, .68), -4.4, z + 1.2), [B[0] * .5 + w * .4, 0, B[2] * .5]), soma(pt(b, -4 , z + .6), [B[0] * 1.5 + w, abs(B[0]) * .3, B[2] * 1.4]), soma(pt(caminho(q, .36), -3.2, z + 1.4), [B[0] * 2.4 + w * 1.7, abs(B[0]) * .7, B[2] * 2])], [[0, 1.7, .6], [.96, 1.7, .6], [1, 1.5, .1]], { mat: ami, g: 'tira', lados: 6, n: 4, ref: l, pinta: (u, v) => v > .5 && v < .6 ? c.mat(P.forro) : v > .86 ? c.mat(P.luz, 'chapado') : undefined });
  { const o = { R: c.raiz.R, p: pt(a, -3.4, z) }; c.torno(o, [[1, .1, .1, 4], [1.1, 2.7, 1, 4], [-2.4, 2.7, 1, 4], [-2.5, .1, .1, 4]].reverse(), { mat: c.mat(P.giz, 'metal'), g: 'argola', lados: 10 }); }
}, frente(im, x, y, t, b, op) { // a gota desce da coxa à barra, solta e estala no chão
  const k = t % 3; if (k > 2.1) return; const f = acha(b, op, x, y), via = b.viaPerna('D'), fr = [b.raiz.R[2], 0, b.raiz.R[8]], l = b.ref(), pos = v => f(soma(soma(caminho(via, max(0, v)), fr, b.med.pr + 2.6), l, 2)); if (fr[2] < .1) return;
  if (k < 1.5) { const [X, Y] = pos(lerp(.8, .04, (k / 1.5) ** 1.7)); im.vela?.(X, Y - 2, '#a8f3f2', .5); im.px(X, Y - 1, '#a8f3f2'); im.px(X, Y, '#ffffff'); im.px(X + 1, Y, '#5ce1e6'); im.px(X, Y + 1, '#5ce1e6'); }
  else { const d = (k - 1.5) / .6, r = 1 + d * 7, [X] = pos(0), Y = y + 1; for (let i = 0; i < 16; i++) { const a = i / 16 * 2 * PI; if (d > .5 && i & 1) continue; im.px(round(X + cos(a) * r), round(Y + sin(a) * r * .34), d < .5 ? '#c8fbf6' : '#5ca8d8'); } if (d < .5) for (const s of [-1, 0, 1]) im.px(round(X + s * (2 + d * 8)), round(Y - sin(d * 2 * PI) * (s ? 4 : 7)), '#ffffff'); }
} };

/* ---------- tênis ---------- */
const GEL = [familia('#5ce1e8', 3), familia('#a8f6f8', 3)], GELa = '#2f9fc4';
export const tenis = { slot: 'pes', monta: c => {
  const e = .96 + c.med.br * .012, ro = '#ff6fae', [g0, g1] = GEL.map(l => l.map(h => liso(c, h))), fu = liso(c, '#1f6fa8'), lin = c.mat(ro, 'couro'), somb = c.mat(P.giz, 'couro', { teto: 2 });
  m.tenis({ cor: P.giz, tipo: 'couro', sola: '#2a1b66', detalhe: ro, tipoDetalhe: 'couro', bico: ro, alto: 1, plat: 3.4, cadarco: '#2a1b66', lingua: ro, marca: 0, pintaSola: (u, v) => v > .8 ? lin : undefined,
    pinta: (u, v) => { const a = abs(u); if (v > .97) return; if (a > .38) return v > .5 && v < .62 ? lin : v > .62 ? somb : lin; const d = a - .1 - v * .22; return d > 0 && d < .085 && v > .1 && v < .8 ? lin : undefined; } })(c);
  for (const [k] of DOIS) { const b = c.lado[k].pe, W = 7.7 * e; // três gomos de gel, do calcanhar ao bico
    [[-7.2, 5.6], [2.4, 5.6], [11.6, 5.4]].forEach(([z, r], i) => c.torno(b, [[0, .1, .1, 3], [.2, W - 2, r - 1.6, 3], [1.4, W, r, 2.8], [3.6, W + .4, r + .3, 2.8], [5.4, W - .3, r - .5, 2.8], [6.4, W - 2, r - 2, 3], [6.5, .1, .1, 3]].map(a => i === 2 ? [a[0], a[1] * .96, a[2], 2.3] : i ? [a[0], a[1] + 1.1, a[2] + .8, a[3]] : a), { mat: g0[i], g: 'gel' + k + i, lados: 18, pos: [0, 0, z], pinta: (u, v, j, Q) => v < .16 || v > .9 ? fu : v > .52 && v < .78 && Q.base.nz[j] > .1 ? g1[i] : undefined }));
    // cano médio por fora da barra, com a língua alta e o puxador
    const o = b, h = 7.4; c.torno(o, [[h + 5, 5.6, 6, 2.3, 0, -3], [h + 7, 6.6, 7, 2.3, 0, -3.4], [h + 10.4, 6.9, 7.2, 2.3, 0, -3.8], [h + 11.6, 6.3, 6.6, 2.3, 0, -3.9], [h + 11.7, 4.6, 5, 2.3, 0, -3.9]].map(a => [a[0], a[1] * e, a[2] * e, a[3], 0, a[5]]), { mat: c.mat(P.giz, 'couro'), g: 'cano' + k, lados: 20, pinta: (u, v) => v > .82 ? c.mat('#2a1b66') : abs(u) > .4 || v > .44 && v < .58 && abs(u) > .14 ? lin : undefined });
    c.torno(o, [[h + 5, 2.6, 1.4, 2.6, 0, 3], [h + 9, 3.6, 1.5, 2.8, 0, 2.6], [h + 14, 3.8, 1.3, 3, 0, 3], [h + 15, 3, .9, 3, 0, 3.2], [h + 15.1, .1, .1, 2, 0, 3.2]], { mat: lin, g: 'lingua' + k, lados: 10, pinta: (u, v) => v > .7 && v < .8 ? c.mat(P.luz, 'chapado') : undefined }); }
}, atras(im, x, y, t, b, op) { // a poça embaixo do pé bebe a luz
  const f = acha(b, op, x, y), anda = op.anim === 'anda' || op.anim === 'esteira'; for (const [k] of DOIS) { const p = b.lado[k].pe.p, [X] = f(p), h = p[1], q = max(0, 1 - h / 9) * (.75 + .25 * sin(t * 4 + (k === 'E' ? 0 : 2))); if (q < .1) continue; const rx = 17, ry = 5; for (let j = -ry; j <= ry; j++) for (let i = -rx; i <= rx; i++) { const d = (i / rx) ** 2 + (j / ry) ** 2; if (d < 1) im.vela?.(X + i, y + 1 + j, P.luz, q * (d < .3 ? .5 : d < .62 ? .32 : .16)); } }
}, frente(im, x, y, t) { const k = t * 1.2 % 5, tab = new Map(); for (let i = 0; i < 3; i++) { const on = k > i && k < i + 1.7, meio = k > 3.6; tab.set(n32(GEL[0][i]), n32(on ? '#a8f6f8' : meio ? '#5ce1e6' : GELa)); tab.set(n32(GEL[1][i]), n32(on ? '#d4fffc' : meio ? '#a8f6f8' : P.luz)); } cicla(im, x, y, tab, 44, 60); }, mini: { giro: .85, y: 11, esc: 1.5, x: 1 } };

/* ---------- visor ---------- */
const OLHO = { // caixa 7x6; esquerda de quem vê
  '': ['..AAA..', '.AABBA.', '.AABBA.', '.AAAAA.', '.AAAAA.', '..AAA..'], pisca: ['.......', '.......', 'AAAAAAA', '.......', '.......'], feliz: ['..AAA..', '.AAAAA.', 'AA...AA', 'A.....A', '.......'], sono: ['.......', '.......', 'AAAAAAA', '.AAAAA.', '.......'], dorme: ['.......', 'A.....A', 'AA...AA', '.AAAAA.', '.......'],
  estrela: ['...A...', 'AAAAAAA', '.AAAAA.', '.AAAAA.', 'AA...AA'], coracao: ['.AA.AA.', 'AAAAAAA', 'AAAAAAA', '.AAAAA.', '...A...'], surpresa: ['.AAAAA.', 'A.....A', 'A..A..A', 'A.....A', '.AAAAA.'], brava: ['A......', 'AAA....', 'AAAAA..', 'AAAAAAA', '.AAAAA.'], triste: ['....A..', '..AAAA.', 'AAAAAAA', 'AAAAAA.', '.AAAA..'], confia: ['.......', 'AAAAAAA', 'AAAAAAA', '.AAAAA.', '.......'] };
const CARA = { riso: 'feliz', feliz: 'feliz', lingua: 'feliz', grito: 'estrela', dorme: 'dorme', sono: 'sono', boceja: 'sono', surpresa: 'surpresa', brava: 'brava', foco: 'brava', forca: 'brava', triste: 'triste', confia: 'confia', amor: 'coracao', coracao: 'coracao', carinho: 'coracao', festa: 'estrela' }, FESTA = new Set(['festa', 'nivel', 'vitoria', 'gol']);
export const visor = { slot: 'olhos', monta: c => {
  const h = c.cabeca, r = c.raioCab(-1), led = liso(c, P.luz), cla = liso(c, '#e8ffff'), ac = c.mat(P.forro, 'nt-acrilico'), bo = c.mat(P.giz), n = 14, p = [], Y = -1.2, e = 1.7; for (let i = 0; i <= n; i++) { const a = (i / n - .5) * 2.72; p.push([sin(a) * (r[0] + e), Y, cos(a) * (r[1] + e + .4)]); }
  const alto = v => (3.9 + 1.7 * (1 - v) ** 1.4) * (v < .06 || v > .94 ? .55 : v < .1 || v > .9 ? .86 : 1); // mais alto do lado esquerdo
  c.tubo(h, p.map((q, i) => [q[0], q[1] + alto(i / n) - 3.9, q[2]]), [...Array(23)].map((_, i) => [i / 22, alto(i / 22), 1.5]), { mat: ac, g: 'visor', lados: 16, n: 3.6, ref: [0, 1, 0], pinta: (u, v, i, Q) => { const [x, y] = Q.local(i, h), z = Q.base.nz[i], t = alto(v), s = y - Y - t + 3.9; if (s < -t + 1.3) return led; if (z < .08) return; const d = x * .9 + s * .8; return d > -11 && d < -8.4 || d > -7.4 && d < -6.4 ? c.mat('#6a58c8', 'chapado') : undefined; } });
  for (const s of [-1, 1]) { const q = p[s < 0 ? 0 : n], d = s < 0 ? 1.4 : 0; c.tubo(h, [[q[0], q[1] + d, q[2] + 2.4], [s * (r[0] + 2.2), q[1] + d * .5, -1], [s * (r[0] + 1), q[1] - 1, -7]], [[0, .1], [.02, 2.6, 1.3], [.6, 1.9, 1.1], [1, 1, .8]], { mat: bo, g: 'haste', lados: 8, n: 4, ref: [0, 1, 0] }); c.bola(h, [s * (r[0] + 3), q[1] + d * .7, 2.4], [1.2, 1.7, 1.7], { mat: c.mat(P.neon, 'neon'), g: 'haste2' }); }
  const ex = c.ex || '', q = FESTA.has(c.anim) ? 'estrela' : CARA[ex] || (c.pisca ? 'pisca' : ''), ol = c.olhar || [0, 0]; for (const s of [-1, 1]) { let g = OLHO[s > 0 && ex === 'piscadela' ? 'feliz' : ex === 'piscadela' ? '' : q]; if (s > 0) g = g.map(l => [...l].reverse().join('')); c.decalque({ osso: h, pos: [s * 7.2 + ol[0] * 1.6, Y + (s < 0 ? .9 : .1) - ol[1], 18.6], n: norma([s * .34, 0, .94]), sprite: g, mats: { A: led, B: cla }, em: ['visor'], reto: 1, folga: 12, min: .3 }); }
}, mini: { y: 98, esc: 1.35 } };
TIPOS['nt-acrilico'] = () => ({ r: ['#170d3e', '#1c1148', '#231557', '#2a1b66', '#40309a', '#8f7cf0'].map(h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))), lim: [-.3, .1, .6, .93], semAro: 0 });

/* ---------- cabelo ---------- */
const PN = 6, PO = familia('#ff50a8', PN), MI = familia('#60e0e8', PN);
export const pontas = { slot: 'cabelo', monta: c => {
  const po = PO.map(h => liso(c, h)), mi = MI.map(h => liso(c, h)), nc = c.nCabelo ?? c.v.cabelo, h = c.cabeca, comp = p => { let s = 0; for (let i = 1; i < p.length; i++) s += hypot(...menos(p[i], p[i - 1])); return s; };
  // a tinta sobe em labareda: mais no meio da mecha, menos na borda
  const ponta = (L, px, j) => { if (nc === 4 && L > 40) return (u, v) => { const d = abs(v - .42 - abs(u) * .1) - .05 - abs(sin(u * 11 + j)) * .05; return d < 0 ? (abs(u) < .025 ? mi : po)[(j * 2 + 1) % PN] : undefined; }; const v0 = 1 - px / L; return (u, v) => { const k0 = (v - v0) / (1 - v0) - abs(sin(u * 11 + j * 1.7)) * .42; if (k0 < 0) return; const k = min(PN - 1, floor((v - v0) / (1 - v0) * PN)); return abs(u) < .1 && k < PN - 1 && k > 1 ? mi[k] : po[k]; }; };
  let nm = 0; const o = { mecha: c.mecha, bola: c.bola, tubo: c.tubo };
  c.mecha = function (b, p, r, a, x) { const L = comp(p), i = nm++; if (x.g !== 'cabelo') return o.mecha.call(c, b, p, r, a, x); if (i % 6 === 2 && L > 14) { const q = p.length - 1, d = norma(menos(p[q], p[q - 1])); p = [...p.slice(0, q), soma(p[q], d, 2)]; } return o.mecha.call(c, b, p, r, a, { ...x, pinta: ponta(L, min(8.4, L * .4), i) }); };
  c.tubo = function (b, p, f, x) { return o.tubo.call(c, b, p, f, x.g === 'cabelo' ? { ...x, pinta: (u, v, i, Q) => v > .8 && v < .92 ? x.pinta?.(u, v, i, Q) : v > .66 ? (abs(u) < .13 ? mi : po)[min(PN - 1, floor((v - .66) / .34 * PN))] : x.pinta?.(u, v, i, Q) } : x); };
  c.bola = function (b, p, r, x, g) { if (x.g !== 'cabelo' || r[0] > 6.4) return o.bola.call(c, b, p, r, x, g); const R = h.R, l = hypot(...p) || 1, z = (R[6] * p[0] + R[7] * p[1] + R[8] * p[2]) / l, i = nm++, sobe = p[1] / l; // no crespo cada cacho aponta para fora: quem está na beirada acende
    const k = max(0, min(PN - 1, floor((1 - abs(z)) * 4 + sobe * 2))), q = .3 + (i * 7 % 5) * .05 - (sobe < -.2 ? .22 : 0); if (abs(z) > q) return o.bola.call(c, b, p, r, x, g); return o.bola.call(c, b, p, r, { ...x, pinta: (u, v, j, Q) => { const n = Q.base, d = n.nx[j] ** 2 + (n.ny[j] - .2) ** 2; return i % 3 === 0 && d < .16 ? mi[k] : d < .74 ? po[k] : undefined; } }, g); };
  try { cabelo(c); } finally { delete c.mecha; delete c.bola; delete c.tubo; }
  // raspado e lateral na régua: risco de neon em cima da orelha
  if (nc < 2 || [4, 6, 15, 17].includes(nc)) { const l = c.raioCab(6)[0]; for (const s of [-1, 1]) c.decalque({ osso: h, pos: [s * l * .97, 4.8, 5.4], n: norma([s, .08, .5]), tan: [0, 0, -s], sprite: ['.0011........', '..00112......', '....1122.....', '...11222333..', '..1122233344.', '......3344...', '....3344.....', '...4455......', '..55.........'], mats: Object.fromEntries(po.map((v, i) => [i, v])), em: ['pele', 'cabelo'], folga: 14, min: .12 }); }
}, frente(im, x, y, t) { const k = t % 5 / 5 * (PN + 3), tab = new Map(); for (let i = 0; i < PN; i++) { const d = k - i, on = d > 0 && d < 1.6; tab.set(n32(PO[i]), n32(on ? '#ffb4dc' : i > 3 ? '#ff4fa8' : i > 1 ? '#f0459e' : '#d63a94')); tab.set(n32(MI[i]), n32(on ? '#ffffff' : P.luz)); } cicla(im, x, y, tab, 60, 165); }, mini: { y: 98, esc: 1.05 } };

/* ---------- máscara ---------- */
const BOCA = { '': ['A.......A', '.AAAAAAA.'], riso: ['AAAAAAAAA', 'A.......A', '.AAAAAAA.'], fala: ['..AAAAA..', '..A...A..', '..AAAAA..'], boceja: ['...AAA...', '..A...A..', '..A...A..', '...AAA...'], triste: ['.AAAAAAA.', 'A.......A'], dorme: ['......AA.', '.AAA.A...', '.....AA..'], confia: ['.......A.', '.AAAAAA..'], surpresa: ['...AAA...', '...A.A...', '...AAA...'], brava: ['A.A.A.A.A', '.A.A.A.A.'], lingua: ['AAAAAAAAA', '....A.A..', '.....A...'] };
const BC = { riso: 'riso', feliz: 'riso', sorri: '', grito: 'riso', boceja: 'boceja', triste: 'triste', dorme: 'dorme', sono: 'dorme', confia: 'confia', piscadela: 'confia', surpresa: 'surpresa', brava: 'brava', foco: 'brava', forca: 'brava', lingua: 'lingua', bico: 'surpresa', sopra: 'surpresa' }, GUARDA = ['...AAA...', '.AAAAAAA.', 'AAAAAAAAA', 'A...A...A', '....A.A..', '....AAA..'], TELA = '#2a1b68';
export const chuvosa = l => !!l && (l.chuva || l.ambiente === '#8088b8');
export const mascara = { slot: 'rosto', monta: c => {
  const h = c.cabeca, pa = c.mat(P.giz), pe = c.mat(P.giz, 'normal', { teto: 2 }), te = liso(c, TELA), A = liso(c, P.neon), cz = c.mat('#c9bfe8'), casca = (y0, y1, a0, e, o) => c.pano(h, (u, v) => { const y = lerp(y0, y1, v), q = c.raioCab(max(-17, y)), g = u * a0, k = (1 - abs(u) * 2) * (v > .3 ? 1.5 : .3); return [sin(g) * (q[0] + e), y + (1 - abs(u) * 2) * 1.4 * v, cos(g) * (q[1] + e + k) + q[2]]; }, 9, 18, o);
  casca(-19.2, -5.6, 3.5, 1.5, { mat: pa, g: 'mascara', pinta: (u, v) => { const a = abs(u); if (a < .185 && v > .2 && v < .84 && !(a > .165 && (v < .28 || v > .76))) return te; if (a < .2 && v > .14 && v < .9) return pe; return v > .93 || v < .06 ? cz : abs(a - .27) < .008 ? pe : undefined; } });
  for (const s of [-1, 1]) { const b = filho(h, [s * 12.6, -11.4, 12.4], rot(0, s * .82, 0)); c.bola(b, [0, 0, 0], [3.3, 3.3, 2.2], { mat: c.mat('#6a5cc0'), g: 'respiro' }); c.decalque({ osso: b, pos: [0, 0, 2.2], sprite: ['.AA.', 'AKKA', 'AKKA', '.AA.'], mats: { A: c.mat(P.luz, 'chapado'), K: c.mat(P.forro, 'chapado') }, em: ['respiro'], folga: 5, reto: 1 }); }
  const f = fase(c), ex = c.ex || '', fala = !ex && ['aceno', 'mostra', 'aponta'].includes(c.anim) && floor(f * 4) & 1, s = BOCA[fala ? 'fala' : BC[ex] ?? '']; c.decalque({ osso: h, pos: [0, -11.6, 19], n: norma([0, -.1, 1]), sprite: s, mats: { A }, em: ['mascara'], reto: 1, folga: 14 });
}, frente(im, x, y, t, b, op) { // na chuva a tela lembra do que faltou trazer
  if (!chuvosa(op.luz) || t % 9 > 2.6) return; const f = acha(b, op, x, y), [X, Y, z] = f(vai(b.cabeca, [0, -11.4, 19])), T = n32(TELA), A = n32(P.neon), ok = (i, j) => i >= 0 && j >= 0 && i < im.w && j < im.h, L = im.p; for (let j = -5; j < 6; j++) for (let i = -8; i < 9; i++) { const q = (Y + j) * im.w + X + i; if (ok(X + i, Y + j) && L[q] === A) L[q] = T; } GUARDA.forEach((l, j) => [...l].forEach((v, i) => { const q = (Y - 3 + j) * im.w + X - 4 + i; if (v === 'A' && ok(X - 4 + i, Y - 3 + j) && L[q] === T) L[q] = j < 3 ? A : n32(P.luz); }));
}, mini: { y: 93, esc: 1.35 } };

/* ---------- mochila ---------- */
const PA = [['...AA......', '..AAA......', '..AAA..AA..', '...AA.AAAA.', '....AAAAAA.', '....AKA....', '.AAAAAA....', '.AAAA.AA...', '..AA..AAA..', '......AAA..', '......AA...'], ['....AAA....', '....AAA....', '.....AA....', 'AA...A.....', 'AAAAAA..AA.', 'AAA.AKA.AAA', '.AA..AAAAAA', '.....A...AA', '....AA.....', '....AAA....', '....AAA....']];
// a caixa sozinha: vai nas costas ou no chão da capa
export function bau(c, b, k, quadro = 0) {
  const H = 25, ca = c.mat(P.casco), esc = c.mat(P.casco, 'normal', { teto: 2 }), al = c.mat('#ff6fae'), ne = c.mat(P.neon, 'neon'), ja = c.mat('#5fc4da', 'nt-janela');
  c.torno(b, [[0, .1, .1, 3], [.2, k - 2.6, 4.2, 5], [2.4, k, 6, 5], [H - 4, k, 6, 5], [H - .6, k - 3.4, 3.8, 5], [H, .1, .1, 3]], { mat: ca, g: 'mochila', lados: 24, pinta: (u, v) => { const a = abs(u); return v < .1 ? al : v > .1 && v < .13 ? esc : a > .2 && a < .3 && v > .2 && v < .8 ? (floor(v * 22) & 1 ? esc : undefined) : v > .86 && v < .9 ? esc : undefined; } });
  // janela redonda com a ventoinha dentro
  const w = filho(b, [0, 11.6, -5.4], rot(0, PI, 0)); c.torno(w, [[-1, .1, .1], [-.9, 7.6, 7.6], [.8, 7.6, 7.6], [1.4, 6.4, 6.4], [1.5, .1, .1]], { mat: ca, g: 'aro', lados: 20, giro: [PI / 2, 0, 0], pinta: (u, v, i, Q) => { const [x, y] = Q.local(i, w), d = x * x + y * y; return d < 38 ? ja : d > 50 ? undefined : c.mat(P.giz); } });
  const g = PA[quadro & 1]; c.decalque({ osso: w, pos: [0, 0, 1.6], sprite: g, mats: { A: c.mat(P.forro), K: ne }, em: ['aro'], folga: 6 });
  c.bola(b, [k - 3, H - 4.4, -5.8], [1.2, 1.2, .8], { mat: c.mat(P.fita, 'neon'), g: 'pisca' });
}
export const mochila = { slot: 'costas', monta: (c, op) => {
  const z = -c.em(12)[1] - 7.6 - (c.folgaRoupa || 0), b = filho(c.tronco, [0, -1.6, z]), k = min(10.6, c.med.om * .74), al = c.mat('#ff6fae'), ne = c.mat(P.neon, 'neon'), H = 25, B = c.bal;
  bau(c, b, k, c.quadro);
  m.alcas(c, al);
  // antena que passa da cabeça e chega atrasada
  const q = filho(c.tronco, [-k + 3.4, H - 3, z]), T = 46, X = -B[0] * 1.1, Z = B[2] * 1.1, pts = [[0, 0, 0], [-2 + X * .2, T * .4, -2], [-5 + X * .6, T * .75, -3 + Z * .5], [-6 + X, T, -3 + Z]]; c.tubo(q, pts, [[0, 1.9], [.08, 1.9], [.09, 1], [.5, .95], [1, .8]], { mat: c.mat(P.giz, 'metal'), g: 'antena', lados: 6 });
  const tp = pts[3]; if (chuvosa(op?.luz)) { const R = 13, G = [c.mat('#ff6fae'), c.mat(P.fita)], ab = filho(q, tp, rot(0, .3, .12 + X * .02)); c.pano(ab, (u, v) => { const a = u * 2 * PI, e = 1 - .1 * v * abs(cos(a * 4)); return [sin(a) * R * v * e, 7.4 - 7.6 * v * v, cos(a) * R * v * e]; }, 6, 24, { mat: G[0], g: 'guarda', pinta: u => G[floor((u + .5) * 8) & 1] }); c.bola(ab, [0, 8.4, 0], [1.1, 1.8, 1.1], { mat: ne, g: 'guarda2' }); } else c.bola(q, tp, [2.4, 2.4, 2.4], { mat: c.quadro % 4 < 2 ? ne : c.mat('#ff9ccf', 'neon'), g: 'antena2' });
}, mini: { x: 1, y: 72, esc: .66, giro: PI - .5 } };
TIPOS['nt-janela'] = c => ({ ...TIPOS.normal(c), fx: (nx, ny, nz, u, v, f, t, x, y) => (x + y) % 9 < 2 ? 4 : 2 });

/* ---------- katana ---------- */
const VT = familia('#ff58a8', 2), VM = familia('#ffe0f0', 2);
// lâmina no ombro quando a mão está baixa; senão, em pé no punho
function fio(c) {
  const g = c.pega('D'), l = c.lado.D, om = soma(l.omb, gira(c.tronco.R, [11.6, 3.6, 4])); if (g.p[1] > l.omb[1] - 5) return g; const d = norma(menos(om, g.p)); return { R: base(d, gira(c.tronco.R, [0, 0, 1])), p: g.p };
}
export const katana = { slot: 'mao', pega: 1, monta: c => {
  const b = fio(c), v0 = liso(c, VT[0]), v1 = liso(c, VM[0]), fi = c.mat(P.fita), fe = c.mat(P.fita, 'normal', { teto: 2 }), giz = c.mat(P.giz), L = 46;
  c.torno(b, [[-9, .1, .1, 2], [-8.9, 1.9, 1.9, 2], [4, 1.8, 1.8, 2], [4.1, .1, .1, 2]], { mat: fi, g: 'cabo', lados: 10, pinta: (u, v) => (v * 6 + u * 1.2 + 4) % 1 < .3 ? fe : undefined });
  c.torno(b, [[3.6, .1, .1, 3], [3.7, 4.4, 4.4, 3], [5.2, 4.4, 4.4, 3], [5.4, 2.8, 2.8, 2], [8, 2.6, 2.6, 2], [8.1, .1, .1, 2]], { mat: giz, g: 'guarda', lados: 14, pinta: (u, v) => v > .5 && v < .7 ? c.mat(P.forro) : undefined });
  // é um letreiro em forma de lâmina: costas de acrílico escuro, tubo aceso no fio e braçadeiras segurando
  const cv = y => -.0042 * (y - 8) ** 2, ac = c.mat('#3a2a86', 'couro'), pts = [8, 20, 32, 44, L + 6].map(y => [cv(y), y, 0]); c.tubo(b, pts, [[0, 3.2, 1], [.86, 3, 1], [1, .4, .6]], { mat: ac, g: 'costas', lados: 8, n: 4, ref: [1, 0, 0] });
  c.tubo(b, [8, 20, 32, 42, L + 1, L + 5.4].map((y, i) => [cv(y) + (i > 3 ? [0, 0, 0, 0, 2, .2][i] : 2.5), y, 0]), [[0, 1.9], [.95, 1.9], [1, 1]], { mat: v0, g: 'lamina', lados: 10, pinta: (u, v, i, Q) => Q.base.nz[i] > .84 ? v1 : undefined });
  for (const y of [15, 29, 42]) c.bola(b, [cv(y) + .6, y, 0], [3.6, 1.2, 2.2], { mat: giz, g: 'bracadeira' });
  // fio com a tomada que ninguém liga
  const B = c.bal, w = sin(fase(c) * 2 * PI), p0 = vai(b, [0, -9, 0]), q = d => soma(p0, d); c.tubo(null, [p0, q([2, -6, 0]), q([4 + B[0] + w * .6, -14, 1 + B[2]]), q([2 + B[0] * 1.8 + w, -22, 2 + B[2] * 1.6])], [[0, .75], [1, .75]], { mat: c.mat(P.forro), g: 'cordao', lados: 5 });
  const u = { R: c.raiz.R, p: q([2 + B[0] * 1.8 + w, -24, 2 + B[2] * 1.6]) }; c.bola(u, [0, 0, 0], [2, 2.4, 1.8], { mat: giz, g: 'tomada' }); for (const s of [-1, 1]) c.bola(u, [s * .9, -3, 0], [.6, 1.3, .6], { mat: c.mat('#c4cbe4', 'metal'), g: 'tomada2' });
}, frente(im, x, y, t, b, op) { // clarão em volta do vidro
  if (!im.vela || op.obj === 0) return; const f = acha({ __proto__: b }, op, x, y);
  void f; const p = op.pose && typeof op.pose === 'object' ? op.pose : pose(op.anim, op.quadro | 0); if (p.obj) return;
  const g = b.P, s = seg(p); b.esqueleto(palco, s, { giro: (op.giro || 0) + (p.vira || 0), pos: [p.dx || 0, 0, 0] }); b.P = g; const F = fio(b), A = f(vai(F, [0, 8, 0])), Z = f(vai(F, [0, 50, 2.4])), dx = Z[0] - A[0], dy = Z[1] - A[1], LL = dx * dx + dy * dy || 1, R = 11, on = [n32(VT[0]), n32(VM[0])];
  for (let j = min(A[1], Z[1]) - R; j <= max(A[1], Z[1]) + R; j++) for (let i = min(A[0], Z[0]) - R; i <= max(A[0], Z[0]) + R; i++) { if (i < 0 || j < 0 || i >= im.w || j >= im.h) continue; const q = j * im.w + i, v = im.p[q]; if (v === on[0] || v === on[1]) continue; if (!(v >>> 24)) continue; const h = max(0, min(1, ((i - A[0]) * dx + (j - A[1]) * dy) / LL)), d = hypot(i - A[0] - h * dx, j - A[1] - h * dy); if (d < R) im.p[q] = mistura(v, P.neon, d < 4 ? .34 : d < 7 ? .2 : .09); }
}, mini: { anim: 'heroi', x: 13, y: 60, esc: .8, giro: -.6 } };
const seg = p => { const g = 'gD', f = p[g], r = { ...p, gD: 'segura' }; if (f === 'segura') return p; if (f === 'some') Object.assign(r, { mD: [16, 7, 11], cD: [1, -.4, -.4] }); else if ((f || 'solta') === 'solta' && p.mD[1] < 0) Object.assign(r, { mD: [17, 3, 9], cD: [.7, -.4, -1] }); r.dD = [-.05, -.1, 1]; r.vD = [.3, 1, .24]; return r; };

/* ---------- pulseira ---------- */
const NUM = ['xxxx.xx.xx.xxxx', '.x.xx..x..x.xxx', 'xxx..xxxxx..xxx', 'xxx..x.xx..xxxx', 'x.xx.xxxx..x..x', 'xxxx..xxx..xxxx', 'xxxx..xxxx.xxxx', 'xxx..x..x..x..x', 'xxxx.xxxxx.xxxx', 'xxxx.xxxx..xxxx'], VISOR = '#2a1b6a';
const digitos = n => { const s = String(n).padStart(2, '0'); return [0, 1, 2, 3, 4].map(j => NUM[+s[0]].slice(j * 3, j * 3 + 3) + '.' + NUM[+s[1]].slice(j * 3, j * 3 + 3)); };
const lugar = c => { const l = c.lado.E, R = l.ante.R, r = c.med.br * .8 + 2.3; return { b: l.ante, n: [R[6], R[7], R[8]], r }; };
export const pulseira = { slot: 'pulso', monta: c => {
  const { b, n, r } = lugar(c), te = liso(c, VISOR), A = liso(c, P.neon), pl = c.mat(P.janela), bri = liso(c, '#e8ffff'); c.torno(b, [[1.6, r - 1.2, r - 1.2], [2, r, r], [8.4, r + .5, r + .5], [8.8, r - .8, r - .8]], { mat: pl, g: 'pulso', lados: 14, pinta: (u, v) => v < .1 || v > .9 ? bri : undefined });
  const t = c.escuro ? 0 : new Date().getHours(), s = ['KKKKKKKKK', ...digitos(t).map(l => 'K' + l.replace(/\./g, 'K').replace(/x/g, 'A') + 'K'), 'KKKKKKKKK']; c.decalque({ osso: b, pos: [n[0] * r, 5.2, n[2] * r], n, sprite: s, mats: { K: te, A }, em: ['pulso'], reto: 1, folga: 6, tan: [b.R[0], b.R[1], b.R[2]], min: .1 });
}, frente(im, x, y, t, b, op) { // hora e minuto se revezam
  const f = acha(b, op, x, y), { b: o, n, r } = lugar(b), [X, Y] = f(vai(o, [n[0] * r, 5.2, n[2] * r])), T = n32(VISOR), A = n32(P.neon), H = new Date(), N = digitos(t % 4 < 2.4 ? H.getHours() : H.getMinutes()), p = im.p; let x0 = 1e9, y0 = 1e9; for (let j = -7; j < 8; j++) for (let i = -7; i < 8; i++) { const a = X + i, c = Y + j; if (a < 0 || c < 0 || a >= im.w || c >= im.h) continue; const v = p[c * im.w + a]; if (v === T || v === A) { p[c * im.w + a] = T; if (a < x0) x0 = a; if (c < y0) y0 = c; } } if (x0 > 1e8) return; N.forEach((l, j) => [...l].forEach((v, i) => { const q = (y0 + 1 + j) * im.w + x0 + 1 + i; if (v === 'x' && p[q] === T) p[q] = A; }));
}, mini: { x: -19, y: 48, esc: 2, giro: .1 } };

export default { 'nt-jaqueta': jaqueta, 'nt-calca': calca, 'nt-tenis': tenis, 'nt-visor': visor, 'nt-cabelo': pontas, 'nt-mascara': mascara, 'nt-mochila': mochila, 'nt-katana': katana, 'nt-pulseira': pulseira };
