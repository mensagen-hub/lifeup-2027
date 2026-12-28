// Castelo do Outro Lado: a lua do tamanho da tela, o castelo que flutua e um chá que não esfria.
import { cenario, desce, disco, enche, placa, poli, predio, chaoCurvo, tons, objeto, lim, TOPO, veu, preso, luz, estrelas } from './base.js';
import { xicara } from './pecas.js';
export default cenario({ id: 'dd-castelo', nome: 'Castelo do Outro Lado', texto: () => 'claro', luz: ctx => ({ ...luz(preso(ctx, 22)), ambiente: '#b0a2e4', chave: { ...luz(preso(ctx, 22)).chave, cor: '#f3e6ff' } }),
  fundo(g, w, h, ctx) {
    g.fillStyle = desce(g, TOPO * .7, h - 50, ['#1e1843', '#3a2a74', '#6a4aa8']); g.fillRect(0, 0, w, h); estrelas(g, w, h, tons(preso(ctx, 22, 'sol')), 8, '#e9dcff');
    const b = h - 58, H = b - TOPO, R = min(w * .36, H * .52), x = w * .56, y = TOPO + 8 + R; disco(g, x, y, R * 1.1, veu('#f4e9c8', .1)); disco(g, x, y, R, '#efe3c6'); for (const [a, c, r] of [[.42, -.38, .15], [.6, .16, .1], [.2, .52, .08]]) disco(g, x + R * a, y + R * c, R * r, '#e2d3b8');
    // ilha e castelo
    const k = lim(h / 440, .58, 1.14), X = w * .165, Y = TOPO + H * .6, S = '#2a1f58', s = '#3a2c74'; enche(g, s, q => { q.moveTo(X - 56 * k, Y); q.quadraticCurveTo(X - 40 * k, Y + 22 * k, X - 12 * k, Y + 34 * k); q.quadraticCurveTo(X - 2 * k, Y + 52 * k, X + 6 * k, Y + 34 * k); q.quadraticCurveTo(X + 40 * k, Y + 22 * k, X + 56 * k, Y); q.closePath(); });
    const torre = (d, l, a, t = 1) => { predio(g, X + (d - l / 2) * k, Y - a * k, l * k, Y + 1, S, 0); if (t) poli(g, S, [X + (d - l / 2 - 3) * k, Y - a * k + 1], [X + d * k, Y - (a + l * 1.25) * k], [X + (d + l / 2 + 3) * k, Y - a * k + 1]); }; torre(0, 62, 26, 0); torre(-30, 15, 42); torre(29, 15, 36); torre(2, 21, 58); for (const [a, c] of [[2, 44], [-30, 28], [29, 23], [2, 14]]) placa(g, X + (a - 2.6) * k, Y - c * k, 5.2 * k, 9 * k, 2.6 * k, '#ffd98f');
    for (const [a, c, r] of [[w * .78, TOPO + H * .5, 9], [w * .87, TOPO + H * .4, 6]]) enche(g, S, q => { q.moveTo(a, c); q.quadraticCurveTo(a - r * .6, c - r * .8, a - r * 1.7, c - r * .4); q.quadraticCurveTo(a - r, c + r * .2, a - r * .5, c + r * .5); q.quadraticCurveTo(a, c + r * .9, a + r * .5, c + r * .5); q.quadraticCurveTo(a + r, c + r * .2, a + r * 1.7, c - r * .4); q.quadraticCurveTo(a + r * .6, c - r * .8, a, c); });
    chaoCurvo(g, w, h, '#33266b', 58);
  },
  nuvens: () => [],
  objetos: (ctx, w, h) => [{ id: 'cha', nome: 'Tomar um gole de chá', x: lim(w * .2, 54, 88), y: h - 42, imagem: objeto('xicara', { id: 'dd', tema: '', noite: false }, xicara), toque: { fala: ['A escuridão chegou cedo e já lavou a louça.', 'Chá de meia-noite. Tem gosto de feriado.'], item: null } }],
});
const { min } = Math;
