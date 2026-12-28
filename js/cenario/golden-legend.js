// Cobertura dos Dois Andares: o sol inteiro se pondo na piscina, duas palmeiras e um punhado de moedas.
import { cenario, desce, placa, disco, enche, objeto, lim, linhaChao, veu, TOPO, preso, luz, periodo } from './base.js';
import { moedas } from './pecas.js';
const OURO = '#ffc65c';
export const palmeira = (g, x, y, a, c, lado = 1, folha = c) => { enche(g, c, q => { q.moveTo(x - 5, y); q.quadraticCurveTo(x + lado * a * .02, y - a * .55, x + lado * a * .12, y - a); q.lineTo(x + lado * a * .12 + 5, y - a); q.quadraticCurveTo(x + lado * a * .02 + 9, y - a * .5, x + 7, y); q.closePath(); }); const X = x + lado * a * .12 + 2, Y = y - a, r = a * .42; for (const [u, v, d] of [[-1, .28, -.3], [1, .28, -.3], [-.78, .72, -.12], [.78, .72, -.12], [-.72, -.22, -.44], [.72, -.22, -.44]]) enche(g, folha, q => { q.moveTo(X, Y - 3); q.quadraticCurveTo(X + u * r * .55, Y + d * r * 1.25, X + u * r, Y + v * r); q.quadraticCurveTo(X + u * r * .42, Y + d * r * .42, X, Y + 5); q.closePath(); }); };
export default cenario({ id: 'gl-cobertura', nome: 'Cobertura dos Dois Andares', texto: () => 'claro', luz: ctx => ({ ...luz(preso(ctx, 18)), ambiente: '#d6b4c6', chave: { ...luz(preso(ctx, 18)).chave, cor: '#ffdc9c' } }),
  fundo(g, w, h, ctx) {
    const s = linhaChao(h), H = s - TOPO, a = s - H * .16, n = periodo(ctx) === 'noite'; g.fillStyle = desce(g, TOPO * .7, a, n ? ['#2c1a44', '#54305f', '#8d5068'] : ['#3a2148', '#75425f', '#d98563']); g.fillRect(0, 0, w, h);
    const R = min(w * .31, H * .54), x = w * .5; disco(g, x, a - R * .28, R * 1.22, veu(OURO, .14)); disco(g, x, a - R * .28, R, n ? '#f3d58e' : OURO);
    // piscina sem borda
    g.fillStyle = desce(g, a, s, ['#6d3d62', '#4b2b56']); g.fillRect(0, a, w, s - a); for (const [i, L] of [[0, 1.5], [1, 1.05], [2, .66]]) placa(g, x - R * L / 2 + (i % 2 ? 8 : -5), a + 6 + i * (s - a - 8) / 3, R * L, 4, 2, veu(OURO, .75 - i * .16));
    g.fillStyle = '#3b2147'; g.fillRect(0, s, w, h - s); placa(g, -4, s - 4, w + 8, 6, 3, '#e5ad52');
    const c = '#2a1637'; palmeira(g, w * .1, s, lim(H * .82, 92, 230), c, 1); palmeira(g, w * .92, s, lim(H * .56, 66, 160), c, -1);
  },
  nuvens: () => [],
  objetos: (ctx, w, h) => [{ id: 'moedas', nome: 'Mexer nas moedas', x: lim(w * .23, 62, 102), y: linhaChao(h) + 26, imagem: objeto('moedas', { id: 'gl', tema: '', noite: false }, moedas), toque: { fala: ['Troco do pão. O pão daqui é outro nível.', 'Discrição? Mora no andar de baixo.'], item: null } }],
});
const { min } = Math;
