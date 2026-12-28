// Capa: de pé em três quartos, asas abertas, Pepita no ombro, uma moeda no ar. Fundo liso.
import { Tela, cor } from '../../mundo/tela.js';
import { boneco } from '../../boneco/index.js';
import R from './roupas.js';
import * as C from './coisas.js';
import './extras.js';
import pepita from './pet.js';
import { moeda } from './ouro.js';
const { round, floor, max, min, abs } = Math;
export default function capa(w, h, { fundo = '#ede3f0', visual = { pele: 7, cabelo: 14, corCabelo: 0, corpo: 2 } } = {}) {
  // alta mostra o corpo todo; baixa corta na cintura
  const baixa = h < 165, esc = baixa ? max(.62, h / 150) : min(1.1, h / 196, w / 212), T = new Tela(w, h), luz = { ambiente: '#d8cce8', chave: { cor: '#fff0cf', dir: [.5, .75, .5], forca: 1.05 } }, x = round(w * .5), y = baixa ? round(h + 40 * esc) : round(h * .9);
  // fundo liso, com muito respiro: só a figura e o chão dela
  T.p.fill(cor(fundo));
  const eq = {}; for (const i of ['coroa', 'jaqueta', 'calca', 'tenis', 'corrente', 'asas']) { const p = R['gl-' + i]; eq[p.slot] = { ...p, atras: null, frente: null }; }
  if (!baixa) for (let j = -5; j <= 5; j++) for (let i = -36; i < 36; i++) if ((i / 36) ** 2 + (j / 5.4) ** 2 < 1) T.vela(x + i, y + j, '#6b3a6e', .22);
  const op = { anim: 'gl-capa', quadro: 0, giro: .42, luz, esc }, v = { corpo: 1, rosto: 0, acess: [], ...visual }, faz = e => boneco(v, e).quadroEm(320, 260, 160, 226, op), { costas, ...sem } = eq;
  // asas quase de frente, mesmo com o corpo virado: as duas aparecem inteiras. Um tom mais fundo perto do corpo separa os dois ouros
  const as = C.assa('capa' + round(esc * 50), luz, .1, 320, 260, 160, 226, c => { c.anim = 'gl-capa'; c.quadro = 0; c.bal = [0, 0, 0]; c.folgaRoupa = 0; c.tronco = { R: c.raiz.R, p: [0, 49, 0] }; c.em = () => [12, 9, 0]; costas.monta(c); }, { esc: esc * 1.12 }), a2 = new Tela(as.w, as.h).cola(as, 0, 0);
  for (let i = 0; i < a2.p.length; i++) if (a2.p[i]) { const d = abs(i % as.w + as.x) / (62 * esc), k = min(1, .6 + floor(d * 4) * .14), c = a2.p[i]; a2.p[i] = (255 << 24 | (c >> 16 & 255) * k ** .6 << 16 | (c >> 8 & 255) * k ** 1.3 << 8 | (c & 255) * k ** .7) >>> 0; } T.cola(a2, x + as.x, y + as.y + round(6 * esc)); T.cola(faz(sem), x - 160, y - 226);
  // Pepita sentada ao lado, no chão; na capa baixa, sobe para o canto
  pepita.pinta(T, round(x + (baixa ? 56 : 46) * esc), baixa ? h - 5 : y + 5, { anim: 'parado', t: .6, estagio: baixa ? 1 : 2, giro: -.45, luz, efeitos: 0 });
  // uma moeda só, a que acabou de ser jogada
  moeda(T, x + 47 * esc, y - 128 * esc, max(4, round(5.4 * esc)), .06, 1); return T;
}
