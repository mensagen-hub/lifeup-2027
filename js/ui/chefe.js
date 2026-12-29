
import { J, R, h, hoje, vai, telaViva } from './app.js';
import { calmo, vibra, dentro, le } from './base.js';
import { botao, palavra, topo, folha } from './pecas.js';
import { peca, coisa, bicho } from './palco.js';
import { noMeio } from './recorte.js';
import { figuraChefe, FICHA, derrotado } from './chefes.js';
import { pano, base, clarao, gente } from './pano.js';
import { CHEFES } from '../jogo/chefes.js';
import { ITEM } from '../arte/catalogo.js';
import { comp } from './partilha.js';
import { som, liga } from './som.js';
import { estilo } from './estilo.js';
await Promise.all([estilo('pecas'), estilo('festa'), estilo('chefe')]);

const MES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'], n1 = (n, a, b) => n === 1 ? a : b, mesDe = m => MES[+m.slice(5, 7) - 1];

const figuraPremio = i => i.id === 'tcarrinho' ? coisa('ecobag') : noMeio(i.slot === 'pet' ? bicho(i.id) : peca(i.id), .96, .96), cartaoPremio = (i, t) => h('div.fs-premio', h('span.fs-peca', figuraPremio(i)), h('span.meio', h('span.nota', t), h('span.t3', i.nome)));
const premio = c => Object.values(ITEM).find(i => i.via.tipo === 'chefe' && i.via.id === c.id);

export function abreChefe() { const c = R.chefeDoMes(J.s, hoje()); return c.venceu ? caido(c) : luta(c); }

 
const DE_COSTAS = 2.7;
function luta(c) {
  const info = CHEFES.find(x => x.id === c.id), vida = c.falta, item = premio(c), antes = Object.entries(J.s.chefes).filter(([m]) => m < hoje().slice(0, 7)).sort((a, b) => a[0] < b[0] ? 1 : -1); let vez = 0, some;
  const fala = h('p.ch-fala', { 'aria-live': 'polite' }), diz = t => { clearTimeout(some); fala.textContent = t.replaceAll('e-mail', 'e-\u2060mail'); fala.classList.add('la'); some = setTimeout(() => fala.classList.remove('la'), 4200); };
  const fig = figuraChefe(c.id), bicho = h('button.ch-bicho', { 'aria-label': `Cutucar ${c.nome}`, onclick: () => {
    liga(); som('golpe'); vibra(12); vez++; diz(info.apanha[vez % info.apanha.length]); if (vez % 2) quem.faz('toca');
    if (!calmo()) fig.animate(vez % 4 ? [{ transform: 'none' }, { transform: 'translate(5%, -2%) rotate(5deg) scale(1.04, .95)' }, { transform: 'translate(-2%) rotate(-3deg)' }, { transform: 'none' }] : [{ transform: 'none' }, { transform: 'translate(-9%, 3%) rotate(-6deg) scale(1.08)' }, { transform: 'translate(1%) rotate(1deg)' }, { transform: 'none' }], { duration: 460, easing: 'cubic-bezier(.3, 1.4, .5, 1)' });
  } }, fig);
  
  const quem = gente({ so: 'pessoa' }), eu = quem.el; eu.classList.add('ch-eu'); quem.chegou.then(v => { if (v) quem.gira(DE_COSTAS); eu.classList.add('virou'); });
  const barra = h('div.barra.vida', { role: 'progressbar', 'aria-label': 'Vida do chefe', 'aria-valuemin': 0, 'aria-valuemax': c.vida, 'aria-valuenow': vida, 'aria-valuetext': `Faltam ${vida} de ${c.vida} golpes`, style: `--p:${vida / c.vida * 100}` }, h('span.trilho', h('i')));
  
  const bate = () => { som('clique'); j.fecha(); if (J.tela !== 'inicio') vai('inicio'); setTimeout(() => telaViva()?.diz?.('Qualquer cuidado acerta o chefe.'), 700); };
  
  const pode = c.restam > 0, regra = pode ? 'Cada cuidado é um.' : `Hoje você já deu os seus seis${c.diasRestantes ? '' : ', e amanhã chega outro chefe'}.`;
  const j = dentro({ rotulo: `Chefe de ${MES[c.mesN - 1]}`, classe: 'ch-tela', aoFechar: () => { clearTimeout(some); quem.fim(); }, corpo: [
    h('div.miolo', topo(`Chefe de ${MES[c.mesN - 1]}`, () => j.fecha(), antes.length > 0 && palavra('Anteriores', () => historia(antes)))),
    h('div.ch-placar', h('h2.cartaz', c.nome), barra, h('p', `${n1(vida, 'Falta', 'Faltam')} ${vida} ${n1(vida, 'golpe', 'golpes')}. `, h('span', regra))),
    h('section.ch-cena', h('div.fs-palco.ch-ringue', base('coisa', 'pessoa'), bicho, eu, fala)),
    h('div.ch-pe', item && cartaoPremio(item, J.s.inv.includes(item.id) ? 'O prêmio já está com você' : 'Quem vence leva'), pode ? botao('Escolher um cuidado', bate) : botao('Volto amanhã', () => { som('clique'); j.fecha(); }, '.segundo')),
  ] });
  setTimeout(() => j.el?.isConnected !== false && diz(vida / c.vida < .3 ? info.quaseMorto[0] : c.golpes ? info.apanha[c.golpes % info.apanha.length] : info.chegada), calmo() ? 300 : 700); return j;
}
 
function historia(L) {
  folha({ titulo: 'Chefes anteriores', corpo: h('ul.ch-antes', L.map(([m, x]) => { const k = R.CHEFES_MES.find(q => q.id === x.id); return h('li.linha', h('span.ch-mini', figuraChefe(x.id, '', !!x.venceu)), h('span.meio', h('span.t3', k?.nome || 'Chefe do mês'), h('span.nota', `${mesDe(m)}, ${x.venceu ? 'caiu' : 'fugiu'}`))); })) });
}

 
function caido(c) {
  const info = CHEFES.find(x => x.id === c.id), item = premio(c), prox = R.somaDias(hoje().slice(0, 8) + '01', 32).slice(0, 8) + '01', seg = R.chefeDoMes({ ...J.s, chefes: {} }, prox), dias = R.difDias(hoje(), prox), titulo = FICHA[c.id]?.[1] || `${c.nome} caiu.`, tem = item && J.s.inv.includes(item.id), cai = derrotado(c.id);
  const j = pano({ classe: '.ch-caido', cena: [clarao(), cai.el], aoFechar: () => cai.fim(), titulo, texto: `“${info.derrota}”`, extra: [tem && cartaoPremio(item, 'Já está no armário'), h('p.nota.ch-depois', `${seg.nome} chega ${dias === 1 ? 'amanhã' : `em ${dias} dias`}.`)], acoes: [botao('Continuar', () => { som('clique'); j.fecha(); }), palavra('Mostrar para alguém', () => comp('chefe', { chefe: { id: c.id, nome: info.nome } }))] });
  le(`${titulo} ${info.derrota}`); return j;
}
