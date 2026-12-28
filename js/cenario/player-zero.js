// A Sala Atrás do Fliperama: você está no lado que já tem cor; à direita o mundo ainda é lápis azul. Na beira da tinta, um fio de holograma.
import { cenario, desce, disco, enche, placa, traco, tons, objeto, lim, TOPO, veu, luz, nuvem, camadas, mescla } from './base.js';
import { ficha } from './pecas.js';
const HOLO = ['#ffb5d8', '#c9b8ff', '#9be3f0', '#b8f2d0', '#ffe3a3', '#ffb5d8'], morro = (q, p, fecha) => { q.moveTo(...p[0]); for (let i = 1; i < p.length; i++) { const [a, b] = p[i - 1], [x, y] = p[i], m = (a + x) / 2; q.bezierCurveTo(m, b, m, y, x, y); } if (fecha) { q.lineTo(p.at(-1)[0], fecha); q.lineTo(p[0][0], fecha); q.closePath(); } };
export default cenario({ id: 'pz-fliperama', nome: 'A Sala Atrás do Fliperama', luz,
  fundo(g, w, h, ctx, t = tons({ ...ctx, clima: 'sol' })) {
    const n = t.noite, papel = n ? '#262b52' : '#fbf5ea', lapis = n ? '#8fb0ff' : '#7d9fe8', B = w * .67, y0 = TOPO + 6; g.fillStyle = papel; g.fillRect(0, 0, w, h);
    const A = [[-4, h - 98], [w * .3, h - 126], [w * .7, h - 88], [w + 4, h - 116]], C = [[-4, h - 58], [w * .5, h - 72], [w + 4, h - 58]], X = w * .85, Y = max(h * .4, TOPO + 34), R = lim(h * .062, 17, 27);
    // lado pintado
    const beira = q => { q.moveTo(B + 10, y0); q.bezierCurveTo(B - 26, y0 + (h - y0) * .3, B + 30, y0 + (h - y0) * .55, B - 4, h); };
    g.save(); g.beginPath(); beira(g); g.lineTo(-2, h); g.lineTo(-2, y0); g.closePath(); g.clip(); g.fillStyle = desce(g, y0, h - 70, n ? [papel, '#3a4790', '#6a5cab'] : [papel, '#b5d2ff', '#ffe0cf']); g.fillRect(0, 0, w, h); if (!n) nuvem(g, w * .3, y0 + 20, lim(h / 700, .4, .6), '#ffffff'); enche(g, t.c('#c6e6d6'), q => morro(q, A, h)); enche(g, t.c('#98d3b4'), q => morro(q, C, h));
    // a máquina, lisa
    const e = lim(h / 430, .62, 1.12), x = w * .12, y = h - 52, L = 54 * e, u = '#7a55c7', v = n ? '#5d43a6' : u; placa(g, x - L / 2, y - 112 * e, L, 112 * e, 9 * e, v); placa(g, x - L / 2 - 5 * e, y - 54 * e, L + 10 * e, 15 * e, 6 * e, mescla(v, '#ffffff', .22)); placa(g, x - L / 2 + 6 * e, y - 104 * e, L - 12 * e, 13 * e, 5 * e, '#ff9f8f'); placa(g, x - L / 2 + 6 * e, y - 86 * e, L - 12 * e, 27 * e, 6 * e, '#2a2560'); placa(g, x - 3 * e, y - 79 * e, 6 * e, 13 * e, 1.5, '#ffcb47'); placa(g, x - 6.5 * e, y - 75.5 * e, 13 * e, 6 * e, 1.5, '#ffcb47'); disco(g, x - 14 * e, y - 49 * e, 3.6 * e, '#ff8374'); disco(g, x + 5 * e, y - 47 * e, 2.6 * e, '#ffd36b'); disco(g, x + 14 * e, y - 47 * e, 2.6 * e, '#9be3f0'); placa(g, x - 14 * e, y - 30 * e, 28 * e, 17 * e, 4 * e, mescla(v, '#2a1c5a', .4)); g.restore();
    // lado do lápis
    g.save(); g.beginPath(); beira(g); g.lineTo(w + 2, h); g.lineTo(w + 2, y0); g.closePath(); g.clip(); traco(g, veu(lapis, .3), 1, q => { q.moveTo(w * .6, Y); q.lineTo(w, Y); q.moveTo(X, y0); q.lineTo(X, h - 60); }); traco(g, lapis, 2, q => { q.arc(X, Y, R, 0, 7); }); traco(g, lapis, 2, q => morro(q, A)); traco(g, lapis, 2, q => morro(q, C)); traco(g, veu(lapis, .5), 1.4, q => { for (let i = 0; i < 9; i++) { const a = w * .7 + i * w * .045; q.moveTo(a + 14, h - 52 + (i % 3) * 4); q.lineTo(a, h - 38 + (i % 3) * 4); } }); g.restore();
    g.save(); g.beginPath(); g.rect(0, y0, w, h); g.clip(); traco(g, desce(g, y0, h - 24, HOLO), 5, beira); g.restore();
  },
  nuvens: (ctx, w, h) => camadas({ ...ctx, clima: 'sol' }, w, h, { nuvens: false }),
  objetos: (ctx, w, h) => [{ id: 'ficha', nome: 'Pegar a primeira ficha', x: w - lim(w * .12, 32, 48), y: h - 44, imagem: objeto('ficha', tons(ctx), ficha), toque: { fala: ['A primeira ficha foi sua.', 'O resto do mundo a gente pinta junto.'], item: null } }],
});
const { max } = Math;
