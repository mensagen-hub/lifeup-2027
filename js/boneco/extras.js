// Tudo o que pode chegar um instante depois do corpo.
export { RARAS } from './posesraras.js';
export { OBJ } from './objetos.js';
export { miudos } from './miudezas.js';
import { QUADROS } from './poses.js';
import './brilhos.js';
// Desenha antes da hora, um quadro por folga do navegador, e deixa guardado no boneco b.
// lista: [{ anim: 'danca', giro: .3, luz }]. Chame na abertura e antes de uma comemoração: a animação já sai lisa.
const folga = () => new Promise(r => (globalThis.requestIdleCallback || setTimeout)(r, globalThis.requestIdleCallback ? { timeout: 60 } : 0));
export async function aquece(b, lista = [{}]) {
  const nada = { w: 1, h: 1, p: new Uint32Array(1) };
  for (const op of lista) for (let q = 0, n = QUADROS[op.anim || 'parado'] || 8; q < n; q++) { await folga(); b.pinta(nada, 999, 999, { ...op, quadro: q }); }
  return b;
}
