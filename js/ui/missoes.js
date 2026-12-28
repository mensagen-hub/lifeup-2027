// Evolução: semana, mês e ano num gráfico só de cada vez; o dia escolhido no gráfico é a lista de baixo. Daqui saem o detalhe e a criação de meta.
import { J, muda, registra, h, ic, hoje, agora, R, M, E, num, contexto, conclui, desfaz, alvoMeta, alvoHoje, alvoCtx, premios, refaz, semXP, tarde } from './app.js';
import { comFoco, figura, troca, aviso, folha, pergunta, vazio, vibra, calmo } from './base.js';
import { CATEGORIAS, MODELOS } from '../jogo/modelos.js';
import { MOMENTOS, momentoDe, leveDe, temLeve, estaLeve, naoHoje, achados, TOTAL_ACHADOS } from '../jogo/ciclo.js';
import { textos } from '../jogo/textos.js';
import { som } from './som.js';
import { estilo } from './estilo.js';
await estilo('evolucao');

const L7 = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'], D7 = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'], NM = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
export const MES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const maiuscula = t => t[0].toUpperCase() + t.slice(1), n1 = (n, um, varios) => n === 1 ? um : varios, clique = f => (...a) => { som('clique'); f(...a); };
const porExtenso = d => `${+d.slice(8)} de ${MES[+d.slice(5, 7) - 1]}`, soma = m => J.s.eventos.filter(e => e.m === m.id).reduce((a, e) => a + (e.q ?? 1), 0), ontem = () => R.somaDias(hoje(), -1), marcavel = d => d === hoje() || d === ontem();
export const freqTexto = f => f.tipo === 'semana' ? (f.vezes === 7 ? 'todo dia' : f.vezes === 1 ? '1 vez por semana' : `${f.vezes} vezes por semana`) : f.tipo === 'dias' ? (f.dias.length === 7 ? 'todo dia' : f.dias.map(d => L7[d]).join(', ')) : 'uma vez no ano';
export const metaDe = m => ({ id: 'm' + E.idCurto(7), nome: m.missao || m.nome, cat: m.cat, ref: m.id ?? null, freq: m.freq, total: m.total ?? null, unidade: m.unidade || '', por: m.por || 1, prazo: '2027-12-31', dif: m.dif || 2, privada: true, estado: 'ativa', criada: R.diaDe(agora()), lembrete: null, ...(m.tag && { tag: m.tag }), ...(m.momento && { momento: m.momento }) });
const PELA_TAG = { treino: 'exercicio', livro: 'livro', estudo: 'livro', agua: 'agua', sono: 'sono', cama: 'sono', boleto: 'conta', pendencia: 'conta', casa: 'casa', louca: 'casa', cozinha: 'comida', airfryer: 'comida', delivery: 'comida', mercado: 'comida', saude: 'cuidado', gentileza: 'cuidado', social: 'gente', grana: 'grana', compras: 'grana', projeto: 'carreira', trabalho: 'carreira', bem: 'mente', lugar: 'viver', hobby: 'musica' };
/** Nome da figura (icones.js) de uma meta, missão ou evento */
export const figuraDe = m => PELA_TAG[m.tag] || m.cat || m.c || 'livre';

/* ---------- marcar: um toque, um aviso com Desfazer, e a festa se teve prêmio ---------- */
let preso = false;
function marca(bt, alvo, dia) {
  if (preso) return; const r = conclui(alvo, dia); if (!r.evento || r.motivo) { aviso('Essa não deu para registrar agora.', { tipo: 'ruim' }); return refaz(); }
  preso = true; bt.setAttribute('aria-pressed', 'true'); som('feito'); vibra([14, 40, 10]); aviso(r.ganhos.aviso ? semXP(r.ganhos.aviso) : `Feito. +${r.ganhos.xp} XP`, { acao: 'Desfazer', tipo: 'bom', faz: () => { desfaz(r.evento.id); renova(); } });
  setTimeout(() => { preso = false; refaz(); renova(); if (r.recompensas.length || r.subiu.length || r.metaFeita) premios(r.recompensas, r.subiu, r.metaFeita); }, calmo() ? 60 : 380);
}
let renova = () => {};   // a folha aberta por cima, se houver, também se redesenha
const botaoMarcar = (nome, feita, id, faz, dia) => h('button.marcar', { 'aria-label': `${feita ? 'Desmarcar' : 'Marcar'}: ${nome}`, 'aria-pressed': String(!!feita), 'data-foco': 'p' + id, onclick: e => { if (preso) return; if (feita) { desfaz(`${dia}:${id}`); renova(); } else faz(e.currentTarget); } }, ic('check'));

/* ---------- gráficos ---------- */
const alturas = new Map();
function barras(ds, porDia, sel, escolhe) {
  const topo = Math.max(3, ...ds.map(d => porDia.get(d)?.length || 0)), alt = innerHeight < 640 ? 84 : 108;
  return h('div.ev-semana', { role: 'group', 'aria-label': 'Dias da semana' }, ds.map(d => {
    const n = porDia.get(d)?.length || 0, H = n ? Math.round(24 + (alt - 24) * n / topo) : 8, i = h('i', { style: `height:${alturas.get(d) ?? 8}px` }); if (alturas.get(d) !== H) { alturas.set(d, H); requestAnimationFrame(() => requestAnimationFrame(() => { i.style.height = H + 'px'; })); }
    return h('button.ev-dia' + (n ? '.fez' : ''), { disabled: d > hoje(), 'aria-pressed': String(d === sel), 'data-foco': 'd' + d, 'aria-label': `${d === hoje() ? 'Hoje, ' : ''}${D7[R.diaSemana(d)]}, dia ${+d.slice(8)}: ${n ? `${n} ${n1(n, 'atividade', 'atividades')}` : d > hoje() ? 'ainda vem' : 'livre'}`, onclick: clique(() => escolhe(d)) }, i, h('span', L7[R.diaSemana(d)]));
  }));
}
const diasDoMes = mes => new Date(Date.UTC(+mes.slice(0, 4), +mes.slice(5), 0)).getUTCDate(), folga = mes => (R.diaSemana(mes + '-01') + 6) % 7;
function calendario(mes, porDia, sel, escolhe) {
  const f = folga(mes); return h('div.ev-mes', { role: 'group', 'aria-label': `Dias de ${MES[+mes.slice(5) - 1]}` }, [1, 2, 3, 4, 5, 6, 0].map(d => h('span', { 'aria-hidden': 'true' }, L7[d][0].toUpperCase())),
    Array.from({ length: diasDoMes(mes) }, (_, i) => { const d = `${mes}-${String(i + 1).padStart(2, '0')}`, n = porDia.get(d)?.length || 0; return h('button' + (n ? '.fez' : '') + (d === hoje() ? '.hoje' : ''), { style: i ? '' : `grid-column:${f + 1}`, disabled: d > hoje(), 'aria-pressed': String(d === sel), 'data-foco': 'd' + d, 'aria-label': `${porExtenso(d)}: ${n ? `${n} ${n1(n, 'atividade', 'atividades')}` : 'livre'}`, onclick: clique(() => escolhe(d)) }, h('span', i + 1)); }));
}
const NS = 'http://www.w3.org/2000/svg', svg = (n, a, ...f) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); e.append(...f); return e; };
function dozeMeses(ano, porDia, abre) {
  return h('div.ev-ano', NM.map((nome, i) => { const mes = `${ano}-${String(i + 1).padStart(2, '0')}`, f = folga(mes), total = diasDoMes(mes); let n = 0;
    const pontos = Array.from({ length: total }, (_, k) => { const d = `${mes}-${String(k + 1).padStart(2, '0')}`, fez = porDia.has(d), c = f + k; n += fez; return svg('circle', { cx: 5 + c % 7 * 14, cy: 5 + (c / 7 | 0) * 14, r: 5, class: fez ? 'fez' : d > hoje() ? 'adiante' : 'vazia' }); });
    const futuro = mes > hoje().slice(0, 7); return h('button' + (futuro ? '.futuro' : hoje().startsWith(mes) ? '.agora' : ''), { disabled: futuro, 'aria-label': `${MES[i]}: ${futuro ? 'ainda vem' : `${n} ${n1(n, 'dia', 'dias')} em jogo`}`, onclick: clique(() => abre(mes)) }, h('span.t-mini', nome), futuro ? h('i') : svg('svg', { viewBox: '0 0 94 80', 'aria-hidden': 'true' }, ...pontos)); }));
}

/* ---------- a tela ---------- */
let aba = 'semana', dia = null, mesVisto = null;
registra('missoes', (el, op = {}) => {
  dia = mesVisto = null; if (op.aba) aba = op.aba; const pagina = h('div.pagina.ev'); el.append(pagina);
  const TABS = [['semana', 'Semana'], ['mes', 'Mês'], ['ano', 'Ano']], abre = id => { aba = id; dia = mesVisto = null; alturas.clear(); mostra(); el.scrollTop = 0; };
  const escolhe = d => { dia = d; mostra(); }, grande = (n, t) => h('p.ev-grande', h('span.numerao', num(n)), h('span.t-3', t));
  const feitosPorDia = () => { const p = new Map(); for (const e of J.s.eventos) (p.get(e.d) || p.set(e.d, []).get(e.d)).push(e); return p; };

  function mostra() { comFoco(desenha); }
  function desenha() {
    const y = el.scrollTop, por = feitosPorDia(), tem = J.s.metas.length > 0; troca(pagina,
      h('div.linha.pontas.ev-topo', h('h1.t-1', 'Evolução'), (tem || por.size > 0) && h('button.botao.curto', { onclick: clique(criaMeta) }, 'Nova meta')),
      tem || por.size ? [h('div.abas.ev-abas', { role: 'group', 'aria-label': 'Período' }, TABS.map(([id, n]) => h('button', { 'aria-pressed': String(aba === id), onclick: clique(() => abre(id)) }, n))), { semana, mes, ano }[aba](por)]
        : vazio('livre', 'Tudo começa com uma', 'Escolha algo pequeno. Ele aparece aqui no dia certo.', h('button.botao.principal', { onclick: clique(criaMeta) }, 'Nova meta')), portas()); el.scrollTop = y;
  }
  function semana(por) {
    const s = R.semanaDe(hoje()), ds = Array.from({ length: 7 }, (_, i) => R.somaDias(s.de, i)), n = ds.filter(d => por.has(d)).length, k = R.consistencia(J.s, hoje()), sel = dia || hoje(), falta = k.semana.alvo - n, resta = ds.filter(d => d >= hoje() && !por.has(d)).length;
    const ritmo = R.emFerias(J.s, hoje()) ? 'Férias. O ritmo espera.' : falta <= 0 ? `Semana no ritmo. ${k.semanas > 1 ? `Já são ${k.semanas}.` : 'É a primeira.'}` : !n ? '' : falta > resta ? 'Cada dia desses contou.' : falta < 3 ? `Com mais ${falta}, a semana fecha no ritmo.` : '';
    return [h('div.ev-bloco', h('div', grande(n, n1(n, 'dia em jogo', 'dias em jogo')), ritmo && h('p.t-nota', ritmo)), barras(ds, por, sel, escolhe)), !dia && esqueceu(por) && h('button.botao.texto.curto.ev-ontem', { onclick: clique(() => escolhe(ontem())) }, 'Esqueceu de marcar ontem?'), doDia(sel, por), !dia && outras()];
  }
  // ontem ainda pode ser marcado e ficou vazio: um caminho à vista, também na segunda, quando domingo já saiu da semana
  const esqueceu = por => { const d = ontem(); return !por.has(d) && marcavel(d) && !R.emFerias(J.s, d) && R.missoesHoje(J.s, d).some(m => !m.feita); };
  function mes(por) {
    const m = mesVisto || hoje().slice(0, 7), sel = dia || (hoje().startsWith(m) ? hoje() : null), n = [...por.keys()].filter(d => d.startsWith(m)).length, primeiro = [...por.keys()].reduce((a, b) => a < b ? a : b, J.s.criado || hoje()).slice(0, 7), anda = q => { const [a, b] = m.split('-').map(Number), t = new Date(Date.UTC(a, b - 1 + q, 1)); mesVisto = t.toISOString().slice(0, 7); dia = null; mostra(); };
    return [h('div.ev-bloco', h('div.linha.pontas', grande(n, `${n1(n, 'dia', 'dias')} em ${MES[+m.slice(5) - 1]}`), h('span.ev-setas', h('button.redondo', { 'aria-label': 'Mês anterior', disabled: m <= primeiro, onclick: clique(() => anda(-1)) }, ic('voltar')), h('button.redondo', { 'aria-label': 'Próximo mês', disabled: m >= hoje().slice(0, 7), onclick: clique(() => anda(1)) }, ic('seta')))), calendario(m, por, sel, escolhe)), sel && doDia(sel, por)];
  }
  function ano(por) {
    const a = Math.max(2027, +hoje().slice(0, 4)), n = [...por.keys()].filter(d => d.startsWith(a + '-')).length, ms = J.s.metas.filter(m => m.estado !== 'arquivada');
    return [h('div.ev-bloco', grande(n, `${n1(n, 'dia', 'dias')} em jogo em ${a}`), dozeMeses(a, por, m => { aba = 'mes'; mesVisto = m; dia = null; mostra(); el.scrollTop = 0; })), ms.length > 0 && h('section.secao', h('h2.t-2', 'Suas metas'), h('ul.lista', ms.map(noAno)))];
  }
  // progresso no ano, em uma linha
  function noAno(m) { const q = soma(m); return h('li.item', figura(figuraDe(m)), h('button.ev-nome', { onclick: clique(() => abreMeta(m)) }, h('span.t-3', m.nome), h('span.t-nota', m.estado === 'pausada' ? m.costume ? 'Virou costume' : 'Em pausa' : m.estado === 'feita' ? 'Concluída' : m.total ? `${num(q)} de ${num(m.total)} ${m.unidade}` : `${num(q)} ${n1(q, 'vez', 'vezes')}`), m.total > 0 && h('span.barra.ev-barra', { 'aria-hidden': 'true' }, h('i', { style: `width:${Math.min(100, q / m.total * 100)}%` })))); }

  function doDia(d, por) {
    const pode = marcavel(d), ms = pode ? R.missoesHoje(J.s, d) : [], soltas = (por.get(d) || []).filter(e => !ms.some(m => m.meta.id === e.m)), ferias = R.emFerias(J.s, d);
    const daMeta = m => h('li.item', figura(figuraDe(m.meta)), h('button.ev-nome', { onclick: clique(() => abreMeta(m.meta)) }, h('span.t-3', m.meta.nome), h('span.t-nota', d === hoje() && !m.feita && naoHoje(J.s, d).includes(m.meta.id) ? 'Hoje não. Volta outro dia' : d === hoje() && !m.feita && estaLeve(J.s, d) && temLeve(m.meta) ? `Semana leve: ${leveDe(m.meta)}` : m.meta.freq.tipo === 'unica' ? 'Uma vez e pronto' : m.semana.feitas ? `${m.semana.feitas} de ${m.semana.alvo} na semana` : maiuscula(freqTexto(m.meta.freq)))), botaoMarcar(m.meta.nome, m.feita, m.meta.id, bt => marca(bt, (d === hoje() ? alvoHoje : alvoMeta)(m.meta), d), d));
    const jaFoi = e => { const m = J.s.metas.find(x => x.id === e.m); return h('li.item', figura(figuraDe({ tag: e.tag, cat: e.c })), h('div.meio.t-3', M.missao?.(e.m)?.feito || e.nome || m?.nome || 'Atividade'), pode ? botaoMarcar(e.nome || 'Atividade', true, e.m, null, d) : null); };
    return h('section.secao', h('h2.t-2', d === hoje() ? 'Hoje' : d === ontem() ? 'Ontem' : maiuscula(`${D7[R.diaSemana(d)]}, ${porExtenso(d)}`)), d === ontem() && ms.some(m => !m.feita) && h('p.t-nota', 'Fez e esqueceu? Dá para marcar até o fim de hoje.'),
      ms.length || soltas.length ? h('ul.lista', ms.map(daMeta), soltas.map(jaFoi)) : h('p.t-nota.ev-folga', ferias ? 'Férias. Descanse.' : d === hoje() ? 'Hoje está livre.' : 'Dia livre.'));
  }
  // o que não é de hoje, para achar, ajustar ou retomar
  function outras() {
    const ids = new Set(R.missoesHoje(J.s, hoje()).map(m => m.meta.id)), l = J.s.metas.filter(m => !ids.has(m.id) && m.estado !== 'arquivada'), guardadas = J.s.metas.filter(m => m.estado === 'arquivada').length;
    return [l.length > 0 && h('section.secao', h('h2.t-2', 'Outros dias'), h('ul.lista', l.map(m => h('li', h('button.item', { onclick: clique(() => abreMeta(m)) }, figura(figuraDe(m)), h('span.meio', h('span.t-3', { style: 'display:block' }, m.nome), h('span.t-nota', { style: 'display:block' }, m.estado === 'pausada' ? m.costume ? 'Virou costume' : 'Em pausa' : m.estado === 'feita' ? 'Concluída' : maiuscula(freqTexto(m.freq)))), ic('seta')))))), guardadas > 0 && h('button.botao.texto.curto', { onclick: clique(abreGuardadas) }, `${guardadas} ${n1(guardadas, 'meta guardada', 'metas guardadas')}`)];
  }
  function portas() {
    const c = R.chefeDoMes(J.s, hoje()), g = Object.keys(J.s.conquistas).length, novas = J.s.visto.novas?.length || 0, vida = Math.max(0, c.vida - c.golpes), li = (nome, lado, faz) => h('li', h('button.item', { onclick: clique(faz) }, h('span.meio.t-3', nome), h('span.t-nota.ev-lado', lado), ic('seta')));
    return h('ul.lista', li('Vida adulta', 'Boleto, louça', abreAvulsas), li('Achados', `${achados(J.s).length} de ${TOTAL_ACHADOS}`, () => tarde(() => import('./passo.js')).then(m => m.abreAchados())), li('Medalhas', novas ? `${novas} ${n1(novas, 'nova', 'novas')}` : `${g} de ${R.medalhasDe(J.s).length}`, () => tarde(() => import('./medalhas.js')).then(m => m.conquistas())), li('Chefe do mês', c.venceu ? 'Já caiu' : `${vida} ${n1(vida, 'golpe', 'golpes')}`, () => tarde(() => import('./chefe.js')).then(m => m.abreChefe())), li('Retrospectiva', '', () => tarde(() => import('./retro.js')).then(m => m.resumos())));
  }
  mostra(); if (op.nova) setTimeout(() => el.isConnected && criaMeta(), 320); if (op.meta) { const m = J.s.metas.find(x => x.id === op.meta); if (m) setTimeout(() => el.isConnected && abreMeta(m), 320); }
  return { refaz: mostra };
});
function abreGuardadas() { const f = folha({ titulo: 'Metas guardadas', corpo: h('ul.lista', J.s.metas.filter(m => m.estado === 'arquivada').map(m => h('li', h('button.item', { onclick: clique(() => { f.fecha('mudo'); abreMeta(m); }) }, h('span.meio.t-3', m.nome), ic('seta'))))) }); }

/* ---------- vida adulta: as missões avulsas ---------- */
export function abreAvulsas() {
  const G = [['adulto', 'Adulto'], ['gentileza', 'Gentileza'], ['relampago', 'Rapidinhas']]; let grupo = 'adulto', teto = 5, aberta = null;
  const corpo = () => {
    const c = contexto(), d = hoje(), n = J.s.eventos.filter(e => e.d === d && e.t === 'ctx').length, foi = id => J.s.eventos.some(e => e.id === `${d}:${id}`), l = textos.missoes.filter(m => m.tipo === grupo && (foi(m.id) || M.cabe(m.quando, c)));
    return [h('div.abas.ev-abas', { role: 'group', 'aria-label': 'Tipo' }, G.map(([id, t]) => h('button', { 'aria-pressed': String(grupo === id), onclick: clique(() => { grupo = id; teto = 5; aberta = null; renova(); f.corpo.scrollTop = 0; }) }, t))), h('p.t-nota', { style: 'margin:16px 0 4px' }, n >= 3 ? 'As três de hoje já renderam XP. O resto conta para as medalhas.' : 'Fez alguma hoje? As três primeiras valem XP.'),
      h('ul.lista', l.slice(0, teto).map(m => h('li.item', h('button.meio.ev-nome', { 'data-foco': 'v' + m.id, 'aria-expanded': String(aberta === m.id), onclick: clique(() => { aberta = aberta === m.id ? null : m.id; renova(); }) }, h('span.t-3', m.nome), aberta === m.id && h('span.t-nota', m.frase)), botaoMarcar(m.nome, foi(m.id), m.id, bt => marca(bt, alvoCtx(m), d), d)))), l.length > teto && h('button.botao.texto.largo', { onclick: clique(() => { teto += 12; renova(); }) }, 'Mostrar mais')];
  };
  const f = folha({ titulo: 'Vida adulta', corpo: null, aoFechar: () => { renova = () => {}; } }); renova = () => f.troca({ corpo: corpo() }); renova();
}

/* ---------- uma meta por dentro ---------- */
export function abreMeta(m) {
  if (typeof m === 'string') m = J.s.metas.find(x => x.id === m); if (!m) return;
  const ev = J.s.eventos.filter(e => e.m === m.id), q = soma(m), poeM = o => { f.fecha(); muda({ metas: J.s.metas.map(x => x.id === m.id ? { ...x, ...o } : x) }); }, cheia = m.total && q >= m.total, s0 = R.somaDias(R.semanaDe(hoje()).de, -63), dez = Array.from({ length: 10 }, (_, i) => { const a = R.somaDias(s0, i * 7), b = R.somaDias(a, 6); return new Set(ev.filter(e => e.d >= a && e.d <= b).map(e => e.d)).size; }), topo = Math.max(3, ...dez);
  const f = folha({ titulo: m.nome, corpo: h('div.ev-meta',
    h('div', h('p.ev-grande', h('span.numerao', num(q)), h('span.t-3', m.total ? `de ${num(m.total)} ${m.unidade}` : n1(q, 'vez', 'vezes'))), m.total > 0 && h('span.barra', { role: 'progressbar', 'aria-label': 'Progresso no ano', 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-valuenow': Math.min(100, Math.floor(q / m.total * 100)) }, h('i', { style: `width:${Math.min(100, q / m.total * 100)}%` })),
      h('p.t-nota', `${maiuscula(freqTexto(m.freq))}${m.prazo && m.prazo !== '2027-12-31' ? `, até ${m.prazo.split('-').reverse().join('/')}` : ''}${momentoDe(m) ? `. ${momentoDe(m).nome}` : ''}. ${MODELOS.find(x => x.id === m.ref)?.xpNota || `Vale ${R.XP_DIF[m.dif]} XP.`}`), m.freq.tipo !== 'unica' && h('p.t-nota', `Num dia difícil: ${leveDe(m)[0].toLowerCase() + leveDe(m).slice(1)}.`)),
    ev.length > 0 && h('div', h('div.ev-dez', { role: 'img', 'aria-label': `Vezes por semana, nas últimas dez: ${dez.join(', ')}` }, dez.map(n => h('i' + (n ? '.fez' : ''), { style: `height:${n ? Math.round(16 + 48 * n / topo) : 6}px` }))), h('p.t-mini', 'Últimas dez semanas'))),
  acoes: [m.estado === 'ativa' ? h('div.ev-duas', h('button.botao', { onclick: clique(() => { f.fecha('mudo'); formMeta(m, x => { muda({ metas: J.s.metas.map(k => k.id === m.id ? x : k) }); aviso('Ajustada.', { tipo: 'bom' }); }, false); }) }, 'Ajustar'), h('button.botao', { onclick: clique(() => { poeM({ estado: 'pausada' }); aviso('Em pausa. Ela espera você.'); }) }, 'Pausar'))
    : h('button.botao.principal.largo', { onclick: () => { poeM({ estado: 'ativa', ...(cheia && { total: q + m.total }) }); som('feito'); aviso(cheia ? `Mais uma volta: agora até ${num(q + m.total)}.` : 'De volta ao jogo.', { tipo: 'bom' }); } }, 'Retomar'),
  m.estado !== 'arquivada' && h('button.botao.texto', { onclick: clique(async () => { f.fecha('mudo'); if (await pergunta('Guardar esta meta?', 'Ela sai da lista. O XP e o histórico ficam, e dá para retomar quando quiser.', 'Guardar', 'Voltar', '')) poeM({ estado: 'arquivada' }); }) }, 'Guardar meta')] });
}

/* ---------- criar: Nova meta, área, modelo. Três toques ---------- */
const CURTO = { saber: 'Aprender', grana: 'Dinheiro', bem: 'Mente', viver: 'Viver', livre: 'Em casa' }, area = c => CURTO[c.id] || c.nome;
export function criaMeta() {
  let cat = null; const tem = new Set(J.s.metas.filter(m => m.estado === 'ativa').map(m => m.ref));
  const entra = m => { f.fecha('mudo'); muda({ metas: [...J.s.metas, m] }); som('compra'); vibra(20); const n = J.s.metas.filter(x => x.estado === 'ativa').length; aviso(n > 5 ? `Já são ${n} metas. Se pesar, dá para pausar.` : `${m.nome} entrou.`, { acao: 'Ajustar', tipo: 'bom', ms: 7000, faz: () => formMeta(m, x => muda({ metas: J.s.metas.map(k => k.id === m.id ? x : k) }), false) }); };
  const areas = CATEGORIAS.filter(c => c.id !== 'livre'), minha = () => h('button.botao.largo', { onclick: clique(() => { f.fecha('mudo'); formMeta(null, entra, true, cat); }) }, 'Escrever a minha');
  const pinta = () => { const c = CATEGORIAS.find(x => x.id === cat); f.troca({ titulo: c ? area(c) : 'Nova meta', corpo: c ? h('ul.lista', MODELOS.filter(m => m.cat === cat).map(m => h('li', h('button.item', { disabled: tem.has(m.id), onclick: () => entra(metaDe(m)) }, h('span.meio', h('span.t-3', { style: 'display:block' }, m.nome), h('span.t-nota', { style: 'display:block' }, tem.has(m.id) ? 'Já está no jogo' : maiuscula(freqTexto(m.freq)))), !tem.has(m.id) && ic('mais')))))
    : h('div.atalhos.ev-areas', areas.map(x => h('button.atalho', { onclick: clique(() => { cat = x.id; pinta(); f.el.focus({ preventScroll: true }); }) }, h('span.base', figura(x.id)), area(x)))), acoes: [minha(), c && h('button.botao.texto', { onclick: clique(() => { cat = null; pinta(); }) }, 'Outra área')] }); f.corpo.scrollTop = 0; };
  const f = folha({ titulo: 'Nova meta', corpo: null }); pinta();
}
export function formMeta(m, ok, nova = !m, cat) {
  const x = m ? structuredClone(m) : metaDe({ nome: '', cat: cat || 'livre', freq: { tipo: 'semana', vezes: 3 }, dif: 2 }); let fr = x.freq, mais;
  const campo = (rot, at, tag = 'input', ...f) => { const i = h(tag, at, ...f); return { i, el: h('label.campo', h('span', rot), i) }; }, id = 'e' + E.idCurto(5), erro = h('p.t-nota.ev-erro', { id, hidden: true, role: 'alert' }, 'Dê um nome para ela.');
  const nm = campo('O que você vai fazer?', { maxLength: 60, value: x.nome, placeholder: 'Tocar violão', autocomplete: 'off', 'aria-describedby': id, oninput: () => { if (nm.i.value.trim()) mais.classList.remove('espera'); erro.hidden = true; nm.i.removeAttribute('aria-invalid'); } }), tot = campo('Total no ano', { type: 'number', min: 1, max: 99999, inputMode: 'numeric', value: x.total ?? '', placeholder: 'Livre' }), un = campo('Contado em', { maxLength: 20, value: x.unidade, placeholder: 'treinos' }), pz = campo('Até quando', { type: 'date', value: x.prazo || '', min: '2026-12-01', max: '2028-12-31' }), lm = campo('Lembrete', { type: 'time', value: x.lembrete || '' }), mo = campo('Melhor momento', {}, 'select', [{ id: 'livre', nome: 'Qualquer hora' }, ...MOMENTOS].map(c => h('option', { value: c.id, selected: c.id === (momentoDe(x)?.id || 'livre') }, c.nome))), lv = campo('Num dia difícil, vale', { maxLength: 40, value: x.leve || '', placeholder: leveDe(x), autocomplete: 'off' }), ct = campo('Área', {}, 'select', CATEGORIAS.map(c => h('option', { value: c.id, selected: c.id === x.cat }, area(c))));
  const quando = h('div.secao'), dif = h('div.opcoes', { role: 'group', 'aria-label': 'Esforço' }), seg = (t, on, fn, at) => h('button', { 'aria-pressed': String(on), onclick: clique(fn), ...at }, t), op = (...a) => { const b = seg(...a); b.className = 'opcao'; return b; };
  const pv = h('button.interruptor', { role: 'switch', 'aria-checked': String(x.privada), 'aria-label': 'Só eu vejo', onclick: clique(() => { x.privada = !x.privada; pv.setAttribute('aria-checked', String(x.privada)); }) });
  const pQuando = () => { const foco = document.activeElement?.dataset?.q; troca(quando, h('div.abas.ev-abas', { role: 'group', 'aria-label': 'Quando' }, [['semana', 'Semana'], ['dias', 'Dias'], ['unica', 'Uma vez']].map(([t, n]) => seg(n, fr.tipo === t, () => { if (fr.tipo !== t) fr = t === 'semana' ? { tipo: t, vezes: 3 } : t === 'dias' ? { tipo: t, dias: [1, 3, 5] } : { tipo: t }; pQuando(); }, { 'data-q': t }))),
    fr.tipo === 'semana' && h('div.ev-passo', h('button.redondo.cheio', { 'aria-label': 'Menos vezes', 'data-q': 'menos', disabled: fr.vezes <= 1, onclick: clique(() => { fr.vezes--; pQuando(); }) }, ic('menos')), h('output.t-3', fr.vezes === 7 ? 'Todo dia' : `${fr.vezes} ${n1(fr.vezes, 'vez', 'vezes')}`), h('button.redondo.cheio', { 'aria-label': 'Mais vezes', 'data-q': 'mais', disabled: fr.vezes >= 7, onclick: clique(() => { fr.vezes++; pQuando(); }) }, ic('mais'))),
    fr.tipo === 'dias' && h('div.ev-dias', [1, 2, 3, 4, 5, 6, 0].map(i => op(L7[i][0].toUpperCase(), fr.dias.includes(i), () => { fr.dias = fr.dias.includes(i) ? fr.dias.filter(k => k !== i) : [...fr.dias, i].sort(); if (!fr.dias.length) fr.dias = [i]; pQuando(); }, { 'aria-label': D7[i], 'data-q': 'd' + i })))); if (foco) quando.querySelector(`[data-q="${foco}"]`)?.focus({ preventScroll: true }); };
  const pDif = () => { const foco = document.activeElement?.dataset?.q; troca(dif, ['Moleza', 'Tranquila', 'Puxada', 'Difícil'].map((n, i) => op(n, x.dif === i + 1, () => { x.dif = i + 1; pDif(); }, { 'data-q': 'f' + i }))); if (foco) dif.querySelector(`[data-q="${foco}"]`)?.focus({ preventScroll: true }); }; pQuando(); pDif();
  const salva = () => { const n = E.texto(nm.i.value, 60); if (!n) { som('nao'); erro.hidden = false; nm.i.setAttribute('aria-invalid', 'true'); nm.i.focus(); return; } const t = Math.min(99999, Math.round(+tot.i.value)); f.fecha('mudo'); ok({ ...x, nome: n, cat: ct.i.value, freq: fr, total: t > 0 ? t : null, unidade: E.texto(un.i.value, 20), prazo: pz.i.value || null, lembrete: lm.i.value || null, momento: mo.i.value, leve: E.texto(lv.i.value, 40) || undefined }); };
  nm.i.addEventListener('keydown', e => e.key === 'Enter' && salva());
  const f = folha({ titulo: nova ? 'Do seu jeito' : 'Ajustar meta', corpo: h('div.ev-form', h('div.secao', nm.el, erro), h('div.secao', h('p.t-3', 'Quando?'), quando), mo.el, mais = h('details' + (nova ? '.espera' : ''), h('summary', 'Mais ajustes', ic('baixo')), h('div', h('div.secao', h('p.t-3', 'Dá quanto trabalho?'), dif), lv.el, ct.el, h('div.dupla', tot.el, un.el), h('div.dupla', pz.el, lm.el), h('div.linha.pontas', h('div', h('p.t-3', 'Só eu vejo'), h('p.t-nota', 'Fica fora dos cartões e do perfil.')), pv)))), acoes: h('button.botao.principal.largo', { onclick: salva }, nova ? 'Começar' : 'Salvar') });
}
