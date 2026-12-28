// "O que você quer cuidar em 2027?": de uma a três metas e o ano começa.
import { J, h, $, grava, vai, montaNav, E } from './app.js';
import { ic, figura, troca, aviso, camada, prende, vibra, folha, comFoco } from './base.js';
import { som } from './som.js';
import { estilo } from './estilo.js';
import { Gente } from './gente.js';
import { passa } from './comecar.js';
import { metaDe, freqTexto } from './missoes.js';
import { CATEGORIAS, MODELOS } from '../jogo/conteudo.js';
import { MOMENTOS, momentoDe } from '../jogo/ciclo.js';
await estilo('comecar');

const LIMITE = 3, CURTO = { saber: 'Aprender', grana: 'Dinheiro', bem: 'Mente', viver: 'Viver' }, area = c => CURTO[c.id] || c.nome, vezes = f => freqTexto(f).replace(/ vez(es)? /, 'x ').replace(/^t/, 'T');

// as escolhas esperam na aba: recarregar no meio não joga nada fora
const GUARDA = 'plano', lembra = () => { try { return JSON.parse(sessionStorage.getItem(GUARDA) || '[]').slice(0, LIMITE).map(x => { const m = MODELOS.find(k => k.id === x.id); return m ? { ...m, ...(x.momento && { momento: x.momento }) } : x.pronta && x.nome ? x : null; }).filter(Boolean); } catch { return []; } }, guarda = s => { try { s.length ? sessionStorage.setItem(GUARDA, JSON.stringify(s)) : sessionStorage.removeItem(GUARDA); } catch {} };
export function escolheMetas() {
  $('#nav').hidden = true; $('#plano')?.remove(); let sel = lembra(), saiu = false;
  const meio = h('div.meio-plano'), sala = h('div.sala-plano'), comeca = h('button.botao.principal.largo', { onclick: fim }, 'Começar'), el = h('main.cheia', { id: 'plano', tabIndex: -1, 'aria-label': 'Primeiras metas' }, h('header', h('h1.t-1', 'O que você quer cuidar em 2027?'), h('p.t-nota', 'Escolha até três. Dá para mudar depois.')), meio, sala, h('div.pe-plano', comeca)); $('#jogo').append(el);
  const solta = camada(el, () => aviso('Escolha uma. Depois dá para trocar tudo.')); prende(el); const p = new Gente(sala, { visual: J.s.visual, equip: {}, topo: 4, pe: 8, maior: 2, toque: () => { som('oi'); p.faz('aceno'); } });
  function pinta() {
    guarda(sel); comeca.disabled = !sel.length; comFoco(() => troca(meio, h('div.atalhos', { role: 'group', 'aria-label': 'Áreas' }, CATEGORIAS.filter(c => c.id !== 'livre').map(c => { const n = sel.filter(m => m.cat === c.id).length; return h('button.atalho', { 'aria-pressed': n > 0, 'data-foco': c.id, 'aria-label': area(c) + (n ? `, ${n} escolhida${n > 1 ? 's' : ''}` : ''), onclick: () => abre(c) }, h('span.base', n ? ic('check') : figura(c.id)), h('span', area(c))); })),
      sel.length > 0 && h('ul.lista', { 'aria-label': 'Suas escolhas' }, sel.map(m => h('li.item', h('button.meio.quando', { 'aria-label': `${m.nome}: escolher o melhor momento`, 'data-foco': 'q' + m.id, onclick: () => quando(m) }, h('span.t-3', m.nome), h('span.t-nota', `${vezes(m.freq)}. ${momentoDe(m)?.nome || 'Qualquer hora'}`), ic('baixo')), h('button.redondo', { 'aria-label': 'Tirar ' + m.nome, 'data-foco': 'tira' + m.id, onclick: () => { sel = sel.filter(x => x !== m); som('volta'); pinta(); } }, ic('fechar'))))),
      sel.length < LIMITE && h('button.botao.texto.minha', { 'data-foco': 'minha', onclick: escreve }, ic('mais'), 'Escrever a minha')));
  }
  function poe(m) { if (sel.length >= LIMITE) { som('nao'); vibra(30); aviso('Três já dão trabalho. Tire uma para trocar.'); return false; } sel = [...sel, m]; som('feito'); vibra(10); pinta(); p.faz(['joia', 'pulo', 'vitoria'][sel.length - 1], 1.4); return true; }
  function abre(c) {
    som('clique'); const f = folha({ titulo: area(c), corpo: h('div.lista', MODELOS.filter(m => m.cat === c.id).map(m => { const on = sel.some(x => x.id === m.id); return h('button.item.modelo', { 'aria-pressed': on, onclick: () => { if (on) { sel = sel.filter(x => x.id !== m.id); som('volta'); pinta(); f.fecha(); } else if (poe(m)) f.fecha(); } }, h('span.meio', h('span.t-3', m.nome), h('span.t-nota', vezes(m.freq))), on && ic('check')); })) });
  }
  // junto de uma coisa que a pessoa já faz fica mais fácil lembrar
  function quando(m) {
    som('clique'); const agora = momentoDe(m)?.id || 'livre', f = folha({ titulo: 'Quando fica mais fácil?', corpo: h('div.lista', [...MOMENTOS, { id: 'livre', nome: 'Qualquer hora' }].map(k => h('button.item.modelo', { 'aria-pressed': k.id === agora, onclick: () => { sel = sel.map(x => x === m ? { ...m, momento: k.id } : x); som('clique'); f.fecha(); pinta(); } }, h('span.meio.t-3', k.nome), k.id === agora && ic('check')))) });
  }
  // meta própria: uma linha e quantas vezes
  function escreve() {
    let n = 3; som('clique'); const i = h('input', { id: 'meta-minha', maxLength: 60, placeholder: 'Tocar violão', autocomplete: 'off', enterKeyHint: 'done', oninput: () => { erro.hidden = true; }, onkeydown: e => e.key === 'Enter' && manda() }), erro = h('p.t-nota.erro', { hidden: true, role: 'alert' }, 'Falta dizer o que é.'), qtd = h('div.opcoes', { role: 'group', 'aria-label': 'Quantas vezes' });
    const pQ = () => troca(qtd, [[1, '1 vez por semana'], [3, '3 vezes por semana'], [7, 'Todo dia']].map(([k, t]) => h('button.opcao', { 'aria-pressed': n === k, 'data-foco': 'r' + k, onclick: () => { n = k; som('clique'); pQ(); qtd.querySelector(`[data-foco=r${k}]`).focus(); } }, t))); pQ();
    const manda = () => { const nome = E.texto(i.value, 60); if (!nome) { som('nao'); erro.hidden = false; i.focus(); return; } f.fecha(); poe({ ...metaDe({ nome, cat: 'livre', freq: n === 7 ? { tipo: 'dias', dias: [0, 1, 2, 3, 4, 5, 6] } : { tipo: 'semana', vezes: n }, dif: 2 }), pronta: true }); };
    const f = folha({ titulo: 'Do seu jeito', corpo: h('div.secao.larga', h('label.campo', 'O que você vai fazer', i), erro, qtd), acoes: h('button.botao.principal.largo', { onclick: manda }, 'Adicionar'), foco: 'input' });
  }
  function fim() {
    if (saiu || !sel.length) return; saiu = true; guarda([]); const ms = sel.map(({ pronta, ...m }) => pronta ? m : metaDe(m)); som('nivel'); vibra(20); grava({ ...J.s, metas: [...J.s.metas, ...ms] }, true); solta(); montaNav(); passa(el, () => vai('inicio', { chegou: true })).finally(() => p.fim());
  }
  pinta(); el.focus({ preventScroll: true });
}
