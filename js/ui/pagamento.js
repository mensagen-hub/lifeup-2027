// Compra: resumo, presente, cupom, Pix, espera, chegada, recibo e desistência. Quem confirma é o servidor; aqui só se pede, espera e mostra.
import { J, ITEM, ctxCena, vestido, refaz, vai } from './app.js';
import { h, troca, aviso, vibra, calmo, folha, pergunta, espera, confete, explode, le } from './base.js';
import { ic } from './icones.js';
import { PACOTE } from '../arte/catalogo.js';
import { fotoItem } from './foto.js';
import { som } from './som.js';
import { qr } from './qr.js';
import { arteCompleta, situacao, reais, equipDo, repousa, vesteTudo, buscaDados, lojaDaNuvem, dadosJa, dia, suave, palcoLiso, cobre, CLUBE } from './loja.js';

const hora = d => new Date(d).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', timeZone: 'America/Sao_Paulo' }).replace(':', 'h'), ERRO = 'Deu um tropeço aqui. Tente de novo em instantes.', diz = e => e?.codigo ? e.message : ERRO;
const nomeDe = p => PACOTE[p]?.nome || (p === 'apoio' ? 'Apoio ao Dev' : p), MENOR = 'Menor de 18? A compra é com a pessoa responsável por você.';
let aberta = null, segue = null, chegada = null;

/** O QR em quadradinho inteiro, sem borrar, com a margem clara que a câmera precisa. Fica branco no tema escuro também. */
export function papelPix(matriz, largura = 256, rotulo = 'QR code do Pix') {
  const n = matriz.length, m = 4, l = n + m * 2, e = Math.max(2, Math.floor(largura / l)), c = h('canvas.pixel.qr', { width: l, height: l, role: 'img', 'aria-label': rotulo, style: `width:${l * e}px;height:${l * e}px` }), k = c.getContext('2d'); k.fillStyle = '#fff'; k.fillRect(0, 0, l, l); k.fillStyle = '#000'; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (matriz[y][x]) k.fillRect(x + m, y + m, 1, 1); return h('div.qr-papel', c);
}
export async function copia(texto, b, volta = 'Copiar código Pix') {
  try { await navigator.clipboard.writeText(texto); } catch { const a = h('textarea', { value: texto, readOnly: true, style: 'position:fixed;opacity:0' }); (b?.parentNode || document.body).append(a); a.select(); let ok = false; try { ok = document.execCommand('copy'); } catch {} a.remove(); if (!ok) { aviso('Não deu para copiar. Segure o código e copie na mão.', { tipo: 'ruim' }); return false; } }
  som('carimbo'); vibra([10, 30, 10]); le('Código copiado'); if (b) { troca(b, ic('check'), 'Copiado. Cole no banco'); setTimeout(() => { if (b.isConnected) troca(b, ic('copiar'), volta); }, 4200); } return true;
}
export const ocupado = async (b, f) => { if (b.getAttribute('aria-busy')) return; b.setAttribute('aria-busy', 'true'); const g = h('span.girando'); b.append(g); try { return await f(); } finally { b.removeAttribute('aria-busy'); g.remove(); } };
const bt = (cls, t, f, mais) => h('button.botao.passo' + cls, { onclick: e => f(e.currentTarget), ...mais }, t), nota = (...t) => h('p.t-nota', t);
/** A folha da compra: uma só, que troca de passo */
function abreFolha(id) {
  aberta?.fecha('mudo'); const c = { id, acabou: false, passo: '' }, fim = () => { c.acabou = true; if (aberta === c) aberta = null; }, f = folha({ titulo: nomeDe(id), corpo: '', acoes: h('span'), classe: 'compra-folha', aoFechar: () => { fim(); som('fecha'); refaz(); } });
  return aberta = Object.assign(c, { el: f.el, corpo: f.corpo, fecha(m) { if (m === 'mudo') fim(); f.fecha(m); }, mostra(passo, titulo, corpo, acoes) { const novo = passo !== c.passo; c.passo = passo; f.el.dataset.passo = passo; f.troca({ titulo, corpo: h('div.compra', corpo), acoes }); if (novo) f.corpo.scrollTop = 0; if (novo && !f.el.contains(document.activeElement)) f.el.focus({ preventScroll: true }); } });
}

/* ---------- 1. o que é, para quem, quanto ---------- */
const resumoDe = pac => `${pac.itens.filter(i => !['pet', 'cenario'].includes(ITEM[i].slot)).length} peças, um pet e um lugar.`;
const FORA = { esgotado: 'Acabou. Todas as vagas têm dono.', reservado: 'Todas as vagas estão reservadas agora. Se alguém desistir, abre de novo.' };
export async function paga(id, { presente = false } = {}) {
  const loja = await lojaDaNuvem(); if (!loja) return aviso('A loja ainda não abriu. Dá para provar tudo de graça.'); const { conta } = await import('../nuvem/conta.js');
  await buscaDados(true); const s = situacao(id); if (!s.vende) { refaz(); return aviso(dadosJa().erro ? navigator.onLine === false ? 'Sem internet agora. Nada foi cobrado.' : 'A loja não respondeu. Tente de novo em instantes.' : FORA[s.motivo] || 'Este ainda não está à venda.'); }
  const c = abreFolha(id), pac = PACOTE[id], clube = id === CLUBE, st = { presente: presente && !clube, codigo: '', cupom: '', desc: null, abreCupom: false, erro: '', erroC: '' };
  const campo = (rotulo, k, erro, mais) => h('label.campo', rotulo, h('input', { value: st[k], autocomplete: 'off', autocapitalize: 'characters', spellcheck: false, 'aria-invalid': !!erro, 'data-foco': k, oninput: e => { st[k] = e.target.value; }, ...mais })), falha = t => t && h('p.t-nota.erro', { role: 'alert' }, t);
  const pinta = () => {
    const total = st.desc?.valor_centavos ?? s.preco, logado = !!conta();
    const aplica = b => ocupado(b, async () => { if (!st.cupom.trim()) return; try { const r = await loja.cupom(id, st.cupom); if (r.erro) throw Object.assign(Error((await import('../nuvem/loja.js')).RECADOS[r.erro] || ERRO), { codigo: r.erro }); st.desc = r; st.erroC = ''; som('feito'); } catch (e) { st.desc = null; st.erroC = diz(e); som('nao'); } pinta(); });
    c.mostra('resumo', nomeDe(id), [
      h('p', clube ? 'Um mês de clube. Não renova sozinho.' : `${resumoDe(pac)} ${st.presente ? 'Fica para sempre com quem recebe.' : 'Seu para sempre.'}`),
      !clube && h('div.abas', { role: 'group', 'aria-label': 'Para quem é' }, [[false, 'Para mim'], [true, 'Presente']].map(([v, n]) => h('button', { 'aria-pressed': st.presente === v, onclick: () => { st.presente = v; st.erro = ''; som('clique'); pinta(); if (v) c.corpo.querySelector('[data-foco=codigo]')?.focus(); } }, n))),
      st.presente && h('div.secao', campo('Código da pessoa', 'codigo', st.erro, { maxLength: 24 }), falha(st.erro) || nota('Ela acha o código em Personagem, na parte da conta.')),
      h('div.total', st.desc && nota(`${reais(st.desc.preco_centavos)} menos ${reais(st.desc.desconto_centavos)} do cupom`), h('p.numerao', { 'aria-label': 'Total no Pix: ' + reais(total) }, reais(total)), nota('no Pix, uma vez')),
      st.abreCupom ? h('div.secao', h('div.cupom', campo('Cupom', 'cupom', st.erroC, { maxLength: 32 }), h('button.botao', { onclick: e => aplica(e.currentTarget) }, 'Aplicar')), falha(st.erroC)) : h('button.botao.texto.cola-esquerda', { onclick: () => { st.abreCupom = true; pinta(); c.corpo.querySelector('[data-foco=cupom]')?.focus(); } }, 'Tenho um cupom'),
      h('div.miudo', nota('Mudou de ideia? Em até 7 dias o dinheiro volta inteiro.'), nota('O Mercado Pago gera o Pix e recebe o e-mail da sua conta. ' + MENOR), !logado && nota('A compra fica na sua conta e vale em qualquer aparelho.'), dadosJa().teste && nota('Loja em modo de teste: nenhum dinheiro de verdade.'))],
    h('div.dupla', bt('', 'Agora não', () => c.fecha()), logado ? bt('.principal', 'Gerar o Pix', gera) : bt('.principal', 'Entrar na conta', () => import('./conta.js').then(m => m.entrar({ aoEntrar: () => { if (!c.acabou) pinta(); } })))));
  };
  const gera = b => ocupado(b, async () => {
    if (st.presente && !st.codigo.trim()) { st.erro = 'Falta o código da pessoa.'; som('nao'); pinta(); return c.corpo.querySelector('[data-foco=codigo]').focus(); }
    try { const cup = st.desc ? st.cupom : undefined, r = clube ? await loja.clube.renovar(cup) : st.presente ? await loja.presentear(id, st.codigo, cup) : await loja.criar({ produto: id, cupom: cup }); import('../nuvem/uso.js').then(m => m.registra('compra_pix', id)).catch(() => {}); if (!c.acabou) telaPix(c, r, loja); }
    catch (e) { som('nao'); if (c.acabou) return; if (e.codigo === 'sem_conta') return pinta(); if (['codigo_nao_achado', 'presente_para_si'].includes(e.codigo)) { st.erro = diz(e); return pinta(); } if (/^cupom/.test(e.codigo || '')) { st.desc = null; st.abreCupom = true; st.erroC = diz(e); return pinta(); } const fim = ['esgotado', 'reservado', 'indisponivel', 'vendas_fechadas', 'ja_tem'].includes(e.codigo); if (fim) buscaDados(true).then(refaz).catch(() => {}); tropeco(c, diz(e), fim ? null : pinta); }
  });
  pinta(); return c;
}
const tropeco = (c, texto, denovo) => c.mostra('erro', 'Não foi dessa vez', h('p', { role: 'alert' }, texto), h('div.dupla' + (denovo ? '' : '.uma'), bt('', 'Fechar', () => c.fecha()), denovo && bt('.principal', 'Tentar de novo', denovo)));

/* ---------- 2. o Pix, e uma espera calma ---------- */
function telaPix(c, r, loja) {
  if (r.estado === 'pago') return chegou(c, r, loja); if (!r.copia_cola) return muda(c, r); const mat = qr(r.copia_cola), larg = Math.min(296, c.el.clientWidth - 48);
  c.mostra('pix', `Pix de ${reais(r.valor_centavos)}`, [mat && papelPix(mat, larg, `QR code do Pix de ${reais(r.valor_centavos)}`),
    h('p.espera-pix', { role: 'status' }, h('i'), 'Caiu, eu aviso. Pode fechar e jogar.'), h('details', h('summary.t-nota', `Vale até as ${hora(r.expira_em)}. Ver o código`), h('p.t-nota', { tabIndex: 0 }, r.copia_cola))],
  [bt('.principal.largo', [ic('copiar'), 'Copiar código Pix'], b => copia(r.copia_cola, b), { 'data-foco': 'copia' }), h('button.botao.texto', { onclick: e => ocupado(e.currentTarget, async () => { try { const x = await loja.cancelar(r.id); segue?.parar(); segue = null; if (x.estado === 'pago') return chegou(c, x, loja); c.fecha(); aviso('Pix cancelado. Nada foi cobrado.'); } catch (er) { aviso(diz(er), { tipo: 'ruim' }); } }) }, 'Cancelar o Pix')]);
  segue?.parar(); segue = loja.acompanha(r, (x, erro) => { if (erro) { if (!c.acabou) tropeco(c, diz(erro)); return; } if (!c.acabou) return x.estado === 'pago' ? chegou(c, x, loja) : muda(c, x); if (x.estado === 'pago') { som('compra'); vibra([20, 40, 60]); refaz(); aviso(`O Pix caiu: ${nomeDe(x.produto)}.`, { acao: 'Abrir', faz: () => chegou(null, x, loja), tipo: 'bom', ms: 12000 }); } });
}
const FIM = { expirado: ['O Pix venceu', 'Nada foi cobrado. Se quiser, é só gerar outro.'], cancelado: ['Pix cancelado', 'Nada foi cobrado.'], analise: ['Quase lá', 'O pagamento chegou, mas precisa de uma conferida. Não precisa pagar de novo: o resultado aparece em Minhas compras.'], estornado: ['Dinheiro devolvido', 'O Pix voltou para a sua conta e as peças voltaram para a prateleira.'], contestado: ['Em conferência', 'O banco está olhando este Pix. As peças esperam por aqui.'] };
function muda(c, r) { const [t, x] = FIM[r.estado] || ['O Pix não saiu', ERRO], outro = r.estado === 'expirado'; c.mostra('fim', t, h('p', { role: 'status' }, x), h('div.dupla' + (outro ? '' : '.uma'), bt('', 'Fechar', () => c.fecha()), outro && bt('.principal', 'Gerar outro', () => { c.fecha('mudo'); paga(r.produto); }))); }

/* ---------- 3. caiu: as peças chegam no corpo, uma de cada vez ---------- */
const ORDEM = ['pernas', 'pes', 'torso', 'costas', 'pescoco', 'cabelo', 'rosto', 'olhos', 'cabeca', 'mao', 'pulso', 'efeito'], ALTO = ['cabeca', 'cabelo', 'olhos', 'rosto'];
async function chegou(folhaJa, r, loja) {
  segue?.parar(); segue = null; folhaJa?.fecha('mudo'); const id = r.produto, pac = PACOTE[id], clube = id === CLUBE, dado = r.presente, aos = !dado && !calmo(); let p;
  const c = chegada = cobre('chegada', 'Pagamento confirmado: ' + nomeDe(id), () => { chegada = null; p?.fim(); som('fecha'); refaz(); }), palco = h('div.palco'), titulo = h('p.festivo', dado ? 'PRESENTE!' : clube ? 'BEM-VINDO!' : 'É SEU!'), fim = h('div.fim', { 'data-vazio': '' }, titulo, h('p', 'Chegando'), h('div.dupla', bt('', 'Fechar', () => c.fecha()))); c.el.append(palco, fim); c.el.style.background = suave(pac); le('Pagamento confirmado. ' + nomeDe(id)); som('surpresa');
  const arte = await arteCompleta(id), alvo = equipDo(id, {}), filhote = { id: pac.pet, estagio: 1 }; if (c.acabou) return; let eq = { ...vestido(), ...(!dado && !aos && arte ? alvo : {}) }; p = palcoLiso(palco, suave(pac), { equip: eq, pet: !dado && !aos && arte ? filhote : null, ctx: ctxCena() }); await Promise.race([p.pronto, espera(3000)]);
  if (aos && arte) { await espera(300); for (const s of ORDEM.filter(s => alvo[s])) { if (c.acabou) return; eq = { ...eq, [s]: alvo[s] }; p.veste(J.s.visual, eq, null); explode(p.ponto(s === 'pes' || s === 'pernas' ? 'pes' : ALTO.includes(s) ? 'cabeca' : 'peito'), undefined, 8, .6); som('ficha'); vibra(10); await espera(240); } if (c.acabou) return; p.veste(J.s.visual, { ...eq, ...alvo }, filhote); repousa(p, alvo.pose); }
  if (c.acabou) return; som('compra'); vibra([20, 40, 80]); confete(60); p.comemora(); await loja.sincroniza().catch(() => {}); if (c.acabou) return; refaz(); const n = id === 'player-zero' && !dado && loja.minhas()?.fundador?.numero, s = situacao(id); delete fim.dataset.vazio;
  troca(fim, titulo, n && h('p.numerao', String(n).padStart(3, '0')), h('p', { role: 'status' }, dado ? `${nomeDe(id)} já está no armário da pessoa.` : clube ? `Seu clube vale até ${dia(s.ate ?? Date.now() + 30 * 864e5)}.` : n ? 'Este número é seu. Ninguém mais vai ter.' : `${nomeDe(id)} está no seu armário, para sempre.`),
    h('div.dupla', bt('', 'Ver recibo', () => recibo(r, loja)), dado ? bt('.principal', 'Fechar', () => c.fecha()) : bt('.principal', 'Vestir tudo', () => { c.fecha('mudo'); vesteTudo(id); vai('inicio'); }))); if (!c.el.contains(document.activeElement)) c.el.focus({ preventScroll: true });
}

/* ---------- 4. recibo, desistência e lista de compras ---------- */
const ESTADO = { pago: 'Pago', pendente: 'Esperando o Pix', criado: 'Esperando o Pix', expirado: 'Venceu sem cobrar', cancelado: 'Cancelado', estornado: 'Devolvido', analise: 'Em conferência', contestado: 'Em conferência' };
const quando = d => `${dia(d)}, ${hora(d)}`, par = (a, b) => h('div', h('dt.t-nota', a), h('dd', b));
function recibo(r, loja, depois) {
  const f = folha({ titulo: 'Recibo', corpo: h('div.compra', h('div.total', h('p.numerao', reais(r.valor_centavos)), nota(`${nomeDe(r.produto)}. ${r.produto === CLUBE ? 'Vale enquanto o mês durar.' : r.presente ? 'Presente, para sempre.' : 'Seu para sempre.'}`)), h('dl.recibo', par('Situação', ESTADO[r.estado] || r.estado), par('Pedido', quando(r.criado)), r.pago_em && par('Pago', quando(r.pago_em)), r.desconto_centavos > 0 && par('Cupom ' + (r.cupom || ''), 'menos ' + reais(r.desconto_centavos)), par('Número', h('span.pedido', r.id))), r.pode_desistir && nota(`Dá para desistir até ${dia(Date.parse(r.pago_em) + 7 * 864e5)}. O dinheiro volta inteiro.`)),
    acoes: r.pode_desistir && h('button.botao.largo', { onclick: async e => { const b = e.currentTarget; if (!await pergunta('Desistir da compra?', `${reais(r.valor_centavos)} voltam para a conta que pagou. ${nomeDe(r.produto)} sai do armário.`, 'Quero desistir', 'Ficar com ele')) return; await ocupado(b, async () => { try { const x = await loja.desistir(r.id); f.fecha(); chegada?.fecha(); som('solta'); aviso(x.estado === 'estornado' ? 'Feito. O dinheiro já voltou.' : 'Feito. O dinheiro está voltando.', { tipo: 'bom', ms: 7000 }); refaz(); depois?.(); } catch (er) { aviso(diz(er), { tipo: 'ruim' }); } }); } }, 'Desistir e receber de volta') });
}
/** Lista de compras, com restaurar. Abre de qualquer lugar. */
export async function compras() {
  const loja = await lojaDaNuvem(); if (!loja) return aviso('A loja ainda não abriu.'); const { conta } = await import('../nuvem/conta.js'); if (!conta()) return import('./conta.js').then(m => m.entrar({ aoEntrar: compras }));
  const corpo = () => { const l = (loja.minhas()?.pedidos || []).filter(p => !['expirado', 'cancelado'].includes(p.estado)); return l.length ? h('ul.lista', l.map(p => h('li.item', PACOTE[p.produto] ? fotoItem(PACOTE[p.produto].pet, J.s.visual, { lado: 28 }) : ic('presente'), h('div.meio', h('p.t-3', nomeDe(p.produto)), h('p.t-nota', p.estado === 'pago' ? dia(p.criado) : ESTADO[p.estado] || p.estado)), p.copia_cola ? h('button.botao.curto', { onclick: () => { f.fecha(); telaPix(abreFolha(p.produto), p, loja); } }, 'Pagar') : h('button.botao.curto', { 'aria-label': 'Recibo de ' + nomeDe(p.produto), onclick: () => recibo(p, loja, atualiza) }, 'Recibo')))) : h('div.vazio', h('p', 'Nenhuma compra por aqui. O provador é de graça.')); };
  const atualiza = () => f.troca({ corpo: corpo() }), f = folha({ titulo: 'Minhas compras', corpo: corpo(), acoes: h('button.botao.texto', { onclick: e => ocupado(e.currentTarget, async () => { try { await loja.restaurar(); refaz(); atualiza(); aviso('Conferi tudo no servidor. O que é seu está aqui.', { tipo: 'bom' }); } catch (x) { aviso(diz(x), { tipo: 'ruim' }); } }) }, 'Restaurar compras') }); loja.sincroniza().then(atualiza).catch(() => {});
}
export { reais, hora, diz, MENOR };
