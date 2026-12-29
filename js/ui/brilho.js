
import { ITEM, PACOTE } from '../arte/catalogo.js';
const NS = 'http://www.w3.org/2000/svg', no = (t, at, ...f) => { const e = document.createElementNS(NS, t); for (const k in at) e.setAttribute(k, at[k]); e.append(...f); return e; };
const FORMA = {
  estrela: 'M0-6C.8-1.4 1.4-.8 6 0 1.4.8.8 1.4 0 6-.8 1.4-1.4.8-6 0-1.4-.8-.8-1.4 0-6Z', petala: 'M0-5C4-4 5 1 0 5-5 1-4-4 0-5Z', nota: 'M-1.2 3.4V-5l5-1.2V2a2 1.7 0 1 1-1.5-1.6v-4.7l-2 .5v7.2a2 1.7 0 1 1-1.5-1.6Z', raio: 'M1.5-6-4 1h3.2L-2 6 4-1.2H.8Z',
  bolha: 'M0-4.4A4.4 4.4 0 1 1-.01-4.4Z', bloco: 'M-4-4H4V4H-4Z', papel: 'M-3.6-4.8H2L3.8-3v7.8h-7.4Z', chama: 'M0-6C3-3 4.4-.6 4.4 1.8A4.4 4.4 0 0 1-4.4 1.8C-4.4-.2-3-1.4-2-3c.6 1 1 1.4 1.4 1.4C-.4-3 0-4.4 0-6Z', moeda: 'M0-4.4A4.4 4.4 0 1 1-.01-4.4Z', folha: 'M-5 2C-4-4 2-5 5-4 5 1 0 5-5 2Z',
};
 
const JEITO = {
  hologlitch: [['bloco'], ['#5CE1E6', '#FF6FB5', '#B9BEEF']], petalas: [['petala'], ['#FBC0D3', '#E4506E', '#FFE3EC']], notas: [['nota'], ['#1F7F80', '#E4506E', '#F6B73C']], auraouro: [['estrela', 'moeda'], ['#F6B73C', '#FFE29A', '#D98E12']], brilhinho: [['estrela'], ['#F6B73C', '#FFFCF5', '#E4506E']], raios: [['raio'], ['#F6B73C', '#FFD25A', '#FF8A3C']],
  'nt-aura': [['raio', 'estrela']], 'gl-aura': [['moeda', 'estrela']], 'gb-aura': [['chama', 'bolha']], 'dm-aura': [['chama']], 'sk-aura': [['bolha']], 'se-aura': [['estrela', 'bolha']], 'br-aura': [['bolha', 'folha']], 'gr-aura': [['bloco']], 'bf-aura': [['papel']], 'dd-aura': [['estrela', 'petala']], 'pz-aura': [['estrela', 'bloco']], 'ps-aura': [['bolha', 'estrela']], 'cl-aura': [['papel', 'bloco']],
};
const LUGAR = [[14, 22, 1.1], [84, 14, 1.25], [6, 50, .85], [94, 44, .95], [16, 78, 1], [88, 74, 1.15], [30, 6, .75], [66, 4, .7], [4, 98, .7], [97, 100, .8], [24, 112, .6], [78, 114, .65]];
const coresDe = id => { const c = PACOTE[ITEM[id]?.pacote]?.cor || PACOTE[ITEM[id]?.pacote]?.cores; return JEITO[id]?.[1] || (c ? [c.destaque, c.destaque2, c.luz] : ['#F6B73C', '#E4506E', '#8CCBB8']); };
 
export function brilho(id) { const f = JEITO[id]?.[0] || ['estrela'], c = coresDe(id); return no('svg', { class: 'brilho', viewBox: '0 0 100 124', 'aria-hidden': 'true', 'data-efeito': id }, ...LUGAR.map(([x, y, k], i) => no('g', { transform: `translate(${x} ${y}) scale(${k})` }, no('path', { d: FORMA[f[i % f.length]], fill: c[i % c.length], style: `--i:${i}` })))); }
brilho.cores = id => { const c = coresDe(id); return `--m1:${c[0]};--m2:${c[1]}`; };
