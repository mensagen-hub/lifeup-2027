

import { h, $, ic, camada, prende, calaAviso, limpaFx, corDoTopo, calmo } from './base.js';
import { cena, veste3d } from './palco.js';
import { J, petAtual } from './app.js';
import { estilo } from './estilo.js';
await Promise.all([estilo('pecas'), estilo('festa')]);

 
export const base = (...pousos) => h('span.disco', { 'aria-hidden': 'true' }, pousos.flat().filter(Boolean).map(p => h('i.contato.da-' + p)));
 
export function palco({ coisa, quem, so, voa, classe = '' } = {}) {
  const L = [coisa].flat().filter(Boolean), varias = L.length > 1; return h('div.fs-palco' + (varias ? '.varias' : L.length && !so ? '.dupla' : '') + classe, varias && { style: `--n:${L.length}` }, base(L.map(e => voa || solta(e) ? 'longe' : 'coisa'), quem && (quem.par ? ['bicho', 'pessoa'] : quem.so || 'pessoa')), L.map(e => h('div.fs-objeto' + (voa || solta(e) ? '.voa' : ''), e)), quem?.el);
}
const solta = e => e.classList.contains('voa');
 
export const passa = e => { e.addEventListener('animationend', () => e.remove(), { once: true }); return e; };
 
export const clarao = () => calmo() ? null : passa(h('i.fs-raios', { 'aria-hidden': 'true' }));
 
const DEPOIS = { nivel: ['festa', 'xp'], conquista: ['xp', 'festa'], festa: ['xp', 'festa'] };
const SEM_VIVO = { nivel: 'festa', conquista: 'festa', xp: 'festa' };   
export function gente({ so = '', gesto, ...op } = {}) {
  const el = h('div.fs-vivo' + (so && '.' + so), { 'aria-hidden': 'true' }), c = cena(el, { quarto: false, camera: so === 'bicho' ? 'pet' : so || veste3d() ? 'mesaCorpo' : undefined, visual: J.s?.visual || {}, pet: so === 'pessoa' ? null : J.s && petAtual(), ...op }); let vivo = null, viva = true, bis = 0, vez = 0;
  
  const pulinho = () => { if (calmo()) return; c.el.style.transformOrigin = '50% 90%'; c.el.animate?.([{ transform: 'none' }, { transform: 'scale(1.04, .95)', offset: .16 }, { transform: 'translateY(-7%) scale(.98, 1.03)', offset: .46 }, { transform: 'scale(1.03, .96)', offset: .78 }, { transform: 'none' }], { duration: 560, iterations: 2, easing: 'ease-in-out' }); };
  const faz = g => so === 'bicho' && vivo ? pulinho() : c.faz(vivo ? g : SEM_VIVO[g] || g); const chegou = c.aoVivo.then(v => { vivo = v !== false; if (viva && gesto) { faz(gesto); if (vivo && DEPOIS[gesto] && !calmo()) bis = setInterval(() => faz(DEPOIS[gesto][vez++ % 2]), 6800); } return vivo && viva; });
  return { el, so, par: !so && !!(J.s && petAtual()), faz, chegou, gira: (...a) => c.gira(...a), troca: o => c.troca(o), fim() { viva = false; clearInterval(bis); c.fim(); } };
}

 
export function pano({ classe = '', cena, titulo, texto, extra, acoes, canto, rotulo, cor, aoFechar, sair } = {}) {
  calaAviso(); limpaFx(); const volta = document.activeElement, palco = h('section.fs-cena', cena), tt = h('h2.cartaz', { tabIndex: -1 }, titulo), mais = h('div.fs-extra', sair ? h('button.redondo', { 'aria-label': 'Fechar', onclick: () => j.fecha() }, ic('fechar')) : extra), pe = h('div.fs-pe', acoes), diz = h('div.fs-diz', tt, texto && h('p', texto), mais), el = h('main.festa.nova' + classe, { role: 'dialog', 'aria-modal': 'true', 'aria-label': rotulo || titulo }, sair ? [diz, palco] : [palco, diz], pe, canto); let aberta = true;
  $('#janelas').before(el); const solta = camada(el, () => j.fecha()); prende(el); tt.focus({ preventScroll: true }); if (cor) corDoTopo(cor);
  const j = { el, cena: palco, get aberta() { return aberta; }, troca(o) { if ('extra' in o) mais.replaceChildren(...[o.extra].flat(9).filter(Boolean)); if ('acoes' in o) pe.replaceChildren(...[o.acoes].flat(9).filter(Boolean)); }, fecha(motivo) { if (!aberta) return; aberta = false; solta(); limpaFx(); el.remove(); if (cor) corDoTopo(); if (motivo !== 'mudo') aoFechar?.(motivo); if (volta?.isConnected && !volta.closest('[inert]')) volta.focus({ preventScroll: true }); } }; return j;
}
