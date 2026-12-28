// Personagem (e pet) soltos sobre um fundo liso, sem cenário. Leve de propósito: a abertura, a criação e o primeiro plano usam só isto.
import { h, calmo, temaAgora } from './base.js';
import { quem, quadro, aoChegar, TABELA, adianta } from './atelie.js';
import { pegaPet } from './acervo.js';

const DIA = { ambiente: '#eef3ff', chave: { x: -.45, y: .75, z: .5, cor: '#fffaf0' }, borda: null }, NOITE = { ambiente: '#aab2dc', chave: { x: -.5, y: .6, z: .6, cor: '#dfe6ff' }, borda: '#b7c6ff' };
const escuro = () => temaAgora() === 'escuro';
const agora = () => performance.now() / 1000, cobre = (T, W, H, g, X, Y) => { for (let y = Math.max(0, -Y); y < Math.min(g.h, H - Y); y++) for (let x = Math.max(0, -X), i = y * g.w + x, j = (y + Y) * W + X + x; x < Math.min(g.w, W - X); x++, i++, j++) if (g.p[i]) T[j] = g.p[i]; };

/* new Gente(caixa, { visual, equip, pet: { id, estagio } | null, x, topo, pe, maior, gira, toque })
   x = lugar dos pés, de 0 a 1. topo e pe = px livres acima da cabeça e abaixo dos pés. maior = teto da escala em px de CSS.
   foto = endereço de um PNG 96x156 para mostrar enquanto o boneco vivo não chega.
   perto = 0 (corpo todo) a 1 (só o rosto). O ponto de arte é sempre um número inteiro de pontos da tela. */
export class Gente {
  constructor(el, o = {}) {
    Object.assign(this, { el, x: .5, topo: 24, pe: 24, maior: 3, perto: 0, giro: 0, vel: 0, ate: 0, pose: null, quadros: new Map(), ult: 0 }, o); this.cv = h('canvas.arte.gente', { role: 'img', 'aria-label': o.rotulo || 'Seu personagem' }); el.prepend(this.cv); this.pronto = new Promise(ok => { this.ok = ok; });
    this.veste(o.visual, o.equip, o.pet); if (o.foto) { const i = new Image(); i.onload = () => { if (this.im0) return; const c = h('canvas', { width: 96, height: 156 }), x = c.getContext('2d'); x.drawImage(i, 0, 0); this.im0 = { w: 96, h: 156, x: -48, y: -152, p: new Uint32Array(x.getImageData(0, 0, 96, 156).data.buffer) }; this.novo = true; this.pinta(); }; i.src = o.foto; } this.ro = new ResizeObserver(() => this.mede()); this.ro.observe(el); this.mede(); this.solta = aoChegar(() => { this.novo = true; }); if (o.gira || o.toque) this.dedos(); const roda = t => { if (this.acabou) return; this.rel = requestAnimationFrame(roda); if (!document.hidden && t - this.ult > 40) { this.ult = t; this.pinta(); } }; this.rel = requestAnimationFrame(roda);
  }
  veste(visual, equip = {}, pet) { this.g = quem(visual || {}, equip || {}); if (pet !== undefined && pet?.id !== this.petId) { this.petId = pet?.id; this.bicho = null; if (pet) pegaPet(pet.id).then(b => { if (this.petId === pet.id) { this.bicho = b; this.estagio = pet.estagio || 1; this.quadros.clear(); this.novo = true; } }).catch(() => {}); } this.novo = true; }
  mede() {
    const w = this.el.clientWidth, H = this.el.clientHeight; if (!w || !H) return; const d = devicePixelRatio || 1, cheio = Math.min(this.maior, this.el.clientWidth / 104, (H - (this.topo.call ? this.topo() : this.topo) - this.pe) / 134), k = Math.max(1, Math.floor((this.perto ? Math.min(this.maior * 1.6, H / 76) : cheio) * d + .01)); this.esc = k / d; this.W = Math.ceil(w / this.esc); this.H = Math.ceil(H / this.esc);
    this.cv.width = this.W; this.cv.height = this.H; this.cv.style.cssText = `width:${this.W * this.esc}px;height:${this.H * this.esc}px`; this.cx = this.cv.getContext('2d'); this.im = new ImageData(this.W, this.H); this.T = new Uint32Array(this.im.data.buffer); this.X = Math.round(this.W * this.x); this.Y = this.perto ? Math.round(this.H / 2 + 94) : this.H - Math.round(this.pe / this.esc); this.novo = true; this.pinta();
  }
  /** Faz uma pose por um tempo e volta ao repouso */
  faz(anim, seg = 1.6) { this.pose = { anim, seg, ini: 0 }; adianta(this.g, { anim, giro: .2 + this.giro, luz: this.luz }); this.novo = true; return new Promise(ok => setTimeout(ok, seg * 1000)); }
  pinta() {
    const { T, W, H } = this; if (!T) return; const t = agora(), parado = calmo(), luz = this.luz = escuro() ? NOITE : DIA;
    if (!this.arrasta) { if (Math.abs(this.vel) > .004) { this.giro += this.vel; this.vel *= .9; this.ate = t + 1.2; this.novo = true; } else if (this.giro && t > this.ate) { this.giro = Math.atan2(Math.sin(this.giro), Math.cos(this.giro)) * .8; if (Math.abs(this.giro) < .06) this.giro = 0; this.novo = true; } }
    const f = this.pose; if (f && !f.ini && quadro(this.g, { anim: f.anim, quadro: 0, giro: .2 + this.giro, luz })) f.ini = t; if (f?.ini && t > f.ini + f.seg) { this.pose = null; this.novo = true; }
    const anim = this.pose?.ini ? f.anim : 'parado', n = TABELA.QUADROS[anim] || 8, i = Math.floor((t - (this.pose?.ini || 0)) * (TABELA.RITMO[anim] || 8)), q = parado ? Math.min(2, n - 1) : TABELA.UMA?.includes(anim) ? Math.min(i, n - 1) : i % n, pisca = !parado && t % 4.1 < .14, kp = parado ? 0 : Math.floor(t * 5) % 40, k = `${anim}${q}${pisca}${kp}${this.giro.toFixed(2)}`; if (k === this.k && !this.novo) return; this.k = k; this.novo = false;
    const im = quadro(this.g, { anim, quadro: q, giro: .2 + this.giro, luz, pisca }) || quadro(this.g, { anim, quadro: q, giro: .2 + this.giro, luz }, false); if (im) this.im0 = im; else this.novo = true; if (!this.im0) return; T.fill(0); const { X, Y } = this, som = luz === NOITE ? 0x59000000 : 0x24342220, L = [{ g: this.im0, x: X, y: Y, eu: 1, r: 23 }];
    if (this.bicho && !this.perto) { const an = this.petAte > t ? 'carinho' : 'parado', kk = an + kp + luz.ambiente; let b = this.quadros.get(kk); if (!b) { const P = this.P ??= { w: 150, h: 130, p: new Uint32Array(150 * 130) }; b = this.fotoPet(P, an, kp / 5, luz); this.quadros.set(kk, b); } L.push({ g: b, x: X + Math.min(46, W - X - 22), y: Y + 4, pet: 1, r: 12 }); }
    for (const { x, y, r } of L) for (let j = -3; j <= 3; j++) for (let a = -r; a <= r; a++) if (a * a / r / r + j * j / 11 < .95) { const m = (y + j) * W + x + a; if (x + a >= 0 && x + a < W && y + j < H && y + j >= 0) T[m] = som; }
    L.sort((a, b) => a.y - b.y); for (const { g, x, y } of L) cobre(T, W, H, g, x + g.x, y + g.y); this.L = L; this.cx.putImageData(this.im, 0, 0); this.ok();
  }
  fotoPet(P, anim, t, luz) { if (!this.TP) import('../mundo/tela.js').then(m => { this.TP = new m.Tela(150, 130); this.quadros.clear(); this.novo = true; }); const T = this.TP; if (!T) return { w: 0, h: 0, x: 0, y: 0, p: new Uint32Array(0) }; T.limpa(); this.bicho.pinta(T, 75, 112, { anim, t, estagio: this.estagio, luz, giro: -.3 }); return { w: 150, h: 130, x: -75, y: -112, p: T.p.slice() }; }
  acerta(X, Y) { const r = this.cv.getBoundingClientRect(), x = (X - r.left) / this.esc | 0, y = (Y - r.top) / this.esc | 0; for (const l of [...(this.L || [])].reverse()) { const a = x - l.x - l.g.x, b = y - l.y - l.g.y; if ((l.eu || l.pet) && a >= 0 && b >= 0 && a < l.g.w && b < l.g.h && [0, -3, 3].some(d => l.g.p[b * l.g.w + a + d])) return l; } return null; }
  dedos() {
    let x0 = null, ux, foi; const { el } = this; el.style.touchAction = 'pan-y'; this.ouve = [['pointerdown', e => { if (e.target.closest('button,a,input')) return; x0 = ux = e.clientX; foi = false; }], ['pointermove', e => { if (x0 === null || !this.gira) return; if (!foi && Math.abs(e.clientX - x0) > 8) { foi = this.arrasta = true; try { el.setPointerCapture(e.pointerId); } catch {} } if (foi) { const d = (e.clientX - ux) * .02; ux = e.clientX; this.giro += d; this.vel = this.vel * .5 + d * .5; this.novo = true; } }],
      ['pointerup', e => { if (x0 === null) return; x0 = null; this.arrasta = false; this.ate = agora() + 1.4; if (foi) return; const a = this.acerta(e.clientX, e.clientY); if (a?.pet) this.petAte = agora() + 2; if (a) this.toque?.(a.pet ? { pet: 1 } : { eu: 1 }); }], ['pointercancel', () => { x0 = null; this.arrasta = false; }]]; for (const [n, f] of this.ouve) el.addEventListener(n, f);
  }
  /** Ponto do corpo em px do #jogo: 'cabeca' ou 'peito' */
  ponto(q = 'peito') { const r = this.cv.getBoundingClientRect(), j = document.getElementById('jogo').getBoundingClientRect(); return [r.left - j.left + this.X * this.esc, r.top - j.top + (this.Y - (q === 'cabeca' ? 104 : 66)) * this.esc]; }
  fim() { this.acabou = true; cancelAnimationFrame(this.rel); this.ro.disconnect(); this.solta(); for (const [n, f] of this.ouve || []) this.el.removeEventListener(n, f); this.cv.remove(); }
}
/** Retrato parado, pintado fora da tela: foto(visual, equip, [x, y, w, h] dentro de 96x156, { esc, anim, giro }) */
export function foto(visual, equip, [x, y, w, H], { esc = 2, anim = 'parado', giro = .1, q = 0 } = {}) {
  const c = h('canvas.pixel', { width: w, height: H, 'aria-hidden': 'true', style: `width:${w * esc}px;height:${H * esc}px` }), g = quem(visual, equip || {}), o = { anim, quadro: q, giro, luz: escuro() ? NOITE : DIA }, pinta = g => { const im = new ImageData(w, H); cobre(new Uint32Array(im.data.buffer), w, H, g, 48 + g.x - x, 152 + g.y - y); c.getContext('2d').putImageData(im, 0, 0); }, a = quadro(g, o, false);
  if (a) pinta(a); else { let viu = false; const solta = aoChegar(() => { if (viu && !c.isConnected) return solta(); viu ||= c.isConnected; const k = quadro(g, o, false); if (k) { solta(); pinta(k); } }); } return c;
}
