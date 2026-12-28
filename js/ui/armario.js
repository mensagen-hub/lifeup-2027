// Peças do armário, sem tela: o que é da pessoa, como se ganha o que falta, grupos, coleções e a figura recortada de cada item.
// A tela é eu.js; a folha do bicho é pets.js.
import { J, R, K, ITEM, ITENS, tem, resumo, hoje, vestido, temNuvem } from './app.js';
import { h, num, poe, quandoVir, temaAgora } from './base.js';
import { SLOTS, COLECOES, PACOTES, PACOTE } from '../arte/catalogo.js';
import { PRONTOS } from '../pacotes/prontos.js';
import { VENDA } from '../jogo/venda.js';
import { pegaPeca } from './vestuario.js';
import { pegaPet } from './acervo.js';
import { carregaBoneco } from './atelie.js';
import { figura, apara, INTEIRA, MANEQUIM } from './figura.js';

/* ---------- o que é da pessoa ---------- */
export const meu = id => K.podeUsar(J.s, id, tem);
let direitos = []; if (temNuvem()) import('../nuvem/loja.js').then(m => { direitos = m.loja.direitos() || []; }).catch(() => {});
/** Peça de assinatura: funciona hoje, mas volta para a loja quando a assinatura acaba */
export const emprestado = id => { const p = ITEM[id]?.pacote; return !!p && meu(id) && (p === 'clube-1up' || !!direitos.find(d => d.produto === p)?.emprestado); };
export const preco = i => i.via.tipo === 'loja' ? R.PRECO[i.rar] : 0;
/** Estágio que a pessoa escolheu mostrar. Nunca passa do estágio de verdade. */
export const estagioMostrado = (id, est = K.estadoPet(J.s, id)) => Math.min(est.estagio, +J.s.visto.estagioPet?.[id] || est.estagio);
export const petMostrado = (id = vestido().pet) => id ? { id, ...K.estadoPet(J.s, id), estagio: estagioMostrado(id) } : null;

const MES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'], EVENTO = { junina: ['Festa Junina', 'na Festa Junina'], carnaval: ['Carnaval', 'no Carnaval'], natal: ['Natal', 'no Natal'], anonovo: ['Ano-Novo', 'no Ano-Novo'] };
/** Como ganhar: { tipo, curto, longo, pct?, moedas?, falta? } */
export function comoGanha(i) {
  const v = i.via, r = resumo();
  if (i.pacote) return { tipo: 'pacote', curto: 'Coleção', longo: `Vem com ${PACOTE[i.pacote].nome}.` };
  if (v.tipo === 'loja') { const p = preco(i), falta = p - r.moedas; return { tipo: 'loja', curto: num(p), moedas: p, falta, pct: Math.min(100, r.moedas / p * 100), longo: falta > 0 ? `Faltam ${num(falta)} ${falta === 1 ? 'moeda' : 'moedas'}.` : 'Cabe no bolso.' }; }
  if (v.tipo === 'nivel') return { tipo: 'nivel', curto: 'Nível ' + v.n, pct: r.nivel / v.n * 100, longo: v.n - r.nivel === 1 ? 'Chega no próximo nível.' : `Chega no nível ${v.n}.` };
  if (v.tipo === 'chefe') { const c = R.CHEFES_MES.find(c => c.id === v.id || c.mes === +(v.mes ?? v.n)); return { tipo: 'chefe', curto: MES[c.mes - 1][0].toUpperCase() + MES[c.mes - 1].slice(1), longo: `Cai do bolso de ${c.nome}, em ${MES[c.mes - 1]}.` }; }
  if (v.tipo === 'conquista') { const q = R.CONQUISTAS.find(q => q.id === v.id); return { tipo: 'conquista', curto: 'Medalha', longo: `${q.como}.` }; }
  if (v.tipo === 'evento') { const e = EVENTO[v.id] || ['Festa', 'na festa']; return { tipo: 'evento', curto: e[0], longo: `Faça uma missão ${e[1]}.` }; }
  return { tipo: v.tipo, curto: 'Em breve', longo: 'Uma hora aparece.' };
}
/** Quanto falta, em dias mais ou menos. Só o que se ganha jogando: nível, medalha e chefe que ainda vem. O resto devolve null */
const distancia = i => { const v = i.via, r = resumo(); if (i.pacote) return null; if (v.tipo === 'nivel') return Math.max(1, v.n - r.nivel) * 5; if (v.tipo === 'conquista') return v.id === 'dias100' ? Math.max(1, 100 - r.diasAtivos) : 45; if (v.tipo === 'chefe') { const c = R.CHEFES_MES.find(c => c.id === v.id || c.mes === +(v.mes ?? v.n)), d = c.mes - +hoje().slice(5, 7); return d < 0 ? null : d * 30 + 5; } return null; };
/** As mais perto de ganhar, sem nada de compra */
export const proximas = (L, max = 4) => L.map(i => [i, distancia(i)]).filter(x => x[1] !== null).sort((a, b) => a[1] - b[1]).slice(0, max).map(x => x[0]);
export const nomeSlot = s => SLOTS.find(x => (x.id || x[0]) === s)?.[1] || s;

/* ---------- listas ---------- */
export const DO_CORPO = ['cabelo', 'cabeca', 'olhos', 'rosto', 'pescoco', 'torso', 'pernas', 'pes', 'pulso', 'mao', 'costas', 'efeito'];
/** Dezesseis lugares viram dez palavras: [id, nome, slots] */
export const GRUPOS = [['cima', 'Blusas', ['torso', 'pescoco']], ['cabeca', 'Cabeça', ['cabeca']], ['cabelo', 'Cabelo', ['cabelo']], ['baixo', 'Calças', ['pernas']], ['pes', 'Pés', ['pes']], ['rosto', 'Rosto', ['rosto', 'olhos']], ['mao', 'Mãos', ['mao', 'pulso']], ['costas', 'Costas', ['costas']], ['brilho', 'Brilhos', ['efeito']], ['pose', 'Poses', ['pose', 'festa', 'entrada']], ['moldura', 'Molduras', ['moldura']]];
export const grupoDe = slot => GRUPOS.find(g => g[2].includes(slot))?.[0];
const ORDEM = { nivel: 0, loja: 1, conquista: 2, chefe: 3, evento: 4 };
/** Peças que contam para a pessoa: primeiro as dela, depois as que faltam, da mais perto para a mais longe. As de coleção só aparecem para quem tem. */
export function doSlot(...slots) { const a = [], b = []; for (const i of ITENS) if (slots.includes(i.slot)) { if (meu(i.id)) a.push(i); else if (!i.pacote) b.push(i); } b.sort((x, y) => (ORDEM[x.via.tipo] ?? 9) - (ORDEM[y.via.tipo] ?? 9) || (x.via.n || preco(x)) - (y.via.n || preco(y))); return [...a, ...b]; }
export const gruposUteis = () => GRUPOS.filter(g => ITENS.some(i => g[2].includes(i.slot) && (!i.pacote || meu(i.id))));
/** Coleções do jogo e, depois, as da loja que já têm arte. Sem VENDA, de cada pacote só aparece o que já é da pessoa. */
export const paginas = () => [...Object.entries(COLECOES).map(([id, nome]) => ({ id, nome: Array.isArray(nome) ? nome[0] : nome, itens: ITENS.filter(i => i.colecao === id && !i.pacote) })), ...PACOTES.filter(p => !VENDA || PRONTOS.includes(p.id) || tem(p.id)).map(p => ({ id: p.id, nome: p.nome, pacote: p, itens: p.itens.map(i => ITEM[i]).filter(i => VENDA || meu(i.id)) }))].filter(p => p.itens.length);
/** Nome curto para caber embaixo de um desenho */
export const curto = i => i.nome.split(',')[0];

/* ---------- figura: a peça vestida num manequim de uma cor só, sem caixa. A arte é de figura.js; aqui ficam a fila e o guardado. ---------- */
export const LUZ = { claro: { ambiente: '#eef3ff', chave: { x: -.45, y: .75, z: .5, cor: '#fffaf0' }, borda: null }, escuro: { ambiente: '#cdd4f2', chave: { x: -.5, y: .6, z: .6, cor: '#eef2ff' }, borda: '#b7c6ff' } };
const prontas = new Map();
// Um desenho por folga, primeiro o que está à vista. Com a lista rolando, a fila espera: o dedo nunca disputa com o desenho.
const fila = []; let anda = false, rolou = -1e9; addEventListener('scroll', () => { rolou = performance.now(); }, { capture: true, passive: true });
const folga = f => (self.requestIdleCallback ? requestIdleCallback(f, { timeout: 300 }) : setTimeout(f, 12));
const passo = async () => { if (performance.now() - rolou < 140) return void setTimeout(passo, 80); const k = fila.findIndex(t => t.perto), t = fila.splice(Math.max(0, k), 1)[0]; if (!t) { anda = false; return; } if (t.c.isConnected) await t.faz(); folga(passo); };
const naFila = (c, faz, perto = true) => { const t = { c, faz, perto }; fila.push(t); if (!anda) { anda = true; folga(passo); } return t; };
async function desenha(id, visual, lado, tema) {
  const i = ITEM[id], luz = LUZ[tema];
  if (i.slot === 'pet') { const { Tela } = await import('../mundo/tela.js'), P = await pegaPet(id); for (const L of [lado, 60, 84, 110]) { const t = new Tela(L, L); P.pinta(t, L >> 1, L - 6, { anim: 'parado', t: 1, estagio: petMostrado(id)?.estagio || 1, luz, giro: -.3 }); const r = apara(t); if (L === 110 || r && r.w < L - 1 && r.h < L - 7) return r && r.w <= lado * 1.15 && r.h <= lado * 1.15 ? r : encolhe(r, lado); } }
  const [B, p] = await Promise.all([carregaBoneco(), pegaPeca(id)]);
  if (i.slot === 'moldura') { if (!p?.pinta) return null; const { Tela } = await import('../mundo/tela.js'), t = new Tela(lado, lado); p.pinta(t, 0, 0, lado, lado, 0); return t; }
  if (i.slot === 'efeito') { const { Tela } = await import('../mundo/tela.js'), T = new Tela(96, 156), corpo = B.boneco(visual, {}), op = { anim: p?.anim || 'parado', quadro: 3, giro: .2, luz }, g = B.personagem(visual, {}, op); try { p?.atras?.(T, 48, 152, 1.3, corpo, op); } catch {} T.cola({ w: g.w, h: g.h, p: g.p.map(v => v && MANEQUIM[tema]) }, 0, 0); try { p?.frente?.(T, 48, 152, 1.3, corpo, op); } catch {} return T.pedaco(48 - (lado >> 1), 18, lado, lado); }
  return !p || p.semArte && !p.anim ? null : figura(B, p, i.slot, visual, lado, luz, MANEQUIM[tema]);
}
const encolhe = (g, lado) => { const k = Math.ceil(Math.max(g.w, g.h) / lado), w = g.w / k | 0, H = g.h / k | 0, p = new Uint32Array(w * H); for (let y = 0; y < H; y++) for (let x = 0; x < w; x++) p[y * w + x] = g.p[(y * k + (k >> 1)) * g.w + x * k + (k >> 1)]; return { w, h: H, p }; };
/** Canvas do tamanho certo que se preenche sozinho. lado em px de arte; esc = px de CSS por px de arte. O manequim só copia o corpo da pessoa: trocar de cor ou de cabelo não refaz nada. */
export function figuraDe(id, { lado = 38, esc = 2 } = {}) {
  const { slot } = ITEM[id]; if (slot === 'efeito') { lado *= 2; esc /= 2; }   // brilho precisa de espaço em volta: o dobro de desenho no mesmo lugar
  const c = h('canvas.pixel', { width: lado, height: lado, 'aria-hidden': 'true', style: `width:${lado * esc}px;height:${lado * esc}px` }), tema = temaAgora(), pet = slot === 'pet', visual = INTEIRA.has(slot) ? J.s.visual : { corpo: J.s.visual.corpo, pele: 4, cabelo: 1 }, k = [id, lado, tema, pet ? petMostrado(id)?.estagio : JSON.stringify(visual)].join('|');
  const pinta = g => { c.dataset.pronta = 1; if (g) c.getContext('2d').drawImage(poe(document.createElement('canvas'), g), (lado - g.w) >> 1, pet ? lado - g.h - 2 : (lado - g.h) >> 1); };
  if (prontas.has(k)) pinta(prontas.get(k)); else { const t = naFila(c, async () => { try { const g = prontas.has(k) ? prontas.get(k) : await desenha(id, visual, lado, tema); if (prontas.size > 500) prontas.clear(); prontas.set(k, g); pinta(g); } catch (e) { console.warn('figura', id, e); } }, false); quandoVir(c, () => { t.perto = true; }); } return c;
}
/** Janelinha de um cenário na hora pedida, em px de CSS. A cena é montada maior e reduzida, para caber inteira. */
export function vista(id, w, H, ctx = {}) {
  const d = Math.min(3, devicePixelRatio || 1), c = h('canvas', { width: Math.round(w * d), height: Math.round(H * d), 'aria-hidden': 'true' }), g = c.getContext('2d');
  quandoVir(c, () => naFila(c, async () => { try { const { carregaCenario, pintaTudo } = await import('../cenario/index.js'), q = await carregaCenario(id), n = 300 / w; g.scale(d / n, d / n); pintaTudo(g, q, w * n, H * n, { hora: 15, clima: { tipo: 'sol' }, mes: 1, tema: temaAgora(), papel: getComputedStyle(c).getPropertyValue('--fundo').trim(), ...ctx }); } catch (e) { console.warn('vista', id, e); } })); return c;
}
