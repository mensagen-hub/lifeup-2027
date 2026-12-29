
import { certo } from './cofre.js';
let aj, n = 0, relo = 0; const fila = new Map(), aqui = b => import('./leitor.js').then(m => m.abreLU(b), e => { throw Object.assign(e, { rede: true }); });   
const larga = () => { aj?.terminate(); aj = null; for (const [k, q] of fila) { fila.delete(k); aqui(q.b).then(q.ok, q.nao); } };   
function ajudante() {
  if (aj !== undefined) return aj; try { aj = new Worker(new URL('./leitor.js', import.meta.url), { type: 'module' }); aj.onerror = e => { e.preventDefault?.(); larga(); }; aj.onmessage = ({ data: [k, m, erro] }) => { const q = fila.get(k); if (!q) return; fila.delete(k); clearTimeout(q.relo); m ? q.ok(m) : q.nao(Error(erro)); clearTimeout(relo); if (!fila.size) relo = setTimeout(() => { if (!fila.size) { aj?.terminate(); aj = undefined; } }, 30000); }; } catch { aj = null; } return aj;   
}
const abre = b => { const a = ajudante(); return !a ? aqui(b) : new Promise((ok, nao) => { const k = ++n; fila.set(k, { b, ok, nao, relo: setTimeout(() => fila.has(k) && larga(), 15000) }); a.postMessage([k, b]); }); };
 
export const leMalha = url => certo(url, async b => abre(new Uint8Array(await b.arrayBuffer())));
