// Quarto do Player: a tela grande com um jogo parado na fase um, a fita de luz na parede e a cadeira que gira.
import { dentro, sala, placa, disco, tons, objeto, lim, linhaChao, TOPO, veu, max } from './base.js';
import { controle } from './pecas.js';
const mesa = (w, h) => { const e = lim((linhaChao(h) - TOPO) / 210, .6, 1.22), L = lim(w * .44, 132, 206); return [w - L + 10, linhaChao(h) + 12 - 56 * e, L, e]; };
export default dentro({ id: 'gr-quarto', nome: 'Quarto do Player',
  fundo(g, w, h, ctx, t = tons({ ...ctx, clima: 'sol' })) {
    const s = sala(g, w, h, t, { parede: '#ece5fc', piso: '#c6b6ea' }), [mx, my, L, e] = mesa(w, h);
    // fita de luz, tela e jogo
    const W = lim(L * .74, 96, 150), A = Math.min(W * .62, my - TOPO - 26), x = mx + (L - 10 - W) / 2, y = my - A - 13 * e; for (const [d, o] of [[20, .16], [10, .2]]) placa(g, x - d, max(TOPO, y - d), W + d * 2, A + d * 2 - 4, 12 + d, veu('#ff9fd0', t.noite ? o * .8 : o * 1.4)); placa(g, x + W / 2 - 5 * e, my - 16 * e, 10 * e, 16 * e, 2, t.vulto('#6d5fae', .3)); placa(g, x + W / 2 - 20 * e, my - 5 * e, 40 * e, 6 * e, 3, t.vulto('#6d5fae', .3)); placa(g, x, y, W, A, 9, '#4a3d8c'); g.save(); g.beginPath(); g.roundRect(x + 5, y + 5, W - 10, A - 10, 5); g.clip(); g.fillStyle = '#8fd8f2'; g.fillRect(x, y, W, A); disco(g, x + W * .8, y + A * .3, A * .1, '#fff0b8'); const u = A * .09; g.fillStyle = '#7fd6a2'; g.fillRect(x, y + A - u * 3, W * .56, u * 3); g.fillRect(x + W * .7, y + A - u * 3, W, u * 3); g.fillStyle = '#ffb14a'; g.fillRect(x + W * .4, y + A * .4, u * 3.4, u); g.fillStyle = '#ff7d8f'; g.fillRect(x + W * .24, y + A - u * 5, u * 1.8, u * 2); g.fillStyle = '#ffe07a'; for (const a of [.43, .5]) g.fillRect(x + W * a, y + A * .24, u, u); g.restore();
    // mesa
    placa(g, mx + 10, my + 4, 7, s + 14 - my, 3, t.vulto('#9c8bd0', .3)); placa(g, w - 18, my + 4, 7, s + 14 - my, 3, t.vulto('#9c8bd0', .3)); placa(g, mx, my, L + 10, 9 * e, 4, t.q('#8b93cb'));
    // cadeira
    const k = e * 1.02, X = lim(w * .15, 44, 68), Y = s + 16, c = t.vulto('#8f6fe0', .1), d = t.vulto('#ffb56b'); placa(g, X - 24 * k, Y - 5 * k, 48 * k, 6 * k, 3 * k, t.vulto('#6d5fae', .35)); placa(g, X - 3 * k, Y - 26 * k, 6 * k, 24 * k, 2, t.vulto('#6d5fae', .35)); placa(g, X - 23 * k, Y - 126 * k, 46 * k, 92 * k, 17 * k, c); placa(g, X - 14 * k, Y - 136 * k, 28 * k, 26 * k, 10 * k, c); for (const a of [-15, 9]) placa(g, X + a * k, Y - 106 * k, 6 * k, 58 * k, 3 * k, d); placa(g, X - 11 * k, Y - 129 * k, 22 * k, 11 * k, 5 * k, d); placa(g, X - 29 * k, Y - 44 * k, 58 * k, 20 * k, 10 * k, c); for (const a of [-1, 1]) { placa(g, X + a * 27 * k - 2.5 * k, Y - 64 * k, 5 * k, 26 * k, 2, t.vulto('#6d5fae', .2)); placa(g, X + a * 27 * k - 7 * k, Y - 68 * k, 14 * k, 8 * k, 4 * k, t.vulto('#6d5fae', .2)); }
  },
  abobora: (w, h) => [w * .31, linhaChao(h) + 14],
  objetos(ctx, w, h) { const [x, , L] = mesa(w, h); return [{ id: 'controle', nome: 'Apertar o start', x: x + L * .74, y: h - 40, imagem: objeto('controle', tons({ ...ctx, clima: 'sol' }), controle), toque: { fala: ['Jogador 1, pode entrar.', 'Só mais uma fase. Palavra de player.'], item: null } }]; },
});
