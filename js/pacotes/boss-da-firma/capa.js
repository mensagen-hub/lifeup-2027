// Capa: na cadeira da presidência, de caneca na mão; Prazo sentado em cima do contrato. Fundo liso e ar.
import { Tela, cor } from '../../mundo/tela.js';
import { boneco } from '../../boneco/index.js';
import R from './roupas.js';
import { cadeira } from './extras.js';
import prazo from './pet.js';
import { forno, poe } from './firma.js';
const { round, max, min } = Math;
export default function capa(w, h, { fundo = '#dff2ec', visual = { pele: 1, cabelo: 10, corCabelo: 2, corpo: 1 } } = {}) {
  const baixa = h < 165, esc = baixa ? max(.7, h / 122) : min(1.34, h / 150), T = new Tela(w, h), luz = { ambiente: '#e4e6f4', chave: { cor: '#fff6e6', dir: [-.45, .75, .5], forca: 1.03 } }, x = round(w * (baixa ? .42 : .43)), y = baixa ? round(h + 16 * esc) : round(h * .87), giro = .3;
  T.p.fill(cor(fundo)); const eq = {}; for (const i of ['terno', 'calca', 'tenis', 'gravata', 'caneca']) { const p = R['bf-' + i]; eq[p.slot] = { ...p, atras: null, frente: null }; }
  for (let j = -6; j <= 6; j++) for (let i = -58; i < 66; i++) if (((i - 4) / 62) ** 2 + (j / 6.4) ** 2 < 1) T.vela(x + 4 + i, y - 2 + j, '#4d6d9d', .2);
  poe(T, forno(220, 190, 110, 150, { giro, luz, esc }, cadeira(25, -.1, -11, 1.5)), x, y);
  T.cola(boneco({ rosto: 0, acess: [], ...visual }, eq).quadroEm(320, 260, 160, 226, { anim: 'bf-capa', quadro: 0, giro, luz, esc }), x - 160, y - 226);
  const px = round(w * (baixa ? .84 : .82)), py = baixa ? h - 6 : y + 6; for (let k = 2; k >= 0; k--) { const a = px - 20 + [0, 2, -1][k], b = py - 3 + k * 2; T.ret(a, b - 1, 40, 4, '#8a84b4').ret(a + 1, b, 38, 2, k & 1 ? '#e4dcec' : '#fffdf6'); }
  prazo.pinta(T, px, py - 2, { anim: 'parado', t: .6, estagio: 2, giro: -.4, luz, efeitos: 0 }); return T;
}
