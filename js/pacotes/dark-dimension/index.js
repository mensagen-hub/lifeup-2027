// Dark Dimension: letreiro e capa. Leve: a capa busca o resto só quando alguém pede.
import { Tela, cor } from '../../mundo/tela.js';
const { abs, min, max, round } = Math, W = 150, H = 44, K = '#2a1458', COR = '#b58cff', LUZ = '#efe4ff';
// letras de forma simples e larga: cada uma diz se o ponto (i, j) é tinta. s = grossura do traço
const perto = (i, a, s) => abs(i - a) < s / 2, canto = (i, j, w, h) => min(i, w - 1 - i) + min(j, h - 1 - j), caixa = (i, j, w, h, s, z, c) => { const q = canto(i, j, w, h); return q >= c && (i < s || i >= w - s || j < z || j >= h - z || q < c + z); };
// s = traço em pé, z = traço deitado
const LETRA = {
  D: (i, j, w, h, s, z) => i < w / 2 ? i < s || j < z || j >= h - z : caixa(i, j, w, h, s, z, 4), O: (i, j, w, h, s, z) => caixa(i, j, w, h, s, z, 3), I: () => true,
  A: (i, j, w, h, s, z) => { const q = min(i, w - 1 - i) + j; return q >= 4 && (i < s || i >= w - s || j < z || perto(j, round(h * .62), z) || q < 4 + z); },
  R: (i, j, w, h, s, z) => { const m = round(h * .65); return i < s || (j < m && (i < w / 2 ? j < z || j >= m - z : caixa(i, j, w, m, s, z, 3))) || (j >= m && i < w && perto(i, w * .5 + (j - m) / (h - m) * (w * .5 - s / 2), s * 1.35)); },
  K: (i, j, w, h, s) => i < s || perto(i, s + abs(j - (h - 1) / 2) / ((h - 1) / 2) * (w - s * 1.6), s * 1.5), E: (i, j, w, h, s, z) => i < s || j < z || j >= h - z || (perto(j, (h - 1) / 2, z) && i < w - 2),
  N: (i, j, w, h, s) => i < s || i >= w - s || perto(i, s / 2 + j / (h - 1) * (w - 1 - s), s * 1.3), M: (i, j, w, h, s) => i < s || i >= w - s || (j < h * .72 && perto(min(i, w - 1 - i), s / 2 + j / (h * .72) * (w / 2 - s / 2), s * 1.2)),
  S: (i, j, w, h, s, z) => { const m = (h - 1) / 2; return (j < z && i > 1) || (j >= h - z && i < w - 2) || (perto(j, m, z) && i > 0 && i < w - 1) || (j < m && i < s && j > 1) || (j > m && i >= w - s && j < h - 2); },
};
const LINHAS = [['DARK', { D: 21, A: 21, R: 21, K: 21 }, 6, 17, 5, 7], ['DIMENSION', { D: 13, I: 4, M: 18, E: 11, N: 14, S: 12, O: 14 }, 4, 13, 4, 28]];
const CORVO = [['..KKK.....', '.KPPPK....', 'BBLPPPK...', '.KPPPPPKK.', '.KPPPPPPPK', '..KPPPPKK.', '...KKKK...'], ['..KKK.....', '.KPPPK....', '.KPPLBB...', '.KPPPPPKK.', '.KPPPPPPPK', '..KPPPPKK.', '...KKKK...']];
let pronto; function monta() {
  if (pronto) return pronto; const m = new Tela(W, H), t = new Tela(W, H); let kx = 0;
  for (const [s, L, vao, h, g, y] of LINHAS) { let x = round((W - [...s].reduce((a, l) => a + L[l] + vao, -vao)) / 2); for (const l of s) { const w = L[l]; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (LETRA[l](i, j, w, h, g, g - 1)) m.p[(y + j) * W + x + i] = j < 2 ? 2 : 1; if (l === 'K') kx = x + w - 8; x += w + vao; } }
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const v = m.p[y * W + x]; if (v) { t.p[y * W + x] = cor(v > 1 ? LUZ : COR); continue; } let p = 0; for (let b = -2; b <= 2 && !p; b++) for (let a = -2; a <= 2; a++) if (abs(a) + abs(b) < 4 && m.le(x + a, y + b)) { p = 1; break; } if (p) t.p[y * W + x] = cor(K); }
  return pronto = CORVO.map(c => { const q = new Tela(W, H); q.p.set(t.p); return q.mapa(kx, 0, c, { K, P: '#8a63e0', L: '#ffffff', B: '#ffb0c8' }); });
}
// o corvo mora no K; de tempos em tempos vira a cabeça, e só
export function logo(T, x, y, t = 0) { T.cola(monta()[t % 9 > 7.4 ? 1 : 0], x, y); }
// capa: asas abertas e uma xícara de chá. A escuridão chegou cedo e já lavou a louça
export async function capa(w, h, { fundo = '#e9e0fb', visual = { pele: 4, cabelo: 9, corCabelo: 0, corpo: 1 } } = {}) {
  const [B, { P }, { default: R }, { default: pet }] = await Promise.all([import('../../boneco/index.js'), import('../../boneco/poses.js'), import('./roupas.js'), import('./pet.js')]); await B.pronto;
  const T = new Tela(w, h, fundo), luz = { ambiente: '#eef3ff', chave: { cor: '#fffaf0', dir: [-.45, .75, .5], forca: 1 } }, esc = max(.5, min(h * .7 / 142, w * .9 / 138)), x = round(w * .47), y = round(h * .87), eq = {}; for (const i of ['armadura', 'calca', 'botas', 'asas', 'coroa', 'olhos']) { const p = R['dd-' + i]; eq[p.slot] = p; }
  T.disco(x, y, 34 * esc, 4.6 * esc, '#d3c4f2'); const s = P({ q: [1.6, -.4, 0], c: [.04, -.1, .05], mD: [5, 14, 15], cD: [1, -.8, 0], gD: 'segura', dD: [-.7, .1, .7], vD: [0, 1, 0], ex: 'confia', obj: 'caneca', mE: [15, -8.4, 2], cE: [1, 0, -.9], gE: 'punho' });
  const im = B.boneco({ ...B.PADRAO, ...visual }, eq).quadroEm(300, 300, 150, 270, { pose: s, anim: 'heroi', quadro: 0, giro: .18, luz, esc, t: 2 }); T.cola(im, x - 150, y - 270);
  const e = w < 130 ? 1 : w < 180 ? 2 : 3, px = round(min(w - 21, x + 50 * esc + 8)), g = new Tela(150, 130); T.disco(px, y + 3, 12, 2.4, '#d3c4f2'); pet.pinta(g, 75, 112, { anim: 'parado', t: .3, estagio: e, giro: -.35, luz, efeitos: 0 }); T.cola(g, px - 75, y + 3 - 112); return T;
}
export default { id: 'dark-dimension', logo, tamanhoLogo: [W, H], capa };
