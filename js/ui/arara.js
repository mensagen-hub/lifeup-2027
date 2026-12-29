


import { J, ITEM } from './app.js';
import { h, ic, num as numero } from './base.js';
import { selo } from './pecas.js';
import { peca as desenho, bicho, corpo, ambiente, coisa, veste3d } from './palco.js';
import { horaAgora } from './hora.js';
import { brilho } from './brilho.js';
import { NOMES, PARTES, fileira, ordem } from './opcoes.js';
import { GESSO } from './visuais.js';
import { meu, comoGanha, curto } from './armario.js';
import { visualSeguro } from '../jogo/visual.js';

 
const NOME = { cabelo: ['Cabelo', 0], pet: ['Pet', 0], pose: ['Pose', 1], festa: ['Comemoração', 1], entrada: ['Entrada', 1], efeito: ['Brilho', 0], moldura: ['Moldura', 1], cenario: ['Lugar', 0] }, GRAU = { comum: ['comum', 'comum'], incomum: ['incomum', 'incomum'], raro: ['raro', 'rara'], epico: ['épico', 'épica'], lendario: ['lendário', 'lendária'] };
export const raridade = i => { const [n, g] = NOME[i.slot] || ['Peça', 1]; return `${n} ${GRAU[i.rar][g]}`; };

 
const DELA = new Set(['cabelo', 'olhos', 'pose', 'festa', 'entrada']);
 
export function figura(id, { alt = '' } = {}) {
  const { slot } = ITEM[id] || {}; if (slot === 'efeito') return h('span.pend-brilho', corpo(J.s.visual, undefined, { alt }), brilho(id)); if (slot === 'moldura') return h('span.pend-moldura', { style: brilho.cores(id) }, corpo(J.s.visual, undefined, { corte: 'rosto', alt })); if (slot === 'cenario') return ambiente(id, { alt }); if (slot === 'pet') return bicho({ id, estagio: 1 }, { alt });
  const e = desenho(id, { alt }); if (!DELA.has(slot) || !veste3d()) return e;
  const im = e.querySelector('img'); e.classList.add('so-dela'); im?.addEventListener('load', () => e.classList.toggle('so-dela', veste3d() && /\/pronto\//.test(im.src))); return e;
}
export const moeda = () => coisa('moeda');
 
export const preco = (n, classe = '') => h('small.preco' + classe, moeda(), numero(n));
const SINAL = { nivel: 'cadeado', chefe: 'calendario', evento: 'calendario', conquista: 'medalha', pacote: 'cabide' };
 
export const sinal = tipo => ic(SINAL[tipo] || 'cadeado');
 
export function caminho(i) { const g = comoGanha(i); return g.tipo === 'loja' ? preco(g.moedas) : h('small', sinal(g.tipo), g.curto); }
export function rotulo(i, { usa, prova, nova } = {}) { const m = meu(i.id); return `${i.nome}. ${raridade(i)}${m ? '' : `. ${comoGanha(i).longo.replace(/\.$/, '')}`}${usa ? '. No corpo' : prova ? '. Só no provador' : nova ? '. Nova' : ''}`; }
const onde = (i, { usa, nova } = {}) => !meu(i.id) ? caminho(i) : usa ? h('small', 'No corpo') : nova ? h('small.pend-nova', 'Nova') : h('small', 'No armário');

 
export function peca(i, { toca, usa, prova, nova, classe = '', pe, at } = {}) {
  return h('button.opcao.pend' + classe + (meu(i.id) ? '' : '.trancada') + (prova ? '.prova' : ''), { 'aria-pressed': String(!!(usa || prova)), 'aria-label': rotulo(i, { usa, prova, nova }), 'data-peca': i.id, 'data-foco': 'n' + i.id, 'data-slot': i.slot, onclick: () => toca(i.id), ...at }, h('span.pend-fig', figura(i.id)), h('span.pend-nome', curto(i)), pe ? pe() : onde(i, { usa, nova }), selo());
}
 
export function acerta(b, i, est) {
  const on = String(!!(est.usa || est.prova)); if (b.getAttribute('aria-pressed') !== on) b.setAttribute('aria-pressed', on); b.classList.toggle('prova', !!est.prova && !meu(i.id)); b.setAttribute('aria-label', rotulo(i, est));
  const p = b.querySelector('small'), novo = onde(i, est); if (p.textContent !== novo.textContent) p.replaceWith(novo);
}
 
const SEMPRE = { cima: ['torso', 'camiseta'], baixo: ['pernas', 'calca'], pes: ['pes', 'tenis'], cabelo: ['cabelo', 'cabelo'] };
 
export const ROUPA = ['camiseta', 'calca', 'tenis'];
 
export function deSempre(grupo, n) {
  const [slot, campo] = SEMPRE[grupo] || []; if (!slot) return null; n ??= visualSeguro(J.s.visual)[campo]; const g = PARTES[campo].grupos.find(x => x.campo === campo), l = ordem(g), k = Math.max(0, l.indexOf(n));
  return { slot, campo, n, nome: NOMES[campo][n] || NOMES[campo][0], fig: () => { if (campo === 'cabelo') return h('span.pend-cara', corpo(J.s.visual, {}, { corte: 'cabeca' })); const e = h('span.pend-solta'); e.style.cssText = `background-image:url("${fileira(g)}");background-size:${l.length * 100}% 100%;background-position:${k / (l.length - 1) * 100}% 0`; return e; } };
}
 
export function livres(grupo) { const s = deSempre(grupo); return !s ? [] : ROUPA.includes(s.campo) ? [s.n, ...NOMES[s.campo].map((_, i) => i).filter(i => i !== s.n)] : [s.n]; }
const ehSempre = (g, n) => deSempre(g).n === n, ondeLivre = (g, n, usa) => usa ? 'No corpo' : ehSempre(g, n) ? 'De sempre' : 'No armário', diz = (g, n, usa) => `${deSempre(g, n).nome}${ehSempre(g, n) ? ', de sempre' : ''}${usa ? '. No corpo' : ''}`;
 
export function pecaLivre(grupo, n, { toca, usa }) { const s = deSempre(grupo, n); return h('button.opcao.pend', { 'aria-pressed': String(!!usa), 'aria-label': diz(grupo, n, usa), 'data-livre': `${grupo}:${n}`, ...(ehSempre(grupo, n) && { 'data-sempre': grupo }), 'data-foco': 'livre' + n, onclick: () => toca(n) }, h('span.pend-fig', s.fig()), h('span.pend-nome', s.nome), h('small', ondeLivre(grupo, n, usa)), selo()); }
export function acertaLivre(b, usa) { const [g, k] = b.dataset.livre.split(':'), n = +k, t = ondeLivre(g, n, usa); if (ehSempre(g, n)) b.dataset.sempre = g; else delete b.dataset.sempre; b.setAttribute('aria-pressed', String(!!usa)); b.setAttribute('aria-label', diz(g, n, usa)); if (b.querySelector('small').textContent !== t) b.querySelector('small').textContent = t; }

 
export const arara = (filhos, nome) => h('ul.arara', { 'aria-label': nome }, filhos.map(b => h('li', b)));
 
export const base = () => h('span.disco', { 'aria-hidden': 'true' }, h('i.contato.da-pessoa'), h('i.contato.da-bicho.do-pet')), luz = () => h('span.clarao', { 'aria-hidden': 'true' });


export function gessoAte(lugar, c, depois) {
  if (!veste3d()) return; let g = null; const olha = () => { const q = lugar.querySelector('canvas'), t = c.el.dataset.tem; if (q?.style.opacity === '1' || t && t !== 'espera') { m.disconnect(); if (g) { g.remove(); depois?.(); } } else if (t && !g) lugar.prepend(g = h('img.eu-gesso', { src: GESSO, alt: '', width: 780, height: 860, draggable: false, onload: e => e.currentTarget.classList.add('ja') })); };
  const m = new MutationObserver(olha); m.observe(lugar, { subtree: true, childList: true, attributes: true, attributeFilter: ['style', 'data-tem'] }); olha();
}
 
export const saldo = (moedas, faz) => h(faz ? 'button.saldo' : 'span.saldo', { ...(faz && { onclick: faz }), ...(!faz && { role: 'img' }), 'aria-label': `${numero(moedas)} ${moedas === 1 ? 'moeda' : 'moedas'}${faz ? '. Ir à Loja' : ''}`, 'data-foco': 'saldo' }, moeda(), faz ? h('span', h('b', 'Loja'), numero(moedas)) : h('span', numero(moedas)));
 
export const LUZ = 'manha';
 
export const luzDoPalco = () => { const x = horaAgora(); return ['chuva', 'nublado'].includes(x) ? 'manha' : x; };
 
export const comReserva = (e, icone) => { const i = e.querySelector('img'); i?.addEventListener('error', () => { i.style.display = 'none'; if (!e.querySelector('.sem-foto')) e.append(h('span.sem-foto', ic(icone))); }); i?.addEventListener('load', () => { i.style.display = 'block'; e.querySelector('.sem-foto')?.remove(); }); return e; };
