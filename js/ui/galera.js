
import { J, h, resumo, mostrado, vestido, petAtual, contexto } from './app.js';
import { ic, calmo, vibra, dentro } from './base.js';
import { num, botao, folha } from './pecas.js';
import { horaAgora } from './hora.js';
import { corpo, cena } from './palco.js';
import { GESSO } from './visuais.js';
import { som } from './som.js';

export const dias = n => `${n} ${n === 1 ? 'dia' : 'dias'}`;
const VALE = { '': ['missão', 'missões'], treino: ['treino', 'treinos'], livro: ['leitura', 'leituras'], casa: ['tarefa de casa', 'tarefas de casa'], social: ['encontro', 'encontros'] };
 
export const vale = (tag, n = 2) => (VALE[tag || ''] || VALE[''])[n === 1 ? 0 : 1];
 
export const eu = () => { const r = resumo(); return { eu: true, id: J.s.id, nome: J.s.nome, visual: J.s.visual, equip: vestido(), nivel: r.nivel, semana: r.diasSemana }; };
 
export const curtoNome = n => { const p = String(n || '').trim().split(/\s+/); let t = p[0] || ''; for (const x of p.slice(1)) { if ((t + ' ' + x).length > 12) break; t += ' ' + x; } return t; };
export const retrato = (p, op) => corpo(p.visual, p.eu ? undefined : p.equip || {}, op);
 
export const rosto = p => h('span.tu-rosto' + (p.eu ? '.meu' : ''), { 'aria-hidden': 'true' }, p.visual && Object.keys(p.visual).length ? retrato(p, { corte: 'rosto' }) : h('b', (p.nome || '?').charAt(0).toUpperCase()));
 
export const gesso = () => h('img.tu-gesso', { src: GESSO, alt: '', width: 780, height: 860, draggable: false, decoding: 'async' });

 
export const semMeuLink = () => J.s.amigos.filter(a => J.s.visto.devolver?.[a.id]);

 
export const petDe = p => p.eu ? petAtual()?.id : p.equip?.pet;

 
export function soma({ feito, alvo, pessoas }) {
  const meu = pessoas.find(p => p.eu)?.n || 0, k = n => Math.min(100, n / Math.max(1, alvo) * 100).toFixed(1);
  return h('span.barra.verde.seca.tu-soma', { role: 'img', 'aria-label': `${feito} de ${alvo}, ${meu} seus`, style: `--p:${k(feito)};--p0:${k(meu)}` }, h('span.trilho', h('i'), h('i.era')));
}
 
export const pessoasDo = p => p.pessoas.map(q => q.eu ? { ...eu(), n: q.n } : { ...J.s.amigos.find(a => a.id === q.id), ...q });

 
const GESTO = ['aceno', 'festa', 'danca', 'cocegas'];
 
export function cartaz(p, o) {
  const lugar = h('div.tu-casa', { 'data-casa': p.eu && mostrado().cenario || 'quarto' }), nome = h('h1.cartaz'), sob = h('p.tu-sob'), fatos = h('ul.tu-fatos'), pe = h('div.pe'); let n = 0;
  const j = dentro({ rotulo: p.nome, classe: 'tu-cartaz' + (o.classe || ''), corpo: [h('div.tu-alto', h('div.topo', h('button.redondo', { 'aria-label': 'Voltar', onclick: () => j.fecha() }, ic('voltar')), h('span.meio'), o.direita), nome, sob), lugar, h('div.tu-pe', fatos, pe)], aoFechar(m) { setTimeout(c.fim, calmo() ? 0 : 280); o.aoFechar?.(m); } });
  const c = cena(lugar, { visual: p.visual, equip: p.eu ? undefined : p.equip || {}, pet: p.eu ? petAtual() : p.equip?.pet || null, casa: p.eu ? undefined : { id: 'quarto', nivel: p.nivel }, hora: horaAgora(), nome: p.nome, clima: p.eu ? contexto().clima : {} });
  
  for (const b of c.el.querySelectorAll('.eu, .pet')) b.hidden = true;
  c.el.append(h('button.tu-oi', { 'aria-label': p.eu ? 'Fazer um gesto' : `Cumprimentar ${p.nome}`, onclick: () => { som('oi'); vibra(8); c.faz(GESTO[n++ % GESTO.length]); } })); c.aoVivo.then(() => { if (lugar.isConnected && !calmo()) c.faz(GESTO[n++]); });
  const refaz = (q = p, m = o) => { nome.textContent = q.nome; sob.replaceChildren(m.sob); fatos.replaceChildren(...m.fatos.filter(Boolean).map(([k, t]) => h('li', num(k), h('span', t)))); pe.replaceChildren(...[m.pe].flat().filter(Boolean)); }; refaz();
  return Object.assign(j, { refaz });
}

 
export const certeza = (titulo, texto, sim) => new Promise(ok => { let r = false; const f = folha({ titulo, corpo: h('p', texto), acoes: [botao('Melhor não', () => f.fecha()), botao(sim, () => { r = true; f.fecha(); }, '.apaga')], aoFechar: () => ok(r) }); });
