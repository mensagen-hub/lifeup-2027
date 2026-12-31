
import { ic } from './icones.js';
import * as H from './hora.js';
export { ic } from './icones.js';   
export const $ = (s, r = document) => r.querySelector(s);
export const num = n => String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, '.');   


export function h(q, at = {}, ...filhos) {
  if (at === null || typeof at !== 'object' || at.nodeType || Array.isArray(at)) { filhos.unshift(at); at = {}; }
  const [tag, ...cl] = q.split('.'), e = document.createElement(tag || 'div'); if (cl.length) e.className = cl.join(' '); if (tag === 'button') e.type = 'button';
  for (const [k, v] of Object.entries(at)) {
    if (v == null || v === false && !/^(aria|draggable$|spellcheck$)/.test(k)) continue;
    if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (k === 'style') e.style.cssText = v;
    else if (k in e && !k.startsWith('aria') && k !== 'list') e[k] = v; else e.setAttribute(k, v === true && !k.startsWith('aria') ? '' : v);
  }
  e.append(...filhos.flat(9).filter(f => f != null && f !== false && f !== '')); return e;
}
export const troca = (e, ...f) => (e.replaceChildren(...f.flat(9).filter(x => x != null && x !== false && x !== '')), e);

 
export function poe(c, im) { if (c.width !== im.w || c.height !== im.h) { c.width = im.w; c.height = im.h; } c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(im.p.buffer.slice(im.p.byteOffset, im.p.byteOffset + im.p.byteLength)), im.w, im.h), 0, 0); return c; }
export function tela(im, esc = 2) { const c = poe(document.createElement('canvas'), im); c.className = 'pixel'; c.style.width = im.w * esc + 'px'; c.style.height = im.h * esc + 'px'; c.setAttribute('aria-hidden', 'true'); return c; }
export function recorte(im, x, y, w, H) { const p = new Uint32Array(w * H); for (let j = 0; j < H; j++) for (let i = 0; i < w; i++) { const a = x + i, b = y + j; if (a >= 0 && b >= 0 && a < im.w && b < im.h) p[j * w + i] = im.p[b * im.w + a]; } const r = { w, h: H, p, tela: () => tela(r, 1) }; return r; }
const guard = new Map();
export function guardada(k, fn) { let v = guard.get(k); if (v) guard.delete(k); else { if (guard.size > 420) guard.delete(guard.keys().next().value); v = fn(); } guard.set(k, v); return v; }

const fila = []; let anda = false;
const passo = () => { const t = performance.now(); while (fila.length && performance.now() - t < 7) { const [c, k, fn, pronto] = fila.shift(); if (!c.isConnected && fila.length > 40) continue; const g = guardada(k, fn); poe(c, g); pronto?.(c, g); } if (fila.length) requestAnimationFrame(passo); else anda = false; };
export function preguica(k, fn, pronto) { const c = document.createElement('canvas'); c.className = 'pixel'; c.setAttribute('aria-hidden', 'true'); if (guard.has(k)) { const g = guardada(k, fn); poe(c, g); pronto?.(c, g); } else { c.width = c.height = 1; fila.push([c, k, fn, pronto]); if (!anda) { anda = true; requestAnimationFrame(passo); } } return c; }

export function tardia(w, H, pega, esc = 2, chave) { const c = h('canvas.pixel', { width: w, height: H, 'aria-hidden': 'true', style: `width:${w * esc}px;height:${H * esc}px` }), pinta = im => c.getContext('2d').drawImage(poe(document.createElement('canvas'), im), Math.round((w - im.w) / 2), H - im.h); if (chave && guard.has(chave)) pinta(guard.get(chave)); else quandoVir(c, () => Promise.resolve().then(pega).then(im => { if (im) { if (chave) guard.set(chave, im); pinta(im); } }).catch(() => {})); return c; }
 
export function quandoVir(el, faz) { const o = new IntersectionObserver(v => { if (v.some(x => x.isIntersecting)) { o.disconnect(); faz(); } }, { rootMargin: '120px' }); o.observe(el); return el; }

 
const avisaTema = new Set(); let topo = null;
export const prefs = { som: true, vibra: true, calmo: false, get tema() { return H.tema; } };
 
export const temaAgora = () => H.escura(H.horaAgora()) ? 'escuro' : 'claro';
 
export function usaTema(t = H.tema) { H.escolheTema(t); corDoTopo(topo); }
export const aoMudarTema = f => { avisaTema.add(f); return () => avisaTema.delete(f); };
let temaAntes = temaAgora(); H.aoMudarHora(t => { corDoTopo(topo); if (t !== temaAntes) { temaAntes = t; for (const f of avisaTema) f(t); } });
 
export function corDoTopo(c) { topo = c || null; const s = getComputedStyle(document.documentElement), v = !c ? s.getPropertyValue('--ceu') : c.startsWith('--') ? s.getPropertyValue(c) : c; $('meta[name=theme-color]')?.setAttribute('content', v.trim()); }
const pouco = matchMedia('(prefers-reduced-motion:reduce)');
export const calmo = () => prefs.calmo || pouco.matches;
export const vibra = p => { if (prefs.vibra) try { navigator.vibrate?.(p); } catch {} };
export const espera = ms => new Promise(ok => setTimeout(ok, ms));



const pilha = [];
function trava() { for (const e of [$('#telas'), $('#nav')]) if (e) e.inert = pilha.length > 0; pilha.forEach((j, i) => { j.raiz.inert = i < pilha.length - 1; j.raiz.style.zIndex = Math.min(32 + i * 2, 48); }); dispatchEvent(new CustomEvent('camadas')); }
 
export const tapado = el => pilha.findLastIndex(j => !j.raiz.matches('.veu')) > pilha.findIndex(j => j.raiz.contains(el));
function tira(j) { const i = pilha.indexOf(j); if (i < 0) return false; pilha.splice(i, 1); j.raiz.style.zIndex = Math.min(32 + i * 2, 48) - 1; trava(); surdo(); return true; }

function surdo() { const j = $('#jogo'); j.classList.add('surdo'); setTimeout(() => j.classList.remove('surdo'), 260); }

export function camada(raiz, fecha) { const j = { fecha, raiz }; pilha.push(j); trava(); return () => tira(j); }
export const fechaTopo = () => { const j = pilha.at(-1) || (baixo && { fecha: baixo }); if (j) j.fecha(); return !!j; };
 
let baixo = null; export const noVoltar = fecha => { baixo = fecha; return () => { if (baixo === fecha) baixo = null; }; };
export const temJanela = () => pilha.length > 0;
const FOCAVEL = 'button:not([disabled]),input:not([disabled]),select,textarea,a[href],[tabindex="0"]';

export function prende(el) { el.addEventListener('keydown', e => { if (e.key !== 'Tab') return; const f = [...el.querySelectorAll(FOCAVEL)].filter(x => x.offsetParent || x.getClientRects().length); if (!f.length) return e.preventDefault(); const a = document.activeElement; if (e.shiftKey ? a === f[0] || !el.contains(a) || a === el : a === f.at(-1)) { f.at(e.shiftKey ? -1 : 0).focus(); e.preventDefault(); } }); }

export function comFoco(fn) { const a = document.activeElement, raiz = a?.closest?.('.folha-sobe,.dentro,.tela,#cria'), alvo = 'button,input,select,textarea', nome = e => e.dataset.foco || e.getAttribute('aria-label') || e.textContent, r0 = raiz && [...raiz.querySelectorAll(alvo)].indexOf(a), n0 = a && nome(a); fn(); if (!raiz || a.isConnected) return; const L = [...(raiz.isConnected ? raiz : document).querySelectorAll(alvo)]; (L[r0] && nome(L[r0]) === n0 ? L[r0] : L.find(e => nome(e) === n0) || L[r0])?.focus({ preventScroll: true }); }



export function folha({ titulo, corpo, acoes, quem, aoFechar, semFechar, classe = '', rotulo, foco, antiga } = {}) {
  const volta = document.activeElement, id = 'f' + Math.random().toString(36).slice(2, 7), velha = antiga ? '.antiga' : '', tt = titulo && h('h2.t2', { id }, titulo), miolo = h('div.corpo' + velha, corpo), pe = h('div.acoes' + velha, acoes); pe.hidden = !acoes;
  const jan = h('section.folha.folha-sobe' + (classe && '.' + classe), { role: 'dialog', 'aria-modal': 'true', tabIndex: -1, ...(tt ? { 'aria-labelledby': id } : { 'aria-label': rotulo || 'Folha' }) }, quem && h('span.quem', { 'aria-hidden': 'true' }, quem), h('div.cabeca', tt, !semFechar && h('button.redondo.fecha' + (tt ? '' : '.so-fecha'), { 'aria-label': 'Fechar', onclick: () => j.fecha() }, ic('fechar'))), miolo, pe);
  const veu = h('div.veu', { onclick: e => e.target === veu && !semFechar && j.fecha() }, jan); let aberta = true;
  const j = { el: jan, corpo: miolo, raiz: veu, fecha(motivo) {
    if (!aberta) return; aberta = false; tira(j); veu.classList.add('saindo'); veu.inert = true; const some = () => veu.remove(); if (calmo()) some(); else setTimeout(some, 260);
    if (motivo !== 'mudo') aoFechar?.(motivo); devolveFoco(volta);
  }, troca(o) { if (o.titulo && tt) tt.textContent = o.titulo; if ('corpo' in o) { const y = miolo.scrollTop; comFoco(() => troca(miolo, o.corpo)); miolo.scrollTop = y; } if ('acoes' in o) { comFoco(() => troca(pe, o.acoes)); pe.hidden = !o.acoes; } } };
  
  let ult = performance.now(); veu.addEventListener('click', e => { if (e.detail && e.timeStamp - ult < 420) { ult = Math.max(ult, e.timeStamp); e.stopPropagation(); e.preventDefault(); } }, true);
  calaAviso(); $('#janelas').append(veu); pilha.push(j); trava(); prende(jan); if (!semFechar) puxa(jan, () => j.fecha());
  (foco ? jan.querySelector(foco) : jan)?.focus({ preventScroll: true }); return j;
}

let peloDedo = false; addEventListener('pointerdown', () => { peloDedo = true; }, true); addEventListener('keydown', e => { if (/^(Tab|Arrow|Esc)/.test(e.key)) peloDedo = false; for (const v of document.querySelectorAll('.sem-anel')) v.classList.remove('sem-anel'); }, true);
const devolveFoco = volta => { const v = volta?.isConnected ? volta : volta?.dataset?.foco && document.querySelector(`[data-foco="${CSS.escape(volta.dataset.foco)}"]`); if (!v || v.closest('[inert]')) return; if (peloDedo) { v.classList.add('sem-anel'); v.addEventListener('blur', () => v.classList.remove('sem-anel'), { once: true }); } v.focus({ preventScroll: true, ...(peloDedo && { focusVisible: false }) }); };
 
export function dentro({ rotulo, corpo, classe = '', aoFechar, foco } = {}) {
  const volta = document.activeElement, el = h('main.dentro' + (classe && '.' + classe), { role: 'dialog', 'aria-modal': 'true', 'aria-label': rotulo, tabIndex: -1 }, corpo); let aberta = true; calaAviso(); $('#janelas').before(el); const solta = camada(el, () => j.fecha()); prende(el);
  const j = { el, fecha(motivo) { if (!aberta) return; aberta = false; solta(); el.inert = true; el.classList.add('saindo'); if (calmo()) el.remove(); else setTimeout(() => el.remove(), 260); if (motivo !== 'mudo') aoFechar?.(motivo); devolveFoco(volta); } }; (foco ? el.querySelector(foco) : el)?.focus({ preventScroll: true }); return j;
}


function puxa(jan, fecha) {
  let y0 = null, x0 = 0, d = 0, rastro = [], indo = false;
  const comeca = (x, y, t) => { x0 = x; y0 = y; d = 0; indo = false; rastro = [[t, y]]; jan.style.transition = ''; }, anda = (y, t) => { d = Math.max(0, y - y0); rastro = rastro.filter(r => t - r[0] < 90).concat([[t, y]]); jan.style.transform = d > 4 ? `translateY(${d}px)` : ''; };
  const acaba = t => { if (y0 === null) return; y0 = null; const [t1, y1] = rastro[0], [t2, y2] = rastro.at(-1), v = t - t2 > 90 ? 0 : (y2 - y1) / Math.max(1, t2 - t1); if (d > 90 || d > 30 && v > .45) { jan.style.setProperty('--foi', d + 48 + 'px'); fecha(); } else { jan.style.transition = 'transform var(--medio) var(--sai)'; jan.style.transform = ''; } };
  const rolado = e => { for (let q = e; q && q !== jan; q = q.parentElement) if (q.scrollTop > 0) return true; return false; };
  jan.addEventListener('touchstart', e => { const t = e.touches[0]; if (e.touches.length > 1 || e.target.closest('input,textarea,select') || rolado(e.target)) { if (y0 !== null) { y0 = null; jan.style.transform = ''; } return; } comeca(t.clientX, t.clientY, e.timeStamp); }, { passive: true });
  jan.addEventListener('touchmove', e => { if (y0 === null) return; const t = e.touches[0], dx = t.clientX - x0, dy = t.clientY - y0; if (!indo) { if (!dx && !dy) return; if (dy <= 0 || Math.abs(dx) > dy) { y0 = null; return; } indo = true; } e.preventDefault(); anda(t.clientY, e.timeStamp); }, { passive: false });
  jan.addEventListener('touchend', e => acaba(e.timeStamp)); jan.addEventListener('touchcancel', () => { d = 0; acaba(1e9); });
  jan.addEventListener('pointerdown', e => { if (e.pointerType === 'touch' || e.target.closest('button,input,a') || !(e.target.closest('.cabeca') || e.target === jan)) return; comeca(e.clientX, e.clientY, e.timeStamp); try { jan.setPointerCapture(e.pointerId); } catch {} });
  jan.addEventListener('pointermove', e => e.pointerType !== 'touch' && y0 !== null && anda(e.clientY, e.timeStamp)); for (const n of ['pointerup', 'pointercancel']) jan.addEventListener(n, e => e.pointerType !== 'touch' && acaba(e.timeStamp));
}



let relAviso, fala = null; export const falante = f => { fala = f; return () => { if (fala === f) fala = null; }; };
export function aviso(texto, acao, fn, ms = 5200) {
  const o = acao && typeof acao === 'object' ? { ms: 5200, ...acao } : { acao, faz: fn, ms }; clearTimeout(relAviso); if (fala && !pilha.length) { $('#avisos').replaceChildren(); const e = fala(texto, o); if (e) return e; }
  const e = h('div.aviso' + (o.tipo ? '.' + o.tipo : ''), { role: 'status' }, o.icone && ic(o.icone), h('span', texto), o.acao && h('button.palavra', { onclick: () => { e.remove(); o.faz?.(); } }, o.acao));
  troca($('#avisos'), e); acertaAviso(); relAviso = setTimeout(() => e.remove(), o.ms); return e;
}
 
export function acertaAviso() {
  const casa = $('#avisos'), e = casa.firstElementChild, raiz = pilha.at(-1)?.raiz || $('#abre') || $('#telas .tela'); if (!e || !raiz) return; casa.style.inset = '';
  const J = $('#jogo').getBoundingClientRect(), nav = $('#nav'), dito = e.textContent, ve = q => [...raiz.querySelectorAll(q)].map(x => [x, x.getBoundingClientRect()]).filter(([x, r]) => r.width && r.bottom > J.top && r.top < J.bottom && x.checkVisibility());
  const forte = x => x.matches('[data-novo],h1,input,textarea,.botao,[aria-label^=Voltar],[aria-label^=Desfazer],[aria-label=Fechar]') || /^Desfazer/.test(x.textContent) || x.matches('.t3') && x.textContent.trim().length > 3 && dito.includes(x.textContent.trim());
  const coisas = ve('button,input,textarea,h1,.t3,[data-novo]').filter(([x]) => forte(x)).map(x => x[1]), alto = ve('.topo,.cr-topo,.abre,header')[0]?.[1], pes = ve('.pe,.acoes').map(x => x[1]).concat(!pilha.length && !nav.hidden && nav.offsetWidth > nav.offsetHeight ? nav.getBoundingClientRect() : []).filter(r => r.top > J.top + J.height / 2).map(r => r.top);
  
  const figuras = [...(raiz.querySelector('.eu-todas') ? $('#telas') : raiz).querySelectorAll('.mundo .eu, .batente .eu, .eu-palco')].map(x => x.getBoundingClientRect()).filter(r => r.width).map(r => ({ left: r.left, right: r.right, top: r.top, bottom: r.top + r.height / 2 }));
  const cima = alto && alto.bottom < J.top + J.height / 2 && `${Math.max(0, alto.bottom - J.top) + 4}px 12px auto`, baixo = pes.length ? `auto 12px ${J.bottom - Math.min(...pes) + 8}px` : 'auto 12px calc(12px + var(--baixo))', deCima = casa.offsetTop < J.height / 2, sobre = raiz.matches('.veu');   
  let melhor = '', menos = 1e9; for (const lugar of (deCima && !sobre ? [cima, baixo, ''] : ['', cima, baixo]).filter(x => x !== false && x !== undefined)) { casa.style.inset = lugar; const y = J.top + casa.offsetTop, x = J.left + casa.offsetLeft + e.offsetLeft, cruza = r => r.left < x + e.offsetWidth && r.right > x && r.top < y + e.offsetHeight && r.bottom > y, tapa = coisas.filter(cruza).length + 99 * figuras.filter(cruza).length; if (tapa < menos) { menos = tapa; melhor = lugar; } }
  casa.style.inset = melhor;
}
export const calaAviso = () => { clearTimeout(relAviso); $('#avisos').replaceChildren(); };
export const le = texto => { const l = $('#leitor'); if (l) { l.textContent = ''; setTimeout(() => { l.textContent = texto; }, 30); } };   

 
export const CORES = { festa: ['#F7BE46', '#CF4A76', '#2F82C4', '#9457C9', '#3B8C52'], sol: ['#FFE29A', '#F7BE46', '#FFFFFF'], carinho: ['#CF4A76', '#FBC7D2', '#FFFFFF'], golpe: ['#D2691E', '#F7BE46', '#FFFFFF'] };
let fx, cx, vivas = [], rodando = false;
export function ligaFx() { fx = $('#fx'); cx = fx.getContext('2d'); }
export function limpaFx() { vivas.length = 0; for (const e of chuvas) e.remove(); chuvas.clear(); }
let larg = 0, alt = 0;

function mede() { const r = $('#jogo').getBoundingClientRect(), n = 2 * Math.min(2, devicePixelRatio || 1); larg = Math.ceil(r.width / 2); alt = Math.ceil(r.height / 2); if (fx.width !== larg * n || fx.height !== alt * n) { fx.width = larg * n; fx.height = alt * n; } cx.setTransform(n, 0, 0, n, 0, 0); return r; }
const bola = (x, y, w, H, cor) => { cx.fillStyle = cor; cx.beginPath(); cx.ellipse(x, y, Math.max(.4, w / 2), Math.max(.4, H / 2), 0, 0, 6.284); cx.fill(); };

const centro = (a, r) => { if (Array.isArray(a)) return [a[0] / 2, a[1] / 2]; const q = a.getBoundingClientRect(); return [(q.left + q.width / 2 - r.left) / 2, (q.top + q.height / 2 - r.top) / 2]; };
export function explode(alvo, cores = CORES.sol, n = 26, forca = 1) {
  if (calmo() || !fx) return; const r = mede(), [x, y] = centro(alvo, r);
  for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, v = (40 + Math.random() * 90) * forca; vivas.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 50 * forca, g: 230, t: 0, d: .4 + Math.random() * .4, c: cores[i % cores.length], s: i % 3 ? 1 : 2 }); } roda();
}

export function lanca(de, para, aoChegar, { d = .46, gira = true, nome } = {}) {
  if (calmo() || !fx) { aoChegar?.(); return; } const r = mede(), [x, y] = centro(de, r), [X, Y] = centro(para, r);
  vivas.push({ x, y, x0: x, y0: y, X, Y, cx: (x + X) / 2 + (x - X) * .15, cy: Math.min(y, Y) - 34, t: 0, d, voo: 1, fim: aoChegar, moeda: gira && !nome, rastro: 0 }); roda();
}

export function voa(de, para, cor = '#FFCB47', n = 8, aoChegar) {
  if (calmo() || !para || !fx) { aoChegar?.(); return; } const r = mede(), [x, y] = centro(de, r), [X, Y] = centro(para, r);
  for (let i = 0; i < n; i++) vivas.push({ x, y, x0: x, y0: y, X, Y, cx: x + (Math.random() - .5) * 90, cy: Math.min(y, Y) + (y - Y) * .4 * Math.random(), t: -i * .035, d: .5, c: cor, s: 2, voo: 1, fim: i === 0 ? aoChegar : null }); roda();
}
 
export function confete(n = 60) {
  if (calmo() || document.hidden) return; const cena = [...document.querySelectorAll('.festa .fs-cena')].at(-1), casa = cena || $('#jogo'), W = casa.clientWidth, H = casa.clientHeight, dens = Math.min(2, devicePixelRatio || 1); if (!W || !H) return;
  const tela = h('canvas.confete', { width: W * dens, height: H * dens, 'aria-hidden': 'true' }), c = tela.getContext('2d'); tela.style.zIndex = cena ? 0 : 60; if (cena) cena.insertBefore(tela, [...cena.children].find(e => !e.matches('.fs-raios')) || null); else casa.append(tela); chuvas.add(tela);
  const sorte = (a, b) => a + Math.random() * (b - a), beira = cena ? 1 : .17, x0 = i => (i % 2 ? sorte(0, beira) : 1 - sorte(0, beira)) * W, L = Array.from({ length: n }, (_, i) => { const tira = i % 3 === 0; return { x: x0(i), y: sorte(-H * .5, -14), w: tira ? 4.5 : sorte(7, 11), h: tira ? sorte(15, 21) : sorte(9, 14), v: sorte(.42, .66) * Math.max(H, 320), bal: sorte(8, 22), f: sorte(0, 6.3), r: sorte(-2.4, 2.4), vira: sorte(4, 8), c: CORES.festa[i % 5] }; });
  let u = 0, t = 0; const q = z => {
    t += u ? Math.min(.05, (z - u) / 1000) : 0; u = z; if (!tela.isConnected) { chuvas.delete(tela); return; } c.setTransform(dens, 0, 0, dens, 0, 0); c.clearRect(0, 0, W, H); let vivos = 0;
    for (const p of L) { const y = p.y + p.v * t; if (y > H) continue; vivos++; if (y < -24) continue; const k = Math.cos(p.vira * t + p.f); c.save(); c.globalAlpha = Math.min(1, (H - y) / (H * .16)); c.translate(p.x + Math.sin(t * 2.6 + p.f) * p.bal, y); c.rotate(p.f + p.r * t); c.scale(1, Math.max(.14, Math.abs(k))); c.fillStyle = p.c; c.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); if (k < 0) { c.fillStyle = 'rgb(0 0 0 / .16)'; c.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); } c.restore(); }
    if (vivos) requestAnimationFrame(q); else { tela.remove(); chuvas.delete(tela); }
  }; requestAnimationFrame(q);
}
const chuvas = new Set();
function roda() {
  if (rodando) return; rodando = true; let u = performance.now();
  const q = t => {
    const dt = Math.min(.04, (t - u) / 1000); u = t; cx.clearRect(0, 0, larg, alt); const novas = [];
    vivas = vivas.filter(p => {
      p.t += dt; if (p.t < 0) return true; if (p.t > p.d) { p.fim?.(); return false; }
      if (p.voo) { const k = (p.t / p.d) ** 1.35, a = 1 - k; p.x = a * a * p.x0 + 2 * a * k * p.cx + k * k * p.X; p.y = a * a * p.y0 + 2 * a * k * p.cy + k * k * p.Y; } else { p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; }
      if ('rastro' in p) { bola(p.x, p.y, p.moeda ? Math.abs(Math.cos(p.t * 13)) * 11 : 6, p.moeda ? 11 : 6, '#DE9A17'); bola(p.x, p.y, p.moeda ? Math.abs(Math.cos(p.t * 13)) * 8 : 4, p.moeda ? 8 : 4, '#F7BE46'); if ((p.rastro += dt) > .024) { p.rastro = 0; novas.push({ x: p.x + Math.random() * 6 - 3, y: p.y + Math.random() * 6 - 3, vx: 0, vy: 8, g: 40, t: 0, d: .28, c: CORES.sol[Math.random() * 3 | 0], s: 1 }); } return true; }
      const s = p.s * (p.gira ? 1 : 1.3); bola(p.x, p.y, p.gira ? Math.abs(Math.sin(p.t * 7 + p.gira)) * s : s, s, p.c); return true;
    });
    vivas.push(...novas); if (vivas.length) requestAnimationFrame(q); else { rodando = false; cx.clearRect(0, 0, larg, alt); }
  }; requestAnimationFrame(q);
}
export function conta(el, de, ate, ms = 500, f = num) { if (calmo() || de === ate) { el.textContent = f(ate); return; } const t0 = performance.now(), q = t => { const k = Math.max(0, Math.min(1, (t - t0) / ms)); el.textContent = f(Math.round(de + (ate - de) * k)); if (k < 1) requestAnimationFrame(q); }; requestAnimationFrame(q); }

 
export async function desvanece(meio, alvo = $('#telas')) {
  const leve = calmo(), an = (q, ms, fim) => document.hidden ? null : alvo.animate?.(q, { duration: ms, easing: 'ease-out', fill: fim ? 'forwards' : 'none' });
  const sai = leve ? null : an([{ opacity: 1 }, { opacity: 0 }], 90, true); if (sai) await espera(90);
  try { await meio(); } finally { sai?.cancel(); an([{ opacity: leve ? .4 : 0 }, { opacity: 1 }], leve ? 80 : 180); }
}
 
export const cabeInteiro = e => { const g = document.createRange(), s = getComputedStyle(e); g.selectNodeContents(e); return g.getBoundingClientRect().width <= e.getBoundingClientRect().width - parseFloat(s.paddingLeft) - parseFloat(s.paddingRight) + .02; };
 
export const letraGrande = () => parseFloat(getComputedStyle(document.documentElement).fontSize) >= Math.min(20.8, Math.max(16.5, innerWidth / 20.8));
const medeLetra = () => document.documentElement.classList.toggle('letra-grande', letraGrande()); medeLetra(); addEventListener('resize', medeLetra);
