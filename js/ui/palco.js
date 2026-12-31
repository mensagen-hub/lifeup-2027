



import * as V from '../vivo/index.js';
import * as A from './provisorio.js';
import { h, calmo, prefs, tapado, aviso } from './base.js';
import { som } from './som.js';
import { ITEM } from '../arte/catalogo.js';
import { J, vestido, resumo, mostrado } from './app.js';
import { CASAS } from '../vivo/casas.js';
import { brilho } from './brilho.js';
import { estilo } from './estilo.js';
import { VISUAIS, fotoParecida, fotoPronta } from './visuais.js';

const NO_AR = new Set(['efeito', 'moldura', 'festa', 'entrada']), fotoExata = (v, equip) => { if (!v || Object.entries(equip || {}).some(([s, id]) => id && !NO_AR.has(s))) return null; const i = VISUAIS.findIndex(x => Object.keys(x.v).every(k => String(x.v[k]) === String(v[k]))); return i < 0 ? null : fotoPronta(i, 'palco'); };
V.comProntas(fotoParecida, fotoExata);
 
export const igualNaFoto = (v, equip) => !!fotoExata(v, equip);

export const GESTOS = V.GESTOS;
 
const casa = () => ({ id: J.s && mostrado().cenario || 'quarto', nivel: J.s ? resumo().nivel : 1 });
 
export const casaPronta = id => id in CASAS;
const NS = 'http://www.w3.org/2000/svg', no = (t, at, ...f) => { const e = document.createElementNS(NS, t); for (const k in at) e.setAttribute(k, at[k]); e.append(...f); return e; };
const inteiro = t => { let n = 7; for (const c of String(t)) n = Math.imul(n ^ c.charCodeAt(0), 16777619) >>> 0; return n; }, eu = () => V.configura({ semente: inteiro(J.s?.id || ''), calmo: prefs.calmo || null });
 
const chove = () => { const g = no('g', {}); for (let i = 0; i < 16; i++) { const x = 4 + i * 37 % 92, y = i * 53 % 190 - 30; g.append(no('path', { d: `M${x} ${y}l-5 22`, stroke: '#fff', 'stroke-width': 2.4, 'stroke-linecap': 'round', opacity: .75 })); } return no('svg', { class: 'chuva', viewBox: '0 0 90 160', preserveAspectRatio: 'none', 'aria-hidden': 'true' }, g); };

const MACIO = 'derrete .9s ease-in-out', BALANCA = 'gangorra .3s ease-in-out 3 alternate', RESPOSTA = { carinho: MACIO, dormir: MACIO, deitar: MACIO, sentar: MACIO, foto: MACIO, banho: BALANCA, escovar: BALANCA, dancar: BALANCA, girar: BALANCA, equilibrar: BALANCA, passear: BALANCA };
 
export function cena(alvo, op = {}) {
  eu(); let o = { clima: {}, ...op }, serie = 0, mimo = null, achado = null; const veste = n => ({ ...n, casa: n.casa || casa(), equip: n.equip ?? (n.visual && !igual(n.visual) ? {} : vestido()) });
  const reserva = {
    
    poe(viva, foto, { solto, casa: onde }, monta) {
      viva.querySelectorAll('.chuva').forEach(x => x.remove()); monta(); if (!solto) foto.addEventListener('error', () => { foto.src = V.quarto(o.hora); }, { once: true });   
      if (!solto && /^(quarto|ape)/.test(onde) && ['chuva', 'tempestade'].includes(o.clima?.tipo) && o.clima.fonte !== 'estimado') foto.after(chove());
    },
    tira(viva) { mimo?.remove(); mimo = null; viva.className = 'vivo'; viva.querySelectorAll('.chuva').forEach(x => x.remove()); },
    async faz(nome) {
      const g = A.GESTOS[nome]; if (!g) return; const [jeito, ms, leva, sobe] = g, v = ++serie; mimo?.remove(); mimo = null; viva.className = 'vivo';
      if (!calmo()) { void viva.offsetWidth; viva.classList.add('g-' + jeito); if (leva) { const m = mimo = h('img.mimo' + (sobe ? '.sobe' : ''), { alt: '', src: A.coisa(leva) }); c.el.append(m); setTimeout(() => m.remove(), 1350); } }
      await new Promise(ok => setTimeout(ok, ms)); if (v === serie) viva.className = 'vivo';
    },
    
    async bicho(nome, el) { if (!el) return; if (calmo()) return void await new Promise(ok => setTimeout(ok, 200)); el.style.animation = 'none'; void el.offsetWidth; el.style.animation = RESPOSTA[nome] || 'pula .42s ease-out 2'; await new Promise(ok => setTimeout(ok, 900)); el.style.animation = ''; },
  };
  const semPet = ({ pet, ...e } = {}) => JSON.stringify(e), minha = () => !o.repouso && igual(o.visual) && semPet(veste(o).equip) === semPet(vestido()), c = V.cena(alvo, { ...veste(o), lugar: A.LUGAR, reserva, minha }), viva = c.el.querySelector('.vivo');
  const pote = () => { if (o.achado && !achado) viva.append(achado = h('img.achado', { alt: '', src: A.coisa('pote') })); else if (!o.achado && achado) { achado.remove(); achado = null; } }; pote();
  
  const enfeita = () => { const id = o.quarto === false ? null : veste(o).equip?.efeito, tem = c.el.querySelector(':scope > .brilho'); if (tem?.dataset.efeito === id) return; tem?.remove(); if (!id) return; const [x, y, w, a] = A.LUGAR.eu, b = brilho(id); b.style.cssText = `position:absolute;left:${x - 3}%;top:${y - 3}%;width:${w + 6}%;height:${a + 3}%;overflow:visible;pointer-events:none`; c.el.append(b); estilo('pecas'); }; enfeita();
  
  let quieta = false; const descansa = () => c.pausa(quieta || c.el.isConnected && tapado(c.el)); addEventListener('camadas', descansa); descansa();
  return { el: c.el, pronto: c.pronto, aoVivo: c.aoVivo, faz: c.faz, bicho: c.bicho, mira: c.mira, gira: c.gira, pausa(sim = true) { quieta = sim; descansa(); }, fim() { removeEventListener('camadas', descansa); c.fim(); }, troca(n) { eu(); Object.assign(o, n); pote(); enfeita(); return c.troca(veste(o)); } };
}

 
const igual = v => !v || v === J.s?.visual || JSON.stringify(v) === JSON.stringify(J.s?.visual);
export const corpo = (visual, equip, op = {}) => { eu(); return igual(visual) ? V.corpo(visual || J.s?.visual, equip ?? vestido(), op) : V.corpo(visual, equip || {}, { quem: { numero: inteiro(JSON.stringify(visual)) % 999 + 1, semente: inteiro(JSON.stringify(visual)) }, ...op }); };
export const bicho = (id, op) => V.bicho(id, op), ambiente = (id, op) => V.ambiente(id, { nivel: resumo().nivel, ...op });
 
export const postal = (o = {}, largura) => { eu(); return V.postal({ visual: J.s?.visual, equip: vestido(), casa: casa(), ...o }, largura); };
 
export const veste3d = () => V.aguenta();
 
export function quemDemora(lugar) {
  const p = h('p.chegando', { role: 'status', hidden: true }); let desde = performance.now(); const r = setInterval(() => {
    const falta = [...lugar.querySelectorAll('.efigie img')].some(i => !i.getAttribute('src')); if (!falta || document.hidden) { desde = performance.now(); p.hidden = true; return; } if (performance.now() - desde < V.DEMORA) return;
    const t = V.demorou(); if (p.textContent !== t) p.textContent = t; if (p.parentNode !== lugar) lugar.append(p); p.hidden = false; }, 1500); return () => clearInterval(r);
}
 
export const coisa = (id, { alt = '' } = {}) => h('img', { src: A.coisa(id), alt, decoding: 'async', draggable: false });
 
export const pronta = id => ['cenario', 'efeito', 'moldura', 'pose', 'festa', 'entrada', 'olhos', undefined].includes(ITEM[id]?.slot) ? Promise.resolve(true) : V.pronta(id, J.s?.visual);
 
export async function chegaram(ids, bt, texto = 'Essa peça precisa de internet na primeira vez.') { const r = setTimeout(() => bt?.setAttribute('aria-busy', 'true'), 250), ok = (await Promise.all([ids].flat().filter(Boolean).map(pronta))).every(Boolean); clearTimeout(r); bt?.removeAttribute('aria-busy'); if (!ok) { som('nao'); aviso(texto, { tipo: 'ruim' }); } return ok; }
const NELA = new Set(['cabelo', 'olhos', 'pose', 'festa', 'entrada']);   
 
export function peca(id, { alt = '', visual = J.s?.visual } = {}) {
  const { slot } = ITEM[id] || {}; if (slot === 'cenario') return ambiente(id, { alt }); if (slot !== 'efeito' && slot !== 'moldura') { eu(); return V.peca(id, { alt, visual, ja: !NELA.has(slot) }); }
  const e = corpo(visual, undefined, { alt, corte: slot === 'moldura' ? 'rosto' : 'corpo' }); e.classList.add('da-peca'); if (slot === 'efeito') e.append(brilho(id)); else { e.classList.add('com-moldura'); e.style.cssText += ';' + brilho.cores(id); } return e;
}
