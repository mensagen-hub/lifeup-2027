
const arco = (cx, cy, rx, ry, a, b, n = 14) => Array.from({ length: n + 1 }, (_, i) => { const t = (a + (b - a) * i / n) * Math.PI / 180; return [cx + Math.cos(t) * rx, cy + Math.sin(t) * ry]; });

const TRACOS = {
  0: [arco(0, 0, .5, 1, 0, 360, 26)], 1: [[[-.34, .62], [.06, 1], [.06, -1]]], 2: [[...arco(0, .48, .48, .52, 168, -28), [-.48, -1], [.52, -1]]], 3: [[...arco(-.02, .50, .46, .50, 150, -80), ...arco(-.02, -.48, .52, .52, 80, -152)]],
  4: [[[.22, -1], [.22, 1], [-.54, -.42], [.54, -.42]]], 5: [[[.42, 1], [-.36, 1], [-.42, .16], ...arco(-.02, -.38, .52, .60, 118, -146)]], 6: [[...arco(.10, .20, .62, .80, 70, 176), ...arco(0, -.46, .50, .54, 180, -180, 22)]], 7: [[[-.48, 1], [.50, 1], [-.14, -1]]], 8: [arco(0, .50, .42, .48, 0, 360, 20), arco(0, -.48, .52, .52, 0, 360, 22)], 9: [[...arco(-.10, -.20, .62, .80, -110, -4), ...arco(0, .46, .50, .54, 0, 360, 22)]],
};
const aoTraco = (x, y, a, b) => { const ux = b[0] - a[0], uy = b[1] - a[1], t = Math.min(1, Math.max(0, ((x - a[0]) * ux + (y - a[1]) * uy) / (ux * ux + uy * uy || 1e-9))); return Math.hypot(x - a[0] - ux * t, y - a[1] - uy * t); };
 
export function algarismos(texto, n = 64) {
  const s = [...String(texto).replace(/\D/g, '')].slice(0, 3); if (!s.length) s.push('0'); const k = s.length, alt = [.70, .66, .52][k - 1], lar = [.80, .54, .37][k - 1], passo = [0, .86, .63][k - 1], r = [.17, .145, .108][k - 1], S = [];
  s.forEach((c, i) => { const cx = (i - (k - 1) / 2) * passo; for (const l of TRACOS[c]) for (let q = 1; q < l.length; q++) S.push([[cx + l[q - 1][0] * lar, l[q - 1][1] * alt], [cx + l[q][0] * lar, l[q][1] * alt]]); });
  const d = new Uint8Array(n * n * 4); for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const x = (i + .5) / n * 2 - 1, y = 1 - (j + .5) / n * 2; let m = 9; for (const [a, b] of S) m = Math.min(m, aoTraco(x, y, a, b)); d[(j * n + i) * 4] = Math.min(1, Math.max(0, .5 - (m - r) / .5)) * 255 + .5; d[(j * n + i) * 4 + 3] = 255; } return d;
}
