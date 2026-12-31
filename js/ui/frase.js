
import { h, ic, R, E } from './app.js';
import { troca, le } from './base.js';
import { folha, botao, palavra, selo, tom, num } from './pecas.js';
import { CATEGORIAS, MODELOS, acaoDaMeta } from '../jogo/modelos.js';
import { MOMENTOS, leveDe, momentoDe } from '../jogo/ciclo.js';
import { atalhoDa } from '../jogo/atalhos.js';
import { CUIDADO } from './cuidados.js';
import { coisa } from './palco.js';
import { L7, D7, freqTexto } from './frequencia.js';
import { minuscula } from './palavras.js';
import { som } from './som.js';
import { estilo } from './estilo.js';
await Promise.all([estilo('pecas'), estilo('evolucao')]);

export { L7, D7, freqTexto } from './frequencia.js';
export const MES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
export const porExtenso = d => `${+d.slice(8)} de ${MES[+d.slice(5, 7) - 1]}`;
const CURTO = { saber: 'Aprender', grana: 'Dinheiro', bem: 'Mente', viver: 'Viver', livre: 'Em casa' }, OBJ = { saude: 'area-saude', saber: 'area-aprender', grana: 'area-dinheiro', carreira: 'area-carreira', viver: 'area-viver', bem: 'area-mente', livre: 'area-livre' }, DE = { saude: 'de saúde', saber: 'de aprender', grana: 'de dinheiro', carreira: 'de carreira', bem: 'da mente', viver: 'de viver', livre: 'de casa' };
export const nomeDaArea = c => CURTO[c.id] || c.nome, objetoDaArea = id => OBJ[id] || 'ecobag', areas = () => CATEGORIAS.filter(c => c.id !== 'livre');
const cuidadoDa = m => CUIDADO[atalhoDa({ ...m, tag: m.tag ?? MODELOS.find(x => x.id === m.ref)?.tag })];
 
export const tomDe = m => cuidadoDa(m)?.coisa;
 
export const objetoDe = m => tomDe(m) || objetoDaArea(m.cat || m.c);
 
export const quadroDe = m => { const e = h('span.coisa', coisa(objetoDe(m))), t = tomDe(m); return t ? tom(e, t) : e; };
 
const chaves = t => t.toLowerCase().split(/[^\p{L}]+/u).filter(p => p.length > 2);
export const mesmaIdeia = m => { const k = chaves(m.missao); return chaves(m.nome).some(p => k.includes(p)); };
 
export const ALVO = 'md-tresmetas';
 
const POUSA = { mov: [.2, .76], agua: [.08, .4], sono: [.09, .4], comida: [.11, .7], mente: [.12, .6], cuidado: [.08, .36], 'area-aprender': [.16, .74], 'area-dinheiro': [.12, .46], 'area-carreira': [.13, .7], 'area-viver': [.05, .34], 'area-livre': [.15, .68], geladeira: [.13, .46], [ALVO]: [.1, .5] };
 
export function pedestal(id) { const peca = h('span.ev-peca'), el = h('div.ev-pedestal', { 'aria-hidden': 'true' }, h('span.disco', h('i.contato')), peca), poe = k => { const [f, l] = POUSA[k] || [.11, .6]; el.style.cssText = `--f:${f};--l:${l}`; troca(peca, coisa(k)); }; poe(id); return { el, peca, poe }; }
const ESFORCO = ['moleza', 'tranquila', 'puxada', 'difícil'], PESO = ['Sai sem pensar', 'Pede vontade', 'Mexe com a agenda', 'Custa de verdade'];   
 
const CEU = { acordar: ['amanhecer', 30, 78], cafe: ['manha', 34, 44], almoco: ['tarde', 50, 26], tarde: ['tarde', 68, 46], casa: ['porsol', 72, 76], jantar: ['noite', 66, 34], dormir: ['madrugada', 40, 30] };
const ceuzinho = id => { const c = CEU[id]; return c ? h('i.ev-ceu', { 'data-hora': c[0], style: `--x:${c[1]}%;--y:${c[2]}%` }) : h('i.ev-ceu.livre', ic('relogio')); };

 
const abre = (titulo, x, corpo, acoes) => folha({ titulo, quem: coisa(objetoDe(x)), corpo, acoes });
 
const lista1 = (op, agora, faz) => h('div.lista.ev-momentos', { role: 'group' }, op.map(o => h('button.linha', { 'aria-pressed': String(o.id === agora), onclick: () => { som('clique'); faz(o.id); } }, o.antes, h('span.meio', h('span.t3', o.nome), o.nota && h('span.mini', o.nota)), h('span.ev-fim', o.id === agora && selo()))));
const campo = (rotulo, at) => { const i = h('input', { autocomplete: 'off', ...at }); return { i, el: h('label.campo', h('span', rotulo), i) }; };
const texto = (titulo, rotulo, at, x, ok, vazio) => { const c = campo(rotulo, { maxLength: 40, enterKeyHint: 'done', ...at, onkeydown: e => e.key === 'Enter' && !e.isComposing && pronto() }), pronto = () => { const v = E.texto(c.i.value, at.maxLength || 40); if (!v && !vazio) { som('nao'); return c.i.focus(); } som('clique'); f.fecha(); ok(v); }, f = abre(titulo, x, c.el, botao('Pronto', pronto)); c.i.focus({ preventScroll: true }); };
 
const RITMOS = [['semana', 'Semana', [['semana', 'Quantas vezes'], ['dias', 'Dias certos']]], ['mes', 'Mês', [['p1', 'Quantas vezes'], ['venc', 'Vencimento']]], ['ano', 'Ano', [['p12', 'No ano'], ['p6', 'Semestre'], ['p3', 'Trimestre']]], ['solta', 'Sem data', [['livre', 'Quando der'], ['unica', 'Uma vez só']]]];
const jeitoDe = f => f.tipo === 'periodo' ? 'p' + f.meses : f.tipo, NASCE = j => j === 'semana' ? { tipo: j, vezes: 3 } : j === 'dias' ? { tipo: j, dias: [1, 3, 5] } : j === 'venc' ? { tipo: j, dia: 10 } : j[0] === 'p' ? { tipo: 'periodo', meses: +j.slice(1), vezes: 1 } : { tipo: j }, VEZES = 20;   
const DIZ = { livre: 'Sem dia e sem conta. Fica à mão para quando acontecer.', unica: 'Fez uma vez, está feita.' };
function quando(x, ok) {
  let fr = structuredClone(x.freq); const lembra = {}, ultimo = {}, cx = h('div.ev-ritmo');   
  const vai = j => { if (j !== jeitoDe(fr)) { lembra[jeitoDe(fr)] = fr; fr = lembra[j] || NASCE(j); } }, muda = (faz, foco) => { som('clique'); faz(); pinta(foco); le(freqTexto(fr)); };
  const n = (t, on, faz, rotulo, k) => h('button', { 'aria-pressed': String(on), 'aria-label': rotulo, 'data-foco': 'q' + k, onclick: () => muda(faz, 'q' + k) }, t);
  const setas = e => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return; e.preventDefault(); const l = [...e.currentTarget.children]; l[(l.indexOf(document.activeElement) + d + l.length) % l.length].click(); };
  const passo = (d, ic1, rotulo) => { const v = fr.vezes + d, fim = v < 1 || v > VEZES; return h('button', { 'aria-label': rotulo, 'aria-disabled': String(fim), 'data-foco': 'q' + ic1, onclick: () => fim ? som('nao') : muda(() => { fr.vezes = v; }, 'q' + ic1) }, ic(ic1)); };
  const numero = () => fr.tipo === 'semana' ? h('div.ev-sete', { role: 'group', 'aria-label': 'Quantas vezes por semana' }, [1, 2, 3, 4, 5, 6, 7].map(k => n(String(k), fr.vezes === k, () => { fr.vezes = k; }, freqTexto({ tipo: 'semana', vezes: k }), k)))
    : fr.tipo === 'dias' ? h('div.ev-sete', { role: 'group', 'aria-label': 'Em que dias' }, [1, 2, 3, 4, 5, 6, 0].map(k => n(L7[k][0].toUpperCase(), fr.dias.includes(k), () => { const d = fr.dias.includes(k) ? fr.dias.filter(q => q !== k) : [...fr.dias, k].sort(); if (d.length) fr.dias = d; }, D7[k], 'd' + k)))
    : fr.tipo === 'periodo' ? [h('div.ev-vezes', { role: 'group', 'aria-label': 'Quantas vezes' }, passo(-1, 'menos', 'Uma vez a menos'), h('p', num(String(fr.vezes)), h('span', `${fr.vezes === 1 ? 'vez' : 'vezes'} por ${{ 1: 'mês', 3: 'trimestre', 6: 'semestre', 12: 'ano' }[fr.meses]}`)), passo(1, 'mais', 'Uma vez a mais')), h('p.nota', 'Vale em qualquer dia. Vem para a frente nos últimos dez.')]
    : fr.tipo === 'venc' ? [h('div.ev-sete.ev-trinta', { role: 'group', 'aria-label': 'Dia do vencimento' }, Array.from({ length: 31 }, (_, i) => n(String(i + 1), fr.dia === i + 1, () => { fr.dia = i + 1; }, freqTexto({ tipo: 'venc', dia: i + 1 }), 'v' + (i + 1)))), h('p.nota', fr.dia > 28 ? 'Em mês curto, vale o último dia.' : 'Vem para a frente cinco dias antes.')]
    : h('p.nota', DIZ[fr.tipo]);
  const pinta = foco => {
    const jeito = jeitoDe(fr), [aba, , jeitos] = RITMOS.find(r => r[2].some(q => q[0] === jeito)); ultimo[aba] = jeito;
    troca(cx, h('div.regua', { role: 'tablist', 'aria-label': 'De quanto em quanto tempo', onkeydown: setas }, RITMOS.map(([id, t, js]) => h('button', { role: 'tab', 'aria-selected': String(id === aba), tabIndex: id === aba ? 0 : -1, 'data-foco': 'q' + id, onclick: () => muda(() => vai(ultimo[id] || js[0][0]), 'q' + id) }, t))),
      h('div.etiquetas.ev-jeitos', { role: 'group', 'aria-label': 'Como' }, jeitos.map(([id, t]) => n(t, id === jeito, () => vai(id), null, 'j' + id))), h('div.ev-numero', numero()));
    if (foco) cx.querySelector(`[data-foco="${foco}"]`)?.focus({ preventScroll: true });
  }; pinta(); const f = abre('Que ritmo?', x, cx, botao('Pronto', () => { som('clique'); f.fecha(); ok({ freq: fr }); }));
}
 
export function escolhe(parte, x, ok) {
  som('clique'); const ja = v => { f.fecha(); ok(v); }; let f;
  if (parte === 'freq') return quando(x, ok);
  if (parte === 'nome') return texto('O que é?', 'Você vai', { maxLength: 60, value: x.nome, placeholder: 'Tocar violão' }, x, v => ok({ nome: v }));
  if (parte === 'leve') return texto('No dia difícil', 'Um pedaço pequeno já vale', { maxLength: 40, value: x.leve || '', placeholder: leveDe(x) }, x, v => ok({ leve: v || undefined }), true);
  if (parte === 'momento') { f = abre('Qual é a boa hora?', x, lista1([...MOMENTOS, { id: 'livre', nome: 'Qualquer hora' }].map(k => ({ ...k, antes: ceuzinho(k.id) })), momentoDe(x)?.id || 'livre', v => ja({ momento: v }))); return; }
  if (parte === 'cat') { f = abre('É de quê?', x, h('div.ev-areas', [...areas(), CATEGORIAS.find(c => c.id === 'livre')].map(c => h('button.opcao', { 'aria-pressed': String(c.id === x.cat), onclick: () => { som('clique'); ja({ cat: c.id }); } }, coisa(objetoDaArea(c.id)), h('span', nomeDaArea(c)), c.id === x.cat && selo())))); return; }
  if (parte === 'dif') { f = abre('Dá quanto trabalho?', x, lista1(ESFORCO.map((n, i) => ({ id: i + 1, nome: n[0].toUpperCase() + n.slice(1), nota: PESO[i] })), x.dif, v => ja({ dif: v }))); return; }
  if (parte === 'total') {
    const a = campo('Quanto no ano?', { type: 'number', min: 1, max: 99999, inputMode: 'numeric', value: x.total ?? '', placeholder: '100' }), b = campo('De quê?', { maxLength: 20, value: x.unidade || '', placeholder: 'treinos' }), vai = () => { const t = Math.min(99999, Math.round(+a.i.value)); som('clique'); ja({ total: t > 0 ? t : null, unidade: E.texto(b.i.value, 20) }); };
    f = abre('Até onde?', x, h('div.ev-par', a.el, b.el), [botao('Pronto', vai), x.total > 0 && palavra('Sem número, o quanto der', () => { som('clique'); ja({ total: null }); })]); return;
  }
  if (parte === 'prazo') { const a = campo('Último dia', { type: 'date', value: x.prazo || '', min: '2026-12-01', max: '2028-12-31' }); f = abre('Até quando?', x, a.el, [botao('Pronto', () => { som('clique'); ja({ prazo: a.i.value || null }); }), x.prazo && palavra('Sem data', () => { som('clique'); ja({ prazo: null }); })]); return; }
  if (parte === 'lembrete') { const a = campo('Que horas?', { type: 'time', value: x.lembrete || momentoDe(x)?.hora || '09:00' }); f = abre('Lembrete', x, h('div.campo', a.el, h('p.recado', 'Vai para a agenda do celular quando você puser as metas nela.')), [botao('Pronto', () => { som('clique'); ja({ lembrete: a.i.value || null }); }), x.lembrete && palavra('Sem lembrete', () => { som('clique'); ja({ lembrete: null }); })]); }
}

 
const ehVerbo = n => /^\p{L}*([aei]r|[oô]r)$/iu.test(n.split(' ')[0]), RESTO = n => /^ir\s+\S/i.test(n) ? n.replace(/^ir\s+/i, '') : minuscula(n);
 
export function frase(qual, x, muda) {
  const p = (id, t, rotulo, vazia) => h('button' + (vazia ? '.ev-vazia' : ''), { 'data-foco': 'fr-' + id, 'aria-haspopup': 'dialog', 'aria-label': `${t}. Mudar ${rotulo}`, onclick: () => escolhe(id, x, muda) }, t), hora = momentoDe(x), ir = /^ir\s/i.test(x.nome);
  const vezes = h('span.ev-junto', p('freq', freqTexto(x.freq), 'quando'), ','), quandoE = h('span.ev-junto', x.freq.tipo === 'livre' && hora && 'melhor ', p('momento', hora ? minuscula(hora.nome) : 'a qualquer hora', 'a hora'), '.'), dificil = ['No dia difícil, vale ', p('leve', minuscula(leveDe(x)), 'a versão leve'), '.'], unica = x.freq.tipo === 'unica';
  if (qual === 'curta') { const acao = acaoDaMeta(x); return h('p.ev-frase.menor', acao ? acao + ' ' : ir ? 'Vou ' : 'Faço ', vezes, ' ', quandoE, ' ', !unica && dificil); }   
  if (qual === 'nome') return h('p.ev-frase', ehVerbo(x.nome) ? 'Vou ' : 'Minha meta é ', p('nome', RESTO(x.nome), 'o nome'), ehVerbo(x.nome) ? ' ' : ', ', vezes, ' ', quandoE);
  if (qual === 'nova') return h('p.ev-frase', 'Vai ser ', vezes, ' ', quandoE);
  if (qual === 'resto') return h('p.ev-frase.menor', !unica && [dificil, ' '], h('span.ev-junto', 'É ', p('cat', DE[x.cat] || 'de casa', 'a área')), ' e costuma ser ', p('dif', ESFORCO[x.dif - 1] || ESFORCO[1], 'o esforço'), '.');
  return h('p.ev-frase.menor', 'Quero ', p('total', x.total ? `${x.total.toLocaleString('pt-BR')} ${x.unidade || 'vezes'}` : 'o quanto der', 'o total', !x.total), ' ', p('prazo', x.prazo ? `até ${porExtenso(x.prazo)}${x.prazo.startsWith('2027') ? '' : ' de ' + x.prazo.slice(0, 4)}` : 'sem data', 'a data', !x.prazo), '. ', p('lembrete', x.lembrete ? `Me lembra às ${x.lembrete.replace(/^0/, '')}` : 'Sem lembrete', 'o lembrete', !x.lembrete), '.');
}
