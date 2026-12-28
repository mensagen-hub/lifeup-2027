// Boss da Firma: placa de porta em metal, carimbo torto e capa. Leve: a capa busca o resto só quando alguém pede.
import { Tela } from '../../mundo/tela.js';
const { max, min, round, floor, sin, cos, PI } = Math, W = 128, H = 44, TINTA = '#2b2148', VERM = '#d8404a';
// letra de placa: 17 x 19, haste grossa e canto redondo
const dentro = (l, x, y) => { const c = (X0, Y0, X1, Y1, r) => { if (x < X0 || y < Y0 || x > X1 || y > Y1) return false; const a = max(X0 + r - x, x - X1 + r, 0), b = max(Y0 + r - y, y - Y1 + r, 0); return a * a + b * b <= r * r + 1; };
  if (l === 'B') return (c(0, 0, 15, 10, 4) || c(0, 8, 16, 18, 4) || x < 5 && x >= 0 && y >= 0 && y < 19) && !c(5, 4, 10, 7, 1) && !c(5, 12, 11, 14, 1);
  if (l === 'O') return c(0, 0, 17, 18, 6) && !c(5, 4, 12, 14, 3);
  return (c(0, 0, 15, 11, 5) && !(y > 3 && y < 7 && x > 4) || c(0, 7, 15, 18, 5) && !(y > 11 && y < 15 && x < 11)); };
const M3 = { D: '##.#.##.##.###.', A: '.#.#.#####.##.#', F: '####..##.#..#..', I: '#####', R: '##.#.###.#.##.#', M: '#...###.###.#.##...##...#', ' ': '..........' };
let placa, carimbo;
function monta() {
  const t = new Tela(W, H); // chapa escovada
  for (let j = 0; j < 32; j++) for (let i = 0; i < 122; i++) { const d = min(i, j, 121 - i, 31 - j), q = min(i, 121 - i) + min(j, 31 - j); if (q < 3) continue; const risco = (j * 37 + (i >> 4) * 11) % 7; t.px(3 + i, 1 + j, d === 0 || q === 3 ? TINTA : d === 1 ? (j < 17 ? '#ffffff' : '#8f9cc0') : d === 2 ? '#aab6d4' : (i + j * 2) % 97 < 9 ? '#eef2fb' : risco === 0 ? '#bcc7e0' : risco === 3 ? '#d6deef' : '#c9d3ea'); }
  for (const [x, y] of [[10, 8], [118, 8], [10, 25], [118, 25]]) t.disco(x + .5, y + .5, 3, 3, '#6a76a0').disco(x + .5, y + .5, 2, 2, '#e6ebf7').linha(x - 1, y + 1, x + 1, y - 1, TINTA);
  [...'BOSS'].forEach((l, n) => { const x0 = 20 + [0, 21, 43, 64][n], y0 = 3; const em = (i, j) => dentro(l, i, j < 0 || j > 16 ? -9 : round(j * 18 / 16)); for (let j = -1; j < 19; j++) for (let i = -1; i < 20; i++) { const a = em(i, j); if (!a) { if (em(i - 1, j - 1) || em(i, j - 1)) t.px(x0 + i, y0 + j, '#f6f9ff'); continue; } t.px(x0 + i, y0 + j, !em(i, j - 1) || !em(i - 1, j) ? '#1a1236' : j > 11 ? '#4e4a86' : j > 6 ? '#3d3872' : TINTA); } });
  // carimbo: moldura e letra dobrada, giradas 6 graus, com falha de tinta
  const s = new Tela(84, 26), g = [...'DA FIRMA'].map(c => { const v = M3[c], n = v.length / 5; return Array.from({ length: 5 }, (_, j) => v.slice(j * n, j * n + n)); }), LW = g.reduce((a, b) => a + b[0].length + 1, -1), em = (u, v) => { if (u < 0 || v < 0 || u >= LW * 2 + 12 || v >= 16) return 0; const d = min(u, v, LW * 2 + 11 - u, 15 - v); if (d < 2) return 1; let x = floor((u - 6) / 2); const y = floor((v - 3) / 2); if (x < 0 || y < 0 || y > 4) return 2; for (const l of g) { if (x < l[0].length) return l[y][x] === '#' ? 1 : 2; if (x === l[0].length) return 2; x -= l[0].length + 1; } return 2; };
  const a = -5 * PI / 180, C = cos(a), S = sin(a); for (let y = 0; y < 26; y++) for (let x = 0; x < 84; x++) { const X = x - 41.5, Y = y - 12.5, u = floor(X * C + Y * S + (LW * 2 + 12) / 2 + .001), v = floor(-X * S + Y * C + 8), z = em(u, v); if (z === 1) s.px(x, y, (u * 7 + v * 13) % 31 === 0 ? '#ff8a8a' : VERM); else if (z === 2) s.px(x, y, '#fff6ea'); }
  const o = s.copia(); for (let y = 0; y < 26; y++) for (let x = 0; x < 84; x++) if (!s.le(x, y) && (s.le(x - 1, y) || s.le(x + 1, y) || s.le(x, y - 1) || s.le(x, y + 1))) o.px(x, y, '#7a1f3a'); placa = t; carimbo = o;
}
export default {
  id: 'boss-da-firma', tamanhoLogo: [W, H],
  // a cada 7 s o carimbo levanta e desce de novo; a placa sente
  logo(T, x, y, t = 0) { if (!placa) monta(); x = round(x); y = round(y); const k = t % 7, sobe = k < .5 ? round(sin(k / .5 * PI / 2) * 5) : k < .62 ? round(5 * (1 - (k - .5) / .12)) : 0, treme = k > .62 && k < .74 ? 1 : 0; T.cola(placa, x, y + treme); T.cola(carimbo, x + 43, y + 19 - sobe + treme); },
  capa: async (w, h, op) => (await import('./capa.js')).default(w, h, op),
};
