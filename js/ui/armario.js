

import { J, R, K, ITEM, ITENS, tem, resumo, hoje, vestido, temNuvem } from './app.js';
import { num } from './base.js';
import { COLECOES, PACOTE, PACOTES } from '../arte/catalogo.js';
import { PRONTOS } from '../pacotes/prontos.js';
import { VENDA } from '../jogo/venda.js';

 
export const meu = id => K.podeUsar(J.s, id, tem);
let direitos = []; if (temNuvem()) import('../nuvem/loja.js').then(m => { direitos = m.loja.direitos() || []; }).catch(() => {});
 
export const emprestado = id => { const p = ITEM[id]?.pacote; return !!p && meu(id) && (p === 'clube-1up' || !!direitos.find(d => d.produto === p)?.emprestado); };
export const preco = i => i.via.tipo === 'loja' ? R.PRECO[i.rar] : 0;
 
export const estagioMostrado = (id, est = K.estadoPet(J.s, id)) => Math.min(est.estagio, +J.s.visto.estagioPet?.[id] || est.estagio);
export const petMostrado = (id = vestido().pet) => id ? { id, ...K.estadoPet(J.s, id), estagio: estagioMostrado(id) } : null;

const MES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'], EVENTO = { junina: ['Festa Junina', 'na Festa Junina'], carnaval: ['Carnaval', 'no Carnaval'], natal: ['Natal', 'no Natal'], anonovo: ['Ano-Novo', 'no Ano-Novo'] };
 
export function comoGanha(i) {
  const v = i.via, r = resumo();
  if (i.pacote) return { tipo: 'pacote', curto: 'Coleção', longo: `Vem com ${PACOTE[i.pacote].nome}.` };
  if (v.tipo === 'loja') { const p = preco(i), falta = p - r.moedas; return { tipo: 'loja', curto: num(p), moedas: p, falta, pct: Math.min(100, r.moedas / p * 100), longo: falta > 0 ? `Faltam ${num(falta)} ${falta === 1 ? 'moeda' : 'moedas'}.` : 'Cabe no bolso.' }; }
  if (v.tipo === 'nivel') return { tipo: 'nivel', curto: 'Nível ' + v.n, pct: r.nivel / v.n * 100, longo: v.n - r.nivel === 1 ? 'Chega no próximo nível.' : `Chega no nível ${v.n}.` };
  if (v.tipo === 'chefe') { const c = R.CHEFES_MES.find(c => c.id === v.id || c.mes === +(v.mes ?? v.n)); return { tipo: 'chefe', curto: MES[c.mes - 1][0].toUpperCase() + MES[c.mes - 1].slice(1), longo: `Cai do bolso de ${c.nome}, em ${MES[c.mes - 1]}.` }; }
  if (v.tipo === 'conquista') { const q = R.CONQUISTAS.find(q => q.id === v.id); return { tipo: 'conquista', curto: 'Medalha', longo: `${q.como}.` }; }
  if (v.tipo === 'evento') { const e = EVENTO[v.id] || ['Festa', 'na festa']; return { tipo: 'evento', curto: e[0], longo: `Faça uma missão ${e[1]}.` }; }
  return { tipo: v.tipo, curto: 'Em breve', longo: 'Uma hora aparece.' };
}
 
const distancia = i => { const v = i.via, r = resumo(); if (i.pacote) return null; if (v.tipo === 'nivel') return Math.max(1, v.n - r.nivel) * 5; if (v.tipo === 'conquista') return v.id === 'dias100' ? Math.max(1, 100 - r.diasAtivos) : 45; if (v.tipo === 'chefe') { const c = R.CHEFES_MES.find(c => c.id === v.id || c.mes === +(v.mes ?? v.n)), d = c.mes - +hoje().slice(5, 7); return d < 0 ? null : d * 30 + 5; } return null; };
 
export const proximas = (L, max = 4) => L.map(i => [i, distancia(i)]).filter(x => x[1] !== null).sort((a, b) => a[1] - b[1]).slice(0, max).map(x => x[0]);

 
export function vitrine(L, max = 4) {
  const loja = L.filter(i => i.via.tipo === 'loja' && !i.pacote).sort((a, b) => preco(a) - preco(b)), ganha = proximas(L, max), n = Math.max(ganha.length ? 1 : 0, max - loja.length); return [...loja.slice(0, max - n), ...ganha.slice(0, n)];
}

 
export const DO_CORPO = ['cabelo', 'cabeca', 'olhos', 'rosto', 'pescoco', 'torso', 'pernas', 'pes', 'pulso', 'mao', 'costas', 'efeito'];
 
export const GRUPOS = [['cima', 'Blusas', ['torso', 'pescoco']], ['cabeca', 'Cabeça', ['cabeca']], ['cabelo', 'Cabelo', ['cabelo']], ['baixo', 'Calças', ['pernas']], ['pes', 'Pés', ['pes']], ['rosto', 'Rosto', ['rosto', 'olhos']], ['mao', 'Mãos', ['mao', 'pulso']], ['costas', 'Costas', ['costas']], ['brilho', 'Brilhos', ['efeito']], ['pose', 'Poses', ['pose', 'festa', 'entrada']], ['moldura', 'Molduras', ['moldura']]];
export const grupoDe = slot => GRUPOS.find(g => g[2].includes(slot))?.[0];
const ORDEM = { loja: 0, nivel: 1, conquista: 2, chefe: 3, evento: 4 };
 
export function doSlot(...slots) { const a = [], b = []; for (const i of ITENS) if (slots.includes(i.slot)) { if (meu(i.id)) a.push(i); else if (!i.pacote) b.push(i); } b.sort((x, y) => (ORDEM[x.via.tipo] ?? 9) - (ORDEM[y.via.tipo] ?? 9) || (x.via.n || preco(x)) - (y.via.n || preco(y))); return [...a, ...b]; }
export const gruposUteis = () => GRUPOS.filter(g => ITENS.some(i => g[2].includes(i.slot) && (!i.pacote || meu(i.id))));
 
export const paginas = () => [...Object.entries(COLECOES).map(([id, nome]) => ({ id, nome: Array.isArray(nome) ? nome[0] : nome, itens: ITENS.filter(i => i.colecao === id && !i.pacote) })), ...PACOTES.filter(p => !VENDA || PRONTOS.includes(p.id) || tem(p.id)).map(p => ({ id: p.id, nome: p.nome, pacote: p, itens: p.itens.map(i => ITEM[i]).filter(i => VENDA || meu(i.id)) }))].filter(p => p.itens.length);
 
export const curto = i => i.nome.split(',')[0];
