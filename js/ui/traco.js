
import { h } from './base.js';
import { escura } from './hora.js';
import { deitado } from './marca.js';

export const imagem = async src => { const i = new Image(); i.src = src; await i.decode(); return i; }, doSvg = (svg, w, H) => { const s = svg.cloneNode(true); s.setAttribute('width', w); s.setAttribute('height', H); s.setAttribute('xmlns', 'http://www.w3.org/2000/svg'); return imagem('data:image/svg+xml,' + encodeURIComponent(new XMLSerializer().serializeToString(s))); };
 
export const paleta = hora => { const e = h('i', { hidden: true, 'data-tema': escura(hora) ? 'escuro' : 'claro', 'data-hora': hora }); document.body.append(e); const s = getComputedStyle(e), v = Object.fromEntries(['ceu', 'ceu-2', 'astro', 'astro-forca', 'fundo', 'papel', 'tinta', 'apoio', 'verde', 'verde-fundo', 'verde-suave', 'verde-texto', 'linha', 'sombra', 'ouro-suave', 'ouro-texto', 'ouro-vinil', 'agua-f', 'mov-f', 'sono-f', 'comida-f', 'mente-f', 'cuidado-f', 'cuidado-v', 'agua-v', 'mov-v', 'mente-v', 'sono-v', 'comida-v'].map(k => [k, s.getPropertyValue('--' + k).trim()])); for (const k of ['disco-face', 'disco-face-2', 'disco-borda', 'aro', 'aro-ponta']) { e.style.color = `var(--${k})`; const c = s.color, n = c.match(/[\d.]+/g).slice(0, 3); v[k] = /^color/.test(c) ? `rgb(${n.map(x => Math.round(x * 255))})` : c; } e.remove(); return k => v[k]; };
export const LETRA = 'Jakarta, ui-rounded, system-ui, sans-serif';
export async function marca(cor, larg) { const s = deitado(), [, , w, H] = s.getAttribute('viewBox').split(' ').map(Number); s.style.setProperty('--t', cor('tinta')); s.style.setProperty('--o', cor('verde')); s.style.setProperty('--a', cor('apoio')); return doSvg(s, larg, Math.round(larg * H / w)); }

export function cabeEm(c, t, larg, alto, tam, linha, peso = 700) {
  for (let f = tam; ; f *= .96) { c.font = `${peso} ${f}px ${LETRA}`; c.letterSpacing = `${-.034 * f}px`; const L = ['']; for (const p of t.split(' ')) { const v = L.at(-1) ? L.at(-1) + ' ' + p : p; if (c.measureText(v).width <= larg) L[L.length - 1] = v; else L.push(p); } if (f > tam * .4 && (L.length * f * linha > alto || L.some(x => c.measureText(x).width > larg))) continue;
    while (L.length > 1) { const a = L.at(-2).split(' '), v = a.at(-1) + ' ' + L.at(-1); if (a.length > 2 && c.measureText(v).width < c.measureText(a.slice(0, -1).join(' ')).width * 1.05) { L[L.length - 2] = a.slice(0, -1).join(' '); L[L.length - 1] = v; } else break; } return { f, L }; }
}

export const base = (c, topo, linha) => { const m = c.measureText('Ag'), a = m.fontBoundingBoxAscent, d = m.fontBoundingBoxDescent; return topo + linha / 2 + (a - d) / 2; };
 
export const endereco = link => String(link || '').split(/[?#]/)[0].replace(/^https?:\/\//, '').replace(/\/(index\.html)?$/, '');

const PRESA = /^(a|à|ao|o|as|os|e|de|do|da|dos|das|em|no|na|um|uma|meu|minha|que|com|por|pra|para|tá|nem|se)$/i;
 
function reparte(c, P, linhas, larg, realce) {
  const w = (i, j) => c.measureText(P.slice(i, j).join(' ')).width, visto = new Map(), acha = (i, l) => { const k = i * 9 + l; if (visto.has(k)) return visto.get(k); let m = null; if (l === 1) { const s = w(i, P.length); if (s <= larg) m = [((larg - s) / larg) ** 2 * .5 + (P.length - i < 2 ? .25 : 0), null]; } else for (let j = i + 1; j < P.length; j++) { const s = w(i, j); if (s > larg) break; const r = acha(j, l - 1); if (!r) continue; const q = r[0] + ((larg - s) / larg) ** 2 + (PRESA.test(P[j - 1]) ? .5 : 0) - (/[.,!?]$/.test(P[j - 1]) ? .06 : 0) - (j === realce ? .3 : 0); if (!m || q < m[0]) m = [q, j]; } visto.set(k, m); return m; };
  const L = []; let i = 0, l = linhas; if (!acha(0, l)) return null; while (l) { const j = acha(i, l)[1] ?? P.length; L.push(P.slice(i, j).join(' ')); i = j; l--; } return L;
}
 
export function escreve(c, t, { x, y, larg, alto = 1e4, tam, linha = 1.1, peso = 700, cor, realce, meio }) {
  let { f, L } = cabeEm(c, t, larg, alto, tam, linha, peso); const P = t.split(' '), de = realce?.fim ? P.length - realce.fim.split(' ').length : P.length; let n = 0; if (L.length > 1) L = reparte(c, P, L.length, larg, de) || L; c.textAlign = 'left';
  L.forEach((l, i) => { let px = meio ? x - c.measureText(l).width / 2 : x; const py = base(c, y + i * f * linha, f * linha), P = l.split(' '), corte = Math.max(0, Math.min(P.length, de - n)); n += P.length; const a = P.slice(0, corte).join(' '), b = P.slice(corte).join(' '); if (a) { c.fillStyle = cor; c.fillText(a, px, py); px += c.measureText(a + (b ? ' ' : '')).width; } if (b) { c.fillStyle = realce.cor; c.fillText(b, px, py); } });
  c.letterSpacing = '0px'; return y + L.length * f * linha;
}
 
export function linha(c, t, { x, y, tam, larg = 1e4, peso = 600, cor, lado = 'left' }) { while (c.font = `${peso} ${tam}px ${LETRA}`, c.letterSpacing = `${-.018 * tam}px`, c.measureText(t).width > larg && tam > 20) tam *= .97; const w = c.measureText(t).width; c.fillStyle = cor; c.textAlign = 'left'; c.fillText(t, lado === 'right' ? x - w : lado === 'center' ? x - w / 2 : x, base(c, y - tam / 2, tam)); c.letterSpacing = '0px'; return w; }
 
export function recorte(img) {
  const W = img.naturalWidth || img.width, H = img.naturalHeight || img.height, k = Math.min(1, 360 / Math.max(W, H)), w = Math.round(W * k), a = Math.round(H * k), t = document.createElement('canvas'), g = t.getContext('2d', { willReadFrequently: true }); t.width = w; t.height = a; g.drawImage(img, 0, 0, w, a); const d = g.getImageData(0, 0, w, a).data; let x0 = w, x1 = 0, y0 = a, y1 = 0;
  for (let y = 0; y < a; y++) for (let x = 0; x < w; x++) if (d[(y * w + x) * 4 + 3] > 190) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; } return x1 < x0 ? { img, x: 0, y: 0, w: W, h: H } : { img, x: x0 / k, y: y0 / k, w: (x1 - x0 + 1) / k, h: (y1 - y0 + 1) / k };
}
 
export function figura(c, r, { x, pe, alto, larg = 1e4, sombra, espelha }) {
  const k = Math.min(alto / r.h, larg / r.w), W = (r.img.naturalWidth || r.img.width) * k, H = (r.img.naturalHeight || r.img.height) * k; if (sombra) mancha(c, x, pe - r.w * k * .02, r.w * k * .62, r.w * k * .11, sombra);
  c.save(); if (espelha) { c.translate(2 * x, 0); c.scale(-1, 1); } c.drawImage(r.img, x - (r.x + r.w / 2) * k, pe - (r.y + r.h) * k, W, H); c.restore(); return { x: x - r.w * k / 2, y: pe - r.h * k, w: r.w * k, h: r.h * k };
}
 
export function mancha(c, x, y, rx, ry, cor) { c.save(); c.translate(x, y); c.scale(1, ry / rx); const g = c.createRadialGradient(0, 0, 0, 0, 0, rx), [t, f = '.3'] = cor.split('|'); g.addColorStop(0, `rgb(${t} / ${f})`); g.addColorStop(.45, `rgb(${t} / ${f * .5})`); g.addColorStop(1, `rgb(${t} / 0)`); c.fillStyle = g; c.fillRect(-rx, -rx, 2 * rx, 2 * rx); c.restore(); }
 
export function disco(c, cor, x, y, l, fundo = .03) {
  const a = l / 7, e = l * fundo, elipse = (dy, tinta, k = 1) => { c.fillStyle = tinta; c.beginPath(); c.ellipse(x, y + dy, l / 2 * k, a * k, 0, 0, 7); c.fill(); }, lado = c.createLinearGradient(x - l / 2, 0, x + l / 2, 0), face = c.createRadialGradient(0, 0, 0, 0, 0, l / 2); [[0, cor('aro-ponta')], [.24, cor('aro')], [.66, cor('aro')], [1, cor('aro-ponta')]].forEach(q => lado.addColorStop(...q));
  c.save(); c.shadowColor = `rgb(${cor('sombra')} / .38)`; c.shadowBlur = l * .11; c.shadowOffsetY = l * .07 + e; elipse(0, lado, .95); c.restore(); elipse(e, lado); c.fillRect(x - l / 2, y, l, e); [[0, cor('disco-face')], [.88, cor('disco-face-2')], [1, cor('disco-borda')]].forEach(q => face.addColorStop(...q)); c.save(); c.translate(x, y); c.scale(1, 2 / 7); c.fillStyle = face; c.beginPath(); c.arc(0, 0, l / 2, 0, 7); c.fill(); c.restore();
}
 
const PASTA = new URL('../../arte/numeros/', import.meta.url).href;
 
export async function numero(c, n, { x, pe, alto, larg = 1e4, cor, sombra }) {
  const L = await Promise.all([...String(n)].map(d => imagem(`${PASTA}${d === '.' ? 'ponto' : d}.webp`))).catch(() => null); if (!L) { c.textAlign = 'left'; linha(c, String(n), { x, y: pe - alto / 2, tam: alto * 1.2, larg, peso: 700, cor, lado: 'center' }); return { x: x - larg / 2, y: pe - alto, w: larg, h: alto }; }
  const cola = .13, soma = L.reduce((s, i) => s + i.naturalWidth / i.naturalHeight, 0) - cola * (L.length - 1), k = Math.min(alto, larg / soma); let px = x - soma * k / 2; const x0 = px;
  for (const i of L) { const w = Math.round(i.naturalWidth / i.naturalHeight * k), a = Math.round(k), t = document.createElement('canvas'), g = t.getContext('2d'), d = g.createLinearGradient(0, 0, 0, a); t.width = w; t.height = a; g.fillStyle = cor; g.fillRect(0, 0, w, a); d.addColorStop(0, 'rgb(255 255 255 / .08)'); d.addColorStop(.7, 'rgb(255 255 255 / 0)'); g.fillStyle = d; g.fillRect(0, 0, w, a); for (const m of ['soft-light', 'hard-light', 'destination-in']) { g.globalCompositeOperation = m; g.drawImage(i, 0, 0, w, a); } c.save(); if (sombra) { c.shadowColor = `rgb(${sombra} / .3)`; c.shadowBlur = k * .05; c.shadowOffsetY = k * .035; } c.drawImage(t, px, pe - a); c.restore(); px += w - cola * k; }
  return { x: x0, y: pe - k, w: soma * k, h: k };
}
 
export function etiqueta(c, cor, t, { x, y, tam = 44, fig, fundo = cor('papel'), tinta = cor('tinta'), sombra = true, gira = 0, lado = 'left' }) {
  c.save(); c.font = `700 ${tam}px ${LETRA}`; c.letterSpacing = `${-.02 * tam}px`; const a = tam * 2.05, f = fig ? tam * 1.25 : 0, vao = fig ? tam * .32 : 0, w = c.measureText(t).width + f + vao + tam * (fig ? 1.35 : 1.6), x0 = lado === 'center' ? x - w / 2 : lado === 'right' ? x - w : x; c.translate(x0 + w / 2, y); c.rotate(gira); c.beginPath(); c.roundRect(-w / 2, -a / 2, w, a, a / 2); if (sombra) { c.shadowColor = `rgb(${cor('sombra')} / .22)`; c.shadowBlur = tam * .6; c.shadowOffsetY = tam * .22; } c.fillStyle = fundo; c.fill(); c.shadowColor = 'transparent';
  if (fig) { const k = f / Math.max(fig.w, fig.h); c.drawImage(fig.img, fig.x, fig.y, fig.w, fig.h, -w / 2 + tam * .55 + (f - fig.w * k) / 2, -fig.h * k / 2, fig.w * k, fig.h * k); } c.textAlign = 'left'; c.fillStyle = tinta; c.fillText(t, -w / 2 + (fig ? tam * .55 + f + vao : tam * .8), base(c, -tam / 2, tam)); c.restore(); return w;
}
