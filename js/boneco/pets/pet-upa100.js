// Upa de Medalha: cem dias de missão, coleira de medalhinhas e capa com o 100 bordado.
import { pet, vai, meio } from './_kit.js';
import { MEDIDAS, ANIMS, ficha, desenhaUpa } from './caramelo.js';
const { sin, cos, PI, max } = Math;
const CEM = { p: ['A.AAA', 'A.A.A', 'A.AAA'], m: ['A.AAA.AAA', 'A.A.A.A.A', 'A.A.A.A.A', 'A.AAA.AAA'], g: ['.A.AAA.AAA', 'AA.A.A.A.A', '.A.A.A.A.A', '.A.A.A.A.A', '.A.AAA.AAA'] };
function veste(c, m, e, p) {
  const V = c.mat('#54309a'), O = c.mat('#ffcf4a', 'ouro'), Y = c.mat('#ffcf4a'), k = (c.k || 0) * PI * 2, mexe = { festa: 1.6, nivel: 1.6, carinho: 1.2, anda: 1, dorme: 0 }[c.anim] ?? .7;
  c.coleira({ mat: V, r: (m.rp * .72) + 1.8 }); const r = m.rp * .72 + 3, q = meio(c.peito.p, c.cabeca.p, .24), n = e + 2; for (let i = 0; i < n; i++) { const a = (i / (n - 1) - .5) * 2.1, b = sin(k * 2 + i * 1.7) * .7 * mexe, P = vai({ R: c.raiz.R, p: q }, [sin(a) * (r + .8) + b, -2.6 - e * .5 - cos(a) * e * .9, cos(a) * (r + 1.6)]); c.bola({ R: c.raiz.R, p: P }, [0, 0, 0], [1.5 + e * .36, 1.5 + e * .36, 1], { mat: O, g: 'medalha' + (i & 1) }); }
  // capa curta presa no pescoço, caída sobre as costas
  const R = c.peito.R, up = [R[1], R[4], R[7]], tras = [-R[2], -R[5], -R[8]], L = m.comp + m.rq * .8, w = m.rp * 1.15, f = (u, v) => { const s = 1 - v, x = u * 2 * w * (.72 + s * .5), h = (m.rp + 1.5) * (1 - u * u * 1.7) + s * (m.rq - m.rp + 1.4) + sin(u * 9 + k) * .5 * s; const b = [c.peito.p[0] + up[0] * h + tras[0] * (s * L - m.rp * .2), c.peito.p[1] + up[1] * h + tras[1] * (s * L - m.rp * .2), c.peito.p[2] + up[2] * h + tras[2] * (s * L - m.rp * .2)]; return [b[0] + R[0] * x, max(.8, b[1] + R[3] * x), b[2] + R[6] * x]; };
  c.pano(null, f, 8, 10, { mat: V, g: 'capa', pinta: (u, v) => v < .1 || u < -.44 || u > .44 ? Y : undefined }); const F = f(0, .42); c.decalque({ osso: { R, p: F }, pos: [0, 0, 0], n: [0, 1, 0], tan: [-1, 0, 0], bit: [0, 0, 1], sprite: CEM[m.tam], mats: { A: Y }, em: ['capa'], folga: 9, min: .1 });
}
export default pet({ id: 'pet-upa100', nome: 'Upa de Medalha', jeito: 'As medalhas tilintam quando ela abana o rabo.', tipo: 'quadrupede', medidas: MEDIDAS, anims: ANIMS, gesto: ficha.gesto, desenha: (c, m, e, p) => desenhaUpa(c, m, e, p, { veste }),
  frente(T, x, y, { t, anim, g }) { if (anim === 'dorme') return; const k = t % 2.2; if (k < .3) { const X = Math.round(x + g.x + g.w * .52), Y = Math.round(y + g.y + g.h * .66), s = k > .1 && k < .2 ? 2 : 1; for (let i = -s; i <= s; i++) for (const [a, b] of [[i, 0], [0, i]]) { const P = X + a, Q = Y + b; if (P >= 0 && Q >= 0 && P < T.w && Q < T.h) T.p[Q * T.w + P] = 0xffffffff; } } } });
