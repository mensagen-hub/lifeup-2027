// Mirante das Nuvens: um mar de nuvem, picos ao longe e a dragoa nadando devagar lá embaixo.
import { cenario, ceu, astro, estrelas, disco, enche, placa, poli, traco, chaoCurvo, tons, objeto, lim, TOPO, camadas, mescla, veu } from './base.js';
import { lanterna } from '../mundo/coisas.js';
export default cenario({ id: 'dm-mirante', nome: 'Mirante das Nuvens',
  fundo(g, w, h, ctx, t = tons(ctx)) {
    ceu(g, w, h, t.noite ? t.ceu : [mescla(t.ceu[0], '#e3dcff', .5), mescla(t.ceu[1], '#ffe6dc', .6)]); estrelas(g, w, h, t); astro(g, w, h, t); const b = h - 66, H = b - TOPO, pico = (x, a, l, c) => poli(g, c, [w * (x - l), b + 30], [w * (x - .035), b - H * a + 7], [w * x, b - H * a], [w * (x + .04), b - H * a + 10], [w * (x + l), b + 30]);
    pico(.62, .62, .3, t.c('#d9d0f1', .25)); pico(.93, .5, .3, t.c('#cbbfec', .12)); pico(.3, .4, .26, t.c('#d9d0f1', .3));
    // a dragoa: três voltas que saem da nuvem, cabeça com chifre e bigode
    const c = t.q('#8a83bd', '#ff9d86'), d = t.q('#b3add9', '#ffc9b2'), osso = t.q('#c9c8ea', '#fff0d8'), k = lim(h / 440, .6, 1.12), y = b + 2, arco = (x, r, l) => { traco(g, c, l, q => q.arc(x, y, r, Math.PI, 0)); traco(g, d, l * .3, q => q.arc(x, y, r - l * .3, Math.PI, 0)); }; arco(w * .79, 44 * k, 22 * k);
    const X = w * .19, Y = b - 84 * k; traco(g, c, 24 * k, q => { q.moveTo(X + 34 * k, y + 14); q.bezierCurveTo(X + 48 * k, Y + 40 * k, X + 34 * k, Y + 6 * k, X + 6 * k, Y + 2 * k); }); traco(g, d, 7 * k, q => { q.moveTo(X + 26 * k, y + 14); q.bezierCurveTo(X + 38 * k, Y + 44 * k, X + 26 * k, Y + 15 * k, X + 6 * k, Y + 11 * k); });
    for (const [a, b2, r] of [[36, 8, 8], [45, 24, 7.5], [47, 42, 7]]) disco(g, X + a * k, Y + b2 * k, r * k, osso);
    for (const [a, z] of [[14, -30], [26, -24]]) enche(g, osso, q => { q.moveTo((a - 6) * k + X, Y - 8 * k); q.quadraticCurveTo(X + (a + 4) * k, Y - 14 * k, X + (a + 14) * k, Y + z * k); q.quadraticCurveTo(X + (a + 12) * k, Y - 8 * k, X + (a + 3) * k, Y - 4 * k); q.closePath(); });
    enche(g, c, q => { q.roundRect(X - 30 * k, Y - 8 * k, 44 * k, 22 * k, 11 * k); q.roundRect(X - 10 * k, Y - 17 * k, 34 * k, 31 * k, 15 * k); }); placa(g, X - 28 * k, Y + 6 * k, 38 * k, 8 * k, 4 * k, d); disco(g, X + 2 * k, Y - 5 * k, 4.6 * k, t.q('#f1f0ff')); disco(g, X + .5 * k, Y - 5 * k, 2.6 * k, '#4a2a52'); disco(g, X - 23 * k, Y - 1.5 * k, 1.6 * k, t.q('#5b5590', '#b85a52')); traco(g, osso, 2.4 * k, q => { q.moveTo(X - 24 * k, Y + 4 * k); q.quadraticCurveTo(X - 44 * k, Y + 6 * k, X - 40 * k, Y + 24 * k); });
    // mar de nuvem e o chão do mirante
    const n = t.q('#46528a'); enche(g, n, q => { for (const [a, r, o] of [[0, 26, 6], [.13, 18, 8], [.27, 24, 10], [.42, 19, 8], [.56, 26, 12], [.71, 18, 6], [.85, 25, 8], [1, 21, 6]]) { q.moveTo(w * a + r * k, b + o); q.arc(w * a, b + o, r * k, 0, 7); } q.rect(0, b + 6, w, h - b); });
    chaoCurvo(g, w, h, t.c('#c3b3e6'), 44, 14);
    if (t.noite) { const r = lim(h * .13, 34, 58); disco(g, w - lim(w * .1, 28, 44), h - 62, r, veu('#ffcf8a', .1)); disco(g, w - lim(w * .1, 28, 44), h - 62, r * .66, veu('#ffcf8a', .16)); }
  },
  abobora: (w, h) => [w * .08, h - 38],
  nuvens: (ctx, w, h) => camadas(ctx, w, h, { nuvens: false }),
  objetos: (ctx, w, h) => [{ id: 'lanterna', nome: 'Acender a lanterna', x: w - lim(w * .1, 28, 44), y: h - 34, imagem: objeto('lanterna', tons(ctx), () => lanterna(), 1), toque: { fala: ['Ela cospe fogo. Você entra com o pão.', 'A dragoa viu a luz e abanou a cauda. Lá longe.'], item: null } }],
});
