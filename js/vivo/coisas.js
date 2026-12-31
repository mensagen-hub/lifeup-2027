

import { V, Q } from './conta.js'; import { Figura } from './figura.js'; import { CARA } from './motor.js';
const G = Math.PI / 180, TRES = [0, 0, 0], MAX = 44, { sin, cos, PI, min, max, abs, hypot, atan2 } = Math;
 
export const PERTENCES = {
  'pc-azul': { q: 'coleira', c: { fita: '#3F7BE0', friso: '#FFF7E8' }, m: 'p-placa', k: { placa: '#FFC93C', miolo: '#FFF1C4' } }, 'pc-goiaba': { q: 'coleira', c: { fita: '#F0607F', friso: '#FFE3EA' }, m: 'p-placa', k: { placa: '#8CCB5E', miolo: '#FF8FA6', argola: '#E7D9C4' } },
  'pc-bandana': { q: 'coleira', c: { fita: '#E4506E', friso: '#E4506E' }, m: 'p-bandana', k: {} }, 'pc-gravatinha': { q: 'coleira', c: { fita: '#3A2F6B', friso: '#3A2F6B' }, m: 'laco', k: { laco: '#8054FF', no: '#FFC93C' }, e: .62 },
  'pc-sino': { q: 'coleira', c: { fita: '#D8433F', friso: '#FFD76A' }, m: 'p-sino', k: {} }, 'pc-flor': { q: 'coleira', c: { fita: '#4FA66A', friso: '#CFEFC4' }, m: 'flor', k: {}, e: .7 },
  'pb-almofada': { q: 'cama', m: 'p-almofada', alto: .080, r: .20 }, 'pb-cesta': { q: 'cama', m: 'p-cesta', alto: .062, r: .18 }, 'pb-nuvem': { q: 'cama', m: 'p-nuvem', alto: .058, r: .17 }, 'pb-casinha': { q: 'cama', m: 'p-casinha', alto: .066, r: .18, tras: .03 }, 'pb-sofazinho': { q: 'cama', m: 'p-sofazinho', alto: .094, r: .17 },
  'pp-ceramica': { q: 'pote', m: 'p-ceramica', nivel: .036, k2: { esmalte: '#3E7FC8' } }, 'pp-listra': { q: 'pote', m: 'p-listra', nivel: .034, k2: { faixa: '#4FA66A' } }, 'pp-pata': { q: 'pote', m: 'p-pata', nivel: .034, k2: { pote: '#6FB6EE', dentro: '#CBE8FF' } },
  'pq-bola': { q: 'brinquedo', m: 'p-bola', meio: .048, bola: 1 }, 'pq-corda': { q: 'brinquedo', m: 'p-corda', meio: .024 }, 'pq-osso': { q: 'brinquedo', m: 'p-osso', meio: .024 }, 'pq-peixinho': { q: 'brinquedo', m: 'p-peixinho', meio: .036 }, 'pq-pelucia': { q: 'brinquedo', m: 'p-pelucia', meio: .060 },
};
 
export const CHAO = { '*': { ate: .50, pote: [.10, -.80], agua: [.30, -.75], brinquedo: [-.70, -.74] }, cidade: { ate: .05, pote: [-.18, -.90], agua: [-.02, -.86] }, estacao: { ate: .06, pote: [-.10, -.90], agua: [.06, -.85] }, estudio: { ate: .34 }, cobertura: { ate: .46 }, mata: { ate: .22, pote: [-.06, -.87], agua: [.11, -.82] }, lenda: { ate: .26, pote: [-.08, -.84], agua: [.09, -.80], brinquedo: [-.62, -.70] }, perto: { ate: .36, pote: [-.17, -.85], agua: [.01, -.81], brinquedo: [-.655, -.72] } };
export const chaoDe = casa => ({ ...CHAO['*'], ...CHAO[casa] });
const rostoVazio = () => ({ ol: new Float32Array(8), sb: new Float32Array(8), og: new Float32Array(4), bc: new Float32Array(4), bd: new Float32Array(4) });
export class Coisas extends Figura {
  constructor(m) { super(m); this.esq = { c0: Array.from({ length: MAX }, () => TRES), M: new Float32Array(MAX * 12) }; this.l = new Map(); this.rosto = rostoVazio(); }
   
  async traz(id, malha, cores = {}) { const a = this.l.get(id); if (a && a.malha === malha && a.cor === JSON.stringify(cores)) return a; const p = await this.m.peca(malha).catch(() => null); if (!p) return null; let c = this.l.get(id); if (!c) { const uso = new Set([...this.l.values()].map(x => x.i)); let i = 0; while (uso.has(i)) i++; if (i >= MAX) return null; this.l.set(id, c = { id, i, p: [0, 0, 0], q: Q.I, k: 1, e: 0, v: 0, alvo: 0, pula: 0 }); } c.malha = malha; c.cor = JSON.stringify(cores); c.it = this.m.veste(this.m.deriva(p, 'coisa' + c.i, v => v, c.i), cores); this.mudou = true; return c; }
  tira(id) { if (this.l.delete(id)) this.mudou = true; }
  pega(id) { return this.l.get(id); }
   
  mostra(id, sim = true, ja = false) { const c = this.l.get(id); if (!c) return; c.alvo = sim ? 1 : 0; if (ja) { c.e = c.alvo; c.v = 0; } }
  passo(dt) { let v = 0; for (const c of this.l.values()) { if (c.e === c.alvo && !c.v) continue; const n = max(1, Math.ceil(dt / .012)), h = dt / n; for (let i = 0; i < n; i++) { c.v += ((c.alvo - c.e) * (c.alvo ? 260 : 420) - c.v * (c.alvo ? 17 : 34)) * h; c.e += c.v * h; } if (c.e < .004 && !c.alvo) { c.e = 0; c.v = 0; } if (abs(c.alvo - c.e) < .003 && abs(c.v) < .02) { c.e = c.alvo; c.v = 0; } v = max(v, abs(c.v) * .12); } this.anda = v; }
  get visivel() { for (const c of this.l.values()) if (c.e > .01 && c.k > .01) return true; return false; }
  get desenho() {
    const its = [], M = this.esq.M; let q = ''; for (const c of this.l.values()) { if (!(c.e > .01 && c.k > .01)) continue; its.push(c.it); q += c.i + ','; const [x, y, z, w] = c.q, e = c.e * c.k * (c.f || 1), s = c.s || [1, 1, 1], o = c.i * 12, X = e * s[0], Y = e * s[1], Z = e * s[2]; M[o] = (1 - 2 * (y * y + z * z)) * X; M[o + 1] = 2 * (x * y - z * w) * Y; M[o + 2] = 2 * (x * z + y * w) * Z; M[o + 4] = 2 * (x * y + z * w) * X; M[o + 5] = (1 - 2 * (x * x + z * z)) * Y; M[o + 6] = 2 * (y * z - x * w) * Z; M[o + 8] = 2 * (x * z - y * w) * X; M[o + 9] = 2 * (y * z + x * w) * Y; M[o + 10] = (1 - 2 * (x * x + y * y)) * Z; const m = c.meio || 0, r = m ? Q.gira(c.q, [0, 0, m * Z]) : TRES; M[o + 3] = c.p[0] - r[0]; M[o + 7] = c.p[1] - r[1]; M[o + 11] = c.p[2] - r[2] + (c.meio ? m * Z : 0) + (c.alvo && c.v ? .05 * max(0, 4 * c.e * (1 - c.e)) : 0); }
    if (!its.length) return null; if (this.mudou || q !== this.vis) { this.vis = q; this.mudou = false; this.poe(its); } return { esq: M, itens: this.itens, fus: this.fus, rosto: this.rosto, cara: CARA, pet: 1 };
  }
   
  get esferas() { const o = []; for (const c of this.l.values()) if (c.sombra && c.e > .3) for (const [x, y, z, r] of c.sombra) { const v = Q.gira(c.q, [x, y, z]); if (o.length < 32) o.push(c.p[0] + v[0] * c.e, c.p[1] + v[1] * c.e, c.p[2] + v[2] * c.e, r * c.e); } return o; }
}
const POTE = 1.18, SOMBRA = { cama: [[.13, -.11, .02, .085], [-.13, -.11, .02, .085], [.13, .11, .02, .085], [-.13, .11, .02, .085]], pote: [[0, 0, .012, .070]], brinquedo: [[0, 0, .022, .040]], bacia: [[.11, -.11, .03, .11], [-.11, -.11, .03, .11], [.11, .11, .03, .11], [-.11, .11, .03, .11]] };
 
export async function arruma(C, p, casa, H, vale = () => true) {
  const L = chaoDe(casa), quer = {}, c = PERTENCES[p?.cama], t = PERTENCES[p?.pote], b = PERTENCES[p?.brinquedo]; const poe = async (id, malha, cores, em, giro, tipo, meio) => { const x = await C.traz(id, malha, cores); if (!x) return; quer[id] = 1; x.casa = { p: [em[0], em[1], 0], q: Q.eixo([0, 0, 1], giro) }; x.p = [...x.casa.p]; x.q = x.casa.q; x.meio = meio || 0; x.sombra = SOMBRA[tipo]; x.f = tipo === 'pote' || !tipo ? POTE : 1; x.fixo = 1; };
  await Promise.all([c && poe('cama', c.m, c.c || {}, H.p, H.giro, 'cama'), t && poe('pote', t.m, {}, L.pote, 24 * G, 'pote'), t && poe('agua', t.m, t.k2, L.agua, 20 * G, 'pote'), t && poe('racao', 'p-racao', {}, L.pote, 60 * G), t && poe('nivel', 'p-agua', {}, L.agua, 0), b && poe('brinquedo', b.m, {}, L.brinquedo, (b.m === 'p-pelucia' ? 34 : b.m === 'p-peixinho' ? 16 : 52) * G, 'brinquedo', b.meio)]); if (!vale()) return;
  if (t) { for (const [n, k] of [['racao', 1], ['nivel', 1]]) { const x = C.pega(n); if (x) { x.p[2] = x.casa.p[2] = t.nivel * POTE; x.k = k; } } } for (const [id, x] of C.l) if (x.fixo) { if (quer[id]) C.mostra(id, true, true); else C.tira(id); }
}
 
export const SOLTAS = { bola: ['p-bola', {}, .048], corda: ['p-corda', {}, .024], bacia: ['p-bacia', {}], escova: ['p-escova', { cabo: '#3F7BE0' }], pote: ['p-listra', {}], agua: ['p-listra', PERTENCES['pp-listra'].k2], racao: ['p-racao', {}], nivel: ['p-agua', {}], bolha: ['p-bolha', {}], espuma: ['p-espuma', {}] };
export async function solta(C, nome, id = nome) { const [m, c, meio] = SOLTAS[nome], x = await C.traz(id, m, c); if (x) { x.meio = meio || 0; x.sombra = nome === 'pote' || nome === 'agua' ? SOMBRA.pote : nome === 'bola' || nome === 'corda' ? SOMBRA.brinquedo : SOMBRA[nome]; x.k = 1; x.s = null; x.f = /^(pote|agua|racao|nivel)$/.test(nome) ? POTE : 1; } return x; }

export const pertence = (id, q) => PERTENCES[id]?.q === q ? PERTENCES[id] : null;

 
const lePonto = (p, i) => { const c = p.cpu, q = new Uint16Array(c.p.buffer, c.p.byteOffset, c.nv * 4), e = p.q[3] / 65535; return [q[i * 4] * e + p.q[0], q[i * 4 + 1] * e + p.q[1], q[i * 4 + 2] * e + p.q[2]]; };
 
const PATAS = { quadrupede: [.125, .060], 'quadrupede-cao': [.125, .060], capivara: [.105, .050] };
export function firma(m, it, e) { const n = it.p.n.split('|')[0], z = PATAS[n]; if (!z) return it; const c = it.p.cpu, ix = e.ix, corpo = new Set([ix.corpo, ix.peito, ix.pata_e, ix.pata_d]), p = m.deriva(it.p, 'patas', (v, i) => { const j = [...c.j.subarray(i * 4, i * 4 + 4)], w = [...c.w.subarray(i * 4, i * 4 + 4)]; let fica = 0; for (let k = 0; k < 4; k++) if (w[k] && !corpo.has(j[k])) fica += w[k]; const t = max(0, min(1, (z[0] - v[2]) / (z[0] - z[1]))), q = max(0, min(1, (.012 - v[1]) / .03)) * max(0, min(1, (abs(v[0]) - .008) / .022)) * t * t * (3 - 2 * t); if (fica > 20 || v[2] > z[0]) return [...v, j, w]; const a = Math.round(q * 255); return [...v, [v[0] > 0 ? ix.pata_e : ix.pata_d, ix.corpo, 0, 0], [a, 255 - a, 0, 0]]; }); return { ...it, p }; }

const VOLTA = { upa: [-.012, .196], quadrupede: [-.052, .206, .62], 'quadrupede-cao': [-.052, .206, .62], capivara: [-.055, .212, .60], 'capivara-gente': [-.012, .262], redondinho: [-.012, .190], voador: [-.012, .205], 'voador-corvo': [-.012, .205], coisa: [-.012, .176], 'coisa-papel': [-.012, .170], 'coisa-lencol': [-.012, .190] };
function pescoco(p, ix, n) {
  const [cy, cz, t = 0] = VOLTA[n] || [-.012, .2], ct = cos(t), st = sin(t), c = p.cpu, N = 24, R = Array(N).fill(0), jan = t || n === 'coisa' ? .014 : .030, vale = [ix.peito, ix.corpo, n === 'coisa' ? ix.cabeca : -1];
  for (let i = 0; i < c.nv; i++) { let g = 0; for (let k = 1; k < 4; k++) if (c.w[i * 4 + k] > c.w[i * 4 + g]) g = k; if (!vale.includes(c.j[i * 4 + g])) continue; const v = lePonto(p, i), y = v[1] - cy, z = v[2] - cz, f = -y * ct - z * st, h = -y * st + z * ct; if (abs(h) > jan) continue; const k = Math.round(atan2(v[0], f) / (2 * PI) * N + N) % N; R[k] = max(R[k], hypot(v[0], f)); }
  const bom = R.filter(x => x > .03), m = bom.length ? bom.reduce((a, b) => a + b) / bom.length : .10; for (let i = 0; i < N; i++) if (R[i] < .03) R[i] = m; const S = R.map((_, i) => { const a = R[(i + N - 1) % N], b = R[(i + 1) % N]; return max(R[i], (a + b) / 2) * .6 + (a + R[i] + b) / 3 * .4; }), r = a => { const x = ((a / (2 * PI) * N) % N + N) % N, i = Math.floor(x), u = x - i; return S[i % N] + (S[(i + 1) % N] - S[i % N]) * u; };
  return { r, em: (a, fora, h) => { const q = r(a) + fora; return [sin(a) * q, cy - cos(a) * q * ct - h * st, cz - cos(a) * q * st + h * ct]; } };
}

const DESCE = { upa: [-.016, -.004], quadrupede: [-.012, -.004], 'quadrupede-cao': [-.006, -.004], capivara: [-.014, -.006], 'capivara-gente': [-.036, -.018], redondinho: [-.034, -.012], coisa: [-.018, -.004] };
export async function encoleira(m, id, its, e, r) {
  const P = PERTENCES[id], n = its[0].p.n.split('|')[0], ix = e.ix, [fi, pe] = await Promise.all([m.peca('p-fita').catch(() => null), m.peca(P.m).catch(() => null)]); if (!fi) return null;
  const vo = pescoco(its[0].p, ix, n), no = n === 'coisa' ? ix.cabeca : ix.peito; 
  const l = its.filter((x, i) => !NO_PESCOCO.test(r.pecas[i]?.m) || r.pecas[i]?.p?.osso !== 'peito' && r.pecas[i]?.m !== 'pet-lenco'); l.push(m.veste(m.deriva(fi, 'em' + n, v => vo.em(atan2(v[0], -v[1]), .003 + hypot(v[0], v[1]) - .100, v[2]), no), P.c)); if (!pe) return l;
  const [, y, z] = vo.em(0, .012, 0), k = P.e || 1, [dz, dy] = P.m === 'laco' || P.m === 'flor' ? DESCE[n] || [0, 0] : [-.010, 0];
  l.push(m.veste(P.m === 'p-bandana' ? m.deriva(pe, 'em' + n, v => { const a = atan2(v[0], .100 - v[1]), q = vo.em(a, hypot(v[0], .100 - v[1]) - .100, 0); return [q[0], q[1], q[2] + v[2] - .006]; }, no) : m.deriva(pe, 'em' + n + k, v => [v[0] * k, v[1] * k + y + dy, v[2] * k + z + dz], n !== 'coisa' && P.m[1] === '-' ? ix.lenco : no), P.k)); return l;
}
const NO_PESCOCO = /^(pet-lenco|laco|gravata)$/;
