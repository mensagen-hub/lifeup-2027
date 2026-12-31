
import { J, h, ic, grava } from './app.js';
import { troca, le } from './base.js';
import { dentro } from './pecas.js';
import { acervo, enfeitesDe, escondeEnfeite, NO_MAXIMO } from '../jogo/enfeites.js';
import { som } from './som.js';
import { estilo } from './estilo.js';

export const figuraDoEnfeite = (id, est) => h('img', { src: `arte/enfeites/${id}-${est}.webp`, alt: '', decoding: 'async', draggable: false });
export async function enfeites(aoFechar) {
  await Promise.all([estilo('pecas'), estilo('brincar')]); const cx = h('div'); let veio = null;
  function pinta() {
    const foco = document.activeElement?.dataset?.foco, L = acervo(J.s), vista = new Set(enfeitesDe(J.s).map(x => x.id)), tem = L.filter(x => x.est).sort((a, b) => b.est - a.est || b.n - a.n), vem = L.filter(x => !x.est);
    const uma = x => { const liga = h('button.linha.en-linha', { role: 'switch', 'data-foco': x.id, onclick: () => { grava(escondeEnfeite(J.s, x.id), true); som(x.fora ? 'compra' : 'volta'); le(`${x.nome}: ${x.fora ? 'à vista' : 'guardado'}.`); pinta(); } }, h('span.en-fig', figuraDoEnfeite(x.id, x.est)), h('span.meio', h('span.t3', x.nome), h('span.nota', x.est === 4 ? 'Cresceu tudo.' : `Mais ${x.falta} e cresce.`), h('span.en-pontos', { role: 'img', 'aria-label': `Tamanho ${x.est} de 4` }, [1, 2, 3, 4].map(k => h('i' + (k <= x.est ? '.on' : ''))))), h('span.chave')); liga.setAttribute('aria-checked', String(!x.fora)); return h('li', liga); };
    troca(cx, h('p.nota.en-diz', tem.length ? tem.filter(x => !x.fora).length > NO_MAXIMO ? 'A casa mostra os quatro maiores. Guarde um para dar lugar a outro.' : 'Você escolhe o que fica à vista.' : 'Faça o que você já faz. A casa vai guardando.'), tem.length > 0 && h('ul.lista', tem.map(uma)),
      vem.length > 0 && h('section', h('h2.t2.en-vem', 'Ainda vem'), h('ul.lista', vem.map(x => h('li', h('div.linha.en-linha', h('span.en-fig.sombra', figuraDoEnfeite(x.id, 1)), h('span.meio', h('span.t3', x.nome), h('span.nota', x.como))))))));
    if (foco) cx.querySelector(`[data-foco="${foco}"]`)?.focus({ preventScroll: true });
  }
  pinta(); return dentro({ titulo: 'O que mora aqui', corpo: cx, aoFechar });
}
