// Capa: jaqueta das seis, galocha e o guarda-chuva com o céu dentro; Tardinha sentada ao lado. Fundo liso e ar.
import { Tela, cor } from '../../mundo/tela.js';
import { boneco } from '../../boneco/index.js';
import R from './roupas.js';
import './extras.js';
import tardinha from './pet.js';
import { RELOGIO } from './ponto.js';
const { round, max, min } = Math;
export default function capa(w, h, { fundo = '#fde3da', visual = { pele: 6, cabelo: 2, corCabelo: 0, corpo: 2 } } = {}) {
  const baixa = h < 165, esc = baixa ? max(.7, h / 118) : min(1.3, h / 152), T = new Tela(w, h), luz = { ambiente: '#efe6f2', chave: { cor: '#fff6e6', dir: [-.45, .75, .5], forca: 1.02 } }, x = round(w * (baixa ? .4 : .42)), y = baixa ? round(h + 42 * esc) : round(h * .88), giro = .16, eq = {}, h0 = RELOGIO.h;
  RELOGIO.h = 18; T.p.fill(cor(fundo)); for (const i of ['12-jaqueta', '03-galocha', '11-guarda']) { const p = R['ps-' + i]; eq[p.slot] = { ...p, atras: null, frente: null }; }
  if (!baixa) for (let j = -5; j <= 5; j++) for (let i = -44; i < 44; i++) if ((i / 42) ** 2 + (j / 5.4) ** 2 < 1) T.vela(x + i, y - 2 + j, '#8a4a7a', .18);
  T.cola(boneco({ rosto: 0, acess: [], ...visual }, eq).quadroEm(320, 270, 160, 236, { anim: 'ps-capa', quadro: 0, giro, luz, esc }), x - 160, y - 236);
  tardinha.pinta(T, round(w * (baixa ? .82 : .78)), baixa ? h - 8 : y + 5, { anim: 'parado', t: .6, estagio: baixa ? 2 : 3, giro: -.4, luz: { ...luz }, efeitos: 0 }); RELOGIO.h = h0; return T;
}
