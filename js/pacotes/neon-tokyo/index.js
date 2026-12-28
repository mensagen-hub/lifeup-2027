// Neon Tokyo: letreiro de vidro e capa.
import { Tela } from '../../mundo/tela.js';
import { campo, acende, clarao, letra } from './tubo.js';
const W = 150, H = 44, { floor, round, max, PI } = Math;
// cada letra é um tubo próprio: vidro escuro por baixo, luz por cima
const LINHAS = [['NEON', 'rosa', 14, 5.5, 24.5, 13.5, 8.5], ['TOKYO', 'ciano', 6.5, 25.5, 21.5, 13.5, 7.4]];
let pronto; const monta = () => pronto ||= LINHAS.flatMap(([s, c, x, y, w, h, vao]) => [...s].map((l, i) => { const X = x + i * (w + vao), x0 = floor(X) - 7, D = campo(38, 28, letra(l, X - x0, 7 + (y % 1), w, h, 6.5)); return { l, c, D, x: x0, y: floor(y) - 7, id: s + i, meio: X + w / 2, cy: y, h }; }));
function desenha(T, x, y) {
  const L = monta(), K = '#1d1450';
  // sombra de vidro: contorno escuro para ler em qualquer fundo
  for (const g of L) for (let i = 0; i < g.D.length; i++) if (g.D[i] < 3.5) T.px(x + g.x + i % 38, y + g.y + (i / 38 | 0), g.D[i] < 2.6 ? K : '#2a1b66');
  for (const j of [11, 32]) for (let i = j < 20 ? 8 : 2; i < (j < 20 ? 142 : 148); i++) { if ((T.le(x + i, y + j) >>> 0) !== 0xff50141d) { T.px(x + i, y + j, '#2a1b66'); T.px(x + i, y + j + 1, K); } } // trilho que segura tudo
  for (const g of L) { clarao(T, g.D, 38, x + g.x, y + g.y, g.c === 'rosa' ? '#ff4fa8' : '#5ce1e6', 1.6, 4.6, .6); for (let i = 0; i < g.D.length; i++) if (g.D[i] >= 1.6 && g.D[i] < 2.6) T.vela(x + g.x + i % 38, y + g.y + (i / 38 | 0), K, .5); acende(T, g.D, 38, x + g.x, y + g.y, g.c, 1.62, 1); }
  // braçadeiras
  for (const g of L) for (const s of [-1, 1]) { const w = g.c === 'rosa' ? 24.5 : 21.5, X = round(x + g.meio + s * w / 2 * ('TY'.includes(g.l) ? 0 : 1)), Y = round(y + g.cy + g.h * ('TY'.includes(g.l) ? .72 : .5)); if (s > 0 && ('TY'.includes(g.l) || 'EK'.includes(g.l))) continue; T.ret(X - 2, Y - 1, 4, 2, K).ret(X - 2, Y - 1, 4, 1, '#b8a8f0'); }
}
let imagem; export function logo(T, x, y) { if (!imagem) desenha(imagem = new Tela(W, H), 0, 0); T.cola(imagem, x, y); } // pintado uma vez só
// capa: de costas para nós, olhando por cima do ombro, com a espinha acesa; a Fita ao lado. Fundo liso, muito ar
export async function capa(w, h, { fundo = '#ffe3f1', visual = { corpo: 1, pele: 4, cabelo: 5, corCabelo: 1 } } = {}) {
  const [B, { P }, { default: r }, { default: gata }] = await Promise.all([import('../../boneco/index.js'), import('../../boneco/poses.js'), import('./roupas.js'), import('./pet.js')]); await B.pronto;
  const T = new Tela(w, h, fundo), luz = { ambiente: '#eef3ff', chave: { cor: '#fffaf0', dir: [-.45, .75, .5], forca: 1 } }, esc = max(.5, Math.min(h * .68 / 138, w * .8 / 96)), x = round(w * .44), y = round(h * .87), eq = {}; for (const i of ['jaqueta', 'calca', 'tenis', 'visor', 'cabelo', 'pulseira']) { const p = r['nt-' + i]; eq[p.slot] = p; }
  const pose = P({ q: [3, -.8, 0], qr: [0, .1, -.12], t: [-.04, .2, .12], c: [-.04, 3.05, .02], mE: [15, .4, 4], cE: [1, 0, -.6], gE: 'some', mD: [21, -2, 0], cD: [1, 0, -.5], gD: 'solta', ex: 'confia' }), im = B.boneco({ ...B.PADRAO, ...visual }, eq).quadroEm(300, 300, 150, 270, { pose, anim: 'parado', giro: PI - .62, quadro: 0, t: 2.4, luz, esc, pisca: false });
  T.disco(x, y, 32 * esc, 4.6 * esc, '#f8c4de'); r['nt-jaqueta'].frente(im, 150, 270, 5); r['nt-tenis'].frente(im, 150, 270, 1.1); r['nt-cabelo'].frente(im, 150, 270, .4); T.cola(im, x - 150, y - 270);
  const px = round(Math.min(w - 21, x + 52 * esc)), g = new Tela(150, 130); T.disco(px, y + 3, 13, 2.4, '#f8c4de'); gata.pinta(g, 75, 112, { anim: 'parado', t: .3, estagio: w < 130 ? 1 : 2, luz, giro: -.5, efeitos: 0 }); T.cola(g, px - 75, y + 3 - 112); return T;
}
export default { id: 'neon-tokyo', logo, tamanhoLogo: [W, H], capa };
