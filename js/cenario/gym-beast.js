// Academia da Rua: porta de enrolar aberta para a manhã e uma barra carregada esperando. Só isso já é academia.
import { dentro, sala, placa, disco, enche, colina, desce, tons, objeto, lim, linhaChao, TOPO, max } from './base.js';
import { haltere } from './pecas.js';
const vidro = (w, h) => { const s = linhaChao(h), y = TOPO + 22; return [w * .2, y, w * .6, s - y]; };
export default dentro({ id: 'gb-academia', nome: 'Academia da Rua', vidro,
  fundo(g, w, h, ctx, t = tons(ctx)) {
    const s = sala(g, w, h, t, { parede: '#f8dccf', piso: '#cdc3e0', rodape: 0 }), [X, Y, L, A] = vidro(w, h), ceu = t.vidro;
    // a rua lá fora
    placa(g, X - 7, Y - 14, L + 14, A + 14, [12, 12, 0, 0], t.vulto('#e39a86', .3)); g.save(); g.beginPath(); g.rect(X, Y, L, A + 1); g.clip(); g.fillStyle = desce(g, Y, s, ceu); g.fillRect(X, Y, L, A); if (t.cinza < .5) disco(g, X + L * .8, Y + A * .3, lim(L * .07, 11, 18), t.astro);
    colina(g, t.c('#a9d9bf', .1), [[X, s - A * .24], [X + L * .3, s - A * .34], [X + L * .75, s - A * .2], [X + L, s - A * .28]], s); g.restore();
    // porta enrolada
    for (let i = 0; i < 3; i++) placa(g, X - 2, Y - 9 + i * 7, L + 4, 5, 2.5, t.vulto(i % 2 ? '#d9d4ea' : '#eeeaf7', .1));
    // luz da rua no chão
    if (t.cinza < .5) enche(g, t.noite ? 'rgba(201,212,255,.1)' : 'rgba(255,250,240,.5)', q => { q.moveTo(X, s); q.lineTo(X + L, s); q.lineTo(X + L * .84, h); q.lineTo(X - L * .16, h); q.closePath(); });
    // cavalete e barra
    const e = lim(h / 440, .66, 1.16), y = max(s - 74 * e, TOPO + 56), a = w * .265, b = w * .735, ferro = t.vulto('#8f88b3', .1); for (const x of [a, b]) { placa(g, x - 3.5 * e, y - 12 * e, 7 * e, s + 12 - y + 12 * e, 3, ferro); placa(g, x - 17 * e, s + 8, 34 * e, 7, 3.5, ferro); }
    placa(g, w * .035, y - 3 * e, w * .93, 6 * e, 3 * e, t.vulto('#c9c4dd')); for (const [d, x] of [[1, w * .085], [-1, w * .915]]) { placa(g, x - 6 * e, y - 33 * e, 12 * e, 66 * e, 6 * e, t.vulto('#ff8d7a')); placa(g, x + d * 13 * e - 5 * e, y - 24 * e, 10 * e, 48 * e, 5 * e, t.q('#a99fc6', '#ffc95e')); }
  },
  objetos: (ctx, w, h) => [{ id: 'haltere', nome: 'Levantar o haltere', x: lim(w * .15, 46, 68), y: h - 38, imagem: objeto('haltere', tons(ctx), haltere), toque: { fala: ['Um. Dois. Tá pago.', 'Descansar também é treino. Está no cartaz.'], item: null } }],
});
