// Neon Tokyo: pose, aura, chegada, festa, subida de nível e moldura.
import { junta, QUADROS, P, vivo, chaves, soma, BOLSO } from '../../boneco/poses.js';
import { RITMO } from '../../boneco/index.js';
import { Tela, cor } from '../../mundo/tela.js';
import { campo, acende, letra } from './tubo.js';
const { sin, cos, abs, min, max, floor, round, ceil, PI } = Math, lim = (v, a = 0, b = 1) => max(a, min(b, v));

/* ---------- pose: esperando o sinal abrir ---------- */
const ESPERA = P({ q: [-7.4, -1.6, 0], qr: [0, .16, .27], t: [-.12, -.1, -.4], c: [-.2, .14, .2], mE: [24, -4.4, 3], cE: [1, .1, -.5], mD: [14.6, .6, 5.6], cD: [1, .3, -.6], gD: 'some', gE: 'solta', pD: [3.4, -1, .16], pE: [17.6, 7, 1.02], ex: 'confia' });
const OLHA = { ...ESPERA, c: [-.08, .72, .04], t: [-.08, .1, -.34], olhar: [1, 0], ex: null };
junta({ 'nt-pose': (q, n) => { const p = chaves(q, n, [[0, ESPERA], [26, ESPERA], [29, OLHA], [35, OLHA], [38, ESPERA]]), bate = q < 24 && q % 8 < 3 ? .34 : 0; return vivo(soma(p, { pE: [0, 0, 0, -bate, bate * 3] }), q % 10, 10); } }); QUADROS['nt-pose'] = 40; RITMO['nt-pose'] = 8;

const CIA = '#5ce1e6', ROS = '#ff4fa8', sv = k => k * k * (3 - 2 * k), vai = (k, a, b) => sv(lim((k - a) / (b - a)));
const guarda = new Map(), memo = (k, f) => { if (!guarda.has(k)) { if (guarda.size > 8) guarda.clear(); guarda.set(k, f()); } return guarda.get(k); };

/* ---------- aura: um anel em zigue-zague em volta do corpo. Só a luz anda, uma volta a cada 5 s ---------- */
const anel = (T, x, y, t, frente) => {
  let ax, ay; for (let i = 0; i <= 28; i++) { const a = i / 28 * 2 * PI, R = 33 + (i & 1 ? 3.4 : -1.4), X = x + cos(a) * R, Y = y - 34 + sin(a) * R * .27 + (i & 1 ? -3.4 : 3.4); if (i && (sin(a - .11) > 0) === frente) { const d = ((i / 28 - t / 5) % 1 + 1) % 1, c = d > .86 ? '#ffffff' : d > .7 ? '#e8d4ff' : '#b07cff', n = ceil(max(abs(X - ax), abs(Y - ay))); for (let k = 0; k <= n; k++) { const u = round(ax + (X - ax) * k / n), v = round(ay + (Y - ay) * k / n); for (const g of [-2, -1, 1, 2]) T.vela(u, v + g, '#9b5cff', abs(g) > 1 ? .2 : .45); T.px(u, v, c); } } ax = X; ay = Y; }
};
const aura = { atras(T, x, y, t) { anel(T, x, y, t, false); }, frente(T, x, y, t, b, op) { void b; void op; anel(T, x, y, t, true); } };

/* ---------- entrada: uma linha de luz sobe e a pessoa fica ---------- */
const entrada = { dur: 1.2, gente: k => k < .72 ? { anim: 'heroi', corte: vai(k, .06, .7) } : { anim: 'heroi' },
  roteiro(T, { fase, k, x, y }) { if (fase !== 'frente' || k > .8) return; const Y = y - round(vai(k, .06, .7) * 126), f = k < .7 ? min(1, k * 14) : 1 - (k - .7) * 10; for (let i = -24; i <= 24; i++) { const d = 1 - (i / 25) ** 2; T.vela(x + i, Y, '#ffffff', d * f); T.vela(x + i, Y + 1, CIA, .9 * d * f); T.vela(x + i, Y + 2, CIA, .5 * d * f); T.vela(x + i, Y + 3, CIA, .2 * d * f); } } };

/* ---------- festa: o contorno da pessoa acende como letreiro, dos pés à cabeça, e apaga devagar ---------- */
const contornos = new WeakMap(), contorno = im => { let L = contornos.get(im); if (L) return L; const { w, h, p } = im, cheio = (a, b) => a >= 0 && b >= 0 && a < w && b < h && p[b * w + a]; L = []; for (let b = -4; b < h + 3; b++) for (let a = -4; a < w + 4; a++) { if (cheio(a, b)) continue; let d = 99; for (let j = -4; j <= 4; j++) for (let i = -4; i <= 4; i++) if (cheio(a + i, b + j)) d = min(d, i * i + j * j); if (d <= 16) L.push([a, b, d <= 2 ? 0 : d <= 5 ? 1 : 2]); } contornos.set(im, L); return L; };
const festa = {
  dur: 1.8, anim: 'heroi', gente: () => ({ anim: 'heroi' }),
  roteiro(T, { fase, k, x, y, palco }) { const im = palco?.im0; if (fase !== 'frente' || !im?.w) return; const topo = im.h - vai(k, .04, .5) * (im.h + 8), f = 1 - vai(k, .72, 1); for (const [a, b, d] of contorno(im)) if (b > topo) T.vela(x + im.x + a, y + im.y + b, d ? ROS : '#ffe3f1', f * [1, .6, .2][d]); },
  nivel: { // o número acende em tubo de vidro acima da cabeça, segura e apaga
    dur: 2.2, gente: () => ({ anim: 'heroi' }),
    roteiro(T, { fase, k, x, y, nivel = 1 }) { if (fase !== 'atras') return; const S = String(nivel).slice(0, 3), W = S.length * 32 + 14, H = 60, X = round(x - W / 2), Y = max(2, y - 188), f = vai(k, .02, .3) - vai(k, .86, 1); if (f <= 0) return; const D = memo('n' + S, () => campo(W, H, [...S].flatMap((c, i) => letra(c, 12 + i * 32, 10, 20, 38, 8)))), t = new Tela(W, H); for (let i = 0; i < D.length; i++) if (D[i] < 4.2) t.p[i] = cor('#2a1b66'); acende(t, D, W, 0, 0, 'rosa', 2.7, 1); for (let i = 0; i < t.p.length; i++) if (t.p[i]) T.vela(X + i % W, Y + (i / W | 0), t.p[i], f); },
  },
};

/* ---------- moldura: um tubo liso e a Fita espiando no canto ---------- */
const GATA = ['.KK........KK.', 'KWWK......KYYK', 'KWPWK....KWPYK', 'KWWWWKKKKWWWWK', 'KWWWWWWWWWWWWK', 'KWVVVVVVVVVVWK', 'KWVCVVVVVVCVWK', 'KWVCVVVVVVCVWK', 'KWVVVVVVVVVVWK', 'KWVVVVCCVVVVWK', 'KWVVVVVVVVVVWK', 'KWWWWWWWWWWWWK'];
const moldura = { borda: 5, pinta(T, x, y, w, h) {
  const R = min(9, w >> 2), fio = (i, j) => { const a = min(i, w - 1 - i), b = min(j, h - 1 - j); return a < R && b < R ? R - Math.hypot(R - a - .5, R - b - .5) : min(a, b); };
  if (w > 40) T.mapa(x + w - 25, y + h - 14, GATA, { K: '#2a1b66', W: '#f4eeff', P: ROS, Y: '#ffc93c', V: '#2a1b66', C: CIA });
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { if (i > R && i < w - R - 1 && j > R && j < h - R - 1) { i = w - R - 2; continue; } const d = fio(i, j); if (d >= 0 && d < 2.6) T.px(x + i, y + j, ROS); }
} };

export default { 'nt-pose': { anim: 'nt-pose' }, 'nt-aura': aura, 'nt-entrada': entrada, 'nt-festa': festa, 'nt-moldura': moldura };
