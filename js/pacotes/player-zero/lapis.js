// O que o pacote inteiro divide: traço de lápis azul, brilho holográfico, algarismos do número de fundador e desenhos de canto de folha.
import { TIPOS } from '../../boneco/materiais.js';
import { pose } from '../../boneco/poses.js';
import { mistura, cor } from '../../mundo/tela.js';
const { sin, cos, abs, floor, round, max, min, hypot } = Math;
export const C = { roxo: '#54309a', fundo: '#3a1a5c', acetato: '#d6cbf3', papel: '#fff3e2', lapis: '#6f9be8', risco: '#3f63c4', claro: '#b4ccf8', sol: '#ffcf4a', brasa: '#ff8f66', ciano: '#9be3f0', lilas: '#c9b8ff', rosa: '#ffb5d8' };
export const HOLO = ['#c9b8ff', '#aebcff', '#9be3f0', '#c6f7ec', '#ffffff', '#ffe0ee', '#ffb5d8', '#e2aef2'].map(cor);
// cor holográfica numa fase qualquer; d = ruído de 0 a 1 para a passagem entre faixas
export const holo = (f, d = .5) => { const q = ((f % 1) + 1) % 1 * 8, i = floor(q); return HOLO[(i + (q - i > .3 + d * .5 ? 1 : 0)) % 8]; };
export const numero3 = n => { n = parseInt(n, 10); return n >= 1 && n <= 500 ? String(n).padStart(3, '0') : '000'; };

/* ---------- materiais ---------- */
const lista = l => l.map(h => { const n = parseInt(h.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; });
// papel com sombra riscada: a luz vira hachura
TIPOS['pz-lapis'] = () => ({ r: lista(['#3f63c4', '#6f9be8', '#a9c4f6', '#fdf3e4', '#fffaf0', '#ffffff']), lim: [-.5, -.02, .6, .95], fx: (nx, ny, nz, u, v, f, t, x, y) => f <= 1 ? (x + y) % 3 === 0 ? 1 : 2 : f === 2 ? (x + y) % 3 === 0 ? 1 : 3 : f });
// três folhas de papel metalizado; juntas elas giram as cores
const FOLHA = { L: ['#3b2f8c', '#6a56d0', '#9480f0', '#b8a4ff', '#dcd0ff', '#ffffff'], C: ['#1f5490', '#3c98cc', '#5cc4e4', '#84e0f2', '#c4f8f4', '#ffffff'], R: ['#7a2a80', '#c45ca8', '#ee7cb8', '#ff9fd0', '#ffd0e8', '#ffffff'] };
for (const k in FOLHA) TIPOS['pz-holo' + k] = () => ({ r: lista(FOLHA[k]), lim: [-.5, -.1, .72, .97], fx: (nx, ny, nz, u, v, f) => { const q = nx * .8 - ny * .7; return q > .14 && q < .26 ? 5 : q > .26 && q < .36 ? 4 : max(2, f); } });
export const folha = c => { const l = ['L', 'C', 'R'].map(k => c.mat(k, 'pz-holo' + k)), g = Math.atan2(c.raiz.R[2], c.raiz.R[0]); return (u, v, k = 1) => l[floor((((u * 2.6 + v * 1.4) * k + g * .5 + 40) % 1) * 3)]; };
TIPOS['pz-acetato'] = () => ({ r: lista(['#5a48b0', '#8a76e0', '#ac98f4', '#c8b4ff', '#e6dcff', '#ffffff']), fx: (nx, ny, nz, u, v) => { const q = nx * .9 - ny * .5; return q > .2 && q < .36 || q > .5 && q < .56 ? 5 : q < -.55 ? 2 : q < -.1 ? 3 : 4; } });

/* ---------- algarismos bordados, 6 x 9 ---------- */
const D = { 0: ['.####.', '######', '##..##', '##..##', '##..##', '##..##', '##..##', '######', '.####.'], 1: ['..##..', '.###..', '####..', '..##..', '..##..', '..##..', '..##..', '######', '######'], 2: ['.####.', '######', '##..##', '....##', '...##.', '..##..', '.##...', '######', '######'], 3: ['.####.', '######', '##..##', '...##.', '..###.', '....##', '##..##', '######', '.####.'], 4: ['...##.', '..###.', '.####.', '##.##.', '##.##.', '######', '######', '...##.', '...##.'], 5: ['######', '######', '##....', '#####.', '######', '....##', '##..##', '######', '.####.'], 6: ['..###.', '.####.', '##....', '#####.', '######', '##..##', '##..##', '######', '.####.'], 7: ['######', '######', '....##', '...##.', '...##.', '..##..', '..##..', '.##...', '.##...'], 8: ['.####.', '######', '##..##', '.####.', '######', '##..##', '##..##', '######', '.####.'], 9: ['.####.', '######', '##..##', '##..##', '######', '.#####', '....##', '.####.', '.###..'] };
export const bordado = (n, vao = 1) => { const s = numero3(n); return Array.from({ length: 9 }, (_, j) => [...s].map(c => D[c][j].replaceAll('#', 'x')).join('.'.repeat(vao))); };
// miúdos 3 x 5 para etiqueta, ficha e carimbo
const M = { 0: ['###', '#.#', '#.#', '#.#', '###'], 1: ['.#.', '##.', '.#.', '.#.', '###'], 2: ['##.', '..#', '.#.', '#..', '###'], 3: ['###', '..#', '.##', '..#', '###'], 4: ['#.#', '#.#', '###', '..#', '..#'], 5: ['###', '#..', '##.', '..#', '##.'], 6: ['.##', '#..', '###', '#.#', '###'], 7: ['###', '..#', '.#.', '.#.', '.#.'], 8: ['###', '#.#', '###', '#.#', '###'], 9: ['###', '#.#', '###', '..#', '##.'] };
export const miudo = (n, l = 'x') => { const s = numero3(n); return Array.from({ length: 5 }, (_, j) => [...s].map(c => M[c][j].replaceAll('#', l)).join('.')); };
export const poeMapa = (T, x, y, m, c, e = 1) => { m.forEach((l, j) => { for (let i = 0; i < l.length; i++) if (l[i] !== '.') { if (e > 1) T.ret(x + i * e, y + j * e, e, e, c); else T.px(x + i, y + j, c); } }); };

/* ---------- onde um ponto do corpo cai na imagem ---------- */
const mudo = { sombra() {}, malha() {}, bola() {} };
export function ponto(b, op, x, y) {
  const g = b.P, q = op.quadro | 0, p = op.pose && typeof op.pose === 'object' ? op.pose : pose(op.anim, q); b.esqueleto(mudo, p, { giro: (op.giro || 0) + (p.vira || 0), pos: [p.dx || 0, 0, 0] }); b.P = g; const c = cos(.15), s = sin(.15);
  return Object.assign(v => [round(x + v[0]), round(y - 2 - (v[1] * c - v[2] * s)), v[1] * s + v[2] * c], { p });
}

/* ---------- desenhos de um traço só ---------- */
// cada um cabe em 30 x 26; lista de linhas, na ordem em que a mão faria
export const DESENHOS = {
  cachorro: [[[4, 12], [2, 5], [7, 8], [13, 8], [18, 5], [17, 13], [14, 17], [7, 17], [4, 12]], [[7, 11], [7, 12]], [[13, 11], [13, 12]], [[9, 14], [11, 14], [10, 15]], [[15, 16], [23, 16], [26, 10], [28, 8]], [[7, 17], [7, 24], [10, 24], [10, 20], [19, 20], [19, 24], [22, 24], [23, 16]]],
  casa: [[[3, 13], [14, 3], [25, 13]], [[6, 11], [6, 24], [22, 24], [22, 11]], [[12, 24], [12, 17], [16, 17], [16, 24]], [[20, 8], [20, 3], [23, 3], [23, 10]], [[8, 15], [10, 15], [10, 17], [8, 17], [8, 15]], [[21, 1], [23, -1], [25, 0]]],
  foguete: [[[14, 1], [9, 8], [9, 18], [19, 18], [19, 8], [14, 1]], [[12, 9], [16, 9], [16, 12], [12, 12], [12, 9]], [[9, 13], [4, 19], [9, 18]], [[19, 13], [24, 19], [19, 18]], [[11, 18], [12, 23], [14, 20], [16, 25], [17, 18]]],
  boleto: [[[5, 3], [23, 3], [23, 22], [20, 20], [17, 22], [14, 20], [11, 22], [8, 20], [5, 22], [5, 3]], [[8, 7], [20, 7]], [[8, 10], [16, 10]], [[8, 13], [8, 17]], [[10, 13], [10, 17]], [[12, 13], [12, 17]], [[15, 13], [15, 17]], [[17, 13], [17, 17]], [[20, 13], [20, 17]]],
};
// risca as linhas até a fração k; devolve a ponta do lápis. poe(x, y, i) pinta um pixel
export function risca(l, k, poe) {
  const seg = []; let L = 0; for (const p of l) for (let i = 1; i < p.length; i++) { const d = max(1, hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); seg.push([p[i - 1], p[i], d]); L += d; }
  let r = L * k, fim = l[0][0], n = 0; for (const [a, b, d] of seg) { if (r <= 0) break; const q = min(1, r / d), m = max(1, round(d * q)); for (let i = 0; i <= m; i++) { const v = i / m * q; fim = [a[0] + (b[0] - a[0]) * v, a[1] + (b[1] - a[1]) * v]; poe(round(fim[0]), round(fim[1]), n++); } r -= d; } return fim;
}
// brilho de quatro pontas
export const estrela = (T, x, y, r, c = '#ffffff', c2 = c) => { x = round(x); y = round(y); for (let i = 1; i <= r; i++) for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) T.px(x + a * i, y + b * i, i > r * .6 ? c2 : c); T.px(x, y, '#ffffff'); if (r > 2) for (const [a, b] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) T.vela?.(x + a, y + b, c, .7); };
// transforma uma imagem em desenho a lápis: o contorno fica, a cor vira papel riscado
export function rascunha(im, papel = '#fff3e2', risco = '#3f63c4') {
  const { w, h, p } = im, r = new Uint32Array(p.length), P = cor(papel), R = cor(risco), M2 = cor('#8fb0f0'), lum = v => ((v & 255) * 3 + (v >> 8 & 255) * 6 + (v >> 16 & 255)) / 10;
  for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) { const v = p[i]; if (!v) continue; const a = lum(v), e = x < w - 1 && p[i + 1] ? abs(lum(p[i + 1]) - a) : 99, b = y < h - 1 && p[i + w] ? abs(lum(p[i + w]) - a) : 99, fora = !x || !y || !p[i - 1] || !p[i - w] || e === 99 || b === 99; r[i] = fora ? R : max(e, b) > 34 ? mistura(R, P, .22) : a < 92 && (x + y) % 3 === 0 ? M2 : a < 150 && (x + y) % 5 === 0 ? M2 : P; } return { ...im, p: r };
}

/* passa um pedaço da imagem para lápis: de x0(y) até x1(y). cores = [papel, traço claro, traço escuro]; aguada = quanto da cor antiga fica por baixo */
export function tracada(T, x0, x1, cores = ['#fbf1e6', '#8fb0f0', '#4a70cc'], aguada = 0) {
  const { w, h, p } = T, lum = new Uint8Array(w), ant = new Uint8Array(w), [P0, A, B] = cores.map(cor);
  for (let y = 0, i = 0; y < h; y++, i += w) {
    const a0 = max(0, typeof x0 === 'function' ? x0(y) : x0), a1 = min(w, typeof x1 === 'function' ? x1(y) : x1); for (let x = max(0, a0 - 1); x < min(w, a1 + 1); x++) { const v = p[i + x]; lum[x] = ((v & 255) * 3 + (v >>> 8 & 255) * 6 + (v >>> 16 & 255)) / 10; }
    for (let x = a0; x < a1; x++) { const v = p[i + x]; if (!v) continue; const a = lum[x], e = abs(a - (x + 1 < w ? lum[x + 1] : a)), b = y ? abs(a - ant[x]) : 0, m = max(e, b), c = m > 34 ? B : m > 15 ? A : a < 48 && (x + y) % 4 === 0 ? A : P0; p[i + x] = aguada ? mistura(c, v, c === P0 ? aguada : aguada * .4) : c; } ant.set(lum);
  } return T;
}
