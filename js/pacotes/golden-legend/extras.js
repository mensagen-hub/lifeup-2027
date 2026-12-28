// Pose, efeito, entrada, comemoração, nível e cartão do Golden Legend.
import { junta, QUADROS, P, vivo, SENTA, chaves } from '../../boneco/poses.js';
import { RITMO, UMA, boneco, PADRAO } from '../../boneco/index.js';
import { lim } from '../../mundo/tela.js';
import { glifo, amplia } from '../../mundo/letra.js';
import { OURO, VISTO, marca, viu, moeda, poe, ossos } from './ouro.js';
import * as C from './coisas.js';
import pepita from './pet.js';
import pecas from './roupas.js';
const { sin, cos, abs, min, max, floor, round, PI, sqrt } = Math, TAU = PI * 2, S = (q, n) => sin(q / n * TAU), sv = k => { k = lim(k, 0, 1); return k * k * (3 - 2 * k); };

// ---------- poses
const VIRA = 1.02; // o corpo atravessa o trono; o trono continua de frente
const CEU = P({ q: [0, 1, 0], qr: [0, 0, 0], t: [-.1, 0, 0], c: [-.14, 0, .06], mE: [31, 25, 3], cE: [1, -.4, -.1], gE: 'aberta', dE: [1, .4, .1], mD: [25, 41, 5], cD: [1, -.2, 0], gD: 'aponta', dD: [.1, 1, .1], pE: [11, 1, .5], pD: [10, 0, .4], ex: 'riso' });
junta({
  'gl-pose': (q, n) => { const w = S(q, n); return vivo(P({ q: [-1, -20.6, -8], qr: [-.2, 0, .06], t: [-.2, -.42, .02], c: [.03 + w * .015, -.84, .1], vira: VIRA, pE: [9.6, 25, .3, -.3 + w * .16, 13.4 + w * .5], jE: [.5, 1, .2], pD: [3, 23, .1, .1, 15], jD: [0, 1, .2], mE: [7, -21, 14, 'c'], cE: [1, -1, .2], gE: 'punho', dE: [-.4, 1, 0], mD: [14, 4, 13], cD: [1, 0, -.4], gD: 'solta', dD: [-.2, -.2, 1], ex: 'confia', resp: 0 }), q, n); },
  // festa: recolhe, abre tudo, dá um giro e fica regendo as moedas com o dedo
  'gl-festa': (q, n) => { const k = q / n, a = P({ q: [0, -7, -1], qr: [.14, 0, 0], t: [.2, 0, 0], c: [.1, 0, 0], mE: [9, 12, 11], mD: [9, 14, 11], cE: [1, -.4, 0], cD: [1, -.4, 0], gE: 'punho', gD: 'punho', pE: [9.6, 1, .4], pD: [9.6, 0, .4], ex: 'foco' }), g = q * 1.05, z = { ...CEU, q: [0, 1, 0], mD: [24 + cos(g) * 2.6, 41, 5 + sin(g) * 2.6], dD: [.1 + cos(g) * .3, 1, .1 + sin(g) * .3], mE: [31, 25 + S(q, 12) * 2, 3] }, p = q < 3 ? a : q < 6 ? chaves(q, n, [[2, a], [5, z]], 0) : z; return { ...p, vira: 0 }; },
  'gl-capa': () => P({ q: [2.4, 0, 0], qr: [0, .1, -.05], t: [-.1, .1, .08], c: [-.04, -.1, .05], pE: [11, 5, .7, 0, 0], jE: [.4, 0, 1], pD: [10, -1, .2, 0, 0], jD: [.2, 0, 1], mE: [16.4, 3.4, 5], cE: [1, .1, -.5], gE: 'punho', dE: [-.8, -.35, .5], vE: [0, -.3, -1], mD: [27, 19, 13], cD: [.7, -1, -.1], gD: 'aberta', dD: [.5, .5, .5], ex: 'confia', resp: 0 }),
  'gl-nivel': (q, n) => { const k = q / n, a = P({ q: [0, -2, 0], t: [.12, 0, 0], c: [.2, 0, 0], mE: [15, 1, 6], mD: [15, 1, 6], gE: 'punho', gD: 'punho', pE: [8, 0, .3], pD: [8, 0, .3], ex: 'dorme' }), b = P({ q: [0, 1, 0], t: [-.12, 0, 0], c: [-.2, 0, 0], mE: [30, 13, 6], mD: [30, 13, 6], cE: [1, -.2, -.3], cD: [1, -.2, -.3], gE: 'aberta', gD: 'aberta', dE: [1, .1, .4], dD: [1, .1, .4], pE: [8, 0, .4, .2, 1], pD: [8, -1, .4, .2, 1], ex: 'dorme' }), c = P({ q: [0, 0, 0], t: [-.08, 0, 0], c: [-.06, 0, .06], mE: [14.4, 5.4, 3], cE: [1, .1, -.5], gE: 'punho', dE: [-.8, -.35, .5], vE: [0, -.3, -1], mD: [26, 40, 4], cD: [1, 0, -.2], gD: 'punho', dD: [.15, 1, 0], pE: [11, 2, .5], pD: [9, -1, .3], ex: 'riso' }); return chaves(k * 24, 24, [[0, a], [4, a], [10, b], [13, b], [15.5, c], [23, c]], 0); },
});
Object.assign(QUADROS, { 'gl-pose': 8, 'gl-capa': 1, 'gl-festa': 19, 'gl-nivel': 24 }); Object.assign(RITMO, { 'gl-pose': 5, 'gl-festa': 9.6, 'gl-nivel': 9.6 }); UMA.add('gl-festa'); UMA.add('gl-nivel');

// ---------- pose: na cobertura é o trono; em qualquer outro lugar chega um pufe dourado
const movel = (T, t, luz, giro) => { const casa = viu('trono', T, t, 1.2), g = giro + .06; return casa ? C.assa('trono' + (VISTO.nivel >= 50), luz, round(g * 8) / 8, 150, 130, 75, 112, C.trono(VISTO.nivel || 1)) : C.assa('pufe', luz, round(g * 8) / 8, 90, 60, 45, 48, C.pufe); };
const colo = (T, x, y, t, op, fr) => { // Pepita dá uma volta no encosto e dorme no alto dele. Some se ela já estiver na tela
  if (VISTO.petT !== undefined && abs(t - VISTO.petT) < .9 && !colo.meu) return; const casa = viu('trono', T, t, 1.2), c = t % 18, volta = c > 12, g = (c - 12) / 6 * TAU * 2 + PI, bx = volta ? sin(g) * 33 : casa ? 12 : 42, by = volta ? -52 - cos(g) * 6 - sin((c - 12) / 6 * PI) * 18 : casa ? -80 : 1, frente = volta ? cos(g) > 0 : !casa; if (frente !== fr) return;
  colo.meu = 1; pepita.pinta(T, x + bx * (volta || cos(op.giro || 0) > 0 ? 1 : -1), y + by, { anim: volta ? 'anda' : casa ? 'parado' : 'dorme', t, estagio: 1, luz: op.luz, giro: volta ? (cos(g) > 0 ? 1.1 : -1.1) : -.4, efeitos: volta || casa ? 0 : 1, eco: op.eco }); VISTO.petT = undefined; colo.meu = 0;
};
const pose = {
  anim: 'gl-pose',
  atras(T, x, y, t, b, op) { if (op.anim !== 'gl-pose') return; marca('senta', T, t); const g = movel(T, t, op.luz, op.giro || 0), X = round(x); for (let j = -4; j <= 4; j++) { const q = round(28 * sqrt(1 - (j / 4.6) ** 2)); for (let i = -q; i < q; i++) T.vela(X + i, y - 2 + j, '#2a1040', .4); } colo(T, X, y, t, op, false); if (cos(op.giro || 0) > -.2) poe(T, g, X, y); },
  frente(T, x, y, t, b, op) { if (op.anim !== 'gl-pose') return; const X = round(x); if (cos(op.giro || 0) <= -.2) poe(T, movel(T, t, op.luz, op.giro || 0), X, y); colo(T, X, y, t, op, true); },
};

// ---------- efeito: uma pena de ouro por vez, descendo devagar, ora de um lado, ora do outro
const PENA = ['........kkk', '......kkalk', '.....kaalck', '....kaalcak', '...kaalcaak', '..kaalcaaak', '..kalcaaak.', '.kalcaadk..', '.klcaadk...', '.klaadk....', '.kladk.....', 'klkkk......', 'kk.........', 'k..........'];
const pena = (T, x, y, t = 0) => { const n = floor(t / 7), k = t % 7 / 7, s = n & 1 ? -1 : 1, b = sin(k * TAU * 1.5), X = round(x + s * (38 + b * 7)), Y = round(y - 126 + k * 122), v = b * s > 0; if (k > .03 && k < .97) T.mapa(X - 5, Y - 7, PENA, { k: '#8a4a24', a: '#f2b233', l: '#fff3b0', c: '#ffd964', d: '#d08a2c' }, v); };

// ---------- entrada: a pessoa chega andando; a coroa, atrasada, pousa na cabeça. Só isso
const coroa = (luz, q) => C.assa('coroa' + q, luz, .2 + q * .4, 60, 60, 30, 44, c => { c.topo = 20; c.bal = [0, 0, 0]; c.anim = 'parado'; c.pisca = 0; c.cabeca = c.raiz; pecas['gl-coroa'].monta(c); });
const nus = new WeakMap(), nu = v => { v = v || PADRAO; let b = nus.get(v); if (!b) nus.set(v, b = boneco({ ...PADRAO, ...v }, {})); return b; };
const entrada = {
  dur: 1.2,
  roteiro(T, { fase, k, x, y, luz, palco }) {
    if (fase === 'atras' || k < .5 || k > .985 || palco?.eq?.cabeca) return;
    const o = ossos(nu(palco?.v), { anim: 'cruzado', quadro: 0, giro: 0 }), q = o.tela(o.cabeca.p), c = lim((k - .5) / .34, 0, 1), pousa = k > .84 && k < .9 ? 1 : 0; poe(T, coroa(luz, 0), x + q[0], y + q[1] - round(46 * (1 - c * c)) + pousa);
  },
  gente: k => k < .46 ? { dx: round(-54 * (1 - sv(k / .46))), anim: 'anda', giro: .7 * (1 - sv((k - .3) / .16)) } : { anim: 'cruzado', giro: 0 },
};

// ---------- festa: as asas abrem e três moedas de chocolate dão uma volta. Só isso
const orbita = (T, x, y, k, fr) => { const u = lim((k - .3) / .6, 0, 1), R = 38 * sv(u / .2) * (1 - sv((u - .86) / .14)); if (R < 6) return; for (let i = 0; i < 3; i++) { const a = i / 3 * TAU + sv(u) * TAU, z = sin(a); if (z > 0 === fr) moeda(T, x + cos(a) * R, y - 66 + z * 16, z > 0 ? 5 : 4, u * 2 + i / 3, 1); } };
const festa = {
  dur: 2, anim: 'gl-festa',
  roteiro(T, { fase, k, x, y }) { orbita(T, x, y, k, fase === 'frente'); },
  nivel: {
    dur: 2.4,
    roteiro(T, { fase, k, t, x, y, luz, palco, nivel = 1 }) {
      const s = t, sobe = round(14 * sv((s - .5) / .7) * (1 - sv((s - 2.15) / .25)));
      if (fase === 'atras') {
        if (sobe > 0) barra(T, x, y, sobe, String(nivel), s);
      } else {
        const c0 = (s - .85) / .45; if (c0 >= 1 && s < 2.38 && !palco?.eq?.cabeca) { const o = ossos(nu(palco?.v), { anim: 'gl-nivel', quadro: min(23, floor(s * 9.6)), giro: palco?.giro || 0 }), q = o.tela(o.cabeca.p); poe(T, coroa(luz, 0), x + q[0], y - sobe + q[1]); } if (c0 > 0 && c0 < 1) { const q = c0 * c0; poe(T, coroa(luz, floor(s * 9) % 4), x, y - sobe - 94 - 70 * (1 - q)); }
      }
    },
    gente: k => { const s = k * 2.4; return { anim: 'gl-nivel', dy: -round(14 * sv((s - .5) / .7) * (1 - sv((s - 2.15) / .25))) }; },
  },
  gente: () => ({ anim: 'gl-festa' }),
};
// barra de ouro com o número gravado: sobe do chão levando a pessoa
function barra(T, x, y, alt, txt, s) {
  const g = [...txt].map(c => amplia(glifo(c, 1) || glifo(c))), nw = g.reduce((a, b) => a + b[0].length + 2, -2), W = max(27, nw / 2 + 12), H = 22, X = round(x), top = y - alt - 1, br = ((s - 1.35) / .7) * (W * 2 + 30) - W - 15;
  for (let j = 0; j < 5; j++) { const q = W - 7 + j * .9; for (let i = -q; i < q; i++) T.px(X + i, top - 3 + j, j === 0 || abs(i) > q - 1.5 ? OURO[0] : (i + j * 2) % 40 < 5 ? OURO[6] : OURO[5]); }
  for (let j = 0; j < H; j++) { const Y = top + 2 + j; if (Y > y + 9) break; const q = W - 2 + j * .22, v = j / H; for (let i = -round(q); i < q; i++) { const e = abs(i) > q - 1.6; let c = e ? OURO[0] : j < 1 ? OURO[6] : v < .3 ? OURO[5] : v < .5 ? OURO[4] : v < .56 ? OURO[1] : v < .76 ? OURO[3] : v < .94 ? OURO[4] : OURO[7]; if (!e && i < -q + 4) c = OURO[6]; if (!e && i > q - 4) c = OURO[2]; const d = i + j * .5 - br; if (!e && d > 0 && d < 5) c = '#ffffff'; T.px(X + i, Y, c); } }
  let cx = X - floor(nw / 2); const y0 = top + 5; for (const m of g) { const ls = m.filter(l => l.some(Boolean)); ls.forEach((l, j) => l.forEach((v, i) => { if (v && y0 + j < y + 8) { T.px(cx + i, y0 + j, j && ls[j - 1][i] ? '#74304a' : '#4a1a36'); if (!(ls[j + 1] && ls[j + 1][i])) T.px(cx + i, y0 + j + 1, '#fff8d0'); } })); cx += m[0].length + 2; }
}

// ---------- Cartão Black & Gold: filete fino de ouro e o dragão espiando num canto
const DR = ['......kk..kk......', '.....kck.kck......', '..k..kak.kakk.....', '.kvkkaaakaaavk....', '.kvvaaaaaaaavvk...', '..kaaaaaaaaaakvk..', '.kaawKaaaawKakvvk.', '.kaaKEaaaaKEaakvk.', '.kaaKKaaaaKKaakk..', '.kapaabbbbaapak...', '..kabbKbbKbbak....', '...kbbbbbbbbk.....', '....kkbkkbkk......', '..kkaakkkkaakk....', '.kaacak..kacaak...', '.kkkkkk..kkkkkk...'];
const cartao = {
  borda: 5,
  pinta(T, x, y, w, h, t = 0) {
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const d = min(i, j, w - 1 - i, h - 1 - j); if (d > 4 || min(i, w - 1 - i) + min(j, h - 1 - j) < 3) continue; T.px(x + i, y + j, d === 4 ? '#c8892f' : d ? '#f2c45a' : '#4a2f5c'); }
    T.mapa(x - 2, y - 4, t % 5 < .16 ? DR.map(l => l.replace(/[wE]/g, 'a')) : DR, { k: '#4a1a36', c: '#fff3d8', a: '#f2b233', b: '#ffeebc', v: '#7a2f6b', K: '#3a1238', w: '#ffffff', E: '#5ccfc4', p: '#ff8a5a' });
  },
};

export default { 'gl-pose': pose, 'gl-aura': { atras: pena }, 'gl-entrada': entrada, 'gl-festa': festa, 'gl-cartao': cartao };
