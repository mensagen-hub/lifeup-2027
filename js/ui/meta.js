
import { J, h, ic, muda, hoje, agora, R, E, num, conclui, desfaz, premios, refaz, semXP, alvoMeta } from './app.js';
import { aviso, vibra, calmo, comFoco, troca } from './base.js';
import { folha, dentro, botao, palavra, chip, num as placar, selo } from './pecas.js';
import { CATEGORIAS, MODELOS, nomeDaMeta, totalNoRitmo } from '../jogo/modelos.js';
import { coisa } from './palco.js';
import { maiuscula } from './palavras.js';
import { pedacos, noPeriodo, feitasNoPeriodo } from './frequencia.js';
import { frase, freqTexto, porExtenso, objetoDe, objetoDaArea, nomeDaArea, quadroDe, tomDe, areas, pedestal, mesmaIdeia, ALVO, MES } from './frase.js';
import { placarDeXP, POUSO } from './recompensa.js';
import { diaDoFim } from './altura.js';
import { alvoDe, vale } from './cuidados.js';
import { som } from './som.js';
export { L7, D7, MES, porExtenso, freqTexto } from './frase.js';

const n1 = (n, um, varios) => n === 1 ? um : varios, clique = f => (...a) => { som('clique'); f(...a); };
export const soma = m => J.s.eventos.filter(e => e.m === m.id).reduce((a, e) => a + (e.q ?? 1), 0);
export const metaDe = m => ({ id: 'm' + E.idCurto(7), nome: m.missao || m.nome, cat: m.cat, ref: m.id ?? null, freq: m.freq, total: m.total ?? null, unidade: m.unidade || '', por: m.por || 1, prazo: `${R.anoDoJogo(hoje())}-12-31`, dif: m.dif || 2, privada: true, estado: 'ativa', criada: R.diaDe(agora()), lembrete: null, ...(m.tag && { tag: m.tag }), ...(m.momento && { momento: m.momento }) });
const PELA_TAG = { treino: 'exercicio', livro: 'livro', estudo: 'livro', agua: 'agua', sono: 'sono', cama: 'sono', boleto: 'conta', pendencia: 'conta', casa: 'casa', louca: 'casa', cozinha: 'comida', airfryer: 'comida', delivery: 'comida', mercado: 'comida', saude: 'cuidado', gentileza: 'cuidado', social: 'gente', grana: 'grana', compras: 'grana', projeto: 'carreira', trabalho: 'carreira', bem: 'mente', lugar: 'viver', hobby: 'musica' };
 
export const figuraDe = m => PELA_TAG[m.tag] || m.cat || m.c || 'livre';
const guarda = (id, o) => muda({ metas: J.s.metas.map(x => x.id === id ? { ...x, ...o } : x) });

 
export function abreGuardadas() {
  const nota = m => { const d = diaDoFim(J.s, m); return d ? `${m.freq.tipo === 'unica' ? 'Feita' : 'Concluída'} em ${porExtenso(d)}` : maiuscula(freqTexto(m.freq)); };
  const f = folha({ titulo: 'Metas guardadas', corpo: h('ul.lista', J.s.metas.filter(m => m.estado === 'arquivada').map(m => h('li', h('button.linha', { onclick: clique(() => { f.fecha(); abreMeta(m); }) }, quadroDe(m), h('span.meio', h('span.t3', nomeDaMeta(m)), h('span.mini', nota(m))), ic('seta'))))) }); return f;
}

 
export function abreMeta(m) {
  const id = typeof m === 'string' ? m : m?.id, acha = () => J.s.metas.find(x => x.id === id); if (!(m = acha())) return; let preso = false, xp = null, relPremio = 0, deve = null; const cx = h('div.ev-meta'), pe = h('div.pe.preso'), pausa = () => { guarda(id, { estado: 'pausada' }); aviso('Em pausa. Ela espera você.', { acao: 'Desfazer', faz: () => { guarda(id, { estado: 'ativa' }); pinta(); } }); pinta(); };
  const retoma = () => { const x = acha(), q = soma(x), cheia = x.total && q >= x.total; guarda(id, { estado: 'ativa', ...(cheia && { total: q + x.total }) }); som('feito'); aviso(cheia ? `Mais uma volta: agora até ${num(q + x.total)}.` : 'De volta ao jogo.', { tipo: 'bom' }); pinta(); }, muda1 = o => { const x = acha(), total = o.freq && !('total' in o) ? totalNoRitmo(x, o.freq) : x.total; guarda(id, { ...o, ...(!('total' in o) && total !== (x.total ?? null) && { total }) }); aviso(total && total !== x.total && !('total' in o) ? `Ajustada. No ano, ${num(total)} ${x.unidade || 'vezes'}.` : 'Ajustada.', { tipo: 'bom' }); pinta(); };
  const semHoje = () => R.resumo({ ...J.s, eventos: J.s.eventos.filter(e => e.d !== hoje()), bonus: J.s.bonus.filter(b => b.d !== hoje()) }, hoje()).xp, total = () => R.resumo(J.s, hoje()).xp;
  const entrega = () => { const r = deve; deve = null; if (!r || !J.s.eventos.some(e => e.id === r.evento.id)) return; xp?.pousaTudo(); refaz(); if (r.recompensas.length || r.subiu.length || r.metaFeita) premios(r.recompensas, r.subiu, r.metaFeita); };
   
  const fiz = inteira => {
    if (preso) return; xp?.fim(); xp = placarDeXP({ xp: total, semHoje, aoPousar: () => som('xp') }); xp.placar(true); const antes = total(), r = conclui(inteira === true ? alvoMeta(acha()) : alvoDe(acha()), hoje()); if (!r.evento || r.motivo) { xp.fim(); xp = null; return aviso('Essa não deu para registrar agora.', { tipo: 'ruim' }); } preso = true; som('feito'); vibra([14, 40, 10]); if (r.ganhos.aviso) aviso(semXP(r.ganhos.aviso) + '.'); pinta(true);
    const ev = r.evento, extra = total() - antes - ev.xp, de = cx.querySelector('.ev-peca'); if (extra > 0) xp.premia(ev.id, extra, de, ev.id); if (ev.xp) xp.voa(ev.id, ev.xp, de, ev.id); else xp.placar(); deve = r; setTimeout(() => { preso = false; }, calmo() ? 60 : 620); relPremio = setTimeout(entrega, calmo() ? 80 : POUSO + 240);
  };
   
  function caminho(x, ev, k) {
    const dia = ev.reduce((a, e) => e.d < a ? e.d : a, x.criada || hoje()), p = pedacos(x.freq, dia, hoje()), l = p.l.map(f => new Set(ev.filter(e => e.d >= f.de && e.d <= f.ate).map(e => e.d)).size), n = l.length, semanal = R.porSemana(x.freq), vai = semanal ? '' : noPeriodo(x.freq, feitasNoPeriodo(x.freq, ev, hoje()));
    const alvo = x.estado !== 'ativa' ? 0 : semanal ? k?.semana.alvo ?? 0 : x.freq.tipo === 'periodo' ? x.freq.vezes : +(x.freq.tipo === 'venc'), alto = Math.max(alvo, ...l), cabe = n > 1 && alto > 10 ? 10 / alto : 1;   
    const coluna = (q, i) => { const u = i === n - 1, t = Array.from({ length: Math.ceil(Math.max(q, u ? alvo : 0) * cabe) }, (_, z) => h('i' + (z < Math.ceil(q * cabe) ? '' : '.cabe'))); return h('div' + (u ? '.agora' : ''), t.length ? n > 1 ? t.reverse() : t : h('i.nao')); };
    return h('section.cartao.ev-semanas' + (n === 1 ? '.uma' : ''), { style: `--n:${n}` }, h('h2.t3', vai || p.titulo), h('div.ev-dez', { role: 'img', 'aria-label': n === 1 ? `${p.nesta}: ${l[0]}` : `Vezes por ${p.nesta.split(' ')[1]}, até ${p.agora}: ${l.join(', ')}` }, l.map(coluna)), n > 1 && h('p.mini', h('span', n < 5 ? `Desde ${porExtenso(dia)}` : MES[+p.l[0].de.slice(5, 7) - 1]), n > 4 && h('span', p.agora)));
  }
  function pinta(novo) {
    const x = acha(); if (!x) return j.fecha(); const ev = J.s.eventos.filter(e => e.m === id), q = soma(x), hojeE = ev.find(e => e.d === hoje()), viva = x.estado === 'ativa', prazo = !x.prazo || x.prazo.endsWith('-12-31') ? `em ${x.prazo?.slice(0, 4) || R.anoDoJogo(hoje())}` : `até ${porExtenso(x.prazo)}`, deHoje = R.missoesHoje(J.s, hoje()).find(k => k.meta.id === id), tom = tomDe(x), fim = diaDoFim(J.s, x), leve = deHoje && vale(deHoje) < deHoje.xp;   
    j.el.querySelector('.topo h1').textContent = nomeDaMeta(x); cx.style.cssText = tom ? `--cv:var(--${tom}-v)` : '';
    const conta = q > 0 && placar(num(q)), un = x.unidade || 'vezes', alvo = q ? x.total ? `de ${num(x.total)} ${un}` : n1(q, 'vez', 'vezes') : x.total ? `${num(x.total)} ${un}` : 'Começa quando você quiser', diz = x.estado === 'arquivada' ? fim ? `Concluída em ${porExtenso(fim)}. Está guardada, com tudo que você fez.` : 'Guardada. O que você fez continua aqui.' : x.estado === 'feita' ? 'Concluída. Dá para dar mais uma volta.' : x.costume ? 'Virou costume. Já anda sozinha.' : 'Em pausa. Ela espera você.';
    const so = !viva && !q && !x.total;   
    comFoco(() => { troca(cx, h('section.ev-heroi' + (ev.length ? '' : '.grande'), h('div.ev-placar-meta', { role: 'group', 'aria-label': `${num(q)} ${x.total ? `de ${num(x.total)} ${un}` : n1(q, 'vez', 'vezes')}` }, conta, h('p.t3', so ? diz : alvo), (q || x.total) && h('p.nota', prazo)), pedestal(objetoDe(x)).el), x.total > 0 && h('span.barra.verde', { 'aria-hidden': 'true', style: `--p:${Math.min(100, Math.round(q / x.total * 1000) / 10)}` }, h('span.trilho', h('i'))),
      !viva && !so && h('p.ev-estado', diz), h('div.ev-lado', ev.length > 0 && x.freq.tipo !== 'unica' && caminho(x, ev, deHoje), h('section.cartao.ev-combina', h('h2.t3', 'Como você combinou'), frase('curta', x, muda1))));
    troca(pe, !viva ? botao(x.estado === 'feita' ? 'Mais uma volta' : 'Retomar', retoma, '', { 'data-foco': 'fiz' }) : hojeE ? h('div.ev-feita-hoje' + (novo ? '.novo' : ''), h('div.linha', selo(), h('span.meio.t3', { role: 'status' }, 'Feita hoje'), !xp && hojeE.xp > 0 && h('span.xp', `+${hojeE.xp} XP`), chip('Desfazer', () => { if (preso) return; deve = null; clearTimeout(relPremio); xp?.fim(); xp = null; desfaz(hojeE.id); pinta(); }, '.leve', { 'data-foco': 'fiz' })), xp && h('div', { inert: true }, xp.el)) : [botao([leve ? 'Fiz a versão leve' : 'Fiz hoje', deHoje?.xp > 0 && h('span', `+${vale(deHoje)} XP`)], fiz, '', { 'data-foco': 'fiz' }), leve && botao(['Fiz inteira', h('span', `+${deHoje.xp} XP`)], () => fiz(true), '.segundo')],
      h('div.saidas', palavra('Mudar tudo', clique(() => formMeta(x, k => { guarda(id, k); aviso('Ajustada.', { tipo: 'bom' }); pinta(); }, false))), viva && palavra('Pausar', clique(pausa)), x.estado !== 'arquivada' && palavra('Tirar da lista', clique(tiraDaLista)))); });
    if (novo && conta && !calmo()) { conta.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.12)' }, { transform: 'scale(1)' }], { duration: 420, easing: 'cubic-bezier(.3, 1.6, .5, 1)' }); cx.querySelector('.ev-peca').animate([{ transform: 'scale(1.1, .86)' }, { transform: 'translateY(-12%) scale(.95, 1.06)', offset: .4 }, { transform: 'scale(1.06, .95)', offset: .7 }, { transform: 'none' }], { duration: 620, easing: 'cubic-bezier(.22, 1, .36, 1)' }); }
  }
  function tiraDaLista() { const x = acha(), f = folha({ titulo: 'Tirar da lista?', quem: coisa(objetoDe(x)), corpo: h('p', 'O XP e tudo que você fez ficam. Ela espera em Metas guardadas, e dá para retomar quando quiser.'), acoes: [botao('Tirar da lista', () => { f.fecha(); som('clique'); guarda(id, { estado: 'arquivada' }); j.fecha(); aviso('Saiu da lista.', { acao: 'Desfazer', faz: () => guarda(id, { estado: x.estado === 'arquivada' ? 'ativa' : x.estado }) }); }), palavra('Voltar', () => f.fecha())] }); }
  const j = dentro({ titulo: nomeDaMeta(m), corpo: cx, classe: 'ev-funda', aoFechar: () => { clearTimeout(relPremio); xp?.fim(); xp = null; refaz(); if (deve) setTimeout(entrega, 300); } }); j.el.classList.add('com-ceu'); j.el.append(pe); pinta(); return j;
}

 
export function criaMeta() {
  let cat = null; const tem = new Set(J.s.metas.filter(m => m.estado === 'ativa').map(m => m.ref)), quem = h('span.ev-quem-area');
  const entra = m => { f.fecha(); muda({ metas: [...J.s.metas, m] }); som('compra'); vibra(20); const l = document.querySelector(`#tela-missoes [data-foco=n${m.id}]`)?.closest('li'); if (l) { l.dataset.novo = ''; l.scrollIntoView({ block: 'center' }); }   
     const n = J.s.metas.filter(x => x.estado === 'ativa').length; aviso(n > 5 ? `Já são ${n} metas. Se pesar, dá para pausar.` : `${nomeDaMeta(m)} entrou.`, { acao: 'Ajustar', tipo: 'bom', ms: 7000, faz: () => formMeta(J.s.metas.find(x => x.id === m.id) || m, x => { guarda(m.id, x); aviso('Ajustada.', { tipo: 'bom' }); }, false) }); };
  const minha = palavra('Escrever a minha', clique(() => { f.fecha(); formMeta(null, entra, true, cat); }));
  const pinta = () => {
    const c = CATEGORIAS.find(x => x.id === cat); troca(quem, c && coisa(objetoDaArea(c.id)));
    f.troca({ titulo: c ? nomeDaArea(c) : 'Nova meta', corpo: c ? h('ul.lista.ev-modelos', MODELOS.filter(m => m.cat === cat).map(m => h('li', tem.has(m.id) ? h('div.linha', h('span.meio', h('span.t3', m.nome), h('span.mini', 'Já está no jogo'))) : h('button.linha', { onclick: () => entra(metaDe(m)) }, h('span.meio', h('span.t3', m.nome), h('span.mini', mesmaIdeia(m) ? maiuscula(freqTexto(m.freq)) : `${m.missao}, ${freqTexto(m.freq)}`)), h('span.somar', ic('mais'))))))
      : h('div.ev-areas', areas().map(x => h('button.opcao', { 'data-foco': 'ar-' + x.id, onclick: clique(() => { cat = x.id; pinta(); f.el.focus({ preventScroll: true }); }) }, coisa(objetoDaArea(x.id)), h('span', nomeDaArea(x))))), acoes: h('div.saidas', c ? palavra('Outra área', clique(() => { const de = cat; cat = null; pinta(); f.corpo.querySelector(`[data-foco=ar-${de}]`)?.focus({ preventScroll: true }); })) : null, minha) }); f.corpo.scrollTop = 0;
  };
  const f = folha({ titulo: 'Nova meta', corpo: null, quem }); pinta(); return f;
}

 
export function formMeta(m, ok, nova = !m, cat) {
  let x = m ? structuredClone(m) : metaDe({ nome: '', cat: cat || 'livre', freq: { tipo: 'semana', vezes: 3 }, dif: 2 }), mudou = false, tudo = !nova, visto = ''; const cx = h('div'), pe = h('div.pe.preso'), base = pedestal(ALVO), poe = o => { x = { ...x, ...o }; mudou = true; pinta(); };
  const veste = () => { const o = nova && !cat && x.cat === 'livre' && !tomDe(x) ? ALVO : objetoDe(x); if (o === visto) return; const troco = visto && !calmo(); visto = o; base.poe(o); if (troco) base.peca.animate([{ transform: 'scale(.7)', opacity: 0 }, { transform: 'scale(1.08)', opacity: 1, offset: .6 }, { transform: 'none' }], { duration: 320, easing: 'cubic-bezier(.22, 1, .36, 1)' }); };
  const nm = nova && h('input', { maxLength: 60, placeholder: 'Tocar violão', autocomplete: 'off', enterKeyHint: 'done', value: x.nome, oninput: () => { const tinha = !!x.nome; x.nome = E.texto(nm.value, 60) || ''; mudou = true; acusa(false); veste(); if (tinha !== !!x.nome) pinta(); }, onkeydown: e => { if (e.key === 'Enter' && !e.isComposing) { if (x.nome) nm.blur(); else salva(); } } }), erro = h('p.recado', { role: 'alert', hidden: true }, 'Escreva o que você vai fazer.'), campo = nova && h('label.campo.grande', h('span', 'O que você vai fazer?'), nm, erro), acusa = sim => { erro.hidden = !sim; campo?.classList.toggle('erro', sim); };
  const so = h('button.linha.ev-so-eu', { role: 'switch', 'data-foco': 'so-eu', onclick: clique(() => { x.privada = !x.privada; mudou = true; so.setAttribute('aria-checked', String(x.privada)); }) }, h('span.meio', h('span.t3', 'Só eu vejo'), h('span.mini', 'Fica fora do perfil e dos cartões.')), h('span.chave')); so.setAttribute('aria-checked', String(x.privada));
  const salva = () => { if (!x.nome) { som('nao'); acusa(true); return nm?.focus(); } mudou = false; j.fecha('mudo'); refaz(); ok(x); };
  const pinta = () => comFoco(() => { veste(); troca(cx, x.nome && h('section.cartao.ev-combina', nova ? frase('nova', x, poe) : frase('nome', x, poe), tudo && [frase('resto', x, poe), frase('alvo', x, poe)]), x.nome && (tudo ? h('div.lista', so) : palavra('Mais ajustes', clique(() => { tudo = true; pinta(); cx.querySelector('[data-foco=fr-leve], [data-foco=fr-cat]')?.focus({ preventScroll: true }); }), { 'data-foco': 'mais-aj', 'aria-expanded': 'false' }))); troca(pe, botao(x.nome ? nova ? 'Começar' : 'Salvar' : 'Falta dizer o que é', salva, x.nome ? '' : '.falta', { 'data-foco': 'salva' })); });
  const j = dentro({ titulo: nova ? 'Do seu jeito' : 'Ajustar meta', classe: 'ev-funda', corpo: h('div.ev-meta.ev-forma', base.el, h('div.ev-lado', campo, cx)), foco: nova ? 'input' : null, aoFechar: () => { if (mudou && x.nome) { const k = x; aviso(nova ? 'Ficou sem guardar.' : 'Ficou como era.', { acao: nova ? 'Guardar' : 'Usar o novo', faz: () => ok(k) }); } } });
  j.el.classList.add('com-ceu'); j.el.append(pe); pinta(); return j;
}
