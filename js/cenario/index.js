// Índice leve dos cenários lisos. O desenho só chega quando alguém pede: carregaCenario('quarto').
import { tons, pagina, camadas, texto, luz, CHAO } from './base.js';
import { sinal } from './festas.js';
import simples from './simples.js';
export const CENARIOS = [
  { id: 'quarto', nome: 'Meu quarto', nivel: 1 }, { id: 'quarto2', nome: 'Quarto renovado', nivel: 5 }, { id: 'ape', nome: 'Apê com vista', nivel: 10 }, { id: 'cobertura', nome: 'Cobertura', nivel: 20 },
  { id: 'estudio', nome: 'Estúdio', nivel: 30 }, { id: 'cidade', nome: 'Cidade do futuro', nivel: 50 }, { id: 'estacao', nome: 'Estação espacial', nivel: 75 }, { id: 'lenda', nome: 'Templo da lenda', nivel: 100 },
];
// lugares de pacote pelo id do item; telas que não entram na lista de escolha
export const DE_PACOTE = { 'nt-cobertura': 'neon-tokyo', 'gl-cobertura': 'golden-legend', 'dm-mirante': 'dragon-master', 'br-quintal': 'brasil-raiz', 'pz-fliperama': 'player-zero', 'dd-castelo': 'dark-dimension',
  'gb-academia': 'gym-beast', 'cl-locadora': 'clube-1up', 'se-doca': 'space-explorer', 'sk-quadra': 'street-kings-90', 'gr-quarto': 'game-room', 'bf-sala': 'boss-da-firma', 'ps-onibus': 'passe-2027' };
const TELAS = ['abertura', 'dev', 'simples'], NOSSOS = new Set([...CENARIOS.map(c => c.id), ...TELAS]), prontos = new Map();
export const temCenario = id => NOSSOS.has(id) || Object.hasOwn(DE_PACOTE, id);

/** Fecha o contrato: fundo simplificado, página embaixo e o sinal da festa entram aqui, iguais para todos. */
function completa(c) {
  return { ...c,
    texto: ctx => ctx.simples ? texto(ctx) : c.texto(ctx), luz: ctx => ctx.simples ? luz(ctx) : c.luz(ctx),
    fundo(g, w, h, ctx = {}) { const t = tons(ctx); g.save(); g.clearRect(0, 0, w, h); (ctx.simples ? simples : c).fundo(g, w, h, ctx); if (ctx.evento && !ctx.simples && !c.semFesta) sinal(g, w, h, ctx, c); pagina(g, w, h, t); g.restore(); },
    nuvens: (ctx = {}, w, h) => ctx.simples ? camadas(ctx, w, h) : c.nuvens(ctx, w, h), objetos: (ctx = {}, w, h) => ctx.simples ? [] : c.objetos(ctx, w, h),
  };
}
/** Sem rede ou id desconhecido: volta o de reserva, e a próxima chamada tenta de novo. */
export function carregaCenario(id = 'quarto', { reserva = 'simples' } = {}) {
  if (!prontos.has(id)) prontos.set(id, (temCenario(id) ? import(`./${DE_PACOTE[id] || id}.js`) : Promise.reject(Error('cenário desconhecido: ' + id))).then(m => completa(m.default)).catch(e => { prontos.delete(id); console.warn('cenario', id, e.message); return reserva && reserva !== id ? carregaCenario(reserva, { reserva: null }) : completa(simples); }));
  return prontos.get(id);
}
/** Quadro parado e completo, para miniatura, pôster e loja: fundo, nuvens no lugar de partida e objetos. esc = px de tela por px de arte. */
export function pintaTudo(g, c, w, h, ctx = {}, esc = 1.5) {
  c.fundo(g, w, h, ctx); for (const n of c.nuvens(ctx, w, h)) { g.save(); g.translate(n.x, n.y); g.beginPath(); g.rect(0, 0, n.w, n.h); g.clip(); n.desenha(g); g.restore(); }
  for (const o of c.objetos(ctx, w, h)) { const i = o.imagem, k = document.createElement('canvas'); k.width = i.w; k.height = i.h; k.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(i.p.buffer.slice(i.p.byteOffset, i.p.byteOffset + i.p.byteLength)), i.w, i.h), 0, 0); g.imageSmoothingEnabled = false; g.drawImage(k, Math.round(o.x - i.w * esc / 2), Math.round(o.y - i.h * esc), i.w * esc, i.h * esc); }
}
export { CHAO };
