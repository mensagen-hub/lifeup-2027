


import { h } from './base.js';
import { postal, ambiente, bicho, coisa, veste3d } from './palco.js';
import { FALA } from '../jogo/cartoes.js';
import { chamaDe } from '../jogo/estado.js';
import { medalha } from './lembranca.js';
import { qr } from './qr.js';
import { imagem, marca, paleta, escreve, linha, recorte, figura, mancha, disco, numero, etiqueta, endereco, LETRA } from './traco.js';

const W = 1080, H = 1920, X = 84, LARG = W - 2 * X, TOPO = 262, PE = 1600;
const limpo = t => String(t ?? '').replace(/[\p{Extended_Pictographic}\u200d\ufe0f\u{1f3fb}-\u{1f3ff}]/gu, '').replace(/\s+/g, ' ').trim(), num = n => Math.round(+n || 0).toLocaleString('pt-BR');

 
const hora = d => d.fundo && d.fundo !== 'liso' ? d.fundo : d.hora || 'manha', extras = d => ({ ...(d.pertences && { pertences: d.pertences }), ...(d.enfeites && { enfeites: d.enfeites }) });
 
const gente = async (d, pose) => recorte(await postal({ visual: d.visual, equip: d.equip, pet: null, hora: hora(d), solto: true, pose }));
 
const emCasa = (d, pose, x, largura) => postal({ visual: d.visual, equip: d.equip, pet: x ? { id: x.id, estagio: x.estagio } : d.junto ? { id: d.junto.id, estagio: d.junto.estagio } : null, hora: hora(d), clima: d.fundo ? null : d.ctx?.clima, pose, ...extras(d) }, largura);
 
async function soBicho(d, id, estagio) {
  const e = bicho({ id, estagio }, extras(d)), i = e.querySelector('img'), vivo = veste3d(); e.setAttribute('aria-hidden', 'true'); e.style.cssText += ';position:fixed;left:0;top:0;width:640px;height:640px;opacity:0;pointer-events:none;z-index:-1'; document.body.append(e);
  try { for (let k = 0; k < 200 && !(vivo ? /^blob:/ : /./).test(i.getAttribute('src') || ''); k++) await new Promise(r => setTimeout(r, 100)); if (!i.getAttribute('src')) throw Object.assign(Error('sem o bicho'), { rede: navigator.onLine === false }); await i.decode(); const c = document.createElement('canvas'); c.width = i.naturalWidth; c.height = i.naturalHeight; c.getContext('2d').drawImage(i, 0, 0); return recorte(c); } finally { e.remove(); }
}
const vazia = (d, casa) => imagem(ambiente(casa.id, { hora: hora(d), nivel: casa.nivel }).querySelector('img').src), objeto = async e => { const i = e && (e.matches('img') ? e : e.querySelector('img')); return i ? recorte(await imagem(i.src)) : null; }, opcional = p => p.catch(() => null);

 
 
function estudio(c, cor, nome, { luz = [540, 900, 760] } = {}) {
  const tom = cor(nome + '-f'), papel = cor('papel'), noite = escuro(papel), p = c.createLinearGradient(0, 0, 0, 1200), y = 1296, rx = 900, ry = 368, e = 46, elipse = (dy, k = 1) => { c.beginPath(); c.ellipse(540, y + dy, rx * k, ry * k, 0, 0, 7); c.fill(); }; p.addColorStop(0, tom); p.addColorStop(1, mistura(tom, papel, .3)); c.fillStyle = p; c.fillRect(0, 0, W, H);
  const [lx, ly, r] = luz, g = c.createRadialGradient(lx, ly, 0, lx, ly, r), claro = noite ? '150 180 230' : '255 255 255', f = noite ? .2 : .7; g.addColorStop(0, `rgb(${claro} / ${f})`); g.addColorStop(.5, `rgb(${claro} / ${f * .4})`); g.addColorStop(1, `rgb(${claro} / 0)`); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const s = c.createLinearGradient(0, y + ry - 60, 0, H); s.addColorStop(0, mistura(tom, noite ? '#000000' : cor(nome + '-v'), .22)); s.addColorStop(.75, tom); c.fillStyle = s; c.fillRect(0, y + 120, W, H); c.save(); c.shadowColor = `rgb(${cor('sombra')} / .3)`; c.shadowBlur = 70; c.shadowOffsetY = 34; c.fillStyle = mistura(tom, cor(nome + '-v'), noite ? .3 : .5); elipse(e); c.restore(); c.fillStyle = mistura(tom, papel, noite ? .1 : .12); c.fillRect(0, y - 40, W, 40 + e); elipse(0); const t = c.createLinearGradient(0, y - ry, 0, y + ry); t.addColorStop(0, mistura(tom, papel, noite ? .3 : .5)); t.addColorStop(1, mistura(tom, papel, noite ? .12 : .2)); c.fillStyle = t; elipse(0);
}
const tres = q => { const m = q.match(/^#(..)(..)(..)$/); return m ? m.slice(1).map(v => parseInt(v, 16)) : q.match(/[\d.]+/g).slice(0, 3).map(Number); }, mistura = (a, b, k) => { const [p, q] = [tres(a), tres(b)]; return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k))})`; }, escuro = q => tres(q).reduce((s, v) => s + v, 0) < 300;
 
async function alto(c, cor, d) {
  const s = await marca(cor, 292), y = TOPO + s.naturalHeight / 2; c.drawImage(s, X, TOPO); const n = limpo(chamaDe(limpo(d.nome))) || 'Player 1', w = etiqueta(c, cor, `Nível ${num(d.nivel || 1)}`, { x: W - X, y, tam: 30, tinta: cor('verde-texto'), sombra: false, lado: 'right' }); linha(c, n, { x: W - X - w - 18, y, tam: 42, larg: LARG - 292 - w - 60, peso: 700, cor: cor('tinta'), lado: 'right' });
}
 
function pe(c, cor, d, { x = X, larg = LARG, y = PE - 26 } = {}) { const onde = endereco(d.link), w = linha(c, 'Se cuidar dá XP.', { x, y, tam: 34, peso: 700, cor: cor('tinta') }); if (onde) linha(c, onde, { x: x + larg, y, tam: 30, larg: larg - w - 30, cor: cor('tinta'), lado: 'right' }); }
 
function diz(c, cor, T, { y = 356, tam = 104, alto: a = 350, larg = LARG, nota = true, x = X, linha: l = 1.06, tnota = 40 } = {}) { y = escreve(c, T.frase, { x: x - 4, y, larg, alto: a, tam, linha: l, cor: cor('tinta'), realce: T.realce && { fim: T.realce, cor: cor('verde-texto') } }); return nota && T.nota ? escreve(c, T.nota, { x, y: y + 18, larg, tam: tnota, linha: 1.3, peso: 500, cor: cor('tinta') }) : y; }
const estrela = () => opcional(objeto(coisa('xp'))), coracao = () => opcional(objeto(coisa('cuidado'))), sombraDe = (cor, f = .34) => `${cor('sombra')}|${f}`;
const seta = (c, x, y, l, cor, grosso = 9) => { c.save(); c.strokeStyle = cor; c.lineWidth = grosso; c.lineCap = c.lineJoin = 'round'; c.beginPath(); c.moveTo(x - l / 2, y); c.lineTo(x + l / 2, y); c.moveTo(x + l / 2 - l * .32, y - l * .32); c.lineTo(x + l / 2, y); c.lineTo(x + l / 2 - l * .32, y + l * .32); c.stroke(); c.restore(); }, visto = (c, x, y, l, cor) => { c.save(); c.strokeStyle = cor; c.lineWidth = l * .2; c.lineCap = c.lineJoin = 'round'; c.beginPath(); c.moveTo(x - l * .42, y + l * .02); c.lineTo(x - l * .1, y + l * .32); c.lineTo(x + l * .44, y - l * .32); c.stroke(); c.restore(); };
 
const papel = (c, cor, x, y, w, a, r = 44) => { c.save(); c.shadowColor = `rgb(${cor('sombra')} / .28)`; c.shadowBlur = 46; c.shadowOffsetY = 20; c.fillStyle = cor('papel'); c.beginPath(); c.roundRect(x, y, w, a, r); c.fill(); c.restore(); };

export const CARTAZ = {
   
  pet: {
    pose: 'feliz', fotos: async (d, pose, x) => ({ cena: await emCasa(d, pose, x, 1500) }),
    async pinta(c, d, x, F, cor) {
      const T = FALA.pet(x), [xp, amor] = await Promise.all([estrela(), coracao()]); ceu(c, cor, 1000); if (F?.cena) { const w = 1312; c.drawImage(F.cena, -66, 352, w, w * 860 / 780); } await alto(c, cor, d); diz(c, cor, { frase: T.frase.toUpperCase(), realce: T.realce.toUpperCase() }, { y: 344, tam: 96, alto: 300, larg: LARG + 20, linha: 1.02 });
      const L = [x.xp > 0 && [`+${num(x.xp)} XP`, xp], [`Vínculo nível ${x.nivel}`, amor]].filter(Boolean); papel(c, cor, 56, 1450, W - 112, 150, 44); const tam = 50, ondeY = 1502; L.forEach(([t, fig], i) => { const k = fig ? 64 / Math.max(fig.w, fig.h) : 0, f = k ? 80 : 0, w = i ? linha(c, t, { x: W - 94, y: ondeY, tam, peso: 700, cor: cor('tinta'), lado: 'right' }) : linha(c, t, { x: 94 + f, y: ondeY, tam, peso: 700, cor: cor('tinta') }), x0 = i ? W - 94 - w - f : 92; if (k) c.drawImage(fig.img, fig.x, fig.y, fig.w, fig.h, x0, ondeY - fig.h * k / 2, fig.w * k, fig.h * k); }); pe(c, cor, d, { x: 94, larg: W - 188, y: 1564 });
    },
  },
   
  semana: {
    pose: 'joia', fotos: async (d, pose) => ({ eu: await gente(d, pose) }),
    async pinta(c, d, x, F, cor) {
      const T = FALA.semana(x), P = 1296; estudio(c, cor, 'comida', { luz: [560, 880, 720] }); await alto(c, cor, d); diz(c, cor, T); await numero(c, x.n, { x: 318, pe: P - 40, alto: 570, cor: cor('ouro-vinil'), sombra: cor('sombra') }); if (F) figura(c, F.eu, { x: 716, pe: P, alto: 640, larg: 560, sombra: sombraDe(cor) }); if (x.xp > 0) etiqueta(c, cor, `+${num(x.xp)} XP`, { x: X, y: P + 14, tam: 44 });
      const v = LARG / 7; x.dias.forEach((q, i) => { const cx = X + v * (i + .5), cy = 1462, r = 45; linha(c, 'STQQSSD'[i], { x: cx, y: cy - 76, tam: 32, peso: 700, cor: cor('tinta'), lado: 'center' }); c.beginPath(); c.arc(cx, cy, r, 0, 7); if (q.foi) { c.fillStyle = cor('verde-fundo'); c.fill(); visto(c, cx, cy, 46, '#fff'); } else { c.fillStyle = cor('papel'); c.globalAlpha = q.vem ? .5 : .9; c.fill(); c.globalAlpha = 1; if (q.hoje) { c.lineWidth = 6; c.strokeStyle = cor('verde-fundo'); c.stroke(); } } }); pe(c, cor, d);
    },
  },
   
  truque: {
    pose: 'mostra', fotos: async (d, pose, x) => { const [eu, pet] = await Promise.all([gente(d, pose), soBicho(d, x.id, x.estagio)]); return { eu, pet }; },
    async pinta(c, d, x, F, cor) {
      const T = FALA.truque(x), P = 1330; estudio(c, cor, 'agua', { luz: [470, 900, 760] }); await alto(c, cor, d); diz(c, cor, T); if (F) figura(c, F.eu, { x: 806, pe: P - 60, alto: 606, larg: 520, sombra: sombraDe(cor) }); disco(c, cor, 400, P - 18, 660, .06); if (F) figura(c, F.pet, { x: 400, pe: P + 10, alto: 620, larg: 620 }); etiqueta(c, cor, `Truque ${x.n} de ${x.de}`, { x: W - X, y: 1476, tam: 46, lado: 'right' }); pe(c, cor, d);
    },
  },
   
  companheiro: {
    semGente: true, fotos: async (d, pose, x) => { const [pet, era] = await Promise.all([soBicho(d, x.id, x.estagio), x.estagio > 1 ? soBicho(d, x.id, 1) : null]); return { pet, era }; },
    async pinta(c, d, x, F, cor) {
      const T = FALA.companheiro(x), P = 1330, so = x.estagio < 2; estudio(c, cor, 'cuidado', { luz: [600, 900, 760] }); await alto(c, cor, d); const base = diz(c, cor, T), cabe = Math.min(630, P - 12 - base);   if (!so) { disco(c, cor, 226, 1150, 280); if (F?.era) figura(c, F.era, { x: 226, pe: 1160, alto: 250, larg: 260 }); linha(c, 'Quando chegou', { x: 226, y: 1246, tam: 32, peso: 700, cor: cor('tinta'), lado: 'center' }); } const m = so ? 540 : 660; disco(c, cor, m, P - 18, 690, .05); if (F) figura(c, F.pet, { x: m, pe: P + 12, alto: cabe, larg: 640 }); etiqueta(c, cor, `Vínculo nível ${x.nivel}`, { x: X, y: 1476, tam: 46, fig: await coracao() }); etiqueta(c, cor, x.titulo, { x: W - X, y: 1476, tam: 38, lado: 'right', sombra: false }); pe(c, cor, d);
    },
  },
   
  casa: {
    pose: 'aceno', fotos: async (d, pose, x) => { const [cena, ...era] = await Promise.all([emCasa(d, pose), ...caminho(x.etapas).map(e => opcional(vazia(d, e)))]); return { cena, era }; },
    async pinta(c, d, x, F, cor) {
      const T = FALA.casa(x), E = caminho(x.etapas), v = LARG / E.length; ceu(c, cor, 960); await alto(c, cor, d); diz(c, cor, T, { nota: false, alto: 230 }); if (F) c.drawImage(F.cena, 44, 364, 990, 990 * 860 / 780);
      E.forEach((e, i) => { const cx = X + v * (i + .5), l = 150, f = F?.era[i], ja = i === E.length - 1; c.beginPath(); c.roundRect(cx - l / 2 - 14, 1342, l + 28, 178, 36); c.fillStyle = cor('papel'); c.globalAlpha = ja ? 1 : .72; c.fill(); c.globalAlpha = 1; if (ja) { c.lineWidth = 7; c.strokeStyle = cor('verde'); c.stroke(); } if (f) c.drawImage(f, cx - l / 2, 1328, l, l * 860 / 780); linha(c, ja ? 'Hoje' : `Nível ${e.nivel}`, { x: cx, y: 1492, tam: 28, peso: 700, cor: cor('tinta'), lado: 'center' }); if (!ja) seta(c, cx + v / 2, 1424, 30, cor('verde-texto'), 7); }); pe(c, cor, d);
    },
  },
   
  antes: {
    pose: 'vitoria', fotos: async (d, pose, x) => { const [cena, era] = await Promise.all([emCasa(d, pose), vazia(d, x.de)]); return { cena, era }; },
    async pinta(c, d, x, F, cor) {
      const T = FALA.antes(x); estudio(c, cor, 'mov', { luz: [560, 1150, 800] }); await alto(c, cor, d); diz(c, cor, T, { nota: false, alto: 240 }); if (F) { c.drawImage(F.era, 604, 490, 430, 430 * 860 / 780); c.drawImage(F.cena, -24, 648, 880, 880 * 860 / 780); }
      for (const [n, nx, ny, a, l] of [[1, 520, 806, 160, 200], [x.dias, 880, 1506, 220, 350]]) { const q = await numero(c, n, { x: nx, pe: ny, alto: a, larg: l, cor: cor('ouro-vinil'), sombra: cor('sombra') }); etiqueta(c, cor, 'Dia', { x: q.x + (n === 1 ? -116 : 10), y: q.y - (n === 1 ? -62 : 34), tam: 40, gira: -.07 }); } pe(c, cor, d);
    },
  },
   
  medalha: {
    pose: 'heroi', fotos: async (d, pose, x) => { const [eu, md] = await Promise.all([gente(d, pose), opcional(objeto(medalha(x.id, { grande: true }))).then(m => m || opcional(objeto(coisa('trofeu'))))]); return { eu, md }; },
    async pinta(c, d, x, F, cor) {
      const T = FALA.medalha(x), P = 1456, m = 748; estudio(c, cor, 'sono', { luz: [700, 900, 700] }); await alto(c, cor, d); diz(c, cor, { frase: T.frase }, { nota: false, tam: 90, alto: 292 }); if (F) figura(c, F.eu, { x: 290, pe: P, alto: 690, larg: 470, sombra: sombraDe(cor) }); pedestal(c, cor, m, 1120, 440, P - 20); if (F?.md) figura(c, F.md, { x: m, pe: 1134, alto: 380, larg: 400, sombra: sombraDe(cor, .4) }); papel(c, cor, m - 172, 1220, 344, 132, 22); escreve(c, x.nome, { x: m, y: 1286 - alturaDe(c, x.nome, 300, 40) / 2, larg: 300, alto: 100, tam: 40, linha: 1.15, cor: cor('tinta'), meio: true }); pe(c, cor, d);
    },
  },
   
  meta: {
    pose: 'pulo', fotos: async (d, pose) => ({ eu: await gente(d, pose) }),
    async pinta(c, d, x, F, cor) {
      const T = FALA.meta(x); estudio(c, cor, 'mente', { luz: [540, 740, 760] }); await alto(c, cor, d); const xp = await estrela(); if (xp) for (const [ex, ey, l, g] of [[176, 640, 120, -.3], [914, 450, 150, .35], [880, 860, 96, -.2], [190, 930, 84, .4]]) { c.save(); c.translate(ex, ey); c.rotate(g); figura(c, xp, { x: 0, pe: l / 2, alto: l }); c.restore(); } if (F) figura(c, F.eu, { x: 540, pe: 1110, alto: 770, larg: 760 });
      c.save(); c.translate(540, 1330); c.rotate(-.035); const t = x.nome || 'Essa é secreta.'; papel(c, cor, -440, -146, 880, 292, 40); c.beginPath(); c.arc(-326, 0, 72, 0, 7); c.fillStyle = cor('verde-fundo'); c.fill(); visto(c, -326, 0, 70, '#fff'); linha(c, 'Meta concluída', { x: -214, y: -88, tam: 38, peso: 700, cor: cor('verde-texto') }); const y = escreve(c, t, { x: -217, y: -62, larg: 610, alto: 112, tam: 86, linha: 1.05, cor: cor('tinta') }); escreve(c, T.nota, { x: -214, y: y + 12, larg: 610, tam: 34, linha: 1.25, peso: 500, cor: cor('tinta') }); c.restore(); pe(c, cor, d);
    },
  },
};
 
const caminho = l => l.length > 4 ? [l[0], ...l.slice(-3)] : l;
const alturaDe = (c, t, larg, tam) => { c.font = `700 ${tam}px ${LETRA}`; return Math.min(2, Math.ceil(c.measureText(t).width * .98 / larg)) * tam * 1.15; };
 
function pedestal(c, cor, x, topo, l, chao) { mancha(c, x, chao + 6, l * .72, l * .16, sombraDe(cor, .5)); const g = c.createLinearGradient(x - l / 2, 0, x + l / 2, 0), a = l / 7; [[0, 'aro-ponta'], [.24, 'aro'], [.66, 'aro'], [1, 'aro-ponta']].forEach(([k, n]) => g.addColorStop(k, cor(n))); c.fillStyle = g; c.beginPath(); c.moveTo(x - l / 2, topo); c.lineTo(x - l / 2, chao - a); c.ellipse(x, chao - a, l / 2, a, 0, Math.PI, 0, true); c.lineTo(x + l / 2, topo); c.fill(); const f = c.createLinearGradient(0, topo - a, 0, topo + a); f.addColorStop(0, cor('disco-borda')); f.addColorStop(1, cor('disco-face')); c.fillStyle = f; c.beginPath(); c.ellipse(x, topo, l / 2, a, 0, 0, 7); c.fill(); }
function ceu(c, cor, ate) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, cor('ceu')); g.addColorStop(.42, cor('ceu-2')); g.addColorStop(1, cor('fundo')); c.fillStyle = g; c.fillRect(0, 0, W, H); const R = 760, l = c.createRadialGradient(540, ate, 0, 540, ate, R); l.addColorStop(0, cor('astro')); l.addColorStop(.5, cor('astro') + '80'); l.addColorStop(1, cor('astro') + '00'); c.save(); c.globalAlpha = parseFloat(cor('astro-forca')) / 100 || .5; c.fillStyle = l; c.fillRect(0, 0, W, H); c.restore(); }

 
export const fotosDe = (tipo, d, x) => CARTAZ[tipo].fotos(d, d.pose || CARTAZ[tipo].pose, x);
 
export async function cartazDe(tipo, d, x, F) {
  const cv = document.createElement('canvas'), c = cv.getContext('2d'), cor = paleta(hora(d)); cv.width = W; cv.height = H; await Promise.all(['700 80px Jakarta', '600 40px Jakarta', '500 40px Jakarta'].map(q => document.fonts.load(q, 'Aç2').catch(() => {}))); c.imageSmoothingQuality = 'high'; c.textBaseline = 'alphabetic';
  await CARTAZ[tipo].pinta(c, d, x, F, cor); if (d.mostraQr && d.link) codigo(c, cor, d.linkQr || d.link); return cv;
}
 
function codigo(c, cor, link) { const m = qr(link), p = Math.max(4, Math.floor(260 / (m.length + 8))), s = (m.length + 8) * p, x = W - X - s, y = PE + 26; c.save(); c.shadowColor = `rgb(${cor('sombra')} / .24)`; c.shadowBlur = 28; c.shadowOffsetY = 10; c.fillStyle = '#fff'; c.beginPath(); c.roundRect(x - 6, y - 6, s + 12, s + 12, 26); c.fill(); c.restore(); c.fillStyle = '#17302F'; m.forEach((l, j) => l.forEach((v, i) => v && c.fillRect(x + (i + 4) * p, y + (j + 4) * p, p, p))); }
