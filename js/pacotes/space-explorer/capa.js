// Capa: boiando com o lanche na mão, e o Ué lá embaixo tentando entender. Fundo liso e muito ar.
import { Tela, cor } from '../../mundo/tela.js';
import { boneco } from '../../boneco/index.js';
import R from './roupas.js';
import './extras.js';
import ue from './pet.js';
const { round, max, min } = Math;
export default function capa(w = 195, h = 260, { fundo = '#c3cffb', visual = { pele: 3, cabelo: 2, corCabelo: 1, corpo: 1 } } = {}) {
  const baixa = h < 165, esc = baixa ? max(.62, h / 168) : min(1.3, h / 190, w / 146), T = new Tela(w, h), luz = { ambiente: '#8E8AD8', chave: { cor: '#FFF3DC', dir: [.6, .7, .45], forca: 1.15 }, aro: { cor: '#FFB5E0', dir: [-.9, .1, -.4] } }, x = round(w * .56), y = baixa ? h - 8 : round(h * .9);
  T.p.fill(cor(fundo)); const eq = {}; for (const i of ['traje', 'calca', 'botas', 'capacete', 'mochila', 'luvas', 'lanche']) { const p = R['se-' + i]; eq[p.slot] = p; }
  const chao = (cx, r, ry) => { for (let j = -ry; j <= ry; j++) for (let i = -r; i <= r; i++) if ((i / r) ** 2 + (j / ry) ** 2 <= 1) T.px(cx + i, y + j, '#aebcf2'); }; chao(x, round(26 * esc), 4); const px = round(x - 58 * esc); chao(px, 17, 3);
  T.cola(boneco({ rosto: 0, acess: [], ...visual }, eq).quadroEm(320, 280, 160, 246, { anim: 'se-pose', quadro: 4, giro: .3, luz, esc }), x - 160, y - 246 - round(5 * esc));
  ue.pinta(T, px, y + 1, { anim: 'parado', t: 1, estagio: 3, giro: .5, luz, efeitos: 0 }); return T;
}
