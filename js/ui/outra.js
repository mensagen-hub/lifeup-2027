
import { J, R, M, h, ic, grava, hoje, contexto, desfaz, alvoCtx, sinais, visto, petAtual, refaz } from './app.js';
import { troca, aviso, calmo, le } from './base.js';
import { dentro, folha, botao, palavra, chip, linha, marcar, tom } from './pecas.js';
import { ATALHOS, avulsa, escrita, atalhoDa, foraDoPainel, painel, seisDe, fixa, deFabrica, prefere, guardada, guardaMinha, tiraMinha } from '../jogo/atalhos.js';
import { naoHoje } from '../jogo/ciclo.js';
import { nomeDaMeta, nomeDoFeito } from '../jogo/modelos.js';
import * as S from '../jogo/sugere.js';
import { procura } from '../jogo/busca.js';
import { bicho, coisa } from './palco.js';
import { registro, notaMeta, depois } from './registro.js';
import { alvoDe, verDe, tomDaArea } from './cuidados.js';
import { extenso, maiuscula } from './palavras.js';
import { som } from './som.js';

const evDe = id => J.s.eventos.find(e => e.id === `${hoje()}:${id}`), gosta = id => !!J.s.prefere?.some(a => a.id === id), noInicio = id => seisDe(J.s).find(a => a.id === id);
 
const alvoDela = a => ({ ...avulsa({ ...a, casa: !!noInicio(a.id) && !/^at-/.test(a.id) }), ...(a.gesto && { gesto: a.gesto }), ...(a.frase && { graca: a.frase }), sinais: sinais() });
const quadro = a => tom(h('span.coisa', coisa(verDe(a).coisa)), verDe(a).tom);
 
function vale(a) {
  const ev = evDe(a.id), alvo = alvoDela(a), n = ev ? ev.xp : R.valorCtx(J.s, hoje(), alvo).xp; if (n) return `${ev ? 'Valeu' : 'Vale'} ${n} XP.`; if (ev) return 'Por você.';
  const ult = a.folga > 1 && J.s.eventos.findLast(e => e.m === a.id && !e.z), faltam = ult ? a.folga - R.difDias(ult.d, hoje()) : 0; return faltam > 0 ? `Já rendeu faz pouco. O XP dela volta em ${faltam === 1 ? 'um dia' : faltam < 60 ? `${extenso(faltam)} dias` : `${extenso(Math.round(faltam / 30))} meses`}.` : 'Por você. O XP volta amanhã.';
}

 
export function ficha(a, faz, { pergunta } = {}) {
  const dela = /^eu-/.test(a.id), pinta = () => {
    const ev = evDe(a.id); f.troca({ corpo: [h('p', a.frase || a.desc || 'Do seu jeito.'), a.desc && a.frase && h('p.nota', a.desc), h('p.nota', vale(a))], acoes: [
      ev ? botao('Desfazer', () => { desfaz(ev.id); f.fecha(); }, '.segundo') : botao(pergunta ? 'Foi isso' : 'Fiz isso', () => depois(f, () => faz(alvoDela(a)))),
      h('div.saidas', palavra([ic('estrela', 'p'), gosta(a.id) ? 'Nas favoritas' : 'Favoritar'], () => { som('clique'); grava(prefere(J.s, a), true); le(gosta(a.id) ? 'Guardada nas favoritas.' : 'Saiu das favoritas.'); pinta(); f.el.querySelector('[data-foco=gosta]')?.focus({ preventScroll: true }); }, { 'aria-pressed': String(gosta(a.id)), 'data-foco': 'gosta' }),
        palavra(noInicio(a.id) ? 'Tirar do Início' : 'Pôr no Início', () => depois(f, () => noInicio(a.id) ? trocaLugar(a.id) : qualLugar(a)), { 'data-foco': 'fixa' }), palavra('Virar meta', () => depois(f, () => viraMeta(a)), { 'data-foco': 'meta' }),
        dela && J.s.minhas?.some(x => x.id === a.id) && palavra('Apagar', () => { const antes = J.s; f.fecha(); grava(tiraMinha(J.s, a.id)); aviso(`${a.nome} saiu da lista. O que você fez fica.`, { acao: 'Desfazer', faz: () => grava({ ...J.s, minhas: antes.minhas, prefere: antes.prefere }) }); }))] }); };
  const f = folha({ titulo: a.nome, quem: coisa(verDe(a).coisa), corpo: null, aoFechar: () => aoMexer?.() }); pinta(); return f;
}
let aoMexer = null;   
async function viraMeta(a) {
  const m = await import('./meta.js'), ritmo = !a.folga || a.folga < 3 ? { tipo: 'semana', vezes: 3 } : a.folga < 14 ? { tipo: 'semana', vezes: 1 } : a.folga < 80 ? { tipo: 'periodo', meses: 1, vezes: 1 } : { tipo: 'periodo', meses: 12, vezes: a.folga > 300 ? 1 : 2 };
  const nova = { ...m.metaDe({ nome: a.nome, cat: a.cat, freq: ritmo, dif: a.xp >= 30 ? 3 : 2, tag: a.tag }), ref: null }; m.formMeta(nova, x => { grava({ ...J.s, metas: [...J.s.metas, x] }); som('compra'); aviso(`${nomeDaMeta(x)} virou meta.`, { tipo: 'bom' }); aoMexer?.(); }, true);
}

 
const poe = (lugar, a) => { const antes = J.s.atalhos; grava(fixa(J.s, lugar, a)); som('compra'); aviso(`${maiuscula(a.nome)} está no Início.`, { acao: 'Desfazer', tipo: 'bom', faz: () => { const { atalhos: _, ...s } = J.s; grava(antes ? { ...s, atalhos: antes } : s); } }); aoMexer?.(); };
function qualLugar(a) {
  const f = folha({ titulo: 'No lugar de qual?', corpo: [h('p.nota', 'O Início tem sempre seis. O que sair continua aqui.'), h('ul.lista', seisDe(J.s).map((x, i) => h('li', h('button.linha', { 'data-foco': 'lugar' + i, onclick: () => depois(f, () => poe(i, a)) }, quadro(x), h('span.meio', h('span.t3', verDe(x).nome))))))], acoes: palavra('Agora não', () => f.fecha()) }); return f;
}
 
export function trocaLugar(id) { const i = seisDe(J.s).findIndex(a => a.id === id); if (i < 0) return null; return outraAtividade(null, { escolhe: a => poe(i, a), sai: seisDe(J.s)[i] }); }
function osSeis() {
  const f = folha({ titulo: 'Seis no Início', corpo: h('ul.lista', seisDe(J.s).map(x => { const v = verDe(x); return h('li', h('button.linha', { 'data-foco': 'seis-' + x.id, 'aria-label': `Trocar ${v.nome}`, onclick: () => depois(f, () => trocaLugar(x.id)) }, quadro(x), h('span.meio', h('span.t3', v.nome)), ic('trocar', 'p'))); })), acoes: J.s.atalhos ? palavra('Voltar aos de sempre', () => { const antes = J.s.atalhos; f.fecha(); grava(deFabrica(J.s)); aviso('Os seis de sempre voltaram.', { acao: 'Desfazer', faz: () => grava({ ...J.s, atalhos: antes }) }); }) : null }); return f;
}

 
export function doObjeto(q, faz) {
  const l = S.doObjeto(q.faz || q.id, J.s, contexto()); if (!l.length) return null; const uma = a => { const ev = evDe(a.id); return linha(a.nome, { nota: ev && 'Já está na conta de hoje', abre: () => depois(f, () => ficha(a, faz)), at: { 'data-foco': 'n' + a.id }, fim: marcar((ev ? 'Desfazer: ' : 'Concluir: ') + a.nome, ev, () => { if (ev) { desfaz(ev.id); f.fecha(); } else depois(f, () => faz(alvoDela(a))); }, { 'data-foco': 'm' + a.id }) }); };
  const f = folha({ titulo: 'Fez alguma destas?', corpo: h('ul.lista', l.map(a => h('li', uma(a)))), acoes: palavra('Outra coisa', () => depois(f, () => outraAtividade(faz))) }); return f;
}

 
 
function cria(nome, usa, so) {
  const [perto] = nome ? procura(nome, { n: 1 }) : []; let area = perto?.a.area || 'lazer'; const ordem = [S.areaDe(area), ...S.AREAS.filter(a => a.id !== area)]; const n = h('input', { maxLength: 60, value: nome || '', placeholder: 'Tocar pandeiro', autocomplete: 'off', enterKeyHint: 'done', 'data-foco': 'nome-minha' }), erro = h('p.recado', { role: 'alert', hidden: true }, 'Escreva o que é.'), l = h('div.chips.areas-chips', { role: 'radiogroup', 'aria-label': 'Área' });
  const pinta = () => { const foco = l.contains(document.activeElement); troca(l, ordem.map(a => chip(a.nome, () => { som('clique'); area = a.id; pinta(); }, '', { role: 'radio', 'aria-checked': String(area === a.id), tabindex: area === a.id ? 0 : -1 }))); if (foco) l.querySelector('[aria-checked=true]').focus({ preventScroll: true }); }; pinta();
  l.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return; e.preventDefault(); const i = ordem.findIndex(a => a.id === area); area = ordem.at((i + d) % ordem.length).id; l.querySelector('[aria-checked=true]').focus(); pinta(); });
  const ok = (fica = usa) => { const t = escrita(n.value); if (!t) { erro.hidden = false; return n.focus(); } const q = S.areaDe(area), a = { id: t.id, nome: t.nome, feito: t.nome, area, ic: q.ic, coisa: q.coisa, cat: q.c, xp: 10, folga: 1 }; depois(f, () => { grava(guardaMinha(J.s, a), true); som('compra'); fica(a); }); };
  n.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); ok(); } }); const f = folha({ titulo: 'Criar atividade', corpo: [h('label.campo', h('span', 'O que é?'), n, erro), h('p.t3.sobre-area', 'Onde ela mora?'), l], acoes: so ? [botao('Guardar e concluir', () => ok()), palavra('Só guardar', () => ok(so), { 'data-foco': 'so-guarda' })] : botao('Guardar', () => ok()), foco: 'input' }); return f;
}

 
function quemMora(pinta) {
  const v = J.s.config.vida, tem = new Set(v ?? []), poeVida = l => { grava({ ...J.s, config: { ...J.s.config, vida: l } }, true); som('clique'); pinta(); }, resto = () => (J.s.config.vida ?? []).filter(x => !['cao', 'gato', 'pet'].includes(x)), alterna = id => { const n = new Set((J.s.config.vida ?? []).filter(x => ['cao', 'gato', 'pet'].includes(x))); n.has(id) ? n.delete(id) : n.add(id); poeVida([...resto(), ...n]); };
  return h('div.quem-mora', h('p.t3', 'Quem mora com você?'), h('div.chips', [['cao', 'Cachorro'], ['gato', 'Gato'], ['pet', 'Outro bicho']].map(([id, n]) => chip(n, () => alterna(id), '', { 'aria-pressed': String(tem.has(id)), 'data-foco': 'mora-' + id })), chip('Nenhum', () => poeVida(resto()), '', { 'aria-pressed': String(!!v && !['cao', 'gato', 'pet'].some(x => tem.has(x))), 'data-foco': 'mora-nao' })), h('p.nota', 'Aqui é o bicho de verdade. O do jogo você chama tocando nele.'));
}

 
export async function outraAtividade(faz, op = {}) {
  const escolhe = op.escolhe, dia = hoje(); let sug = null, vistas = [], todas = false, jaFoi = false, indo = false; const cx = h('div.miolo-outra'), achou = h('div.achou', { hidden: true }), anterior = aoMexer;
  
  const fecha = () => { for (const t of [...abertas]) t.fecha('mudo'); j.fecha(); }, abertas = [], fez = (alvo, b) => { if (indo) return; indo = true; b?.setAttribute('aria-pressed', 'true'); setTimeout(() => { fecha(); faz(alvo); }, b && !calmo() ? 280 : 0); }, usa = (a, b) => { if (escolhe) { if (indo) return; indo = true; fecha(); escolhe(a); } else fez(alvoDela(a), b); };
  const soGuarda = !escolhe && (() => { aviso('Guardada nas suas atividades.', { tipo: 'bom' }); pinta(); });
  const abreFicha = a => { som('clique'); ficha(a, alvo => fez(alvo)); };
   
  const uma = (a, { nota, onde = '' } = {}) => {
    if (escolhe) return h('button.linha', { 'data-foco': `e${onde}${a.id}`, disabled: !!noInicio(a.id), onclick: () => { som('clique'); usa(a); } }, quadro(a), h('span.meio', h('span.t3', a.nome), noInicio(a.id) && h('span.mini', 'Já está no Início')));
    const ev = evDe(a.id); return linha(a.nome, { nota, abre: () => abreFicha(a), at: { 'data-foco': `n${onde}${a.id}` }, fim: marcar((ev ? 'Desfazer: ' : 'Concluir: ') + a.nome, ev, e => { if (ev) { desfaz(ev.id); pinta(); } else usa(a, e.currentTarget); }, { 'data-foco': `m${onde}${a.id}` }) });
  };
  const ul = l => h('ul.lista', l.map(x => h('li', x))), bloco = (t, lado, l) => l.length > 0 && h('section', h('div.seclinha', h('h2.t2', t), lado), ul(l));

   
  const pref = h('span', 'Hoje eu também'), campo = h('textarea', { placeholder: escolhe ? 'Procurar atividade' : 'liguei pra vó', maxLength: 60, rows: 1, 'aria-label': escolhe ? 'Procurar atividade' : 'Hoje eu também: escreva o que você fez, ou procure', enterKeyHint: escolhe ? 'search' : 'done', autocomplete: 'off', 'data-foco': 'escreve' }), rotulo = h('label.tambem' + (escolhe ? '.procura' : ''), !escolhe && pref, campo), conta = h('p.sr', { role: 'status' });
  const minhas = () => J.s.minhas ?? [], acha = () => procura(campo.value, { minhas: minhas().map(a => ({ ...a, busca: '' })), n: 6 }).map(r => ({ ...r, a: S.pronta(r.a) }));
  const anota = () => { const a = escrita(campo.value); if (!a) return campo.focus(); if (escolhe) return cria(campo.value.trim(), usa); if (evDe(a.id)) return aviso('Essa já está na conta de hoje.'); fez({ ...a, sinais: sinais() }); };
  const manda = () => { if (!campo.value.trim()) return campo.focus(); const [r] = acha(); if (!r?.certo) return anota(); if (escolhe) return usa(r.a); som('clique'); campo.blur(); ficha(r.a, alvo => fez(alvo), { pergunta: true }); };
  function busca() {
    const v = campo.value.trim(); campo.style.height = 'auto'; campo.style.height = campo.scrollHeight + 'px'; achou.hidden = v.length < 2; cx.hidden = v.length >= 2; if (v.length < 2) { conta.textContent = ''; return; }
    const l = acha(); conta.textContent = l.length ? `${maiuscula(extenso(l.length))} ${l.length === 1 ? 'parecida' : 'parecidas'}.` : 'Nenhuma parecida. Dá para anotar do seu jeito.';
    troca(achou, l.length > 0 && ul(l.map((r, i) => uma(r.a, { nota: r.certo && !i && 'Foi essa?', onde: 'b' }))), h('button.linha.do-meu', { 'data-foco': 'domeu', onclick: anota }, h('span.mais', ic('mais')), h('span.meio', h('span.t3', escolhe ? `Criar “${v}”` : `Anotar “${v}”`), h('span.nota', 'Do seu jeito, com as suas palavras'))));
  }
  campo.addEventListener('input', busca); campo.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); manda(); } if (e.key === 'Escape' && campo.value) { e.preventDefault(); e.stopPropagation(); campo.value = ''; busca(); } });
  const forma = h('form', { role: 'search', onsubmit: e => { e.preventDefault(); manda(); } }, rotulo, conta);

   
  function abreArea(q) {
    som('clique'); const corpo = h('div'), monta = () => { const foco = document.activeElement?.dataset?.foco, l = [...minhas().filter(a => a.area === q.id), ...S.daArea(q.id, J.s, contexto())]; troca(corpo, q.id === 'pets' && !escolhe && quemMora(monta), l.length ? ul(l.map(a => uma(a, { onde: 'a' }))) : h('p.nota.vazio', 'Nada por aqui agora.'), h('div.no-centro', palavra([ic('mais', 'p'), 'Criar outra'], () => { som('clique'); cria('', usa, soGuarda); }))); if (foco) corpo.querySelector(`[data-foco="${CSS.escape(foco)}"]`)?.focus({ preventScroll: true }); };
    const t = dentro({ titulo: q.nome, corpo, aoFechar: () => { abertas.splice(abertas.indexOf(t), 1); telas.delete(monta); } }); abertas.push(t); telas.add(monta); monta(); return t;
  }
  const telas = new Set();

  function pinta() {
    const ctx = contexto(), foco = document.activeElement?.dataset?.foco, fora = naoHoje(J.s, dia), ms = escolhe ? [] : R.missoesHoje(J.s, dia).filter(m => !m.feita && !m.longe && !fora.includes(m.meta.id)), soltas = foraDoPainel(ms, J.s), metas = [...soltas, ...ms.filter(m => !soltas.includes(m))], feitas = J.s.eventos.filter(e => e.d === dia), ferias = R.emFerias(J.s, dia);
    const nome = m => nomeDaMeta(m.meta), cuidado = m => { const id = atalhoDa(m.meta); return id && painel(J.s, dia, R.missoesHoje(J.s, dia)).find(a => a.id === id); };
    const L = metas.map(m => linha(nome(m), { nota: notaMeta(m), abre: () => { som('clique'); registro(m, cuidado(m), alvo => fez(alvo)); }, at: { 'data-foco': 'n' + m.meta.id }, fim: marcar('Concluir: ' + nome(m), false, e => fez(alvoDe(m.meta), e.currentTarget), { 'data-foco': 'm' + m.meta.id }) }));
    
    const sp = !escolhe && !ferias && M.surpresa(ctx, J.s), rara = sp && !evDe(sp.id) && J.s.visto.naoSp !== dia + sp.id; if (!sug || evDe(sug.id)) sug = escolhe || ferias ? null : S.paraHoje(J.s, ctx, 1, vistas)[0] ?? null;
    const pet = petAtual(), ideia = (rara || sug) && h('section.ideia', { 'aria-label': rara ? 'Uma ideia só de hoje' : 'Uma ideia para agora' }, h('div.balao.dela', h('span.nota', rara ? 'Uma ideia só de hoje' : S.convite(sug, J.s, ctx)), h('p.t3', rara ? sp.nome : sug.nome), h('div.chips', chip('Fiz', () => fez(rara ? alvoCtx(sp) : alvoDela(sug)), '.agir', { 'data-foco': 'ideia', 'aria-label': 'Fiz: ' + (rara ? sp.nome : sug.nome) }), chip(rara ? 'Hoje não' : 'Outra', () => { som('clique'); if (rara) visto({ naoSp: dia + sp.id }); else { vistas = [...vistas, sug.id].slice(-40); sug = null; } pinta(); }, '.leve', { 'data-foco': 'outra-ideia', ...(!rara && { 'aria-label': 'Outra ideia' }) }))), h('span.bicho', { 'aria-hidden': 'true' }, bicho(pet?.id || 'caramelo')));
    const fav = (J.s.prefere ?? []).toReversed(), suas = [...fav, ...S.recentes(J.s, 8), ...minhas().toReversed()].filter((a, i, l) => l.findIndex(x => x.id === a.id) === i && !(rara ? false : sug?.id === a.id)), nS = todas === 'suas' ? suas.length : fav.length > 3 ? 5 : 3;
    const areas = S.areasDela(J.s), nA = todas === 'areas' ? areas.length : 6, deSempre = escolhe ? ATALHOS.filter(a => !noInicio(a.id)) : [];
    troca(cx, bloco('Suas metas de hoje', null, L.slice(0, todas === 'metas' ? L.length : 3)), L.length > 3 && todas !== 'metas' && h('div.no-centro', palavra(`Ver as ${extenso(L.length)}`, () => { som('clique'); todas = 'metas'; pinta(); }, { 'data-foco': 'mais-metas' })), ideia, bloco('Os de sempre', null, deSempre.map(a => uma(a))),
      bloco(fav.length ? 'Favoritas e recentes' : 'Recentes', suas.length > nS && palavra('Ver todas', () => { som('clique'); todas = 'suas'; pinta(); }, { 'data-foco': 'mais-suas' }), suas.slice(0, nS).map(a => uma(a, { onde: 's' }))),
      h('section', h('div.seclinha', h('h2.t2', 'Por área'), nA < areas.length && palavra('Ver todas', () => { som('clique'); todas = 'areas'; pinta(); cx.querySelectorAll('.area')[6]?.focus({ preventScroll: true }); }, { 'data-foco': 'mais-areas' })), h('div.areas', areas.slice(0, nA).map(q => tom(h('button.area', { 'data-foco': 'area-' + q.id, onclick: () => abreArea(q) }, h('span.coisa', coisa(q.coisa)), h('span', q.nome)), tomDaArea(q.id))))),
      h('div.saidas.outras-saidas', palavra([ic('mais', 'p'), 'Criar atividade'], () => { som('clique'); cria('', usa, soGuarda); }, { 'data-foco': 'cria' }), !escolhe && palavra([ic('trocar', 'p'), 'Mudar os seis do Início'], () => { som('clique'); osSeis(); }, { 'data-foco': 'seis' })),
      !escolhe && feitas.length > 0 && h('section', h('button.ja-foi', { 'aria-expanded': String(jaFoi), 'data-foco': 'jafoi', onclick: () => { som('clique'); jaFoi = !jaFoi; pinta(); } }, `Já fiz (${feitas.length})`, ic('baixo', 'p')), jaFoi && ul(feitas.map(e => { const n = nomeDoFeito(e) || nomeDaMeta(J.s.metas.find(m => m.id === e.m)) || 'Atividade'; return linha(n, { fim: chip('Desfazer', () => { desfaz(e.id); pinta(); }, '.leve', { 'aria-label': `Desfazer: ${n}` }) }); }))));
    if (foco && foco !== 'escreve') cx.querySelector(`[data-foco="${CSS.escape(foco)}"]`)?.focus({ preventScroll: true });
  }
  aoMexer = () => { if (!j.el.isConnected) return; pinta(); if (!achou.hidden) busca(); for (const t of telas) t(); };
  
  const j = dentro({ titulo: escolhe ? 'O que entra no Início?' : 'Outra atividade', corpo: [forma, achou, cx], aoFechar: () => { aoMexer = anterior; if (anterior) anterior(); refaz(); } }); pinta(); busca();
  if (!escolhe) { const w = pref.offsetWidth; if (w > rotulo.clientWidth * .54)   rotulo.classList.add('solta'); else campo.style.textIndent = w + 9 + 'px'; busca(); } return j;
}
