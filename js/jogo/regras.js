
import { nivelDoVinculo } from './vinculo.js';

 
const UM_DIA = 864e5, HORA = 36e5;
const p2 = n => String(n).padStart(2, '0');
const ms = dia => Date.UTC(+dia.slice(0, 4), +dia.slice(5, 7) - 1, +dia.slice(8, 10));
const deMs = t => new Date(t).toISOString().slice(0, 10);
export const diaDe = d => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;
export const diaValido = s => typeof s === 'string' && /^(19|20)\d\d-\d\d-\d\d$/.test(s) && !isNaN(ms(s)) && deMs(ms(s)) === s;
export const somaDias = (dia, n) => deMs(ms(dia) + n * UM_DIA);
export const difDias = (de, ate) => Math.round((ms(ate) - ms(de)) / UM_DIA);
export const diaSemana = dia => new Date(ms(dia)).getUTCDay();   
const segundas = new Map();
const segundaDe = dia => { let s = segundas.get(dia); if (!s) segundas.set(dia, s = somaDias(dia, -((diaSemana(dia) + 6) % 7))); return s; };
export const semanaDe = dia => { const de = segundaDe(dia); return { de, ate: somaDias(de, 6) }; };
const fimDoMes = dia => deMs(Date.UTC(+dia.slice(0, 4), +dia.slice(5, 7), 0));
const limita = (n, a, b) => Math.min(b, Math.max(a, n));

 
export const XP_DIF = [0, 10, 20, 30, 50, 100];
const MO_DIF = [0, 2, 4, 6, 10, 20];
export const TETO_DIA = 120;          
const DEPOIS_DO_TETO = 0.2, SOBRA_MAX = 30;   
export const CTX_POR_DIA = 3;         
export const BONUS_DO_DIA = { xp: 25, mo: 10 };
const RETORNO = { xp: 25, mo: 15 }, CHEFE = { xp: 100, mo: 80 }, REVANCHE = { xp: 50, mo: 40 };
const GRAU_MAX = 5, PCT_GRAU = 0.03;
const GOLPES_DIA = 6;                 
const dosSeis = id => /^at-/.test(id);   
const SEM_PAGA = ['limite', 'cedo', 'junto'];   
export const PRECO = { comum: 60, incomum: 150, raro: 330, epico: 700, lendario: 1600 };
export const CATEGORIAS = ['saude', 'saber', 'grana', 'carreira', 'bem', 'viver', 'livre'];

export const TAGS = ['treino', 'livro', 'boleto', 'casa', 'cozinha', 'pendencia', 'saude', 'social', 'gentileza', 'sono', 'grana', 'agua', 'cama', 'louca', 'mercado', 'delivery', 'compras', 'airfryer', 'pet', 'planta', 'familia', 'par', 'filhos', 'leitura', 'hobby', 'natureza', 'digital', 'amizade'];
const TAG_UNIDADE = { treino: 'treino', treinos: 'treino', corridas: 'treino', livro: 'livro', livros: 'livro', boleto: 'boleto', boletos: 'boleto' };

 
const curva = [0, 0];
export function xpNivel(n) {
  n = Math.max(1, Math.floor(n));
  for (let k = curva.length; k <= n; k++) curva[k] = 5 * Math.round((34 * (k - 1) ** 1.6 - 9 + 7 * Math.max(0, k - 68) ** 2) / 5);   
  return curva[n];
}
export function nivelDe(xp) {
  xp = Math.max(0, Math.floor(xp) || 0);
  let nivel = 1; while (xpNivel(nivel + 1) <= xp) nivel++;
  const base = xpNivel(nivel), total = xpNivel(nivel + 1) - base;
  return { nivel, atual: xp - base, falta: base + total - xp, total, pct: (xp - base) / total };
}
export const TITULOS = [[1, 'Iniciante'], [5, 'Aprendiz'], [10, 'Explorador'], [15, 'Determinado'], [20, 'Aventureiro'], [30, 'Especialista'], [40, 'Mestre'], [50, 'Épico'], [75, 'Lendário'], [100, 'Imortal']];
export const tituloDe = nivel => TITULOS.findLast(t => t[0] <= nivel)?.[1] ?? TITULOS[0][1];

 
let catalogo = [], porIdItem = new Map();
export function usarCatalogo(itens) { catalogo = [...itens]; porIdItem = new Map(itens.map(i => [i.id, i])); }
export const itemDe = id => porIdItem.get(id) ?? null;
export function recompensaNivel(n) {
  const r = { mo: n < 2 ? 0 : n % 10 === 0 ? 100 : n % 5 === 0 ? 50 : 15 };
  const item = catalogo.find(i => i.via.tipo === 'nivel' && i.via.n === n);
  return item ? { ...r, item: item.id } : r;
}

 
const soma = (o, k, n) => { if (k) o[k] = (o[k] || 0) + n; };
const lidos = new WeakMap();   
function contas(save) {
  let c = lidos.get(save.eventos);
  if (c?.n !== save.eventos.length) lidos.set(save.eventos, c = contaEventos(save.eventos));
  c = { ...c, bonus: new Set() };
  for (const b of save.bonus) { c.xp += b.xp; c.mo += b.mo; c.bonus.add(b.id); }
  return c;
}
function contaEventos(eventos) {
  const c = { xp: 0, mo: 0, n: 0, dias: new Map(), semanas: new Map(), metas: new Map(), cat: {}, tag: {}, tagMes: {}, horas: [] };
  for (const e of eventos) {
    const t = new Date(e.h); c.horas.push({ d: e.d, hora: t.getHours() + t.getMinutes() / 60, noDia: diaDe(t) === e.d });
    c.xp += e.xp; c.mo += e.mo; c.n++;
    let d = c.dias.get(e.d); if (!d) c.dias.set(e.d, d = { xp: 0, golpes: 0, ctx: 0, seis: 0, metas: 0, feitas: new Set() });
    d.xp += e.xp; d.feitas.add(e.m); if (e.j) (d.juntas ??= new Set()).add(e.j);
    if (!e.z) d.golpes++; if (e.t !== 'ctx') { if (!e.z) d.metas++; } else if (SEM_PAGA.includes(e.z)) ; else if (dosSeis(e.m) || e.s) d.seis++; else d.ctx++;
    const seg = segundaDe(e.d);
    let s = c.semanas.get(seg); if (!s) c.semanas.set(seg, s = { dias: new Set(), n: 0, tags: new Set(), treinos: new Set(), metas: {} });
    s.dias.add(e.d); s.n++; soma(s.metas, e.m, 1);
    if (e.tag) { s.tags.add(e.tag); if (e.tag === 'treino') s.treinos.add(e.d); soma(c.tagMes, e.tag + e.d.slice(0, 7), 1); }
    let m = c.metas.get(e.m); if (!m) c.metas.set(e.m, m = { n: 0, q: 0, dias: new Set(), ult: '' });
    m.n++; m.q += e.q ?? 1; m.dias.add(e.d); if (e.d > m.ult) m.ult = e.d;
    soma(c.cat, e.c ?? 'livre', 1); soma(c.tag, e.tag, 1);
  }
  return c;
}

export function resumo(save, dia) {
  const c = contas(save), nv = nivelDe(c.xp), saldo = c.mo - save.gasto;
  return {
    xp: c.xp, ...nv, titulo: tituloDe(nv.nivel), moedas: Math.max(0, saldo), divida: Math.max(0, -saldo),
    diasAtivos: c.dias.size, missoes: c.n, porCat: c.cat, porTag: c.tag, chefes: vencidos(save).size,
    diasSemana: dia ? c.semanas.get(segundaDe(dia))?.dias.size ?? 0 : 0,
  };
}

 
export const emFerias = (save, dia) => save.ferias.some(f => f.de <= dia && dia <= f.ate);
 
const PERTO_DO_FIM = 10, ANTES_DO_VENC = 5;   
export function periodoDe(freq, dia) {
  const n = freq.tipo === 'periodo' ? freq.meses : 1, a = +dia.slice(0, 4), m0 = Math.floor((+dia.slice(5, 7) - 1) / n) * n; return { de: deMs(Date.UTC(a, m0, 1)), ate: deMs(Date.UTC(a, m0 + n, 0)) };
}
export const vencimento = (freq, dia) => { const f = fimDoMes(dia); return dia.slice(0, 8) + p2(Math.min(freq.dia, +f.slice(8))); };
 
export const porSemana = freq => freq.tipo === 'semana' || freq.tipo === 'dias';
const noDia = (meta, dia) => meta.freq.tipo === 'dias' && meta.freq.dias.includes(diaSemana(dia));


function daSemana(save, meta, dia, c) {
  const t = meta.freq.tipo; if (t === 'periodo' || t === 'venc' || t === 'livre') {   
    const { de, ate } = t === 'livre' ? semanaDe(dia) : periodoDe(meta.freq, dia), hoje = +!!c.dias.get(dia)?.feitas.has(meta.id); let feitas = 0; for (const d of c.metas.get(meta.id)?.dias ?? []) if (d >= de && d <= ate) feitas++;
    return { feitas, alvo: t === 'periodo' ? meta.freq.vezes : t === 'venc' ? 1 : 0, antes: feitas - hoje, restam: difDias(dia, ate) + 1 };
  }
  const { de, ate } = semanaDe(dia), hoje = +!!c.dias.get(dia)?.feitas.has(meta.id);
  const feitas = c.semanas.get(de)?.metas[meta.id] ?? 0;
  const inicio = meta.criada > de && meta.criada <= ate ? meta.criada : de;
  let alvo = meta.freq.tipo === 'dias' ? meta.freq.dias.length : meta.freq.tipo === 'semana' ? Math.min(meta.freq.vezes, difDias(inicio, ate) + 1) : 1;
  alvo = Math.max(1, alvo);
  let restam = 0; for (let d = dia; d <= ate; d = somaDias(d, 1)) if (!emFerias(save, d)) restam++;
  return { feitas, alvo, antes: feitas - hoje, restam };
}

function valor(dia, dif, extra, pct, c) {
  const bruto = Math.round(XP_DIF[dif] * (1 + pct) * (extra ? 0.5 : 1));
  return aplicaTeto(bruto, MO_DIF[dif] * (extra ? 0.5 : 1), c.dias.get(dia)?.xp ?? 0);
}
function aplicaTeto(bruto, mo, jaTem) {
  const cheio = Math.min(bruto, Math.max(0, TETO_DIA - jaTem)), resto = Math.min(Math.round((bruto - cheio) * DEPOIS_DO_TETO), Math.max(0, TETO_DIA + SOBRA_MAX - jaTem - cheio));
  const xp = Math.max(1, cheio + resto);
  return { xp, mo: Math.round(mo * (bruto ? xp / bruto : 0)) };
}


export function valorCtx(save, dia, alvo, c = contas(save)) {
  const d = c.dias.get(dia), bruto = limita(Math.round((+(alvo?.xp ?? alvo) || 10) / 2), 5, 15);   
  return naoPaga(save, dia, d, alvo) ? { xp: 0, mo: 0 } : aplicaTeto(bruto, bruto / 5, d?.xp ?? 0);
}
const noLimite = (d, alvo) => dosSeis(alvo?.id) || alvo?.casa ? (d?.seis ?? 0) >= 6 : (d?.ctx ?? 0) >= CTX_POR_DIA;   
const naoPaga = (save, dia, d, alvo) => jaJunto(d, alvo) ? 'junto' : aindaCedo(save, dia, alvo) ? 'cedo' : noLimite(d, alvo) ? 'limite' : null;
 
 
const aindaCedo = (save, dia, alvo) => alvo?.folga > 1 && save.eventos.some(e => e.m === alvo.id && e.d < dia && !e.z && difDias(e.d, dia) < alvo.folga);
 
const jaJunto = (d, alvo) => !!d && (!!alvo?.tambem && d.feitas.has(alvo.tambem) || !!d.juntas?.has(alvo?.id));
export const xpLeve = xp => Math.min(xp, Math.max(5, Math.round(xp / 2)));
export const estaLeve = (save, dia) => diaValido(save.visto.leveAte) && dia <= save.visto.leveAte && difDias(dia, save.visto.leveAte) < 7;

const ehExtra = (meta, s) => !['unica', 'livre'].includes(meta.freq.tipo) && s.antes >= s.alvo;

 
const acabouDeEscolher = (save, meta, dia) => difDias(meta.criada, dia) < 7 && !save.eventos.some(e => e.m === meta.id);
export function missoesHoje(save, dia, c = contas(save)) {
  if (emFerias(save, dia)) return [];
  const lista = [], { pct } = consistencia(save, dia, c);
  for (const meta of save.metas) {
    const feita = !!c.dias.get(dia)?.feitas.has(meta.id);
    if (!feita && (meta.estado !== 'ativa' || meta.criada > dia)) continue;
    const s = daSemana(save, meta, dia, c), tipo = meta.freq.tipo, faltam = s.alvo - s.antes;
    if (!feita && (tipo === 'dias' ? !noDia(meta, dia) : tipo !== 'unica' && tipo !== 'livre' && faltam <= 0)) continue;
    const venc = tipo === 'venc' && vencimento(meta.freq, dia), longe = !feita && (tipo === 'livre' || tipo === 'periodo' && s.restam > PERTO_DO_FIM && !acabouDeEscolher(save, meta, dia) || !!venc && difDias(dia, venc) > ANTES_DO_VENC);   
    const opcional = tipo === 'dias' ? !noDia(meta, dia) : tipo === 'semana' ? faltam < s.restam : tipo === 'unica' ? meta.prazo !== dia : venc !== dia;
    const ev = feita && save.eventos.find(e => e.id === `${dia}:${meta.id}`), q = c.metas.get(meta.id)?.q ?? 0;
    const v = ev || valor(dia, meta.dif, ehExtra(meta, s), pct, c);
    lista.push({ meta, feita, opcional, ...(longe && { longe }), ...(venc && { venc }), xp: v.xp, mo: v.mo, progresso: { atual: q, total: meta.total, pct: meta.total ? Math.min(1, q / meta.total) : null }, semana: { feitas: s.feitas, alvo: s.alvo } });
  }
  return lista.sort((a, b) => a.opcional - b.opcional || !!a.longe - !!b.longe);
}


const BASTAM = 3, fezNoDia = d => d ? d.metas + d.seis + d.ctx : 0;
export function diaCompleto(save, dia, c = contas(save)) {
  const n = fezNoDia(c.dias.get(dia)); return n >= BASTAM || n > 0 && nadaDeve(save, dia, c);
}
 
export const nadaDeve = (save, dia, c = contas(save)) => missoesHoje(save, dia, c).every(m => m.opcional || m.feita);

 
export function consistencia(save, dia, c = contas(save)) {
  const fim = segundaDe(dia);
  let grau = 0, semanas = 0, seg = segundaDe(save.criado < dia ? save.criado : dia), atual = { dias: 0, alvo: 1 };
  if (difDias(seg, fim) > 1400) seg = somaDias(fim, -1400);
  for (; seg <= fim; seg = somaDias(seg, 7)) {
    const ate = somaDias(seg, 6), s = c.semanas.get(seg), dias = s?.dias.size ?? 0, uniao = new Set();
    let livres = 0, vezes = 0;
    for (let i = 0; i < 7; i++) { const d = somaDias(seg, i); if (d >= save.criado && !emFerias(save, d)) livres++; }
    for (const m of save.metas) {
      if (m.criada > ate || (m.estado !== 'ativa' && !s?.metas[m.id])) continue;
      if (m.freq.tipo === 'dias') m.freq.dias.forEach(d => uniao.add(d)); else if (m.freq.tipo === 'semana') vezes = Math.max(vezes, m.freq.vezes);
    }
    const plano = Math.max(uniao.size, vezes), alvo = Math.max(1, Math.ceil(0.6 * (plano || 3) * livres / 7));
    const cumpriu = dias >= alvo;
    if (cumpriu) { grau = Math.min(GRAU_MAX, grau + 1); semanas++; }
    else if (seg < fim && livres && plano) grau = Math.max(0, grau - 1);   
    if (seg === fim) atual = { dias, alvo };
  }
  return { grau, pct: grau * PCT_GRAU, semanas, semana: { ...atual, cumprida: atual.dias >= atual.alvo } };
}

 
export function modoRetorno(save, dia, c = contas(save)) {
  let ult = ''; for (const d of c.dias.keys()) { if (d === dia) return null; if (d < dia && d > ult) ult = d; }
  if (!ult) return null;
  let dias = 0, faltou = false;
  for (let d = somaDias(ult, 1); d < dia; d = somaDias(d, 1)) {
    if (emFerias(save, d)) continue;
    dias++;
    faltou ||= dias > 6 || missoesHoje(save, d, c).some(m => !m.opcional);   
  }
  return dias >= 4 && faltou ? { dias } : null;
}

 
export const CHEFES_MES = [
  ['boleto', 'Boleto Supremo'], ['segunda', 'Imperador da Segunda-feira'], ['carrinho', 'Monstro do Carrinho de Compras'],
  ['pendencias', 'Fantasma das Pendências'], ['edredom', 'Lorde Edredom'], ['cincominutos', 'Doutor Só Mais Cinco Minutinhos'],
  ['soneca', 'Monstrinho da Soneca'], ['preguica', 'Dragão da Bateria Fraca'], ['louca', 'Kraken da Louça Suja'],
  ['procrastinacao', 'Monstro da Procrastinação'], ['scroll', 'Senhor do Scroll Infinito'], ['delivery', 'Rei do Delivery'],
].map(([id, nome], i) => ({ id, nome, mes: i + 1 }));
const chefeDe = mes => CHEFES_MES[+mes.slice(5, 7) - 1];
const vencidos = save => new Set(Object.values(save.chefes).filter(x => x.venceu).map(x => x.id));


const golpesDe = (serve, c) => { let n = 0; for (const [d, x] of c.dias) if (serve(d)) n += Math.min(GOLPES_DIA, x.golpes); return n; };


const JANELA = 28, PESO_DO_PLANO = 7, FOLGA = 0.6, VIDA_MIN = 6, VIDA_DE_ESTREIA = 8;   
export const VIDA_MAX = 110;
export function vidaDoChefe(save, dia, c = contas(save)) {
  let plano = 0, dias = 0; const n = limita(difDias(save.criado, dia), 0, JANELA), de = somaDias(dia, -n);
  for (let d = dia; d <= fimDoMes(dia); d = somaDias(d, 1)) {
    if (emFerias(save, d)) continue; dias++;
    for (const m of save.metas) if (m.estado === 'ativa') plano += m.freq.tipo === 'semana' ? m.freq.vezes / 7 : m.freq.tipo === 'periodo' ? m.freq.vezes / (30 * m.freq.meses) : m.freq.tipo === 'venc' ? 1 / 30 : +noDia(m, d);
  }
  const porDia = (golpesDe(d => d >= de && d < dia, c) + PESO_DO_PLANO * plano / Math.max(1, dias)) / (n + PESO_DO_PLANO);
  return limita(Math.round(porDia * dias * FOLGA), n < JANELA && dias > 1 ? VIDA_DE_ESTREIA : VIDA_MIN, VIDA_MAX);
}
const golpesDoMes = (mes, c) => golpesDe(d => d.startsWith(mes), c);
 
export const golpesEm = (eventos, mes) => golpesDoMes(mes, contas({ eventos, bonus: [] }));
 
export function chefeDoMes(save, dia) {
  const mes = dia.slice(0, 7), x = save.chefes[mes] ?? { vida: vidaDoChefe(save, dia), golpes: 0, venceu: null };
  return { mes, ...chefeDe(mes), mesN: +mes.slice(5), vida: x.vida, golpes: x.golpes, falta: x.vida - x.golpes, restam: GOLPES_DIA - Math.min(GOLPES_DIA, contas(save).dias.get(dia)?.golpes ?? 0), venceu: x.venceu, pct: x.golpes / x.vida, diasRestantes: difDias(dia, fimDoMes(dia)) };
}


function acertaChefes(s, dia, idEv, era) {
  const mes = dia.slice(0, 7), x0 = s.chefes[mes], c = contas(s), agora = golpesDoMes(mes, c), saida = { chefe: null, venceu: [] };
  if (!x0 && !agora) return saida;
  s.chefes = { ...s.chefes };
  const vida = x0?.vida ?? vidaDoChefe(s, dia, c), contados = golpesDoMes(mes, contas(era)), antes = x0?.golpes ?? 0;
  
  const firme = x0?.venceu && dia > x0.venceu && s.eventos.some(e => e.d <= x0.venceu && e.d.startsWith(mes)), total = Math.max(firme ? vida : 0, agora + (!x0 ? 0 : x0.venceu ? Math.max(0, vida - contados) : antes - contados));
  const bate = (m, vida, golpes, premio, extra) => {
    const x = s.chefes[m] ?? { id: chefeDe(m).id, venceu: null }, ganhou = golpes >= vida;
    if (ganhou && !x.venceu) { s.bonus = [...s.bonus, { id: 'chefe:' + m, d: dia, ...premio, motivo: `Venceu: ${chefeDe(m).nome}`, e: idEv }]; saida.venceu.push(m); }
    if (!ganhou && x.venceu) s.bonus = s.bonus.filter(b => b.id !== 'chefe:' + m);
    s.chefes[m] = { ...x, vida, golpes: Math.min(vida, golpes), venceu: ganhou ? x.venceu ?? dia : null, ...extra };
  };
  bate(mes, vida, total, CHEFE);
  
  if (mes.endsWith('-12') && mes > '2027') {
    let sobra = Math.max(0, total - vida);
    for (let i = 1; i < 12; i++) {
      const m = `${mes.slice(0, 4)}-${p2(i)}`, x = s.chefes[m];
      if (x?.venceu && !x.rev) continue;
      const custo = x?.rev ?? limita(Math.ceil((x?.vida ?? 12) / 2), 6, 30);
      if (sobra < custo && !x?.venceu) break;
      bate(m, x?.vida ?? 12, sobra >= custo ? x?.vida ?? 12 : 0, REVANCHE, { rev: custo });
      sobra = Math.max(0, sobra - custo);
    }
  }
  const x = s.chefes[mes];
  saida.chefe = { mes, id: x.id, nome: chefeDe(mes).nome, vida: x.vida, golpes: x.golpes, golpe: Math.max(0, x.golpes - antes), venceu: saida.venceu.includes(mes), revanches: saida.venceu.filter(m => m !== mes) };
  return saida;
}

 
const DOMESTICAS = ['boleto', 'casa', 'cozinha', 'pendencia', 'cama', 'louca', 'mercado'];
const CHUVA = ['chuva', 'tempestade'];
const util = d => { const n = diaSemana(d); return n > 0 && n < 6; };
const tag = (t, n) => x => t.split(' ').reduce((a, k) => a + (x.c.tag[k] ?? 0), 0) >= n;
const dias = n => x => x.c.dias.size >= n;
const nivel = n => x => x.nivel >= n;
const chefes = n => x => vencidos(x.save).size >= n;
const roupas = n => x => x.save.inv.filter(i => itemDe(i)?.via.tipo !== 'inicial').length >= n;
const umaSemana = f => x => [...x.c.semanas.values()].some(f);
const maiorVinculo = save => Math.max(0, ...Object.values(save.pets ?? {}).map(p => nivelDoVinculo(p.v)));
const temp = s => s.clima?.sensacao ?? s.clima?.temp ?? s.temp ?? -99;

const horas = (x, f) => x.c.horas.filter(e => f(e.hora, e.noDia));
const metasFeitas = x => x.save.metas.filter(m => m.estado === 'feita');


export const CONQUISTAS = [
  ['primeiro', 'Apertei Start', 'Conclua a primeira missão', 'Fiz uma coisa. UMA. Já quero medalha.', 15, x => x.c.n >= 1],
  ['ritmo3', 'Pegando o Ritmo', 'Cumpra 3 semanas do seu plano', 'Três semanas cumprindo o combinado. Meu eu de janeiro tá desconfiado.', 40, x => consistencia(x.save, x.dia, x.c).semanas >= 3],
  ['semanaperfeita', 'Semana Perfeita', 'Complete todos os dias planejados de uma semana', 'Semana inteira sem furar. Printem, pode não repetir.', 60, semanaPerfeita],
  ['monstro30', 'Saiu da Jaula', 'Conclua 30 treinos', '30 treinos. A camiseta encolheu ou eu que cresci?', 80, tag('treino', 30)],
  ['livros5', 'Rato de Biblioteca', 'Registre 5 leituras', 'Cinco leituras feitas. Legenda de foto não entrou na conta.', 100, tag('livro', 5)],
  ['projeto2027', 'Saiu do Papel', 'Conclua uma meta grande (épica ou com 20 missões)', 'O projeto que morava no bloco de notas agora existe.', 120, x => metasFeitas(x).some(m => m.dif === 5 || (x.c.metas.get(m.id)?.n ?? 0) >= 20)],
  ['lendavoltou', 'A Lenda Voltou', 'Volte depois de uns dias sumido', 'Sumi, voltei e vou fingir que foi férias.', 30, x => x.save.bonus.some(b => b.id.startsWith('retorno:'))],
  ['dias7', '7 Dias de Jogo', 'Jogue em 7 dias diferentes', 'Sete dias. Meu recorde anterior era a segunda-feira.', 25, dias(7)],
  ['dias30', '30 Dias de Jogo', 'Jogue em 30 dias diferentes', '30 dias. Já durou mais que muita assinatura de academia.', 60, dias(30)],
  ['dias100', '100 Dias de Jogo', 'Jogue em 100 dias diferentes', 'Cem dias. Podem cortar o bolo.', 120, dias(100)],
  ['dias200', '200 Dias de Jogo', 'Jogue em 200 dias diferentes', '200 dias. Isso já não é fase, mãe.', 180, dias(200)],
  ['dias300', '300 Dias de Jogo', 'Jogue em 300 dias diferentes', '300 dias. Nem o wi-fi daqui de casa é tão constante.', 250, dias(300)],
  ['nivel10', 'Nível 10', 'Chegue ao nível 10', 'Nível 10. Já posso opinar na vida dos outros.', 40, nivel(10)],
  ['nivel25', 'Nível 25', 'Chegue ao nível 25', 'Nível 25. O tutorial finalmente acabou.', 80, nivel(25)],
  ['nivel50', 'Nível 50', 'Chegue ao nível 50', 'Nível 50. Metade do caminho e o joelho só reclamou duas vezes.', 150, nivel(50)],
  ['nivel75', 'Nível 75', 'Chegue ao nível 75', 'Nível 75. Aceito ser chamado de lenda em ambiente profissional.', 200, nivel(75)],
  ['nivel100', 'Nível 100', 'Chegue ao nível 100', 'Zerei o jogo. Cadê os créditos subindo?', 300, nivel(100)],
  ['metadeprimeira', 'Meio Caminho Andado', 'Chegue à metade de uma meta', 'Metade da meta. Agora voltar dá o mesmo trabalho que terminar.', 40, x => x.save.metas.some(m => m.total >= 10 && (x.c.metas.get(m.id)?.q ?? 0) * 2 >= m.total)],
  ['tresmetas', 'Trinca de Metas', 'Conclua 3 metas', 'Três metas concluídas. A lista de ano novo tá até sem graça.', 120, x => metasFeitas(x).length >= 3],
  ['chefe1', 'Primeiro Tombo', 'Derrote um chefe do mês', 'Derrubei um chefe. Relaxa, RH, é do jogo.', 50, chefes(1)],
  ['chefe3', 'Caçador de Chefes', 'Derrote 3 chefes', 'Três chefes no chão e nenhuma reunião marcada.', 80, chefes(3)],
  ['chefe6', 'Terror da Chefia', 'Derrote 6 chefes', 'Seis chefes. O sétimo já pediu home office.', 120, chefes(6)],
  ['chefe12', 'Zerou a Chefia', 'Derrote os 12 chefes do ano', 'Doze chefes derrotados. Minha carteira de trabalho tremeu.', 300, chefes(12)],
  ['guardaroupa10', 'Não Tenho Roupa', 'Consiga 10 itens', 'Dez itens no armário e sigo sem ter o que vestir.', 40, roupas(10)],
  ['guardaroupa30', 'Closet de Respeito', 'Consiga 30 itens', '30 itens. Meu personagem se veste melhor que eu.', 100, roupas(30)],
  ['colecao', 'Conjuntinho', 'Complete uma coleção', 'Coleção completa. Combinou até a meia.', 80, temColecao],
  ['amigo1', 'Player 2 Entrou', 'Adicione um amigo', 'Arrumei um cúmplice. Agora são dois adiando juntos.', 30, x => x.save.amigos.length >= 1],
  ['galera', 'Bonde Formado', 'Jogue com 3 amigos ou vença um desafio da galera', 'O grupo finalmente combinou algo e aconteceu.', 80, { ok: x => x.save.amigos.length >= 3, sinal: s => s.desafioVencido }],
  ['compartilhou', 'Mostrei Para Alguém', 'Compartilhe um cartão', 'Mostrei e ganhei um joinha.', 20, { sinal: s => s.compartilhou }],
  ['madrugador', 'Galo Aposentado', 'Conclua uma missão antes das 7h', 'Fiz antes das 7. O galo pediu para eu maneirar.', 30, x => horas(x, (h, noDia) => noDia && h >= 4 && h < 7).length >= 1],
  ['coruja', 'Expediente da Coruja', 'Conclua uma missão depois das 22h', 'Resolvi às dez da noite. Produtividade não tem crachá.', 30, x => horas(x, h => h >= 22 || h < 4).length >= 1],
  ['chuva', 'À Prova d’Água', 'Conclua uma missão em dia de chuva', 'Choveu e eu fiz mesmo assim. O guarda-chuva ficou no ônibus.', 30, { sinal: (s, x) => CHUVA.includes(s.clima?.tipo ?? s.clima) && x.c.dias.has(x.dia) }],
  ['calorao', 'Derretendo, Mas Fazendo', 'Conclua uma missão com 33 graus ou mais', 'Sensação térmica de airfryer. Missão feita.', 30, { sinal: (s, x) => temp(s) >= 33 && x.c.dias.has(x.dia) }],
  ['cpf', 'CPF Sobrevivente', 'Pague um boleto', 'Paguei e sobrevivi. O saldo, nem tanto.', 30, tag('boleto', 1)],
  ['boletos', 'Lenda dos Boletos', 'Conclua 3 missões de boleto no mesmo mês', 'Três contas resolvidas no mês. O boleto que lute.', 150, x => Object.entries(x.c.tagMes).some(([k, n]) => k.startsWith('boleto') && n >= 3)],
  ['inimigodelivery', 'Inimigo do Delivery', 'Cozinhe em casa 20 vezes', 'O fogão já me chama pelo nome.', 80, tag('cozinha airfryer', 20)],
  ['paidepet', 'Pai de Pet', 'Cuide do seu bicho de verdade 10 vezes', 'Pai ou mãe de pet, com firma reconhecida pelo rabo abanando.', 50, tag('pet', 10)],
  ['melhoramigo', 'Melhor Amigo', 'Chegue ao nível 20 de vínculo com um pet', 'Ele me escolheu. Eu só assinei embaixo.', 0, x => maiorVinculo(x.save) >= 20],
  ['caramelos', 'Encantador de Caramelos', 'Ensine 5 truques a um pet', 'Cinco truques. Ele aprendeu dois e me ensinou três.', 0, x => Object.values(x.save.pets ?? {}).some(p => (p.t?.length ?? 0) >= 5)],
  ['guardiao', 'Guardião das Plantas', 'Cuide das plantas 10 vezes', 'Dez cuidados e ninguém secou. Nem a samambaia dramática.', 40, tag('planta', 10)],
  ['jardinagem', 'Mestre da Jardinagem', 'Cuide das plantas 40 vezes', 'A vizinha já pede muda. E conselho.', 90, tag('planta', 40)],
  ['casaemordem', 'Casa em Ordem', 'Cuide da casa 30 vezes', 'Dá para receber visita sem esconder nada no quarto.', 80, tag('casa louca cama', 30)],
  ['chefdecozinha', 'Chef de Cozinha', 'Cozinhe em casa 50 vezes', 'Cinquenta pratos. O alarme de fumaça tocou só em dois.', 120, tag('cozinha airfryer', 50)],
  ['leitor', 'Leitor de Respeito', 'Registre 50 leituras', 'Leio até bula. Com emoção.', 120, tag('livro leitura', 50)],
  ['familia', 'Família em Primeiro Lugar', 'Tenha 20 momentos com gente querida', 'O grupo da família agora tem foto de verdade.', 80, tag('familia filhos par social amizade', 20)],
  ['coracao', 'Coração Gigante', 'Faça 15 gentilezas', 'Quinze gentilezas. O coração pediu um tamanho maior.', 80, tag('gentileza', 15)],
  ['explorador', 'Explorador Urbano', 'Conheça ou visite 12 lugares', 'Doze lugares. O mapa já me chama pelo apelido.', 90, tag('lugar', 12)],
  ['sofa', 'Domador do Sofá', 'Mexa o corpo em 8 semanas diferentes', 'O sofá ainda chama. Hoje eu respondo em pé.', 80, x => [...x.c.semanas.values()].filter(s => s.treinos.size).length >= 8],
  ['segunda', 'Sobrevivente da Segunda-feira', 'Faça algo por você em 10 segundas', 'Dez segundas vencidas. A terça mandou um abraço.', 80, x => [...x.c.dias.keys()].filter(d => diaSemana(d) === 1).length >= 10],
  ['autocuidado', 'Rei do Autocuidado', 'Cuide de você 40 vezes', 'Quarenta carinhos em mim mesmo. Sem pedir licença.', 100, tag('cuidado', 40)],
  ['adulto', 'Adulto Funcional', 'Resolva 4 tipos de tarefa chata na mesma semana', 'Lavei, paguei e resolvi. Alguém avisa minha mãe.', 80, umaSemana(s => DOMESTICAS.filter(t => s.tags.has(t)).length >= 4)],
  ['exprocrastinador', 'Ex-Procrastinador', 'Resolva 5 pendências ou uma missão única parada há 7 dias', 'Adiei tanto que virou tradição. Hoje acabou.', 60, x => tag('pendencia', 5)(x) || x.save.metas.some(m => m.freq.tipo === 'unica' && m.estado === 'feita' && x.c.metas.get(m.id) && difDias(m.criada, x.c.metas.get(m.id).ult) >= 7)],
  ['atletasemana', 'Treino e Sofá', 'Na mesma semana, treine em 3 dias e jogue sem treino em outros 2', 'Treinei três e descansei dois. O sofá também evoluiu.', 80, umaSemana(s => s.treinos.size >= 3 && s.dias.size - s.treinos.size >= 2)],
  ['airfryer', 'Mestre da Air Fryer', 'Cozinhe em casa 10 vezes', 'Joguei na air fryer, 200 graus, 15 minutos: chef.', 50, tag('airfryer cozinha', 10)],
  ['fiscal', 'Fiscal da Própria Vida', 'Conclua 20 missões de grana', 'Abri o extrato por vontade própria. Vinte vezes.', 80, x => Math.max(x.c.cat.grana ?? 0, x.c.tag.grana ?? 0) >= 20],
  ['clt', 'Guerreiro do CLT', 'Jogue de segunda a sexta em 4 semanas', 'Bati o ponto e ainda bati a meta. Hora extra não paga.', 100, x => [...x.c.semanas.values()].filter(s => [...s.dias].filter(util).length >= 5).length >= 4],
  ['edredom', 'Domador de Edredom', 'Arrume a cama 10 vezes ou conclua missões antes das 8h em 5 dias', 'O edredom pediu para eu ficar. Fui forte cinco vezes.', 60, x => tag('cama', 10)(x) || new Set(horas(x, (h, noDia) => noDia && h >= 4 && h < 8).map(e => e.d)).size >= 5],
  ['milionario', 'Milionário em XP', 'Junte 10.000 XP', 'Rico em XP. No banco, seguimos em negociação.', 150, x => x.c.xp >= 10000],
  ['serasa', 'Doze Contas a Menos', 'Pague 12 boletos', 'Doze contas resolvidas. Já conheço o código de barras de vista.', 100, tag('boleto', 12)],
  ['patrimonio', 'Patrimônio da Academia', 'Conclua 100 treinos', '100 treinos. Já me colocaram no inventário da academia.', 200, tag('treino', 100)],
  ['ceo', 'CEO da Própria Vida', 'Conclua 10 missões em cada uma das 6 áreas', 'Assumi a presidência da minha vida. Salário: XP.', 150, x => CATEGORIAS.slice(0, 6).every(k => (x.c.cat[k] ?? 0) >= 10)],
  ['semnotificacao', 'Vim Porque Quis', 'Abra o jogo sem ninguém chamar', 'Ninguém me chamou. Eu vim. Carência ou talento?', 20, { sinal: s => s.abriuSemNotificacao }, 'fora'],
  ['cutucada', 'Dedo Nervoso', 'Cutuque o personagem 20 vezes', 'Cutuquei tanto que ele pediu crachá.', 20, { sinal: s => s.cutucada >= 20 }, true],
  ['segredoquarto', 'O Que Tem Ali Atrás?', 'Ache o segredo do quarto', 'Achei o segredo do quarto. A arrumação continua desaparecida.', 40, { sinal: s => s.achouSegredo }, true],
  ['meianoite', 'Hora Extra do Além', 'Conclua uma missão à meia-noite', 'Meia-noite e eu riscando tarefa. A Cinderela já tinha ido embora.', 40, x => horas(x, h => h < 0.25).length >= 1, 'fora'],
].map(([id, nome, como, frase, xp, r, secreta]) => ({
  id, nome, como, frase, xp, mo: xp ? Math.round(xp / 5) : 15, ...(typeof r === 'function' ? { ok: r } : r), ...(secreta === true && { secreta }), ...(secreta === 'fora' && { fora: true }),
  get item() { return catalogo.find(i => i.via.tipo === 'conquista' && i.via.id === id)?.id; },
}));

 
export const medalhasDe = save => CONQUISTAS.filter(q => !q.fora || save.conquistas[q.id]);

function semanaPerfeita({ save, dia, c }) {
  const { de, ate } = semanaDe(dia); let completos = 0;
  for (let d = de; d <= ate; d = somaDias(d, 1)) {
    const doDia = emFerias(save, d) ? [] : save.metas.filter(m => m.estado === 'ativa' && m.criada <= d && noDia(m, d));
    
    if (c.bonus.has('completo:' + d) && doDia.every(m => m.criada === d || c.dias.get(d)?.feitas.has(m.id))) completos++; else if (doDia.length) return false;
  }
  return completos >= 3 && save.metas.every(m => m.estado !== 'ativa' || m.freq.tipo !== 'semana' || m.criada > ate || (s => s.feitas >= s.alvo)(daSemana(save, m, dia, c)));
}
function temColecao({ save }) {
  const falta = {}, inv = new Set(save.inv);
  for (const i of catalogo) if (i.colecao) { falta[i.colecao] ??= [0, 0]; falta[i.colecao][0]++; if (!inv.has(i.id)) falta[i.colecao][1]++; }
  return Object.values(falta).some(([n, f]) => n >= 3 && !f);
}
const visao = (save, dia) => { const c = contas(save); return { save, dia, c, nivel: nivelDe(c.xp).nivel }; };

 

function merecidos(x) {
  const mesesChefe = new Set(), idsChefe = vencidos(x.save), diasMes = {};
  for (const [m, k] of Object.entries(x.save.chefes)) if (k.venceu) mesesChefe.add(+m.slice(5));
  for (const d of x.c.dias.keys()) soma(diasMes, +d.slice(5, 7), 1);
  const ok = {
    inicial: () => true, nivel: v => v.n <= x.nivel, conquista: v => !!x.save.conquistas[v.id],
    chefe: v => mesesChefe.has(+(v.mes ?? v.n)) || idsChefe.has(v.id), temporada: v => (diasMes[+(v.mes ?? v.n)] ?? 0) >= 8, evento: v => !!x.save.visto['ev:' + v.id],
  };
  return catalogo.filter(i => ok[i.via.tipo]?.(i.via)).map(i => i.id);
}

function premia(s, dia, sinais, idEv) {
  const r = { subiu: [], conquistas: [], recompensas: [] };
  for (let volta = 0; volta < 20; volta++) {
    const x = visao(s, dia), bonus = [];
    for (let n = 2; n <= x.nivel; n++) if (!x.c.bonus.has('nivel:' + n)) {
      const p = recompensaNivel(n);
      bonus.push({ id: 'nivel:' + n, d: dia, mo: p.mo, xp: 0, motivo: `Nível ${n}`, e: idEv });
      r.subiu.push(n); r.recompensas.push({ tipo: 'nivel', nivel: n, ...p });
    }
    for (const q of CONQUISTAS) if (!q.fora && !s.conquistas[q.id] && (q.ok?.(x) || q.sinal?.(sinais, x))) {
      s.conquistas = { ...s.conquistas, [q.id]: dia }; r.conquistas.push(q.id);
      if (!x.c.bonus.has('conquista:' + q.id)) bonus.push({ id: 'conquista:' + q.id, d: dia, mo: q.mo, xp: q.xp, motivo: q.nome, e: idEv });
      r.recompensas.push({ tipo: 'conquista', id: q.id, xp: q.xp, mo: q.mo });
    }
    const itens = merecidos(x).filter(i => !s.inv.includes(i));
    if (itens.length) { s.inv = [...s.inv, ...itens]; for (const i of itens) if (itemDe(i).via.tipo !== 'inicial') r.recompensas.push({ tipo: 'item', item: i }); }
    if (!bonus.length && !itens.length) break;
    s.bonus = [...s.bonus, ...bonus];
  }
  return r;
}
export function avaliaConquistas(save, dia, sinais = {}) {
  const s = { ...save }, r = premia(s, dia, sinais), antes = contas(save), depois = contas(s);
  return { save: s, novas: r.conquistas, subiu: r.subiu, recompensas: r.recompensas, ganhos: { xp: depois.xp - antes.xp, mo: depois.mo - antes.mo } };
}

 
const chaveNome = n => n.normalize('NFD').replace(/[^\p{L}\p{N}]/gu, '').toLowerCase() || n.trim();
const nada = save => ({ save, evento: null, ganhos: { xp: 0, mo: 0, combo: 0, diaCompleto: false, retorno: false, aviso: null }, subiu: [], recompensas: [], conquistas: [], chefe: null, metaFeita: null });


export function concluir(save, dia, agora, alvo) {
  const nao = motivo => ({ ...nada(save), motivo });
  if (typeof alvo === 'string') alvo = { t: 'meta', id: alvo };
  const h = +agora, ctx = alvo?.t === 'ctx';
  if (!alvo?.id || !diaValido(dia) || !Number.isFinite(h)) return nao('invalido');
  const hoje = diaDe(new Date(h));
  if (dia !== hoje && dia !== somaDias(hoje, -1)) return nao('fora do prazo');
  const id = `${dia}:${alvo.id}`, ja = save.eventos.find(e => e.id === id);
  if (ja) return { ...nada(save), evento: ja, motivo: 'repetida' };
  const meta = ctx ? null : save.metas.find(m => m.id === alvo.id);
  if (!ctx) {
    if (!meta) return nao('meta inexistente');
    if (meta.estado !== 'ativa') return nao('meta ' + meta.estado);
    if (meta.criada > dia && dia !== hoje) return nao('meta nova');
  }
  const c = contas(save), doDia = c.dias.get(dia), nome = (ctx ? alvo.nome || 'Missão relâmpago' : meta.nome).slice(0, 80);

  
  const i0 = save.eventos.findIndex(e => e.h > h + 3 * HORA);
  const relogio = i0 >= 0 && save.eventos.filter(e => e.h > h + 3 * HORA).length > save.eventos.slice(i0).filter(e => e.z === 'relogio').length;
  const clone = !ctx && save.eventos.some(e => e.d === dia && e.t === 'meta' && chaveNome(e.nome) === chaveNome(nome));
  const aviso = relogio ? 'relogio' : clone ? 'repetida' : ctx ? naoPaga(save, dia, doDia, alvo) : null;
  const ritmo = consistencia(save, dia, c);
  const v = aviso ? { xp: 0, mo: 0 }
    : ctx ? valorCtx(save, dia, alvo, c)
    : valor(dia, meta.dif, ehExtra(meta, daSemana(save, meta, dia, c)), ritmo.pct, c);
  
  const leve = !!meta && !!alvo.leve; if (leve && !aviso && !estaLeve(save, dia)) { v.xp = xpLeve(v.xp); v.mo = Math.round(v.mo / 2); }
  const tag = alvo.tag ?? meta?.tag ?? TAG_UNIDADE[meta?.unidade?.toLowerCase()];
  const evento = { id, d: dia, h, t: ctx ? 'ctx' : 'meta', m: alvo.id, nome, xp: v.xp, mo: v.mo, c: meta?.cat ?? alvo.cat ?? 'livre', ...(tag && { tag }), ...(meta && meta.por !== 1 && !leve && { q: meta.por }), ...(leve && { l: 1, ...(meta.freq.tipo === 'unica' && { q: 0 }) }), ...(aviso && { z: aviso }), ...(ctx && alvo.casa && { s: 1 }), ...(ctx && alvo.tambem && { j: alvo.tambem }) };

  const s = { ...save, eventos: [...save.eventos, evento] }, premios = [];
  const bonus = (chave, tipo, p, motivo) => { if (s.bonus.some(b => b.id === chave)) return false; s.bonus = [...s.bonus, { id: chave, d: dia, ...p, motivo, e: id }]; premios.push({ tipo, ...p }); return true; };
  const retorno = !relogio && !!modoRetorno(save, dia, c) && bonus('retorno:' + dia, 'retorno', RETORNO, 'Voltou para o jogo');
  let metaFeita = null;
  if (meta) {
    const m = contas(s).metas.get(meta.id);
    if (leve && meta.freq.tipo === 'unica' ? false : meta.freq.tipo === 'unica' ? !meta.total || m.q >= meta.total : meta.total && m.q >= meta.total) {
      s.metas = s.metas.map(x => x === meta ? { ...x, estado: 'feita' } : x); metaFeita = meta.id;
      
      const paga = s.bonus.reduce((n, b) => n + (b.id.startsWith('feita:') ? b.xp : 0), 0), xp = Math.min(150, 5 * m.dias.size, 5 * GOLPES_DIA * contas(s).dias.size - paga);
      if (m.dias.size > 1 && xp > 0 && !relogio) { bonus('feita:' + meta.id, 'meta', { xp, mo: Math.round(xp / 2) }, `Meta concluída: ${meta.nome}`); }
    }
  }
  const completo = !relogio && diaCompleto(s, dia) && bonus('completo:' + dia, 'completo', BONUS_DO_DIA, 'Bônus do dia');
  if (alvo.sinais?.evento && !s.visto['ev:' + alvo.sinais.evento]) s.visto = { ...s.visto, ['ev:' + alvo.sinais.evento]: id };
  const ch = acertaChefes(s, dia, id, save);
  for (const m of ch.venceu) premios.push({ tipo: 'chefe', mes: m, id: s.chefes[m].id, ...(m === ch.chefe.mes ? CHEFE : REVANCHE) });
  const p = premia(s, dia, alvo.sinais ?? {}, id), fim = contas(s);
  return {
    save: s, evento, subiu: p.subiu, recompensas: [...premios, ...p.recompensas], conquistas: p.conquistas, chefe: ch.chefe, metaFeita,
    ganhos: { xp: fim.xp - c.xp, mo: fim.mo - c.mo, combo: ritmo.pct, diaCompleto: completo, retorno, aviso },
  };
}

export function desfazer(save, idEvento) {
  const ev = save.eventos.find(e => e.id === idEvento), vazio = { save, evento: null, devolveu: { xp: 0, mo: 0 }, conquistas: [], itens: [] };
  if (!ev) return vazio;
  const dia = ev.d, x0 = visao(save, dia), eraCompleto = diaCompleto(save, dia, x0.c);
  const vale = (q, x) => q.ok?.({ ...x, dia: save.conquistas[q.id] });   
  const valiam = new Set(CONQUISTAS.filter(q => save.conquistas[q.id] && vale(q, x0)).map(q => q.id)), itens0 = merecidos(x0);
  const s = { ...save, eventos: save.eventos.filter(e => e !== ev), conquistas: { ...save.conquistas } };
  const tira = f => { s.bonus = s.bonus.filter(b => !f(b)); };

  const meta = s.metas.find(m => m.id === ev.m), c1 = contas(s), resta = c1.metas.get(ev.m)?.q ?? 0;
  if (meta?.estado === 'feita' && resta < (meta.total ?? 1)) { s.metas = s.metas.map(m => m === meta ? { ...m, estado: 'ativa' } : m); tira(b => b.id === 'feita:' + meta.id); }
  if (!fezNoDia(contas(s).dias.get(dia)) || (eraCompleto && !diaCompleto(s, dia))) tira(b => b.id === 'completo:' + dia);
  if (!c1.dias.has(dia)) tira(b => b.id === 'retorno:' + dia);
  s.visto = Object.fromEntries(Object.entries(s.visto).filter(([, v]) => v !== ev.id));
  acertaChefes(s, dia, null, save);

  
  
  const todas = s.bonus, tinha = s.conquistas, dadas = new Set(itens0), fica = new Set(Object.keys(tinha).filter(q => !valiam.has(q)
    && !(CONQUISTAS.find(c => c.id === q)?.sinal && todas.some(b => b.id === 'conquista:' + q && b.e === ev.id))));
  let x1, nv = 1, mudou = true;
  while (mudou) {
    s.conquistas = Object.fromEntries(Object.entries(tinha).filter(([q]) => fica.has(q)));
    s.bonus = todas.filter(b => b.id.startsWith('conquista:') ? fica.has(b.id.slice(10)) : !b.id.startsWith('nivel:') || +b.id.slice(6) <= nv);
    x1 = visao(s, dia); mudou = x1.nivel > nv; nv = x1.nivel;
    const merece = new Set(merecidos(x1)), inv = save.inv.filter(i => !dadas.has(i) || merece.has(i));
    mudou ||= inv.length !== s.inv.length; s.inv = inv;
    for (const q of CONQUISTAS) if (valiam.has(q.id) && !fica.has(q.id) && vale(q, x1)) { fica.add(q.id); mudou = true; }
  }
  const perdidas = Object.keys(tinha).filter(q => !fica.has(q)), tem = new Set(s.inv), itens = save.inv.filter(i => !tem.has(i));
  if (itens.length) s.equip = Object.fromEntries(Object.entries(s.equip).filter(([, i]) => !itens.includes(i)));
  return { save: s, evento: ev, devolveu: { xp: x0.c.xp - x1.c.xp, mo: x0.c.mo - x1.c.mo }, conquistas: perdidas, itens };
}

 
export const precoDe = item => PRECO[item.rar];   
const oItem = i => typeof i === 'string' ? itemDe(i) : i;
export function comprar(save, item, nivel = resumo(save).nivel) {
  item = oItem(item); const nao = motivo => ({ ok: false, save, motivo });
  if (item?.via?.tipo !== 'loja') return nao('não está à venda');
  if (save.inv.includes(item.id)) return nao('já é seu');
  if ((item.via.n ?? 0) > nivel) return nao(`abre no nível ${item.via.n}`);
  const preco = precoDe(item), { moedas } = resumo(save);
  if (!(preco >= 0)) return nao('sem preço');
  if (moedas < preco) return nao(`faltam ${preco - moedas} moedas`);
  return { ok: true, save: { ...save, gasto: save.gasto + preco, inv: [...save.inv, item.id] } };
}
export function equipar(save, item) {
  item = oItem(item);
  if (!item || !save.inv.includes(item.id)) return { ok: false, save, motivo: 'ainda não é seu' };
  return { ok: true, save: { ...save, equip: { ...save.equip, [item.slot]: item.id } } };
}
export function desequipar(save, slot) { const { [slot]: _, ...equip } = save.equip; return { ok: true, save: { ...save, equip } }; }

export function proximaRecompensa(save) {
  const r = resumo(save), tem = new Set(save.inv);
  const niveis = catalogo.filter(i => i.via.tipo === 'nivel').sort((a, b) => a.via.n - b.via.n), item = niveis.find(i => i.via.n > r.nivel);
  if (item) {
    const base = xpNivel(niveis.findLast(i => i.via.n <= r.nivel)?.via.n ?? 1), n = item.via.n;
    return { tipo: 'nivel', item, nivel: n, pct: limita((r.xp - base) / (xpNivel(n) - base), 0, 1), texto: `${item.nome} no nível ${n}` };
  }
  const loja = catalogo.filter(i => i.via.tipo === 'loja' && !tem.has(i.id) && (i.via.n ?? 0) <= r.nivel).sort((a, b) => precoDe(a) - precoDe(b))[0];
  if (loja) { const falta = precoDe(loja) - r.moedas; return { tipo: 'loja', item: loja, nivel: r.nivel, pct: limita(r.moedas / precoDe(loja), 0, 1), texto: falta > 0 ? `Faltam ${falta} moedas para ${loja.nome}` : `${loja.nome} já cabe no bolso` }; }
  const p = recompensaNivel(r.nivel + 1);
  return { tipo: 'moedas', nivel: r.nivel + 1, pct: r.pct, texto: `${p.mo} moedas no nível ${r.nivel + 1}` };
}

 
const campea = o => Object.entries(o).sort((a, b) => b[1] - a[1])[0]?.[0] ?? null;
export function retrospecto(save, de, ate) {
  const dentro = d => d >= de && d <= ate, c = contas({ ...save, eventos: save.eventos.filter(e => dentro(e.d)), bonus: save.bonus.filter(b => dentro(b.d)) });
  let antes = 0; for (const e of save.eventos) if (e.d < de) antes += e.xp;
  for (const b of save.bonus) if (b.d < de) antes += b.xp;
  const total = contas(save).metas, n0 = nivelDe(antes).nivel, n1 = nivelDe(antes + c.xp).nivel, melhor = [...c.semanas].sort((a, b) => b[1].n - a[1].n || (a[0] < b[0] ? -1 : 1))[0];
  const metas = save.metas.filter(m => (m.estado === 'feita' || save.bonus.some(b => b.id === 'feita:' + m.id)) && dentro(total.get(m.id)?.ult ?? ''));
  const chefes = Object.entries(save.chefes).filter(([, x]) => x.venceu && dentro(x.venceu)).map(([mes, x]) => ({ mes, id: x.id, dia: x.venceu, nome: chefeDe(mes).nome }));
  const conquistas = CONQUISTAS.filter(q => dentro(save.conquistas[q.id] ?? '')).map(q => ({ id: q.id, nome: q.nome, dia: save.conquistas[q.id] }));
  const momentos = [
    ...conquistas.map(q => ({ d: q.dia, tipo: 'conquista', id: q.id, texto: q.nome })),
    ...chefes.map(x => ({ d: x.dia, tipo: 'chefe', id: x.id, texto: `Venceu: ${x.nome}` })),
    ...metas.map(m => ({ d: total.get(m.id).ult, tipo: 'meta', id: m.id, ...(m.privada && { privada: true }), texto: m.nome })),
    ...save.bonus.filter(b => dentro(b.d) && /^nivel:\d*[05]$/.test(b.id)).map(b => ({ d: b.d, tipo: 'nivel', id: b.id.slice(6), texto: b.motivo })),
  ].sort((a, b) => a.d < b.d ? -1 : a.d > b.d ? 1 : 0);
  return {
    de, ate, missoes: c.n, diasAtivos: c.dias.size, xp: c.xp, moedas: c.mo, nivelInicio: n0, nivelFim: n1, completos: [...c.bonus].filter(b => b.startsWith('completo:')).length,
    metas: metas.map(m => m.id), categoria: campea(c.cat), tag: campea(c.tag), porCat: c.cat, porTag: c.tag, melhorSemana: melhor ? { de: melhor[0], missoes: melhor[1].n, dias: melhor[1].dias.size } : null, chefes, conquistas, momentos,
  };
}
export const semanal = (save, dia) => { const s = semanaDe(dia); return retrospecto(save, s.de, s.ate); };
export const mensal = (save, dia) => retrospecto(save, dia.slice(0, 8) + '01', fimDoMes(dia));
 
export const anoDoJogo = dia => Math.max(2027, +dia.slice(0, 4));
export const doAno = ano => ({ de: ano === 2027 ? '2026-12-01' : `${ano}-01-01`, ate: `${ano}-12-31` });
 
export const anoDaRetro = (save, dia) => { const a = anoDoJogo(dia), { de, ate } = doAno(a - 1); return a > 2027 && dia.slice(5, 7) === '01' && save.eventos.some(e => e.d >= de && e.d <= ate) ? a - 1 : a; };
export const anual = (save, ano = 2027) => { const { de, ate } = doAno(ano); return retrospecto(save, de, ate); };
