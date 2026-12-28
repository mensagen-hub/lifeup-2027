// A fita de vídeo do clube: usada na mão, na pose, no pet e na festa. Etiqueta escrita à mão, muda por mês.
import { filho, rot } from '../../boneco/motor.js';
export const C = { mar: '#1b8f96', fundo: '#17777d', creme: '#fff3e2', coral: '#ff9a92', sol: '#ffcf4a', carpete: '#8a4fa8', fita: '#4a4270', tinta: '#3a1a5c' };
const MESES = ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT', 'NOV', 'DEZ'];
export const L3 = { A: ['.#.', '#.#', '###', '#.#', '#.#'], B: ['##.', '#.#', '##.', '#.#', '##.'], C: ['.##', '#..', '#..', '#..', '.##'], D: ['##.', '#.#', '#.#', '#.#', '##.'], E: ['###', '#..', '##.', '#..', '###'], F: ['###', '#..', '##.', '#..', '#..'], G: ['.##', '#..', '#.#', '#.#', '.##'], I: ['#', '#', '#', '#', '#'], J: ['..#', '..#', '..#', '#.#', '.#.'], L: ['#..', '#..', '#..', '#..', '###'], M: ['#...#', '##.##', '#.#.#', '#...#', '#...#'], N: ['#..#', '##.#', '#.##', '#..#', '#..#'], O: ['###', '#.#', '#.#', '#.#', '###'], P: ['##.', '#.#', '##.', '#..', '#..'], R: ['##.', '#.#', '##.', '#.#', '#.#'], S: ['.##', '#..', '.#.', '..#', '##.'], T: ['###', '.#.', '.#.', '.#.', '.#.'], U: ['#.#', '#.#', '#.#', '#.#', '###'], V: ['#.#', '#.#', '#.#', '#.#', '.#.'], Z: ['###', '..#', '.#.', '#..', '###'], ' ': ['..', '..', '..', '..', '..'] };
/** Palavra em linhas de letras: '#' vira k. */
export const palavra = (s, k = 'K') => { const r = ['', '', '', '', '']; [...s].forEach((l, i) => { const g = L3[l] || L3.O; for (let j = 0; j < 5; j++) r[j] += (i ? '.' : '') + g[j].replace(/#/g, k); }); return r; };
export const mesDe = (d = new Date()) => MESES[d.getMonth()];
/** Frente da fita, 25 x 15 letras. B caixa, D sombra, L etiqueta, S risca, K caneta, W rolo, J janela */
export function frenteFita(txt = mesDe(), cara, some = 13) {
  const g = Array.from({ length: 15 }, () => Array(25).fill('B')), poe = (x, y, l) => l.forEach((s, j) => [...s].forEach((c, i) => { if (c !== '.' && g[y + j]) g[y + j][x + i] = c; }));
  poe(2, 1, ['LLLLLLLLLLLLLLLLLLLLL', 'LLLLLLLLLLLLLLLLLLLLL', 'LLLLLLLLLLLLLLLLLLLLL', 'LLLLLLLLLLLLLLLLLLLLL', 'LLLLLLLLLLLLLLLLLLLLL', 'LLLLLLLLLLLLLLLLLLLLL', 'LLLLLLLLLLLLLLLLLLLLL', 'SSSSSSSSSSSSSSSSSSSSS']);
  const p = palavra(txt), w = p[0].length >> 1, livre = x => p.every(l => (l[some - x] || '.') === '.'); poe([12, 11, 13, 10].map(x => x - w).find(livre) ?? 12 - w, 2, p); /* uma coluna some quando a fita fica de frente */ poe(3, 10, ['.JJJJJJJJJJJJJJJJJ.', 'JWWJJDDDDDDDDDJJWWJ', 'JWWJJDDDDDDDDDJJWWJ', '.JJJJJJJJJJJJJJJJJ.']); if (cara) poe(3, 2, cara); return g.map(l => l.join(''));
}
/** Fita sólida no osso b, face para +z. o = { cor, etiqueta, txt, esc } */
export function fita(c, b, o = {}) {
  const e = o.esc || 1, W = 13 * e, H = 8 * e, g = o.g || 'fita', cor = o.cor || C.fita, m = c.mat(cor), et = c.mat(o.etiqueta || C.creme, 'normal', { teto: 4 });
  c.torno(b, [[-H, .1, .1, 9], [-H + .1, W - .6, 2.7 * e, 9], [-H + .8, W, 3.1 * e, 9], [H - .8, W, 3.1 * e, 9], [H - .1, W - .6, 2.7 * e, 9], [H, .1, .1, 9]], { mat: m, g, lados: 24, pinta: (u, v) => v > .985 && Math.abs(u) < .4 ? et : undefined });
  const M = { B: m, D: c.mat(cor, 'normal', { teto: 0 }), L: et, S: c.mat(o.risca || C.coral, 'normal', { teto: 4 }), K: c.mat(C.tinta, 'chapado'), W: c.mat('#efe9ff', 'normal', { teto: 4 }), J: c.mat(cor, 'normal', { teto: 1 }), Y: c.mat(C.sol, 'chapado'), P: c.mPele ?? et, H: c.mCab ?? m };
  c.decalque({ osso: b, pos: [0, 0, 3 * e], n: [0, 0, 1], sprite: frenteFita(o.txt, o.cara, o.some), mats: M, em: [g], folga: 5, reto: o.reto ? 1 : 0 });
  c.decalque({ osso: b, pos: [0, 0, -3 * e], n: [0, 0, -1], tan: [-1, 0, 0], sprite: VERSO, mats: M, em: [g], folga: 5 }); return b;
}
const VERSO = ['.........................', '...WWWWWW.......WWWWWW...', '..WWDDDDWW.....WWDDDDWW..', '..WDDWWDDW.....WDDWWDDW..', '..WDWDDWDW.....WDWDDWDW..', '..WDWDDWDW.....WDWDDWDW..', '..WDDWWDDW.....WDDWWDDW..', '..WWDDDDWW.....WWDDDDWW..', '...WWWWWW.......WWWWWW...', '.........................', '....YYYYYYYYYYYYYYYYY....'];
export const gira = (b, y, z = 0) => filho(b, [0, 0, 0], rot(0, y, z));
