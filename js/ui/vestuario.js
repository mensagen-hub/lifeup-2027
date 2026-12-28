// Arte das peças por id, carregada só quando alguém veste. Roda na página e no ateliê (sem DOM).
import { ITEM } from '../arte/catalogo.js';
const prontas = new Map(), pedidos = new Map(), SOLTAS = new Set(['efeito', 'entrada', 'festa', 'pose', 'moldura']);
// Procura a peça num módulo, seja qual for a forma: { id: peça }, [peça] ou export com o próprio nome
function acha(m, id) { for (const v of [m, ...Object.values(m)]) { if (!v || typeof v !== 'object') continue; if (Array.isArray(v)) { const i = v.find(x => x?.id === id); if (i) return i; } else if (v[id] && typeof v[id] === 'object') return v[id]; else if (v.id === id && v !== m) return v; } return null; }
let abriu = () => {}; const abertos = new Set();
/** Avisa quando os extras de um pacote entram: eles registram poses, e o ateliê precisa delas antes de pintar. */
export const aoAbrirPacote = f => { abriu = f; for (const p of abertos) f(p); };
export async function abreExtras(pac) { const m = await import(`../pacotes/${pac}/extras.js`); if (!abertos.has(pac)) { abertos.add(pac); abriu(pac); } return m; }
let base; const daBase = () => base ??= import('../boneco/itens.js').catch(() => { base = null; return {}; });
async function busca(id) {
  const c = ITEM[id]; if (!c || ['pet', 'cenario'].includes(c.slot)) return null;
  let p = null; try {
    if (!c.pacote) p = acha(await daBase(), id);
    else p = acha(SOLTAS.has(c.slot) ? await abreExtras(c.pacote) : await import(`../pacotes/${c.pacote}/roupas.js`), id);
  } catch { setTimeout(() => prontas.delete(id), 15000); /* rede ou arte que ainda não chegou: segue com a roupa do visual e tenta de novo depois */ }
  return { ...p, id, slot: c.slot, anim: p?.anim || c.anim, semArte: !p || !Object.keys(p).some(k => !['id', 'slot', 'nome', 'anim'].includes(k)) && !p.anim };
}
export const temArte = id => { const p = prontas.get(id); return p ? !p.semArte : null; };   // null = ainda não carregou
export function pegaPeca(id) { if (prontas.has(id)) return Promise.resolve(prontas.get(id)); let q = pedidos.get(id); if (!q) pedidos.set(id, q = busca(id).then(p => { prontas.set(id, p); pedidos.delete(id); return p; })); return q; }
const valem = eq => Object.entries(eq || {}).filter(([s, id]) => typeof id === 'string' && ITEM[id] && s !== 'pet' && s !== 'cenario');
/** { slot: id } -> { slot: peça }, esperando a arte chegar */
export const pegaPecas = async eq => Object.fromEntries((await Promise.all(valem(eq).map(async ([s, id]) => [s, await pegaPeca(id)]))).filter(([, p]) => p));
/** O mesmo, na hora, só com o que já chegou */
export const pecasJa = eq => Object.fromEntries(valem(eq).map(([s, id]) => [s, prontas.get(id)]).filter(([, p]) => p));
/** Só o que muda o desenho do corpo, para não repintar à toa quando troca pose ou pet */
export const doCorpo = eq => Object.fromEntries(Object.entries(eq || {}).filter(([s]) => !['pet', 'cenario', 'pose', 'festa', 'entrada', 'moldura', 'efeito'].includes(s)).sort());
