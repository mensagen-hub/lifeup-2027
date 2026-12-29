


import { h, $, calmo, espera } from './base.js';
import { coisa } from './palco.js';
import { nivelDe } from '../jogo/regras.js';

export const VOO = 940, ESPERA = 200, SOMA = 1500, CALMA = 900, POUSO = VOO + ESPERA, LIDA = 900;   
const suave = t => t < .5 ? (2 * t) ** 2.2 / 2 : 1 - (2 - 2 * t) ** 2.2 / 2;

 
const CURTA = { 'de bônus do dia': 'de bônus' };



export function placarDeXP({ xp, semHoje, rosto, aoPousar, aoTocar }) {
  const nv = h('span.n'), conta = h('b'), de = document.createTextNode(''), falta = h('span.f'), soma = h('span.soma', { 'aria-hidden': 'true' }), barra = h('span.barra', h('span.trilho', h('i.hoje'), h('i.era')));
    const el = h(aoTocar ? 'button.nivel' : 'div.nivel', aoTocar ? { 'data-foco': 'xp', tabindex: '-1', onclick: aoTocar } : { role: 'img' }, nv, h('span.x', conta, de), barra, falta, soma), noAr = new Map();
  let antes = null, contagem = 0, giro = 0, somado = 0, origem = '', relSoma = 0, camada = null, relSubiu = 0, proxima = 0, lida = 0;   
  const pousado = () => xp() - [...noAr.values()].reduce((t, v) => t + v.xp, 0), enche = p => barra.style.setProperty('--p', Math.round(p * 10) / 10);

  function escreve(r) {
    const era = nivelDe(semHoje()); nv.textContent = `Nível ${r.nivel}`; de.textContent = `/${r.total} XP`; falta.replaceChildren(`Faltam ${r.falta} XP`, h('span.longe', ` para o nível ${r.nivel + 1}`)); barra.style.setProperty('--p0', era.nivel === r.nivel ? Math.round(era.pct * 1000) / 10 : 0);
    el.setAttribute('aria-label', `Nível ${r.nivel}. ${r.atual} de ${r.total} XP. Faltam ${r.falta} XP para o nível ${r.nivel + 1}.${aoTocar ? ' Ver evolução' : ''}`);
  }
   
  function placar(ja) {
    const total = pousado(), r = nivelDe(total), a = antes; if (a && a.xpTotal === total && !ja) return; antes = { ...r, xpTotal: total }; const vez = ++giro; cancelAnimationFrame(contagem); clearTimeout(relSubiu);
    if (ja || calmo() || !a || document.hidden) { escreve(r); conta.textContent = r.atual; enche(r.pct * 100); return; }
    
    if (r.nivel > a.nivel) { enche(100); conta.textContent = a.total; relSubiu = setTimeout(() => { if (vez !== giro) return; barra.classList.add('seca'); enche(0); void barra.offsetWidth; barra.classList.remove('seca'); escreve(r); conta.textContent = r.atual; enche(r.pct * 100); }, 760); return; }
    escreve(r); enche(r.pct * 100); const t0 = performance.now(), n0 = a.nivel === r.nivel ? a.atual : r.atual, passo = t => { const k = Math.min(1, Math.max(0, (t - t0) / 520)); conta.textContent = Math.round(n0 + (r.atual - n0) * (1 - (1 - k) ** 3)); if (k < 1) contagem = requestAnimationFrame(passo); }; contagem = requestAnimationFrame(passo);
  }
   
  const ponta = e => e.getBoundingClientRect().right, apertou = () => Math.max(ponta(soma), ponta(conta.parentNode)) > ponta(el) + 1 || falta.offsetHeight > nv.offsetHeight * 1.6;
  function entrou(n, de = '') { clearTimeout(relSoma); somado = relSoma && de === origem ? somado + n : n; origem = de; soma.textContent = `+${somado} XP${de && ' ' + de}`; if (de && CURTA[de] && apertou()) soma.textContent = `+${somado} XP ${CURTA[de]}`; el.classList.remove('somando'); void soma.offsetWidth; el.classList.add('somando'); relSoma = setTimeout(cala, SOMA); }
  function cala() { clearTimeout(relSoma); relSoma = somado = 0; el.classList.remove('somando'); soma.textContent = ''; }
  const ceu = () => camada ??= (() => { const c = h('div.voo', { 'aria-hidden': 'true' }); $('#jogo').append(c); return c; })(), semCeu = () => { if (camada && !camada.childElementCount) { camada.remove(); camada = null; } };

  function voa(id, quanto, saida, evento, de = '') {
    noAr.get(id)?.cai(); const a = saida?.getBoundingClientRect(), b = barra.getBoundingClientRect(); if (calmo() || document.hidden || !a?.width || !b.width) { placar(); entrou(quanto, de); aoPousar?.(); return; }
    
    const voo = ceu(), base = voo.getBoundingClientRect(), T = 30, chega = nivelDe(pousado() + quanto), x0 = a.left + a.width / 2 - base.left, y0 = a.top + a.height * .4 - base.top, x2 = b.left - base.left + b.width * (chega.nivel > (antes?.nivel ?? 0) ? 1 : chega.pct), y2 = b.top + b.height / 2 - base.top, y1 = y0 + (y2 - y0) * .5, reta = (x0 + x2) / 2;
    const borda = x => Math.min(base.width - T * .6, Math.max(T * .6, x)), arco = x1 => t => [borda((1 - t) ** 2 * x0 + 2 * (1 - t) * t * x1 + t * t * x2), (1 - t) ** 2 * y0 + 2 * (1 - t) * t * y1 + t * t * y2], eu = rosto?.()?.getBoundingClientRect();
    const custo = c => { if (!eu?.width) return 0; const l = eu.left - base.left - T / 2, r = eu.right - base.left + T / 2, tp = eu.top - base.top - T / 2, bx = eu.top - base.top + eu.height * .6; let n = 0; for (let i = 1; i < 24; i++) { const [x, y] = c(suave(i / 24)); if (x > l && x < r && y > tp && y < bx) n++; } return n; };
    const curva = [60, -60, 130, -130, 220, -220, 330, -330, 460, -460].map(d => arco(reta + d)).reduce((m, c) => { const n = custo(c); return !m || n < m.n ? { c, n } : m; }, null).c, lado = x2 > x0 ? 1 : -1;
    const quadros = (d, op, gira) => Array.from({ length: 21 }, (_, i) => { const t = suave(i / 20), [x, y] = curva(t), nasce = Math.min(1, i / 3); return { offset: i / 20, transform: `translate(${x - d / 2}px, ${y - d / 2}px) rotate(${gira ? lado * (t * 200 - 20) : 0}deg) scale(${(.3 + .7 * nasce) * (1 + .22 * Math.sin(Math.PI * t) - .45 * t ** 5)})`, opacity: i === 20 ? 0 : op * nasce }; });
    const estrela = coisa('xp'), pecas = [estrela], anims = []; estrela.className = 'estrela'; voo.append(estrela); anims.push(estrela.animate(quadros(T, 1, true), { duration: VOO, delay: ESPERA, fill: 'both' }));
    [9, 7, 5].forEach((d, i) => { const f = h('i.faisca'); f.style.width = f.style.height = d + 'px'; voo.prepend(f); pecas.push(f); anims.push(f.animate(quadros(d, .8 - i * .18), { duration: VOO, delay: ESPERA + 42 * (i + 1), fill: 'both' })); });
    let vivo = true; const cai = () => { if (!vivo) return false; vivo = false; clearTimeout(rel); for (const x of anims) x.cancel(); for (const x of pecas) x.remove(); noAr.delete(id); semCeu(); return true; };
    const pousa = () => { if (!cai()) return; placar(); entrou(quanto, de); barra.classList.remove('brilha'); void barra.offsetWidth; barra.classList.add('brilha'); aoPousar?.(); }, rel = setTimeout(pousa, POUSO + 350); anims[0].onfinish = pousa; noAr.set(id, { xp: quanto, evento, cai, pousa });
  }
   
  function premia(id, origens, saida, evento) {
    const agora = performance.now(); let sai = Math.max(proxima, agora + (calmo() ? CALMA : VOO)); if (!Array.isArray(origens)) origens = [[origens, 'de prêmio']]; origens.forEach(([quanto, de], i) => { const k = `${id}:premio${i}`; noAr.get(k)?.cai(); const t = setTimeout(() => { noAr.delete(k); voa(k, quanto, saida, evento, de); }, sai - agora), solta = () => { clearTimeout(t); return noAr.delete(k); }; noAr.set(k, { xp: quanto, evento, cai: solta, pousa() { if (solta()) { placar(); entrou(quanto, de); } } }); lida = sai + (calmo() ? 0 : POUSO) + LIDA; sai += LIDA; }); proxima = sai;
  }
   
  const ateLer = () => noAr.size || relSoma ? Math.max(0, lida - performance.now()) : 0;
  const pousaTudo = () => { proxima = lida = 0; for (const v of [...noAr.values()]) v.pousa(); };
   
  function some(tem) { let caiu = false; for (const v of [...noAr.values()]) if (v.evento && !tem(v.evento)) { v.cai(); caiu = true; } if (caiu) { proxima = lida = 0; cala(); } return caiu; }
  const escondeu = () => document.hidden && pousaTudo(); addEventListener('resize', pousaTudo); document.addEventListener('visibilitychange', escondeu);
  return { el, barra, placar, voa, premia, ateLer, pousaTudo, some, cala, noAr: () => noAr.size, fim() { removeEventListener('resize', pousaTudo); document.removeEventListener('visibilitychange', escondeu); for (const v of [...noAr.values()]) v.cai(); cancelAnimationFrame(contagem); clearTimeout(relSubiu); clearTimeout(relSoma); camada?.remove(); camada = null; } };
}

 
export function papelada(lugar, casa) {
  if (calmo() || document.hidden) return; lugar.querySelector('.papeis')?.remove(); const cx = h('div.papeis', { 'aria-hidden': 'true' }); lugar.append(cx); const L = cx.getBoundingClientRect(), M = casa.getBoundingClientRect(), cor = ['agua-v', 'mov-v', 'sono-v', 'comida-v', 'mente-v', 'cuidado-v', 'ouro-hoje'], x0 = M.left - L.left, y0 = M.top - L.top;
  let r = 11; const n = () => (r = r * 16807 % 2147483647) / 2147483647;
  for (let i = 0; i < 28; i++) { const p = h('i'), w = 5 + n() * 5, x = x0 + n() * M.width, y = y0 + M.height * (.45 + n() * .5); p.style.cssText = `width:${w}px;height:${w * (.6 + n() * .8)}px;background:var(--${cor[i % 7]})`; cx.append(p);
    p.animate([{ transform: `translate(${x}px, ${y0 - 12}px) rotate(0)`, opacity: 0 }, { offset: .08, opacity: 1 }, { offset: .8, opacity: 1 }, { transform: `translate(${x + (n() - .5) * 60}px, ${y}px) rotate(${(n() - .5) * 700}deg)`, opacity: 0 }], { duration: 1200 + n() * 500, delay: n() * 260, easing: 'cubic-bezier(.3, .4, .5, 1)', fill: 'both' }); }
  setTimeout(() => cx.remove(), 2000);
}
