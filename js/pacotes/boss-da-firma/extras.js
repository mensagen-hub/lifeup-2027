// Pose, efeito, entrada, duas comemorações, nível e moldura do Boss da Firma. Uma coisa se move por vez e nada pisca.
import { junta, QUADROS, P, chaves } from '../../boneco/poses.js';
import { RITMO, UMA, boneco, PADRAO } from '../../boneco/index.js';
import { lim, poligono, cor } from '../../mundo/tela.js';
import { glifo, amplia } from '../../mundo/letra.js';
import { filho } from '../../boneco/motor.js';
import { TINTA, SOL, TERNO, PAU, CORAL, ACO, CARIMBO, palavra, assa, poe, ossos, rot, bayer, Tela } from './firma.js';
const { sin, cos, abs, min, max, floor, round, PI, sqrt } = Math, TAU = PI * 2, S = (q, n) => sin(q / n * TAU), sv = k => { k = lim(k, 0, 1); return k * k * (3 - 2 * k); };

// ---------- poses
const VIRA = .82, CINT = { mE: [14.4, 5.4, 3], cE: [1, .1, -.5], gE: 'punho', dE: [-.8, -.35, .5], vE: [0, -.3, -1] };
const RECLINA = { q: [0, -20, -12], qr: [-.34, 0, 0], t: [-.2, 0, 0], c: [.1, -.42, 0], vira: VIRA, pE: [2.6, 23, .1, -.5, 33], jE: [.2, 1, .5], pD: [-1.6, 23, .1, -.5, 39], jD: [.2, 1, .5], mE: [9, -3, -15, 'c'], mD: [9, -3, -15, 'c'], cE: [1, .5, .1], cD: [1, .5, .1], gE: 'solta', gD: 'solta', dE: [-.6, .6, 0], dD: [-.6, .6, 0], ex: 'confia', resp: 0 };
const PE = P({ q: [0, 0, 0], qr: [0, 0, 0], t: [-.05, 0, 0], c: [-.04, 0, .03], pE: [10.4, 1, .5], pD: [9.6, 0, .4], ex: 'sorri' }), JOIA = P({ ...PE, ...CINT, q: [-1, 0, 0], mD: [20, 20, 13], cD: [1, -.7, 0], gD: 'joia', dD: [-.3, .1, 1], vD: [0, 1, 0], c: [-.06, -.1, .08], ex: 'riso' });
const ALTO = P({ ...PE, ...CINT, t: [-.08, .06, .06], c: [-.22, -.1, .04], mD: [22, 40, 6], cD: [1, -.2, 0], gD: 'aponta', dD: [.1, 1, .1], ex: 'foco' });
junta({
  // recostada, tornozelo cruzado; a cadeira desce 3 px sozinha e ela finge calma
  'bf-pose': (q, n) => { const cai = q > 27 && q < 40 ? 3 : q === 27 || q === 40 ? 1.5 : 0, w = S(q, 8); return { ...P(RECLINA), q: [0, -20 - cai, -12], c: [.1 + w * .012, -.42, 0], pD: [-1.6, 23, .1, -.5 + w * .1, 39], ex: cai ? 'surpreso' : 'confia', olhar: cai ? [1, 0] : undefined }; },
  'bf-capa': () => P({ ...PE, q: [0, -19, -6], qr: [-.1, 0, 0], t: [-.06, .1, .04], c: [-.02, -.1, .06], pE: [9.6, 13, .25, 0, 4], pD: [3, 23, .1, -.2, 17], jE: [.2, .6, 1], jD: [.4, 1, .2], mE: [15, 4, 12], cE: [1, 0, -.3], gE: 'solta', dE: [-.2, -.4, 1], mD: [18, 11, 14], cD: [1, -.8, 0], gD: 'punho', dD: [0, 1, .3], ex: 'confia', resp: 0 }),
  // ajeita a lapela e sai
  'bf-entra': (q, n) => { const A = P({ ...PE, mE: [6, 13, 13], mD: [6, 13, 13], cE: [1, -.5, .2], cD: [1, -.5, .2], gE: 'punho', gD: 'punho', dE: [0, 1, .2], dD: [0, 1, .2], c: [.06, 0, 0], ex: 'foco' }); return chaves(q, n, [[0, A], [5, A], [8, P({ ...PE, ...CINT, mD: [14.4, 5.4, 3], cD: [1, .1, -.5], gD: 'punho', dD: [-.8, -.35, .5], vD: [0, -.3, -1], ex: 'confia' })]], 0); },
  // braços na altura do peito, um para lá e outro para cá
  'bf-chuva': (q, n) => { const w = S(q, 8), v = S(q, 4); return P({ q: [w * 3.6, -1.6 - abs(v) * 1.6, 0], qr: [0, w * .14, -w * .07], t: [.02, -w * .16, w * .08], c: [-.04, w * .1, -w * .08], mE: [17 + w * 2, 11 + w * 5, 13], mD: [17 - w * 2, 11 - w * 5, 13], cE: [1, -.5, -.1], cD: [1, -.5, -.1], gE: 'aberta', gD: 'aberta', dE: [.3, .8, .5], dD: [.3, .8, .5], pE: [10.6, 1, .5, 0, 0], pD: [10.6, 1, .5, 0, 0], ex: 'riso' }); },
  // roda a gravata no alto e escorrega de meia
  'bf-sexta': (q, n) => { const g = q * 1.05, a = P({ ...PE, q: [-3, -5, 0], t: [.14, 0, -.06], mD: [8, 16, 13], cD: [1, -.4, 0], gD: 'punho', dD: [0, 1, .2], pE: [12, 1, .5], pD: [9, 0, .4], ex: 'foco' }), b = P({ q: [3, -4, 0], qr: [0, .1, -.1], t: [-.04, 0, -.12], c: [-.08, 0, .1], mD: [20 + cos(g) * 2, 45, 4 + sin(g) * 2], cD: [1, -.1, 0], gD: 'punho', dD: [0, 1, 0], mE: [23, 9, 8], cE: [1, -.3, 0], gE: 'aberta', dE: [1, 0, .3], pE: [18, -2, .6, 0, 0], pD: [8, 5, .4, 0, 0], ex: 'riso' }); return chaves(q, n, [[0, PE], [3, a], [6, b], [21, b]], 0); },
  // olha o carimbo descer e aprova com o polegar
  'bf-nivel': (q, n) => chaves(q, n, [[0, PE], [3, ALTO], [8, ALTO], [11, JOIA], [23, JOIA]], 0),
});
Object.assign(QUADROS, { 'bf-pose': 48, 'bf-capa': 1, 'bf-entra': 12, 'bf-chuva': 24, 'bf-sexta': 22, 'bf-nivel': 24 }); Object.assign(RITMO, { 'bf-pose': 6, 'bf-entra': 10, 'bf-chuva': 11, 'bf-sexta': 10, 'bf-nivel': 10 }); for (const a of ['bf-entra', 'bf-chuva', 'bf-sexta', 'bf-nivel']) UMA.add(a);

// ---------- cadeira da presidência: couro em gomos, braço, pé estrela. alto = altura do assento
export const cadeira = (alto = 22, incl = -.3, z0 = -9, G = 1.12) => c => {
  const C = c.mat(TERNO, 'couro'), D = c.mat('#3a3568', 'couro'), M = c.mat(ACO, 'metal'), O = c.mat(SOL, 'ouro'), K = c.mat(TINTA), r = c.raiz, v = (a, b, d) => [a, b, d + z0];
  for (let i = 0; i < 5; i++) { const a = i / 5 * TAU + .3, X = sin(a) * 17, Z = cos(a) * 17; c.tubo(r, [v(0, 6.4, 0), v(X, 3.4, Z)], [[0, 2.1], [.5, 1.8], [1, 1.5]], { mat: M, g: 'pe' + i, lados: 7 }); c.bola(r, v(X, 1.9, Z), [2.2, 2, 2.2], { mat: K, g: 'roda' + i }); }
  c.torno(filho(r, v(0, 0, 0)), [[4, 2.8, 2.8], [8, 2.6, 2.6], [8.1, 1.8, 1.8], [alto - 4, 1.8, 1.8]], { mat: M, g: 'coluna', lados: 10 });
  c.torno(filho(r, v(0, alto - 5, 1), rot(-.04, 0, 0)), [[0, .1, .1, 3], [.3, 13, 13, 3], [1.6, 15.4, 15, 3], [4.6, 15.6, 15.2, 3], [6.2, 12.6, 12.4, 3], [6.4, .1, .1, 3]], { mat: C, g: 'assento', lados: 22, pinta: (u, w) => w < .34 ? D : undefined });
  const b = filho(r, v(0, alto - 1, -13), rot(incl, 0, 0)), pt = [[-12.6, 0], [12.6, 0], [15.4, 9], [15.6, 28], [13, 37], [8, 40.6], [-8, 40.6], [-13, 37], [-15.6, 28], [-15.4, 9]].map(p => p.map(q => q * G)); c.placa(b, pt, 5.4, { mat: C, g: 'encosto', chanfro: 2, pinta: (u, w, i, Q) => { const [X, Y, Z] = Q.local(i, b); if (abs(Z) < 1.6) return D; if (Y < 6 || Y > 40.6 * G - 5 || abs(X) > 15.6 * G - 4) return; const x = ((X + 45.5) % 7) - 3.5, y = ((Y + 40 + (floor((X + 45.5) / 7) & 1) * 3.5) % 7) - 3.5; return x * x + y * y < 1.1 ? O : abs(abs(x) + abs(y) - 3.5) < .5 ? D : undefined; } });
  for (const s of [-1, 1]) { c.tubo(r, [v(s * 14.6, alto - 3, 2), v(s * 17.6, alto + 1, 2), v(s * 17.6, alto + 8, 1)], [[0, 1.3], [.3, 1.3], [.6, 1.3], [1, 1.3]], { mat: M, g: 'haste' + s, lados: 6 }); c.tubo(r, [v(s * 17.6, alto + 9, -8), v(s * 17.6, alto + 9.4, 0), v(s * 17.4, alto + 9, 9)], [[0, 1.6, 1.4], [.2, 2.6, 1.8], [.8, 2.6, 1.8], [1, 1.4, 1.2]], { mat: D, g: 'braco' + s, lados: 8, ref: [1, 0, 0] }); }
};
// gaveteiro de rodinha: é onde o pé descansa
const gaveta = c => { const b = filho(c.raiz, [0, 0, 32]), W = c.mat(PAU), D = c.mat('#8a4a3c'), O = c.mat(SOL, 'ouro'); c.torno(b, [[1.6, .1, .1, 9], [1.8, 11.4, 9, 9], [29.4, 11.4, 9, 9], [29.5, .1, .1, 9]], { mat: W, g: 'gav', lados: 28, pinta: (u, v, i, Q) => { const [X, Y, Z] = Q.local(i, b), a = Z > 8.2 ? X : abs(X) > 10.6 ? Z : 99; if (abs(a) > 90) return; const y = (Y - 2) % 9; return y < .9 ? D : abs(a) < 2.6 && y > 3.4 && y < 4.8 && Z > 8.2 ? O : undefined; } }); c.placa(filho(b, [0, 30.6, 0], rot(-PI / 2, 0, 0)), [[-12.6, -10.2], [12.6, -10.2], [12.6, 10.2], [-12.6, 10.2]], 2.2, { mat: c.mat('#d08a68'), g: 'tampo' }); for (const s of [-1, 1]) for (const z of [-6, 6]) c.bola(b, [s * 9, 1, z], [1.7, 1.6, 1.7], { mat: c.mat(TINTA), g: 'rg' + s + z }); };
const pose = {
  anim: 'bf-pose',
  atras(T, x, y, t, b, op) {
    if (op.anim !== 'bf-pose') return; const g = round(((op.giro || 0) + VIRA) * 10) / 10, q = op.quadro | 0, cai = q > 27 && q < 40 ? 3 : q === 27 || q === 40 ? 1.5 : 0; for (let j = -4; j <= 4; j++) { const r = round(36 * sqrt(1 - (j / 4.6) ** 2)); for (let i = -r; i < r; i++) T.vela(round(x) + i + round(sin(g) * 12), y - 3 + j, '#2e2a50', .16); }
    poe(T, assa('gav', op.luz, g, 170, 130, 85, 100, gaveta), x, y); poe(T, assa('cad' + cai, op.luz, g, 170, 130, 85, 100, cadeira(24 - cai, -.42, -10)), x, y);
  },
};

// ---------- efeito: um aviãozinho de papel dá a volta por trás, sem pressa
const asa = new Map(), AV = [[[28, 1], [0, 11], [9, 14], '#fffdf6'], [[28, 1], [9, 14], [12, 22], '#a79fce'], [[28, 1], [14, 17], [23, 20], '#ece6f4'], [[28, 1], [12, 22], [15, 17], '#8a84c0']];
const papel = v => { const e = max(.5, round(abs(v) * 8) / 8); let g = asa.get(e); if (g) return g; const W = 30, H = 26, t = new Tela(W, H), m = new Uint8Array(W * H); for (const [a, b, c, k] of AV) poligono(t, [a, b, c].map(([x, y]) => [15 + (x - 13.5) * e, y + 1.5])).forEach((q, i) => { if (q) { m[i] = 1; t.p[i] = cor(k); } }); const o = t.p.slice(); for (let i = 0; i < m.length; i++) if (!m[i] && (m[i - 1] || m[i + 1] || m[i - W] || m[i + W])) o[i] = cor('#5a5590'); t.p.set(o); asa.set(e, t); return t; };
const aviao = (T, x, y, t = 0) => { const a = t * TAU / 13, v = cos(a); T.cola(papel(v), round(x + sin(a) * 54) - 15, round(y - 92 - sin(a * 2) * 9) - 10, { espelha: v < 0 }); };

// ---------- entrada: o elevador chega, abre e vai embora
const topos = new WeakMap(), nus = new WeakMap(), nu = v => { v = v || PADRAO; let b = nus.get(v); if (!b) nus.set(v, b = boneco({ ...PADRAO, ...v }, {})); return b; };
// até onde vai o cabelo (e o chapéu) desta pessoa
const topo = palco => { const b = nu(palco?.v); let y = topos.get(b); if (y === undefined) { const g = b.quadroEm(120, 200, 60, 190, { anim: 'parado', quadro: 0, giro: 0 }), i = g.p.findIndex(Boolean); y = i < 0 ? -122 : floor(i / g.w) - 190; topos.set(b, y); } return y - (palco?.eq?.cabeca ? 10 : 0); };
const parada = palco => { const o = ossos(nu(palco?.v), { anim: 'parado', quadro: 0, giro: 0 }); return o.tela(o.cabeca.p)[1]; };
const elevador = {
  dur: 1.2,
  roteiro(T, { fase, k, x, y }) {
    const abre = sv((k - .16) / .36), vai = sv((k - .6) / .3), H0 = min(150, y - 4), W = 35, X = round(x), H = round(H0 * (1 - vai)), top = y + 3 - H; if (H < 3) return;
    if (fase === 'atras') { for (let j = 0; j < H; j++) for (let i = -W; i < W; i++) T.px(X + i, top + j, j > H - 5 ? '#e6c9a0' : i < -W + 4 || i >= W - 4 ? '#ffe3b8' : '#fff0d4'); return; }
    const p = round((W - 2) * (1 - abre)); // as folhas entram na parede: encolhem para os lados
    for (let j = 0; j < H; j++) { const Y = top + j; for (let i = 0; i < p; i++) { const c = i === p - 1 ? '#7f8bb4' : i === p - 2 ? '#eef2fb' : i < 1 ? '#aab6d4' : '#c9d3ea'; T.px(X - W + 2 + i, Y, c).px(X + W - 3 - i, Y, c); } for (const s of [-W - 2, -W - 1, -W, -W + 1, W - 2, W - 1, W, W + 1]) T.px(X + s, Y, s === -W - 2 || s === W + 1 ? TINTA : s < 0 && s > -W || s === W - 2 ? '#8a96bc' : '#e6ebf7'); }
    T.ret(X - W - 2, top - 5, W * 2 + 4, 6, TINTA).ret(X - W - 1, top - 4, W * 2 + 2, 5, '#e6ebf7').ret(X - W - 1, top, W * 2 + 2, 1, '#8a96bc'); if (vai < .1) T.disco(X, top + 6, 5.4, 5.4, TINTA).disco(X, top + 6, 4.4, 4.4, abre > 0 ? SOL : '#fff6e0').mapa(X - 2, top + 4, ['..#..', '.###.', '#####'], { '#': TINTA });
  },
  gente: k => ({ some: k < .1, anim: 'bf-entra', giro: 0, t: max(0, k - .3) * 1.7 }),
};

// ---------- comemoração 1: notas de zero reais caem uma vez. A última escolhe a cabeça da pessoa
const NOTA = [['kkkkkkkkkkkkkkkkk', 'kmmmmmmmmmmmmmmmk', 'kmdmmmwwwwwmmmdmk', 'kmmmmwwkkkwwmmmmk', 'kmmmmwwkwkwwmmmmk', 'kmmmmwwkwkwwmmmmk', 'kmmmmwwkkkwwmmmmk', 'kmdmmmwwwwwmmmdmk', 'kmmmmmmmmmmmmmmmk', 'kkkkkkkkkkkkkkkkk'], ['..kkkkkkkkkkkkkk.', '.kmmmmwwwwmmmmk..', 'kmdmmwwkkwwmmdmk.', '.kmmmwwkkwwmmmmk.', '..kmmmwwwwmmmmmmk', '...kkkkkkkkkkkkk.'], ['kkkkkkkkkkkkkkkkk', 'kddddddddddddddmk', 'kkkkkkkkkkkkkkkkk']], NC = { k: '#2f7f7a', m: '#9adbc9', d: '#5fb0a4', w: '#e8fbf4' };
const LUGAR = [[-52, .02, 0], [44, .1, 1], [-30, .2, 2], [60, .26, 0], [-66, .34, 1], [30, .4, 2]];
const chuva = {
  dur: 2.2,
  roteiro(T, { fase, k, x, y, palco }) {
    if (fase === 'atras') { const alt = min(150, y - 2); for (const [dx, a, n] of LUGAR) { const q = (k - a) / .56; if (q <= 0 || q >= 1) continue; const g = floor(q * 7 + n) % 4, s = NOTA[g === 3 ? 1 : g], X = round(x + dx + sin(q * 9 + n) * 7), Y = round(y - alt + q * (alt - 2)); T.mapa(X - 8, Y - (s.length >> 1), s, NC, g === 3); } return; }
    const q = lim((k - .3) / .4, 0, 1); if (q <= 0 || k > .985) return; const to = topo(palco) + 7, o = ossos(nu(palco?.v), { anim: 'bf-chuva', quadro: min(23, floor(k * 2.2 * 11)), giro: 0 }), c = o.tela(o.cabeca.p), c0 = parada(palco), X = round(x + c[0] + sin(q * PI * 3) * 9 * (1 - q)), Y = round(y + to + c[1] - c0 - (1 - q) * (min(150, y) + to)); const s = q < 1 ? NOTA[floor(q * 9) % 3] : NOTA[1]; T.mapa(X - 8, Y - (s.length >> 1), s, NC);
  },
  gente: () => ({ anim: 'bf-chuva' }), nivel: null,
};
// ---------- comemoração 2: tira a gravata, roda no alto e escorrega
const sexta = {
  dur: 2.2,
  roteiro(T, { fase, k, x, y, palco }) {
    const s = k * 2.2, q = min(21, floor(s * 10)); if (s < .42) return; const o = ossos(nu(palco?.v), { anim: 'bf-sexta', quadro: q, giro: 0 }), h = o.tela(o.lado.D.mao.p), a = s * TAU * .95, cx = x + h[0] + round(desliza(k)), cy = y + h[1] - 9, L = 25 * sv((s - .42) / .3) * (1 - sv((s - 2.05) / .15)); if (sin(a) > 0 !== (fase === 'frente') || L < 4) return;
    const pts = []; for (let i = 0; i <= 26; i++) { const u = i / 26, g = a - u * u * 1.5; pts.push([cx + cos(g) * L * u, cy + sin(g) * L * .34 * u + u * u * 3, u < .84 ? 1 + u * 2.2 : max(.3, (1 - u) * 17)]); }
    for (const e of [1, 0]) for (const [X, Y, r] of pts) for (let j = -round(r) - e; j <= round(r) + e; j++) for (let i = -e; i <= 1 + e; i++) T.px(round(X) + i, round(Y) + j, e ? '#7a1f3a' : j < 0 ? '#ff8a78' : CORAL); for (let i = 7; i < 24; i += 5) T.ret(pts[i][0], pts[i][1], 2, 2, SOL);
  },
  gente: k => ({ anim: 'bf-sexta', dx: round(desliza(k)) }), nivel: null,
};
const desliza = k => 16 * sv((k - .24) / .2) - 26 * sv((k - .5) / .24) + 10 * sv((k - .8) / .18);

// ---------- nível: o carimbo desce uma vez e deixa a promoção assinada
const carimbo = c => { const W = c.mat(PAU, 'couro'), R = c.mat(CARIMBO), O = c.mat(SOL, 'ouro'), b = c.raiz; c.torno(b, [[0, .1, .1, 7], [.2, 27, 11, 7], [3.4, 27, 11, 7], [3.5, 25, 9.6, 7], [9, 25, 9.6, 7], [11, 21, 7, 5]], { mat: W, g: 'base', lados: 30, pinta: (u, v) => v < .34 ? R : undefined }); c.torno(b, [[10, 6, 5], [12, 5, 5], [16, 4, 4], [22, 4.6, 4.6], [28, 8.4, 8.4], [33, 9, 9], [37, 6.6, 6.6], [39, .1, .1]], { mat: W, g: 'cabo', lados: 18, pinta: (u, v) => v > .1 && v < .2 ? O : undefined }); };
const fichas = new Map(), ficha = n => { // papel com PROMOÇÃO e o número, já em tinta vermelha
  let f = fichas.get(n); if (f) return f; const g = [...n].map(c => amplia(amplia(glifo(c, 1) || glifo(c)))).map(m => m.filter(l => l.some(Boolean))), nw = g.reduce((a, m) => a + m[0].length + 2, -2), h = max(...g.map(m => m.length)), W = max(66, nw + 24), H = h + 26, p = [], R = CARIMBO, P1 = palavra('PROMO'), P2 = palavra('AO');
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const d = min(i, j, W - 1 - i, H - 1 - j), q = min(i, W - 1 - i) + min(j, H - 1 - j); if (q < 2) continue; p.push([i, j, d === 0 || q === 2 ? '#cfc3d8' : d > 3 && d < 6 && q > 9 ? R : '#fffdf6', d > 3 && d < 6]); }
  const L = [P1.map((l, j) => l + '.' + ['.##', '#..', '#..', '.##', '...'][j] + '.' + ['.#.', '#.#', '###', '#.#', '#.#'][j] + '.' + ['.#.', '#.#', '#.#', '#.#', '.#.'][j])][0], x0 = (W - L[0].length) >> 1; void P2; L.forEach((l, j) => [...l].forEach((c, i) => { if (c === '#') p.push([x0 + i, 9 + j, R, 1]); })); p.push([x0 + P1[0].length + 2, 14, R, 1], [x0 + P1[0].length + 5, 7, R, 1], [x0 + P1[0].length + 6, 6, R, 1], [x0 + P1[0].length + 7, 7, R, 1]);
  let cx = (W - nw) >> 1; for (const m of g) { m.forEach((l, j) => l.forEach((v, i) => { if (v) p.push([cx + i, 18 + j, R, 1]); })); cx += m[0].length + 2; } fichas.set(n, f = { W, H, p }); return f;
};
const nivel = {
  dur: 2.4,
  roteiro(T, { fase, k, x, y, luz, palco, nivel: n = 1 }) {
    if (fase !== 'atras') return; const s = k * 2.4, f = ficha(String(n)), cab = topo(palco) - 5, baixa = y + cab < f.H + 3, X = round(baixa ? max(f.W / 2 + 2, x - T.w * .3) : x) - (f.W >> 1), Y = max(3, round(y + (baixa ? -64 : cab) - f.H)), entra = sv(s / .3), sai = sv((s - 2.15) / .25), marca = s > .86; if (sai >= 1) return;
    for (const [i, j, c, tinta] of f.p) { if (tinta && !marca) { if (entra >= 1 || bayer(i, j) < entra) T.px(X + i, Y + j, '#fffdf6'); continue; } if (bayer(i, j) < entra && bayer(i, j) >= sai) T.px(X + i, Y + j, c); }
    if (s > .3 && s < 1.4) { const d = s < .8 ? 1 - sv((s - .3) / .5) ** 1.6 : s < .95 ? 0 : sv((s - .95) / .4); poe(T, assa('carimbo', luz, .1, 90, 70, 45, 58, carimbo), X + f.W / 2, Y + f.H - 6 - d * (Y + f.H + 6)); }
  },
  gente: () => ({ anim: 'bf-nivel' }),
};
chuva.nivel = sexta.nivel = nivel;

// ---------- moldura: madeira lisa e a plaquinha com o mês
const MES = ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT', 'NOV', 'DEZ'];
const moldura = {
  borda: 5,
  pinta(T, x, y, w, h) {
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const d = min(i, j, w - 1 - i, h - 1 - j); if (d > 4 || min(i, w - 1 - i) + min(j, h - 1 - j) < 2) continue; T.px(x + i, y + j, d === 0 ? '#6a3434' : d === 1 ? '#c98264' : d === 4 ? '#7f4538' : PAU); }
    const p = palavra(MES[new Date().getMonth()]), W = p[0].length + 8, X = x + ((w - W) >> 1), Y = y + h - 9; T.ret(X, Y, W, 11, '#7a4a1c').ret(X + 1, Y + 1, W - 2, 9, SOL).ret(X + 1, Y + 1, W - 2, 1, '#fff0b8').mapa(X + 4, Y + 3, p, { '#': '#6a3a1c' });
  },
};
export default { 'bf-pose': pose, 'bf-aura': { atras: aviao }, 'bf-entrada': elevador, 'bf-chuva': chuva, 'bf-sexta': sexta, 'bf-moldura': moldura };
