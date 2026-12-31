
import { J, h, ic, grava, tarde } from './app.js';
import { troca, vibra, le } from './base.js';
import { dentro, selo, botao } from './pecas.js';
import * as V from '../jogo/vinculo.js';
import { estadoPet } from '../jogo/colecao.js';
import { petMostrado } from './armario.js';
import { bicho, coisa } from './palco.js';
import { som } from './som.js';
import { estilo } from './estilo.js';

const TIPOS = [['coleira', 'Coleira'], ['cama', 'Cama'], ['pote', 'Pote'], ['brinquedo', 'Brinquedo']];
export async function cantinho(id, aoMudar, comeca) {
  await estilo('brincar'); let aba = comeca === 'fotos' ? 'fotos' : 'coisas'; const nome = estadoPet(J.s, id).nome, cx = h('div'), quem = h('div.ct-quem');
  const figura = o => bicho({ ...petMostrado(id), usa: V.vinculo(J.s, id).usa, ...o });
  function pinta() {
    const v = V.vinculo(J.s, id), foco = cx.contains(document.activeElement) && document.activeElement.dataset.foco, prox = v.prox;
    troca(quem, h('span.bicho', { 'aria-hidden': 'true' }, figura()), h('div', h('p.t2', v.titulo), h('p.nota', `Vínculo ${v.nivel}. `, prox ? `${prox.nome} no ${prox.nivel}.` : 'Não falta nada entre vocês.'), h('span.br-barra', { 'aria-hidden': 'true' }, h('i', { style: `transform:scaleX(${Math.max(.03, v.pct)})` }))));
    const peca = p => { const tem = p.nivel <= v.nivel, usa = v.usa[p.tipo] === p.id; return h('li', h('button.ct-peca', { 'data-foco': p.id, disabled: !tem, 'aria-pressed': String(usa), 'aria-label': tem ? p.nome : `${p.nome}, no vínculo ${p.nivel}`, onclick: () => { grava(V.poePertence(J.s, id, p.tipo, usa ? null : p.id)); som(usa ? 'volta' : 'compra'); vibra(10); le(usa ? `${p.nome} guardada.` : `${p.nome} com ${nome}.`); pinta(); aoMudar?.(); } }, h('span.ct-fig', coisa('pi-' + p.id)), h('span', p.nome), tem ? selo() : h('small', `Vínculo ${p.nivel}`))); };
    const troque = h('div.regua', { role: 'tablist', 'aria-label': 'Ver' }, [['coisas', 'Coisas'], ['fotos', 'Álbum']].map(([k, n]) => h('button', { role: 'tab', 'aria-selected': String(aba === k), 'data-foco': 'aba-' + k, onclick: () => { som('clique'); aba = k; pinta(); } }, n)));
    troca(cx, troque, aba === 'coisas' ? TIPOS.map(([t, n]) => h('section', h('h2.t3.ct-tipo', n), h('ul.ct-lista', V.PERTENCES.filter(p => p.tipo === t).map(peca))))
      : h('ul.ct-album', V.FOTOS.map((f, i) => { const tem = v.fotos.includes(f.id); return h('li.ct-foto' + (tem ? '' : '.vem'), { style: `--g:${[-1.6, 1.2, -.8, 1.8][i % 4]}deg` }, h('span.ct-papel', { 'data-foto': f.id }, tem ? figura({ foto: f.id }) : ic('camera')), h('span', tem ? f.nome : f.nivel <= v.nivel ? 'Tire uma foto' : `Vínculo ${f.nivel}`)); })));
    if (foco) cx.querySelector(`[data-foco="${foco}"]`)?.focus({ preventScroll: true });
  }
  pinta(); return dentro({ titulo: `Coisas de ${nome}`, corpo: [quem, cx], pe: botao([ic('compartilhar'), 'Mostrar para alguém'], () => tarde(() => import('./partilha.js')).then(m => m.comp('pet', { pet: { id } }), () => {}), '.segundo') });
}
