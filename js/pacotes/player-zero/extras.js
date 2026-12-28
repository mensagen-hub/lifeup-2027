// PLAYER ZERO: pose, halo, chegada, festa, subida de nível, moldura e cartão. Uma coisa se mexe por vez, nada pisca.
import { junta, QUADROS, P, vivo, chaves } from '../../boneco/poses.js';
import { RITMO } from '../../boneco/index.js';
import { mistura, cor } from '../../mundo/tela.js';
import { escreve, poeTitulo, titulo } from '../../mundo/letra.js';
import { C, holo, ponto, rascunha, miudo, poeMapa } from './lapis.js';
const { sin, cos, abs, min, max, floor, round, PI, hypot } = Math, lim = (v, a = 0, b = 1) => max(a, min(b, v)), tre = (k, a, b) => lim((k - a) / (b - a)), suave = k => k * k * (3 - 2 * k), sai = k => 1 - (1 - k) ** 3, salta = k => k >= 1 ? 1 : 1 + 2.2 * (k - 1) ** 3 + 1.2 * (k - 1) ** 2;

/* ---------- pose: folha de modelo ---------- */
const MOD = P({ q: [0, 0, 0], qr: [0, 0, 0], t: [0, 0, 0], c: [0, 0, 0], mE: [23, 1, 1], mD: [23, 1, 1], cE: [.6, .3, -.8], cD: [.6, .3, -.8], gE: 'plano', gD: 'plano', dE: [.5, -1, 0], dD: [.5, -1, 0], pE: [9, 0, .3], pD: [9, 0, .3] }), gira = v => ({ ...MOD, vira: v });
junta({ 'pz-pose': (q, n) => { const p = chaves(q, n, [[0, gira(0)], [14, gira(0)], [20, gira(.75)], [32, gira(.75)], [40, gira(PI)], [52, gira(PI)], [60, gira(PI * 2)]], 0); return vivo(p, q % 8, 8); } }); QUADROS['pz-pose'] = 60; RITMO['pz-pose'] = 8;
const seta = (T, x0, y0, x1, y1, c) => { T.linha(x0, y0, x1, y1, c); const h = y0 === y1; for (const [x, y, s] of [[x0, y0, 1], [x1, y1, -1]]) for (const d of [-1, 1]) if (h) T.px(x + s, y + d, c).px(x + 2 * s, y + d * 2, c); else T.px(x + d, y + s, c).px(x + d * 2, y + 2 * s, c); };
const naPose = (b, op) => op.anim === 'pz-pose' || b.anim === 'pz-pose';
const poseItem = { anim: 'pz-pose',
  atras(T, x, y, t, b, op) { if (!T.linha || !naPose(b, op)) return; const k = lim((t % 9) * 1.4), a = C.claro, l = C.lapis, H = 122; for (const h of [0, 41, 78, 119]) { const w = round(44 * k); for (let i = -w; i < w; i++) if ((i + 90) % 5 < 3) T.px(x + i, y - h, h ? a : l); } for (let j = 0; j < H * k; j++) if (j % 6 < 4) T.px(x, y - j - 4, a); },
  frente(T, x, y, t, b, op) { if (!T.linha || !naPose(b, op)) return; const k = t % 9; if (k > .5) seta(T, x - 41, y - 119, x - 41, y, C.lapis); if (k > .8) seta(T, x - 17, y - 126, x + 17, y - 126, C.lapis); if (k > 1.6) { const s = 'não mexer,', s2 = 'ficou bom', n = floor((k - 1.6) * 14), X = min(T.w - 44, x + 26); escreve(T, s.slice(0, n), X, y - 124, C.risco, { borda: C.papel }); if (n > s.length) escreve(T, s2.slice(0, n - s.length), X, y - 114, C.risco, { borda: C.papel }); if (n > 6) { T.linha(X - 3, y - 116, x + 17, y - 108, C.lapis); T.px(x + 18, y - 110, C.lapis).px(x + 19, y - 107, C.lapis); } } } };
// soco no botão: agacha, sobe, aperta e volta
const CARGA = P({ q: [0, -8, -2], qr: [.16, 0, 0], t: [.2, -.2, 0], c: [-.22, .1, 0], mE: [16, 6, 8], mD: [15, 0, 5], cE: [1, 0, -.6], cD: [.8, 0, -1], gE: 'punho', gD: 'punho', pE: [11, 2, .5], pD: [10, -1, .4], ex: 'foco' }), SOCO = P({ q: [1, 12, 0], qr: [-.04, 0, -.05], t: [-.12, .24, .1], c: [-.26, 0, -.08], mE: [15, 3, 3], cE: [1, 0, -.6], mD: [27, 43, 9], cD: [1, 0, 0], gE: 'punho', gD: 'punho', dD: [.1, 1, 0], pE: [9, -6, .3, .8, 9], pD: [8, 3, .3, .5, 15], ex: 'riso' }), PRONTO = P({ q: [0, -.6, 0], t: [-.08, 0, .1], c: [-.14, 0, -.06], mE: [14.4, 5.4, 3], cE: [1, .1, -.5], gE: 'punho', mD: [28, 38, 9], cD: [1, 0, -.2], gD: 'punho', dD: [.1, 1, 0], pE: [11, 1, .5], pD: [9, 0, .4], ex: 'riso' });
junta({ 'pz-soco': (q, n) => chaves(q, n, [[0, P({ ex: 'sorri' })], [2, CARGA], [4, SOCO, k => 1 - (1 - k) ** 2], [6, SOCO], [8, PRONTO, k => k * k], [19, PRONTO]], 0) }); QUADROS['pz-soco'] = 20; RITMO['pz-soco'] = 10;
/* ---------- halo: um aro de cartão metalizado; a cor anda devagar ---------- */
const anel = (T, x, y, t, g) => {
  const R = 42, x0 = max(0, x - R), x1 = min(T.w - 1, x + R), y0 = max(0, y - R), y1 = min(T.h - 1, y + R), A = cor('#a48fe0'), B = cor('#ffffff');
  for (let j = y0; j <= y1; j++) for (let i = x0; i <= x1; i++) { const d = hypot(i - x, j - y); if (d > R || d < R - 7) continue; const an = Math.atan2(j - y, i - x) / (2 * PI) + .5; T.px(i, j, d > R - 1.2 || d < R - 5.8 ? A : d > R - 2.4 ? B : holo(an * 2 + g * .3 + t * .06)); }
};
const aura = { atras(T, x, y, t = 0, b, op) { const [hx, hy] = ponto(b, op, x, y)(b.cabeca.p); anel(T, hx, hy + 7, t, (op.giro || 0) + (op.dedo || 0)); }, frente() {} };

const cola = (T, im, x, y, f) => { const { w, h, p } = im, X = x + (im.x || 0), Y = y + (im.y || 0); for (let j = max(0, -Y); j < min(h, T.h - Y); j++) for (let i = max(0, -X); i < min(w, T.w - X); i++) { const v = p[j * w + i]; if (v) { const c = f ? f(v, i, j) : v; if (c) T.p[(j + Y) * T.w + i + X] = c; } } };
const memo = new WeakMap(), feito = (im, k, f) => { let o = memo.get(im); if (!o) memo.set(im, o = {}); return o[k] ||= f(im); };
const fichaV = (T, x, y, r, g) => { const w = max(1.5, abs(cos(g)) * r); T.disco(x + 1.5, y, w + 1, r + 1, '#7a3226').disco(x, y, w + 1, r + 1, '#7a3226').disco(x, y, w, r, '#ffcf4a').disco(x, y, w * .74, r * .74, '#ffe48a'); if (w > r * .5) { const e = w / r, q = max(1, round(r / 10)); for (const [j, a] of [[-3, 0], [-2, 1], [-1, 2], [0, 1], [1, 1], [2, 1]]) for (let i = -a; i <= a; i++) if (q > 1) T.ret(round(x + i * q - q / 2), round(y + j * q), q, q, '#7a3226'); else T.px(round(x + i * e), round(y + j), '#7a3226'); } };
export { fichaV };

/* ---------- entrada: a pessoa ainda é lápis, a ficha cai no chão e a tinta sobe ---------- */
const entrada = { dur: 1.2, gente: k => k < .9 ? { some: 1, anim: 'parado' } : { anim: 'parado' },
  roteiro(T, { fase, k, x, y, palco }) {
    const a = tre(k, 0, .08) * (1 - tre(k, .9, 1)), W = round(14 * a); if (fase === 'atras') { if (W > 1) T.ret(x - W, y + 1, W * 2, 4, '#cfc4ee').ret(x - W + 3, y + 2, W * 2 - 6, 2, C.roxo); return; }
    const im = palco?.im0, s = suave(tre(k, .36, .86)); if (im?.w && k < .9) { const lp = feito(im, 'lapis', v => rascunha(v)), lin = round(im.h * (1 - s)); cola(T, lp, x, y, (v, i, j) => j < lin ? v : im.p[j * im.w + i] && (s > 0 && s < 1 && j < lin + 2 ? cor('#ffffff') : im.p[j * im.w + i])); }
    if (k < .36) { const v = tre(k, .04, .34), Y = round(y - 176 + v * v * 172); if (Y < y + 3) fichaV(T, x, Y, 8, v * 7); }
  } };

/* ---------- festa: apertou start ---------- */
const botao = (T, x, y, ap) => { const W = 34, H = 12, o = ap ? 6 : 0, base = '#54309a'; T.disco(x, y + 9, W + 5, H + 3, C.fundo).disco(x, y + 8, W + 4, H + 2, '#d6cbf3').disco(x, y + 7, W + 3, H + 1, base); T.disco(x, y + 4, W + 1, H + 1, C.fundo); for (let j = 0; j < 10 - o; j++) T.disco(x, y + 3 - j, W, H, '#c23048'); T.disco(x, y - 6 + o, W, H, ap ? '#ff9a7a' : '#ff5b52').disco(x, y - 7 + o, W - 5, H - 3, ap ? '#ffd0a8' : '#ff7f68'); const s = ['.###.####..##..###..####', '#.....#...#..#.#..#..#.', '.##...#...####.###...#.', '...#..#...#..#.#.#...#.', '###...#...#..#.#..#..#.']; poeMapa(T, x - 12, y - 9 + o, s, ap ? '#a8283a' : '#ffffff'); };
const festa = { dur: 1.8, anim: 'pz-soco', gente: () => ({ anim: 'pz-soco' }),
  roteiro(T, { fase, k, x, y }) { if (fase !== 'atras' || k > .62) return; const e = k < .14 ? salta(k / .14) : 1 - tre(k, .46, .6) ** 2; botao(T, x + 22, max(24, y - 160) - round((1 - e) * 64), k > .22 && k < .4); },
  /* ---------- nível: uma folha nova sobe atrás, com o número no alto ---------- */
  nivel: { dur: 2.1, anim: 'vitoria', gente: k => ({ anim: k < .16 ? 'parado' : 'vitoria' }),
    roteiro(T, { fase, k, x, y, nivel = 1 }) {
      const e = sai(tre(k, .06, .34)) * (1 - suave(tre(k, .9, 1))), h = round(150 * e), w = 92, X = x - w / 2, Y = y + 6 - h; if (h < 6) return;
      if (fase === 'atras') { T.ret(X + 1, Y, w - 2, h, '#c3b4ec').ret(X, Y + 1, w, h - 2, '#c3b4ec').ret(X + 2, Y + 2, w - 4, h - 4, '#fff8ee'); if (h > 14) for (const i of [-22, 0, 22]) T.ret(x + i - 3, Y + 6, 6, 4, '#c3b4ec'); return; }
      if (k < .36 || k > .9) return; const v = salta(tre(k, .36, .46)), S = String(nivel), l = titulo(S).util, r = round(max(15, l / 2 + 8) * v), cx = min(T.w - r - 3, X + w - 4), cy = Y + 8; T.disco(cx, cy, r + 1, r + 1, '#7a3226').disco(cx, cy, r, r, '#ffcf4a').disco(cx, cy, r - 3, r - 3, '#ffe48a'); if (v > .8) poeTitulo(T, S, cx - (l >> 1), cy - 7, '#7a3226', { borda: '#ffe48a' });
    } },
};

/* ---------- molduras: fio lilás com o número carimbado; fio dourado com a ficha ---------- */
const fio = (T, x, y, w, h, r, g, c) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { if (i > r && i < w - r && j > g && j < h - g - 1) { i = w - r - 1; continue; } const a = max(r - i, i - (w - 1 - r), 0), b = max(r - j, j - (h - 1 - r), 0), d = a && b ? r - hypot(a, b) : min(i, j, w - 1 - i, h - 1 - j); if (d > -.5 && d < g - .5) T.px(x + i, y + j, c); } };
const moldura = { borda: 12, pinta(T, x, y, w, h, t = 0, op = {}) { fio(T, x + 4, y + 4, w - 8, h - 8, 8, 2, '#9a82e0'); const X = x + w - 26, Y = y + h - 14; T.ret(X + 1, Y, 21, 13, C.roxo).ret(X, Y + 1, 23, 11, C.roxo).ret(X + 1, Y + 1, 21, 11, '#fff8ee'); poeMapa(T, X + 6, Y + 4, miudo(op.numero), C.roxo); } };
const cartaoM = { borda: 12, pinta(T, x, y, w, h) { fio(T, x + 4, y + 4, w - 8, h - 8, 8, 2, '#f0b429'); fichaV(T, x + w - 13, y + h - 12, 8, 0); } };

export default { 'pz-pose': poseItem, 'pz-aura': aura, 'pz-entrada': entrada, 'pz-festa': festa, 'pz-moldura': moldura, 'pz-cartao': cartaoM };
