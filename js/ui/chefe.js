// Chefe do mês: ele sozinho num fundo liso, a vida, o que ele diz. Tocar nele dá um susto, sem mudar o placar.
import { J, R, h, hoje, num } from './app.js';
import { folha, poe, guardada, calmo, vibra } from './base.js';
import { chefe, QUADROS } from '../mundo/chefes.js';
import { CHEFES } from '../jogo/chefes.js';
import { ITEM } from '../arte/catalogo.js';
import { comp } from './partilha.js';
import { som, liga } from './som.js';
import { estilo } from './estilo.js';
await estilo('evolucao');

const MES = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'], W = 176, H = 148, n1 = (n, a, b) => n === 1 ? a : b;
/** Chefe vivo num canvas. vivo.faz('apanha') toca uma vez. Para sozinho quando sai da página. */
export function chefeVivo(id, repouso = 'parado', esc = 2) {
  const c = h('canvas', { width: W, height: H, 'aria-hidden': 'true', style: `width:${W * esc}px;height:${H * esc}px` }), m = document.createElement('canvas'), x = c.getContext('2d'); let anim = repouso, q = 0, entrou = false;
  const pinta = () => { const n = QUADROS[anim], k = anim === 'derrota' ? Math.min(q, n - 1) : calmo() && anim === 'parado' ? 0 : q % n; poe(m, guardada(`chefe${id}${anim}${k}`, () => chefe(id, anim, k))); x.clearRect(0, 0, W, H); x.drawImage(m, -4, -4); };
  if (repouso === 'derrota' && calmo()) q = 7; pinta(); const r = setInterval(() => { if (!c.isConnected) { if (entrou) clearInterval(r); return; } entrou = true; if (document.hidden || calmo() && anim === repouso) return; q++; if (anim !== repouso && q >= QUADROS[anim]) { anim = repouso; q = 0; } if (anim === 'derrota' && q > 7) return; pinta(); }, 140);
  return { el: c, faz(a) { anim = a; q = 0; pinta(); } };
}
export function abreChefe() {
  const c = R.chefeDoMes(J.s, hoje()), info = CHEFES.find(x => x.id === c.id), caiu = !!c.venceu, vida = Math.max(0, c.vida - c.golpes), item = Object.values(ITEM).find(i => i.via.tipo === 'chefe' && i.via.id === c.id), vivo = chefeVivo(c.id, caiu ? 'derrota' : 'parado'); let vez = 0;
  const fala = h('p.t-3.ev-fala', { 'aria-live': 'polite', style: 'font-weight:500' }, caiu ? info.derrota : vida / c.vida < .3 ? info.quaseMorto[0] : c.golpes ? info.apanha[c.golpes % info.apanha.length] : info.chegada);
  const bicho = caiu ? h('div.ev-bicho', vivo.el) : h('button.ev-bicho', { 'aria-label': `Cutucar ${c.nome}`, onclick: () => { liga(); som('golpe'); vibra(12); vivo.faz(vez++ % 4 === 3 ? 'ataca' : 'apanha'); fala.textContent = info.apanha[vez % info.apanha.length]; } }, vivo.el);
  const prox = R.somaDias(hoje().slice(0, 8) + '01', 32).slice(0, 8) + '01', seg = caiu && R.chefeDoMes({ ...J.s, chefes: {} }, prox), dias = R.difDias(hoje(), prox);
  const antes = Object.entries(J.s.chefes).filter(([m]) => m < c.mes).sort((a, b) => a[0] < b[0] ? 1 : -1);
  return folha({ rotulo: c.nome, classe: 'ev-cheia', corpo: h('div.ev-ringue', h('div.ev-chefe', bicho, h('h2.t-1', c.nome), fala,
    !caiu && [h('span.barra.ev-vida', { role: 'progressbar', 'aria-label': 'Vida do chefe', 'aria-valuemin': 0, 'aria-valuemax': c.vida, 'aria-valuenow': vida }, h('i', { style: `width:${vida / c.vida * 100}%` })), h('p.t-nota', h('b', { style: 'color:var(--tinta)' }, `${num(vida)} ${n1(vida, 'golpe', 'golpes')} para cair.`), ' Cada atividade é um.')],
    caiu && h('p.t-nota', `${seg.nome} chega ${dias === 1 ? 'amanhã' : `em ${dias} dias`}.`), item && h('p.t-nota', J.s.inv.includes(item.id) ? `${item.nome} já é seu.` : `Quem vence leva: ${item.nome}.`)),
  antes.length > 0 && h('section.secao.ev-antigos', h('h3.t-3', 'Antes dele'), h('ul.lista', antes.map(([m, x]) => h('li.item', h('span.meio.t-nota', `${MES[+m.slice(5) - 1]}, ${R.CHEFES_MES.find(k => k.id === x.id)?.nome || ''}`), h('span.t-nota', x.venceu ? 'caiu' : 'fugiu')))))),
  acoes: caiu && h('button.botao.principal.largo', { onclick: () => comp('chefe', { chefe: { id: c.id, nome: info.nome } }) }, 'Compartilhar') });
}
