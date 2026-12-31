
import { J, R, h, ic, grava, hoje, desfaz, alvoMeta, petAtual } from './app.js';
import { aviso, calmo } from './base.js';
import { folha, botao, palavra, chip, tom } from './pecas.js';
import { avulsa } from '../jogo/atalhos.js';
import { leveDe, momentoDe, hojeNao } from '../jogo/ciclo.js';
import { nomeDaMeta, acaoDaMeta, nomeDoFeito } from '../jogo/modelos.js';
import { coisa, bicho } from './palco.js';
import { verDe, alvoDe, suave, notaLeve, vale } from './cuidados.js';
import { passado, minuscula } from './palavras.js';
import { doRitmo } from './frequencia.js';
import { som } from './som.js';
import { estilo } from './estilo.js';
await estilo('outra');

const horaDe = e => new Date(e.h).toLocaleTimeString('pt-BR', { hour: 'numeric', minute: '2-digit' }), feitoHoje = id => J.s.eventos.some(e => e.id === `${hoje()}:${id}`);
 
export const notaMeta = m => m.venc && daVez(m) || notaLeve(m.meta) || daVez(m), daVez = m => m.semana?.feitas > 0 && m.semana.alvo > 1 || m.venc || m.meta.freq.tipo === 'periodo' ? doRitmo(m, hoje()) : momentoDe(m.meta)?.nome || (m.meta.freq.tipo === 'livre' ? 'Quando der' : m.opcional ? 'Se der hoje' : '');

export const depois = (f, fn) => { f.fecha(); setTimeout(fn, calmo() ? 0 : 260); };
const quem = a => a ? coisa(verDe(a).coisa) : petAtual() ? bicho(petAtual().id) : null;

 
const quadro = (a, icone = 'livre') => a ? tom(h('span.coisa', coisa(verDe(a).coisa)), verDe(a).tom) : h('span.coisa', ic(icone)), mais = n => n > 0 && h('span.xp', `+${n} XP`);

 
export function registro(m, a, faz) {
  const pouco = suave(), leve = leveDe(m.meta), inteira = () => depois(f, () => faz(alvoMeta(m.meta))), curta = () => depois(f, () => faz({ ...alvoMeta(m.meta), leve: true })), nota = daVez(m), dito = passado(leve), n = vale(m), acao = acaoDaMeta(m.meta);
  const f = folha({ titulo: nomeDaMeta(m.meta), quem: quem(a), corpo: h('p.nota', pouco ? `Hoje vale a versão leve: ${minuscula(leve)}.` : [acao, n > 0 && `Vale ${n} XP`, nota].filter(Boolean).join('. ') + (acao || n > 0 || nota ? '.' : '')), acoes: [
    botao(pouco ? dito || 'Fiz a leve' : 'Fiz isso', pouco ? curta : inteira), pouco ? botao(passado(m.meta.nome) || 'Fiz inteira', inteira, '.segundo') : botao(`Dia difícil? ${dito || 'Fiz um pouquinho'}`, curta, '.segundo'),
    h('div.saidas', a && !feitoHoje(a.id) && palavra('Foi outra coisa', () => depois(f, () => faz(avulsa(a)))), a?.feitos.length > 0 && palavra('Ver o que já fiz', () => depois(f, () => detalhe(a, faz))), a && trocar(a, () => f), palavra('Hoje não', () => { const antes = J.s.visto; f.fecha(); som('clique'); grava(hojeNao(J.s, hoje(), m.meta.id)); aviso('Tudo bem. Volta outro dia.', { acao: 'Desfazer', faz: () => grava({ ...J.s, visto: { ...J.s.visto, naoHoje: antes.naoHoje } }) }); }))] }); return f;
}
 
export function lugarDoInicio(a, faz) {
  const c = verDe(a), n = R.valorCtx(J.s, hoje(), avulsa(a)).xp, f = folha({ titulo: c.nome, quem: quem(a), corpo: h('p.nota', n ? `Vale ${n} XP.` : 'Essa é por você.'), acoes: [botao('Fiz isso', () => depois(f, () => faz(avulsa(a)))), h('div.saidas', trocar(a, () => f))] }); return f;
}
const trocar = (a, f) => palavra('Trocar este atalho', () => { som('clique'); depois(f(), () => import('./outra.js').then(m => m.trocaLugar(a.id))); }, { 'data-foco': 'troca-lugar' });
 
export function qualDelas(a, faz) {
  const L = a.pendentes.map(m => [nomeDaMeta(m.meta), notaMeta(m), () => alvoDe(m.meta), vale(m)]).concat(feitoHoje(a.id) ? [] : [[...verDe(a).outra, () => avulsa(a), R.valorCtx(J.s, hoje(), avulsa(a)).xp]]);
  const f = folha({ titulo: 'Qual delas foi?', corpo: h('ul.lista', L.map(([n, t, alvo, xp], i) => h('li', h('button.linha', { onclick: () => depois(f, () => faz(alvo())) }, i < a.pendentes.length ? quadro(a) : quadro(null, 'mais'), h('span.meio', h('span.t3', n), t && h('span.mini', t)), mais(xp))))), acoes: palavra('Agora não', () => f.fecha()) }); return f;
}
 
export function detalhe(a, faz) {
  const falta = a.pendentes[0], inteira = a.feitos.find(e => e.l && J.s.metas.some(m => m.id === e.m && m.estado === 'ativa')), um = a.feitos.length === 1, nome = e => e.t === 'meta' ? nomeDoFeito(e) : e.m === a.id ? verDe(a).fez : e.nome;
  const uma = e => h('li.linha', h('div.meio', h('span.t3', nome(e)), h('span.mini', `Hoje às ${horaDe(e)}${e.l ? ', versão leve' : ''}${e.xp > 0 ? `. Valeu ${e.xp} XP` : e.z === 'limite' ? '. O dia já rendeu o XP das extras' : e.z === 'junto' ? '. Contou junto com outro cuidado' : e.z === 'cedo' ? '. O XP dela volta mais para a frente' : ''}.`)), chip('Desfazer', () => depois(f, () => desfaz(e.id)), '.leve', { 'aria-label': `Desfazer: ${nome(e)}` }));
  const f = folha({ titulo: verDe(a).nome, quem: quem(a), corpo: h('ul.lista', a.feitos.map(uma)), acoes: [inteira ? botao('Fiz inteira', () => depois(f, () => { grava(R.desfazer(J.s, inteira.id).save, true); faz(alvoMeta(J.s.metas.find(m => m.id === inteira.m))); })) : falta ? botao(`Fiz também: ${nomeDaMeta(falta.meta)}`, () => depois(f, () => faz(alvoDe(falta.meta)))) : botao(um ? 'Boa' : 'Certo', () => f.fecha()), h('div.saidas', trocar(a, () => f))] }); return f;
}
 
const PREMIO = { completo: () => ['xp', 'Bônus do dia'], conquista: b => ['trofeu', `Medalha: ${b.motivo}`], chefe: b => ['chefe', `Chefe vencido: ${b.motivo.replace(/^Venceu: /, '')}`], feita: b => ['xp', `Meta concluída: ${nomeDaMeta(J.s.metas.find(m => 'feita:' + m.id === b.id)) || b.motivo.replace(/^Meta concluída: /, '')}`], retorno: () => ['xp', 'Pela sua volta'] };
const linhaDoPremio = b => { const [figura, nome] = PREMIO[b.id.split(':')[0]]?.(b) || ['xp', b.motivo || 'Prêmio'], e = J.s.eventos.find(x => x.id === b.e); return h('li.linha', h('span.coisa', coisa(figura)), h('span.meio', h('span.t3', nome), e && h('span.mini', `Às ${horaDe(e)}`)), mais(b.xp)); };
 
export function seuDia(seis) {
  const dia = hoje(), evs = J.s.eventos.filter(e => e.d === dia), total = R.resumo(J.s, dia).xp - R.resumo({ ...J.s, eventos: J.s.eventos.filter(e => e.d !== dia), bonus: J.s.bonus.filter(b => b.d !== dia) }, dia).xp;
  const marca = (a, i) => { const c = verDe(a), m = tom(h('mark', minuscula(c.fez)), c.tom); m.style.setProperty('--i', i); return [m, i < 4 ? ', ' : i === 4 ? ' e ' : '.']; };
  const li = evs.map(e => { const a = seis.find(x => x.feitos.some(f => f.id === e.id)), c = a && verDe(a); return h('li.linha', quadro(a), h('span.meio', h('span.t3', c ? c.nome : nomeDoFeito(e)), h('span.mini', c && e.m !== a.id ? `${nomeDoFeito(e)}, ${horaDe(e)}` : `Às ${horaDe(e)}`)), mais(e.xp)); }); li.push(...J.s.bonus.filter(b => b.d === dia && b.xp > 0).map(linhaDoPremio));
  const f = folha({ titulo: 'Seu dia', classe: 'seu-dia', corpo: [h('p.manchete', 'Hoje você ', seis.flatMap(marca)), h('ul.lista', li), h('p.total', h('span', 'Hoje entrou'), h('b.xp', `${total} XP`))], acoes: botao('Até amanhã', () => f.fecha()) }); return f;
}
