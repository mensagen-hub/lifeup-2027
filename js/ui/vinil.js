

import { h } from './base.js';
import { estilo } from './estilo.js';
const PASTA = new URL('../../arte/numeros/', import.meta.url).href, LARGO = { 0: 574, 1: 359, 2: 496, 3: 507, 4: 531, 5: 509, 6: 500, 7: 484, 8: 521, 9: 500, '.': 344 }, TODOS = '0123456789.', foto = d => `${PASTA}${d === '.' ? 'ponto' : d}.webp`, veio = new Map(), pronto = new Set();
const traz = d => { if (!veio.has(d)) { const i = new Image(); i.src = foto(d); veio.set(d, Promise.all([i.decode(), estilo('vinil')]).then(() => { pronto.add(d); return i; }, e => { veio.delete(d); throw e; })); } return veio.get(d); };
 
export const adiantaVinil = (t = TODOS) => Promise.all([...new Set(String(t))].filter(d => LARGO[d]).map(traz)).then(() => true, () => false);
 
export function vinil(texto, { contando } = {}) {
  const lido = h('span.vinil-letra'), figs = h('span.vinil-figs', { 'aria-hidden': 'true' }), e = h('span.vinil', lido, figs); let agora = '', rel = 0; const precisa = () => contando ? TODOS : agora, tem = () => [...precisa()].every(d => pronto.has(d));
  const pinta = () => { const l = [...agora], ok = tem(); e.classList.toggle('pronto', ok); if (!ok) return; while (figs.childElementCount > l.length) figs.lastChild.remove(); l.forEach((d, k) => { const i = figs.children[k] || figs.appendChild(h('i')); if (i.dataset.d === d) return; i.dataset.d = d; i.style.aspectRatio = `${LARGO[d]}/600`; i.style.setProperty('--relevo', `url("${foto(d)}")`); }); };
  e.escreve = t => { t = String(t); if (t === agora) return; agora = t; pinta(); clearTimeout(rel); if (tem() && lido.textContent) rel = setTimeout(() => { lido.textContent = agora; }, 180); else lido.textContent = t; if (!tem()) adiantaVinil(precisa()).then(sim => sim && pinta()); };
  e.escreve(texto); return e;
}
