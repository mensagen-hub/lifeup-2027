// Abertura: colinas, uma estrada que vai até o sol e uma árvore. O convite inteiro cabe em cinco formas.
import { cenario, ceu, estrelas, disco, enche, placa, colina, chaoCurvo, tons, lim, veu, camadas, TOPO } from './base.js';
export default cenario({ id: 'abertura', nome: 'Abertura', semFesta: true,
  fundo(g, w, h, ctx, t = tons(ctx)) {
    ceu(g, w, h, t.ceu); estrelas(g, w, h, t, 9); const a = lim(h * .27, 76, 150), R = lim(w * .19, 48, 82), X = w * .27, Y = max(h - a - R * .5, TOPO + R * 1.4); if (t.cinza < .6) { disco(g, X, Y, R * 1.35, veu(t.astro, t.noite ? .08 : .3)); disco(g, X, Y, R, t.astro); }
    colina(g, t.c('#cfe9e0', .12), [[-2, h - a * .92], [w * .3, h - a * 1.22], [w * .72, h - a * .8], [w + 2, h - a * 1.02]], h); colina(g, t.c('#b3dfca'), [[-2, h - a * .7], [w * .24, h - a * .84], [w * .66, h - a * .56], [w + 2, h - a * .7]], h);
    chaoCurvo(g, w, h, t.c('#9fd6b9'), 54);
    // estrada
    enche(g, t.q('#59659a', '#fdf0d3'), q => { q.moveTo(w * .235, h - a * .835); q.bezierCurveTo(w * .1, h - a * .66, w * .36, h - a * .6, w * .06, h); q.lineTo(w * .34, h); q.bezierCurveTo(w * .46, h - a * .6, w * .14, h - a * .66, w * .25, h - a * .835); q.closePath(); });
    const x = w * .87, y = h - a * .58, r = lim(h * .055, 15, 30); placa(g, x - 3, y - r * 1.6, 6, r * 2.1, 3, t.vulto('#b98d6c', .4)); disco(g, x, y - r * 2.1, r, t.vulto('#86c9a6', .12)); disco(g, x + r * .75, y - r * 1.6, r * .68, t.vulto('#97d3b3'));
  },
  nuvens: (ctx, w, h) => camadas(ctx, w, h, { y: .4, x: w * .66 }),
});
const { max } = Math;
