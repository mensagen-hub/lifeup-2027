// Capivara zen, com a laranja na cabeça. Nada é urgente.
import { pet, pico, trecho, suave, filho, BASES } from './_kit.js';
const { sin, abs, PI } = Math;
export function desenhaCapivara(c, m, e, p, o = {}) {
  const K = c.mat('#bb7d4c'), E = c.mat('#8f5638'), D = c.mat('#8f5638', 'normal', { teto: 2 }), [a, b, z] = m.cab, f = m.foc;
  c.pernas({ mat: K, pata: E, coxa: 1 }); c.tronco({ mat: K, pinta: (u, v, i) => ((i * 7919) % 97) < 5 && v > .45 ? D : undefined }); c.pescocao({ mat: K });
  c.orelhas({ mat: E, forma: 'redonda', tam: b * .52, ang: .72, z: -z * .34 });
  // cabeça de tijolo: comprida e reta na frente
  c.cranio({ mat: K }); c.torno(c.cabeca, [[-z * .5, .1, .1, 3.4], [-z * .48, a * .8, b * .7, 3.4], [f[4], f[0], f[1], 3.6], [f[4] + f[2] * .72, f[0] * .98, f[1] * .96, 3.6], [f[4] + f[2], f[0] * .8, f[1] * .78, 3.4], [f[4] + f[2] + .3, .1, .1, 3]], { mat: K, g: 'cab', lados: 20, forte: 9, giro: [PI / 2, 0, 0], pos: [0, f[3], 0], pinta: (u, v) => v > .7 ? E : undefined });
  c.rosto({ y: .3, afasta: .74, nariz: 0, boca: 0, bochecha: '#e08a6a', cor: '#2a1030', iris: '#2a1030', iris2: '#6a3a4a' });
  const N = c.mat('#4a2030', 'chapado'), fz = f[4] + f[2]; const g = m.tam === 'g' ? ['K......K', 'K......K', '........', '...KK...', 'K..KK..K', '.KK..KK.'] : m.tam === 'm' ? ['.K..K.', '.K..K.', '......', 'K.KK.K', '.K..K.'] : ['K..K', '....', 'K..K', '.KK.'];
  c.decalque({ osso: c.cabeca, pos: [0, f[3] + f[1] * .12, fz], sprite: g, mats: { K: N }, em: ['cab'], reto: 1, folga: 12, min: .3 });
  if (o.topo !== 0) (o.topo || laranja)(c, m, e, p);
}
function laranja(c, m, e, p) {
  const L = c.mat('#ff9a30'), V = c.mat('#6fd84f'), P = c.mat('#fff3e2', 'chapado'), [a, b] = m.cab, n = e === 3 ? 3 : 1, r = e === 1 ? 4.4 : e === 2 ? 4.8 : 4.6; void a;
  for (let i = 0; i < n; i++) { const h = filho(c.cabeca, [sin((c.k || 0) * 6.283 + i) * .5 + (p.lx || 0) * (i + 1), b * .86 + r * .8 + i * r * 1.6 + (p.ly || 0) * (1 + i * .5), -1]), q = r * (1 - i * .16); c.bola(h, [0, 0, 0], [q, q * .94, q], { mat: L, g: 'laranja' + i }); c.decalque({ osso: h, pos: [-q * .3, q * .36, q * .8], sprite: ['P'], mats: { P }, em: ['laranja' + i], reto: 1 }); if (i === n - 1) c.mecha(h, [[0, q * .8, 0], [2.4, q + 1.8, .4], [5.6, q + 1.4, .6]], 2, .4, { mat: V, g: 'folha', ref: [0, 1, 0] }); }
}
// passarinho que pousa na subida de nível
function passaro(c, m, k) { const h = filho(c.cabeca, [m.cab[0] * .62 + (1 - k) * 20, m.cab[1] * .9 + 1.6 + (1 - k) * 22, 1]), A = c.mat('#49c8f0'), b = k < .98; c.bola(h, [0, 1.6, 0], [2.8, 2.6, 2.8], { mat: A, g: 'ave' }); c.bola(h, [-1, 4, 1], [2, 2, 2], { mat: A, g: 'ave' }); c.mecha(h, [[-2.6, 4, 1.6], [-4.8, 3.6, 2]], 1, 1, { mat: c.mat('#ffcf4a'), g: 'bico' }); for (const s of [-1, 1]) c.mecha(h, [[s * 1.4, 2.4, 0], [s * 4.6, b ? 5 : 1.4, -1]], 1.6, .4, { mat: c.mat('#2f7fc4'), g: 'aveasa' + s }); c.decalque({ osso: h, pos: [-1.4, 4.2, 3], sprite: ['K'], mats: { K: c.mat('#2a1030', 'chapado') }, em: ['ave'], reto: 1 }); }
export const MEDIDAS = [
  { cab: [7.2, 6.4, 6.8], foc: [5.6, 4.6, 4.6, -1.2, 5.2], comp: 6.6, rq: 6, rp: 5.4, pf: 4.6, pt: 3.6, rm: 1.9, pata: 2, alto: 7.4, avanco: 3, tam: 'p', sobe: .5 },
  { cab: [9, 8, 8.4], foc: [7, 5.8, 6, -1.6, 6.6], comp: 10, rq: 8, rp: 7.2, pf: 6.6, pt: 5, rm: 2.3, pata: 2.5, alto: 9.4, avanco: 4, tam: 'm', sobe: .5 },
  { cab: [10.6, 9.4, 10], foc: [8.4, 6.8, 7, -1.8, 8], comp: 13, rq: 10, rp: 9, pf: 9, pt: 6.6, rm: 2.8, pata: 3, alto: 11, avanco: 5, tam: 'g', sobe: .5 }];
const calmo = p => { p.olho = 'fecha'; return p; };
export default pet({
  id: 'capivara', nome: 'Capivara zen', jeito: 'Nada é urgente. Todo mundo gosta.', tipo: 'quadrupede', medidas: MEDIDAS, brilho: '#ff9a30',
  desenha(c, m, e, p) { desenhaCapivara(c, m, e, p); if (p.ave != null) passaro(c, m, p.ave); },
  anims: {
    parado: { fps: 6, f: (k, m, q, p) => calmo(p) },
    anda: { fps: 7, f: (k, m, q, p) => { p.rol *= .4; p.pulo *= .4; p.c[2] = 0; return calmo(p); } },
    carinho: { n: 24, fps: 10, f: (k, m, q, p) => { const a = suave(trecho(k, .05, .5)) * (1 - suave(trecho(k, .86, 1))); p.TE = [m.rq * .98, 0, p.q[2] + m.rq * .95]; p.olho = 'feliz'; p.c = [0, 0, .1 + a * .5]; p.co[0] = a * m.rq * .5; p.rol = -a * .55; p.lx = 0; return p; } },
    festa: { n: 16, fps: 12, f: (k, m) => { const p = calmo({ ...BASES.senta(m) }), j = abs(sin(k * PI * 2)); p.ly = j * 9; p.lx = 0; p.co[1] -= j < .2 ? .8 : 0; p.olho = 'aberto|fecha'; return p; } },
    nivel: { n: 24, fps: 12, f: (k, m) => { const p = calmo({ ...BASES.senta(m) }); p.ave = suave(trecho(k, .05, .5)); p.co[1] -= pico(k, .46, .6) * 1.2; if (k > .55 && k < .8) p.olho = 'feliz'; return p; } },
  },
  gesto: { cada: 17, n: 14, fps: 7, f: (k, m, q, p) => { p.olho = k > .2 && k < .8 ? 'aberto|fecha' : 'fecha'; p.lx = sin(k * PI * 4) * 1; return p; } },
});
