// Um quadro do boneco, aparado, e as poses em passo fino. Só roda onde o boneco é pintado (operário ou plano B).
import { Boneco, QUADROS, UMA, pose } from '../boneco/index.js';
import { junta } from '../boneco/poses.js';
/** Boneco com quadros no meio dos quadros: 'parado~16' é a pose parado dividida em 16 passos. Para as peças, anim e quadro continuam os de sempre. */
export class Liso extends Boneco {
  set quadro(v) { this._q = v; } get quadro() { return Math.floor(this._q * (this.k || 1)); }
  set anim(v) { this._a = v; } get anim() { return String(this._a || 'parado').split('~')[0]; }
  // o balanço é a diferença para o passo anterior: com passo menor, a mesma força
  set bal(v) { this._b = v; } get bal() { const k = this.k || 1; return this._b?.map(x => Math.max(-7, Math.min(7, x / k))); }
}
function fina(anim, de) { const id = `${anim}~${de}`, n = QUADROS[anim] || 8; if (QUADROS[id] !== de) { junta({ [id]: q => pose(anim, q * n / de) }); QUADROS[id] = de; if (UMA.has(anim)) UMA.add(id); } return id; }
/** x e y dizem onde fica o canto da imagem contando dos pés. op.de = em quantos passos a animação foi dividida */
export function quadroDe(boneco, { de, ...op }) {
  const n = QUADROS[op.anim] || 8; boneco.k = 1; if (de && de !== n) { boneco.k = n / de; op.anim = fina(op.anim, de); }
  if (op.gole !== undefined) boneco.gole = op.gole;   // o copo só esvazia se quem pinta souber quantos goles já foram
  const g = boneco.quadroEm(232, 236, 116, 196, op), { w, h, p } = g; let a = w, b = -1, c = h, d = -1;
  for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) if (p[i]) { if (x < a) a = x; if (x > b) b = x; if (y < c) c = y; if (y > d) d = y; }
  if (b < a) return { w: 0, h: 0, x: 0, y: 0, p: new Uint32Array(0) }; const W = b - a + 1, H = d - c + 1, r = new Uint32Array(W * H);
  for (let y = 0; y < H; y++) r.set(p.subarray((y + c) * w + a, (y + c) * w + a + W), y * W); return { w: W, h: H, x: a - 116, y: c - 196, p: r };
}
