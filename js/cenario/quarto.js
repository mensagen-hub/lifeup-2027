// Meu quarto: parede creme, uma janela grande e a cama. A manhã entra e deita no chão.
import { dentro, sala, janela, luzNoChao, placa, colina, tons, objeto, lim, linhaChao, TOPO } from './base.js';
import { planta } from '../mundo/coisas.js';
const vidro = (w, h) => { const s = linhaChao(h), W = lim(w * .25, 72, 108), H = lim(s - TOPO - 62, 54, 150); return [w - W - lim(w * .07, 18, 34), TOPO + 10 + (s - TOPO - 62 - H) * .3, W, H]; };
export default dentro({ id: 'quarto', nome: 'Meu quarto', vidro,
  fundo(g, w, h, ctx, t = tons(ctx)) {
    const s = sala(g, w, h, t, { parede: '#f7ecdd', piso: '#ecd3b6' }), v = vidro(w, h);
    luzNoChao(g, w, h, t, v[0] - 34, v[2]); janela(g, t, ...v, { vista: (q, x, y, W, H) => colina(q, t.c('#a9d9bf'), [[x, y + H * .8], [x + W * .4, y + H * .68], [x + W, y + H * .84]], y + H) });
    // cama: cabeceira, colchão, travesseiro e coberta
    const e = lim(h / 340, .74, 1.3), L = lim(w * .3, 92, 134), y = s + 16, a = 34 * e, madeira = t.c('#cda27e'); placa(g, -14, y - a - 34 * e, 23, a + 34 * e, 9, madeira); for (const x of [2, L - 17]) placa(g, x, y - 12, 8, 16, 4, madeira); placa(g, -10, y - a, L, a - 7, 11, t.branco); placa(g, 12, y - a - 12 * e, 38 * e, 20 * e, 10 * e, t.branco); placa(g, L * .4, y - a - 4, L * .6 - 8, a - 1, 13, t.c('#8fb3f2')); placa(g, L * .4, y - a - 4, 15, a - 1, 7, t.c('#c2d6fc'));
  },
  abobora: (w, h) => { const [x, y, W, H] = vidro(w, h); return [x + W * .3, y + H + 6]; },   // no parapeito
  objetos: (ctx, w, h) => [{ id: 'planta', nome: 'Regar a planta', x: w - lim(w * .11, 32, 46), y: linhaChao(h) + 12, imagem: objeto('planta', tons(ctx), () => planta()), toque: { fala: ['Ela gosta de você. Dá para ver pela folha.', 'Água para ela, água para você.'], item: null } }],
});
