// PLAYER ZERO: letreiro meio lápis, meio pintado; a capa e o cartão numerado para compartilhar.
import { Tela, poligono, une, cresce, desloca, mistura, bayer } from '../../mundo/tela.js';
import { escreve, poeTitulo } from '../../mundo/letra.js';
import { C, holo, numero3, estrela } from './lapis.js';
const W = 148, H = 44, { floor, round, max, min, sin, PI, hypot } = Math, K = C.tinta || '#3a1a5c';
/* cada letra: [cheios, vazados] em pontos; w largura, h altura, s haste, b barra */
const LETRA = {
  P: (w, h, s, b) => [[[[0, 0], [w - 3, 0], [w, 3], [w, h * .62 - 2], [w - 3, h * .62 + 1], [s, h * .62 + 1], [s, h], [0, h]]], [[[s, b], [w - s, b], [w - s, h * .62 + 1 - b], [s, h * .62 + 1 - b]]]],
  L: (w, h, s, b) => [[[[0, 0], [s, 0], [s, h - b], [w, h - b], [w - 1, h], [0, h]]], []],
  A: (w, h, s, b) => [[[[4, 0], [w - 4, 0], [w, 4], [w, h], [w - s, h], [w - s, h * .8], [s, h * .8], [s, h], [0, h], [0, 4]]], [[[s, b], [w - s, b], [w - s, h * .8 - b], [s, h * .8 - b]]]],
  Y: (w, h, s) => [[[[0, 0], [s, 0], [w / 2, h * .36], [w - s, 0], [w, 0], [w, h * .24], [(w + s) / 2, h * .66], [(w + s) / 2, h], [(w - s) / 2, h], [(w - s) / 2, h * .66], [0, h * .24]]], []],
  E: (w, h, s, b) => [[[[0, 0], [w, 0], [w - 1, b], [s, b], [s, (h - b) / 2], [w - 3, (h - b) / 2], [w - 4, (h + b) / 2], [s, (h + b) / 2], [s, h - b], [w, h - b], [w - 1, h], [0, h]]], []],
  R: (w, h, s, b) => [[[[0, 0], [w - 3, 0], [w, 3], [w, h * .56 - 1], [w - 3, h * .56 + 2], [w, h], [w - s, h], [w - s - 3, h * .56 + 2], [s, h * .56 + 2], [s, h], [0, h]]], [[[s, b], [w - s, b], [w - s, h * .56 + 1 - b], [s, h * .56 + 1 - b]]]],
  Z: (w, h, s, b) => [[[[0, 0], [w, 0], [w, b + 1], [s + 4, h - b], [w, h - b], [w - 1, h], [0, h], [0, h - b - 1], [w - s - 4, b], [0, b]]], []],
};
const LINHAS = [['PLAYER', 9, 4, 19, 14, 3, 6, 3.6], ['ZERO', 5, 21, 30, 19, 5, 9, 4.6]], MOEDA = [127, 29, 13.5];
let mapa; // 1 contorno, 2 fundo grosso, 3 cara, 4 luz de cima, 5 sombra de baixo, 6 aro da ficha, 7 face, 8 seta
const monta = () => { if (mapa) return mapa; const t = new Tela(W, H); let M = t.mascara();
  for (const [s, x, y, w, h, vao, a, b] of LINHAS) [...s].forEach((l, i) => { if (l === 'O') return; const [mais, menos] = LETRA[l](w, h, a, b), X = x + i * (w + vao), f = p => p.map(([u, v]) => [X + u + (h - v) * .2, y + v]); let m = une(...mais.map(p => poligono(t, f(p)))); for (const p of menos) { const q = poligono(t, f(p)); m = m.map((v, k) => v && !q[k] ? 1 : 0); } M = une(M, m); });
  const [cx, cy, r] = MOEDA, moeda = new Uint8Array(W * H); for (let i = 0; i < moeda.length; i++) { const d = hypot(i % W - cx, (i / W | 0) - cy); moeda[i] = d < r - 3.4 ? 7 : d < r - 1.6 ? 6 : d < r - .6 ? 9 : 0; } for (let j = -6; j <= 6; j++) for (let i = -7; i <= 7; i++) if (j < 1 ? Math.abs(i) <= j + 6.4 : Math.abs(i) <= 2) if (hypot(i, j) < 9) moeda[(cy + j) * W + cx + i] = 8;
  const tudo = une(M, moeda.map(v => v ? 1 : 0)), prof = une(desloca(tudo, W, 1, 1), desloca(tudo, W, 1, 2)), fora = cresce(une(tudo, prof), W, 1); mapa = new Uint8Array(W * H);
  for (let i = 0; i < mapa.length; i++) mapa[i] = moeda[i] ? moeda[i] : M[i] ? (!M[i - W] ? 4 : !M[i + W] ? 5 : 3) : prof[i] ? 2 : fora[i] ? 1 : 0; return mapa; };
export function logo(T, x, y, t = 0) {
  const m = monta(), v = t % 9, s = k => k * k * (3 - 2 * k), k = v < 2.6 ? .56 : v < 5 ? .56 + .5 * s((v - 2.6) / 2.4) : v < 6.4 ? 1.06 : 1.06 - .5 * s((v - 6.4) / 2.6), pr = k * W, A = C.risco, cl = C.claro;
  // linhas de construção: só onde ainda é desenho
  for (const j of [4, 18, 21, 40]) for (let i = max(0, floor(pr - j * .2)); i < W; i++) if (i % 9 < 7) T.px(x + i, y + j, cl);
  for (let j = 0, i = 0; j < H; j++) { const b = pr + (H - j) * .2 - 4; for (let a = 0; a < W; a++, i++) { const c = m[i]; if (!c) continue; const d = a - b; let q;
    if (d >= 0) q = c === 1 ? A : c === 2 ? '#d9c6e8' : c === 8 || c === 9 ? A : c === 6 ? '#e4ecff' : c === 4 || c === 5 || m[i - 1] < 3 || m[i + 1] < 3 ? C.lapis : (a + j) % 7 === 0 ? '#c9d8fa' : '#fff6ea';
    else if (c === 1) q = K; else if (c === 2) q = '#7a3fb0'; else if (c > 5) q = c === 8 ? K : c === 9 ? '#e08a2c' : c === 6 ? '#fff0a8' : '#ffcf4a'; else { const u = holo((a + j * .7) / 96 - t * .16, bayer(a, j)); q = c === 4 ? '#ffffff' : c === 5 ? mistura(u, '#54309a', .42) : mistura(u, j % 21 < 8 ? '#ffffff' : '#a06ae0', j % 21 < 8 ? .3 : .16); if ((a + j * .5 - t * 60) % 190 > -6 && (a + j * .5 - t * 60) % 190 < 0) q = '#ffffff'; }
    if (d > -2 && d < 0 && c > 2) q = '#ffffff'; T.px(x + a, y + j, q); } }
  // ponta do lápis na beira da tinta
  if (k < 1) { const Y = 23 + sin(t * 9) * (v > 2.6 && v < 5 ? 14 : v > 6.4 ? 14 : 1), X = pr + (H - Y) * .2 - 4; estrela(T, round(x + X), round(y + Y), 4, '#ffffff', C.ciano); }
}
/* cartão para compartilhar, um pôster liso: 216 x 270 de arte em 5x = 1080 x 1350. imagem = { w, h, p } do boneco recortado; mais = { nome, frase, verso } */
export async function cartao(numero, imagem, { nome = '', frase = 'Estava aqui antes de ter cor.', verso = false } = {}) {
  const [{ default: pet }, X] = await Promise.all([import('./pet.js'), import('./extras.js')]), T = new Tela(216, 270, verso ? '#d6cbf3' : '#ebe5fb'), n = numero3(numero), luz = { ambiente: '#c4bce6', chave: { cor: '#fff0d4', dir: [-.55, .72, .55], forca: 1.05 }, aro: { cor: '#ffffff', dir: [.9, .3, -.3] } };
  if (verso) { X.fichaV(T, 108, 96, 40, 0); poeTitulo(T, 'Nº ' + n, 108, 154, '#54309a', { meio: 1, borda: '#d6cbf3' }); let j = 184; for (const s of [nome, frase, 'Entrou no começo de tudo, 2027']) if (s) { escreve(T, s, 108, j, '#54309a', { meio: 1 }); j += 14; } }
  else {
    const x = 98, y = 210; T.disco(108, y + 1, 72, 9, '#d6cbf3'); if (imagem) T.cola(imagem, round(x - imagem.w / 2), y - imagem.h + 2); pet.pinta(T, x + 60, y + 4, { anim: 'parado', t: 1.2, estagio: 2, giro: -.4, luz, efeitos: 0 });
    escreve(T, 'Nº ' + n + ' de 500', 16, 17, '#54309a'); if (nome) escreve(T, nome, 16, 30, '#54309a'); escreve(T, frase, 108, 227, '#54309a', { meio: 1 }); poeTitulo(T, 'PLAYER ZERO', 104, 241, j => j < 6 ? '#8a6ad8' : '#54309a', { meio: 1, borda: '#ebe5fb' });
  }
  X.default['pz-cartao'].pinta(T, 0, 0, 216, 270, 0, { numero });
  const G = new Tela(1080, 1350); for (let j = 0; j < 1350; j++) { const l = (j / 5 | 0) * 216; if (j % 5) G.p.copyWithin(j * 1080, (j - 1) * 1080, j * 1080); else for (let i = 0; i < 216; i++) G.p.fill(T.p[l + i], j * 1080 + i * 5, j * 1080 + i * 5 + 5); } return G;
}
export default { id: 'player-zero', logo, tamanhoLogo: [W, H], capa: async (w, h, op) => (await import('./capa.js')).default(w, h, op), cartao };
