

const TAB = {
  M: { bits: 0, ec: [10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26], n: [1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16] },
  L: { bits: 1, ec: [7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28], n: [1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8] },
};
const EXP = new Uint8Array(512), LOG = new Uint8Array(256);
for (let i = 0, x = 1; i < 255; i++) { EXP[i] = EXP[i + 255] = x; LOG[x] = i; x = x << 1 ^ (x > 127 ? 0x11d : 0); }
const mult = (a, b) => a && b ? EXP[LOG[a] + LOG[b]] : 0;
const totalBits = v => { let r = (16 * v + 128) * v + 64; if (v > 1) { const n = Math.floor(v / 7) + 2; r -= (25 * n - 10) * n - 55; if (v > 6) r -= 36; } return r; };
const totalBytes = v => totalBits(v) >> 3;
const cabem = (v, N) => totalBytes(v) - TAB[N].ec[v - 1] * TAB[N].n[v - 1];

function correcao(dados, n) {
  let g = [1]; for (let i = 0; i < n; i++) { const p = new Array(g.length + 1).fill(0); g.forEach((c, j) => { p[j] ^= c; p[j + 1] ^= mult(c, EXP[i]); }); g = p; }
  const r = new Uint8Array(n); for (const b of dados) { const f = b ^ r[0]; r.copyWithin(0, 1); r[n - 1] = 0; if (f) for (let i = 0; i < n; i++) r[i] ^= mult(g[i + 1], f); } return r;
}
function codifica(bytes, v, N) {
  const cap = cabem(v, N), d = new Uint8Array(cap); let p = 0; const poe = (x, n) => { while (n--) { if (x >> n & 1) d[p >> 3] |= 128 >> (p & 7); p++; } };
  poe(4, 4); poe(bytes.length, v < 10 ? 8 : 16); for (const b of bytes) poe(b, 8); p = Math.min(cap * 8, p + 4); p = Math.ceil(p / 8); for (let i = 0; p < cap; i ^= 1) d[p++] = i ? 0x11 : 0xec;
  const n = TAB[N].n[v - 1], ec = TAB[N].ec[v - 1], curtos = n - totalBytes(v) % n, tam = Math.floor(cap / n), B = []; let k = 0;
  for (let i = 0; i < n; i++) { const x = d.subarray(k, k += tam + (i >= curtos)); B.push([x, correcao(x, ec)]); }
  const s = []; for (let i = 0; i <= tam; i++) for (const [x] of B) if (i < x.length) s.push(x[i]); for (let i = 0; i < ec; i++) for (const [, e] of B) s.push(e[i]); return s;
}
const MASC = [(x, y) => (x + y) % 2, (x, y) => y % 2, x => x % 3, (x, y) => (x + y) % 3, (x, y) => (Math.floor(x / 3) + (y >> 1)) % 2, (x, y) => x * y % 2 + x * y % 3, (x, y) => (x * y % 2 + x * y % 3) % 2, (x, y) => ((x + y) % 2 + x * y % 3) % 2];

function nota(m, T) {
  let r = 0, esc = 0; const olho = [1, 0, 1, 1, 1, 0, 1];
  for (let e = 0; e < 2; e++) for (let a = 0; a < T; a++) {
    const L = i => e ? m[i * T + a] : m[a * T + i]; let c = 1; for (let i = 1; i <= T; i++) { if (i < T && L(i) === L(i - 1)) c++; else { if (c > 4) r += c - 2; c = 1; } }
    for (let i = 0; i + 7 <= T; i++) { if (!olho.every((o, k) => L(i + k) === o)) continue; const claro = d => { for (let k = 0; k < 4; k++) { const q = d < 0 ? i - 1 - k : i + 7 + k; if (q >= 0 && q < T && L(q)) return false; } return true; }; if (claro(-1)) r += 40; if (claro(1)) r += 40; }
  }
  for (let y = 0; y < T; y++) for (let x = 0; x < T; x++) { const v = m[y * T + x]; esc += v; if (x && y && v === m[y * T + x - 1] && v === m[(y - 1) * T + x] && v === m[(y - 1) * T + x - 1]) r += 3; }
  return r + Math.floor(Math.abs(esc / (T * T) * 20 - 10)) * 10;
}

export function qr(texto) {
  const bytes = new TextEncoder().encode(String(texto)); let v, N; const cabe = (a, n) => 4 + (a < 10 ? 8 : 16) + bytes.length * 8 <= cabem(a, n) * 8;
  
  for (v = 1; v <= 20; v++) if (N = v <= 8 && cabe(v, 'M') ? 'M' : (v > 8 || !cabe(8, 'M')) && cabe(v, 'L') ? 'L' : null) break; if (!N) return null;
  const T = v * 4 + 17, m = new Uint8Array(T * T), fixo = new Uint8Array(T * T), F = (x, y, b) => { if (x >= 0 && y >= 0 && x < T && y < T) { m[y * T + x] = b ? 1 : 0; fixo[y * T + x] = 1; } };
  for (let i = 0; i < T; i++) { F(6, i, i % 2 === 0); F(i, 6, i % 2 === 0); }
  if (v > 1) { const n = Math.floor(v / 7) + 2, passo = Math.ceil((v * 4 + 4) / (n * 2 - 2)) * 2, P = [6]; for (let i = n - 2; i >= 0; i--) P.push(T - 7 - i * passo); P.forEach((cy, j) => P.forEach((cx, i) => { if (!i && !j || !i && j === n - 1 || i === n - 1 && !j) return; for (let b = -2; b < 3; b++) for (let a = -2; a < 3; a++) F(cx + a, cy + b, Math.max(Math.abs(a), Math.abs(b)) !== 1); })); }
  for (const [cx, cy] of [[3, 3], [T - 4, 3], [3, T - 4]]) for (let b = -4; b < 5; b++) for (let a = -4; a < 5; a++) { const d = Math.max(Math.abs(a), Math.abs(b)); F(cx + a, cy + b, d !== 2 && d !== 4); }
  const formato = k => { const d = TAB[N].bits << 3 | k; let r = d; for (let i = 0; i < 10; i++) r = r << 1 ^ (r >> 9) * 0x537; const b = (d << 10 | r) ^ 0x5412, B = i => b >> i & 1; for (let i = 0; i < 6; i++) F(8, i, B(i)); F(8, 7, B(6)); F(8, 8, B(7)); F(7, 8, B(8)); for (let i = 9; i < 15; i++) F(14 - i, 8, B(i)); for (let i = 0; i < 8; i++) F(T - 1 - i, 8, B(i)); for (let i = 8; i < 15; i++) F(8, T - 15 + i, B(i)); F(8, T - 8, 1); };
  formato(0); if (v > 6) { let r = v; for (let i = 0; i < 12; i++) r = r << 1 ^ (r >> 11) * 0x1f25; const b = v << 12 | r; for (let i = 0; i < 18; i++) { const a = T - 11 + i % 3, c = Math.floor(i / 3); F(a, c, b >> i & 1); F(c, a, b >> i & 1); } }
  const s = codifica(bytes, v, N); let i = 0; for (let d = T - 1; d > 0; d -= 2) { if (d === 6) d = 5; for (let q = 0; q < T; q++) for (let k = 0; k < 2; k++) { const x = d - k, y = d + 1 & 2 ? q : T - 1 - q; if (!fixo[y * T + x] && i < s.length * 8) { m[y * T + x] = s[i >> 3] >> 7 - (i & 7) & 1; i++; } } }
  const aplica = k => { for (let y = 0; y < T; y++) for (let x = 0; x < T; x++) if (!fixo[y * T + x] && !MASC[k](x, y)) m[y * T + x] ^= 1; };
  let melhor = 0, menor = Infinity; for (let k = 0; k < 8; k++) { aplica(k); formato(k); const n = nota(m, T); if (n < menor) { menor = n; melhor = k; } aplica(k); }
  aplica(melhor); formato(melhor); return Array.from({ length: T }, (_, y) => Array.from(m.subarray(y * T, (y + 1) * T), Boolean));
}
 
export function desenhoQr(texto, rotulo = 'Código para apontar a câmera', lado = 172) {
  const m = qr(texto); if (!m) return null; const dpr = Math.max(1, globalThis.devicePixelRatio || 1), n = m.length + 8, k = Math.max(2, Math.floor(lado * dpr / n)), c = document.createElement('canvas'); c.width = c.height = n * k; c.style.width = c.style.height = `${Math.round(n * k / dpr * 100) / 100}px`; c.className = 'qr'; c.setAttribute('role', 'img'); c.setAttribute('aria-label', rotulo);
  const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, n * k, n * k); g.fillStyle = '#111'; m.forEach((l, y) => l.forEach((v, x) => { if (v) g.fillRect((x + 4) * k, (y + 4) * k, k, k); })); return c;
}
