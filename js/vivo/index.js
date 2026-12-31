











import { VERSAO } from './versao.js'; import * as cofre from './cofre.js'; import { CASAS } from './casas.js';
export const BASE = new URL('../../arte/vivo/', import.meta.url).href, PRAZO = 6000, DEMORA = 12000;
 
export const demorou = () => navigator.onLine === false ? 'Sem internet. Chega assim que ela voltar.' : 'Chegando. Está demorando um pouco.';
export const GESTOS = ['aceno', 'festa', 'danca', 'bocejo', 'cocegas', 'afago', 'agua', 'mov', 'sono', 'comida', 'mente', 'cuidado'];
export const HORAS = ['amanhecer', 'manha', 'tarde', 'porsol', 'noite', 'madrugada', 'chuva', 'nublado'];
 
export const LUGAR = { eu: [34.5, 23, 31, 51], pet: [22.5, 56, 15, 20], solto: { eu: [39, 6, 48, 84], pet: [13, 58, 27, 34] }, so: { eu: [20, 8, 60, 82], pet: [0, 90, 1, 1] } };
const AVISO = 'lifeup2027:vivo', cfg = { numero: 0, semente: 0, calmo: null, economico: null, forcar: false, semGL: false }, AGUA = new Set(['chuva', 'tempestade']), pouco = matchMedia('(prefers-reduced-motion: reduce)');
export const calmo = () => cfg.calmo ?? pouco.matches, quieta = f => pouco.addEventListener('change', f); cofre.abre(VERSAO);
const no = (q, at = {}, ...f) => { const [t, ...c] = q.split('.'), e = document.createElement(t); if (c.length) e.className = c.join(' '); for (const k in at) if (at[k] != null && at[k] !== false) k in e && typeof at[k] !== 'string' ? e[k] = at[k] : e.setAttribute(k, at[k]); e.append(...f.filter(Boolean)); return e; }, espera = ms => new Promise(ok => setTimeout(ok, ms));

let vestiu; function estilo() { if (vestiu) return; vestiu = 1; const s = no('style'); s.textContent = '.mundo img:not([src]){visibility:hidden}:where(.mundo){position:relative;display:block}:where(.mundo .vivo){position:absolute;inset:0}:where(.mundo .quarto){position:absolute;left:0;top:0;width:100%;height:auto;aspect-ratio:780/860}:where(.mundo button){position:absolute;background:none;border:0;padding:0;margin:0;min-width:44px;min-height:44px;cursor:pointer}:where(.efigie){position:relative;display:block;overflow:hidden}'; document.head.prepend(s); }
 

const nota = () => { try { return localStorage.getItem(AVISO) || ''; } catch { return ''; } }, anota = t => { try { localStorage.setItem(AVISO, t); } catch { } }; let aberta = null;

const emProva = () => { if (cfg.forcar) return true; try { return !!localStorage.getItem(AVISO + '-prova'); } catch { return false; } };
 
const parece = () => !cfg.semGL && typeof WebGL2RenderingContext !== 'undefined' && !recusa(nota()), recusa = a => a.startsWith('nao') && Math.abs(Date.now() - a.slice(4)) < 2592e6;
const IMITA = /swiftshader|llvmpipe|software|basic render/i, conclui = sim => { anota(sim ? 'sim' : 'nao|' + Date.now()); sim ? avisaSw(true) : faxina(); return sim; };

const avisaSw = async sim => { try { const m = await caches.open('lifeup-meta'); await (sim ? m.delete('sem3d') : m.put('sem3d', new Response('1'))); } catch { } };
 
export function aguenta() {
  if (!parece()) return false; if (nota().startsWith('sim')) return true;
  const c = document.createElement('canvas'), g = c.getContext('webgl2', { alpha: true, antialias: false, premultipliedAlpha: true, powerPreference: 'low-power', failIfMajorPerformanceCaveat: !emProva() }), d = g?.getExtension?.('WEBGL_debug_renderer_info'); if (!g || d && !emProva() && IMITA.test(g.getParameter(d.UNMASKED_RENDERER_WEBGL))) return conclui(false); aberta = c; return conclui(true); 
}

const naPlaca = () => { let r = 'nao sei', g = null; try { if (typeof OffscreenCanvas !== 'undefined' && typeof WebGL2RenderingContext !== 'undefined') { g = new OffscreenCanvas(1, 1).getContext('webgl2', { powerPreference: 'low-power', failIfMajorPerformanceCaveat: true }); const d = g?.getExtension('WEBGL_debug_renderer_info'); if (g) r = 'placa ' + (d ? g.getParameter(d.UNMASKED_RENDERER_WEBGL) : ''); } } catch { } postMessage(r); g?.getExtension('WEBGL_lose_context')?.loseContext(); };
let perguntando = null; const pergunta = () => perguntando ??= (async () => {
  if (!parece() || nota().startsWith('sim') || emProva()) return aguenta(); const era = nota(), r = await new Promise(ok => { let w = null, u = ''; const diz = x => { clearTimeout(t); w?.terminate(); URL.revokeObjectURL(u); ok(x); }, t = setTimeout(diz, 4000, 'nao sei'); try { w = new Worker(u = URL.createObjectURL(new Blob([`(${naPlaca})()`], { type: 'text/javascript' }))); w.onmessage = e => diz(e.data); w.onerror = e => { e.preventDefault?.(); diz('nao sei'); }; } catch { diz('nao sei'); } });
  return r === 'nao sei' || nota() !== era ? aguenta() : conclui(!IMITA.test(r));   
})().finally(() => { perguntando = null; });
 
let limpou = null; const faxina = () => { avisaSw(false); return limpou ??= folga().then(cofre.limpa); };
const temHora = h => { const a = nota(); if (a.startsWith('sim') && !a.includes('|' + h)) anota(a + '|' + h); };
let est, ligado = null, porque = null;   
const daRede = e => navigator.onLine === false || !!e && (!!e.rede || /fetch|import/i.test(e.message));
 

export const PECAS_DO_ESTUDIO = 'estudio motor ritmo boneco traduz molde sombreado malha conta esqueleto anima numero ambiente poses figura coisas bicho'.split(' '); let pediu = false, proximo = null;
const adianta = () => { if (!pediu) for (const n of PECAS_DO_ESTUDIO) document.head.append(no('link', { rel: 'modulepreload', href: new URL(n + '.js', import.meta.url).href })); pediu = true; const d = Promise.all(['materiais', 'esqueleto', 'horas', 'traducao', 'luz'].map(n => cofre.certo(BASE + n + '.json', async b => JSON.parse(await b.text())))); d.catch(() => { }); return d; };
export const estudio = () => est ??= pergunta().then(sim => sim ? (d => import('./estudio.js').then(m => m.abre(BASE, cfg, { tela: aberta, calmo, quieta, esquece, emProva, dados: d, proximo: () => proximo })))(adianta()) : null).then(e => ligado = e).catch(e => { porque = e; if (e.message === 'sem webgl2') anota('nao|' + Date.now()); else est = null; return null; });
export function configura(o = {}) { if (Object.keys(o).every(k => cfg[k] === o[k])) return; Object.assign(cfg, o); ligado?.configura(); }
const hash = t => { let a = 2166136261, b = 5381; for (let i = 0; i < t.length; i++) { const c = t.charCodeAt(i); a = Math.imul(a ^ c, 16777619); b = Math.imul(b, 33) ^ c; } return (a >>> 0).toString(36) + (b >>> 0).toString(36); };

const firme = x => Array.isArray(x) ? x.map(firme) : x && typeof x === 'object' ? Object.fromEntries(Object.keys(x).sort().filter(k => x[k] != null && x[k] !== '').map(k => [k, firme(x[k])])) : x;
export const chave = (...l) => hash(JSON.stringify(firme(l)));
const folga = () => new Promise(ok => { const f = () => (window.requestIdleCallback || (g => setTimeout(g, 60)))(() => ok(), { timeout: 900 }); document.hidden ? f() : requestAnimationFrame(() => requestAnimationFrame(f)); });
 
export const cenaDe = ({ id, nivel = 1 } = {}) => { const n = (CASAS[id] || CASAS.quarto).niveis, k = Object.keys(n).map(Number); return n[k.filter(x => x <= nivel).pop() ?? k[0]]; };
 
export const coisasDe = casa => (CASAS[casa?.id] || CASAS.quarto).coisas?.[cenaDe(casa)] || [];
 
export const naCaixa = ([x, y, w, h]) => [-.6 + x * 1.036, -12.6 + y * 1.2565, w * 1.036, h * 1.2565].map(v => +v.toFixed(2));
 
export const quemToca = ([x, y], coisas, [L, A] = [1, 1]) => { let c = null, d = 1e9; for (const q of coisas) { const [a, b, w, h] = naCaixa(q.alvo || q.em), t = Math.hypot(Math.max(a - x, 0, x - a - w) * L, Math.max(b - y, 0, y - b - h) * A); if (t <= d) { c = q; d = t; } } return { c, d }; };
 
export const quarto = (hora = 'manha', casa) => `${BASE}cenas/${typeof casa === 'string' ? casa : cenaDe(casa)}/${HORAS.includes(hora) ? hora : 'manha'}.webp`;
const prontoBicho = id => `${BASE}pronto/bicho-${id || 'caramelo'}.webp`;

const EU = [28.4, 22.6, 44, 53.23], EU_PRONTA = [17.5, 17.9, 66], PET = [18, 56.8, 22.3, 20.2], FIO = ['#231f21', '#54332a', '#7d4b30', '#a87142', '#e6b352', '#efe3c4', '#c9552b', '#8c2f38', '#c3c5d2', '#3f7be0', '#f06aa8', '#3fae78'], TOPO = [.141, .141, .107, .093, .061, .043, .091, .104, .098, .102, .102, .064, .073, 0, .132, .062, .002, .027], semFio = v => `${BASE}pronto/gente-${Math.min(9, Math.max(0, v?.pele ?? 3))}-b.webp`;
 
const tinge = (v, c, ok) => { const k = v?.cabelo ?? 2; if (!(k > 0 && k < 18)) return ok?.(null); const i = no('img', { src: `${BASE}pronto/gente-fio-${k}.webp`, alt: '' }); i.addEventListener('error', () => ok?.(null)); i.addEventListener('load', () => { const x = c.getContext('2d'), w = c.width = i.naturalWidth, a = c.height = i.naturalHeight, tinta = (modo, cor) => { x.globalCompositeOperation = modo; if (cor) { x.fillStyle = cor; x.fillRect(0, 0, w, a); } else x.drawImage(i, 0, 0); }; tinta('source-over', '#000'); tinta('source-over'); tinta('multiply', FIO[v.corCabelo] || FIO[1]); tinta('destination-in'); ok?.(c); }); return c; };
 
let fotoDe = () => null, exataDe = () => null; export const comProntas = (f, exata = exataDe) => { fotoDe = f; exataDe = exata; };   
 
const RECORTE = { corpo: [0, 0, 420, 560], busto: [56, 0, 328, 328], rosto: [88, 14, 268, 268], cabeca: [100, 6, 236, 236] }, DE_FOTO = { corpo: [116, 66, 540, 720], busto: [180, 85, 440, 440], rosto: [220, 72, 360, 360], cabeca: [232, 60, 330, 330] }, emBlob = c => new Promise((ok, nao) => c.toBlob(b => b ? ok(b) : nao(Error('foto')), 'image/webp', .92)), parecidas = new Map(), parecida = (v, tipo) => { const k = [v?.pele, v?.cabelo, v?.corCabelo, tipo].join(); if (!parecidas.has(k)) parecidas.set(k, (async () => { const [, , w, a] = RECORTE[tipo], c = no('canvas'), g = c.getContext('2d'), i = new Image(), foto = fotoDe(v); c.width = w; c.height = a; const [x, y] = RECORTE[tipo]; if (foto) { i.src = foto; const ok = await i.decode().then(() => 1, () => 0); if (ok) { g.drawImage(i, ...DE_FOTO[tipo], 0, 0, w, a); return URL.createObjectURL(await emBlob(c)); } } i.src = semFio(v); await i.decode(); g.drawImage(i, -x, -y); const fio = await new Promise(ok => tinge(v, no('canvas'), ok)); if (fio) g.drawImage(fio, -x, -y); return URL.createObjectURL(await emBlob(c)); })().catch(e => { parecidas.delete(k); throw e; })); return parecidas.get(k); };


const idadeDe = p => p.idade ?? (p.estagio ? Math.min(3, p.estagio) - 1 : 1);

export function cena(alvo, op = {}) {
  estilo(); let o = { hora: 'manha', clima: {}, ...op }, acabou = false, viva = null, parou = false, vez = 0, tem = null, guardado = null, relo = 0; const solto = o.quarto === false || document.documentElement.classList.contains('simples'), onde = solto ? o.camera && o.camera !== 'pet' ? LUGAR.so : LUGAR.solto : { ...LUGAR, ...o.lugar }, idPet = () => o.pet?.id ?? o.pet ?? null; let pode = parece(); if (!pode) faxina();
  const img = no('img.quarto', { alt: '', width: 780, height: 860, decoding: 'async', fetchpriority: 'high', draggable: 'false', hidden: solto && !pode }), dentro = no('div.vivo', {}, img), lugar = (b, [x, y, w, a]) => { b.style.cssText = `left:calc(${x}% + min(0px,(${w}% - 44px)/2));top:calc(${y}% + min(0px,(${a}% - 44px)/2));width:${w}%;height:${a}%`; return b;   };
  const bt = lugar(no('button.eu', { type: 'button', onclick: e => { const q = noPonto(e); if (q && !q.d && /^enf-/.test(q.c.id) && (q.x > 62.5 || q.x > 56 && q.y > 64)) return responde(q.c);   const r = bt.getBoundingClientRect(); o.toque?.({ eu: true, alto: !e.detail || e.clientY < r.top + r.height * .56 }); } }), onde.eu), btPet = lugar(no('button.pet', { type: 'button', onclick: e => { const q = noPonto(e), [x, y, w, a] = onde.pet; q && !q.d && (q.x < x || q.x > x + w || q.y < y || q.y > y + a) ? responde(q.c) : o.toque?.({ pet: idPet() }); } }), onde.pet);
  
  let coisas = [], enf = null; const ditas = new Map(), responde = c => { const n = ditas.get(c.id) ?? 0; ditas.set(c.id, n + 1); viva?.sopra?.(c.id); o.toque({ id: c.id, ...(c.faz && { faz: c.faz }), nome: c.nome, fala: c.fala[n % c.fala.length] }); }, noPonto = e => { if (!e.detail || !coisas.length) return null; const r = caixa.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 100, y = (e.clientY - r.top) / r.height * 100; return { x, y, ...quemToca([x, y], coisas, [r.width, r.height]) }; };
  const objetos = () => (coisas = o.toque && !solto ? [...o.coisas || coisasDe(o.casa), ...enf && o.enfeites?.length ? enf.coisas(cenaDe(o.casa), o.enfeites) : []] : []).map(c => lugar(no('button.coisinha', { type: 'button', tabindex: -1, 'aria-label': c.nome, 'data-id': c.id, onclick: e => responde(noPonto(e)?.c || c) }), naCaixa(c.alvo || c.em))), caixa = no('div.mundo', {}, dentro, ...objetos(), bt, btPet), mobilia = () => { caixa.querySelectorAll('.coisinha').forEach(x => x.remove()); dentro.after(...objetos()); }; if (!o.toque) for (const b of [bt, btPet]) { b.disabled = true; b.tabIndex = -1; } alvo.append(caixa);
  
  if (o.toque && !solto) { const todos = () => [bt, btPet, ...caixa.querySelectorAll('.coisinha')].filter(b => !b.hidden), so = b => { for (const x of todos()) x.tabIndex = x === b ? 0 : -1; }; so(bt); caixa.setAttribute('role', 'group'); caixa.setAttribute('aria-label', 'O quarto. As setas andam entre as coisas dele');
    caixa.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key], l = todos(), i = l.indexOf(e.target); if (!d || i < 0) return; e.preventDefault(); const b = l[(i + d + l.length) % l.length]; so(b); b.focus({ preventScroll: true }); }); }
  
  const recado = no('p.chegando', { role: 'status', hidden: true }); caixa.append(recado); let trocas = 0, desde = 0, relD = 0, olhou = 0; const espia = () => {
    clearTimeout(relD); if (!acabou && viva?.outra) { desde = 0; recado.hidden = true; relD = setTimeout(() => viva?.outra && (tem === 'quarto' || tem === 'espera') && olhou++ < 8 ? capa() : espia(), 1500); return; }   
    if (acabou || !trocas && (viva?.naTela || ['foto', 'recorte', 'pronta', 'reserva', 'vivo'].includes(tem) || tem === 'capa' && (o.coberta || img.complete && img.naturalWidth))) { desde = 0; recado.hidden = true; return; } desde ||= performance.now(); const falta = DEMORA * (trocas ? .5 : 1) - (performance.now() - desde); if (falta > 0) { relD = setTimeout(espia, falta + 20); return; }
    const t = demorou(); if (recado.textContent !== t) recado.textContent = t; recado.hidden = false; relD = setTimeout(espia, 4000);
  };
  const hora = () => { const h = HORAS.includes(o.hora) ? o.hora : 'manha'; return solto && h === 'manha' && document.documentElement.dataset.tema === 'escuro' ? 'estudio' : h; }, pedido = () => { const c = o.clima || {}, pt = o.pet && typeof o.pet === 'object' ? o.pet : { id: o.pet }; return { visual: o.visual || {}, equip: { ...(o.equip || o.visual?.equip) }, pet: pt.id ? { id: pt.id, idade: idadeDe(pt) } : null, ...(pt.id && o.pertences && Object.values(o.pertences).some(Boolean) && { pertences: { ...o.pertences } }), hora: hora(), casa: cenaDe(o.casa), chuva: AGUA.has(c.tipo) && c.fonte !== 'estimado' ? (c.tipo === 'tempestade' ? 1.5 : 1) : o.hora === 'chuva' ? 1 : 0, solto, ...(solto && o.camera && { camera: o.camera }), ...(o.repouso && { repouso: o.repouso }), ...(!solto && o.enfeites?.length && { enfeites: o.enfeites }) }; };
  const chaveDe = p => cofre.FOTO + chave('cena', p.visual, p.equip, p.pet, p.hora, p.chuva > 0, p.solto || p.casa, cfg.numero, cfg.semente, ...(p.camera ? [p.camera] : []), ...(p.repouso ? [p.repouso] : []), ...(p.enfeites ? [p.enfeites.map(e => e.id + e.est)] : []), ...(p.pertences ? [p.pertences] : []));
  function nomes() { btPet.hidden = !idPet(); if (btPet.hidden && btPet.tabIndex === 0 && o.toque) { btPet.tabIndex = -1; bt.tabIndex = 0; } bt.setAttribute('aria-label', o.nome ? `${o.nome}, seu personagem` : 'Seu personagem'); btPet.setAttribute('aria-label', o.nomePet ? `${o.nomePet}, seu pet` : 'Seu pet'); }
  const moro = casa => { if (o.toque && !solto) try { localStorage.setItem('lifeup2027:cena', casa); } catch { } };   
  const fica = x => { tem = x; caixa.dataset.tem = x; if (x === 'vivo') dentro.classList.remove('vindo'); enfeita(); espia(); }, dela = () => tem === 'foto' || tem === 'recorte' || tem === 'pronta', quem = p => chave('quem', p.visual), qualBicho = p => p.pet ? p.pet.id + p.pet.idade : '', tiraParadas = () => dentro.querySelectorAll('.parada').forEach(x => x.remove());
  
  const inteira = e => { if (e.complete === false) { e.style.opacity = 0; e.addEventListener('load', () => { e.style.opacity = ''; }, { once: true }); } }, poe = (e, css) => { e.style.cssText = 'position:absolute;height:auto;' + css; inteira(e); dentro.append(e); return e; }, figura = src => no('img.parada', { alt: '', src, draggable: 'false' }), naCena = ([x, y, w]) => `left:calc(var(--cx,0%) + ${x}% * var(--cw,1));top:calc(var(--cy,0%) + ${y}% * var(--ch,1));width:calc(${w}% * var(--cw,1))`, solta = ([x, y, w, a], k, d = 0) => `left:${x + w / 2 - w * k / 2}%;bottom:${100 - y - a + d}%;width:${w * k}%`, SOMBRA = 'aspect-ratio:3.2;background:radial-gradient(closest-side,rgba(40,24,60,.34),rgba(40,24,60,.16) 55%,transparent)', sombra = (cl, css) => poe(no('span.parada.sombra' + cl), css + ';' + SOMBRA);
  
  const junto = (s, f) => { if (f.complete === false) { s.style.visibility = 'hidden'; for (const q of ['load', 'error']) f.addEventListener(q, () => { s.style.visibility = ''; }, { once: true }); } return f; };
  const poeBicho = () => { const id = idPet(); if (!id) return; const f = figura(prontoBicho(id)); f.classList?.add('o-bicho');   if (solto) return poe(f, o.camera === 'pet' ? 'left:9%;bottom:3%;width:82%'   : solta(onde.pet, 1.7)); const s = sombra('', naCena([21, 71.6, 21])); junto(s, poe(f, naCena(PET))); };
  
  const vaga = () => { if (o.camera === 'pet') return; const v = sombra('.vaga', solto ? solta(onde.eu, .62, 1.5) : naCena([37.5, 70.4, 27])); if (!calmo()) v.animate?.([{ opacity: .35, scale: '.86' }, { opacity: 1, scale: '1' }, { opacity: .35, scale: '.86' }], { duration: 2400, iterations: Infinity, easing: 'ease-in-out' }); };
  
  const elaOuVaga = () => { const pc = o.equip || o.visual?.equip, livre = !solto && !o.repouso, f = livre ? exataDe(o.visual, pc) : null, r = !f && livre ? jaFeito(o.visual, pc) : null; if (!f && !r) { vaga(); return 'quarto'; } const s = f ? sombra('', naCena([37.5, 70.4, 27])) : no('i'), e = junto(s, poe(figura(f || r), naCena(f ? EU_PRONTA : EU))); e.addEventListener('error', () => { if (!e.isConnected) return; e.remove(); s.remove(); vaga(); fica('quarto'); prazo(); }, { once: true }); return 'pronta'; };
  
  
  const vindo = s => { img.style.opacity = s ? 0 : ''; dentro.classList.toggle('vindo', s && !solto); }; vindo(true); img.addEventListener('load', () => { vindo(false); espia(); }); img.addEventListener('error', () => setTimeout(() => { if (img.complete && !img.naturalWidth) dentro.classList.remove('vindo'); }, 80)); const chao = u => { img.src = u; if (!img.complete) setTimeout(() => { if (!img.complete) vindo(true); }, 60); };
  const comReserva = monta => { const e = { hora: hora(), pet: idPet(), solto, casa: cenaDe(o.casa) }; if (o.reserva) o.reserva.poe(dentro, img, e, monta); else monta(); };
  async function capa() {
    const v = ++vez, p = pedido(), q = quarto(p.hora, p.casa); if (o.coberta) return fica('capa'); moro(p.casa); if (!pode) return poeReserva();
    const nova = !p.solto && !nota().includes('|' + p.casa + '/' + p.hora); if (nova && !dela()) { tiraParadas(); chao(q); const eis = elaOuVaga(); if (eis === 'pronta') poeBicho(); fica(eis); }   
    const [f, g, eu, pet] = await Promise.all([cofre.pega(chaveDe(p)), nova || p.solto ? null : cofre.pega(q), cofre.ultima(p.solto ? 'solto-' + (p.camera || '') : 'eu', quem(p) + (p.solto ? qualBicho(p) : '')), p.solto || !p.pet ? null : cofre.ultima('pet', qualBicho(p))]); if (v !== vez || acabou || viva?.naTela) return;
    if (nova && !f && !eu && tem === 'pronta' && dentro.querySelector('.parada:not(.sombra)')) return; tiraParadas(); const url = b => URL.createObjectURL(b); if (f || p.solto && eu) { img.hidden = false; img.src = url(f || eu); return fica('foto'); }
    if (p.solto) { if (o.capa) { chao(o.capa); return fica('capa'); } img.removeAttribute('src'); vaga(); return fica('espera'); }   
    if (!nova || img.src !== q) chao(g ? url(g) : q); if (!eu) { const eis = elaOuVaga(); if (eis === 'pronta') poeBicho(); return fica(eis); }
    const cena1 = b => poe(figura(url(b)), naCena([0, 0, 100])); if (pet) cena1(pet); else poeBicho(); cena1(eu); fica('recorte');
  }
  
  const enfeita = (toque = false) => { if (solto) return; const l = o.enfeites?.length ? o.enfeites : null; if (l && !enf) return void import('./enfeites.js').then(m => { enf = m; if (!acabou) enfeita(true); }).catch(() => { }); if (toque && o.toque) mobilia(); const velhas = [...dentro.querySelectorAll('.enfeite')], quer = l && ['quarto', 'pronta', 'recorte', 'reserva', 'espera'].includes(tem); if (!quer) return velhas.forEach(x => x.remove()); const k = cenaDe(o.casa) + hora() + l.map(e => e.id + e.est); if (velhas.length && velhas[0].dataset.k === k) return; velhas.forEach(x => x.remove()); const f = enf.figuras(cenaDe(o.casa), l, hora(), BASE, naCena); f.forEach(x => { x.dataset.k = k; }); img.after(...f); };
  
  function espero() { if (acabou || viva?.naTela || dela() || tem === 'capa') return; vez++; comReserva(() => { tiraParadas(); if (!solto) chao(quarto(hora(), cenaDe(o.casa))); poeBicho(); vaga(); }); fica('espera'); }
  
  function poeReserva() {
    if (acabou || viva?.naTela) return; vez++; fica('reserva'); if (solto && o.capa) { tiraParadas(); img.hidden = false; img.style.visibility = ''; if (img.src !== new URL(o.capa, document.baseURI).href) chao(o.capa); return; }
    const monta = () => { tiraParadas(); if (!solto) chao(quarto(hora(), cenaDe(o.casa))); poeBicho(); if (o.camera === 'pet') return; const pronta = fotoDe(o.visual); if (pronta) { const f = figura(pronta); if (!solto) junto(sombra('', naCena([37.5, 70.4, 27])), f); f.addEventListener('error', () => { if (f.isConnected) { f.remove(); montada(); } }, { once: true }); return poe(f, solto ? solta(onde.eu, 2.07, -7.1) : naCena(EU_PRONTA)); } montada(); }, montada = () => { const alta = 71 / (.96 - (TOPO[o.visual?.cabelo] ?? .141)), css = !solto ? naCena(EU) : o.cabe ? solta(onde.eu, alta / 72.56, 9.1 - alta * .04)   : solta(onde.eu, 1.35, 5.2), c = no('canvas.parada.fio'), f = poe(figura(semFio(o.visual)), css);
      
      const fio = new Promise(ok => { if (tinge(o.visual, c, ok)) poe(c, css); }), corpo = new Promise(ok => { if (f.complete !== false) return ok(); for (const q of ['load', 'error']) f.addEventListener(q, ok, { once: true }); }); f.style.visibility = c.style.visibility = 'hidden'; Promise.all([fio, corpo]).then(() => { f.style.visibility = c.style.visibility = ''; }); }; if (solto) img.hidden = true; if (solto && o.camera) monta(); else comReserva(monta);
  }
  let trocou = false; img.addEventListener('error', () => { if (solto && o.capa && !o.coberta && ['capa', 'reserva'].includes(tem)) { o.capa = null; return tem === 'reserva' ? poeReserva() : capa(); }   if (tem === 'reserva' || solto || trocou) return; trocou = true; if (!dela()) espero(); chao(quarto(hora())); }); 
  const prazo = () => { clearTimeout(relo); if (!dela()) relo = setTimeout(() => { if (acabou || viva?.naTela || ['reserva', 'espera', 'capa'].includes(tem) && !(tem === 'espera' && solto)) return; if (document.hidden || parou) prazo(); else espero(); }, PRAZO); };
  nomes(); const comCapa = capa(), pronto = comCapa.then(() => img.hidden || !img.src ? null : img.decode?.()).catch(() => { });
  
  let faltaBicho = false, relu = 0, vezes = 0, idas = 0; const denovo = () => { clearTimeout(relu); removeEventListener('online', denovo); if (!acabou && !viva) liga(); }, naoVeio = e => {
    if (acabou) return false; if (!daRede(e)) vezes++; if (!parece() || vezes > 3) { pode = parece(); poeReserva(); } else espero(); if (parece()) { removeEventListener('online', denovo); addEventListener('online', denovo); clearTimeout(relu); relu = setTimeout(denovo, [4000, 12000, 30000, 60000][Math.min(3, idas++)]); } return false;
  };
  const liga = async () => {
    if (!pode || acabou) return false; proximo = pedido(); const e = await estudio();   if (acabou) return false; if (!e) return naoVeio(porque);
    viva = e.cena(dentro, img, pedido(), { chaveDe, quem: p => o.minha?.() === false ? null : quem(p), qualBicho, guarda: dela, semBicho: s => { faltaBicho = s; if (viva?.naTela) { tiraParadas(); if (s) poeBicho(); } }, entra: () => dela() || o.camera || calmo() || (o.repouso && o.repouso !== 'solto') ? null : 'chega', caiu: certa => { if (certa) fica('foto');   else { fica('quarto'); capa(); } prazo(); },   
     
      chegou() { clearTimeout(relo); const antes = tem; o.reserva?.tira?.(dentro, img); tiraParadas(); if (faltaBicho) poeBicho(); if (o.toque && !solto && !o.coberta) { const p = pedido(), q = quarto(p.hora, p.casa); cofre.copia(q).then(() => { temHora(p.casa + '/' + p.hora); temHora(p.hora); }); moro(p.casa); } const ja = ['foto', 'recorte', 'pronta'].includes(antes), g = guardado; guardado = null; if (g && Date.now() - g.t < 5000 && !(g.n === 'aceno' && !ja)) setTimeout(() => acabou || viva.faz(g.n), ja || calmo() ? 0 : 2300); fica('vivo'); } });
    viva.pausa(parou); const deu = await viva.pronta; if (!deu) { const e = viva?.erro; viva?.fim(); viva = null; return naoVeio(e); } vezes = idas = 0; return true;
  };
  const abriu = pronto.then(async () => { if (!pode || acabou) return false; prazo(); await folga(); return liga(); }).catch(naoVeio);
  return {
    el: caixa, get vivo() { return !!viva?.naTela; },   pronto, aoVivo: abriu,
     
    async faz(n) { if (acabou) return; if (viva?.naTela) return viva.faz(n).catch(() => { }); if (tem === 'reserva') return o.reserva?.faz ? o.reserva.faz(n) : espera(900); guardado = { n, t: Date.now() }; return espera(900); },
     
    async bicho(n, op) { if (acabou || !idPet()) return; if (viva?.naTela) return viva.bicho(n, op).catch(() => { }); if (tem === 'reserva' && o.reserva?.bicho) return o.reserva.bicho(n, dentro.querySelector('.o-bicho')); return espera(400); },
    troca(n = {}) {
      const antes = cenaDe(o.casa), cara = () => chaveDe(pedido()) + (o.capa || ''), era = cara(), dono = quem(pedido()); const tinha = JSON.stringify(o.enfeites || []); Object.assign(o, n); nomes(); if (antes !== cenaDe(o.casa)) mobilia(); if (tinha !== JSON.stringify(o.enfeites || [])) enfeita(true);
      
      if (viva && tem !== 'vivo' && tem !== 'reserva' && !o.coberta && era !== cara()) { if (solto && dono !== quem(pedido())) { tiraParadas(); o.capa ? chao(o.capa) : img.removeAttribute('src'); } const esperava = tem === 'espera'; capa().then(() => esperava && !solto ? espero() : prazo()); }
      if (viva) { trocas++; espia(); return viva.troca(pedido()).catch(() => { }).finally(() => { trocas--; espia(); }); } if (tem === 'reserva') poeReserva(); else return capa(); },
      mira(camera) { o.camera = camera; viva?.mira(camera); },   gira(rad, solto) { viva?.gira(rad, solto); }, pausa(sim = true) { parou = sim; caixa.classList.toggle('quieta', sim); viva?.pausa(sim); }, aquece: () => abriu, fim() { acabou = true; vez++; clearTimeout(relo); clearTimeout(relu); clearTimeout(relD); removeEventListener('online', denovo); viva?.fim(); caixa.remove(); },
  };
}

 
const PROP = { corpo: '3/4', busto: '1', rosto: '1', mini: '1', cabeca: '1', bicho: '1', peca: '1' }, feitos = new Map(), esperam = new WeakMap(); let olho;
const MINI = 56;   const observa = (el, f) => { olho ??= new IntersectionObserver(l => { for (const x of l) { const p = esperam.get(x.target); if (!p) continue; p.perto = x.isIntersecting; p.tela = x.boundingClientRect; if (x.isIntersecting) p.f(p); } }, { rootMargin: '240px 60px' }); esperam.set(el, { f, perto: false }); olho.observe(el); }, larga = el => { esperam.delete(el); olho?.unobserve(el); };
 
export const degrau = px => [128, 192, 288, 432, 640].find(d => d >= px * .92) || 640;
 
const semRede = (img, ultima) => {
  img.addEventListener('load', () => { img.style.visibility = ''; if (/^http/.test(img.src) && img.src !== ultima) cofre.copia(img.src); });
  img.addEventListener('error', async () => { const s = img.src; if (s === ultima) { img.style.visibility = 'hidden'; addEventListener('online', () => { if (img.isConnected && img.src === ultima) img.src = ultima; }, { once: true });   return; } const b = /^http/.test(s) && await cofre.pega(s); if (img.src === s) img.src = b ? URL.createObjectURL(b) : ultima; });
};

const devem = new Set(); let relDevem = 0; const cobra = () => { clearTimeout(relDevem); relDevem = 0; for (const p of [...devem]) { devem.delete(p); p.indo = false; if (p.el.isConnected && p.perto) p.f(p); } }, deve = p => { if (!devem.size) addEventListener('online', cobra, { once: true }); devem.add(p); relDevem ||= setTimeout(cobra, 20000); };
 
function efigie(classe, tipo, dados, alt, reserva, { ultima, ja: antes, gente } = {}) {
  estilo(); const img = no('img', { alt: alt || '', draggable: 'false', decoding: 'async' }), el = no('span.efigie' + classe, {}, img); el.style.aspectRatio = PROP[tipo]; if (ultima) semRede(img, ultima); img.style.cssText = 'position:static;display:block;width:100%;height:100%;left:0;top:0;object-fit:contain;object-position:50% 100%;opacity:0'; const base = chave(tipo, dados, cfg.numero, cfg.semente), poe = (u, ja) => { const tinha = img.src; img.src = u; img.style.opacity = 1; if (!ja && !tinha && !calmo()) img.animate?.([{ opacity: 0 }, { opacity: 1 }], { duration: 160, easing: 'ease-out' }); };
  const ja = feitos.get(base), cabeca = tipo === 'busto' || tipo === 'rosto'; if (ja) poe(ja.url, 1);
  const daReserva = p => Promise.resolve(reserva(tipo)).then(u => { if (!p?.pronto) poe(u); }).catch(() => { }); if (ultima && !aguenta()) { poe(reserva(tipo), 1); return el; }   
  observa(el, async p => {
    if (p.indo) return; p.indo = true; p.el = el; if (antes && !img.src) poe(reserva(tipo), 1); if (!gente && !img.src) setTimeout(() => { if (!img.src && el.isConnected) daReserva(p); }, PRAZO);   const falhou = () => { if (!parece()) { larga(el); return daReserva(p); } if (gente) return deve(p);   if (navigator.onLine !== false) p.n = (p.n || 0) + 1; daReserva(p); if (p.n > 6) return larga(el); deve(p); };
    const mini = cabeca && p.tela?.height > 0 && p.tela.height < MINI, onde = base + (mini ? '-mini' : ''), foi = feitos.get(onde), [w, a] = PROP[tipo].split('/').map(Number), r = p.tela, px = Math.max(r.height, r.width * (a || 1) / w) * Math.min(devicePixelRatio || 1, 2.5), d = degrau(px || 288); if (foi) { if (img.src !== foi.url) poe(foi.url, 1); if (foi.d >= d) return larga(el);   } const e = await estudio(); if (!e) return falhou();
    try { const url = await e.retrato({ k: cofre.FOTO + onde + '-' + d, tipo: mini ? 'mini' : tipo, dados, alt: d, larg: Math.round(d * w / (a || 1)), perto: () => p.perto && el.isConnected }); p.pronto = true; poe(url); if (e.devendo.has(url)) return deve(p); const f = feitos.get(onde); if (!f || f.d < d) feitos.set(onde, { url, d }); larga(el); } catch (x) { if (/longe|perdeu/.test(x.message)) p.indo = false; else falhou(); }
  }); return el;
}
 
const jaFeito = (visual, equip) => { for (const pose of ['frente', 'joia', 'feliz', 'vitoria', 'curioso']) { const f = feitos.get(chave('corpo', { ...soVisual(visual, equip), pose }, cfg.numero, cfg.semente)); if (f) return f.url; } return null; };
 
export const esquece = url => { for (const [k, v] of feitos) if (v.url === url) feitos.delete(k); };
const soVisual = (v = {}, e) => { const { equip, ...r } = v || {}; return { visual: r, equip: e || equip || {} }; };
 
export const corpo = (visual, equip, { pose = 'frente', corte = 'corpo', alt, quem } = {}) => efigie({ busto: '.busto', rosto: '.rosto', cabeca: '.rosto' }[corte] || '.inteiro', PROP[corte] ? corte : 'corpo', { ...soVisual(visual, equip), pose, quem }, alt, tipo => parecida(visual, tipo), { gente: true });
export const bicho = (id, { idade = 1, alt } = {}) => efigie('.do-pet', 'bicho', { id: id?.id ?? id, idade: id?.id ? idadeDe(id) : idade, ...(id?.usa?.coleira && { coleira: id.usa.coleira }), ...(id?.foto && { foto: id.foto }) }, alt, () => prontoBicho(id?.id ?? id));
 
export const peca = (id, { visual, alt, ja } = {}) => efigie('.da-peca', 'peca', { id, v: soVisual(visual).visual }, alt, () => `${BASE}pronto/peca-${id}.webp`, { ultima: `${BASE}pronto/peca.webp`, ja, gente: !ja });
 
export async function pronta(id, visual, prazo = 9000) { if (!parece()) return true; const e = await Promise.race([estudio(), espera(prazo)]); if (!parece()) return true; if (!e) return navigator.onLine !== false; return e.pronta(id, soVisual(visual).visual, prazo); }
 
export function ambiente(id, { hora = 'manha', nivel = 1, alt, previa } = {}) { estilo(); const e = no('span.efigie.da-casa' + (previa ? '.previa' : ''), {}, no('img', { alt: alt || '', src: previa ? `${BASE}cenas/${cenaDe({ id, nivel })}/espia.webp` : quarto(hora, { id, nivel }), loading: 'lazy', decoding: 'async', draggable: 'false' })); e.style.aspectRatio = '780/860'; semRede(e.firstChild, previa ? quarto('amanhecer', { id, nivel }) : quarto(hora)); e.firstChild.style.cssText = 'display:block;width:100%;height:100%;object-fit:contain'; return e; }
 
export async function postal(o = {}, W = 1426) {
  const H = Math.round(W * 860 / 780), c = no('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'), hora = HORAS.includes(o.hora) ? o.hora : 'manha', cl = o.clima || {}, pt = o.pet && typeof o.pet === 'object' ? o.pet : { id: o.pet }, e = await estudio(); let nao = porque;
  if (e) try { x.putImageData(await e.postal({ ...soVisual(o.visual, o.equip), pet: pt.id ? { id: pt.id, idade: idadeDe(pt) } : null, ...(pt.id && o.pertences && Object.values(o.pertences).some(Boolean) && { pertences: { ...o.pertences } }), hora, casa: cenaDe(o.casa), enfeites: o.enfeites?.length ? o.enfeites : null, pose: o.pose, solto: !!o.solto, chuva: AGUA.has(cl.tipo) && cl.fonte !== 'estimado' ? 1 : hora === 'chuva' ? 1 : 0 }, W, H), 0, 0); return c; } catch (x) { nao = x; console.warn('postal:', x.message); }
  const poe = async (src, [l, t, w, a], k, desce = 0) => { const i = new Image(); i.src = src; await i.decode(); if (!l && !t && w === 100) return x.drawImage(i, 0, 0, W, H); const w2 = W * w / 100 * k, h2 = w2 * i.naturalHeight / i.naturalWidth; x.drawImage(i, W * (l + w / 2) / 100 - w2 / 2, H * (t + a + desce) / 100 - h2, w2, h2); }, L = o.solto ? LUGAR.solto : LUGAR; x.imageSmoothingQuality = 'high';
  if (!o.solto) await poe(quarto(hora, o.casa), [0, 0, 100, 100], 1); if (pt.id) await (o.solto ? poe(prontoBicho(pt.id), L.pet, 1.45, 2) : poe(prontoBicho(pt.id), PET, 1)).catch(() => { }); const foto = parece() && !o.solto && await cofre.ultima('eu', chave('quem', o.visual || {})); if (foto) { x.drawImage(await createImageBitmap(foto), 0, 0, W, H); return c; } if (parece()) throw Object.assign(Error('sem ela'), { rede: daRede(nao) });
  
  const pronta = exataDe(o.visual, o.equip) || fotoDe(o.visual), eis = pronta && await new Promise(ok => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = pronta; });
  if (eis) { const w = W * (o.solto ? L.eu[2] * 2.07 : EU_PRONTA[2]) / 100, a = w * eis.naturalHeight / eis.naturalWidth; if (!o.solto) { const [sx, sy, sw] = [37.5, 70.4, 27].map((v, i) => v * (i === 1 ? H : W) / 100), sa = sw / 3.2, g = x.createRadialGradient(0, 0, 0, 0, 0, sw / 2); g.addColorStop(0, 'rgba(40,24,60,.34)'); g.addColorStop(.55, 'rgba(40,24,60,.16)'); g.addColorStop(1, 'rgba(40,24,60,0)'); x.save(); x.translate(sx + sw / 2, sy + sa / 2); x.scale(1, sa / sw); x.fillStyle = g; x.fillRect(-sw / 2, -sw / 2, sw, sw); x.restore(); } x.drawImage(eis, ...(o.solto ? [W * (L.eu[0] + L.eu[2] / 2) / 100 - w / 2, H * (L.eu[1] + L.eu[3] + 7.1) / 100 - a] : [W * EU_PRONTA[0] / 100, H * EU_PRONTA[1] / 100]), w, a); return c; }
  const [E, k, d] = o.solto ? [L.eu, 1.35, -5.2] : [EU, 1, 0], fio = await new Promise(ok => tinge(o.visual, no('canvas'), ok)); await poe(semFio(o.visual), E, k, d); if (fio) { const w = W * E[2] / 100 * k, a = w * fio.height / fio.width; x.drawImage(fio, W * (E[0] + E[2] / 2) / 100 - w / 2, H * (E[1] + E[3] + d) / 100 - a, w, a); } return c;
}

if (parece() && !nota().startsWith('sim') && !emProva()) pergunta();
