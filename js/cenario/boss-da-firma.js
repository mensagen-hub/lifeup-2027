// Sala do Último Andar: tão alto que as nuvens ficam embaixo. A mesa, a cadeira de quem manda e um telefone que não para.
import { dentro, sala, placa, disco, desce, nuvem, predio, luzNoChao, tons, objeto, lim, linhaChao, TOPO, max } from './base.js';
import { telefone } from './pecas.js';
const vidro = (w, h) => [w * .06, TOPO + 6, w * .56, linhaChao(h) - TOPO - 12], mesa = (w, h) => { const e = lim((linhaChao(h) - TOPO) / 210, .6, 1.2), L = lim(w * .43, 130, 200); return [w - L + 12, linhaChao(h) + 16 - 58 * e, L, e]; };
export default dentro({ id: 'bf-sala', nome: 'Sala do Último Andar', vidro,
  fundo(g, w, h, ctx, t = tons(ctx)) {
    const s = sala(g, w, h, t, { parede: '#e3e9f5', piso: '#bcc6e2', rodape: 0 }), [X, Y, L, A] = vidro(w, h), R = 10;
    luzNoChao(g, w, h, t, X + 20, L * .9);
    // janelão do chão ao teto
    placa(g, X - 6, Y - 6, L + 12, A + 12, R + 5, t.caixilho); g.save(); g.beginPath(); g.roundRect(X, Y, L, A, R); g.clip(); g.fillStyle = desce(g, Y, Y + A, t.vidro); g.fillRect(X, Y, L, A); if (t.cinza < .5) disco(g, X + L * .27, Y + A * (t.baixo ? .4 : .24), lim(h * .05, 14, 23), t.astro);
    const c = t.q('#3a477f', '#9fb4e4'), base = Y + A; predio(g, X + L * .12, base - A * .3, L * .15, base, c, 4); placa(g, X + L * .185, base - A * .42, 4, A * .14, 2, c); predio(g, X + L * .68, base - A * .36, L * .17, base, t.q('#334074', '#b4c5ec'), 4); if (t.noite) for (const [a, b] of [[.16, .2], [.21, .14], [.73, .27], [.78, .2]]) placa(g, X + L * a, base - A * b, 4, 5, 1, '#ffd98f');
    const n = t.q('#5a68a6'), e = lim(L / 210, .6, 1.3); nuvem(g, X - 26, base - 40 * e, 1.1 * e, n); nuvem(g, X + L * .34, base - 30 * e, 1.2 * e, n); nuvem(g, X + L * .74, base - 42 * e, 1.1 * e, n); g.fillStyle = n; g.fillRect(X, base - 5, L, 8); g.restore(); g.fillStyle = t.caixilho; g.fillRect(X + L * .5 - 2, Y, 4, A);
    // cadeira e mesa
    const [mx, my, ml, k] = mesa(w, h), x = mx + ml * .4, couro = t.vulto('#6f69b0', .22); placa(g, x - 29 * k, max(TOPO + 4, my - 78 * k), 58 * k, 96 * k, 20 * k, couro); placa(g, x - 20 * k, max(TOPO + 12, my - 69 * k), 40 * k, 24 * k, 10 * k, t.vulto('#8a84c6', .1)); placa(g, mx + 8, my + 4, ml + 10, s + 16 - my - 4, 6, t.vulto('#c98a6c', .3)); placa(g, mx + 20 * k, my + 20 * k, ml, 4, 2, t.vulto('#b57659', .5)); placa(g, mx, my, ml + 12, 11 * k, 5 * k, t.vulto('#dba283', .05));
  },
  objetos(ctx, w, h) { const [x, y, L] = mesa(w, h); return [{ id: 'telefone', nome: 'Atender o telefone', x: Math.min(x + L * .8, w - 30), y: y + 1, imagem: objeto('telefone', tons(ctx), telefone), toque: { fala: ['Era você mesmo, marcando uma reunião com você.', 'Assunto urgente: já bebeu água hoje?'], item: null } }]; },
});
