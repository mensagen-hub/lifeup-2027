// Folhas do Início: Outra atividade, Qual delas? e o detalhe de um atalho feito. faz(alvo) conclui e mostra; vem de inicio.js.
import { J, R, M, h, grava, hoje, contexto, folha, desfaz, alvoMeta, alvoHoje, alvoCtx, sinais, visto } from './app.js';
import { troca, ic, figura, aviso, calmo } from './base.js';
import { PRONTAS, avulsa, escrita, foraDoPainel, figuraDe } from '../jogo/atalhos.js';
import { naoHoje, estaLeve, temLeve, leveDe } from '../jogo/ciclo.js';
import { carregaTextos } from '../jogo/textos.js';
import { som } from './som.js';

const horaDe = e => new Date(e.h).toLocaleTimeString('pt-BR', { hour: 'numeric', minute: '2-digit' });
/** Uma linha: figura, nome e o botão de marcar. Tocar no nome abre o detalhe. */
const linha = (id, fig, nome, faz, { feita, nota, aberta, abre, mais } = {}) => h('li.item' + (aberta ? '.aberta' : ''), figura(fig), h('button.meio', { 'aria-expanded': String(!!aberta), 'data-foco': 'n' + id, onclick: abre }, h('span.t-3', nome), aberta && nota && h('span.t-nota', nota)), aberta && mais, h('button.marcar', { 'aria-pressed': String(!!feita), 'aria-label': (feita ? 'Ver ' : 'Concluir: ') + nome, 'data-foco': 'm' + id, onclick: faz }, ic('check')));
// a folha termina de descer antes de a próxima coisa começar
const depois = (f, fn) => { f.fecha(); setTimeout(fn, calmo() ? 0 : 260); };
const notaMeta = m => m.meta.freq.tipo === 'semana' && m.semana.alvo > 1 ? `${m.semana.feitas} de ${m.semana.alvo} na semana` : m.opcional ? 'Se der hoje' : '';

/** Mais de uma meta no mesmo atalho */
export function qualDelas(a, faz) {
  const f = folha({ titulo: 'Qual delas?', corpo: h('ul.lista', a.pendentes.map(m => h('li', h('button.item', { onclick: () => depois(f, () => faz(alvoHoje(m.meta))) }, figura(a.figura), h('span.meio', h('span.t-3', m.meta.nome), notaMeta(m) && h('span.t-nota', { style: 'display:block' }, notaMeta(m))), ic('seta'))))) }); return f;
}
/** O que foi feito num atalho hoje, com o desfazer à mão */
export function detalhe(a, faz) {
  const falta = a.pendentes[0], inteira = a.feitos.find(e => e.l && J.s.metas.some(m => m.id === e.m && m.estado === 'ativa')), f = folha({ titulo: a.nome, corpo: h('ul.lista', a.feitos.map(e => h('li.item', h('div.meio', h('p.t-3', e.nome), h('p.t-nota', `Hoje, às ${horaDe(e)}` + (e.l ? ', versão leve' : '') + (e.xp ? `. +${e.xp} XP` : e.z === 'limite' ? '. O dia já rendeu o XP das extras' : ''))), h('button.botao.curto', { 'aria-label': `Desfazer: ${e.nome}`, onclick: () => depois(f, () => desfaz(e.id)) }, 'Desfazer')))), acoes: inteira ? h('button.botao.largo', { onclick: () => depois(f, () => { grava(R.desfazer(J.s, inteira.id).save, true); faz(alvoMeta(J.s.metas.find(m => m.id === inteira.m))); }) }, 'Fiz inteira') : falta && h('button.botao.largo', { onclick: () => depois(f, () => faz(alvoHoje(falta.meta))) }, `Fiz também: ${falta.meta.nome}`) }); return f;
}
const VISTA = 6;   // itens na primeira vista, somando os dois grupos
/** Metas de hoje sem atalho, sugestões (a secreta entra aqui), o que já foi e a que a pessoa escreve */
export async function outraAtividade(faz) {
  await carregaTextos().catch(() => {}); const cx = h('div.outra-folha'), f = folha({ titulo: 'Outra atividade', corpo: cx }), evDe = id => J.s.eventos.find(e => e.id === `${hoje()}:${id}`), fez = alvo => depois(f, () => faz(alvo)); let sug = null, tudo = false, aberta = null, jaFoi = false;
  const guarda = l => { const c = { ...J.s, visto: { ...J.s.visto } }; M.marcarSugestoes(c, contexto(), l); grava(c, true); }, abre = id => () => { som('clique'); aberta = aberta === id ? null : id; pinta(); };
  // ideia do mesmo assunto de uma meta de hoje seria a mesma coisa duas vezes
  const daMeta = () => new Set(R.missoesHoje(J.s, hoje()).filter(m => !m.feita && !['boleto', 'pendencia'].includes(m.meta.tag)).map(m => m.meta.tag).filter(Boolean));
  const outras = () => { som('clique'); const t = daMeta(), vistas = sug.map(x => x.id); let n; for (let i = 0; i < 12; i++) { n = M.trocar(contexto(), J.s, sug[0].id, vistas); if (!n || !t.has(n.tag)) break; vistas.push(n.id); n = null; } if (!n) return aviso('Acabaram as ideias deste horário.'); sug = [...sug.slice(1), n]; guarda(sug); pinta(); };
  const campo = h('input.solto', { placeholder: 'Escreva a sua', maxLength: 60, 'aria-label': 'Escreva o que você fez', enterKeyHint: 'done', autocomplete: 'off' }), escreve = h('form.escreve', { onsubmit: e => { e.preventDefault(); const a = escrita(campo.value); if (!a) return campo.focus(); if (evDe(a.id)) return aviso('Essa já está na conta de hoje.'); fez({ ...a, sinais: sinais() }); } }, campo, h('button.botao', { type: 'submit' }, 'Anotar'));
  function pinta() {
    const ctx = contexto(), dia = hoje(), foco = document.activeElement?.dataset?.foco, fora = naoHoje(J.s, dia), leve = estaLeve(J.s, dia), metas = foraDoPainel(R.missoesHoje(J.s, dia)).filter(m => !m.feita && !fora.includes(m.meta.id)), sp = M.surpresa(ctx, J.s), feitas = J.s.eventos.filter(e => e.d === dia); if (!sug) { const t = daMeta(); sug = R.emFerias(J.s, dia) ? [] : M.sugestoes(ctx, J.s, 6).filter(m => !t.has(m.tag)).slice(0, 2); if (sug.length) guarda(sug); }
    const ideia = (m, mais) => linha(m.id, figuraDe(m), m.nome, () => fez(alvoCtx(m)), { nota: m.frase, aberta: aberta === m.id, abre: abre(m.id), mais });
    const L = metas.map(m => linha(m.meta.id, figuraDe(m.meta), m.meta.nome, () => fez(alvoHoje(m.meta)), { nota: [notaMeta(m), leve ? temLeve(m.meta) ? `Semana leve: ${leveDe(m.meta)}` : 'Um pouquinho já conta' : `Vale ${m.xp} XP`].filter(Boolean).join('. '), aberta: aberta === m.meta.id, abre: abre(m.meta.id) }));
    const S = [...(sp && !evDe(sp.id) && J.s.visto.naoSp !== dia + sp.id ? [ideia({ ...sp, frase: `Só hoje. ${sp.frase}` }, h('button.botao.texto.curto', { onclick: () => { visto({ naoSp: dia + sp.id }); pinta(); } }, 'Hoje não'))] : []), ...sug.filter(m => !evDe(m.id)).map(m => ideia(m)), ...PRONTAS.filter(a => !evDe(a.id) && !daMeta().has(a.tag)).map(a => linha(a.id, a.figura, a.nome, () => fez(avulsa(a)), { nota: `Vale ${avulsa(a).xp} XP`, aberta: aberta === a.id, abre: abre(a.id) }))];
    const nM = tudo ? L.length : VISTA, nS = tudo ? S.length : Math.max(0, VISTA - L.length), bloco = (t, lado, l) => l.length > 0 && h('section', h('div.linha.pontas', h('h3.t-2', t), lado), h('ul.lista', l));
    troca(cx, bloco('Suas metas de hoje', null, L.slice(0, nM)), bloco('Sugestões', sug.length > 0 && h('button.botao.texto.curto', { 'data-foco': 'outras', onclick: outras }, 'Trocar'), S.slice(0, nS)),
      L.length + S.length > VISTA && !tudo && h('button.botao.texto.largo', { onclick: () => { som('clique'); tudo = true; pinta(); } }, 'Mostrar mais'), escreve,
      feitas.length > 0 && h('section', h('button.ja-foi', { 'aria-expanded': String(jaFoi), 'data-foco': 'jafoi', onclick: () => { som('clique'); jaFoi = !jaFoi; pinta(); } }, `Já fiz (${feitas.length})`, ic(jaFoi ? 'cima' : 'baixo')), jaFoi && h('ul.lista', feitas.map(e => h('li.item', figura(figuraDe({ tag: e.tag, cat: e.c })), h('div.meio.t-3', e.nome || J.s.metas.find(m => m.id === e.m)?.nome || 'Atividade'), h('button.botao.curto', { 'aria-label': `Desfazer: ${e.nome}`, onclick: () => depois(f, () => desfaz(e.id)) }, 'Desfazer'))))));
    if (foco) cx.querySelector(`[data-foco="${CSS.escape(foco)}"]`)?.focus({ preventScroll: true });
  }
  pinta(); return f;
}
