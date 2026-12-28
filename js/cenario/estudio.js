// Estúdio: parede lilás, a onda do som em barras macias e um microfone esperando.
import { dentro, sala, placa, disco, tons, objeto, lim, linhaChao, TOPO, veu } from './base.js';
import { microfone } from './pecas.js';
const ONDA = [.22, .4, .3, .62, .46, .8, .58, 1, .72, .9, .5, .66, .36, .52, .26, .38, .2];
export default dentro({ id: 'estudio', nome: 'Estúdio',
  fundo(g, w, h, ctx, t = tons(ctx)) {
    const s = sala(g, w, h, t, { parede: '#e7e0f9', piso: '#cdbde9' }), y = (TOPO + s) / 2, H = (s - TOPO) * .78, n = ONDA.length, p = w * .94 / n; ONDA.forEach((v, i) => placa(g, w * .03 + p * (i + .5) - p * .27, y - H * v / 2, p * .54, H * v, p * .27, t.noite ? veu('#b79bff', .26) : t.c('#d3c5f5')));
    // caixa de som lisa
    const L = lim(w * .19, 58, 88), A = lim((s - TOPO) * .56, 70, 130), x = w - L - lim(w * .04, 8, 18), Y = s + 12 - A; placa(g, x, Y, L, A, 14, t.c('#8d7cc0')); disco(g, x + L / 2, Y + A * .66, L * .33, t.c('#ab9cdb')); disco(g, x + L / 2, Y + A * .66, L * .14, t.c('#6e5da3')); disco(g, x + L / 2, Y + A * .24, L * .16, t.c('#ab9cdb'));
  },
  objetos: (ctx, w, h) => [{ id: 'microfone', nome: 'Falar no microfone', x: lim(w * .15, 40, 66), y: linhaChao(h) + 18, imagem: objeto('microfone', tons(ctx), microfone), toque: { fala: ['Som, som. Um, dois. Você está ótimo.', 'Gravando. Pode ser só um suspiro.'], item: null } }],
});
