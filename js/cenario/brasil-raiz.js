// Quintal Pé na Areia: o coqueiro, o mar e o isopor. O resto é tarde livre.
import { cenario, ceu, astro, estrelas, enche, poli, placa, colina, tons, objeto, lim, TOPO, camadas, veu } from './base.js';
import { palmeira } from './golden-legend.js';
import { isopor } from '../pacotes/brasil-raiz/quintal.js';
export default cenario({ id: 'br-quintal', nome: 'Quintal Pé na Areia',
  fundo(g, w, h, ctx, t = tons(ctx)) {
    ceu(g, w, h, t.ceu); estrelas(g, w, h, t); astro(g, w, h, t); const m = h - lim(h * .27, 74, 128), a = h - lim(h * .165, 52, 76);
    colina(g, t.c('#a9d9c6', .3), [[w * .5, m + 1], [w * .7, m - lim(h * .09, 16, 42)], [w * .86, m - lim(h * .05, 10, 22)], [w + 2, m - lim(h * .11, 20, 50)]], m + 2);
    g.fillStyle = t.c('#7ccfd2'); g.fillRect(0, m, w, h - m); g.fillStyle = t.c('#a4e0dd'); g.fillRect(0, m + (a - m) * .46, w, h);
    // jangada
    const x = w * .72, y = m + 9; poli(g, t.branco, [x, y - 34], [x + 21, y - 4], [x, y - 4]); poli(g, t.vulto('#ffb26b'), [x - 3, y - 27], [x - 3, y - 4], [x - 15, y - 4]); placa(g, x - 18, y - 2, 42, 6, 3, t.vulto('#b07a52', .3));
    // areia com espuma
    enche(g, veu(t.noite ? '#8f9fd6' : '#ffffff', t.noite ? .5 : .9), q => { q.moveTo(0, a - 7); q.bezierCurveTo(w * .3, a - 23, w * .66, a + 3, w, a - 12); q.lineTo(w, h); q.lineTo(0, h); q.closePath(); }); enche(g, t.c('#f8e2b6'), q => { q.moveTo(0, a - 1); q.bezierCurveTo(w * .3, a - 17, w * .66, a + 9, w, a - 6); q.lineTo(w, h); q.lineTo(0, h); q.closePath(); });
    palmeira(g, w * .1, a + 14, lim((h - TOPO) * .66, 104, 236), t.vulto('#b98a62', .35), 1, t.vulto('#6fc191'));
  },
  nuvens: (ctx, w, h) => camadas(ctx, w, h, { y: .16, x: w * .5 }),
  objetos: (ctx, w, h) => [{ id: 'isopor', nome: 'Abrir o isopor', x: w - lim(w * .12, 34, 50), y: h - 40, imagem: objeto('isopor', tons(ctx), () => isopor()), toque: { fala: ['Só tem gelo e uma água de coco. A água de coco é sua.', 'Alguém escreveu "não abrir". Já era.'], item: null } }],
});
