
import { J, h, $, vai, muda, grava, E, montaNav, tarde } from './app.js';
import { ic, troca, aviso, calaAviso, camada, prende, vibra, calmo, espera, le } from './base.js';
import { botao, palavra, folha, selo } from './pecas.js';
import { cena, corpo, veste3d } from './palco.js';
import { som, liga } from './som.js';
import { estilo } from './estilo.js';
import { passa } from './comecar.js';
import { PADRAO, visualSeguro } from '../jogo/visual.js';
import { VISUAIS, nomeSolto, fotoPronta, fotoParecida } from './visuais.js';
import { PARTES, PELES, NOMES, COMBINA, veste, sorteia, ordem, fileira } from './opcoes.js';
await Promise.all([estilo('comecar'), estilo('pecas')]);

 
const ABAS = [['rosto', 'Rosto', ['pele', 'olhos', 'sobr', 'boca', 'barba', 'expr'], 'mesaRosto'], ['cabelo', 'Cabelo', ['cabelo'], 'mesaRosto'], ['corpo', 'Corpo', ['corpo'], 'mesaCorpo'], ['roupa', 'Roupa', ['camiseta', 'calca', 'tenis', 'acess'], 'mesaCorpo']], abaDe = q => ABAS.find(a => a[2].includes(q));

 
const RASCUNHO = 'lifeup2027:rascunho', SEMANA = 6048e5;
const rascunho = { le(editando) { try { const r = JSON.parse(localStorage.getItem(RASCUNHO)); return r && !!r.editando === !!editando && Date.now() - r.em < SEMANA ? r : null; } catch { return null; } }, poe(r) { try { localStorage.setItem(RASCUNHO, JSON.stringify({ ...r, em: Date.now() })); } catch {} }, tira() { try { localStorage.removeItem(RASCUNHO); } catch {} } };

 
const LETRAS = 24, NO_FIM = `Cabem até ${LETRAS} letras.`;

 
function poeFoto(alvo, f, chave) { if (alvo.dataset.k === chave) return; alvo.dataset.k = chave; const velhas = [...alvo.children], e = f(), im = e.querySelector('img'); alvo.append(e); const tira = () => velhas.forEach(x => x.remove()); if (velhas.length) !im || im.getAttribute('src') ? tira() : im.addEventListener('load', tira, { once: true }); }
 
const FIXO = { numero: 1, semente: 1 }, daFileira = (g, i) => { const l = ordem(g), n = l.indexOf(i), e = h('span.efigie.cr-solta'); e.style.cssText = `background-image:url("${fileira(g)}");background-size:${l.length * 100}% 100%;background-position:${n / (l.length - 1) * 100}% 0`; return e; }, emGesso = (g, i) => { const e = daFileira(g, i); e.classList.add('cr-espera'); return e; };   
 
const setas = (alvo, faz) => alvo.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d || !e.target.closest('[role=radio],[role=tab]')) return; e.preventDefault(); const l = [...alvo.querySelectorAll('[role=radio],[role=tab]')], n = l[(l.indexOf(e.target.closest('[role=radio],[role=tab]')) + d + l.length) % l.length]; n.focus(); (faz || (x => x.click()))(n); });

 
export function criar({ editando, comeca = 0 } = {}) {
  liga(); const antes = editando ? visualSeguro({ ...PADRAO, ...J.s.visual }) : null, r = rascunho.le(editando), feita = !editando && !r && J.s?.nome && visualSeguro({ ...PADRAO, ...J.s.visual }); let v = r ? visualSeguro(r.v) : feita || (editando ? antes : VISUAIS[comeca].v), qual = r ? r.qual ?? -1 : editando ? -1 : feita ? VISUAIS.findIndex(x => Object.keys(x.v).every(k => String(x.v[k]) === String(feita[k]))) : comeca, modo = editando || r?.modo === 'ajustar' ? 'ajustar' : 'prontos', parte = PARTES[r?.parte] ? r.parte : 'pele', palpite = r?.palpite || nomeSolto(), pilha = r && editando ? [{ v: antes, qual: -1 }] : [], rolando = false, fechou = false;
  $('#nav').hidden = true; $('#cria')?.remove();

   
  
  const nome = h('input', { id: 'nome-eu', maxLength: LETRAS, autocomplete: 'nickname', enterKeyHint: 'done', spellcheck: false, value: r?.nome ?? J.s?.nome ?? '', placeholder: 'Seu nome', 'aria-label': 'Seu nome ou apelido', oninput: () => { mede(); salva(); cheio(); }, onblur: () => { limite.textContent = ''; }, onfocus: () => { nome.select(); cheio(); }, onkeydown: e => { if (e.key === 'Enter') { e.preventDefault(); nome.blur(); } } }), limite = h('span.mini', { role: 'status' }), cheio = () => { limite.textContent = nome.value.length >= LETRAS ? NO_FIM : ''; }, cabe = h('span.cr-nome', nome), placa = h('label.cr-placa', h('span', { style: 'display:grid;min-width:0' }, cabe, limite), ic('editar')), mede = () => { cabe.dataset.v = nome.value || nome.placeholder; }; mede();
  const desf = h('button.redondo', { 'aria-label': 'Desfazer', onclick: desfaz }, ic('desfazer')), palco = h('div.cr-palco'), titulo = h('h1.t2', editando ? 'Seu visual' : 'Quem é você?');
  const grade = h('div.cr-fila', { role: 'radiogroup', 'aria-label': 'Prontos para jogar' }, VISUAIS.map((x, i) => h('button.opcao.cara', { role: 'radio', 'data-i': i, 'data-foco': 'pronto' + i, 'aria-label': x.nome, onclick: () => escolhe(i) }, h('span.cr-busto', { style: `--ox:${x.olho[0]};--oy:${x.olho[1]};--oz:${x.olho[2] || 1}` }, h('img', { src: fotoPronta(i), alt: '', width: 288, height: 288, draggable: 'false', decoding: 'async' })))));
  const sorte = h('button.redondo.cheio.cr-dado', { 'aria-label': 'Sortear um visual', onclick: dado, onpointerdown: e => e.stopPropagation() }, ic('dado')), fim1 = botao('Sou eu', pronto), fim2 = botao(editando ? 'Salvar' : 'Sou eu', pronto);
  const prontos = h('section.cr-prontos', { 'aria-label': 'Prontos para jogar' }, !editando && placa, grade, h('div.pe', botao('Ajustar', () => { som('clique'); abreMesa(); }, '.segundo'), fim1));
  const regua = h('div.regua', { role: 'tablist', 'aria-label': 'O que mudar' }, ABAS.map(([id, n, p]) => h('button', { role: 'tab', id: 'g-' + id, 'data-foco': 'g' + id, 'aria-controls': 'cr-rola', onclick: () => abreParte(p.includes(parte) ? parte : p[0]) }, n))), fila = h('div.cr-partes', { role: 'tablist', 'aria-label': 'Partes' }), ha = () => fila.classList.toggle('mais', fila.scrollLeft + fila.clientWidth < fila.scrollWidth - 6),   rola = h('div.cr-rola', { id: 'cr-rola', role: 'tabpanel', tabIndex: -1 });
  const recado = h('p.cr-recado', { role: 'status', hidden: true }, 'Neste aparelho o desenho é só parecido. O que você escolher fica guardado.');
  const mesa = h('section.cr-mesa', regua, fila, recado, rola, h('div.pe', fim2));
  const el = h('main.cr.nova' + (editando ? '.editando' : ''), { id: 'cria', tabIndex: -1, 'aria-label': editando ? 'Mudar o visual' : 'Criar personagem' }, h('div.topo.cr-topo', h('button.redondo', { 'aria-label': 'Voltar', onclick: () => recua() }, ic('voltar')), titulo, editando && placa, desf), palco, prontos, mesa); $('#jogo').append(el); const solta = camada(el, () => recua()); prende(el);
  setas(grade); setas(regua); setas(fila); fila.addEventListener('scroll', ha, { passive: true });

  let arrastou = false, semVivo = false; const capa = () => qual >= 0 ? fotoPronta(qual, 'palco') : semVivo && fotoParecida(v) || undefined, p = cena(palco, { quarto: false, cabe: true, camera: modo === 'prontos' ? 'corpo' : abaDe(parte)[3], visual: v, equip: {}, hora: 'manha', capa: capa(), toque: () => { if (arrastou) return; liga(); som('oi'); vibra(8); p.faz(['danca', 'festa', 'aceno', 'cocegas'][Math.random() * 4 | 0]); } }); p.el.prepend(h('span.disco', { 'aria-hidden': 'true' })); palco.append(sorte); p.el.querySelector('.eu').setAttribute('aria-label', 'Seu personagem. As setas viram para os lados');
  
  const parecido = () => { if (semVivo && qual < 0 && !fechou) recado.hidden = false; }; p.aoVivo.then(deu => { if (deu || fechou || veste3d()) return;   semVivo = true; if (qual < 0) p.troca({ capa: capa() }); marca(); parecido(); });
  
  { let x0 = null; palco.addEventListener('pointerdown', e => { if (rolando) return; x0 = e.clientX; arrastou = false; }); palco.addEventListener('pointermove', e => { if (x0 === null) return; const d = e.clientX - x0; if (!arrastou && Math.abs(d) < 8) return; if (!arrastou) { arrastou = true; try { palco.setPointerCapture(e.pointerId); } catch {} } p.gira(d * .013); }); const larga = () => { if (x0 === null) return; x0 = null; if (arrastou) { p.gira(0, true); setTimeout(() => { arrastou = false; }, 60); } }; for (const n of ['pointerup', 'pointercancel']) palco.addEventListener(n, larga);
    let ang = 0; palco.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; e.preventDefault(); p.gira(ang += d * .5); }); palco.addEventListener('focusout', () => { if (ang) { ang = 0; p.gira(0, true); } }); }

   
  function salva() { if (!fechou) rascunho.poe({ editando: !!editando, v, qual, modo, parte, palpite, nome: nome.value }); }
  function mostra() { if (modo === 'prontos') montada = '';   desf.style.visibility = pilha.length ? '' : 'hidden'; marca(); salva(); parecido(); return p.troca({ visual: v, capa: capa() }); }
  function poe(n, i = -1) { pilha.push({ v, qual }); if (pilha.length > 60) pilha.shift(); v = { ...v, ...n }; qual = i; return mostra(); }
  function desfaz() { if (!pilha.length || rolando) return; ({ v, qual } = pilha.pop()); som('volta'); vibra(6); mostra(); le('Desfeito'); if (!pilha.length) (modo === 'prontos' ? grade.querySelector('[tabindex="0"]') : rola)?.focus({ preventScroll: true }); }
  function escolhe(i) { if (qual === i || rolando) return; som('clique'); vibra(8); poe(VISUAIS[i].v, i); p.faz(['aceno', 'festa', 'danca'][i % 3]); }
  
  { let baixo = false; grade.addEventListener('pointerdown', () => { baixo = true; }); grade.addEventListener('pointermove', e => { const b = baixo && e.buttons && document.elementFromPoint(e.clientX, e.clientY)?.closest?.('.cara'); if (b && grade.contains(b)) escolhe(+b.dataset.i); }); for (const n of ['pointerup', 'pointercancel', 'pointerleave']) grade.addEventListener(n, () => { baixo = false; }); }

  
  async function dado(e) {
    if (rolando) return; rolando = true; som('dado'); vibra([10, 40, 10]); const novo = sorteia(), sugere = !nome.value; e?.currentTarget?.firstChild?.animate?.(calmo() ? [] : [{ transform: 'none' }, { transform: 'rotate(360deg) scale(1.12)' }, { transform: 'rotate(360deg)' }], { duration: 560, easing: 'cubic-bezier(.2,.8,.3,1)' });
    const troca1 = () => { if (sugere) { palpite = nomeSolto(palpite); } return poe(novo); };
    if (calmo()) await troca1(); else await new Promise(ok => { let a = 0, u = 0, pronta = false, foi = false; const t0 = performance.now(), q = t => { if (fechou) return ok(); const dt = Math.min(.05, (t - (u || t)) / 1000); u = t; a += dt * 13; if (!foi && a >= Math.PI * .85) { foi = true; som('gira'); Promise.race([troca1(), espera(2500)]).then(() => { pronta = true; }); } if (pronta && a % (Math.PI * 2) > Math.PI * 1.45 || t - t0 > 6000) { p.gira(a); p.gira(a, true); return ok(); } p.gira(a); requestAnimationFrame(q); }; requestAnimationFrame(q); });
    rolando = false; if (fechou) return; som('feito'); vibra(16); p.faz(['festa', 'aceno', 'danca'][Math.random() * 3 | 0]); le('Visual novo sorteado');
  }

   
  function abreMesa() { calaAviso(); modo = 'ajustar'; arruma(); $('#g-' + abaDe(parte)[0])?.focus({ preventScroll: true }); }
  function arruma() { const m = modo === 'ajustar'; el.classList.toggle('ajusta', m); prontos.hidden = m; mesa.hidden = !m; titulo.classList.toggle('sr', m); if (!editando) m ? desf.before(placa) : prontos.prepend(placa); if (m) abreParte(parte, true); else { vista('corpo'); marca(); } salva(); }
  
  function vista(camera) { el.dataset.vista = /Rosto/.test(camera) ? 'rosto' : 'corpo'; p.mira(camera); }
  let montada = '';
  function abreParte(q, quieto) {
    parte = q; const [aba, , partes, camera] = abaDe(q); if (!quieto) som('clique'); vista(camera); for (const b of regua.children) { const on = b.id === 'g-' + aba; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; }
    if (fila.dataset.de !== aba) { fila.dataset.de = aba; fila.hidden = partes.length < 2; troca(fila, partes.length > 1 && partes.map(x => h('button.chip', { role: 'tab', id: 'aba-' + x, 'data-foco': 'aba' + x, 'aria-controls': 'cr-rola', onclick: () => abreParte(x) }, PARTES[x].nome))); }
    for (const b of fila.children) { const on = b.id === 'aba-' + q; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; if (on) fila.scrollTo({ left: b.offsetLeft - fila.clientWidth / 2 + b.offsetWidth / 2, behavior: calmo() || quieto ? 'auto' : 'smooth' }); } ha();
    rola.setAttribute('aria-labelledby', partes.length > 1 ? 'aba-' + q : 'g-' + aba); if (montada !== q) { montada = q; troca(rola, PARTES[q].grupos.map(monta)); rola.scrollTop = 0; marca(); const s = rola.querySelector('.cr-correr [aria-checked=true]'); if (s) s.parentNode.scrollLeft = s.offsetLeft - s.parentNode.clientWidth / 2 + s.offsetWidth / 2; } else marca();   salva();
  }
  function monta(g) {
    
    const vale = h('span', g.nota || ''), id = 'cr-t-' + (g.campo || g.titulo), roupa = abaDe(parte)[0] === 'roupa', sozinho = !roupa && PARTES[parte].grupos.length < 2, cab = sozinho ? h('div.cr-cab', h('h2.sr', { id }, g.titulo)) : h('div.cr-cab', h('h2.t3', { id }, g.titulo), roupa && !g.nota ? palavra('Combinações', combina, { 'aria-label': 'Combinações prontas', 'data-foco': 'combina' }) : vale), soma = g.jeito === 'soma', quais = g.quais || (g.cores || NOMES[g.campo]).map((_, i) => i);
    const um = i => { const at = { 'data-i': i, 'data-foco': (g.campo || 'acess') + i, ...(soma ? { 'aria-pressed': 'false' } : { role: 'radio', 'aria-checked': 'false' }), onclick: () => pega(g, i) };
      if (g.jeito === 'cor') return h('button.cor', { ...at, 'aria-label': g.cores[i][0], style: '--c:' + g.cores[i][1] }); if (g.jeito === 'iris') return h('button.cr-iris', { ...at, 'aria-label': g.cores[i][0], style: '--c:' + g.cores[i][1] }, h('i'));
      const rotulo = NOMES[g.campo || 'acess'][i];   
      return h((g.jeito === 'traco' ? 'button.opcao.cr-traco' : 'button.opcao.cr-op') + (g.quadrado ? '.quadrado' : '') + (g.nua ? '.nua' : ''), { ...at, ...(g.nua && { 'aria-label': rotulo }) }, h('span.cr-foto', { 'aria-hidden': 'true' }), !g.nua && h('span', rotulo), selo()); };
    const caixa = h('div.' + { cor: 'cores', iris: 'cr-iriss', traco: 'cr-grade', opcao: 'cr-grade', soma: 'cr-grade', fileira: 'cr-fileira.cr-correr' }[g.jeito] + '.cr-caixa.j-' + (g.campo || 'acess'), { role: soma ? 'group' : 'radiogroup', 'aria-labelledby': id, style: (g.em ? '--em:' + g.em : '') + (g.alto ? ';--alto:' + g.alto : '') }, quais.map(um)); if (!soma) setas(caixa); caixa.grupo = g; caixa.vale = vale; return [cab, caixa];
  }
   
  function marca() {
    const roda = (l, on, papel) => { let tem = false; for (const b of l) { const s = on(+b.dataset.i); b.setAttribute(papel, s); if (papel === 'aria-checked') { b.tabIndex = s ? 0 : -1; tem ||= s; } } if (papel === 'aria-checked' && !tem && l[0]) l[0].tabIndex = 0; };
    if (modo === 'prontos') return roda(grade.children, i => i === qual, 'aria-checked');
    for (const c of rola.children) { const g = c.grupo; if (!g) continue; const soma = g.jeito === 'soma'; roda(c.children, i => soma ? v.acess.includes(i) : v[g.campo] === i, soma ? 'aria-pressed' : 'aria-checked'); if (g.cores && !g.calada) c.vale.textContent = g.cores[v[g.campo]][0]; c.style.setProperty('--pele', PELES[v.pele]);
      if (g.foto) for (const b of c.children) { const i = +b.dataset.i, f = g.foto(v, i), a = b.querySelector('.cr-foto'), solta = f.peca || semVivo; a.classList.toggle('recorta', !!f.r); if (f.r && !solta) { a.style.cssText = `--z:${f.r[0]};--x:${f.r[1]};--y:${f.r[2]}`; } if (!a.firstChild && !solta) a.append(emGesso(g, i)); poeFoto(a, () => solta ? daFileira(g, i) : corpo(f.v, {}, { corte: f.corte, quem: FIXO }), solta ? 'solta' : JSON.stringify([f.v, f.corte])); } }
  }
  function pega(g, i) { if (rolando) return; const soma = g.jeito === 'soma'; if (!soma && v[g.campo] === i) return; som('clique'); vibra(6); if (!soma) return poe({ [g.campo]: i }); const par = i < 2 ? [1 - i] : []; poe({ acess: v.acess.includes(i) ? v.acess.filter(k => k !== i) : [...v.acess.filter(k => !par.includes(k)), i] }); }
  function combina() { som('clique'); p.pausa(true); const f = folha({ titulo: 'Combinações prontas', aoFechar: () => p.pausa(false), corpo: h('div.cr-grade.cr-looks', { style: '--em:3' }, COMBINA.map(([n, c]) => { const x = veste(v, c), a = h('span.cr-foto', { 'aria-hidden': 'true' }); a.append(semVivo ? h('span.cr-monte', ['camiseta', 'calca', 'tenis'].map(k => daFileira(PARTES[k].grupos[0], c[k]))) : corpo(x, {}, { quem: FIXO }));   return h('button.opcao', { onclick: () => { f.fecha(); som('feito'); vibra(10); if (abaDe(parte)[0] !== 'roupa') abreParte('camiseta', true); poe(x); p.faz('festa'); } }, a, h('span', n)); })) }); }

   
  function limpa() { fechou = true; calaAviso(); solta(); setTimeout(() => p.fim(), 260); }
  const confirma = () => new Promise(ok => { let quer = ''; const f = folha({ titulo: 'Salvar o visual novo?', acoes: [botao('Salvar', () => { quer = 'salva'; f.fecha(); }), palavra('Sair sem salvar', () => { quer = 'sai'; f.fecha(); })], aoFechar: () => ok(quer) }); });
  
  async function recua() {
    if (fechou) return; if (!editando && modo === 'ajustar') { calaAviso(); modo = 'prontos'; som('fecha'); arruma(); return prontos.querySelector('.segundo').focus({ preventScroll: true }); } if (editando && pilha.length) { const quer = await confirma(); if (quer === 'salva') return pronto(); if (!quer) return; }
    limpa(); if (editando) { rascunho.tira(); montaNav(); return passa(el, () => vai('armario', { seco: true })); } const { abertura } = await import('./comecar.js'); passa(el, () => { abertura(); $('#jogo').append(el); });
  }
  
  function comoTeChamo() {
    const fim = h('p.recado', { role: 'status' }), i = h('input', { id: 'cr-como', maxLength: LETRAS, autocomplete: 'nickname', enterKeyHint: 'done', spellcheck: false, oninput: () => { i.removeAttribute('aria-invalid'); i.closest('.campo').classList.remove('erro'); fim.textContent = i.value.length >= LETRAS ? NO_FIM : ''; }, onkeydown: e => { if (e.key === 'Enter') { e.preventDefault(); entra(); } } }), leva = t => { nome.value = t; mede(); f.fecha('mudo'); p.pausa(false); pronto(); }, entra = () => { const t = E.texto(i.value, LETRAS); if (t) leva(t); else { som('nao'); fim.textContent = 'Escreva um nome, ou fique com o sugerido.'; i.setAttribute('aria-invalid', 'true'); i.closest('.campo').classList.add('erro'); i.focus(); } };
    som('clique'); p.pausa(true); const f = folha({ titulo: 'Como te chamo?', corpo: h('div.campo', h('label.sr', { htmlFor: 'cr-como' }, 'Seu nome ou apelido'), i, fim), acoes: [botao('É esse', entra), palavra(`Pode ser ${palpite}`, () => leva(palpite))], foco: 'input', aoFechar: () => p.pausa(false) }); return f;
  }
  let indo = false;
  async function pronto() {
    if (rolando || fechou || indo) return; const n = E.texto(nome.value, LETRAS) || J.s?.nome; if (!n) return comoTeChamo(); let m;
    
    if (!editando) { indo = true; try { m = await tarde(() => import('./plano.js')); } catch { return; } finally { indo = false; } if (fechou) return; } som('nivel'); vibra(20); p.faz('festa'); limpa(); if (editando) rascunho.tira();
    if (editando) { muda({ visual: v, nome: n }, true); await espera(calmo() ? 0 : 350); montaNav(); await passa(el, () => vai('armario', { seco: true })); return aviso('Visual novo salvo.'); }
    grava({ ...(J.s || E.novo()), nome: n, visual: v }, true); await espera(calmo() ? 0 : 450); passa(el, () => { m.escolheMetas(); $('#jogo').append(el); });
  }
  arruma(); desf.style.visibility = pilha.length ? '' : 'hidden'; el.focus({ preventScroll: true }); if (!editando) setTimeout(() => import('./plano.js').catch(() => {}), 1200); if (r && editando) aviso('Continuei de onde você parou.'); return { fecha: recua };
}
