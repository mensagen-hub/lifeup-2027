// O que roupas, pet e extras do Passe 2027 dividem: cores, o céu da hora, tecidos, forno 3D e letra de letreiro.
import { TIPOS } from '../../boneco/materiais.js';
import { rampa } from '../../boneco/cor.js';
import { Palco, rot, gira } from '../../boneco/motor.js';
import { Corpo } from '../../boneco/corpo.js';
import { pose } from '../../boneco/poses.js';
import { Tela, bayer } from '../../mundo/tela.js';
import '../../boneco/brilhos.js';
const { sin, cos, floor, max, min, round } = Math;
export const TINTA = '#3a1a5c', CREME = '#fff3e2', SOL = '#ffcf4a', PESSEGO = '#ffa57a', AGUA = '#1b8f96', BANCO = '#6a46ad', CORAL = '#ff5b52', AGUA2 = '#25aeaa', PELO = '#f08a4b', PAU = '#8f4a4a';
// as seis em nove faixas duras, de cima para baixo
export const SEIS = ['#4b3a9c', '#6c429f', '#8f4b9b', '#b55590', '#d9647f', '#f07c6b', '#fa9a60', '#ffb95f', '#ffd670'];
// que céu está fazendo. RELOGIO.h fixa a hora (usado na capa e nas folhas de prova)
export const RELOGIO = { h: null };
export const agora = () => RELOGIO.h ?? new Date().getHours(), ceuDe = h => h < 5 || h >= 19 ? 'noite' : h < 11 ? 'manha' : h < 16 ? 'tarde' : 'seis';
// tecidos foscos: felpa (passagem macia), malha e cetim de faixa limpa
Object.assign(TIPOS, { psfe: c => ({ r: rampa(c, { contraste: 1.02 }), lim: [-.62, -.16, .52, .92] }), psce: c => ({ r: rampa(c, { contraste: 1.16 }), lim: [-.5, .02, .7, .93] }), psbo: c => ({ r: rampa(c, { contraste: 1.24 }), lim: [-.4, .04, .8, .95] }) });
// letra de carimbo: 3 x 5 (M e N com 5 e 4)
const L3 = { A: '.#.#.####.##.#', B: '##.#.###.#.###.', C: '.###..#..#...##', D: '##.#.##.##.###.', E: '####..##.#..###', F: '####..##.#..#..', G: '.###..#.##.#.##', H: '#.##.####.##.#', I: '#####', J: '..#..#..##.#.#.', K: '#.##.###.#.##.#', L: '#..#..#..#..###', O: '.#.#.##.##.#.#.', P: '##.#.###.#..#..', R: '##.#.###.#.##.#', S: '.###...#...###.', T: '###.#..#..#..#.', U: '#.##.##.##.####', V: '#.##.##.##.#.#.', X: '#.##.#.#.#.##.#', Z: '###..#.#.#..###', 0: '####.##.##.####', 1: '.#.##..#..#.###', 2: '##...#.#.#..###', 3: '##...#.#...###.', 4: '#.##.####..#..#', 5: '####..##...###.', 6: '.###..####.####', 7: '###..#.#..#..#.', 8: '####.#####.####', 9: '####.####..###.', M: '#...###.###.#.##...##...#', N: '#..###.##.###..##..#', ' ': '..........' };
L3.A = '.#.#.#####.##.#'; L3.H = '#.##.#####.##.#'; export const letra = ch => { const s = L3[ch] || L3[' '], n = s.length / 5; return Array.from({ length: 5 }, (_, j) => s.slice(j * n, j * n + n)); };
export const palavra = (s, C = '#') => { const g = [...s].map(letra); return Array.from({ length: 5 }, (_, j) => g.map(l => l[j]).join('.').replace(/#/g, C)); };

// ---------- forno: monta(c) em 3D vira imagem com os pés em (x, y); guarda por nome e luz
const fornos = new Map(), assados = new WeakMap();
export function forno(w, h, x, y, { giro = 0, inc = .15, esc = 1, luz, t = 0 } = {}, monta) {
  const k = [w, h, x, y].join(); let P = fornos.get(k); if (!P) { if (fornos.size > 12) fornos.clear(); fornos.set(k, P = new Palco(w, h, x, y)); }
  P.inc = inc; P.esc = esc; P.aperta = P.touca = null; P.limpa(); const c = new Corpo({ corpo: 1, pele: 3, rosto: 0, acess: [] }); c.P = P; c.t = t; c.quadro = 0; c.bal = [0, 0, 0]; c.raiz = { R: rot(0, giro, 0), p: [0, 0, 0] }; monta(c);
  const im = new Tela(w, h); im.p.set(P.pinta(luz, c.M.l, t)); return apara(im, x, y);
}
export function apara(g, px, py) {
  let a = g.w, b = -1, c = g.h, d = -1; for (let y = 0, i = 0; y < g.h; y++) for (let x = 0; x < g.w; x++, i++) if (g.p[i]) { if (x < a) a = x; if (x > b) b = x; if (y < c) c = y; if (y > d) d = y; }
  if (b < a) return Object.assign(new Tela(1, 1), { x: 0, y: 0 }); const r = g.pedaco(a, c, b - a + 1, d - c + 1); r.x = a - px; r.y = c - py; return r;
}
export function assa(nome, luz, giro, w, h, x, y, monta, op) { let m = assados.get(luz); if (!m) assados.set(luz, m = new Map()); const k = nome + '|' + giro + '|' + (op ? JSON.stringify(op) : ''); let g = m.get(k); if (!g) { if (m.size > 160) m.clear(); m.set(k, g = forno(w, h, x, y, { giro, luz, ...op }, monta)); } return g; }
export const poe = (T, g, x, y, op) => T.cola(g, round(x) + g.x, round(y) + g.y, op);

// ---------- esqueleto fora do quadro: diz onde está a mão, a cabeça e o ombro
const SEM = { sombra() {} }, CP = cos(.15), SP = sin(.15), memo = new WeakMap();
export function ossos(b, op = {}) {
  const k = [op.anim, op.quadro, round((op.giro || 0) * 40)].join(), m = memo.get(b); if (m?.k === k) return m.c;
  const p = op.pose && typeof op.pose === 'object' ? op.pose : pose(op.anim || 'parado', op.quadro | 0), c = m?.c || new Corpo(b.v); c.v = b.v; c.med = b.med; c.esqueleto(SEM, p, { giro: (op.giro || 0) + (p.vira || 0), pos: [p.dx || 0, 0, 0] }); c.tela = q => [q[0], -2 - (q[1] * CP - q[2] * SP), q[1] * SP + q[2] * CP]; memo.set(b, { k, c }); return c;
}
export { rot, gira, Tela, bayer };
