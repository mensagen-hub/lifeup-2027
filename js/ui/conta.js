// Conta: entrar, voltar do Google, juntar dois progressos, versões guardadas, sair e excluir. Só carrega quando há o que fazer.
import { J, E, R, h, $, grava, vai, folha, sinaliza, refaz, sincronia, usaNuvem, temNuvem, hoje, tem } from './app.js';
import { troca, ic, aviso, pergunta, vazio, espera, vibra } from './base.js';
import { foto } from './gente.js';
import { VENDA } from '../jogo/venda.js';
import { PACOTES } from '../arte/catalogo.js';
import { chave, linha } from './ajustes.js';
import { som } from './som.js';
import { estilo } from './estilo.js';
import * as N from '../nuvem/conta.js';
import { criaSincronia } from '../nuvem/sincronia.js';
import { comparar, juntar, cartao } from '../nuvem/juncao.js';
import { guarda } from '../nuvem/rede.js';
import { navegador, linkDeFora, passoAPasso, levaProgresso, recebeProgresso } from '../nuvem/navegador.js';
import { lerCodigo, usaConviteGuardado, mudarPerfil } from '../nuvem/social.js';
await estilo('conta');

const CHEGOU = 'lifeup2027:chegou', ANTES = 'lifeup2027:antes';
const DIZ = { 'sem-internet': 'Sem internet agora. O jogo segue; tente de novo depois.', limite: 'Muitas tentativas. Espere um minuto e tente de novo.', codigo: 'Esse código não vale mais. Peça outro.', cancelou: 'Entrada cancelada. Seu jogo continua aqui.', 'outro-navegador': 'A entrada começou em outro navegador. Comece de novo por aqui.', email: 'Confira o e-mail. Falta algum pedaço.', servidor: 'A nuvem tropeçou. Tente de novo em instantes.' };
const diz = m => DIZ[m] || DIZ.servidor, semNome = () => E.novo(); let vazia = null;
const quando = t => { if (!t) return ''; const m = Math.round((Date.now() - new Date(t)) / 6e4); return m < 1 ? 'agora' : m < 60 ? `há ${m} min` : m < 1440 ? `há ${Math.round(m / 60)} h` : m < 2880 ? 'ontem' : 'em ' + new Date(t).toLocaleDateString('pt-BR', { day: 'numeric', month: 'short' }).replace('.', ''); };
export const baixa = (nome, texto, tipo = 'application/json') => { const u = URL.createObjectURL(new Blob([texto], { type: tipo })), a = h('a', { href: u, download: nome }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 5000); };
/** Botão que trabalha: fica ocupado até acabar e não aceita segundo toque */
const ocupa = f => async e => { const b = e.currentTarget; if (b.getAttribute('aria-busy') === 'true') return; b.setAttribute('aria-busy', 'true'); const g = h('span.girando'); b.append(g); try { return await f(e); } catch (x) { console.warn(x); aviso(diz(x?.tipo), { tipo: 'ruim' }); } finally { b.removeAttribute('aria-busy'); g.remove(); } };

/* ---------- entrada do jogo ----------
   principal.js chama depois de ler o save e antes de limpar o endereço. Devolve { depois() } para rodar com a primeira tela no lugar. */
export async function antesDeTudo(href = location.href) {
  const fila = [], hash = new URLSearchParams(new URL(href).hash.slice(1)); if (temNuvem()) lerCodigo(new URL(href).hash);
  const veio = await recebeProgresso(href), volta = temNuvem() ? await N.retorno(href) : null; history.replaceState(history.state, '', N.semVolta(href).replace(/#(i|depois)=.*$/, ''));
  // o link de travessia vale uma vez só: o que chegou fica guardado até a pessoa decidir
  if (veio?.ok) guarda.poe(CHEGOU, veio.save); const save = veio?.ok ? veio.save : guarda.le(CHEGOU) && E.saneia(guarda.le(CHEGOU));
  if (save) { if (!J.s?.nome) { grava(save, true); guarda.tira(CHEGOU); fila.push(() => aviso('Seu jogo veio junto.', { tipo: 'bom' })); } else fila.push(async () => { await decide(save, 'No outro navegador'); guarda.tira(CHEGOU); }); }
  else if (veio) fila.push(() => aviso(veio.motivo === 'vencido' ? 'O link de mudança venceu. Volte lá e peça outro.' : veio.motivo === 'sem-internet' ? 'Sem internet para buscar seu jogo. Abra o link de novo.' : 'Esse link chegou pela metade. Peça outro.', { tipo: 'ruim', ms: 8000 }));
  if (volta) {
    if (volta.ok) { const n = ligaNuvem(); await Promise.race([n.agora(), espera(6000)]); fila.push(() => { if (sincronia()?.estado().fase !== 'perguntar') aviso(J.s?.nome ? 'Conta ligada. Seu jogo está guardado.' : 'Conta pronta. Falta o personagem.', { tipo: 'bom', icone: 'nuvem' }); if (J.s?.nome && volta.voltar?.tela && volta.voltar.tela !== J.tela) vai(volta.voltar.tela); }); }
    else fila.push(() => aviso(diz(volta.motivo), { tipo: volta.motivo === 'cancelou' ? '' : 'ruim', ms: 7000, acao: 'Entrar', faz: () => entrar() }));
  } else if (veio?.ok !== false && (veio?.depois || hash.get('depois')) === 'google' && temNuvem() && !N.conta()) fila.push(() => entrar());
  return { depois: async () => { for (const f of fila) await f(); } };
}

/* ---------- sincronia: uma só, ligada uma vez ---------- */
let sinc = null, aberta = null, painel = null;
export function ligaNuvem() {
  if (sinc || !temNuvem()) return sinc;
  // quem ainda não tem personagem conversa com a nuvem com um save em branco, que nunca vai para o aparelho
  sinc = criaSincronia({ ler: () => J.s?.nome ? J.s : vazia ??= semNome(), gravar: s => { if (!s.nome) return; const chegou = !J.s?.nome; grava(s, true); refaz(); if (chegou && $('#abre') && !$('.folha-sobe')) import('./comecar.js').then(m => m.fechaAbertura()); },
    aoMudar: est => { painel?.(est); if (est.fase === 'perguntar') conflito(est.comparacao); }, juntou: () => { if (!J.s?.nome || $('#abre')) return; aviso('Juntei o progresso dos seus aparelhos.', { icone: 'nuvem' }); setTimeout(() => sinaliza({}), 1200); } });
  usaNuvem(sinc);
  N.aoMudarConta(m => { if (m === 'entrou') usaConviteGuardado().then(r => r?.ok && aviso('Convite aceito.', { tipo: 'bom', icone: 'amigos' })).catch(() => {}); if (m === 'expirou') aviso('Sua conta pediu para entrar de novo.', { acao: 'Entrar', faz: () => entrar(), ms: 8000 }); });
  sinc.comeca(); return sinc;
}

/* ---------- entrar ---------- */
export async function vaiAoGoogle(voltar) { if (navegador().interno) return abreFora(); await N.entraComGoogle({ voltar: voltar ?? { tela: J.s?.nome ? J.tela : 'inicio' } }); await espera(4000); }
export function entrar({ copia, aoEntrar } = {}) {
  if (!temNuvem()) return; ligaNuvem(); const n = navegador(); let email = '', relogio = null; const titulo1 = aoEntrar ? 'Cadê seu jogo?' : 'Guardar na conta';
  const pronto = async () => { clearInterval(relogio); f.fecha('entrou'); som('feito'); vibra(16); const est = await Promise.race([sinc.agora(), espera(7000)]); if (est?.fase === 'perguntar') return; if (aoEntrar) aoEntrar(); else aviso('Conta ligada. Seu jogo está guardado.', { tipo: 'bom', icone: 'nuvem' }); };
  const f = folha({ titulo: titulo1, corpo: passo1(), aoFechar: () => clearInterval(relogio) });
  function passo1() {
    const i = h('input', { id: 'email-conta', type: 'email', autocomplete: 'email', inputMode: 'email', placeholder: 'voce@exemplo.com', value: email, enterKeyHint: 'send', onkeydown: e => e.key === 'Enter' && b.click(), oninput: () => { er.hidden = true; } }), er = h('p.t-nota.erro', { hidden: true, role: 'alert' });
    const b = h('button.botao.largo' + (n.google ? '' : '.principal'), { onclick: ocupa(async () => { email = i.value.trim(); const r = await N.pedeCodigo(email, { voltar: { tela: J.tela } }); if (!r.ok) { er.textContent = diz(r.motivo); er.hidden = false; som('nao'); if (r.motivo === 'email') i.focus(); return; } f.troca({ titulo: 'Chegou um código?', corpo: passo2() }); f.el.querySelector('input')?.focus(); }) }, 'Mandar código');
    return h('div.secao.larga', h('p', aoEntrar ? 'Entre e ele volta inteiro.' : 'Trocou de celular? O jogo vai junto.'), n.google ? h('button.botao.largo.principal', { onclick: ocupa(() => vaiAoGoogle()) }, ic('google'), 'Continuar com Google') : linha('Entrar com Google', { s: `Não abre dentro do ${n.app || 'aplicativo'}. Vá pelo navegador.`, faz: () => { f.fecha(); abreFora(); } }),
      h('div.secao', h('label.campo', 'Ou com um código por e-mail', i), er), b, copia && h('button.botao.texto', { onclick: () => { f.fecha(); copia(); } }, 'Tenho uma cópia em arquivo'));
  }
  function passo2() {
    clearInterval(relogio); let falta = 60; const er = h('p.t-nota.erro', { hidden: true, role: 'alert' }), i = h('input', { id: 'codigo-conta', 'aria-label': 'Código de 6 números', autocomplete: 'one-time-code', inputMode: 'numeric', maxLength: 6, oninput: () => { i.value = i.value.replace(/\D/g, ''); er.hidden = true; if (i.value.length === 6) manda(); } }), cx = h('div.codigo', Array.from({ length: 6 }, () => h('i', { 'aria-hidden': 'true' })), i);
    let indo = false; const manda = async () => { if (indo) return; indo = true; cx.setAttribute('aria-busy', 'true'); const r = await N.entraComCodigo(email, i.value); indo = false; cx.removeAttribute('aria-busy'); if (r.ok) return pronto(); er.textContent = r.motivo === 'codigo' ? 'Não bateu. Confira os números.' : diz(r.motivo); er.hidden = false; som('nao'); vibra(30); i.value = ''; i.focus(); };
    const de = h('button.botao.largo', { disabled: true, onclick: ocupa(async () => { const r = await N.pedeCodigo(email, { voltar: { tela: J.tela } }); if (!r.ok) return aviso(diz(r.motivo), { tipo: 'ruim' }); aviso('Código novo a caminho.'); f.troca({ corpo: passo2() }); }) }), ve = () => { de.disabled = falta > 0; if (!de.hasAttribute('aria-busy')) troca(de, falta > 0 ? `Mandar outro em ${falta} s` : 'Mandar outro'); }; ve(); relogio = setInterval(() => { falta--; ve(); if (falta <= 0) clearInterval(relogio); }, 1000);
    return h('div.secao.larga', h('p', 'Mandei para ', h('b.email', email), '. Se sumiu, olhe o spam.'), h('div.secao', cx, er), de, h('button.botao.texto', { onclick: () => { clearInterval(relogio); f.troca({ titulo: titulo1, corpo: passo1() }); } }, 'Trocar o e-mail'));
  }
  return f;
}

/* ---------- navegador de dentro de aplicativo: leva o jogo para o de verdade ---------- */
export async function abreFora() {
  const n = navegador(), f = folha({ titulo: 'Vamos para fora', corpo: h('div.carregando', h('span.girando', { role: 'status', 'aria-label': 'Preparando' })) }), l = await levaProgresso(J.s, { depois: temNuvem() ? 'google' : null });
  // o "abrir no navegador" do próprio aplicativo usa o endereço da barra: o jogo vai nele
  try { history.replaceState(history.state, '', l.url); } catch {}
  const copiar = async () => { try { await navigator.clipboard.writeText(l.url); aviso('Link copiado. Cole no navegador.', { tipo: 'bom' }); } catch { cp.hidden = false; cp.querySelector('input').select(); } }, cp = h('label.campo', { hidden: true }, h('input', { readOnly: true, value: l.url, 'aria-label': 'Link do jogo' }));
  f.troca({ corpo: h('div.secao.larga', h('p', `O ${n.app || 'aplicativo'} pode apagar seu jogo sem avisar. No navegador ele fica.`), h('button.botao.principal.largo', { onclick: () => { som('clique'); location.href = linkDeFora(l.url, n.sistema); } }, 'Abrir no navegador'), h('div.secao', h('p.t-3', 'Não abriu?'), h('ol.passos', passoAPasso(n).slice(0, 2).map(t => h('li', t)))), h('button.botao.largo', { onclick: copiar }, ic('copiar'), 'Copiar link'), cp, h('p.t-nota', l.como === 'servidor' ? 'O link vale dez minutos e abre uma vez só.' : l.como === 'link' ? 'Suas metas vão dentro do link. Não mande para ninguém.' : J.s?.nome ? 'O jogo ficou grande para o link. Antes de ir, guarde uma cópia nos Ajustes.' : 'Você começa do outro lado.')) }); return f;
}

/* ---------- dois progressos, lado a lado ---------- */
// ui comum: devolve 'juntar' | 'aparelho' | 'outro'. outro nulo = conta nova num aparelho com jogo de outra pessoa
function doisLados({ titulo, texto, eu, outro, nomes, pode = true, semFechar, rotulo, dica }) {
  return new Promise(ok => {
    let r = null; const vai1 = v => { r = v; som('clique'); f.fecha(); }, max = c => outro && eu && (c.missoes >= Math.max(eu.missoes, outro.missoes));
    const lado = (c, nome, v) => h('div.lado', h('p.t-nota', nome), h('div.gente-lado', c ? foto(c.visual, c.equip, [18, 22, 60, 57], { esc: 2, anim: max(c) ? 'joia' : 'parado', giro: v === 'outro' ? -.2 : .2 }) : ic('personagem')), h('p.t-3', c ? c.nome || 'Sem nome' : 'Conta nova'), h('p.t-nota', c ? `Nível ${c.nivel} · ${c.diasAtivos === 1 ? '1 dia' : `${c.diasAtivos} dias`}` : 'Nada guardado'), h('button.botao.curto', { onclick: () => vai1(v), ...(c && { 'aria-label': `Ficar só com ${c.nome || 'este'}, ${nome.toLowerCase()}` }) }, c ? 'Só este' : 'Do zero'));
    const f = folha({ titulo, corpo: [h('p', texto), h('div.lados', lado(eu, nomes[0], 'aparelho'), lado(outro, nomes[1], 'outro')), pode && h('p.t-nota.no-meio', dica || 'Junto, nada se perde.')], acoes: pode ? h('button.botao.principal.largo', { onclick: () => vai1('juntar') }, rotulo || 'Juntar os dois') : null, semFechar, aoFechar: () => { aberta = null; ok(r); } });
    if (semFechar) { const fecha = f.fecha; f.fecha = m => { if (r) fecha.call(f, m); else som('nao'); }; }   // Esc e voltar não escolhem pela pessoa
  });
}
async function conflito(c) {
  if (aberta || !c) return; aberta = true; const outra = c.situacao === 'outra-conta'; while ($('#cria') || $('#plano') || $('.momento')) await espera(500);
  const r = await doisLados({ titulo: outra ? 'De quem é?' : 'Dois de você?', texto: outra ? 'Este aparelho tem um jogo de outra conta.' : 'Você jogou em dois lugares.', eu: c.aparelho, outro: c.conta, nomes: ['Aqui', 'Na conta'], semFechar: true, pode: true, rotulo: outra && !c.conta ? 'É meu' : undefined, dica: outra && !c.conta ? 'Vai tudo para a conta em que você entrou.' : undefined });
  const est = await sinc.escolhe(r === 'outro' ? 'conta' : r); if (!J.s?.nome || r === 'outro' && !c.conta) { E.apagar(); return location.reload(); }
  refaz(); som('nivel'); vibra(20); aviso(est.fase === 'sem-internet' ? 'Feito aqui. Sobe quando a internet voltar.' : r === 'juntar' ? 'Pronto: agora é um só.' : 'Pronto. O outro ficou nas versões guardadas.', { tipo: 'bom', icone: 'nuvem' }); setTimeout(() => sinaliza({}), 1200);
}
/** Um progresso que veio de fora (arquivo ou outro navegador) encontra o deste aparelho. true = algo entrou */
export async function decide(save, deOnde) {
  const antes = J.s, volta = () => { grava(antes); aviso('Voltou como era.'); };
  if (!J.s?.nome || !J.s.eventos.length && !J.s.metas.length) { grava(save.nome ? save : { ...save, nome: J.s?.nome || 'Jogador' }, true); return true; }
  const c = comparar(J.s, save); if (['igual', 'aparelho-tem-tudo', 'so-aparelho'].includes(c.situacao)) { aviso('Tudo isso já está aqui.', { tipo: 'bom' }); return true; }
  const r = await doisLados({ titulo: 'Dois de você?', texto: 'Qual segue daqui?', eu: c.aparelho || cartao(J.s), outro: c.conta || cartao(save), nomes: ['Aqui', deOnde] }); if (!r || r === 'aparelho') return !!r;
  guarda.poe(ANTES, antes); grava(r === 'juntar' ? c.junto?.save ?? juntar(J.s, save) : { ...save, nome: save.nome || antes.nome }); som('nivel'); aviso(r === 'juntar' ? 'Pronto: agora é um só.' : 'Trocado.', { tipo: 'bom', acao: 'Desfazer', faz: volta, ms: 9000 }); setTimeout(() => sinaliza({}), 1200); return true;
}
export async function recebeCopia(texto, ok) { const r = E.importar(texto); if (!r.ok) return aviso(`Esse arquivo não abriu: ${r.motivo}.`, { tipo: 'ruim' }); if (await decide(r.save, 'No arquivo')) ok?.(); }
export function guardaCopia() { baixa(`lifeup-2027-${hoje()}.json`, E.exportar(J.s)); grava({ ...J.s, visto: { ...J.s.visto, copia: hoje() } }, true); aviso('Cópia guardada nos seus arquivos.', { tipo: 'bom' }); }

/* ---------- estado e painel da conta ---------- */
/** { icone, texto } do estado da nuvem, em português de gente */
export function estadoNuvem(est = sincronia()?.estado()) { const f = !N.conta() ? 'fora' : est?.fase; return { fora: { icone: 'nuvem', texto: 'Só neste aparelho' }, 'em-dia': { icone: 'nuvem', texto: 'Guardado ' + (quando(est?.em) || 'agora') }, pendente: { icone: 'nuvem', texto: 'Guardando daqui a pouco' }, enviando: { icone: 'nuvem', texto: 'Guardando' }, 'sem-internet': { icone: 'nuvem', texto: 'Sem internet. Guardo depois.' }, perguntar: { icone: 'nuvem', texto: 'Falta escolher o progresso' }, erro: { icone: 'nuvem', texto: 'Não guardou. Tento de novo.' } }[f] || { icone: 'nuvem', texto: 'Ligando' }; }
export function abreConta() {
  if (!temNuvem()) return; const c = N.conta(); if (!c) return entrar(); ligaNuvem(); let dados = null;
  const est = h('div.estado-nuvem', { role: 'status' }), poeEst = e => { const x = estadoNuvem(e); if (est.textContent !== x.texto || !est.firstChild) troca(est, ic(x.icone), h('span', x.texto)); }; poeEst();
  const perfil = h('div'), liga1 = (k, t, sub) => { const b = chave(t, sub, dados[k], async () => { const v = !dados[k], poe = x => { for (const e of [b, b.lastChild]) e.setAttribute('aria-checked', x); }; poe(v); som('clique'); try { await mudarPerfil({ [k]: v }); dados[k] = v; } catch (e) { poe(!v); aviso(diz(e.tipo), { tipo: 'ruim' }); } }); return b; };
  const f = folha({ titulo: 'Sua conta', classe: 'alta', corpo: h('div.conta', h('div.topo-conta', foto(J.s.visual, J.s.equip, [22, 30, 52, 49]), h('div', h('p.t-3', J.s.nome), h('p.t-nota.email', c.email), est)), h('button.botao.largo', { onclick: ocupa(async () => { const e = await sinc.agora(); if (e?.fase === 'em-dia') { som('feito'); aviso('Tudo guardado.', { tipo: 'bom', icone: 'nuvem' }); } }) }, 'Guardar agora'), perfil,
    h('div.lista', linha('Versões guardadas', { faz: historico }), linha('Baixar meus dados', { faz: ocupa(async () => { baixa(`lifeup-2027-conta-${hoje()}.json`, JSON.stringify(await N.exportarDados(), null, 1)); aviso('Seus dados estão nos seus arquivos.', { tipo: 'bom' }); }) }), linha('Sair da conta', { faz: () => sairDaqui(f) }), linha('Excluir a conta', { faz: () => excluir(f), perigo: true }))), aoFechar: () => { painel = null; } });
  painel = poeEst; const rel = setInterval(() => { if (!f.el.isConnected) return clearInterval(rel); poeEst(); }, 30000);
  N.minhaConta().then(d => { if (!d) return; dados = d; troca(perfil, h('div.lista', liga1('publico', 'Perfil aberto', 'Quem tem seu link vê nome, nível e visual. Metas, nunca.'), liga1('aceita_presentes', 'Receber presentes', 'Café, pastel e abraço dos amigos.'), d.admin && linha('Painel do dono', { faz: () => { location.href = 'painel/'; } }))); }).catch(() => troca(perfil)); return f;
}
async function historico() {
  const f = folha({ titulo: 'Versões guardadas', corpo: h('div.carregando', h('span.girando', { role: 'status', 'aria-label': 'Buscando' })) }), daqui = N.aparelho(), antes = sinc.saveDeAntes();
  let l; try { l = await sinc.historico(); } catch (e) { return f.troca({ corpo: vazio('nuvem', 'Não achei agora', diz(e.tipo)) }); }
  const volta = async (texto, faz) => { if (!await pergunta('Voltar no tempo?', `O jogo volta a ser o de ${texto}. O de agora fica guardado aqui.`, 'Voltar para ele', 'Deixar assim', '')) return; const r = await faz(); if (r?.ok === false) return aviso('Essa versão não abriu.', { tipo: 'ruim' }); f.fecha(); refaz(); som('nivel'); aviso('Pronto, voltou.', { tipo: 'bom' }); };
  const dia = t => new Date(t).toLocaleString('pt-BR', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });
  f.troca({ corpo: l.length || antes ? h('ul.lista', antes && h('li.item', h('div.meio', h('p.t-3', 'Antes da última troca'), h('p.t-nota', `${antes.nome}, nível ${R.resumo(antes, hoje()).nivel}`)), h('button.botao.curto', { onclick: () => volta('antes da troca', () => { const s = sinc.saveDeAntes(); guarda.poe(ANTES, J.s); grava(s, true); }) }, 'Voltar')), l.map(v => h('li.item', h('div.meio', h('p.t-3', dia(v.atualizado)), h('p.t-nota', v.aparelho === daqui ? 'Deste aparelho' : 'De outro aparelho')), h('button.botao.curto', { 'aria-label': 'Voltar para ' + dia(v.atualizado), onclick: ocupa(() => volta(dia(v.atualizado), () => sinc.voltaPara(v.versao))) }, 'Voltar')))) : vazio('nuvem', 'Ainda não tem versão antiga', 'Elas aparecem conforme você joga.') });
}
async function sairDaqui(f) {
  const j = folha({ titulo: 'Sair da conta?', corpo: h('p', 'O jogo continua neste aparelho. Só para de guardar na nuvem.'), acoes: [h('button.botao.principal.largo', { onclick: ocupa(() => fim(false)) }, 'Sair daqui'), h('button.botao.largo', { onclick: ocupa(() => fim(true)) }, 'Sair de todos os aparelhos')] });
  const fim = async todosOsAparelhos => { if (sinc.estado().fase === 'pendente') await Promise.race([sinc.agora(), espera(4000)]); await N.sair({ todosOsAparelhos }); j.fecha(); f.fecha(); aviso('Você saiu. O jogo ficou aqui.'); };
}
function excluir(f) {
  const i = h('input', { id: 'confirma-excluir', autocomplete: 'off', autocapitalize: 'none', spellcheck: false, oninput: () => { b.disabled = i.value.trim().toLowerCase() !== 'excluir'; } }), b = h('button.botao.perigo.largo', { disabled: true, onclick: ocupa(async () => { const r = await N.excluirConta(); if (!r?.ok) throw r; j.fecha(); f.fecha(); aviso('Conta excluída. O jogo deste aparelho continua com você.', { ms: 8000 }); }) }, 'Excluir para sempre');
  const j = folha({ titulo: 'Excluir a conta?', corpo: h('div.secao.larga', h('p', `Somem da nuvem o progresso, as versões${VENDA || PACOTES.some(p => tem(p.id)) ? ', os amigos e o que foi comprado' : ' e os amigos'}. Neste aparelho, o jogo fica.`), h('label.campo', 'Para confirmar, escreva "excluir"', i)), acoes: [b, h('button.botao.largo', { onclick: () => j.fecha() }, 'Melhor não')] });
}
