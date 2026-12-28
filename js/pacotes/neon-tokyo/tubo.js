// Tubo de neon dobrado à mão: linhas viram campo de distância, e o campo vira vidro, miolo e clarão. Serve letreiro, logotipo e efeito.
import { Tela, cor, mistura, bayer } from '../../mundo/tela.js';
const { abs, min, max, hypot, floor, ceil } = Math;
// traços = [[[x, y], ...], ...]; devolve a distância de cada pixel ao fio mais perto
export function campo(w, h, tracos) {
  const D = new Float32Array(w * h).fill(99);
  for (const tr of tracos) for (let i = 0; i + 1 < tr.length || i === 0; i++) {
    const a = tr[i], b = tr[i + 1] || a, dx = b[0] - a[0], dy = b[1] - a[1], L = dx * dx + dy * dy || 1;
    for (let y = max(0, floor(min(a[1], b[1]) - 12)); y < min(h, ceil(max(a[1], b[1]) + 13)); y++) for (let x = max(0, floor(min(a[0], b[0]) - 12)); x < min(w, ceil(max(a[0], b[0]) + 13)); x++) {
      const k = max(0, min(1, ((x + .5 - a[0]) * dx + (y + .5 - a[1]) * dy) / L)), d = hypot(x + .5 - a[0] - k * dx, y + .5 - a[1] - k * dy); if (d < D[y * w + x]) D[y * w + x] = d;
    }
  }
  return D;
}
// curva fechada ou aberta com cantos redondos (chanfro de 2 passos), para o vidro não fazer quina
export function redondo(p, r = 4, fecha) {
  const n = p.length, s = []; for (let i = 0; i < n; i++) {
    const b = p[i]; if (!fecha && (i === 0 || i === n - 1)) { s.push(b); continue; } const a = p[(i - 1 + n) % n], c = p[(i + 1) % n], q = (o, k) => { const l = hypot(o[0] - b[0], o[1] - b[1]) || 1, f = min(k, l / 2) / l; return [b[0] + (o[0] - b[0]) * f, b[1] + (o[1] - b[1]) * f]; }, A = q(a, r), C = q(c, r);
    for (const t of [0, .25, .5, .75, 1]) s.push([(1 - t) ** 2 * A[0] + 2 * t * (1 - t) * b[0] + t * t * C[0], (1 - t) ** 2 * A[1] + 2 * t * (1 - t) * b[1] + t * t * C[1]]);
  }
  if (fecha) s.push(s[0]); return s;
}
export const CORES = { // vidro escuro, borda, cor, clara, miolo
  rosa: ['#4a1a66', '#b0247e', '#ff4fa8', '#ff9ccf', '#fff0f8'], ciano: ['#173a72', '#1d8fb4', '#3fd6e4', '#a0f4f2', '#f2ffff'], ouro: ['#5a2a5a', '#c4722c', '#ffb52c', '#ffe07a', '#fffbe6'], roxo: ['#33226e', '#6a3cc8', '#9b5cff', '#cfa8ff', '#fbf4ff'], verde: ['#173f5c', '#1f9a78', '#5fe39a', '#b8f8c4', '#f6fff2'], laranja: ['#5a204a', '#c44a3a', '#ff8a4c', '#ffc08a', '#fff4e6'],
};
// tubo aceso (ou apagado: k = 0). r = raio do vidro
export function acende(T, D, w, X, Y, C, r = 1.5, k = 1) {
  C = CORES[C] || C; const h = D.length / w; for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) { const d = D[i]; if (d >= r) continue; const cima = i >= w && D[i - w] >= r; T.px(X + x, Y + y, k ? d < r * .42 ? C[4] : d < r * .74 ? C[3] : C[2] : d < r * .4 ? mistura(C[1], '#b8a8e8', .35) : cima ? mistura(C[1], C[0], .3) : C[0]); }
}
// clarão em degraus sobre o que já está pintado
export function clarao(T, D, w, X, Y, c, r = 1.5, raio = 9, f = .5) {
  const h = D.length / w; for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) { const d = D[i] - r; if (d < 0 || d >= raio) continue; const q = (1 - d / raio) * 4, n = floor(q) + (q % 1 > .3 + .4 * bayer(X + x, Y + y) ? 1 : 0); if (n) T.vela(X + x, Y + y, c, f * n / 4); }
}
// letras do letreiro numa caixa de 0 a 1 em x e y
export const LETRAS = {
  N: [[[0, 1], [0, 0], [1, 1], [1, 0]]], E: [[[1, 0], [0, 0], [0, 1], [1, 1]], [[0, .5], [.8, .5]]], O: [[[0, 0], [1, 0], [1, 1], [0, 1]]], T: [[[0, 0], [1, 0]], [[.5, 0], [.5, 1]]], K: [[[0, 0], [0, 1]], [[1, 0], [.06, .54]], [[.3, .42], [1, 1]]], Y: [[[0, 0], [.5, .5], [1, 0]], [[.5, .5], [.5, 1]]],
  0: [[[0, 0], [1, 0], [1, 1], [0, 1]]], 1: [[[.1, .2], [.55, 0], [.55, 1]], [[.1, 1], [1, 1]]], 2: [[[0, .1], [.1, 0], [1, 0], [1, .5], [0, .52], [0, 1], [1, 1]]], 3: [[[0, 0], [1, 0], [1, 1], [0, 1]], [[.3, .5], [1, .5]]], 4: [[[0, 0], [0, .58], [1, .58]], [[.8, 0], [.8, 1]]], 5: [[[1, 0], [0, 0], [0, .46], [1, .46], [1, 1], [0, 1]]], 6: [[[1, 0], [0, 0], [0, 1], [1, 1], [1, .48], [0, .48]]], 7: [[[0, 0], [1, 0], [.4, 1]]], 8: [[[0, 0], [1, 0], [1, 1], [0, 1]], [[0, .5], [1, .5]]], 9: [[[1, .52], [0, .52], [0, 0], [1, 0], [1, 1], [0, 1]]],
};
const FECHA = new Set(['O', '0']);
// traços de uma letra no lugar; redondo nas curvas, inteiro nas pontas
export const letra = (c, x, y, w, h, r = 5) => (LETRAS[c] || []).map(t => { const p = t.map(([a, b]) => [x + a * w, y + b * h]), f = FECHA.has(c) || (c === '8' && t.length === 4) || (c === '3' && t.length > 9); return redondo(p, 'NKYT47'.includes(c) ? 2 : r, f); });
export { Tela, cor, mistura, bayer };
