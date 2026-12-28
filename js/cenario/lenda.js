// Templo da lenda: um pórtico claro, a montanha e o sol que nasce bem atrás de quem chegou até aqui.
import { cenario, ceu, placa, disco, colina, tons, objeto, lim, TOPO, veu, linhaChao, mescla, camadas } from './base.js';
import { trofeu } from '../mundo/coisas.js';
export default cenario({ id: 'lenda', nome: 'Templo da lenda',
  fundo(g, w, h, ctx, t = tons(ctx)) {
    ceu(g, w, h, t.noite ? t.ceu : [mescla(t.ceu[0], '#e6dbff', .55), mescla(t.ceu[1], '#ffe9c9', .6)]); const s = linhaChao(h), T = TOPO + 8, H = s - T, ouro = t.q('#e9c778', '#ffd27a');
    colina(g, t.c('#d8cdf0', .2), [[-2, s - H * .3], [w * .28, s - H * .52], [w * .5, s - H * .34], [w * .74, s - H * .58], [w + 2, s - H * .3]], h); const R = min(w * .27, H * .42), y = s - H * .46; disco(g, w * .48, y, R * 1.2, veu('#fff4d6', t.noite ? .1 : .5)); disco(g, w * .48, y, R, t.azul ? t.astro : t.noite ? '#efe2bd' : t.c('#ffe3a3'));
    // degraus
    g.fillStyle = t.c('#efe4f4'); g.fillRect(0, s, w, h - s); placa(g, w * .1, s - 8, w * .8, 12, [6, 6, 0, 0], t.c('#fbf4fb')); placa(g, w * .04, s + 3, w * .92, 12, [6, 6, 0, 0], t.c('#f5ebf7'));
    placa(g, lim(w * .26, 70, 112) - 15, s - 12, 30, 24, 5, t.c('#e6d6ea')); placa(g, lim(w * .26, 70, 112) - 18, s - 14, 36, 7, 3.5, t.c('#fffafc'));
    // pórtico
    const L = lim(w * .085, 26, 40), M = t.c('#fbf3ee'), m = t.c('#e3d3e2'); for (const x of [w * .1, w * .9 - L]) { placa(g, x, T + 18, L, s - T - 20, 2, M); placa(g, x + L * .66, T + 18, L * .34, s - T - 20, 2, m); placa(g, x - 6, s - 14, L + 12, 12, 4, M); placa(g, x - 6, T + 22, L + 12, 9, 4, M); } placa(g, w * .035, T, w * .93, 22, 6, M); placa(g, w * .035, T + 15, w * .93, 5, 2.5, ouro);
  },
  nuvens: (ctx, w, h) => camadas(ctx, w, h, { nuvens: false }),
  objetos: (ctx, w, h) => [{ id: 'trofeu', nome: 'Tocar o troféu', x: lim(w * .26, 70, 112), y: linhaChao(h) - 13, imagem: objeto('trofeu', tons(ctx), () => trofeu()), toque: { fala: ['Seu nome já estava gravado. Alguém acreditou antes.', 'Pesa pouco. Demorou muito.'], item: null } }],
});
const { min } = Math;
