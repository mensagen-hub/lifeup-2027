
import { suave as sv } from './conta.js';
const CABECA = 4, RABO = [9, 10], C = [0, .008, 1.006], R = [.375, .335, .325], N = 2.35, raio = d => Math.hypot(d[0], d[1], d[2]) / ((Math.abs(d[0] / R[0]) ** N + Math.abs(d[1] / R[1]) ** N + Math.abs(d[2] / R[2]) ** N) ** (1 / N) || 1e-6);
const naLinha = (l, y) => { if (y <= l[0][0]) return l[0][1]; for (let i = 1; i < l.length; i++) if (y < l[i][0]) return l[i - 1][1] + (l[i][1] - l[i - 1][1]) * (y - l[i - 1][0]) / (l[i][0] - l[i - 1][0]); return l[l.length - 1][1]; };

export function debaixo(m, cab, h) {
  const [t, l, x] = h, fx = t === 'faixa', fo = fx ? .010 : x ?? .010, { j: J, w: W } = cab.cpu, pr = m.pivo?.[RABO[0]], elmo = !fx && l[l.length - 1][1] < .8, cai = fx || !pr ? 0 : Math.min(0, naLinha(l, pr[1]) - .075 - pr[2]);
  return m.deriva(cab, h.join(), (p, i) => {
    const a = p[2] - naLinha(l, p[1]), d = [p[0] - C[0], p[1] - C[1], p[2] - C[2]], r = Math.hypot(...d), g = r - raio(d); let rb = 0; if (pr) for (let q = 0; q < 4; q++) if (RABO.includes(J[i * 4 + q])) rb += W[i * 4 + q] / 255;
    if (elmo && (p[2] < .82 || rb > .3)) return [p[0] * .3, p[1] * .3 + .03, .75 + (p[2] - .82) * .06];   if (rb > .5) return fx || !cai ? p : [p[0], p[1] - .02, (p[2] > pr[2] ? pr[2] + (p[2] - pr[2]) * .3 : p[2]) + cai]; 
    if (fx) { const k = 1 - sv(x, x + .10, Math.abs(a)); if (k <= 0) return p; const q = 1 + (Math.min(r, raio(d) + fo) / r - 1) * k; return [C[0] + d[0] * q, C[1] + d[1] * q, C[2] + d[2] * q, k > .55 ? CABECA : 0]; }
    
    const ore = Math.abs(p[0]) > .25 && a < 0 && !elmo ? .16 * Math.exp(-(((p[1] - .02) / .11) ** 2) - ((p[2] - .945) / .11) ** 2) : 0, lim = Math.max(ore, fo + .125 * (1 - Math.exp(-Math.max(0, -a - .004) / .085)) + Math.max(0, -a - .22) * 2.5) * (elmo ? Math.max(sv(.94, 1.06, p[2]) * .4, sv(.16, .26, -p[1]) * sv(.98, 1.05, p[2])) : 1),     k = Math.min(1, Math.max(0, .5 + (lim - g) / .08)), n = lim + (g - lim) * k - .04 * k * (1 - k); if (g <= .004 || n >= g) return a > -.03 && g > 0 ? [...p, CABECA] : p; const q = (raio(d) + Math.max(.003, n)) / r; return [C[0] + d[0] * q, C[1] + d[1] * q, C[2] + d[2] * q, a > -.05 ? CABECA : 0];
  });
}

const A = 24, B = 12;
function mapa(cab) { return cab.sobra ??= (() => { let T = new Float32Array(A * B); const c = cab.cpu, q = new Uint16Array(c.p.buffer, c.p.byteOffset, c.nv * 4), e = cab.q[3] / 65535; for (let i = 0; i < c.nv; i++) { const j = c.j[i * 4], d = [0, 1, 2].map(k => q[i * 4 + k] * e + cab.q[k] - C[k]); if (j === 6 || j === 7 || j === 9 || j === 10 || ((j === 11 || j === 20) && d[2] > .2)) continue; const r = Math.hypot(...d), s = Math.min(.24, r - raio(d)), u = Math.floor((Math.atan2(d[1], d[0]) / 6.2832 + .5) * A) % A, v = Math.min(B - 1, Math.floor(Math.acos(d[2] / r) / 3.1416 * B)); if (s > T[v * A + u]) T[v * A + u] = s; }
  for (const n of [0, 1]) { const O = new Float32Array(A * B); for (let v = 0; v < B; v++) for (let u = 0; u < A; u++) { let s = 0, w = 0; for (let y = -1; y < 2; y++) for (let x = -1; x < 2; x++) { const vv = v + y, uu = vv < 0 ? u + x + A / 2 : u + x; if (vv >= B) continue; const g = T[Math.abs(vv) * A + (uu + A) % A], k = (x ? 1 : 2) * (y ? 1 : 2); if (n) { s += g * k; w += k; } else if (!x || !y) { s = Math.max(s, g); w = 1; } } O[v * A + u] = s / w; } T = O; } return T; })(); }
export function sobra(cab, p) { const M = mapa(cab), d = [p[0] - C[0], p[1] - C[1], p[2] - C[2]], r = Math.hypot(...d) || 1, u = (Math.atan2(d[1], d[0]) / 6.2832 + .5) * A - .5, v = Math.min(B - 1.001, Math.max(0, Math.acos(d[2] / r) / 3.1416 * B - .5)), u0 = Math.floor(u), v0 = Math.floor(v), fu = u - u0, fv = v - v0, g = (x, y) => M[Math.min(B - 1, y) * A + (x + A) % A]; return (g(u0, v0) * (1 - fu) + g(u0 + 1, v0) * fu) * (1 - fv) + (g(u0, v0 + 1) * (1 - fu) + g(u0 + 1, v0 + 1) * fu) * fv; }
const afasta = (p, s) => { const d = [p[0] - C[0], p[1] - C[1], p[2] - C[2]], k = 1 + s / (Math.hypot(...d) || 1); return [C[0] + d[0] * k, C[1] + d[1] * k, C[2] + d[2] * k]; };
export const porCima = (m, item, cab) => m.deriva(item, 'sobre ' + cab.n, p => afasta(p, Math.max(0, sobra(cab, p) - .012))), noCabelo = (cab, p) => afasta(p, Math.max(0, sobra(cab, p) - .02));

const CT = [0, .010, .470], BOLA = .25, BOLSA = [.168, -.200, -.078].map((v, i, a) => v / Math.hypot(...a)), VAZA = { capuz: 1, cordao: 1, corda: 1 };
 
export const encosta = (camadas, ix, em) => { const v = em.map((x, i) => x - CT[i]), l = Math.hypot(...v), d = v.map(x => x / l), A = mira(camadas, ix)(d), k = A ? Math.max(0, A.r + .215 / d[1]) : 0; return em.map((x, i) => x + d[i] * k); };
 
function mira(camadas, ix, alca = true, aba = false) { 
  const tri = camadas.map(r => { const T = []; if (!r) return T; const c = r.cpu, P = pontos(r), I = new Uint16Array(c.i.dados.buffer, c.i.dados.byteOffset, r.n1), g = r.zonas.indexOf('gola'), larga = g >= 0 && caixa(r, g).hi[0] > .160, fora = r.zonas.map(z => VAZA[z] || (z === 'gola' && larga)), cai = r.zonas.map(z => z === 'gola' && larga), br = new Set(['e', 'd'].flatMap(l => [1, 2, 3].map(k => ix['braco_' + l + k]).concat(ix['mao_' + l]))); br.delete(undefined);
    const velha = !/^e-/.test(camadas[0]?.n || 'e-'), om = new Set([ix.braco_e0, ix.braco_d0]), braco = v => { let s = 0, o = 0; for (let k = 0; k < 4; k++) if (br.has(c.j[v * 4 + k])) s += c.w[v * 4 + k]; else if (om.has(c.j[v * 4 + k])) o += c.w[v * 4 + k]; return s > (alca ? 150 : 60) || (!alca && velha && s + o > 110); }, some = v => fora[Math.round(c.c[v * 4 + 3] / 17)];
    for (let t = 0; t < I.length; t += 3) { const v = [I[t], I[t + 1], I[t + 2]]; if (aba ? !v.every(i => cai[Math.round(c.c[i * 4 + 3] / 17)]) : v.some(some) || (alca ? v.every(i => braco(i) && Math.abs(P[i * 3]) > .22) : v.some(braco))) continue; const q = v.map(i => [P[i * 3] - CT[0], P[i * 3 + 1] - CT[1], P[i * 3 + 2] - CT[2]]), e = q[1].map((x, i) => x - q[0][i]), f = q[2].map((x, i) => x - q[0][i]), o = q[0], n = [o[1] * e[2] - o[2] * e[1], o[2] * e[0] - o[0] * e[2], o[0] * e[1] - o[1] * e[0]], k = q[0].map((x, i) => x + q[1][i] + q[2][i]), l = Math.hypot(...k), h = k.map(x => x / l); T.push({ c, v, e, f, o, n, h, ct: Math.min(...q.map(p => (p[0] * h[0] + p[1] * h[1] + p[2] * h[2]) / Math.hypot(...p))) - 1e-4 }); } return T; });
  const raia = d => { let r = 0, A = null; for (const T of tri) { for (const t of T) { if (d[0] * t.h[0] + d[1] * t.h[1] + d[2] * t.h[2] < t.ct) continue; const { e, f, o, n } = t, p = [d[1] * f[2] - d[2] * f[1], d[2] * f[0] - d[0] * f[2], d[0] * f[1] - d[1] * f[0]], D = e[0] * p[0] + e[1] * p[1] + e[2] * p[2]; if (Math.abs(D) < 1e-12) continue; const u = -(o[0] * p[0] + o[1] * p[1] + o[2] * p[2]) / D, w = -(d[0] * n[0] + d[1] * n[1] + d[2] * n[2]) / D, s = -(f[0] * n[0] + f[1] * n[1] + f[2] * n[2]) / D; if (u < -.02 || w < -.02 || u + w > 1.02 || s <= r) continue; r = s; A = [t, 1 - u - w, u, w]; } if (A) break; } return A && { r, A }; };
  return raia;
}
export function naRoupa(m, item, camadas, ix) {
  let raia = d => (raia = mira(camadas, ix, item.zonas.includes('alca')))(d);
  const alca = item.zonas.includes('alca'), velha = !alca && !!camadas[0] && !/^e-/.test(camadas[0].n), bracos = new Set(!velha ? [] : Object.keys(ix).filter(k => /^(braco|mao)_/.test(k)).map(k => ix[k])); 
  const lapela = d => (lapela.r ??= alca ? () => null : mira(camadas, ix, false, true))(d), sob = (d, r) => { const g = lapela(d); return g ? Math.min(r, g.r - .007) : r; }; 
  const pesos = A => { const s = new Map(); for (let k = 0; k < 3; k++) for (let q = 0; q < 4; q++) { const i = A[0].v[k] * 4 + q, w = A[0].c.w[i] * Math.max(0, A[k + 1]); if (w > .5 && !bracos.has(A[0].c.j[i])) s.set(A[0].c.j[i], (s.get(A[0].c.j[i]) || 0) + w); } const l = [...s].sort((a, b) => b[1] - a[1]).slice(0, 4), t = l.reduce((a, x) => a + x[1], 0) || 1, J = [0, 0, 0, 0], W = [0, 0, 0, 0]; l.forEach(([j, w], i) => { J[i] = j; W[i] = Math.round(w / t * 255); }); W[0] += 255 - W[0] - W[1] - W[2] - W[3]; return [J, W]; };
  let L = null; const faz = () => { const P = pontos(item), n = P.length / 3, z = item.cpu.c, fita = item.zonas.map(k => /^(alca|fivela|fio|contas)$/.test(k)), D = []; let b = null; for (let i = 0; i < n; i++) { const v = [P[i * 3] - CT[0], P[i * 3 + 1] - CT[1], P[i * 3 + 2] - CT[2]], l = Math.hypot(...v), d = v.map(x => x / l), solto = !fita[Math.round(z[i * 4 + 3] / 17)]; D.push({ v, d, h: l - BOLA, solto, conta: item.zonas[Math.round(z[i * 4 + 3] / 17)] === 'contas', a: solto ? null : raia(d) }); }
    if (D.some(x => x.solto)) { const o = [0, 1, -1].flatMap(a => [0, 1, -1].map(c => raia((q => q.map(x => x / Math.hypot(...q)))([BOLSA[0] + a * .22, BOLSA[1] + a * .17, BOLSA[2] + c * .16])))).filter(Boolean); if (o[0]) b = { r: Math.max(...o.slice(0, 1).map(x => x.r), ...o.map(x => x.r - .012)), p: pesos(o[0].A) }; }
    
    const S = D.filter(x => x.a), PERTO = .9968, LARGO = item.zonas.includes('alca') ? PERTO : .972, junto = (d, f, C = PERTO) => { for (const y of S) { const c = d[0] * y.d[0] + d[1] * y.d[1] + d[2] * y.d[2]; if (c > C) f(y, c - C); } }; for (const x of S) { x.R = 0; junto(x.d, y => { x.R = Math.max(x.R, y.a.r); }); }
    L = D.map(x => { if (x.solto) return b ? [...x.v.map((q, i) => CT[i] + q + BOLSA[i] * (b.r - BOLA)), ...b.p] : null; if (!x.a) { if (!velha) return null; let p = S[0], m = -2, s = 0, w = 0; for (const y of S) { const c = x.d[0] * y.d[0] + x.d[1] * y.d[1] + x.d[2] * y.d[2], k = Math.max(0, c - .90) ** 2; if (c > m) { m = c; p = y; } s += y.R * k; w += k; } if (!p) return null; const r = (w ? s / w : p.R) + (x.conta ? .003 : 0) + x.h; return [...x.d.map((q, i) => CT[i] + q * sob(x.d, r)), ...pesos(p.a.A)]; } let s = 0, w = 0; junto(x.d, (y, k) => { s += y.R * k; w += k; }, LARGO); const r = Math.max(s / w, x.a.r - .030) + (x.conta ? .003 : 0) + x.h; return [...x.d.map((q, i) => CT[i] + q * sob(x.d, r)), ...pesos(x.a.A)]; }); };
  return m.deriva(item, 'na roupa ' + camadas.map(r => r?.n).join('+'), (a, i) => { L || faz(); return L[i]; });
}
 
export const setor = (m, y, z) => Math.floor((Math.atan2(z - m[1], y - m[0]) / Math.PI + 1) * 3.999);
export const boca = (p, z) => p.boca ??= (() => { const P = pontos(p), l = []; for (let i = 0; i < P.length / 3; i++) if (P[i * 3] > 0 && Math.round(p.cpu.c[i * 4 + 3] / 17) === z) l.push([P[i * 3], P[i * 3 + 1], P[i * 3 + 2]]); const m = [1, 2].map(k => l.reduce((a, v) => a + v[k], 0) / l.length), s = Array(8).fill(0); for (const v of l) { const k = setor(m, v[1], v[2]); s[k] = Math.max(s[k], v[0]); } return { m, s: s.map((x, k) => x - (k === 1 || k === 2 ? .012 : .042)) }; })(); 

const G = Math.PI / 180, tres = k => Array.isArray(k) ? k : [k, k, k], ROT = (g, v) => { const [a, b, c] = g.map(x => x * G); let [x, y, z] = v; [x, z] = [x * Math.cos(b) + z * Math.sin(b), z * Math.cos(b) - x * Math.sin(b)]; [y, z] = [y * Math.cos(a) - z * Math.sin(a), y * Math.sin(a) + z * Math.cos(a)]; return [x * Math.cos(c) - y * Math.sin(c), x * Math.sin(c) + y * Math.cos(c), z]; };
function pontos(p) { return p.pts ??= (() => { const c = p.cpu, q = new Uint16Array(c.p.buffer, c.p.byteOffset, c.nv * 4), e = p.q[3] / 65535, P = new Float32Array(c.nv * 3); for (let i = 0; i < c.nv; i++) for (let x = 0; x < 3; x++) P[i * 3 + x] = q[i * 4 + x] * e + p.q[x]; return P; })(); }
 
 
export function pega(p, cores = {}) {
  const some = p.zonas.map(z => (z in cores ? cores[z] : p.ficha.cores?.[z]) === null), C = p.cpu.c,  P = pontos(p), I = new Uint16Array(p.cpu.i.dados.buffer, p.cpu.i.dados.byteOffset, p.n1), pai = new Map(), raiz = k => { while (pai.get(k) !== k) k = pai.get(k); return k; }, ch = q => Math.round(q[0] * 2500) + '_' + Math.round(q[1] * 2500), Z = .0007, X = new Map();
  for (let i = 0; i < I.length; i += 3) { if (some[Math.round(C[I[i] * 4 + 3] / 17)]) continue; const s = []; for (let a = 0; a < 3; a++) { const u = I[i + a] * 3, v = I[i + (a + 1) % 3] * 3, x = P[u + 2] - Z, y = P[v + 2] - Z; if (x * y < 0) { const k = x / (x - y); s.push([P[u] + (P[v] - P[u]) * k, P[u + 1] + (P[v + 1] - P[u + 1]) * k]); } } if (s.length < 2) continue; const [a, b] = s.map(ch); for (const [k, q] of [[a, s[0]], [b, s[1]]]) if (!pai.has(k)) { pai.set(k, k); X.set(k, q); } pai.set(raiz(a), raiz(b)); }
  const G = new Map(); for (const [k, q] of X) { const r = raiz(k), g = G.get(r) || [9, 9, -9, -9]; G.set(r, [Math.min(g[0], q[0]), Math.min(g[1], q[1]), Math.max(g[2], q[0]), Math.max(g[3], q[1])]); }
  const M = [...G.values()].map(g => ({ c: [(g[0] + g[2]) / 2, (g[1] + g[3]) / 2], r: [(g[2] - g[0]) / 2, (g[3] - g[1]) / 2] })), T = M.sort((a, b) => b.r[0] - a.r[0])[0], alca = T && T.r[1] > .04 && M.filter(m => m.r[0] < .034 && m.r[1] < .034 && m.r[0] > .006 && m.c[0] - m.r[0] > T.c[0] + T.r[0] * .6).sort((a, b) => b.c[0] - a.c[0])[0]; return alca || T || null;
}
 
export function caixa(p, zona = -1, lado = 0) { const P = pontos(p), c = p.cpu, lo = [9, 9, 9], hi = [-9, -9, -9]; let n = 0; for (let i = 0; i < c.nv; i++) { if (zona >= 0 && Math.round(c.c[i * 4 + 3] / 17) !== zona) continue; if (lado && P[i * 3] * lado < 0) continue; n++; for (let x = 0; x < 3; x++) { lo[x] = Math.min(lo[x], P[i * 3 + x]); hi[x] = Math.max(hi[x], P[i * 3 + x]); } } return n ? { lo, hi, c: lo.map((v, i) => (v + hi[i]) / 2) } : { lo: [0, 0, 0], hi: [0, 0, 0], c: [0, 0, 0] }; }

const ehPar = p => p.par ??= p.ficha?.lugar === 'pes' || (() => { const P = pontos(p); let e = 0, d = 0; for (let i = 0; i < P.length; i += 3) { if (Math.abs(P[i]) < .012) return false; P[i] > 0 ? e++ : d++; } return e > 0 && d > 0; })();

const PARTES = { barba: { bigode: v => sv(.782, .806, v[2]) * (1 - sv(.15, .19, Math.abs(v[0]))), queixo: v => (1 - sv(.782, .806, v[2])) * (1 - sv(.17, .23, Math.abs(v[0]))), lados: v => sv(.17, .23, Math.abs(v[0])) }, corpo: { pescoco: v => Math.hypot(v[0], v[1]) < .15 && v[2] > .58 && v[2] < .80 ? sv(.60, .66, v[2]) : 0 } };


export function ajusta(m, p, aj, ix, lugar) {
  if (!aj || !Object.keys(aj).length) return p; const nome = p.n.split('|')[0], cpu = p.cpu, cx = caixa(p), par = ehPar(p), meio = par ? [caixa(p, -1, 1).c, caixa(p, -1, -1).c] : [cx.c, cx.c], N = new Int8Array(cpu.n.buffer, cpu.n.byteOffset, cpu.nv * 4), J = cpu.j, W = cpu.w, C4 = cpu.c;
  
  const miolo = b => { const P = pontos(p), s = [0, 0, 0]; let q = 0; for (let i = 0; i < cpu.nv; i++) if (J[i * 4] === b && W[i * 4] > 150) { q++; for (let x = 0; x < 3; x++) s[x] += P[i * 3 + x]; } if (!q) return null; const d = s.map((v, x) => v / q - C[x]), r = (raio(d) + .030) / Math.hypot(...d); return d.map((v, x) => C[x] + v * r); };
  const ossos = Object.entries(aj.osso || {}).map(([n, k]) => { const z = p.zonas.indexOf(n), parte = z < 0 && PARTES[nome]?.[n]; return { t: tres(k), n, z, parte, alto: z >= 0 ? caixa(p, z).hi[2] - .012 : 0, b: z < 0 && !parte ? ix[n] ?? -1 : -1, some: lugar === 'cabelo' && z < 0 && tres(k)[0] < .05 ? miolo(ix[n]) : null, c: z >= 0 ? [caixa(p, z, par ? 1 : 0).c, caixa(p, z, par ? -1 : 0).c] : null }; });
  const esc = aj.escala !== undefined && tres(aj.escala), topo = { tronco: .50, pernas: .36 }[lugar] ?? cx.hi[2] - (cx.hi[2] - cx.lo[2]) * .15, base = cx.lo[2], pr = aj.prende, osso = pr ? ix[pr.osso] : -1, O = [0, 0, 0], solta = aj.desloca && !Array.isArray(aj.desloca) ? Object.entries(aj.desloca).map(([n, v]) => [ix[n], v]) : null;
  return m.deriva(p, 'aj' + JSON.stringify(aj), (a, i) => {
    let v = a; const s = a[0] < 0 ? -1 : 1, l = s > 0 ? 0 : 1, eixo = pr && !pr.centro ? O : meio[l]; if (par && (aj.lados === 'um' ? s > 0 : aj.lados === 'e' && s < 0)) return meio[l]; 
    for (const o of ossos) {
      let w = 0, c = null; if (o.parte) { w = o.parte(a); const d = [a[0] - C[0], a[1] - C[1], a[2] - C[2]], r = raio(d) * .97 / Math.hypot(...d); c = nome === 'corpo' ? [0, .012, a[2]] : o.t[0] < .05 ? [C[0] + d[0] * r, C[1] + d[1] * r, C[2] + d[2] * r] : [Math.abs(a[0]) > .17 ? .3 * s : 0, -.30, a[2] > .79 ? .82 : .79]; }
      else if (o.z >= 0) { w = Math.round(C4[i * 4 + 3] / 17) === o.z ? 1 : 0; c = o.c[l]; if (lugar === 'barba' && o.n === 'queixo') c = [c[0], -.30, o.alto]; } else if (o.b >= 0) { for (let q = 0; q < 4; q++) if (J[i * 4 + q] === o.b) w += W[i * 4 + q] / 255; c = m.pivo?.[o.b]; if (o.some) { const d = [a[0] - C[0], a[1] - C[1], a[2] - C[2]]; c = o.some; w = Math.hypot(...d) - raio(d) > .052 ? Math.min(1, w * 6) : 0; } }
      if (w > 0 && c) v = v.map((x, q) => x + (c[q] + (x - c[q]) * o.t[q] - x) * w);
      if (w > 0 && lugar === 'barba' && o.n === 'bigode') { const d0 = [a[0] - C[0], a[1] - C[1], a[2] - C[2]], g = (Math.hypot(...d0) - raio(d0)) * o.t[1], d = [v[0] - C[0], v[1] - C[1], v[2] - C[2]], k = (raio(d) + g) / Math.hypot(...d); v = [C[0] + d[0] * k, C[1] + d[1] * k, C[2] + d[2] * k]; } 
    }
    if (aj.fina !== undefined) { const d = [v[0] - C[0], v[1] - C[1], v[2] - C[2]], t = Math.hypot(...d), r = raio(d); if (t > r) { const k = (r + (t - r) * aj.fina + .003) / t; v = [C[0] + d[0] * k, C[1] + d[1] * k, C[2] + d[2] * k]; } }
    if (aj.cinta) { const k = 1 + (aj.cinta - 1) * sv(.285, .335, a[2]); v = [v[0] * k, v[1] * k, v[2]]; } 
    if (aj.incha) v = v.map((x, q) => x + N[i * 4 + q] / 127 * aj.incha);
    if (aj.compr) { if (lugar === 'mao' || lugar === 'pulso') v = [s * (.56 - (.56 - Math.abs(v[0])) * aj.compr), v[1], v[2]]; else if (v[2] < topo && (lugar === 'pernas' || Math.abs(a[0]) < .27)) v = [v[0], v[1], Math.max(.012 + v[2] * .02, topo - (topo - v[2]) * aj.compr)]; }
    if (aj.boca) { const k = 1 + (aj.boca - 1) * (1 - sv(base, .30, a[2])), x = s * .118; v = [Math.max(.004, (x + (v[0] - x) * k) * s) * s, v[1] * k, v[2]]; }
    if (aj.onda) { const t = 1 - sv(base, cx.hi[2] - .18, a[2]); v = [v[0] + Math.sin(a[2] * 27 + s) * aj.onda * t, v[1] + Math.cos(a[2] * 27) * aj.onda * .5 * t, v[2]]; }
    if (esc) v = v.map((x, q) => eixo[q] + (x - eixo[q]) * esc[q]); if (aj.giro) v = ROT(par && s < 0 ? [aj.giro[0], -aj.giro[1], -aj.giro[2]] : aj.giro, v.map((x, q) => x - eixo[q])).map((x, q) => x + eixo[q]);
    if (pr?.em) v = v.map((x, q) => x - (pr.centro ? meio[l][q] : 0) + pr.em[q] * (q || !par ? 1 : s)); if (solta) for (const [b, o] of solta) { let w = 0; for (let q = 0; q < 4; q++) if (J[i * 4 + q] === b) w += W[i * 4 + q] / 255; w = Math.min(1, w * 2.5); if (w > 0) v = v.map((x, q) => x + o[q] * w); } else if (aj.desloca) v = [v[0] + aj.desloca[0] * (par ? s : 1), v[1] + aj.desloca[1], v[2] + aj.desloca[2]];
    if (aj.barra) { const t = aj.barra * (1 - sv(base + .015, base + .085, a[2])); if (t > .01) { const o = ix[s > 0 ? 'pe_e' : 'pe_d'], j = [...J.slice(i * 4, i * 4 + 4)], w = [...W.slice(i * 4, i * 4 + 4)].map(x => x * (1 - t)), q = j.includes(o) && w[j.indexOf(o)] ? j.indexOf(o) : w.indexOf(Math.min(...w)); if (j[q] !== o) w[q] = 0; j[q] = o; w[q] += 255 * t; const T = w.reduce((x, y) => x + y); return [v[0], v[1], v[2], j, w.map(x => Math.round(x * 255 / T))]; } } 
    return v;
  }, osso ?? -1);
}
const TROCA = {};  
export const espelha = (m, p, nomes) => { const t = TROCA.m ??= nomes.map((n, i) => { const o = n.replace(/_e(\d?)$/, '_d$1'), q = o === n ? n.replace(/_d(\d?)$/, '_e$1') : o, k = nomes.indexOf(q); return k < 0 ? i : k; }); const r = m.deriva(p, 'espelho', a => [-a[0], a[1], a[2]], -1, 1); return r.virou ? r : troca(m, r, t); };
function troca(m, r, t) { r.virou = 1; const g = m.g, J = new Uint8Array(r.cpu.j).map(j => t[j]); r.cpu.j = J; g.bindBuffer(g.ARRAY_BUFFER, r.bs[3]); g.bufferSubData(g.ARRAY_BUFFER, 0, J); return r; }
