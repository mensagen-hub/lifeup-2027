
import { J, h, ic, $, grava, vai, montaNav, petAtual, agora, E, R } from './app.js';
import { troca, aviso, le, camada, prende, vibra, calmo } from './base.js';
import { folha, botao, palavra, selo } from './pecas.js';
import { corpo, bicho, coisa, veste3d } from './palco.js';
import { VISUAIS, fotoPronta } from './visuais.js';
import { som } from './som.js';
import { estilo } from './estilo.js';
import { passa, criar } from './comecar.js';
import { metaDe } from './meta.js';
import { escolhe, mesmaIdeia, freqTexto, nomeDaArea, objetoDaArea, areas } from './frase.js';
import { maiuscula, minuscula } from './palavras.js';
import { MODELOS } from '../jogo/modelos.js';
import { MOMENTOS, momentoDe, leveDe } from '../jogo/ciclo.js';
await Promise.all([estilo('pecas'), estilo('comecar')]);

const LIMITE = 3, nome = m => MODELOS.find(k => k.id === m.ref)?.nome || m.nome, hora = m => minuscula(momentoDe(m)?.nome || 'A qualquer hora');

const CEU = { acordar: 'amanhecer', cafe: 'manha', almoco: 'tarde', tarde: 'tarde', casa: 'porsol', jantar: 'noite', dormir: 'madrugada' }, ceu = id => CEU[id] ? h('i.pl-hora', { 'data-hora': CEU[id] }) : h('i.pl-hora.livre');

const POSES = ['curioso', 'joia', 'feliz', 'vitoria'];


const GUARDA = 'plano-metas', lembra = () => { try { return JSON.parse(sessionStorage.getItem(GUARDA) || '[]').filter(x => x?.id && x.nome && x.freq?.tipo && x.cat).slice(0, LIMITE); } catch { return []; } }, guarda = s => { try { s.length ? sessionStorage.setItem(GUARDA, JSON.stringify(s)) : sessionStorage.removeItem(GUARDA); } catch {} };

export function escolheMetas() {
  $('#nav').hidden = true; $('#plano')?.remove(); let sel = lembra(), saiu = false, humor = -1;
  const vagas = h('span.pl-vagas', { role: 'img' }, Array.from({ length: LIMITE }, () => h('i'))), base = h('span.disco'), quem = h('div.pl-quem', { 'aria-hidden': 'true' }, base), lista = h('ul.pl-areas', { 'aria-label': 'Áreas' }), minhas = h('ul.lista.pl-escolhidas', { 'aria-label': 'Suas metas' }), rola = h('div.pl-rola'), pe = h('div.pe');
  
  rola.append(lista, minhas); const alto = h('div.pl-abre', h('button.redondo.pl-volta', { 'aria-label': 'Voltar', onclick: volta }, ic('voltar')), h('div', h('h1.t1', `Do que você quer cuidar em ${R.anoDoJogo(R.diaDe(agora()))}?`), vagas, h('p.nota', 'Até três. Dá para mudar depois.')), quem);
  const el = h('main.pl.nova', { id: 'plano', tabIndex: -1, 'aria-label': 'Primeiras metas' }, alto, rola, pe); $('#jogo').append(el);
  const solta = camada(el, volta); prende(el);
  
  function volta() { if (saiu) return; saiu = true; som('fecha'); solta(); passa(el, async () => { await criar(); $('#jogo').append(el); }).catch(() => { saiu = false; el.inert = false; }); }

  function pessoa() {
    const n = sel.length; if (n === humor) return; const pula = humor >= 0 && n > humor, foto = () => h('img', { alt: '', src: fotoPronta(igual, 'palco'), draggable: false }), igual = VISUAIS.findIndex(x => Object.keys(x.v).every(k => String(x.v[k]) === String(J.s.visual[k]))), parada = igual >= 0 && !veste3d();
    if (humor < 0 && igual >= 0 && !parada) quem.append(foto());   
    humor = n; const velhas = [...quem.children].filter(x => x !== base), e = parada ? foto() : corpo(J.s.visual, {}, { corte: 'corpo', pose: POSES[n] }), im = parada ? e : e.querySelector('img'); quem.append(e);
    const chega = () => { velhas.forEach(x => x.remove()); if (pula && !calmo()) e.classList.add('pl-pula'); }; if (!velhas.length) return; if (!im || im.getAttribute('src')) chega(); else { e.style.opacity = 0; im.addEventListener('load', () => { e.style.opacity = ''; chega(); }, { once: true }); }
  }
  const escolhida = m => h('li', h('div.linha.pl-escolhida', h('span.coisa', coisa(objetoDaArea(m.cat))), h('button.meio.pl-quando', { 'data-foco': 'q' + m.id, 'aria-haspopup': 'dialog', 'aria-label': `${nome(m)}, ${freqTexto(m.freq)}, ${hora(m)}. Mudar a hora`, onclick: () => quando(m) }, h('span.t3', nome(m)), h('span.nota', `${maiuscula(freqTexto(m.freq))}, `, h('u', hora(m)))), h('button.redondo', { 'aria-label': 'Tirar ' + nome(m), onclick: () => tira(m) }, ic('fechar'))));
  function pinta(foco) {
    guarda(sel); pessoa(); [...vagas.children].forEach((v, i) => v.classList.toggle('ja', i < sel.length)); vagas.setAttribute('aria-label', `${sel.length} de ${LIMITE} escolhidas`);
    const y = rola.scrollTop; troca(lista, areas().map(c => { const n = sel.filter(m => m.cat === c.id).length, titulo = nomeDaArea(c); return h('li', h('button.opcao.pl-area' + (n ? '.tem' : ''), { 'data-foco': c.id, 'aria-haspopup': 'dialog', 'aria-label': titulo + (n ? `, ${n} escolhida${n > 1 ? 's' : ''}` : ''), onclick: () => abre(c) }, coisa(objetoDaArea(c.id)), h('span', titulo), n > 0 && selo())); })); troca(minhas, sel.map(escolhida));
    const cheio = sel.length >= LIMITE; troca(pe, !cheio && palavra('Escrever a minha', () => escreve(), { 'data-foco': 'minha', 'aria-haspopup': 'dialog' }), sel.length ? botao('Começar', fim, '', { 'data-foco': 'comeca' }) : botao('Escolha uma para começar', falta, '.falta', { 'data-foco': 'comeca', 'aria-disabled': 'true' })); cabeTudo(); rola.scrollTop = y;
    if (foco) el.querySelector(`[data-foco="${foco}"]`)?.focus({ preventScroll: true });
  }
   
  function cabeTudo() { const falta = () => rola.scrollHeight - rola.clientHeight > 20; el.classList.remove('justa', 'curta'); for (const c of ['justa', 'curta']) if (falta()) el.classList.add(c); }
  function falta() { som('nao'); lista.classList.remove('pl-chama'); void lista.offsetWidth; lista.classList.add('pl-chama'); le('Escolha uma área para começar.'); rola.scrollTo({ top: 0, behavior: calmo() ? 'auto' : 'smooth' }); }
  const cabe = () => { if (sel.length < LIMITE) return true; som('nao'); vibra(30); aviso('Três já dão trabalho. Tire uma para trocar.'); return false; };
  
  function poe(m, sai) { sel = sai ? sel.map(x => x === sai ? m : x) : [...sel, m]; som('feito'); vibra(10); pinta('q' + m.id); el.querySelector(`[data-foco="q${m.id}"]`)?.closest('li').scrollIntoView({ block: 'nearest', behavior: calmo() ? 'auto' : 'smooth' }); if (!sai) return le(`${nome(m)} entrou. ${sel.length} de ${LIMITE}.`); aviso(`${nome(m)} no lugar de ${nome(sai)}.`, { acao: 'Desfazer', faz: () => { if (saiu) return; sel = sel.map(x => x.id === m.id ? sai : x); som('volta'); pinta('q' + sai.id); } }); }
  function tira(m) { const i = sel.indexOf(m); sel = sel.filter(x => x !== m); som('volta'); pinta(m.cat !== 'livre' ? m.cat : 'minha'); aviso(`${nome(m)} saiu.`, { acao: 'Desfazer', faz: () => { if (saiu || !cabe()) return; sel = sel.toSpliced(i, 0, m); som('feito'); pinta('q' + m.id); } }); }

   
  function qualSai(cat, segue) {
    som('clique'); const f = folha({ titulo: 'Trocar qual?', quem: coisa(objetoDaArea(cat)), corpo: [h('p.nota.pl-dica', 'São três por vez. Escolha a que sai.'), h('ul.lista', { 'aria-label': 'Suas metas' }, sel.map(m => h('li', h('button.linha', { onclick: () => { f.fecha(); segue(m); } }, h('span.coisa', coisa(objetoDaArea(m.cat))), h('span.meio', h('span.t3', nome(m)), h('span.nota', maiuscula(freqTexto(m.freq)))), ic('seta')))))] });
  }

   
  function abre(c, sai) {
    const cheio = !sai && sel.length >= LIMITE; if (cheio && !sel.some(m => m.cat === c.id)) return qualSai(c.id, m => abre(c, m));
    som('clique'); const f = folha({ titulo: nomeDaArea(c), quem: coisa(objetoDaArea(c.id)), corpo: h('ul.lista.pl-modelos', MODELOS.filter(m => m.cat === c.id).map(m => { const ja = sel.find(x => x.ref === m.id); return h('li', h('button.linha', { 'aria-pressed': String(!!ja), onclick: () => { f.fecha(); if (ja) tira(ja); else if (cheio) qualSai(c.id, x => poe(metaDe(m), x)); else poe(metaDe(m), sai); } }, h('span.meio', h('span.t3', m.nome), h('span.nota', mesmaIdeia(m) ? maiuscula(freqTexto(m.freq)) : `${m.missao}, ${freqTexto(m.freq)}`)), ja ? selo() : h('span.somar', ic('mais')))); })), acoes: h('div.pl-ponta', palavra('Escrever a minha', () => { f.fecha(); cheio ? qualSai(c.id, x => escreve(c.id, x)) : escreve(c.id, sai); })) });
  }

   
  function quando(m) {
    som('clique'); const ja = momentoDe(m)?.id || 'livre', pet = petAtual(), f = folha({ titulo: 'Quando fica mais fácil?', quem: pet ? bicho(pet.id) : coisa(objetoDaArea(m.cat)), corpo: [h('p.nota.pl-dica', 'Junto de algo que você já faz, a meta lembra sozinha.'), h('ul.lista.pl-momentos', { 'aria-label': 'Hora' }, [...MOMENTOS, { id: 'livre', nome: 'Qualquer hora' }].map(k => h('li', h('button.linha', { 'aria-pressed': String(k.id === ja), onclick: () => { som('clique'); vibra(6); f.fecha(); const x = { ...m, momento: k.id }; sel = sel.map(y => y === m ? x : y); pinta('q' + m.id); } }, ceu(k.id), h('span.meio.t3', k.nome), k.id === ja && selo()))))] });
  }

   
  function escreve(cat = 'livre', sai) {
    if (!sai && !cabe()) return; som('clique'); let x = { ...metaDe({ nome: '', cat, freq: { tipo: 'semana', vezes: 3 }, dif: 2 }), ref: null }; const pet = petAtual();
    const i = h('input', { id: 'meta-minha', maxLength: 60, placeholder: 'fazer o quê?', 'aria-label': 'Vou fazer o quê?', autocomplete: 'off', autocapitalize: 'none', enterKeyHint: 'done', oninput: () => { cabeNome(); if (i.value.trim()) acusa(false); }, onkeydown: e => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); manda(); } } }), buraco = h('label.pl-nome', i), cabeNome = () => { buraco.dataset.v = i.value || i.placeholder; };
    const erro = h('p.pl-erro', { id: 'meta-erro', role: 'alert' }), resto = h('span'), leve = h('p.ev-frase.menor'), acusa = sim => { troca(erro, sim && [ic('info'), 'Falta dizer o que é.']); buraco.classList.toggle('pl-falta', sim); i.setAttribute('aria-invalid', String(sim)); sim ? i.setAttribute('aria-describedby', 'meta-erro') : i.removeAttribute('aria-describedby'); };
    const peca = (id, t, que, fim) => h('button', { 'data-foco': 'fr-' + id, 'aria-haspopup': 'dialog', 'aria-label': `${t}. Mudar ${que}`, onclick: () => escolhe(id, x, o => { x = { ...x, ...o }; pintaResto(); f.corpo.querySelector(`[data-foco=fr-${id}]`)?.focus({ preventScroll: true }); }) }, t, h('i', fim));
    const pintaResto = () => { troca(resto, ' ', peca('freq', freqTexto(x.freq), 'quantas vezes', ','), ' ', peca('momento', hora(x), 'a hora', '.')); troca(leve, x.freq.tipo !== 'unica' && ['No dia difícil, só ', peca('leve', minuscula(leveDe(x)), 'a versão leve', '.')]); };
    const manda = () => { const n = E.texto(i.value, 60); if (!n) { som('nao'); vibra(30); acusa(true); i.focus(); return; } f.fecha(); poe({ ...x, nome: maiuscula(n) }, sai); };
    cabeNome(); pintaResto(); const f = folha({ titulo: 'Do seu jeito', quem: cat === 'livre' && pet ? bicho(pet.id) : coisa(objetoDaArea(cat)), corpo: [h('p.ev-frase.pl-frase', 'Vou ', buraco, resto), leve, erro], acoes: botao('Adicionar', manda), foco: 'input' });
  }

  async function fim() {
    if (saiu || !sel.length) return; saiu = true; guarda([]); try { localStorage.removeItem('lifeup2027:rascunho'); } catch {}   
     som('nivel'); vibra(20); grava({ ...J.s, metas: [...J.s.metas, ...sel.map(m => ({ ...m, criada: R.diaDe(agora()) }))] }, true); solta(); montaNav(); passa(el, () => vai('inicio', { chegou: true }));
  }
  pinta(); new ResizeObserver(cabeTudo).observe(el); document.fonts?.ready.then(cabeTudo); el.focus({ preventScroll: true }); setTimeout(() => { if (!saiu) POSES.slice(1).forEach(pose => corpo(J.s.visual, {}, { corte: 'corpo', pose })); }, 1500);
}
