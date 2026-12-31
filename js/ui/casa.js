
import { J, ITEM, muda, resumo, CENAS, ITENS, tarde } from './app.js';
import { enfeitesDe } from '../jogo/enfeites.js';
import { h, ic, troca, vibra, le } from './base.js';
import { botao, selo } from './pecas.js';
import { ambiente, casaPronta, cena } from './palco.js';
import { meu, petMostrado } from './armario.js';
import { luzDoPalco } from './arara.js';
import { som } from './som.js';
import { DA_CASA } from './palavras.js';

const PRONTOS = { has: casaPronta }, DESENHO = { quarto2: 'editar', ape: 'mapa', cobertura: 'sol', estudio: 'musica', mata: 'filhote', cidade: 'agua', estacao: 'raio', lenda: 'coroa' };
const NS = 'http://www.w3.org/2000/svg', p = (d, fill) => { const e = document.createElementNS(NS, 'path'); e.setAttribute('d', d); e.setAttribute('fill', fill); return e; };
 
function caixote(id) { const s = document.createElementNS(NS, 'svg'); s.setAttribute('viewBox', '0 0 120 120'); s.setAttribute('aria-hidden', 'true'); s.append(p('M14 42 60 60v52L14 92Z', '#C98B4F'), p('M106 42 60 60v52l46-20Z', '#E0A868'), p('M14 42 60 25l46 17-46 18Z', '#F0C48C'), p('M33 35 79 52v14l-8 3V56L25 38.500Z', '#F6B73C'), p('M14 42 4 54l44 19 12-13Z', '#D99A5C'), p('M106 42l10 12-44 19-12-13Z', '#EDB678')); return h('span.eu-caixote', s, h('span.eu-etiqueta', ic(DESENHO[id] || 'foto'))); }
const vista = (id, op) => PRONTOS.has(id) ? ambiente(id, op) : caixote(id);

 
function assenta(rola) {
  const r = rola.getBoundingClientRect(), em = e => e.getBoundingClientRect().bottom - r.bottom + 12, a = rola.querySelector('[aria-pressed=true]'), p = rola.querySelector('.proxima'); if (!a || r.height < 60) return;
  rola.scrollTop += Math.max(0, Math.min(a.getBoundingClientRect().top - r.top - 8, Math.max(em(a), p ? em(p) : 0)));
}

export function cenarios(T) {
  const nv = () => resumo().nivel, L = () => [...CENAS, ...ITENS.filter(i => i.slot === 'cenario' && meu(i.id)).map(i => ({ id: i.id, nome: i.nome, nivel: 0 }))]; let ver = ITEM[T.item]?.slot === 'cenario' && meu(T.item) ? T.item : L().some(x => x.id === J.s.cenario) ? J.s.cenario : 'quarto', chave = ''; T.item = null;
  const dentro = h('div.eu-morada', { 'aria-hidden': 'true' }), longe = h('div.eu-longe'), palco = h('div.eu-casa', { role: 'img' }, dentro, longe); T.palco.append(palco); let c0 = null, vez = 0; const escolhido = () => J.s.cenario || 'quarto';
  function mora(id) { som('carimbo'); vibra(12); muda({ cenario: id === 'quarto' ? null : id }); T.pinta(); c0?.faz('festa'); }
  const seguinte = () => CENAS.find(x => x.nivel > nv())?.id, niveis = n => n === 1 ? 'Falta 1 nível' : `Faltam ${n} níveis`;
   
  const andou = c => { const r = resumo(), de = CENAS.findLast(x => x.nivel <= r.nivel).nivel; return Math.round((r.nivel + r.pct - de) / (c.nivel - de) * 100); };
   
  function abreCasa(aberto) {
    const v = ++vez, hora = luzDoPalco(), vazia = !aberto || !PRONTOS.has(ver); palco.setAttribute('aria-label', `${L().find(x => x.id === ver).nome}${aberto ? '' : ', ainda na névoa'}`);
    if (!vazia) { const o = { visual: J.s.visual, pet: petMostrado(), casa: { id: ver, nivel: nv() }, hora, enfeites: enfeitesDe(J.s) }; dentro.hidden = false; troca(longe); if (c0) c0.troca(o); else c0 = cena(dentro, { ...o, camera: 'mesaCorpo' }); return; }   
    const e = vista(ver, { hora, alt: '', previa: !aberto }), im = e.querySelector('img'), pousa = () => { if (v !== vez) return; e.classList.remove('vem'); for (const x of [...longe.children]) if (x !== e) x.remove(); dentro.hidden = true; };
    e.classList.add('vem'); longe.append(e); if (!im || im.src && im.complete) pousa(); else for (const n of ['load', 'error']) im.addEventListener(n, pousa, { once: true });
  }
  let desenhada = ''; function grade() {
    const k = JSON.stringify([nv(), L().map(x => x.id)]); if (k === desenhada) return; const nasce = !desenhada; desenhada = k; const px = seguinte();
    troca(T.rola, h('ul.arara.eu-casas', { 'aria-label': 'Casas' }, L().map(x => { const ab = nv() >= x.nivel; return h('li', h('button.opcao' + (ab ? '' : '.trancada') + (x.id === px ? '.proxima' : ''), { 'data-foco': 'c' + x.id, 'data-cena': x.id, onclick: () => { vibra(8); som(ab ? 'clique' : 'surpresa'); ver = x.id; le(x.nome); T.pinta(); } }, h('span.eu-casa-mini', vista(x.id, { previa: !ab })), h('span', x.nome), !ab && (x.id === px ? [h('small.eu-perto', h('span', niveis(x.nivel - nv()).replace(/ níve.*/, ''), h('i', niveis(x.nivel - nv()).match(/ níve.*/)[0]))), h('span.barra', { 'aria-hidden': 'true', style: `--p:${andou(x)}` }, h('span.trilho', h('i')))] : h('small', ic('cadeado'), `Nível ${x.nivel}`)), ab && h('small'), selo())); })));
    return nasce;
  }
  function refaz() {
    const c = L().find(x => x.id === ver), aberto = nv() >= c.nivel, meuLugar = escolhido() === ver, falta = c.nivel - nv(), k = JSON.stringify([ver, aberto, escolhido(), nv(), luzDoPalco()]); if (k === chave) return; chave = k;
    const diz = PRONTOS.has(ver) && aberto ? DA_CASA[ver] : !aberto ? seguinte() === ver ? `Sua próxima casa. ${niveis(falta)}.` : `Abre no nível ${c.nivel}.` : meuLugar ? 'Escolhido. Você muda quando as caixas chegarem.' : 'Já é seu. A mudança está a caminho.';
    troca(T.barra, h('div.meio', h('h2.t2', c.nome), h('p.nota', diz)), aberto && !meuLugar && botao('Morar aqui', () => mora(ver), '.menor', { 'data-foco': 'mora', 'aria-label': `Morar em ${c.nome}` }), aberto && meuLugar && botao('O que mora aqui', () => { som('clique'); tarde(() => import('./enfeites.js')).then(m => m.enfeites(() => { if (T.viva !== false) abreCasa(true); }), () => {}); }, '.segundo.menor', { 'data-foco': 'enfeites' })); if (palco.dataset.ver !== ver + luzDoPalco() + aberto) { palco.dataset.ver = ver + luzDoPalco() + aberto; abreCasa(aberto); }
    const nasce = grade(); for (const b of T.rola.querySelectorAll('[data-cena]')) { const x = L().find(q => q.id === b.dataset.cena), ab = nv() >= x.nivel, meuL = escolhido() === x.id; b.setAttribute('aria-pressed', String(ver === x.id)); b.classList.toggle('usa', meuL); b.classList.toggle('prova', ver === x.id && !meuL); if (ab) b.querySelector('small').textContent = meuL ? 'Sua casa' : 'Aberta'; b.setAttribute('aria-label', `${x.nome}, ${ab ? meuL ? 'é onde você mora' : PRONTOS.has(x.id) ? 'aberta' : 'a mudança está a caminho' : `abre no nível ${x.nivel}`}`); } if (nasce) assenta(T.rola);
  }
  return { refaz, fim() { vez++; c0?.fim(); palco.remove(); } };
}
