

import { Motor, lin, malhaDe } from './motor.js'; import { Ritmo, DEPOIS } from './ritmo.js'; import { Cena, Pessoa, Bicho, Vitrine, esferas, ACOES } from './boneco.js'; import { Tradutor, SEMPRE } from './traduz.js'; import * as cofre from './cofre.js';
const HORA = { porsol: 'pordosol' }, GESTO = { mov: 'movimento', cuidado: 'autocuidado', sono: 'espreguica' }, FESTA = { fdanca: 'danca', 'bf-sexta': 'danca', fpulo: 'festa', 'cl-festa': 'aceno' };
const QUARTO = null, SOLTO = { alvo: [-.12, -.18, .70], dist: 8.44, gz: 26, el: 9, fov: 14.6 }; 

const horaDe = p => p.solto && ['manha', 'estudio'].includes(p.hora) ? document.documentElement.dataset.tema === 'escuro' ? 'estudio' : 'manha' : HORA[p.hora] || p.hora;

const MIRA = { corpo: { alvo: [.030, -.037, .72], dist: 8.44, gz: 24, el: 8, fov: 14.9 }, rosto: { alvo: [.030, -.037, 1.045], dist: 8.44, gz: 24, el: 4, fov: 7.4 },   mesaCorpo: { alvo: [.030, -.037, .70], dist: 8.44, gz: 24, el: 8, fov: 17.6 }, mesaRosto: { alvo: [.030, -.037, 1.055], dist: 8.44, gz: 24, el: 4, fov: 10.4 }, pet: { alvo: [-.39, -.56, .27], dist: 8.44, gz: 26, el: 9, fov: 4.5 } }, mistoCam = (a, b, t) => ({ alvo: a.alvo.map((x, i) => x + (b.alvo[i] - x) * t), dist: a.dist + (b.dist - a.dist) * t, gz: a.gz + (b.gz - a.gz) * t, el: a.el + (b.el - a.el) * t, fov: a.fov + (b.fov - a.fov) * t });
export const CORTE = { corpo: { alvo: [0, 0, .71], dist: 9.4, gz: 12, el: 5, fov: 11.4 }, busto: { alvo: [0, 0, 1.03], dist: 9, gz: 11, el: 4, fov: 7.6 }, rosto: { alvo: [0, 0, 1.035], dist: 9, gz: 10, el: 3, fov: 5.9 },   mini: { alvo: [0, 0, 1.125], dist: 9, gz: 10, el: 3, fov: 5.05 }, cabeca: { alvo: [0, 0, 1.32], dist: 9, gz: 32, el: 6, fov: 6.2, pe: .84 } };
const PERTO = new Set(['rosto', 'busto', 'mini']), escura = h => { const [r, g, b] = lin(h || '#cb8c5e'); return Math.min(1, Math.max(0, (.19 - r * .3 - g * .59 - b * .11) / .11)); };
const VITRINE = { cabeca: [24, 8], pes: [38, 16], costas: [24, 6], pulso: [-48, 14], mao: [18, 8], pescoco: [10, 6] };
const MEMORIA = 90, PACIENCIA = 5000, espera = ms => new Promise(ok => setTimeout(ok, ms)), ate = (f, ms) => ms ? Promise.race([f, espera(ms).then(() => { throw Object.assign(Error('demora'), { rede: true }); })]) : f, folga = f => (window.requestIdleCallback || (g => setTimeout(g, 24)))(f, { timeout: 240 });

const teima = async (f, vale) => { for (let i = 0; ; i++) { try { await f(); return true; } catch (e) { console.warn('vivo:', e.message); } if (!vale()) return false; await Promise.race([espera(Math.min(30000, 3000 * 2 ** i)), new Promise(ok => addEventListener('online', ok, { once: true }))]); if (!vale()) return false; } };
const DE_SEMPRE = new Set(['corpo', ...Object.values(SEMPRE)]);
const marca = n => { try { performance.mark('vivo:' + n); } catch { } };

export async function abre(base, cfg, util) { const e = new Estudio(base, cfg, util); await e.liga(); return e; }

 
const POSE_FOTO = {
  lingua: { C: { li: 1, cr: [.04, .10, 0] } }, lado: { giro: -.75, C: { cr: [-.05, 0, .5] } }, banho: { C: { ar: 1, cr: [-.10, -.22, 0], or: .9 } }, soneca: { dorme: true }, heroi: { giro: .45, C: { cr: [-.26, 0, -.12], or: .5 } }, dupla: { giro: .25, C: { ar: 1, li: 1, cr: [0, .26, -.2] } }, album: { C: { pd: 1, pa: .2, li: 1, cr: [-.05, .14, 0] } },
};
class Estudio {
  constructor(base, cfg, util) { Object.assign(this, { base, cfg, util }); this.cenas = []; this.fila = []; this.urls = new Map(); this.toque = 0; this.devendo = new Set(); this.conta = { quadros: 0, js: 0, retratos: 0, voltas: 0 }; }
  async liga() {
    [this.mats, this.info, this.horas, this.tab, this.luz] = await this.util.dados; this.t = new Tradutor(this.tab); { const p = this.util.proximo(); if (p) for (const x of [...(p.camera === 'pet' ? [] : this.t.pessoa(p.visual, p.equip, this.quem).pecas), ...(p.pet ? this.t.bicho(p.pet.id, p.pet.idade).pecas : [])]) malhaDe(this.base, x.m).catch(() => { }); }   
    const c = this.tela = this.util.tela || document.createElement('canvas'); c.className = 'quarto'; c.setAttribute('aria-hidden', 'true'); c.style.cssText = 'aspect-ratio:780/860;pointer-events:none;opacity:0;touch-action:none'; await this.motor();
    c.addEventListener('webglcontextlost', e => { e.preventDefault(); this.perdeu = true; this.para(); if (this.dona) { this.mostraFoto(this.dona); this.dona.avisa.caiu?.(!!this.dona.foto && this.dona.foto === this.dona.chave); } for (const r of this.fila.splice(0)) r.nao(Error('perdeu')); }); c.addEventListener('webglcontextrestored', () => this.volta());
    document.addEventListener('visibilitychange', () => { this.tick = 0; document.hidden ? this.acerta() : this.acorda();   }); const viu = () => { this.toque = performance.now(); this.acorda(); }; for (const n of ['pointerdown', 'keydown']) addEventListener(n, viu, { capture: true, passive: true }); addEventListener('scroll', () => { this.toque = this.ativo = performance.now(); if (this.sonecou) this.acorda(); }, { capture: true, passive: true }); this.bateria();
    addEventListener('online', () => { for (const v of this.cenas) v.refaz(); }); this.util.quieta(() => this.configura()); this.tamanhos = new ResizeObserver(() => this.mede()); this.vistas = new IntersectionObserver(l => { for (const x of l) { const v = this.cenas.find(c => c.dentro === x.target); if (v) v.visto = x.isIntersecting; } this.acerta(); }, { rootMargin: '0px' }); cofre.limpa();
  }
  async motor(volta) {
    const R = this.ritmo ??= new Ritmo(this.economico ? 5 : this.lembrado() ?? ((navigator.deviceMemory || 8) < 4 || (navigator.hardwareConcurrency || 8) < 4 ? 2 : 1)), m = new Motor(this.tela, { base: this.base, qualidade: R.capricho, materiais: this.mats, luz: this.luz }); m.mede = true; const g = m.g, d = g.getExtension('WEBGL_debug_renderer_info'), nome = d ? String(g.getParameter(d.UNMASKED_RENDERER_WEBGL)) : ''; this.semPlaca = /swiftshader|llvmpipe|software|basic render/i.test(nome) && !this.cfg.forcar; if (this.semPlaca && !this.util.emProva()) throw Error('sem webgl2'); marca('motor');
    await m.aquece(); const luz = () => m.estudio((this.horas.solto || this.horas).manha), n = this.conta.voltas; if (!volta) await luz(); else if (!await teima(luz, () => n === this.conta.voltas && !m.g.isContextLost()) || n !== this.conta.voltas) throw Error('perdeu');   this.m = m; this.vez = (this.vez || 0) + 1; this.fig = {}; this.perdeu = false; marca('luz');
  }
  get economico() { return this.pilha || (this.cfg.economico ?? !!(navigator.connection?.saveData || (navigator.deviceMemory || 8) <= 2 || (navigator.hardwareConcurrency || 8) <= 2)); }
  
  async bateria() { try { const b = await navigator.getBattery?.(); if (!b) return; const ve = () => { const p = b.level <= .2 && !b.charging; if (p !== !!this.pilha) { this.pilha = p; this.configura(); } }; b.addEventListener('levelchange', ve); b.addEventListener('chargingchange', ve); ve(); } catch { } }
  
  lembrado() { try { const [i, d] = (localStorage.getItem('lifeup2027:vivo-ritmo') || '').split('|').map(Number); return d && Math.abs(Date.now() - d) < 1209600000 ? i : undefined; } catch { } }
  nivela() { const R = this.ritmo; this.m.capricho(R.capricho); this.mede(); if (!this.economico) try { localStorage.setItem('lifeup2027:vivo-ritmo', R.i + '|' + Date.now()); } catch { } }
  get quem() { const s = this.cfg.semente || 0; return { numero: this.cfg.numero || s % 999 + 1, semente: s }; } 
  configura() { if (!this.m) return; const e = this.economico, R = this.ritmo; if (e !== !!this.eraEco) { this.eraEco = e; if (e) { this.antesEco = R.i; R.vai(Math.max(R.i, 4)); } else R.vai(this.antesEco ?? 1); R.zera(); this.m.capricho(R.capricho); } for (const v of this.cenas) { v.c && (v.c.quieto = this.util.calmo()); if (v.veio) v.troca(v.ped); } this.mede(); this.acorda(); }

   
   
  async traz(pecas) { const ns = [...new Set(pecas.map(x => x.m))], falta = await Promise.all(ns.map(n => this.m.peca(n).then(() => 0, e => e?.nunca ? 1 : e?.velha ? 3 : 2))), nao = ns.filter((_, i) => falta[i]); nao.velha = falta.includes(3); nao.rede = nao.velha || falta.includes(2); return nao; }   
   
  async inteira(visual, equip, q) {
    const sem = new Set(); let rede = false, velha = false; for (;;) { const r = this.t.pessoa(visual, equip, q, sem), nao = await this.traz(r.pecas); if (nao.length) { if (nao.some(n => DE_SEMPRE.has(n))) throw Object.assign(Error('sem a peça de sempre: ' + nao), { rede: true }); nao.forEach(n => sem.add(n)); rede ||= nao.rede; velha ||= nao.velha; continue; }
      const es = await Promise.all(r.pecas.filter(x => x.e && !/^numero-/.test(x.e.n)).map(x => this.m.imagem(`estampas/${x.e.n}.webp`).then(() => null, e => { if (!e?.nunca) rede = true; return x.e.n; }))); r.falta = [...sem, ...es.filter(Boolean)]; r.rede = rede; r.velha = velha; return r; }
  }
   
  pronta(id, visual, prazo) { return ate(this.chegou(id, visual), prazo).catch(e => { if (e.message !== 'demora') throw e; return false; }); }
  reservas() { if (!this.temSempre) { this.temSempre = true; for (const n of DE_SEMPRE) this.m?.peca(n).catch(() => { this.temSempre = false; }); } }   
  async chegou(id, visual) {
    this.reservas();    const t = this.t, it = t.acha(id), pecas = t.tipo(id) === 'pet' ? t.bicho(id, 1).pecas : it?.s ? t.pessoa(visual, { [it.s]: id }, this.quem).pecas.filter(x => x.papel === it.s || x.papel === 'cabelo-junto') : []; if ((await this.traz(pecas)).length) return false;
    return !(await Promise.all(pecas.filter(x => x.e && !/^numero-/.test(x.e.n)).map(x => this.m.imagem(`estampas/${x.e.n}.webp`).then(() => 0, () => 1)))).includes(1);
  }

   
  cena(dentro, img, ped, avisa) {
    const E = this, v = { dentro, img, ped, avisa, visto: true, vez: 0, cobrou: 0, fins: [], finsPet: [], quer: true, get naTela() { return E.dona === v && v.apareceu; },   get outra() { return !!E.dona && E.dona !== v && !!E.dona.apareceu; } };
    Object.assign(v, {
      acorda: () => E.acorda(), pausa: s => { v.parada = s; E.acerta(); },
      async arma() { const c = v.c = new Cena(E.m, E.info, E.horas, { quarto: !v.ped.solto }); if (!E.dona) E.m.luz((v.ped.solto && E.horas.solto || E.horas)[horaDe(v.ped)], v.ped.solto ? 2 : 0, v.ped.casa).catch(() => { });   v.motor = E.vez; c.acorda = () => E.acorda(); c.quieto = E.util.calmo(); c.cam = v.ped.solto ? MIRA[v.ped.camera] || SOLTO : QUARTO; v.frente = c.ator.l.giro; c.soPet = v.ped.camera === 'pet'; v.feito = null; for (let p; p !== v.ped || !v.feito;) { if (p && p === v.ped) { if (!v.deve) v.cobra(); await new Promise(ok => { v.ja = ok; }); } v.ja = null; if (v.acabou) return c.fim(); p = v.ped; await v.poe(p); if (v.acabou) return c.fim(); } v.veio = true; E.acerta(); },   
      
      async poe(p) {
        const n = ++v.vez, c = v.c, q = JSON.stringify(E.quem), a = v.tem || {}, l = [], kv = JSON.stringify([p.visual, p.equip, q]), kp = JSON.stringify(p.pet), kh = horaDe(p) + p.chuva + p.casa, ke = p.enfeites ? p.casa + JSON.stringify(p.enfeites) : '', kq2 = JSON.stringify([p.pertences, p.casa]), so = p.camera === 'pet', tem = v.tem = { kv, kp, kh, ke, kq2 }; let deve = false;
        if (kv !== a.kv && !so) { const vp = v.vp = (v.vp || 0) + 1; l.push((async () => { const r = await E.inteira(p.visual, p.equip, E.quem), feito = kv + r.falta; if (r.falta.length) { deve = true; tem.kv = null; } if (vp !== v.vp || feito === v.feito || (r.falta.some(n => !v.falta?.includes(n)) && (v.feito || avisa.guarda() || r.velha || r.rede && !v.cobrou))) return;   if (await c.pessoa(r)) { v.feito = feito; v.falta = r.falta; } c.ator.posa(p.repouso || null); await c.p.objeto(); })()); }
        if (kp !== a.kp) { const vq = v.vq = (v.vq || 0) + 1; l.push((async () => { const b = p.pet && E.t.bicho(p.pet.id, p.pet.idade), nao = b ? await E.traz(b.pecas) : [], some = !!b && nao.includes(b.pecas[0].m); if (nao.length) { deve = true; tem.kp = null; } if (vq !== v.vq) return; await c.pet(some ? null : b); if (so && !some) v.feito = 'pet'; avisa.semBicho(v.semBicho = some);   })()); }
        if (kq2 !== a.kq2 && (p.pertences || a.kq2)) l.push(c.pertences(p.pertences, p.casa));
        if (kh !== a.kh) l.push(c.hora(horaDe(p), p.chuva, E.dona !== v, p.casa)); if (ke !== (a.ke || '')) l.push(c.enfeites(p.enfeites, p.casa).catch(e => { tem.ke = null; console.warn('enfeites:', e.message); })); await Promise.all(l); if (n === v.vez) { v.chave = deve ? null : avisa.chaveDe({ ...p, hora: horaDe(p) }); v.fotografa = 1.1; v.deve = deve; if (deve) v.cobra(); else { v.cobrou = 0; if (v.apareceu) E.recorta(v); } } E.acorda(); return !deve;
      },
      cobra() { clearTimeout(v.relo); v.relo = setTimeout(() => { if (v.acabou) return; if (navigator.onLine === false) return v.cobra(); v.refaz(); }, Math.min(60000, 4000 * 2 ** v.cobrou)); v.cobrou = Math.min(5, v.cobrou + 1); },
      refaz() { if (v.ja) v.ja(); else if (v.veio && (v.deve || !v.tem)) v.troca(v.ped); },
      async troca(p) { v.ped = p; if (!v.veio) return void v.ja?.(); try { return await v.poe(p); } catch (e) { v.tem = null; v.cobra(); console.warn('vivo:', e.message); return false; }   },
      async faz(n) { await v.pronta; if (v.acabou || !v.veio) return; let a = GESTO[n] || n; if (n === 'festa') a = FESTA[v.ped.equip?.festa] || a; if (!ACOES[a]) return; E.acorda(); if (E.dona !== v || !E.andando) return; v.solta(); await v.c.faz(a); return new Promise(ok => v.fins.push(ok)); },
       
      async bicho(n, op) { await v.pronta; if (v.acabou || !v.veio) return; E.acorda(); if (E.dona !== v || !E.andando) return; return Promise.race([v.c.bicho(n, op), new Promise(ok => v.finsPet.push(ok))]); },
      solta(tudo) { for (const f of v.fins.splice(0)) f(); if (tudo) for (const f of v.finsPet.splice(0)) f(); },
      mira(n) { const c = v.c; if (!MIRA[n] || v.ped.camera === n) return; v.ped.camera = n; if (!c) return; if (E.util.calmo()) { c.cam = MIRA[n]; c.sujo = true; } else v.vai = { de: c.cam, para: MIRA[n], t: 0 }; E.acorda(); },
      sopra(id) { if (v.c && !E.util.calmo()) { v.c.amb.toca(id); v.c.enf?.toca(id); v.c.sujo = true; E.acorda(); } },   
      gira(r, solto) { v.volta = !!solto; if (!solto) v.giro = r; else if (E.util.calmo()) v.giro = 0; if (v.c) { v.c.ator.l.giro = v.frente + (v.giro || 0); v.c.sujo = true; } E.acorda(); },
      
      anda(dt) { let f = false; const c = v.c; if (v.vai) { const m = v.vai; m.t = Math.min(1, m.t + dt / .42); c.cam = m.t < 1 ? mistoCam(m.de, m.para, 1 - (1 - m.t) ** 3) : m.para; if (m.t >= 1) v.vai = null; f = true; } if (v.volta && v.giro) { const g = v.giro - Math.round(v.giro / (Math.PI * 2)) * Math.PI * 2; v.giro = Math.abs(g) < .004 ? 0 : g * Math.exp(-dt * 7); c.ator.l.giro = v.frente + v.giro; f = true; } if (f) c.sujo = true; return f; },
      fim() { v.acabou = true; clearTimeout(v.relo); v.ja?.(); v.solta(true); E.vistas.unobserve(dentro); E.cenas = E.cenas.filter(x => x !== v); if (E.dona === v) { E.para(); E.dona = null; E.tela.remove(); } v.c?.fim(); E.acerta(); },
    });
    this.cenas.push(v); this.vistas.observe(dentro); v.pronta = v.arma().then(() => !v.acabou).catch(e => { v.erro = e; console.warn('vivo:', e.message); return false; }); return v;
  }
  
  acerta() {
    if (this.perdeu || !this.m) return; const v = this.cenas.findLast(c => c.veio && c.visto && !c.acabou && c.dentro.isConnected) || (this.dona?.dentro.isConnected ? this.dona : null); if (v && v !== this.dona) this.passa(v); const on = !!v && v.visto && !v.parada && !document.hidden && !this.sonecou; if (on) this.anda(); else { this.para(); this.dona?.solta(true); }
  }
  async passa(v) { const a = this.dona; if (a && !a.acabou && a.apareceu) { this.flagra(a); this.mostraFoto(a); } this.dona = v; v.apareceu = v.aceso = false; const t = this.tela; t.style.transition = 'none'; t.style.opacity = 0; v.img.after(t); this.tamanhos.disconnect(); this.tamanhos.observe(v.dentro); if (!await teima(() => v.c.retoma(), () => this.dona === v && !v.acabou && !this.perdeu) || this.dona !== v) return;   v.aceso = v.novo = true; this.mede(); this.acorda(); }
  mede() { const v = this.dona; if (!v || this.perdeu) return; const r = this.tela.getBoundingClientRect(), k = v.dentro.offsetWidth ? 1 : 0; if (!k || !r.width) return; const w = this.tela.offsetWidth || r.width, S = this.m.S; this.m.tamanho(w, w * 860 / 780, Math.min(devicePixelRatio || 1, this.m.q.dpr)); if (v.c) v.c.sujo = true; if (!this.andando || S !== this.m.S) this.umQuadro(); }
  umQuadro() { const v = this.dona; if (!v?.apareceu || this.perdeu || !this.m.S) return; v.c.desenha(); } 
  acorda() { this.ativo = performance.now(); this.sonecou = false; if (this.relo) { clearTimeout(this.relo); this.relo = 0; if (this.andando) this.raf = requestAnimationFrame(t => this.bate(t)); } this.acerta(); }
  anda() { if (this.andando) return; this.andando = true; if (this.dona?.c) this.dona.c.andando = true; this.ult = this.tick = 0; this.ritmo.zera(); this.raf = requestAnimationFrame(t => this.bate(t)); }
  para() { if (!this.andando) return; this.andando = false; cancelAnimationFrame(this.raf); clearTimeout(this.relo); this.relo = 0; if (this.dona?.c) this.dona.c.andando = false; }
  
  segue(ms = 0) { const R = this.ritmo; if (ms > R.per * 2.2) { this.tick = 0; this.relo = setTimeout(() => { this.relo = 0; if (this.andando) this.raf = requestAnimationFrame(x => this.bate(x)); }, ms - R.per * 1.3); } else this.raf = requestAnimationFrame(x => this.bate(x)); }
  bate(t) {
    if (!this.andando) return; const v = this.dona, c = v?.c, R = this.ritmo; if (this.tick) R.tela(t - this.tick); this.tick = t; if (!v?.veio || !v.aceso || v.motor !== this.vez || !this.m.S) return this.segue();
    const ag = c.agindo || !!v.vai || !!(v.volta && v.giro), calmo = this.util.calmo(), eco = this.economico, parado = performance.now() - (this.ativo || 0), mi = R.intervalo({ ag, vel: c.vel, parado, eco }); if (this.ult && t - this.ult < mi - R.per * .4) return this.segue(mi - (t - this.ult)); if (this.m.deve() > 3) return this.segue();  
    const real = this.ult ? t - this.ult : 16, dt = Math.min(.05, real / 1000), foi = this.ult; this.ult = t; c.andando = true; if (v.fins.length && !c.ator.agindo()) v.solta(); const pouco = calmo || this.semPlaca; if (pouco && !ag && !c.sujo && v.apareceu && !v.fotografa) { this.sonecou = true; return this.para(); } 
    const a = performance.now(); if (v.novo) { const g = v.jaFoi ? null : v.avisa.entra?.(); v.jaFoi = true; if (g) c.entra(g); } v.anda(dt); c.passo(dt); c.desenha(); this.m.cerca(); c.sujo = false; this.conta.quadros++; this.conta.js += performance.now() - a;
    if (v.novo) { v.novo = false; this.aparece(v); } if (v.fotografa && !ag && v.apareceu && (v.fotografa -= dt) <= 0) { if (c.ator.pis.p > 0) v.fotografa = .05; else { v.fotografa = 0; this.flagra(v, true); } }
    
    if (!ag && parado > DEPOIS.dorme * (eco ? .35 : 1) && !v.fotografa && c.ator.pis.p <= 0 && !c.b.ator.cam.length && !c.ator.cam.length) { this.sonecou = true; return this.para(); }
    if (foi && !this.girando && v.apareceu && !eco && R.conta(real, mi, this.m.placa)) { this.nivela(); if (R.exausto) this.semPlaca = true;   } this.segue();
  }
  aparece(v) { if (!this.gestos) { this.gestos = 1; setTimeout(() => { for (const n of ['gole', 'goiaba']) this.m?.peca(n).catch(() => { }); if (Object.keys(v.ped.equip || {}).length) this.reservas(); }, 2500); }   const t = this.tela, liso = this.util.calmo(); void t.offsetWidth; t.style.transition = liso ? 'none' : 'opacity .22s ease-out'; t.style.opacity = 1; marca('naTela'); 
    let rel = 0; const cheia = () => { clearTimeout(rel); t.removeEventListener('transitionend', cheia); if (this.dona !== v || this.perdeu || v.apareceu) return; t.style.transition = 'none'; v.apareceu = true; v.img.style.visibility = 'hidden'; v.avisa.chegou?.(); setTimeout(() => this.recorta(v), 500); }; if (!liso) t.addEventListener('transitionend', cheia); rel = setTimeout(cheia, liso ? 0 : 1200); }
  mostraFoto(v) { if (!v) return; v.apareceu = false; v.img.style.visibility = ''; if (this.dona === v) { this.tela.style.transition = 'none'; this.tela.style.opacity = 0; } }
  
  flagra(v, guarda) { if (this.perdeu || !this.m.S || !v.aceso) return; const c = document.createElement('canvas'), k = v.chave; c.width = 780; c.height = 860; v.c.desenha(); const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(this.tela, 0, 0, 780, 860); v.img.dataset.cheia = 1; c.toBlob(b => { if (!b || v.acabou) return; const u = URL.createObjectURL(b), velha = v.url; v.url = u; v.img.src = u; v.foto = k; if (velha) setTimeout(() => URL.revokeObjectURL(velha), 4000); if (guarda && k) { cofre.poe(k, b); const p = v.ped, q = p.solto && (!p.camera || p.camera === 'corpo' || p.camera === 'mesaCorpo') && v.avisa.quem(p); if (q) cofre.guarda('solto-' + (p.camera || ''), q + v.avisa.qualBicho(p), b); } }, 'image/webp', .88); }
  
  recorta(v) { const p = v.ped, k = v.chave, q = !p.solto && k && v.avisa.quem(p); if (!q || v.recortou === k) return; v.recortou = k; this.fila.push({ k: 'recorte', perto: () => true, ok() { }, nao() { v.recortou = null; }, faz: () => this.recorte(p, q, v.avisa.qualBicho(p)) }); this.gira(); }
  async recorte(p, q, qb) {
    const m = this.m, W = 780, H = 860, c = new Cena(m, this.info, this.horas); c.quieto = true;
    try {
      const re = await ate(this.inteira(p.visual, p.equip, this.quem), 12000); if (re.falta.length) throw Error('falta'); await Promise.all([c.pessoa(re), c.pet(p.pet && this.t.bicho(p.pet.id, p.pet.idade))]); for (let i = 0; i < 4; i++) c.passo(.3); const tira = async (d, e) => revela(await m.retrato({ lista: [d], esferas: e, fundo: false, cam: QUARTO, sombra: .95, luz: m.guardaLuz() }, W, H), W, H);
      await cofre.guarda('eu', q, await tira(c.p.desenho, esferas(c.p.esq))); if (c.temPet && c.b.fus) await cofre.guarda('pet', qb, await tira(c.b.desenho, esferas(null, c.b.esq)));
    } finally { c.fim(); const i = m.sups.findIndex(s => s.W === W && s.H === H); if (i >= 0 && !this.perdeu) m.soltaSup(m.sups.splice(i, 1)[0]); }
  }
  async volta() { this.conta.voltas++; try { await this.motor(true); } catch (e) { return console.warn('vivo:', e.message); } for (const v of this.cenas) { v.c = null; v.veio = false; v.tem = null; v.apareceu = false; } const d = this.dona, vez = this.vez; this.dona = null; const rearma = v => v.arma().catch(e => { console.warn('vivo:', e.message); return espera(8000).then(() => v.acabou || this.vez !== vez ? null : rearma(v)); }).then(() => { if (d && !this.dona) this.acerta(); }); for (const v of this.cenas) rearma(v); this.acorda(); this.gira(); }   

   
  async retrato(r) {
    const u = this.urls.get(r.k); if (u) { this.urls.delete(r.k); this.urls.set(r.k, u); return u; } const g = await cofre.pega(r.k); if (g) return this.lembra(r.k, g); const igual = this.fila.find(x => x.k === r.k); if (igual) { const a = igual.perto, b = r.perto; igual.perto = () => a() || b(); return igual.p; }   r.p = new Promise((ok, nao) => { r.ok = ok; r.nao = nao; }); this.fila.push(r); this.gira(); return r.p;
  }
  lembra(k, b) { const u = URL.createObjectURL(b); this.urls.set(k, u); if (this.urls.size > MEMORIA) { const [k0, u0] = this.urls.entries().next().value; this.urls.delete(k0); this.util.esquece(u0); setTimeout(() => URL.revokeObjectURL(u0), 3000); } return u; }
  
  async gira() {
    if (this.girando || this.perdeu) return; this.girando = true; try { while (this.fila.length && !this.perdeu) {
      await new Promise(folga); const agora = performance.now(); if (!(this.andando && this.dona?.c?.agindo)) this.gesto = 0; else this.gesto ||= agora; if (!this.fila[0]?.faz && (agora - this.toque < 160 || (this.gesto && agora - this.gesto < PACIENCIA))) { await espera(90); continue; } for (let i = this.fila.length; i--;) if (!this.fila[i].perto()) this.fila.splice(i, 1)[0].nao(Error('longe')); const r = this.fila.shift(); if (!r) break;
      for (const p of this.fila.slice(0, 5).filter(p => !p.faz)) this.receita(p)?.pecas.forEach(x => this.m.peca(x.m).catch(() => { })); 
      try { if (r.faz) { r.ok(await r.faz()); continue; } const b = await this.tira(r); this.conta.retratos++; if (r.deve) { const u = URL.createObjectURL(b); this.devendo.add(u); r.ok(u); } else { r.ok(this.lembra(r.k, b)); cofre.poe(r.k, b); } } catch (e) { if (e.message === 'demora' && !r.faz) this.fila.push(r);   else r.nao(e); } } } finally { this.girando = false; } if (this.fila.length && !this.perdeu) this.gira();
  }
  
  receita(r) { if (r.rec !== undefined) return r.rec; const d = r.dados, t = this.t, q = d.quem || this.quem, gente = (v, e, o) => ({ pecas: t.pessoa(v, e, q).pecas, de: [v, e, q], que: 'pessoa', ...o }); let s = null; if (r.tipo === 'bicho') s = { ...t.bicho(d.id, d.idade), tam: t.bicho(d.id, 1).tam, que: 'bicho', idade: d.idade }; else if (r.tipo === 'peca') { const tp = t.tipo(d.id), it = t.acha(d.id); if (tp === 'pet') s = { ...t.bicho(d.id, 1), que: 'bicho', idade: 1 }; else if (it && it.s !== 'cabelo' && it.f !== 'olho') { const x = t.solta(d.id, d.v, q); if (x) s = { ...x, que: 'vitrine' }; } else if (it) s = gente(d.v, { [it.s]: d.id }, { corte: 'rosto' }); else if (tp === 'pose' || tp === 'festa' || tp === 'entrada') s = gente(d.v, {}, { corte: 'corpo', pose: d.id }); } else s = gente(d.visual, d.equip, { corte: r.tipo, pose: d.pose }); return r.rec = s; }
  async tira(r) {
    const s = this.receita(r), F = this.fig, W = r.larg, H = r.alt; if (!s) throw Error('sem desenho'); let c, k = 1;
    if (s.que === 'pessoa') { const p = F.p ??= new Pessoa(this.m, this.info); p.ator.calmo = true; const re = await ate(this.inteira(...s.de), this.fila.length ? 3000 : 12000); if (re.falta.length && (re.rede || r.tipo === 'peca')) throw Error('falta');   r.deve = re.falta.length > 0; await p.veste(re); p.ator.fixo = null; p.ator.cam = []; p.ator.posa(s.pose || 'frente'); await p.objeto(); for (let i = 0; i < 3; i++) p.ator.passo(.4, {}); c = { lista: [p.desenho], esferas: esferas(p.esq), sombra: .66, cam: CORTE[s.corte] }; const k = s.corte === 'mini' && escura(re.pele); if (k) { const L = this.m.fixa, Lc = L.Lc.slice(); for (let i = 6; i < 9; i++) Lc[i] *= 1 + 1.5 * k; c.luz = { ...L, Lc }; }   }
    else if (s.que === 'bicho') { const b = F.b ??= new Bicho(this.m, this.info), nao = await ate(this.traz(s.pecas), this.fila.length ? 3000 : 12000); if (nao.rede || nao.includes(s.pecas[0].m)) throw Error('falta'); r.deve = nao.length > 0; await b.veste(s); await b.coleira(r.dados.coleira || null); const po = POSE_FOTO[r.dados.foto] || {}, at = b.ator, dorme = !!po.dorme; b.giro0 ??= at.l.giro; at.calmo = true; at.dorme = dorme; at.son = +dorme; at.cam = []; at.t = 0; at.l.giro = b.giro0 + (po.giro || 0); at.guia = po.C ? { mexe: C => { const { cr = [0, 0, 0], ...x } = po.C; Object.assign(C, x, { cr: C.cr.map((v, i) => v + cr[i]) }); }, ossos() { }, assenta() { }, cara() { } } : null; for (let i = 0; i < 4; i++) at.passo(.2, { olha: 0, oolha: [0, 0] }); at.guia = null; const x = [9, 9, 9], y = [-9, -9, -9]; for (const i of b.itens) { const q = i.p.q; let h = [0, 0, 0]; const C = i.p.cpu, u = new Uint16Array(C.p.buffer, C.p.byteOffset, C.nv * 4); for (let n = 0; n < C.nv; n++) for (let a = 0; a < 3; a++) h[a] = Math.max(h[a], u[n * 4 + a]); for (let a = 0; a < 3; a++) { x[a] = Math.min(x[a], q[a]); y[a] = Math.max(y[a], q[a] + h[a] / 65535 * q[3]); } } const e = s.tam || 1, alt = y[2] * e + b.esq.base.p[2], larg = Math.hypot(y[0] - x[0], (y[1] - x[1]) * .5) * e, t = Math.max(alt, larg) * 1.16; k = [1.18, 1.06, 1][s.idade ?? 1] ?? 1; c = { lista: [b.desenho], esferas: esferas(null, b.esq), sombra: t * k * .52, cam: { alvo: [0, 0, alt / 2 - .01], dist: 9, gz: 18, el: 8, fov: 2 * Math.atan(t * k / 18) * 180 / Math.PI } }; }
    else { const v = F.v ??= new Vitrine(this.m, this.info); if ((await ate(this.traz(s.pecas), this.fila.length ? 3000 : 12000)).length) throw Error('falta'); if (!await v.veste(s)) throw Error('vazia'); const b = v.caixa, [gz, el] = VITRINE[s.vista || s.slot] || [18, 6], d = b.hi.map((x, i) => x - b.lo[i]), g = gz * Math.PI / 180, larg = Math.abs(d[0] * Math.cos(g)) + Math.abs(d[1] * Math.sin(g)), alt = d[2] * Math.cos(el * Math.PI / 180) + Math.hypot(d[0], d[1]) * .7 * Math.sin(el * Math.PI / 180); c = { lista: [v.desenho], esferas: new Float32Array(0), semChao: true, cam: { alvo: b.c, dist: 9, gz, el, fov: 2 * Math.atan(Math.max(alt, larg, .12) * 1.12 / 18) * 180 / Math.PI } }; }
    c.fundo = false; 
    if (s.corte === 'cabeca') { const m = c.cam, w = 96, q = await this.m.retrato(c, w, w), F = 2 * m.dist * Math.tan(m.fov * Math.PI / 360), b = contorno(q, w, w, Math.round((.868 - m.alvo[2] + F / 2) / F * w)), pe = b[3] * F > .34 ? .63 : m.pe  , t = Math.max((b[1] - b[0]) * F * 1.07, (m.alvo[2] - F / 2 + b[2] * F - pe) * 1.05, .66), x = ((b[0] + b[1]) / 2 - .5) * F, g = m.gz * Math.PI / 180; c.cam = { ...m, alvo: [x * Math.cos(g), x * Math.sin(g), pe + t / 2], fov: Math.atan(t / 2 / m.dist) * 360 / Math.PI }; } let d; for (let i = 0; i < 5; i++) { d = await this.m.retrato(c, W, H); if (s.corte === 'cabeca') break; const perto = PERTO.has(s.corte); const onde = encosta(d, W, H, perto && r.tipo !== 'peca', s.corte === 'mini' ? Math.round(H * .045) : 2); if (!onde) break; c.cam = { ...c.cam, fov: c.cam.fov * (perto ? 1.09 : 1.13), alvo: s.que === 'pessoa' && (onde === 1 || !perto) ? [0, 0, c.cam.alvo[2] + (perto ? .05 : .035)] : c.cam.alvo }; } return revela(d, W, H);
  }

  
  postal(o, W, H) { return new Promise((ok, nao) => { this.fila.unshift({ k: 'postal', perto: () => true, ok, nao, faz: () => this.fotona(o, W, H) }); this.gira(); }); }   
  async fotona(o, W, H) {
    const m = this.m, hs = o.solto && this.horas.solto || this.horas, h = hs[HORA[o.hora] || o.hora] || hs.manha, c = new Cena(m, this.info, this.horas, { quarto: !o.solto }); c.quieto = true; c.cam = o.solto ? SOLTO : QUARTO;
    try {
      const b = o.pet && this.t.bicho(o.pet.id, o.pet.idade), [r, re, nao] = await ate(Promise.all([m.luz(h, o.solto, o.casa), this.inteira(o.visual, o.equip, this.quem), b ? this.traz(b.pecas) : [], o.enfeites && !o.solto ? c.enfeites(o.enfeites, o.casa).catch(() => { }) : 0]), o.prazo || 20000); if (re.falta.length || nao.length) throw Object.assign(Error('falta'), { rede: re.rede || nao.rede });   await Promise.all([c.pessoa(re), c.pet(b)]); if (o.pertences && b) await c.pertences(o.pertences, o.casa); c.ator.posa(o.pose || 'aceno'); await c.p.objeto(); for (let i = 0; i < 4; i++) c.passo(.3); if (this.perdeu) throw Error('perdeu');
      const z = m.guardaLuz(); m.ilumina(h, r); const luz = m.guardaLuz(); Object.assign(m, z); const d = await m.retrato({ lista: [c.p.desenho, ...(c.temPet && c.b.fus ? [c.b.desenho, c.vida.co.desenho] : [])].filter(x => x?.fus), esferas: c.esferas, fundo: !o.solto, enf: c.enf, chuva: o.chuva || 0, cam: c.cam, sombra: .95, luz }, W, H); return emPe(d, W, H);
    } finally { c.fim(); const i = m.sups.findIndex(s => s.W === W && s.H === H); if (i >= 0 && !this.perdeu) m.soltaSup(m.sups.splice(i, 1)[0]); this.dona?.c?.retoma(); this.acorda(); } 
  }
}


function contorno(d, W, H, q) { let e = W, r = 0, t = 0, n = 0; for (let x = 0; x < W; x++) if (d[(q * W + x) * 4 + 3] > 60) n++; for (let y = Math.round(H * .12); y < H; y++) for (let x = 0; x < W; x++) if (d[(y * W + x) * 4 + 3] > 60) { if (x < e) e = x; if (x > r) r = x; t = y; } return [e / W, (r + 1) / W, (t + 1) / H, n / W]; }
function encosta(d, W, H, cima, ar = 2) { const a = (x, y) => d[(y * W + x) * 4 + 3] > 90; for (let x = 0; x < W; x++) if (a(x, H - 1) || a(x, H - ar)) return 1; if (cima) return 0; for (let y = Math.round(H * .12); y < H; y++) if (a(0, y) || a(W - 1, y)) return 2; return 0; }

function emPe(d, W, H) {
  const o = new ImageData(W, H), s = o.data; for (let y = 0; y < H; y++) { let i = (H - 1 - y) * W * 4, j = y * W * 4; for (let x = 0; x < W; x++, i += 4, j += 4) { const a = d[i + 3]; if (!a) continue; const k = 255 / a; s[j] = d[i] * k; s[j + 1] = d[i + 1] * k; s[j + 2] = d[i + 2] * k; s[j + 3] = a; } } return o;
}
async function revela(d, W, H) { const o = emPe(d, W, H);
  if (typeof OffscreenCanvas !== 'undefined' && OffscreenCanvas.prototype.convertToBlob) { const c = new OffscreenCanvas(W, H), x = c.getContext('2d'); if (x) { x.putImageData(o, 0, 0); return c.convertToBlob({ type: 'image/webp', quality: .9 }); } } const c = document.createElement('canvas'); c.width = W; c.height = H; c.getContext('2d').putImageData(o, 0, 0); return new Promise((ok, no) => c.toBlob(b => b ? ok(b) : no(Error('foto')), 'image/webp', .9));
}
