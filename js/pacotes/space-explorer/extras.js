// Space Explorer: pose, aura, chegada, comemoração curta, subida de nível e moldura. Uma coisa se mexe por vez e nada pisca.
import { junta, QUADROS, P, chaves, SENTA } from '../../boneco/poses.js';
import { RITMO } from '../../boneco/index.js';
import { Tela, bayer, lim } from '../../mundo/tela.js';
import { poeTitulo } from '../../mundo/letra.js';
const { sin, cos, abs, PI, min, max, round, hypot } = Math, suave = k => k * k * (3 - 2 * k), sobe = (k, a, b) => suave(lim((k - a) / (b - a), 0, 1));

/* ---------- pose Gravidade Zero: corpo tombado, um joelho dobrado, braços soltos. Sobe e desce 5 px em 4 s ---------- */
const BOIA = (y, f) => P({ q: [4, 14 + y, 0], qr: [-.04, .12, -.4], t: [-.06, .05, -.02 + f * .02], c: [-.12, -.06, .2], mE: [30, 13 + f * 1.6, 8], cE: [1, -.5, -.4], gE: 'aberta', mD: [27, 27 - f * 1.6, 8], cD: [1, -.5, -.3], gD: 'solta', dD: [.8, .2, .5], pE: [9, 2, .3, .5, 11 + y], jE: [.2, .3, 1], pD: [13, -12, .3, 1.1, 24 + y], jD: [.5, .2, 1], ex: 'sorri', olhar: [0, -1] });
junta({ 'se-pose': (q, n) => { const s = sin(q / n * PI * 2); return BOIA(s * 2.5, cos(q / n * PI * 2)); } }); QUADROS['se-pose'] = 32; RITMO['se-pose'] = 8;

/* ---------- comemoração: senta numa nuvem de fumaça, que sobe um palmo e devolve ---------- */
const FICA = P({ ex: 'sorri' }), SENTADO = P({ ...SENTA, q: [0, -17, -3], c: [-.1, 0, .04], mE: [21, 6, 4], mD: [21, 6, 4], cE: [1, 0, -.6], cD: [1, 0, -.6], gE: 'plano', gD: 'plano', pE: [8, 14, .3, .1, 4], pD: [8, 15, .3, -.1, 5], ex: 'riso' }), ACENA = P({ ...SENTADO, mD: [25, 38, 6], cD: [1, -.6, 0], gD: 'aberta' });
junta({ 'se-festa': (q, n) => chaves(q, n, [[0, FICA], [5, SENTADO], [9, SENTADO], [12, ACENA], [19, ACENA], [22, SENTADO], [26, FICA]], 0) }); QUADROS['se-festa'] = 27; RITMO['se-festa'] = 12;
const BOLAS = [[-29, 5, 11], [29, 5, 11], [-19, -5, 14], [20, -4, 13], [-1, -7, 15], [-10, 3, 15], [11, 3, 15], [0, 6, 13]]; // a pessoa afunda nela como num sofá
const ALT = k => sobe(k, .16, .44) * 18 - sobe(k, .58, .84) * 18, TAM = k => sobe(k, .02, .2) - sobe(k, .82, .98);
const NUVENS = []; // uma por tamanho, 16 no total
function nuvem(T, x, y, e) { // três tons, contorno só por fora
  const n = round(e * 16); if (n < 1) return; const g = NUVENS[n] ||= fazNuvem(n / 16); T.cola(g, round(x) - 42, round(y) - 26);
}
function fazNuvem(e) {
  const T = new Tela(85, 48), B = BOLAS.map(([a, b, r]) => [a * (.5 + e * .5), b * e, r * e]);
  for (let j = -26; j < 22; j++) for (let i = -42; i <= 42; i++) { let d = 99, q = 0; for (const [a, b, r] of B) { const u = hypot(i - a, j - b) - r; if (u < d) { d = u; q = (j - b) / r + (i - a) / r * -.35; } } if (d < 0) T.px(i + 42, j + 26, d > -1.2 ? '#a99fd6' : q > .42 ? '#cfc6ec' : q > .1 + (bayer(i & 3, j & 3) - .5) * .12 ? '#E9E4F6' : '#ffffff'); }
  return T;
}
const festa = {
  dur: 2.2, anim: 'se-festa', gente: k => ({ anim: 'se-festa', dy: -ALT(k) }),
  roteiro(T, { fase, k, x, y }) { if (fase === 'frente') nuvem(T, x, y - 16 - ALT(k), TAM(k)); },
  /* ---------- nível: a pessoa boia e um planeta de anel sobe atrás dela com o número ---------- */
  nivel: {
    dur: 2.4, anim: 'se-pose', gente: k => ({ anim: k > .08 && k < .9 ? 'se-pose' : 'parado', dy: k > .08 && k < .9 ? 13 - 13 * sobe(k, .08, .3) + 13 * sobe(k, .72, .9) : 0 }),
    roteiro(T, { fase, k, x, y, nivel = 1 }) {
      if (fase !== 'atras') return; const v = sobe(k, .04, .5), so = min(sobe(k, 0, .1), 1 - sobe(k, .88, 1)), R = 30, X = round(x), Y = round(y - 88 - v * 74), S = String(nivel).slice(0, 3); if (so <= 0) return; const ve = (i, j) => so >= 1 || so > bayer(i & 3, j & 3), anel = f => { for (let j = -16; j <= 16; j++) for (let i = -50; i <= 50; i++) { const b = j + i * .2, d = (i / 48) ** 2 + (b / 11) ** 2, e = (i / 38) ** 2 + (b / 6.4) ** 2; if (d <= 1 && e >= 1 && b > 0 === f && (f || hypot(i, j + 7) > R) && ve(i, j)) T.px(X + i, Y + j + 7, d > .9 ? '#d98ac6' : e < 1.24 ? '#ffe4f5' : '#FFB5E0'); } };
      anel(false); for (let j = -R; j <= R; j++) for (let i = -R; i <= R; i++) { const d = hypot(i, j); if (d > R || !ve(i, j)) continue; const q = -i * .5 + j * .7 + bayer(i & 3, j & 3) * 3, fx = (j + i * .2 + 40) % 17 < 5; T.px(X + i, Y + j, d > R - 1.2 ? '#3fae9c' : q > R * .5 ? '#52cbb0' : fx ? '#a2f8dc' : '#7CF0C8'); } anel(true);
      if (so >= 1) { const w = S.length * 13; poeTitulo(T, S, X - (w >> 1) - 1, Y - 19, '#fffaf0', { borda: '#231A5E' }); }
    },
  },
};
/* ---------- aura: o anel do planeta em volta das pernas. Só a lua anda, uma volta em 12 s ---------- */
const INC = .16; let faixas; // cada metade do anel fica pronta uma vez
const faixa = f => { faixas ||= [false, true].map(q => { const T = new Tela(101, 41); for (let j = -20; j <= 20; j++) for (let i = -50; i <= 50; i++) { const b = j + i * INC, d = (i / 47) ** 2 + (b / 11.4) ** 2, e = (i / 40) ** 2 + (b / 7.6) ** 2, g = (i / 43.6) ** 2 + (b / 9.4) ** 2; if (d > 1 || e < 1 || b > 0 !== q) continue; if (abs(g - 1) < .045) continue; T.px(i + 50, j + 20, g > 1 ? (q ? '#FFB5E0' : '#e79aca') : q ? '#ffd9ef' : '#f3b4da'); } return T; }); return faixas[+f]; };
const LUA = ['.KKK.', 'KWMMK', 'KMMMK', 'KMMTK', '.KKK.'], aneis = (T, x, y, t, f) => { x = round(x); y = round(y) - 30; T.cola(faixa(f), x - 50, y - 20); const a = t / 12 * PI * 2, c = sin(a); if (c > 0 === f) { const i = cos(a) * 45; T.mapa(round(x + i) - 2, round(y + c * 10.4 - i * INC) - 2, LUA, { K: '#231A5E', W: '#ffffff', M: '#7CF0C8', T: '#3fae9c' }); } };
const aura = { atras: (T, x, y, t) => aneis(T, x, y, t || 0, false), frente: (T, x, y, t) => aneis(T, x, y, t || 0, true) };

/* ---------- entrada: um aro fino abre no ar, a pessoa desce por ele (primeiro o pé) e o aro fecha ---------- */
const CORPO = { h: 132, sola: 8 }; // altura e folga do chão do último quadro da pessoa: o corte acompanha chapéu e antena
const ARO = 138, DESCE = k => ARO * (1 - sobe(k, .14, .82)), entrada = {
  dur: 1.2, gente: k => ({ some: k < .15, anim: k < .86 ? 'se-pose' : 'parado', dy: -DESCE(k) + (k < .86 ? 13 * sobe(k, .6, .86) : 0), corte: k > .8 ? 1 : lim((ARO - DESCE(k) - CORPO.sola + 13 * sobe(k, .6, .86) + 1) / CORPO.h, 0, 1) }),
  roteiro(T, { fase, k, x, y, palco }) { const im = palco?.im0; if (im?.h && k < .8) { CORPO.h = im.h; CORPO.sola = -(im.y + im.h); } const a = sobe(k, 0, .14) - sobe(k, .84, 1); if (a <= .04) return; const R = 32 * a, r = 6.4 * a, Y = round(y) - ARO; x = round(x); for (let j = -8; j <= 8; j++) for (let i = -34; i <= 34; i++) { if (j > 0 !== (fase === 'frente')) continue; const d = hypot(i / R, j / r); if (d <= 1 && hypot(i / max(.5, R - 2), j / max(.5, r - 1.6)) >= 1) T.px(x + i, Y + j, j > 0 ? '#FFB5E0' : '#d98ac6'); } },
};

/* ---------- moldura: passe-partout liso com um fio e um planeta na quina ---------- */
const PLANETA = ['......KKKKK......', '....KKWMMMMKK....', '....KWMMMMMMK..KK', '...KWMMMMMMMTKKRK', '...KMMMMMMMTKRRK.', '..KKMMMMMTKRRKK..', '.KRRKMMKKRRKTK...', 'KRRKKRRRRKKTTK...', 'KRRRRRKKKTTTK....', '.KKKKKTTTTTKK....', '......KKKKK......'];
const moldura = {
  borda: 12, pinta(T, x, y, w, h) {
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { if (j > 13 && j < h - 14 && i > 13 && i < w - 14) { i = w - 15; continue; } const a = min(i, w - 1 - i), b = min(j, h - 1 - j), q = (r, o) => { const u = r + o - a, v = r + o - b; return a < o || b < o || u > 0 && v > 0 && hypot(u - .5, v - .5) > r; }; if (q(10, 0)) { T.px(x + i, y + j, 0); continue; } if (q(5, 12)) T.px(x + i, y + j, q(9, 1) ? '#8F86C0' : !q(6, 10) && q(5, 11) ? '#cfc6ec' : '#E9E4F6'); }
    if (w > 40 && h > 40) T.mapa(x + w - 19, y + h - 14, PLANETA, { K: '#231A5E', W: '#e2fff4', M: '#7CF0C8', T: '#3fae9c', R: '#FFB5E0' });
  },
};
export default { 'se-pose': { anim: 'se-pose' }, 'se-aura': aura, 'se-entrada': entrada, 'se-festa': festa, 'se-moldura': moldura };
