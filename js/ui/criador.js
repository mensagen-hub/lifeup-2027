// Criação do personagem: seis prontos, um dado e, para quem quer, todas as peças. A mesma tela edita depois.
import { J, h, $, vai, muda, grava, E, montaNav } from './app.js';
import { ic, troca, aviso, pergunta, camada, prende, vibra, calmo, espera, le } from './base.js';
import { som, liga } from './som.js';
import { estilo } from './estilo.js';
import { Gente, foto } from './gente.js';
import { passa } from './comecar.js';
import { VISUAIS, nomeSolto } from './visuais.js';
import { PADRAO, sorteia, PELES, CABELOS_COR, OLHOS_COR, ROSTOS, OLHOS, SOBRANCELHAS, BOCAS, BARBAS, CABELOS, CORPOS, CAMISETAS, CALCAS, TENIS, ACESSORIOS, EXPRESSOES } from '../boneco/index.js';
await estilo('comecar');

/* ---------- as peças. corte = pedaço do 96x156 que aparece na miniatura; esc = tamanho do ponto ---------- */
const CARA = [22, 32, 52, 52], nomeDe = (l, i) => typeof l[i] === 'string' ? l[i] : l[i]?.[0] ?? l[i]?.n ?? `Opção ${i + 1}`;
const DET = [[29, 44, 38, 38], [29, 44, 38, 38], [26, 44, 44, 38], [30, 46, 36, 36], [29, 66, 38, 38], [14, 82, 38, 38], [14, 82, 38, 38], [28, 36, 38, 38], [26, 22, 44, 44], [24, 66, 48, 48], [28, 106, 40, 40], [14, 66, 44, 44], [29, 40, 38, 38], [27, 34, 42, 42]];
export const PARTES = [
  { id: 'cabelo', aba: 'Cabelo', campo: 'cabelo', lista: CABELOS, cores: CABELOS_COR, campoCor: 'corCabelo', corte: [12, 18, 72, 58], esc: 1.5, perto: 1 },
  { id: 'pele', aba: 'Rosto', campo: 'rosto', lista: ROSTOS, cores: PELES.map((c, i) => ['Tom de pele ' + (i + 1), c]), campoCor: 'pele', corte: CARA, perto: 1 },
  { id: 'olhos', aba: 'Olhos', campo: 'olho', lista: OLHOS, cores: OLHOS_COR, campoCor: 'corOlho', corte: [34, 51, 30, 18], esc: 3, perto: 1 },
  { id: 'sobr', aba: 'Sobrancelha', campo: 'sobr', lista: SOBRANCELHAS, corte: [34, 46, 30, 16], esc: 3, perto: 1 },
  { id: 'boca', aba: 'Boca', campo: 'boca', lista: BOCAS, corte: [34, 63, 30, 16], esc: 3, perto: 1 },
  { id: 'barba', aba: 'Barba', campo: 'barba', lista: BARBAS, corte: CARA, perto: 1 },
  { id: 'expr', aba: 'Expressão', campo: 'expr', lista: EXPRESSOES, corte: CARA, perto: 1 },
  { id: 'corpo', aba: 'Corpo', campo: 'corpo', lista: CORPOS, corte: [12, 26, 72, 130], esc: 1 },
  { id: 'camiseta', aba: 'Blusa', campo: 'camiseta', lista: CAMISETAS, corte: [22, 80, 52, 38] },
  { id: 'calca', aba: 'Calça', campo: 'calca', lista: CALCAS, corte: [24, 98, 48, 52] },
  { id: 'tenis', aba: 'Calçado', campo: 'tenis', lista: TENIS, corte: [24, 122, 48, 34] },
  { id: 'acess', aba: 'Detalhes', campo: 'acess', lista: ACESSORIOS, soma: true }];

/** criar({ editando, comeca }) · editando: volta para Personagem e só troca o visual e o nome */
export function criar({ editando, comeca = 0 } = {}) {
  liga(); let v = { ...PADRAO, ...(editando ? J.s.visual : VISUAIS[comeca].v) }, qual = editando ? -1 : comeca, modo = editando ? 'ajustar' : 'prontos', aba = PARTES[0], pilha = [], rolando = false, fechou = false, palpite = nomeSolto(); $('#nav').hidden = true; $('#cria')?.remove();
  const palco = h('div.palco-cria'), pe = h('section.pe-cria'), desf = h('button.redondo', { 'aria-label': 'Desfazer', onclick: () => { if (!pilha.length) return; const a = pilha.pop(); v = a.v; qual = a.qual; som('volta'); mostra(); } }, ic('desfazer'));
  const nome = h('input', { id: 'nome-eu', maxLength: 24, autocomplete: 'nickname', enterKeyHint: 'done', spellcheck: false, value: J.s?.nome || '', placeholder: palpite, 'aria-label': 'Nome ou apelido, opcional', onkeydown: e => { if (e.key === 'Enter') { e.preventDefault(); nome.blur(); } } });
  const apelido = h('label.apelido', nome, ic('editar'));
  const el = h('main.cheia', { id: 'cria', tabIndex: -1, 'aria-label': editando ? 'Mudar o visual' : 'Criar personagem' }, h('header', h('button.redondo', { 'aria-label': 'Voltar', onclick: () => recua() }, ic('voltar')), editando ? h('h1.sr', 'Seu visual') : h('h1.t-2', 'Quem é você?'), desf), palco, pe); $('#jogo').append(el); const solta = camada(el, () => recua()); prende(el); if (editando) el.querySelector('header h1').after(apelido);
  const p = new Gente(palco, { visual: v, equip: {}, topo: 8, pe: 20, maior: 3.5, gira: true, toque: () => { liga(); som('oi'); vibra(8); p.faz(['danca', 'pulo', 'paz', 'heroi'][Math.random() * 4 | 0]); } });

  function poe(n, i = -1) { pilha.push({ v, qual }); if (pilha.length > 60) pilha.shift(); v = { ...v, ...n }; qual = i; mostra(); }
  function mostra(so) { p.veste(v, {}); desf.style.visibility = pilha.length ? '' : 'hidden'; if (!so) painel(); }
  function escolhe(i) { if (qual === i || rolando) return; som('clique'); vibra(8); poe(VISUAIS[i].v, i); p.faz(VISUAIS[i].pose, 1.8); }
  // o dado: a pessoa roda uma vez, trocando de cara, e para em alguém
  async function dado() {
    if (rolando) return; rolando = true; som('dado'); vibra([10, 40, 10]); const fim = sorteia(); pilha.push({ v, qual });
    if (!calmo()) { bDado.firstChild.animate([{ transform: 'none' }, { transform: 'rotate(360deg)' }], { duration: 500, easing: 'cubic-bezier(.2,.8,.3,1)' }); p.pose = null; p.vel = .5; for (let i = 0; i < 4 && !fechou; i++) { p.veste(sorteia(), {}); som('gira'); await espera(110 + i * 20); } }
    if (fechou) return; v = { ...fim }; qual = -1; palpite = nomeSolto(palpite); nome.placeholder = palpite; p.vel = 0; p.giro = 0; rolando = false; mostra(); som('feito'); vibra(16); p.faz(['paz', 'heroi', 'vitoria', 'joia'][Math.random() * 4 | 0], 1.6); le('Visual novo sorteado');
  }

  const grade = h('div.seis', { role: 'group', 'aria-label': 'Visuais prontos' }, VISUAIS.map((x, i) => h('button.cara', { 'data-i': i, 'aria-label': x.nome, onclick: () => escolhe(i) }, foto(x.v, {}, [22, 30, 52, 52], { esc: 1 }))));
  // passar o dedo por cima das caras vai trocando, como quem corre a mão num teclado
  { let baixo = false; const vaiNo = e => { const b = document.elementFromPoint(e.clientX, e.clientY)?.closest?.('.cara'); if (b && grade.contains(b)) escolhe(+b.dataset.i); }; grade.addEventListener('pointerdown', () => { baixo = true; }); grade.addEventListener('pointermove', e => { if (baixo && e.buttons) vaiNo(e); }); for (const n of ['pointerup', 'pointercancel', 'pointerleave']) grade.addEventListener(n, () => { baixo = false; }); }
  grade.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; e.preventDefault(); const i = ([...grade.children].indexOf(document.activeElement) + d + 6) % 6; grade.children[i].focus(); escolhe(i); });
  const bDado = h('button.redondo.dado', { 'aria-label': 'Sortear um visual', onclick: dado }, ic('dado')), bTroca = h('button.botao', { onclick: () => { modo = 'ajustar'; som('clique'); arruma(); } }, 'Ajustar'), bSou = h('button.botao.principal', { onclick: pronto }, editando ? 'Salvar' : 'Sou eu');
  const abas = h('div.guias', { role: 'tablist', 'aria-label': 'Partes do personagem' }, PARTES.map(q => h('button', { role: 'tab', id: 'aba-' + q.id, 'data-id': q.id, onclick: () => { som('clique'); aba = q; enquadra(); painel(); mesa.scrollTop = 0; } }, q.aba))), mesa = h('div.pecas', { role: 'tabpanel' });
  abas.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; e.preventDefault(); const l = [...abas.children], i = (l.indexOf(document.activeElement) + d + l.length) % l.length; l[i].click(); l[i].focus(); });
  function enquadra() { const n = modo === 'ajustar' && aba.perto ? 1 : 0; if (p.perto !== n) { p.perto = n; p.mede(); } }
  function arruma() { el.classList.toggle('ajusta', modo === 'ajustar'); troca(pe, modo === 'prontos' ? [apelido, grade] : [abas, mesa], h('div.acoes-cria', bDado, modo === 'prontos' && bTroca, bSou)); enquadra(); painel(); }
  let desenhou = '';
  function painel() {
    if (modo === 'prontos') { for (const b of grade.children) b.setAttribute('aria-pressed', +b.dataset.i === qual); return; }
    for (const b of abas.children) { const on = b.dataset.id === aba.id; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; if (on) { abas.scrollTo({ left: b.offsetLeft - abas.clientWidth / 2 + b.offsetWidth / 2, behavior: calmo() ? 'auto' : 'smooth' }); mesa.setAttribute('aria-labelledby', b.id); } }
    // trocar só o que está marcado não redesenha as miniaturas
    const { [aba.campo]: _, ...resto } = v, k = aba.id + JSON.stringify(aba.soma ? v : resto); if (k !== desenhou) {
      desenhou = k; const dentro = document.activeElement?.closest?.('.pecas') && document.activeElement.dataset.foco, y = mesa.scrollTop, x = mesa.querySelector('.cores')?.scrollLeft;
      troca(mesa, aba.cores && h('div.cores', { role: 'group', 'aria-label': aba.id === 'pele' ? 'Tom de pele' : 'Cor' }, aba.cores.map(([n, c], i) => h('button.cor', { 'aria-label': n, 'data-foco': 'c' + i, 'data-cor': i, style: '--k:' + c, onclick: () => { som('clique'); poe({ [aba.campoCor]: i }); } }))),
        h('div.minis.m-' + aba.id, aba.lista.map((n, i) => h('button.mini', { 'aria-label': nomeDe(aba.lista, i), 'data-foco': 'i' + i, 'data-i': i, onclick: () => pega(i) }, foto(aba.soma ? { ...v, acess: [i], ...([4, 5, 6, 9, 11].includes(i) && { camiseta: 1 }), ...(i === 10 && { calca: 4 }) } : { ...v, [aba.campo]: i }, {}, aba.soma ? DET[i] : aba.corte, { esc: aba.esc })))));
      mesa.scrollTop = y; const cs = mesa.querySelector('.cores'); if (cs) cs.scrollLeft = x ?? cs.children[v[aba.campoCor] | 0]?.offsetLeft - cs.clientWidth / 2; if (dentro) mesa.querySelector(`[data-foco="${dentro}"]`)?.focus({ preventScroll: true });
    }
    for (const b of mesa.querySelectorAll('.mini')) b.setAttribute('aria-pressed', aba.soma ? v.acess.includes(+b.dataset.i) : (v[aba.campo] | 0) === +b.dataset.i); for (const b of mesa.querySelectorAll('.cor')) b.setAttribute('aria-pressed', (v[aba.campoCor] | 0) === +b.dataset.cor);
  }
  function pega(i) { som('clique'); vibra(6); if (aba.soma) return poe({ acess: v.acess.includes(i) ? v.acess.filter(k => k !== i) : [...v.acess, i] }); poe({ [aba.campo]: i }); }

  function limpa() { fechou = true; solta(); setTimeout(() => p.fim(), 260); }
  // voltar: das peças para os prontos, dos prontos para a abertura; editando, volta para Personagem
  async function recua() { if (fechou) return; if (!editando && modo === 'ajustar') { modo = 'prontos'; som('fecha'); return arruma(); } if (editando && pilha.length && !await pergunta('Sair sem salvar?', 'O visual volta a ser o de antes.', 'Sair', 'Ficar', '')) return; limpa(); if (editando) { montaNav(); passa(el, () => vai('armario', { seco: true })); } else { const { abertura } = await import('./comecar.js'); passa(el, () => { abertura(); $('#jogo').append(el); }); } }
  async function pronto() {
    if (rolando || fechou) return; const n = E.texto(nome.value, 24) || J.s?.nome || palpite; bSou.disabled = true; som('nivel'); vibra(20); p.faz('joia', 1); limpa();
    if (editando) { muda({ visual: v, nome: n }, true); await espera(calmo() ? 0 : 350); montaNav(); await passa(el, () => vai('armario', { seco: true })); return aviso('Visual novo salvo.'); }
    grava({ ...(J.s || E.novo()), nome: n, visual: v }, true); const m = await import('./plano.js'); await espera(calmo() ? 0 : 450); passa(el, () => { m.escolheMetas(); $('#jogo').append(el); });
  }
  arruma(); mostra(true); el.focus({ preventScroll: true }); if (!editando) import('./plano.js'); return { fecha: recua };
}
