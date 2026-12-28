// Banco da Janela: o lado de dentro do ônibus. A paisagem do vidro muda de mês em mês; o resto fica igual, que é o bom da viagem.
import { dentro, placa, disco, poli, traco, colina, desce, predio, enche, tons, objeto, lim, linhaChao, TOPO, veu } from './base.js';
import { botaoParada } from './pecas.js';
const vidro = (w, h) => { const y = TOPO + 10; return [w * .07, y, w * .74, lim((linhaChao(h) - y) * .7, 70, 230)]; };
const arvore = (g, x, y, r, c, p) => { placa(g, x - 2.5, y - r * 1.6, 5, r * 1.7, 2, p); disco(g, x, y - r * 2.1, r, c); disco(g, x + r * .8, y - r * 1.6, r * .7, c); };
// [longe, perto, sinal do mês]
const MES = [['#8fd6d6', '#f6dfb0', 'mar'], ['#c9dff0', '#a8d8c0', 'fio'], ['#8fc3d0', '#e8d9b8', 'mar'], ['#a9cfc9', '#86bfa0', 'serra'], ['#cfdcd8', '#a7c7ac', 'serra'], ['#b9d3bd', '#9cc39a', 'fogueira'], ['#bfe0d8', '#a3d7bc', 'pipa'], ['#cfe3c9', '#a9d2a0', 'ipe'], ['#c6e3c4', '#9fd3a0', 'flor'], ['#b8cfe6', '#94bfb0', 'serra'], ['#bccbe0', '#9fb6d4', 'cidade'], ['#c3cbe8', '#a4b1dc', 'cidade']];
function paisagem(g, t, X, Y, L, A, mes) {
  const [a, b, q] = MES[(mes || 1) - 1], B = Y + A, r = A * .1; if (q === 'mar') { g.fillStyle = t.c(a); g.fillRect(X, B - A * .36, L, A); poli(g, t.branco, [X + L * .22, B - A * .52], [X + L * .3, B - A * .3], [X + L * .22, B - A * .3]); placa(g, X + L * .17, B - A * .29, L * .15, 5, 2.5, t.vulto('#c98a6c', .2)); }
  else if (q === 'cidade') for (const [x, k, l] of [[.02, .5, .12], [.16, .36, .1], [.3, .58, .09], [.6, .44, .12], [.75, .6, .09], [.86, .4, .16]]) { predio(g, X + L * x, B - A * k, L * l, B, t.c(a, .1), 4); if (t.noite) placa(g, X + L * (x + l * .4), B - A * k + 12, 4, 5, 1, '#ffd98f'); }
  else if (q === 'serra') { poli(g, t.c(a, .2), [X - 10, B], [X + L * .24, B - A * .62], [X + L * .54, B]); poli(g, t.c(a), [X + L * .4, B], [X + L * .78, B - A * .5], [X + L * 1.1, B]); }
  else colina(g, t.c(a, .1), [[X, B - A * .34], [X + L * .3, B - A * .46], [X + L * .75, B - A * .3], [X + L, B - A * .42]], B + 2);
  colina(g, t.c(b), [[X, B - A * .16], [X + L * .4, B - A * .22], [X + L, B - A * .12]], B + 2);
  if (q === 'ipe') arvore(g, X + L * .16, B - A * .16, r * 1.5, t.q('#b3a27e', '#ffd257'), t.vulto('#a87b5c', .4)); if (q === 'flor') for (let i = 0; i < 9; i++) disco(g, X + L * (.05 + i * .115), B - A * (.07 + (i * .618 % 1) * .07), 3, t.vulto(['#ff9fc6', '#ffffff', '#ffd36b'][i % 3]));
  if (q === 'fogueira') { const x = X + L * .17, y = B - A * .17; disco(g, x, y - r * .7, r * 2.2, veu('#ffb45c', .2)); enche(g, '#ff9a5c', c => { c.moveTo(x, y - r * 2.1); c.quadraticCurveTo(x + r * 1.5, y - r * .5, x, y); c.quadraticCurveTo(x - r * 1.5, y - r * .5, x, y - r * 2.1); }); enche(g, '#ffd36b', c => c.ellipse(x, y - r * .5, r * .45, r * .6, 0, 0, 7)); }
  if (q === 'pipa') { const x = X + L * .17, y = Y + A * .32; traco(g, t.vulto('#9aa3b8'), 1.2, c => { c.moveTo(x, y + r); c.quadraticCurveTo(x - r, y + r * 3, x + r * 1.4, B - A * .2); }); poli(g, t.vulto('#ff8f80'), [x, y - r * 1.3], [x + r, y], [x, y + r * 1.3], [x - r, y]); }
  if (q === 'fio') { traco(g, t.vulto('#9aa3b8'), 1.2, c => { c.moveTo(X, Y + A * .3); c.quadraticCurveTo(X + L * .5, Y + A * .5, X + L, Y + A * .3); }); for (let i = 0; i < 8; i++) { const k = (i + .5) / 8, x = X + L * k, y = Y + A * (.3 + .4 * k * (1 - k)); poli(g, t.vulto(['#b9a2f5', '#ffd36b', '#8fd3a5', '#f7a8c8'][i % 4]), [x - 6, y], [x + 6, y], [x, y + 11]); } }
}
export default dentro({ id: 'ps-onibus', nome: 'Banco da Janela', vidro,
  fundo(g, w, h, ctx, t = tons(ctx)) {
    const s = linhaChao(h), [X, Y, L, A] = vidro(w, h), e = lim((s - TOPO) / 210, .6, 1.2); g.fillStyle = t.parede('#fff1d9'); g.fillRect(0, 0, w, s + 1); g.fillStyle = t.q('#3a6d8c', '#6fc3c0'); g.fillRect(0, Y + A + 13 * e, w, s); g.fillStyle = t.c('#c9bfe2'); g.fillRect(0, s + 2, w, h);
    // janela comprida
    placa(g, X - 7, Y - 7, L + 14, A + 14, 24, t.caixilho); g.save(); g.beginPath(); g.roundRect(X, Y, L, A, 18); g.clip(); g.fillStyle = desce(g, Y, Y + A, t.vidro); g.fillRect(X, Y, L, A); if (t.cinza < .5) disco(g, X + L * .8, Y + A * (t.baixo ? .56 : .3), lim(A * .13, 12, 25), t.astro); paisagem(g, t, X, Y, L, A, ctx.mes); g.restore(); g.fillStyle = t.caixilho; g.fillRect(X + L * .5 - 3, Y, 6, A);
    // banco
    const bl = lim(w * .2, 60, 88), y = s + 16, c = t.vulto('#8f6fd0', .12), d = t.vulto('#b196ec'); placa(g, 14, y - 10, 7, 12, 3, t.vulto('#8f88b3', .3)); placa(g, bl - 8, y - 10, 7, 12, 3, t.vulto('#8f88b3', .3)); placa(g, -12, y - 98 * e, 36 * e + 10, 92 * e, 15 * e, c); placa(g, -12, y - 98 * e, 36 * e + 10, 26 * e, 13 * e, d); placa(g, -8, y - 32 * e, bl + 12, 25 * e, 11 * e, c);
    // ferro amarelo
    const x = w - lim(w * .09, 26, 40); placa(g, x - 3.5, TOPO, 7, s + 14 - TOPO, 3.5, t.q('#c9a862', '#ffc94f')); placa(g, x - 11, s + 10, 22, 7, 3.5, t.q('#a88b58', '#e8a93a'));
  },
  objetos: (ctx, w, h) => [{ id: 'parada', nome: 'Pedir parada', x: w - lim(w * .09, 26, 40), y: linhaChao(h) - (linhaChao(h) - TOPO) * .34, imagem: objeto('parada', tons(ctx), botaoParada), toque: { fala: ['Plim. Próxima parada: um copo de água.', 'O motorista sorriu. Aqui dá para descer com calma.'], item: null } }],
});
