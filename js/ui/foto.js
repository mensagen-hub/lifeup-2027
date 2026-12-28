// Retrato de item para lista, loja e prêmio: a peça vestida e enquadrada, o pet ou o lugar.
import { ITEM } from '../arte/catalogo.js';
import { Tela } from '../mundo/tela.js';
import { luz } from '../cenario/base.js';
import { h, poe, tardia, quandoVir, temaAgora } from './base.js';
import { pegaPeca } from './vestuario.js';
import { pegaPet, pegaCena } from './acervo.js';
import { carregaBoneco } from './atelie.js';
import { emoldura } from './palco.js';
const LUZ = luz({ hora: 14 });
async function pinturaCena(id, w, H, d, ctx = {}) {
  const [c, { pintaTudo }] = await Promise.all([pegaCena(id), import('../cenario/index.js')]), k = document.createElement('canvas'), g = k.getContext('2d'); k.width = w * d; k.height = H * d; g.scale(d, d);
  const e = Math.max(1, 240 / H); g.scale(1 / e, 1 / e); pintaTudo(g, c, w * e, H * e, { hora: 14, clima: { tipo: 'sol' }, mes: 5, tema: temaAgora(), papel: getComputedStyle(document.documentElement).getPropertyValue('--fundo').trim(), ...ctx }, 1); return k;
}
/** Miniatura de um cenário, lisa e nítida. w e H em px de CSS; o CSS pode esticar com object-fit. */
export function fotoCena(id, w = 88, H = 88, ctx) { const d = Math.min(3, devicePixelRatio || 1), c = h('canvas', { width: w * d, height: H * d, 'aria-hidden': 'true', style: `width:${w}px;height:${H}px` }); quandoVir(c, () => pinturaCena(id, w, H, d, ctx).then(k => c.getContext('2d').drawImage(k, 0, 0)).catch(e => console.warn(e))); return c; }
/** Imagem do item, até lado x lado. visual = de quem veste. */
export async function imagemItem(id, visual, lado = 60) {
  const c = ITEM[id]; if (!c) return new Tela(lado, lado);
  try {
    if (c.slot === 'pet') { const p = await pegaPet(id); if (p) { const t = new Tela(lado, lado); p.pinta(t, lado >> 1, lado - Math.max(5, (lado - 44) >> 1), { anim: 'parado', t: 0, estagio: 1, luz: LUZ }); return t; } }
    else if (c.slot === 'cenario') { const k = await pinturaCena(id, lado * 2, lado * 2, 1), t = new Tela(lado * 2, lado * 2); t.p.set(new Uint32Array(k.getContext('2d').getImageData(0, 0, t.w, t.h).data.buffer)); return t; }
    else {
      const p = await pegaPeca(id); if (c.slot === 'moldura' && p?.pinta) return emoldura(new Tela(lado - (p.borda ?? 12) * 2, lado - (p.borda ?? 12) * 2), id);
      if (p && (!p.semArte || p.anim)) { const B = await carregaBoneco(); return B.miniatura(p, visual, lado, { luz: LUZ }); }
    }
  } catch (e) { console.warn('foto', id, e); }
  return new Tela(lado, lado);
}
/** Canvas pronto para pôr na tela, que se preenche sozinho. */
export const fotoItem = (id, visual, { lado = 44, esc = 2 } = {}) => ITEM[id]?.slot === 'cenario' ? fotoCena(id, lado * esc, lado * esc) : tardia(lado, lado, () => imagemItem(id, visual, lado), esc, 'foto' + id + lado + JSON.stringify(visual));
export const fotoChefe = (id, anim = 'parado', q = 0, esc = 2) => tardia(152, 136, async () => (await import('../mundo/chefes.js')).chefe(id, anim, q), esc, 'chefe' + id + anim + q);
export const fotoMedalha = (id, esc = 2) => { const c = h('canvas.pixel', { width: 1, height: 1, 'aria-hidden': 'true' }); import('../mundo/medalhas.js').then(({ medalha }) => { const m = medalha(id); poe(c, m); c.style.cssText = `width:${m.w * esc}px;height:${m.h * esc}px`; }).catch(() => {}); return c; };
/** A peça de perto, no corpo de quem veste: o recorte é do tamanho dela, não da cabeça inteira. Pet, lugar e pose caem em fotoItem. */
export function fotoPeca(id, visual, caixa = 88) {
  const c = ITEM[id]; if (!c || ['pet', 'cenario', 'pose', 'efeito', 'entrada', 'festa', 'moldura'].includes(c.slot)) return fotoItem(id, visual, { lado: Math.round(caixa / 2) });
  const v = h('canvas.pixel', { width: 1, height: 1, 'aria-hidden': 'true' }), cx = h('span.peca-perto', { style: `width:${caixa}px;height:${caixa}px` }, v);
  Promise.all([pegaPeca(id), carregaBoneco()]).then(([p, B]) => {
    if (!p || p.semArte) throw Error('sem arte'); const com = B.personagem(visual, { [c.slot]: p }, { luz: LUZ }), sem = B.personagem(visual, {}, { luz: LUZ }), { w, h: H } = com, X = [], Y = []; for (let i = 0; i < com.p.length; i++) if (com.p[i] && com.p[i] !== sem.p[i]) { X.push(i % w); Y.push(i / w | 0); }
    if (!X.length) throw Error('vazia'); X.sort((a, b) => a - b); Y.sort((a, b) => a - b); const q = (l, k) => l[Math.round((l.length - 1) * k)], a = q(X, .02), d = q(X, .98), b = q(Y, .02), e = q(Y, .98);   // 2% de folga: um ponto solto não decide o enquadramento
    const dp = Math.min(3, devicePixelRatio || 1), lw = d - a + 5, la = Math.max(e - b + 5, Math.ceil(lw * .5)), k = Math.max(1, Math.min(4, Math.round(caixa / Math.max(lw, la) * dp) / dp)), L = lw, A = la, t = new Tela(L, A), x0 = Math.round((a + d - L + 1) / 2), y0 = Math.round((b + e - A + 1) / 2);
    for (let y = 0; y < A; y++) for (let x = 0; x < L; x++) { const x1 = x + x0, y1 = y + y0; if (x1 >= 0 && y1 >= 0 && x1 < w && y1 < H) t.p[y * L + x] = com.p[y1 * w + x1]; } poe(v, t); v.style.cssText = `width:${L * k}px;height:${A * k}px`; cx.style.height = `${Math.min(caixa, A * k)}px`; cx.style.width = `${Math.min(caixa, L * k)}px`;
  }).catch(() => cx.replaceChildren(fotoItem(id, visual, { lado: Math.round(caixa / 2) }))); return cx;
}
