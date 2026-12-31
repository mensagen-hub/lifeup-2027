
import { J, visto, muda, h, melhorCena, CENAS, vestido, veste, resumo, telaViva, refaz, pontos, medalhaAvulsa, abre, petAtual, contexto, vai, R, ITEM, num } from './app.js';
import { confete, vibra, calmo, le, temJanela, temaAgora } from './base.js';
import { CHEFES } from '../jogo/chefes.js';
import { nomeDaMeta } from '../jogo/modelos.js';
import { fala } from './inicio.js';
import { cena, ambiente, bicho, peca, coisa, chegaram, casaPronta, veste3d } from './palco.js';
import { FICHA, derrotado } from './chefes.js';
import { botao, palavra } from './pecas.js';
import { noMeio, pousada } from './recorte.js';
import { medalha } from './lembranca.js';
import { objetoDaArea } from './frase.js';
import { minuscula, lista, extenso, DA_CASA } from './palavras.js';
 
const nomesDas = ms => ms.length > 3 ? lista([...ms.slice(0, 2).map(m => m.nome), `mais ${extenso(ms.length - 2)}`]) : lista(ms.map(m => m.nome));
import { pano, palco, clarao, gente, passa } from './pano.js';
import { horaAgora } from './hora.js';
import { ic } from './icones.js';
import { som } from './som.js';
import { vinil, adiantaVinil } from './vinil.js';
import { estilo } from './estilo.js';
await estilo('festa');

 
export function premia(rs, subiu = [], metaFeita) {
  adiada = false; if (subiu.length) adiantaVinil(subiu.at(-1));
  const fila = [], pesa = l => l.sort((a, b) => xp(b) - xp(a)), xp = id => acha(id)?.xp || 0, dele = i => ITEM[i]?.via.tipo === 'chefe' && rs.some(r => r.tipo === 'chefe' && r.id === ITEM[i].via.id), itens = rs.filter(r => r.tipo === 'item').map(r => r.item).filter(i => !dele(i)).sort((a, b) => (ITEM[b]?.via.tipo === 'nivel') - (ITEM[a]?.via.tipo === 'nivel')), estreia = J.s.eventos.length <= 1;
  
  for (const r of rs) if (r.tipo === 'chefe') fila.push({ t: 'chefe', id: r.id, itens: rs.filter(x => x.tipo === 'item' && dele(x.item) && ITEM[x.item].via.id === r.id).map(x => x.item) });
  const cq = estreia ? [] : pesa(rs.filter(r => r.tipo === 'conquista').map(r => r.id)), cheio = subiu.length && (metaFeita || rs.some(r => r.tipo === 'chefe'));
  
  
  if (subiu.length && !estreia) { const de = melhorCena(subiu[0] - 1), para = melhorCena(subiu.at(-1)); fila.push({ t: 'nivel', de: subiu[0] - 1, n: subiu.at(-1), itens, mo: rs.filter(r => r.tipo === 'nivel').reduce((a, r) => a + r.mo, 0), casa: para !== de && para, ids: cheio ? [] : cq }); }
  
  if (cq.length && cheio) { visto({ novas: [...(J.s.visto.novas || []), ...cq].slice(-20) }); pontos(); } else if (cq.length && !subiu.length) fila.push({ t: 'conquista', id: cq[0], ids: cq }); if (metaFeita) fila.push({ t: 'meta', id: metaFeita });
  if (!subiu.length && itens.length) fila.push({ t: 'item', itens }); const calada = estreia && rs.find(r => r.tipo === 'conquista');
  const prox = () => { const f = fila.shift(); if (f) return festa(f, prox); refaz(); if (subiu.length && !estreia && J.tela === 'inicio') setTimeout(() => telaViva()?.diz?.(adiada ? 'A casa nova espera em Personagem.' : fala('nivel', 0, 34)), 500); if (calada) setTimeout(() => medalhaAvulsa(calada.id), 5200); }, espera = () => temJanela() || !document.querySelector('#telas .tela') || document.querySelector('#abre, #cria, #plano, #carrega') ? setTimeout(espera, 300) : prox(); espera();   
}

let adiada = false;   
const NO_CORPO = new Set(['cabeca', 'cabelo', 'olhos', 'rosto', 'pescoco', 'torso', 'pernas', 'pes', 'pulso', 'mao', 'costas']), acha = i => R.CONQUISTAS.find(x => x.id === i);
 
const SUBIU = ['Olha até onde você veio.', 'Mais um, no seu passo.', 'Seu eu de janeiro ia gostar de ver.', 'Um pouco por dia. Olha o tanto.', 'Cabe orgulho aqui.', 'Quem fez isso foi você.', 'Seu cantinho cresce junto.'], subiu = n => n >= 100 ? 'Você zerou 2027.' : n <= 2 ? 'Começou. E começou bem.' : SUBIU[n % SUBIU.length];
 

 
function lar(id, nivel) {
  const lugar = h('div.fs-lugar', { 'aria-hidden': 'true' }), c = cena(lugar, { visual: J.s.visual, pet: petAtual(), casa: { id, nivel }, hora: horaAgora(), clima: contexto().clima });
  let abre1, bis = 0, vez = 0; const porta = new Promise(ok => { abre1 = ok; });   
  if (calmo()) abre1(); else { const n = ambiente(id, { nivel, previa: true }), abriu = () => { lugar.classList.remove('nublado'); n.classList.add('abre'); abre1(); }; n.classList.add('fs-nuvem'); lugar.classList.add('nublado'); c.el.append(passa(n)); n.firstChild.addEventListener('load', () => setTimeout(abriu, 420), { once: true }); setTimeout(abriu, 1600); }
  Promise.all([porta, c.aoVivo]).then(() => { if (!lugar.isConnected || calmo()) return; c.faz('festa'); bis = setInterval(() => c.faz(['oi', 'festa'][vez++ % 2]), 7600); });
  return { el: lugar, porta, faz: c.faz, troca: o => c.troca(o), fim() { clearInterval(bis); c.fim(); } };
}
 
const ouroOuNoite = () => temaAgora() === 'escuro' ? '--ceu' : '--ouro-suave';
 
const numero = n => { const e = h('div.fs-nivel', { 'aria-hidden': 'true' }, h('span', 'Nível '), h('b', vinil(num(n)))); e.dataset.n = num(n).length; e.style.setProperty('--n', num(n).length); return e; };



export function festa(f, depois) {
  const T0 = f.t, itens = (f.itens || []).map(i => ITEM[i]).filter(Boolean); let item = itens[0], vivo = null;
  const q = T0 === 'conquista' && acha(f.id), ms = (q && !(f.ids?.length > 1) ? [f.id] : f.ids || []).map(acha).filter(Boolean), meta = T0 === 'meta' && J.s.metas.find(m => m.id === f.id), feitas = meta ? Math.max(meta.total || 0, J.s.eventos.filter(e => e.m === meta.id).reduce((a, e) => a + (e.q ?? 1), 0)) : 0, casa = f.casa && casaPronta(f.casa) && CENAS.find(x => x.id === f.casa);
  const leva = () => abre('partilha', 'comp', T0 === 'item' ? 'nivel' : T0, { conquista: q && { ...q }, meta: meta || undefined, chefe: T0 === 'chefe' ? R.CHEFES_MES.find(x => x.id === f.id) : undefined, item: T0 === 'chefe' ? undefined : item, nivel: f.n || resumo().nivel, ...(casa && { cena: f.casa }) });
  const continua = () => botao('Continuar', () => { som('clique'); j.fecha(); }), mostra = () => palavra('Mostrar para alguém', leva), segue = (t, faz) => palavra(t, () => { som('clique'); faz?.(); j.fecha(); });
  const usa = async e => { if (!await chegaram(item.id, e.currentTarget, 'Essa peça precisa de internet na primeira vez. Ela espera no armário.')) return; const r = J.s.equip[item.slot] === item.id ? { ok: true } : veste(item.id); som(r.ok ? 'compra' : 'nao'); if (!casa) return j.fecha(); if (r.ok) { vivo.troca({ equip: vestido() }); premia1(); } };
  const mora = () => { som('carimbo'); vibra(12); muda({ cenario: f.casa === 'quarto' ? null : f.casa }); if (J.tela !== 'inicio') vai('inicio'); j.fecha(); };
  const espolio = () => Object.values(ITEM).find(i => i.via.tipo === 'chefe' && i.via.id === f.id && J.s.inv.includes(i.id));
  if (T0 === 'chefe') item ||= espolio();
  const veste1 = () => NO_CORPO.has(item?.slot) || item?.slot === 'festa', comEla = () => veste1() ? { ...vestido(), [item.slot]: item.id } : vestido(), botaoItem = () => item.slot === 'pet' ? 'Levar comigo' : 'Usar agora';
  const so = (i, k = .96) => noMeio(i.slot === 'pet' ? bicho(i.id) : peca(i.id), k, k), ouro = () => f.mo > 0 && h('span.fs-moeda', coisa('moeda'), h('b', '+' + num(f.mo)), ' moedas');
  const escolhas = () => itens.length > 1 && h('div.fs-varios', { role: 'group', 'aria-label': 'O que você ganhou' }, itens.map(i => h('button', { 'aria-pressed': String(i === item), 'aria-label': i.nome, onclick: () => { item = i; som('clique'); vibra(8); prova(); } }, h('span.fs-caixa', so(i, .84)))));
  const posta = () => item && J.s.equip[item.slot] === item.id;
  const vesteJa = () => !posta() && h('button.chip.agir', { onclick: usa }, item.slot === 'pet' ? 'Levar' : NO_CORPO.has(item.slot) ? 'Vestir' : 'Usar');
  const premio = () => [escolhas(), item && h('div.fs-premio', itens.length === 1 && h('span.fs-peca', so(item)), h('span.meio', h('span.t3', item.nome), h('span.nota', item.slot === 'pet' ? 'quer ir com você' : casa && posta() ? 'já está em você' : 'já está no armário')), casa && vesteJa()),
    (f.mo > 0 || T0 === 'nivel' && ms.length > 0) && h('div.fs-veio', ouro(), T0 === 'nivel' && ms.length > 0 && h('span.fs-junto', ms.slice(0, 3).map(m => medalha(m.id)), h('span', `${ms.length > 1 ? 'Medalhas' : 'Medalha'}: ${nomesDas(ms)}.`)))], premia1 = () => j.troca({ extra: premio() });
  
  const mostraItem = () => item.slot === 'pet' ? palco({ quem: vivo = gente({ so: 'bicho', pet: { id: item.id }, gesto: 'festa' }) }) : veste1() && veste3d() ? palco({ quem: vivo = gente({ so: 'pessoa', equip: comEla(), gesto: item.slot === 'festa' ? 'festa' : 'xp' }) }) : palco({ so: true, classe: '.so.pousada', coisa: pousada(peca(item.id), !item.pacote && item.id) });
  const D = {
    nivel: () => casa ? { classe: '.f-casa', cor: '--ceu', cena: () => [numero(f.n), (vivo = lar(f.casa, f.n)).el], rotulo: `Nível ${num(f.n)}`, titulo: `Casa nova: ${casa.nome}.`, texto: DA_CASA[f.casa] || 'A porta já está aberta.', extra: premio(), acoes: [botao('Morar aqui', mora), segue('Depois', () => { adiada = true; })], canto: true }
      : { cor: ouroOuNoite(), cena: () => [clarao(), numero(f.n), palco({ quem: vivo = gente({ equip: comEla(), gesto: comEla().festa ? 'festa' : 'nivel' }) })], rotulo: `Nível ${num(f.n)}`, titulo: subiu(f.n), extra: premio(), acoes: item ? [botao(botaoItem(), usa), segue(item.slot === 'pet' ? 'Depois' : 'Deixar no armário')] : [continua(), mostra()], canto: !!item },
    conquista: () => ({ cor: ouroOuNoite(), cena: () => [clarao(), palco({ coisa: ms.slice(0, 3).map(m => medalha(m.id, { grande: true })), quem: vivo = gente({ so: 'pessoa', gesto: 'conquista' }) })], titulo: ms.length > 1 ? `${['', '', 'Duas', 'Três', 'Quatro', 'Cinco'][ms.length] || ms.length} medalhas de uma vez.` : `${q.nome}.`, texto: ms.length > 1 ? `${nomesDas(ms)}.` : q.frase, extra: h('div.fs-veio', h('span.fs-xp', coisa('xp'), h('b', `+${num(ms.reduce((a, m) => a + m.xp, 0))} XP`))), acoes: [continua(), mostra()] }),
    chefe: () => ({ cor: '--verde-suave', cena: () => [clarao(), (vivo = derrotado(f.id)).el], titulo: FICHA[f.id]?.[1] || 'O chefe caiu.', texto: `“${CHEFES.find(x => x.id === f.id)?.derrota || 'Fui.'}”`, extra: item && h('div.fs-premio', h('span.fs-peca', so(item)), h('span.meio', h('span.t3', item.nome), h('span.nota', posta() ? 'já está em você' : 'já está no armário')), vesteJa()), acoes: [continua(), mostra()] }),
    meta: () => ({ cor: '--verde-suave', cena: () => [clarao(), palco({ coisa: coisa(meta?.tag === 'treino' ? 'praia-movimento' : objetoDaArea(meta?.cat)), quem: vivo = gente({ so: 'pessoa', gesto: 'festa' }) })], titulo: 'Você disse que ia. Foi.', texto: meta?.freq.tipo === 'unica' || feitas < 2 ? `${meta ? nomeDaMeta(meta) : 'Meta'}: feita.` : `${num(feitas)} ${meta.unidade || 'vezes'}. O sofá pediu notícias.`, acoes: [continua(), mostra()] }),
    item: () => ({ cor: '--ceu', cena: () => [clarao(), mostraItem()], titulo: item?.slot === 'pet' ? `${item.nome} chegou.` : `${item?.nome}.`, texto: item?.slot === 'pet' ? 'Veio para ficar. O sofá já tem dono.' : itens.length > 1 ? 'São suas. Já estão no armário.' : 'É sua. Já está no armário.', extra: escolhas(), acoes: [botao(botaoItem(), usa), segue(item.slot === 'pet' ? 'Depois' : 'Deixar no armário')] }),
  }, d = D[T0]();
  const j = pano({ ...d, cena: d.cena(), classe: `.f-${T0}${d.classe || ''}`, canto: d.canto && h('button.redondo.cheio.fs-mostra', { 'aria-label': 'Mostrar para alguém', onclick: leva }, ic('compartilhar')), aoFechar: () => { vivo?.fim(); depois?.(); } });
  function prova() { const n = D[T0](); if (T0 === 'item') { vivo?.fim(); vivo = null; j.cena.replaceChildren(mostraItem()); j.el.querySelector('h2 + p').textContent = n.texto; j.el.querySelector('h2').textContent = n.titulo; } else if (!casa) { vivo?.troca({ equip: comEla() }); vivo?.faz('xp'); } j.troca({ extra: n.extra, acoes: n.acoes }); j.el.querySelector('.fs-varios [aria-pressed=true]')?.focus({ preventScroll: true }); }
  som(T0 === 'nivel' ? 'nivel' : q ? 'medalha' : 'vitoria'); vibra([20, 40, 20, 40, 80]); le([d.rotulo, d.titulo, d.texto].filter(Boolean).join('. ').replaceAll('..', '.')); const chove = () => j.aberta && confete(T0 === 'item' ? 30 : 60); if (vivo?.porta) vivo.porta.then(chove); else setTimeout(chove, calmo() ? 0 : 260); return j;   
}
