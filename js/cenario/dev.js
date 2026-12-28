// A mesa do Dev: só mesa, tela e caneca. Ele trabalha de lado, sem saber que você chegou.
import { dentro, sala, placa, disco, tons, objeto, lim, veu, TOPO } from './base.js';
import { dev, canecaDev } from '../mundo/dev.js';
import { Tela } from '../mundo/tela.js';
const mesa = h => h - max(34, Math.min(Math.round(h * .24), h - TOPO - 124, 118)), tam = h => { const d = globalThis.devicePixelRatio || 2; return max(Math.ceil(d), Math.floor((mesa(h) - TOPO - 24) * d / 124)) / d; }, corta = (o, h) => new Tela(o.w, h).cola(o, 0, 0);
const { max } = Math;
export default dentro({ id: 'dev', nome: 'A mesa do Dev', semGente: true,
  fundo(g, w, h, ctx, t = tons(ctx)) {
    sala(g, w, h, t, { parede: '#e3e7f6', piso: '#d3d8ec', rodape: 0 }); const y = mesa(h), cx = w * .56, e = tam(h), L = lim(76 * e, 74, 150), A = L * .72, x = max(14, cx - 72 * e - L * .5); if (t.noite) { g.save(); g.beginPath(); g.rect(0, TOPO, w, y - TOPO); g.clip(); disco(g, x + L * .7, y - A * .6, Math.min(L, y - A * .6 - TOPO), veu('#8fb3ff', .1)); g.restore(); }
    placa(g, w * .06, y + 6, 9, h - y - 26, 4, t.c('#b08a70')); placa(g, w * .94 - 9, y + 6, 9, h - y - 26, 4, t.c('#b08a70'));
    placa(g, x + L * .43, y - 24, L * .14, 24, 2, t.c('#a7afce')); placa(g, x + L * .24, y - 6, L * .52, 7, 3.5, t.c('#a7afce')); placa(g, x, y - A - 16, L, A, 11, t.c('#b9c1de')); placa(g, x + L - 7, y - A - 10, 7, A - 12, 3.5, t.q('#bcd4ff')); disco(g, x + L * .46, y - A * .5 - 16, 6, t.c('#d5dbf0'));
    placa(g, w * .03, y, w * .94, 13, 6.5, t.c('#dcb593'));
  },
  objetos(ctx, w, h) { const t = tons(ctx), y = mesa(h) + 1, faz = (e, q, p) => objeto(`dev${e}${q}${p ? 1 : 0}`, t, () => corta(dev(e, q, p), 120)), e = tam(h); return [{ id: 'dev', nome: 'Cutucar o Dev', x: w * .56 + 10 * e, y, esc: e, imagem: faz('digitando', 0), quadros: [0, 1, 2, 3].map(q => faz('digitando', q)), fps: 3, toque: { fala: ['Oi! Não tava dormindo. Tava compilando de olho fechado.', 'Mais uma linha e eu paro. Falei isso ontem.'], item: null } }, { id: 'caneca', nome: 'Encostar na caneca', x: w * .94 - 17 * e, y, esc: e, imagem: objeto('caneca', t, canecaDev), toque: { fala: ['Café de quando? Melhor não saber.', 'Ainda está morno. De esperança.'], item: null } }]; },
});
