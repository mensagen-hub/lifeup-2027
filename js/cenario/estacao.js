// Estação espacial: uma escotilha enorme atrás de você e um planeta passando devagar.
import { dentro, sala, placa, disco, enche, desce, tons, objeto, lim, linhaChao, TOPO, veu, traco } from './base.js';
import { planta } from '../mundo/coisas.js';
export default dentro({ id: 'estacao', nome: 'Estação espacial',
  fundo(g, w, h, ctx, t = tons({ ...ctx, clima: 'sol' })) {
    const s = sala(g, w, h, t, { parede: '#e6e9f7', piso: '#cdd2ea', rodape: 0 }), R = min((s - TOPO - 22) / 2, w * .4), x = w * .5, y = TOPO + 12 + R; placa(g, -20, s - 9, w + 40, 18, 9, t.c('#b9c0e2'));
    disco(g, x, y, R + 10, t.caixilho); disco(g, x, y, R + 3, t.c('#c3cae9')); g.save(); g.beginPath(); g.arc(x, y, R, 0, 7); g.clip(); g.fillStyle = desce(g, y - R, y + R, ['#1b2250', '#3b3f86']); g.fillRect(x - R, y - R, R * 2, R * 2);
    for (let i = 0; i < 16; i++) disco(g, x - R + R * 2 * ((i * .618 + .1) % 1), y - R + R * 1.7 * ((i * .381 + .05) % 1), i % 4 ? 1.1 : 1.8, veu('#e6ebff', i % 4 ? .6 : .95));
    const P = R * .27, a = x + R * .56, b = y - R * .32; g.save(); g.translate(a, b); g.rotate(-.32); disco(g, 0, 0, P, '#ffb59e'); enche(g, '#ffd0ba', q => q.ellipse(-P * .25, -P * .3, P * .6, P * .34, 0, 0, 7)); traco(g, '#ffe3b8', max(3, P * .16), q => q.ellipse(0, 0, P * 1.75, P * .42, 0, -.42, Math.PI + .42)); g.restore();
    disco(g, x - R * .5, y + R * 1.62, R * 1.12, '#6fa8ec'); disco(g, x - R * .62, y + R * 1.72, R * 1.12, '#8fd0b4'); g.restore();
  },
  objetos: (ctx, w, h) => [{ id: 'planta', nome: 'Ver se a planta flutua', x: lim(w * .12, 34, 54), y: linhaChao(h) + 16, imagem: objeto('planta', tons({ ...ctx, clima: 'sol' }), () => planta(1)), toque: { fala: ['A única jardineira num raio de 400 quilômetros.', 'Ela nasceu aqui. Acha a Terra exagerada.'], item: null } }],
});
const { min, max } = Math;
