// Coração do jogo: estado vivo, contexto do dia, telas, direitos e o que acontece quando uma missão é concluída.
import * as R from '../jogo/regras.js';
import * as E from '../jogo/estado.js';
import * as M from '../jogo/motor.js';
import * as K from '../jogo/colecao.js';
import { estaLeve } from '../jogo/ciclo.js';
import * as C from '../jogo/clima.js';
import { MODELOS } from '../jogo/modelos.js';
import { ITENS, ITEM } from '../arte/catalogo.js';
import { fundoSimples } from './estilo.js';
import { ligada } from '../nuvem/config.js';
import { som, mudo } from './som.js';
import { comFoco, $, h, troca, ic, aviso, janela, folha, vazio, desvanece, corDoTopo, fechaTopo, temJanela, ligaFx, prefs, calmo, num, limpaFx } from './base.js';

R.usarCatalogo(ITENS);
export { R, E, M, C, K, ITENS, ITEM };
export const J = { s: null, clima: null, tela: 'inicio', relogio: null };
export const agora = () => J.relogio ? new Date(+J.relogio()) : new Date();
export const hoje = () => R.diaDe(agora());
export const contexto = () => M.contexto({ agora: agora(), save: J.s, clima: J.clima ?? C.estimado(agora(), J.s?.config ?? {}) });
export const resumo = () => R.resumo(J.s, hoje());
/** O que as cenas recebem: hora, clima, mês, evento e os contadores de progresso */
export const ctxCena = (mais = {}) => { const c = contexto(); return { hora: c.hora, clima: c.clima, mes: c.mes, evento: c.evento, simples: fundoSimples(), ...(J.s && K.contadores(J.s, c.dia)), ...mais }; };

/* ---------- gravar ---------- */
const ouvintes = new Set(); export const aoMudar = f => { ouvintes.add(f); return () => ouvintes.delete(f); };   // f('clima') quando só o tempo mudou
let avisouCheio = false;
/** Grava e redesenha a tela viva. quieto = só grava. */
export function grava(s, quieto) {
  J.s = s; Object.assign(prefs, { som: s.config.som, vibra: s.config.vibra, calmo: s.config.menosMov }); mudo(!s.config.som); for (const c of ['calmo', 'sem-movimento']) document.documentElement.classList.toggle(c, !!s.config.menosMov);
  const r = E.salvar(s); if (!r.ok && !avisouCheio) { avisouCheio = true; aviso(r.motivo === 'cheio' ? 'O aparelho está sem espaço. Libere um pouco para não perder progresso.' : 'Este navegador não deixa salvar. Abra fora do modo anônimo.', { tipo: 'ruim', ms: 9000 }); }
  nuvem?.mudou?.(); if (!quieto) { for (const f of ouvintes) f(); comFoco(() => viva?.refaz?.()); } return s;
}
export const muda = (o, quieto) => grava({ ...J.s, ...o }, quieto);
export const visto = o => muda({ visto: { ...J.s.visto, ...o } }, true);
export const mudaConfig = o => grava({ ...J.s, config: { ...J.s.config, ...o } });

/* ---------- direitos: roupa de pacote só aparece para quem tem. A resposta vem do servidor, guardada em nuvem/loja.js ---------- */
let direito = () => false; export const usaDireitos = f => { direito = f; }; export const tem = pacote => !!direito(pacote);
export const mostrado = () => K.visivel(J.s, tem);                    // { equip, cenario } que vale agora
export const vestido = () => mostrado().equip;
export const veste = id => { const r = K.veste(J.s, id, tem); if (r.ok) grava(r.save); return r; };
export const petAtual = () => { const id = vestido().pet; if (!id) return null; const e = K.estadoPet(J.s, id); return { id, ...e, estagio: Math.min(e.estagio, +J.s.visto?.estagioPet?.[id] || e.estagio) }; };

/* ---------- casas por nível ---------- */
export const CENAS = [['quarto', 'Meu quarto', 1], ['quarto2', 'Quarto renovado', 5], ['ape', 'Apê com vista', 10], ['cobertura', 'Cobertura', 20], ['estudio', 'Estúdio', 30], ['cidade', 'Cidade do futuro', 50], ['estacao', 'Estação espacial', 75], ['lenda', 'Templo da lenda', 100]].map(([id, nome, nivel]) => ({ id, nome, nivel }));
export const melhorCena = n => CENAS.findLast(c => c.nivel <= n)?.id || 'quarto';
export const cenaAtual = () => mostrado().cenario || melhorCena(resumo().nivel);

/* ---------- telas ----------
   Cada tela é um módulo que chama registra(id, monta). A rota diz como carregar; só o Início vem junto com o jogo.
   Quatro têm aba. A loja continua rota e acende a aba do Personagem. */
const TELAS = {}; export const registra = (id, f) => { TELAS[id] = f; };
export const ROTAS = {
  inicio: { nome: 'Início', icone: 'inicio', carrega: () => import('./inicio.js') },
  missoes: { nome: 'Evolução', icone: 'evolucao', carrega: () => import('./missoes.js') },
  amigos: { nome: 'Ranking', icone: 'ranking', carrega: () => import('./amigos.js') },
  armario: { nome: 'Personagem', icone: 'personagem', carrega: () => import('./eu.js') },
  loja: { nome: 'Loja', dentro: 'armario', carrega: () => import('./loja.js') },
};
const APELIDO = { quarto: 'inicio', metas: 'missoes', evolucao: 'missoes', turma: 'amigos', ranking: 'amigos', eu: 'armario', personagem: 'armario' };
/** import() com aviso se falhar: tarde(() => import('./extras.js')).then(m => m.resumos()) */
export const tarde = f => Promise.resolve().then(f).catch(e => { console.error(e); aviso(navigator.onLine === false ? 'Sem internet para abrir isso agora.' : 'Isso não abriu. Tente de novo.', { tipo: 'ruim' }); return Promise.reject(e); });
const MUDOU = { ajustes: 'ajustes', cidade: 'ajustes', ferias: 'ajustes', abreChefe: 'chefe', abreConquista: 'medalhas', conquistas: 'medalhas' };   // saíram de extras.js
const ARQUIVOS = { extras: () => import('./extras.js'), chefe: () => import('./chefe.js'), medalhas: () => import('./medalhas.js'), ajustes: () => import('./ajustes.js'), passo: () => import('./passo.js'), guarda: () => import('./guarda.js'), comecar: () => import('./comecar.js'), amigos: () => import('./amigos.js'), partilha: () => import('./partilha.js') };
export const abre = (arquivo, nome, ...a) => tarde(ARQUIVOS[arquivo === 'extras' && MUDOU[nome] || arquivo]).then(m => m[nome](...a)).catch(e => console.error(e));

let viva = null, pedindo = 0; export const telaViva = () => viva;
export const refaz = () => { if (viva?.refaz) comFoco(() => viva.refaz()); else if (viva) { const t = $('#telas .tela'), y = t?.scrollTop; monta(J.tela); const n = $('#telas .tela'); if (n) n.scrollTop = y || 0; } };
function monta(id, op) {
  limpaFx(); corDoTopo(); try { viva?.fim?.(); } catch (e) { console.error(e); } viva = null; temaDaTela(); J.tela = id; const el = h('main.tela', { id: 'tela-' + id, tabIndex: -1, 'aria-label': ROTAS[id].nome }); troca($('#telas'), el);
  try { viva = TELAS[id](el, op) || {}; } catch (e) { console.error(e); troca(el, h('div.pagina', vazio(null, 'Deu um tilt aqui', 'Seu progresso está salvo.', h('button.botao', { onclick: () => location.reload() }, 'Reabrir')))); viva = {}; }
  el.scrollTop = 0; marcaAba(); $('#nav').hidden = false; $('#jogo').classList.add('em-jogo');
}
function marcaAba(id = J.tela) { id = ROTAS[id]?.dentro || id; for (const b of $('#nav').children) { if (b.dataset.id === id) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); } }
/** Vai para uma tela. A aba responde na hora; a de agora some e a nova aparece. */
export async function vai(id, op = {}) {
  id = APELIDO[id] || id; const vez = ++pedindo, r = ROTAS[id], primeira = !$('#telas .tela'); marcaAba(id); if (TELAS[id] && (primeira || op.seco)) { monta(id, op); return; } const pronta = TELAS[id] ? null : r.carrega(); pronta?.catch(() => {});
  await desvanece(async () => { if (pronta) try { await pronta; } catch (e) { console.error(e); } if (vez !== pedindo) return; TELAS[id] ? monta(id, op) : falhou(id, op); }); if (vez === pedindo) $('#tela-' + id)?.focus({ preventScroll: true });
}
function falhou(id, op) { try { viva?.fim?.(); } catch {} viva = {}; J.tela = id; troca($('#telas'), h('main.tela', { id: 'tela-' + id }, h('div.pagina', vazio(null, 'Não abriu', 'A internet piscou bem agora.', h('button.botao', { onclick: () => vai(id, op) }, 'Tentar de novo'), id !== 'inicio' && h('button.botao.texto', { onclick: () => vai('inicio') }, 'Voltar ao início'))))); marcaAba(); }

/* ---------- barra de baixo ---------- */
export function montaNav() { troca($('#nav'), Object.entries(ROTAS).filter(([, r]) => r.icone).map(([id, r]) => h('button.aba', { 'data-id': id, onclick: () => { som('clique'); if (J.tela !== id) vai(id); else $('#telas .tela')?.scrollTo({ top: 0, behavior: calmo() ? 'auto' : 'smooth' }); } }, ic(r.icone), h('span', r.nome)))); $('#nav').hidden = false; marcaAba(); pontos(); }
/** Troca tokens só nesta tela: temaDaTela({ fundo: '#fff4e0' }) vira --fundo no #jogo. Sem nada, volta ao padrão. Trocar de tela desfaz sozinho. */
let postos = []; export function temaDaTela(cores) { const s = $('#jogo').style; for (const k of postos) s.removeProperty('--' + k); postos = cores ? Object.keys(cores) : []; for (const k of postos) s.setProperty('--' + k, cores[k]); }
/** Ponto vermelho numa aba */
export function pontoNa(id, on, rotulo) { const b = $(`#nav [data-id=${APELIDO[id] || id}]`); if (!b) return; b.querySelector('.ponto')?.remove(); if (on) b.append(h('i.ponto')); if (rotulo && on) b.setAttribute('aria-label', rotulo); else b.removeAttribute('aria-label'); }
export const pontos = () => pontoNa('missoes', !!J.s?.visto.novas?.length, 'Evolução, medalha nova');

/* ---------- conclusão ---------- */
/** A meta de hoje como ela está valendo: na semana leve, a versão leve, em qualquer tela */
export const alvoHoje = m => ({ ...alvoMeta(m), ...(estaLeve(J.s, hoje()) && { leve: true }) });
export const alvoMeta = m => ({ t: 'meta', id: m.id, tag: m.tag ?? MODELOS.find(x => x.id === m.ref)?.tag, sinais: sinais() });
export const alvoCtx = m => ({ t: 'ctx', id: m.id, nome: m.nome, xp: m.xp, tag: m.tag, cat: m.cat, sinais: sinais() });
export function sinais(extra = {}) { const c = contexto(); return { hora: c.hora, clima: c.clima.fonte === 'estimado' ? {} : c.clima, ...(c.evento && { evento: c.evento }), ...extra }; }
export function conclui(alvo, dia = hoje()) { const r = R.concluir(J.s, dia, agora(), alvo); if (r.save !== J.s) grava(alvo.t === 'ctx' ? { ...r.save, visto: { ...r.save.visto, ctx: { ...(r.save.visto.ctx || {}), [alvo.id]: dia } } } : r.save, true); return r; }
export function desfaz(id) { const r = R.desfazer(J.s, id); if (r.evento) { grava(r.save); som('volta'); aviso('Desfeito. Ninguém viu nada.'); } return r; }
/** Sinais que não são missão (compartilhar, cutucar, achar segredo) e podem dar medalha */
export function sinaliza(extra) { const r = R.avaliaConquistas(J.s, hoje(), sinais(extra)); if (r.novas.length || r.save !== J.s && r.recompensas.length) { grava({ ...r.save, visto: { ...r.save.visto, novas: [...(r.save.visto.novas || []), ...r.novas.map(q => q.id ?? q)].slice(-20) } }); pontos(); if (r.subiu.length) premios(r.recompensas, r.subiu); else { som('medalha'); if (r.novas[0]) medalhaAvulsa(); } } return r; }
// medalha que não veio de missão chega de mansinho: vira a linha da saudação no Início e um ponto em Evolução, onde as medalhas moram
export function medalhaAvulsa() { if (temJanela() || document.querySelector('#cria,#abre')) return setTimeout(medalhaAvulsa, 1500); if (J.tela === 'inicio') refaz(); pontos(); }
/** Festa de nível, casa, item, medalha, chefe e meta, uma de cada vez. A arte dela só carrega aqui. */
export const premios = (...a) => import('./festa.js').then(m => m.premia(...a)).catch(e => { console.error(e); refaz(); });
export const usaPremios = () => {};   // nome antigo
/** Por que uma conclusão ficou sem XP */
export const semXP = a => a === 'relogio' ? 'Sem XP: o relógio do aparelho mudou' : a === 'repetida' ? 'Sem XP: essa já contou hoje' : 'Feita, sem XP: as três do dia já renderam';

/* ---------- clima ---------- */
export async function atualizaClima(forca) { const c = J.s.config; if (c.lat == null) { J.clima = null; return; } try { const n = await C.buscaClima({ lat: c.lat, lon: c.lon, forca }); if (n) { J.clima = n; for (const f of ouvintes) f('clima'); } } catch {} }

/* ---------- nuvem: só existe quando há servidor configurado ---------- */
let nuvem = null; export const temNuvem = ligada; export const sincronia = () => nuvem; export const usaNuvem = n => { nuvem = n; };

export function erroGeral(e) { console.error(e); if (/ResizeObserver|Load failed|Failed to fetch|dynamically imported/.test(String(e?.message || e)) || $('.aviso.tilt')) return; const a = aviso('Deu um tilt aqui. Seu progresso está salvo.', { acao: 'Reabrir', faz: () => location.reload(), tipo: 'ruim', ms: 12000 }); a.classList.add('tilt'); }
export { h, $, ic, num, vazio, janela, folha, fechaTopo, temJanela, ligaFx };
