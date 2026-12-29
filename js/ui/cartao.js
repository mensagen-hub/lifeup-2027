



















import { h, ic, troca, aviso, vibra, comFoco, dentro, calmo } from './base.js';
import { botao, palavra, topo, folha, selo } from './pecas.js';
import { corpo, coisa, ambiente, postal, veste3d } from './palco.js';
import { extenso, maiuscula, chamaDe } from './palavras.js';
import { deitado, simbolo } from './marca.js';
import { escura } from './hora.js';
import { medalha } from './lembranca.js';
import { figuraChefe } from './chefes.js';
import { som } from './som.js';
import { estilo } from './estilo.js';
import { qr } from './qr.js';

export const FORMATOS = { stories: [1080, 1920], retrato: [1080, 1350], quadrado: [1080, 1080] };
const ANTIGO = { personagem: 'visual', conquista: 'medalha', retro: 'ano' }, nomeF = f => f === 'feed' ? 'retrato' : FORMATOS[f] ? f : 'stories';
const MES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'], AREA = { saude: 'saúde', saber: 'saber', grana: 'grana', carreira: 'carreira', bem: 'mente', viver: 'viver', livre: 'vida' };
const limpo = t => String(t ?? '').replace(/[\p{Extended_Pictographic}\u200d\ufe0f\u{1f3fb}-\u{1f3ff}]/gu, '').replace(/\s+/g, ' ').trim(), num = n => Math.round(+n || 0).toLocaleString('pt-BR'), emDias = n => `${{ 1: 'Um', 2: 'Dois' }[+n] || maiuscula(String(extenso(+n || 0)))} ${+n === 1 ? 'dia' : 'dias'}`, primeiro = d => limpo(chamaDe(limpo(d.nome))).slice(0, 18) || 'Player 1', ponto = t => /[.!?…]$/.test(t) ? t : t + '.';
const fraseMeta = m => ({ saude: 'O sofá mandou lembranças.', saber: 'Vou citar isso em toda conversa.', grana: 'Meu extrato chorou, mas foi de orgulho.', carreira: 'Atualizei o currículo e o ego.', bem: 'Cuidei de mim e ninguém precisou mandar.', viver: 'Vivi. Tem foto, tem testemunha e tem recibo.' })[m.cat] || 'Era só uma ideia no bloco de notas.';
const fraseChefe = id => ({ boleto: 'Pago, protocolado e sem juros.', segunda: 'Terça já pediu calma.', carrinho: 'Fechei a aba. Sem comprar nada.', pendencias: 'O além recebeu tudo com firma reconhecida.', edredom: 'Dobrado. Com as pontas alinhadas.', cincominutos: 'Foram cinco minutinhos mesmo. Cronometrados.', soneca: 'Levantei no primeiro toque.', preguica: 'Ele ia reagir, mas ficou pra depois.', louca: 'Pia vazia. Sim, inclusive a panela de arroz.', procrastinacao: 'Ia vencer amanhã. Venci hoje.', scroll: 'Achei o fim do feed. Não tem nada lá.', delivery: 'Cozinhei. O motoboy passou só pra dar oi.' })[id] || 'Deu trabalho, mas deu certo.';
const diasDe = d => d.dias ?? d.retro?.diasAtivos ?? (d.stats || []).find(s => /dias? (na|em|ativo|jogando)/.test(s?.[1]))?.[0] ?? 0, nivelDe = d => ['nível', d.nivel || 1];
 
const TIPO = {
  visual: d => ({ pose: 'aceno', frase: d.dias > 1 ? `${emDias(d.dias)} em jogo nesta semana.` : 'Virei personagem. Falta você.' }),
  nivel: d => ({ pose: 'heroi', frase: `Cheguei no nível ${d.nivel || 1}.`, nota: 'Na vida real mesmo, com boleto e tudo.' }),
  medalha: d => ({ pose: 'vitoria', frase: ponto(limpo(d.conquista?.nome) || 'Medalha nova'), nota: limpo(d.conquista?.frase) || 'Medalha nova na parede.', objeto: () => medalha(d.conquista?.id) }),
  semana: d => ({ pose: 'joia', frase: `${emDias(diasDe(d))} por mim nesta semana.`, nota: 'O sofá não quis comentar.' }),
  mes: d => ({ pose: 'paz', frase: `${emDias(diasDe(d))} por mim em ${MES[(d.ctx?.mes || new Date().getMonth() + 1) - 1]}.`, nota: 'Autógrafo só com hora marcada.' }),
  ano: d => ({ pose: 'vitoria', frase: `${emDias(diasDe(d))} por mim em ${d.retro?.ate?.slice(0, 4) || 2027}.`, nota: `E cheguei no nível ${d.retro?.nivelFim ?? d.nivel ?? 1}.`, selo: ['nível', d.retro?.nivelFim ?? d.nivel ?? 1] }),
  chefe: d => ({ pose: 'cruzado', frase: `Venci: ${ponto(limpo(d.chefe?.nome) || 'o chefe do mês')}`, nota: fraseChefe(d.chefe?.id), objeto: () => figuraChefe(d.chefe?.id, '', true) }),
  pet: d => ({ pose: 'mostra', frase: `Conheça ${ponto(limpo(d.pet?.nome) || 'meu pet')}`, nota: 'Ajuda pouco. Anima muito.' }),
  pacote: d => ({ pose: 'heroi', frase: ponto(limpo(d.pacote?.nome) || 'Visual novo'), nota: 'Vesti e não tiro mais.' }),
  meta: d => ({ pose: 'empolgado', frase: d.meta?.privada !== false || !d.meta?.nome ? 'Concluí uma meta secreta.' : ponto(limpo(d.meta.nome)), nota: d.meta?.privada !== false ? `Área: ${AREA[d.meta?.cat] || 'vida'}. Nem adianta perguntar` : fraseMeta(d.meta) }),
  desafio: d => ({ pose: 'aponta', frase: `Já somamos ${num(d.desafio?.feito)} de ${num(d.desafio?.alvo)}. Falta você.`, nota: ponto(limpo(d.desafio?.nome) || 'Desafio da galera') }),
  clima: d => ({ pose: ['chuva', 'tempestade'].includes(d.ctx?.clima?.tipo) ? 'surpreso' : 'aponta', frase: ponto(limpo(d.frase) || 'O tempo virou'), nota: limpo(d.missao) }),
};
const tipoDe = t => { t = ANTIGO[t] || t; return TIPO[t] ? t : 'visual'; };

 
 
const PLANTA = {
  stories: { nome: [8, 20], frase: [8, 26, 84, 40, 11.6], casa: [96, -1.2, 45.5], solto: [90, 10, 53], disco: [50.4, 133, 74], objeto: [80, 150, 34], marca: [8, 8.6, 42], qr: [7, 6] },
  retrato: { nome: [7, 10.6], frase: [7, 16, 86, 23, 9.6], casa: [74, 6, 21], solto: [62, 15.3, 32.4], disco: [43, 87.5, 54.5], objeto: [84, 96, 26], marca: [7, 7.4, 36], qr: [6, 5] },
  quadrado: { nome: [6.5, 10.5], frase: [6.5, 16.4, 33, 46, 6.7], casa: [68, 29.6, 9], solto: [74, 37.5, 2.5], disco: [70.5, 68, 50], objeto: [88, 84, 21], marca: [6.5, 7.6, 32], qr: [6.5, 6.5, 'esquerda'] },
};
const imagem = async src => { const i = new Image(); i.src = src; await i.decode(); return i; }, doSvg = (svg, w, H) => { const s = svg.cloneNode(true); s.setAttribute('width', w); s.setAttribute('height', H); s.setAttribute('xmlns', 'http://www.w3.org/2000/svg'); return imagem('data:image/svg+xml,' + encodeURIComponent(new XMLSerializer().serializeToString(s))); };
 
const paleta = hora => { const e = h('i', { hidden: true, 'data-tema': escura(hora) ? 'escuro' : 'claro', 'data-hora': hora }); document.body.append(e); const s = getComputedStyle(e), v = Object.fromEntries(['ceu', 'ceu-2', 'astro', 'astro-forca', 'fundo', 'papel', 'tinta', 'apoio', 'verde', 'verde-fundo', 'verde-suave', 'verde-texto', 'linha', 'sombra'].map(k => [k, s.getPropertyValue('--' + k).trim()])); for (const k of ['disco-face', 'disco-face-2', 'disco-borda', 'aro', 'aro-ponta']) { e.style.color = `var(--${k})`; const c = s.color, n = c.match(/[\d.]+/g).slice(0, 3); v[k] = /^color/.test(c) ? `rgb(${n.map(x => Math.round(x * 255))})` : c; } e.remove(); return k => v[k]; };
const LETRA = 'Jakarta, ui-rounded, system-ui, sans-serif';
async function marca(cor, larg) { const s = deitado(), [, , w, H] = s.getAttribute('viewBox').split(' ').map(Number); s.style.setProperty('--t', cor('tinta')); s.style.setProperty('--o', cor('verde')); s.style.setProperty('--a', cor('apoio')); return doSvg(s, larg, Math.round(larg * H / w)); }

function cabeEm(c, t, larg, alto, tam, linha, peso = 700) {
  for (let f = tam; ; f *= .96) { c.font = `${peso} ${f}px ${LETRA}`; c.letterSpacing = `${-.034 * f}px`; const L = ['']; for (const p of t.split(' ')) { const v = L.at(-1) ? L.at(-1) + ' ' + p : p; if (c.measureText(v).width <= larg) L[L.length - 1] = v; else L.push(p); } if (f > tam * .4 && (L.length * f * linha > alto || L.some(x => c.measureText(x).width > larg))) continue;
    while (L.length > 1) { const a = L.at(-2).split(' '), v = a.at(-1) + ' ' + L.at(-1); if (a.length > 2 && c.measureText(v).width < c.measureText(a.slice(0, -1).join(' ')).width * 1.05) { L[L.length - 2] = a.slice(0, -1).join(' '); L[L.length - 1] = v; } else break; } return { f, L }; }
}

const base = (c, topo, linha) => { const m = c.measureText('Ag'), a = m.fontBoundingBoxAscent, d = m.fontBoundingBoxDescent; return topo + linha / 2 + (a - d) / 2; };

 
export const endereco = link => String(link || '').split(/[?#]/)[0].replace(/^https?:\/\//, '').replace(/\/(index\.html)?$/, '');

 
export async function cartaoDe(tipo, dados = {}, formato = 'stories', foto) {
  const t = tipoDe(tipo), f = nomeF(formato), [W, H] = FORMATOS[f], u = W / 100, d = dados, o = TIPO[t](d), P = PLANTA[f], liso = d.fundo === 'liso', cv = document.createElement('canvas'), c = cv.getContext('2d'), cor = paleta((!liso && d.fundo) || d.hora || 'manha'); cv.width = W; cv.height = H;
  await Promise.all(['700 80px Jakarta', '600 40px Jakarta', '500 40px Jakarta'].map(x => document.fonts.load(x, 'Aç2').catch(() => {}))); if (foto === undefined) foto = await fotografa(t, d).catch(e => { console.warn('cartão:', e.message); return null; }); c.imageSmoothingQuality = 'high'; c.textBaseline = 'alphabetic';
  const m = d.mostraQr !== false && !!d.link ? qr(d.linkQr || d.link) : null, pq = m ? Math.max(4, Math.floor(26.5 * u / (m.length + 8))) : 0, sq = m ? (m.length + 8) * pq : 0;
  
  const [fx, fy, fl, fa, ft] = P.frase, { f: fs, L: FL } = cabeEm(c, limpo(d.frase && t !== 'clima' ? d.frase : o.frase), fl * u, (m && P.qr[2] ? fa : f === 'quadrado' ? fa + 12 : fa) * u, ft * u, 1.12); c.letterSpacing = '0px';
  
  const [cl, cx, cy0] = liso ? P.solto : P.casa, cy = f === 'stories' && !liso ? Math.max(38, Math.min(47.2, (fy + FL.length * fs * 1.12 / u + 152) / 2 - cl * .615)) : cy0, meioX = (cx + cl / 2) * u, meioY = (cy + cl * .56) * u, ceu = c.createLinearGradient(0, 0, 0, H); ceu.addColorStop(0, cor('ceu')); ceu.addColorStop(.5, cor('ceu-2')); ceu.addColorStop(.86, cor('fundo')); c.fillStyle = ceu; c.fillRect(0, 0, W, H);
  { const R = Math.min(cl, 118) * .62 * u, luz = c.createRadialGradient(meioX, meioY, R * .1, meioX, meioY, R); luz.addColorStop(0, cor('astro')); luz.addColorStop(.5, cor('astro') + '80'); luz.addColorStop(1, cor('astro') + '00'); c.globalAlpha = parseFloat(cor('astro-forca')) / 100 || .5; c.fillStyle = luz; c.fillRect(meioX - R, meioY - R, 2 * R, 2 * R); c.globalAlpha = 1; }
  if (liso) {   const [x, y, l] = P.disco.map(v => v * u), a = l / 7, e = l * .03, elipse = (dy, tinta, k = 1) => { c.fillStyle = tinta; c.beginPath(); c.ellipse(x, y + dy, l / 2 * k, a * k, 0, 0, 7); c.fill(); }, lado = c.createLinearGradient(x - l / 2, 0, x + l / 2, 0), face = c.createRadialGradient(0, 0, 0, 0, 0, l / 2); [[0, cor('aro-ponta')], [.24, cor('aro')], [.66, cor('aro')], [1, cor('aro-ponta')]].forEach(q => lado.addColorStop(...q));
    c.save(); c.shadowColor = `rgb(${cor('sombra')} / .38)`; c.shadowBlur = l * .11; c.shadowOffsetY = l * .1; elipse(0, lado, .95); c.restore(); elipse(e, lado); c.fillRect(x - l / 2, y, l, e); [[0, cor('disco-face')], [.88, cor('disco-face-2')], [1, cor('disco-borda')]].forEach(q => face.addColorStop(...q)); c.save(); c.translate(x, y); c.scale(1, 2 / 7); c.fillStyle = face; c.beginPath(); c.arc(0, 0, l / 2, 0, 7); c.fill(); c.restore(); }
  if (foto) c.drawImage(foto, cx * u, cy * u, cl * u, cl * u * 860 / 780);
  
  { const [x, y] = P.nome, tam = (f === 'quadrado' ? 4.4 : 5) * u, n = primeiro(d), [a, b] = o.selo || nivelDe(d), txt = `${maiuscula(a)} ${num(b)}`; c.font = `600 ${tam}px ${LETRA}`; c.letterSpacing = `${-.02 * tam}px`; c.fillStyle = cor('tinta'); const lin = tam * 1.3, topo = y * u - lin / 2; c.fillText(n, x * u, base(c, topo, lin)); const px = x * u + c.measureText(n).width + 2.2 * u, tp = tam * .72; c.font = `600 ${tp}px ${LETRA}`; c.letterSpacing = '0px'; const lp = c.measureText(txt).width + 3.4 * u, ap = tp * 1.75; c.fillStyle = cor('verde-suave'); c.beginPath(); c.roundRect(px, y * u - ap / 2, lp, ap, ap / 2); c.fill(); c.fillStyle = cor('verde-texto'); c.fillText(txt, px + 1.7 * u, base(c, y * u - ap / 2, ap)); }
  
  c.font = `700 ${fs}px ${LETRA}`; c.letterSpacing = `${-.034 * fs}px`; c.fillStyle = cor('tinta'); FL.forEach((q, i) => c.fillText(q, (fx - .5) * u, base(c, fy * u + i * fs * 1.12, fs * 1.12))); c.letterSpacing = '0px';
  
  { const obj = o.objeto?.(), img = obj && (obj.matches('img') ? obj : obj.querySelector('img')), pinta = img && await imagem(img.src).catch(() => null); if (pinta) { const [mx, pe, l] = P.objeto, k = l * u / Math.max(pinta.naturalWidth, pinta.naturalHeight), w = pinta.naturalWidth * k, a = pinta.naturalHeight * k, limite = m && !P.qr[2] ? H - P.qr[1] * u - sq - 2.4 * u : H - 4 * u; c.save(); c.shadowColor = `rgb(${cor('sombra')} / .42)`; c.shadowBlur = 3 * u; c.shadowOffsetY = 1.6 * u; c.drawImage(pinta, Math.min(mx * u - w / 2, W - w - 2 * u), Math.min(pe * u, limite) - a, w, a); c.restore(); } }   
  
  { const [px, pe, l] = P.marca, s = await marca(cor, Math.round(l * u)), a = s.naturalHeight, onde = endereco(d.link), x = (m && P.qr[2] ? P.qr[0] + sq / u + 3.4 : px) * u, larg = (m && !P.qr[2] ? W - P.qr[0] * u - sq - 3 * u : W - 5 * u) - x, tam = (f === 'quadrado' ? 2.8 : 3) * u; let te = 3.4 * u, y = H - pe * u;
    c.textBaseline = 'alphabetic'; if (onde) { while (c.font = `600 ${te}px ${LETRA}`, c.letterSpacing = `${-.012 * te}px`, c.measureText(onde).width > larg) te *= .98; y -= te * 1.3; c.fillStyle = cor('tinta'); c.fillText(onde, x, base(c, y, te * 1.3)); c.letterSpacing = '0px'; }
    y -= tam * 1.4; c.font = `500 ${tam}px ${LETRA}`; c.fillStyle = cor('apoio'); c.fillText(onde ? 'Faça o seu em' : 'Eu me cuido, ele cresce junto.', x, base(c, y, tam * 1.4)); c.drawImage(s, x, y - a - 1.3 * u); }
  if (m) { const x = P.qr[2] ? P.qr[0] * u : W - P.qr[0] * u - sq, y = H - P.qr[1] * u - sq, b = .6 * u; c.save(); c.shadowColor = `rgb(${cor('sombra')} / .24)`; c.shadowBlur = 2.6 * u; c.shadowOffsetY = .9 * u; c.fillStyle = '#fff'; c.beginPath(); c.roundRect(x - b, y - b, sq + 2 * b, sq + 2 * b, 2.6 * u); c.fill(); c.restore(); c.fillStyle = '#17302F'; m.forEach((l, j) => l.forEach((v, i) => v && c.fillRect(x + (i + 4) * pq, y + (j + 4) * pq, pq, pq))); }
  return cv;
}
 
export const compoe = cartaoDe;
 
async function fotografa(t, d) { const o = TIPO[t](d), id = t === 'pet' && d.pet?.id || d.equip?.pet, est = t === 'pet' && d.pet?.estagio || d.junto?.id === id && d.junto?.estagio; return postal({ visual: d.visual, equip: d.equip, pet: id ? { id, estagio: est || 2 } : null, hora: d.fundo && d.fundo !== 'liso' ? d.fundo : d.hora || 'manha', clima: d.fundo ? null : d.ctx?.clima, solto: d.fundo === 'liso', pose: d.pose || o.pose }); }
 
export function textoPronto(tipo, d) { const o = TIPO[tipoDe(tipo)](d); return tipoDe(tipo) === 'visual' ? 'Virei personagem no LIFE UP 2027, o jogo de cuidar de você. Faz o seu, quero ver se ficou parecido.' : limpo(`${o.frase} ${o.nota ? ponto(o.nota) : ''} E você?`); }

 
const iOS = () => /iP(hone|ad|od)/.test(navigator.userAgent) || navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
const podeMenu = () => { try { return !!navigator.canShare?.({ files: [new File([new Blob(['x'])], 'a.png', { type: 'image/png' })] }); } catch { return false; } };
const POSES = [['aceno', 'Oi'], ['vitoria', 'Vitória'], ['relaxa', 'De boa'], ['duvida', 'Pensando'], ['sono', 'Segunda'], ['heroi', 'Herói'], ['paz', 'Paz'], ['joia', 'Joia'], ['danca', 'Dancinha'], ['cruzado', 'Sério'], ['selfie', 'Selfie'], ['rock', 'Rock'], ['pulo', 'Pulo'], ['costas', 'De costas']], FUNDOS = [['', 'Agora'], ['manha', 'De manhã'], ['porsol', 'Pôr do sol'], ['noite', 'De noite'], ['liso', 'Sem quarto']];
let querQr = null, formato = 'stories';
export async function compartilha(tipo, dados) {
  await Promise.all([estilo('cartao'), estilo('pecas')]); const link = dados.linkCurto || dados.link, t0 = tipoDe(tipo), d = { ...dados, link, pose: dados.pose || TIPO[t0](dados).pose }, texto = textoPronto(tipo, dados), tudo = link ? `${texto} ${link}` : texto, menuJa = podeMenu(); let arq = null, url = '', vez = 0, contou = false, foto, chaveFoto = null, mexe = false, aba = 'pose'; const conta = () => { if (!contou) { contou = true; dados.aoCompartilhar?.(); } };
  
  const comQr = () => !!link && (querQr ?? formato !== 'quadrado'), dito = `Seu cartão: ${primeiro(d)}. ${TIPO[t0](d).frase}`;
  const img = h('img', { alt: dito, draggable: false }), recado = h('p.chegando', { role: 'status', hidden: true }), vista = h('div.ca-vista', { 'aria-busy': 'true' }, img, h('span.ca-espera', { 'aria-hidden': 'true' }, simbolo()), recado), regua = h('div.regua', { role: 'tablist', 'aria-label': 'Formato' }), faixa = h('div.ca-faixa'), saidas = h('div.ca-saidas'), pe = h('div.ca-pe'), quad = (icone, curto, nome, faz) => h('button.ca-quad', { 'aria-label': nome, onclick: faz }, ic(icone), h('span', curto));
  const vai = botao(menuJa ? [ic('conversa'), 'Mandar'] : [ic('baixar'), 'Baixar'], () => menuJa ? menu() : baixa(), '', { 'data-foco': 'vai' }), baixar = menuJa && quad('baixar', 'Baixar', 'Baixar a imagem', baixa);
  
  let relR = 0; async function comEla(op, eu) {
    const diz = () => { if (eu !== vez) return; const t = navigator.onLine === false ? 'Sem internet agora. Você entra na imagem assim que ela voltar.' : 'Falta você na imagem. Está demorando um pouco.'; if (recado.textContent !== t) recado.textContent = t; recado.hidden = false; }; clearTimeout(relR); relR = setTimeout(diz, 8000);
    try { for (let i = 0, outras = 0; ; i++) try { return await fotografa(t0, op); } catch (e) { if (eu !== vez) return null; if (!e.rede && ++outras > 2) throw e; diz(); await new Promise(ok => { const f = () => { clearTimeout(r); removeEventListener('online', f); ok(); }, r = setTimeout(f, Math.min(30000, 3000 * 2 ** i)); addEventListener('online', f); }); if (eu !== vez) return null; } } finally { if (eu === vez) { clearTimeout(relR); recado.hidden = true; } }
  }
  
  async function gera() {
    const eu = ++vez; arq = null; vai.setAttribute('aria-disabled', 'true'); if (baixar) baixar.setAttribute('aria-disabled', 'true'); vista.setAttribute('aria-busy', 'true'); const [w, H] = FORMATOS[formato]; vista.style.setProperty('--p', w / H);
    try {
      const op = { ...d, mostraQr: comQr() }, k = `${d.pose}|${d.fundo || ''}`; if (!url) { const cv = await cartaoDe(tipo, op, formato, null); if (eu !== vez) return; img.src = cv.toDataURL('image/webp', .7); }   
      if (k !== chaveFoto) { const nova = await comEla(op, eu); if (eu !== vez) return; foto = nova; chaveFoto = k; } else { clearTimeout(relR); recado.hidden = true; } const cv = await cartaoDe(tipo, op, formato, foto), blob = await new Promise(r => cv.toBlob(r, 'image/png')); if (eu !== vez) return; if (!blob) throw Error('sem imagem');
      arq = new File([blob], `life-up-${t0}-${formato}.png`, { type: 'image/png' }); const velha = url; img.src = url = URL.createObjectURL(blob); await img.decode?.().catch(() => {}); if (velha) URL.revokeObjectURL(velha); vai.removeAttribute('aria-disabled'); if (baixar) baixar.removeAttribute('aria-disabled'); vista.removeAttribute('aria-busy');
    } catch (e) { if (eu !== vez) return; console.error(e); vista.removeAttribute('aria-busy'); aviso('A imagem não saiu.', 'Tentar de novo', gera); }
  }
  async function menu() { if (!arq) return; const so = { files: [arq] }, com = { ...so, text: tudo }; vibra(12); try { await navigator.share(navigator.canShare(com) ? com : so); conta(); } catch (e) { if (e.name !== 'AbortError') aviso('O menu não abriu. Baixe a imagem e poste por lá.'); } }
  const salva = () => h('a', { href: url, download: arq.name }).click();
  function baixa() { if (!arq) return; conta(); if (!iOS()) { salva(); return aviso('Imagem baixada. Agora é só postar.'); } folha({ titulo: 'Salvar imagem', corpo: [h('p', 'Segure a imagem e toque em Salvar em Fotos.'), h('img.ca-salvar', { src: url, alt: 'Cartão pronto para salvar' })], acoes: botao('Salvar em Arquivos', salva, '.segundo') }); }
  async function copia() { const { copiaLink } = await import('./partilha.js'); copiaLink(tudo, 'Texto copiado. Cole na legenda.'); }
  const muda = f => { som('clique'); f(); pinta(); gera(); }, escolha = (nome, L, v, faz, fig) => h('div.ca-tira', { role: 'radiogroup', 'aria-label': nome, onkeydown: anda }, L.map(([k, n]) => h('button.opcao', { role: 'radio', 'aria-checked': String(k === v), tabIndex: k === v ? 0 : -1, 'data-foco': nome + k, onclick: e => { const b = e.currentTarget; if (b.getAttribute('aria-checked') === 'true') return; const de = b.parentElement.querySelector('[aria-checked=true]'); if (de) { de.setAttribute('aria-checked', 'false'); de.tabIndex = -1; de.querySelector('.selo')?.remove(); } b.setAttribute('aria-checked', 'true'); b.tabIndex = 0; b.append(selo()); b.scrollIntoView({ inline: 'center', block: 'nearest', behavior: calmo() ? 'auto' : 'smooth' }); som('clique'); faz(k); gera(); } }, fig(k), n, k === v && selo())));
  const anda = e => { const s = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!s) return; e.preventDefault(); const L = [...e.currentTarget.children], n = L[(L.indexOf(document.activeElement) + s + L.length) % L.length]; n.focus(); n.click(); };
  const sai = [vai, baixar || quad('conversa', 'Zap', 'Mandar o link no zap', () => { conta(); window.open('https://wa.me/?text=' + encodeURIComponent(tudo), '_blank', 'noopener'); }), quad('copiar', 'Copiar', 'Copiar o texto', copia)];
  
  function pinta() {
    comFoco(() => {
      const abas = (nome, L, v, faz) => { regua.setAttribute('aria-label', nome); troca(regua, L.map(([k, n]) => h('button', { role: 'tab', 'aria-selected': String(k === v), 'data-foco': nome + k, onclick: () => k !== v && faz(k) }, n))); }, y = faixa.querySelector('.ca-tira')?.scrollLeft, noMeio = () => faixa.querySelector('[aria-checked=true]')?.scrollIntoView({ inline: 'center', block: 'nearest' });
      if (!veste3d()) aba = 'fundo'; regua.hidden = mexe && !veste3d();   
      if (!mexe) { abas('Formato', [['stories', 'Stories'], ['retrato', 'Post'], ['quadrado', 'Quadrado']], formato, k => muda(() => { formato = k; })); troca(faixa); troca(saidas, palavra([ic('editar', 'p'), 'Mudar o cartão'], () => { som('clique'); mexe = true; pinta(); (regua.hidden ? faixa.querySelector('[aria-checked=true]') : regua.querySelector('[aria-selected=true]')).focus({ preventScroll: true }); }, { 'data-foco': 'mudar' })); return troca(pe, sai); }
      abas('O que mudar', [['pose', 'Pose'], ['fundo', 'Fundo']], aba, k => { som('clique'); aba = k; pinta(); });
      troca(faixa, aba === 'pose' ? escolha('Pose', POSES, d.pose, k => { d.pose = k; }, k => corpo(d.visual, d.equip, { pose: k })) : escolha('Fundo', FUNDOS, d.fundo || '', k => { d.fundo = k; }, k => k === 'liso' ? h('span.ca-liso', corpo(d.visual, d.equip, { corte: 'busto' })) : ambiente(null, { hora: k || d.hora }))); if (y) faixa.firstChild.scrollLeft = y; else noMeio();
      troca(saidas, link && h('button.linha.ca-qr', { role: 'switch', 'aria-checked': String(comQr()), 'data-foco': 'codigo', onclick: () => { const v = !comQr(); muda(() => { querQr = v; }); } }, h('span.meio', h('span.t3', 'QR no cartão'), h('span.nota', 'Abre o seu convite.')), h('span.chave', { 'aria-hidden': 'true' })));
      troca(pe, botao('Pronto', () => { som('clique'); mexe = false; pinta(); saidas.querySelector('button').focus({ preventScroll: true }); }, '', { 'data-foco': 'pronto' }));
    });
  }
  pinta(); const j = dentro({ rotulo: 'Mostrar para alguém', classe: 'ca-tela', corpo: [h('div.miolo', topo('Mostrar para alguém', () => j.fecha())), vista, h('div.ca-mexe', regua, faixa, saidas), pe], aoFechar: () => { vez++; setTimeout(() => url && URL.revokeObjectURL(url), 4000); } }); gera(); return j;
}
