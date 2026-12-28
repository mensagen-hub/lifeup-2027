// Loja. Com VENDA desligada ela é só a parte de moedas: roupa que se compra com o que se ganha jogando.
// Com VENDA: uma coleção por vez, com a pessoa vestida nela sobre fundo liso. A prova mora em prova.js, a compra em pagamento.js.
// Preço de verdade, vaga e venda aberta vêm só do servidor. Sem ele, tudo se prova e nada se vende.
import { J, R, K, ITEM, ITENS, registra, vai, grava, veste, ctxCena, vestido, petAtual, tem, temNuvem, resumo } from './app.js';
import { h, $, troca, comFoco, tela, aviso, vibra, calmo, num, le, camada, prende, temaAgora, aoMudarTema, corDoTopo } from './base.js';
import { ic } from './icones.js';
import { PACOTES, PACOTE, RARIDADES, SLOTS } from '../arte/catalogo.js';
import { PRONTOS } from '../pacotes/prontos.js';
import { VENDA } from '../jogo/venda.js';
import { Palco, boneco, carregaBoneco } from './palco.js';
import { pegaPeca, abreExtras } from './vestuario.js';
import { fotoItem } from './foto.js';
import { figuraDe as manequim, LUZ } from './armario.js';
import { fala } from './inicio.js';
import { som } from './som.js';
import { estilo } from './estilo.js';
import { Tela, mistura, rgb } from '../mundo/tela.js';
import { luzGente } from '../mundo/luz.js';
import { temCenario, carregaCenario } from '../cenario/index.js';

await estilo('loja');

/* ---------- dinheiro e situação de cada pacote ---------- */
export const reais = c => 'R$ ' + (c / 100).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const PREVISTO = { 'neon-tokyo': 1490, 'golden-legend': 1990, 'gym-beast': 990, 'dragon-master': 1990, 'street-kings-90': 990, 'space-explorer': 1490, 'brasil-raiz': 790, 'game-room': 1290, 'boss-da-firma': 990, 'dark-dimension': 1990, 'player-zero': 3990, 'passe-2027': 4990, 'clube-1up': 990 };
export const CLUBE = 'clube-1up';
let dados = { produtos: [], aberto: false }, nuvem = null;
/** Módulo da nuvem, ou null sem servidor configurado */
export async function lojaDaNuvem() { if (!temNuvem()) return null; nuvem ??= (await import('../nuvem/loja.js')).loja; return nuvem; }
export async function buscaDados(fresco) { const l = await lojaDaNuvem().catch(() => null); if (!l) return dados; try { dados = await l.catalogo({ fresco }); } catch (e) { dados = { ...dados, aberto: false, erro: e.codigo }; } return dados; }
export const dadosJa = () => dados;
/** O que dizer e o que permitir para um pacote, agora */
export function situacao(id) {
  const p = dados.produtos.find(x => x.id === id), d = nuvem?.direitos().find(x => x.produto === id), meu = tem(id), emprestado = !!d?.emprestado || meu && id === CLUBE;
  return { meu: meu && !emprestado, emprestado, ate: d?.ate ?? null, preco: p?.preco_centavos ?? PREVISTO[id], cheio: p && p.preco_cheio > p.preco_centavos ? p.preco_cheio : null, vende: !!(dados.aberto && p?.disponivel), motivo: p?.motivo ?? null, restantes: p?.restantes ?? null, limite: p?.limite ?? null, sempre: id !== CLUBE };
}
const conta = (evento, produto) => temNuvem() && import('../nuvem/uso.js').then(m => m.registra(evento, produto)).catch(() => {});
export const dia = d => new Date(d).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', timeZone: 'America/Sao_Paulo' }).replace(/^1 /, '1º ');

/* ---------- arte ---------- */
const fichas = new Map();
/** { index } quando todas as peças e o cenário liso do pacote existem de verdade; null enquanto faltar algo. */
export function arteCompleta(id) {
  if (!PRONTOS.includes(id) || !temCenario(PACOTE[id].cena)) return Promise.resolve(null); if (fichas.has(id)) return fichas.get(id);
  const p = (async () => {
    const [i, r, x, b, c] = await Promise.all([import(`../pacotes/${id}/index.js`), import(`../pacotes/${id}/roupas.js`), abreExtras(id), import(`../pacotes/${id}/pet.js`), carregaCenario(PACOTE[id].cena, { reserva: null })]);
    if (!i.default?.logo || !b.default?.pinta || c.id === 'simples') return null;
    for (const k of PACOTE[id].itens) { const s = ITEM[k].slot; if (s === 'pet' || s === 'cenario') continue; if (!r.default?.[k] && !x.default?.[k]) return null; } return { index: i.default };
  })().catch(() => null); fichas.set(id, p); p.then(v => { if (!v) setTimeout(() => fichas.delete(id), 3e4); }); return p;
}
export const pecaDe = (id, slot) => PACOTE[id].itens.find(i => ITEM[i].slot === slot);
const SOLTO = ['pet', 'cenario', 'moldura'], GESTO = ['pose', 'entrada', 'festa', 'efeito'];
/** A pessoa com o pacote por cima do que já veste: a primeira peça de cada lugar. soRoupa deixa de fora pose e efeito. */
export function equipDo(id, base = vestido(), soRoupa) { const e = { ...base }, foi = new Set(); if (soRoupa) for (const s of GESTO) delete e[s]; for (const i of PACOTE[id].itens) { const s = ITEM[i].slot; if (SOLTO.includes(s) || foi.has(s) || soRoupa && GESTO.includes(s)) continue; foi.add(s); e[s] = i; } return e; }
/** Deixa o repouso da pessoa na pose do pacote */
export async function repousa(p, idPose) { const q = idPose && await pegaPeca(idPose).catch(() => null); if (!p.acabou && p.eq.pose === idPose) p.base = q?.anim || 'parado'; }

/* ---------- fundo liso na cor suave da coleção ---------- */
const hex = c => '#' + rgb(c).map(v => v.toString(16).padStart(2, '0')).join(''), brilho = c => { const [r, g, b] = rgb(c); return r * .3 + g * .59 + b * .11; }, token = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim() || '#ffffff';
export const noEscuro = () => temaAgora() === 'escuro';
/** A cor do fundo é a mesma da capa do pacote; quem não tem capa lisa ganha a sua cor misturada no papel. No escuro, ela mergulha no fundo. */
const CAPA = { 'neon-tokyo': '#ffe3f1', 'golden-legend': '#ede3f0', 'gym-beast': '#ffebdd', 'street-kings-90': '#dfe9f7', 'space-explorer': '#c3cffb', 'dark-dimension': '#e9e0fb', 'clube-1up': '#dff2ef', 'game-room': '#dccffb' };
export const suave = pac => { const c = pac.cores, forte = brilho(c.painel) < 90 ? c.destaque : c.fundo; return noEscuro() ? hex(mistura(forte, token('--fundo'), .76)) : CAPA[pac.id] || hex(mistura(forte, token('--papel'), .78)); };
/** Cenário que é só uma cor: quem faz a sombra no chão é o Palco. x = lugar dos pés, 0 a 1; pet = distância dele. */
export const lisa = (cor, { x = .45, pet } = {}) => ({ id: ['lisa', cor, x, pet].join(), nome: '', chao: 28, x, pet, luz: () => ({ ...luzGente({ hora: 13 }) }), texto: () => noEscuro() ? 'claro' : 'escuro', nuvens: () => [], objetos: () => [], fundo(g, w, H) { g.fillStyle = cor; g.fillRect(0, 0, w, H + 400); } });
/** px por ponto de arte que cabem na caixa, em número inteiro de pontos da tela */
const escalaDe = d => { const k = devicePixelRatio || 1; return Math.max(1, Math.floor(Math.min((d.clientHeight - 24) / 139, d.clientWidth / 104, 3) * k + .02) / k); };
export const cenaLisa = (d, cor) => { const w = d.clientWidth / escalaDe(d); return lisa(cor, { x: w < 130 ? .42 : .45, pet: Math.min(54, Math.round(w * .36)) }); };
export function palcoLiso(d, cor, op) { const p = new Palco(d, { cena: cenaLisa(d, cor), ctx: ctxCena(), esc: escalaDe(d), visual: J.s.visual, ...op }), mostra = () => d.classList.remove('chegando'); d.classList.add('chegando'); p.pronto.then(mostra); setTimeout(mostra, 4000); return p; }
/** Camada de tela cheia por cima do jogo: Esc e voltar fecham, o foco fica dentro e depois volta */
export function cobre(classe, rotulo, aoFechar) {
  const volta = document.activeElement, el = h('div.tela.' + classe, { role: 'dialog', 'aria-modal': 'true', 'aria-label': rotulo, tabIndex: -1 }); let foi = false; $('#jogo').append(el);
  const c = { el, get acabou() { return foi; }, fecha(motivo) { if (foi) return; foi = true; solta(); aoFechar?.(motivo); el.remove(); if (motivo !== 'mudo') (volta?.isConnected ? volta : $('#telas [data-foco=provar]'))?.focus({ preventScroll: true }); } }, solta = camada(el, () => c.aoVoltar ? c.aoVoltar() : c.fecha()); prende(el); el.focus({ preventScroll: true }); return c;
}
/** Vulto de quem ainda está em produção: uma cor só */
function vulto(visual, cor, esc) {
  const c = h('div.vulto', { 'aria-hidden': 'true' }); carregaBoneco().then(() => { const q = boneco(visual, {}, {}), t = new Tela(q.w, q.h).ret(0, 0, q.w, q.h, cor); for (let i = 0; i < q.p.length; i++) if (!q.p[i]) t.p[i] = 0; c.append(tela(t, esc)); }).catch(() => {}); return c;
}

/* ---------- ações ---------- */
const abreProva = (id, op) => { conta('produto_experimentou', id); return import('./prova.js').then(m => m.prova(id, op)).catch(e => { console.error(e); aviso('O provador não abriu. Tente de novo.'); }); };
export const compra = (id, op) => { conta('compra_abriu', id); return import('./pagamento.js').then(m => m.paga(id, op)).catch(e => { console.error(e); aviso('A tela de compra não abriu. Nada foi cobrado.'); }); };
export function deseja(id) { const s = K.deseja(J.s, id), foi = s.desejos.includes(id); grava(s); som(foi ? 'carinho' : 'clique'); vibra(10); if (foi) conta('produto_desejou', id); le(foi ? 'Guardado na sua lista' : 'Saiu da sua lista'); return foi; }
export const desejado = id => !!J.s.desejos?.includes(id);
export const coracao = (id, depois) => h('button.redondo.cheio', { 'aria-pressed': desejado(id), 'aria-label': (desejado(id) ? 'Tirar da lista de desejos: ' : 'Pôr na lista de desejos: ') + PACOTE[id].nome, 'data-foco': 'desejo' + id, onclick: () => { deseja(id); depois?.(); } }, ic(desejado(id) ? 'coracaocheio' : 'coracao'));
/** Põe no armário de verdade tudo o que a pessoa pode usar do pacote */
export function vesteTudo(id, ids = Object.values(equipDo(id, {})).concat(PACOTE[id].pet, PACOTE[id].cena)) { let s = J.s, n = 0; for (const i of ids) { const r = K.veste(s, i, tem); if (r.ok) { s = r.save; n++; } } if (n) { grava(s); som('compra'); vibra([15, 30]); aviso('Vestido.', { acao: 'Ver', faz: () => vai('inicio') }); } return n; }
/** Preço numa linha: quanto, e por quanto tempo é da pessoa. As duas promessas nunca dizem a mesma coisa. */
export function preco(id, s = situacao(id)) {
  const nota = t => h('span.t-nota', t); if (s.meu) return h('p.preco.meu', ic('check'), h('b.t-3', 'Seu para sempre')); if (s.emprestado) return h('p.preco', h('b.t-3', id === CLUBE ? `Seu até ${dia(s.ate)}` : `Emprestado pelo clube até ${dia(s.ate)}`), id === CLUBE && nota('Não renova sozinho'));
  const fim = s.vende ? null : { esgotado: 'Esgotado', reservado: 'Vagas reservadas agora. Se alguém desistir, abre de novo', encerrado: 'Fora de venda' }[s.motivo] || 'Previsto. Em breve';
  return h('p.preco', s.vende && s.cheio && h('s.t-nota', { 'aria-label': 'Antes ' + reais(s.cheio) }, reais(s.cheio)), s.motivo !== 'esgotado' && h('b.t-2.numero', reais(s.preco)), s.sempre ? nota(fim || 'Uma vez, seu para sempre') : nota(fim ? 'por mês. ' + fim : 'por mês, não renova sozinho'));
}

/* ---------- vitrine ---------- */
const ultima = {}, ordem = [...PACOTES.filter(p => p.id !== CLUBE)].sort((a, b) => PRONTOS.includes(b.id) - PRONTOS.includes(a.id));
function vitrine(el, aba, op, viva) {
  const L = aba === 'clube' ? [PACOTE[CLUBE]] : ordem, um = L.length < 2; let i = Math.max(0, L.findIndex(p => p.id === (op.pacote || ultima[aba])));
  const trilho = h('div.trilho' + (um ? '.um' : ''), { role: 'group', 'aria-label': 'Coleções', tabIndex: um ? null : 0, onkeydown: e => { const d = { ArrowRight: 1, ArrowLeft: -1, Home: -99, End: 99 }[e.key]; if (d && !um) { e.preventDefault(); vaiPara(i + d); } } }), info = h('section.loja-info'), mais = h('div.pagina.loja-mais'), caixa = h('div.vitrine', trilho); el.append(caixa, info, mais);
  const Q = L.map((pac, k) => { const d = h('div.palco'), b = h('button.ver', { tabIndex: -1, 'aria-label': 'Experimentar ' + pac.nome, onclick: () => k === i ? experimenta() : vaiPara(k) }), q = h('div.quadro', { role: 'group', 'aria-label': `${pac.nome}, ${k + 1} de ${L.length}` }, d, b); trilho.append(q); return { pac, q, d, b, p: null, arte: PRONTOS.includes(pac.id) ? undefined : null }; });
  const alto = () => { const H = $('#telas').clientHeight || innerHeight, resto = 60 + (info.offsetHeight || 220) + 4; caixa.style.height = Math.round(Math.max(H < 520 ? 216 : 264, Math.min(um ? 380 : 560, H - resto))) + 'px'; };
  const experimenta = o => { const q = Q[i]; if (q.arte) { som('clique'); abreProva(q.pac.id, { aoFechar: pinta, ...o }); } };
  /* só a coleção da vez e as duas vizinhas existem de verdade */
  function monta(k) {
    const q = Q[k]; if (!q || q.montado) return; q.montado = true; const cor = suave(q.pac); q.q.style.background = cor;
    const obra = () => { if (q.q.querySelector('.vulto')) return; q.d.append(vulto(J.s.visual, hex(mistura(cor, token('--tinta'), noEscuro() ? .12 : .16)), escalaDe(q.d))); };
    if (q.arte === null) return obra();
    q.vai = arteCompleta(q.pac.id).then(a => { q.arte = a; if (!viva() || !q.montado) return; if (!a) { obra(); if (k === i) pinta(); return; } q.e = escalaDe(q.d); q.p = palcoLiso(q.d, cor, { equip: equipDo(q.pac.id, vestido(), true), pet: { id: q.pac.pet, estagio: 1 } }); q.p.gestos = ['aceno', 'heroi']; if (k === i) pinta(); });
  }
  const desmonta = q => { q.p?.fim(); q.p = null; q.d.replaceChildren(); q.montado = false; };
  let r1; const arruma = () => { Q.forEach((q, k) => { q.q.setAttribute('aria-hidden', k !== i); if (Math.abs(k - i) > 1 && q.montado) desmonta(q); }); monta(i); clearTimeout(r1); Promise.race([Q[i].vai, new Promise(o => setTimeout(o, 1800))]).then(() => { r1 = setTimeout(() => { if (viva()) { monta(i + 1); monta(i - 1); } }, 220); }); };
  const passo = () => Q.length > 1 ? Q[1].q.offsetLeft - Q[0].q.offsetLeft : 1; const vaiPara = n => { n = Math.max(0, Math.min(L.length - 1, n)); trilho.scrollTo({ left: n * passo(), behavior: calmo() || Math.abs(n - i) > 2 ? 'instant' : 'smooth' }); if (n !== i) muda(n); };
  function muda(n) { i = n; ultima[aba] = L[i].id; vibra(5); arruma(); pinta(); conta('produto_viu', L[i].id); le(`${L[i].nome}, ${i + 1} de ${L.length}`); }
  let quieto; trilho.addEventListener('scroll', () => { clearTimeout(quieto); quieto = setTimeout(() => { const n = Math.round(trilho.scrollLeft / passo()); if (n !== i && L[n]) muda(n); }, 90); }, { passive: true });
  const seta = (d, nome) => h('button.redondo.cheio.passa' + (d < 0 ? '.antes' : ''), { 'aria-label': nome, onclick: () => vaiPara(i + d) }, ic(d < 0 ? 'voltar' : 'seta')); if (!um) caixa.append(seta(-1, 'Coleção anterior'), seta(1, 'Próxima coleção'));

  function botoes(pac, s, obra) {
    const id = pac.id, bt = (cls, txt, onclick, mais) => h('button.botao.passo' + cls, { onclick, ...mais }, txt), prova = c => bt(c, 'Experimentar', () => experimenta(), { 'data-foco': 'provar' });
    if (obra) { const quer = desejado(id); return h('div.dupla.uma', bt('', [ic(quer ? 'check' : 'coracao'), quer ? 'Na sua lista' : 'Quero quando chegar'], () => deseja(id), { 'aria-pressed': quer, 'data-foco': 'quero' })); }
    if (s.meu || s.emprestado && id !== CLUBE) return h('div.dupla', prova(''), bt('.principal', 'Vestir tudo', () => vesteTudo(id)));
    if (s.vende) return h('div.dupla', prova('.principal'), bt('', s.emprestado ? 'Mais um mês' : id === CLUBE ? 'Assinar' : 'Desbloquear', () => { som('clique'); compra(id); })); return h('div.dupla.uma', prova('.principal'));
  }
  function pinta() {
    if (!viva()) return; const q = Q[i], pac = q.pac, s = situacao(pac.id), obra = q.arte === null, y = el.scrollTop, f = mais.querySelector('.fila')?.scrollLeft;
    for (const x of Q) x.q.querySelector('.redondo')?.remove(); if (!obra) q.q.append(coracao(pac.id));
    comFoco(() => { troca(info, h('div', h('h2.t-1', pac.nome), h('p.t-nota', pac.frase)), obra ? h('p.preco', h('span.t-nota', 'Em produção. Preço e prova chegam com a arte.')) : preco(pac.id, s), botoes(pac, s, obra)); const de = [pac.id, !!q.arte, obra, s.meu, s.emprestado, s.restantes].join(); if (mais.dataset.de !== de) { mais.dataset.de = de; troca(mais, detalhes(pac, s, obra, q, o => experimenta(o), pinta)); } });
    if (f) mais.querySelector('.fila') && (mais.querySelector('.fila').scrollLeft = f); alto(); el.scrollTop = y;
  }
  addEventListener('resize', alto); const larg = new ResizeObserver(() => { for (const q of Q) if (q.p && q.e !== escalaDe(q.d)) { desmonta(q); } trilho.scrollLeft = i * passo(); arruma(); }); pinta(); if (i) trilho.scrollLeft = i * passo(); larg.observe(caixa); arruma(); conta('produto_viu', L[i].id); const soltaTema = aoMudarTema(() => { for (const q of Q) if (q.montado) desmonta(q); arruma(); pinta(); });
  if (op.provar) arteCompleta(L[i].id).then(() => viva() && abreProva(L[i].id, { acao: op.acao, item: op.item, aoFechar: pinta }));
  return { pinta, refaz() { for (const q of Q) q.p?.veste(J.s.visual, equipDo(q.pac.id, vestido(), true), { id: q.pac.pet, estagio: 1 }); mais.dataset.de = ''; pinta(); }, pausa(v) { for (const q of Q) if (q.p) q.p.pausa = v; }, fim() { removeEventListener('resize', alto); larg.disconnect(); soltaTema(); clearTimeout(quieto); clearTimeout(r1); for (const q of Q) q.p?.fim(); } };
}

/* ---------- abaixo: o que vem, a história e o que é só daquele pacote ---------- */
const NOME_SLOT = Object.fromEntries(SLOTS), SINAL = { entrada: 'play', festa: 'play', efeito: 'estrela' };
/** Figura de uma peça no fundo liso, sem caixa */
export const figuraDe = (i, lado = 44) => SINAL[ITEM[i].slot] ? h('span.sinal', ic(SINAL[ITEM[i].slot])) : fotoItem(i, J.s.visual, { lado });
function detalhes(pac, s, obra, q, prova, pinta) {
  const itens = pac.itens.map(i => ITEM[i]), id = pac.id; let marca = null; if (q.arte) { const [w, H] = q.arte.index.tamanhoLogo || [150, 44], t = new Tela(w, H); try { q.arte.index.logo(t, 0, 0, 1); marca = tela(t, 1); marca.classList.add('letreiro'); } catch (e) { console.warn(e); } }
  return [id === CLUBE && clube(s, pinta), id === 'player-zero' && fundador(s), id === 'passe-2027' && passe(),
    h('section.secao', h('h3.t-2', 'O que vem'), obra ? h('p', itens.map(i => i.nome).join(', ') + '.') : h('div.fila', { role: 'group', 'aria-label': 'Peças' }, itens.map(i => h('button.peca', { 'aria-label': `Provar ${i.nome}, ${NOME_SLOT[i.slot]}`, onclick: () => prova({ item: i.id }) }, figuraDe(i.id), h('span.t-mini', i.nome))))),
    id !== CLUBE && h('section.secao', marca, h('p', pac.historia.join(' '))), pes()];
}
export const pes = () => h('div.loja-pe', temNuvem() && h('button.botao.texto', { onclick: () => import('./pagamento.js').then(m => m.compras()) }, 'Minhas compras'), h('button.botao.texto', { onclick: () => import('./apoio.js').then(m => m.abreApoio()) }, 'Ajude o Dev a sobreviver'));
const item = (i, a, b) => h('li.item', ic(i), h('div.meio', h('p.t-3', a), b && h('p.t-nota', b)));
function fundador(s) {
  const n = nuvem?.minhas()?.fundador?.numero; return h('section.secao', h('div', (n || s.restantes > 0) && h('p.numerao', n ? String(n).padStart(3, '0') : num(s.restantes)), h('p.t-nota.vagas', n ? 'Seu número. Ninguém mais vai ter.' : s.restantes != null ? s.restantes ? `números livres de ${num(s.limite)}. O seu sai quando o Pix cai, por ordem de chegada.` : `As ${num(s.limite)} vagas têm dono.` : 'São 500 números. Quantos restam aparece aqui quando a venda abrir.')),
    h('ul.lista', item('calendario', 'Passe 2027 incluído'), item('medalha', 'Selo permanente ao lado do nome'), item('coroa', 'Seu nome no mural', 'Só se você quiser')));
}
const MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
function passe() { const p = K.paradas(J.s); return h('section.secao', h('h3.t-2', 'Doze paradas'), h('p', 'A cada 8 dias com atividade, uma parada abre. Sem prazo.'), h('ol.paradas', { 'aria-label': `${p.abertas} de 12 abertas` }, MESES.map((m, k) => h('li.t-mini', { class: 't-mini' + (k < p.abertas ? ' foi' : '') }, h('i', k < p.abertas && ic('check')), m))), h('p.t-nota', 'Dia jogado antes da compra também conta.')); }
function clube(s, pinta) {
  const a = nuvem?.minhas()?.assinatura, mes = dados.clube && PACOTE[dados.clube.produto]; return h('section.secao', h('h3.t-2', 'O que você recebe'), h('ul.lista', item('cabide', 'O figurino da locadora', 'Roupa, pose, pet e lugar'), item('presente', mes ? mes.nome + ' emprestado' : 'Um pacote emprestado por mês', mes ? `Até ${dia(dados.clube.ate)}` : null), item('calendario', 'Não renova sozinho', 'Você escolhe todo mês. Se parar, o que é seu continua seu.')),
    s.emprestado && a && h('button.botao', { onclick: async e => { const b = e.currentTarget; b.disabled = true; try { await (a.lembrar ? nuvem.clube.parar() : nuvem.clube.retomar()); await nuvem.sincroniza(); aviso(a.lembrar ? 'Certo, não lembro mais. O que você pagou continua valendo.' : 'Combinado, eu lembro você.'); } catch (x) { aviso(x.message); } document.querySelector('.loja-mais').dataset.de = ''; pinta(); } }, a.lembrar ? 'Não me lembre de renovar' : 'Me lembre de renovar'));
}

/* ---------- moedas do jogo: tocou na peça, vestiu; o preço vira botão ---------- */
const GRUPOS = { roupas: ['torso', 'pernas', 'pes'], acessorios: ['cabelo', 'cabeca', 'rosto', 'olhos', 'pescoco', 'pulso', 'costas', 'mao', 'efeito'], pets: ['pet'], poses: ['festa', 'pose', 'entrada', 'moldura'] }, ORD = { comum: 0, incomum: 1, raro: 2, epico: 3, lendario: 4 };
const custa = i => i.via.tipo === 'loja' ? R.PRECO[i.rar] : 0, meuItem = id => J.s.inv.includes(id), usa = i => J.s.equip[i.slot] === i.id;
export const comoGanha = i => { const v = i.via; return v.tipo === 'loja' ? `${num(custa(i))} moedas` : v.tipo === 'nivel' ? `Chega no nível ${v.n}` : v.tipo === 'chefe' ? `Vença ${R.CHEFES_MES.find(c => c.id === v.id)?.nome}` : v.tipo === 'conquista' ? `Medalha ${R.CONQUISTAS.find(c => c.id === v.id)?.nome}` : v.tipo === 'evento' ? { junina: 'Jogue na Festa Junina', carnaval: 'Jogue no Carnaval', natal: 'Jogue no Natal', anonovo: 'Jogue no Ano-Novo' }[v.id] : 'Já vem com você'; };
const emUso = i => GRUPOS.poses.includes(i.slot) || i.slot === 'pet' ? 'Em uso' : 'No corpo';
let filtro = 'semana';
const emPe = matchMedia('(min-height: 700px)');   // o mesmo corte de loja.css
function moedas(el, op, viva) {
  // posta = o que está em prova, por lugar do corpo: combina à vontade, e nada disso vai para o save. ult = a última tocada, a que a faixa explica.
  const posta = {}; let ult = null, p, e = 0; if (op.item && ITEM[op.item] && !ITEM[op.item].pacote) { ult = op.item; posta[ITEM[ult].slot] = ult; }
  const palco = h('div.palco.moedas-palco'), barra = h('div.moedas-barra', { 'aria-live': 'polite' }), chips = h('div.moedas-chips'), lista = h('div.moedas-lista'), saldo = h('span.saldo.t-3'), ver = h('button.redondo.moedas-ver', { 'aria-label': 'Segure para ver sem as peças', hidden: true }, ic('comparar')); el.append(palco, barra, chips, lista); if (!VENDA) el.querySelector('.loja-topo').append(saldo);
  // Tela em pé: palco na largura toda e a pessoa no meio. Tela baixa: a pessoa de um lado e as peças do outro. Nas duas, a maior escala que cabe em pontos inteiros da tela.
  const escala = () => { const k = devicePixelRatio || 1, H = palco.clientHeight; return Math.max(1, Math.floor(Math.min(emPe.matches ? (H - 78) / 128 : (H - 16) / 137, palco.clientWidth / 70, 3) * k + .02) / k); };
  const luz = x => LUZ[x.tema] || LUZ.claro, cena = cor => emPe.matches ? { ...lisa(cor, { x: .47 }), luz, id: 'curva' + cor, chao: 10, fundo(g, w, H) { g.fillStyle = cor; g.beginPath(); g.moveTo(0, 0); g.lineTo(w, 0); g.lineTo(w, H - 16); g.quadraticCurveTo(w / 2, H + 12, 0, H - 16); g.closePath(); g.fill(); } } : { ...lisa(cor, { x: .42, pet: Math.min(33, Math.round(palco.clientWidth / e * .58 - 13)) }), luz };
  const novo = () => { p?.fim(); e = escala(); const cor = token('--azul-fundo'); p = new Palco(palco, { cena: cena(cor), ctx: ctxCena(), esc: e, chao: emPe.matches ? 10 : 14, visual: J.s.visual, equip: vestido(), pet: petAtual(), gira: true, toque(q) { if (q.eu) p.faz('aceno'); } }); palco.append(ver); if (!VENDA) corDoTopo(emPe.matches ? cor : null); mostraNele(); };
  const soltaTema = aoMudarTema(() => viva() && novo());
  function mostraNele(nova, sem) { const { pet, ...roupa } = sem ? {} : posta, i = ITEM[ult]; p.base = !sem && i?.slot === 'pose' ? i.anim : 'parado'; p.veste(J.s.visual, { ...vestido(), ...roupa }, pet ? { id: pet, estagio: 1 } : petAtual()); ver.hidden = !Object.keys(posta).length; if (nova && i?.slot === 'festa') p.comemora(i.anim); if (nova && i) p.giro = i.slot === 'costas' ? 2.6 : 0; }
  let vendo = 0; const olhaSem = on => { clearTimeout(vendo); if (viva()) mostraNele(false, on); }; ver.onpointerdown = () => { olhaSem(true); vibra(10); for (const n of ['pointerup', 'pointercancel']) addEventListener(n, () => olhaSem(false), { once: true }); }; ver.onclick = ev => { if (!ev.detail) { olhaSem(true); vendo = setTimeout(() => olhaSem(false), 1600); } }; ver.oncontextmenu = ev => ev.preventDefault();
  const marca = () => { for (const b of lista.querySelectorAll('.peca')) b.setAttribute('aria-pressed', Object.values(posta).includes(b.dataset.id)); };
  const prova = id => { const s = ITEM[id].slot; if (posta[s] === id) { delete posta[s]; ult = null; } else posta[s] = ult = id; som('clique'); vibra(8); mostraNele(true); pintaBarra(); marca(); if (ult) le(`${ITEM[id].nome}, vestido para provar`); };
  function pintaBarra() {
    const r = resumo(), i = ITEM[ult]; troca(saldo, h('span.sr', 'Suas moedas: '), ic('moeda'), num(r.moedas)); if (!i) return troca(barra, h('p.t-nota', 'Toque numa peça para provar.'), VENDA && saldo);
    const pr = custa(i), falta = pr - r.moedas, meu = meuItem(i.id), moedas = n => `${num(n)} ${n === 1 ? 'moeda' : 'moedas'}`, resta = (um, dois, n) => [`${n === 1 ? um : dois} ${num(n)}`, h('span.larga', n === 1 ? ' moeda' : ' moedas')];
    troca(barra, h('div', h('p.t-3', i.nome), h('p.t-nota', meu ? usa(i) ? emUso(i) : 'É sua' : i.via.tipo !== 'loja' ? comoGanha(i) : falta > 0 ? resta('Falta', 'Faltam', falta) : falta === 0 ? 'Dá certinho' : resta('Sobra', 'Sobram', -falta))), meu ? h('button.botao.curto', { 'data-foco': 'usar', onclick: () => { delete posta[i.slot]; if (usa(i)) { ult = null; grava(R.desequipar(J.s, i.slot).save); } else veste(i.id); som('compra'); } }, usa(i) ? 'Tirar' : 'Vestir') : i.via.tipo === 'loja' && h('button.botao.curto' + (falta > 0 ? '' : '.principal'), { 'data-foco': 'usar', 'aria-disabled': falta > 0, 'aria-label': `Comprar por ${moedas(pr)}`, onclick: () => {
      const q = R.comprar(J.s, i.id); if (!q.ok) { som('nao'); return aviso(q.motivo); } delete posta[i.slot]; grava(q.save); veste(i.id); som('compra'); vibra([15, 30]); p.comemora(); const t = fala('compra'); if (t) aviso(t, { ms: 3200 });
    } }, 'Comprar', ic('moeda'), num(pr)));
  }
  const peca = i => { const meu = meuItem(i.id), u = usa(i); return h('li', h('button.peca', { 'data-id': i.id, 'data-foco': i.id, 'aria-pressed': posta[i.slot] === i.id, 'aria-label': `${i.nome}, ${RARIDADES[i.rar]}, ${u ? emUso(i).toLowerCase() : meu ? 'é sua' : comoGanha(i)}`, onclick: () => prova(i.id) }, manequim(i.id), h('span.t-mini', u ? emUso(i) : meu ? 'Sua' : num(custa(i))))); };
  function pintaLista() {
    const r = resumo(), T = ITENS.filter(i => !i.pacote && i.via.tipo === 'loja'), semana = Math.floor(Date.now() / 6048e5), venda = T.filter(i => !meuItem(i.id)), l = filtro === 'semana' ? venda.map((i, k) => [(k * 37 + semana * 11) % 101, i]).sort((a, b) => a[0] - b[0]).slice(0, 8).map(x => x[1]) : filtro === 'cabe' ? venda.filter(i => custa(i) <= r.moedas) : T.filter(i => GRUPOS[filtro].includes(i.slot));
    const tipos = [['semana', 'Da semana'], ['cabe', 'Cabe no bolso'], ['roupas', 'Roupas'], ['acessorios', 'Acessórios'], ['pets', 'Pets'], ['poses', 'Poses']], x = chips.querySelector('.opcoes')?.scrollLeft, grade = L => h('ul.grade', [...L].sort((a, b) => meuItem(a.id) - meuItem(b.id) || ORD[a.rar] - ORD[b.rar]).map(peca));
    const fila = h('div.opcoes.rola', { role: 'group', 'aria-label': 'Mostrar' }, tipos.map(([id, n]) => h('button.opcao', { 'aria-pressed': filtro === id, 'data-foco': 'f' + id, onclick: () => { som('clique'); filtro = id; comFoco(pintaLista); lista.scrollTop = 0; } }, n)));
    // nada cabe ainda: em vez de vazio, as três que estão mais perto
    const perto = !l.length && [...venda].sort((a, b) => custa(a) - custa(b)).slice(0, 3), nota = filtro === 'cabe' && perto.length ? `Quase. A mais simples custa ${num(custa(perto[0]))}: são umas três atividades.` : 'Você já tem tudo daqui. O armário agradece.';
    troca(chips, fila); troca(lista, !l.length && h('p.t-nota', nota), l.length ? grade(l) : filtro === 'cabe' && perto.length > 0 && grade(perto), VENDA ? [h('p.t-nota.centro', 'Moeda se ganha jogando. A gente não vende.'), pes()] : h('p.t-nota.centro', 'Moeda se ganha jogando.')); fila.scrollLeft = x || 0; const q = fila.querySelector('[aria-pressed=true]').getBoundingClientRect(), v = fila.getBoundingClientRect(); if (q.right > v.right - 24 || q.left < v.left + 8) fila.scrollLeft += q.left + q.width / 2 - v.left - v.width / 2;
  }
  novo(); pintaBarra(); pintaLista(); const mede = new ResizeObserver(() => { if (viva() && escala() !== e) novo(); }), vira = () => viva() && novo(); mede.observe(palco); emPe.addEventListener('change', vira);
  return { refaz() { mostraNele(); pintaBarra(); const y = lista.scrollTop; pintaLista(); lista.scrollTop = y; }, fim() { soltaTema(); mede.disconnect(); emPe.removeEventListener('change', vira); p.fim(); } };
}

/* ---------- a tela ---------- */
let abaJa = 'pacotes'; const ABAS = [['pacotes', 'Pacotes'], ['moedas', 'Moedas'], ['clube', 'Clube']];
registra('loja', (el, op = {}) => {
  if (!VENDA) {   // qualquer caminho cai aqui, inclusive link antigo para pacote
    let acabou = false; el.classList.add('loja'); el.dataset.aba = 'moedas'; troca(el, h('div.loja-topo', h('button.redondo', { 'aria-label': 'Voltar para Personagem', onclick: () => vai('armario') }, ic('voltar')), h('h1.t-2', 'Loja'))); const m = moedas(el, op, () => !acabou);
    return { refaz: m.refaz, fim() { acabou = true; m.fim(); } };
  }
  let vivo = null, geracao = 0, acabou = false; if (op.aba) abaJa = op.aba; else if (op.pacote) abaJa = op.pacote === CLUBE ? 'clube' : 'pacotes'; el.classList.add('loja');
  function abreAba(id, op = {}) {
    abaJa = id; const g = ++geracao, viva = () => !acabou && g === geracao; vivo?.fim(); vivo = null;
    const cabo = h('div.abas', { role: 'tablist', 'aria-label': 'Loja', onkeydown: e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; const o = ABAS.map(a => a[0]); abreAba(o[(o.indexOf(abaJa) + d + 3) % 3]); el.querySelector('.abas [aria-selected=true]').focus(); } }, ABAS.map(([k, n]) => h('button', { role: 'tab', 'aria-selected': k === id, tabIndex: k === id ? 0 : -1, onclick: () => { if (k === abaJa) return el.scrollTo({ top: 0, behavior: calmo() ? 'auto' : 'smooth' }); som('clique'); abreAba(k); } }, n)));
    troca(el, h('h1.sr', 'Loja'), h('div.loja-topo', h('button.redondo', { 'aria-label': 'Voltar para Personagem', onclick: () => vai('armario') }, ic('voltar')), cabo)); el.scrollTop = 0; el.dataset.aba = id; vivo = id === 'moedas' ? moedas(el, op, viva) : vitrine(el, id, op, viva);
  }
  abreAba(abaJa, op); conta('loja_abriu'); buscaDados().then(() => !acabou && vivo?.refaz()); const volta = () => { if (!document.hidden && temNuvem()) buscaDados().then(() => !acabou && vivo?.pinta?.()); }; document.addEventListener('visibilitychange', volta);
  return { refaz: () => vivo?.refaz(), pausa: v => vivo?.pausa?.(v), aba: abreAba, fim() { acabou = true; document.removeEventListener('visibilitychange', volta); vivo?.fim(); } };
});
