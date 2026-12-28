// Dragon Master: pose, aura, chegada, comemoração, subida de nível e moldura. Uma coisa se mexe por vez, nada pisca.
import { junta, QUADROS, P, vivo, chaves, CINT, AGACHA } from '../../boneco/poses.js';
import { RITMO } from '../../boneco/index.js';
import { OBJ } from '../../boneco/objetos.js';
import { filho, rot, vai } from '../../boneco/motor.js';
import { Tela, lim, cor, mistura, forma, borda } from '../../mundo/tela.js';
import { poeTitulo } from '../../mundo/letra.js';
import { escama } from './escama.js';
import broa, { cabecona } from './pet.js';
const { sin, cos, min, max, floor, round, PI, hypot, sqrt } = Math, TAU = PI * 2, t01 = (k, a, b) => lim((k - a) / (b - a), 0, 1), suave = k => k * k * (3 - 2 * k), sai = k => 1 - (1 - k) ** 3, pico = (k, a, b) => k < a || k > b ? 0 : sin((k - a) / (b - a) * PI);
const FOGO = ['#fff3c8', '#ffd98a', '#ff8a5c', '#f28bb0'];

/* ---------- pose: topo da montanha ---------- */
const TOPO = P({ q: [3, -.8, 0], qr: [0, -.1, -.08], t: [-.1, -.04, .1], c: [-.12, .2, -.04], ...CINT, mD: [15, 7.6, 3.4], cD: [1, .1, -.5], gD: 'punho', dD: [-.8, -.35, .5], vD: [0, -.3, -1], pE: [11.4, 10, .34, 0, 13], jE: [.2, .5, 1], pD: [8.6, -1.6, .42], ex: 'confia' }), VE = { ...TOPO, c: [.16, -.34, .05], t: [-.04, -.1, .08], olhar: [-1, 1], ex: 'sorri' };
junta({ 'dm-pose': (q, n) => ({ ...vivo(chaves(q, n, [[0, TOPO], [16, TOPO], [19, VE], [29, VE], [32, TOPO]]), q % 12, 12), obj: 'dm-pedra', ave: q }) }); QUADROS['dm-pose'] = 36; RITMO['dm-pose'] = 6;
OBJ['dm-pedra'] = (c, b, p) => {
  const R = c.raiz, X = -11.6, m = c.mat('#9a86a8', 'normal', { contraste: 1.1 }), l = c.mat('#d4c2d8'), mu = c.mat('#7ea084'); c.torno(filho(R, [X, 0, 11], rot(0, .3, 0)), [[0, 14, 13, 3], [3, 14.4, 13.4, 3], [8, 12.4, 11.6, 2.8], [11.4, 10.4, 9.6, 2.6], [12.8, 9, 8.2, 2.6], [12.9, .1, .1]], { mat: m, g: 'pedra', lados: 11, rel: (u, v) => 1 + .05 * sin(u * 25 + v * 5), k: 'dmp', pinta: (u, v) => v > .84 ? (u > .1 && u < .34 ? mu : l) : (u * 5 + v * 2 + 9) % 1 < .07 && v < .7 ? c.mat('#6a5680') : undefined }); c.bola(R, [X - 13, 2.6, 15], [5, 3.6, 4.4], { mat: m, g: 'pedra2' });
  // passarinho: chega, pousa no pé, olha para os dois lados e vai
  const q = p.ave ?? 20; if (q < 12 || q > 33) return; const v = q < 17 ? 1 - suave((q - 12) / 5) : q > 30 ? suave((q - 30) / 4) : 0, S = q > 30 ? -1 : 1, bi = v > 0, f = vai(c.lado.E.pe, [0, 12.4, 13]), o = { R: rotY(R.R, q > 22 && q < 26 ? 1.1 : -.5), p: [f[0] - v * 26 * S, f[1] + v * 34 + (q === 21 || q === 27 ? 1.4 : 0), f[2]] }, A = c.mat('#5a9ad8'), B = c.mat('#fcebd9'), D = c.mat('#2f5f9c');
  c.bola(o, [0, 0, 0], [3, 2.9, 3.6], { mat: A, g: 'ave', pinta: (u, w) => w < .4 ? B : undefined }); c.bola(o, [0, 3.4, 1.8], [2.4, 2.3, 2.3], { mat: A, g: 'ave' }); c.mecha(o, [[0, 3, 3.6], [0, 2.6, 6.6]], 1.1, 1, { mat: c.mat('#ffc244'), g: 'bico' }); c.mecha(o, [[0, 0, -2], [0, 1.4, -7.4]], 1.6, .5, { mat: D, g: 'cauda' }); for (const s of [-1, 1]) { c.mecha(o, bi ? [[s * 2, 1, 0], [s * 6, q & 1 ? 5 : -1.4, -1], [s * 9, q & 1 ? 7 : -3.4, -2]] : [[s * 2.6, 1, 1.4], [s * 2.8, -.4, -3.4]], 1.8, .4, { mat: D, g: 'asinha' + s }); c.decalque({ osso: o, pos: [s * 1.5, 3.8, 3.6], n: [s * .7, 0, .7], sprite: ['K'], mats: { K: c.mat('#2a1240', 'chapado') }, em: ['ave'], reto: 1 }); }
};
const rotY = (R, a) => filho({ R, p: [0, 0, 0] }, [0, 0, 0], rot(0, a, 0)).R;
/* ---------- fogo ---------- */
// gota de fogo: base redonda, ponta que chicoteia. q = 0..3 camadas de fora para dentro
const gota = (T, x, y, h, r, inc, f, c) => { for (let j = 0; j < h; j++) { const v = j / h, w = r * (v < .28 ? sqrt(1 - (1 - v / .28) ** 2 * .8) : (1 - (v - .28) / .72) ** .8), d = inc * v ** 1.7 + sin(v * 4.2 - f) * v * r * .42, A = round(x + d - w), B = round(x + d + w); for (let i = A; i < B; i++) T.px(i, y - j, c); } };
const labareda = (T, G) => { for (const [a, k, l] of [[3, 1.24, 1.12], [2, 1, 1], [1, .66, .74], [0, .34, .46]]) for (const [x, y, h, r, inc, f, max0 = 3] of G) if (a <= max0) gota(T, round(x), round(y - (3 - a) * .4), h * l, r * k, inc * l, f, FOGO[a]); };
/* ---------- aura: roda de fogo manso no chão, que sobe e desce devagar ---------- */
const roda9 = (T, x, y, t, frente) => { const G = []; for (let i = 0; i < 11; i++) { const a = i / 11 * TAU + .3, s = sin(a); if (s > 0 !== frente) continue; const h = 15 + sin(t * 1.5 + i * 1.9) * 3.4; G.push([x + cos(a) * 33, y + 1 + s * 7, h, 4.4, cos(a) * 2, t * 1.8 + i * 2, 3]); } G.sort((a, b) => a[1] - b[1]); labareda(T, G); };
const aura = { atras: (T, x, y, t = 0) => roda9(T, x, y, t, false), frente: (T, x, y, t = 0) => roda9(T, x, y, t, true) };

/* ---------- chegada: desce pendurada na Broa, que solta e vai embora ---------- */
const CAI = P({ q: [0, 2, 0], t: [-.06, 0, .06], c: [.1, 0, -.06], mE: [27, 34, -4], mD: [28, 30, -4], cE: [1, -.4, 0], cD: [1, -.4, 0], gE: 'aberta', gD: 'aberta', pE: [10, -6, .4, .6, 6], pD: [9, 4, .3, .3, 10], ex: 'riso' }), POUSA = P({ ...AGACHA, q: [0, -13, -2], c: [-.3, .1, 0], mE: [24, 8, 4], mD: [13, -8, 14], gD: 'punho', ex: 'confia' });
junta({ 'dm-chega': (q, n) => chaves(q, n, [[0, CAI], [6, CAI], [7, POUSA], [8.4, POUSA], [10.6, P({ q: [0, -.6, 0], mE: [14.4, 5.4, 3], cE: [1, .1, -.5], gE: 'punho', ex: 'confia' })], [19, P({ q: [0, -.6, 0], mE: [14.4, 5.4, 3], cE: [1, .1, -.5], gE: 'punho', ex: 'confia' })]], 0) }); QUADROS['dm-chega'] = 20; RITMO['dm-chega'] = 12;
const desce = k => round(-190 * (1 - sai(t01(k, 0, .5))));
const entrada = { dur: 1.2, anim: 'dm-chega', gente: k => ({ anim: 'dm-chega', dy: desce(k) }),
  roteiro(T, { fase, k, t, x, y, luz = LUZ }) { if (fase !== 'frente' || k > .97) return; const s = t01(k, .48, .97); broa.pinta(T, round(x + s * s * 46), y - 112 + desce(k) - round(s * s * 170), { anim: 'anda', t, estagio: 1, giro: .5, luz, efeitos: 0 }); } };

/* ---------- asa enorme em 2D, para fechar em volta da pessoa. ab 0 fechada, 1 aberta ---------- */
const asas = new Map();
function asona(ab) {
  const k = round(ab * 9); let t = asas.get(k); if (t) return t; ab = k / 9; const W = 96, H = 170; t = new Tela(W, H); const J = (u, v) => [4 + u * (30 + ab * 58), v], om = J(0, 96), co = J(.55, 40 - ab * 26), P = [om, [co[0] - 4, co[1], 1], [co[0] + 4, co[1] - 2, 1], [J(.8, 0)[0], 34 + ab * 4], [...J(1, 84 - ab * 30), 1], [...J(.74, 100 - ab * 22)], [...J(.72, 142 - ab * 26), 1], [...J(.42, 128 - ab * 14)], [...J(.3, 164 - ab * 28), 1], [...J(.1, 134 - ab * 14)]], m = forma(t, P), C = ['#8a2f56', '#c8506a', '#ff8a5c', '#ffb07c', '#f7b7cf'];
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (m[y * W + x]) { const d = hypot(x - co[0], y - co[1]), v = d / 110, [p] = escama(x / 9 + 9, y / 8); t.p[y * W + x] = cor(C[lim(floor(1.4 + v * 3.2), 1, 4)]); if (p === 0 && v < .8) t.p[y * W + x] = mistura(t.p[y * W + x], C[0], .22); } const b = borda(m, W); for (let i = 0; i < b.length; i++) if (b[i]) t.p[i] = cor('#5a1f44');
  const osso = (a, b2, r0, r1) => { for (let i = 0; i <= 40; i++) { const u = i / 40, r = r0 + (r1 - r0) * u, X = a[0] + (b2[0] - a[0]) * u + sin(u * PI) * 2, Y = a[1] + (b2[1] - a[1]) * u; t.disco(X, Y, r + 1, r + 1, '#17505c'); } for (let i = 0; i <= 40; i++) { const u = i / 40, r = r0 + (r1 - r0) * u, X = a[0] + (b2[0] - a[0]) * u + sin(u * PI) * 2, Y = a[1] + (b2[1] - a[1]) * u; t.disco(X, Y, r, r, '#3f9f8c').disco(X - .8, Y - .8, r * .5, r * .5, '#8fe0bc'); } }; osso(co, P[4], 2.4, 1); osso(co, P[6], 2.4, 1); osso(co, P[8], 2.4, 1); osso(om, co, 5, 3.4); t.disco(co[0] + 1, co[1] - 5, 2.4, 5, '#5a2436').disco(co[0] + 1, co[1] - 5, 1.6, 4.2, '#fff0d8'); asas.set(k, t); return t;
}
const poeAsas = (T, x, y, ab, junto) => { const a = asona(ab), dx = round(junto); T.cola(a, x + 2 - dx, y - 150); T.cola(a, x - 2 - a.w + dx, y - 150, { espelha: 1 }); };

/* ---------- comemoração: passos de dança, aponta para o céu e a Broa vem dar uma lambida ---------- */
const E1 = P({ q: [-3, -2, 0], qr: [0, .2, .06], t: [-.04, .1, -.1], c: [0, -.1, .08], mE: [14, 5, 5], cE: [1, .1, -.5], gE: 'punho', mD: [25, 34, 8], cD: [1, -.5, .1], gD: 'aberta', pE: [10, 0, .4], pD: [11, 1, .5], ex: 'riso' }), roda = a => ({ ...E1, mD: [22 + cos(a) * 7, 22 + sin(a) * 15, 9 + sin(a) * 5], t: [-.02, .1 + cos(a) * .1, -.1] }), BATE = P({ q: [2, 0, 0], t: [.02, 0, .12], c: [-.04, 0, -.1], mE: [24, 14, 6], mD: [24, 14, 6], cE: [1, .2, 0], cD: [1, .2, 0], gE: 'punho', gD: 'punho', pD: [10, 6, .4, -.2, 16], jD: [.5, .4, 1], pE: [9, 0, .4], ex: 'foco' }), BAQUE = P({ ...BATE, q: [0, -6, 0], pD: [12, 4, .5], mE: [22, 4, 4], mD: [22, 4, 4], ex: 'riso' }), CEU = P({ q: [-2, -1, 0], qr: [0, 0, .06], t: [-.1, 0, -.12], c: [-.3, .1, .06], ...CINT, mD: [24, 46, 6], cD: [1, 0, -.2], gD: 'aponta', dD: [-.1, 1, 0], pE: [11, 2, .5], pD: [10, -1, .4], ex: 'riso' }), LAMBE = P({ q: [-5, -2, 0], qr: [0, 0, .1], t: [0, .1, .22], c: [.04, .2, .34], mE: [22, 20, 4], mD: [17, 18, 12], cE: [1, 0, 0], cD: [1, .1, 0], gE: 'aberta', gD: 'aberta', pE: [13, 2, .5], pD: [7, -1, .3], ex: 'feliz' });
junta({ 'dm-danca': (q, n) => chaves(q, n, [[0, roda(1)], [2, roda(3)], [4, roda(5.2)], [6, BATE], [7, BAQUE], [9, CEU], [13, CEU], [15, LAMBE], [23, LAMBE]], 0) }); QUADROS['dm-danca'] = 25; RITMO['dm-danca'] = 11;
const LUZ = { ambiente: '#C4C8E4', chave: { cor: '#FFF0D4', dir: [-.6, .7, .45], forca: 1.05 }, aro: { cor: '#F7B7CF', dir: [.8, .4, -.5] } };
const festa = { dur: 2.2, anim: 'dm-danca', gente: k => ({ anim: 'dm-danca', dx: -round(pico(k, .62, .82) * 4) }),
  roteiro(T, { fase, k, t, x, y, luz = LUZ }) {
    if (fase !== 'frente' || k < .38) return; const e = suave(t01(k, .38, .56)) * (1 - suave(t01(k, .92, 1))), l = suave(t01(k, .6, .68)), X = round(x + 128 - e * 66 - l * 14), Y = round(y - 74 - l * 14), g = cabecona(luz, { giro: -.62, esc: 1.9, inc: .06, olho: 'feliz', boca: l > 0 ? 'ri' : 'quieta', tomba: l * .14 }); T.cola(g, X + g.x, Y + 58 + g.y); if (l <= 0) return;
    const u = (1 - cos((k - .62) / .32 * TAU)) / 2, L = 25 * l, yy = Y + 14 - u * 20, P2 = (f, d) => { for (let i = 0; i < L; i++) { const v = i / L, r = 3.8 + sin(v * PI) * 1.4; f(X - 28 - i, Y + 17 + (yy - Y - 17) * v, r); } }; P2((a, b, r) => T.disco(a, b, r + 1, r + 1, '#7a1f4a')); P2((a, b, r) => T.disco(a, b, r, r, '#ff7a94').disco(a, b - 1, r * .5, r * .4, '#ffb0bc'));
  },
  /* ---------- nível: as asas abrem atrás, com o número em cima ---------- */
  nivel: { dur: 2.2, anim: 'vitoria', gente: k => ({ anim: k < .16 ? 'heroi' : 'vitoria' }),
    roteiro(T, { fase, k, x, y, nivel }) { const a = sai(t01(k, .12, .42)), f = suave(t01(k, .88, 1)); if (fase === 'atras') { if (k > .12 && k < .98) poeAsas(T, x, y, a * (1 - f), 14 * (1 - a) + f * 30); return; }
      if (k > .3 && k < .97) poeTitulo(T, String(nivel ?? 1), x, y - 168 + round((1 - sai(t01(k, .3, .45))) * 10), l => l < 5 ? '#ffd98a' : l < 10 ? '#ffb45c' : '#ff8a5c', { meio: 1, borda: '#5a1f44', inclina: 0 }); } },
};

/* ---------- moldura: o rabo é o fio verde-jade; a dragoa dorme no canto ---------- */
const fio = (T, x, y, w, h, r, g, c) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { if (i > r && i < w - r && j > g && j < h - g - 1) { i = w - r - 1; continue; } const a = max(r - i, i - (w - 1 - r), 0), b = max(r - j, j - (h - 1 - r), 0), d = a && b ? r - hypot(a, b) : min(i, j, w - 1 - i, h - 1 - j); if (d > -.5 && d < g - .5) T.px(x + i, y + j, c); } };
const CARA = [
  '...k.........k...',
  '..kck...o...kck..',
  '..kckk.oao.kkck..',
  '...kclkoyokbck...',
  '...kkbloaolbkk...',
  '..kblllboblllbk..',
  '.kblllbbbbblllbk.',
  '.kbbbbbbbbbbbbbk.',
  '.kekkkebbbekkkek.',
  '.keekeccccceekek.',
  'kekeccccccccceke.',
  '.kecckcccccckcek.',
  '.kecccccccccccek.',
  '..kccckkckkcccdk.',
  '...kddddcddddk...',
  '....kkkkkkkkk....'], CR = { k: '#17404e', e: '#2e8f8a', b: '#4fb79a', l: '#8fe0b8', c: '#fcebd9', d: '#e4bca8', o: '#e05c52', a: '#ff8a5c', y: '#ffd98a' };
const moldura = { borda: 12, pinta(T, x, y, w, h) { fio(T, x + 4, y + 4, w - 8, h - 8, 8, 2, '#3fa58f'); T.mapa(x + w - 22, y + h - 18, CARA, CR); } };

export default { 'dm-pose': { anim: 'dm-pose' }, 'dm-aura': aura, 'dm-entrada': entrada, 'dm-festa': festa, 'dm-moldura': moldura };
