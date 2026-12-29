

const NS = 'http://www.w3.org/2000/svg', ALTO = 745;
 
const L = {
  L: ['M72 0V745H208V120H527V0Z', 72, 527], I: ['M72 0V745H208V0Z', 72, 208], F: ['M72 0V745H569V625H208V419H524V299H208V0Z', 72, 569], E: ['M72 0V745H568V625H208V434H548V314H208V120H568V0Z', 72, 568],
  P: ['M72 0V745H350Q426 745 484.5 718Q543 691 576 638Q609 585 609 510.5Q609 436 575.5 383.5Q542 331 484 303Q426 275 350 275H208V0ZM208 395H352Q389 395 416 409.5Q443 424 458 450Q473 476 473 510Q473 545 458 571Q443 597 416 611Q389 625 352 625H208Z', 72, 609],
  2: ['M46 0V103L248 315Q308 377 340.5 414.5Q373 452 386.5 479Q400 506 400 534Q400 582 370 608.5Q340 635 294 635Q247 635 211.5 608Q176 581 161 528L41 565Q53 623 90 666.5Q127 710 180.5 733.5Q234 757 294 757Q366 757 420.5 731Q475 705 505.5 658Q536 611 536 548Q536 508 521 469.5Q506 431 476 390Q446 349 398 299L223 115H546V0Z', 41, 546],
  0: ['M355 -12Q265 -12 198 36.5Q131 85 93.5 171.5Q56 258 56 373Q56 489 93.5 575Q131 661 197.5 709Q264 757 354 757Q444 757 510.500 709Q577 661 615 574.5Q653 488 653 373Q653 258 615.500 171.5Q578 85 511 36.5Q444 -12 355 -12ZM355 112Q406 112 442 143.5Q478 175 497.5 233.5Q517 292 517 373Q517 454 497.5 512.5Q478 571 441.5 602.5Q405 634 354 634Q303 634 267 602.5Q231 571 211.5 512.5Q192 454 192 373Q192 293 211.5 234.5Q231 176 267.5 144Q304 112 355 112Z', 56, 653],
  7: ['M73 0 382 630H31V745H525V630L223 0Z', 31, 525],
};
const el = (n, at, ...f) => { const e = document.createElementNS(NS, n); for (const [k, v] of Object.entries(at)) e.setAttribute(k, v); e.append(...f); return e; }, r = v => Math.round(v * 10) / 10;
 
const pisca = (x, { S = 181, w = 574, topo = 362, olho = 108, cy = 578, sobe = [508, 636], risco = 96, meio = 102, abre = 88 } = {}) => { const b = x + w, R = w / 2, q = R - S, c = R - 16; return [
  el('path', { class: 'boca', d: `M${x} ${topo}V${c}A${R} ${R} 0 0 1 ${b} ${c}V${topo}H${b - S}V${c}A${q} ${q} 0 0 0 ${x + S} ${c}V${topo}Z`, fill: 'var(--t)' }), el('circle', { class: 'olho-e', cx: x + (S === 181 ? 98 : S / 2 + 8), cy, r: olho, fill: 'var(--t)' }),
  el('path', { class: 'olho-d', d: `M${b - meio - abre} ${sobe[0]}L${b - meio} ${sobe[1]}L${b - meio + abre} ${sobe[0]}`, fill: 'none', stroke: 'var(--o)', 'stroke-width': risco, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })]; };
const U = 600, noU = { S: 142, w: U, topo: 430, olho: 88, cy: 657, sobe: [588, 700], risco: 84, meio: 84, abre: 84 };
 
const escreve = (s, x, vao = 74, cor = 'var(--t)') => { const o = []; for (const c of s) { const [d, a, b] = L[c]; o.push(el('path', { transform: `translate(${r(x - a)})`, d, fill: cor })); x += b - a + vao; } return [o, x - vao]; };
const svg = (caixa, classe, nome, ...f) => el('svg', { viewBox: caixa, class: 'marca ' + classe, ...(nome ? { role: 'img', 'aria-label': nome } : { 'aria-hidden': 'true' }) }, el('g', { transform: 'scale(1 -1)' }, ...f));
const nome = ano => ano ? 'LIFE UP 2027' : 'LIFE UP';
 
export const simbolo = (nome = '') => svg('-30 -710 650 740', 'simbolo', nome, ...pisca(0));
 
export function deitado({ comAno = true } = {}) {
  const [a, x] = escreve('LIFE', 0), u = x + 210, [p, fim] = escreve('P', u + U + 74), [n, f] = comAno ? escreve('2027', fim + 210, 52, 'var(--a, var(--t))') : [[], fim];
  return svg(`0 ${-ALTO - 15} ${r(f)} ${ALTO + 30}`, 'deitado', nome(comAno), ...a, ...pisca(u, noU), ...p, ...n);
}
 
export function empilhado({ comAno = true } = {}) {
  const [a, w] = escreve('LIFE', 0), [p, fp] = escreve('P', U + 90), k = w / fp, chao = -(ALTO * k + 120), [n, fn] = escreve('2027', 0, 60, 'var(--a, var(--t))'), j = w / fn * .5, pe = comAno ? chao - 130 - ALTO * j : chao;
  return svg(`-14 ${-ALTO - 15} ${r(w + 28)} ${r(ALTO - pe + 45)}`, 'empilhado', nome(comAno), ...a, el('g', { transform: `translate(0 ${r(chao)}) scale(${r(k * 1000) / 1000})` }, ...pisca(0, noU), ...p), ...(comAno ? [el('g', { transform: `translate(0 ${r(pe)}) scale(${r(j * 1000) / 1000})` }, ...n)] : []));
}
