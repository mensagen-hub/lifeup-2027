// A peça no corpo, para grade e lista: o corpo vira manequim de uma cor só e a peça fica em cor cheia. Puro, sem DOM: roda também no Node.
// Boné, mochila e o que vai na mão são objetos e se entendem sozinhos: saem recortados, sem corpo.
export const OBJETO = new Set(['cabeca', 'costas', 'mao']), INTEIRA = new Set(['pose', 'festa', 'entrada']);
/** Cor do manequim, clara e neutra nos dois temas */
export const MANEQUIM = { claro: 0xffe6d9d3, escuro: 0xff76615a };   // ABGR
const perto = (a, b) => a === b || Math.abs((a & 255) - (b & 255)) + Math.abs((a >> 8 & 255) - (b >> 8 & 255)) + Math.abs((a >> 16 & 255) - (b >> 16 & 255)) < 36;
const luma = v => (v & 255) * .3 + (v >> 8 & 255) * .59 + (v >> 16 & 255) * .11, nuas = new Map();

// perto da região certa: na calça some a barriga, na pose vale o gesto
const PERTO = { pernas: { y: 26, esc: 1.2 }, pose: { x: 0, y: 74, esc: .74 }, cabelo: { y: 101, esc: .88 }, torso: { y: 58, esc: .98 } };
const mira = (p, slot) => p.mini || !PERTO[slot] ? { ...p, slot } : { ...p, slot, mini: PERTO[slot] };
/** Pedaços ligados da máscara. Tira farelo e diz quanto do total está no maior. */
function limpa(f, lado) {
  const visto = new Uint8Array(f.length), L = []; for (let i = 0; i < f.length; i++) if (f[i] && !visto[i]) { const g = [i]; visto[i] = 1; for (let k = 0; k < g.length; k++) { const j = g[k], x = j % lado; for (let dy = -1; dy < 2; dy++) for (let dx = -1; dx < 2; dx++) { const q = j + dy * lado + dx; if (x + dx < 0 || x + dx >= lado || q < 0 || q >= f.length || !f[q] || visto[q]) continue; visto[q] = 1; g.push(q); } } L.push(g); }
  const total = L.reduce((n, g) => n + g.length, 0); for (const g of L) if (g.length < 7 && g.length < total * .05) for (const i of g) f[i] = 0; return { junto: Math.max(0, ...L.map(g => g.length)) / (total || 1), L };
}
/** De um par (sino em cada mão, espada e bainha) fica o maior com o que está colado nele: um só, e grande */
function umSo(f, L, lado) { const cx = g => { let a = lado, b = 0, c = lado, d = 0; for (const i of g) { const x = i % lado, y = i / lado | 0; a = Math.min(a, x); b = Math.max(b, x); c = Math.min(c, y); d = Math.max(d, y); } return [a, b, c, d]; }, M = L.reduce((a, b) => b.length > a.length ? b : a, []), m = cx(M); for (const g of L) { const q = cx(g); if (Math.max(q[0] - m[1], m[0] - q[1], q[2] - m[3], m[2] - q[3]) > lado * .2) for (const i of g) f[i] = 0; } }
/** Quanto do corpo aparece cercado pela peça: capacete de vidro e chapéu com tira não se leem sem a cabeça */
function cercado(a, f, lado) { let n = 0, t = 0; for (let y = 0; y < lado; y++) { let e = lado, d = -1; for (let x = 0; x < lado; x++) if (f[y * lado + x]) { if (x < e) e = x; if (x > d) d = x; t++; } for (let x = e; x < d; x++) if (!f[y * lado + x] && a.p[y * lado + x]) n++; } return n / (t || 1); }
/** Peça vestida em dois corpos de cor diferente: o que não muda de um para o outro, e não estava no corpo sem ela, é a peça. Devolve { a, f }: a figura e a máscara. */
function acha(B, p, slot, visual, lado, luz) {
  const it = mira(p, slot), nu = { slot, mini: it.mini, anim: p.anim }, op = { luz }, V = visual;
  const O = { ...V, pele: (V.pele ?? 3) > 4 ? 0 : 9, corCabelo: slot === 'cabelo' ? V.corCabelo : (V.corCabelo ?? 2) === 9 ? 5 : 9, camiseta: V.camiseta === 1 ? 4 : 1, calca: V.calca === 4 ? 0 : 4, tenis: V.tenis === 6 ? 1 : 6 };
  const base = v => { const k = JSON.stringify([slot, it.mini, p.anim, lado, luz.ambiente, v]); let r = nuas.get(k); if (!r) { if (nuas.size > 24) nuas.clear(); nuas.set(k, r = B.miniatura(nu, v, lado, op)); } return r; };
  const a = B.miniatura(it, V, lado, op), c = B.miniatura(it, O, lado, op), b = base(V), d = base(O), n = lado * lado, m = new Uint8Array(n), s = new Uint8Array(n);
  for (let i = 0; i < n; i++) if (a.p[i] && c.p[i] && perto(a.p[i], c.p[i])) { s[i] = 1; if (!perto(a.p[i], b.p[i]) || !perto(c.p[i], d.p[i])) m[i] = 1; }
  // o contorno escuro é igual em qualquer corpo: volta quem encosta na peça. E some o cisco solto.
  const f = m.slice(), viz = (g, i) => (i % lado && g[i - 1]) + (i % lado < lado - 1 && g[i + 1]) + (g[i - lado] || 0) + (g[i + lado] || 0); for (let i = 0; i < n; i++) { if (!m[i] && a.p[i] && (s[i] && luma(a.p[i]) < 70 && viz(m, i) || viz(m, i) > 2)) f[i] = 1; else if (m[i] && !viz(m, i)) f[i] = 0; }
  const q = limpa(f, lado); if (slot === 'mao') umSo(f, q.L, lado); return { a, f, junto: q.junto };
}
export function apara({ w, h: H, p }) { let a = w, b = -1, c = H, d = -1; for (let y = 0, i = 0; y < H; y++) for (let x = 0; x < w; x++, i++) if (p[i]) { if (x < a) a = x; if (x > b) b = x; if (y < c) c = y; if (y > d) d = y; } if (b < a) return null; const W = b - a + 1, A = d - c + 1, r = new Uint32Array(W * A); for (let y = 0; y < A; y++) r.set(p.subarray((y + c) * w + a, (y + c) * w + a + W), y * W); return { w: W, h: A, p: r }; }
/** Objeto solto, no maior tamanho que cabe. Se ele sai em pedaços (halter na mão, fone na cabeça), o manequim volta para segurar. */
function solto(B, p, slot, visual, lado, luz, cor) {
  // na mão e nas costas, só o pedaço de corpo que fica no meio da peça
  const lados = (f, i, passo, ate) => { let c = false; for (let k = 1; k <= ate && !c; k++) c = !!f[i + passo * k]; return c; }, entre = (f, L, i) => { const x = i % L, y = i / L | 0; return slot === 'mao' ? lados(f, i, -L, y) && lados(f, i, L, L - 1 - y) : slot === 'costas' ? lados(f, i, -1, x) && lados(f, i, 1, L - 1 - x) : true; };
  const tira = (L, corpo) => { const { a, f, junto } = acha(B, p, slot, visual, L, luz), g = apara({ w: L, h: L, p: a.p.map((v, i) => f[i] ? v : 0) }); if (!g) return null; const c = corpo ?? (junto < .8 || cercado(a, f, L) > .22); if (!c) return { ...g, c };
    const m = Math.round(L / 20), X = [], Y = []; for (let i = 0; i < f.length; i++) if (f[i]) { X.push(i % L); Y.push(i / L | 0); } const x0 = Math.max(0, Math.min(...X) - m), x1 = Math.min(L - 1, Math.max(...X) + m), y0 = Math.max(0, Math.min(...Y) - m), y1 = Math.min(L - 1, Math.max(...Y) + m), w = x1 - x0 + 1, H = y1 - y0 + 1, q = new Uint32Array(w * H); for (let y = 0; y < H; y++) for (let x = 0; x < w; x++) { const i = (y + y0) * L + x + x0; q[y * w + x] = f[i] ? a.p[i] : a.p[i] && entre(f, L, i) ? cor : 0; } return { w, h: H, p: q, c }; };
  const g = tira(60); if (!g) return null; if (slot === 'cabeca' && g.h * 2.5 < g.w && !(g.h > 14)) return vestida(B, p, slot, visual, lado, luz, cor); const L = Math.round(Math.min(96, 60 * lado / Math.max(g.w, g.h, 24))); if (Math.abs(L - 60) < 4 && g.w <= lado && g.h <= lado) return g; let r = null; for (let q = Math.max(30, L - 2), k = 0; k < 4; k++, q = Math.floor(q * lado / Math.max(r.w, r.h)) - 1) { r = tira(q, g.c); if (!r || r.w <= lado && r.h <= lado) break; } return r;
}
/** Peça vestida no manequim, enquadrada na região dela. O corpo só aparece onde ajuda a ler: busto na blusa, canela e pé na calça, canela no tênis. */
function vestida(B, p, slot, visual, lado, luz, cor) {
  const { a, f } = acha(B, p, slot, visual, lado, luz); if (slot === 'pernas') for (let k = 0; k < 2; k++) for (let i = lado + 1; i < f.length - lado - 1; i++) if (f[i] && f[i - 1] + f[i + 1] + f[i - lado] + f[i + lado] + f[i - lado - 1] + f[i - lado + 1] + f[i + lado - 1] + f[i + lado + 1] < 3) f[i] = 0;   // corrente e fio viram cisco neste tamanho
  if (!f.some(v => v)) return null; let y0 = lado, y1 = 0; for (let i = 0; i < f.length; i++) if (f[i]) { const y = i / lado | 0; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  let de = 0, ate = lado; if (slot === 'pernas') de = y0 + 12; else if (slot === 'pes') de = Math.max(0, y0 - 6); else if (slot === 'torso') { ate = y1 + 3; let menor = 99; for (let y = Math.min(y0 + 6, lado - 1); y >= 0; y--) { let n = 0; for (let x = 0; x < lado; x++) n += !!(a.p[y * lado + x] && !f[y * lado + x]); const t = f.subarray(y * lado, (y + 1) * lado).some(v => v); if (!t && n && n < menor) { menor = n; de = y; } } }   // na blusa, corta no pescoço, a linha mais fina acima da gola
  return apara({ w: lado, h: lado, p: a.p.map((v, i) => { const y = i / lado | 0; return f[i] ? v : v && y >= de && y < ate ? cor : 0; }) });
}
/** Roupa, cabelo, objeto, pose ou comemoração. Devolve { w, h, p } de até lado x lado */
export function figura(B, p, slot, visual, lado, luz, cor = MANEQUIM.claro) {
  if (INTEIRA.has(slot)) return apara(B.miniatura(mira(p, slot), visual, lado, { luz })); return (OBJETO.has(slot) ? solto(B, p, slot, visual, lado, luz, cor) : vestida(B, p, slot, visual, lado, luz, cor)) || apara(B.miniatura({ ...p, slot }, visual, lado, { luz }));
}
