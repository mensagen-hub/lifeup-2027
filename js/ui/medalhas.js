// Medalhas: as que a pessoa tem primeiro, depois as que faltam, em silhueta. A dica aparece ao tocar.
import { J, R, h, hoje, muda, pontos, num } from './app.js';
import { folha, preguica, tela, guardada } from './base.js';
import { medalha } from '../mundo/medalhas.js';
import { comp } from './partilha.js';
import { som } from './som.js';
import { estilo } from './estilo.js';
await estilo('evolucao');

const desenho = (id, tem, esc = 2) => { const c = preguica('medalha' + id, () => medalha(id)); c.style.cssText = `width:${40 * esc}px;height:${40 * esc}px`; if (!tem) c.classList.add('ev-silhueta'); return c; };
export function abreConquista(id) {
  const q = R.CONQUISTAS.find(x => x.id === id); if (!q) return; const d = J.s.conquistas[id], oculta = q.secreta && !d, c = tela(guardada('medalha' + id, () => medalha(id)), 4); if (!d) c.classList.add('ev-silhueta');
  return folha({ rotulo: oculta ? 'Medalha secreta' : q.nome, corpo: h('div.ev-uma', c, h('h2.t-2', oculta ? 'Medalha secreta' : q.nome), h('p.t-3', { style: 'font-weight:500' }, d ? q.frase : oculta ? 'Ela acontece quando você não está tentando.' : `${q.como}.`), h('p.t-nota', d ? `Sua desde ${d.split('-').reverse().join('/')}` : `Vale ${num(q.xp)} XP`)), acoes: d && h('button.botao.principal.largo', { onclick: () => comp('conquista', { conquista: q }) }, 'Compartilhar') });
}
export function conquistas() {
  const novas = J.s.visto.novas || [], tem = J.s.conquistas; if (novas.length) { muda({ visto: { ...J.s.visto, novas: [] } }); pontos(); }
  const peca = q => { const d = tem[q.id], nome = d || !q.secreta ? q.nome : 'Medalha secreta'; return h('li', h('button', { 'aria-label': novas.includes(q.id) ? `${nome}, nova` : d ? nome : `${nome}, ainda não é sua`, onclick: () => { som('clique'); abreConquista(q.id); } }, desenho(q.id, d), novas.includes(q.id) && h('i.ev-nova'), d && h('span.t-mini', q.nome))); };
  const minhas = R.CONQUISTAS.filter(q => tem[q.id]).sort((a, b) => novas.includes(b.id) - novas.includes(a.id) || (tem[a.id] < tem[b.id] ? 1 : tem[a.id] > tem[b.id] ? -1 : 0)), todas = R.medalhasDe(J.s), faltam = todas.filter(q => !tem[q.id]);
  return folha({ titulo: 'Medalhas', classe: 'ev-cheia', corpo: [h('p.t-nota', minhas.length ? `${minhas.length} de ${todas.length}` : 'A primeira vem com a primeira atividade.'), minhas.length > 0 && h('ul.ev-medalhas', minhas.map(peca)), faltam.length > 0 && [minhas.length > 0 && h('h3.t-2', { style: 'margin-top:8px' }, 'Por descobrir'), h('ul.ev-medalhas', faltam.map(peca))]] });
}
