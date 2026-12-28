// Capa: fundo liso, a pessoa escolhendo entre duas fitas e a Upa esperando. Muito ar.
import { Tela, cor } from '../../mundo/tela.js';
import { boneco } from '../../boneco/index.js';
import R from './roupas.js';
import './extras.js';
import pet from './pet.js';
const LUZ = { ambiente: '#b6c4dc', chave: { cor: '#fff0d4', dir: [-.55, .72, .55], forca: 1.05 }, aro: { cor: '#ffffff', dir: [.9, .3, -.3] } };
export default function capa(w, h, { fundo = '#dff2ef', chao = '#c4e4e0', visual = { pele: 6, cabelo: 2, corCabelo: 0, corpo: 1 } } = {}) {
  const T = new Tela(w, h), { round, min, max } = Math, esc = max(.95, min(1.5, h / 176, w / 150)), x = round(w / 2 - 15 * esc), y = max(round(h * .84), round(114 * esc) + 10), eq = {}; T.p.fill(cor(fundo)); for (const i of ['jaqueta', 'tenis']) eq[R['cl-' + i].slot] = R['cl-' + i];
  T.disco(round(w / 2), min(y + 1, h - 6), round(64 * esc), round(8 * esc), chao); const M = round(200 * esc), N = round(210 * esc);
  T.cola(boneco({ corpo: 1, rosto: 0, acess: [], ...visual }, eq).quadroEm(M, N, M >> 1, N - 20, { anim: 'cl-pose', quadro: 4, giro: .15, luz: LUZ, esc }), x - (M >> 1), y - N + 20);
  pet.pinta(T, round(x + 54 * esc), min(y + 4, h - 5), { anim: 'parado', t: 1.2, estagio: esc > 1.1 ? 3 : 2, giro: -.4, luz: LUZ, efeitos: 0 }); return T;
}
