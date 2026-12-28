// Rascunho: o primeiro desenho da Upa, que saiu do caderno. A mesma anatomia dela, com outra tinta: cada estágio está um pouco mais terminado.
import { pet, filho, rot, pico, onda } from '../../boneco/pets/_kit.js';
import { MEDIDAS, desenhaUpa } from '../../boneco/pets/caramelo.js';
import { TIPOS } from '../../boneco/materiais.js';
import { C, holo, risca, estrela, folha } from './lapis.js';
const { sin, cos, abs, floor, round, PI, min, max } = Math, TAU = PI * 2;
const lista = l => l.map(h => { const n = parseInt(h.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; });
// nanquim: papel limpo, contorno firme, uma sombra só
TIPOS['pz-nanquim'] = () => ({ r: lista(['#2b1c5a', '#8fa6e4', '#c9d6f6', '#fff9ee', '#ffffff', '#ffffff']), lim: [-.62, -.16, .7, .96] });
const PELO = '#eb9b48', CLARO = '#ffeccc', ORELHA = '#b0592f';
// troca a tinta que a Upa pede pela tinta do estágio
function tinta(c, e, a) {
  const de = c.mat, brilha = a === 'nivel', cor = 0;
  c.mat = (h, tipo, o) => {
    if (brilha && [PELO, ORELHA].includes(h)) return de.call(c, h === PELO ? 'C' : 'R', 'pz-holo' + (h === PELO ? 'C' : 'R'), o); if (e === 3) return de.call(c, h, tipo, o);
    if (tipo === 'chapado') { if (['#2c1030', '#5a2436', '#a8502f'].includes(h)) return de.call(c, e === 1 ? C.risco : '#2b1c5a', 'chapado'); if (h === '#f58a62') return de.call(c, cor ? h : '#b4ccf8', 'chapado'); if (h === '#fff6e4') return de.call(c, e === 1 ? '#dce8ff' : C.sol, 'chapado'); if (h[1] === 'f' && h[2] === 'f') return de.call(c, h, tipo, o); return de.call(c, e === 1 ? '#8fb0f0' : h, 'chapado'); }
    if (h === '#ff5b52' || h === '#25aeaa' || h === '#fff3e2') return e === 1 ? de.call(c, 'l', 'pz-lapis') : de.call(c, h, tipo, o);
    if (cor && [PELO, CLARO, ORELHA].includes(h)) return de.call(c, h, tipo, o);
    if (h === ORELHA) return e === 1 ? de.call(c, 'l', 'pz-lapis', { lim: [.1, .5, .9, 1] }) : de.call(c, '#b4ccf8', 'normal'); return de.call(c, 'l', e === 1 ? 'pz-lapis' : 'pz-nanquim');
  };
  return () => { delete c.mat; };
}
const desenha = (c, m, e, p) => {
  const afago = c.anim === 'carinho'; c.mats = [c.mat(PELO), c.mat(CLARO), c.mat(ORELHA)]; const volta = tinta(c, e, c.anim), cr = c.cranio, pe = c.pernas, tr = c.tronco, az = c.mat(e === 1 ? '#8fb0f0' : '#c4d4f8', 'chapado'), H = folha(c);
  // linhas de construção no rosto; no estágio pronto, a faixa de brilho corre pelo pelo
  const faixa = (u, v, i, P) => { const B = P.base, q = B.nx[i] * .8 + B.ny[i] * .5 - sin(c.giro) * .4; return q > .3 && q < .46 && B.nz[i] > .1 ? H(u, v, 1.3) : undefined; };
  c.cranio = o => { const f = o.pinta; cr.call(c, { ...o, ...(afago && e < 3 && { mat: c.mats[0], focinho: c.mats[1] }), pinta: (u, v, i, P) => { let r = f?.(u, v, i, P); if (r !== undefined && afago && e < 3) r = c.mats[1]; if (e === 3) return r ?? faixa(u, v, i, P); if (e === 1 && c.anim !== 'carinho') { const l = P.local(i, c.cabeca); if (l[2] > 0 && (abs(l[0]) < .5 && l[1] > m.cab[1] * .1 || abs(l[1] - m.cab[1] * .08) < .5)) return az; } return r; } }); };
  const or = c.orelhas; c.orelhas = o => or.call(c, afago && e < 3 ? { ...o, mat: c.mats[2] } : o);
  c.tronco = o => { const f = o.pinta; tr.call(c, { ...o, pinta: (u, v, i, P) => f?.(u, v, i, P) ?? (e === 3 ? faixa(u, v, i, P) : undefined) }); };
  // falta uma pata: ele mesmo termina, de tempos em tempos
  const k = c.anim === 'gesto' ? min(1, c.k * 2.4) : ['festa', 'nivel', 'carinho'].includes(c.anim) ? 1 : 0; c.pernas = o => { if (e > 1 || k >= 1) return pe.call(c, o); pe.call(c, { ...o, so: ['TE', 'TD', 'FE'] }); const l = c.membro.FD, P = [l.topo, l.junta, [l.pe[0], l.pe[1] + 1.6, l.pe[2]]], n = 7; for (let i = 0; i < n; i++) { const v = i / (n - 1), a = v < .5 ? 0 : 1, w = v * 2 - a, q = [0, 1, 2].map(j => P[a][j] + (P[a + 1][j] - P[a][j]) * w); if (v <= k) c.bola({ R: c.raiz.R, p: q }, [0, 0, 0], v > .9 ? [2.4, 1.7, 2.8] : [1.9, 1.9, 1.9], { mat: o.mat, g: 'pernaFD' }); else if (i & 1) c.bola({ R: c.raiz.R, p: q }, [0, 0, 0], [.6, .6, .6], { mat: c.mat('#a8502f', 'chapado'), g: 'ponto' + i, semLinha: 1 }); } };
  // orelha trocada: a que na Upa cai, nele fica de pé
  const cai = p.oE; p.oE = c.anim === 'dorme' ? cai : max(.92, cai ?? 0) - abs(p.orb || 0) * .04;
  desenhaUpa(c, m, e, p, e === 1 ? { veste: () => {} } : {}); delete c.cranio; delete c.orelhas; delete c.tronco; delete c.pernas; volta();
  if (c.anim === 'dorme') { const r = m.rq * 2.4, z = m.comp * .2; c.placa({ R: rot(-PI / 2, 0, 0), p: [0, .3, z] }, [[-r * 1.5, -r], [r * 1.5, -r], [r * 1.5, r * .7], [r * 1.2, r], [-r * 1.5, r]], .5, { mat: c.mat(C.papel, 'chapado'), g: 'papel', semLinha: 1 }); }
  // na boca, o lápis dele
  if (c.anim === 'gesto' && e < 3) { const f = m.foc, b = filho(c.cabeca, [0, f[3] - f[1] * .5, f[4] + f[2] * .8], rot(.1, 0, -.12)); c.tubo(b, [[-9, 0, 0], [8, 0, 0], [11, 0, 0]], [[0, .1], [.01, 1.3], [.84, 1.3], [1, .1]], { mat: c.mat(C.sol), g: 'lapis', lados: 6, pinta: (u, v) => v < .12 ? c.mat('#ff7fa0') : v > .94 ? c.mat(C.risco, 'chapado') : v > .84 ? c.mat('#ffe2bc') : undefined }); }
};
// margem de papel em volta do recorte
const margens = new WeakMap(), margem = g => { let r = margens.get(g); if (r) return r; const w = g.w + 4, h = g.h + 4, p = new Uint8Array(w * h); for (let y = 0; y < g.h; y++) for (let x = 0; x < g.w; x++) if (g.p[y * g.w + x]) for (let j = 0; j < 5; j++) for (let i = 0; i < 5; i++) if (abs(i - 2) + abs(j - 2) < 3) p[(y + j) * w + x + i] = 1; r = { w, h, p }; margens.set(g, r); return r; };
const elipse = (T, x, y, rx, ry, gi, f) => { const n = round((rx + ry) * 2.4); for (let i = 0; i < n; i++) { const a = i / n * TAU; const X = cos(a) * rx, Y = sin(a) * ry; f(round(x + X * cos(gi) - Y * sin(gi)), round(y + X * sin(gi) + Y * cos(gi)), i / n); } };
const OSSO = [[[1, 3], [3, 1], [5, 3], [11, 3], [13, 1], [15, 3], [14, 5], [15, 7], [13, 9], [11, 7], [5, 7], [3, 9], [1, 7], [2, 5], [1, 3]]];
export default pet({
  id: 'pz-rascunho', nome: 'Rascunho', jeito: 'Animado e meio confuso. Ainda estava sendo decidido.', tipo: 'quadrupede', medidas: MEDIDAS, desenha, brilho: '#9be3f0', amor: '#ff8fb8',
  anims: {
    anda: { n: 4, fps: 4, f: (k, m, q, p) => { p.boca = 'lingua'; p.pulo = q & 1 ? 2 : 0; return p; } },
    dorme: { n: 12, fps: 4, f: (k, m, q, p) => { const r = onda(k); p.est = -.34 + r * .05; p.co[1] -= 1; return p; } },
    festa: { n: 12, fps: 12, f: (k, m, q, p) => { p.est = (p.est || 0) + .06; return p; } },
  },
  gesto: { cada: 11, n: 24, fps: 8, f: (k, m, q, p) => { p.c = [.16 - pico(k, .5, 1) * .3, 0, k < .5 ? .14 + sin(k * TAU * 6) * .1 : -.1]; p.olho = k < .5 ? 'aberto' : 'feliz'; p.r[0] += sin(k * TAU * 6) * .6; return p; } },
  atras(T, x, y, { anim, t, estagio: e, g }) {
    const M = margem(g), X = x + g.x - 2, Y = y + g.y - 2; if (e < 3) for (let j = 0; j < M.h; j++) for (let i = 0; i < M.w; i++) if (M.p[j * M.w + i]) T.px(X + i, Y + j, j > M.h - 4 ? '#e2cfd8' : C.papel);
    if (e < 3 || !T.vela) return; // as linhas de construção viraram aura
    const cx = x, cy = y + g.y * .62, r = max(g.w, -g.y) * .5; for (const [rx, ry, gi, v] of [[r + 9, r + 3, .3, .5], [r + 5, r + 12, -.5, -.4]]) elipse(T, cx, cy, rx, ry, gi + sin(t * .5) * .12, (a, b, f) => { const q = holo(f * 2 + t * v); if ((f * 40 + t * 3 | 0) % 5) { T.px(a, b, q); T.vela(a, b + 1, q, .4); T.vela(a + 1, b, q, .3); } });
  },
  frente(T, x, y, { anim, t, estagio: e, g }) {
    if (!T.vela) return; if (e === 3 && t % 3.1 < .5) estrela(T, x + g.x + g.w * (.3 + (t / 3.1 | 0) % 3 * .2), y + g.y + 8, t % 3.1 < .25 ? 4 : 2, '#ffffff', C.ciano);
    // sonha a lápis com um osso
    if (anim === 'dorme') { const k = t % 5, a = x - 22, b = y + g.y - 22; if (k < 4.4) { risca(OSSO, min(1, k / 1.6), (i, j) => { T.px(a + i, b + j, C.claro); T.vela(a + i, b + j + 1, C.lapis, .6); }); T.px(a + 16, b + 13, C.claro); T.ret(a + 18, b + 16, 2, 2, C.claro); } }
  },
  // arte da volta: desenhou a pessoa, com seis dedos e muito carinho
  arte(T, x, y, t, op, r) { folhaPessoa(T, round(x) - 74, round(y) - 74, min(1, t / 2.4)); r.pinta(T, x + 22, y, { ...op, anim: 'festa', t }); },
});
function folhaPessoa(T, x, y, k) {
  for (let j = 0; j < 72; j++) for (let i = 0; i < 54; i++) { if (i + (71 - j) < 9 && 0) continue; T.px(x + i, y + j, i === 0 || j === 0 || i === 53 || j === 71 ? C.fundo : i + j > 112 ? '#d8c4d4' : C.papel); } for (const i of [14, 26, 38]) T.ret(x + i - 1, y + 3, 3, 3, C.fundo);
  const L = [[[27, 12], [20, 14], [17, 21], [20, 28], [27, 30], [34, 28], [37, 21], [34, 14], [27, 12]], [[18, 17], [17, 11], [22, 13], [24, 8], [28, 12], [32, 8], [34, 13], [38, 12], [36, 18]], [[23, 20], [23, 22]], [[31, 20], [31, 22]], [[22, 25], [25, 27], [29, 27], [32, 25]], [[22, 32], [20, 48], [34, 48], [32, 32], [22, 32]], [[23, 48], [22, 60], [18, 60]], [[31, 48], [32, 60], [36, 60]], [[22, 35], [13, 42]], [[13, 42], [8, 40]], [[13, 42], [7, 43]], [[13, 42], [8, 46]], [[13, 42], [11, 47]], [[13, 42], [14, 47]], [[13, 42], [10, 38]], [[32, 35], [42, 30]], [[42, 30], [47, 26]], [[42, 30], [48, 29]], [[42, 30], [48, 32]], [[42, 30], [46, 35]], [[42, 30], [42, 24]], [[42, 30], [45, 24]]], cor = [[[27, 37], [24, 34], [22, 37], [27, 43], [32, 37], [30, 34], [27, 37]]];
  risca(L, k, (a, b) => { T.px(x + a, y + b, C.risco); T.vela(x + a + 1, y + b, C.lapis, .45); }); if (k > .98) { risca(cor, 1, (a, b) => { T.ret(x + a, y + b, 2, 2, '#ff5b6a'); }); for (let j = 36; j < 42; j++) for (let i = 24; i < 31; i++) if (abs(i - 27) + max(0, j - 38) < 4) T.px(x + i, y + j, '#ff8f9a'); T.mapa(x + 12, y + 63, ['#.#.##..#.', '#.#.#.#.#.#', '#.#.##..###', '###.#...#.#'], { '#': C.lapis }); }
}
