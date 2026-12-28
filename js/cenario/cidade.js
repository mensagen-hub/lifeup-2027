// Cidade do futuro: torres redondas, um anel no céu e o trem que passa sem encostar em nada.
import { cenario, ceu, astro, estrelas, placa, enche, traco, chaoCurvo, tons, objeto, lim, TOPO, camadas, disco } from './base.js';
import { robo } from '../mundo/coisas.js';
export default cenario({ id: 'cidade', nome: 'Cidade do futuro',
  fundo(g, w, h, ctx, t = tons(ctx)) {
    ceu(g, w, h, t.ceu); estrelas(g, w, h, t); astro(g, w, h, t); const b = h - 40, H = b - TOPO, torre = (x, a, l, c) => placa(g, w * x - w * l / 2, b - H * a, w * l, H * a + 20, w * l / 2, c), longe = t.c('#cdd6fb', .25), perto = t.c('#a9b8f5');
    for (const [x, a, l] of [[.04, .5, .13], [.3, .66, .1], [.44, .5, .13], [.62, .74, .09], [.79, .52, .12], [.97, .62, .13]]) torre(x, a, l, longe);
    torre(.17, .84, .15, perto); torre(.9, .44, .17, perto); torre(.02, .36, .16, perto);
    // anel da torre alta e janelinhas em fila
    const y = b - H * .62, X = w * .17; enche(g, t.c('#ffffff'), q => q.ellipse(X, y, w * .125, 6.5, 0, 0, 7)); enche(g, t.c('#dfe5ff'), q => q.ellipse(X, y - 2.5, w * .125, 5, 0, 0, 7)); for (let i = 0; i < 4; i++) disco(g, X, b - H * (.52 - i * .09), 3, (t.noite ? '#ffd98f' : t.c('#e4eaff')));
    // trilho e trem
    const Y = b - H * .3; traco(g, t.branco, 4, q => { q.moveTo(-4, Y + 8); q.quadraticCurveTo(w * .5, Y - 14, w + 4, Y + 8); }); g.save(); g.translate(w * .77, Y - 9); g.rotate(.07); placa(g, -26, -8, 58, 16, 8, t.branco); placa(g, -16, -4, 38, 5, 2.5, (t.noite ? '#ffd98f' : t.c('#7fa6f2'))); g.restore();
    chaoCurvo(g, w, h, t.c('#b5e0d6'));
  },
  nuvens: (ctx, w, h) => camadas(ctx, w, h, { y: .26, x: w * .36 }),
  objetos: (ctx, w, h) => [{ id: 'robo', nome: 'Cumprimentar o robô', x: lim(w * .16, 40, 70), y: h - 42, imagem: objeto('robo', tons(ctx), () => robo(1)), toque: { fala: ['Ele atualizou o humor para "bom".', 'Bip. Quer dizer oi. Ou cuidado. Provavelmente oi.'], item: null } }],
});
