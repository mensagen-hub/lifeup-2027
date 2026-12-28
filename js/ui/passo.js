// O ciclo em folhas: o próximo passo por dentro, a volta de quem sumiu, a conversa da semana e os achados do pet. As regras moram em jogo/ciclo.js.
import { J, R, K, h, ic, grava, hoje, resumo, petAtual, alvoMeta, folha, num, visto, refaz } from './app.js';
import { troca, tela, pergunta, aviso, vibra, le } from './base.js';
import * as Y from '../jogo/ciclo.js';
import { som } from './som.js';
import { estilo } from './estilo.js';
await estilo('passo');

const depois = (f, fn) => { f.fecha('mudo'); setTimeout(fn, 240); }, minha = t => t[0].toLowerCase() + t.slice(1), n1 = (n, um, varios) => n === 1 ? um : varios;
const bt = (t, faz, classe = '') => h('button.botao.largo' + classe, { onclick: faz }, t);
/** Nome de quem traz os achados, mesmo que o pet esteja guardado */
export const quemAcha = () => petAtual()?.nome || K.estadoPet(J.s, K.petsDaPessoa(J.s)[0] || 'caramelo').nome;

/** O próximo passo por dentro. px vem de Y.proximoPasso; faz(alvo) conclui e mostra. */
export function abrePasso(px, faz) {
  const m = px.meta, suave = Y.pequena(J.s, hoje()), inteira = () => depois(f, () => faz(alvoMeta(m))), leve = () => depois(f, () => faz({ ...alvoMeta(m), leve: true }));
  const nota = [px.momento?.nome, px.semana.feitas > 0 && px.semana.alvo > 1 && `${px.semana.feitas} de ${px.semana.alvo} na semana`].filter(Boolean).join('. ');
  const f = folha({ titulo: suave ? px.nomeLeve : m.nome, corpo: h('div.passo-dentro', nota && h('p.t-nota', nota + '.'), suave ? h('p.t-nota', px.nomeLeve === m.nome ? 'Um pouquinho já conta.' : `É a versão leve de ${minha(m.nome)}. Já conta.`) : h('div', h('p.t-3', 'Dia difícil?'), h('p.t-nota', `${px.leve} já conta.`))),
    acoes: [bt('Fiz', suave ? leve : inteira, '.principal'), suave ? bt('Fiz inteira', inteira) : bt('Fiz a versão leve', leve), bt('Hoje não', () => { const antes = J.s.visto; f.fecha('mudo'); som('clique'); grava(Y.hojeNao(J.s, hoje(), m.id)); aviso('Tudo bem. Ela volta outro dia.', { acao: 'Desfazer', faz: () => grava({ ...J.s, visto: { ...J.s.visto, naoHoje: antes.naoHoje } }) }); }, '.texto')] }); return f;
}

/** Quem passou uns dias fora escolhe como voltar. Uma vez só por volta. */
export function deVolta() {
  const r = resumo(), dia = hoje(); grava(Y.conversou({ ...J.s, visto: { ...J.s.visto, volta: dia } }, dia), true);
  const f = folha({ titulo: `Que bom te ver, ${J.s.nome.split(' ')[0]}`, corpo: h('div.passo-dentro', h('p', `Está tudo aqui: nível ${r.nivel} e ${num(r.diasAtivos)} ${n1(r.diasAtivos, 'dia', 'dias')} em jogo.`), h('p.t-nota', 'Quer voltar devagar? Por uma semana, suas metas aparecem na versão leve.')),
    acoes: [bt('Voltar leve', () => { f.fecha(); som('feito'); vibra(12); grava(Y.semanaLeve(J.s, dia)); }, '.principal'), bt('Do jeito que estava', () => { som('clique'); f.fecha(); }, '.texto')] }); return f;
}

/** A semana que passou em vinte segundos, com no máximo um ajuste. c vem de Y.conversa */
export function conversaDaSemana(c) {
  const dia = hoje(), s = c.sugestao, v = s?.freq?.vezes; grava(Y.conversou(J.s, dia), true);
  const texto = s && { menos: `${s.meta.nome} ficou em ${s.feitas} de ${s.alvo}. Combinar ${v} por semana?`, mais: `${s.meta.nome} encaixou três semanas seguidas. Subir para ${v} por semana?`, pausa: s.meta.freq?.tipo === 'unica' ? `${s.meta.nome} está esperando. Deixar em pausa?` : `${s.meta.nome} não andou nas últimas semanas. Deixar em pausa?`, hora: `${s.meta.nome} não encaixou. Tentar em outra hora do dia?`, tamanho: `${s.leve} foi o que coube nestas três semanas. Vira a meta?`, costume: `${s.meta.nome} já dura oito semanas. Você ainda precisa lembrar disso?`, foco: s.fica && `${s.total} metas é bastante coisa. Focar em três por enquanto?` }[s.tipo], nota = s && { menos: 'Meta boa é a que cabe na sua vida.', mais: 'Se está bom assim, também está ótimo.', pausa: 'Ela espera, e volta quando você quiser.', hora: 'Colada em algo que você já faz, fica mais fácil lembrar.', tamanho: 'Depois dá para crescer de novo.', costume: 'Se já é natural, ela sai da lista e fica guardada em Evolução.', foco: s.fica && `Ficam ${s.fica.map(m => minha(m.nome)).join(', ').replace(/, ([^,]*)$/, ' e $1')}. As outras esperam em pausa.` }[s.tipo];
  const aplica = (x, t) => { f.fecha(); som('feito'); vibra(12); grava(Y.aceita(J.s, x, dia)); aviso(t, { tipo: 'bom' }); };
  const f = folha({ titulo: 'Sua semana', corpo: h('div.passo-dentro',
    h('div', h('p.ev-numero', h('b.numerao', num(c.dias)), h('span.t-3', n1(c.dias, 'dia em jogo', 'dias em jogo'))), h('div.sete', { 'aria-hidden': 'true' }, c.emJogo.map((on, i) => h('span', h('i' + (on ? '.fez' : '')), 'STQQSSD'[i])))),
    c.destaque.n > 1 && h('p.t-nota', `O que mais apareceu: ${minha(c.destaque.nome)}, ${c.destaque.n} vezes.`), s && h('div.ajuste', h('p.t-3', texto), h('p.t-nota', nota), s.opcoes && h('div.opcoes', { role: 'group', 'aria-label': 'Hora do dia' }, s.opcoes.map(k => h('button.opcao', { onclick: () => aplica({ ...s, momento: k.id }, `Combinado: ${minha(k.nome)}.`) }, k.nome))))),
  acoes: s ? [!s.opcoes && bt(s.tipo === 'costume' ? 'Virou costume' : 'Pode ser', () => aplica(s, { pausa: 'Em pausa. Sem peso.', foco: 'Três metas. Agora respira.', tamanho: 'Combinado. Pequena e sua.', costume: 'Virou parte de você.' }[s.tipo] || `Combinado: ${v} por semana.`), '.principal'), bt(s.tipo === 'costume' ? 'Ainda preciso' : 'Deixa assim', () => { f.fecha(); som('clique'); grava(Y.recusa(J.s, s, dia), true); }, '.texto')] : bt('Boa semana', () => { som('clique'); f.fecha(); }, '.principal') }); return f;
}

/** Convite único: a agenda do celular toca na hora que a pessoa escolheu, mesmo com o jogo fechado */
export async function lembrete() { const r = await pergunta('Lembrete na agenda?', 'O celular avisa no momento de cada meta, mesmo com o jogo fechado. Nada sai do seu aparelho.', 'Quero', 'Não precisa', 'principal'); visto({ agenda: hoje() }); if (r) (await import('./ajustes.js')).agenda(); refaz(); }
/** A Upa chega depois da primeira vitória. Ela já está na cena, por cima da folha. */
export function chegou() {
  const nome = petAtual()?.nome || 'Upa'; som('latido'); vibra([10, 40, 10]);
  const f = folha({ titulo: `${nome} te seguiu até em casa`, corpo: h('p', 'Quando você se cuida, ela sai para passear e no outro dia traz uma coisinha que achou.'), acoes: bt('Pode ficar', () => { som('carinho'); f.fecha(); }, '.principal') }); return f;
}

/* ---------- achados ---------- */
let arte = null; const pega = () => arte ??= import('../mundo/achados.js').catch(e => { arte = null; throw e; });
const figuraDo = (a, k) => { const d = h('span.achado', { style: `width:${32 * k}px;height:${32 * k}px`, 'aria-hidden': 'true' }); pega().then(m => d.append(tela(m.achado(a.id), k))).catch(() => {}); return d; };
/** O pet trouxe uma coisa */
export function mostraAchado() {
  const dia = hoje(), a = Y.achadoNovo(J.s, dia); if (!a) return null; som('medalha'); vibra([12, 30, 12]); le(`${a.nome}. ${a.frase}`); grava(Y.guardaAchado(J.s, dia));
  const f = folha({ titulo: `${quemAcha()} achou`, corpo: h('div.achado-novo', figuraDo(a, 5), h('p.t-2', a.nome), h('p.t-nota', a.frase)), acoes: [bt('Guardar', () => { som('clique'); f.fecha(); }, '.principal'), bt('Ver todos', () => { som('clique'); depois(f, abreAchados); }, '.texto')] }); return f;
}
export function abreAchados() {
  const l = Y.achados(J.s); let sel = l.at(-1); const alto = h('div.achado-novo'), grade = h('div.achados', { role: 'group', 'aria-label': 'Achados' });
  const mostra = () => { troca(alto, figuraDo(sel, 4), h('p.t-2', sel.nome), h('p.t-nota', sel.frase)); for (const b of grade.children) b.setAttribute('aria-pressed', String(b.dataset.id === sel.id)); };
  if (sel) { grade.append(...l.toReversed().map(a => h('button', { 'data-id': a.id, 'aria-label': a.nome, onclick: () => { sel = a; som('clique'); mostra(); } }, figuraDo(a, 1.5)))); mostra(); }
  return folha({ titulo: 'Achados', corpo: sel ? h('div.passo-dentro', alto, h('p.t-nota.centro', `${l.length} de ${Y.TOTAL_ACHADOS}`), grade) : h('p', `Cuide de você hoje e amanhã ${quemAcha()} traz a primeira coisa.`) });
}
