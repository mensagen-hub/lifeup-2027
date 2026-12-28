// O bicho de perto: carinho com o dedo, nome, tamanho e quem vai junto. Pet não sente falta, fome nem tristeza: aqui só se conta o que cresce.
import { J, K, R, ITEM, grava, muda, veste, vestido } from './app.js';
import { h, ic, troca, folha, vibra, calmo, explode, CORES, temaAgora } from './base.js';
import { pegaPet } from './acervo.js';
import { petMostrado, estagioMostrado, LUZ } from './armario.js';
import { som } from './som.js';

export const TAMANHO = ['Filhote', 'Jovem', 'Grande'];
/** Uma frase, sem cobrança: "Cresce com mais 8 dias em jogo." */
export const proximo = p => p.prox ? `Cresce com mais ${p.falta} ${p.falta === 1 ? 'dia' : 'dias'} em jogo.` : 'Já cresceu tudo. Agora é só alegria.';

/** O pet sozinho e vivo dentro de uma caixa. anima('carinho' | 'festa', segundos), apronta(), veste(id, estagio), fim() */
export class Bicho {
  constructor(el, { id, estagio = 1, esc = 3, nome }) {
    Object.assign(this, { el, esc, id, estagio, anim: 'parado', ate: 0, ult: 0 }); this.cv = h('canvas.pixel', { width: 120, height: 104, role: 'img', 'aria-label': nome || 'Pet', style: `width:${120 * esc}px;height:${104 * esc}px` }); el.append(this.cv); this.veste(id, estagio);
    import('../mundo/tela.js').then(m => { this.T = new m.Tela(120, 104); }); const roda = t => { if (this.acabou) return; this.r = requestAnimationFrame(roda); if (document.hidden || t - this.ult < 84) return; this.ult = t; this.pinta(t / 1000); }; this.r = requestAnimationFrame(roda);
    let d = 0, x = 0; el.style.touchAction = 'pan-y'; el.addEventListener('pointerdown', e => { d = 1; x = e.clientX; this.mima(e); }); el.addEventListener('pointermove', e => { if (d && Math.abs(e.clientX - x) > 26) { x = e.clientX; this.mima(e); } }); for (const n of ['pointerup', 'pointercancel', 'pointerleave']) el.addEventListener(n, () => { d = 0; });
  }
  veste(id, estagio) { this.id = id; this.estagio = estagio; this.feito = false; pegaPet(id).then(p => { if (this.id === id) this.p = p; }).catch(() => {}); }
  anima(a, s = 2) { this.anim = a; this.ate = performance.now() / 1000 + s; this.feito = false; }
  apronta() { this.arteDesde = performance.now() / 1000; this.feito = false; }
  get temArte() { return !!this.p?.arte; }
  mima(e) { const j = document.getElementById('jogo').getBoundingClientRect(); vibra(8); if (performance.now() / 1000 > this.ate - .6) { som('carinho'); explode([e.clientX - j.left, e.clientY - j.top - 10], CORES.carinho, 5, .45); } this.anima('carinho', 1.8); }
  pinta(t) {
    const { T, p } = this; if (!T || !p || calmo() && this.feito) return; const q = calmo() ? 0 : t, a = t < this.ate ? this.anim : 'parado', arte = this.arteDesde && t - this.arteDesde < 4 ? t - this.arteDesde : null; T.limpa(); for (let y = -3; y <= 3; y++) for (let x = -20; x <= 20; x++) if (x * x / 400 + y * y / 9 <= 1) T.p[(94 + y) * 120 + 60 + x] = temaAgora() === 'escuro' ? 0x59000000 : 0x24342220;
    try { if (arte !== null && p.arte) p.arte(T, 60, 94, arte, { estagio: this.estagio, luz: LUZ[temaAgora()] }); else p.pinta(T, 60, 94, { anim: a, t: q, estagio: this.estagio, luz: LUZ[temaAgora()], giro: -.3 }); } catch (e) { console.warn('pet', this.id, e); this.arteDesde = 0; }
    this.cv.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(T.p.buffer), 120, 104), 0, 0); this.feito = true;
  }
  fim() { this.acabou = true; cancelAnimationFrame(this.r); this.cv.remove(); }
}

/** Linha do pet: nome com lápis, tamanho e o próximo passo. Fica por cima da grade. */
export function linhaPet(id) {
  const p = petMostrado(id); return h('button.item.eu-pet', { 'data-foco': 'pet', 'aria-label': `${p.nome}, ${TAMANHO[p.estagio - 1].toLowerCase()}. ${proximo(p)} Mudar nome e tamanho`, onclick: () => { som('clique'); abrePet(id); } }, h('span.meio', h('b.t-3', p.nome), h('span.t-nota', proximo(p))), ic('editar'));
}

export function abrePet(id = vestido().pet, { aoMudar } = {}) {
  const i = ITEM[id]; if (!i) return; let bicho, editando = false; const caixa = h('div.pet-caixa'), resto = h('div.pet-resto'), dono = () => vestido().pet === id;
  const j = folha({ titulo: petMostrado(id).nome, corpo: [caixa, resto], acoes: [], classe: 'pet-folha', aoFechar: () => { guardaNome(); bicho.fim(); aoMudar?.(); } }); bicho = new Bicho(caixa, { id, estagio: petMostrado(id).estagio, nome: petMostrado(id).nome }); caixa.append(h('button.sr', { onclick: () => { som('carinho'); bicho.anima('carinho'); } }, 'Fazer carinho'));
  let campo = null; function guardaNome() { if (!campo) return; const n = campo.value; campo = null; if (n.trim() !== petMostrado(id).nome) { grava(K.batizaPet(J.s, id, n)); som('carimbo'); } }
  function pinta() {
    const p = petMostrado(id), real = K.estadoPet(J.s, id), tit = j.el.querySelector('h2'); tit.textContent = p.nome; campo = editando ? h('input.solto', { value: p.nome, maxLength: 12, 'aria-label': 'Nome do pet', autocomplete: 'off', enterKeyHint: 'done', onkeydown: e => { if (e.key === 'Enter') { e.preventDefault(); editando = false; guardaNome(); pinta(); } } }) : null;
    troca(resto, campo ? h('div.linha', campo, h('button.botao', { onclick: () => { editando = false; guardaNome(); pinta(); } }, 'Pronto')) : h('p.t-nota.centro', 'Passe o dedo para fazer carinho.'),
      h('div.pet-passo', h('p', h('b', TAMANHO[real.estagio - 1]), '. ', proximo(real)), real.prox && h('span.barra', { 'aria-hidden': 'true' }, h('i', { style: `width:${Math.round(real.pct * 100)}%` }))),
      real.estagio > 1 && h('div.secao', h('p.t-3', 'Mostrar como'), h('div.opcoes', { role: 'group', 'aria-label': 'Mostrar como' }, TAMANHO.slice(0, real.estagio).map((n, k) => h('button.opcao', { 'aria-pressed': estagioMostrado(id) === k + 1, 'data-foco': 'e' + k, onclick: () => { const m = { ...J.s.visto.estagioPet }; if (k + 1 === real.estagio) delete m[id]; else m[id] = String(k + 1); muda({ visto: { ...J.s.visto, estagioPet: m } }); bicho.veste(id, k + 1); bicho.anima('festa', 1.4); som('clique'); pinta(); } }, n)))),
      h('div.pet-mais', !campo && h('button.botao.texto.curto', { onclick: () => { guardaNome(); editando = true; pinta(); campo.focus(); campo.select(); } }, ic('editar'), 'Mudar o nome'), h('button.botao.texto.curto', { onclick: () => { som('miau'); bicho.temArte ? bicho.apronta() : bicho.anima('festa', 2.4); } }, ic('pata'), 'Aprontar')));
    j.troca({ acoes: [dono() ? h('button.botao.largo', { 'data-foco': 'vai', onclick: () => { som('volta'); grava(R.desequipar(J.s, 'pet').save); pinta(); } }, 'Deixar em casa') : h('button.botao.principal.largo', { 'data-foco': 'vai', onclick: () => { veste(id); som('compra'); bicho.anima('festa', 2); pinta(); } }, 'Levar junto')] });
  }
  pinta(); return j;
}
