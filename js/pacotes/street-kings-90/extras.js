// Pose, efeito, entrada, comemoração, nível e moldura do Street Kings 90. Regra: uma coisa se move por vez e nada pisca.
import { junta, QUADROS, P, vivo, chaves, pose } from '../../boneco/poses.js';
import { RITMO, UMA, boneco, PADRAO } from '../../boneco/index.js';
import { lim } from '../../mundo/tela.js';
import { TINTA, CREME, SOL, CORAL, PAPELAO, SPRAY, assa, poe, ossos, rot, grafite, bayer } from './rua.js';
import { filho } from '../../boneco/motor.js';
import pecas, { prancha } from './roupas.js';
const { sin, cos, abs, min, max, floor, round, PI, sqrt } = Math, TAU = PI * 2, S = (q, n) => sin(q / n * TAU), sv = k => { k = lim(k, 0, 1); return k * k * (3 - 2 * k); };

// ---------- poses
const COCORA = { q: [0, -27, -7], qr: [.16, 0, 0], t: [.34, 0, 0], c: [-.42, 0, 0], pE: [13, 5, .62], pD: [13, 4, .62], jE: [.95, .5, 1], jD: [.95, .5, 1], mE: [5, 17, 25, 'm'], mD: [5, 15.4, 24, 'm'], cE: [1, -.1, 0], cD: [1, -.1, 0], gE: 'solta', gD: 'solta', dE: [-.4, -1, .3], dD: [-.4, -1, .3], ex: 'confia' };
const NOSKATE = P({ q: [0, -13, -2], qr: [.1, .75, 0], t: [.26, .1, 0], c: [-.2, -.6, 0], mE: [23, 11, 9], mD: [21, 7, -9], cE: [1, -.1, 0], cD: [1, -.1, -.4], gE: 'aberta', gD: 'solta', pD: [2, -9, .5, 0, 9], pE: [-2, 9, -.4, 0, 9], jE: [.6, .2, 1], jD: [.6, .2, 1], ex: 'foco' });
const DEPE = P({ q: [0, 0, 0], qr: [0, 0, 0], t: [-.05, 0, 0], c: [-.05, 0, .04], pE: [10, 2, .5], pD: [9, -1, .3], ex: 'confia' }), PEGA = P({ ...DEPE, mD: [23, 9, 5], cD: [1, -.3, -.4], gD: 'segura', dD: [.2, .4, 1], c: [-.06, -.4, .06] });
const spr = (mD, t, c, k = 0) => P({ q: [k * 2, -1 + abs(k), 0], qr: [0, k * .1, 0], t: [-.04, t, k * .06], c: [-.12, c, 0], mD, cD: [1, -.3, -.2], gD: 'segura', dD: [.1, 1, .3], mE: [14.4, 5.4, 3], cE: [1, .1, -.5], gE: 'punho', dE: [-.8, -.35, .5], vE: [0, -.3, -1], pE: [11, 1, .5], pD: [10, 0, .4], ex: 'foco' });
junta({
  'sk-pose': (q, n) => { const w = S(q, n), bate = q % 8 < 2 ? 1 : 0; return vivo(P({ ...COCORA, pD: [13, 4, .62, bate * -.32], c: [-.42 + bate * .05, 0, w * .03], mD: [5, 15.4 - bate * .6, 24, 'm'] }), q, n); },
  'sk-capa': () => P({ ...COCORA, q: [0, -26, -7], c: [-.4, .12, .06], pE: [12, 9, .5, 0, 9.4], pD: [12, 1, .7, 0, 9.4], q: [0, -18, -7], mE: [5, 26, 24, 'm'], mD: [15, 38, 13, 'm'], gE: 'aponta', dE: [-.2, -.2, 1], gD: 'punho', dD: [0, 1, .2], ex: 'riso' }),
  'sk-rema': (q, n) => ({ ...NOSKATE, q: [0, -13 + S(q, n) * .5, -2] }),
  'sk-entra': (q, n) => chaves(q, n, [[0, NOSKATE], [2, P({ ...NOSKATE, q: [0, -6, 0], t: [.1, .1, 0], pE: [8, -6, .4], pD: [9, 7, .3, -.5, 6], mE: [25, 15, 4] })], [4, P({ ...DEPE, pD: [10, 5, .3, .2, 0], mE: [20, 6, 4], ex: 'confia' })], [6, PEGA], [11, PEGA]], 0),
  // passo de lado, desce, para de ponta-cabeça e volta
  'sk-festa': (q, n) => { const L = P({ q: [-5, -4, 0], qr: [0, .2, .06], t: [.1, .2, -.1], c: [0, -.2, .1], mE: [22, 14, 8], mD: [16, 8, 12], cE: [1, -.3, 0], cD: [1, -.3, 0], gE: 'aberta', gD: 'punho', pE: [15, 2, .5], pD: [6, 6, .1, .4, 4], ex: 'riso' }), R2 = { ...L, q: [5, -4, 0], qr: [0, -.2, -.06], t: [.1, -.2, .1], c: [0, .2, -.1], mD: [22, 14, 8], mE: [16, 8, 12], pD: [15, 2, .5], pE: [6, 6, .1, .4, 4] };
    const G = P({ q: [0, 14, -2], qr: [0, .15, 3], t: [0, 0, .1], c: [0, 0, 2.9], mD: [-17, 1.4, 10, 'm'], mE: [-17, 1.4, 6, 'm'], cD: [1, 0, .2], cE: [1, 0, .2], gD: 'plano', gE: 'plano', dD: [0, .1, 1], dE: [0, .1, 1], pE: [-26, 2, .2, .3, 99], pD: [-8, 8, .2, .3, 84], jE: [-1, .6, .4], jD: [-.2, .2, 1], ex: 'confia', resp: 0 }), D = P({ ...COCORA, mD: [12, 2, 16, 'm'], mE: [12, 2, 16, 'm'], gD: 'plano', gE: 'plano', ex: 'foco' });
    return chaves(q, n, [[0, DEPE], [3, L], [6, R2], [8, D], [10.4, G], [16, G], [18.4, D], [21, P({ ...DEPE, mE: [14.4, 5.4, 3], cE: [1, .1, -.5], gE: 'punho', dE: [-.8, -.35, .5], vE: [0, -.3, -1], ex: 'riso' })]], 0); },
  'sk-nivel': (q, n) => chaves(q, n, [[0, DEPE], [1.4, spr([17, 46, 4], .2, .2, -1)], [3, spr([17, 46, 4], .2, .2, -1)], [4.6, spr([23, 43, 3], -.1, -.2)], [5.8, spr([23, 43, 3], -.1, -.2)], [7.4, spr([29, 34, 3], -.35, -.45, 1)], [9, spr([29, 34, 3], -.35, -.45, 1)], [12, { ...pose('cruzado', 0), q: [0, -.6, -3], t: [-.12, 0, 0] }], [23, { ...pose('cruzado', 0), q: [0, -.6, -3], t: [-.12, 0, 0], c: [-.08, .1, .06], ex: 'confia' }]], 0),
});
Object.assign(QUADROS, { 'sk-pose': 16, 'sk-capa': 1, 'sk-rema': 8, 'sk-entra': 12, 'sk-festa': 24, 'sk-nivel': 24 }); Object.assign(RITMO, { 'sk-pose': 8, 'sk-rema': 8, 'sk-entra': 17, 'sk-festa': 10, 'sk-nivel': 10 }); for (const a of ['sk-entra', 'sk-festa', 'sk-nivel']) UMA.add(a);

// ---------- efeito: uma mancha de estêncil atrás da pessoa. A cada 7 s passa, devagar, para o outro lado
const FURO = [['.....#.....', '....###....', '...#####...', '..#######..', '.#########.', '###########', '...#####...', '...#####...', '...#####...', '...#####...'], ['#....#....#', '##..###..##', '###########', '###########', '#.###.###.#', '###########', '...........', '###########'], ['.....#.....', '....###....', '....###....', '###########', '.#########.', '..#######..', '..#######..', '.####.####.', '.##.....##.']];
const nuvem = new Map(), estencil = i => { let m = nuvem.get(i); if (m) return m; const R = 21, f = FURO[i], C = SPRAY[i], p = []; for (let b = -R; b <= R; b++) for (let a = -R - 2; a <= R + 2; a++) { const d = sqrt((a / 1.1) ** 2 + b * b) / R, l = f[b + (f.length >> 1)]?.[a + 5]; if (d < 1 && l !== '#' && bayer(a + 40, b + 40) < (1.06 - d) * 1.9) p.push([a, b, a + b < -14 && d < .8 ? C[1] : C[0]]); } for (let k = 0; k < 2; k++) { const a = [-10, 8][k]; for (let j = 0; j < [11, 7][k]; j++) p.push([a, 17 + j, C[0]]); } nuvem.set(i, p); return p; };
const aura = { atras(T, x, y, t = 0) { const n = floor(t / 7), k = sv((t % 7 - 4.4) / 2.6), s = n & 1 ? -1 : 1, X = round(x + s * 36 * (1 - 2 * k)), Y = round(y - 84 - sin(k * PI) * 10); for (const [p, q, c] of estencil((n + (k > .5 ? 1 : 0)) % 3)) T.px(X + p, Y + q, c); } };

// ---------- entrada: chega agachada no skate, pisa na ponta, o skate dá uma volta e a mão já estava lá
const tabua = (luz, a, g = 0) => assa('sk' + g, luz, round(a * 8) / 8, 90, 70, 45, 42, c => prancha(c, filho(c.raiz, [0, 6, 0], rot(PI / 2 - g, 0, 0)), 'raio', 25, 7.4));
const nus = new WeakMap(), nu = v => { v = v || PADRAO; let b = nus.get(v); if (!b) nus.set(v, b = boneco({ ...PADRAO, ...v }, {})); return b; };
// até onde vai o cabelo (e o chapéu) desta pessoa: o número do nível fica sempre acima
const topos = new WeakMap(), topo = palco => { const b = nu(palco?.v); let y = topos.get(b); if (y === undefined) { const g = b.quadroEm(120, 200, 60, 190, { anim: 'parado', quadro: 0, giro: 0 }); y = 0; const i = g.p.findIndex(Boolean); if (i >= 0) y = floor(i / g.w) + (g.h === 200 ? 0 : g.y || 0) - 190; topos.set(b, y); } return y - (palco?.eq?.cabeca ? 10 : 0); };
const ENT = 1.2, chega = k => 1 - (1 - min(1, k / .46)) ** 2.2;
const entrada = {
  dur: ENT,
  roteiro(T, { fase, k, x, y, luz, palco }) {
    const c = chega(k), X = x - (1 - c) * (x + 60), Y = y - sin(c * PI) * 5;
    if (k < .5) { if (fase === 'atras') { for (let j = -2; j <= 2; j++) for (let i = -26 + abs(j) * 4; i < 26 - abs(j) * 4; i++) T.vela(round(X) + i, round(y) + j, '#1c1040', .34); poe(T, tabua(luz, PI / 2 + .1), X, Y); } return; }
    const u = lim((k - .5) / .3, 0, 1); if (fase === (u < 1 ? 'atras' : 'frente') || palco?.eq?.mao === 'sk-skate' && u === 1) return; const o = ossos(nu(palco?.v), { anim: 'sk-entra', quadro: 8, giro: palco?.giro || 0 }), q = o.tela(o.lado.D.mao.p), a = sin(u * PI);
    // da ponta do pé até a mão, com uma volta inteira no caminho; pego, passa para trás dos dedos
    poe(T, assa('voa', luz, round(sv(u) * 16) / 16 * TAU, 90, 90, 45, 45, d => prancha(d, filho(d.raiz, [0, 0, 0], rot(u < 1 ? .3 : 0, .3, 0)), 'raio')), x + (q[0] + 2) * sv(u), y - 14 * (1 - sv(u)) + (q[1] - 9) * sv(u) - a * 30);
  },
  gente: k => k < .5 ? { dx: round(-(1 - chega(k)) * 160), dy: -round(sin(chega(k) * PI) * 5), anim: 'sk-rema', giro: .9 * (1 - sv((k - .36) / .14)) } : { anim: 'sk-entra', giro: 0 },
};

// ---------- comemoração: abre o papelão, passo de lado, para de ponta-cabeça. Pronto
const papelao = (T, x, y, k) => { const w = round(46 * sv(k)), X = round(x), Y = round(y); if (w < 4) return; for (let j = -9; j <= 6; j++) { const q = w - round((6 - j) * .5); for (let i = -q; i < q; i++) { const b = j === 6 || abs(i) >= q - 1; T.px(X + i, Y + j, j > 4 ? '#8a4f3a' : b ? '#f0c088' : abs(i) < 1 || (j + 9) % 5 === 0 && (i & 3) ? '#c07f48' : i < -q * .2 ? '#e2a868' : PAPELAO); } } if (w > 30) { T.ret(X - 34, Y - 5, 10, 3, CREME).ret(X + 22, Y - 1, 10, 3, CREME); } };
const festa = {
  dur: 2.4, anim: 'sk-festa',
  roteiro(T, { fase, k, x, y }) { if (fase === 'atras') papelao(T, x, y + 1, min(k / .1, (1 - k) / .08)); },
  gente: () => ({ anim: 'sk-festa' }),
  nivel: {
    dur: 2.4,
    roteiro(T, { fase, k, t, x, y, luz, palco, nivel = 1 }) {
      const s = k * 2.4, q = min(23, floor(s * 10)), sai = sv((s - 2.2) / .2), txt = String(nivel);
      if (fase === 'atras') {
        const cab = topo(palco) - 4, alt = min(txt.length > 2 ? 32 : 40, max(24, y + cab - 12)), gros = alt * .125, top = max(5, round(y + cab - alt - gros * 2 - 8)), pint = sv(lim((s - .15) / .95, 0, 1)); if (pint <= 0 || sai >= 1) return; const C = SPRAY[floor(nivel / 8) % 4], g = grafite(T, txt, y + cab < 44 ? x - T.w * .33 : x, top, { alt, gros, C, ate: pint - sai * 1.2, junto: 0 });
        // três gotas, sem pressa
        if (s > 1.2 && !sai) for (const [f, l] of [[.2, 9], [.52, 14], [.8, 7]]) { const X = round(g.x + g.w * f); let Y = top + alt + 30; while (Y > top && !g.M.has(Y * T.w + X)) Y--; if (Y < top + alt * .7) continue; const n = round(sv((s - 1.2) / .9) * l); for (let j = 1; j <= n; j++) T.px(X - 1, Y + j, TINTA).px(X, Y + j, C[0]).px(X + 1, Y + j, C[0]).px(X + 2, Y + j, TINTA); if (n) T.ret(X - 1, Y + n + 1, 4, 1, TINTA); }
        return;
      }
      if (s > 1.05) return; const o = ossos(nu(palco?.v), { anim: 'sk-nivel', quadro: q, giro: palco?.giro || 0 }), h = o.tela(o.lado.D.mao.p); poe(T, assa('lata', luz, .2, 50, 60, 25, 34, c => { c.anim = 'nivel'; c.pega = () => c.raiz; pecas['sk-spray'].monta(c); }), x + h[0], y + h[1] - 4);
    },
    gente: () => ({ anim: 'sk-nivel' }),
  },
};

// ---------- moldura: arame liso e um adesivo no canto
const moldura = {
  borda: 5,
  pinta(T, x, y, w, h) {
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const d = min(i, j, w - 1 - i, h - 1 - j); if (d > 4 || min(i, w - 1 - i) + min(j, h - 1 - j) < 3) continue; T.px(x + i, y + j, d === 0 ? TINTA : d === 4 ? '#a7a0c4' : '#d4d0e4'); }
    const a = x + w - 6, b = y + h - 6; T.disco(a + .5, b + .5, 9.4, 9.4, TINTA).disco(a + .5, b + .5, 8.3, 8.3, CREME).disco(a + .5, b + .5, 6.7, 6.7, CORAL).mapa(a - 4, b - 3, ['Y...Y...Y', 'YY.YYY.YY', 'YYYYYYYYY', 'YYYYYYYYY', '.........', 'YYYYYYYYY'], { Y: SOL });
  },
};
export default { 'sk-pose': { anim: 'sk-pose' }, 'sk-aura': aura, 'sk-entrada': entrada, 'sk-festa': festa, 'sk-moldura': moldura };
