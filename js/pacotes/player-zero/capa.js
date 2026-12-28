// Capa: fundo liso, a pessoa já pintada em cima e ainda a lápis nas pernas, com o Rascunho do lado. Muito ar.
import { Tela, cor } from '../../mundo/tela.js';
import { boneco } from '../../boneco/index.js';
import { junta, QUADROS, P } from '../../boneco/poses.js';
import { rascunha } from './lapis.js';
import R from './roupas.js';
import pet from './pet.js';
const LUZ = { ambiente: '#c4bce6', chave: { cor: '#fff0d4', dir: [-.55, .72, .55], forca: 1.05 }, aro: { cor: '#ffffff', dir: [.9, .3, -.3] } };
junta({ 'pz-capa': () => P({ q: [2, 0, 0], qr: [0, .1, -.05], t: [-.06, .1, .06], c: [-.12, -.1, .08], mE: [30, 34, 8], cE: [1, -.4, 0], gE: 'aberta', mD: [23, 8, 13], cD: [1, -.3, -.4], gD: 'segura', dD: [.5, .1, .8], vD: [.35, 1, .1], pE: [11, 1, .5], pD: [10, 0, .4], ex: 'riso' }) }); QUADROS['pz-capa'] = 1;
export default function capa(w, h, { fundo = '#ebe5fb', chao = '#d6cbf3', visual = { pele: 5, cabelo: 5, corCabelo: 1, corpo: 1 } } = {}) {
  const T = new Tela(w, h), { round, min, max, sin } = Math, esc = max(.95, min(1.5, h / 176, w / 150)), x = round(w / 2 - 15 * esc), y = max(round(h * .84), round(114 * esc) + 10), eq = {}; T.p.fill(cor(fundo)); for (const i of ['jaqueta', 'tenis', 'bone', 'lapis']) eq[R['pz-' + i].slot] = R['pz-' + i];
  T.disco(round(w / 2), min(y + 1, h - 6), round(64 * esc), round(8 * esc), chao); const M = round(200 * esc), N = round(210 * esc), op = { anim: 'pz-capa', quadro: 0, giro: .2, luz: LUZ, numero: 1, pisca: false, esc }, b = boneco({ rosto: 0, acess: [], ...visual }, eq); b.quadroEm(M, N, M >> 1, N - 20, op); const im = b.quadroEm(M, N, M >> 1, N - 20, op), lp = rascunha({ w: M, h: N, p: im.p });
  const X = x - (M >> 1), Y = y - N + 20, corte = N - 20 - round(37 * esc); for (let j = 0; j < N; j++) for (let i = 0; i < M; i++) { const v = im.p[j * M + i], q = j - corte - round(sin(i * .16) * 2.4); if (v) T.px(X + i, Y + j, q < 0 ? v : q < 2 ? '#ffffff' : lp.p[j * M + i]); }
  pet.pinta(T, round(x + 54 * esc), min(y + 4, h - 5), { anim: 'parado', t: 1.2, estagio: 2, giro: -.4, luz: LUZ, efeitos: 0 }); return T;
}
