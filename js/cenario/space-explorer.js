// Doca da Terceira Lua: chão de cratera, um planeta menta nascendo, a nave gorducha estacionada e a luneta apontada para casa.
import { cenario, desce, disco, enche, placa, chaoCurvo, objeto, lim, luz, preso, escura, TOPO, veu, max } from './base.js';
import { luneta } from './pecas.js';
const nave = (g, x, y, e, n) => { const casco = n ? '#cfd2f2' : '#f3efff', som = n ? '#a9a8dc' : '#d5cdf3', rosa = '#ff9fc6';
  for (const d of [-1, 1]) enche(g, rosa, q => { q.moveTo(x + d * 24 * e, y - 62 * e); q.quadraticCurveTo(x + d * 52 * e, y - 44 * e, x + d * 45 * e, y); q.lineTo(x + d * 36 * e, y); q.quadraticCurveTo(x + d * 36 * e, y - 24 * e, x + d * 20 * e, y - 22 * e); q.closePath(); });
  placa(g, x - 13 * e, y - 22 * e, 26 * e, 13 * e, 5 * e, '#7468c4'); const corpo = q => { q.moveTo(x, y - 142 * e); q.bezierCurveTo(x + 46 * e, y - 108 * e, x + 40 * e, y - 44 * e, x + 22 * e, y - 18 * e); q.lineTo(x - 22 * e, y - 18 * e); q.bezierCurveTo(x - 40 * e, y - 44 * e, x - 46 * e, y - 108 * e, x, y - 142 * e); q.closePath(); };
  enche(g, casco, corpo); g.save(); g.beginPath(); corpo(g); g.clip(); g.fillStyle = som; g.beginPath(); g.ellipse(x - 34 * e, y - 70 * e, 24 * e, 90 * e, 0, 0, 7); g.fill(); g.fillStyle = rosa; g.fillRect(x - 60 * e, y - 145 * e, 120 * e, 32 * e); g.restore(); disco(g, x + 2 * e, y - 80 * e, 16 * e, '#7468c4'); disco(g, x + 2 * e, y - 80 * e, 11 * e, '#9df3d8'); disco(g, x - 2 * e, y - 84 * e, 3.4 * e, '#e6fff6'); };
export default cenario({ id: 'se-doca', nome: 'Doca da Terceira Lua', texto: () => 'claro', luz: ctx => ({ ...luz(preso(ctx, 22)), ambiente: '#a9a4e6', chave: { ...luz(preso(ctx, 22)).chave, cor: '#e6eeff', x: .6, dir: [.6, .6, .5] } }),
  fundo(g, w, h, ctx) {
    const n = escura(ctx), b = h - lim(h * .2, 60, 92), H = b - TOPO; g.fillStyle = desce(g, TOPO * .7, b, n ? ['#1f1950', '#33297a', '#5a489f'] : ['#2a2168', '#4a3b9c', '#8a72cc']); g.fillRect(0, 0, w, h);
    for (let i = 0; i < 12; i++) disco(g, w * ((i * .381 + .06) % 1), TOPO + 8 + H * .7 * ((i * .618 + .13) % 1), i % 4 ? 1.1 : 1.8, veu('#e9e6ff', i % 4 ? .55 : .9));
    // planeta e as outras duas luas
    const R = lim(Math.min(w * .3, H * .5), 56, 150), X = w * .3, Y = b - R * .32; disco(g, X, Y, R * 1.14, veu('#8ff0d0', .1)); disco(g, X, Y, R, '#7fdcc4'); g.save(); g.beginPath(); g.arc(X, Y, R, 0, 7); g.clip(); for (const [k, a] of [[-.52, .13], [-.12, .2]]) placa(g, X - R * 1.1, Y + R * k, R * 2.2, R * a, R * a / 2, '#a5ecd6'); g.restore();
    const r = lim(h * .035, 9, 17); disco(g, w * .6, TOPO + max(r + 6, H * .14), r, '#ffd9a8'); disco(g, w * .69, TOPO + max(r + 6, H * .14) + r * 1.5, r * .5, '#ffb5e0');
    // chão da lua
    chaoCurvo(g, w, h, n ? '#8379c4' : '#b9aee8', h - b, 18); for (const [x, y, l] of [[.09, 30, 20], [.42, 18, 13], [.6, 40, 17], [.93, 20, 15]]) { enche(g, n ? '#6d63b0' : '#a294da', q => q.ellipse(w * x, b + y, l, l * .3, 0, 0, 7)); }
    const e = lim(H / 210, .56, 1.24), x = w - lim(w * .17, 52, 82); placa(g, x - 58 * e, b + 6, 116 * e, 9, 4.5, '#ffab78'); nave(g, x, b + 8, e, n);
  },
  nuvens: () => [],
  objetos: (ctx, w, h) => [{ id: 'luneta', nome: 'Olhar pela luneta', x: lim(w * .13, 38, 60), y: h - 40, imagem: objeto('luneta', { id: 'se', tema: '', noite: false }, luneta), toque: { fala: ['Dá para ver sua casa daqui. Alguém esqueceu a luz acesa.', 'Uma estrela cadente. O pedido já vinha escrito: dormir cedo.'], item: null } }],
});
