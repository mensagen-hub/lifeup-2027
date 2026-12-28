// Extras do Clube 1UP: escolher filme, tira de filme atrás, comemoração curta e nível. Uma coisa se mexe por vez, nada pisca.
import { RITMO, pose } from '../../boneco/index.js';
import { junta, QUADROS, P, vivo, chaves, SUAVE } from '../../boneco/poses.js';
import { OBJ } from '../../boneco/objetos.js';
import { filho, rot } from '../../boneco/motor.js';
import { C, fita } from './fita.js';
const { sin, cos, max, min, PI, round, floor } = Math, lim = (v, a = 0, b = 1) => max(a, min(b, v)), tre = (k, a, b) => lim((k - a) / (b - a)), sai = k => 1 - (1 - k) ** 3;

// ---------- pose: uma fita em cada mão, olha para uma, olha para a outra, nunca decide
const ESC = { q: [0, -.4, 0], mE: [21, 15, 13], mD: [21, 15, 13], cE: [1, -.6, -.3], cD: [1, -.6, -.3], gE: 'segura', gD: 'segura', dE: [-.2, 0, 1], dD: [-.2, 0, 1], vE: [0, 1, 0], vD: [0, 1, 0], obj: 'cl-fitas' };
const lado = s => P({ ...ESC, q: [s * 2.4, -.4, 0], qr: [0, s * .06, -s * .05], t: [.02, s * .1, s * .07], c: [.12, s * .42, s * .1], olhar: [s, 0], [s < 0 ? 'mE' : 'mD']: [22, 22, 14], [s < 0 ? 'mD' : 'mE']: [21, 11, 12], ex: s < 0 ? 'sorri' : 'foco' });
junta({
  'cl-pose': (q, n) => vivo(chaves(q, n, [[0, lado(-1)], [10, lado(-1)], [12, lado(1), SUAVE], [22, lado(1)], [24, lado(-1), SUAVE]]), q % 8, 8),
  // agradece, guarda e acena
  'cl-tchau': (q, n) => chaves(q, n, [[0, P({ ex: 'sorri' })], [3, P({ q: [0, -1.6, -3], t: [.5, 0, 0], c: [.34, 0, 0], mE: [16, 2, -9], mD: [6, 9, 13], cE: [1, 0, -.8], cD: [1, -.4, 0], gD: 'plano', dD: [-.9, .2, .2], ex: 'dorme' }), SUAVE], [6, P({ q: [0, -1.6, -3], t: [.52, 0, 0], c: [.36, 0, 0], mE: [16, 2, -9], mD: [6, 9, 13], cE: [1, 0, -.8], cD: [1, -.4, 0], gD: 'plano', dD: [-.9, .2, .2], ex: 'dorme' })], [9, P({ q: [-1.4, 0, 0], t: [0, 0, -.1], c: [0, 0, .1], mD: [26, 34, 6], cD: [1, -.8, .1], gD: 'aberta', dD: [0, 1, .1], ex: 'riso' }), SUAVE], [11, P({ q: [-1.4, 0, 0], t: [0, 0, -.1], c: [0, 0, .12], mD: [29, 33, 6], cD: [1, -.8, .1], gD: 'aberta', dD: [.4, 1, .1], ex: 'riso' }), SUAVE], [13, P({ q: [-1.4, 0, 0], t: [0, 0, -.1], c: [0, 0, .1], mD: [26, 34, 6], cD: [1, -.8, .1], gD: 'aberta', dD: [0, 1, .1], ex: 'riso' }), SUAVE], [15, P({ q: [-1.4, 0, 0], t: [0, 0, -.1], c: [0, 0, .12], mD: [28, 33.6, 6], cD: [1, -.8, .1], gD: 'aberta', dD: [.3, 1, .1], ex: 'riso' }), SUAVE]]),
});
junta({ 'cl-corre': (q, n) => ({ ...pose('esteira', q), obj: null }) }); QUADROS['cl-corre'] = QUADROS.esteira; RITMO['cl-corre'] = 14; // corrida da esteira, sem a esteira
QUADROS['cl-pose'] = 24; RITMO['cl-pose'] = 4; QUADROS['cl-tchau'] = 18; RITMO['cl-tchau'] = 9;
OBJ['cl-fitas'] = c => { for (const [k, s, o] of [['E', -1, { cor: C.fita, risca: C.coral, txt: 'BOM', some: 12, g: 'fitaE' }], ['D', 1, { cor: '#1b7f88', risca: C.sol, txt: 'RUIM', g: 'fitaD' }]]) fita(c, filho({ R: c.raiz.R, p: c.pega(k).p }, [s * 3, 6, 3.6], rot(-.1, s * -.06, s * -.08)), { ...o, reto: 1 }); };

// ---------- tira de filme que dá uma volta larga e corre bem devagar
const QC = ['#ff9a92', '#ffcf4a', '#5fc8c4', '#b48ad8'], VOLTA = 170;
const tira = (T, x, y, t, frente) => {
  for (let i = 0; i < VOLTA; i++) {
    const u = i / VOLTA, a = (u - .2) * PI * 1.9, z = cos(a), X = x + sin(a) * 43, Y = y - 12 - u * 92; if (frente !== (z > .12)) continue;
    const s = u * 170 - t * 4, k = ((s % 14) + 14) % 14, q = ((floor(s / 14) % 4) + 4) % 4, w = Math.abs(cos(a)) * 1.6 + 1, B = z < 0 ? '#3b3466' : '#4a4270', M = 1 - Math.max(0, .08 - Math.min(u, 1 - u)) / .08, h = round(6 * M);
    for (let j = -h; j <= h; j++) { const c = Math.abs(j) === h ? '#2a1a4c' : Math.abs(j) > 3 ? (k % 3.5 < 1.7 && Math.abs(j) === 4 ? '#f4ecff' : B) : k < 1.6 ? B : QC[q]; for (let e = 0; e < w; e++) ponto(T, X + e, Y + j, c); }
  }
};
const memo = {}, num = c => memo[c] ??= (() => { const n = parseInt(c.slice(1), 16); return (0xff000000 | (n & 255) << 16 | n & 0xff00 | n >> 16) >>> 0; })();
export const ponto = (T, x, y, c) => { x = round(x); y = round(y); if (x >= 0 && y >= 0 && x < T.w && y < T.h) T.p[y * T.w + x] = num(c); };
const ret = (T, x, y, w, h, c) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) ponto(T, x + i, y + j, c); };
export const DIG = { 0: ['###', '#.#', '#.#', '#.#', '###'], 1: ['.#.', '##.', '.#.', '.#.', '###'], 2: ['##.', '..#', '.#.', '#..', '###'], 3: ['##.', '..#', '.#.', '..#', '##.'], 4: ['#.#', '#.#', '###', '..#', '..#'], 5: ['###', '#..', '##.', '..#', '##.'], 6: ['.##', '#..', '###', '#.#', '###'], 7: ['###', '..#', '.#.', '.#.', '.#.'], 8: ['###', '#.#', '###', '#.#', '###'], 9: ['###', '#.#', '###', '..#', '##.'] };
const numero = (T, n, x, y, c, e) => { const s = String(n), w = (s.length * 4 - 1) * e; [...s].forEach((d, q) => DIG[d].forEach((l, j) => [...l].forEach((p, i) => p === '#' && ret(T, round(x - w / 2) + (q * 4 + i) * e, y + j * e, e, e, c)))); };

// capa de filme em volta da pessoa: só a moldura, o título é o nível
const capa = (T, x, y, a, n) => { const w = 72, h = round(132 * a), X = round(x - w / 2), Y = y + 6 - h; if (h < 8) return; for (const [i, c] of [[0, '#3a1a5c'], [1, '#1b8f96'], [2, '#1b8f96'], [3, '#5fd0c8']]) { ret(T, X + i, Y + i, w - i * 2, 1, c); ret(T, X + i, Y + h - 1 - i, w - i * 2, 1, c); ret(T, X + i, Y + i, 1, h - i * 2, c); ret(T, X + w - 1 - i, Y + i, 1, h - i * 2, c); } ret(T, X + 3, Y + 3, 7, h - 6, '#1b8f96'); ret(T, X + 9, Y + 3, 1, h - 6, '#0f5c66'); if (h > 60) { ret(T, X + 4, Y + 16, 4, 22, C.sol); ret(T, X + 4, Y + 42, 4, 3, C.coral); } if (a > .98) { ret(T, X + 4, Y - 20, w - 8, 22, '#3a1a5c'); ret(T, X + 5, Y - 19, w - 10, 20, C.sol); ret(T, X + 5, Y - 19, w - 10, 1, '#fff0a8'); numero(T, n, x, Y - 16, '#3a1a5c', 3); } };
// pastilha lisa de canto redondo
const pastilha = (T, x, y, w, h, c) => { ret(T, x + 1, y, w - 2, h, c); ret(T, x, y + 1, w, h - 2, c); };
// risco fino de canto redondo em volta; o miolo fica livre
const fio = (T, x, y, w, h, r, g, c) => { const D = (i, j) => { const a = max(r - i, i - (w - 1 - r), 0), b = max(r - j, j - (h - 1 - r), 0); return a && b ? r - Math.hypot(a, b) : min(i, j, w - 1 - i, h - 1 - j); }; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { if (i > r && i < w - r && j > g && j < h - g - 1) { i = w - r - 1; continue; } const d = D(i, j); if (d > -.5 && d < g - .5) ponto(T, x + i, y + j, c); } };
export default {
  // passa do ponto em avanço rápido, rebobina dois passos e para no lugar
  'cl-entrada': { dur: 1.2, gente(k) { const a = tre(k, 0, .56), b = tre(k, .64, .9); return k < .56 ? { dx: round(-70 + 86 * sai(a)), anim: 'cl-corre', giro: 1 } : k < .9 ? { dx: round(16 * (1 - b * b * (3 - 2 * b))), anim: 'anda', giro: .7 } : { anim: 'parado' }; },
    roteiro(T, { fase, k, x, y }) { if (fase !== 'frente' || k < .62 || k > .92) return; const X = x + 2, Y = y - 142; pastilha(T, X - 13, Y, 26, 15, C.mar); for (const d of [0, 8]) for (let i = 0; i < 6; i++) ret(T, X - 7 + d + i, Y + 7 - i, 1, 1 + i * 2, '#fff3e2'); } },
  // fio turquesa e uma fitinha no canto
  'cl-moldura': { borda: 12, pinta(T, x, y, w, h) { fio(T, x + 4, y + 4, w - 8, h - 8, 8, 2, C.mar); const X = x + w - 24, Y = y + h - 15; pastilha(T, X - 2, Y - 1, 23, 15, C.tinta); ret(T, X - 1, Y, 21, 13, C.fita); ret(T, X + 2, Y + 1, 15, 5, C.creme); ret(T, X + 2, Y + 5, 15, 1, C.sol); ret(T, X + 4, Y + 3, 9, 1, C.tinta); ret(T, X + 3, Y + 8, 4, 4, C.tinta); ret(T, X + 12, Y + 8, 4, 4, C.tinta); ret(T, X + 4, Y + 9, 2, 2, C.creme); ret(T, X + 13, Y + 9, 2, 2, C.creme); } },
  'cl-pose': { anim: 'cl-pose' },
  'cl-aura': { atras: (T, x, y, t) => tira(T, x, y, t, false), frente: (T, x, y, t) => tira(T, x, y, t, true) },
  'cl-festa': { dur: 1.8, anim: 'cl-tchau',
    roteiro(T, { fase, k, x, y }) { // um traço de luz de projetor abre no chão e fecha
      if (fase !== 'atras') return; const a = sai(tre(k, 0, .2)) * (1 - tre(k, .86, 1)), r = round(40 * a); for (let j = -5; j <= 5; j++) { const w = round(r * Math.sqrt(1 - (j / 5.5) ** 2)); for (let i = -w; i <= w; i++) if ((i + j & 1) || Math.abs(j) < 3) ponto(T, x + i, y + j, Math.abs(j) < 3 ? '#ffe9a8' : '#ffd670'); }
    }, gente: () => ({}),
    nivel: { dur: 2, roteiro(T, { fase, k, x, y, nivel }) { if (fase === 'atras') capa(T, x, y, sai(tre(k, .1, .45)) * (1 - tre(k, .92, 1)), nivel ?? 1); }, gente: k => ({ anim: k < .2 ? 'parado' : 'vitoria' }) } },
};
