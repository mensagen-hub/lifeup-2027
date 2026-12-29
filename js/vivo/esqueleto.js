
import { V, Q } from './conta.js';
const UM = [1, 1, 1];
export class Esqueleto {
  
  constructor(lista, prop) { const A = prop ? proporcao(lista, prop) : {}; this.o = lista; this.ix = Object.fromEntries(lista.map((o, i) => [o[0], i])); this.pai = lista.map(o => o[1] === null ? -1 : this.ix[o[1]]); this.c0 = lista.map(o => o[2]); this.c = lista.map(o => A[o[0]]?.c || o[2]); this.s = lista.map(o => A[o[0]]?.s || UM); this.f = lista.map(o => o[3]); this.l = lista.map((o, i) => this.pai[i] < 0 ? this.c[i] : V.menos(this.c[i], this.c[this.pai[i]])); this.q = lista.map(() => Q.I); this.d = lista.map(() => [0, 0, 0]); this.Q = lista.map(() => Q.I); this.P = [...this.c]; this.M = new Float32Array(lista.length * 12); this.base = { q: Q.I, p: [0, 0, 0], e: 1 }; this.l0 = this.l; this.esc = []; }
  
  molda(esc, juntas = {}) { this.esc = esc.map(([ns, c, s]) => [ns.map(n => this.ix[n]).filter(i => i !== undefined), c, s]); this.l = this.l0.map((l, i) => { const k = juntas[this.o[i][0]]; return k ? [l[0] * k[0], l[1] * k[1], l[2] * k[2]] : l; }); }
  zera() { for (let i = 0; i < this.q.length; i++) { this.q[i] = Q.I; this.d[i] = [0, 0, 0]; } }
  gira(n, x, y = 0, z = 0) { this.q[this.ix[n]] = Q.euler(x, y, z); } move(n, v) { this.d[this.ix[n]] = v; }
  
  osso(i) { const p = this.pai[i], l = V.mais(this.l[i], this.d[i]); if (p < 0) { this.Q[i] = Q.vez(this.base.q, this.q[i]); this.P[i] = V.mais(this.base.p, V.vez(Q.gira(this.base.q, l), this.base.e)); } else { this.Q[i] = Q.vez(this.Q[p], this.q[i]); this.P[i] = V.mais(this.P[p], V.vez(Q.gira(this.Q[p], l), this.base.e)); } }
  tudo() { for (let i = 0; i < this.o.length; i++) this.osso(i); }
  poeMundo(n, qw) { const i = this.ix[n], p = this.pai[i]; this.q[i] = p < 0 ? qw : Q.vez(Q.inv(this.Q[p]), qw); this.osso(i); }
  
  membro(a, b, fim, alvo, polo, polo0) {
    const ia = this.ix[a], ib = this.ix[b], ic = this.ix[fim], e = this.base.e, La = V.comp(V.menos(this.c[ib], this.c[ia])) * e, Lb = V.comp(V.menos(this.c[ic], this.c[ib])) * e; this.osso(ia); const S = this.P[ia]; let d = V.menos(alvo, S), L = V.comp(d); const mx = (La + Lb) * .999, mn = Math.abs(La - Lb) * 1.02; const u = V.uni(d); L = Math.min(mx, Math.max(mn, L)); const x = (La * La - Lb * Lb + L * L) / (2 * L), h = Math.sqrt(Math.max(0, La * La - x * x)); let p = V.menos(polo, V.vez(u, V.dot(polo, u))); p = V.uni(p); const J = V.mais(S, V.mais(V.vez(u, x), V.vez(p, h))), W = V.mais(S, V.vez(u, L));
    const d0 = V.menos(this.c[ib], this.c[ia]), d1 = V.menos(this.c[ic], this.c[ib]); this.poeMundo(a, Q.base(d0, polo0, V.menos(J, S), p)); this.osso(ib); this.poeMundo(b, Q.base(d1, polo0, V.menos(W, J), p)); return W;
  }
  matrizes() { const m = this.M, e = this.base.e; for (let i = 0; i < this.o.length; i++) { const [x, y, z, w] = this.Q[i], c = this.c0[i], p = this.P[i], k = i * 12, [X, Y, Z] = this.s[i].map(v => v * e); const a = (1 - 2 * (y * y + z * z)) * X, b = 2 * (x * y - z * w) * Y, d = 2 * (x * z + y * w) * Z, f = 2 * (x * y + z * w) * X, g = (1 - 2 * (x * x + z * z)) * Y, h = 2 * (y * z - x * w) * Z, r = 2 * (x * z - y * w) * X, s = 2 * (y * z + x * w) * Y, t = (1 - 2 * (x * x + y * y)) * Z; m[k] = a; m[k + 1] = b; m[k + 2] = d; m[k + 3] = p[0] - (a * c[0] + b * c[1] + d * c[2]); m[k + 4] = f; m[k + 5] = g; m[k + 6] = h; m[k + 7] = p[1] - (f * c[0] + g * c[1] + h * c[2]); m[k + 8] = r; m[k + 9] = s; m[k + 10] = t; m[k + 11] = p[2] - (r * c[0] + s * c[1] + t * c[2]); } for (const [ids, c, s] of this.folego ? [...this.esc, ...this.folego] : this.esc) for (const i of ids) for (let r = i * 12; r < i * 12 + 12; r += 4) for (let x = 0; x < 3; x++) { m[r + 3] += m[r + x] * c[x] * (1 - s[x]); m[r + x] *= s[x]; } return m; }
  
  amassa(ids, c, e, s, vol = 1) { const k = vol ? 1 / Math.sqrt(s) : s, d = s - k, A = []; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) A.push((i === j ? k : 0) + d * e[i] * e[j]); const m = this.M, n = new Float32Array(12); for (const id of ids) { const o = id * 12; for (let r = 0; r < 3; r++) for (let q = 0; q < 4; q++) n[r * 4 + q] = A[r * 3] * (m[o + q] - (q === 3 ? c[0] : 0)) + A[r * 3 + 1] * (m[o + 4 + q] - (q === 3 ? c[1] : 0)) + A[r * 3 + 2] * (m[o + 8 + q] - (q === 3 ? c[2] : 0)) + (q === 3 ? c[r] : 0); m.set(n, o); } }
  
  ponto(n, v) { const i = this.ix[n], s = this.s[i], d = V.menos(v, this.c0[i]); return V.mais(this.P[i], V.vez(Q.gira(this.Q[i], [d[0] * s[0], d[1] * s[1], d[2] * s[2]]), this.base.e)); }
}


export function proporcao(lista, p) {
  const k = p.tudo || 1, [lt, qz] = p.perna, [tz, lq, lb, lp, fu] = p.tronco, h = p.cabeca, az = .10 * p.pe, lz = (qz - az) / .21, pz = z => qz + (z - .31) * tz, nz = pz(.70) + p.pescoco, ab = p.abre || 1, C = Object.fromEntries(lista.map(o => [o[0], o[2]])), om = C.braco_e0[0] * lp, R = {}, poe = (n, c, s) => { R[n] = { c: V.vez(c, k), s: s.map(x => x * k) }; }, T = { quadril: lq, barriga: lb, peito: lp };
  for (const [n, , c] of lista) { const m = n.match(/^(braco|mao|perna|pe|indi|medi|anel|polegar)_([ed])(\d?)$/), l = m && (m[2] === 'e' ? 1 : -1);
    if (T[n]) poe(n, [0, c[1], pz(c[2])], [T[n], fu * (n === 'peito' ? 1 : .97), tz]); else if (/^(costas|asa|pingente)/.test(n)) poe(n, [c[0] * lp, c[1] * fu, pz(c[2])], [lp, fu, tz]);
    else if (/^(cabeca|massa|mecha|rabo|lado|chapeu)/.test(n)) poe(n, [c[0] * h, C.cabeca[1] + (c[1] - C.cabeca[1]) * h, nz + (c[2] - .70) * h], [h, h, h]);
    else if (m?.[1] === 'braco') poe(n, [(om + (Math.abs(c[0]) - C.braco_e0[0]) * p.braco[0]) * l, c[1], pz(c[2])], [p.braco[0], p.braco[1], p.braco[1]]); else if (/^(mao|indi|medi|anel|polegar)/.test(n)) { const b = C.mao_e; poe(n, [(om + (b[0] - C.braco_e0[0]) * p.braco[0] + (Math.abs(c[0]) - b[0]) * p.mao) * l, b[1] + (c[1] - b[1]) * p.mao, pz(b[2]) + (c[2] - b[2]) * p.mao], [p.mao, p.mao, p.mao]); }
    else if (m?.[1] === 'perna') poe(n, [c[0] * ab, c[1], az + (c[2] - .10) * lz], [lt, lt, lz]); else if (m?.[1] === 'pe') poe(n, [c[0] * ab, c[1], az], [p.pe, p.pe, p.pe]); }
  return R;
}
