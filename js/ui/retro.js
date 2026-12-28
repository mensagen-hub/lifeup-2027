// Retrospectiva da semana, do mês e do ano: telas calmas de tocar, uma frase e um personagem em cada. Só entra tela que tem o que contar.
import { J, R, h, $, hoje, num, ic, resumo, vestido, petAtual } from './app.js';
import { folha, troca, calmo, conta, confete, vibra, tela, guardada } from './base.js';
import { ITEM } from '../arte/catalogo.js';
import { medalha } from '../mundo/medalhas.js';
import { Gente } from './gente.js';
import { chefeVivo } from './chefe.js';
import { dadosCartao } from './partilha.js';
import { som } from './som.js';
import { estilo } from './estilo.js';
await Promise.all([estilo('evolucao'), estilo('retro')]);

const MES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'], RAR = ['lendario', 'epico', 'raro', 'incomum', 'comum'];
const CAT = { saude: 'saúde', saber: 'aprender', grana: 'dinheiro', carreira: 'carreira', bem: 'mente', viver: 'viver', livre: 'o que der na telha' };
const PRAIA = { saude: ['O sofá entrou com pedido de pensão.', 'malha'], saber: ['Já dá para vencer discussão em churrasco.', 'le'], grana: ['Seu extrato já pode ser aberto em público.', 'heroi'], carreira: ['O currículo pediu mais uma página.', 'cruzado'], bem: ['Quem te vê calmo assim não viu o grupo da família.', 'cafe'], viver: ['Teve história. Algumas podem até ser contadas.', 'danca'], livre: ['Do jeito que quis. Muito você.', 'danca'] };
const data = d => `${+d.slice(8)} de ${MES[+d.slice(5, 7) - 1]}`, n1 = (n, um, varios) => n === 1 ? um : varios, valor = id => R.CONQUISTAS.find(q => q.id === id)?.xp || 0;
const vazia = r => !r?.missoes;

/* ---------- as três portas ---------- */
export function resumos() {
  const d = hoje(), mes = MES[+d.slice(5, 7) - 1], li = (nome, r, periodo) => h('li', h('button.item', { disabled: vazia(r), onclick: () => { som('clique'); f.fecha('mudo'); retrospectiva({ save: J.s, dadosDe: r, periodo }); } }, h('span.meio', h('span.t-3', { style: 'display:block' }, nome), h('span.t-nota', { style: 'display:block' }, vazia(r) ? 'Ainda em branco.' : `${num(r.missoes)} ${n1(r.missoes, 'atividade', 'atividades')} em ${r.diasAtivos} ${n1(r.diasAtivos, 'dia', 'dias')}`)), !vazia(r) && ic('seta')));
  const f = folha({ titulo: 'Retrospectiva', corpo: h('ul.lista', li('Esta semana', R.semanal(J.s, d), 'semana'), li(mes[0].toUpperCase() + mes.slice(1), R.mensal(J.s, d), 'mes'), li('2027 até aqui', R.anual(J.s), 'ano')) }); return f;
}

/* ---------- roteiro ---------- */
// as peças mais raras entram uma por vez, por cima do que já está vestido
function looks(save) { const inv = save.inv.map(i => ITEM[i]).filter(i => i && !['festa', 'pose', 'cenario', 'pet', 'moldura', 'efeito', 'entrada'].includes(i.slot)).sort((a, b) => RAR.indexOf(a.rar) - RAR.indexOf(b.rar)), L = []; let eq = {}; for (const i of inv.slice(0, 8)) { eq = { ...eq, [i.slot]: i.id }; L.push(eq); } return L; }
function monta({ save, r, periodo, resumo: rs }) {
  const Q = [], ano = periodo === 'ano', fim = Math.max(r.nivelFim || 1, 1), ini = Math.max(1, r.nivelInicio || 1), mes = MES[+r.de.slice(5, 7) - 1], acabou = hoje() > r.ate, meta = id => save.metas.find(m => m.id === id), nomeMeta = m => !m || m.privada ? m?.cat === 'bem' ? 'Meta secreta da mente' : `Meta secreta de ${CAT[m?.cat] || 'você'}` : m.nome;
  Q.push({ cor: 'azul', frase: ano ? acabou ? 'Este foi o seu 2027.' : 'Seu 2027 até aqui.' : periodo === 'mes' ? `Seu ${mes}, em poucas cenas.` : 'Sua semana, em poucas cenas.', pose: 'aceno' });
  const m = r.missoes; Q.push({ cor: 'verde', numero: m, frase: `${n1(m, 'atividade', 'atividades')}. ` + (m >= 1000 ? 'A sua lista de tarefas tem medo de você.' : m >= 365 ? 'Mais de uma por dia do ano.' : m >= 100 ? 'Se fosse série, já estava renovada.' : m === 1 ? 'Todo filme começa com uma cena.' : m < 10 ? 'Pouca cena, mas todas importantes.' : 'Nenhuma delas se fez sozinha.'), pose: 'festa' });
  Q.push({ cor: 'lilas', numero: r.diasAtivos, frase: periodo === 'semana' ? r.diasAtivos === 7 ? 'dias de sete. Respeito.' : `${n1(r.diasAtivos, 'dia em que você apareceu', 'dias em que você apareceu')} por você.` : `${n1(r.diasAtivos, 'dia', 'dias')} em jogo. Cada um deles foi seu.`, pose: 'paz' });
  if (fim > ini) Q.push({ cor: 'ouro', numero: fim, de: ini, frase: `é o seu nível agora. Você começou no ${ini}.`, pose: 'nivel', som: 'nivel' });
  if (r.metas.length) Q.push({ cor: 'verde', frase: r.metas.length === 1 ? `Meta concluída: ${nomeMeta(meta(r.metas[0]))}.` : `${r.metas.length} metas concluídas. Pode riscar com força.`, pose: 'vitoria', som: 'completo' });
  const lk = ano ? looks(save) : []; if (lk.length > 1) Q.push({ cor: 'lilas', numero: save.inv.length, frase: 'peças no armário. E você ainda diz que não tem roupa.', desfile: lk, seg: 3 + lk.length * .9 });
  if (r.chefes.length) { const c = r.chefes.at(-1); Q.push({ cor: 'azul', frase: r.chefes.length === 1 ? `${c.nome} achou que ia ser fácil.` : `${r.chefes.length} chefes caíram. O último foi ${c.nome}.`, chefe: c.id, som: 'golpe' }); }
  // o momento: a medalha mais difícil; sem ela, uma meta que não é segredo; no ano, a melhor semana
  const mm = r.momentos.filter(x => x.tipo === 'conquista').sort((x, y) => valor(y.id) - valor(x.id) || (x.d < y.d ? -1 : 1))[0], s = r.melhorSemana;
  if (mm) Q.push({ cor: 'ouro', frase: `${mm.texto}. Desde ${data(mm.d)}, essa é sua.`, medalha: mm.id, som: 'medalha' }); else if (ano && s?.missoes > 1) Q.push({ cor: 'ouro', numero: s.missoes, frase: `atividades só na semana de ${data(s.de)}. O que tinha naquele café?`, pose: 'pulo' });
  if (PRAIA[r.categoria] && Q.length < 7) Q.splice(3, 0, { cor: 'azul', frase: `Sua praia foi ${r.categoria === 'bem' ? 'a mente' : CAT[r.categoria]}. ${PRAIA[r.categoria][0]}`, pose: PRAIA[r.categoria][1] });
  const p = save.nome?.split(' ')[0]; Q.push({ fim: true, cor: 'azul', frase: `${ano ? acabou ? 'Que ano' : 'Que ano está sendo' : periodo === 'mes' ? 'Belo mês' : 'Boa semana'}${p ? `, ${p}` : ''}.`, pose: 'heroi', som: 'vitoria', rs }); return Q;
}

/* ---------- a tela ----------
   retrospectiva({ save, periodo: 'semana' | 'mes' | 'ano', dadosDe }) ; anual continua aceito no lugar de dadosDe */
export function retrospectiva({ save = J.s, dadosDe, anual, periodo = 'ano', resumo: rs = resumo(), aoFim } = {}) {
  const r = dadosDe || anual || { semana: () => R.semanal(save, hoje()), mes: () => R.mensal(save, hoje()), ano: () => R.anual(save) }[periodo](), Q = monta({ save, r, periodo, resumo: rs }), N = Q.length;
  const fios = h('div.rt-fios', { 'aria-hidden': 'true' }, Q.map(() => h('i', h('b')))), txt = h('div.rt-txt', { 'aria-live': 'polite' }), quem = h('div.rt-quem'), nav = (nome, f) => h('button.rt-nav', { 'aria-label': nome, onclick: f }), volta = nav('Tela anterior', () => vai(i - 1)), segue = nav('Próxima tela', () => { if (performance.now() - desde < 380) vai(i + 1); });
  const pe = h('div.rt-fim', { hidden: true }, h('button.botao.principal.largo', { onclick: manda }, 'Compartilhar'), h('button.botao.texto.largo', { onclick: () => vai(0) }, 'Ver de novo'));
  let i = -1, relogios = [], preso = false, desde = 0, gasto = 0, ult = 0, viva = true, arte = null; const limpa = () => { relogios.forEach(clearTimeout); relogios = []; }, dep = (ms, f) => relogios.push(setTimeout(() => viva && f(), ms));
  const f = folha({ rotulo: 'Retrospectiva', classe: 'ev-cheia.rt', corpo: [fios, volta, segue, txt, quem, pe], aoFechar: () => { viva = false; limpa(); removeEventListener('keydown', tecla); g.fim(); aoFim?.(); } });
  const eq = vestido(), g = new Gente(quem, { visual: save.visual, equip: eq, pet: petAtual(), maior: 3, topo: 0, pe: innerHeight > 760 ? 40 : 16 });
  function vai(k) {
    if (k < 0) k = 0; if (k >= N || k === i) return; i = k; gasto = 0; limpa(); const q = Q[k]; f.el.dataset.cor = q.cor || ''; [...fios.children].forEach((e, n) => { e.firstChild.style.transform = `scaleX(${n < k || q.fim ? 1 : 0})`; });
    const n = q.numero != null && h('span.rt-n', num(q.numero)); troca(txt, n, h('p.t-1', q.frase)); if (n && q.numero > 9) conta(n, q.de ?? 0, q.numero, 800); arte?.remove(); arte = null; quem.classList.toggle('so-arte', !!(q.chefe || q.medalha));
    if (q.chefe) quem.append(arte = h('div.rt-arte', chefeVivo(q.chefe, 'derrota').el)); else if (q.medalha) quem.append(arte = h('div.rt-arte', tela(guardada('medalha' + q.medalha, () => medalha(q.medalha)), quem.clientHeight > 280 ? 5 : 4)));
    else if (q.desfile) { q.desfile.forEach((e, n) => dep(n * 900, () => { g.veste(save.visual, e); if (n) som('clique'); })); dep(q.desfile.length * 900 + 300, () => { g.veste(save.visual, eq); g.faz('joia', 1.6); }); } else { g.veste(save.visual, eq); dep(220, () => g.faz(q.pose, q.fim ? 6 : 2.6)); }
    som(q.som || 'clique'); if (q.som) vibra(14); if (q.fim && periodo === 'ano') confete(50); volta.hidden = segue.hidden = !!q.fim; pe.hidden = !q.fim; if (q.fim) pe.firstChild.focus({ preventScroll: true });
  }
  async function manda() { const { compartilha } = await import('./cartao.js'), stats = [[r.missoes, 'missões cumpridas'], [r.diasAtivos, 'dias ativos'], [r.completos, 'dias completos']]; compartilha({ semana: 'semana', mes: 'mes', ano: 'retro' }[periodo], dadosCartao(periodo === 'ano' ? { retro: r } : { retro: r, stats })); }
  // segurar pausa; quem pediu menos movimento passa na própria mão
  for (const b of [volta, segue]) { b.addEventListener('pointerdown', () => { preso = true; desde = performance.now(); }); for (const e of ['pointerup', 'pointercancel', 'pointerleave']) b.addEventListener(e, () => { preso = false; }); b.addEventListener('contextmenu', e => e.preventDefault()); b.addEventListener('keydown', () => { desde = performance.now(); }); }
  const tecla = e => { if (!$('#janelas').lastElementChild?.contains(f.el)) return; if (e.key === 'ArrowRight') vai(i + 1); if (e.key === 'ArrowLeft') vai(i - 1); }; addEventListener('keydown', tecla);
  const anda = t => { if (!viva) return; requestAnimationFrame(anda); const dt = Math.min(100, t - (ult || t)); ult = t; if (i < 0 || i >= N - 1 || preso || document.hidden || calmo()) return; gasto += dt / 1000; const lim = Q[i].seg || 6; fios.children[i].firstChild.style.transform = `scaleX(${Math.min(1, gasto / lim)})`; if (gasto >= lim) vai(i + 1); }; requestAnimationFrame(anda);
  vai(0); return f;
}
