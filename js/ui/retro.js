
import { J, R, E, h, hoje, num, vestido, petAtual } from './app.js';
import { calmo, conta, confete, vibra, dentro, troca, ic } from './base.js';
import { botao, palavra, topo } from './pecas.js';
import { coisa, veste3d } from './palco.js';
import { base, palco, gente } from './pano.js';
import { medalha } from './lembranca.js';
import { figuraChefe, FICHA } from './chefes.js';
import { maiuscula, extenso } from './palavras.js';
import { ITEM } from '../arte/catalogo.js';
import { nomeDaMeta } from '../jogo/modelos.js';
import { dadosCartao } from './partilha.js';
import { som } from './som.js';
import { vinil } from './vinil.js';
import { estilo } from './estilo.js';
await Promise.all([estilo('pecas'), estilo('festa'), estilo('retro')]);

const MES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'], RAR = ['lendario', 'epico', 'raro', 'incomum', 'comum'];
const CAT = { saude: 'saúde', saber: 'aprender', grana: 'dinheiro', carreira: 'carreira', bem: 'mente', viver: 'viver', livre: 'o que der na telha' };

const PRAIA = { mexe: ['foi movimento', 'O sofá entrou com pedido de guarda compartilhada.', 'praia-movimento'], saude: ['foi a saúde', 'O corpo mandou agradecer.', 'area-saude'], saber: ['foi aprender', 'Já dá para vencer discussão em churrasco.', 'area-aprender'], grana: ['foi o dinheiro', 'Seu extrato já pode ser aberto em público.', 'area-dinheiro'], carreira: ['foi a carreira', 'O currículo pediu mais uma página.', 'area-carreira'], bem: ['foi a mente', 'Quem vê essa calma não viu o grupo da família.', 'mente'], viver: ['foi viver', 'Teve história. Algumas podem até ser contadas.', 'area-viver'], livre: ['foi do seu jeito', 'Muito você.', 'area-livre'] };
const data = d => `${+d.slice(8)} de ${MES[+d.slice(5, 7) - 1]}`, n1 = (n, um, varios) => n === 1 ? um : varios, valor = id => R.CONQUISTAS.find(q => q.id === id)?.xp || 0;
const vazia = r => !r?.missoes;

 
export function resumos() {
  const d = hoje(), a = R.anoDaRetro(J.s, d), noAno = R.anual(J.s, a), li = (nome, r, periodo) => h('li', h('button.rt-programa', { disabled: vazia(r), onclick: () => { som('clique'); retrospectiva({ save: J.s, dadosDe: r, periodo }); } }, h('span.meio', h('span.t2', nome), h('span.nota', vazia(r) ? 'Ainda em branco.' : `${num(r.missoes)} ${n1(r.missoes, 'atividade', 'atividades')} em ${r.diasAtivos} ${n1(r.diasAtivos, 'dia', 'dias')}`)), !vazia(r) && h('span.rt-play', ic('play'))));
  const j = dentro({ rotulo: 'Retrospectiva', classe: 'rt-tv', corpo: h('div.miolo', topo('Retrospectiva', () => j.fecha()), h('div.rt-mesa', h('div.rt-movel', base('coisa'), coisa('tv-grande')), h('ul.lista', li('Esta semana', R.semanal(J.s, d), 'semana'), li(maiuscula(MES[+d.slice(5, 7) - 1]), R.mensal(J.s, d), 'mes'), li(d > noAno.ate ? `O seu ${a}` : `${a} até aqui`, noAno, 'ano')))) }); return j;
}



const DA_TAG = { agua: ['agua', 'agua'], treino: ['praia-movimento', 'mov'], sono: ['sono', 'sono'], comida: ['comida', 'comida'], cozinha: ['comida', 'comida'], delivery: ['comida', 'comida'], bem: ['mente', 'mente'], cuidado: ['cuidado', 'cuidado'] };

function looks(save) { const inv = save.inv.map(i => ITEM[i]).filter(i => i && !['festa', 'pose', 'cenario', 'pet', 'moldura', 'efeito', 'entrada'].includes(i.slot)).sort((a, b) => RAR.indexOf(a.rar) - RAR.indexOf(b.rar)), L = []; let eq = {}; for (const i of inv.slice(0, 8)) { eq = { ...eq, [i.slot]: i.id }; L.push(eq); } return L; }
function monta({ save, r, periodo }) {
  const Q = [], ano = periodo === 'ano', a = r.ate.slice(0, 4), fim = Math.max(r.nivelFim || 1, 1), ini = Math.max(1, r.nivelInicio || 1), mes = MES[+r.de.slice(5, 7) - 1], acabou = hoje() > r.ate, meta = id => save.metas.find(m => m.id === id), nomeMeta = m => !m || m.privada ? m?.cat === 'bem' ? 'Meta secreta da mente' : `Meta secreta de ${CAT[m?.cat] || 'você'}` : nomeDaMeta(m);
  const campeao = DA_TAG[r.tag] || ['trofeu', 'tinta'];
  Q.push({ comPet: true, cartaz: true, frase: ano ? acabou ? `Este foi o seu ${a}.` : `Seu ${a} até aqui.` : periodo === 'mes' ? `Seu ${mes}, em poucas cenas.` : 'Sua semana, em poucas cenas.', gesto: 'oi' });
  const m = r.missoes; Q.push({ tom: campeao[1], coisa: campeao[0], numero: m, frase: `${n1(m, 'coisa boa', 'coisas boas')} ${ano ? `em ${a}` : periodo === 'mes' ? `em ${mes}` : 'nesta semana'}. ` + (m >= 1000 ? 'A sua lista de tarefas tem medo de você.' : m >= 365 ? 'Mais de uma por dia do ano.' : m >= 100 ? 'Se fosse série, já estava renovada.' : m === 1 ? 'Todo filme começa com uma cena.' : m < 10 ? 'Poucas, e todas suas.' : 'Nenhuma foi reunião.'), gesto: 'festa' });
  Q.push({ tom: 'verde', coisa: 'md-semanaperfeita', vira: true, numero: r.diasAtivos, frase: periodo === 'semana' ? r.diasAtivos === 7 ? 'dias de sete. Respeito.' : `${n1(r.diasAtivos, 'dia em que você apareceu', 'dias em que você apareceu')} por você.` : `${n1(r.diasAtivos, 'dia', 'dias')} em jogo. Cada um deles foi seu.`, gesto: 'xp' });
  if (fim > ini) Q.push({ tom: 'ouro', coisa: 'xp', numero: fim, de: ini, frase: `é o seu nível agora. Você começou no ${ini}.`, gesto: 'nivel', som: 'nivel' });
  if (r.metas.length) Q.push({ coisa: 'md-tresmetas', vira: true, cartaz: true, frase: r.metas.length === 1 ? `Meta concluída: ${nomeMeta(meta(r.metas[0]))}.` : `${maiuscula(extenso(r.metas.length))} metas concluídas. Pode riscar com força.`, gesto: 'conquista', som: 'completo' });
  const lk = ano ? looks(save) : []; if (lk.length > 1) Q.push({ tom: 'tinta', coisa: 'md-guardaroupa30', vira: true, numero: save.inv.length, frase: 'peças no armário. E você ainda diz que não tem roupa.', desfile: lk, seg: 3 + lk.length * 1.1 });
  if (r.chefes.length) { const c = r.chefes.at(-1); Q.push({ cartaz: true, frase: r.chefes.length === 1 ? FICHA[c.id]?.[1] || `${c.nome} caiu.` : `${r.chefes.length === 2 ? 'Dois' : maiuscula(extenso(r.chefes.length))} chefes caíram.`, nota: r.chefes.length === 1 ? 'Achou que ia ser fácil.' : `O último foi ${c.nome}.`, chefe: c.id, gesto: 'festa', som: 'golpe' }); }
  
  const mm = r.momentos.filter(x => x.tipo === 'conquista').sort((x, y) => valor(y.id) - valor(x.id) || (x.d < y.d ? -1 : 1))[0], s = r.melhorSemana;
  if (mm) Q.push({ so: true, cartaz: true, frase: `${mm.texto}.`, nota: `É sua desde ${data(mm.d)}.`, medalha: mm.id, gesto: 'conquista', som: 'medalha' }); else if (ano && s?.missoes > 1) Q.push({ tom: 'tinta', coisa: 'trofeu', vira: true, numero: s.missoes, frase: `atividades só na semana de ${data(s.de)}. O que tinha naquele café?`, gesto: 'danca' });
  
  const deSaude = r.categoria === 'saude' ? save.eventos.filter(e => e.d >= r.de && e.d <= r.ate && e.c === 'saude') : [], praia = PRAIA[deSaude.length && deSaude.filter(e => e.tag === 'treino').length * 2 >= deSaude.length ? 'mexe' : r.categoria];
  if (praia && Q.length < 7) { if (praia[2] === campeao[0]) Object.assign(Q[1], { coisa: 'trofeu', tom: 'tinta' }); Q.splice(3, 0, { cartaz: true, frase: `Sua praia ${praia[0]}.`, nota: praia[1], coisa: praia[2], gesto: 'xp' }); }   
  const p = E.chamaDe(save.nome); Q.push({ fim: true, comPet: true, cartaz: true, frase: `${ano ? acabou ? 'Que ano' : 'Que ano está sendo' : periodo === 'mes' ? 'Belo mês' : 'Boa semana'}${p ? `, ${p}` : ''}.`, gesto: 'festa', som: 'vitoria' }); return Q;
}



export function retrospectiva({ save = J.s, dadosDe, anual, periodo = 'ano', aoFim } = {}) {
  const r = dadosDe || anual || { semana: () => R.semanal(save, hoje()), mes: () => R.mensal(save, hoje()), ano: () => R.anual(save, R.anoDaRetro(save, hoje())) }[periodo](), Q = monta({ save, r, periodo }), N = Q.length, eq = vestido();
  const fios = h('div.rt-tiras', { role: 'img' }, Q.map(() => h('i', h('b')))), txt = h('div.rt-txt', { 'aria-live': 'polite' }), quem = gente({ so: 'pessoa', visual: save.visual, equip: eq, pet: petAtual() }), chao = palco({ quem }), cena = h('div.rt-cena', { 'aria-hidden': 'true' }, chao), nav = (nome, f) => h('button.rt-nav', { 'aria-label': nome, onclick: f }), volta = nav('Cena anterior', () => vai(i - 1)), segue = nav('Próxima cena', () => { if (performance.now() - desde < 380) vai(i + 1); });
  const pe = h('div.rt-fim', { hidden: true }, botao('Mostrar para alguém', manda), palavra('Ver de novo', () => vai(0)));
  const CEU = ['amanhecer', 'manha', 'tarde', 'porsol'], comPet0 = !!petAtual() && veste3d();   
  let i = -1, vestiu = false, comPet = true, relogios = [], preso = false, desde = 0, gasto = 0, ult = 0, viva = true; const limpa = () => { relogios.forEach(clearTimeout); relogios = []; }, dep = (ms, f) => relogios.push(setTimeout(() => viva && f(), ms));
  const f = dentro({ rotulo: 'Retrospectiva', classe: 'rt', corpo: [cena, volta, segue, fios, h('button.redondo.rt-sai', { 'aria-label': 'Fechar', onclick: () => f.fecha() }, ic('fechar')), txt, pe], aoFechar: () => { viva = false; limpa(); removeEventListener('keydown', tecla); quem.fim(); aoFim?.(); } });
  
  const coisaDe = q => q?.chefe ? figuraChefe(q.chefe, '', true) : q?.medalha ? medalha(q.medalha, { grande: true }) : q?.coisa ? coisa(q.coisa) : null, prontas = new Map(), pronta = k => { if (!prontas.has(k)) prontas.set(k, coisaDe(Q[k])); return prontas.get(k); };
  function vai(k) {
    if (k < 0) k = 0; if (k >= N || k === i) return; i = k; gasto = 0; limpa(); const q = Q[k]; if (document.documentElement.dataset.tema !== 'escuro') f.el.dataset.hora = CEU[Math.floor(k * CEU.length / N)]; f.el.dataset.tom = q.tom || ''; f.el.classList.toggle('no-fim', !!q.fim); fios.setAttribute('aria-label', `Cena ${k + 1} de ${N}`); [...fios.children].forEach((e, n) => { e.firstChild.style.transform = `scaleX(${n < k || q.fim ? 1 : 0})`; });
    const T = q.numero != null && num(q.numero), v = T && vinil(T, { contando: q.numero > 9 }), n = T && h('span.rt-n', { style: `--d:${Math.max(2, T.length)}` }, v); troca(txt, n, h(q.cartaz ? 'p.cartaz' : 'p.t1', q.frase), q.nota && h('p.rt-nota', q.nota)); if (n && q.numero > 9) conta({ set textContent(t) { v.escreve(t); } }, q.de ?? 0, q.numero, 800);
    const c = pronta(k), voa = c?.classList.contains('voa'); chao.querySelector('.fs-objeto')?.remove(); chao.className = 'fs-palco' + (c ? q.so ? ' so' : ' dupla' : '') + (q.vira ? ' vira' : '') + (q.chefe ? ' do-chefe' : '') + (q.comPet ? ' com-pet' : ''); chao.firstChild.replaceWith(base(c && (voa ? 'longe' : 'coisa'), !q.so && 'pessoa', q.comPet && comPet0 && 'bicho')); if (c) quem.el.before(h('div.fs-objeto' + (voa ? '.voa' : ''), c)); dep(400, () => pronta(k + 1));
    if (vestiu) { quem.troca({ equip: eq }); vestiu = false; } if (q.desfile) { vestiu = true; [...q.desfile, eq].forEach((e, m) => dep(m * 1100, () => { quem.troca({ equip: e }); if (m) som('clique'); })); } if (!!q.comPet !== comPet) { comPet = !!q.comPet; quem.troca({ pet: comPet ? petAtual() : null }); } if (q.gesto) quem.faz(q.gesto);
    som(q.som || 'clique'); if (q.som) vibra(14); if (q.fim && periodo === 'ano') confete(50); volta.hidden = segue.hidden = !!q.fim; pe.hidden = !q.fim; if (q.fim) pe.firstChild.focus({ preventScroll: true }); else if (pe.contains(document.activeElement) || document.activeElement === document.body) f.el.focus({ preventScroll: true });
  }
  async function manda() { const { compartilha } = await import('./cartao.js'); compartilha({ semana: 'semana', mes: 'mes', ano: 'ano' }[periodo], dadosCartao({ retro: r, dias: r.diasAtivos })); }
  
  for (const b of [volta, segue]) { b.addEventListener('pointerdown', () => { preso = true; desde = performance.now(); }); for (const e of ['pointerup', 'pointercancel', 'pointerleave']) b.addEventListener(e, () => { preso = false; }); b.addEventListener('contextmenu', e => e.preventDefault()); b.addEventListener('keydown', () => { desde = performance.now(); }); }
  const emCima = () => [...document.querySelectorAll('.dentro:not(.saindo), .folha-sobe')].at(-1) === f.el, tecla = e => { if (!emCima()) return; if (e.key === 'ArrowRight') vai(i + 1); if (e.key === 'ArrowLeft') vai(i - 1); }; addEventListener('keydown', tecla);
  const anda = t => { if (!viva) return; requestAnimationFrame(anda); const dt = Math.min(100, t - (ult || t)); ult = t; if (i < 0 || i >= N - 1 || preso || document.hidden || calmo() || !emCima()) return; gasto += dt / 1000; const lim = Q[i].seg || 6; fios.children[i].firstChild.style.transform = `scaleX(${Math.min(1, gasto / lim)})`; if (gasto >= lim) vai(i + 1); }; requestAnimationFrame(anda);
  vai(0); return f;
}
