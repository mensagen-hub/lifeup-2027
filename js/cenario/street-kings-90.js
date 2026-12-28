// Quadra do Viaduto: arcos ao fundo, a tabela e o chão laranja da quadra. O skate já está ali.
import { cenario, ceu, astro, estrelas, placa, enche, traco, chaoCurvo, tons, objeto, lim, linhaChao, camadas, TOPO, max } from './base.js';
import { skate, bola } from '../mundo/coisas.js';
export default cenario({ id: 'sk-quadra', nome: 'Quadra do Viaduto',
  fundo(g, w, h, ctx, t = tons(ctx)) {
    ceu(g, w, h, t.ceu); estrelas(g, w, h, t); const s = linhaChao(h) - 6, H = s - TOPO; astro(g, w, h, t, [w * .32, TOPO + max(26, H * .22), lim(h * .062, 17, 27)]);
    // viaduto: um tabuleiro e quatro arcos
    const y = s - H * .5, A = lim(H * .085, 13, 24), c = t.vulto('#cfc4e6', .4), n = 4, L = w * 1.1 / n; g.fillStyle = c; g.fillRect(-4, y, w + 8, s - y + 4);
    // o vão dos arcos
    for (let i = 0; i < n; i++) { const x = -w * .05 + L * i + L * .1, l = L * .8, r = l / 2, k = Math.min(r, (s - y - A) * .8); enche(g, t.azul ? '#85819f' : t.noite ? '#3a4680' : t.ceu[1], q => { q.moveTo(x, s + 5); q.lineTo(x, y + A + k); q.ellipse(x + r, y + A + k, r, k, 0, Math.PI, 0); q.lineTo(x + l, s + 5); q.closePath(); }); }
    placa(g, -6, y - 5, w + 12, 9, 4.5, t.vulto('#e2daf2', .25));
    // quadra
    chaoCurvo(g, w, h, t.q('#4d4a80', '#f2a98e'), h - s, 10); traco(g, t.noite ? '#8a93c9' : '#fff0e2', 3.5, q => q.ellipse(w * .5, h + 6, w * .43, (h - s) * .78, 0, Math.PI, 0));
    // tabela
    const e = lim(H / 200, .6, 1.24), x = w - lim(w * .15, 50, 74), T = max(TOPO + 10, s - 172 * e), aro = '#ff8d6b'; placa(g, x + 3 * e, T + 20 * e, 7 * e, s + 14 - T - 20 * e, 3, t.vulto('#8f88b3', .15)); placa(g, x - 34 * e, T, 74 * e, 50 * e, 7 * e, t.q('#b4bfe8')); traco(g, t.vulto('#ff9f8f'), 3 * e, q => q.roundRect(x - 12 * e, T + 17 * e, 30 * e, 22 * e, 3)); placa(g, x - 17 * e, T + 46 * e, 40 * e, 6 * e, 3 * e, aro); traco(g, t.noite ? '#9aa6d8' : '#ffffff', 2, q => { for (const [a, b] of [[-14, -7], [-3, 0], [9, 6], [20, 13]]) { q.moveTo(x + a * e, T + 53 * e); q.lineTo(x + b * e, T + 74 * e); } q.moveTo(x - 10 * e, T + 63 * e); q.lineTo(x + 16 * e, T + 63 * e); });
  },
  abobora: (w, h) => [w * .3, linhaChao(h) + 8],
  nuvens: (ctx, w, h) => camadas(ctx, w, h, { y: .24, x: w * .5 }),
  objetos: (ctx, w, h) => [{ id: 'skate', nome: 'Dar uma volta de skate', x: lim(w * .17, 54, 78), y: h - 38, imagem: objeto('skate', tons(ctx), () => skate()), toque: { fala: ['Ele anda sozinho. Você só acompanha.', 'Caiu? Levanta com estilo que ninguém viu.'], item: null } }, { id: 'bola', nome: 'Arremessar', x: w - lim(w * .1, 28, 44), y: h - 42, imagem: objeto('bola', tons(ctx), () => bola()), toque: { fala: ['Caiu! E nem encostou no aro.', 'Quase. O viaduto inteiro prendeu a respiração.'], item: null } }],
});
