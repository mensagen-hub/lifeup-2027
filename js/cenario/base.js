// Mundo liso: céu por hora e clima, astro, nuvem, colina, parede, janela e o chão que termina na página.
// Tudo é forma cheia, sem contorno e sem textura. Medidas em px de CSS. Contrato em docs/DIRECAO.md, seção Cenários.
import { Tela, TINTA, cor as c32 } from '../mundo/tela.js';
export const { min, max, round, floor, PI, sin, cos, sqrt } = Math, lim = (v, a, b) => max(a, min(b, v));
export const TOPO = 92;            // acima desta linha só existe céu ou parede: é o lugar da saudação e do nível
export const CHAO = 34;            // do pé do personagem até a base da cena

/* ---------- cor ---------- */
const n3 = h => typeof h === 'string' ? [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)) : h, css = v => '#' + v.map(x => lim(round(x), 0, 255).toString(16).padStart(2, '0')).join('');
export const mescla = (a, b, k) => { a = n3(a); b = n3(b); return css(a.map((v, i) => v + (b[i] - v) * k)); };
export const veu = (h, a) => `rgba(${n3(h).join(',')},${a})`;
export const brilho = h => { const [r, g, b] = n3(h).map(v => (v /= 255) <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * r + .7152 * g + .0722 * b; };
export const contraste = (a, b) => { const x = brilho(a), y = brilho(b); return (max(x, y) + .05) / (min(x, y) + .05); };
export const LETRA = { escuro: ['#202334', '#4c5367'], claro: ['#f2f4fb', '#c3c9dc'] };   // forte e fraca, para quem escreve sobre o céu
const NOITE = [9, 15, 36], FUNDO = { claro: '#f7f8fc', escuro: '#161925' };

export const periodo = (ctx = {}) => { const h = ctx.hora ?? 14; return h < 5 || h >= 19 ? 'noite' : h < 9 ? 'manha' : h < 16.5 ? 'dia' : 'tarde'; };
const clima = ctx => { const c = ctx.clima, t = typeof c === 'string' ? c : c?.tipo; return t || 'sol'; };
const CEU = { manha: ['#d5e6ff', '#fff0dd'], dia: ['#cfe3ff', '#eaf3ff'], tarde: ['#fbdcd3', '#ffedcf'], noite: ['#1f2749', '#2d3866'], azul: ['#2b3759', '#6c6f95'] };
const VIDRO = { manha: ['#b4d3ff', '#ffe9cc'], dia: ['#a9cdff', '#dcebff'], tarde: ['#ffb9a0', '#ffdca6'], noite: ['#2a3566', '#46558f'], azul: ['#46587f', '#a18fa6'] };
const memo = new Map();
/** No tema escuro o dia vira fim de tarde azul: luz baixa, sol suave, letra clara. Só a noite de verdade tem lua. */
export const escura = ctx => periodo(ctx) === 'noite' || ctx?.tema === 'escuro';
/** Tons do momento. t.noite = cena escura (noite ou azul); t.azul = o dia no tema escuro. t.c(cor, longe) traz a cor do dia para a hora de agora; longe (0 a 1) aproxima do céu. */
export function tons(ctx = {}) {
  const tema = ctx.tema === 'escuro' ? 'escuro' : 'claro', hora = periodo(ctx), azul = tema === 'escuro' && hora !== 'noite', id = azul ? 'azul' : hora, cl = clima(ctx), papel = ctx.papel || FUNDO[tema], k = [id, cl, tema, papel].join(); if (memo.has(k)) return memo.get(k);
  const noite = azul || id === 'noite', molhado = cl === 'chuva' || cl === 'tempestade', cinza = molhado ? .72 : cl === 'neblina' ? .6 : cl === 'neve' ? .55 : cl === 'nuvens' ? .34 : 0;
  const tinge = v => { v = n3(v); if (azul) { const m = (v[0] + v[1] + v[2]) / 3, k = min(1, (max(...v) - min(...v)) / 170); return css(v.map((x, i) => max(0, m + (x - m) * 1.45) * ([.225, .245, .335][i] * (1 - k) + .43 * k) + [16, 18, 31][i])); } if (cinza && !noite) { const m = (v[0] + v[1] + v[2]) / 3; v = v.map(x => x + (m - x) * cinza * .4); } if (noite) { const m = (v[0] + v[1] + v[2]) / 3; v = v.map((x, i) => max(0, m + (x - m) * 2.5) * (.17 + .07 * (m / 255) ** 2) + NOITE[i]).map((x, i) => x + ([46, 52, 98][i] - x) * (m > 190 ? .42 : .24)); } else if (id === 'tarde') v = v.map((x, i) => x * [1, .955, .9][i] + [2, 0, -2][i]); else if (id === 'manha') v = v.map((x, i) => x * [1, .99, .97][i]); return css(v); };
  const ceu = CEU[id].map((v, i) => mescla(v, (azul ? ['#2b3347', '#4d566b'] : noite ? ['#222840', '#2a3049'] : ['#d3dbe8', '#e9edf3'])[i], cinza)), vivo = h => mescla(tinge(h), h, h === '#ffffff' ? .42 : .3);
  // vulto: de dia é a cor da peça; à noite, silhueta azulada mais clara que o céu, com um resto da cor
  const t = { id, noite, azul, clima: cl, molhado, cinza, tema, papel, ceu, baixo: id === 'tarde' || azul, vidro: cinza > .5 ? azul ? ['#3f4a62', '#6a738a'] : noite ? VIDRO.noite : ['#c4d0e2', '#dfe6ef'] : VIDRO[id], parede: h => azul ? mescla(tinge(h), '#3d3b68', .45) : tinge(h), q: (n, d = '#ffffff') => azul ? vivo(d) : noite ? n : d === '#ffffff' ? '#ffffff' : tinge(d), c: (h, longe = 0) => { const v = tinge(h); return longe ? mescla(v, ceu[1], longe) : v; }, vulto: (h, fundo = 0) => azul ? mescla(vivo(h), '#262f4a', fundo * .7) : noite ? mescla(mescla('#6474b4', h, .2), '#2c3664', fundo) : tinge(h), astro: azul ? '#ffd2a2' : noite ? '#f4efd9' : id === 'tarde' ? '#ffc98f' : id === 'manha' ? '#ffe9b8' : '#fff1c4', branco: azul ? '#a4a9c0' : noite ? '#7b86b4' : '#ffffff', caixilho: azul ? '#838aa6' : noite ? '#5b6694' : '#ffffff', nuvem: azul ? '#76809f' : noite ? '#38436f' : '#ffffff', luz: azul ? '#ffd9b0' : noite ? '#c9d4ff' : id === 'tarde' ? '#ffd9a8' : '#fffaf0' };
  if (memo.size > 60) memo.clear(); memo.set(k, t); return t;
}
/** Um ctx que prende a cena num momento (Neon Tokyo é sempre noite) sem mudar tema nem papel. */
export const preso = (ctx, hora, tipo) => ({ ...ctx, hora, clima: tipo ? { tipo } : ctx.clima });

/* ---------- formas ---------- */
export const enche = (g, c, faz) => { g.fillStyle = c; g.beginPath(); faz(g); g.fill(); };
export const disco = (g, x, y, r, c) => enche(g, c, q => q.arc(x, y, Math.max(0, r), 0, 7));
export const placa = (g, x, y, w, h, r, c) => enche(g, c, q => q.roundRect(x, y, w, h, r));
export const poli = (g, c, ...p) => enche(g, c, q => { p.forEach(([x, y], i) => i ? q.lineTo(x, y) : q.moveTo(x, y)); q.closePath(); });
export const desce = (g, y0, y1, cs) => { const d = g.createLinearGradient(0, y0, 0, y1); cs.forEach((c, i) => d.addColorStop(cs.length > 1 ? i / (cs.length - 1) : 0, c)); return d; };
export const traco = (g, c, l, faz) => { g.strokeStyle = c; g.lineWidth = l; g.lineCap = g.lineJoin = 'round'; g.beginPath(); faz(g); g.stroke(); };
/** Curva macia por pontos [x, y]; fecha embaixo, em y = base. */
export const colina = (g, c, pts, base) => enche(g, c, q => { q.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) { const [a, b] = pts[i - 1], [x, y] = pts[i], m = (a + x) / 2; q.bezierCurveTo(m, b, m, y, x, y); } q.lineTo(pts.at(-1)[0], base); q.lineTo(pts[0][0], base); q.closePath(); });

export const ceu = (g, w, h, cs) => { g.fillStyle = desce(g, TOPO * .6, h - 50, cs); g.fillRect(0, 0, w, h); };
/** Sol ou lua no lugar de sempre: à direita, abaixo do nível. */
export function lugarAstro(w, h, t) { const r = lim(h * .062, 17, 27), y = lim(h * (t.baixo ? .47 : .38), TOPO + r + 6, h - 130 + r); return [round(w - lim(w * .17, 54, 84)), round(y), round(r)]; }
export function astro(g, w, h, t, onde) { if (t.cinza > .5) return; const [x, y, r] = onde || lugarAstro(w, h, t); disco(g, x, y, r * 1.6, veu(t.noite ? t.astro : '#ffffff', t.azul ? .13 : t.noite ? .06 : .3)); disco(g, x, y, r, t.astro); }
export const estrelas = (g, w, h, t, n = 7, c = '#dfe6ff') => { if (!t.noite || t.azul || t.cinza > .3) return; for (let i = 0; i < n; i++) disco(g, w * ((i * .381 + .07) % 1), TOPO + 8 + (h * .3) * ((i * .618 + .2) % 1), i % 3 ? 1.1 : 1.7, veu(c, i % 3 ? .55 : .8)); };
export const nuvem = (g, x, y, e, c) => { g.save(); g.translate(x, y); g.scale(e, e); enche(g, c, q => { q.roundRect(0, 22, 112, 30, 15); q.moveTo(62, 24); q.arc(42, 24, 20, 0, 7); q.moveTo(85, 26); q.arc(70, 26, 15, 0, 7); }); g.restore(); };
/** Camadas que andam sozinhas. `segundos` = tempo para atravessar a cena; 0 = parada. eixo 'y' = cai (chuva e neve) e repete a cada `passo` px. */
export function camadas(ctx, w, h, { nuvens = true, y = .4, x = 24, recorte } = {}) {
  const t = tons(ctx), l = [], anda = s => ctx.calmo ? 0 : s; if (ctx.simples) nuvens = true;
  if (nuvens) { const e = lim(h / 640, .42, .68), Y = round(lim(h * y, TOPO + 4, h - 150)), c = t.molhado && !t.noite ? '#f6f8fb' : t.nuvem; l.push({ w: round(112 * e), h: round(54 * e), x, y: Y, segundos: anda(180), desenha: g => nuvem(g, 0, 0, e, c) }); if (t.cinza > .3 && !(t.molhado || t.clima === 'neve')) l.push({ w: round(112 * e * 1.3), h: round(54 * e * 1.3), x: round(lugarAstro(w, h, t)[0] - 62 * e), y: round(lugarAstro(w, h, t)[1] - 8 * e), segundos: anda(240), desenha: g => nuvem(g, 0, 0, e * 1.3, mescla(c, t.ceu[1], .3)) }); }
  if (t.molhado || t.clima === 'neve') { const [X, Y, W, H] = recorte || [0, TOPO + 6, w, h - TOPO - 66], neve = t.clima === 'neve', n = recorte ? 3 : 6; l.push({ w: W, h: H, x: X, y: Y, eixo: 'y', passo: H, segundos: anda(neve ? 14 : 2.6), desenha: g => { for (let i = 0; i < n; i++) { const a = W * ((i * .618 + .12) % 1), b = (H - 22) * ((i * .381 + .1) % 1); neve ? disco(g, a + 4, b + 6, 2.2, veu(t.noite ? '#dfe6ff' : '#ffffff', .95)) : traco(g, veu(t.noite ? '#b9c8f5' : '#7f9cce', .55), 2, q => { q.moveTo(a + 4, b); q.lineTo(a, b + 16); }); } } }); }
  return l;
}
export const morros = (g, w, h, t, a = '#cde8df', b = '#a3d7bc', solo = 58) => { colina(g, t.c(a), [[-2, h - 92], [w * .27, h - 116], [w * .76, h - 86], [w + 2, h - 106]], h); chaoCurvo(g, w, h, t.c(b), solo); };
export const chaoCurvo = (g, w, h, c, alto = 58, barriga = 16) => enche(g, c, q => { q.moveTo(0, h - alto); q.bezierCurveTo(w * .3, h - alto - barriga, w * .7, h - alto - barriga, w, h - alto); q.lineTo(w, h); q.lineTo(0, h); q.closePath(); });
/** O fim do chão: a página entra por baixo numa curva só. No escuro o chão se apaga até a cor da página, sem borda; no claro a curva é limpa. */
export function pagina(g, w, h, t) {
  if (t.tema === 'escuro') { const f = 19, R = w * w / (8 * f) + f / 2, y = h - 3 - R, d = g.createRadialGradient(w / 2, y, R - 38, w / 2, y, R); for (let i = 0; i <= 8; i++) { const k = i / 8; d.addColorStop(k, veu(t.papel, k * k * (3 - 2 * k))); } g.fillStyle = d; g.fillRect(0, h - 80, w, 81); return; }
  enche(g, t.papel, q => { q.moveTo(0, h - 22); q.bezierCurveTo(w * .3, h + 3, w * .7, h + 3, w, h - 22); q.lineTo(w, h + 1); q.lineTo(0, h + 1); q.closePath(); });
}

/* ---------- interior ---------- */
export const linhaChao = h => h - lim(round(h * .19), 56, 84);
export function sala(g, w, h, t, { parede, piso, rodape = 1 }) { const s = linhaChao(h); g.fillStyle = desce(g, 0, s, [t.parede(parede), t.parede(mescla(parede, '#ffffff', .22))]); g.fillRect(0, 0, w, s + 1); g.fillStyle = t.c(piso); g.fillRect(0, s, w, h - s); if (rodape) { g.fillStyle = t.c(mescla(parede, '#ffffff', .6)); g.fillRect(0, s - 5, w, 5); } return s; }
/** Janela lisa com céu dentro. forma: 'reta' ou 'arco'. vista(g, x, y, w, h) desenha a paisagem. */
export function janela(g, t, x, y, w, h, { arco, moldura, b = 6, cruz = 1, vista, r = 10 } = {}) {
  const R = arco ? [w / 2 + b, w / 2 + b, r, r] : r, Ri = arco ? [w / 2, w / 2, 4, 4] : max(2, r - 5), M = moldura ? t.c(moldura) : t.caixilho; placa(g, x - b, y - b, w + b * 2, h + b * 2, R, M);
  g.save(); g.beginPath(); g.roundRect(x, y, w, h, Ri); g.clip(); g.fillStyle = desce(g, y, y + h, t.vidro); g.fillRect(x, y, w, h); if (t.cinza < .5) disco(g, x + w * .68, y + h * (t.baixo ? .6 : .32), min(w, h) * .13, t.noite ? t.astro : t.id === 'tarde' ? '#fff0c0' : '#fff7d6'); vista?.(g, x, y, w, h); g.restore();
  if (cruz) { g.fillStyle = M; g.fillRect(x + w / 2 - 2, y, 4, h); g.fillRect(x, y + h * (arco ? .5 : .46) - 2, w, 4); } placa(g, x - b - 5, y + h + b - 2, w + b * 2 + 10, 7, 3.5, mescla(M, t.noite ? '#2a3154' : '#c9bcc4', .3));
}
/** A luz que a janela deita no chão: um quadrado inclinado, dividido pela travessa. */
export function luzNoChao(g, w, h, t, x, larg, desvio = -34) { if (t.cinza > .5) return; const s = linhaChao(h) + 6, e = h - 16, c = veu(t.luz, t.azul ? .13 : t.noite ? .1 : .55), f = (e - s) / 50, m = larg / 2; for (const k of [0, 1]) { const a = x + k * (m + 2), b = a + m - 2; poli(g, c, [a, s], [b, s], [b + desvio * f, e], [a + desvio * f, e]); } }
export const lampada = (g, t, x, y, r) => { if (!t.noite) return; disco(g, x, y, r * 1.8, veu('#ffd68a', .08)); disco(g, x, y, r, veu('#ffd68a', .12)); };

/* ---------- objetos de pixel ---------- */
/** Escala inteira do personagem (px de tela por px de arte) que deixa a saudação livre. Os objetos usam a mesma. */
export const escala = (h, dpr = 2, chao = CHAO) => max(Math.ceil(dpr), floor(min(h - chao - 72, h * .6) * dpr / 126)) / dpr;
const prontas = new Map(), T32 = c32(TINTA), mede = v => [v & 255, v >>> 8 & 255, v >>> 16 & 255];
/** Contorno pesado vira a própria cor da peça, mais funda; à noite a peça recebe a mesma luz do boneco; acesa = ela brilha sozinha. */
export function objeto(id, t, faz, acesa) {
  const k = id + t.id + t.tema; if (prontas.has(k)) return prontas.get(k); const o = faz(), v = new Tela(o.w, o.h), K = t.azul ? acesa ? [1, .93, .78] : [.88, .84, .88] : t.noite ? acesa ? [1, .9, .68] : [.76, .78, .95] : t.id === 'tarde' ? [1, .95, .9] : [1, 1, 1];
  for (let i = 0; i < o.p.length; i++) { const q = o.p[i]; if (!q) continue; let c = mede(q); if (q === T32 || c[0] + c[1] + c[2] < 190) { let s = [0, 0, 0], n = 0; for (const d of [-1, 1, -o.w, o.w, -o.w - 1, o.w + 1, 1 - o.w, o.w - 1]) { const z = o.p[i + d]; if (!z || z === T32) continue; const m = mede(z); if (m[0] + m[1] + m[2] < 190) continue; s = s.map((a, j) => a + m[j]); n++; } if (n) c = c.map((a, j) => a * .5 + s[j] / n * .5 * .62); } v.p[i] = (0xff000000 | min(255, c[2] * K[2]) << 16 | min(255, c[1] * K[1]) << 8 | min(255, c[0] * K[0])) >>> 0; }
  if (prontas.size > 80) prontas.clear(); prontas.set(k, v); return v;
}

/* ---------- luz do boneco e cor da letra ---------- */
const xyz = (x, y, z, cor, forca = 1) => ({ x, y, z, dir: [x, y, z], cor, forca });
export function luz(ctx) { const t = tons(ctx); return { ...{ noite: { ambiente: '#aab2dc', chave: xyz(-.5, .6, .6, '#dfe6ff') }, azul: { ambiente: '#c6c8e6', chave: xyz(.6, .45, .6, '#ffead4') }, tarde: { ambiente: '#ecdcea', chave: xyz(.6, .5, .55, '#ffdcae') }, manha: { ambiente: '#eaf0ff', chave: xyz(.5, .65, .55, '#fff3dc') }, dia: { ambiente: '#eef3ff', chave: xyz(-.45, .75, .5, '#fffaf0') } }[t.id], borda: null }; }
export const texto = ctx => escura(ctx) ? 'claro' : 'escuro';
/** Junta os padrões. `fundo(g, w, h, ctx, t)` recebe os tons prontos; a página e a festa entram sozinhas em index.js. */
export const cenario = o => ({ texto, luz, chao: CHAO, nuvens: (ctx, w, h) => camadas(ctx, w, h), objetos: () => [], ...o });
/** Lugar fechado. vidro(w, h) = [x, y, largura, altura] da janela: a chuva e a neve só aparecem dentro dela. */
export const dentro = o => cenario({ interior: true, nuvens: (ctx, w, h) => { const v = o.vidro?.(w, h); return v ? camadas(ctx, w, h, { nuvens: false, recorte: v.slice(0, 4).map(round) }) : []; }, ...o });
export const predio = (g, x, y, w, base, c, r = 6) => placa(g, x, y, w, base - y, [r, r, 0, 0], c);
