
import { J, R, h, ic, hoje, muda, pontos, num, ITEM } from './app.js';
import { folha, dentro, botao } from './pecas.js';
import { medalha } from './lembranca.js';
import { base } from './pano.js';
import { coisa } from './palco.js';
import { porExtenso } from './frase.js';
import { comp } from './partilha.js';
import { som } from './som.js';
import { estilo } from './estilo.js';
await Promise.all([estilo('pecas'), estilo('estante')]);

const n1 = (n, um, varios) => `${num(n)} ${n === 1 ? um : varios}`, faltam = (n, um, varios) => `${n === 1 ? 'Falta' : 'Faltam'} ${n1(n, um, varios)}.`;
 
function caminho(q) {
  const m = /^(nivel|dias|guardaroupa|chefe)(\d+)$/.exec(q.id), r = R.resumo(J.s), a = m && +m[2]; if (!m) return `${q.como}.`;
  if (m[1] === 'nivel') return `Falta chegar ao nível ${a}. Você está no ${r.nivel}.`; if (m[1] === 'dias') return faltam(Math.max(1, a - r.diasAtivos), 'dia em jogo', 'dias em jogo');
  if (m[1] === 'guardaroupa') return faltam(Math.max(1, a - Object.keys(J.s.itens).length), 'peça no armário', 'peças no armário'); return `${q.como}.`;
}
export function abreConquista(id) {
  const q = R.CONQUISTAS.find(x => x.id === id); if (!q) return; const d = J.s.conquistas[id], oculta = q.secreta && !d, peca = q.item && ITEM[q.item]?.nome;
  return folha({ titulo: oculta ? 'Medalha secreta' : q.nome, classe: 'es-uma', corpo: [h('div.es-palco', { 'aria-hidden': 'true' }, base('coisa'), medalha(id, { falta: !d, secreta: oculta, grande: true })), h('p.t3', d ? q.frase : oculta ? 'Ela acontece quando você não está tentando.' : caminho(q)), d ? h('p.es-vale', coisa('xp'), h('b', `+${num(q.xp)} XP`), h('span', `É sua desde ${porExtenso(d)}.`)) : h('p.nota', `Vale ${num(q.xp)} XP${peca && !oculta ? ` e uma peça: ${peca}` : ''}`)],
    acoes: d && botao([ic('compartilhar'), 'Mostrar para alguém'], () => comp('conquista', { conquista: q })) });
}
export function conquistas() {
  const novas = J.s.visto.novas || [], tem = J.s.conquistas; if (novas.length) { muda({ visto: { ...J.s.visto, novas: [] } }); pontos(); }
  const abre1 = q => () => { som('clique'); abreConquista(q.id); }, figura = q => { const d = tem[q.id], nova = novas.includes(q.id), nome = d || !q.secreta ? q.nome : 'Secreta'; return h('li', h('button.es-fig' + (d ? '' : '.falta') + (nova ? '.nova' : ''), { 'aria-label': nova ? `${nome}, nova` : d ? nome : `${nome}, ainda não é sua`, 'data-foco': 'md-' + q.id, onclick: abre1(q) }, h('span.es-vao', medalha(q.id, { falta: !d, secreta: q.secreta }), nova && h('span.es-nova', 'nova')), h('span', nome))); };
  const minhas = R.CONQUISTAS.filter(q => tem[q.id]).sort((a, b) => novas.includes(b.id) - novas.includes(a.id) || (tem[a.id] < tem[b.id] ? 1 : tem[a.id] > tem[b.id] ? -1 : 0)), todas = R.medalhasDe(J.s), falta = todas.filter(q => !tem[q.id]), q = minhas[0];
  return dentro({ titulo: 'Medalhas', classe: 'es-tela', corpo: h('div.es-mesa', h('div.es-vitrine', h('div.es-palco', { 'aria-hidden': 'true' }, base('coisa'), medalha((q || falta[0]).id, { falta: !q, grande: true })), h('div', h('h2.t2', q ? q.nome : 'A primeira está quase.'), h('p', q ? q.frase : 'Ela vem com o seu primeiro cuidado.'))),
    h('div.es-lado', h('div.es-conta', h('p.t3', q ? `${minhas.length} de ${todas.length}` : 'Por descobrir'), q && h('p.nota', novas.length > 1 ? `${num(novas.length)} acabaram de chegar` : 'Toque para lembrar a história')), minhas.length > 0 && h('ul.es-estante', { 'aria-label': 'Suas medalhas' }, minhas.map(figura)), falta.length > 0 && h('ul.es-estante', { 'aria-label': 'Por descobrir' }, falta.map(figura)))) });
}
