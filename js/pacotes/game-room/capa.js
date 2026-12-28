// Capa: a última partida. No pufe, língua para fora, e o Tubo colado torcendo. Fundo liso e muito ar.
import { Tela, cor } from '../../mundo/tela.js';
import { boneco } from '../../boneco/index.js';
import R from './roupas.js';
import './extras.js';
import tubo from './pet.js';
const { round, max, min } = Math;
export default function capa(w = 195, h = 260, { fundo = '#dccffb', visual = { pele: 4, cabelo: 4, corCabelo: 1, corpo: 1 } } = {}) {
  const baixa = h < 165, esc = baixa ? max(.66, h / 156) : min(1.36, h / 186, w / 142), T = new Tela(w, h), luz = { ambiente: '#8a70c6', chave: { cor: '#FFE2B4', dir: [.6, .7, .45], forca: 1.15 }, aro: { cor: '#FFB14A', dir: [-.9, .1, -.4] } }, x = round(w * (baixa ? .62 : .6)), y = baixa ? h - 9 : round(h * .86);
  T.p.fill(cor(fundo)); const eq = {}; for (const i of ['headset', 'moletom', 'calca', 'pantufa']) { const p = R['gr-' + i]; eq[p.slot] = p; }
  const chao = (cx, r, ry) => { for (let j = -ry; j <= ry; j++) for (let i = -r; i <= r; i++) if ((i / r) ** 2 + (j / ry) ** 2 <= 1) T.px(cx + i, y + j, '#c7b5f0'); }; chao(x, round(31 * esc), 5); const px = x - round(max(52, 55 * esc)); chao(px, 24, 4);
  T.cola(boneco({ rosto: 0, acess: [], ...visual }, eq).quadroEm(320, 280, 160, 246, { anim: 'gr-pose', quadro: 6, giro: -.32, luz, esc }), x - 160, y - 246);
  tubo.pinta(T, px, y + 1, { anim: 'parado', t: 2.4, estagio: 3, giro: .42, luz, efeitos: 0 }); return T;
}
