// Extras do Brasil Raiz: a pose na cadeira, a fumacinha, a chegada com refrigerante, o gol, o nível na bola de praia e a moldura com um azulejo.
// Uma coisa se mexe por vez, nada pisca.
import { junta, QUADROS, P, vivo, chaves, AGACHA, SUAVE } from '../../boneco/poses.js';
import { RITMO } from '../../boneco/index.js';
import { OBJ } from '../../boneco/objetos.js';
import { filho, rot, vai, mul } from '../../boneco/motor.js';
import { cena3d } from '../../boneco/pets/_kit.js';
import { Tela, mistura, cor } from '../../mundo/tela.js';
import { cadeiraAberta, copo, bolaRemendada } from './coisas.js';
const { sin, cos, abs, min, max, PI, round, floor, hypot } = Math, lim = (v, a = 0, b = 1) => max(a, min(b, v)), tre = (k, a, b) => lim((k - a) / (b - a)), lerp = (a, b, k) => a + (b - a) * k, sai = k => 1 - (1 - k) ** 3;

// ---------- poses
// recostada, pernas esticadas e cruzadas no tornozelo, copo na barriga, dois dedos de tchau
const LARGADA = { q: [0, -20, -9], qr: [-.3, 0, 0], t: [-.26, 0, .02], c: [.3, -.42, .06], pE: [-9, 35, -.3, -.95, 2], pD: [-8, 38, -.3, -.95, 11], jE: [.1, .7, 1], jD: [.1, .8, 1], mD: [5, -1.6, 14.6], cD: [1, .1, -.5], gD: 'segura', dD: [-.8, 0, .6], vD: [0, 1, .3], gE: 'paz', ex: 'confia', obj: 'br-cadeira', vira: .62 };
const pose = (q, n) => { const w = sin(q / n * 4 * PI); return vivo(P({ ...LARGADA, mE: [25 + w * 1.8, 25, 8], cE: [1, -.9, .1], dE: [.2 + w * .22, 1, .1], vE: [-.6, .2, 1] }), q, n, .7); };
OBJ['br-cadeira'] = (c, b, p) => { cadeiraAberta(c, { z: -7, y: 22, inc: .62, k: p.trava || 0, fundo: 17 }); if (!c.eq?.mao?.pega && !(p.trava > .1)) copo(c, filho(b, [0, 3, 2]), .8); };
OBJ['br-sacola'] = (c, b) => { // sacola branca de mercado e garrafa de dois litros sem nome
  const br = c.mat('#fff8f0'), ri = c.mat('#ff7a5a'), s = sin(c.quadro / 8 * 2 * PI), o = { R: mul(c.raiz.R, rot(0, .3, s * .07)), p: vai(b, [0, -3, 1]) }; for (const x of [-1, 1]) c.tubo(o, [[0, 1, x * 1.4], [x * 3.4, -5, x * 1.6], [x * 5.6, -12, 0]], [[0, 1.3], [1, 1.8]], { mat: br, g: 'alca', lados: 6 });
  c.torno(o, [[-34, .1, .1, 2.6], [-33.6, 7.6, 6.4, 2.6], [-28, 9.6, 7.8, 2.8], [-20, 9, 7.2, 2.6], [-12, 6.8, 5, 2.4], [-10.6, .1, .1, 2]], { mat: br, g: 'sacola', lados: 22, pinta: (u, v) => { const k = (u * 7 + 7) % 1; return v > .3 && v < .62 && k < .5 ? ri : undefined; } });
  const g = filho(o, [2, -13, -1], rot(0, 0, -.3)); c.torno(g, [[0, 4.2, 4.2, 2], [9, 4.4, 4.4, 2], [13, 2, 2, 2], [15, 1.7, 1.7, 2]], { mat: c.mat('#ffa03a', 'vidro'), g: 'garrafa', lados: 14 }); c.torno(g, [[14.4, .1, .1, 2], [14.5, 2.3, 2.3, 2], [17.4, 2.3, 2.3, 2], [17.5, .1, .1, 2]], { mat: c.mat('#ff5b52'), g: 'garrafa', lados: 10 });
};
const chega = (q, n) => { const w = sin(q / n * 2 * PI), s = q / n * 2 * PI, z = f => cos(s + f) * 9, y = f => max(0, -sin(s + f)) * 6; return P({ q: [w * .6, -.6 + abs(w), 0], qr: [.04, -w * .1, 0], t: [.02, w * .18, -.08], c: [-.06, 0, .06], pE: [6, z(0), .15, 0, y(0)], pD: [6, z(PI), .15, 0, y(PI)], mD: [20, -4, 5 + w * 2], gD: 'segura', dD: [0, -.2, 1], vD: [.3, 1, 0], mE: [26, 34, 6], cE: [1, -.8, .1], gE: 'aberta', dE: [.2 + w * .3, 1, .1], ex: 'riso', obj: 'br-sacola' }); };
// gol: 20 quadros a 10 por segundo. Dois toques, chute e de joelhos no chão
const PEFORA = { mE: [24, 12, -2], mD: [24, 12, -2], cE: [1, 0, -.6], cD: [1, 0, -.6], gE: 'aberta', gD: 'aberta', dE: [.8, -.4, .1], dD: [.8, -.4, .1] };
const emb = (d, sobe) => { const p = P({ ...PEFORA, q: [d ? -2.4 : 2.4, -1.6, -1], qr: [-.04, 0, d ? .08 : -.08], t: [.14, 0, d ? -.1 : .1], c: [.24, 0, 0], ex: 'foco', olhar: [0, 1] }); p[d ? 'pD' : 'pE'] = [6.4, 8 + sobe * 6, .1, -.1, 1 + sobe * 12]; p[d ? 'jD' : 'jE'] = [.4, .4, 1]; return p; };
const ARMA = P({ ...PEFORA, q: [3, -3, -2], qr: [0, .5, -.16], t: [-.04, .2, .16], c: [-.2, -.5, 0], pE: [7, 3, .3], pD: [16, -13, .6, .9, 13], jD: [.9, 0, .4], mE: [26, 24, 6], ex: 'foco' }), VOLEIO = P({ ...PEFORA, q: [6, 3, 0], qr: [-.1, -.5, -.42], t: [-.1, .1, -.18], c: [.05, .2, .4], pE: [5, -2, .2, .5, 3], pD: [-8, 26, -.4, .7, 47], jD: [0, .6, 1], mE: [27, 20, -6], mD: [28, 26, -4], ex: 'grito' });
const JOELHO = { q: [0, -26.5, 0], qr: [-.24, 0, 0], t: [-.26, 0, 0], c: [-.2, 0, 0], pE: [10, -22, .1, 1.45, 3], pD: [10, -22, .1, 1.45, 3], jE: [.25, -.4, 1], jD: [.25, -.4, 1], mE: [33, 19, 3], mD: [33, 19, 3], cE: [1, -.6, -.2], cD: [1, -.6, -.2], gE: 'aberta', gD: 'aberta', dE: [1, .3, .1], dD: [1, .3, .1], ex: 'grito' };
const gol = (q, n) => { if (q < 6) return emb(q < 3, [1, .3, .1][q % 3]); return chaves(q, n, [[6, ARMA], [7.4, ARMA], [8.4, VOLEIO, k => k ** 2], [9.6, VOLEIO], [11, P({ ...AGACHA, q: [0, -8, 0], ex: 'grito' })], [12.4, P(JOELHO), k => k * k], [19, P({ ...JOELHO, mE: [34, 23, 3], mD: [34, 23, 3] })]], 0); };
const pegaBola = (q, n) => vivo(P({ q: [0, -1, 0], t: [-.1, 0, 0], c: [-.22, 0, 0], mE: [20, 47, 4], mD: [20, 47, 4], cE: [1, -.4, 0], cD: [1, -.4, 0], gE: 'aberta', gD: 'aberta', dE: [-.2, 1, .2], dD: [-.2, 1, .2], pE: [11, 1, .5], pD: [11, 0, .5], ex: 'riso' }), q, n);
junta({ 'br-pose': pose, 'br-chega': chega, 'br-gol': gol, 'br-bolao': pegaBola }); Object.assign(QUADROS, { 'br-pose': 12, 'br-chega': 8, 'br-gol': 20, 'br-bolao': 4 }); Object.assign(RITMO, { 'br-chega': 10, 'br-gol': 9.5 });

// ---------- ajudas de pintura
const vela = (T, x, y, c, a) => { x = round(x); y = round(y); if (x < 0 || y < 0 || x >= T.w || y >= T.h) return; const i = y * T.w + x; T.p[i] = T.p[i] >>> 24 ? mistura(T.p[i], c, a) : a > .5 ? cor(c) : T.p[i]; };
const ponto = (T, x, y, w, h, c) => { x = round(x); y = round(y); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (x + i >= 0 && y + j >= 0 && x + i < T.w && y + j < T.h) T.p[(y + j) * T.w + x + i] = cor(c); };
const cola = (T, g, x, y) => { x = round(x) + (g.x || 0); y = round(y) + (g.y || 0); for (let j = max(0, -y); j < min(g.h, T.h - y); j++) for (let i = max(0, -x); i < min(g.w, T.w - x); i++) { const v = g.p[j * g.w + i]; if (v) T.p[(j + y) * T.w + i + x] = v; } };
const guarda = new WeakMap(), SEM = {}, feito = (luz, k, f) => { const o = guarda.get(luz || SEM) || {}; guarda.set(luz || SEM, o); return o[k] ||= f(); };
const bola3 = (luz, q, r = 8) => feito(luz, 'b' + (q & 7) + r, () => cena3d(c => bolaRemendada(c, { R: rot((q & 7) * PI / 4, .5, .3), p: [0, r, 0] }, r), luz));
// bola de praia com o número do nível pintado na cor de quem ganhou
const DIG = ['####.##.##.####', '.#.##..#..#.###', '###..#####..###', '###..####..####', '#.##.####..#..#', '####..###..####', '####..####.####', '###..#.#..#..#.', '####.#####.####', '####.####..####'];
const praia = (luz, n, esc) => feito(luz, 'p' + n + '|' + esc, () => { const s = String(n ?? 2), r = 20 * esc, g = cena3d(c => { const C = ['#ff5b52', '#fff3d2', '#3f8fd8', '#fff3d2', '#ffcb2e', '#fff3d2'].map(x => c.mat(x)); c.bola({ R: rot(1.25, 0, .3), p: [0, r, 0] }, [0, 0, 0], [r, r, r], { mat: C[0], g: 'praia', pinta: (u, v) => v > .94 ? C[1] : C[floor(((u + 2) % 1) * 6)] }); }, luz), t = new Tela(g.w, g.h); t.p.set(g.p); const k = esc < .8 ? 1 : s.length > 2 ? 2 : 3, w = s.length * 4 * k - k, X = round((g.w - w) / 2), Y = round((g.h - 5 * k) / 2); const pinta = (dx, dy, c) => [...s].forEach((d, j) => [...DIG[+d]].forEach((v, i) => { if (v === '#') t.ret(X + j * 4 * k + i % 3 * k + dx, Y + (i / 3 | 0) * k + dy, k, k, c); })); for (const [a, b] of [[-1, 0], [1, 0], [0, 1], [0, -1], [1, 1]]) pinta(a, b, '#3c1b4e'); pinta(0, 0, '#ff5b52'); return Object.assign(t, { x: g.x, y: g.y }); });

// ---------- fumacinha: um fio que sobe devagar por trás e vira coração
const CORACAO = a => [sin(a) ** 3 * 13, -(13 * cos(a) - 5 * cos(2 * a) - 2 * cos(3 * a) - cos(4 * a)) * .76];
const fuma = (T, x, y, r, a, c = '#ffe6c4') => { const R = Math.ceil(r); for (let j = -R; j <= R; j++) for (let i = -R; i <= R; i++) { const d = (i * i + j * j) / (r * r || 1); if (d < 1) vela(T, x + i, y + j, j > r * .25 ? mistura(c, '#b0609a', .5) : c, a * (d < .6 ? 1 : .6)); } };
const aura = {
  atras(T, x, y, t = 0, b, op = {}) {
    const n = op.eco ? 34 : 52, c = (t % 9 + 9) % 9, forma = SUAVE(tre(c, .2, 2.4)), some = SUAVE(tre(c, 7, 8.8)), cx = x + 42, cy = y - 106;
    for (let i = 0; i < n; i++) { const v = i / n, a = v * 5.4 - t * .7; fuma(T, x + 31 + sin(a) * (3 + v * 7) + v * 9, y - 6 - v * 80, 1.3 + v * 1.5, .3 + .5 * sin(v * PI)); }
    const N = op.eco ? 18 : 26, G = []; for (let i = 0; i < N; i++) { const [a, d] = CORACAO(i / N * 2 * PI), e = lerp(.15, 1, forma); G.push([cx + a * e, cy + d * e + (1 - forma) * 16 - some * 12, lerp(2, 2.7, forma) * (1 - some * .7), .95 * (1 - some)]); }
    for (const q of G) fuma(T, q[0], q[1] + 1, q[2] + 1, q[3] * .5, '#d6a48c'); for (const q of G) fuma(T, ...q, '#ffd9b4');
  }, frente() {},
};

// ---------- chegou com refrigerante: entra andando, acena, sacola na mão
const entrada = { dur: 1.2, anim: 'br-chega', gente: k => ({ anim: 'br-chega', dx: round(-84 * (1 - sai(tre(k, 0, .72)))), giro: .5 * (1 - tre(k, .55, .8)) }), roteiro() {} };

// ---------- gol: só a bola voa. Dois toques, chute para o alto, ela volta e para do lado
const arco = (a, b, k, h) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k) - sin(k * PI) * h], TOQ = .315, CHUTE = .86;
const festa = { dur: 2, anim: 'br-gol', gente: k => ({ anim: 'br-gol', dx: round(10 * SUAVE(tre(k, .52, .64))) }),
  roteiro(T, { fase, t, x, y, luz }) {
    if (fase !== 'frente') return; const pe = s => [x + s * 11, y - 21]; let b;
    if (t < TOQ * 2) { const i = floor(t / TOQ); b = arco(pe(i ? 1 : -1), i ? [x + 12, y - 46] : pe(1), (t - i * TOQ) / TOQ, i ? 20 : 26); }
    else if (t < CHUTE) b = arco([x + 12, y - 46], [x - 8, y - 56], tre(t, TOQ * 2, CHUTE), 10);
    else { const v = tre(t, CHUTE, 1.55), w = tre(t, 1.55, 1.8), f = [x + 52, y - 7]; b = v < 1 ? arco([x - 8, y - 56], f, v, 150) : [f[0] + w * 4, f[1] - sin(w * PI) * 9]; }
    cola(T, bola3(luz, floor(min(t, 1.8) * 9)), b[0], b[1] + 8);
  } };

// ---------- nível: a bola de praia desce com o número e a pessoa segura
const nivel = { dur: 2.1, anim: 'br-bolao', gente: k => ({ anim: k < .16 ? 'parado' : 'br-bolao' }),
  roteiro(T, { fase, k, x, y, luz, nivel: n = 2 }) { if (fase !== 'frente' || k < .1) return; const q = tre(k, .1, .4), p = tre(k, .4, .52), s = tre(k, .9, 1), Y = q < 1 ? lerp(-34, y - 112, q * q) : y - 112 - sin(p * PI) * 4 - s * s * (y - 60); cola(T, praia(luz, n, 1), x, Y + 2); } };

// ---------- moldura: fio azul e um azulejo pintado à mão no canto
const AZ = '#3f8fd8', COR = { a: '#2c5fa8', A: AZ, y: '#ffb52e' }, FLOR = ['A...aa...A', '...aAAa...', '...aAAa...', '.aa.aa.aa.', 'aAAayyaAAa', 'aAAayyaAAa', '.aa.aa.aa.', '...aAAa...', '...aAAa...', 'A...aa...A'];
const fio = (T, x, y, w, h, r, g, c) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { if (i > r && i < w - r && j > g && j < h - g - 1) { i = w - r - 1; continue; } const a = max(r - i, i - (w - 1 - r), 0), b = max(r - j, j - (h - 1 - r), 0), d = a && b ? r - hypot(a, b) : min(i, j, w - 1 - i, h - 1 - j); if (d > -.5 && d < g - .5) ponto(T, x + i, y + j, 1, 1, c); } };
const moldura = { borda: 12, pinta(T, x, y, w, h) { fio(T, x + 4, y + 4, w - 8, h - 8, 8, 2, AZ); const X = x + w - 19, Y = y + h - 19; ponto(T, X, Y, 16, 16, '#2c5fa8'); ponto(T, X + 1, Y + 1, 14, 14, '#fffaf0'); ponto(T, X + 1, Y + 14, 14, 1, '#e4d3c0'); FLOR.forEach((l, j) => [...l].forEach((c, i) => COR[c] && ponto(T, X + 3 + i, Y + 3 + j, 1, 1, COR[c]))); } };

export default { 'br-pose': { anim: 'br-pose' }, 'br-aura': aura, 'br-entrada': entrada, 'br-festa': { ...festa, nivel }, 'br-moldura': moldura };
