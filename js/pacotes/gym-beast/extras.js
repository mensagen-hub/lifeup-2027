// Extras do Gym Beast: pose de vitória, calor de treino, barra levantada uma vez e nível. Sem número de peso: a barra só mostra o nível.
import { RITMO, pose } from '../../boneco/index.js';
import { junta, QUADROS, P, vivo, chaves, SUAVE } from '../../boneco/poses.js';
import { OBJ } from '../../boneco/objetos.js';
import { filho, meio } from '../../boneco/motor.js';
import { C } from './roupas.js';
const { sin, max, min, PI, round, floor } = Math, lim = (v, a = 0, b = 1) => max(a, min(b, v)), tre = (k, a, b) => lim((k - a) / (b - a));

// braço dobrado, outro na cintura. Segura, e aí espia de um olho se alguém viu
const FORCA = { q: [1, 0, 0], qr: [0, -.05, .05], t: [-.05, -.12, -.06], c: [-.04, .1, .08], mE: [16, 1, 3], cE: [1, 0, -.35], gE: 'punho', dE: [1, -.3, .2], mD: [27, 31, 3], cD: [1, -.9, 0], gD: 'punho', dD: [-.3, 1, .1], pE: [8.4, 0, 1], pD: [9.6, 0, .6] };
const A = P({ ...FORCA, ex: 'dorme' }), B = P({ ...FORCA, ex: 'piscadela', olhar: [1, 0], c: [-.04, .3, .02] }), F = P({ ...FORCA, ex: 'forca', mD: [26, 32.4, 3], q: [1, -.4, 0] });
// barra: agacha, puxa, treme três quadros, trava
const BX = { mE: [15, 3, 13], mD: [15, 3, 13], cE: [1, 0, -.3], cD: [1, 0, -.3], gE: 'punho', gD: 'punho', pE: [10, 0, 0], pD: [10, 0, 0], obj: 'gb-barra' };
const BAIXO = P({ ...BX, q: [0, -10, -3], t: [.34, 0, 0], c: [.1, 0, 0], ex: 'foco' }), MEIO = P({ ...BX, q: [0, -5, -1], t: [.04, 0, 0], mE: [16, 21, 12], mD: [16, 21, 12], cE: [.7, -1, .3], cD: [.7, -1, .3], ex: 'forca' }), ALTO = P({ ...BX, q: [0, 0, 0], t: [-.05, 0, 0], c: [-.08, 0, 0], mE: [23.5, 47, 1], mD: [23.5, 47, 1], cE: [1, 0, 0], cD: [1, 0, 0], ex: 'riso' });
const treme = (p, d) => ({ ...p, q: [p.q[0] + d, p.q[1] - .6, p.q[2]], ex: 'forca' });
junta({
  'gb-pose': (q, n) => vivo(chaves(q, n, [[0, A], [14, A], [15, B], [20, B], [21, F, SUAVE], [23, F]]), q % 8, 8),
  'gb-levanta': (q, n) => q > 9 && q < 13 ? treme(ALTO, q % 2 ? 1 : -1) : chaves(q, n, [[0, BAIXO], [3, BAIXO], [5, MEIO, SUAVE], [7, MEIO], [10, ALTO, SUAVE], [n - 1, ALTO]]),
});
junta({ 'gb-corre': (q, n) => ({ ...pose('esteira', q), obj: null }) }); QUADROS['gb-corre'] = QUADROS.esteira; RITMO['gb-corre'] = 14; // corrida da esteira, sem a esteira
QUADROS['gb-pose'] = 24; RITMO['gb-pose'] = 7; QUADROS['gb-levanta'] = 24; RITMO['gb-levanta'] = 10;
OBJ['gb-barra'] = c => {
  const b = { R: c.raiz.R, p: meio(c.pega('E').p, c.pega('D').p, .5) }, L = 37, T = c.mat(C.tijolo), H = c.mat('#ff9a80', 'normal', { teto: 4 }), I = c.mat('#c4bedc', 'metal'), S = c.mat(C.sol); c.tubo(b, [[-L - 4, 0, 0], [0, -.4, 0], [L + 4, 0, 0]], [[0, 1.2], [1, 1.2]], { mat: I, g: 'barra', lados: 8 });
  for (const s of [-1, 1]) { const q = filho(b, [s * L, 0, 0]), g = { giro: [0, 0, PI / 2], lados: 22 }; c.torno(q, [[-2.4, .1, .1], [-2.3, 9.6, 9.6], [-1.4, 11, 11], [1.4, 11, 11], [2.3, 9.6, 9.6], [2.4, .1, .1]], { ...g, mat: T, g: 'anilha' + s, pinta: (u, v) => v > .47 && v < .53 ? H : undefined }); c.torno(filho(q, [-s * 4, 0, 0]), [[-1.4, .1, .1], [-1.3, 7, 7], [1.3, 7, 7], [1.4, .1, .1]], { ...g, mat: S, g: 'anilha2' + s }); }
};

const memo = {}, num = c => memo[c] ??= (() => { const n = parseInt(c.slice(1), 16); return (0xff000000 | (n & 255) << 16 | n & 0xff00 | n >> 16) >>> 0; })();
const ponto = (T, x, y, c) => { x = round(x); y = round(y); if (x >= 0 && y >= 0 && x < T.w && y < T.h) T.p[y * T.w + x] = num(c); };
// calor: uma ondinha por vez, ora de um lado, ora do outro, subindo devagar
const calor = (T, x, y, t) => { const c = t / 2.6, k = c % 1, X = floor(c) % 2 ? 31 : -32, n = 19, base = y - 56 - k * 26, ate = min(n, sin(k * PI) * n * 1.25); for (let j = 0; j < ate; j++) { const dx = sin(j * .55 + t * 1.2) * 2.4, a = j < 3 || j > n - 4; ponto(T, x + X + dx, base - j, a ? '#ffd9b0' : C.tijolo); ponto(T, x + X + dx + 1, base - j, a ? '#ffd9b0' : '#ff9a70'); if (!a) ponto(T, x + X + dx + 2, base - j, '#ffd9b0'); } };
// giz: um sopro só, rente ao chão
const giz = (T, x, y, k) => { if (k <= 0 || k >= 1) return; for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const X = x + s * (20 + i * 5 + k * 12), r = (3.6 - i * .5) * sin(min(1, k * 1.2 + .15) * PI) + .4, Y = y - 1 - (i % 2) * 2 - k * 2; for (let b = -4; b <= 4; b++) for (let a = -4; a <= 4; a++) if (a * a + b * b < r * r) ponto(T, X + a, Y + b, b > 0 ? '#e6d2dc' : '#fff6ee'); } };
const DIG = { 0: '757557', 1: '262227', 2: '717477', 3: '717117', 4: '557111', 5: '747117', 6: '747577', 7: '711222', 8: '757577', 9: '757117' };
const numero = (T, n, x, y, e, c) => { const s = String(n), w = (s.length * 4 - 1) * e; [...s].forEach((d, q) => [...DIG[d]].forEach((l, j) => { for (let i = 0; i < 3; i++) if (+l >> (2 - i) & 1) for (let a = 0; a < e; a++) for (let b = 0; b < e; b++) ponto(T, x - floor(w / 2) + (q * 4 + i) * e + a, y + j * e + b, c); })); };
// placa pendurada na barra com o nível
const placa = (T, x, y, n, k) => { const w = String(n).length * 8 + 9, X = x - (w >> 1), a = round(20 * k); if (a < 3) return; for (let j = 0; j < a; j++) for (let i = 0; i < w; i++) { const b = i === 0 || i === w - 1 || j === 0 || j === a - 1; ponto(T, X + i, y + j, b ? C.tinta : j === 1 ? '#ffe9a0' : C.sol); } if (k === 1) numero(T, n, x + 1, y + 4, 2, C.tinta); };
// risco fino de canto redondo em volta; o miolo fica livre
const fio = (T, x, y, w, h, r, g, c) => { const D = (i, j) => { const a = max(r - i, i - (w - 1 - r), 0), b = max(r - j, j - (h - 1 - r), 0); return a && b ? r - Math.hypot(a, b) : min(i, j, w - 1 - i, h - 1 - j); }; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { if (i > r && i < w - r && j > g && j < h - g - 1) { i = w - r - 1; continue; } const d = D(i, j); if (d > -.5 && d < g - .5) ponto(T, x + i, y + j, c); } };
const roda = (T, x, y) => { for (let j = -9; j <= 9; j++) for (let i = -9; i <= 9; i++) { const d = Math.hypot(i, j); if (d < 9.3) ponto(T, x + i, y + j, d > 8.2 ? C.tinta : d > 6.8 ? '#ff8f78' : d > 3.6 ? C.tijolo : d > 2.6 ? C.tinta : d > 1.2 ? '#c4bedc' : C.tinta); } };
export default {
  // vem correndo, freia com o corpo para trás e o giz levanta
  'gb-entrada': { dur: 1.2, gente(k) { const a = tre(k, 0, .6); return k < .6 ? { dx: round(-72 * (1 - a) ** 1.5), anim: 'gb-corre', giro: 1 } : { anim: k < .95 ? 'heroi' : 'parado', giro: .2 * (1 - tre(k, .6, .9)) }; }, roteiro(T, { fase, k, x, y }) { if (fase === 'frente') giz(T, x + 3, y, tre(k, .5, .95)); } },
  // fio de ferro e uma anilha no canto
  'gb-moldura': { borda: 12, pinta(T, x, y, w, h) { fio(T, x + 4, y + 4, w - 8, h - 8, 8, 2, C.tijolo); roda(T, x + w - 12, y + h - 12); } },
  'gb-pose': { anim: 'gb-pose' },
  'gb-aura': { atras: calor },
  'gb-festa': { dur: 2, anim: 'gb-levanta', roteiro(T, { fase, k, x, y }) { if (fase === 'frente') giz(T, x, y, tre(k, .66, .98)); }, gente: () => ({}),
    nivel: { dur: 2.2, roteiro(T, { fase, k, x, y, nivel }) { if (fase === 'atras') placa(T, x, y - 139, nivel ?? 1, tre(k, .62, .74)); }, gente: () => ({ anim: 'gb-levanta' }) } },
};
