// Passe 2027: letreiro de lona de ônibus e capa. Leve: a capa busca o resto só quando alguém pede.
import { Tela } from '../../mundo/tela.js';
const { max, min, round, floor } = Math, W = 134, H = 44, TINTA = '#3a1a5c', LARG = [19, 20, 18, 18, 17];
// letra de lona: haste de 6, canto redondo, 20 de altura
const c = (x, y, a, b, X, Y, r) => { if (x < a || y < b || x > X || y > Y) return false; const p = max(a + r - x, x - X + r, 0), q = max(b + r - y, y - Y + r, 0); return p * p + q * q <= r * r + 1; };
const LETRA = {
  P: (x, y) => c(x, y, 0, 0, 18, 13, 6) && !c(x, y, 6, 5, 12, 8, 1) || x >= 0 && x < 6 && y >= 0 && y < 20,
  A: (x, y) => (c(x, y, 0, 0, 19, 30, 7) && y < 20 && y >= 0) && !(c(x, y, 6, 5, 13, 9, 2) || x > 5 && x < 14 && y > 13),
  S: (x, y) => c(x, y, 0, 0, 17, 12, 6) && !(y > 4 && y < 7 && x > 5) || c(x, y, 0, 7, 17, 19, 6) && !(y > 11 && y < 15 && x < 12),
  E: (x, y) => c(x, y, 0, 0, 16, 19, 4) && !(x > 5 && (y > 4 && y < 8 || y > 11 && y < 15)),
};
// letra miúda de LED, 4 x 7
const M = { 2: '###...##...#.##.#...#...####', 0: '.##.#..##..##..##..##..#.##.', 7: '####...#..#...#..#...#...#..' }, M5 = { A: '.##.#..##..#####' + '#..##..##..#', B: '###.#..##..####.' + '#..##..####.', D: '###.#..##..##..#' + '#..##..####.', E: '#####...#...###.' + '#...#...####', F: '#####...#...###.' + '#...#...#...', G: '.###' + '#...#...#.##' + '#..##..#.###', H: '#..##..##..#####' + '#..##..##..#', I: '#'.repeat(7), J: '...#...#...#...#' + '#..##..#.##.', L: '#...#...#...#...' + '#...#...####', M: '#...###.###.#.##.#.##...##...##...#', N: '#..###.###.##.##' + '#.###..##..#', O: '.##.#..##..##..#' + '#..##..#.##.', R: '###.#..##..####.' + '#.#.#..##..#', S: '.####...#....##.' + '...#...####.', T: '#####.#....#....#....#....#....#..', U: '#..##..##..##..#' + '#..##..#.##.', V: '#..##..##..##..#' + '#..#.##..##.', Z: '####...#..#..#..' + '#...#...####', Ç: '.###' + '#...#...#...' + '#....###..#.' };
Object.assign(M, M5); M.T = '#####..#....#....#....#....#....#..'; const MES = ['JANEIRO', 'FEVEREIRO', 'MARÇO', 'ABRIL', 'MAIO', 'JUNHO', 'JULHO', 'AGOSTO', 'SETEMBRO', 'OUTUBRO', 'NOVEMBRO', 'DEZEMBRO'];
const linha = s => { const p = []; let x = 0; for (const l of s) { const g = M[l] || '', n = g.length / 7; for (let i = 0; i < g.length; i++) if (g[i] === '#') p.push([x + i % n, floor(i / n)]); x += n + 1; } return { w: x - 1, p }; };
let placa; const textos = {};
function monta() {
  const t = placa = new Tela(W, H); for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const a = min(i, W - 1 - i), b = min(j, H - 1 - j), q = max(0, 6 - a) ** 2 + max(0, 6 - b) ** 2; if (q > 38) continue; const d = q > 0 && a < 6 && b < 6 ? 6 - Math.sqrt(q) : min(a, b); t.px(i, j, d < 1 ? '#1f0c38' : d < 2.2 ? (j < 6 ? '#ffffff' : '#ffe9c4') : d < 3.2 ? '#dcb888' : j > 29 ? '#1b8f96' : j === 29 ? '#1f0c38' : j < 5 ? '#4d2874' : TINTA); }
  let x = (W - LARG.reduce((a, b) => a + b + 3, -3)) >> 1; [...'PASSE'].forEach((l, n) => { const f = LETRA[l]; for (let j = 0; j < 22; j++) for (let i = 0; i < 22; i++) { if (f(i, j)) t.px(x + i, 6 + j, j < 8 ? '#fff9ee' : j < 14 ? '#fff0da' : '#ffd9a8'); else if (f(i - 1, j - 1)) t.px(x + i, 6 + j, '#1f0c38'); } x += LARG[n] + 3; });
}
export default {
  id: 'passe-2027', tamanhoLogo: [W, H],
  // a lona de baixo mostra 2027 e, a cada 9 s, rola devagar até o mês de agora
  logo(T, x, y, t = 0) {
    if (!placa) monta(); x = round(x); y = round(y); T.cola(placa, x, y); const k = t % 9, u = v => { v = max(0, min(1, v)); return v * v * (3 - 2 * v); }, a = u((k - 5) / .8) - u((k - 8.2) / .8), o = round(a * 11);
    for (const [s, d] of [['2027', 0], [MES[new Date().getMonth()], 11]]) { const L = textos[s] ||= linha(s), X = x + ((W - L.w) >> 1); for (const [i, j] of L.p) { const J = 32 + j + d - o; if (J >= 30 && J < 41) T.px(X + i, y + J, '#ffe07a'); } }
  },
  capa: async (w, h, op) => (await import('./capa.js')).default(w, h, op),
};
