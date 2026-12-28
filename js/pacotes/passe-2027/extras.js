// Pose, efeito, entrada, comemoração, nível e moldura do Passe 2027. Uma coisa se move por vez e nada pisca.
import { junta, QUADROS, P, chaves } from '../../boneco/poses.js';
import { RITMO, UMA, boneco, PADRAO } from '../../boneco/index.js';
import { lim } from '../../mundo/tela.js';
import { glifo, amplia } from '../../mundo/letra.js';
import { filho } from '../../boneco/motor.js';
import { TINTA, CREME, SOL, AGUA, BANCO, CORAL, SEIS, palavra, assa, poe, ossos, rot, bayer, Tela } from './ponto.js';
const { sin, cos, abs, min, max, floor, round, PI, sqrt } = Math, TAU = PI * 2, S = (q, n) => sin(q / n * TAU), sv = k => { k = lim(k, 0, 1); return k * k * (3 - 2 * k); };

// ---------- poses
const VIRA = .62, CINT = { mE: [14.4, 5.4, 3], cE: [1, .1, -.5], gE: 'punho', dE: [-.8, -.35, .5], vE: [0, -.3, -1] };
const DORME = { q: [3, -18, -5], qr: [-.1, 0, 0], t: [-.02, 0, -.2], c: [.1, .1, -.3], vira: VIRA, pE: [8, 15, .2], pD: [7, 12, .25], jE: [.12, .6, 1], jD: [.12, .6, 1], mE: [-6, 9.4, 13], mD: [-6.4, 11.4, 12.4], cE: [1, -.7, .3], cD: [1, -.7, .3], gE: 'some', gD: 'plano', dE: [-1, .1, -.1], dD: [-1, .1, -.2], vE: [0, 1, 0], vD: [0, 1, 0], ex: 'dorme', resp: 0 };
const PE = P({ q: [0, 0, 0], qr: [0, 0, 0], t: [-.05, 0, 0], c: [-.04, 0, .03], pE: [10.4, 1, .5], pD: [9.6, 0, .4], ex: 'sorri' });
const ACENO = w => P({ ...PE, ...CINT, q: [-1.6, 0, 0], t: [-.05, 0, -.06], c: [-.08, -.05, .08], mD: [24 + w * 3, 36, 8], cD: [1, -.4, 0], gD: 'aberta', dD: [.2 + w * .34, 1, .1], ex: 'riso' });
junta({
  // cochila; a cabeça escorrega 3 px, acorda e disfarça
  'ps-pose': (q, n) => { const k = q < 34 ? q / 34 : 0, cai = q < 34 ? k * k * .13 : 0, ac = q >= 34 && q < 48; return P({ ...DORME, c: ac ? [-.02, .1, -.06] : [.1 + cai, .1, -.3 - cai], q: [3, -18 + S(q, 17) * .3, -5], ex: ac ? (q < 38 ? 'surpreso' : 'neutro') : 'dorme', olhar: ac && q >= 38 ? [q < 43 ? -1 : 1, 0] : undefined }); },
  'ps-capa': () => P({ ...PE, q: [-2, 0, 0], qr: [0, .1, .05], t: [-.07, .06, -.08], c: [-.05, -.06, .1], pE: [8, -1, .3], pD: [11, 4, .6], jD: [.4, 0, 1], mE: [21, 17, 14], cE: [1, -.8, 0], gE: 'aberta', dE: [.5, .8, .3], mD: [17, 3, 9], cD: [.7, -.4, -1], ex: 'riso', resp: 0 }),
  // chega ajeitando a gola e olha para a rua
  'ps-desce': (q, n) => chaves(q, n, [[0, P({ ...PE, q: [0, -3, 0], t: [.12, 0, 0], c: [.12, 0, 0], mE: [17, 1, 4], mD: [17, 1, 4], ex: 'foco' })], [3, PE], [5, ACENO(-.4)], [7, ACENO(.5)], [9, ACENO(-.4)], [11, ACENO(.3)]], 0),
  // puxa a cordinha, faz plim, e dança segurando num ferro que só ela vê
  'ps-festa': (q, n) => { const w = S(q - 7, 9), a = P({ ...PE, ...CINT, q: [-1, 1, 0], t: [-.1, 0, .06], c: [-.24, -.1, .04], mD: [23, 45, 7], cD: [1, -.2, 0], gD: 'punho', dD: [0, 1, .1], ex: 'foco' }), b = P({ ...a, q: [-1, -4, 0], mD: [23, 37, 8], c: [-.1, 0, .06], ex: 'riso' }); if (q < 7) return chaves(q, n, [[0, PE], [2, a], [4, a], [5, b], [7, b]], 0); return P({ q: [w * 5, -2 - abs(S(q - 7, 4.5)) * 1.8, 0], qr: [0, 0, -w * .1], t: [0, w * .12, w * .17], c: [-.06, 0, -w * .16], mD: [24 - w * 4, 42, 6], cD: [1, -.2, 0], gD: 'punho', dD: [0, 1, 0], mE: [19, 8 + w * 4, 11], cE: [1, -.4, 0], gE: 'aberta', dE: [.8, .3, .4], pE: [11, 1, .5], pD: [11, 1, .5], ex: 'riso' }); },
  'ps-nivel': (q, n) => { const olha = P({ ...PE, ...CINT, mD: [14.4, 5.4, 3], cD: [1, .1, -.5], gD: 'punho', dD: [-.8, -.35, .5], vD: [0, -.3, -1], c: [-.2, 0, 0], ex: 'foco' }); return q < 13 ? chaves(q, n, [[0, PE], [3, olha], [13, olha]], 0) : chaves(q, n, [[13, olha], [15, ACENO(-.4)], [17, ACENO(.5)], [19, ACENO(-.4)], [21, ACENO(.5)], [23, ACENO(0)]], 0); },
});
Object.assign(QUADROS, { 'ps-pose': 68, 'ps-capa': 1, 'ps-desce': 12, 'ps-festa': 24, 'ps-nivel': 24 }); Object.assign(RITMO, { 'ps-pose': 6, 'ps-desce': 14, 'ps-festa': 10.5, 'ps-nivel': 10 }); for (const a of ['ps-desce', 'ps-festa', 'ps-nivel']) UMA.add(a);

// ---------- pose: o banco e o pedaço de janela onde a testa descansa
const banco = c => {
  const r = c.raiz, B = c.mat(BANCO, 'psfe'), B2 = c.mat('#8762c6', 'psfe'), B3 = c.mat('#54378f', 'psfe'), M = c.mat('#e4d9f2', 'metal'), Y = c.mat(SOL, 'metal');
  for (const x of [-13, 13]) for (const z of [-13, 7]) c.tubo(r, [[x, 0, z], [x, 18, z]], [[0, 1.5], [1, 1.5]], { mat: M, g: 'pe', lados: 7 });
  c.torno(filho(r, [0, 17, -3]), [[0, .1, .1, 5], [.3, 17, 13.6, 5], [2, 18.6, 15, 5], [6, 18.6, 15, 5], [7.8, 16, 12.6, 5], [8, .1, .1, 5]], { mat: B, g: 'assento', lados: 26, pinta: (u, v) => v < .3 ? B3 : undefined });
  const e = filho(r, [0, 22, -17], rot(-.12, 0, 0)); c.placa(e, [[-17, 0], [17, 0], [18.6, 5], [18.6, 30], [14, 36], [-14, 36], [-18.6, 30], [-18.6, 5]], 5, { mat: B, g: 'encosto', chanfro: 2, pinta: (u, v, i, P) => { const [X, y, Z] = P.local(i, e); return Z > 1.4 && abs(X) < 13.6 && y > 6 && y < 28 ? B2 : undefined; } });
  c.tubo(e, [[-13, 35, 0], [-12, 41, 0], [12, 41, 0], [13, 35, 0]], Array.from({ length: 13 }, (_, i) => [i / 12, 1.5, 1.5]), { mat: Y, g: 'ferro', lados: 7 });
};
const janela = c => { // parede do ônibus à direita: creme, faixa água e o vidro das seis
  const W = c.mat('#ffe9c4'), W2 = c.mat('#ecd0a4'), A = c.mat(AGUA), F = c.mat('#fff6e4'), D = SEIS.slice(2).map(k => c.mat(k, 'chapado')), L = c.mat('#fff0b4', 'chapado'), N = c.mat('#6a3a86', 'chapado'), b = filho(c.raiz, [25, 0, -4], rot(0, -PI / 2, 0));
  const w = 29, h = 112, q = []; for (const [cx, cy, a] of [[w - 6, h - 6, 0], [-w + 6, h - 6, 1]]) for (let i = 0; i < 5; i++) { const g = (a + i / 4) * PI / 2; q.push([cx + cos(g) * 6, cy + sin(g) * 6]); } q.push([-w, 1], [w, 1]);
  c.placa(b, q, 3.4, { mat: W, g: 'parede', pinta: (u, v, i, P) => { const [X, Y, Z] = P.local(i, b); if (Z < 1) return W2; const x = abs(X), j = Math.hypot(max(0, x - 17), max(0, abs(Y - 74) - 24)); if (j < 4) { const s = (X - 5) ** 2 + (Y - 63) ** 2; if (Y < 53 + [3, 3, 7, 7, 7, 2, 2, 9, 9, 5, 5][floor(X + 55) % 11]) return N; if (abs(X + Y - 98) < 1.2 && Y > 82) return L; return s < 40 ? L : D[max(0, min(6, floor((102 - Y) / 7.4)))]; } if (j < 6.6) return F; return Y < 6 ? W2 : Y > 26 && Y < 33 ? A : undefined; } });
};
const pose = {
  anim: 'ps-pose',
  atras(T, x, y, t, b, op) {
    if (op.anim !== 'ps-pose') return; const g = round(((op.giro || 0) + VIRA) * 10) / 10, X = round(x); for (let j = -4; j <= 4; j++) { const r = round(38 * sqrt(1 - (j / 4.6) ** 2)); for (let i = -r; i < r; i++) T.vela(X + i + 6, y - 3 + j, '#2e2a50', .16); }
    if (sin(g) > -.1) poe(T, assa('janela', op.luz, g, 180, 160, 90, 130, janela), x, y); if (cos(g) > -.2) poe(T, assa('banco', op.luz, g, 180, 160, 90, 130, banco), x, y);
  },
  frente(T, x, y, t, b, op) { if (op.anim !== 'ps-pose') return; const g = round(((op.giro || 0) + VIRA) * 10) / 10; if (cos(g) <= -.2) poe(T, assa('banco', op.luz, g, 180, 160, 90, 130, banco), x, y); },
};

// ---------- efeito: um feixe de fim de tarde passa por trás, da direita para a esquerda
const feixe = (T, x, y, t = 0) => {
  const k = t % 11 / 9; if (k >= 1) return; const f = sin(k * PI) ** .6, cx = x + 66 - k * 132, W = 15;
  for (let j = 0; j < 128; j++) { const Y = round(y - 126 + j), b = min(1, j / 26, (127 - j) / 20) * f, X0 = cx + (64 - j) * .42; for (let i = -W; i < W; i++) { const l = 1 - max(0, abs(i + .5) - W + 5) / 5; T.vela(round(X0) + i, Y, i < -W + 7 ? '#ffce7a' : '#ffbe68', .42 * b * l); } }
};

// ---------- entrada: o ônibus passa e a pessoa ficou
const topos = new WeakMap(), nus = new WeakMap(), nu = v => { v = v || PADRAO; let b = nus.get(v); if (!b) nus.set(v, b = boneco({ ...PADRAO, ...v }, {})); return b; };
const topo = palco => { const b = nu(palco?.v); let y = topos.get(b); if (y === undefined) { const g = b.quadroEm(120, 200, 60, 190, { anim: 'parado', quadro: 0, giro: 0 }), i = g.p.findIndex(Boolean); y = i < 0 ? -122 : floor(i / g.w) - 190; topos.set(b, y); } const e = palco?.eq || {}; return y - (e.cabeca ? 10 : 0); };
let lata; const BW = 176, BH = 140;
const onibus = () => {
  if (lata) return lata; const T = new Tela(BW, BH), C = '#ffe9c4', r = 14; for (let j = 0; j < BH - 9; j++) for (let i = 0; i < BW; i++) { const a = max(r - i, i - BW + 1 + r, 0), b = max(r - j, 0), d = Math.hypot(a, b); if (a && b && d > r + .4) continue; const bo = i === 0 || i === BW - 1 || j === 0 || j === BH - 10 || a && b && d > r - .7; T.px(i, j, bo ? TINTA : j < 4 ? '#fff6e4' : j > 84 && j < 97 ? AGUA : j > BH - 18 ? '#e6c896' : C); }
  const jan = (x, w) => { for (let j = 0; j < 46; j++) for (let i = 0; i < w; i++) { const a = max(5 - i, i - w + 6, 0), b = max(5 - j, j - 40, 0); if (a * a + b * b > 28) continue; const bo = a * a + b * b > 16 && a && b || i < 1 || j < 1 || i > w - 2 || j > 44; T.px(x + i, 28 + j, bo ? TINTA : SEIS[min(8, 2 + floor(j / 7.4))]); } };
  jan(12, 34); jan(52, 34); jan(130, 34); // porta de fole
  for (let i = 0; i < 32; i++) for (let j = 24; j < BH - 10; j++) T.px(92 + i, j, i === 0 || i === 31 || i === 15 || i === 16 || j === 24 ? TINTA : j > 30 && j < 104 && i % 16 > 3 && i % 16 < 12 ? SEIS[min(8, 1 + floor((j - 30) / 10))] : '#fff6e4');
  T.ret(12, 9, 78, 13, TINTA).mapa(18, 13, palavra('PONTO FINAL'), { '#': SOL });
  for (const x of [40, 142]) T.disco(x, BH - 11, 11, 11, TINTA).disco(x, BH - 11, 6, 6, '#e4d9f2').disco(x, BH - 11, 2.4, 2.4, BANCO); T.ret(BW - 6, 104, 4, 7, SOL).ret(1, 104, 4, 7, CORAL); return lata = T;
};
const entrada = {
  dur: 1.2,
  roteiro(T, { fase, k, x, y }) { if (fase !== 'frente') return; const chega = 1 - (1 - lim(k / .4, 0, 1)) ** 2, vai = lim((k - .5) / .46, 0, 1) ** 2, de = x + BW / 2 + 4, ate = T.w - x + BW / 2 + 4; if (vai >= 1) return; T.cola(onibus(), round(x - BW / 2 - 14 - (1 - chega) * de + vai * (ate + 14)), y - BH + 4); },
  gente: k => ({ some: k < .4, anim: 'ps-desce', giro: 0, t: max(0, k - .5) * 1.7 }),
};

// ---------- comemoração: puxa a cordinha. Plim
const festa = {
  dur: 2.3,
  roteiro(T, { fase, k, x, y, palco }) {
    const s = k * 2.3, q = min(23, floor(s * 10.5)); if (fase !== 'atras' || s > 1) return; const o = ossos(nu(palco?.v), { anim: 'ps-festa', quadro: q, giro: 0 }), h = o.tela(o.lado.D.mao.p), sobe = sv((s - .68) / .3) * 60, desce = (1 - sv(s / .18)) * 40, solta = s > .68, mx = round(x + h[0]), alto = round(y - 141 - sobe - desce), my = solta || s < .2 ? alto + 4 : max(alto + 4, round(y + h[1]) - 4);
    for (let X = 0; X < T.w; X++) { const d = abs(X - mx), c = my - (my - alto) * min(1, d / 46) ** .7; T.px(X, round(c) - 1, '#c98a2c').px(X, round(c), SOL).px(X, round(c) + 1, SOL).px(X, round(c) + 2, '#c98a2c'); }
    if (s > .5 && s < 1) { const P1 = palavra('PLIM'), e = sv((s - .5) / .08), X = mx + 16, Y = round(my - 6 - e * 6); if (Y > 2) T.ret(X - 3, Y - 3, P1[0].length + 6, 11, TINTA).ret(X - 4, Y - 2, P1[0].length + 8, 9, TINTA).mapa(X, Y, P1, { '#': SOL }); }
  },
  gente: () => ({ anim: 'ps-festa' }), nivel: null,
};

// ---------- nível: o letreiro do ônibus rola os números e para no novo
const nums = new Map(), numero = n => { let r = nums.get(n); if (r) return r; const g = [...String(n)].map(c => amplia(amplia(glifo(c, 1) || glifo(c)))).map(m => m.filter(l => l.some(Boolean))), w = g.reduce((a, m) => a + m[0].length + 2, -2), h = max(...g.map(m => m.length)), p = []; let x = 0; for (const m of g) { m.forEach((l, j) => l.forEach((v, i) => { if (v) p.push([x + i, j]); })); x += m[0].length + 2; } nums.set(n, r = { w, h, p }); return r; };
const nivel = {
  dur: 2.4,
  roteiro(T, { fase, k, x, y, palco, nivel: n = 1 }) {
    if (fase !== 'atras') return; const s = k * 2.4, A = numero(n), W = max(62, A.w + 30), h = A.h, H = h + 26, cab = topo(palco) - 5, baixa = y + cab < H + 3, X = round(baixa ? max(W / 2 + 2, x - T.w * .3) : x) - (W >> 1), e = sv(s / .3), f = sv((s - 2.1) / .3), Y = max(3, round(y + (baixa ? -62 : cab) - H)) - round((1 - e) * 26 + f * 26); if (f >= 1) return; const op = min(e, 1 - f), P1 = palavra('NIVEL');
    const ponto = (i, j, c) => { if (op >= 1 || bayer(i, j) < op) T.px(X + i, Y + j, c); }; for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const a = min(i, W - 1 - i), b = min(j, H - 1 - j); if (a + b < 3) continue; ponto(i, j, a < 2 || b < 2 ? (j < 2 ? '#ffffff' : '#ffe9c4') : a < 3 || b < 3 || a + b < 6 ? '#e0bd88' : j === 14 ? '#54308a' : TINTA); }
    P1.forEach((l, j) => [...l].forEach((c, i) => { if (c === '#') ponto(i + ((W - P1[0].length) >> 1), 6 + j, '#ff9a86'); })); ponto(((W - P1[0].length) >> 1) + 6, 4, '#ff9a86'); ponto(((W - P1[0].length) >> 1) + 7, 3, '#ff9a86');
    // rolo: desce de n-4 até n, e assenta
    const q = lim((s - .25) / .85, 0, 1), v = 1 - (1 - q) ** 3, pos = (1 - v) * min(4, n), pr = h + 7; for (let d = 0; d <= 4; d++) { const o = round((pos - d) * -pr), z = n - d; if (z < 0 || abs(o) >= pr) continue; const N = numero(z), x0 = (W - N.w) >> 1; for (const [i, j] of N.p) { const J = j + o; if (J >= -1 && J < h + 1) ponto(x0 + i, 18 + J, j < h * .5 ? '#fff3e2' : '#ffd98a'); } }
  },
  gente: () => ({ anim: 'ps-nivel' }),
};
festa.nivel = nivel;

// ---------- moldura: papel creme liso e um carimbo de sol no canto
const CARIMBO = ['....vvvvv....', '..vv.....vv..', '.v....v....v.', '.v.v.....v.v.', 'v....vvv....v', 'v...vvvvv...v', 'v.v.vvvvv.v.v', 'v...........v', 'v..vvvvvvv..v', '.v.........v.', '.v..vvvvv..v.', '..vv.....vv..', '....vvvvv....'];
const moldura = {
  borda: 5,
  pinta(T, x, y, w, h) {
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const d = min(i, j, w - 1 - i, h - 1 - j), q = min(i, w - 1 - i) + min(j, h - 1 - j); if (d > 4 || q < 3) continue; T.px(x + i, y + j, d === 0 || q === 3 ? '#e3b98f' : d === 4 ? '#f2d3ae' : CREME); }
    const X = x + w - 14, Y = y + h - 14; T.disco(X + 6.5, Y + 6.5, 7.6, 7.6, CREME).mapa(X, Y, CARIMBO, { v: '#d8506a' });
  },
};
export default { 'ps-pose': pose, 'ps-aura': { atras: feixe }, 'ps-entrada': entrada, 'ps-festa': festa, 'ps-moldura': moldura };
