// Game Room: pose, aura, chegada, comemoração curta, subida de nível e moldura. Uma coisa se mexe por vez e nada pisca.
import { junta, QUADROS, P, chaves, SENTA, VITORIA } from '../../boneco/poses.js';
import { OBJ } from '../../boneco/objetos.js';
import { CARAS } from '../../boneco/rosto.js';
import { RITMO } from '../../boneco/index.js';
import { filho, rot, vai, meio } from '../../boneco/motor.js';
import { cor, lim } from '../../mundo/tela.js';
import { escreve, largura } from '../../mundo/letra.js';
import { feijao } from './roupas.js';
const { sin, PI, min, max, round, floor, hypot } = Math, suave = k => k * k * (3 - 2 * k), sobe = (k, a, b) => suave(lim((k - a) / (b - a), 0, 1));
const TINTA = '#2C1560';

/* ---------- pose Concentração Total: ponta do pufe, corpo para a frente, língua para fora. Balança em 4 s e levanta 2 px na hora difícil ---------- */
CARAS['gr-foco'] = { boca: ['MMMMMMMMM', '....MLLLM', '....MLlLM', '.....MMM.'], sob: -1.2, tomba: 1 };
OBJ['gr-pufe'] = (c, q, p) => {
  const k = p.pufe ?? 1, d = p.larga || 0, R = c.raiz.R, o = { R, p: vai(c.raiz, [0, 0, -9]) }, A = c.mat('#FF8FB4'), Ae = c.mat('#d9668f'), Ac = c.mat('#ffc4d6'); if (k < .06) return;
  c.torno(o, [[0, .1, .1, 2.4], [.3, 23 * k, 14 * k, 2.4], [3.4 * k, 26.4 * k, 16.4 * k, 2.3], [9 * k, 27 * k, 17 * k, 2.2], [14.6 * k, 24.6 * k, 15.4 * k, 2.2], [18 * k, 19 * k, 12 * k, 2.2], [19 * k, 10 * k, 7 * k], [18.5 * k, .1, .1]], { mat: A, g: 'pufe', lados: 26, li: 1.2, forte: 2, pinta: (u, v) => { const g = ((u * 6 + .5) % 1 + 1) % 1; return v > .34 && v < .4 ? Ac : g < .035 || g > .965 ? Ae : undefined; } });
  const E = c.lado.E, D = c.lado.D, m = meio(E.pulso, D.pulso), M = { R: filho(c.raiz, [0, 0, 0], rot(-.62, 0, 0)).R, p: vai({ R, p: m }, [0, 2.8, 3.4]) }, s = vai(o, [17, 21, 6]);
  feijao(c, d > 0 ? { R: filho(c.raiz, [0, 0, 0], rot(-.9 * d - .3, 0, .2 * d)).R, p: [0, 1, 2].map(i => M.p[i] + (s[i] - M.p[i]) * d) } : M, 1);
};
const FOCO = (f, u) => P({ ...SENTA, q: [f * 1.6, -19 + u, -2], qr: [.02, 0, 0], t: [.3, f * .07, f * .09], c: [-.12, f * .04, -f * .1], pE: [10.4, 13, .3], pD: [10.4, 13, .3], mE: [6.4, 8, 18], mD: [6.4, 8, 18], cE: [1, -.6, 0], cD: [1, -.6, 0], gE: 'segura', gD: 'segura', dE: [-.4, 0, .9], dD: [-.4, 0, .9], vE: [0, 1, .3], vD: [0, 1, .3], ex: 'gr-foco', olhar: [f > .4 ? 1 : f < -.4 ? -1 : 0, 1], obj: 'gr-pufe', pufe: 1, larga: 0 });
junta({ 'gr-pose': (q, n) => { const k = q / n; return FOCO(sin(k * PI * 2), 2 * sobe(k, .12, .22) * (1 - sobe(k, .34, .46))); } }); QUADROS['gr-pose'] = 32; RITMO['gr-pose'] = 8;

/* ---------- comemoração Deu Bom no Final: larga o controle no pufe, levanta com os dois punhos e o placar conta ---------- */
const FICA = P({ ex: 'sorri', obj: 'gr-pufe', pufe: 0, larga: 1 }), JOGA = FOCO(0, 0), GANHOU = P({ ...VITORIA, qr: [0, 0, 0], t: [-.1, 0, 0], c: [-.14, 0, 0], q: [0, 0, 1], mE: [27, 41, 5], mD: [27, 41, 5], cE: [1, 0, -.2], cD: [1, 0, -.2], gE: 'punho', gD: 'punho', dE: [.1, 1, 0], dD: [.1, 1, 0], pE: [10, 1, .4], pD: [10, 1, .4], ex: 'riso', obj: 'gr-pufe', pufe: 1, larga: 1 }), IMPULSO = P({ ...FOCO(0, -2), larga: .6 });
junta({ 'gr-festa': (q, n) => chaves(q, n, [[0, JOGA], [5, JOGA], [7, IMPULSO], [10, GANHOU], [22, GANHOU], [26, { ...FICA }]], 0) }); QUADROS['gr-festa'] = 27; RITMO['gr-festa'] = 12;
const placar = (T, x, y) => { const a = '2 x 1', b = 'de virada', w = largura(b) + 12, h = 25; x = round(x - w / 2); y = round(y); T.ret(x + 1, y, w - 2, h, TINTA); T.ret(x, y + 1, w, h - 2, TINTA); T.ret(x + 1, y + 1, w - 2, h - 2, '#F2E8D5'); T.ret(x + 1, y + h - 3, w - 2, 2, '#D9CBB0'); escreve(T, a, x + ((w - largura(a, { forte: 1 })) >> 1), y + 3, '#754BD5', { forte: 1 }); escreve(T, b, x + 6, y + 13, '#7a6488'); };

/* ---------- nível: o número cai em blocos, de baixo para cima, uma fileira por vez ---------- */
const NUM = { 0: 'xxxx.xx.xx.xxxx', 1: '.x.xx..x..x.xxx', 2: 'xxx..xxxxx..xxx', 3: 'xxx..x.xx..xxxx', 4: 'x.xx.xxxx..x..x', 5: 'xxxx..xxx..xxxx', 6: 'xxxx..xxxx.xxxx', 7: 'xxx..x..x..x..x', 8: 'xxxx.xxxxx.xxxx', 9: 'xxxx.xxxx..xxxx' }, FILA = [['#FF8FB4', '#ffc4d6', '#c95a86'], ['#FFB14A', '#ffd894', '#cf7a2c'], ['#FFD98A', '#fff0c4', '#d2a04c'], ['#8FE3B8', '#c8f6dc', '#55b790'], ['#A98BFF', '#d3c4ff', '#7455cf']];
export const bloco = (T, x, y, e, [a, b, c]) => { T.ret(x - 1, y - 1, e + 2, e + 2, TINTA); T.ret(x, y, e, e, a); T.ret(x, y, e, 1, b); T.ret(x, y, 1, e, b); T.ret(x, y + e - 1, e, 1, c); T.ret(x + e - 1, y + 1, 1, e - 1, c); };
const festa = {
  dur: 2.2, anim: 'gr-festa', roteiro(T, { fase, k, x, y }) { if (fase !== 'atras') return; const a = sobe(k, .4, .52) * (1 - sobe(k, .86, .95)); if (a > .5) placar(T, x, y - 176 + 8 * (1 - a)); },
  nivel: {
    dur: 2.4, anim: 'heroi', roteiro(T, { fase, k, x, y, nivel = 1 }) {
      if (fase !== 'atras') return; const S = String(nivel).slice(0, 3), e = 7, w = (S.length * 4 - 1) * e, X = round(x - w / 2), Y = round(y) - 182, sai = sobe(k, .88, 1);
      for (let j = 0; j < 5; j++) { const v = lim((k - .04 - (4 - j) * .09) / .09, 0, 1); if (v <= 0 || sai > (4 - j) / 5 + .02 && sai > 0) continue; const cai = round((1 - v * v) * -34 / e) * e; [...S].forEach((n, d) => { for (let i = 0; i < 3; i++) if (NUM[n][j * 3 + i] === 'x') bloco(T, X + (d * 4 + i) * e, Y + j * e + cai, e, FILA[j]); }); }
    },
  },
};

/* ---------- aura Blocos Caindo: quatro peças por ciclo, uma de cada vez, aos degraus. Pilha até o joelho, depois afunda ---------- */
const C = 6, PECAS = [['#FF8FB4', [[-7, 0], [-6, 0], [-5, 0], [-4, 0]]], ['#8FE3B8', [[4, 0], [5, 0], [4, 1], [5, 1]]], ['#FFB14A', [[-7, 1], [-6, 1], [-5, 1], [-7, 2]]], ['#A98BFF', [[6, 0], [6, 1], [6, 2], [5, 2]]]], TOM = Object.fromEntries(FILA.map(f => [f[0], f])), CICLO = 30, CAI = 5, DEGRAUS = 17;
const peca = (T, x, y, [c, q], sobeu, piso) => { const [a, b, d] = TOM[c], tem = (i, j) => q.some(z => z[0] === i && z[1] === j); for (const [i, j] of q) { const X = x + i * C, Y = y - (j + 1) * C - sobeu * C; for (let v = 0; v < C; v++) for (let u = 0; u < C; u++) if (Y + v < piso) T.px(X + u, Y + v, v === 0 && !tem(i, j + 1) || u === 0 && !tem(i - 1, j) ? b : v === C - 1 || u === C - 1 ? d : a); } };
const aura = { atras(T, x, y, t = 0) { x = round(x); y = round(y) + 1; const k = ((t || 0) + 11) % CICLO, des = round(sobe(k, 26, 29.4) * 3 * C); PECAS.forEach((p, i) => { const v = (k - i * (CAI + 1)) / CAI; if (v < 0) return; peca(T, x, y + des, p, max(0, DEGRAUS - floor(v * (DEGRAUS + 1))), y); }); } };

/* ---------- entrada Ligou na Tomada: um ponto vira risco, o risco abre a imagem em quatro cores e a pessoa fica ---------- */
const TONS = [TINTA, '#7B4FE0', '#FF8FB4', '#FFE2A8'].map(cor), entrada = {
  dur: 1.2, gente: k => ({ some: k < .66 }),
  roteiro(T, { fase, k, x, y, palco }) {
    if (fase !== 'frente' || k >= .66) return; const im = palco?.im0, h = im?.h || 130, w = im?.w || 60, X = round(x), topo = round(y) + (im?.y ?? -130), meia = topo + (h >> 1), a = sobe(k, .02, .3), b = sobe(k, .32, .58);
    if (b <= 0) { const r = max(1, round(34 * a)); T.ret(X - r, meia - 1, r * 2 + 1, 2, '#b9a2ff'); return; }
    if (!im) return; const H = max(2, round(h * b)); for (let j = 0; j < H; j++) { const l = min(h - 1, floor(j / H * h)) * w; for (let i = 0; i < w; i++) { const c = im.p[l + i]; if (!(c >>> 24)) continue; const L = (c & 255) * .35 + (c >> 8 & 255) * .5 + (c >> 16 & 255) * .15; T.px(X + im.x + i, meia - (H >> 1) + j, TONS[L < 58 ? 0 : L < 118 ? 1 : L < 188 ? 2 : 3]); } }
  },
};

/* ---------- moldura: passe-partout de monitor, liso, com um recado colado na quina ---------- */
const RECADO = ['KKKKKKKKKKKKK', 'KYYYYYYYYYYYK', 'KYYYKYYYKYYYK', 'KYYYKYYYKYYYK', 'KYYYYYYYYYYYK', 'KYYKYYYYYKYYK', 'KYYYKKKKKYYYK', 'KYYYYYYYYYYYK', 'KYYYYYYYYYTTK', 'KYYYYYYYYTWK.', 'KKKKKKKKKKK..'];
const moldura = {
  borda: 12, pinta(T, x, y, w, h) {
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { if (j > 13 && j < h - 14 && i > 13 && i < w - 14) { i = w - 15; continue; } const a = min(i, w - 1 - i), b = min(j, h - 1 - j), q = (r, o) => { const u = r + o - a, v = r + o - b; return a < o || b < o || u > 0 && v > 0 && hypot(u - .5, v - .5) > r; }; if (q(8, 0)) { T.px(x + i, y + j, 0); continue; } if (q(5, 12)) T.px(x + i, y + j, q(7, 1) ? '#9A86A8' : !q(6, 10) && q(5, 11) ? '#b8a68c' : '#E6DAC2'); }
    if (w > 40 && h > 40) T.mapa(x + w - 16, y + h - 14, RECADO, { K: '#7a4a2a', Y: '#FFC878', T: '#e08a3c', W: '#fff0d4' });
  },
};
export default { 'gr-pose': { anim: 'gr-pose' }, 'gr-aura': aura, 'gr-entrada': entrada, 'gr-festa': festa, 'gr-moldura': moldura };
