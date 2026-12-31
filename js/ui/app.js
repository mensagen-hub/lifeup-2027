
import * as R from '../jogo/regras.js';
import * as E from '../jogo/estado.js';
import * as M from '../jogo/motor.js';
import * as K from '../jogo/colecao.js';
import * as C from '../jogo/clima.js';
import { MODELOS, acertaFrequencias } from '../jogo/modelos.js';
import { ITENS, ITEM } from '../arte/catalogo.js';
import { fundoSimples } from './estilo.js';
import { ligada } from '../nuvem/config.js';
import { som, mudo } from './som.js';
import { poeHora, horaDe } from './hora.js';
import { simbolo } from './marca.js';
import { comFoco, $, h, troca, ic, aviso, acertaAviso, desvanece, corDoTopo, fechaTopo, temJanela, ligaFx, prefs, calmo, num, limpaFx } from './base.js';

R.usarCatalogo(ITENS);
export { R, E, M, C, K, ITENS, ITEM };
export const J = { s: null, clima: null, tela: 'inicio', relogio: null };
export const agora = () => J.relogio ? new Date(+J.relogio()) : new Date();
export const hoje = () => R.diaDe(agora());
export const contexto = () => M.contexto({ agora: agora(), save: J.s, clima: J.clima ?? C.estimado(agora(), J.s?.config ?? {}) });
export const resumo = () => R.resumo(J.s, hoje());
 
export const ctxCena = (mais = {}) => { const c = contexto(); return { hora: c.hora, clima: c.clima, mes: c.mes, evento: c.evento, simples: fundoSimples(), ...(J.s && K.contadores(J.s, c.dia)), ...mais }; };

 
const ouvintes = new Set(); export const aoMudar = f => { ouvintes.add(f); return () => ouvintes.delete(f); };   
let avisouCheio = false; const naoCoube = motivo => { if (avisouCheio) return; avisouCheio = true; aviso(motivo === 'cheio' ? 'O aparelho está sem espaço. Libere um pouco para não perder progresso.' : 'Este navegador não deixa salvar. Abra fora do modo anônimo.', { tipo: 'ruim', ms: 9000 }); };
 
export function grava(s, quieto) {
  J.s = s; Object.assign(prefs, { som: s.config.som, vibra: s.config.vibra, calmo: s.config.menosMov }); mudo(!s.config.som); for (const c of ['calmo', 'sem-movimento']) document.documentElement.classList.toggle(c, !!s.config.menosMov);
  const r = E.guardar(s, naoCoube); if (r.save) { s = J.s = r.save; if (quieto) setTimeout(() => refaz()); }    
  nuvem?.mudou?.(); if (!quieto) { for (const f of ouvintes) f(); comFoco(() => viva?.refaz?.()); } return s;
}
export const muda = (o, quieto) => grava({ ...J.s, ...o }, quieto);
export const visto = o => muda({ visto: { ...J.s.visto, ...o } }, true);
export const mudaConfig = o => grava({ ...J.s, config: { ...J.s.config, ...o } });

 
let direito = () => false; export const usaDireitos = f => { direito = f; }; export const tem = pacote => !!direito(pacote);
export const mostrado = () => K.visivel(J.s, tem);                    
export const vestido = () => mostrado().equip;
export const veste = id => { const r = K.veste(J.s, id, tem); if (r.ok) grava(r.save); return r; };
export const petAtual = () => { const id = vestido().pet; if (!id) return null; const e = K.estadoPet(J.s, id); return { id, ...e, estagio: Math.min(e.estagio, +J.s.visto?.estagioPet?.[id] || e.estagio) }; };

 
export const CENAS = [['quarto', 'Meu quarto', 1], ['quarto2', 'Quarto renovado', 5], ['ape', 'Studio com vista', 10], ['cobertura', 'Apê com varanda', 20], ['estudio', 'Loft', 30], ['mata', 'Casa na mata', 40], ['cidade', 'Cobertura com piscina', 50], ['estacao', 'Casa do futuro', 75], ['lenda', 'Ilha flutuante', 100]].map(([id, nome, nivel]) => ({ id, nome, nivel }));
export const melhorCena = n => CENAS.findLast(c => c.nivel <= n)?.id || 'quarto';
export const cenaAtual = () => mostrado().cenario || melhorCena(resumo().nivel);
 
export const ficaNaCasa = s => { s = acertaFrequencias(s); if (!s?.nome || s.visto.mudou27) return s; const m = melhorCena(R.resumo(s, hoje()).nivel), muda = !s.cenario && !m.startsWith('quarto'); return { ...s, cenario: muda ? m : s.cenario, visto: { ...s.visto, mudou27: muda ? 'casa' : 1 } }; };   



 
const TELAS = {}; export const registra = (id, f) => { TELAS[id] = f; };
export const ROTAS = {
  inicio: { nome: 'Início', icone: 'inicio', carrega: () => import('./inicio.js') },
  missoes: { nome: 'Evolução', icone: 'evolucao', carrega: () => import('./missoes.js') },
  amigos: { nome: 'Ranking', icone: 'ranking', carrega: () => import('./amigos.js') },
  armario: { nome: 'Personagem', icone: 'personagem', carrega: () => import('./eu.js') },
  loja: { nome: 'Loja', dentro: 'armario', carrega: () => import('./loja.js') },
};
const APELIDO = { quarto: 'inicio', metas: 'missoes', evolucao: 'missoes', turma: 'amigos', ranking: 'amigos', eu: 'armario', personagem: 'armario' };
 
export const tarde = f => Promise.resolve().then(f).catch(e => { console.error(e); aviso(navigator.onLine === false ? 'Sem internet para abrir isso agora.' : 'Isso não abriu. Tente de novo.', { tipo: 'ruim' }); return Promise.reject(e); });

addEventListener('online', () => [...document.querySelectorAll('.fala, .aviso')].some(e => /^Sem internet/.test(e.textContent.trim())) && aviso('A internet voltou.', { tipo: 'bom', ms: 3000 }));
const MUDOU = { ajustes: 'ajustes', cidade: 'ajustes', ferias: 'ajustes', abreChefe: 'chefe', abreConquista: 'medalhas', conquistas: 'medalhas' };   
const ARQUIVOS = { extras: () => import('./extras.js'), chefe: () => import('./chefe.js'), medalhas: () => import('./medalhas.js'), ajustes: () => import('./ajustes.js'), passo: () => import('./passo.js'), comecar: () => import('./comecar.js'), amigos: () => import('./amigos.js'), partilha: () => import('./partilha.js') };
export const abre = (arquivo, nome, ...a) => tarde(ARQUIVOS[arquivo === 'extras' && MUDOU[nome] || arquivo]).then(m => m[nome](...a)).catch(e => console.error(e));

let viva = null, pedindo = 0, indo = null; export const telaViva = () => viva;
export const refaz = () => { if (viva?.refaz) comFoco(() => viva.refaz()); else if (viva) { const t = $('#telas .tela'), y = t?.scrollTop; monta(J.tela); const n = $('#telas .tela'); if (n) n.scrollTop = y || 0; } };
function monta(id, op) {
  limpaFx(); corDoTopo(); try { viva?.fim?.(); } catch (e) { console.error(e); } viva = null; temaDaTela(); J.tela = id; const el = h('main.tela', { id: 'tela-' + id, tabIndex: -1, 'aria-label': ROTAS[id].nome }); if (id === 'inicio') vesteHora(); troca($('#telas'), el);
  try { viva = TELAS[id](el, op) || {}; } catch (e) { console.error(e); viva = {}; quebrou(id); }
  el.scrollTop = 0; marcaAba(); $('#nav').hidden = !el.isConnected; $('#jogo').classList.add('em-jogo'); acertaAviso();
}
function marcaAba(id = J.tela) { id = ROTAS[id]?.dentro || id; [...$('#nav').querySelectorAll('.aba')].forEach((b, i) => { if (b.dataset.id !== id) return b.removeAttribute('aria-current'); b.setAttribute('aria-current', 'page'); $('#nav').style.setProperty('--n', i); }); }
 
export const vesteHora = () => { if (J.s) poeHora(horaDe(contexto()), true); };
 
export async function vai(id, op = {}) {
  id = APELIDO[id] || id; const vez = ++pedindo, r = ROTAS[id], primeira = !$('#telas .tela'); marcaAba(id); indo = id; if (TELAS[id] && (primeira || op.seco)) { indo = null; monta(id, op); return; }
  
  if (!TELAS[id]) { try { await r.carrega(); } catch (e) { console.error(e); } if (vez !== pedindo) return; }
  try { await desvanece(() => { if (vez === pedindo) TELAS[id] ? monta(id, op) : falhou(id, op); }); } finally { if (vez === pedindo) indo = null; } if (vez === pedindo) $('#tela-' + id)?.focus({ preventScroll: true });
}
function falhou(id, op) {
  try { viva?.fim?.(); } catch {} viva = {}; J.tela = id; marcaAba(); const semRede = navigator.onLine === false, deNovo = () => vai(id, { ...op, deNovo: true });   
  telaDeErro('tela-' + id, 'rede', semRede ? 'Falta internet para abrir isto. Seu progresso está salvo.' : 'A internet piscou. Seu progresso está salvo.', ['Tentar de novo', op?.deNovo && !semRede ? () => location.reload() : deNovo], id !== 'inicio' && ['Voltar ao início', () => vai('inicio')]); if (semRede) addEventListener('online', () => $('#telas .falha') && J.tela === id && deNovo(), { once: true });
}
 
export const quebrou = id => telaDeErro('tela-' + id, 'tilt', 'Seu progresso está salvo.', ['Reabrir', () => location.reload()], id && id !== 'inicio' ? ['Voltar ao início', () => vai('inicio')] : J.s?.nome && ['Guardar uma cópia', () => tarde(() => import('./conta.js')).then(m => m.guardaCopia()).catch(() => {})]);
 
let dorme = null; const vemNuvem = () => dorme ??= import('./palco.js').then(m => Object.assign(m.coisa('ac-nuvem'), { className: 'deitada' })); setTimeout(() => vemNuvem().catch(() => { dorme = null; }), 2500);
export function telaDeErro(id, tipo, texto, [sim, faz], outra) {
  const fig = h('div.fig', { 'aria-hidden': 'true' }), rosto = () => { const s = simbolo(); dorme = null; fig.style.height = 'auto'; s.style.cssText = 'width:min(34vw,136px);height:auto'; troca(fig, s); }, el = h('main.tela.falha', { id, tabIndex: -1, 'aria-labelledby': 'deu-erro' }, h('section.onde', h('i.chao', { 'aria-hidden': 'true' }), fig), h('div.miolo', h('h1.cartaz', { id: 'deu-erro' }, tipo === 'tilt' ? 'Deu um tilt aqui.' : 'Essa não abriu.'), h('p', texto.split('. ').flatMap((t, i, l) => [i > 0 && h('br'), i < l.length - 1 ? t + '. ' : t]))), h('div.pe', h('button.botao', { onclick: faz }, sim), outra && h('button.palavra', { onclick: outra[1] }, outra[0])));
  fig.addEventListener('error', rosto, true); (tipo === 'tilt' ? import('./palco.js').then(m => m.coisa('tv-tilt')) : vemNuvem()).then(e => e.complete && !e.naturalWidth ? rosto() : troca(fig, e)).catch(rosto); troca($('#telas'), el); $('#nav').hidden = true; el.focus({ preventScroll: true }); return el;
}

 
export function montaNav() { troca($('#nav'), Object.entries(ROTAS).filter(([, r]) => r.icone).map(([id, r]) => h('button.aba', { 'data-id': id, onclick: () => { som('clique'); if ((indo ?? J.tela) !== id) vai(id); else $('#telas .tela')?.scrollTo({ top: 0, behavior: calmo() ? 'auto' : 'smooth' }); } }, ic(r.icone), h('span', r.nome))), h('i.sorri', { 'aria-hidden': 'true' })); $('#nav').hidden = false; marcaAba(); pontos(); }
 
let postos = []; export function temaDaTela(cores) { const s = $('#jogo').style; for (const k of postos) s.removeProperty('--' + k); postos = cores ? Object.keys(cores) : []; for (const k of postos) s.setProperty('--' + k, cores[k]); }
 
export function pontoNa(id, on, rotulo) { const b = $(`#nav [data-id=${APELIDO[id] || id}]`); if (!b) return; b.querySelector('.ponto')?.remove(); if (on) b.append(h('i.ponto')); if (rotulo && on) b.setAttribute('aria-label', rotulo); else b.removeAttribute('aria-label'); }
export const pontos = () => pontoNa('missoes', !!J.s?.visto.novas?.length, 'Evolução, medalha nova');

 
 
export const alvoMeta = m => ({ t: 'meta', id: m.id, tag: m.tag ?? MODELOS.find(x => x.id === m.ref)?.tag, sinais: sinais() });
export const alvoCtx = m => ({ t: 'ctx', id: m.id, nome: m.nome, xp: m.xp, tag: m.tag, cat: m.cat, sinais: sinais() });
export function sinais(extra = {}) { const c = contexto(); return { hora: c.hora, clima: c.clima.fonte === 'estimado' ? {} : c.clima, ...(c.evento && { evento: c.evento }), ...extra }; }
export function conclui(alvo, dia = hoje()) { const r = R.concluir(J.s, dia, agora(), alvo); if (r.save !== J.s) grava(alvo.t === 'ctx' ? { ...r.save, visto: { ...r.save.visto, ctx: { ...(r.save.visto.ctx || {}), [alvo.id]: dia } } } : r.save, true); if (r.evento) setTimeout(guardaDeVez, 1200); return r; }
export function desfaz(id) { const r = R.desfazer(J.s, id); if (r.evento) { grava(r.save); som('volta'); aviso('Desfeito. Ninguém viu nada.', { desfez: r.evento }); } return r; }
 
export function sinaliza(extra) { const r = R.avaliaConquistas(J.s, hoje(), sinais(extra)); if (r.novas.length || r.save !== J.s && r.recompensas.length) { grava({ ...r.save, visto: { ...r.save.visto, novas: [...(r.save.visto.novas || []), ...r.novas.map(q => q.id ?? q)].slice(-20) } }); pontos(); if (r.subiu.length) premios(r.recompensas, r.subiu); else { som('medalha'); if (r.novas[0]) medalhaAvulsa(); } } return r; }

export function medalhaAvulsa() { if (temJanela() || document.querySelector('#cria,#abre')) return setTimeout(medalhaAvulsa, 1500); if (J.tela === 'inicio') refaz(); pontos(); }
 
export const premios = (...a) => import('./festa.js').then(m => m.premia(...a)).catch(e => { console.error(e); refaz(); });
 
export const semXP = a => a === 'relogio' ? 'Sem XP: o relógio do aparelho mudou' : a === 'repetida' ? 'Sem XP: essa já contou hoje' : 'Feita. As três extras do dia já renderam XP';

 
const aqui = { le: k => { try { return localStorage.getItem('lifeup2027:' + k) || ''; } catch { return ''; } }, poe: (k, v) => { try { localStorage.setItem('lifeup2027:' + k, v); } catch {} } };
 
async function guardaDeVez() { const n = navigator.storage; try { if (!n?.persist || Math.abs(Date.now() - aqui.le('guardar')) < 7 * 864e5 || await n.persisted()) return; aqui.poe('guardar', Date.now()); await n.persist(); } catch {} }
 
export function levar() {
  const dia = hoje(), v = aqui.le('levar'); if (v && v !== dia || resumo().diasAtivos < 3 || nuvem?.estado?.()?.fase === 'em-dia') return null;
  const naTela = navigator.standalone || matchMedia('(display-mode: standalone)').matches, iphone = /iPhone|iPad/.test(navigator.userAgent), poe = !naTela && (J.instala || iphone); if (!poe && J.s.visto.copia) return null; aqui.poe('levar', dia);
  return { texto: poe ? ['Quer o jogo na tela inicial?', 'Jogo na tela inicial?', 'Guardar o jogo?'] : ['Quer guardar uma cópia do jogo?', 'Guardar uma cópia do jogo?', 'Guardar o jogo?'], acao: 'Quero', faz: () => {
    aqui.poe('levar', 'visto'); if (!poe) return tarde(() => import('./conta.js')).then(m => m.guardaCopia()).catch(() => {}); return abre('ajustes', 'instalar');
  } };
}

 
export async function atualizaClima(forca) { const c = J.s.config; if (c.lat == null) { J.clima = null; return; } try { const n = await C.buscaClima({ lat: c.lat, lon: c.lon, forca }); if (n) { J.clima = n; if (J.tela === 'inicio') vesteHora(); for (const f of ouvintes) f('clima'); } } catch {} }

 
let nuvem = null; export const temNuvem = ligada; export const sincronia = () => nuvem; export const usaNuvem = n => { nuvem = n; };

export function erroGeral(e) { console.error(e); if (/ResizeObserver|Load failed|Failed to fetch|dynamically imported/.test(String(e?.message || e)) || $('.aviso.tilt')) return; const a = aviso('Deu um tilt aqui. Seu progresso está salvo.', { acao: 'Reabrir', faz: () => location.reload(), tipo: 'ruim', ms: 12000 }); a.classList.add('tilt'); }
export { h, $, ic, num, fechaTopo, temJanela, ligaFx };
