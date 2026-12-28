// Contagem anônima para o dono saber o que agrada: evento de lista fechada, dia e um número aleatório deste aparelho.
// Nunca vai meta, nome, conta nem texto. Respeita o pedido do navegador de não ser rastreado e tem chave para desligar.
import { ligada } from './config.js';
import { pede, guarda, aleatorio } from './rede.js';

const CHAVE = 'lifeup2027:uso';
export const EVENTOS = ['abriu', 'comecou', 'criou_personagem', 'concluiu', 'compartilhou', 'convite_abriu', 'instalou', 'entrou_conta', 'loja_abriu', 'produto_viu', 'produto_experimentou', 'produto_desejou', 'compra_abriu', 'compra_pix', 'apoio_abriu'];
const est = () => guarda.le(CHAVE) ?? { fila: [] }, dia = () => { const d = new Date(), p = n => String(n).padStart(2, '0'); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`; };
const naoQuer = () => globalThis.navigator?.globalPrivacyControl === true || globalThis.navigator?.doNotTrack === '1' || !!est().nao;
export const usoLigado = () => ligada() && !naoQuer();
export const desligaUso = nao => { if (nao) guarda.poe(CHAVE, { nao: true, fila: [] }); else guarda.tira(CHAVE); };
let t = null;
export function registra(evento, produto = '') {
  if (!usoLigado() || !EVENTOS.includes(evento)) return; const e = est(), d = dia(), p = produto || undefined; e.id ??= aleatorio(20);
  const ja = e.fila.find(x => x.e === evento && x.p === p && x.d === d); if (ja) ja.n++; else if (e.fila.length < 60) e.fila.push({ e: evento, ...(p && { p }), d, n: 1 });
  guarda.poe(CHAVE, e); t ??= setTimeout(() => { t = null; mandaUso(); }, 20000); t.unref?.();
}
export async function mandaUso(mesmoFechando) {
  if (!usoLigado()) return; const e = est(); if (!e.fila.length) return; guarda.poe(CHAVE, { ...e, fila: [] });
  try { await pede('/rest/v1/rpc/registra_uso', { corpo: { aparelho: e.id, itens: e.fila }, mesmoFechando }); }
  catch (x) { if (['sem-internet', 'servidor', 'limite'].includes(x.tipo)) { const n = est(); guarda.poe(CHAVE, { ...n, fila: [...e.fila, ...n.fila].slice(0, 60) }); } }
}
globalThis.document?.addEventListener('visibilitychange', () => document.hidden && mandaUso(true));
