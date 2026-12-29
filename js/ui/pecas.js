
import { h, ic, folha as sobe, dentro as abreDentro } from './base.js';
export const num = (t, classe = '') => h('span.num' + classe, t);
 
export const botao = (texto, faz, classe = '', at = {}) => h('button.botao' + classe, { onclick: faz, ...at }, texto);
export const palavra = (texto, faz, at = {}) => h('button.palavra', { onclick: faz, ...at }, texto);
 
export const chip = (texto, faz, jeito = '', at = {}) => h('button.chip' + jeito, { onclick: faz, ...at }, texto);
 
export const tom = (e, cor) => { for (const [k, f] of [['c', ''], ['cf', '-f'], ['cv', '-v']]) e.style.setProperty('--' + k, `var(--${cor}${f})`); return e; };
export const selo = (classe = '') => h('span.selo' + classe, { 'aria-hidden': 'true' }, ic('check'));
 
export const marcar = (nome, feita, faz, at = {}) => h('button.marcar', { 'aria-pressed': String(!!feita), 'aria-label': nome, onclick: faz, ...at }, selo());
 
export const linha = (titulo, { nota, abre, fim, at } = {}) => { const m = [h('span.t3', titulo), nota && h('span.nota', nota)]; return h('div.linha', abre ? h('button.meio', { onclick: abre, ...at }, m) : h('div.meio', m), fim); };
export const topo = (titulo, volta, direita) => h('div.topo', volta && h('button.redondo', { 'aria-label': 'Voltar', onclick: volta }, ic('voltar')), h('h1.t2', titulo), direita);
 
export const folha = o => sobe(o);
 
export function dentro({ titulo, corpo, direita, ...o }) { const miolo = h('div', corpo), j = abreDentro({ rotulo: titulo, ...o, corpo: h('div.miolo', topo(titulo, () => j.fecha(), direita), miolo) }); return Object.assign(j, { corpo: miolo }); }
