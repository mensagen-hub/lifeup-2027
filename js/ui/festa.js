// Momentos que tomam a tela: nível, casa, item, medalha, chefe e meta. Um de cada vez, curtos, com um botão só.
import { J, muda, visto, h, $, ctxCena, cenaAtual, melhorCena, CENAS, vestido, veste, resumo, telaViva, refaz, pontos, medalhaAvulsa, abre, R, ITEM } from './app.js';
import { troca, tela, camada, prende, calaAviso, limpaFx, confete, vibra, calmo, le, ic, corDoTopo, letraGrande } from './base.js';
import { CHEFES } from '../jogo/chefes.js';
import { Palco } from './palco.js';
import { fala } from './inicio.js';
import { fotoPeca, fotoMedalha } from './foto.js';
import { som } from './som.js';
import { estilo } from './estilo.js';
await estilo('festa');

/** Recebe o que R.concluir devolveu e põe os momentos em fila */
export function premia(rs, subiu = [], metaFeita) {
  const fila = [], itens = rs.filter(r => r.tipo === 'item').map(r => r.item).sort((a, b) => (ITEM[b]?.via.tipo === 'nivel') - (ITEM[a]?.via.tipo === 'nivel')), estreia = J.s.eventos.length <= 1;
  if (subiu.length) { const de = melhorCena(subiu[0] - 1), para = melhorCena(subiu.at(-1)); fila.push({ t: 'nivel', de: subiu[0] - 1, n: subiu.at(-1), itens, mo: rs.filter(r => r.tipo === 'nivel').reduce((a, r) => a + r.mo, 0) }); if (para !== de) fila.push({ t: 'casa', de: J.s.cenario || de, para }); }
  const cq = estreia ? [] : rs.filter(r => r.tipo === 'conquista').map(r => r.id), cheio = subiu.length && (metaFeita || rs.some(r => r.tipo === 'chefe')), xp = id => R.CONQUISTAS.find(x => x.id === id)?.xp || 0;
  for (const r of rs) if (r.tipo === 'chefe') fila.push({ t: 'chefe', id: r.id });
  // festa demais cansa: medalhas dividem uma tela só, ou esperam em Personagem
  if (cq.length && cheio) { visto({ novas: [...(J.s.visto.novas || []), ...cq].slice(-20) }); pontos(); } else if (cq.length) fila.push({ t: 'conquista', id: cq.sort((a, b) => xp(b) - xp(a))[0], ids: cq }); if (metaFeita) fila.push({ t: 'meta', id: metaFeita });
  if (!subiu.length && itens.length) fila.push({ t: 'item', itens }); const calada = estreia && rs.find(r => r.tipo === 'conquista');
  const prox = () => { const f = fila.shift(); if (f) return festa(f, prox); refaz(); if (subiu.length && J.tela === 'inicio') setTimeout(() => telaViva()?.diz?.(fala('nivel')), 500); if (calada) setTimeout(() => medalhaAvulsa(calada.id), 5200); }; prox();
}

const vestivel = i => i && !['festa', 'pose', 'cenario', 'entrada', 'moldura'].includes(i.slot);

/** f = { t: 'nivel'|'casa'|'item'|'conquista'|'chefe'|'meta', ... }; depois() roda ao fechar */
export function festa(f, depois) {
  calaAviso(); limpaFx(); const T0 = f.t, lista = (f.itens || []).map(i => ITEM[i]).filter(Boolean), acha = i => R.CONQUISTAS.find(x => x.id === i); let item = lista[0], fechou = false;
  const q = T0 === 'conquista' && acha(f.id), varias = q && f.ids?.length > 1 && f.ids.map(acha).filter(Boolean), ch = T0 === 'chefe' && R.CHEFES_MES.find(x => x.id === f.id), meta = T0 === 'meta' && J.s.metas.find(m => m.id === f.id), casa = T0 === 'casa' && CENAS.find(x => x.id === f.para);
  const [grito, sub] = { nivel: [`Nível ${f.n}`, R.tituloDe(f.n || 1)], casa: ['Casa nova', casa?.nome], conquista: varias ? [`${varias.length} medalhas`, 'de uma vez só'] : ['Medalha', q?.nome], chefe: ['Venceu!', ch?.nome], meta: ['Meta batida', meta?.nome], item: ['É seu!', item?.nome] }[T0];
  const grande = letraGrande(), titulo = h('div.festa-titulo', T0 === 'nivel' && ic('nivel'), h('h2.festivo', { tabIndex: -1 }, grito), sub && h('p', sub)), cena = h('div.festa-cena', !grande && titulo), pe = h('div.festa-pe'), el = h('div.festa.f-' + T0, { role: 'dialog', 'aria-modal': 'true', tabIndex: -1, 'aria-label': `${grito}. ${sub || ''}` }, grande && titulo, cena, pe); $('#jogo').append(el); const solta = camada(el, () => fecha()); prende(el); titulo.querySelector('h2').focus({ preventScroll: true });
  const lugar = casa ? f.de || cenaAtual() : 'simples', p = new Palco(cena, { cena: lugar, ctx: ctxCena(casa ? {} : { evento: null }), topo: grande ? 12 : innerHeight < 620 ? 96 : casa ? 100 : 150, cheio: ch ? .4 : .56, ...(ch && { maior: innerWidth < 360 ? 1 : 1.5, x: .5 }), visual: J.s.visual, equip: vestido(), pet: null, semPersonagem: !!q, gira: !q }); p.aoMontar = () => { const c = p.corTopo(); corDoTopo(c); if (grande && c) { titulo.dataset.texto = cena.dataset.texto; titulo.style.background = c; } };
  if (q) cena.append(h('div.festa-medalhas', (varias || [q]).slice(0, 4).map(k => fotoMedalha(k.id, varias ? 2 : 4))));
  if (ch) { p.x = -40; import('../mundo/chefes.js').then(m => { const quadros = Array.from({ length: 8 }, (_, i) => tela(m.chefe(ch.id, 'derrota', i), 1)); let i = 0; p.adorno = { c: quadros[0], x: 6 }; const r = setInterval(() => { p.adorno.c = quadros[Math.min(7, ++i)]; p.sinal = null; if (i > 7 || fechou) clearInterval(r); }, calmo() ? 10 : 130); }).catch(() => {}); }
  const prova = () => { p.veste(J.s.visual, { ...vestido(), ...(vestivel(item) && item.slot !== 'pet' ? { [item.slot]: item.id } : {}) }, item?.slot === 'pet' ? { id: item.id, estagio: 1 } : null); p.base = item?.anim || 'parado'; }; if (item) prova();
  const leva = () => { const r = J.s.equip[item.slot] === item.id ? { ok: true } : veste(item.id); som(r.ok ? 'compra' : 'nao'); fecha(); }, mostra = () => abre('partilha', 'comp', T0 === 'item' || casa ? 'nivel' : T0, { conquista: q && { ...q }, meta: meta || undefined, chefe: ch || undefined, item, nivel: f.n || resumo().nivel, ...(casa && { cena: f.para }) });
  function monta() {
    const diz = varias ? varias.map(k => k.nome).join(', ') + '.' : q ? q.frase : ch ? CHEFES.find(x => x.id === ch.id)?.derrota || 'Caiu.' : meta ? 'Você disse que ia. Foi.' : casa ? 'A mudança já foi feita. As caixas são por sua conta.' : null, mo = f.mo > 0 && h('span.saldo', ic('moeda'), `+${f.mo}`);
    troca(pe, diz && h('p', diz), lista.length > 1 && h('div.varios', { role: 'group', 'aria-label': 'O que você ganhou' }, lista.map(i => h('button', { 'aria-pressed': i === item, 'aria-label': i.nome, 'data-foco': i.id, onclick: () => { item = i; som('clique'); prova(); monta(); } }, fotoPeca(i.id, J.s.visual, 64)))),
      (item || mo) && h('div.ganho', lista.length === 1 && h('span.foto', fotoPeca(item.id, J.s.visual)), item && T0 !== 'item' && h('span.t-3', item.nome), mo),
      h('div.botoes', item ? [h('button.botao.principal.largo', { onclick: leva }, item.slot === 'pet' ? 'Levar comigo' : vestivel(item) ? 'Vestir agora' : 'Usar agora'), h('button.botao.texto.largo', { onclick: () => fecha() }, 'Depois')]
        : [h('button.botao.principal.largo', { onclick: () => { if (casa && J.s.cenario) muda({ cenario: null }, true); fecha(); } }, casa ? 'Entrar' : 'Continuar'), casa && J.s.cenario ? h('button.botao.texto.largo', { onclick: () => fecha() }, 'Ficar onde estou') : h('button.botao.texto.largo', { onclick: mostra }, ic('compartilhar'), 'Mostrar para alguém')]));
  }
  const fecha = () => { if (fechou) return; fechou = true; solta(); p.fim(); limpaFx(); el.remove(); corDoTopo(telaViva()?.p?.corTopo?.()); depois?.(); }; monta();
  p.pronto.then(() => { if (fechou) return; if (T0 === 'nivel') return; if (casa) setTimeout(async () => { if (fechou) return; await p.vira(f.para, ctxCena()); if (!fechou) p.comemora('festa', 2.4); }, 700); else if (!q) p.comemora(ch ? 'vitoria' : undefined, 2.4); });
  som(T0 === 'nivel' ? 'nivel' : q ? 'medalha' : casa ? 'completo' : 'vitoria'); vibra([20, 40, 20, 40, 80]); le(`${grito}. ${sub || ''}`); if (T0 === 'nivel') { setTimeout(() => !fechou && confete(), 300); p.pronto.then(() => setTimeout(() => !fechou && p.sobe(f.n), calmo() ? 0 : 1500)); }   // confete primeiro, a pessoa depois
}
