
import { J, R, K, E, h, grava, hoje, resumo, petAtual, num, visto, refaz } from './app.js';
import { troca, vibra, le, calmo } from './base.js';
import { nomeDaMeta, nomeDoFeito } from '../jogo/modelos.js';
import * as Y from '../jogo/ciclo.js';
import { cena, bicho } from './palco.js';
import { botao, palavra, folha, dentro, selo } from './pecas.js';
import { extenso, lista, maiuscula, minuscula } from './palavras.js';
import { freqTexto } from './frase.js';
import { achado } from './lembranca.js';
import { horaAgora } from './hora.js';
import { pano, base, palco, clarao, gente } from './pano.js';
import { som } from './som.js';
import { estilo } from './estilo.js';
await Promise.all([estilo('pecas'), estilo('festa'), estilo('estante'), estilo('passo')]);

const n1 = (n, um, varios) => n === 1 ? um : varios, emDias = n => n === 1 ? 'um dia' : n === 2 ? 'dois dias' : `${extenso(n)} dias`, vezes = n => n === 1 ? 'uma vez' : `${extenso(n)} vezes`;
 
const dono = () => { const p = petAtual(); if (p) return p; const id = K.petsDaPessoa(J.s)[0] || 'caramelo'; return { id, ...K.estadoPet(J.s, id) }; };
export const quemAcha = () => dono().nome;
const oPet = () => { const n = quemAcha(); return n === 'Upa' ? 'a Upa' : n; }, ela = () => quemAcha() === 'Upa' ? 'ela' : 'o bicho';
 
const vivo = op => gente({ so: 'bicho', pet: dono(), hora: horaAgora(), ...op });

 
export function deVolta() {
  const r = resumo(), dia = hoje(), t = petAtual(); grava(Y.conversou({ ...J.s, visto: { ...J.s.visto, volta: dia } }, dia), true);
  const lugar = h('div.fs-lugar', { 'aria-hidden': 'true' }), c = cena(lugar, { visual: J.s.visual, pet: t, nome: E.chamaDe(J.s.nome), nomePet: t?.nome, hora: horaAgora() });
  const j = pano({ classe: '.ps-volta', cena: lugar, titulo: `Que bom te ver, ${E.chamaDe(J.s.nome)}.`, texto: `Está tudo aqui: nível ${r.nivel} e ${num(r.diasAtivos)} ${n1(r.diasAtivos, 'dia', 'dias')} em jogo. Que tal uma semana mais leve para voltar?`,
    acoes: [botao('Voltar leve', () => { som('feito'); vibra(12); j.fecha(); grava(Y.semanaLeve(J.s, dia)); }), palavra('Do jeito que estava', () => { som('clique'); j.fecha(); })], aoFechar: () => c.fim?.() }); c.pronto?.then(() => j.aberta && c.faz('volta')); return j;
}

 
const PERGUNTA = {
  menos: s => `“${nomeDaMeta(s.meta)}” ficou em ${s.feitas} de ${s.alvo}. Meta boa é a que cabe na vida. Que tal ${freqTexto(s.freq)}?`, mais: s => `“${nomeDaMeta(s.meta)}” encaixou três semanas seguidas. Quer subir para ${freqTexto(s.freq)}? Se está bom assim, também está ótimo.`,
  pausa: s => `“${nomeDaMeta(s.meta)}” está quietinha faz um tempo. Deixar em pausa? Ela volta quando você quiser.`, hora: s => `“${nomeDaMeta(s.meta)}” não encaixou. Que tal colar em algo que você já faz?`,
  tamanho: s => `“${s.leve}” foi o que coube nestas três semanas. Vira a meta? Depois dá para crescer.`, costume: s => `“${nomeDaMeta(s.meta)}” já dura oito semanas. Você ainda precisa lembrar disso?`, foco: s => `${maiuscula(extenso(s.total))} metas é bastante coisa. Que tal só três por enquanto: ${lista(s.fica.map(m => minuscula(nomeDaMeta(m))))}?`,
}, FEITO = {
  menos: s => `Combinado. ${nomeDaMeta(s.meta)}, ${freqTexto(s.freq)}.`, mais: s => `Combinado. ${nomeDaMeta(s.meta)}, ${freqTexto(s.freq)}.`, pausa: () => 'Em pausa, sem peso. Ela espera em Evolução.', hora: (s, k) => `Combinado. ${nomeDaMeta(s.meta)}, ${freqTexto(s.meta.freq)}, ${minuscula(k.nome)}.`,
  tamanho: () => 'Combinado. Pequena e sua.', costume: () => 'Virou parte de você. Sai da lista e fica guardada em Evolução.', foco: () => 'Três metas. Agora respira. As outras esperam em pausa.',
};
 
export function conversaDaSemana(c) {
  const dia = hoje(), s = c.sugestao; grava(Y.conversou(J.s, dia), true); let antes = null;
  const dele = (...t) => h('div.balao', t), quem = vivo({ gesto: 'oi' }), pet = h('div.quem-fala', { 'aria-hidden': 'true' }, palco({ quem })), papo = h('div.papo', { 'aria-live': 'polite' });
  const semana = () => dele(`Você apareceu em ${emDias(c.dias)}.${c.destaque.n > 1 ? ` “${nomeDoFeito({ t: 'meta', nome: c.destaque.nome })}” veio ${vezes(c.destaque.n)}.` : ' Já conta.'}`, h('div.ps-dias', { role: 'img', 'aria-label': `Dias em jogo: ${lista(c.emJogo.map((x, i) => x && ['segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado', 'domingo'][i]).filter(Boolean))}` }, c.emJogo.map((x, i) => h('span', x ? selo() : h('i'), 'STQQSSD'[i]))));
  const aplica = (x, resposta, k) => { antes = J.s; som('feito'); vibra(12); grava(Y.aceita(J.s, x, dia)); troca(papo, dele(PERGUNTA[s.tipo](s)), h('div.balao.meu', resposta), dele(FEITO[s.tipo](s, k)), pet); papo.classList.add('fim'); quem.faz('festa'); j.troca({ acoes: [botao('Fechado', () => { som('clique'); j.fecha(); }), palavra('Desfazer', volta)] }); j.el.querySelector('.fs-pe .botao').focus({ preventScroll: true }); };
  const volta = () => { som('clique'); grava({ ...J.s, metas: antes.metas, visto: antes.visto }); pergunta(); j.el.querySelector('.fs-pe button').focus({ preventScroll: true }); };
  const respostas = () => !s ? botao('Boa semana', () => { som('clique'); j.fecha(); }) : [s.opcoes ? h('div.respostas', { role: 'group', 'aria-label': 'Hora do dia' }, s.opcoes.map(k => h('button', { onclick: () => aplica({ ...s, momento: k.id }, k.nome, k) }, k.nome))) : botao(s.tipo === 'costume' ? 'Virou costume' : 'Pode ser', e => aplica(s, e.currentTarget.textContent)), palavra(s.tipo === 'costume' ? 'Ainda preciso' : 'Deixa como está', () => { som('clique'); j.fecha(); grava(Y.recusa(J.s, s, dia), true); })];
  const pergunta = () => { troca(papo, semana(), s && dele(PERGUNTA[s.tipo](s)), pet); papo.classList.remove('fim'); j?.troca({ acoes: respostas() }); };
  let j; pergunta(); j = pano({ classe: '.ps-conversa', cena: papo, titulo: 'Sua semana', acoes: respostas(), sair: true, aoFechar: () => quem.fim() }); som('oi'); return j;
}

 
export function lembrete() {
  visto({ agenda: hoje() }); const f = folha({ titulo: 'Quer que o celular lembre?', quem: bicho(dono(), { alt: '' }), corpo: h('p', 'Cada meta vira um aviso na sua agenda, na hora dela. Toca até com o jogo fechado.'), aoFechar: () => refaz(),
    acoes: [botao('Pôr na agenda', async () => { som('feito'); f.fecha(); (await import('./ajustes.js')).agenda(); }), palavra('Não precisa', () => { som('clique'); f.fecha(); })] }); return f;
}

 
export function chegou() {
  const id = petAtual()?.id || 'caramelo'; som('latido'); vibra([10, 40, 10]); const titulo = () => `${maiuscula(oPet())} te seguiu até em casa.`;
  const quem = vivo({ gesto: 'festa' }), j = pano({ classe: '.ps-chegou', cena: [clarao(), palco({ quem })], titulo: titulo(), texto: `Quando você se cuida, ${ela()} sai para passear e nota coisas que ninguém nota.`, aoFechar: () => quem.fim(),
    acoes: [botao('Pode ficar', () => { som('carinho'); vibra(12); j.fecha(); }), palavra('Mudar o nome', async () => { som('clique'); const m = await import('./pets.js'); m.mudaNome(id, () => { j.el.querySelector('.cartaz').textContent = titulo(); }); }), id === 'caramelo' && J.s.inv.includes('gatinho') && palavra('Prefiro um gato', () => { grava(R.equipar(J.s, 'gatinho').save); som('miau'); j.fecha('mudo'); chegou(); }, { 'data-foco': 'gato' }), id === 'gatinho' && palavra('Prefiro um cachorro', () => { grava(R.equipar(J.s, 'caramelo').save); j.fecha('mudo'); chegou(); }, { 'data-foco': 'cao' })] }); return j;
}

 
 
export function mostraAchado() {
  const dia = hoje(), a = Y.achadoNovo(J.s, dia); if (!a) return null; som('medalha'); vibra([12, 30, 12]); le(`${a.nome}. ${a.frase}`); grava(Y.guardaAchado(J.s, dia));
  const quem = vivo({ gesto: 'festa' }), j = pano({ classe: '.ps-achou', cena: [clarao(), palco({ coisa: achado(a.id), quem })], aoFechar: () => quem.fim(), titulo: `${a.nome}.`, texto: a.frase, rotulo: `${maiuscula(oPet())} achou: ${a.nome}`,
    acoes: [botao('Guardar', () => { som('feito'); vibra(8); j.fecha(); }), palavra('Ver todos', () => { som('clique'); j.fecha('mudo'); abreAchados(); })] }); return j;
}
export function abreAchados() {
  const l = Y.achados(J.s), vem = Y.achados({ ...J.s, visto: { ...J.s.visto, achados: Y.TOTAL_ACHADOS } }).slice(l.length); let sel = l.at(-1); const alto = h('div.es-palco', { 'aria-hidden': 'true' }), diz = h('div'), vaos = h('ul.es-estante.ps-vaos', { 'aria-label': 'Achados' });
  const mostra = () => { troca(alto, base('coisa'), sel ? achado(sel.id) : bicho(dono(), { alt: '' })); troca(diz, h('h2.t2', sel ? sel.nome : `${maiuscula(oPet())} já está farejando.`), h('p', sel ? sel.frase : Y.achadoNovo(J.s, hoje()) ? `Mas ${oPet()} achou uma coisa. Está esperando no Início.` : `Cuide de você hoje e amanhã ${oPet()} traz a primeira coisa.`)); for (const b of vaos.querySelectorAll('button')) b.setAttribute('aria-pressed', String(b.dataset.id === sel?.id)); };
  
  const sombra = a => { const i = achado(a.id); i.loading = 'lazy'; return h('li', { 'aria-hidden': 'true' }, h('span.es-vao.vago', i)); };
  vaos.append(...l.map(a => h('li', h('button.es-fig', { 'data-id': a.id, 'aria-label': a.nome, onclick: () => { if (sel === a) return; sel = a; som('clique'); vibra(8); mostra(); le(`${sel.nome}. ${sel.frase}`); j.el.scrollTo({ top: 0, behavior: calmo() ? 'auto' : 'smooth' }); } }, h('span.es-vao', achado(a.id))))), ...(l.length ? vem : vem.slice(0, 5)).map(sombra)); vaos.classList.toggle('uma', !l.length); mostra();
  const j = dentro({ titulo: 'Achados', classe: 'es-tela', corpo: h('div.es-mesa', h('div.es-vitrine', alto, diz), h('div.es-lado', h('div.es-conta', h('p.t3', l.length ? `${l.length} de ${Y.TOTAL_ACHADOS}` : 'Vem por aí'), l.length > 0 && h('p.nota', l.length < Y.TOTAL_ACHADOS ? `${maiuscula(oPet())} traz mais quando você se cuida.` : 'Não sobrou rua sem farejar.')), vaos)) }); return j;
}
