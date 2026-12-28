// Base da interface: elementos, imagens, tema, folhas, avisos, partículas, troca de tela e vibração. Guia: docs/BASE.md
import { ic, figura } from './icones.js';
export { ic, figura, temFigura } from './icones.js';   // ic(nome), figura(nome); o tamanho e a cor vêm do CSS
export const $ = (s, r = document) => r.querySelector(s);
export const num = n => Math.round(n).toLocaleString('pt-BR');

// h('button.botao', { onclick }, 'texto', filho). Texto entra sempre como texto, nunca como marcação.
export function h(q, at = {}, ...filhos) {
  if (at === null || typeof at !== 'object' || at.nodeType || Array.isArray(at)) { filhos.unshift(at); at = {}; }
  const [tag, ...cl] = q.split('.'), e = document.createElement(tag || 'div'); if (cl.length) e.className = cl.join(' '); if (tag === 'button') e.type = 'button';
  for (const [k, v] of Object.entries(at)) {
    if (v == null || v === false && !k.startsWith('aria')) continue;
    if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (k === 'style') e.style.cssText = v;
    else if (k in e && !k.startsWith('aria') && k !== 'list') e[k] = v; else e.setAttribute(k, v === true && !k.startsWith('aria') ? '' : v);
  }
  e.append(...filhos.flat(9).filter(f => f != null && f !== false && f !== '')); return e;
}
export const troca = (e, ...f) => (e.replaceChildren(...f.flat(9).filter(x => x != null && x !== false && x !== '')), e);

/* ---------- imagens: { w, h, p } vira canvas em múltiplo inteiro (1 px da arte = 2 px da tela) ---------- */
export function poe(c, im) { if (c.width !== im.w || c.height !== im.h) { c.width = im.w; c.height = im.h; } c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(im.p.buffer.slice(im.p.byteOffset, im.p.byteOffset + im.p.byteLength)), im.w, im.h), 0, 0); return c; }
export function tela(im, esc = 2) { const c = poe(document.createElement('canvas'), im); c.className = 'pixel'; c.style.width = im.w * esc + 'px'; c.style.height = im.h * esc + 'px'; c.setAttribute('aria-hidden', 'true'); return c; }
export function recorte(im, x, y, w, H) { const p = new Uint32Array(w * H); for (let j = 0; j < H; j++) for (let i = 0; i < w; i++) { const a = x + i, b = y + j; if (a >= 0 && b >= 0 && a < im.w && b < im.h) p[j * w + i] = im.p[b * im.w + a]; } const r = { w, h: H, p, tela: () => tela(r, 1) }; return r; }
const guard = new Map();
export function guardada(k, fn) { let v = guard.get(k); if (v) guard.delete(k); else { if (guard.size > 420) guard.delete(guard.keys().next().value); v = fn(); } guard.set(k, v); return v; }
// arte pesada nasce uma por quadro, para a tela abrir na hora
const fila = []; let anda = false;
const passo = () => { const t = performance.now(); while (fila.length && performance.now() - t < 7) { const [c, k, fn, pronto] = fila.shift(); if (!c.isConnected && fila.length > 40) continue; const g = guardada(k, fn); poe(c, g); pronto?.(c, g); } if (fila.length) requestAnimationFrame(passo); else anda = false; };
export function preguica(k, fn, pronto) { const c = document.createElement('canvas'); c.className = 'pixel'; c.setAttribute('aria-hidden', 'true'); if (guard.has(k)) { const g = guardada(k, fn); poe(c, g); pronto?.(c, g); } else { c.width = c.height = 1; fila.push([c, k, fn, pronto]); if (!anda) { anda = true; requestAnimationFrame(passo); } } return c; }
// imagem que depende de módulo ainda não carregado: reserva o lugar e preenche. pega: async () => imagem
export function tardia(w, H, pega, esc = 2, chave) { const c = h('canvas.pixel', { width: w, height: H, 'aria-hidden': 'true', style: `width:${w * esc}px;height:${H * esc}px` }), pinta = im => c.getContext('2d').drawImage(poe(document.createElement('canvas'), im), Math.round((w - im.w) / 2), H - im.h); if (chave && guard.has(chave)) pinta(guard.get(chave)); else quandoVir(c, () => Promise.resolve().then(pega).then(im => { if (im) { if (chave) guard.set(chave, im); pinta(im); } }).catch(() => {})); return c; }
/** Espera o elemento chegar perto da vista para então carregar o que ele precisa */
export function quandoVir(el, faz) { const o = new IntersectionObserver(v => { if (v.some(x => x.isIntersecting)) { o.disconnect(); faz(); } }, { rootMargin: '120px' }); o.observe(el); return el; }
/** Estado vazio: vazio('alvo', 'Título', 'Frase curta', botao, ...). O primeiro é nome de ícone, um elemento ou null (sem desenho) */
export const vazio = (desenho, titulo, texto, ...acoes) => h('div.vazio', desenho?.nodeType ? desenho : desenho && !UPAS.has(desenho) && figura(desenho), h('h3.t-2', titulo), texto && h('p', texto), acoes);
/** @deprecated some quando pagamento.js não usar mais */
export const upaViva = () => h('span', { hidden: true });
const UPAS = new Set(['acenando', 'dormindo', 'procurando', 'comemorando', 'triste', 'trabalhando']);   // nomes da mascote antiga: ficam sem desenho

/* ---------- tema: 'auto' segue o aparelho. É do aparelho, não do save. A raiz sempre leva data-tema=claro|escuro já resolvido ---------- */
const noite = matchMedia('(prefers-color-scheme:dark)'), avisaTema = new Set(), TEMA = 'lifeup2027:tema'; let topo = null;
export const prefs = { som: true, vibra: true, calmo: false, tema: (() => { try { const t = localStorage.getItem(TEMA); return t === 'claro' || t === 'escuro' ? t : 'auto'; } catch { return 'auto'; } })() };
/** 'claro' ou 'escuro', o que está valendo agora */
export const temaAgora = () => prefs.tema === 'auto' ? noite.matches ? 'escuro' : 'claro' : prefs.tema;
/** usaTema('auto' | 'claro' | 'escuro') guarda e aplica na hora */
export function usaTema(t = prefs.tema) { prefs.tema = t; try { t === 'auto' ? localStorage.removeItem(TEMA) : localStorage.setItem(TEMA, t); } catch {} const a = temaAgora(), mudou = document.documentElement.dataset.tema !== a; document.documentElement.dataset.tema = a; corDoTopo(topo); if (mudou) for (const f of avisaTema) f(a); }
export const aoMudarTema = f => { avisaTema.add(f); return () => avisaTema.delete(f); };
/** Cor da barra do celular. Sem cor, a do fundo da página. Aceita nome de token ('--papel') ou cor */
export function corDoTopo(c) { topo = c || null; const s = getComputedStyle(document.documentElement), v = !c ? s.getPropertyValue('--fundo') : c.startsWith('--') ? s.getPropertyValue(c) : c; $('meta[name=theme-color]')?.setAttribute('content', v.trim()); }
noite.addEventListener('change', () => usaTema()); usaTema();
const pouco = matchMedia('(prefers-reduced-motion:reduce)');
export const calmo = () => prefs.calmo || pouco.matches;
export const vibra = p => { if (prefs.vibra) try { navigator.vibrate?.(p); } catch {} };
export const espera = ms => new Promise(ok => setTimeout(ok, ms));

/* ---------- camadas: só a de cima recebe toque e foco; o voltar do celular e o Esc fecham a de cima ---------- */
const pilha = [];
function trava() { for (const e of [$('#telas'), $('#nav')]) if (e) e.inert = pilha.length > 0; pilha.forEach((j, i) => { j.raiz.inert = i < pilha.length - 1; }); }
function tira(j) { const i = pilha.indexOf(j); if (i < 0) return false; pilha.splice(i, 1); trava(); surdo(); return true; }
// o segundo toque de um toque duplo não cai no que estava atrás
function surdo() { const j = $('#jogo'); j.classList.add('surdo'); setTimeout(() => j.classList.remove('surdo'), 260); }
// para telas cheias que não são folha (abertura, criação, festa): camada(elemento, fecha) devolve a função que solta
export function camada(raiz, fecha) { const j = { fecha, raiz }; pilha.push(j); trava(); return () => tira(j); }
export const fechaTopo = () => { const j = pilha.at(-1); if (j) j.fecha(); return !!j; };
export const temJanela = () => pilha.length > 0;
const FOCAVEL = 'button:not([disabled]),input:not([disabled]),select,textarea,a[href],[tabindex="0"]';
// o Tab dá a volta dentro da camada
export function prende(el) { el.addEventListener('keydown', e => { if (e.key !== 'Tab') return; const f = [...el.querySelectorAll(FOCAVEL)].filter(x => x.offsetParent || x.getClientRects().length); if (!f.length) return e.preventDefault(); const a = document.activeElement; if (e.shiftKey ? a === f[0] || !el.contains(a) || a === el : a === f.at(-1)) { f.at(e.shiftKey ? -1 : 0).focus(); e.preventDefault(); } }); }
// depois de redesenhar, o foco volta para o mesmo botão
export function comFoco(fn) { const a = document.activeElement, raiz = a?.closest?.('.folha-sobe,.tela,#cria'), alvo = 'button,input,select,textarea', nome = e => e.dataset.foco || e.getAttribute('aria-label') || e.textContent, r0 = raiz && [...raiz.querySelectorAll(alvo)].indexOf(a), n0 = a && nome(a); fn(); if (!raiz || a.isConnected) return; const L = [...(raiz.isConnected ? raiz : document).querySelectorAll(alvo)]; (L[r0] && nome(L[r0]) === n0 ? L[r0] : L.find(e => nome(e) === n0) || L[r0])?.focus({ preventScroll: true }); }

/* A folha que sobe por cima da cena.
   folha({ titulo, corpo, acoes, aoFechar(motivo), semFechar, classe, rotulo, foco }) -> { el, corpo, fecha(motivo), troca({ titulo, corpo, acoes }) } */
export function folha({ titulo, corpo, acoes, aoFechar, semFechar, classe = '', rotulo, foco } = {}) {
  const volta = document.activeElement, id = 'f' + Math.random().toString(36).slice(2, 7), tt = titulo && h('h2.t-2', { id }, titulo), miolo = h('div.corpo', corpo), pe = h('div.acoes', acoes); pe.hidden = !acoes;
  const jan = h('section.folha-sobe' + (classe && '.' + classe), { role: 'dialog', 'aria-modal': 'true', tabIndex: -1, ...(tt ? { 'aria-labelledby': id } : { 'aria-label': rotulo || 'Folha' }) }, (tt || !semFechar) && h('div.cabeca', tt, !semFechar && h('button.redondo' + (tt ? '' : '.so-fecha'), { 'aria-label': 'Fechar', onclick: () => j.fecha() }, ic('fechar'))), miolo, pe);
  const veu = h('div.veu', { onclick: e => e.target === veu && !semFechar && j.fecha() }, jan); let aberta = true;
  const j = { el: jan, corpo: miolo, raiz: veu, fecha(motivo) {
    if (!aberta) return; aberta = false; tira(j); veu.classList.add('saindo'); veu.inert = true; const some = () => veu.remove(); if (calmo()) some(); else setTimeout(some, 240);
    if (motivo !== 'mudo') aoFechar?.(motivo); const v = volta?.isConnected ? volta : volta?.dataset?.foco && document.querySelector(`[data-foco="${CSS.escape(volta.dataset.foco)}"]`); if (v && !v.closest('[inert]')) v.focus({ preventScroll: true });
  }, troca(o) { if (o.titulo && tt) tt.textContent = o.titulo; if ('corpo' in o) { const y = miolo.scrollTop; comFoco(() => troca(miolo, o.corpo)); miolo.scrollTop = y; } if ('acoes' in o) { comFoco(() => troca(pe, o.acoes)); pe.hidden = !o.acoes; } } };
  calaAviso(); $('#janelas').append(veu); pilha.push(j); trava(); prende(jan); if (!semFechar) puxa(jan, () => j.fecha());
  (foco ? jan.querySelector(foco) : jan)?.focus({ preventScroll: true }); return j;
}
// forma curta: janela('Título', corpo) devolve o corpo em .el
export function janela(titulo, corpo, { aoFechar, semFechar } = {}) { const f = folha({ titulo, corpo, aoFechar, semFechar }); return { fecha: f.fecha, el: f.corpo, raiz: f.raiz }; }
// arrastar a folha para baixo fecha; vale na faixa do título
function puxa(jan, fecha) {
  let y0 = null, d = 0; const alca = e => !e.target.closest('button,input,a') && (e.target.closest('.cabeca') || e.target === jan);
  jan.addEventListener('pointerdown', e => { if (!alca(e)) return; y0 = e.clientY; d = 0; try { jan.setPointerCapture(e.pointerId); } catch {} });
  jan.addEventListener('pointermove', e => { if (y0 === null) return; d = Math.max(0, e.clientY - y0); jan.style.transform = d ? `translateY(${d}px)` : ''; });
  const fim = () => { if (y0 === null) return; y0 = null; if (d > 90) fecha(); else jan.style.transform = ''; }; jan.addEventListener('pointerup', fim); jan.addEventListener('pointercancel', fim);
}
/** pergunta('Título', 'Texto', 'Sim, apagar', 'Voltar', 'perigo') -> Promise<boolean>. A última diz a cor do sim: 'perigo' (padrão), 'principal' ou '' */
export function pergunta(titulo, texto, sim, nao = 'Voltar', classe = 'perigo') { return new Promise(ok => { let r = false; const c = { coral: 'perigo', perigo: 'perigo', '': '' }[classe] ?? 'principal', j = folha({ titulo, corpo: texto && h('p', texto), acoes: [h('button.botao.largo' + (c && '.' + c), { onclick: () => { r = true; j.fecha(); } }, sim), h('button.botao.texto.largo', { onclick: () => j.fecha() }, nao)], aoFechar: () => ok(r) }); }); }

/* aviso('Texto') · aviso('Texto', 'Ação', fn, ms) · aviso('Texto', { acao, faz, ms, tipo: 'bom'|'ruim', icone }) */
let relAviso;
export function aviso(texto, acao, fn, ms = 5200) {
  const o = acao && typeof acao === 'object' ? { ms: 5200, ...acao } : { acao, faz: fn, ms }; clearTimeout(relAviso);
  const e = h('div.aviso' + (o.tipo ? '.' + o.tipo : ''), { role: 'status' }, o.icone && ic(o.icone), h('span', texto), o.acao && h('button', { onclick: () => { e.remove(); o.faz?.(); } }, o.acao));
  troca($('#avisos'), e); relAviso = setTimeout(() => e.remove(), o.ms); return e;
}
export const calaAviso = () => { clearTimeout(relAviso); $('#avisos').replaceChildren(); };
export const le = texto => { const l = $('#leitor'); if (l) { l.textContent = ''; setTimeout(() => { l.textContent = texto; }, 30); } };   // só para o leitor de tela

/* ---------- partículas em pixels grandes, por cima de tudo ---------- */
export const CORES = { festa: ['#FFCB47', '#45C78A', '#5B8DF2', '#A78BFA', '#FF8374'], sol: ['#FFE29A', '#FFCB47', '#FFF3D3'], carinho: ['#FF8374', '#FFC4BC', '#FFE9E5'], golpe: ['#FF8374', '#FFCB47', '#FFFFFF'] };
let fx, cx, vivas = [], rodando = false;
export function ligaFx() { fx = $('#fx'); cx = fx.getContext('2d'); }
export function limpaFx() { vivas.length = 0; }
function mede() { const r = $('#jogo').getBoundingClientRect(), w = Math.ceil(r.width / 2), H = Math.ceil(r.height / 2); if (fx.width !== w || fx.height !== H) { fx.width = w; fx.height = H; } return r; }
// alvo: elemento, ou [x, y] em px de CSS contados do canto do #jogo
const centro = (a, r) => { if (Array.isArray(a)) return [a[0] / 2, a[1] / 2]; const q = a.getBoundingClientRect(); return [(q.left + q.width / 2 - r.left) / 2, (q.top + q.height / 2 - r.top) / 2]; };
export function explode(alvo, cores = CORES.sol, n = 26, forca = 1) {
  if (calmo() || !fx) return; const r = mede(), [x, y] = centro(alvo, r);
  for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, v = (40 + Math.random() * 90) * forca; vivas.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 50 * forca, g: 230, t: 0, d: .4 + Math.random() * .4, c: cores[i % cores.length], s: i % 3 ? 1 : 2 }); } roda();
}
// uma ficha girando em arco, com rastro; aoChegar roda no pouso
export function lanca(de, para, aoChegar, { d = .46, gira = true, nome } = {}) {
  if (calmo() || !fx) { aoChegar?.(); return; } const r = mede(), [x, y] = centro(de, r), [X, Y] = centro(para, r);
  vivas.push({ x, y, x0: x, y0: y, X, Y, cx: (x + X) / 2 + (x - X) * .15, cy: Math.min(y, Y) - 34, t: 0, d, voo: 1, fim: aoChegar, moeda: gira && !nome, rastro: 0 }); roda();
}
// pontos de cor que correm até um contador
export function voa(de, para, cor = '#FFCB47', n = 8, aoChegar) {
  if (calmo() || !para || !fx) { aoChegar?.(); return; } const r = mede(), [x, y] = centro(de, r), [X, Y] = centro(para, r);
  for (let i = 0; i < n; i++) vivas.push({ x, y, x0: x, y0: y, X, Y, cx: x + (Math.random() - .5) * 90, cy: Math.min(y, Y) + (y - Y) * .4 * Math.random(), t: -i * .035, d: .5, c: cor, s: 2, voo: 1, fim: i === 0 ? aoChegar : null }); roda();
}
export function confete(n = 60) { if (calmo() || !fx) return; mede(); for (let i = 0; i < n; i++) vivas.push({ x: Math.random() * fx.width, y: -4 - Math.random() * 40, vx: (Math.random() - .5) * 40, vy: 90 + Math.random() * 110, g: 60, t: 0, d: 1 + Math.random() * .4, c: CORES.festa[i % 5], s: 3, gira: Math.random() * 9 }); roda(); }
function roda() {
  if (rodando) return; rodando = true; let u = performance.now();
  const q = t => {
    const dt = Math.min(.04, (t - u) / 1000); u = t; cx.clearRect(0, 0, fx.width, fx.height); const novas = [];
    vivas = vivas.filter(p => {
      p.t += dt; if (p.t < 0) return true; if (p.t > p.d) { p.fim?.(); return false; }
      if (p.voo) { const k = (p.t / p.d) ** 1.35, a = 1 - k; p.x = a * a * p.x0 + 2 * a * k * p.cx + k * k * p.X; p.y = a * a * p.y0 + 2 * a * k * p.cy + k * k * p.Y; } else { p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; }
      if ('rastro' in p) { const w = p.moeda ? Math.max(1, Math.round(Math.abs(Math.cos(p.t * 13)) * 9)) : 5, H = p.moeda ? 9 : 5, X = Math.round(p.x), Y = Math.round(p.y); cx.fillStyle = '#7A5600'; cx.fillRect(X - (w >> 1) - 1, Y - (H >> 1), w + 2, H); cx.fillRect(X - (w >> 1), Y - (H >> 1) - 1, w, H + 2); cx.fillStyle = '#FFCB47'; cx.fillRect(X - (w >> 1), Y - (H >> 1), w, H); if ((p.rastro += dt) > .024) { p.rastro = 0; novas.push({ x: p.x + Math.random() * 6 - 3, y: p.y + Math.random() * 6 - 3, vx: 0, vy: 8, g: 40, t: 0, d: .28, c: CORES.sol[Math.random() * 3 | 0], s: 1 }); } return true; }
      cx.fillStyle = p.c; const s = p.s, w = p.gira ? Math.max(1, Math.round(Math.abs(Math.sin(p.t * 7 + p.gira)) * s)) : s; cx.fillRect(Math.round(p.x - w / 2), Math.round(p.y - s / 2), w, s); return true;
    });
    vivas.push(...novas); if (vivas.length) requestAnimationFrame(q); else { rodando = false; cx.clearRect(0, 0, fx.width, fx.height); }
  }; requestAnimationFrame(q);
}
export function conta(el, de, ate, ms = 500, f = num) { if (calmo() || de === ate) { el.textContent = f(ate); return; } const t0 = performance.now(), q = t => { const k = Math.max(0, Math.min(1, (t - t0) / ms)); el.textContent = f(Math.round(de + (ate - de) * k)); if (k < 1) requestAnimationFrame(q); }; requestAnimationFrame(q); }

/** Troca de tela: a de agora some, meio() troca o conteúdo (pode ser assíncrono), a nova aparece. 90 + 180 ms */
export async function desvanece(meio, alvo = $('#telas')) {
  const leve = calmo(), an = (q, ms, fim) => document.hidden ? null : alvo.animate?.(q, { duration: ms, easing: 'ease-out', fill: fim ? 'forwards' : 'none' });
  const sai = leve ? null : an([{ opacity: 1 }, { opacity: 0 }], 90, true); if (sai) await espera(90);
  try { await meio(); } finally { sai?.cancel(); an([{ opacity: leve ? .4 : 0 }, { opacity: 1 }], leve ? 80 : 180); }
}
export const varre = (cor, meio, alvo) => desvanece(meio, alvo);   // nome antigo: a cor não é mais usada
/** Letra bem aumentada no aparelho (1,4 vez ou mais): as telas saem do lado a lado e empilham. A raiz ganha .letra-grande. */
export const letraGrande = () => parseFloat(getComputedStyle(document.documentElement).fontSize) >= 22.4;
const medeLetra = () => document.documentElement.classList.toggle('letra-grande', letraGrande()); medeLetra(); addEventListener('resize', medeLetra);
