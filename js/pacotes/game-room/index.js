// Game Room: letreiro e capa (a capa busca o resto só quando alguém pede). Blocos de 4 px, uma cor por fileira. A cada 7 s um único bloco cai e encaixa.
import { Tela, lim } from '../../mundo/tela.js';
const K = '#2C1560', L = { G: ['xxxx', 'x...', 'x.xx', 'x..x', 'xxxx'], A: ['xxxx', 'x..x', 'xxxx', 'x..x', 'x..x'], M: ['xxxxx', 'x.x.x', 'x.x.x', 'x...x', 'x...x'], E: ['xxxx', 'x...', 'xxx.', 'x...', 'xxxx'], R: ['xxxx', 'x..x', 'xxx.', 'x.x.', 'x..x'], O: ['xxxx', 'x..x', 'x..x', 'x..x', 'xxxx'] };
const COR = [['#FF8FB4', '#ffc4d6', '#c95a86'], ['#FFA24A', '#ffcf94', '#c96a2c'], ['#FFD070', '#fff0b8', '#cf9a40'], ['#8FE3B8', '#c8f6dc', '#4fae88'], ['#A98BFF', '#d3c4ff', '#6c4fc8']], B = 4, H = 44;
const bloco = (T, x, y, [a, b, c]) => { T.ret(x, y, B, B, a); T.ret(x, y, B, 1, b); T.px(x, y + 1, b).px(x, y + 2, b); T.ret(x, y + B - 1, B, 1, c); T.px(x + B - 1, y + 1, c).px(x + B - 1, y + 2, c); };
const casas = []; { ['GAME', 'ROOM'].forEach((p, f) => { let x = 0; for (const l of p) { L[l].forEach((r, j) => [...r].forEach((q, i) => { if (q === 'x') casas.push([x + i, j, f]); })); x += L[l][0].length + 1; } }); }
let base; const PX = i => 2 + i * B, PY = (j, f) => 1 + f * 21 + j * B;
const LARG = Math.max(...casas.map(c => c[0])) + 1;
function monta() { const T = new Tela(LARG * B + 5, H), c = casas.filter(q => !(q[0] === LARG - 1 && q[1] === 0 && q[2] === 0)); for (const [i, j, f] of casas) T.ret(PX(i) - 1, PY(j, f) - 1, B + 2, B + 3, K); for (const [i, j, f] of c) bloco(T, PX(i), PY(j, f), COR[j]); return T; }
function logo(T, x, y, t = 0) { x = Math.round(x); y = Math.round(y); T.cola(base ||= monta(), x, y); const r = t % 7, i = LARG - 1; const v = r < 5.6 ? 1 : lim((r - 6) / .6, 0, 1), some = r > 5.6 && r < 6; if (some) return; bloco(T, x + PX(i), y + PY(0, 0) - Math.round((1 - v * v) * 20 / B) * B, COR[0]); }
export default { id: 'game-room', logo, tamanhoLogo: [LARG * B + 5, H], capa: async (w, h, op) => (await import('./capa.js')).default(w, h, op) };
