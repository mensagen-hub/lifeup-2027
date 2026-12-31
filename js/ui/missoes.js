

import { J, registra, h, ic, grava, muda, hoje, R, conclui, desfaz, alvoMeta, premios, refaz, semXP, tarde, resumo, num, CENAS, E } from './app.js';
import { comFoco, troca, aviso, vibra, calmo } from './base.js';
import { marcar, botao, palavra, folha, chip, tom, num as placar } from './pecas.js';
import { ATALHOS, painel, atalhoDa, avulsa, foraDoPainel, oferta } from '../jogo/atalhos.js';
import { leveDe, temLeve, estaLeve, naoHoje, achados, TOTAL_ACHADOS } from '../jogo/ciclo.js';
import { corpo, coisa, ambiente } from './palco.js';
import { CUIDADO, verDe, alvoDe, cartaoDeCuidado, escreveVarias, notaLeve } from './cuidados.js';
import { escreveMeta } from './inicio.js';
import { placarDeXP, POUSO } from './recompensa.js';
import { riscos, lugares } from './altura.js';
import { noTamanho, gruda } from './recorte.js';
import { medalha } from './lembranca.js';
import { FICHA, figuraChefe } from './chefes.js';
import { extenso, maiuscula, minuscula, masculino as masc } from './palavras.js';
import { doRitmo, noPeriodo, feitasNoPeriodo } from './frequencia.js';
import { quadroDe, ALVO } from './frase.js';
import { nomeDaMeta, nomeDoFeito } from '../jogo/modelos.js';
import { MES, L7, D7, abreMeta, abreGuardadas, criaMeta, freqTexto, soma, porExtenso } from './meta.js';
import { som } from './som.js';
import { estilo } from './estilo.js';
await Promise.all([estilo('pecas'), estilo('inicio'), estilo('evolucao')]);
export { MES, freqTexto, metaDe, figuraDe, abreMeta, criaMeta, formMeta } from './meta.js'; export const abreAvulsas = () => import('./adulto.js').then(m => m.abreAvulsas());

const n1 = (n, um, varios) => n === 1 ? um : varios, clique = f => (...a) => { som('clique'); f(...a); }, ontem = () => R.somaDias(hoje(), -1), marcavel = d => d === hoje() || d === ontem(), SEIS = new Set(ATALHOS.map(a => a.id));
const quando = d => d === hoje() ? 'hoje' : d === ontem() ? 'ontem' : `${[0, 6].includes(R.diaSemana(d)) ? 'no' : 'na'} ${D7[R.diaSemana(d)]}`, forca = q => !q ? 0 : q < 3 ? 1 : q < 5 ? 2 : 3;
 
const cuidadoDe = e => SEIS.has(e.m) ? e.m : SEIS.has(e.j) ? e.j : atalhoDa((e.t === 'meta' && J.s.metas.find(m => m.id === e.m)) || { tag: e.tag, nome: e.nome }) || 'outra', ORDEM = [...ATALHOS.map(a => a.id), 'outra'];
const quadroDoCuidado = id => tom(h('span.coisa', coisa(CUIDADO[id].coisa)), CUIDADO[id].coisa), marca1 = id => id === 'outra' ? h('i.demais') : tom(h('i'), CUIDADO[id].coisa);
 
const baixa = matchMedia('(max-height: 780px) and (max-width: 899px)');

let aba = 'semana', dia = null, mesVisto = null, preso = false;
registra('missoes', (el, op = {}) => {
  dia = mesVisto = null; if (op.aba) aba = op.aba; el.classList.add('ev'); let volta = 0;
  const abre = id => { if (aba === id && !dia && !mesVisto) return; aba = id; dia = mesVisto = null; mostra(); }, escolhe = d => { dia = d === dia ? null : d; mostra(); };
  const porDia = () => { const p = new Map(); for (const e of J.s.eventos) (p.get(e.d) || p.set(e.d, []).get(e.d)).push(e); return p; };

   
  let alvo = .8; const CHAO = 10, eu = noTamanho(corpo(null, null, { alt: `${E.chamaDe(J.s.nome)}, no nível ${resumo().nivel}` }), () => alvo, { chao: CHAO }), rindo = noTamanho(corpo(null, null, { pose: 'feliz' }), () => alvo, { chao: CHAO }); eu.classList.add('eu'); rindo.classList.add('eu', 'rindo');
  const dito = h('p.dito', { role: 'status' }), marcas = h('div.marcas'), batente = h('section.batente', { 'aria-label': 'Sua altura no jogo' }, h('div.clarao'), h('span.disco', h('i.contato')), h('div.fita'), marcas, eu, dito); let nivelVisto = '', conta = null;
  function altura() {
    const n = resumo().nivel, chave = n + (baixa.matches ? 'b' : ''); if (nivelVisto === chave) return; nivelVisto = chave;
    const casa = CENAS.find(c => c.nivel > n), l = riscos(J.s, baixa.matches ? 3 : 4), onde = lugares(l, baixa.matches); alvo = 1 - onde[l.findIndex(r => r.hoje)] / 100 - CHAO / 100;
    const avisa = (...o) => clique(() => { clearTimeout(volta); diz(...o, true); volta = setTimeout(() => el.isConnected && dizConta(), 4200); }), falta = casa && casa.nivel - n, longe = casa && (falta === 1 ? 'falta um nível' : `faltam ${masc(falta)} níveis`);
    troca(marcas, casa && h('button.ev-casa', { 'data-foco': 'casa', 'aria-label': `Nível ${casa.nivel}: ${casa.nome}, sua próxima casa. ${maiuscula(longe)}.`, onclick: avisa(casa.nivel, `${casa.nome}. ${maiuscula(longe)}`) }, ambiente(casa.id, { previa: true }), h('b', casa.nome), h('span', `nível ${casa.nivel}`)), l.map((r, i) => {
      const texto = r.vem ? `Nível ${r.nivel}, ainda vem` : `Nível ${r.nivel}, desde ${porExtenso(r.dia)}${r.medalha ? `. Medalha ${R.CONQUISTAS.find(q => q.id === r.medalha).nome}` : ''}`;
      const b = h('button.risco' + (r.hoje ? '.hoje' : '') + (r.vem ? '.vem' : ''), { 'aria-label': texto, 'data-foco': 'r' + r.nivel, disabled: r.vem, onclick: !r.vem && avisa(r.nivel, r.hoje ? `seu nível desde ${porExtenso(r.dia)}` : `nível de ${porExtenso(r.dia)}`) }, placar(String(r.nivel)), !r.hoje && r.medalha && medalha(r.medalha)); b.style.top = onde[i] + '%'; return b;
    })); for (const e of [eu, rindo]) e.dispatchEvent(new Event('alvo'));
  }
   
  const diz = (n, t, fala) => { dito.classList.toggle('fala', !!fala); troca(dito, n !== '' && placar(String(n)), h('span.nota', t)); }, dizConta = () => conta && diz(...conta);
  const pula = () => { batente.classList.add('ri'); if (!calmo()) (rindo.isConnected && rindo.classList.contains('medida') ? rindo : eu).animate?.([{ transform: 'none' }, { transform: 'translateY(-9%) scale(.98, 1.03)', offset: .35 }, { transform: 'scale(1.04, .95)', offset: .72 }, { transform: 'none' }], { duration: 460, easing: 'cubic-bezier(.3, .7, .4, 1)' }); clearTimeout(pula.t); pula.t = setTimeout(() => batente.classList.remove('ri'), 1900); };

   
  const semHoje = () => R.resumo({ ...J.s, eventos: J.s.eventos.filter(e => e.d !== hoje()), bonus: J.s.bonus.filter(b => b.d !== hoje()) }, hoje()).xp, xp = placarDeXP({ xp: () => resumo().xp, semHoje, rosto: () => batente.querySelector('.eu'), aoPousar: () => som('xp'), aoTocar() {} }), lido = h('p.sr'), barraXP = h('div.ev-xp', lido, h('div', { inert: true }, xp.el));
  let fila = [], relPremio = 0;
   
  function entrega() { const rs = fila.filter(r => J.s.eventos.some(e => e.id === r.evento.id)); fila = []; const pr = rs.flatMap(r => r.recompensas), ns = rs.flatMap(r => r.subiu), mf = rs.find(r => r.metaFeita)?.metaFeita; if (pr.length || ns.length || mf) { xp.pousaTudo(); premios(pr, ns, mf); } }

  
  let desenhado = hoje(); const viraDia = () => { if (desenhado === hoje()) return false; dia = null; mostra(); return true; }, aoVoltar = () => { if (!document.hidden) viraDia(); }, relDia = setInterval(aoVoltar, 60000); document.addEventListener('visibilitychange', aoVoltar);

   
  function marca(b, alvo, d, nome) {
    if (preso) return; if (viraDia()) return; const antes = resumo().xp, r = conclui(alvo, d); if (!r.evento || r.motivo) { aviso('Essa não deu para registrar agora.', { tipo: 'ruim' }); return refaz(); } preso = true; const ev = r.evento, extra = resumo().xp - antes - ev.xp;
    b?.setAttribute('aria-pressed', 'true'); if (b?.matches('.cuidado')) b.classList.add('feito', 'agora'); som('feito'); vibra(12); pula(); if (extra > 0) xp.premia(ev.id, extra, b, ev.id); if (ev.xp) xp.voa(ev.id, ev.xp, b, ev.id); else xp.placar();
    aviso(r.ganhos.aviso ? semXP(r.ganhos.aviso) + '.' : d === hoje() ? `${nome}: feito.` : `${nome}: anotado ${quando(d)}.`, { acao: 'Desfazer', icone: 'check', faz: () => desfaz(ev.id) });
    setTimeout(() => { preso = false; refaz(); }, calmo() ? 60 : b?.matches('.cuidado') ? 700 : 420); fila.push(r); clearTimeout(relPremio); relPremio = setTimeout(entrega, calmo() ? 120 : POUSO + 240);
  }
  const anel = (nome, feita, id, alvo, d) => marcar((feita ? 'Desmarcar: ' : 'Fiz: ') + nome, feita, e => { if (preso || viraDia()) return; if (feita) return desfaz(`${d}:${id}`); marca(e.currentTarget, alvo(), d, nome); }, { 'data-foco': 'p' + id });
   
  const fileira = (quadro, nome, nota, abre, fim, at) => h('li', h('div.linha', quadro, abre ? h('button.meio', { onclick: abre, ...at }, h('span.t3', nome), nota) : h('div.meio', h('span.t3', nome), nota), fim)), mini = (...t) => h('span.mini', ...t);
  const porta = (m, nota) => h('li', h('button.linha', { 'data-foco': 'n' + m.id, onclick: clique(() => abreMeta(m)) }, quadroDe(m), h('span.meio', h('span.t3', nomeDaMeta(m)), nota), ic('seta')));

   
   
  function somados(evs, titulo, rotulo) {
    const n = {}; for (const e of evs) { const c = cuidadoDe(e); n[c] = (n[c] || 0) + 1; } const l = n.outra ? ORDEM : ORDEM.slice(0, 6);
    return h('div.somados', h('p.mini', { 'aria-hidden': 'true' }, titulo), h('ul.soma6', { 'aria-label': rotulo }, l.map(id => { const q = n[id] || 0, c = CUIDADO[id], li = h('li' + (c ? '' : '.resto') + (q ? '' : '.zero'), { 'aria-label': `${c?.nome || 'Outras coisas'}: ${q}` }, c && h('span.coisa', coisa(c.coisa)), h('i'), h('span', c?.nome || 'Outras coisas'), h('b', num(q))); return c ? tom(li, c.coisa) : li; })));
  }
  function semana(por) {
    const s = R.semanaDe(hoje()), ds = Array.from({ length: 7 }, (_, i) => R.somaDias(s.de, i)), sel = dia || hoje(), deles = d => { const l = new Set((por.get(d) || []).map(cuidadoDe)); return ORDEM.filter(c => l.has(c)); }, n = ds.filter(d => por.has(d)).length, alto = n ? Math.max(3, ...ds.map(d => deles(d).length)) : 1;
    conta = n ? [n, `${n1(n, 'dia em jogo', 'dias em jogo')} na semana`] : ['', 'Semana novinha. Cabe tudo.']; const o = ontem(), esqueceu = !dia && !por.has(o) && !R.emFerias(J.s, o) && R.missoesHoje(J.s, o).some(m => !m.feita && !m.longe);
    const cartao = h('section.cartao.semana', h('div.dias.ev-semana', { style: `--m:${alto}`, role: 'group', 'aria-label': 'Dias da semana' }, ds.map(d => { const c = deles(d), q = por.get(d)?.length || 0; return h('button', { disabled: d > hoje(), 'aria-pressed': String(d === sel), 'data-foco': 'd' + d, 'aria-label': `${d === hoje() ? 'Hoje, ' : ''}${D7[R.diaSemana(d)]}, dia ${+d.slice(8)}: ${q ? c.map(x => CUIDADO[x]?.nome || 'outras coisas').join(', ') : d > hoje() ? 'ainda vem' : 'livre'}`, onclick: clique(() => escolhe(d)) }, c.toReversed().map((x, i) => { const b = marca1(x); b.style.setProperty('--i', i); return b; }), !c.length && d <= hoje() && h('i.livre.zero'), h('span', L7[R.diaSemana(d)])); })),
      !dia && n > 0 && somados(ds.flatMap(d => por.get(d) || []), 'Somando a semana', 'Quantas vezes nesta semana'), esqueceu && h('button.ev-ontem', { 'data-foco': 'ontem', onclick: clique(() => escolhe(o)) }, h('span', 'Faltou anotar algo de ontem?'), ic('seta')));
    return [cartao, dia ? doDia(dia, por) : baixa.matches ? [metas(), novidade(), recado(n, ds, por)] : [recado(n, ds, por), novidade(), metas()]];
  }
   
  function recado(n, ds, por) {
    const k = R.consistencia(J.s, hoje()), falta = k.semana.alvo - n, resta = ds.filter(d => d >= hoje() && !por.has(d)).length, ferias = R.emFerias(J.s, hoje());
    const t = ferias ? 'Férias. O ritmo espera.' : falta <= 0 ? k.semanas > 1 ? `${maiuscula(extenso(k.semanas))} semanas no ritmo.` : 'Primeira semana no ritmo.' : !n ? '' : falta > resta ? 'Cada dia desses contou.' : falta < 3 ? `Mais ${n1(falta, 'um dia', `${masc(falta)} dias`)} e a semana fecha no ritmo.` : '';
    return t && h('div.cartao.ritmo', h('p.t3', t), !ferias && h('span.barra.verde', { 'aria-hidden': 'true', style: `--p:${Math.min(100, Math.round(n / k.semana.alvo * 100))}` }, h('span.trilho', h('i'))));
  }
  const passos = m => h('span.passos', { 'aria-hidden': 'true' }, Array.from({ length: m.semana.alvo }, (_, i) => h('i' + (i < m.semana.feitas ? '.ja' : ''))));
   
  const alvoNo = d => d === hoje() ? alvoDe : alvoMeta;
  function daMeta(m, d) {
    const k = m.meta, leve = d === hoje() && !m.feita && estaLeve(J.s, d) && temLeve(k), nao = d === hoje() && !m.feita && naoHoje(J.s, d).includes(k.id);
    const manso = m.longe || m.venc;   
    const nota = nao ? mini('Hoje não. Volta outro dia') : manso ? mini(doRitmo(m, hoje())) : leve ? mini(`Semana leve: ${minuscula(leveDe(k))}`) : d === hoje() && !m.feita && !estaLeve(J.s, d) && notaLeve(k) ? mini(notaLeve(k)) : !R.porSemana(k.freq) && !(k.freq.tipo === 'periodo' && m.semana.alvo > 1 && m.semana.alvo < 8 && m.semana.feitas) ? mini(doRitmo(m, hoje())) : k.freq.tipo === 'periodo' ? h('span.mini.com-passos', passos(m), doRitmo(m, hoje())) : h('span.mini.com-passos', passos(m), m.semana.feitas ? `${extenso(m.semana.feitas)} de ${extenso(m.semana.alvo)}` : m.semana.alvo === 7 ? 'todo dia' : `${extenso(m.semana.alvo)} por semana`); nota.classList.add('nota');
    const nome = nomeDaMeta(k); return fileira(quadroDe(k), nome, nota, clique(() => abreMeta(k)), anel(nome, m.feita, k.id, () => alvoNo(d)(k), d), { 'data-foco': 'n' + k.id });
  }
  const estado = m => m.estado === 'pausada' ? m.costume ? 'Virou costume' : 'Em pausa' : m.estado === 'feita' ? 'Concluída' : null, titulo = (t, lado) => h('div.secao', h('h2.t2', t), lado);
   
  function metas() {
    const ms = R.missoesHoje(J.s, hoje()).filter(m => m.meta.estado !== 'arquivada'), ids = new Set(ms.map(m => m.meta.id)), l = J.s.metas.filter(m => !ids.has(m.id) && m.estado !== 'arquivada'), guardadas = J.s.metas.filter(m => m.estado === 'arquivada').length;
    
    const jaFoi = m => m.estado === 'ativa' && noPeriodo(m.freq, feitasNoPeriodo(m.freq, J.s.eventos.filter(e => e.m === m.id), hoje())), perto = ms.filter(m => !m.longe), depois = ms.filter(m => m.longe), feitas = l.filter(jaFoi), resto = l.filter(m => !jaFoi(m)), paradas = resto.map(m => porta(m, mini(estado(m) || maiuscula(freqTexto(m.freq)))));
    return h('section.ev-metas', ms.length + l.length ? [titulo('Suas metas'), avisaRitmo(), perto.length + paradas.length > 0 && h('ul.lista', perto.map(m => daMeta(m, hoje())), paradas), depois.length + feitas.length > 0 && [h('h3.ev-adiante', 'Mais para a frente'), h('ul.lista', depois.map(m => daMeta(m, hoje())), feitas.map(m => porta(m, mini(jaFoi(m)))))]] : !vazia() && h('div.cartao.vazio', coisa(ALVO), h('p.t3', 'Nenhuma meta por enquanto.'), h('p.nota', 'Uma pequena já muda a semana.'), botao('Escolher uma meta', clique(criaMeta), '.menor')), guardadas > 0 && palavra(`${maiuscula(extenso(guardadas))} ${n1(guardadas, 'meta guardada', 'metas guardadas')}`, clique(abreGuardadas), { 'data-foco': 'guardadas' }));
  }
   
  const avisaRitmo = () => J.s.visto.freq27 && J.s.visto.freq27 !== 1 && h('div.cartao.ev-novo-ritmo', h('p.nota', 'Metas como viagem e reserva agora contam por mês ou por ano. O que você fez continua.'), chip('Entendi', clique(() => muda({ visto: { ...J.s.visto, freq27: 1 } })), '.leve', { 'data-foco': 'ritmo' }));
  function mes(por) {
    const m = mesVisto || hoje().slice(0, 7), dele = [...por.keys()].filter(d => d.startsWith(m)), n = dele.length, nome = MES[+m.slice(5) - 1], primeiro = [...por.keys()].reduce((a, b) => a < b ? a : b, J.s.criado || hoje()).slice(0, 7), anda = q => { const [a, b] = m.split('-').map(Number); mesVisto = new Date(Date.UTC(a, b - 1 + q, 1)).toISOString().slice(0, 7); dia = null; mostra(); }, folga = (R.diaSemana(m + '-01') + 6) % 7;
    conta = [n, `${n1(n, 'dia em jogo', 'dias em jogo')} em ${nome}`];
    return [h('section.cartao.ev-do-mes', h('div.ev-qual-mes', h('div', h('h2.t3', maiuscula(nome)), n > 0 && h('span.mini.ev-conta', `${n} ${n1(n, 'dia', 'dias')} em jogo`)), h('button.redondo', { 'aria-label': 'Mês anterior', disabled: m <= primeiro, onclick: clique(() => anda(-1)) }, ic('voltar')), h('button.redondo', { 'aria-label': 'Próximo mês', disabled: m >= hoje().slice(0, 7), onclick: clique(() => anda(1)) }, ic('seta'))),
      h('div.ev-mes', { role: 'group', 'aria-label': `Dias de ${nome}` }, [1, 2, 3, 4, 5, 6, 0].map(d => h('span', { 'aria-hidden': 'true' }, L7[d][0].toUpperCase())), Array.from({ length: diasDoMes(m) }, (_, i) => { const d = `${m}-${String(i + 1).padStart(2, '0')}`, q = por.get(d)?.length || 0; return h(`button.f${forca(q)}` + (d === hoje() ? '.hoje' : ''), { style: i ? '' : `grid-column:${folga + 1}`, disabled: d > hoje(), 'aria-pressed': String(d === dia), 'data-foco': 'd' + d, 'aria-label': `${porExtenso(d)}: ${q ? `${q} ${n1(q, 'atividade', 'atividades')}` : d > hoje() ? 'ainda vem' : 'livre'}`, onclick: clique(() => escolhe(d)) }, i + 1); })), !dia && n > 0 && somados(dele.flatMap(d => por.get(d)), 'Somando o mês', `Quantas vezes em ${nome}`)), dia && doDia(dia, por)];
  }
   
  function ano(por) {
    const a = R.anoDoJogo(hoje()), { de, ate } = R.doAno(a), dele = [...por.keys()].filter(d => d >= de && d <= ate), n = dele.length, antes = dele.some(d => d < `${a}-01-01`), agora = hoje().slice(0, 7), ms = J.s.metas.filter(m => m.estado !== 'arquivada'); conta = [n, `${n1(n, 'dia em jogo', 'dias em jogo')} em ${a}`];
    const folhinha = (nome, i) => { const m = i < 0 ? de.slice(0, 7) : `${a}-${String(i + 1).padStart(2, '0')}`, q = dele.filter(d => d.startsWith(m)).length, vem = m > agora, folga = (R.diaSemana(m + '-01') + 6) % 7; return h('button', { disabled: vem, 'aria-label': `${maiuscula(nome)}: ${vem ? 'ainda vem' : `${q} ${n1(q, 'dia em jogo', 'dias em jogo')}. Abrir`}`, 'data-foco': 'mes' + m, ...(m === agora && { 'aria-current': 'date' }), onclick: clique(() => { aba = 'mes'; mesVisto = m; dia = null; mostra(); }) }, h('span', i < 0 ? `${nome.slice(0, 3)} ${m.slice(0, 4)}` : nome.slice(0, 3)), h('div', Array.from({ length: diasDoMes(m) }, (_, k) => h('i' + `.f${forca(por.get(`${m}-${String(k + 1).padStart(2, '0')}`)?.length)}`, k ? {} : { style: `grid-column:${folga + 1}` })))); };
    const nota = m => { const q = soma(m), e = estado(m); return m.total ? [mini(e ? `${e}. ` : '', `${num(q)} de ${num(m.total)} ${m.unidade || 'vezes'}`), h('span.barra.verde', { 'aria-hidden': 'true', style: `--p:${Math.min(100, Math.round(q / m.total * 1000) / 10)}` }, h('span.trilho', h('i')))] : mini(e || (q ? `${num(q)} ${n1(q, 'vez', 'vezes')}` : 'Começa quando você quiser')); };
    return [h('section.cartao.ev-do-ano', n > 0 && h('p.mini.ev-conta', `${n} ${n1(n, 'dia', 'dias')} em jogo em ${a}`), h('div.ev-ano', { role: 'group', 'aria-label': `Os meses de ${a}` }, antes && folhinha(MES[11], -1), MES.map(folhinha)), n > 0 && somados(dele.flatMap(d => por.get(d)), 'Somando o ano', `Quantas vezes em ${a}`)), ms.length > 0 && h('section.ev-metas', titulo('Suas metas no ano'), h('ul.lista', ms.map(m => porta(m, nota(m)))))];
  }

   
  function doDia(d, por) {
    const evs = por.get(d) || [], nome = e => nomeDoFeito(e) || nomeDaMeta(J.s.metas.find(m => m.id === e.m)) || 'Atividade', data = porExtenso(d), cabeca = (t, nota) => h('div.ev-cabeca', h('h2.t2', t), h('p.nota', nota)), xpDe = e => e.xp > 0 && h('span.xp', `+${e.xp} XP`), lista1 = (l, fim = xpDe) => l.length > 0 && h('ul.lista', l.map(e => { const id = cuidadoDe(e), m = J.s.metas.find(x => x.id === e.m), n = SEIS.has(e.m) ? CUIDADO[e.m].fez : nome(e); return fileira(id === 'outra' ? quadroDe(m || e) : quadroDoCuidado(id), n, id !== 'outra' && !SEIS.has(e.m) && mini(CUIDADO[id].nome), null, fim(e)); }));
    if (!marcavel(d)) return h('section.ev-dia', cabeca(`${maiuscula(D7[R.diaSemana(d)])}, ${data}`, `${R.emFerias(J.s, d) && !evs.length ? 'Férias. Descanso também conta.' : evs.length ? 'Guardado do jeito que foi.' : 'Dia livre. Também faz parte.'} Dá para anotar até ontem.`), lista1(evs));
    const ms = R.missoesHoje(J.s, d), longe = d === hoje() ? naoHoje(J.s, d) : [], seis = painel(J.s, d, ms.filter(m => !longe.includes(m.meta.id))), alvo = alvoNo(d), fora = foraDoPainel(ms, J.s), adiante = ms.filter(m => m.longe), outros = evs.filter(e => !seis.some(a => a.id === e.m || a.id === cuidadoDe(e)) && !fora.some(m => m.meta.id === e.m));   
    const toca = a => e => {
      if (preso) return; const b = e.currentTarget, c = verDe(a), quem = () => coisa(c.coisa), ps = oferta(J.s, d, a, d !== hoje()).abertas, leve = d === hoje() && a.feitos.find(x => x.l && J.s.metas.some(m => m.id === x.m && m.estado === 'ativa'));
      if (a.feitos.length) { som('clique'); const f = folha({ titulo: c.nome, quem: quem(), corpo: h('ul.lista', a.feitos.map(x => { const t = x.m === a.id ? c.fez : nome(x); return h('li.linha', h('div.meio', h('span.t3', t), mini(`${maiuscula(quando(d))}${x.xp ? `. Valeu ${x.xp} XP` : ''}.`)), chip('Desfazer', () => { f.fecha(); desfaz(x.id); }, '.leve', { 'aria-label': `Desfazer: ${t}` })); })), acoes: [a.pendentes.length > 0 && botao(`Fiz também: ${minuscula(nomeDaMeta(a.pendentes[0].meta))}`, () => { f.fecha(); marca(b, alvo(a.pendentes[0].meta), d, nomeDaMeta(a.pendentes[0].meta)); }),
          leve && botao('Fiz inteira', () => { const m = J.s.metas.find(m => m.id === leve.m); f.fecha(); grava(R.desfazer(J.s, leve.id).save, true); marca(b, alvoMeta(m), d, nomeDaMeta(m)); }, a.pendentes.length ? '.segundo' : ''), !leve && !a.pendentes.length && botao('Certo', () => f.fecha())] }); return; }
      if (ps.length > 1) { som('clique'); const f = folha({ titulo: 'Qual delas foi?', quem: quem(), corpo: h('ul.lista', [...ps.map(m => [quadroDe(m.meta), nomeDaMeta(m.meta), d === hoje() && notaLeve(m.meta), () => marca(b, alvo(m.meta), d, nomeDaMeta(m.meta))]), [h('span.coisa', ic('mais')), ...c.outra, () => marca(b, avulsa(a), d, c.nome)]].map(([q, t, nota, faz]) => h('li', h('button.linha', { onclick: () => { f.fecha(); faz(); } }, q, h('span.meio', h('span.t3', t), nota && mini(nota)))))), acoes: palavra('Agora não', () => f.fecha()) }); return; }
      const m = ps[0]?.meta; marca(b, m ? alvo(m) : avulsa(a), d, m ? nomeDaMeta(m) : c.nome);
    };
    const cartoes = seis.map(a => {
      const k = cartaoDeCuidado(a, { onclick: toca(a) }), feito = a.feitos.length > 0, { abertas, m, leve, xp } = oferta(J.s, d, a, d !== hoje()), n = abertas.length, dele = m?.meta || (feito && J.s.metas.find(x => x.id === a.feitos.at(-1).m));
      k.b.classList.toggle('feito', feito); k.b.classList.toggle('resta', feito && n > 0); k.b.setAttribute('aria-pressed', String(feito)); k.xp.textContent = feito || !xp ? '' : `+${xp} XP`; k.dito.textContent = feito && n ? n === 1 ? 'Falta uma' : `Faltam ${n}` : 'Feito'; k.nota = () => n > 1 ? escreveVarias(k.meta, abertas.map(p => nomeDaMeta(p.meta))) : dele ? escreveMeta(k.meta, dele, leve) : k.meta.textContent = k.c.curta; k.nota();
      k.b.setAttribute('aria-label', `${k.c.nome}${n > 1 ? `: ${extenso(n)} metas` : dele ? ': ' + nomeDaMeta(dele) + (leve ? `, versão leve, ${minuscula(leveDe(dele))}` : '') : ''}. ${feito ? 'Feito. Tocar para ver ou desfazer' : 'Tocar para anotar'}`); return k;
    }); requestAnimationFrame(() => { for (const k of cartoes) if (k.b.isConnected) k.nota(); });   
    return h('section.ev-dia', cabeca(d === hoje() ? `Hoje, ${data}` : `Ontem, ${data}`, R.emFerias(J.s, d) && !evs.length ? 'Férias. Descanse.' : 'Faltou anotar? Toque no que você fez.'), h('div.grade', cartoes.map(k => k.b)), fora.length > 0 && h('ul.lista', fora.map(m => daMeta(m, d))), lista1(outros, e => anel(nome(e), true, e.m, null, d)), adiante.length > 0 && [h('h3.ev-adiante', 'Se aconteceu'), h('ul.lista', adiante.map(m => daMeta(m, d)))]);
  }

   
  const so = f => () => tarde(f);
  function noticia(c = R.chefeDoMes(J.s, hoje())) { return c.venceu || vazia() ? '' : c.falta <= 3 ? 'fio' : !c.golpes || +hoje().slice(8) <= 3 ? 'novo' : ''; }
  const novidade = () => noticia() && h('div.ev-estante.ev-novidade', chefe());
  function chefe() {
    const c = R.chefeDoMes(J.s, hoje()), n = noticia(c), falta = `${n1(c.falta, 'Falta', 'Faltam')} ${num(c.falta)} ${n1(c.falta, 'golpe', 'golpes')}`;
    return h('button.cartao.ev-chefe', { 'data-foco': 'e-chefe', onclick: clique(so(() => import('./chefe.js').then(m => m.abreChefe()))) }, h('span.meio', mini('Chefe do mês'), h('span.t3', c.nome || FICHA[c.id]?.[0]), !c.venceu && h('span.barra.vida', { 'aria-hidden': 'true', style: `--p:${Math.round(c.falta / c.vida * 100)}` }, h('span.trilho', h('i'))), mini(c.venceu ? 'Já caiu' : n === 'novo' ? 'Acabou de chegar. Cada cuidado é um golpe.' : n ? `${falta}. Já balança.` : falta)), figuraChefe(c.id, '', !!c.venceu));
  }
   
  function estante() {
    const g = Object.keys(J.s.conquistas).length, novas = J.s.visto.novas?.length || 0, subiu = aba === 'semana' && !dia && noticia();
    const p = (nome, obj, nota, faz, novo) => h('button.opcao', { 'data-foco': 'e-' + nome, onclick: clique(faz) }, coisa(obj), h('span', nome), h('small' + (novo ? '.novo' : ''), nota));
    return h('section.ev-estante', titulo('Mais do seu ano'), !subiu && chefe(),
      h('div.ev-portas', p('Medalhas', 'trofeu', novas ? `${maiuscula(extenso(novas))} ${n1(novas, 'nova', 'novas')}` : `${g} de ${R.medalhasDe(J.s).length}`, so(() => import('./medalhas.js').then(m => m.conquistas())), novas), p('Achados', 'pote', `${achados(J.s).length} de ${TOTAL_ACHADOS}`, so(() => import('./passo.js').then(m => m.abreAchados()))), p('Vida adulta', 'geladeira', 'Boleto, louça', so(() => import('./adulto.js').then(m => m.abreAvulsas()))), p('Retrospectiva', 'tv', 'Sua semana', so(() => import('./retro.js').then(m => m.resumos())))));
  }

   
  const vazia = () => !J.s.metas.some(m => m.estado !== 'arquivada') && resumo().nivel < 3, nova = palavra([ic('mais'), h('span', 'Nova meta')], clique(criaMeta), { 'data-foco': 'nova' });
  const topo = h('div.topo', h('h1.t1', 'Evolução'), nova), papel = h('div.papel'), pagina = h('div.ev-tela', topo, barraXP, batente, papel); el.append(pagina); const solta = gruda(barraXP, topo);
  function mostra() { comFoco(desenha); }
  function desenha() {
    desenhado = hoje();
    const y = el.scrollTop, yb = papel.scrollTop, por = porDia(), v = vazia(), virgem = v && !por.size, T = [['semana', 'Semana'], ['mes', 'Mês'], ['ano', 'Ano']], vista = { semana, mes, ano }[aba](por), r = resumo(); pagina.classList.toggle('ev-vazia', v); if (v) nova.remove(); else if (!nova.isConnected) topo.append(nova); altura();
    xp.some(id => J.s.eventos.some(e => e.id === id)); xp.placar(); lido.textContent = `Nível ${r.nivel}. ${num(r.xp)} XP no ano.`;
    if (v) { const n = por.size; conta = n ? [n, n1(n, 'dia em jogo. Já conta.', 'dias em jogo. Já contam.')] : ['', 'Hoje pode ser o primeiro dia.']; } clearTimeout(volta); dizConta();
    troca(papel, v && h('div.cartao.ev-convida', h('h2.t2', 'O primeiro risco está feito.'), h('p.nota', 'Cada nível risca um pouco mais alto, e lá em cima tem casa nova. Uma meta ajuda a subir.'), botao('Escolher a primeira meta', clique(criaMeta))), !virgem && [h('div.regua', { role: 'tablist', 'aria-label': 'Período' }, T.map(([id, n]) => h('button', { role: 'tab', 'aria-selected': String(aba === id), onclick: clique(() => abre(id)) }, n))), h('div.vista', vista)], estante()); el.scrollTop = y; papel.scrollTop = yb;
    if (dia && dia !== mostra.dia) { const s = papel.querySelector('.ev-dia'), q = s?.getBoundingClientRect(); if (q && q.bottom > innerHeight - 80) s.scrollIntoView({ block: 'nearest', behavior: calmo() ? 'auto' : 'smooth' }); } mostra.dia = dia;
  }
  xp.placar(true); mostra(); baixa.addEventListener('change', mostra); setTimeout(() => el.isConnected && batente.insertBefore(rindo, dito), 900);   
  if (op.nova) setTimeout(() => el.isConnected && criaMeta(), 320); if (op.meta) { const m = J.s.metas.find(x => x.id === op.meta); if (m) setTimeout(() => el.isConnected && abreMeta(m), 320); }
  return { refaz: mostra, fim() { clearInterval(relDia); document.removeEventListener('visibilitychange', aoVoltar); clearTimeout(volta); clearTimeout(pula.t); clearTimeout(relPremio); solta(); baixa.removeEventListener('change', mostra); xp.fim(); if (fila.length) setTimeout(entrega, 300); preso = false; } };
});
const diasDoMes = m => new Date(Date.UTC(+m.slice(0, 4), +m.slice(5), 0)).getUTCDate();
