// Cobertura: guarda-sol, guarda-corpo de vidro e a cidade lá embaixo.
import { cenario, ceu, disco, astro, estrelas, predio, placa, enche, tons, objeto, lim, linhaChao, veu, TOPO, camadas } from './base.js';
import { lanterna } from '../mundo/coisas.js';
export default cenario({ id: 'cobertura', nome: 'Cobertura',
  fundo(g, w, h, ctx, t = tons(ctx)) {
    ceu(g, w, h, t.ceu); estrelas(g, w, h, t); astro(g, w, h, t); const s = linhaChao(h), H = s - TOPO, c = t.c('#c9d6f3', .35); for (const [a, A, L] of [[-.02, .3, .13], [.13, .2, .15], [.3, .36, .1], [.42, .24, .17], [.61, .32, .1], [.73, .2, .14], [.88, .29, .15]]) predio(g, w * a, s - H * A, w * L, s, c);
    g.fillStyle = t.c('#eedcc8'); g.fillRect(0, s, w, h - s);
    // guarda-corpo
    const v = lim(h * .1, 26, 44); g.fillStyle = veu(t.noite ? '#8fa2e6' : '#ffffff', t.noite ? .1 : .42); g.fillRect(0, s - v, w, v); placa(g, -4, s - v - 5, w + 8, 6, 3, t.branco); for (let i = 0; i < 5; i++) placa(g, w * (i + .5) / 5 - 2, s - v, 4, v + 3, 2, t.branco);
    // guarda-sol e espreguiçadeira
    const x = w * .15, R = lim(w * .2, 60, 92), y = max(TOPO + 12, s - h * .42), a = R * .62; placa(g, x - 2.5, y + 4, 5, s + 12 - y, 2.5, t.branco); enche(g, t.vulto('#ff9f8f'), q => { q.moveTo(x - R, y + a); q.bezierCurveTo(x - R * .9, y - a * .35, x + R * .9, y - a * .35, x + R, y + a); q.closePath(); }); enche(g, t.q('#97a3d2', '#ffd0c4'), q => { q.moveTo(x - R * .36, y + a); q.bezierCurveTo(x - R * .3, y - a * .06, x + R * .3, y - a * .06, x + R * .36, y + a); q.closePath(); });
    if (t.noite) { const r = lim(h * .13, 34, 58); disco(g, w - lim(w * .12, 32, 50), linhaChao(h) - 12, r, veu('#ffcf8a', .1)); disco(g, w - lim(w * .12, 32, 50), linhaChao(h) - 12, r * .66, veu('#ffcf8a', .16)); }
  },
  nuvens: (ctx, w, h) => camadas(ctx, w, h, { y: .24, x: w * .5 }),
  objetos: (ctx, w, h) => [{ id: 'lanterna', nome: 'Acender a lanterna', x: w - lim(w * .12, 32, 50), y: linhaChao(h) + 16, imagem: objeto('lanterna', tons(ctx), () => lanterna(), 1), toque: { fala: ['Luz de clima. O clima é seu.', 'O vizinho de baixo acendeu a dele também.'], item: null } }],
});
const { max } = Math;
