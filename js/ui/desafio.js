
import { J, R, E, muda, hoje, num as conta } from './app.js';
import { h, ic, troca, aviso, dentro as cheia } from './base.js';
import { num, botao, palavra, topo, folha } from './pecas.js';
import { eu, dias, vale, retrato, rosto, gesso, soma, pessoasDo, certeza, semMeuLink } from './galera.js';
import { som } from './som.js';
import { estilo } from './estilo.js';
import { meuLink, mandaLink, comp } from './partilha.js';
await Promise.all([estilo('turma'), estilo('pecas')]);

 
const POSES = ['aceno', 'confiante', 'feliz', 'joia'], LUGAR = {
  2: { fila: [[-.31, 0, 1], [.31, 0, 1]], disco: [1.44, .92, .48] },
  3: { fila: [[0, .1, .94], [-.46, 0, 1], [.46, 0, 1]], disco: [1.66, .96, .36], foto: [[0, .3, .92], [-.29, 0, 1], [.29, 0, 1]], discoF: [1.48, 1.15, .2] },
  4: { fila: [[-.64, .09, .93], [.69, .09, .93], [.225, 0, 1], [-.225, 0, 1]], disco: [2, .92, .36], foto: [[-.47, .3, .92], [.5, .3, .92], [.24, 0, 1], [-.215, 0, 1]], discoF: [1.72, 1.15, .17] } };
function grupo(pessoas) {
  const so = pessoas.length < 2, L = LUGAR[so ? 2 : Math.min(4, pessoas.length)], { fila, disco, foto = fila, discoF = disco } = L, poe = (e, i) => { const [k, y, s] = fila[i], [K, Y, S] = foto[i]; e.style.cssText += `;--k1:${k};--y1:${y};--s1:${s};--k2:${K};--y2:${Y};--s2:${S}`; return e; }, [d, a, p] = disco, [D, A, P] = discoF;
  return h('div.tu-grupo', { 'aria-hidden': 'true', style: `--d1:${d};--a1:${a};--p1:${p};--d2:${D};--a2:${A};--p2:${P}` }, h('span.disco'), pessoas.slice(0, 4).map((q, i) => poe(retrato(q, { pose: POSES[i] }), i)), so && poe(gesso(), 1));
}
export function abreDesafio(id) {
  const d = J.s.desafios.find(x => x.id === id); if (!d) return; const p = E.progressoDesafio(d, J.s), falta = R.difDias(hoje(), d.ate), so = p.pessoas.length < 2, n1 = vale(d.tag, p.alvo);
  const quando = p.venceu ? 'Conseguiram.' : falta < 0 ? 'O prazo acabou.' : falta === 0 ? 'Hoje é o último dia.' : `${falta === 1 ? 'Falta' : 'Faltam'} ${dias(falta)}`, gente = pessoasDo(p).sort((a, b) => !!b.eu - !!a.eu);   
  const manda = () => mandaLink(so ? `Criei o "${d.nome}" no LIFE UP 2027. Entra e me devolve o seu link.` : `"${d.nome}" no LIFE UP 2027: já somamos ${p.feito} de ${p.alvo}. Entra e me devolve o seu link.`, meuLink(d));
  const sai = async () => { if (await certeza('Sair do desafio?', 'Ele some daqui. Seu XP continua seu.', 'Sair do desafio')) { j.fecha(); muda({ desafios: J.s.desafios.filter(x => x.id !== d.id) }); } };
  
  const devo = new Set(semMeuLink().map(a => a.id)), devolver = q => { const b = palavra('Devolver o link', () => { som('clique'); import('./visita.js').then(m => m.devolve(q.id, { aoFechar: () => { if (!semMeuLink().some(a => a.id === q.id)) b.remove(); } })); }, { 'data-foco': 'devo' + q.id, 'aria-label': `Devolver o link para ${q.nome}` }); return b; };
  const j = cheia({ rotulo: d.nome, classe: 'tu-tela', corpo: [h('div.miolo', topo(d.nome, () => j.fecha())), grupo([...gente.filter(q => !q.eu && q.visual).slice(0, 3), gente.find(q => q.eu)].filter(Boolean)),
    h('div.miolo', h('div.tu-placar', h('p.marco', num(conta(p.feito)), h('span.t3', `de ${conta(p.alvo)} ${n1}`)), h('p.nota', quando)), soma(p),
      h('ul.lista.tu-gente', gente.slice(0, 50).map(q => h('li' + (q.eu ? '.eu' : ''), h('div.linha', rosto(q), h('span.meio', h('span.t3', q.eu ? 'Você' : q.nome), devo.has(q.id) && devolver(q)), h('span.tu-dias', num(conta(q.n)), ' ', vale(d.tag, q.n)))))),
      h('p.nota', so ? 'Chame alguém: cada pessoa manda o próprio link para somar.' : 'Cada pessoa manda o próprio link para somar.')),
    h('div.pe.preso', botao(so ? 'Chamar a turma' : 'Mandar o placar', manda), h('div.tu-saidas', palavra('Fazer um cartão', () => comp('desafio', { desafio: { nome: d.nome, ...p }, link: meuLink(d), linkQr: meuLink(d, true) })), palavra('Sair do desafio', sai)))] });
  return j;
}

const T = [['treino', 50], ['livro', 40], ['casa', 40], ['', 100]], PRAZO = [[7, '7 dias'], [30, '30 dias'], [90, '90 dias']];
 
export function novoDesafio() {
  som('clique'); let tag = 'treino', alvo = 50, prazo = 30, nome = 'Desafio da galera'; const frase = h('div', { 'aria-live': 'polite' });
  const parte = (texto, abre, rotulo) => h('button', { 'data-foco': rotulo, 'aria-label': `${rotulo}: ${texto}. Mudar`, onclick: () => { som('clique'); abre(); } }, texto);
  const pinta = () => troca(frase, h('p.tu-frase', 'A gente faz ', parte(String(alvo), quanto, 'Quantos'), ' ', parte(vale(tag, alvo), oQue, 'O que vale'), ' juntos em ', h('span.tu-junto', parte(dias(prazo), tempo, 'Prazo'), '.')), h('p.tu-frase.menor', 'O nome é ', h('span.tu-junto', parte(nome, chama, 'Nome'), '.'))), foca = n => frase.querySelector(`[data-foco="${n}"]`)?.focus({ preventScroll: true });
  const escolhe = (titulo, op, v, faz, n) => { const f = folha({ titulo, corpo: h('div.etiquetas', { role: 'radiogroup', 'aria-label': titulo }, op.map(([k, t]) => h('button', { role: 'radio', 'aria-checked': String(k === v), onclick: () => { som('clique'); faz(k); pinta(); f.fecha(); foca(n); } }, t))) }); };
  const oQue = () => escolhe('O que vale?', T.map(([k]) => [k, { treino: 'Treinos', livro: 'Leituras', casa: 'Tarefas de casa', '': 'Qualquer missão' }[k]]), tag, k => { tag = k; alvo = T.find(t => t[0] === k)[1]; }, 'O que vale'), tempo = () => escolhe('Em quanto tempo?', PRAZO, prazo, k => { prazo = k; }, 'Prazo');
  function quanto() {
    const n = h('output.num', { 'aria-live': 'polite' }, alvo), anda = q => () => { som('clique'); alvo = Math.min(1000, Math.max(10, alvo + q)); n.textContent = alvo; pinta(); };
    const f = folha({ titulo: 'Juntos, quantos?', corpo: h('div.tu-numeros', h('button.redondo', { 'aria-label': 'Menos dez', onclick: anda(-10) }, ic('menos')), n, h('button.redondo', { 'aria-label': 'Mais dez', onclick: anda(10) }, ic('mais'))), acoes: botao('Pronto', () => { f.fecha(); foca('Quantos'); }) });
  }
  function chama() {
    const i = h('input', { id: 'tu-nome', maxLength: 40, value: nome, autocomplete: 'off' }), pronto = () => { nome = i.value.trim() || 'Desafio da galera'; pinta(); f.fecha(); foca('Nome'); }, f = folha({ titulo: 'Nome do desafio', corpo: h('div.campo', h('label.sr', { htmlFor: 'tu-nome' }, 'Nome do desafio'), i), acoes: botao('Pronto', pronto), foco: 'input' }); i.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); pronto(); } }); i.select();
  }
  const cria = () => { const d = E.criaDesafio({ nome, alvo, tag: tag || null, de: hoje(), ate: R.somaDias(hoje(), prazo - 1) }); if (!d) return aviso('Confira o nome do desafio.'); muda({ desafios: [...(J.s.desafios || []), d].slice(-12) }); som('feito'); j.fecha('mudo'); abreDesafio(d.id); mandaLink(`Criei o "${d.nome}" no LIFE UP 2027. Entra e me devolve o seu link.`, meuLink(d)); };
  pinta(); const j = cheia({ rotulo: 'Novo desafio', classe: 'tu-tela.novo', corpo: [h('div.miolo', topo('Novo desafio', () => j.fecha()), frase), grupo([...J.s.amigos.slice(0, 3), eu()]), h('div.pe', botao('Criar e chamar', cria))] }); return j;
}
