// Luz do mundo: que hora é, que céu está fazendo e como isso pinta parede, chão e gente.
import { rgb, junta, mistura, bayer, cor } from './tela.js';

const CEUS = {
  manha: ['#7fa6e2', '#9dbbe8', '#c3c9ea', '#eccfdc', '#ffcdb4', '#ffdca8', '#fff0c8'],
  tarde: ['#3e8fdc', '#58a8e8', '#7cc2f0', '#a6d8f4', '#cdeaf8', '#e8f6fa'],
  seis: ['#4b3a9c', '#6a46ad', '#9450b0', '#c65a9e', '#ee6f82', '#ff8f66', '#ffb45c', '#ffd670', '#ffe99a'],
  noite: ['#1c1650', '#281f68', '#382b84', '#4e399c', '#6b4bb0', '#8c60bc'],
  chuva: ['#55659a', '#6878a8', '#808db6', '#9aa4c4', '#b4b8d0'],
  temporal: ['#1d1a4a', '#29275e', '#383674', '#4b4888', '#605a98'],
};
const NUVENS = { // sombra, meia, luz, brilho
  manha: ['#a8b0dc', '#d3c6e2', '#ffdcd0', '#fff6e0'], tarde: ['#9cc0e4', '#c8def2', '#f2f8fc', '#ffffff'], seis: ['#c95f9c', '#f07d86', '#ffa877', '#ffd98a'], noite: ['#33277a', '#463690', '#5f4aa8', '#8a70c4'], chuva: ['#5c6796', '#7480aa', '#929bbe', '#b2b8d2'], temporal: ['#25215a', '#34306e', '#474284', '#625c9e'],
};
const CIDADES = { // corpo, lado, beira acesa, janela acesa, janela apagada
  manha: ['#8f9ccc', '#7a86bc', '#ffd9c0', '#fff0c0', '#7684bc'], tarde: ['#86a8d4', '#6e92c4', '#f4fbff', '#dff2ff', '#6488bc'], seis: ['#8c3f86', '#6d3684', '#f2805f', '#ffcf6b', '#75398a'], noite: ['#2c2268', '#221a58', '#5a48a4', '#ffd070', '#241c5e'], chuva: ['#5a6696', '#4c5786', '#8c96ba', '#ffdf9a', '#4a5584'], temporal: ['#25205a', '#1d184c', '#443e84', '#ffd070', '#1f1a52'],
};
// multiplicador e soma por canal: sombra, meia-luz, sol (ou luar), lâmpada
const BANHO = {
  manha: [[.72, .7, .9, 16, 20, 40], [.9, .84, .92, 18, 18, 24], [.98, .9, .74, 52, 36, 16]],
  tarde: [[.76, .78, .92, 20, 22, 34], [.94, .94, .96, 16, 16, 18], [1, .98, .86, 44, 42, 30]],
  seis: [[.52, .42, .66, 24, 10, 44], [.74, .56, .7, 26, 14, 36], [.92, .84, .56, 62, 34, 14]],
  noite: [[.34, .32, .62, 16, 12, 46], [.44, .42, .76, 20, 16, 54], [.54, .6, .78, 32, 36, 58]],
  chuva: [[.52, .54, .74, 16, 20, 38], [.68, .7, .86, 20, 22, 36], [.74, .78, .9, 26, 28, 40]],
  temporal: [[.34, .34, .62, 16, 14, 44], [.44, .45, .74, 20, 18, 50], [.5, .54, .84, 24, 28, 60]],
};
const LAMPADA = [.96, .74, .5, 42, 20, 4];
// luz que o boneco, o pet e os objetos recebem. sombra = quanto a silhueta escorre no chão por pixel de altura
const GENTE = {
  manha: { ambiente: '#a8a6dc', chave: { cor: '#ffe2c0', dir: [.6, .6, .5], forca: .95 }, aro: { cor: '#fff0d0', dir: [.9, .3, -.3] }, sombra: { cor: '#4a3f86', dx: -.5, dy: .2, forca: .42 } },
  tarde: { ambiente: '#b8bce0', chave: { cor: '#fffaf0', dir: [.35, .85, .45], forca: 1 }, aro: { cor: '#ffffff', dir: [.7, .6, -.3] }, sombra: { cor: '#43407e', dx: -.16, dy: .08, forca: .42 } },
  seis: { ambiente: '#8a70c6', chave: { cor: '#ffc07a', dir: [.7, .5, .5], forca: 1 }, aro: { cor: '#ffe08a', dir: [.9, .4, -.35] }, aro2: { cor: '#7a6ad0', dir: [-.9, .2, -.3] }, sombra: { cor: '#3d1c5e', dx: -.55, dy: .3, forca: .6 } },
  noite: { ambiente: '#5a4ea6', chave: { cor: '#9fb4f0', dir: [.6, .6, .5], forca: .8 }, aro: { cor: '#b8d0ff', dir: [.9, .3, -.3] }, sombra: { cor: '#1a1244', dx: -.3, dy: .16, forca: .5 } },
  chuva: { ambiente: '#8088b8', chave: { cor: '#c8d0e8', dir: [.5, .7, .5], forca: .8 }, aro: { cor: '#dce4f8', dir: [.9, .3, -.3] }, sombra: { cor: '#2c2a5e', dx: -.12, dy: .06, forca: .4 } },
};
GENTE.temporal = GENTE.noite;

export const chove = c => ['chuva', 'tempestade'].includes(c?.clima?.tipo);
export function momento(ctx = {}) { const h = ctx.hora ?? 18, noite = h < 5.3 || h >= 19.3; if (chove(ctx)) return noite || ctx.clima.tipo === 'tempestade' ? 'temporal' : 'chuva'; return noite ? 'noite' : h < 9.5 ? 'manha' : h < 16.6 ? 'tarde' : 'seis'; }
// tinta de luz: três multiplicadores e três somas (r, g, b)
export const tinge = ([a, c, d, e, g, h]) => v => { const [r, s, u] = rgb(v); return junta(r * a + e, s * c + g, u * d + h); };
// tudo que uma cena precisa saber da hora
export function hora(ctx = {}, fixo) {
  const id = fixo || momento(ctx), escuro = id === 'noite' || id === 'temporal', b = BANHO[id], f = tinge;
  return { id, escuro, chuva: id === 'chuva' || id === 'temporal', neve: ctx.clima?.tipo === 'neve', nublado: ['nuvens', 'neblina'].includes(ctx.clima?.tipo), lampada: escuro || id === 'chuva', ceu: CEUS[id], nuvem: NUVENS[id], cidade: CIDADES[id], sombra: f(b[0]), meia: f(b[1]), sol: f(b[2]), lamp: f(LAMPADA), temSol: ['manha', 'tarde', 'seis', 'noite'].includes(id) };
}
export function luzGente(ctx, fixo, extra = {}) { return { ...structuredClone(GENTE[fixo || momento(ctx)]), ...extra }; }

/* Banho: a mesma pintura em cor local vira sombra, meia-luz e sol.
   nivel(x, y) devolve de 0 (sombra) a 1 (meia-luz); sol e lamp são máscaras de 0 a 1 */
export function banha(t, H, { nivel, sol, lamp } = {}) {
  const cache = [new Map(), new Map(), new Map(), new Map()], usa = (k, f, c) => { let v = cache[k].get(c); if (v === undefined) cache[k].set(c, v = f(c)); return v; };
  for (let y = 0, i = 0; y < t.h; y++) for (let x = 0; x < t.w; x++, i++) {
    const c = t.p[i]; if (!c) continue; const d = bayer(x, y);
    if (sol && sol(x, y) > d * .5 + .25) { t.p[i] = usa(2, H.sol, c); continue; }
    const n = nivel ? Math.max(0, Math.min(1, nivel(x, y))) * 3 : 1.5, e = Math.floor(n) + (n % 1 > .32 + .36 * d ? 1 : 0); let v = e <= 0 ? usa(0, H.sombra, c) : e >= 3 ? usa(1, H.meia, c) : mistura(usa(0, H.sombra, c), usa(1, H.meia, c), e / 3);
    if (lamp) { const q = lamp(x, y) * 4; if (q > 0) { const z = Math.min(4, Math.floor(q) + (q % 1 > .32 + .36 * d ? 1 : 0)); if (z) v = mistura(v, usa(3, H.lamp, c), z / 4.4); } }
    t.p[i] = v;
  }
  return t;
}
// sombra projetada da silhueta no chão. pe = pés em coordenadas da imagem; x, y = pés na tela
export function projeta(T, img, pe, x, y, S) {
  const { dx, dy, forca, cor: c } = S, k = cor(c), n = Math.round(Math.min(pe[1], 170) * dy), feito = new Uint8Array(T.w);
  for (let j = -1; j <= n; j++) { const alt = Math.max(0, j / dy), Y = y + j, sy = Math.round(pe[1] - 2 - alt); if (Y < 0 || Y >= T.h || sy < 0) continue; feito.fill(0); const f = j > n * .72 ? (1 - (j - n * .72) / (n * .28)) : 1; for (let sx = 0; sx < img.w; sx++) if (img.p[sy * img.w + sx] >>> 24) { const X = Math.round(x + sx - pe[0] + alt * dx); if (X < 0 || X >= T.w || feito[X] || (f < 1 && f < bayer(X, Y))) continue; feito[X] = 1; const i = Y * T.w + X; T.p[i] = mistura(T.p[i], k, forca); } }
}
// mancha de contato, sempre embaixo do pé
export function contato(T, x, y, rx, ry, c = '#2c1248', k = .5) { for (let j = -ry; j <= ry; j++) { const w = Math.round(rx * Math.sqrt(1 - (j / (ry + .5)) ** 2)); for (let i = -w; i < w; i++) T.vela(x + i, y + j, c, k); } }
// piso que espelha: repete a cena de cabeça para baixo a partir da linha y
export function espelha(T, { y, forca = .4, onda = 1, ate = T.h }, t = 0) { const w = T.w, linha = new Uint32Array(w); for (let j = 0; y + j < ate; j++) { const s = y - 1 - j; if (s < 0) break; const o = onda ? Math.round(Math.sin(j * .5 + t * 2.4) * onda * (.4 + j * .02)) : 0, a = (y + j) * w, b = s * w; linha.set(T.p.subarray(b, b + w)); const k = forca * (1 - j / (ate - y) * .7); for (let x = 0; x < w; x++) { const c = linha[Math.max(0, Math.min(w - 1, x + o))]; if (c) T.p[a + x] = mistura(T.p[a + x], c, k); } } }
