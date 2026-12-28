// Capa: de cócoras no skate, som no ombro, Fiapo cuidando da bola. Fundo liso e muito respiro.
import { Tela, cor } from '../../mundo/tela.js';
import { boneco } from '../../boneco/index.js';
import R from './roupas.js';
import './extras.js';
import fiapo from './pet.js';
import { prancha } from './roupas.js';
import { filho } from '../../boneco/motor.js';
import { forno, poe, rot } from './rua.js';
const { round, max, min, PI } = Math;
export default function capa(w, h, { fundo = '#dfe9f7', visual = { pele: 4, cabelo: 2, corCabelo: 1, corpo: 1 } } = {}) {
  const baixa = h < 165, esc = baixa ? max(.6, h / 160) : min(1.2, h / 184), T = new Tela(w, h), luz = { ambiente: '#dcd8f0', chave: { cor: '#fff4e0', dir: [.5, .75, .5], forca: 1.05 } }, x = round(w * .4), y = baixa ? h - 9 : round(h * .86);
  T.p.fill(cor(fundo)); const eq = {}; for (const i of ['bone', 'jaqueta', 'calca', 'tenis', 'boombox', 'bandana']) { const p = R['sk-' + i]; eq[p.slot] = { ...p, atras: null, frente: null }; }
  for (let j = -5; j <= 5; j++) for (let i = -62; i < 62; i++) if ((i / 62) ** 2 + (j / 5.4) ** 2 < 1) T.vela(x + 6 + i, y + j, '#2c6cc4', .2);
  poe(T, forno(200, 120, 100, 80, { giro: 0, luz, esc }, c => prancha(c, filho(c.raiz, [0, 6, 1], rot(PI / 2, 0, PI / 2)), 'raio', 32, 9)), x, y);
  T.cola(boneco({ corpo: 1, rosto: 0, acess: [], ...visual }, eq).quadroEm(320, 260, 160, 226, { anim: 'sk-capa', quadro: 0, giro: .3, luz, esc }), x - 160, y - 226);
  fiapo.pinta(T, round(x + 55 * esc), y + 4, { anim: 'carinho', t: 1.3, estagio: 2, giro: -.3, luz, efeitos: 0 }); return T;
}
