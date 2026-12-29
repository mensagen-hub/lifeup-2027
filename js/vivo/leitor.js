


export const VERSAO_LU = 1, PASSO = [.00025, .0004]; 
const NC = 1 << 16, R1 = new Uint16Array(256), R2 = new Uint16Array(256), cls = a => 32 - Math.clz32(a); for (let i = 0; i < 256; i++) { R1[i] = 65536 / (Math.min(i, 40) + 1.6); R2[i] = 65536 / (i + 2); }
const PA = new Uint16Array(NC), PB = new Uint16Array(NC), PN = new Uint8Array(NC);
 
export class Le {
  constructor(b, p = 0) { this.b = b; this.p = p; this.s = new Uint32Array(2); this.s[0] = 4294967295; for (let i = 0; i < 4; i++) this.s[1] = this.s[1] * 256 + (b[this.p++] | 0); PA.fill(32768); PB.fill(32768); PN.fill(0); }
  aprende(k, v) { const n = PN[k]; if (v) { PA[k] += (65535 - PA[k]) * R1[n] >>> 16; PB[k] += (65535 - PB[k]) * R2[n] >>> 16; } else { PA[k] -= PA[k] * R1[n] >>> 16; PB[k] -= PB[k] * R2[n] >>> 16; } if (n < 250) PN[k] = n + 1; }
  chance(k) { const p = PA[k] + PB[k] >>> 1; return p < 24 ? 24 : p > 65511 ? 65511 : p; }
  bit(k) { const s = this.s, m = (s[0] >>> 16) * this.chance(k); let v = 0; if (s[1] < m) { s[0] = m; v = 1; } else { s[1] -= m; s[0] -= m; } this.aprende(k, v); while (s[0] < 16777216) { s[0] *= 256; s[1] = s[1] * 256 + (this.b[this.p++] | 0); } return v; }
}

function num(io, k, v) { const g = v !== undefined; if (io.bit(k, g && v === 0)) return 0; const s = io.bit(k + 1, g && v < 0), a = g ? Math.abs(v) - 1 : 0, t = g ? cls(a) : 0; let n = 0, r = 1; while (!io.bit(k + 2 + n, g && t === n)) if (++n > 16) throw Error('malha'); if (!n) return s ? -1 : 1; for (let i = n - 2; i >= 0; i--) { const w = n - 2 - i; r = r * 2 + io.bit(w === 0 ? k + 20 + n : w === 1 ? k + 34 + n * 2 + (r & 1) : 16 + i, g && a >> i & 1); } return s ? -r - 1 : r + 1; }
const liso = (io, n, v) => { let r = 0; for (let i = cls(n - 1) - 1; i >= 0; i--) r = r * 2 + io.bit(32 + i, v !== undefined && v >> i & 1); return r; };

const MOLDE = '{"z":["pele","detalhe","sola","camiseta","gola","cabelo","metal","forro","barra","calca","barriga","ferragem"],"t":[0.4704,0.3872,0.1603],"f":{"lugar":"cabeca","cores":{"detalhe":"#fffaf0","gola":"#1f8a5b"},"acab":{"metal":"metal","sola":"fosco","detalhe":"tecido"},"areas":{"frente":{"c":[0,-0.12,0.61],"u":[1.12,0,0],"v":[0,0,1.12],"n":[0,-1,0],"t":0.036,"f":0.06,"zona":["camiseta","detalhe"]},"costas":{"c":[0,';
const letra = (io, h, b, so) => { let r = 1; for (let j = 7; j >= 0; j--) { const v = b === undefined ? undefined : b >> j & 1; if (so) { io.aprende(h + r, v); r = r * 2 + v; } else r = r * 2 + io.bit(h + r, v); } return r & 255; }, gaveta = (a, c) => 27648 + (((a * 31 + c * 7) & 127) << 8);
export function texto(io, t) { const b = t === undefined ? null : new TextEncoder().encode(t), o = []; let a = 0, c = 0; for (const x of new TextEncoder().encode(MOLDE)) { letra(io, gaveta(a, c), x, 1); c = a; a = x; } a = c = 0; const n = liso(io, 65536, b?.length); for (let i = 0; i < n; i++) { const x = letra(io, gaveta(a, c), b ? b[i] : undefined); o.push(x); c = a; a = x; } return new TextDecoder().decode(Uint8Array.from(o)); }
const nx = h => h % 3 === 2 ? h - 2 : h + 1;
const de = (V, A, t, C) => V && C.from({ length: V.length * t }, (_, i) => A[V[i / t | 0] * t + i % t]);
function ligacao(io, f, nv, nt) {
  
  const T = new Int32Array(nt * 3), G = new Int32Array(nt * 3).fill(-1), fo = new Int32Array(nv).fill(-1), fi = new Int32Array(nv).fill(-1), va = new Uint8Array(nv), fila = new Int32Array(nt * 3); let n = 0, t = 0, ult = 0, fa = 0, fb = 0, ini = 0;
  if (f) { f.novo = new Int32Array(nv).fill(-1); f.velho = new Int32Array(nv); f.foi = new Uint8Array(nt); f.ordem = []; f.he = new Map(); for (let h = 0; h < nt * 3; h++) { const k = f.I[h] * 65536 + f.I[nx(h)]; f.he.has(k) ? f.he.get(k).push(h) : f.he.set(k, [h]); } }
  const nasce = r => { if (n >= nv) throw Error('malha'); if (f) { f.novo[r] = n; f.velho[n] = r; } return n++; }, vert = (r, k) => { const q = f && f.novo[r]; return io.bit(k, f && q < 0) ? nasce(r) : liso(io, n, f ? q : undefined); };
  const poe = (a, b, c) => { const h = t++ * 3; T[h] = a; T[h + 1] = b; T[h + 2] = c; for (let i = h; i < h + 3; i++) { const x = T[i], y = T[nx(i)]; let g = fo[y]; if (g < 0 || T[nx(g)] !== x) { g = fi[x]; if (g >= 0 && T[g] !== y) g = -1; } if (g >= 0) { G[g] = i; G[i] = g; if (fo[y] === g) fo[y] = -1; if (fi[x] === g) fi[x] = -1; } va[x]++; } for (let i = h; i < h + 3; i++) if (G[i] < 0) { fo[T[i]] = fi[T[nx(i)]] = i; fila[fb++] = i; } };
  while (t < nt) {
    if (fa >= fb) { let r = 0; if (f) { while (f.foi[ini]) ini++; r = ini; f.foi[r] = 1; f.ordem.push(r); r *= 3; } const a = vert(f && f.I[r], 48), b = vert(f && f.I[r + 1], 49), c = vert(f && f.I[r + 2], 50); poe(a, b, c); continue; }
    const h = fila[fa++]; if (G[h] >= 0) continue; const x = T[h], y = T[nx(h)], e = fi[x] < 0 ? -1 : T[fi[x]], d = fo[y] < 0 ? -1 : T[nx(fo[y])]; let rz, z = -1, o; 
    if (f) { const l = f.he.get(f.velho[y] * 65536 + f.velho[x]), q = l?.find(q => !f.foi[q / 3 | 0]); if (q === undefined) o = 3; else { rz = f.I[nx(nx(q))]; f.foi[q / 3 | 0] = 1; f.ordem.push(q / 3 | 0); z = f.novo[rz]; o = z < 0 ? 0 : z === e ? 1 : z === d ? 2 : 4; } }
    const kc = (e >= 0 ? 1 : 0) + (d >= 0 ? 2 : 0) + (e >= 0 && e === d ? 4 : 0);
    if (io.bit(1024 + (Math.min(va[x], 7) * 8 + Math.min(va[y], 7)) * 5 + ult, o === 0)) { z = nasce(rz); o = 0; } else if (e >= 0 && io.bit(1344 + kc * 8 + (va[x] > 3 ? 1 : 0) + (ult === 1 ? 2 : 0) + (va[e] > 3 ? 4 : 0), o === 1)) { z = e; o = 1; } else if (d >= 0 && d !== e && io.bit(1408 + kc * 8 + (va[y] > 3 ? 1 : 0) + (ult === 2 ? 2 : 0), o === 2)) { z = d; o = 2; } else if (io.bit(1472 + (ult === 3 ? 1 : 0) + (kc ? 2 : 0), o === 3)) o = 3; else { z = liso(io, n, z); o = 4; }
    ult = o; if (o !== 3) poe(y, x, z);
  }
  return { T, G };
}
function cantos(nv, nt, T, G) {
  
  const q0 = new Int32Array(nv + 1), qt = new Int32Array(nt * 3), bn = new Int32Array(nv).fill(-1), bp = new Int32Array(nv).fill(-1); for (let h = 0; h < nt * 3; h++) q0[T[h] + 1]++; for (let i = 0; i < nv; i++) q0[i + 1] += q0[i]; { const c = q0.slice(); for (let h = 0; h < nt * 3; h++) { qt[c[T[h]]++] = h; if (G[h] < 0) { bn[T[h]] = T[nx(h)]; bp[T[nx(h)]] = T[h]; } } }
  return { q0, qt, bn, bp };
}
function fila2(nv, T, q0, qt) {
  
  const sai = new Uint8Array(nv), ordem = new Int32Array(nv), cai = [[], [], [], []], pt = new Uint8Array(nv); let w = 0; for (let k = 0; k < nv; k++) { let v = -1; for (let j = 3; j >= 0 && v < 0; j--) while (cai[j].length) { const x = cai[j].pop(); if (!sai[x]) { v = x; break; } } if (v < 0) { while (sai[w]) w++; v = w; } sai[v] = 1; ordem[k] = v; for (let i = q0[v]; i < q0[v + 1]; i++) { const a = T[nx(qt[i])], b = T[nx(nx(qt[i]))]; if (sai[a]) { if (!sai[b]) cai[Math.min(3, ++pt[b])].push(b); } else if (sai[b]) cai[Math.min(3, ++pt[a])].push(a); else cai[0].push(a); } } return ordem;
}
function posicoes(io, f, nv, T, G, q0, qt, bn, bp, ordem) {
  const sai = new Uint8Array(nv);
  const FP = de(f?.velho, f?.P, 3, Float64Array), P = new Float64Array(nv * 3), er = new Uint8Array(nv), gm = new Int32Array(nv).fill(-1), par = new Int32Array(nv).fill(-1), bs = [], pr = new Float64Array(3), S = new Float64Array(9), mesmo = (a, b) => FP[a * 3] === FP[b * 3] && FP[a * 3 + 1] === FP[b * 3 + 1] && FP[a * 3 + 2] === FP[b * 3 + 2]; let ud = 0, dg = null; if (f) { dg = new Int32Array(nv).fill(-1); const mp = new Map(); for (const v of ordem) if (bn[v] >= 0 || bp[v] >= 0) { const k = FP.subarray(v * 3, v * 3 + 3).join(); if (mp.has(k)) dg[v] = mp.get(k); mp.set(k, v); } }
  for (let vi = 0; vi < nv; vi++) {
    const v = ordem[vi]; if (vi) sai[ordem[vi - 1]] = 1;
    if (bn[v] >= 0 || bp[v] >= 0) { 
      const c = []; for (let l = 0; l < 2; l++) { const A = l ? bp : bn, B = l ? bn : bp, u = A[v]; if (u >= 0 && sai[u] && gm[u] >= 0) for (const w of [B[gm[u]], A[gm[u]]]) if (w >= 0 && sai[w] && w !== u && !c.includes(w)) c.push(w); }
      let g = f ? dg[v] : undefined; if (f && g >= 0) g = c.find(w => mesmo(w, v)) ?? g; const tem = io.bit(1480 + ud * 4 + Math.min(c.length, 3), f && g >= 0); ud = tem;
      if (tem) { let ac = -1; for (let i = 0; i < c.length; i++) if (io.bit(1488 + i, f && g === c[i])) { ac = c[i]; break; } if (ac < 0) ac = bs[liso(io, bs.length, f ? bs.indexOf(g) : undefined)]; gm[v] = par[v] = ac; if (gm[ac] < 0) gm[ac] = v; for (let k = 0; k < 3; k++) P[v * 3 + k] = P[ac * 3 + k]; er[v] = er[ac]; bs.push(v); continue; } bs.push(v);
    }
    let m = 0, mv = 0, x0 = 0, x1 = 0, x2 = 0, y0 = 0, y1 = 0, y2 = 0, f0 = 0, f1 = 0, f2 = 0, ee = 0; for (let i = q0[v]; i < q0[v + 1]; i++) {
      const h = qt[i], a = T[nx(h)], b = T[nx(nx(h))], ka = sai[a], kb = sai[b], A = a * 3, B = b * 3; if (ka) { mv++; y0 += P[A]; y1 += P[A + 1]; y2 += P[A + 2]; ee += er[a]; } if (kb) { mv++; y0 += P[B]; y1 += P[B + 1]; y2 += P[B + 2]; ee += er[b]; }
      if (ka && kb) { const g = G[nx(h)]; if (g >= 0) { const c = T[nx(nx(g))], D = c * 3; if (sai[c]) { m++; const ux = P[A] - P[D], uy = P[A + 1] - P[D + 1], uz = P[A + 2] - P[D + 2], wx = P[B] - P[D], wy = P[B + 1] - P[D + 1], wz = P[B + 2] - P[D + 2]; x0 += P[A] + wx; x1 += P[A + 1] + wy; x2 += P[A + 2] + wz; f0 += uy * wz - uz * wy; f1 += uz * wx - ux * wz; f2 += ux * wy - uy * wx; } } }
    }
    if (m) { pr[0] = x0 / m; pr[1] = x1 / m; pr[2] = x2 / m; } else if (mv) { pr[0] = y0 / mv; pr[1] = y1 / mv; pr[2] = y2 / mv; } else for (let k = 0; k < 3; k++) pr[k] = vi ? P[ordem[vi - 1] * 3 + k] : 0;
    
    let q = Math.sqrt(f0 * f0 + f1 * f1 + f2 * f2), pt = PASSO[0]; S.fill(0); S[0] = S[4] = S[8] = 1; if (m && q > 1e-12) { f0 /= q; f1 /= q; f2 /= q; let d0 = pr[0] - y0 / mv, d1 = pr[1] - y1 / mv, d2 = pr[2] - y2 / mv, k = d0 * f0 + d1 * f1 + d2 * f2; d0 -= k * f0; d1 -= k * f1; d2 -= k * f2; q = Math.sqrt(d0 * d0 + d1 * d1 + d2 * d2); if (q > 1e-9) { d0 /= q; d1 /= q; d2 /= q; S[0] = f0; S[1] = f1; S[2] = f2; S[3] = d0; S[4] = d1; S[5] = d2; S[6] = f1 * d2 - f2 * d1; S[7] = f2 * d0 - f0 * d2; S[8] = f0 * d1 - f1 * d0; pt = PASSO[1]; } }
    const kx = 1536 + ((m > 3 ? 3 : m) * 6 + (mv ? Math.min(5, Math.round(ee / mv) >> 1) : 5)) * 576; let s = 0, u = 0; x0 = pr[0]; x1 = pr[1]; x2 = pr[2]; for (let k = 0; k < 3; k++) { const ps = k ? pt : PASSO[0], j = k * 3, e = num(io, kx + (j + u) * 64, FP ? Math.round(((FP[v * 3] - pr[0]) * S[j] + (FP[v * 3 + 1] - pr[1]) * S[j + 1] + (FP[v * 3 + 2] - pr[2]) * S[j + 2]) / ps) : undefined); x0 += S[j] * e * ps; x1 += S[j + 1] * e * ps; x2 += S[j + 2] * e * ps; s += Math.abs(e); u = k ? Math.min(2, cls(s) >> 2) : Math.min(2, cls(s) >> 1); } er[v] = Math.min(15, cls(s)); P[v * 3] = x0; P[v * 3 + 1] = x1; P[v * 3 + 2] = x2;
  }
  return { P, par };
}
function roda(nv, nt, T, q0, qt, par) {
  
  const z0 = new Int32Array(nv + 1), zt = new Int32Array(nt * 6 + nv), marca = new Int32Array(nv).fill(-1); { let c = 0; for (let v = 0; v < nv; v++) { z0[v] = c; marca[v] = v; if (par[v] >= 0 && par[v] < v) { zt[c++] = par[v]; marca[par[v]] = v; } else if (par[v] >= 0) { par[par[v]] = par[par[v]] < 0 ? v : par[par[v]]; par[v] = -1; } for (let i = q0[v]; i < q0[v + 1]; i++) for (let k = 0, h = qt[i]; k < 2; k++) { h = nx(h); const a = T[h]; if (a < v && marca[a] !== v) { marca[a] = v; zt[c++] = a; } } } z0[nv] = c; }
  return { z0, zt };
}
function daForma(nv, nt, T, P) {
  
  const N = new Float64Array(nv * 3); for (let i = 0; i < nt * 3; i += 3) { const a = T[i] * 3, b = T[i + 1] * 3, c = T[i + 2] * 3, ux = P[b] - P[a], uy = P[b + 1] - P[a + 1], uz = P[b + 2] - P[a + 2], vx = P[c] - P[a], vy = P[c + 1] - P[a + 1], vz = P[c + 2] - P[a + 2], wx = vx - ux, wy = vy - uy, wz = vz - uz, x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx, lu = Math.sqrt(ux * ux + uy * uy + uz * uz) || 1e-9, lv = Math.sqrt(vx * vx + vy * vy + vz * vz) || 1e-9, lw = Math.sqrt(wx * wx + wy * wy + wz * wz) || 1e-9, ka = 1 / (lu * lv), kb = 1 / (lu * lw), kc = 1 / (lv * lw); N[a] += x * ka; N[a + 1] += y * ka; N[a + 2] += z * ka; N[b] += x * kb; N[b + 1] += y * kb; N[b + 2] += z * kb; N[c] += x * kc; N[c + 1] += y * kc; N[c + 2] += z * kc; }
  return N;
}
function normais(io, f, nv, N, par, z0, zt) {
  const O = new Int8Array(nv * 2), en = new Uint8Array(nv), FO = de(f?.velho, f?.O, 2, Int8Array); let ui = 0;
  for (let v = 0; v < nv; v++) {
    const g = par[v]; if (g >= 0) { ui = io.bit(1500 + ui, FO && FO[v * 2] === O[g * 2] && FO[v * 2 + 1] === O[g * 2 + 1]); if (ui) { O[v * 2] = O[g * 2]; O[v * 2 + 1] = O[g * 2 + 1]; en[v] = en[g]; continue; } }
    let x = N[v * 3], y = N[v * 3 + 1], z = N[v * 3 + 2], ee = 0; const s = Math.abs(x) + Math.abs(y) + Math.abs(z) || 1, z1 = z0[v + 1] - z0[v]; x /= s; y /= s; if (z < 0) { const a = x; x = (1 - Math.abs(y)) * (a < 0 ? -1 : 1); y = (1 - Math.abs(a)) * (y < 0 ? -1 : 1); } for (let i = z0[v]; i < z0[v + 1]; i++) ee += en[zt[i]];
    const k = 15360 + (z1 ? Math.min(5, Math.round(ee / z1 * 1.5)) : 5) * 256, p0 = Math.round(x * 127), p1 = Math.round(y * 127), e0 = num(io, k, FO ? FO[v * 2] - p0 : undefined), e1 = num(io, k + (1 + Math.min(2, cls(Math.abs(e0)))) * 64, FO ? FO[v * 2 + 1] - p1 : undefined); O[v * 2] = p0 + e0; O[v * 2 + 1] = p1 + e1; en[v] = cls(Math.abs(e0) + Math.abs(e1));
  }
  return O;
}
function cores(io, f, nv, par, z0, zt) {
  
  const C = new Uint8Array(nv * 4), FC = de(f?.velho, f?.C, 4, Uint8Array); for (const k of [3, 0, 1, 2]) {
    const varia = io.bit(1504 + k, FC && FC.some((x, i) => (i & 3) === k && x !== FC[k])); if (!varia) { const x = liso(io, 256, FC ? FC[k] : undefined); for (let v = 0; v < nv; v++) C[v * 4 + k] = x; continue; } const g = k === 3 ? 17 : k || io.bit(1508, FC && FC.some((x, i) => !(i & 3) && x & 3)) ? 1 : 4; let ue = 0;
    for (let v = 0; v < nv; v++) { const i0 = z0[v], i1 = z0[v + 1], ge = par[v] >= 0; let s = 0, lo = 255, hi = 0; for (let i = i0; i < i1; i++) { const c = C[zt[i] * 4 + k]; s += c; if (c < lo) lo = c; if (c > hi) hi = c; }
      if (k === 3) { let p = i1 > i0 ? C[zt[i0] * 4 + 3] : 0; if (lo !== hi && i1 > i0) { let m = 0; for (let i = i0; i < i1; i++) { const x = C[zt[i] * 4 + 3]; let c = 0; for (let j = i0; j <= i; j++) if (C[zt[j] * 4 + 3] === x) c++; if (c > m) { m = c; p = x; } } } p /= 17; const x = FC && FC[v * 4 + 3] / 17; if (io.bit(1510 + (i1 > i0 ? (lo === hi ? 1 : 2) + (ge ? 2 : 0) : 0), FC && x === p)) C[v * 4 + 3] = p * 17; else { let r = 1; for (let j = 3; j >= 0; j--) r = r * 2 + io.bit(512 + p * 16 + r, FC && x >> j & 1); C[v * 4 + 3] = (r & 15) * 17; } continue; }
      const p = i1 > i0 ? ge ? C[par[v] * 4 + k] / g : Math.round(s / (i1 - i0) / g) : v ? C[v * 4 - 4 + k] / g : 0, e = num(io, 16896 + ((k * 8 + (ge ? 7 : i1 > i0 ? Math.min(5, cls((hi - lo) / g)) : 6)) * 3 + ue) * 64, FC ? FC[v * 4 + k] / g - p : undefined); ue = Math.min(2, cls(Math.abs(e))); C[v * 4 + k] = (p + e) * g; }
  }
  return C;
}
function ossos(io, f, nv, par, z0, zt) {
  
  const J = new Uint8Array(nv * 4), W = new Uint8Array(nv * 4), FJ = de(f?.velho, f?.J, 4, Uint8Array), FW = de(f?.velho, f?.W, 4, Uint8Array), vis = new Int32Array(5), ig = (A, X, a, B, Y, b) => { for (let j = 0; j < 4; j++) if (A[a * 4 + j] !== B[b * 4 + j] || X[a * 4 + j] > 0 !== Y[b * 4 + j] > 0) return false; return true; }; let us = 0;
  for (let v = 0; v < nv; v++) {
    const i0 = z0[v], i1 = z0[v + 1], ge = par[v] >= 0; let m = 0, ac = -1, q = 1; for (let i = i0; i < i1 && m < 5; i++) { let j = 0; while (j < m && !ig(J, W, vis[j], J, W, zt[i])) j++; if (j === m) vis[m++] = zt[i]; } for (let i = 0; i < m && ac < 0; i++) if (io.bit(1600 + (Math.min(m, 4) * 8 + i) * 2 + us - (ge ? 80 : 0) + 320, FJ && ig(FJ, FW, v, J, W, vis[i]))) ac = vis[i]; us = ac >= 0 ? 1 : 0;
    if (us) for (let j = 0; j < 4; j++) { J[v * 4 + j] = J[ac * 4 + j]; if (j && W[ac * 4 + j]) q = j + 1; } else for (let j = 0; j < 4; j++) { if (j) { if (!io.bit(1516 + j, FW && FW[v * 4 + j] > 0)) break; q = j + 1; } let r = 1; for (let b = 5; b >= 0; b--) r = r * 2 + io.bit(21504 + (j ? 1 + J[v * 4 + j - 1] : 0) * 64 + r, FJ && FJ[v * 4 + j] >> b & 1); J[v * 4 + j] = r & 63; }
    if (q > 1 && ge && ac === par[v] && io.bit(1520, FW && [0, 1, 2, 3].every(j => FW[v * 4 + j] === W[ac * 4 + j]))) { for (let j = 0; j < 4; j++) W[v * 4 + j] = W[ac * 4 + j]; continue; }
    let resto = 255; for (let j = q - 1; j > 0; j--) { let s = 0, lo = 255, hi = 0; for (let i = i0; i < i1; i++) { const a = zt[i] * 4; let w = 0; for (let z = a; z < a + 4; z++) if (J[z] === J[v * 4 + j]) w += W[z]; s += w; if (w < lo) lo = w; if (w > hi) hi = w; } const p = i1 > i0 ? Math.min(resto, Math.round(s / (i1 - i0))) : resto >> 1, e = num(io, 25600 + ((q - 2) * 8 + (i1 > i0 ? Math.min(6, cls(hi - lo >> 2)) : 7)) * 64, FW ? FW[v * 4 + j] - p : undefined); W[v * 4 + j] = p + e; resto -= p + e; } W[v * 4] = resto;
  }
  return { J, W };
}
function triangulos(io, f, nt, T, C) {
  
  const I = new Uint16Array(nt * 3); for (let i = 0; i < nt; i++) { const a = T[i * 3], b = T[i * 3 + 1], c = T[i * 3 + 2]; let r = 0; if (C[a * 4 + 3] !== C[c * 4 + 3] || C[b * 4 + 3] !== C[c * 4 + 3]) { const u = f && f.novo[f.I[f.ordem[i] * 3 + 2]]; r = io.bit(1524, f && u === c) ? 0 : io.bit(1525, f && u === a) ? 1 : 2; } I[i * 3] = r === 0 ? a : r === 1 ? b : c; I[i * 3 + 1] = r === 0 ? b : r === 1 ? c : a; I[i * 3 + 2] = r === 0 ? c : r === 1 ? a : b; }
  return I;
}
 
export function receita(io, f) {
  const nv = liso(io, 65536, f?.nv), nt = liso(io, 65536, f?.nt), { T, G } = ligacao(io, f, nv, nt), { q0, qt, bn, bp } = cantos(nv, nt, T, G), { P, par } = posicoes(io, f, nv, T, G, q0, qt, bn, bp, fila2(nv, T, q0, qt)), { z0, zt } = roda(nv, nt, T, q0, qt, par), O = normais(io, f, nv, daForma(nv, nt, T, P), par, z0, zt), C = cores(io, f, nv, par, z0, zt), { J, W } = ossos(io, f, nv, par, z0, zt);
  return { nv, nt, P, O, C, J, W, I: triangulos(io, f, nt, T, C) };
}
export const soma = b => { let a = 1, c = 0; for (let i = 0; i < b.length; i++) { a = (a + b[i]) % 65521; c = (c + a) % 65521; } return c * 65536 + a; };
 
export function abreLU(b, cru) {
  const d = new DataView(b.buffer, b.byteOffset, b.byteLength); if (b.length < 16 || b[0] !== 76 || b[1] !== 85 || b[2] !== VERSAO_LU) throw Error('malha de outra versão'); const p = b.subarray(8); if (d.getUint32(4, true) !== soma(p)) throw Error('malha cortada');
  const io = new Le(p), j = JSON.parse(texto(io)), m = receita(io); const { p4, n4, esc, des } = placa(m.nv, m.P, m.O), by = (a, passo, n = m.nv) => ({ dados: new Uint8Array(a.buffer), passo, n }); return { at: { POSITION: by(p4, 8), NORMAL: by(n4, 4), COLOR_0: by(m.C, 4), JOINTS_0: by(m.J, 4), WEIGHTS_0: by(m.W, 4) }, idx: by(m.I, 2, m.nt * 3), esc, des, zonas: j.z, ficha: j.f, bytes: b.length, tam: j.t, ...(cru && { r: m }) };
}
function placa(nv, P, O) {
  const lo = Float64Array.of(9, 9, 9), hi = Float64Array.of(-9, -9, -9); for (let v = 0; v < nv * 3; v += 3) for (let k = 0; k < 3; k++) { const x = P[v + k]; if (x < lo[k]) lo[k] = x; if (x > hi[k]) hi[k] = x; }
  const esc = Math.max(hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2], 1e-4), p4 = new Uint16Array(nv * 4), n4 = new Int8Array(nv * 4); for (let i = 0; i < nv; i++) { for (let k = 0; k < 3; k++) p4[i * 4 + k] = Math.round((P[i * 3 + k] - lo[k]) / esc * 65535); let x = O[i * 2] / 127, y = O[i * 2 + 1] / 127; const z = 1 - Math.abs(x) - Math.abs(y), t = Math.max(-z, 0); x -= x >= 0 ? t : -t; y -= y >= 0 ? t : -t; const h = 127 / Math.sqrt(x * x + y * y + z * z); n4[i * 4] = Math.round(x * h); n4[i * 4 + 1] = Math.round(y * h); n4[i * 4 + 2] = Math.round(z * h); }
  return { p4, n4, esc, des: [...lo] };
}

if (typeof WorkerGlobalScope !== 'undefined') onmessage = ({ data: [n, b] }) => { try { const m = abreLU(b); postMessage([n, m], [m.idx, ...Object.values(m.at)].map(x => x.dados.buffer)); } catch (e) { postMessage([n, null, e.message]); } };
