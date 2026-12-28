// Pôster de compartilhar: fundo suave, a pessoa grande, uma frase e o logotipo pequeno.
//
//   const canvas = await cartaoDe(tipo, dados, formato);
//
// formato: 'stories' (1080x1920) · 'retrato' (1080x1350) · 'quadrado' (1080x1080). 'feed' é o nome antigo de 'retrato'.
// dados de quem joga, iguais para todos (partilha.js monta com dadosCartao): { nome, visual, equip, nivel, link, linkQr, ctx, cena }
// tipo e o que ele lê além disso:
//   visual     look de agora. É também o convite. (nome antigo: personagem)
//   nivel      nivel
//   medalha    conquista: { id, nome, frase }          (nome antigo: conquista)
//   semana     dias                                    (sem dias: usa stats)
//   mes        retro: { diasAtivos }                   ano    retro: { diasAtivos, nivelFim }   (nome antigo: retro)
//   chefe      chefe: { id, nome }
//   pet        pet: { id, nome, estagio }              (sem pet: o que está junto)
//   pacote     pacote: { nome }                        (o equip já deve vir vestido)
//   meta       meta: { nome, cat, privada }            meta privada vira "uma meta secreta", sempre
//   desafio    desafio: { nome, feito, alvo }          clima  frase
// opções: pose (nome de pose do boneco) · cenario (id: troca o fundo liso pelo lugar) · mostraQr · frase (troca a frase grande)
// O pôster nunca mostra treino, saúde, peso nem valor. compartilha(tipo, dados) abre a folha com prévia, formato e envio.
import { ITEM } from '../arte/catalogo.js';
import { h, ic, troca, folha, aviso, vibra, comFoco } from './base.js';
import { carregaBoneco } from './atelie.js';
import { pegaPecas, pegaPeca } from './vestuario.js';
import { pegaPet } from './acervo.js';
import { quadroDe } from './quadro.js';
import { estilo } from './estilo.js';
import { qr } from './qr.js';
import { LOGO, PARTES, CORES as MARCA } from './logo.js';

export const FORMATOS = { stories: [1080, 1920], retrato: [1080, 1350], quadrado: [1080, 1080] };
const ANTIGO = { personagem: 'visual', conquista: 'medalha', retro: 'ano' }, nomeF = f => f === 'feed' ? 'retrato' : FORMATOS[f] ? f : 'stories';
// o pôster é sempre claro: valores iguais aos tokens de estilo.css no tema claro
const TINTA = '#202334', FRACA = '#5B6274', PAPEL = '#F7F8FC', LUZ = { ambiente: '#eef3ff', chave: { x: -.45, y: .75, z: .5, cor: '#fffaf0' }, borda: null };
const TOM = { azul: ['#DCE7FE', '#C9EEDC'], verde: ['#DDF5E9', '#BFE8D3'], ouro: ['#FFF3D3', '#FFE29A'], lilas: ['#EDE8FE', '#D3C7FC'], coral: ['#FFE9E5', '#FFCBC3'] };
const MES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'], AREA = { saude: 'saúde', saber: 'saber', grana: 'grana', carreira: 'carreira', bem: 'mente', viver: 'viver', livre: 'vida' };
const limpo = t => String(t ?? '').replace(/[\p{Extended_Pictographic}\u200d\ufe0f\u{1f3fb}-\u{1f3ff}]/gu, '').replace(/\s+/g, ' ').trim(), num = n => Math.round(+n || 0).toLocaleString('pt-BR'), plural = (n, um, uns) => `${num(n)} ${+n === 1 ? um : uns}`, primeiro = d => limpo(d.nome).split(' ')[0].slice(0, 14) || 'Player 1', ponto = t => /[.!?…]$/.test(t) ? t : t + '.';
const fraseMeta = m => ({ saude: 'O sofá mandou lembranças.', saber: 'Vou citar isso em toda conversa.', grana: 'Meu extrato chorou, mas foi de orgulho.', carreira: 'Atualizei o currículo e o ego.', bem: 'Cuidei de mim e ninguém precisou mandar.', viver: 'Vivi. Tem foto, tem testemunha e tem recibo.' })[m.cat] || 'Era só uma ideia no bloco de notas.';
const fraseChefe = id => ({ boleto: 'Pago, protocolado e sem juros.', segunda: 'Terça já pediu calma.', carrinho: 'Fechei a aba. Sem comprar nada.', pendencias: 'O além recebeu tudo com firma reconhecida.', edredom: 'Dobrado. Com as pontas alinhadas.', cincominutos: 'Foram cinco minutinhos mesmo. Cronometrados.', soneca: 'Levantei no primeiro toque.', preguica: 'Ele ia reagir, mas ficou pra depois.', louca: 'Pia vazia. Sim, inclusive a panela de arroz.', procrastinacao: 'Ia vencer amanhã. Venci hoje.', scroll: 'Achei o fim do feed. Não tem nada lá.', delivery: 'Cozinhei. O motoboy passou só pra dar oi.' })[id] || 'Deu trabalho, mas deu certo.';
const diasDe = d => d.dias ?? d.retro?.diasAtivos ?? (d.stats || []).find(s => /dias? (na|em|ativo|jogando)/.test(s?.[1]))?.[0] ?? 0;
/** Cada tipo é só isto: um tom, uma pose, uma frase grande e uma linha pequena */
const TIPO = {
  visual: d => ({ tom: 'azul', pose: 'aceno', frase: 'Virei personagem. Falta você.' }),
  nivel: d => ({ tom: 'ouro', pose: 'heroi', frase: `Cheguei no nível ${d.nivel || 1}.`, nota: 'Na vida real mesmo, com boleto e tudo.' }),
  medalha: d => ({ tom: 'lilas', pose: 'vitoria', frase: ponto(limpo(d.conquista?.nome) || 'Medalha nova'), nota: limpo(d.conquista?.frase) || 'Medalha nova na parede.' }),
  semana: d => ({ tom: 'verde', pose: 'joia', frase: `${plural(diasDe(d), 'dia', 'dias')} por mim nesta semana.`, nota: 'O sofá não quis comentar.' }),
  mes: d => ({ tom: 'verde', pose: 'paz', frase: `${plural(diasDe(d), 'dia', 'dias')} por mim em ${MES[(d.ctx?.mes || new Date().getMonth() + 1) - 1]}.`, nota: 'Autógrafo só depois do almoço.' }),
  ano: d => ({ tom: 'ouro', pose: 'vitoria', frase: `${plural(diasDe(d), 'dia', 'dias')} por mim em 2027.`, nota: `E cheguei no nível ${d.retro?.nivelFim ?? d.nivel ?? 1}.` }),
  chefe: d => ({ tom: 'coral', pose: 'cruzado', frase: `Venci: ${ponto(limpo(d.chefe?.nome) || 'o chefe do mês')}`, nota: fraseChefe(d.chefe?.id) }),
  pet: d => ({ tom: 'azul', pose: 'mostra', frase: `Conheça ${ponto(limpo(d.pet?.nome) || 'meu pet')}`, nota: 'Ajuda pouco. Anima muito.' }),
  pacote: d => ({ tom: 'lilas', pose: 'heroi', frase: ponto(limpo(d.pacote?.nome) || 'Visual novo'), nota: 'Vesti e não tiro mais.' }),
  meta: d => ({ tom: 'verde', pose: 'festa', frase: d.meta?.privada !== false || !d.meta?.nome ? 'Concluí uma meta secreta.' : ponto(limpo(d.meta.nome)), nota: d.meta?.privada !== false ? `Área: ${AREA[d.meta?.cat] || 'vida'}. Nem adianta perguntar` : fraseMeta(d.meta) }),
  desafio: d => ({ tom: 'verde', pose: 'aponta', frase: `Já somamos ${num(d.desafio?.feito)} de ${num(d.desafio?.alvo)}. Falta você.`, nota: ponto(limpo(d.desafio?.nome) || 'Desafio da galera') }),
  clima: d => ({ tom: 'azul', pose: ['chuva', 'tempestade'].includes(d.ctx?.clima?.tipo) ? 'guardachuva' : 'aponta', frase: ponto(limpo(d.frase) || 'O tempo virou'), nota: limpo(d.missao) }),
};
const tipoDe = t => { t = ANTIGO[t] || t; return TIPO[t] ? t : 'visual'; };

/* ---------- desenho ---------- */
const canvasDe = g => { const c = document.createElement('canvas'); c.width = g.w; c.height = g.h; c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(g.p.buffer.slice(g.p.byteOffset, g.p.byteOffset + g.p.byteLength)), g.w, g.h), 0, 0); return c; };
const apara = ({ w, h: H, p }) => { let a = w, b = 0, c = H, d = 0; for (let y = 0, i = 0; y < H; y++) for (let x = 0; x < w; x++, i++) if (p[i]) { if (x < a) a = x; if (x > b) b = x; if (y < c) c = y; if (y > d) d = y; } const W = b - a + 1, A = d - c + 1, r = new Uint32Array(W * A); for (let y = 0; y < A; y++) r.set(p.subarray((y + c) * w + a, (y + c) * w + a + W), y * W); return { w: W, h: A, p: r }; };
function linhas(c, t, larg, max) { const L = ['']; for (const p of t.split(' ')) { const v = L.at(-1) ? L.at(-1) + ' ' + p : p; if (c.measureText(v).width <= larg) L[L.length - 1] = v; else L.push(p); } if (L.length > 1 && c.measureText(L.at(-1)).width < larg * .45) for (let k = 0; k < 6; k++) { const a = L[L.length - 2].split(' '), v = a.at(-1) + ' ' + L.at(-1); if (a.length > 1 && c.measureText(v).width < c.measureText(a.slice(0, -1).join(' ')).width) { L[L.length - 2] = a.slice(0, -1).join(' '); L[L.length - 1] = v; } else break; } return L; }
async function gente(d, pose, x, y, cabe, teto, c, giro = .2) {
  const B = await carregaBoneco(), eq = Object.fromEntries(Object.entries(d.equip || {}).filter(([s, i]) => ITEM[i] && !['pet', 'cenario'].includes(s))), b = B.boneco(d.visual || {}, await pegaPecas(eq)), n = B.QUADROS[pose] || 8, op = { anim: B.QUADROS[pose] ? pose : 'parado', quadro: Math.min(n - 1, pose === 'aceno' ? 2 : 3), giro, luz: LUZ }, q = quadroDe(b, op), e = Math.max(3, Math.min(teto, Math.floor(cabe / -q.y)));
  sombra(c, x, y, 23 * e, 3.4 * e); const { Tela } = await import('../mundo/tela.js'), T = new Tela(200, 210), X = 100, Y = 196, G = (await Promise.all(['efeito', 'costas', 'mao'].map(s => eq[s] && pegaPeca(eq[s])))).filter(p => p?.atras || p?.frente?.length > 2); for (const g of G) try { g.atras?.(T, X, Y, 1.3, b, op); } catch {} T.cola(q, X + q.x, Y + q.y); for (const g of G) try { g.frente?.(T, X, Y, 1.3, b, op); } catch {}
  c.imageSmoothingEnabled = false; c.drawImage(canvasDe(T), Math.round(x - X * e), Math.round(y - Y * e), 200 * e, 210 * e); return e;
}
const sombra = (c, x, y, a, b) => { c.fillStyle = 'rgba(32,35,52,.13)'; c.beginPath(); c.ellipse(x, y, a, b, 0, 0, 7); c.fill(); };
async function bicho(id, estagio, x, y, e, c, giro = -.35) { const P = await pegaPet(id); if (!P) return; const { Tela } = await import('../mundo/tela.js'), T = new Tela(150, 130); P.pinta(T, 75, 112, { anim: 'parado', t: 1, estagio: estagio || 1, luz: LUZ, giro }); sombra(c, x, y, 17 * e, 2.6 * e); c.imageSmoothingEnabled = false; c.drawImage(canvasDe(T), Math.round(x - 75 * e), Math.round(y - 112 * e), 150 * e, 130 * e); }
const arte = (c, g, x, y, e) => { const a = apara(g); c.imageSmoothingEnabled = false; c.drawImage(canvasDe(a), Math.round(x - a.w * e / 2), Math.round(y - a.h * e), a.w * e, a.h * e); return a; };

// Composição e ritmo de site/capa.png: margem de 84, céu e um morro largo, a pessoa grande com os pés no morro, o nome e a frase alinhados à esquerda,
// a marca no pé e o QR, menor, na mesma base. No quadrado liso, texto de um lado e pessoa do outro, igual à capa.
export async function cartaoDe(tipo, dados = {}, formato = 'stories') {
  const t = tipoDe(tipo), f = nomeF(formato), [W, H] = FORMATOS[f], d = dados, o = TIPO[t](d), cv = document.createElement('canvas'), c = cv.getContext('2d'), alto = f === 'stories', q = f === 'quadrado', par = ['medalha', 'chefe', 'pet'].includes(t), temQr = d.mostraQr !== false && !!d.link, deLado = q && !d.cenario && !(par && temQr), tom = TOM[o.tom], letra = (p, n) => { c.font = `${p} ${n}px "Nunito Sans", system-ui, sans-serif`; }; cv.width = W; cv.height = H;
  await Promise.all(['800 80px "Nunito Sans"', '700 40px "Nunito Sans"'].map(x => document.fonts.load(x, 'Aç2').catch(() => {})));
  // no Stories, 250 px em cima e embaixo são da rede social: ali não vai nada importante
  const lado = 84, teto = alto ? 260 : lado, base = alto ? 1660 : H - lado, m = temQr ? qr(d.linkQr || d.link) : null, pq = m && 4, sq = m ? (m.length + 6) * pq : 0, k = q ? 4 : 5, hMarca = LOGO.h * k;
  const nome = primeiro(d), frase = limpo(d.frase && t !== 'clima' ? d.frase : o.frase), larg = deLado ? 430 : W - lado * 2 - (m ? sq + 48 : 0), tn = q ? 84 : 104, tf = deLado ? 50 : q ? 50 : 60, corpo = L => tn + 14 + L.length * tf * 1.24;
  letra(700, tf); const L = linhas(c, frase, larg, deLado ? 4 : 3), pe = deLado ? base - 24 : Math.round(base - hMarca - (q ? 40 : 56) - corpo(L) - (d.cenario ? 104 : 88)), yNome = deLado ? lado : pe + (d.cenario ? 104 : 88);
  c.fillStyle = tom[0]; c.fillRect(0, 0, W, H);
  if (d.cenario) { const { carregaCenario, pintaTudo } = await import('../cenario/index.js'), cena = Object.create(await carregaCenario(d.cenario), { objetos: { value: () => [] } }), e = W / 390, cx = { hora: 15, clima: { tipo: 'sol' }, mes: 1, ...d.ctx, tema: 'claro', papel: PAPEL, evento: null }; c.fillStyle = PAPEL; c.fillRect(0, 0, W, H); c.save(); c.scale(e, e); pintaTudo(c, cena, 390, (pe + 66) / e, cx); c.restore(); }
  else { const y = pe - (deLado ? 96 : 24); c.fillStyle = tom[1]; c.beginPath(); c.moveTo(0, y + 36); c.quadraticCurveTo(W / 2, y - 132, W, y + 36); c.lineTo(W, H); c.lineTo(0, H); c.fill(); }
  // nome, frase e marca
  c.textBaseline = 'alphabetic'; c.textAlign = 'left'; c.fillStyle = TINTA; let n = tn; for (; n > 48; n -= 4) { letra(800, n); if (c.measureText(nome).width <= larg) break; } c.letterSpacing = '-2px'; c.fillText(nome, lado - 4, yNome + tn * .76); c.letterSpacing = '0px'; letra(700, tf); L.forEach((l, i) => c.fillText(l, lado, yNome + tn + 14 + tf * .9 + i * tf * 1.24));
  c.save(); c.translate(lado, base - hMarca); c.scale(k, k); c.fillStyle = MARCA.claro[0]; c.fill(new Path2D(PARTES.letras)); c.fillStyle = MARCA.claro[1]; c.fill(new Path2D(PARTES.seta)); c.restore();
  // QR na mesma base da marca: à direita, ou ao lado dela no quadrado liso
  if (m) { const X = deLado ? lado + LOGO.w * k + 28 : W - lado - sq, Y = base - sq; c.fillStyle = '#fff'; c.beginPath(); c.roundRect(X, Y, sq, sq, 20); c.fill(); c.fillStyle = TINTA; m.forEach((l, j) => l.forEach((v, i) => v && c.fillRect(X + (i + 3) * pq, Y + (j + 3) * pq, pq, pq))); }
  // gente: a maior escala inteira que cabe
  const px = W * (deLado ? .73 : par ? t === 'chefe' ? .27 : .32 : .5), e = await gente(d, d.pose || o.pose, px, pe, pe - teto, t === 'chefe' ? 7 : 9, c, deLado ? -.2 : par ? .35 : .2), pet = d.pet?.id ? d.pet : d.equip?.pet ? { id: d.equip.pet, estagio: d.estagioPet } : null;
  const meio = deLado ? .3 : .71, vao = deLado ? base - hMarca - 40 - (yNome + corpo(L)) - 30 : pe - teto, yPar = deLado ? base - hMarca - 48 : pe;   // o par da pessoa: chefe, medalha ou pet
  if (t === 'chefe') { const { chefe } = await import('../mundo/chefes.js'), g = apara(chefe(d.chefe?.id || 'boleto', 'derrota', 7)), n = Math.max(2, Math.min(e + 1, Math.floor((deLado ? 420 : 600) / g.w), Math.floor(vao / g.h))); sombra(c, W * meio, yPar - 6, g.w * n * .42, 5 * n); arte(c, g, W * meio, yPar, n); }
  else if (t === 'medalha') { const { medalha } = await import('../mundo/medalhas.js'), y = deLado ? yPar : pe - 20 * e; arte(c, medalha(d.conquista?.id), W * meio, y, Math.max(4, Math.min(11, Math.floor(Math.min(W * .4, vao) / 40)))); }
  else if (t === 'pet' && pet) await bicho(pet.id, pet.estagio, W * meio, yPar + 4, Math.max(3, Math.min(e + 3, 10, Math.floor(vao / 60))), c, deLado ? .35 : -.35);
  else if (pet && !deLado) await bicho(pet.id, pet.estagio, px + 44 * e, pe + e * 2, e, c);
  return cv;
}
/** Nome antigo de cartaoDe */
export const compoe = cartaoDe;
/** Texto para a legenda: a frase, a nota e nada de particular */
export function textoPronto(tipo, d) { const o = TIPO[tipoDe(tipo)](d); return tipoDe(tipo) === 'visual' ? 'Virei personagem de videogame. Faz o seu, quero ver se ficou parecido.' : limpo(`${o.frase} ${o.nota ? ponto(o.nota) : ''} E você?`); }

/* ---------- a folha ---------- */
const iOS = () => /iP(hone|ad|od)/.test(navigator.userAgent) || navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
const podeMenu = () => { try { return !!navigator.canShare?.({ files: [new File([new Blob(['x'])], 'a.png', { type: 'image/png' })] }); } catch { return false; } };
const POSES = [['', 'Combinando'], ['parado', 'De boa'], ['aceno', 'Oi'], ['heroi', 'Herói'], ['paz', 'Paz'], ['joia', 'Joia'], ['vitoria', 'Vitória'], ['danca', 'Dancinha'], ['cruzado', 'Braços cruzados'], ['selfie', 'Selfie'], ['cafe', 'Café'], ['rock', 'Rock'], ['pensa', 'Pensando'], ['sentado', 'Sentado']];
let querQr = null, formato = 'stories';
export async function compartilha(tipo, dados) {
  await estilo('cartao'); const link = dados.linkCurto || dados.link, d = { ...dados, link, mostraQr: !!link && (querQr ?? ['visual', 'desafio'].includes(tipoDe(tipo))) }, texto = textoPronto(tipo, dados), tudo = link ? `${texto} ${link}` : texto, menuJa = podeMenu(); let arq = null, url = '', vez = 0, contou = false; const conta = () => { if (!contou) { contou = true; dados.aoCompartilhar?.(); } };
  const img = h('img', { alt: `Prévia: ${texto}`, draggable: false }), moldura = h('div.poster', img), formatos = h('div.abas', { role: 'group', 'aria-label': 'Formato' }), ajuste = h('div.poster-ajuste'), vai = h('button.botao.principal.largo', { onclick: () => menuJa ? menu() : baixa() }, ic(menuJa ? 'compartilhar' : 'baixar'), menuJa ? 'Compartilhar' : 'Baixar imagem'), baixar = menuJa && h('button.botao', { onclick: baixa }, 'Baixar');
  // a imagem fica pronta antes do toque: o iPhone só abre o menu dentro do gesto
  async function gera() {
    const eu = ++vez; arq = null; vai.disabled = true; if (baixar) baixar.disabled = true; moldura.classList.add('fazendo'); const [w, H] = FORMATOS[formato]; img.style.aspectRatio = `${w}/${H}`;
    try { await new Promise(r => setTimeout(r, 30)); if (eu !== vez) return; const cv = await cartaoDe(tipo, d, formato), blob = await new Promise(r => cv.toBlob(r, 'image/png')); if (eu !== vez) return; if (!blob) throw Error('sem imagem'); arq = new File([blob], `life-up-${tipoDe(tipo)}-${formato}.png`, { type: 'image/png' }); if (url) URL.revokeObjectURL(url); img.src = url = URL.createObjectURL(blob); await img.decode?.().catch(() => {}); vai.disabled = false; if (baixar) baixar.disabled = false; moldura.classList.remove('fazendo'); }
    catch (e) { if (eu !== vez) return; console.error(e); moldura.classList.remove('fazendo'); aviso('A imagem não saiu.', 'Tentar de novo', gera); }
  }
  async function menu() { if (!arq) return; const so = { files: [arq] }, com = { ...so, text: tudo }; vibra(12); try { await navigator.share(navigator.canShare(com) ? com : so); conta(); } catch (e) { if (e.name !== 'AbortError') aviso('O menu não abriu. Baixe a imagem e poste por lá.'); } }
  const salva = () => h('a', { href: url, download: arq.name }).click();
  function baixa() { if (!arq) return; conta(); if (!iOS()) { salva(); return aviso('Imagem baixada. Agora é só postar.'); } folha({ titulo: 'Salvar imagem', corpo: h('div.poster-ajuste', h('p', 'Segure a imagem e toque em Salvar em Fotos.'), h('img.poster-salvar', { src: url, alt: 'Pôster pronto para salvar' })), acoes: h('button.botao.largo', { onclick: salva }, 'Salvar em Arquivos') }); }
  async function copia() { const { copiaLink } = await import('./partilha.js'); copiaLink(tudo, 'Texto copiado. Cole na legenda.'); }
  const op = (L, v, faz) => h('div.opcoes.corre', L.map(([k, n]) => h('button.opcao', { 'aria-pressed': k === v, onclick: () => { faz(k); pinta(); gera(); } }, n)));
  function pinta() {
    comFoco(() => { troca(formatos, [['stories', 'Stories'], ['retrato', 'Retrato'], ['quadrado', 'Quadrado']].map(([k, n]) => h('button', { 'aria-pressed': formato === k, onclick: () => { if (formato === k) return; formato = k; pinta(); gera(); } }, n))); const y = ajuste.querySelector('.opcoes')?.scrollLeft;
      troca(ajuste, h('p.t-3', 'Pose'), op(POSES, d.pose || '', k => { d.pose = k || undefined; }), h('p.t-3', 'Fundo'), op([['', 'Liso'], [dados.cena || 'quarto', 'Meu cenário']], d.cenario || '', k => { d.cenario = k || undefined; }), link && h('button.item', { role: 'switch', 'aria-checked': !!d.mostraQr, 'aria-label': 'Mostrar QR code do convite', onclick: () => { d.mostraQr = querQr = !d.mostraQr; pinta(); gera(); } }, h('span.meio.t-3', 'QR code do convite'), h('span.interruptor', { 'aria-checked': !!d.mostraQr, 'aria-hidden': 'true' })), menuJa && h('button.item', { onclick: copia }, h('span.meio.t-3', 'Copiar o texto'), ic('copiar'))); const o = ajuste.querySelector('.opcoes'); if (y) o.scrollLeft = y; });
  }
  pinta(); const j = folha({ titulo: 'Compartilhar', classe: 'poster-folha', corpo: h('div.poster-corpo', moldura, formatos, h('details.poster-mais', h('summary', 'Mudar pose e fundo'), ajuste)), acoes: [vai, h('div.duas', h('a.botao', { href: 'https://wa.me/?text=' + encodeURIComponent(tudo), target: '_blank', rel: 'noopener', onclick: conta }, 'WhatsApp'), baixar || h('button.botao', { onclick: copia }, 'Copiar'))], aoFechar: () => { vez++; setTimeout(() => url && URL.revokeObjectURL(url), 4000); } }); gera(); return j;
}
