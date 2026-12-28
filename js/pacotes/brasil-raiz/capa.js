// Capa: fundo liso, a pessoa equilibrando a bola com o caldo na mão e o Domingo do lado. Muito ar.
import { Tela, cor } from '../../mundo/tela.js';
import { boneco } from '../../boneco/index.js';
import { junta, QUADROS, P } from '../../boneco/poses.js';
import { rot } from '../../boneco/motor.js';
import { cena3d, cola } from '../../boneco/pets/_kit.js';
import { bolaRemendada } from './coisas.js';
import R from './roupas.js';
import pet from './pet.js';
const LUZ = { ambiente: '#c2bcd8', chave: { cor: '#fff0d4', dir: [-.55, .72, .55], forca: 1.05 }, aro: { cor: '#ffffff', dir: [.9, .3, -.3] } };
junta({ 'br-capa': () => P({ q: [3, -1, 0], qr: [0, .05, -.1], t: [0, 0, .1], c: [-.02, .1, 0], mE: [31, 23, 4], cE: [1, -.3, 0], gE: 'aberta', dE: [1, .3, .1], mD: [23, 14, 14], cD: [1, -.5, 0], gD: 'segura', dD: [-.1, 0, 1], vD: [0, 1, 0], pE: [15, 7, .5, .5, 11], jE: [.8, .2, 1], pD: [4, -1, .3], ex: 'riso' }) }); QUADROS['br-capa'] = 1;
export default function capa(w, h, { fundo = '#fff1cf', chao = '#ffe0a3', visual = { pele: 7, cabelo: 12, corCabelo: 0, corpo: 1 } } = {}) {
  const T = new Tela(w, h), { round, min, max } = Math, esc = max(.9, min(1.5, h / 184, w / 150)), x = round(w / 2 - 17 * esc), y = max(round(h * .84), round(114 * esc) + 13), eq = {}; T.p.fill(cor(fundo)); for (const i of ['camisa', 'bermuda', 'chinelo', 'colar']) eq[R['br-' + i].slot] = R['br-' + i]; eq.mao = { ...R['br-caldo'], atras: null };
  T.disco(round(w / 2), min(y + 1, h - 6), round(66 * esc), round(8 * esc), chao); const M = round(200 * esc), N = round(210 * esc), im = boneco({ rosto: 0, acess: [], ...visual }, eq).quadroEm(M, N, M >> 1, N - 20, { anim: 'br-capa', quadro: 0, giro: .2, luz: LUZ, esc }), X = x - (M >> 1), Y = y - N + 20; T.cola(im, X, Y);
  // a bola em cima da cabeça, só quando cabe inteira
  let topo = 0; const m = (M >> 1) + round(2 * esc); while (topo < N && !im.p.subarray(topo * M + m - 6, topo * M + m + 6).some(v => v)) topo++; const r = 11 * esc; if (Y + topo - 2 * r > 4) { const b = cena3d(c => bolaRemendada(c, { R: rot(.1, .4, .1), p: [0, r, 0] }, r), LUZ); cola(T, b, X + m + b.x, Y + topo + 3 + b.y); }
  pet.pinta(T, round(x + 56 * esc), min(y + 4, h - 5), { anim: 'parado', t: 1.2, estagio: esc > 1.1 ? 3 : 2, giro: -.4, luz: LUZ, efeitos: 0 }); return T;
}
