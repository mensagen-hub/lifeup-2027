// Palco: a pessoa e o pet em pixel sobre um cenário liso. Guia: docs/BASE.md
// Três camadas que não se atrapalham: o fundo (canvas liso, pintado só quando muda), as nuvens (andam sozinhas, por transform)
// e a gente (canvas de pixel do tamanho de quem está nele, repintado só quando o desenho muda).
import { Tela, SETA } from '../mundo/tela.js';
import { ITEM, PACOTE } from '../arte/catalogo.js';
import { guardada, calmo, h, troca, temaAgora, aoMudarTema } from './base.js';
import { pegaCena, pegaPet } from './acervo.js';
import { pegaPeca, pecasJa } from './vestuario.js';
import { quem, quadro, adianta, aquece, passos, aoChegar, temTabela, TABELA, carregaBoneco, bonecoJa } from './atelie.js';
export { carregaBoneco };

/* ---------- retratos parados ---------- */
export const vestir = (equip = {}) => pecasJa(equip);
/** Na hora, para quem já esperou carregaBoneco(). Devolve imagem 96x156 com os pés em (48, 152). */
export function boneco(visual, equip, op = {}) { const B = bonecoJa(); if (!B) throw Error('Espere carregaBoneco() antes de pedir boneco()'); return guardada('p' + JSON.stringify([visual, equip, op]), () => B.personagem(visual, vestir(equip), op)); }
/** Canvas que se preenche sozinho. corte = [x, y, w, h] dentro do 96x156; padrão: corpo todo.
    moldura = id: o canvas cresce BORDA de cada lado e a moldura entra em volta. fundo = cor ou lista de cores, de cima para baixo. */
export const BORDA = 12;
export function retrato(visual, equip = {}, { esc = 2, corte = [0, 0, 96, 156], luz, moldura, fundo, ...op } = {}) {
  const [x, y, w, H] = corte, m = moldura ? BORDA : 0, W = w + m * 2, A = H + m * 2, c = h('canvas.pixel', { width: W, height: A, 'aria-hidden': 'true', style: `width:${W * esc}px;height:${A * esc}px` }), g = quem(visual, equip), o = { anim: 'parado', quadro: 0, giro: .2, luz, ...op };
  const pinta = async q => { let t = new Tela(w, H); if (fundo) { const L = [fundo].flat(); L.forEach((k, i) => t.ret(0, Math.round(i * H / L.length), w, Math.ceil(H / L.length) + 1, k)); } t.cola(q, 48 + q.x - x, 152 + q.y - y); const mostra = im => { const v = new Tela(W, A); v.cola(im, (W - im.w) >> 1, (A - im.h) >> 1); c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(v.p.buffer), W, A), 0, 0); }; mostra(t); if (moldura) mostra(await emoldura(t, moldura)); }, q0 = quadro(g, o);
  if (q0) pinta(q0); else { const solta = aoChegar(() => { const q = quadro(g, o, false); if (q) { solta(); pinta(q); } }); setTimeout(solta, 20000); } return c;
}
/** Põe a moldura em volta da imagem. Devolve imagem nova, maior em `borda` de cada lado; sem arte ainda, devolve a mesma. */
export async function emoldura(im, id, t = 0) { const p = await pegaPeca(id); if (!p?.pinta) return im; const b = p.borda ?? BORDA, v = new Tela(im.w + b * 2, im.h + b * 2); v.cola(im, b, b); try { p.pinta(v, 0, 0, v.w, v.h, t); } catch (e) { console.warn(e); return im; } return v; }
export const ROSTO = [18, 22, 60, 60], BUSTO = [14, 20, 68, 88];

/* ---------- um relógio só para todos os palcos ---------- */
const vivos = new Set(); let gira = false, ultR = 0, lerdo = 0, eco = false, pesado = 0, calmaria = 0, desde = 0, voltas = 0;
export const economico = () => eco;
export const poupa = v => { eco = v; };
const relogio = () => performance.now() / 1000;
function bate(ms) {
  if (!vivos.size) { gira = false; return; } requestAnimationFrame(bate); if (document.hidden) { ultR = 0; return; }
  // quadro atrasando sem parar = aparelho cansado: a gente passa a mexer na metade do ritmo. A abertura não conta; se melhorar, volta (até três vezes)
  if (ultR) { const d = Math.min(200, ms - ultR); lerdo = lerdo * .97 + d * .03; const mal = lerdo > 46 || pesado > 13, bem = lerdo < 24 && pesado < 7; if (ms < calmaria) lerdo = pesado = 0; else if (eco ? bem : mal) { if (!(eco && voltas > 2) && ms - (desde ||= ms) > (eco ? 6000 : 1500)) { eco = !eco; voltas += !eco; desde = 0; } } else desde = 0; } ultR = ms;
  for (const p of vivos) { const passo = p.agitado ? eco ? 48 : 30 : 40; if (ms - p.ult >= passo && p.visivel && p.el.isConnected && !p.pausa) { p.ult = ms - (ms - p.ult < passo * 2 ? (ms - p.ult) % passo : 0); const a = performance.now(); p.pinta(relogio()); pesado = pesado * .95 + (performance.now() - a) * .05; } }
}
const GESTOS = ['aceno', 'pensa', 'joia', 'celular', 'boceja', 'paz', 'relaxa', 'cruzado', 'toca'];
const semente = o => { let n = 7; for (const c of JSON.stringify(o)) n = Math.imul(n ^ c.charCodeAt(0), 16777619) >>> 0; return n; };

export class Palco {
  /* op: { cena, ctx, chao, topo, cheio, esc, x, visual, equip, pet: { id, estagio } | null, semPersonagem, vivo, gira, volta, toque: fn(alvo, x, y), acessivel }
     chao = px de CSS dos pés até a base (padrão: o do cenário). topo = px livres acima da cabeça. cheio = quanto da altura a pessoa pode ocupar (0 a 1).
     esc = px de CSS por ponto de arte; sem ela, o maior que cabe, sempre em número inteiro de pontos da tela. x = lugar dos pés, de 0 a 1.
     gira = arrastar de lado roda. volta = solta e ele volta a olhar para frente. folga = nome antigo de chao, em meio px. */
  constructor(el, { esc, chao, folga, topo = 12, cheio = .84, maior = 3, x, cena = 'simples', ctx = {}, visual = {}, equip = {}, pet, semPersonagem, gira: gi = false, volta = true, toque, vivo = true, acessivel = false } = {}) {
    Object.assign(this, { el, escFixa: esc, chao: chao ?? (folga != null ? folga * 2 : null), topo, cheio, maior, fx: x, id: cena, ctx, sem: semPersonagem, gi, volta, toque, acessivel, x: 0, base: 'parado', fila: [], ult: 0, visivel: true, pausa: false, giro: 0, vel: 0, tira: 0, calma: vivo, eq: {}, v: {}, turma: [], faiscas: [], esc: 1 });
    this.fundo = h('canvas.fundo'); this.atras = h('div.cenario', { 'aria-hidden': 'true' }, this.fundo); this.cv = h('canvas.arte.gente', { 'aria-hidden': 'true' }); el.prepend(this.atras, this.cv); this.c = this.cv.getContext('2d'); this.t0 = relogio(); this.proxGesto = this.t0 + 7 + Math.random() * 6; this.olho = [0, 0]; this.pronto = new Promise(ok => { this._ok = ok; });
    this.veste(visual, equip, pet); this.ro = new ResizeObserver(() => this.mede()); this.ro.observe(el); this.mede();
    this.io = new IntersectionObserver(e => { this.visivel = e.at(-1).isIntersecting; }); this.io.observe(el); this.soltaTema = aoMudarTema(() => this.monta());
    this.dedos(); vivos.add(this); if (!gira) { gira = true; ultR = 0; calmaria = performance.now() + 4000; requestAnimationFrame(bate); }
  }

  /* ---------- montagem ---------- */
  mede() { const w = this.el.clientWidth, H = this.el.clientHeight; if (!w || !H || (w === this.cw && H === this.ch)) return; this.cw = w; this.ch = H; this.monta(); }
  /** px de CSS por ponto de arte: inteiro na tela de verdade, senão os pontos saem de tamanhos diferentes */
  escala(chao) { if (this.escFixa) return this.escFixa; const d = devicePixelRatio || 1; return Math.max(1, Math.floor(Math.min((this.ch - chao - this.topo) / 128, this.ch * this.cheio / 126, this.cw / 118, this.maior) * d + .02)) / d; }
  async monta() {
    if (!this.cw) return; const vez = this.vez = (this.vez || 0) + 1, X = this.ctx, papel = getComputedStyle(this.el).getPropertyValue('--fundo').trim(); let c; try { c = await pegaCena(this.id); } catch (e) { console.warn(e); return; } if (vez !== this.vez || this.acabou) return;
    const w = this.cw, H = this.ch, base = c.chao ?? 34, chao = this.chao ?? base, esc = this.esc = this.escala(chao), ctx = this.ctxC = { ...X, hora: X.hora ?? 14, clima: { tipo: 'sol', ...X.clima }, tema: temaAgora(), papel, calmo: calmo() }, alto = H - chao + base; this.W = Math.ceil(w / esc); this.H = Math.ceil(H / esc);
    // fundo: a cena termina onde o chão dela manda; se os pés subiram, embaixo sobra página
    const f = this.fundo, dd = Math.min(2, devicePixelRatio || 1), g = f.getContext('2d'); f.width = Math.round(w * dd); f.height = Math.round(H * dd); f.style.cssText = `width:${w}px;height:${H}px`; g.setTransform(dd, 0, 0, dd, 0, 0); g.fillStyle = papel || '#fff'; g.fillRect(0, 0, w, H);
    try { this.luz = c.luz(ctx); c.fundo(g, w, alto, ctx); } catch (e) { console.error('cenário', c.id, e); this.luz ||= { ambiente: '#eef3ff', chave: { x: -.45, y: .75, z: .5, cor: '#fffaf0' }, borda: null }; } this.el.dataset.texto = c.texto?.(ctx) || 'escuro';
    const solto = [], poe = (n, k) => { const v = h('canvas'), q = v.getContext('2d'); v.width = Math.ceil(n.w * dd); v.height = Math.ceil((n.h + (k || 0)) * dd); v.style.cssText = `width:${n.w}px;height:${n.h + (k || 0)}px`; q.scale(dd, dd); n.desenha(q); if (k) { q.translate(0, k); n.desenha(q); } return v; };
    let nuv = []; try { nuv = c.nuvens?.(ctx, w, alto) || []; } catch (e) { console.error(e); }
    for (const n of nuv) { const cai = n.eixo === 'y', v = poe(n, cai ? n.passo : 0), anda = n.segundos && !calmo(); let e = v;
      if (cai) { e = h('div', { style: `left:${n.x}px;top:${n.y}px;width:${n.w}px;height:${n.h}px;overflow:hidden` }, v); if (anda) v.animate([{ transform: `translate3d(0,${-n.passo}px,0)` }, { transform: 'translate3d(0,0,0)' }], { duration: n.segundos * 1000, iterations: Infinity }); }
      else { v.style.top = n.y + 'px'; if (anda) v.animate([{ transform: `translate3d(${-n.w}px,0,0)` }, { transform: `translate3d(${w}px,0,0)` }], { duration: n.segundos * 1000, iterations: Infinity, delay: -(n.x + n.w) / (w + n.w) * n.segundos * 1000 }); else v.style.transform = `translate3d(${n.x}px,0,0)`; } solto.push(e); }
    let objs = []; try { objs = this.sem === 'so' ? [] : (c.objetos?.(ctx, w, alto) || []).slice(0, 2); } catch (e) { console.error(e); }
    const y = Math.round((H - chao) / esc), x = Math.round(this.W * (this.fx ?? c.x ?? (this.petId && !this.semPet ? .47 : .5))), toques = [];
    for (const o of objs) { const i = o.imagem, v = i && h('canvas.arte'); if (v) { v.width = i.w; v.height = i.h; v.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(i.p.buffer.slice(i.p.byteOffset, i.p.byteOffset + i.p.byteLength)), i.w, i.h), 0, 0); const X0 = Math.round(o.x / esc - i.w / 2), Y0 = Math.round(o.y / esc - i.h); v.style.cssText = `width:${i.w * esc}px;height:${i.h * esc}px;transform:translate3d(${X0 * esc}px,${Y0 * esc}px,0)`; solto.push(v); if (o.toque) toques.push({ id: o.id, nome: o.nome, x: X0, y: Y0, w: i.w, h: i.h, toque: o.toque }); } }
    this.atras.replaceChildren(f, ...solto); this.cena = c; this.vazia = this.sem || c.semGente; const longe = this.petLonge ?? c.pet ?? Math.min(48, this.W - x - 24);
    this.m = { x, y, lugares: { pet: [x + longe, y + 3] }, toques, vagas: [] }; this.sinal = null; this.jan = null; if (this.acessivel) this.botoes(); this.montada = true; this.pinta(relogio()); if (this.im0 || this.vazia) this._ok(); this.aoMontar?.();
  }
  /** Troca cena, hora ou clima. Só repinta se algo mudou de verdade. */
  muda(cena, ctx = this.ctx) { const k = JSON.stringify([cena?.id ?? cena, Math.floor((ctx.hora ?? 0) * 2), ctx.clima?.tipo, ctx.mes, ctx.evento, ctx.nivel, ctx.simples]); this.ctx = ctx; if (k === this.k) return; this.k = k; this.id = cena; return this.monta(); }
  /** Troca de cenário com a antiga sumindo por cima */
  async vira(cena, ctx) { const v = h('canvas.fundo'), f = this.fundo; v.width = f.width; v.height = f.height; v.getContext('2d').drawImage(f, 0, 0); v.style.cssText = f.style.cssText; await this.muda(cena, ctx); if (calmo()) return; this.atras.append(v); await v.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 320, easing: 'ease-in-out' }).finished.catch(() => {}); v.remove(); }
  /** Cor do alto da cena, para a barra do celular */
  corTopo() { try { const [r, g, b] = this.fundo.getContext('2d').getImageData(this.fundo.width >> 1, 2, 1, 1).data; return `rgb(${r},${g},${b})`; } catch { return null; } }
  /** visual e { slot: id }. pet: id, { id, estagio } ou null; sem o terceiro argumento vale o do equip */
  veste(visual, equip = {}, pet) {
    this.v = visual || {}; this.eq = equip || {}; this.g = quem(this.v, this.eq); this.sorte = semente(this.v); const id = pet === null ? null : pet?.id ?? pet ?? this.eq.pet; this.petOp = pet?.id ? pet : { estagio: 1 };
    if (id !== this.petId) { this.petId = id; this.bicho = null; if (id) pegaPet(id).then(p => { if (this.petId === id) { this.bicho = p; this.item = p && ITEM[id]; } }); } this.item = id ? ITEM[id] : null;
    this.ganchos = []; this.corpo = null; this.vivo = false; for (const [s, i] of Object.entries(this.eq)) if (typeof i === 'string' && !['pet', 'cenario'].includes(s)) pegaPeca(i).then(p => { if (p?.vivo && this.eq[s] === i) this.vivo = true; if (p && this.eq[s] === i && (p.atras || p.frente?.length > 2)) carregaBoneco().then(B => { if (this.eq[s] !== i) return; this.corpo ??= B.boneco(this.v, {}); this.ganchos.push(p); }); });
    const ps = ITEM[this.eq.pose]?.anim; if (ps && this.base === 'parado') this.descanso = ps; else this.descanso = null; this.sinal = null; if (this.m) this.pinta(relogio());
  }
  /** Sobe ou desce os pés quando o que cobre a parte de baixo muda de altura. Em px de CSS. */
  pousa(chao) { chao = Math.round(chao); if (chao === this.chao) return; this.chao = chao; this.monta(); }
  pes(folga) { this.pousa(folga * 2); }   // nome antigo, em meio px

  /* ---------- gestos ---------- */
  /** Toca uma animação e volta ao repouso. Devolve promessa do fim. */
  faz(anim, seg, ex) { seg ??= Math.max(1, (TABELA.QUADROS[anim] || 8) / (TABELA.RITMO[anim] || 10) * (TABELA.UMA.includes(anim) ? 1 : 2)); const f = { anim, seg, ex, fim: null }; for (const v of this.fila) v.ok?.(); this.fila = [f]; adianta(this.g, { anim, de: this.de(anim), giro: this.anguloJa(), luz: this.luz, ex }); this.adia(); return new Promise(ok => { f.ok = ok; setTimeout(ok, seg * 1000 + 1500); }); }
  /** Passos da animação para 12 trocas por segundo */
  de(anim) { return eco || calmo() ? undefined : passos(anim); }
  depois(anim, seg = 1.3, ex) { this.fila.push({ anim, seg, ex, fim: null }); }
  adia() { this.proxGesto = relogio() + 15 + Math.random() * 10; }
  /** Entrada em cena: a do item vestido no slot entrada, ou os pixels se juntando */
  async entra(id = this.eq.entrada) { const p = id && await pegaPeca(id); return this.encena(p) || this.faz(p?.anim || 'surge'); }
  /** Comemoração: a do slot festa, ou uma que combine */
  async comemora(anim, seg = 2.1, ex) { const id = this.eq.festa, p = id && await pegaPeca(id); this.animaPet('festa', (p?.dur || seg) + .4); return this.encena(p) || this.faz(p?.anim || anim || ['festa', 'vitoria', 'danca', 'pulo'][Math.random() * 4 | 0], seg, ex); }
  /** Subida de nível: a do pacote vestido (festa.nivel) ou a da casa */
  async sobe(nivel) { const p = this.eq.festa && await pegaPeca(this.eq.festa); this.animaPet('nivel', (p?.nivel?.dur || 2.4) + .6); return this.encena(p?.nivel || NIVEL, { nivel }); }
  // peça com roteiro(T, o) e gente(k): ver docs/PACOTE-CODIGO.md. Com movimento reduzido fica só a pose.
  encena(p, mais = {}) { if (!p?.roteiro && !p?.gente) return null; const dur = p.dur || 1.8, anim = p.anim || 'parado'; if (calmo()) return this.faz(anim === 'parado' ? 'joia' : anim, dur); this.peca = { p, mais, dur, ini: null }; return this.faz(anim, dur); }
  /** Veste sem mexer no save: pacote inteiro ou lista de ids, com pet e ambiente. prova(null) desfaz. */
  prova(o) {
    this.antes ??= { v: this.v, eq: this.eq, pet: this.petId ? { id: this.petId, ...this.petOp } : null, cena: this.id }; const a = this.antes; if (!o) { this.antes = null; this.veste(a.v, a.eq, a.pet); this.muda(a.cena); return; }
    const ids = typeof o === 'string' && PACOTE[o] ? PACOTE[o].itens : [o].flat(), eq = { ...a.eq }; let pet = a.pet, cena = a.cena; for (const i of ids) { const c = ITEM[i]; if (!c) continue; if (c.slot === 'pet') pet = { id: i, estagio: 1 }; else if (c.slot === 'cenario') cena = i; else eq[c.slot] = i; } this.veste(a.v, eq, pet); if (cena !== this.id) this.muda(cena);
  }
  animaPet(anim, seg = 2) { this.petAnim = { anim, ate: relogio() + seg }; }
  /** giro em radianos; 0 = de frente (três quartos) */
  viraPara(g) { this.giro = g; this.vel = 0; this.tira = Infinity; }
  anguloJa() { return .2 + this.giro; }
  agora(t) { const f = this.fila[0]; if (!f) return null; if (f.fim === null) { if (t - (f.pediu ??= t) < 2 && !quadro(this.g, { anim: f.anim, de: this.de(f.anim), quadro: 0, giro: this.anguloJa(), luz: this.luz, ex: f.ex })) return null; f.ini = t; f.fim = t + f.seg; } if (t > f.fim) { this.fila.shift(); f.ok?.(); return this.agora(t); } return f; }

  /* ---------- pintura ---------- */
  // janela: o pedaço da cena, em pontos de arte, que o canvas da gente cobre. Cresce quando alguém não cabe e fica.
  cobre(x0, y0, x1, y1) {
    const j = this.jan; if (j && x0 >= j.x && y0 >= j.y && x1 <= j.x + j.w && y1 <= j.y + j.h) return false; const q = 12; if (j) { x0 = Math.min(x0, j.x); y0 = Math.min(y0, j.y); x1 = Math.max(x1, j.x + j.w); y1 = Math.max(y1, j.y + j.h); }
    x0 = Math.max(0, x0 - q); y0 = Math.max(0, y0 - q); x1 = Math.min(this.W, x1 + q); y1 = Math.min(this.H, y1 + q); if (x1 <= x0 || y1 <= y0) return false; if (j && x0 === j.x && y0 === j.y && x1 === j.x + j.w && y1 === j.y + j.h) return false;
    const w = x1 - x0, H = y1 - y0; this.jan = { x: x0, y: y0, w, h: H }; this.T = new Tela(w, H); this.im = new ImageData(new Uint8ClampedArray(this.T.p.buffer), w, H); this.cv.width = w; this.cv.height = H; this.cv.style.cssText = `width:${w * this.esc}px;height:${H * this.esc}px;transform:translate3d(${x0 * this.esc}px,${y0 * this.esc}px,0)`; return true;
  }
  pinta(ta) {
    const { m } = this; if (!m || this.acabou) return; const lento = calmo(), { x, y } = m, L = [], X = x + this.x; let falta = false;
    const pc = this.peca; if (pc && pc.ini === null) pc.ini = ta; if (pc && (lento || ta - pc.ini > pc.dur)) this.peca = null; const kp = this.peca ? (ta - pc.ini) / pc.dur : 0; let G = null; if (this.peca?.p.gente) try { G = this.peca.p.gente(kp) || null; } catch (er) { console.warn(er); this.peca = null; }
    if (!this.vazia) {
      const f = this.agora(ta), anim = G?.anim || f?.anim || (this.base !== 'parado' ? this.base : this.descanso || 'parado'), n = TABELA.QUADROS[anim] || 8, de = this.de(anim), np = de || n, ritmo = (TABELA.RITMO[anim] || 10) * np / n * (eco ? .75 : 1), uma = TABELA.UMA.includes(anim), i = Math.floor((ta - (G?.anim ? pc.ini : f?.ini ?? 0)) * ritmo), q = lento ? Math.min(2, n - 1) : uma && (f || G) ? Math.min(np - 1, i) : i % np;
      if (!lento && this.calma && !f) this.vida(ta); this.rodopio(ta); const o = { anim, de, quadro: q, giro: this.anguloJa() + (G?.giro || 0), luz: this.luz, ex: f?.ex, gole: this.corpo?.gole || 0, t: this.vivo && !lento ? Math.floor(ta * 6) % 30 / 6 : 0, pisca: !lento && ((ta + this.sorte % 5) % 3.7 < .15 || ta % 9.1 > 8.96), olhar: !f && (this.olho[0] || this.olho[1]) ? this.olho : undefined };
      const im = quadro(this.g, o) || quadro(this.g, { ...o, pisca: false, olhar: undefined }, false); if (im) this.im0 = im; else falta = true; this.op = { ...o, quadro: Math.floor(q * n / np) };
      if (this.im0 && !G?.some) { const g = G && (G.corte ?? 1) < 1 || G?.dissolve > 0 ? parte(this.im0, G.corte ?? 1, G.dissolve || 0) : this.im0; if (g.w) L.push({ im: g, x: X + Math.round(G?.dx || 0), y: y + Math.round(G?.dy || 0), eu: 1, alto: -(G?.dy || 0), sr: 23 }); }
    }
    for (const [j, a] of this.turma.entries()) { const an = a.anim || 'parado', ga = a.g ??= quem(a.visual, a.equip), de = this.de(an), np = de || TABELA.QUADROS[an] || 8, r = (TABELA.RITMO[an] || 8) * np / (TABELA.QUADROS[an] || 8), qa = quadro(ga, { anim: an, de, quadro: lento ? 0 : Math.floor(ta * r + j * 5) % np, giro: a.giro ?? .2, luz: this.luz }) || a.im; if (qa) { a.im = qa; L.push({ im: a.vago ? vago(qa) : qa, x: a.x, y: a.y ?? y, vago: a.vago, turma: j, sr: a.vago ? 0 : 23 }); } else falta = true; }
    if (this.bicho && !this.semPet) this.pintaPet(L, ta, lento);
    // efeito vestido, peça tocando e faísca pintam onde quiserem: aí o canvas cobre a cena toda
    const ganchos = this.ganchos.filter(i => i.atras || i.frente), solta = this.peca?.p.roteiro || ganchos.length || this.faiscas.length || this.adorno; this.agitado = !!(this.peca || this.faiscas.length);
    const sinal = this.agitado ? null : L.map(g => `${idDe(g.im)},${g.x},${g.y}`).join('|') + (ganchos.length && !lento ? Math.floor(ta * 15) : ''); if (sinal !== null && sinal === this.sinal && this.jan) { if (this.im0 && !falta) this._ok(); return; } this.sinal = sinal;
    L.sort((a, b) => a.y - b.y || !!a.eu - !!b.eu); this.gente = L;
    if (solta) this.cobre(0, 0, this.W, this.H); else if (L.length) this.cobre(Math.min(...L.map(g => Math.min(g.x - g.sr, g.x + g.im.x))), Math.min(...L.map(g => g.y + g.im.y)), Math.max(...L.map(g => Math.max(g.x + g.sr, g.x + g.im.x + g.im.w))), Math.max(...L.map(g => Math.max(g.y + 4, g.y + g.im.y + g.im.h)))); const { T, jan } = this; if (!T || !jan) return; T.p.fill(0);
    const ox = jan.x, oy = jan.y, rot = fase => { if (this.peca?.p.roteiro) try { this.peca.p.roteiro(T, { fase, k: kp, t: ta - pc.ini, x: X - ox, y: y - oy, luz: this.luz, palco: this, ...pc.mais }); } catch (er) { console.warn(er); this.peca = null; } }, noite = temaAgora() === 'escuro' || this.el.dataset.texto === 'claro';
    for (const g of L) if (g.im.w && g.sr) sombra(T, g.x - ox, g.y - oy, Math.round(g.sr * (g.alto > 0 ? Math.max(.5, 1 - g.alto / 60) : 1)), noite);
    rot('atras'); const B = this.corpo, eu = L.find(g => g.eu), gancho = (k, i) => { if (!eu) return; try { i[k](T, eu.x - ox, eu.y - oy, lento ? .5 : ta, B, { ...this.op, luz: this.luz }); } catch (er) { console.warn(er); i[k] = null; } }; for (const i of ganchos) if (i.atras) gancho('atras', i);
    for (const g of L) cola(T, g.im, g.x + g.im.x - ox, g.y + g.im.y - oy);
    for (const i of ganchos) if (i.frente) gancho('frente', i); rot('frente'); this.brilhos(T, ta, ox, oy);
    this.c.putImageData(this.im, 0, 0); if (this.adorno) this.c.drawImage(this.adorno.c, X + this.adorno.x - ox, y + 6 - this.adorno.c.height - oy); if (this.montada && !falta) this._ok();
  }
  // repouso: olha para um lado de vez em quando e, a cada 15 a 25 s, um gesto que é só dele
  vida(t) {
    if (t > (this.proxOlho || 0)) { this.olho = this.olho[0] ? [0, 0] : [Math.random() < .5 ? -1 : 1, 0]; this.proxOlho = t + (this.olho[0] ? .9 + Math.random() : 3 + Math.random() * 5); }
    if (t > this.proxGesto) { this.adia(); if (Math.abs(this.giro) < .3) this.faz(this.gestos?.[Math.random() * this.gestos.length | 0] || GESTOS[(this.sorte + (Math.random() * 3 | 0) * 2) % GESTOS.length], undefined); this.aoGesto?.(); }
  }
  rodopio(t) { if (this.arrasta) return; if (Math.abs(this.vel) > .002) { this.giro += this.vel; this.vel *= .9; this.tira = t + 1.6; } else if (this.volta && this.giro && t > this.tira) { this.giro = Math.atan2(Math.sin(this.giro), Math.cos(this.giro)) * .8; if (Math.abs(this.giro) < .06) this.giro = 0; } }
  pintaPet(L, t, lento) {
    const [x0, y0] = this.m.lugares.pet, a = this.petAnim && t < this.petAnim.ate ? this.petAnim.anim : null, h = this.ctx.hora, noite = h >= 22.5 || h < 5.5, anim = a || (noite && !this.mexeuPet ? 'dorme' : 'parado'), r = a ? 12 : 8, k = lento ? 0 : Math.floor(t * r);
    if (this.kp !== k + anim || !this.imPet || this.luzPet !== this.luz) { this.kp = k + anim; this.luzPet = this.luz; const P = this.TP ??= new Tela(150, 130); P.limpa(); this.bicho.pinta(P, 75, 112, { anim, t: k / r, estagio: this.petOp.estagio || 1, luz: this.luz, giro: x0 > this.m.x ? -.35 : .35 }); const n = apara(P, 75, 112); if (!igual(n, this.imPet)) this.imPet = n; }
    if (this.imPet.w) L.push({ im: this.imPet, x: x0, y: y0, pet: this.petId, alto: 0, sr: Math.min(16, Math.round(this.imPet.w * .36)) });
  }
  brilhos(T, t, ox, oy) { if (!this.faiscas.length) return; this.faiscas = this.faiscas.filter(f => { const k = (t - f.t) / f.d; if (k >= 1) return false; if (k < 0) return true; T.ret(f.x + f.vx * k - ox, f.y + f.vy * k + (f.g || 0) * k * k - oy, k > .6 ? 1 : 2, k > .6 ? 1 : 2, f.c); return true; }); }
  /** Faíscas em px de arte, dentro da cena */
  faisca(x, y, cores = ['#FFE29A', '#FFCB47', '#FFF3D3'], n = 7) { if (calmo()) return; const t = relogio(); for (let i = 0; i < n; i++) { const a = i / n * 6.283 + Math.random(), v = 9 + Math.random() * 10; this.faiscas.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: 8, t, d: .3 + Math.random() * .25, c: cores[i % cores.length] }); } }

  /* ---------- toque ---------- */
  dedos() {
    const el = this.el; if (!this.gi && !this.toque) return; el.style.touchAction = 'pan-y'; let x0 = null, y0, ux, foi = false, ut = 0; const livre = e => !e.target.closest('button,a,input') || e.target.closest('.objeto');
    this.ouve = [['pointerdown', e => { if (!livre(e) || e.button) return; x0 = ux = e.clientX; y0 = e.clientY; foi = false; ut = performance.now(); }],
      ['pointermove', e => { if (x0 === null || !this.gi) return; if (!foi && Math.abs(e.clientX - x0) > 9 && Math.abs(e.clientX - x0) > Math.abs(e.clientY - y0)) { foi = this.arrasta = true; try { el.setPointerCapture(e.pointerId); } catch {} } if (foi) { const d = (e.clientX - ux) * .022; this.giro += d; this.vel = this.vel * .5 + d * .5; ux = e.clientX; this.adia(); } }],
      ['pointerup', e => { if (x0 === null) return; const tap = !foi && Math.hypot(e.clientX - x0, e.clientY - y0) < 12 && performance.now() - ut < 700; x0 = null; this.arrasta = false; this.tira = relogio() + 1.6; if (tap && this.toque) { const a = this.toca(e.clientX, e.clientY); if (a) this.toque(a, e.clientX, e.clientY); } }],
      ['pointercancel', () => { x0 = null; this.arrasta = false; this.tira = relogio() + 1; }]]; for (const [n, f] of this.ouve) el.addEventListener(n, f);
  }
  /** Coordenadas da página. Devolve { eu, alto } | { pet } | { turma } | { id, nome, fala } | null, e já aciona o objeto da cena. */
  toca(X, Y) {
    const r = this.el.getBoundingClientRect(), x = Math.floor((X - r.left) / this.esc), y = Math.floor((Y - r.top) / this.esc); if (!this.m) return null; this.adia();
    for (const g of [...(this.gente || [])].reverse()) if (pega(g, x, y)) { if (g.pet) { this.mexeuPet = true; this.animaPet('carinho', 2.2); return { pet: g.pet }; } if (g.eu) return { eu: 1, alto: y < g.y + g.im.y + g.im.h * .36 }; return { turma: g.turma }; }
    let alvo = null, d0 = 1e9; for (const o of this.m.toques || []) { const lado = 44 / this.esc, fx = Math.max(0, lado - o.w) / 2, fy = Math.max(0, lado - o.h) / 2; if (x < o.x - fx || x > o.x + o.w + fx || y < o.y - fy || y > o.y + o.h + fy) continue; const d = o.w * o.h; if (d < d0) { d0 = d; alvo = o; } } return alvo && this.aciona(alvo);
  }
  aciona(o) { const f = o.toque.faz ? o.toque.faz() : o.toque.fala; return { id: o.id, nome: o.nome, item: o.toque.item || undefined, fala: Array.isArray(f) ? f[Math.random() * f.length | 0] : f || null }; }
  /** Deixa poses prontas nas folgas, para elas começarem lisas: p.aquece(['vitoria', 'joia']) */
  aquece(poses) { aquece(this.g, poses.map(anim => ({ anim, de: this.de(anim), giro: this.anguloJa(), luz: this.luz }))); }
  // os mesmos alvos, para teclado e leitor de tela: botões transparentes no lugar de cada coisa
  botoes() {
    const e = this.esc, z = (o, nome, faz) => h('button.objeto', { 'aria-label': nome, 'data-foco': nome, style: `left:${Math.round(o.x * e)}px;top:${Math.round(o.y * e)}px;width:${Math.round(o.w * e)}px;height:${Math.round(o.h * e)}px`, onclick: ev => { if (ev.detail) return; const a = faz(); if (a) this.toque?.(a, ...this.centro(o)); } }), { x, y } = this.m;
    this.caixaBotoes ??= this.el.appendChild(h('div.objetos', { role: 'group', 'aria-label': 'Coisas do cenário' })); troca(this.caixaBotoes, !this.vazia && z({ x: x - 24, y: y - 126, w: 48, h: 128 }, 'Brincar com o personagem', () => ({ eu: 1 })), this.petId && !this.semPet && z({ x: this.m.lugares.pet[0] - 18, y: this.m.lugares.pet[1] - 36, w: 36, h: 38 }, 'Fazer carinho no pet', () => { this.animaPet('carinho'); return { pet: this.petId }; }), (this.m.toques || []).map(o => z(o, o.nome, () => this.aciona(o))));
  }
  centro(o) { const r = this.el.getBoundingClientRect(); return [r.left + (o.x + o.w / 2) * this.esc, r.top + (o.y + o.h / 2) * this.esc]; }
  /** Alturas em px de CSS, contadas do topo do palco. O topo da cabeça já conta chapéu. */
  cabeca() { return this.m ? (this.m.y + (this.im0?.y ?? -126)) * this.esc : 60; }
  /** Ponto do boneco em px do #jogo, para lançar ficha e partículas: 'peito', 'cabeca', 'pes' */
  ponto(q = 'peito') { const r = this.el.getBoundingClientRect(), j = document.getElementById('jogo').getBoundingClientRect(), m = this.m || { x: this.W / 2, y: this.H - 30 }; return [r.left - j.left + (m.x + this.x) * this.esc, r.top - j.top + (m.y + { peito: -66, cabeca: -104, pes: -2 }[q]) * this.esc]; }
  fim() { this.acabou = true; vivos.delete(this); this.ro.disconnect(); this.io.disconnect(); for (const [n, f] of this.ouve || []) this.el.removeEventListener(n, f); this.soltaTema(); this.caixaBotoes?.remove(); this.atras.remove(); this.cv.remove(); }
}
temTabela.then(() => { for (const p of vivos) p.ult = 0; });

/* ---------- pixels ---------- */
function cola(T, g, X, Y) { const x0 = Math.max(0, -X), x1 = Math.min(g.w, T.w - X), y0 = Math.max(0, -Y), y1 = Math.min(g.h, T.h - Y); for (let y = y0; y < y1; y++) for (let x = x0, i = y * g.w + x0, j = (y + Y) * T.w + X + x0; x < x1; x++, i++, j++) { const v = g.p[i]; if (v) T.p[j] = v; } }
function apara(P, px, py) { let a = P.w, b = -1, c = P.h, d = -1; for (let y = 0, i = 0; y < P.h; y++) for (let x = 0; x < P.w; x++, i++) if (P.p[i]) { if (x < a) a = x; if (x > b) b = x; if (y < c) c = y; if (y > d) d = y; } if (b < a) return { w: 0, h: 0, x: 0, y: 0, p: new Uint32Array(0) }; const g = P.pedaco(a, c, b - a + 1, d - c + 1); return { w: g.w, h: g.h, p: g.p, x: a - px, y: c - py }; }
const ids = new WeakMap(); let prox = 1; const idDe = o => { let i = ids.get(o); if (!i) ids.set(o, i = prox++); return i; };
const igual = (a, b) => { if (!b || a.w !== b.w || a.h !== b.h || a.x !== b.x || a.y !== b.y) return false; for (let i = 0; i < a.p.length; i++) if (a.p[i] !== b.p[i]) return false; return true; };
// a sombra é um disco achatado e transparente: o que está atrás continua aparecendo
function sombra(T, x, y, r, noite) { const c = noite ? 0x59180e08 : 0x2e3c4a24; for (let j = -3; j <= 3; j++) for (let i = -r; i <= r; i++) if (i * i / (r * r) + j * j / 12 <= 1) { const a = x + i, b = y + j; if (a >= 0 && b >= 0 && a < T.w && b < T.h) T.p[b * T.w + a] = c; } }
const pega = (g, x, y) => { const X = x - g.x - g.im.x, Y = y - g.y - g.im.y, { w, h: H, p } = g.im; for (let d = 0; d <= 5; d++) for (const [a, b] of [[0, 0], [d, 0], [-d, 0], [0, d], [0, -d]]) { const i = X + a, j = Y + b; if (i >= 0 && j >= 0 && i < w && j < H && p[j * w + i]) return true; } return false; };
// só uma parte da pessoa: corte mostra de baixo para cima, dissolve solta em pixels que sobem
function parte(q, corte, some) { const { w, h: H, p } = q, r = new Uint32Array(w * H), topo = Math.round(H * (1 - corte)); for (let y = topo; y < H; y++) for (let x = 0; x < w; x++) { const v = p[y * w + x]; if (!v) continue; if (some > 0) { const n = (Math.imul((x >> 1) * 73856093 ^ (y >> 1) * 19349663, 2654435761) >>> 0) % 1000 / 1000 * .5 + (1 - y / H) * .5, k = (some * 1.2 - n) * 5; if (k > 1) continue; if (k > 0) { const Y = y - Math.round(k * 14); if (Y >= 0) r[Y * w + x] = k > .5 ? 0xff4acfff : v; continue; } } r[y * w + x] = v; } return { ...q, p: r }; }
// subida de nível da casa: ele pula e a seta do logotipo sobe três vezes, uma de cada vez
const NIVEL = { dur: 2.2, gente: k => k < .16 ? { anim: 'agacha' } : { anim: 'nivel', dy: k < .5 ? -Math.sin((k - .16) / .34 * Math.PI) * 20 : 0 },
  roteiro(T, { fase, k, x, y }) { if (fase !== 'atras') return; for (let i = 0; i < 3; i++) { const q = k * 1.9 - .2 - i * .3; if (q <= 0 || q >= 1) continue; const X = x + [-38, 36, -30][i], Y = Math.round(y - 30 - (1 - (1 - q) ** 2) * 74), n = q > .8 ? 1 : 2; for (let j = 0; j < 9; j++) for (let a = 0; a < 9; a++) if (SETA[j][a] === '#') T.ret(X + (a - 4) * n, Y + j * n, n, n, '#FFCB47'); } } };
// contorno tracejado de quem ainda não chegou
const vago = q => q.vago ??= (() => { const { w, h: H, p } = q, r = new Uint32Array(w * H), c = 0xff4acfff; for (let y = 0; y < H; y++) for (let x = 0; x < w; x++) { const i = y * w + x; if (p[i] && !(x && x < w - 1 && y && y < H - 1 && p[i - 1] && p[i + 1] && p[i - w] && p[i + w]) && (x + y) % 8 < 5) r[i] = c; } return { ...q, p: r }; })();
export const L = 96, A = 156, PES = [48, 152];
