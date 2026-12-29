
import { J, E, R, h, $, grava, vai, sinaliza, refaz, sincronia, usaNuvem, temNuvem, hoje, tem, petAtual, contexto, ficaNaCasa } from './app.js';
import { troca, ic, aviso, calmo, espera, vibra } from './base.js';
import { folha, dentro, botao, palavra, chip, num } from './pecas.js';
import { cena, corpo, bicho, coisa } from './palco.js';
import { horaAgora } from './hora.js';
import { VENDA } from '../jogo/venda.js';
import { PACOTES } from '../arte/catalogo.js';
import { chave, linha } from './ajustes.js';
import { som } from './som.js';
import * as N from '../nuvem/conta.js';
import { criaSincronia } from '../nuvem/sincronia.js';
import { comparar, juntar, cartao } from '../nuvem/juncao.js';
import { guarda } from '../nuvem/rede.js';
import { navegador, linkDeFora, passoAPasso, levaProgresso, recebeProgresso } from '../nuvem/navegador.js';
import { lerCodigo, usaConviteGuardado, mudarPerfil } from '../nuvem/social.js';
import { palco } from './pano.js';

const CHEGOU = 'lifeup2027:chegou', ANTES = 'lifeup2027:antes';
const DIZ = { 'sem-internet': 'Sem internet agora. O jogo segue; tente de novo depois.', limite: 'Muitas tentativas. Espere um minuto e tente de novo.', codigo: 'Esse código não vale mais. Peça outro.', cancelou: 'Entrada cancelada. Seu jogo continua aqui.', 'outro-navegador': 'A entrada começou em outro navegador. Comece de novo por aqui.', email: 'Confira o e-mail. Falta algum pedaço.', servidor: 'A nuvem tropeçou. Tente de novo em instantes.' };
const diz = m => DIZ[m] || DIZ.servidor, semNome = () => E.novo(); let vazia = null;
const quando = t => { if (!t) return ''; const m = Math.round((Date.now() - new Date(t)) / 6e4); return m < 1 ? 'agora' : m < 60 ? `há ${m} min` : m < 1440 ? `há ${Math.round(m / 60)} h` : m < 2880 ? 'ontem' : 'em ' + new Date(t).toLocaleDateString('pt-BR', { day: 'numeric', month: 'short' }).replace('.', ''); };
export const baixa = (nome, texto, tipo = 'application/json') => { const u = URL.createObjectURL(new Blob([texto], { type: tipo })), a = h('a', { href: u, download: nome }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 5000); };
 
const ocupa = (f, dizendo) => async e => {
  const b = e.currentTarget, t = dizendo && [...b.childNodes].find(x => x.nodeType === 3), era = t?.data; if (b.getAttribute('aria-busy') === 'true') return; b.setAttribute('aria-busy', 'true'); if (t) t.data = dizendo;
  try { return await f(e); } catch (x) { console.warn(x); aviso(diz(x?.tipo), { tipo: 'ruim' }); } finally { b.removeAttribute('aria-busy'); if (t) t.data = era; }
};
 
const confirma = (titulo, texto, sim, nao) => new Promise(ok => { let r = false; const f = folha({ titulo, corpo: h('p', texto), acoes: [botao(sim, () => { r = true; f.fecha(); }), palavra(nao, () => f.fecha())], aoFechar: () => ok(r) }); });
const pet = () => bicho(J.s?.nome && petAtual() || 'caramelo');



export async function antesDeTudo(href = location.href) {
  const fila = [], hash = new URLSearchParams(new URL(href).hash.slice(1)); if (temNuvem()) lerCodigo(new URL(href).hash);
  const veio = await recebeProgresso(href), volta = temNuvem() ? await N.retorno(href) : null; history.replaceState(history.state, '', N.semVolta(href).replace(/#(i|depois)=.*$/, ''));
  
  if (veio?.ok) guarda.poe(CHEGOU, veio.save); const save = veio?.ok ? veio.save : guarda.le(CHEGOU) && E.saneia(guarda.le(CHEGOU));
  if (save) { if (!J.s?.nome) { grava(save, true); guarda.tira(CHEGOU); fila.push(() => aviso('Seu jogo veio junto.', { tipo: 'bom' })); } else fila.push(async () => { await decide(save, 'No outro navegador'); guarda.tira(CHEGOU); }); }
  else if (veio) fila.push(() => aviso(veio.motivo === 'vencido' ? 'O link de mudança venceu. Volte lá e peça outro.' : veio.motivo === 'sem-internet' ? 'Sem internet para buscar seu jogo. Abra o link de novo.' : 'Esse link chegou pela metade. Peça outro.', { tipo: 'ruim', ms: 8000 }));
  if (volta) {
    if (volta.ok) { const n = ligaNuvem(); await Promise.race([n.agora(), espera(6000)]); fila.push(() => { if (sincronia()?.estado().fase !== 'perguntar') aviso(J.s?.nome ? 'Conta ligada. Seu jogo está guardado.' : 'Conta pronta. Falta o personagem.', { tipo: 'bom', icone: 'nuvem' }); if (J.s?.nome && volta.voltar?.tela && volta.voltar.tela !== J.tela) vai(volta.voltar.tela); }); }
    else fila.push(() => aviso(diz(volta.motivo), { tipo: volta.motivo === 'cancelou' ? '' : 'ruim', ms: 7000, acao: 'Entrar', faz: () => entrar() }));
  } else if (veio?.ok !== false && (veio?.depois || hash.get('depois')) === 'google' && temNuvem() && !N.conta()) fila.push(() => entrar());
  return { depois: async () => { for (const f of fila) await f(); } };
}

 
let sinc = null, aberta = null, painel = null;
export function ligaNuvem() {
  if (sinc || !temNuvem()) return sinc;
  
  sinc = criaSincronia({ ler: () => J.s?.nome ? J.s : vazia ??= semNome(), gravar: s => { if (!s.nome) return; const chegou = !J.s?.nome; grava(s, true); refaz(); if (chegou && $('#abre') && !$('.folha-sobe')) import('./comecar.js').then(m => m.fechaAbertura()); },
    aoMudar: est => { painel?.(est); if (est.fase === 'perguntar') conflito(est.comparacao); }, juntou: () => { if (!J.s?.nome || $('#abre')) return; aviso('Juntei o progresso dos seus aparelhos.', { icone: 'nuvem' }); setTimeout(() => sinaliza({}), 1200); } });
  usaNuvem(sinc);
  N.aoMudarConta(m => { if (m === 'entrou') usaConviteGuardado().then(r => r?.ok && aviso('Convite aceito.', { tipo: 'bom', icone: 'amigos' })).catch(() => {}); if (m === 'expirou') aviso('Sua conta pediu para entrar de novo.', { acao: 'Entrar', faz: () => entrar(), ms: 8000 }); });
  sinc.comeca(); return sinc;
}

 
export async function vaiAoGoogle(voltar) { if (navegador().interno) return abreFora(); await N.entraComGoogle({ voltar: voltar ?? { tela: J.s?.nome ? J.tela : 'inicio' } }); await espera(4000); }
const FALTAM = ['', 'Falta um número', 'Faltam dois números', 'Faltam três números', 'Faltam quatro números', 'Faltam cinco números', 'São seis números'];
export function entrar({ copia, aoEntrar } = {}) {
  if (!temNuvem()) return; ligaNuvem(); const n = navegador(), eu = J.s?.nome && E.chamaDe(J.s.nome), abertas = [], voltar = () => ({ voltar: { tela: J.tela } }); let email = '', relogio = null;
  const fechaTudo = m => { for (const x of abertas.splice(0).reverse()) x.fecha(m); };
  const pronto = async () => { fechaTudo('entrou'); som('feito'); vibra(16); const est = await Promise.race([sinc.agora(), espera(7000)]); if (est?.fase === 'perguntar') return; if (aoEntrar) aoEntrar(); else aviso('Conta ligada. Seu jogo está guardado.', { tipo: 'bom', icone: 'nuvem' }); };
  const passo = (rotulo, corpo, classe = '', aoFechar) => { const j = dentro({ titulo: classe ? 'Conta' : '', rotulo, classe: 'ct-cheia' + (classe && '.' + classe), corpo, aoFechar: m => { const i = abertas.indexOf(j); if (i >= 0) abertas.splice(i, 1); aoFechar?.(m); } }); if (!classe) j.el.querySelector('.topo > h1').remove(); abertas.push(j); return j; };
  
  const sentado = () => { const caixa = h('div.fs-vivo.bicho'), c = cena(caixa, { quarto: false, camera: 'pet', visual: J.s?.visual || {}, pet: J.s?.nome && petAtual() || { id: 'caramelo' }, hora: horaAgora() }); return { el: h('div.ct-lugar.de-pe', { 'aria-hidden': 'true' }, palco({ quem: { el: caixa, so: 'bicho' } })), fim: () => c.fim() }; };
   
  function porta() {
    const p = eu && petAtual(), vivo = eu ? null : sentado(), lugar = eu ? h('div.ct-lugar') : vivo.el, google = n.google ? botao([h('span.ct-g', ic('google')), 'Continuar com Google'], ocupa(() => { som('clique'); return vaiAoGoogle(); }, 'Abrindo o Google')) : botao('Abrir no navegador', () => { som('clique'); fechaTudo(); abreFora(); });
    const j = passo('Conta', [lugar, h('div', h('h2.t1', eu ? `Trocou de celular? ${eu} vai junto.` : 'Cadê seu jogo?'), h('p.ct-diz', eu ? 'Seu jogo passa a abrir em qualquer aparelho; nível, metas e roupas ficam iguais.' : 'Entre na conta e ele volta inteiro.'), !n.google && h('p.nota', 'O Google não abre dentro deste aplicativo.')),
      h('div.ct-pe', google, botao([ic('email'), 'Receber um código por e-mail'], () => { som('clique'); carta(); }, '.segundo'), copia ? palavra('Tenho uma cópia em arquivo', () => { som('clique'); fechaTudo(); copia(); }) : eu && palavra('Guardar uma cópia em arquivo', () => { som('clique'); guardaCopia(); }))], 'ct-porta', () => (casa || vivo).fim());
    const casa = eu && cena(lugar, { visual: J.s.visual, pet: p, nome: eu, nomePet: p?.nome, hora: horaAgora(), clima: contexto().clima }); if (casa) casa.pronto.then(() => casa.faz('aceno')); return j;
  }
   
  function carta() {
    const i = h('input', { id: 'email-conta', type: 'email', autocomplete: 'email', inputMode: 'email', autocapitalize: 'none', spellcheck: false, placeholder: 'voce@exemplo.com', value: email, enterKeyHint: 'send', 'aria-describedby': 'ct-recado', onkeydown: e => e.key === 'Enter' && b.click(), oninput: () => { if (campo.classList.contains('erro')) recado(''); } }), r = h('span.recado', { id: 'ct-recado', role: 'alert' }), campo = h('label.campo', 'Seu e-mail', i, r), recado = t => { r.textContent = t; campo.classList.toggle('erro', !!t); i.setAttribute('aria-invalid', String(!!t)); };
    const b = botao('Mandar código', ocupa(async () => { email = i.value.trim(); const x = await N.pedeCodigo(email, voltar()); if (!x.ok) { recado(diz(x.motivo)); som('nao'); if (x.motivo === 'email') i.focus(); return; } som('clique'); codigo(); }, 'Mandando'));
    const v = sentado(); passo('Seu e-mail', [v.el, h('h2.t1', 'Para onde vai o código?'), h('p.ct-diz', 'Sem senha. São seis números por ', h('span.ct-junto', 'e-mail.')), campo, h('div.ct-pe', b)], '', v.fim); setTimeout(() => i.focus({ preventScroll: true }), calmo() ? 0 : 280);
  }
   
  function codigo() {
    let falta = 60, indo = false; const casas = Array.from({ length: 6 }, () => h('span')), er = h('p.ct-erro', { role: 'alert' }), i = h('input', { id: 'codigo-conta', 'aria-label': 'Código de seis números', autocomplete: 'one-time-code', inputMode: 'numeric', maxLength: 6, oninput: () => { i.value = i.value.replace(/\D/g, ''); er.textContent = ''; cx.classList.remove('treme'); mostra(); if (i.value.length === 6) manda(); } }), cx = h('div.codigo', { onclick: () => i.focus() }, h('div.casas', { 'aria-hidden': 'true' }, casas), i), b = botao('', () => i.focus(), '.falta', { 'aria-disabled': 'true' });
    const mostra = () => { const v = i.value; casas.forEach((c, k) => { c.textContent = v[k] || ''; c.className = k < v.length ? 'tem' : k === v.length ? 'ct-agora' : ''; }); b.classList.toggle('falta', !indo); b.toggleAttribute('aria-busy', false); if (indo) b.setAttribute('aria-busy', 'true'); b.textContent = indo ? 'Conferindo' : FALTAM[6 - v.length] || 'Conferindo'; };
    const manda = async () => { if (indo) return; indo = true; mostra(); const r = await N.entraComCodigo(email, i.value).catch(() => ({ ok: false, motivo: 'servidor' })); indo = false; if (r.ok) return pronto(); er.textContent = r.motivo === 'codigo' ? 'Não bateu. Confira os números.' : diz(r.motivo); som('nao'); vibra(30); cx.classList.add('treme'); i.value = ''; mostra(); i.focus(); };
    const de = h('button.palavra', { onclick: ocupa(async () => { if (falta > 0) return; const r = await N.pedeCodigo(email, voltar()); if (!r.ok) { er.textContent = diz(r.motivo); return; } falta = 60; ve(); aviso('Código novo a caminho.'); }) }), ve = () => { de.setAttribute('aria-disabled', String(falta > 0)); troca(de, falta > 0 ? `Mandar outro em ${falta > 59 ? '1:00' : '0:' + String(falta).padStart(2, '0')}` : 'Mandar outro'); }; clearInterval(relogio); relogio = setInterval(() => { if (falta > 0) { falta--; ve(); } }, 1000); ve(); mostra();
    const v = sentado(), j = passo('Digite os seis números', [v.el, h('h2.t1', 'Digite os seis números'), h('p.ct-diz', 'Foram para ', h('b.email', email), '. Se sumiu, olhe o spam.'), cx, er, h('div.ct-saidas', de, palavra('Trocar o e-mail', () => { som('clique'); j.fecha(); })), h('div.ct-pe', b)], '', () => { clearInterval(relogio); v.fim(); }); setTimeout(() => i.focus({ preventScroll: true }), calmo() ? 0 : 280);
  }
  return porta();
}

 
export async function abreFora() {
  const n = navegador(), f = folha({ titulo: 'Vamos para fora', quem: J.s?.nome && petAtual() && pet(), corpo: h('p', { role: 'status' }, 'Arrumando a mala.') }), l = await levaProgresso(J.s, { depois: temNuvem() ? 'google' : null });
  
  try { history.replaceState(history.state, '', l.url); } catch {}
  const copiar = async () => { try { await navigator.clipboard.writeText(l.url); aviso('Link copiado. Cole no navegador.', { tipo: 'bom' }); } catch { cp.hidden = false; cp.querySelector('input').select(); } }, cp = h('label.campo', { hidden: true }, 'Link do jogo', h('input', { readOnly: true, value: l.url, 'aria-label': 'Link do jogo' }));
  f.troca({ corpo: h('div.ct-fora', h('p', 'Este aplicativo pode apagar seu jogo sem avisar. No navegador ele fica.'), h('div', h('h3.t3', 'Não abriu?'), h('ol.passos', passoAPasso(n).slice(0, 2).map(t => h('li', t)))), cp, h('p.nota', l.como === 'servidor' ? 'O link vale dez minutos e abre uma vez só.' : l.como === 'link' ? 'Suas metas vão dentro do link. Não mande para ninguém.' : J.s?.nome ? 'O jogo ficou grande para o link. Antes de ir, guarde uma cópia nos Ajustes.' : 'Você começa do outro lado.')), acoes: [botao('Abrir no navegador', () => { som('clique'); location.href = linkDeFora(l.url, n.sistema); }), botao([ic('copiar'), 'Copiar link'], copiar, '.segundo')] }); return f;
}

 

function doisLados({ titulo, texto, eu, outro, nomes, pode = true, semFechar, rotulo, dica }) {
  return new Promise(ok => {
    let r = null; const vai1 = v => { r = v; som('clique'); f.fecha(); }, max = c => outro && eu && c.missoes >= Math.max(eu.missoes, outro.missoes);
    const lado = (c, nome, v) => h('div.lado-de.cartao', h('p.nota', nome), c ? corpo(c.visual, c.equip, { pose: max(c) ? 'joia' : 'frente' }) : h('span.ct-vago', { 'aria-hidden': 'true' }, ic('personagem')), h('p.t3', c ? c.nome || 'Sem nome' : 'Conta nova'), h('p.nota', c ? ['Nível ', num(String(c.nivel)), `, ${c.diasAtivos === 1 ? 'um dia' : `${c.diasAtivos} dias`}`] : 'Nada guardado'), botao(c ? 'Só este' : 'Do zero', () => vai1(v), '.segundo.menor', c ? { 'aria-label': `Só este: ${c.nome || 'sem nome'}, ${nome.toLowerCase()}` } : {}));
    const f = folha({ titulo, corpo: [h('p', texto), h('div.lados', lado(eu, nomes[0], 'aparelho'), lado(outro, nomes[1], 'outro')), pode && h('p.nota.ct-meio', dica || 'Junto, nada se perde.')], acoes: pode ? botao(rotulo || 'Juntar os dois', () => vai1('juntar')) : null, semFechar, aoFechar: () => { aberta = null; ok(r); } });
    if (semFechar) { const fecha = f.fecha; f.fecha = m => { if (r) fecha.call(f, m); else som('nao'); }; }   
  });
}
async function conflito(c) {
  if (aberta || !c) return; aberta = true; const outra = c.situacao === 'outra-conta'; while ($('#cria') || $('#plano') || $('.momento')) await espera(500);
  const r = await doisLados({ titulo: outra ? 'De quem é?' : 'Dois de você?', texto: outra ? 'Este aparelho tem um jogo de outra conta.' : 'Você jogou em dois lugares.', eu: c.aparelho, outro: c.conta, nomes: ['Aqui', 'Na conta'], semFechar: true, pode: true, rotulo: outra && !c.conta ? 'É meu' : undefined, dica: outra && !c.conta ? 'Vai tudo para a conta em que você entrou.' : undefined });
  const est = await sinc.escolhe(r === 'outro' ? 'conta' : r); if (!J.s?.nome || r === 'outro' && !c.conta) { await E.apagar({ conta: true }); return location.reload(); }
  refaz(); som('nivel'); vibra(20); aviso(est.fase === 'sem-internet' ? 'Feito aqui. Sobe quando a internet voltar.' : r === 'juntar' ? 'Pronto: agora é um só.' : 'Pronto. O outro ficou nas versões guardadas.', { tipo: 'bom', icone: 'nuvem' }); setTimeout(() => sinaliza({}), 1200);
}
 
const conta1 = s => { const r = R.resumo(s, hoje()); return `nível ${r.nivel}, ${r.diasAtivos === 1 ? 'um dia' : `${r.diasAtivos} dias`}`; };
 
const depoisDaPorta = f => document.querySelector('#abre, #cria, #plano, #carrega') || !document.querySelector('#telas .tela') ? setTimeout(() => depoisDaPorta(f), 300) : f();
 
export async function decide(save, deOnde) {
  const antes = J.s, volta = () => { grava(antes); aviso('Voltou como era.'); }; save = ficaNaCasa(save);   
  if (!J.s?.nome || !J.s.eventos.length && !J.s.metas.length) { grava(save.nome ? save : { ...save, nome: J.s?.nome || 'Jogador' }, true); depoisDaPorta(() => aviso(`Tudo de volta: ${conta1(J.s)}.`, { tipo: 'bom', ms: 9000 })); return true; }
  const c = comparar(J.s, save); if (['igual', 'aparelho-tem-tudo', 'so-aparelho'].includes(c.situacao)) { aviso('Tudo isso já está aqui.', { tipo: 'bom' }); return true; }
  const r = await doisLados({ titulo: 'Dois de você?', texto: 'Qual segue daqui?', eu: c.aparelho || cartao(J.s), outro: c.conta || cartao(save), nomes: ['Aqui', deOnde] }); if (!r || r === 'aparelho') return !!r;
  guarda.poe(ANTES, antes); grava(r === 'juntar' ? c.junto?.save ?? juntar(J.s, save) : { ...save, nome: save.nome || antes.nome }); som('nivel'); aviso(`${r === 'juntar' ? 'Juntei os dois' : 'Trocado'}: ${conta1(J.s)}.`, { tipo: 'bom', acao: 'Desfazer', faz: volta, ms: 9000 }); setTimeout(() => sinaliza({}), 1200); return true;
}
export async function recebeCopia(texto, ok) { const r = E.importar(texto); if (!r.ok) return aviso(`Esse arquivo não abriu: ${r.motivo}.`, { tipo: 'ruim' }); if (await decide(r.save, 'No arquivo')) ok?.(); }
 
export function trazCopia(ok) { const i = h('input', { type: 'file', accept: '.json,application/json', hidden: true, onchange: async () => { const f = i.files[0]; i.remove(); if (f) recebeCopia(await f.text(), ok); }, oncancel: () => i.remove() }); document.body.append(i); i.click(); }
export function guardaCopia() { baixa(`lifeup-2027-${hoje()}.json`, E.exportar(J.s)); grava({ ...J.s, visto: { ...J.s.visto, copia: hoje() } }, true); aviso('Cópia guardada nos seus arquivos.', { tipo: 'bom' }); }

 
 
export function estadoNuvem(est = sincronia()?.estado()) { const f = !N.conta() ? 'fora' : est?.fase; return { fora: { icone: 'nuvem', texto: 'Só neste aparelho' }, 'em-dia': { icone: 'nuvem', texto: 'Guardado ' + (quando(est?.em) || 'agora') }, pendente: { icone: 'nuvem', texto: 'Guardando daqui a pouco' }, enviando: { icone: 'nuvem', texto: 'Guardando' }, 'sem-internet': { icone: 'nuvem', texto: 'Sem internet. Guardo depois.' }, perguntar: { icone: 'nuvem', texto: 'Falta escolher o progresso' }, erro: { icone: 'nuvem', texto: 'Não guardou. Tento de novo.' } }[f] || { icone: 'nuvem', texto: 'Ligando' }; }
const doEstado = e => { const x = estadoNuvem(e), sem = e?.fase === 'sem-internet'; return [ic(sem ? 'semnet' : x.icone, 'p'), h('span', x.texto)]; };
export function abreConta() {
  if (!temNuvem()) return; const c = N.conta(); if (!c) return entrar(); ligaNuvem(); let dados = null;
  const est = h('p.nota.estado-nuvem.meio', { role: 'status' }), poeEst = e => { const x = estadoNuvem(e); if (est.textContent !== x.texto || !est.firstChild) troca(est, doEstado(e)); }; poeEst();
  
  const chaves = [], liga1 = (k, t, nota, icone) => { const b = chave(t, { nota, k, icone, ve: () => dados?.[k], vira: async () => { if (!dados) return; const v = !dados[k]; dados[k] = v; som('clique'); try { await mudarPerfil({ [k]: v }); } catch (e) { dados[k] = !v; som('nao'); aviso(diz(e.tipo), { tipo: 'ruim' }); } } }); b.setAttribute('aria-disabled', 'true'); chaves.push(b); return b; }, painelDoDono = h('div', { hidden: true }), seuCodigo = h('div', { hidden: true }), recado = h('p.nota', { hidden: true, role: 'status' }, 'Sem resposta da conta agora. O resto funciona.');
  const exclui = linha('Excluir a conta', () => excluir(j), { k: 'excluir', icone: 'lixeira', vai: false }); exclui.classList.add('aj-apaga');
  const j = dentro({ titulo: 'Conta', classe: 'aj-tela', aoFechar: () => { painel = null; clearInterval(rel); }, corpo: h('div.conta', h('section.aj-guarda.topo-conta', h('div.aj-eu', corpo(J.s.visual, null, { corte: 'busto' }), h('div', h('h2.t2', J.s.nome), h('p.nota.email', c.email.split('@').flatMap((x, i) => i ? [h('wbr'), '@' + x] : x)))),
    h('div.lista', h('div.linha', est, chip('Guardar agora', ocupa(async () => { const e = await sinc.agora(); if (e?.fase === 'em-dia') { som('feito'); aviso('Tudo guardado.', { tipo: 'bom', icone: 'nuvem' }); } else aviso(estadoNuvem(e).texto); }, 'Guardando'), '.agir')))),
    h('div.lista', liga1('publico', 'Perfil aberto', 'Quem tem seu link vê nome, nível e visual. Metas, nunca.', 'olho'), liga1('aceita_presentes', 'Receber presentes', 'Café, pastel e abraço dos amigos.', 'presente'), seuCodigo, recado),
    h('div.lista', linha('Versões guardadas', historico, { icone: 'relogio' }), linha('Baixar meus dados', ocupa(async () => { baixa(`lifeup-2027-conta-${hoje()}.json`, JSON.stringify(await N.exportarDados(), null, 1)); aviso('Seus dados estão nos seus arquivos.', { tipo: 'bom' }); }), { icone: 'baixar', vai: false }), painelDoDono),
    h('div.lista', linha('Sair da conta', () => sairDaqui(j), { icone: 'sair', vai: false }), exclui)) });
  painel = poeEst; const rel = setInterval(() => poeEst(), 30000);
  N.minhaConta().then(d => { if (!d) throw 0; dados = d; for (const b of chaves) { b.removeAttribute('aria-disabled'); b.pinta(); } if (VENDA && d.codigo) seuCodigo.replaceWith(linha('Seu código', () => import('./partilha.js').then(m => m.copiaLink(d.codigo)), { valor: d.codigo, nota: 'Para ganhar presente da loja', icone: 'copiar', vai: false })); if (d.admin) painelDoDono.replaceWith(linha('Painel do dono', () => { location.href = 'painel/'; }, { icone: 'recibo' })); }).catch(() => { for (const b of chaves) b.hidden = true; recado.hidden = false; }); return j;
}
const parado = (figura, titulo, texto) => h('div.vazio.ct-vazio', coisa(figura), h('h2.t2', titulo), h('p.nota', texto));
async function historico() {
  const j = dentro({ titulo: 'Versões guardadas', classe: 'aj-tela', corpo: h('p.nota', { role: 'status' }, 'Buscando') }), daqui = N.aparelho(), antes = sinc.saveDeAntes(), poe = x => { if (j.el.isConnected) troca(j.corpo, x); };
  let l; try { l = await sinc.historico(); } catch (e) { return poe(parado('ac-nuvem', 'Não achei agora', diz(e.tipo))); }
  const volta = async (texto, faz) => { if (!await confirma('Voltar no tempo?', `O jogo volta a ser o de ${texto}. O de agora fica guardado aqui.`, 'Voltar para ele', 'Deixar assim')) return; const r = await faz(); if (r?.ok === false) return aviso('Essa versão não abriu.', { tipo: 'ruim' }); j.fecha(); refaz(); som('nivel'); aviso('Pronto, voltou.', { tipo: 'bom' }); };
  const dia = t => new Date(t).toLocaleString('pt-BR', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' }), uma = (titulo, nota, faz, at) => h('li', h('div.linha', h('div.meio', h('p.t3', titulo), h('p.nota', nota)), chip('Usar esta', faz, '.agir', at)));
  poe(l.length || antes ? h('ul.lista', antes && uma('Antes da última troca', `${antes.nome}, nível ${R.resumo(antes, hoje()).nivel}`, () => volta('antes da troca', () => { const s = sinc.saveDeAntes(); guarda.poe(ANTES, J.s); grava(s, true); }), { 'aria-label': 'Usar esta: antes da última troca' }), l.map(v => uma(dia(v.atualizado), v.aparelho === daqui ? 'Deste aparelho' : 'De outro aparelho', ocupa(() => volta(dia(v.atualizado), () => sinc.voltaPara(v.versao))), { 'aria-label': 'Usar esta: ' + dia(v.atualizado) }))) : parado('ac-postal', 'Ainda não tem versão antiga', 'Elas aparecem conforme você joga.'));
}
function sairDaqui(j) {
  const fim = async todosOsAparelhos => { if (sinc.estado().fase === 'pendente') await Promise.race([sinc.agora(), espera(4000)]); await N.sair({ todosOsAparelhos }); f.fecha(); j.fecha(); aviso('Você saiu. O jogo ficou aqui.'); };
  const f = folha({ titulo: 'Sair da conta?', corpo: h('p', 'O jogo continua neste aparelho. Só para de guardar na nuvem.'), acoes: [botao('Sair daqui', ocupa(() => fim(false), 'Saindo')), botao('Sair de todos os aparelhos', ocupa(() => fim(true), 'Saindo'), '.segundo')] });
}
function excluir(j) {
  const pode = () => i.value.trim().toLowerCase() === 'excluir', i = h('input', { id: 'confirma-excluir', autocomplete: 'off', autocapitalize: 'none', spellcheck: false, oninput: () => { b.disabled = !pode(); b.classList.toggle('falta', !pode()); } }), b = botao('Excluir para sempre', ocupa(async () => { const r = await N.excluirConta(); if (!r?.ok) throw r; f.fecha(); j.fecha(); aviso('Conta excluída. O jogo deste aparelho continua com você.', { ms: 8000 }); }, 'Excluindo'), '.apaga.falta', { disabled: true });
  const f = folha({ titulo: 'Excluir a conta?', corpo: h('div.ct-fora', h('p', `Somem da nuvem o progresso, as versões${VENDA || PACOTES.some(p => tem(p.id)) ? ', os amigos e o que foi comprado' : ' e os amigos'}. Neste aparelho, o jogo fica.`), h('label.campo', 'Para confirmar, escreva "excluir"', i)), acoes: [botao('Melhor não', () => f.fecha()), b] });
}
