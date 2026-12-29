

export const TETO = 3e6, PREFIXO = 'vivo-', FOTO = '/vivo/', ULTIMA = PREFIXO + 'ultima';
const INDICE = FOTO + 'indice'; let nome = null, versao = '', ix = null, lendo = null, rel = 0, pondo = Promise.resolve();
 
export function abre(v) { versao = v; nome = v && typeof caches !== 'undefined' ? PREFIXO + v : null; ix = lendo = pergunta = null; }
const caixa = () => caches.open(nome), seguro = async f => { try { return await f(); } catch { return null; } };
const indice = () => ix ? Promise.resolve(ix) : lendo ??= seguro(async () => { const r = await (await caixa()).match(INDICE); return r ? await r.json() : null; }).then(x => ix = x || {});
const anota = (k, n) => { ix[k] = [n, Math.max(Date.now(), 1 + Object.values(ix).reduce((a, v) => Math.max(a, v[1]), 0))];   clearTimeout(rel); rel = setTimeout(() => seguro(async () => (await caixa()).put(INDICE, new Response(JSON.stringify(ix)))), 1200); };
 
export function sobra(x, novo, teto = TETO) { let soma = Object.values(x).reduce((a, v) => a + v[0], 0); const fora = []; if (soma <= teto) return fora; for (const [k, v] of Object.entries(x).sort((a, b) => a[1][1] - b[1][1])) { if (soma <= teto * .85) break; if (k === novo) continue; fora.push(k); soma -= v[0]; } return fora; }
export const pega = k => !nome ? Promise.resolve(null) : seguro(async () => { const r = await (await caixa()).match(k); if (!r) return null; const b = await r.blob(); indice().then(() => anota(k, b.size)); return b; });
 
export const tira = k => !nome ? Promise.resolve() : seguro(async () => { await pondo; await indice(); delete ix[k]; await (await caixa()).delete(k); });
export const poe = (k, b) => !nome ? Promise.resolve() : pondo = pondo.then(() => seguro(async () => { const c = await caixa(); await c.put(k, new Response(b, { headers: { 'content-type': b.type || 'application/octet-stream' } })); await indice(); anota(k, b.size); for (const f of sobra(ix, k)) { delete ix[f]; await c.delete(f); } }));
 
export async function busca(url, denovo) { const b = !denovo && await pega(url); if (b) return b; for (let i = 0; ; i++) try { const n = await baixa(versao ? url + '?v=' + versao : url, denovo ? 'reload' : 'default'); poe(url, n); return n; } catch (e) { e.rede = true; if (e.nunca && await outraNoAr()) { e.nunca = false; e.velha = true; } if (e.nunca || e.velha || globalThis.navigator?.onLine === false || i >= PAUSAS.length) throw e; await new Promise(ok => setTimeout(ok, PAUSAS[i])); } }
 
export async function certo(url, le) { for (let denovo = false; ; denovo = true) { const b = await busca(url, denovo); try { return await le(b); } catch (e) { if (e.rede) throw e; await tira(url); if (denovo) throw Object.assign(e, { rede: true }); } } }

const PAUSAS = [900, 2500, 6000], MUDO = 30000; let ouviu = 0;

let pergunta = null, quando = 0; const outraNoAr = () => { if (!versao) return false; if (pergunta && performance.now() - quando < 60000) return pergunta; quando = performance.now(); return pergunta = fetch(new URL('../../arquivos.json', import.meta.url), { cache: 'no-store' }).then(r => r.json()).then(j => !!(versao && j.vivo && j.vivo !== versao)).catch(() => false); };
async function baixa(url, cache) {
  const corta = new AbortController(), t0 = performance.now(), vigia = setInterval(() => performance.now() - Math.max(t0, ouviu) > MUDO && corta.abort(), 3000), diz = () => { ouviu = performance.now(); };
  try {
    const r = await fetch(url, { signal: corta.signal, cache }); diz(); if (!r.ok) throw Object.assign(Error(url + ' ' + r.status), { nunca: r.status >= 400 && r.status < 500 && ![408, 425, 429].includes(r.status) }); if (!r.body?.getReader) return await r.blob();
    const l = [], le = r.body.getReader(); for (;;) { const { done, value } = await le.read(); if (done) return new Blob(l, { type: r.headers.get('content-type') || '' }); diz(); l.push(value); }
  } finally { clearInterval(vigia); }
}
 
export const copia = url => !nome ? Promise.resolve() : seguro(async () => { if (await (await caixa()).match(url)) return; const r = await fetch(url, { cache: 'force-cache' }); if (r.ok) await poe(url, await r.blob()); });
 
export const guarda = (o, q, b) => !nome || !q ? Promise.resolve() : seguro(async () => (await caches.open(ULTIMA)).put(FOTO + o, new Response(b, { headers: { 'content-type': b.type || 'image/webp', 'x-quem': q } })));
export const ultima = (o, q) => !nome || !q ? Promise.resolve(null) : seguro(async () => { const r = await (await caches.open(ULTIMA)).match(FOTO + o); return r?.headers.get('x-quem') === q ? r.blob() : null; });
 
export const limpa = () => !nome ? Promise.resolve() : seguro(async () => { for (const k of await caches.keys()) if (k.startsWith(PREFIXO) && k !== nome && k !== ULTIMA) await caches.delete(k); });
