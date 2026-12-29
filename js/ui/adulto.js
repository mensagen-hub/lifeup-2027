
import { J, h, ic, hoje, contexto, conclui, desfaz, alvoCtx, premios, refaz, semXP, R, M } from './app.js';
import { textos, carregaTextos } from '../jogo/textos.js';
import { aviso, vibra, calmo, troca, comFoco } from './base.js';
import { dentro, palavra, linha, marcar } from './pecas.js';
import { pedestal, quadroDe } from './frase.js';
import { placarDeXP, POUSO } from './recompensa.js';
import { gruda } from './recorte.js';
import { coisa } from './palco.js';
import { som } from './som.js';
import { estilo } from './estilo.js';
await Promise.all([estilo('pecas'), estilo('inicio'), estilo('evolucao'), carregaTextos().catch(() => {})]);

const GRUPOS = [['adulto', 'Adulto'], ['gentileza', 'Gentileza'], ['relampago', 'Coisas rápidas']], TETO = 7, VALEM = 3;
 
const OBJETO = { boleto: 'md-boletos', grana: 'area-dinheiro', compras: 'area-dinheiro', mercado: 'ecobag', louca: 'md-inimigodelivery', cozinha: 'md-inimigodelivery', delivery: 'md-inimigodelivery', airfryer: 'md-airfryer', casa: 'area-livre', cama: 'sono', pendencia: 'md-semanaperfeita', trabalho: 'area-carreira', projeto: 'area-carreira', social: 'md-compartilhou', gentileza: 'cuidado', saude: 'area-saude' }, ROUPA = /roupa|look|camisa/i;
const quadro = m => { const o = ROUPA.test(m.nome) && m.tag !== 'cama' ? 'md-guardaroupa30' : OBJETO[m.tag]; return o ? h('span.coisa', coisa(o)) : quadroDe(m); };
export function abreAvulsas() {
  let grupo = 'adulto', teto = TETO, aberto = null, preso = false, fila = [], relPremio = 0; const cx = h('div.ev-lado'), foi = id => J.s.eventos.find(e => e.id === `${hoje()}:${id}`), total = () => R.resumo(J.s, hoje()).xp;
  const xp = placarDeXP({ xp: total, semHoje: () => R.resumo({ ...J.s, eventos: J.s.eventos.filter(e => e.d !== hoje()), bonus: J.s.bonus.filter(b => b.d !== hoje()) }, hoje()).xp, aoPousar: () => som('xp') });
  const dito = h('p.t3', { role: 'status' }), estrelas = h('div.ev-tres', { 'aria-hidden': 'true' }), feitas = () => J.s.eventos.filter(e => e.d === hoje() && e.t === 'ctx' && !/^at-/.test(e.m) && e.z !== 'limite').length  ;
  const entrega = () => { const rs = fila.filter(r => J.s.eventos.some(e => e.id === r.evento.id)); fila = []; const pr = rs.flatMap(r => r.recompensas), ns = rs.flatMap(r => r.subiu); if (pr.length || ns.length) { xp.pousaTudo(); premios(pr, ns); } };
  const fiz = (m, b) => {
    if (preso) return; const antes = total(), r = conclui(alvoCtx(m), hoje()); if (!r.evento || r.motivo) return aviso('Essa não deu para registrar agora.', { tipo: 'ruim' }); preso = true; b.setAttribute('aria-pressed', 'true'); som('feito'); vibra([14, 40, 10]); const ev = r.evento, extra = total() - antes - ev.xp; if (extra > 0) xp.premia(ev.id, extra, b, ev.id); if (ev.xp) xp.voa(ev.id, ev.xp, b, ev.id); else xp.placar();
    aviso(r.ganhos.aviso ? semXP(r.ganhos.aviso) + '.' : 'Uma a menos.', { acao: 'Desfazer', icone: 'check', faz: () => { desfaz(ev.id); pinta(); } }); setTimeout(() => { preso = false; pinta(); }, calmo() ? 60 : 420); fila.push(r); clearTimeout(relPremio); relPremio = setTimeout(entrega, calmo() ? 120 : POUSO + 240);
  };
  function pinta() {
    const c = contexto(), n = feitas(), l = textos.missoes.filter(m => m.tipo === grupo && (foi(m.id) || M.cabe(m.quando, c))); xp.some(id => J.s.eventos.some(e => e.id === id)); xp.placar();
    dito.textContent = n >= VALEM ? 'Três de três. O resto conta para as medalhas.' : n ? n === 1 ? 'Uma já foi. Mais duas valem XP hoje.' : 'Duas já foram. Mais uma vale XP hoje.' : 'As três primeiras do dia valem XP.'; troca(estrelas, Array.from({ length: VALEM }, (_, i) => h('span' + (i < n ? '.ja' : ''), i < n ? coisa('xp') : ic('estrela'))));
    comFoco(() => troca(cx, h('div.regua', { role: 'tablist', 'aria-label': 'Tipo' }, GRUPOS.map(([id, t]) => h('button', { role: 'tab', 'aria-selected': String(grupo === id), onclick: () => { if (grupo === id) return; som('clique'); grupo = id; teto = TETO; aberto = null; pinta(); } }, t))),
      h('ul.lista.ev-tarefas', l.slice(0, teto).map(m => { const ev = foi(m.id), ab = aberto === m.id; const l1 = linha(m.nome, { nota: ab && m.frase, abre: () => { som('clique'); aberto = ab ? null : m.id; pinta(); }, at: { 'data-foco': 'v' + m.id, 'aria-expanded': String(ab) }, fim: marcar((ev ? 'Desfazer: ' : 'Fiz: ') + m.nome, !!ev, e => { if (preso) return; if (ev) { desfaz(ev.id); pinta(); } else fiz(m, e.currentTarget); }, { 'data-foco': 'faz' + m.id }) }); l1.prepend(quadro(m)); return h('li' + (ev ? '.feita' : ''), l1); })),
      l.length > teto && h('div.ev-no-meio', palavra('Mostrar mais', () => { som('clique'); teto += 12; pinta(); }))));
  }
  const heroi = h('section.ev-heroi', h('div.ev-placar-meta', estrelas, dito), pedestal('geladeira').el), barra = h('div.ev-xp', xp.el);
  const j = dentro({ titulo: 'Vida adulta', corpo: h('div.ev-meta.ev-adulta', heroi, barra, cx), classe: 'ev-funda', aoFechar: () => { solta(); clearTimeout(relPremio); xp.fim(); refaz(); if (fila.length) setTimeout(entrega, 300); } }); j.el.classList.add('com-ceu'); const solta = gruda(barra, heroi); xp.placar(true); pinta(); return j;
}
