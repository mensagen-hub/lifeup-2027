// Efeitos, comemorações e poses de sempre. Formato: docs/PACOTE-CODIGO.md. x, y = pés da pessoa; corpo de uns 125 px.
import { hex, u32 } from './cor.js';
const { sin, cos, abs, floor, round, max, min, PI, hypot } = Math, TAU = PI * 2;
const cores = {}; const C = h => cores[h] ??= u32(...hex(h));
const acaso = n => ((sin(n * 127.1) * 43758.5453) % 1 + 1) % 1;
const px = (T, x, y, c) => { x = round(x); y = round(y); if (x >= 0 && y >= 0 && x < T.w && y < T.h) T.p[y * T.w + x] = C(c); };
// soma de luz: mistura k da cor no que já está pintado
const luz = (T, x, y, c, k) => { x = round(x); y = round(y); if (x < 0 || y < 0 || x >= T.w || y >= T.h) return; const i = y * T.w + x, a = T.p[i], b = C(c); if (!(a >>> 24)) return; const m = s => { const q = a >>> s & 255; return q + ((b >>> s & 255) - q) * k; }; T.p[i] = (255 << 24 | m(16) << 16 | m(8) << 8 | m(0)) >>> 0; };
const mapa = (T, s, x, y, pal, esp) => { const H = s.length, W = s[0].length; x = round(x - W / 2); y = round(y - H / 2); for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const c = pal[s[j][esp ? W - 1 - i : i]]; if (c) px(T, x + i, y + j, c); } };
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], dit = (x, y) => (BAYER[(y & 3) * 4 + (x & 3)] + .5) / 16;
const ESTRELA = [['x'], ['.x.', 'xwx', '.x.'], ['..x..', '..x..', 'xxwxx', '..x..', '..x..'], ['...x...', '...x...', '..xwx..', 'xxwwwxx', '..xwx..', '...x...', '...x...']];
const brilho = (T, x, y, k, c) => mapa(T, ESTRELA[max(0, min(3, round(sin(k * PI) * 3.4)))], x, y, { x: c, w: '#ffffff' });
const anel = (T, x, y, r, q, f) => { const n = max(12, round(r * 5)); for (let i = 0; i < n; i++) { const a = i / n * TAU, c = f(a, i); if (c && (sin(a) > 0) === q) { px(T, x + cos(a) * r, y + sin(a) * r * .28, c); } } };   // q: metade da frente

// ---------- pétalas
const PETALA = [['..xxx.', '.xwwxx', 'xwwxxx', 'xxxxxd', '.xxdd.', '..d...'], ['...xxx', '..xwxx', '.xwxxd', 'xxxxd.', 'xxdd..'], ['.xxxxx.', 'xwwxxxd', '.xxddd.'], ['xxx...', 'xwwx..', 'xwxxx.', '.xxxxd', '..xddd']], PC = [{ x: '#ffb0d0', w: '#fff0f6', d: '#e8709c' }, { x: '#ff8fb8', w: '#ffd6e6', d: '#c8507e' }];
const petalas = frente => (T, x, y, t) => {
  for (let i = 0; i < 22; i++) { if ((i % 2 === 0) !== frente) continue; const v = 3.4 + acaso(i) * 2.2, k = (t / v + acaso(i + 40)) % 1, X = x + (acaso(i + 9) - .5) * 104 + sin(k * 9 + i) * 9 + k * 14 - 7, Y = y - 142 + k * 146; if (Y < y + 2) mapa(T, PETALA[floor(t * 4 + i) % 4], X, Y, PC[i & 1], i & 2); }
  if (frente) for (let i = 0; i < 9; i++) { const X = x + (acaso(i + 70) - .5) * 92; if (abs(X - x) > 20) mapa(T, ['.xxx.', 'xwxxd', '.ddd.'], X, y + 1 + acaso(i) * 5, PC[i & 1], i & 1); }
};
// ---------- notas
const NOTAS = [['..xxxxxx', '..xxxxxx', '..xx..xx', '..x....x', '..x....x', '.xx...xx', 'xxx..xxx', 'xxx..xxx', '.x....x.'], ['...xx..', '...xxx.', '...x.xx', '...x..x', '...x..x', '...x...', '.xxx...', 'xxxx...', 'xxx....'], ['...x', '...x', '...x', '...x', '...x', '.xxx', 'xxxx', 'xxx.']], NC = ['#ffcf4a', '#ff627d', '#49d9ff', '#aeff58'];
const notas = frente => (T, x, y, t) => {
  for (let l = 0; l < 3; l++) for (let a = 0; a < 110; a++) { const k = a / 110, g = k * TAU * 1.5 + t * 1.7, r = 30 + sin(k * PI) * 12; if ((sin(g) > 0) !== frente || k * 110 % 1 > .9) continue; const Y = y - 8 - k * 112 + l * 4 + sin(g) * 7; if (dit(a, l) < .3 + sin(k * PI) * .6) px(T, x + cos(g) * r, Y, ['#ffcf4a', '#ff8fb8', '#8ef0ff'][l]); }
  for (let i = 0; i < 7; i++) { const k = (t * .16 + i / 7) % 1, g = k * TAU * 1.5 + t * 1.7, r = 30 + sin(k * PI) * 12; if ((sin(g) > 0) !== frente) continue; const s = NOTAS[i % 3], c = NC[i % 4], X = x + cos(g) * r, Y = y - 8 - k * 112 + sin(g) * 7 + sin(t * 6 + i) * 1.5; mapa(T, s, X + 1, Y + 1, { x: '#33205e' }); mapa(T, s, X, Y, { x: c }); }
};
// ---------- brilhinho
const brilhinho = frente => (T, x, y, t) => { for (let i = 0; i < 18; i++) { if ((i % 3 > 0) !== frente) continue; const v = 1.3 + acaso(i) * .9, n = t / v + acaso(i + 5), k = n % 1, s = floor(n) * 13 + i, a = acaso(s) * TAU, X = x + cos(a) * (22 + acaso(s + 1) * 20), Y = y - 62 + sin(a) * 58; if (k < .75) brilho(T, X, Y - k * 5, k / .75, ['#ffcf4a', '#fff3b0', '#ffb0d0'][i % 3]); } };
// ---------- aura lendária: chama dourada em volta do corpo inteiro
const chama = (T, x, y, t) => {
  x = round(x); y = round(y); const q = floor(t * 12) / 12;
  for (let j = -4; j < 158; j++) { const h = j / 158, larg = 9 + 33 * Math.sqrt(max(0, sin(min(1, h * .95 + .05) * PI))) * (1 - h * .3); for (let i = -50; i <= 50; i++) {
    const X = x + i, Y = y - j; if (X < 0 || Y < 0 || X >= T.w || Y >= T.h) continue; const o = sin(i * .21 + q * 2.1) * 4 + sin(i * .5 - j * .09 + q * 8.6) * 4 + sin(j * .13 - q * 11 + (i > 0 ? 2 : 0)) * 3.4, d = 1 - (abs(i) + o * (.35 + h)) / larg - max(0, h - .74 + o * .02) * 3; if (d < 0) continue;
    const f = d + (dit(X, Y) - .5) * .16; px(T, X, Y, f > .56 ? '#fffbe4' : f > .34 ? '#fff3b0' : f > .2 ? '#ffdc5a' : f > .08 ? '#ffb52a' : '#ff7a2a'); } }
  anel(T, x, y + 1, 40, false, (a, i) => (i + floor(t * 20)) % 9 < 6 ? '#ffcf4a' : null);
};
const brasas = (T, x, y, t) => { anel(T, x, y + 1, 40, true, (a, i) => (i + floor(t * 20)) % 9 < 6 ? '#fff3b0' : null); for (let i = 0; i < 12; i++) { const k = (t * (.4 + acaso(i) * .3) + acaso(i + 3)) % 1, X = x + (acaso(i + 8) - .5) * 78 + sin(k * 8 + i) * 4, Y = y - k * 158; if (k < .3 && i % 4 === 0) brilho(T, X, Y, k / .3, '#fff3b0'); else { px(T, X, Y, k > .7 ? '#ff9a2a' : '#fff3b0'); if (k < .7) px(T, X, Y + 1, '#ffb52a'); } } };
// ---------- raios de protagonista
const raiosFundo = (T, x, y, t) => {
  const cy = y - 66, g = floor(t * 12) / 12 * .22, R = 84; for (let j = -R; j <= R; j++) for (let i = -R; i <= R; i++) { const X = round(x + i), Y = round(cy + j); if (Y > y + 2) continue; const r = hypot(i, j); if (r > R || r < 8) continue; const n = (Math.atan2(j, i) / TAU + g * .2) * 14, s = ((n % 1) + 1) % 1, L = 62 + (((floor(n) % 2) + 2) % 2) * 20; if (s > .54 || r > L) continue; const k = 1 - r / L; if (dit(X, Y) < k * 1.7 + .06) px(T, X, Y, s < .08 || s > .46 ? '#ffb52a' : k > .52 ? '#fff3b0' : '#ffdc5a'); }
};
const faisca = (T, x, y, t) => { const n = floor(t * 1.6), f = t * 1.6 % 1; if (f > .36) return; for (let z = 0; z < 3; z++) { const s = n * 7 + z, a = (acaso(s) - .5) * 2.4 + (z & 1 ? PI : 0); let X = x + cos(a) * 24, Y = y - 64 + sin(a) * 42; for (let i = 0; i < 5; i++) { const nx = X + cos(a) * 6 + (acaso(s + i * 3 + (f > .18)) - .5) * 11, ny = Y + sin(a) * 6 + (acaso(s + i * 5 + (f > .18)) - .5) * 11, m = max(abs(nx - X), abs(ny - Y), 1); for (let q = 0; q <= m; q++) { const U = X + (nx - X) * q / m, V = Y + (ny - Y) * q / m; px(T, U + 1, V, '#ff8a2a'); px(T, U, V, '#ffffff'); } X = nx; Y = ny; } } };
// ---------- glitch: fatias do próprio desenho saem do lugar
const glitch = (T, x, y, t) => {
  x = round(x); y = round(y); const c = t % 2.3, forte = c < .1 || c > .2 && c < .28 || c > 1.5 && c < 1.56, n = floor(t * 12);
  if (forte) for (let b = 0; b < 6; b++) { const Y0 = y - 124 + floor(acaso(n * 3 + b) * 118), H = 2 + floor(acaso(n + b * 7) * 7), d = round((acaso(n * 5 + b) - .5) * 16), cor = ['#49d9ff', '#ff4fc3', '#aeff58'][b % 3]; for (let Y = max(0, Y0); Y < min(T.h, Y0 + H); Y++) { const a = max(0, x - 34), z = min(T.w, x + 34), l = T.p.slice(Y * T.w + a, Y * T.w + z); for (let i = 0; i < l.length; i++) { const X = a + i + d; if (X >= 0 && X < T.w) { T.p[Y * T.w + X] = l[i]; if ((i + Y) % 3 === 0) luz(T, X, Y, cor, .55); } } } }
  const v = y - (t * 46 % 134); for (let i = -30; i <= 30; i++) { luz(T, x + i, v, '#8ef0ff', .7); if (i & 1) luz(T, x + i, v + 1, '#49d9ff', .45); if ((i + n) & 1) luz(T, x + i, v + 3, '#ff4fc3', .35); }
  holo(true)(T, x, y, t); for (let i = 0; i < 9; i++) { const k = (t * .5 + acaso(i)) % 1, X = x + (acaso(i + 31) - .5) * 88, Y = y - 6 - k * 126, s = 1 + (i % 3); if (k > .88 && n & 1) continue; const co = ['#49d9ff', '#ff4fc3', '#aeff58'][i % 3]; for (let q = 0; q < s; q++) for (let w = 0; w < s + 1; w++) px(T, X + w, Y + q, co); }
};
const holo = frente => (T, x, y, t) => { for (const [r, v, c, d] of [[42, 1, '#49d9ff', 7], [34, -1.6, '#ff4fc3', 4]]) anel(T, x, y, r, frente, a => floor((a + t * v) / TAU * d * 6) % 6 < 4 ? c : null); if (!frente) for (let i = -40; i <= 40; i++) { const f = 1 - (i / 41) ** 2, h = 20 * f ** .5; for (let q = 0; q < h; q++) if (((i + q) & 1) === 0 && dit(i & 3, q & 3) < (1 - q / h) * .8) luz(T, x + i, y - 9 * f ** .5 - q, '#49d9ff', .5); } };

// ---------- comemorações
const PAPEL = ['#ff5b52', '#ffcf4a', '#25aeaa', '#8f74f4', '#ff7ccb', '#fff3e2'];
const confete = (T, x, y, t, n, frente, abre = 60) => { for (let i = 0; i < n; i++) { if ((i % 3 === 0) === frente) continue; const a = acaso(i + 2), v = 70 + acaso(i + 5) * 70, l = i & 1 ? 1 : -1, u = max(0, t - acaso(i + 7) * .3), X = x - l * abre + l * (20 + a * 74) * min(1.6, u) * .9 + sin(t * 5 + i) * 2, Y = y - 8 - v * u * 1.7 + 78 * u * u; if (!u || Y > y + 4) continue; const c = PAPEL[i % 6], g = floor(t * 9 + i) % 4; if (i % 5 === 0) for (let q = 0; q < 7; q++) px(T, X + sin(q * .9 + t * 9) * 2, Y + q, c); else { px(T, X, Y, c); if (g < 3) px(T, X + 1, Y, c); if (g & 1) { px(T, X, Y + 1, c); px(T, X + 1, Y + 1, c); } } } };
const PISTA = ['#ff5b9a', '#ffcf4a', '#25c4d8', '#8f74f4'];
const danca = (T, { fase, k, t, x, y }) => {
  const s = min(1, k * 6, (1 - k) * 8), b = floor(t * 4.4); if (fase === 'atras') {
    for (let j = 0; j < 12; j++) { const h = j - 4, e = 1 + j * .035; for (let i = -50; i <= 50; i++) { const X = i * e, u = floor((i + 50) / 12.7), v = floor(j / 4), acesa = (u + v + b) % 3 === 0 || acaso(u * 9 + v * 5 + b) > .7; if (abs(i) > 50 * s) continue; const q = (i + 50) % 12.7 < 1 || j % 4 === 0; px(T, x + X, y + h, q ? '#33205e' : acesa ? PISTA[(u * 3 + v + b) % 4] : '#54309a'); } }
    for (let f = 0; f < 4; f++) { const a = sin(t * 1.7 + f * 1.6) * .5 + (f - 1.5) * .34, c = PISTA[f]; for (let r = 14; r < 150; r++) { const w = 1 + r * .075; for (let q = -w; q <= w; q++) { const X = round(x + sin(a) * r + q), Y = round(y - 150 + cos(a) * r); if (Y < y - 4 && dit(X, Y) < (1 - r / 156) * .7 * s) luz(T, X, Y, c, .42); } } }
    const gy = y - 160 + min(1, k * 7) * 12; for (let j = -7; j <= 7; j++) for (let i = -7; i <= 7; i++) { const r = hypot(i, j); if (r > 7.3) continue; px(T, x + i, gy + j, r > 6.4 ? '#33205e' : ((floor((i + t * 9) / 2) + floor(j / 2)) & 1) ? (i + j < -3 ? '#ffffff' : '#c9d0f4') : (acaso(floor((i + t * 9) / 2) * 7 + floor(j / 2)) > .7 ? PISTA[abs(i + j) % 4] : '#8a90c8')); } for (let j = 8; j < 20; j++) px(T, x, gy - j, '#33205e');
  } else for (let i = 0; i < 6; i++) { const q = (t * .7 + i / 6) % 1; if (q < .85) mapa(T, NOTAS[i % 3], x + (i & 1 ? 1 : -1) * (30 + (i * 7 % 12)) + sin(q * 7) * 3, y - 40 - q * 70, { x: PISTA[i % 4] }); }
};
const GOL = ['.xxxx..xxxx.xx....xx', 'xx....xx..xxxx....xx', 'xx.xx.xx..xxxx....xx', 'xx..x.xx..xxxx......', '.xxxx..xxxx.xxxxx.xx'];
const pulo = (T, { fase, k, t, x, y }) => {
  if (fase === 'atras') { // letreiro que pula junto
    const s = min(1, k * 7), e = k > .84 ? (1 - k) / .16 : 1, z = 3, W = GOL[0].length; for (let j = 0; j < 5 * z; j++) for (let i = 0; i < W * z; i++) { if (GOL[floor(j / z)][floor(i / z)] !== 'x' || dit(i, j) > e) continue; const l = floor(i / z), Y = y - 110 - 40 * s + j + sin(t * 9 - l * .5) * 3 + (1 - s) * 30, X = x - W * z / 2 + i; px(T, X + 1, Y + 2, '#33205e'); px(T, X, Y, j < 5 ? '#fff3b0' : j < 10 ? '#ffcf4a' : '#ff9a3a'); }
    const q = (k - .42) / .4; if (q > 0 && q < 1) for (let r = 0; r < 2; r++) anel(T, x, y, 12 + q * 52 - r * 5, false, (a, i) => dit(i, r) > q ? '#fff3e2' : null); }
  else { const q = (k - .42) / .4; if (q > 0 && q < 1) for (let i = 0; i < 12; i++) { const a = i / 12 * TAU, r = 10 + q * 38, h = sin(q * PI) * 9; if (sin(a) > -.2) for (let j = 0; j < 3 * (1 - q); j++) px(T, x + cos(a) * r + j, y + sin(a) * r * .25 - h, '#fff3e2'); } }
  confete(T, x, y, t, 46, fase === 'frente');
};
const malha = (T, { fase, k, t, x, y }) => {
  const r = t * 1.25, n = floor(r), f = r % 1, forte = f < .5 ? f * 2 : 0; if (fase === 'atras') { for (let i = 0; i < 16; i++) { const a = i / 16 * TAU, R0 = 48 + forte * 22; if (forte && forte < .9) for (let q = 0; q < 9 * (1 - forte) + 2; q++) px(T, x + cos(a) * (R0 + q), y - 66 + sin(a) * (R0 + q) * 1.12, i & 1 ? '#ffcf4a' : '#ff8a3a'); } anel(T, x, y + 1, 30 + forte * 16, false, (a, i) => forte && dit(i, 1) > forte ? '#ffcf4a' : null); }
  else { for (let i = 0; i < 6; i++) { const q = (t * 1.25 + i * .17) % 1, l = i & 1 ? 1 : -1, X = x + l * (13 + q * 17), Y = y - 108 - sin(q * PI) * 13 + q * q * 20; if (q < .8) { px(T, X, Y, '#8ef0ff'); px(T, X, Y + 1, '#49d9ff'); px(T, X + l, Y + 1, '#ffffff'); } }
    for (let b = 0; b <= 6; b++) { const X = x - 21 + b * 6, on = b <= min(6, n * 2 + (f > .3)); for (let j = 0; j < 6; j++) for (let i = 0; i < 5; i++) { const bo = !j || j === 5 || !i || i === 4; px(T, X + i, y - 146 + j - (on && f < .2 ? 1 : 0), bo ? '#33205e' : on ? (j < 3 ? '#fff3b0' : b > 4 ? '#ff5b52' : '#ffcf4a') : '#6a4aa8'); } } }
};
const heroi = (T, { fase, k, t, x, y }) => {
  const s = min(1, k * 5, (1 - k) * 6), S = 1 - (1 - s) ** 3; if (fase === 'atras') {
    for (let j = -150; j < 6; j++) { const w = 13 + (j + 150) * .2; for (let i = -w; i <= w; i++) { const X = round(x + 30 - (j + 150) * .19 + i), Y = round(y + j), b = 1 - abs(i) / w; if (dit(X, Y) < b * 1.2 * S) luz(T, X, Y, '#fff3b0', .4); } }
    anel(T, x, y + 1, 38 * S, false, () => '#fff3b0'); for (let i = 0; i < 22; i++) { const q = (t * (1.1 + acaso(i)) + acaso(i + 4)) % 1, Y = y - 8 - acaso(i + 9) * 136, X = x + 90 - q * 180; for (let j = 0; j < 7 + acaso(i) * 12; j++) if (s > .5) luz(T, X + j, Y, '#ffffff', .5); }
  } else { anel(T, x, y + 1, 38 * S, true, () => '#fff3b0'); for (let i = 0; i < 9; i++) { const q = (t * .55 + acaso(i)) % 1, X = x + 60 - q * 124, Y = y - 20 - acaso(i + 3) * 96 + sin(q * 9 + i) * 6; if (s > .4) mapa(T, PETALA[floor(t * 7 + i) % 4], X, Y, { x: '#ff8a3a', w: '#ffcf4a', d: '#c2502a' }); }
    const h = round(13 * S), a = max(0, y - 158), b = min(T.h, y + 22); for (let Y = 0; Y < h; Y++) for (let X = 0; X < T.w; X++) { px(T, X, a + Y, '#150a26'); px(T, X, b - 1 - Y, '#150a26'); } if (k > .3 && k < .5) brilho(T, x + 7, y - 101, (k - .3) / .2, '#ffffff'); }
};

export default {
  hologlitch: { slot: 'efeito', atras: holo(false), frente: glitch },
  petalas: { slot: 'efeito', atras: petalas(false), frente: petalas(true) },
  notas: { slot: 'efeito', atras: notas(false), frente: notas(true) },
  auraouro: { slot: 'efeito', atras: chama, frente: brasas },
  brilhinho: { slot: 'efeito', atras: brilhinho(false), frente: brilhinho(true) },
  raios: { slot: 'efeito', atras: raiosFundo, frente: faisca },
  fdanca: { slot: 'festa', anim: 'danca', dur: 3, roteiro: danca },
  fpulo: { slot: 'festa', anim: 'pulo', dur: 2, roteiro: pulo, gente: k => ({ anim: k < .56 ? 'pulo' : 'festa' }) },
  fmalha: { slot: 'festa', anim: 'malha', dur: 2.8, roteiro: malha },
  fheroi: { slot: 'festa', anim: 'heroi', dur: 2.6, roteiro: heroi },
  pcruzado: { slot: 'pose', anim: 'cruzado' }, paponta: { slot: 'pose', anim: 'aponta' }, pselfie: { slot: 'pose', anim: 'selfie' }, ple: { slot: 'pose', anim: 'le' },
};
