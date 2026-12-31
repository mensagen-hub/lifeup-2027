
import { J, grava, visto, registra, h, ic, contexto, resumo, hoje, R, M, K, conclui, sinais, premios, sinaliza, vai, abre, petAtual, aoMudar, temJanela, vesteHora, desfaz, cenaAtual, tarde, levar, pontoNa, ITEM, E } from './app.js';
import { troca, vibra, aviso, le, calmo, falante, cabeInteiro, letraGrande } from './base.js';
import { painel, foraDoPainel, seisDe, avulsa, atalhoDa, fechou, oferta, nomeLeve } from '../jogo/atalhos.js';
import { proximoPasso, naoHoje, achadoNovo, amanhaTem, conversa, estaLeve, leveDe, momentoDe } from '../jogo/ciclo.js';
import { nomeDaMeta } from '../jogo/modelos.js';
import { carregaTextos, temTextos } from '../jogo/textos.js';
import { horaAgora, aoMudarHora } from './hora.js';
import { cena } from './palco.js';
import { verDe, alvoDe, cartaoDeCuidado, escreveNome, escreveVarias } from './cuidados.js';
import { especie } from '../jogo/vinculo.js';
import { enfeitesDe, cresceu, ENFEITES } from '../jogo/enfeites.js';
import { placarDeXP, papelada, POUSO } from './recompensa.js';
import * as F from './frases.js';
import { chip } from './pecas.js';
import { curto, extenso, maiuscula, minuscula, passado, lista, chamaDe } from './palavras.js';
import { som } from './som.js';
import { estilo } from './estilo.js';

const anota = t => { if (t) visto({ falas: [...(J.s.visto.falas || []).filter(x => x !== t), t].slice(-20) }); return t; };
 
export function fala(gatilho, n = 0, cabe = 999, evita = null) { return temTextos() ? anota(M.fala(contexto(), J.s, gatilho, n, x => x.length <= cabe && !evita?.test(x))) : ''; }
 
export function escreveMeta(e, meta, leve) { const t = leve && curto(nomeLeve(meta)); if (t && e.clientWidth) { e.textContent = t; if (cabeInteiro(e)) return; } escreveNome(e, meta.nome, meta.ref, leve ? ', leve' : ''); }
const uma = (lista, cabe) => F.escolhe(lista, J.s.visto.falas || [], cabe), frase = (lista, cabe) => anota(uma(lista, cabe)), OI = { madrugada: 'Boa madrugada', manha: 'Bom dia', tarde: 'Boa tarde', noite: 'Boa noite' };
 
const LINHA = innerWidth < 360 ? 34 : 40, COM_BOTAO = 28, CURTINHA = 17, SAUDA = /^(bom dia|boa (tarde|noite|madrugada)|oi|olá)\b/i, PERGUNTA = 'O que você fez por você hoje?', FECHADO = { tudo: 'Por hoje, missão cumprida.', seis: 'Os seis de hoje, feitos.' };
const GESTO = { 'at-agua': 'agua', 'at-exercicio': 'mov', 'at-sono': 'sono', 'at-comida': 'comida', 'at-mente': 'mente', 'at-cuidado': 'cuidado' }, POR_TAG = { livro: 'mente', estudo: 'mente', hobby: 'danca', social: 'aceno' };
const DEPOIS = { acordar: 'cedo', cafe: 'de manhã', almoco: 'depois do almoço', tarde: 'à tarde', casa: 'à noite', jantar: 'à noite', dormir: 'à noite' };
const outras = () => import('./outra.js'), folhas = () => import('./passo.js'), registro = () => import('./registro.js');

await estilo('inicio');
registra('inicio', (el, op = {}) => {
  let ctx = contexto(), cutucou = 0, falando = false, mexeu = {}, ult = Date.now(), relF, relR, vale = true, ms = [], seis = [], px = null, papo = null, mexido = false, fila = [], completo = false, viuDia = false; el.classList.add('inicio');
   
  const oi = h('h1.t1'), dito = h('p.fala', { role: 'status' }), lugar = h('section.lugar', { 'aria-label': 'Seu mundinho' }), porta = (icone, nome, faz) => h('button.redondo', { 'aria-label': nome, 'data-foco': 'porta-' + icone, onclick: () => { som('clique'); faz(); } }, ic(icone));
  const doDia = dia => R.resumo({ ...J.s, eventos: J.s.eventos.filter(e => e.d !== dia), bonus: J.s.bonus.filter(b => b.d !== dia) }, dia).xp;
  const xp = placarDeXP({ xp: () => resumo().xp, semHoje: () => doDia(hoje()), rosto: () => lugar.querySelector('.eu'), aoTocar: () => { som('clique'); vai('missoes'); }, aoPousar: () => som('xp') });
  let cartoes = []; const cartao = id => cartoes.find(k => k.id === id), quais = () => seisDe(J.s).map(a => a.id).join(), fazCartoes = () => { cartoes = seisDe(J.s).map((a, i) => { const k = Object.assign(cartaoDeCuidado(a, { onclick: e => { if (k.longo) { k.longo = false; return; } toca(a.id, e.timeStamp); } }), { ult: -1e4, longo: false }); k.b.style.setProperty('--i', i); segura(k); return k; }); cartoes.quais = quais(); return cartoes.map(k => k.b); };
  const pergunta = h('h2.t2', PERGUNTA), quantas = h('span.quantas'), nomeDela = h('span.nome', 'Outra atividade'), outra = h('button.outra', { 'data-foco': 'outra', onclick: () => { som('clique'); tarde(outras).then(m => m.outraAtividade(faz), () => {}); } }, h('span.mais', ic('mais')), nomeDela, quantas, ic('seta')), grade = h('div.grade', fazCartoes()), dia6 = h('section.dia', pergunta, grade, outra);
  el.append(h('header.abre', h('div.ola', oi, h('div.portas', porta('amigos', 'Ranking dos amigos', () => vai('amigos')), porta('ajustes', 'Ajustes', () => abre('ajustes', 'ajustes')))), xp.el), h('section.mundinho', lugar, dito), dia6); if (op.chegou && !calmo()) { el.classList.add('abrindo'); setTimeout(() => el.classList.remove('abrindo'), 1000); }
  const p = cena(lugar, { ...vestida(), hora: horaAgora(), clima: ctx.clima, toque });
  function vestida() { const t = petAtual(); return { visual: J.s.visual, pet: t, nome: chamaDe(J.s.nome), nomePet: t?.nome, achado: !!t && !!achadoNovo(J.s, hoje()), pertences: t && J.s.pets?.[t.id]?.usa || {}, enfeites: enfeitesDe(J.s) }; }
  const mundo = () => { ctx = contexto(); p.troca({ ...vestida(), hora: horaAgora(), clima: ctx.clima }); };
  
  function segura(k) {
    let t = 0, t0, x, y; const solta = () => { clearTimeout(t); t = 0; }, abre = () => { solta(); k.longo = true; vibra(12); abreRegistro(k.id); }, larga = () => setTimeout(() => { k.longo = false; }, 80);
    k.b.addEventListener('pointerdown', e => { k.longo = false; if (e.button) return; t0 = e.timeStamp; x = e.clientX; y = e.clientY; t = setTimeout(() => { abre(); addEventListener('pointerup', larga, { once: true }); }, 520); });
    k.b.addEventListener('pointerup', e => { if (t && e.timeStamp - t0 >= 520) { abre(); larga(); } });   
    k.b.addEventListener('pointermove', e => { if (Math.hypot(e.clientX - x, e.clientY - y) > 10) solta(); });
    for (const n of ['pointerup', 'pointercancel', 'pointerleave']) k.b.addEventListener(n, solta); k.b.addEventListener('contextmenu', e => { e.preventDefault(); if (e.pointerType !== 'touch' && !temJanela()) abreRegistro(k.id); });
  }

   
   
  function escreve(textos, chips = [], icone) {
    const foco = dito.contains(document.activeElement), t = h('span'), antes = dito.textContent; troca(dito, icone && ic(icone), t, chips.filter(Boolean)); for (const x of [textos].flat().filter(Boolean)) { t.textContent = x; if (cabeInteiro(t)) break; }
    if (dito.textContent !== antes) { dito.classList.remove('troca'); void dito.offsetWidth; dito.classList.add('troca'); } if (foco) (dito.querySelector('button') || el).focus({ preventScroll: true }); return t;
  }
   
  function diz(textos, tempo = 5200, acoes = [], icone) {
    if (![textos].flat().some(Boolean) || !el.isConnected) return null; clearTimeout(relF); falando = true; const solta = f => () => { ult = Date.now(); clearTimeout(relF); falando = false; f(); if (!falando) linha(); };
    const e = escreve(textos, acoes.map(([n, f, foco, le]) => chip(n, solta(f), foco === 'novidade' ? '.agir' : '.leve', { 'data-foco': foco, ...(le && { 'aria-label': le }) })), icone), fim = () => { if (dito.contains(document.activeElement)) relF = setTimeout(fim, 2000); else linha(); }; relF = setTimeout(fim, tempo); return e;   
  }
  function linha() {
    if (!el.isConnected) return; clearTimeout(relF); falando = false; const abreN = f => () => { ult = Date.now(); som('clique'); f(); }, oDia = () => escreve([parada(), 'O dia inteiro seu.'], [chip('Ver seu dia', abreN(() => { viuDia = true; tarde(registro).then(m => { m.seuDia(seis); linha(); }, () => {}); }), '.agir', { 'data-foco': 'seudia' })]);
    if (menuPet) return escreve([`${petAtual()?.nome || 'Seu pet'} está de olho em você.`, 'Ele está de olho em você.']); if (completo && !viuDia) return oDia(); const n = novidade(); if (n) return escreve(n.texto, [n.faz && chip(n.acao, abreN(n.faz), '.agir', { 'data-foco': 'novidade' })]);
    completo ? oDia() : escreve(parada());
  }
  
  const abreAchado = () => folhas().then(m => m.mostraAchado());
  function novidade() {
    const dia = hoje(), v = J.s.visto, pet = petAtual()?.nome || 'Seu pet', g = v.presente === 'novo' && presente(dia); if (g) return g; if (J.s.cenario && (v.mudou27 === 'casa' || v.mudou27 === dia)) { if (v.mudou27 !== dia) visto({ mudou27: dia }); return { texto: ['Você voltou para a sua casa.', 'De volta à sua casa.'], acao: 'Trocar', faz: () => { visto({ mudou27: 1 }); vai('personagem', { aba: 'cenarios' }); } }; } if (seis.some(a => a.feitos.length)) { const l = levar(); if (l) return l; } if (achadoNovo(J.s, dia)) return { texto: `${pet === 'Upa' ? 'A Upa' : pet} achou uma coisa.`, acao: 'Ver', faz: abreAchado }; if (papo) return { texto: 'Como foi sua semana?', acao: 'Ver', faz: () => folhas().then(m => { if (papo) m.conversaDaSemana(papo); papo = null; }) };
    if (v.enfeite) return { texto: [`Novidade em casa: ${minuscula(ENFEITES.find(x => x.id === v.enfeite)?.nome || 'enfeite')}.`, 'Novidade na sua casa.'], acao: 'Ver', faz: () => { visto({ enfeite: '' }); tarde(() => import('./enfeites.js')).then(m => m.enfeites(() => mundo()), () => {}); } };
    const novas = v.novas || [], q = novas.length && R.CONQUISTAS.find(x => x.id === novas.at(-1)); if (q) return { texto: novas.length > 1 ? `${maiuscula(extenso(novas.length))} medalhas novas.` : `Medalha: ${q.nome}.`.length <= COM_BOTAO ? `Medalha: ${q.nome}.` : 'Tem medalha nova.', acao: 'Ver', faz: () => abre('medalhas', 'conquistas') };
    if (completo) return null; if (R.emFerias(J.s, dia)) return { texto: ateQuando(dia) };
    const c = doChefe(dia); if (c) return c;
    
    const um = seis.find(a => a.pendentes.length === 1); if (um && J.s.eventos[0]?.d < dia && [undefined, dia].includes(v.segura)) { if (!v.segura) visto({ segura: dia }); return { texto: ['Dia difícil? Segure um cartão.', 'Dia ruim? Segure um cartão.', 'Dia difícil? Tem saída.'], acao: 'Ver', faz: () => abreRegistro(um.id) }; }
    
    if (v.freq27 === 'novo' || v.freq27 === dia) { if (v.freq27 === 'novo') visto({ freq27: dia }); return { texto: ['Metas do mês agora cabem no mês.', 'Suas metas ficaram mais leves.'], acao: 'Ver', faz: () => { visto({ freq27: 'ver' }); vai('missoes'); } }; }
    
    if (petAtual() && !v.brincou && !estaLeve(J.s, dia) && J.s.eventos[0]?.d < dia && [undefined, dia].includes(v.chamou)) { if (!v.chamou) visto({ chamou: dia }); return { texto: [`${pet} quer brincar.`, 'Seu pet quer brincar.'], acao: 'Brincar', faz: () => chamaPet(petAtual().id) }; }
    
    if (resumo().diasAtivos >= 2 && v.brincou && v.brincou !== dia && !estaLeve(J.s, dia) && [undefined, dia].includes(v.tocou) && !Object.keys(v).some(k => k.startsWith('cena:'))) { if (!v.tocou) visto({ tocou: dia }); return { texto: ['Sua casa responde ao toque.', 'A casa responde ao toque.'], acao: 'Mostrar', faz: () => { visto({ tocou: 'visto' }); lugar.classList.add('mostra'); setTimeout(() => lugar.classList.remove('mostra'), 4200); diz(['Toque no que brilhar.'], 4200); } }; }
    const l = levar(); if (l) return l; if (!v.agenda && J.s.metas.length && resumo().diasAtivos >= 2) return { texto: 'Quer um lembrete?', acao: 'Quero', faz: () => folhas().then(m => m.lembrete()) };
    const sp = temTextos() && M.surpresa(ctx, J.s); if (sp && !J.s.eventos.some(e => e.id === `${dia}:${sp.id}`) && v.naoSp !== dia + sp.id) return { texto: 'Uma ideia só de hoje.', acao: 'Ver', faz: () => outras().then(m => m.outraAtividade(faz)) };
    const x = R.proximaRecompensa(J.s); if (x?.item && x.pct >= .92 && v.premio !== x.item.id) return { texto: 'Tem peça quase sua.', acao: 'Ver', faz: () => { visto({ premio: x.item.id }); vai('armario', { item: x.item.id }); } }; return null;
  }
   
  function doChefe(dia) {
    const c = R.chefeDoMes(J.s, dia), mes = dia.slice(0, 7), v = J.s.visto, ja = k => (v[k] || '').startsWith(mes), ver = k => () => { if (k) visto({ [k]: mes }); abre('chefe', 'abreChefe'); }, umDia = (k, texto) => { if (ja(k) && v[k] !== dia) return null; if (v[k] !== dia) visto({ [k]: dia }); return { texto, acao: 'Ver', faz: ver(k) }; };
    if (c.venceu || c.falta <= 0) return null;
    
    if (J.s.criado !== dia && J.s.eventos.length && (v.chefeNovo === dia || !ja('chefeNovo') && !ja('chefeMeio'))) return umDia('chefeNovo', [`${c.nome} chegou.`, 'O chefe do mês chegou.']);
    if (c.falta <= 3 && c.golpes) return { texto: c.falta === 1 ? 'Um golpe e o chefe cai.' : `${maiuscula({ 2: 'dois', 3: 'três' }[c.falta])} golpes e o chefe cai.`, acao: 'Ver', faz: ver() };
    return c.pct >= .5 ? umDia('chefeMeio', 'Metade do chefe já foi.') : null;
  }
   
  function presente(dia) {
    const ns = J.s.bonus.filter(b => b.d === dia && /^nivel:\d+$/.test(b.id)), n = Math.max(0, ...ns.map(b => +b.id.slice(6))), mo = ns.reduce((s, b) => s + b.mo, 0), pecas = Object.values(ITEM).filter(i => i.via.tipo === 'nivel' && ns.some(b => +b.id.slice(6) === i.via.n)); if (!n) return null;
    const o = pecas.length > 1 ? `${extenso(pecas.length)} peças` : pecas[0] ? minuscula(pecas[0].nome.split(' ')[0]) : '', e = o && mo ? ' e ' : ''; return { texto: [`Nível ${n}! ${maiuscula(o + e + (mo ? mo + ' moedas' : ''))}.`, `Nível ${n}! Tem presente.`], acao: 'Ver', faz: () => { viuPresente(); vai('armario', pecas[0] && { item: pecas[0].id }); } };
  }
  const abaDela = () => document.querySelector('#nav [data-id=armario]'), viuPresente = () => { if (J.s.visto.presente !== 'novo') return; visto({ presente: 'visto' }); pontoNa('armario', false); };
  function pontoDaPeca() { if (J.s.visto.presente !== 'novo') return; pontoNa('armario', true, 'Personagem, peça nova'); abaDela()?.addEventListener('click', viuPresente, { once: true }); }
  function ateQuando(dia) { const f = J.s.ferias.filter(x => x.de <= dia && dia <= x.ate).sort((a, b) => a.ate < b.ate ? 1 : -1)[0], d = new Date(f.ate + 'T12:00:00'), perto = R.difDias(dia, f.ate) < 7; return `Férias até ${f.ate === dia ? 'hoje' : perto ? d.toLocaleDateString('pt-BR', { weekday: 'long' }).split('-')[0] : d.getDate() + '/' + (d.getMonth() + 1)}. As metas também.`; }
  
  let dela = '', momento = ''; function parada() {
    if (!J.s.eventos.length && letraGrande()) return ''; const dia = hoje(), hora = horaAgora(), e = { dia, hora, eventos: J.s.eventos.length, feitos: seis.filter(a => a.feitos.length).length, leve: estaLeve(J.s, dia), planta: ['cobertura', 'mata', 'cidade', 'lenda'].includes(cenaAtual()), tarde: ['noite', 'madrugada'].includes(ctx.periodo) }, k = F.chaveDoMomento(e) + temTextos(); if (momento === k && dela) return dela; momento = k; const L = F.doMomento(e);
    return dela = Object.values(F.POR_HORA).includes(L) && !['chuva', 'amanhecer'].includes(hora) && fala('oi', 0, LINHA, SAUDA) || frase(L, completo ? COM_BOTAO : LINHA);
  }

   
  let menuPet = null, toques = 0;  
   
  function chegaPerto() { const b = lugar.querySelector('button.pet')?.getBoundingClientRect(), r = lugar.getBoundingClientRect(); if (!b || !r.width || calmo()) return; lugar.style.setProperty('--px', `${Math.round((b.left + b.width / 2 - r.left) / r.width * 100)}%`); lugar.style.setProperty('--py', `${Math.round((b.bottom - r.top) / r.height * 100)}%`); lugar.classList.add('perto'); }
  function chamaPet(id) { paga(); som({ cao: 'latido', gato: 'miau' }[especie(id)] || 'carinho'); if (menuPet) return void p.faz('afago'); if (temJanela()) return; p.faz('afago'); chegaPerto(); if (!J.s.visto.brincou) visto({ brincou: hoje() }); menuPet = true; tarde(() => import('./brincar.js')).then(m => vale ? m.brincar({ onde: dia6, p, diz: (t, ms, a) => vale && diz(t, ms, a), aoFechar: () => { menuPet = null; lugar.classList.remove('perto'); if (vale) linha(); } }) : null).then(x => { menuPet &&= x; }, () => { menuPet = null; }); }
   
  function doObjeto(q) { const vez = ++toques; Promise.all([tarde(() => import('../jogo/sugere.js')), new Promise(ok => setTimeout(ok, 1500))]).then(([S]) => { if (vez !== toques) return;   if (!vale || mexeu.id !== q.id || temJanela() || !S.doObjeto(q.faz || q.id, J.s, contexto()).length) return; const foco = lugar.contains(document.activeElement) && document.activeElement; diz([q.fala, 'Fez algo aqui?'], 6500, [['Registrar', () => { som('clique'); tarde(outras).then(m => m.doObjeto(q, faz), () => {}); }, 'objeto', `Registrar algo: ${q.nome || q.id}`]]); if (foco) foco.focus({ preventScroll: true }); }, () => {}); }
  function toque(q) {
    ult = Date.now(); if (q.eu) {
      cutucou++; vibra(8); som('oi'); const a = cutucou === 20 ? 'Vinte. Vou precisar de um crachá.' : cutucou % 6 === 0 ? 'Ei! Já entendi, já entendi.' : null;
      p.faz(a ? 'cocegas' : q.alto ? ['cabeca', 'cocegas', 'aceno'][cutucou % 3] : ['aceno', 'danca', 'cocegas', 'festa'][cutucou % 4]); diz(a || fala('toque', cutucou, LINHA) || 'Oi, você.'); if (cutucou === 20) sinaliza({ cutucada: 20 });
    } else if (q.pet) { vibra(10); if (achadoNovo(J.s, hoje())) { som('clique'); abreAchado(); return; } chamaPet(q.pet); }
    else if (q.id) {
      som('acende'); vibra(6); mexeu = q.id === mexeu.id ? { id: q.id, n: mexeu.n + 1 } : { id: q.id, n: 1 }; if (!J.s.visto['cena:' + q.id]) visto({ ['cena:' + q.id]: hoje() });
      
      if (mexeu.n === 5 && !J.s.conquistas?.segredoquarto) { p.faz('cocegas'); diz('Tinha dois reais aqui atrás!'); sinaliza({ achouSegredo: true, cena: 'quarto' }); } else { diz(q.fala); doObjeto(q); }
    }
  }

   
   
  function toca(id, quando = performance.now()) {
    paga(); const a = seis.find(x => x.id === id), k = cartao(id), feito = a.estado === 'feito', perto = quando - k.ult < (a.feitos.length ? 900 : 620); k.ult = quando; if (perto || temJanela()) return;
    if (feito) { const e = a.feitos.at(-1); som('clique'); return diz([uma(F.JA, COM_BOTAO), 'Já contou hoje.'], 6000, [['Desfazer', () => volta(e.id), 'fala'], ['Ver', () => { som('clique'); tarde(registro).then(m => m.detalhe(seis.find(x => x.id === id), faz), () => {}); }, 'verfeito', `Ver o que você fez em ${k.c.nome}`]]); }
    const ps = oferta(J.s, hoje(), a).abertas; if (ps.length > 1) { som('clique'); registro().then(m => m.qualDelas(a, faz)); return; } depois(k, () => ps.length ? faz(alvoDe(ps[0].meta), a) : faz(avulsa(a)));
  }
   
  let devendo = null, reagiu = ''; const paga = () => { const f = devendo; devendo = null; f?.(); }, ultimaHora = () => { if (!document.hidden && !devendo) return; paga(); E.descarrega(); };
  function depois(k, f) {
    ult = Date.now(); reagiu = k.id; k.b.classList.add('feito'); k.b.setAttribute('aria-pressed', 'true'); k.b.classList.remove('agora'); requestAnimationFrame(() => k.b.classList.add('agora')); som('feito'); vibra(12);
    devendo = f; const vai = () => devendo === f && paga(); requestAnimationFrame(() => setTimeout(vai)); setTimeout(vai, 150);   
  }
  function abreRegistro(id) { if (J.s.visto.segura !== 'visto') visto({ segura: 'visto' }); const a = seis.find(x => x.id === id); som('clique'); ult = Date.now(); tarde(registro).then(m => a.pendentes.length > 1 ? m.qualDelas(a, faz) : a.pendentes.length ? m.registro(a.pendentes[0], a, faz) : a.feitos.length ? m.detalhe(a, faz) : m.lugarDoInicio(a, faz), () => {}); }
   
  function faz(alvo, tocado, foraDaMeta) {
    ult = Date.now(); mexido = true; const antes = resumo().xp, casaAntes = J.s, meta = alvo.t === 'meta' && J.s.metas.find(m => m.id === alvo.id), nome = alvo.nome || nomeDaMeta(meta), r = conclui({ ...alvo, sinais: sinais() });
    if (!r.evento || r.motivo) { monta(); aviso(r.motivo === 'repetida' ? 'Essa já está na conta de hoje.' : 'Essa não deu para registrar.', { tipo: 'ruim' }); return r; }
    
    const novo = cresceu(casaAntes, J.s)[0]; if (novo && J.s.eventos.length > 1) { visto({ enfeite: novo.id }); mundo(); }   
    r.estreia = J.s.eventos.length === 1; fila.push(r); const ev = r.evento, a = seis.find(x => x.id === ev.m) || meta && seis.find(x => x.id === atalhoDa(meta)), k = a && cartao(a.id), ganho = r.ganhos.xp, extra = resumo().xp - antes - ev.xp, dela = k?.id || ev.id, ja = k && reagiu === k.id; reagiu = ''; if (!ja) { som('feito'); vibra(12); } le(`${nome}: feito.${ganho ? ` Mais ${ganho} XP.` : ''}`);
    if (k) { k.ult = performance.now(); k.xp.textContent = ev.xp ? `+${ev.xp} XP` : ''; reage(k, ja); lugar.style.setProperty('--ultimo', `var(--${k.c.tom}-f)`); } pinta(); if (extra > 0) xp.premia(dela, origens(r.recompensas, extra), pergunta, ev.id); if (ev.xp) xp.voa(dela, ev.xp, k ? k.ico : outra, ev.id); else xp.placar(); p.faz(alvo.gesto || k && (GESTO[a.id] || a.gesto) || POR_TAG[ev.tag] || 'festa');
    responde(alvo, tocado, r, meta, a, foraDaMeta); clearTimeout(relR); relR = setTimeout(assenta, calmo() ? 420 : POUSO + 240); return r;
  }
   
  function responde(alvo, tocado, r, meta, a, foraDaMeta) {
    const ev = r.evento, id = a?.id || '', qual = tocado && meta && nomeDaMeta(meta), vezes = meta ? J.s.eventos.filter(e => e.m === meta.id).length : 0, nova = vezes <= F.VEZES, unico = r.ganhos.retorno ? F.VOLTOU[0] : J.s.eventos.length === 1 ? F.ESTREIA : null, seis6 = seis.every(x => x.feitos.length) && !completo;
    const fiz = meta && passado(curto(alvo.leve ? nomeLeve(meta) : meta.nome)), seu = fiz || (meta && nova ? alvo.leve ? `${curto(nomeDaMeta(meta))}, leve: contou` : qual ? `${curto(qual)}: feito` : '' : ''), roda = cabe => uma(F.roda(id, seu && !nova && `${seu}.`), cabe);   
    const outraCoisa = qual && !unico && !J.s.eventos.some(e => e.id === `${hoje()}:${tocado.id}`) && (() => { som('clique'); xp.cala(); grava(R.desfazer(J.s, ev.id).save, true); solta(); faz(avulsa(tocado), null, true); });
    const frases = foraDaMeta ? F.FORA_DA_META(minuscula(verDe(a).nome)) : unico ? [unico] : F.SEM_XP[ev.z] || [!seis6 && alvo.graca, ev.q === 0 ? 'Um pouquinho já conta.' : seis6 ? fechou(J.s, hoje(), doDiaTodo()) === 'tudo' ? uma(F.FECHOU, COM_BOTAO) : F.OS_SEIS : seu && nova ? `${seu}.` : roda(outraCoisa ? CURTINHA : COM_BOTAO), roda(CURTINHA), 'Contou.'];   
    const poe = (frase, nome) => diz(frase, qual ? 8000 : 5200, [['Desfazer', () => volta(ev.id), 'fala'], nome && [nome, outraCoisa, 'outracoisa', `${nome}. Contar só como ${minuscula(verDe(tocado).nome)}`]].filter(Boolean)); let saiu;
    
    procura: for (const f of frases.filter(Boolean)) for (const nome of outraCoisa ? ['Não era a meta', 'Fora da meta', 'Não era'] : [null]) { saiu = poe(f, nome); if (!saiu || cabeInteiro(saiu)) break procura; } anota(saiu?.textContent);
  }
   
  const DE_ONDE = { conquista: 'da medalha', chefe: 'do chefe', meta: 'da meta', retorno: 'pela volta', completo: 'de bônus do dia' }, origens = (rs, total) => { const L = Object.entries(DE_ONDE).map(([t, de]) => { const q = rs.filter(x => x.tipo === t && x.xp > 0); return [q.reduce((n, x) => n + x.xp, 0), t === 'conquista' && q.length > 1 ? 'das medalhas' : de]; }).filter(x => x[0]); return L.reduce((n, x) => n + x[0], 0) === total ? L : [[total, 'de prêmio']]; };
   
  function assenta() {
    solta(); if (!el.isConnected) { fila = []; return; } const cheio = !completo && seis.every(x => x.feitos.length); if (cheio) vira(true); else pinta();
    const tem = fila.some(x => x.recompensas.length || x.subiu.length || x.metaFeita), falta = tem ? Math.max(cheio ? 1500 : 0, xp.ateLer()) : 0; if (falta > 30) { clearTimeout(relR); relR = setTimeout(assenta, falta); return; }
    
    const todos = fila, rs = todos.filter(x => !x.estreia); fila = []; const pr = rs.flatMap(x => x.recompensas), ns = rs.flatMap(x => x.subiu), mf = todos.find(x => x.metaFeita)?.metaFeita; if (todos.some(x => x.ganhos.mo > 0)) som('moeda');
    if (todos.some(x => x.estreia && x.subiu.length)) { visto({ presente: 'novo' }); pontoDaPeca(); linha(); }
    if (pr.length || ns.length || mf) { xp.pousaTudo(); premios(pr, ns, mf); return; } if (chegaPet() || cheio) return;
    if (!px && !completo && amanhaTem(J.s, hoje())) setTimeout(() => vale && !fila.length && falando && diz(`${petAtual()?.nome || 'Seu pet'} já saiu para achar algo.`, 6000), 2600);
  }
   
  function solta() { const tem = id => J.s.eventos.some(e => e.id === id); fila = fila.filter(r => tem(r.evento.id)); return xp.some(tem); }
  function volta(id) { const a = seis.find(x => x.feitos.some(e => e.id === id)); som('clique'); xp.cala(); desfaz(id); if (!J.s.eventos.length && J.s.visto.presente === 'novo') { visto({ presente: '' }); pontoNa('armario', false); } if (!a) return; const k = cartao(a.id); k.ult = -1e4; if (!temJanela()) k.b.focus({ preventScroll: true }); }
  function reage(k, ja) { if (!ja) { k.b.classList.remove('agora'); void k.b.offsetWidth; } k.b.classList.add('agora'); clearTimeout(k.rel); k.rel = setTimeout(() => k.b.classList.remove('agora'), 1100); }
  
  function chegaPet() { if (J.s.visto.upa || !J.s.eventos.length || !J.s.inv.includes('caramelo')) return false; grava(K.cuidaPets(J.s, hoje()), true); mundo(); p.faz('festa'); setTimeout(() => vale && folhas().then(m => vale && m.chegou()), calmo() ? 0 : 900); return true; }

   
  const doDiaTodo = () => { const fora = naoHoje(J.s, hoje()); return ms.filter(m => !fora.includes(m.meta.id)); };
  function pinta() {
    if (cartoes.quais !== quais()) troca(grade, fazCartoes());   
    const dia = hoje(), fora = naoHoje(J.s, dia); ms = R.missoesHoje(J.s, dia); px = proximoPasso(J.s, dia, ctx.hora, ms); seis = painel(J.s, dia, ms.filter(m => !fora.includes(m.meta.id)));
    const largura = cartoes.map(k => k.meta.clientWidth);   
    seis.forEach((a, i) => {
      const k = cartoes[i], feito = a.feitos.length > 0, { abertas: ps, m: vez, leve, xp: quanto } = oferta(J.s, dia, a), n = ps.length, m = vez?.meta, resta = feito && n > 0, dele = m ?? (feito ? J.s.metas.find(x => x.id === a.feitos.at(-1).m) : null), nome = nomeDaMeta(dele);
      k.b.classList.toggle('feito', feito); k.b.classList.toggle('resta', resta); k.b.classList.toggle('sua', !!nome); k.b.setAttribute('aria-pressed', String(feito && !resta)); if (!feito) k.xp.textContent = quanto ? `+${quanto} XP` : 'Por você'; k.dito.textContent = resta ? n === 1 ? 'Falta uma' : `Faltam ${n}` : 'Feito';
      const nomes = ps.map(x => nomeDaMeta(x.meta)), chave = [n > 1 ? nomes : nome, feito, leve, largura[i], document.fonts?.status, px?.meta.id === m?.id].join('|'); if (k.chave !== chave) { k.chave = chave; n > 1 ? escreveVarias(k.meta, nomes) : nome ? comHora(k.meta, m, dele, leve) : k.meta.textContent = k.c.curta; }
      k.b.setAttribute('aria-label', `${k.c.nome}${n > 1 ? `: ${extenso(n)} metas hoje, ${lista(nomes)}` : nome ? ': ' + nome + (leve ? `, versão leve, ${minuscula(leveDe(dele))}` : '') : ''}. ${n > 1 ? 'Tocar para escolher qual' : resta ? `Uma feita, falta esta. Vale ${quanto} XP` : feito ? 'Feito. Tocar para ver ou desfazer' : quanto ? `Vale ${quanto} XP` : 'Vale pelo cuidado'}`);
    });
    if (completo && !seis.every(a => a.feitos.length)) vira(false); pergunta.textContent = completo ? FECHADO[fechou(J.s, dia, doDiaTodo())] || FECHADO.seis : PERGUNTA;   
    
    const delas = completo || R.emFerias(J.s, dia) ? [] : foraDoPainel(ms, J.s).filter(m => !fora.includes(m.meta.id)), livres = delas.filter(m => !m.feita).map(m => nomeDaMeta(m.meta)); dia6.classList.toggle('com-metas', delas.length > 0);
    escreveDelas(livres); outra.setAttribute('aria-label', 'Outra atividade' + (livres.length ? `. Suas metas: ${lista(livres)}` : ''));
  }
   
  function escreveDelas(L) {
    const N = L.length, partes = k => k === N ? lista(L) : `${L.slice(0, k).join(', ')} e mais ${N - k}`, tenta = ([n, t]) => { nomeDela.textContent = n; quantas.textContent = t; return !quantas.clientWidth || cabeInteiro(quantas); }; if (!N) return void tenta(['Outra atividade', '']);
    const nomes = getComputedStyle(outra).display === 'flex' ? ['Outra atividade:', 'Outras:'] : ['Outra atividade'], L2 = []; for (let k = N; k > 0; k--) { for (const n of nomes) L2.push([n, partes(k)]); if (k === N && nomes[1]) L2.push(['', partes(k)]); } L2.some(tenta);
  }
   
  function comHora(e, meta, dele, leve) { const k = meta && !leve && momentoDe(meta), q = k && ctx.hora < k.de && ctx.hora >= 5 ? DEPOIS[k.id] : meta && px?.meta.id === meta.id && k ? 'agora' : ''; if (q && e.clientWidth) { e.textContent = `${curto(nomeDaMeta(dele))} ${q}`; if (cabeInteiro(e)) return; } escreveMeta(e, dele, leve); }
   
  function acomoda() { lugar.style.removeProperty('--lugar'); if (!letraGrande() || !el.isConnected) return; const falta = cartoes[1].b.getBoundingClientRect().bottom + 8 + el.scrollTop - el.getBoundingClientRect().bottom; if (falta > 0) lugar.style.setProperty('--lugar', Math.max(104, lugar.offsetHeight - falta) + 'px'); }
  
  function sauda() { const nome = chamaDe(J.s.nome) + '!'; for (const a of completo ? ['Mandou bem', 'Boa'] : J.s.eventos.length ? [OI[ctx.periodo], 'Oi'] : ['Oi']) { troca(oi, h('span', a + ','), ' ', nome); for (const c of ['', ' menor', ' minima']) { oi.className = 't1' + c; if (cabeInteiro(oi)) return; } } }
   
  function vira(cheio, ja) {
    const casa = p.el, era = casa.getBoundingClientRect(), topo = dia6.getBoundingClientRect().top; completo = cheio; viuDia = false; for (const e of [el, dia6]) e.classList.toggle('completo', cheio); sauda(); pinta(); if (!cheio) { lugar.querySelector('.papeis')?.remove(); dia6.classList.remove('comemora'); return; } if (ja) return;
    som('completo'); if (!falando) linha();   if (calmo()) return; dia6.classList.add('comemora'); setTimeout(() => dia6.classList.remove('comemora'), 1500);
    const agora = casa.getBoundingClientRect(), curva = { duration: 720, easing: 'cubic-bezier(.22, 1, .36, 1)' }; if (agora.width && era.width) casa.animate([{ scale: era.width / agora.width, translate: `0 ${era.bottom - agora.bottom}px`, transformOrigin: '50% 100%' }, { scale: 1, translate: '0 0', transformOrigin: '50% 100%' }], curva); dia6.animate([{ transform: `translateY(${topo - dia6.getBoundingClientRect().top}px)` }, { transform: 'none' }], curva);
    p.faz('danca'); vibra([14, 40, 10]); papelada(lugar, casa);
  }
  function monta() { if (!el.isConnected) return; ctx = contexto(); solta(); pinta(); xp.placar(); const cheio = seis.every(a => a.feitos.length); if (cheio && !completo && !fila.length) vira(true, true); sauda(); }

   
  for (const n of ['pointerdown', 'keydown']) el.addEventListener(n, () => { mexido = true; import('./festa.js').catch(() => {}); }, { once: true, passive: true }); const cuidado = K.cuidaPets(J.s, hoje()); if (cuidado !== J.s) grava(cuidado, true); monta(); mundo(); linha(); acomoda(); pontoDaPeca(); const ret = R.modoRetorno(J.s, hoje()), ultimo = seis.filter(a => a.feitos.length).sort((a, b) => a.feitos.at(-1).h - b.feitos.at(-1).h).at(-1); if (ultimo) lugar.style.setProperty('--ultimo', `var(--${verDe(ultimo).tom}-f)`);
  const calmoDemais = () => !!document.querySelector('.festa,#abre,#cria,#plano'), calaFalante = falante((t, o) => t.length > (o.acao ? 34 : 44) || calmoDemais() ? null : diz(t, Math.max(o.ms, 5000), o.acao ? [[o.acao, () => o.faz?.(), 'fala']] : [], o.icone));
  Promise.race([carregaTextos().catch(() => {}), new Promise(ok => setTimeout(ok, 900))]).then(() => { if (!vale || falando) return; const t = ret && (fala('retorno', 0, LINHA, SAUDA) || frase(F.VOLTOU, LINHA)); t ? diz(t, 7000) : linha(); acomoda(); });
  
  papo = !ret && !R.emFerias(J.s, hoje()) && conversa(J.s, hoje()); if (ret && J.s.visto.volta !== hoje() || papo) setTimeout(() => { if (vale && !temJanela() && !fila.length && !mexido && !document.querySelector('#abre,#cria,#plano,.festa')) folhas().then(m => { if (vale && !temJanela()) if (ret) return m.deVolta(); m.conversaDaSemana(papo); papo = null; }); }, 1600);   
  p.pronto.then(() => { if (!vale) return; if ((ret || op.chegou) && !completo) p.faz(ctx.periodo === 'madrugada' ? 'bocejo' : 'aceno'); setTimeout(() => { if (vale) outras().catch(() => {});   }, 2500); });
  
  const d0 = hoje(), per = ctx.periodo, renasce = () => { if (document.hidden || !vale) return; const c = contexto(); if ((hoje() !== d0 || c.periodo !== per) && !temJanela() && !fila.length && Date.now() - ult > 15000) vai('inicio', { seco: true }); }; const rel = setInterval(renasce, 60000), aoVoltar = () => { if (document.hidden || !vale) return; vesteHora(); ult = Math.min(ult, Date.now() - 16000); renasce(); }; document.addEventListener('visibilitychange', aoVoltar); document.addEventListener('visibilitychange', ultimaHora); addEventListener('pagehide', ultimaHora, true);
  
  const arruma = () => { if (!vale || !el.isConnected) return; sauda(); pinta(); if (!falando) linha(); acomoda(); }; addEventListener('resize', arruma); document.fonts?.ready.then(arruma);
  const soltaHora = aoMudarHora(() => mundo()), tira = aoMudar(q => { if (q !== 'clima') return; mundo(); if (!falando) linha(); });
  return { refaz() { mundo(); monta(); if (!falando) linha(); if (!document.querySelector('.festa')) chegaPet(); }, diz: (t, ms) => diz(t, ms), p, fim() {
    paga(); vale = false; menuPet?.fecha?.(true); const rs = fila; fila = []; for (const t of [relR, relF]) clearTimeout(t); for (const k of cartoes) clearTimeout(k.rel); xp.fim(); const pr = rs.flatMap(x => x.recompensas), ns = rs.flatMap(x => x.subiu), mf = rs.find(x => x.metaFeita)?.metaFeita; if (rs.some(x => x.estreia && x.subiu.length)) visto({ presente: 'novo' }); if (pr.length || ns.length || mf) setTimeout(() => premios(pr, ns, mf), 300);
    clearInterval(rel); document.removeEventListener('visibilitychange', aoVoltar); document.removeEventListener('visibilitychange', ultimaHora); removeEventListener('pagehide', ultimaHora, true); removeEventListener('resize', arruma); calaFalante(); soltaHora(); tira(); p.fim();
  } };
});
