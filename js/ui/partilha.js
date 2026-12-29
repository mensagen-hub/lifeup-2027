
import { J, resumo, hoje, ctxCena, cenaAtual, contexto, petAtual, vestido, R, E, sinaliza, temNuvem } from './app.js';
import { aviso, h } from './base.js';
import { horaDe } from './hora.js';
import { folha } from './pecas.js';
import { estilo } from './estilo.js';
export const base = () => location.href.split(/[?#]/)[0];
let codigo = null; if (temNuvem()) import('../nuvem/conta.js').then(m => m.conta() && m.minhaConta().then(c => { codigo = c?.codigo || null; })).catch(() => {});
 
 
export const meuLink = (d, curto) => { const p = E.perfilPublico(J.s, resumo()), c = E.codificaConvite({ perfil: curto ? { ...p, equip: {} } : p, ...(d && { desafio: d, n: E.minhaParte(J.s, d) }) }); return `${base()}#c=${c}${codigo ? `&i=${codigo}` : ''}`; };
export const zap = texto => 'https://wa.me/?text=' + encodeURIComponent(texto);
export function dadosCartao(mais = {}) {
  const r = resumo(), s = R.semanal(J.s, hoje());
  return { nome: J.s.nome, visual: J.s.visual, equip: vestido(), junto: petAtual(), hora: horaDe(contexto()), cena: cenaAtual(), nivel: r.nivel, ctx: ctxCena(), dias: s.diasAtivos, missoes: r.missoes, stats: [[r.missoes, r.missoes === 1 ? 'missão cumprida' : 'missões cumpridas'], [r.diasAtivos, r.diasAtivos === 1 ? 'dia jogando' : 'dias jogando'], [s.diasAtivos, 'dias na semana']], link: meuLink(), linkQr: meuLink(null, true), aoCompartilhar: () => sinaliza({ compartilhou: true }), ...mais };
}
 
export async function comp(tipo, mais) { try { const m = await import('./cartao.js'); return m.compartilha(tipo, dadosCartao(mais)); } catch (e) { console.error(e); aviso(navigator.onLine === false ? 'Sem internet para abrir isso agora.' : 'O cartão não abriu. Tente de novo.', { tipo: 'ruim' }); } }
export async function copiaLink(t, dito = 'Copiado. Cole onde quiser.') { try { await navigator.clipboard.writeText(t); aviso(dito); return true; } catch { await estilo('pecas'); folha({ titulo: 'Copie daqui', corpo: h('div.campo', h('textarea', { readOnly: true, rows: 5, value: t, 'aria-label': 'Texto para copiar', onfocus: e => e.target.select() })), foco: 'textarea' }); return false; } }
export async function mandaLink(texto, link) { try { if (navigator.share) { await navigator.share({ title: 'LIFE UP 2027', text: texto, url: link }); return true; } } catch (e) { if (e.name === 'AbortError') return false; } return copiaLink(`${texto} ${link}`, 'Link copiado. Cole onde quiser.'); }
