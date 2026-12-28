// Locadora dos Fundos: prateleiras de fitas coloridas, a TV de tubo no alto e pipoca no balcão.
import { dentro, sala, placa, disco, poli, traco, tons, objeto, lim, linhaChao, TOPO, veu, mescla } from './base.js';
import { pipoca } from './pecas.js';
const CORES = ['#ff9f8f', '#ffd06b', '#7fcfc6', '#b9a2f5', '#8fb3f2', '#f7a8c8'], balcao = (w, h) => { const e = lim(h / 440, .68, 1.12), L = lim(w * .3, 92, 134); return [w - L + 12, linhaChao(h) + 14 - 60 * e, L, 60 * e, e]; };
export default dentro({ id: 'cl-locadora', nome: 'Locadora dos Fundos',
  fundo(g, w, h, ctx, t = tons({ ...ctx, clima: 'sol' })) {
    const s = sala(g, w, h, t, { parede: '#d5efea', piso: '#c3a8dc' }), H = s - TOPO, e = lim(h / 440, .68, 1.12), n = 2;
    // duas prateleiras de fita, com folga
    const X = -6, L = w * .57, passo = (H - 26) / n, a = Math.min(passo - 18, 66 * e), l = lim(w * .05, 15, 23), madeira = t.vulto('#c99474', .3);
    for (let i = 0; i < n; i++) { const y = TOPO + 8 + passo * (i + 1) - 14 * i; let x = lim(w * .04, 12, 22); for (let j = 0; x + l < X + L - 14; j++) { if ((j + i * 3) % 5 === 4) { x += l * 1.5; continue; } const c = CORES[(j * 5 + i * 3 + 2) % 6], A = a * [1, .9, 1, .84][(j + i) % 4]; placa(g, x, y - A, l - 2, A + 1, 3, t.vulto(c, .16)); placa(g, x + 3.5, y - A * .8, l - 9, A * .3, 2, veu('#ffffff', t.noite ? .22 : .6)); x += l; } placa(g, X, y, L, 7, 3.5, madeira); }
    // TV de tubo pendurada
    const W = lim(w * .24, 72, 108), A = W * .76, y = TOPO + lim(H * .1, 10, 34), x = y + A + 46 > balcao(w, h)[1] ? w * .57 : w - W - lim(w * .06, 16, 28);   // em tela baixa a TV sai de cima da pipoca
    if (t.noite) for (const d of [22, 11]) placa(g, x - d, Math.max(TOPO, y - d), W + d * 2, A + d * 2, 14 + d, veu('#8fe6e0', .06)); placa(g, x + W / 2 - 3, y - 8, 6, 12, 3, t.vulto('#8f88b3', .2)); placa(g, x, y, W, A, 12, t.vulto('#8a7cc0', .2)); placa(g, x + 7, y + 7, W * .7, A - 14, 9, t.noite ? '#bdf3ea' : '#e6fbf6'); poli(g, '#ff8f80', [x + W * .33, y + A * .32], [x + W * .33, y + A * .68], [x + W * .55, y + A * .5]); disco(g, x + W * .88, y + A * .3, W * .038, '#ffd06b'); disco(g, x + W * .88, y + A * .5, W * .038, '#ffb3a4'); traco(g, veu('#ffffff', .35), 2, q => { for (const k of [.68, .76]) { q.moveTo(x + W * .84, y + A * k); q.lineTo(x + W * .92, y + A * k); } });
    // balcão
    const [bx, by, bl, ba] = balcao(w, h); placa(g, bx + 6, by + 6, bl, ba, [8, 0, 0, 8], t.vulto('#eab49a', .22)); placa(g, bx, by, bl + 10, 10, 5, t.noite ? '#8b95c8' : mescla(t.c('#c99474'), '#ffffff', .1));
  },
  objetos(ctx, w, h) { const [x, y, L] = balcao(w, h); return [{ id: 'pipoca', nome: 'Pegar pipoca', x: x + L * .58, y: y + 1, imagem: objeto('pipoca', tons({ ...ctx, clima: 'sol' }), pipoca, 1), toque: { fala: ['Hoje passa "A Volta dos que Não Marcaram Horário".', 'Rebobinou a fita? Então a pipoca é por conta.'], item: null } }]; },
});
