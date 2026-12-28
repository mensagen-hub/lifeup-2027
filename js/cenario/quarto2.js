// Quarto renovado: verde calmo, janela em arco, tapete redondo e uma luminária que acende à noite. A poltrona já tem dono.
import { dentro, sala, janela, placa, disco, enche, colina, tons, objeto, lim, linhaChao, veu, TOPO } from './base.js';
import { pelucia, PELUCIAS } from '../mundo/coisas.js';
const vidro = (w, h) => { const s = linhaChao(h), W = lim(w * .23, 66, 104), H = lim(s - TOPO - 50, 64, 168); return [lim(w * .075, 18, 36), TOPO + 10 + (s - TOPO - 50 - H) * .3, W, H]; };
const polt = (w, h) => { const e = lim(h / 400, .72, 1.12), L = lim(w * .24, 74, 104); return [w - L - lim(w * .03, 8, 14), L, e]; };
export default dentro({ id: 'quarto2', nome: 'Quarto renovado', vidro,
  fundo(g, w, h, ctx, t = tons(ctx)) {
    const s = sala(g, w, h, t, { parede: '#dcebdf', piso: '#ecd8bd' }), v = vidro(w, h);
    janela(g, t, ...v, { arco: 1, vista: (q, x, y, W, H) => { colina(q, t.c('#bfe0cf'), [[x, y + H * .74], [x + W * .6, y + H * .62], [x + W, y + H * .7]], y + H); colina(q, t.c('#8fcbad'), [[x, y + H * .84], [x + W * .3, y + H * .8], [x + W, y + H * .88]], y + H); } });
    enche(g, t.c('#f8c9b6'), q => q.ellipse(w * .5, h - 36, w * .37, lim(h * .055, 14, 24), 0, 0, 7)); enche(g, t.c('#fbdccd'), q => q.ellipse(w * .5, h - 36, w * .29, lim(h * .04, 10, 17), 0, 0, 7));
    // luminária de pé e poltrona
    const x = w - lim(w * .07, 20, 32), topo = max(s - h * .4, TOPO + 22), r = lim(w * .065, 18, 27);
    placa(g, x - 2, topo + r - 2, 4, s - topo - r + 6, 2, t.vulto('#8f7f86', .2)); if (t.noite) { const q = Math.min(r * 3, topo + r - TOPO); disco(g, x, topo + r, q, veu('#ffd68a', .08)); disco(g, x, topo + r, q * .64, veu('#ffd68a', .12)); } enche(g, (t.noite ? '#ffd98f' : t.c('#ffc978')), q => { q.arc(x, topo + r, r, Math.PI, 0); q.closePath(); });
    const [X, L, e] = polt(w, h), c = t.vulto('#f0b35f', .12), d = t.q('#8d94c0', '#f8cf8f'); placa(g, X + 6, s - 62 * e, L - 12, 74 * e, 16 * e, c); placa(g, X + 12 * e, s - 18 * e, L - 24 * e, 20 * e, 9 * e, d); for (const x of [X, X + L - 17 * e]) placa(g, x, s - 32 * e, 17 * e, 46 * e, 8.5 * e, c); for (const x of [X + 6, X + L - 13]) placa(g, x, s + 11 * e, 7, 9, 3, t.vulto('#b98d69', .45));
  },
  objetos(ctx, w, h) { const [X, L, e] = polt(w, h); return [{ id: 'pelucia', nome: 'Abraçar a pelúcia', x: X + L / 2, y: linhaChao(h) - 16 * e, imagem: objeto('pelucia', tons(ctx), () => pelucia(Object.keys(PELUCIAS)[0])), toque: { fala: ['Ela guarda o lugar para você.', 'Abraço também conta como descanso.'], item: null } }]; },
});
const { max } = Math;
