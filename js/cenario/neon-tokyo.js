// Laje do 27: a noite nunca acaba, o letreiro da tigela acende e o chão molhado repete tudo.
import { cenario, desce, predio, placa, traco, poli, objeto, lim, linhaChao, veu, TOPO, preso, luz, camadas, periodo } from './base.js';
import { latinha } from './pecas.js';
const { max } = Math, ROSA = '#ff78b7', CIANO = '#7fe6ea';
const placar = (w, h) => { const L = lim(w * .17, 54, 78), H = linhaChao(h) - TOPO, A = Math.min(L * 1.5, H - 46); return [w - L - lim(w * .055, 14, 26), TOPO + 26 + max(0, H - A - 46) * .14, L, A]; };
export default cenario({ id: 'nt-cobertura', nome: 'Laje do 27', texto: () => 'claro', luz: ctx => ({ ...luz(preso(ctx, 22)), ambiente: '#b7a6e0', chave: { ...luz(preso(ctx, 22)).chave, cor: '#ffd3ea', x: .5, dir: [.5, .5, .6] } }),
  fundo(g, w, h, ctx) {
    const s = linhaChao(h), H = s - TOPO, dia = periodo(ctx) !== 'noite'; g.fillStyle = desce(g, TOPO * .7, s, ['#251d50', '#4a2f7d', dia ? '#b86a9c' : '#8a4c92']); g.fillRect(0, 0, w, h);
    for (const [a, A, L] of [[-.02, .5, .16], [.17, .36, .13], [.33, .6, .12], [.48, .42, .15], [.66, .54, .12], [.81, .4, .2]]) predio(g, w * a, s - H * A, w * L, s, '#4b3482'); for (const [a, A, L] of [[.08, .26, .18], [.4, .2, .2], [.7, .27, .16]]) predio(g, w * a, s - H * A, w * L, s, '#38266b');
    for (let i = 0; i < 6; i++) placa(g, w * [.02, .37, .39, .69, .52, .9][i], s - H * [.4, .5, .42, .44, .34, .3][i], 5, 6, 1.5, i % 2 ? CIANO : '#ffd98f');
    // caixa d'água na laje
    const x = w * .15, e = lim(h / 430, .66, 1.1), y = s - 40 * e; for (const d of [-20, 16]) placa(g, x + d * e, y - 4, 5 * e, 46 * e, 2, '#241a4e'); placa(g, x - 29 * e, y - 44 * e, 58 * e, 44 * e, 6 * e, '#2a1d58'); poli(g, '#2a1d58', [x - 35 * e, y - 42 * e], [x, y - 66 * e], [x + 35 * e, y - 42 * e]); placa(g, x - 29 * e, y - 24 * e, 58 * e, 4 * e, 0, '#43307f');
    g.fillStyle = '#2b2157'; g.fillRect(0, s, w, h - s); placa(g, -4, s - 5, w + 8, 9, 4.5, '#3d2d78');
    // letreiro
    const [X, Y, L, A] = placar(w, h), m = X + L / 2, r = L * .27, k = Y + A * .6; placa(g, m - 2, Y + A, 4, s - Y - A, 2, '#241a4e'); for (const d of [24, 12]) placa(g, X - d, Y - d, L + d * 2, A + d * 2, 14 + d, veu(ROSA, .11)); placa(g, X, Y, L, A, 14, '#2a1c5a'); traco(g, ROSA, 4, q => q.roundRect(X + 5, Y + 5, L - 10, A - 10, 10)); traco(g, CIANO, 4, q => { q.moveTo(m - r, k); q.lineTo(m + r, k); q.moveTo(m - r * .86, k + 1); q.quadraticCurveTo(m - r * .7, k + r * .95, m, k + r * .95); q.quadraticCurveTo(m + r * .7, k + r * .95, m + r * .86, k + 1); }); for (const d of [-.45, 0, .45]) traco(g, '#ffe3f1', 3, q => { q.moveTo(m + r * d, k - r * .4); q.quadraticCurveTo(m + r * (d + .28), k - r * .75, m + r * d, k - r * 1.1); });
    // reflexo
    for (const [a, b, c, o] of [[m - 16, 10, ROSA, .5], [m + 4, 14, ROSA, .34], [m - 30, 6, CIANO, .4], [w * .14, 9, '#9a86e0', .28], [w * .4, 7, CIANO, .22]]) placa(g, a, s + 10, b, (h - s) * .62, b / 2, veu(c, o));
  },
  nuvens: (ctx, w, h) => camadas(preso(ctx, 22, 'chuva'), w, h, { nuvens: false }),
  objetos: (ctx, w, h) => [{ id: 'latinha', nome: 'Pegar uma latinha quente', x: lim(w * .27, 74, 118), y: linhaChao(h) + 20, imagem: objeto('latinha', { id: 'neon', tema: '', noite: false }, latinha), toque: { fala: ['Chocolate quente em lata. A mão agradece.', 'O letreiro acendeu. Ele só acende quando você chega.'], item: null } }],
});
