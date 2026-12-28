// Dark Dimension: pose, aura, entrada, comemoração, nível e moldura. Uma coisa se mexe por vez e nada pisca.
import { junta, QUADROS, P, vivo, chaves } from '../../boneco/poses.js';
import { RITMO } from '../../boneco/index.js';
import { bayer } from '../../mundo/tela.js';
import { CEU, ceuDe } from './vidro.js';
import { CONT, beira } from './roupas.js';
const { min, max, round, floor, PI, hypot } = Math, lim = (v, a = 0, b = 1) => max(a, min(b, v)), suave = k => k * k * (3 - 2 * k), sobe = (k, a, b) => suave(lim((k - a) / (b - a)));

/* ---------- pose: meio de costas, o rosto vem devagar, segura... e espirra ---------- */
const COSTAS = P({ vira: PI - .95, q: [-3, -.8, 0], qr: [0, .06, .12], t: [-.03, .1, -.1], c: [.06, 1.9, .02], mE: [15, .6, 4], cE: [1, 0, -.6], gE: 'some', mD: [22, 4, 2], cD: [1, -.1, -.5], gD: 'solta', pE: [8, -1, .3], pD: [10.6, 4, .6], ex: null });
const OLHA = { ...COSTAS, c: [-.1, 3.3, .1], ex: 'confia' }, VEM = { ...OLHA, c: [-.24, 3.3, .06], t: [-.12, .1, -.1], ex: 'boceja' }, ATCHIM = { ...OLHA, c: [.3, 3.2, .02], t: [.14, .1, -.06], q: [-3, -2.6, 0], ex: 'sopra' }, PRONTO = { ...OLHA, c: [.02, 3.3, -.04], ex: 'piscadela' };
junta({ 'dd-pose': (q, n) => vivo(chaves(q, n, [[0, COSTAS], [6, COSTAS], [16, OLHA], [32, OLHA], [36, VEM], [38, ATCHIM], [40, ATCHIM], [43, PRONTO], [50, PRONTO], [52, OLHA]]), q % 10, 10) }); QUADROS['dd-pose'] = 60; RITMO['dd-pose'] = 8;

/* ---------- comemoração: a noite sobe pelo corpo, abre as asas e desce ---------- */
const borda = (im, i) => { const { w, p } = im, x = i % w; return !p[i - 1] || !p[i + 1] || !p[i - w] || !p[i + w] || !x || x === w - 1; };
const festa = {
  dur: 1.8, anim: 'heroi', gente: () => ({ anim: 'heroi' }),
  roteiro(T, { fase, k, x, y, palco }) {
    const cobre = sobe(k, .04, .3) - sobe(k, .72, .98), abre = sobe(k, .3, .5) - sobe(k, .6, .74); if (cobre <= 0) return;
    if (fase === 'atras') { if (abre < .03) return; const e = .5 + abre * .5, X0 = 3, Y0 = y - 71; for (const s of [-1, 1]) for (let j = -50; j < 38; j++) for (let i = 0; i < 66; i++) { const a = i / (e * (.3 + .7 * abre)), b = -j / e; if (!dentro(a, b)) continue; const X = round(x + s * (X0 + i)), Y = Y0 + j, d = beira(a, b); T.px(X, Y, d < 1.5 ? '#c09bff' : CEU[ceuDe(X - x, Y - y, 0)]); } return; }
    const im = palco?.im0; if (!im?.w) return; const { w, h, p } = im, corte = h * (1 - cobre) - 3; for (let i = 0; i < p.length; i++) { if (!p[i]) continue; const a = i % w, b = i / w | 0, d = b - corte; if (d < 6 && d / 6 < bayer(a, b)) continue; const X = x + im.x + a, Y = y + im.y + b; T.px(X, Y, borda(im, i) ? '#c09bff' : CEU[ceuDe(X - x, Y - y, 0)]); }
    if (cobre > .97) for (const s of [-1, 1]) for (let j = 0; j < 4; j++) for (let i = 0; i < 5; i++) if ((i && i < 4) || (j && j < 3)) T.px(x + 2 + s * 8 - 2 + i, y - 92 + j, '#fff6dc'); // sobram os olhos
  },
  nivel: { // uma lua sobe devagar atrás da pessoa e traz o número
    dur: 2.2, gente: () => ({ anim: 'heroi' }),
    roteiro(T, { fase, k, x, y, nivel = 1 }) {
      if (fase !== 'atras') return; const v = sobe(k, 0, .5), some = 1 - sobe(k, .88, 1), S = String(nivel).slice(0, 3), R = 31, Y = round(y - 74 - v * 78), X = x; if (some <= 0) return;
      for (let j = -R - 1; j <= R + 1; j++) for (let i = -R - 1; i <= R + 1; i++) { const d = hypot(i + .5, j + .5); if (d > R + 1 || some <= bayer(i & 3, j & 3)) continue; const q = i * .5 + j * .62; T.px(X + i, Y + j, d > R - .4 ? '#6a4fa8' : q > R * .52 + bayer(i & 3, j & 3) * 4 ? '#dcc6c8' : d > R - 2.6 && q < 0 ? '#fffbea' : '#f4e9c8'); }
      const L = S.length > 2 ? 2 : 3, W = S.length * 5 * L + (S.length - 1) * L; [...S].forEach((c, n) => NUM[c].forEach((l, j) => [...l].forEach((o, i) => { if (o !== '#' || some < 1 && some <= bayer(i, j)) return; const a = X - (W >> 1) + n * 6 * L + i * L, b = Y - (7 * L >> 1) - 5 + j * L; T.ret(a, b, L, L, '#5a3f8f'); })));
    },
  },
};
const NUM = { 0: ['.###.', '#...#', '#...#', '#...#', '#...#', '#...#', '.###.'], 1: ['..#..', '.##..', '..#..', '..#..', '..#..', '..#..', '.###.'], 2: ['.###.', '#...#', '....#', '..##.', '.#...', '#....', '#####'], 3: ['####.', '....#', '....#', '.###.', '....#', '....#', '####.'], 4: ['#...#', '#...#', '#...#', '#####', '....#', '....#', '....#'], 5: ['#####', '#....', '####.', '....#', '....#', '#...#', '.###.'], 6: ['.###.', '#....', '#....', '####.', '#...#', '#...#', '.###.'], 7: ['#####', '....#', '...#.', '..#..', '..#..', '..#..', '..#..'], 8: ['.###.', '#...#', '#...#', '.###.', '#...#', '#...#', '.###.'], 9: ['.###.', '#...#', '#...#', '.####', '....#', '....#', '.###.'] };
const dentro = (x, y) => { let r = false; for (let i = 0, j = CONT.length - 1; i < CONT.length; j = i++) { const [a, b] = CONT[i], [c, d] = CONT[j]; if ((b > y) !== (d > y) && x < (c - a) * (y - b) / (d - b) + a) r = !r; } return r; };

/* ---------- aura do avesso: a sombra da pessoa fica atrás dela e, de vez em quando, acena sozinha ---------- */
const sombras = new WeakMap(), sombra = (b, anim, quadro, giro) => {
  let G = sombras.get(b); if (!G) sombras.set(b, G = new Map()); const g = round(giro * 5), k = anim + quadro + '|' + g; let L = G.get(k); if (L) return L; if (G.size > 40) G.clear();
  const im = b.quadroEm(232, 236, 116, 196, { anim, quadro, giro: g / 5, pisca: false, obj: 0 }), { w, h, p } = im; L = []; for (let y = 2; y < h - 2; y++) for (let x = 2; x < w - 2; x++) { const i = y * w + x; if (p[i]) L.push(x - 116, y - 196, p[i - 1] && p[i + 1] && p[i - w] && p[i + w] ? 0 : 1); } G.set(k, L); return L;
};
const aura = { atras(T, x, y, t, b, op) { const c = t % 9 - 3, L = c > 0 && c < 4 ? sombra(b, 'aceno', floor(c * 4) % (QUADROS.aceno || 8), op.giro || 0) : sombra(b, 'parado', 0, op.giro || 0); for (let i = 0; i < L.length; i += 3) T.vela(x + 24 + L[i], y - 3 + L[i + 1], L[i + 2] ? '#9a70ec' : '#8a68d4', L[i + 2] ? .7 : .3); } };

/* ---------- entrada: a poça abre, a pessoa sobe de dentro dela ---------- */
const entrada = { dur: 1.2, gente: k => k < .84 ? { some: 1, anim: 'heroi' } : { anim: 'heroi' },
  roteiro(T, { fase, k, x, y, palco }) {
    if (fase === 'atras') { const r = sobe(k, 0, .22) - sobe(k, .84, 1); if (r <= .02) return; T.disco(x, y, 34 * r, 7 * r, '#a274f0').disco(x, y, 33 * r - 1, 6.2 * r - .4, '#4a2f8c'); return; }
    const im = palco?.im0; if (!im?.w || k >= .84) return; const { w, h, p } = im, desce = round((1 - sobe(k, .16, .82)) * (h + 4)); for (let b = 0; b < h; b++) { const Y = y + im.y + b + desce; if (Y > y + 3) break; for (let a = 0; a < w; a++) if (p[b * w + a]) T.px(x + im.x + a, Y, p[b * w + a]); }
  } };

/* ---------- moldura: um fio liso e o corvo pousado no canto ---------- */
const PASSARO = ['....KKKK.....', '...KPPPPK....', '..KPLKPPPK...', 'BBBKPPPPPK...', '.BBKPPPPSPKK.', '...KPPPSSSSPK', '...KPPSSSSSSK', '....KPPSSSKK.', '.....KKKKK...', '......B.B....'];
const moldura = { borda: 5, pinta(T, x, y, w, h) {
  const R = min(9, w >> 2), fio = (i, j) => { const a = min(i, w - 1 - i), b = min(j, h - 1 - j); return a < R && b < R ? R - hypot(R - a - .5, R - b - .5) : min(a, b); };
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { if (i > R && i < w - R - 1 && j > R && j < h - R - 1) { i = w - R - 2; continue; } const d = fio(i, j); if (d >= 0 && d < 2.6) T.px(x + i, y + j, '#9a70ec'); }
  if (w > 40) T.mapa(x + w - 21, y + h - 12, PASSARO, { K: '#2a1458', P: '#8a63e0', S: '#6a48bc', L: '#ffffff', B: '#ffb0c8' });
} };

export default { 'dd-pose': { anim: 'dd-pose' }, 'dd-aura': aura, 'dd-entrada': entrada, 'dd-festa': festa, 'dd-moldura': moldura };
