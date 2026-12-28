// Apê com vista: a parede inteira é vidro e a cidade fica do outro lado.
import { dentro, sala, placa, predio, disco, desce, tons, objeto, lim, linhaChao, veu, TOPO, poli } from './base.js';
import { planta } from '../mundo/coisas.js';
const vidro = (w, h) => { const s = linhaChao(h), a = h > 360 ? 20 : 10; return [lim(w * .06, 16, 28), TOPO + a, w - lim(w * .06, 16, 28) * 2, s - TOPO - a - 16]; };
export default dentro({ id: 'ape', nome: 'Apê com vista', vidro,
  fundo(g, w, h, ctx, t = tons(ctx)) {
    const s = sala(g, w, h, t, { parede: '#e8ecf8', piso: '#e6cfb8', rodape: 0 }), [x, y, W, H] = vidro(w, h), base = y + H; placa(g, x - 6, y - 6, W + 12, H + 12, 12, t.caixilho);
    g.save(); g.beginPath(); g.roundRect(x, y, W, H, 7); g.clip(); g.fillStyle = desce(g, y, base, t.vidro); g.fillRect(x, y, W, H);
    if (t.cinza < .5) disco(g, x + W * .8, y + H * (t.baixo ? .5 : .24), lim(H * .09, 11, 22), t.astro);
    const longe = t.azul ? '#626f9b' : t.noite ? '#38447e' : t.c('#c3d2f2', .15), perto = t.azul ? '#44507c' : t.noite ? '#2a3466' : t.c('#9db4e6'); for (const [a, A, L] of [[0, .34, .13], [.15, .5, .1], [.27, .4, .15], [.45, .56, .1], [.57, .36, .14], [.73, .48, .1], [.85, .4, .15]]) predio(g, x + W * a, base - H * A, W * L, base, longe); for (const [a, A, L] of [[-.02, .2, .16], [.11, .32, .12], [.33, .22, .2], [.62, .28, .13], [.77, .18, .25]]) predio(g, x + W * a, base - H * A, W * L, base, perto);
    if (t.noite) for (let i = 0; i < 9; i++) placa(g, x + W * [.13, .18, .02, .65, .7, .13, .82, .92, .49][i], base - H * [.26, .2, .13, .22, .15, .13, .11, .07, .46][i], 5, 6, 1.5, '#ffd98f'); g.restore();
    g.fillStyle = t.caixilho; for (const i of [1, 2]) g.fillRect(x + W * i / 3 - 2.5, y, 5, H);
    if (t.cinza < .5) for (const i of [0, 1, 2]) { const a = x + W * i / 3 + 8, b = W / 3 - 14; poli(g, veu(t.luz, t.noite ? .07 : .45), [a, s + 8], [a + b, s + 8], [a + b - 26, h - 14], [a - 26, h - 14]); }
  },
  objetos: (ctx, w, h) => [{ id: 'planta', nome: 'Abrir a cortina para a planta', x: lim(w * .13, 38, 58), y: linhaChao(h) + 14, imagem: objeto('planta', tons(ctx), () => planta()), toque: { fala: ['Ela paga metade do aluguel em oxigênio.', 'Daqui dá para ver a padaria. Prioridades.'], item: null } }],
});
