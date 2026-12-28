// Motor contextual: escolhe missões e falas pelo clima, hora, data, metas, histórico e restrições.
// Puro: mesma entrada, mesma saída. Quem mostra algo na tela chama marcarSugestoes / marcarFala, que são as únicas a mudar o save.
import { textos } from './textos.js';
import { MODELOS } from './modelos.js';
import { FERIADOS, feriadosDe, eventoDe, ehPagamento, ehAniversario } from './calendario.js';
import { estimado, uvEstimado } from './clima.js';

const TAGMETA = new Map(MODELOS.map(m => [m.id, m.tag]));
// índices das missões, refeitos quando os textos chegam (ver textos.js)
let de = null, porId, comuns; const indice = () => { if (de !== textos.missoes) { de = textos.missoes; porId = new Map(de.map(m => [m.id, m])); comuns = doTipo('clima', 'adulto', 'calendario', 'meta', 'gentileza', 'retorno'); } };
export const missao = id => { indice(); return porId.get(id) ?? null; };
const doTipo = (...tipos) => textos.missoes.filter(m => tipos.includes(m.tipo)), COMUNS = () => { indice(); return comuns; };
const HUMORES = ['tranquilo', 'divertido', 'debochado', 'semfiltro'];
export const NAO_REPETE = 5; // dias em que uma missão feita não volta

// Conservador de propósito. Restrição desconhecida vale como sem_exercicio.
const VETA = {
  joelho: ['caminha', 'cardio', 'forca', 'danca', 'escada', 'esforco'],
  coluna: ['cardio', 'forca', 'alonga', 'danca', 'esforco'],
  cardio: ['caminha', 'cardio', 'forca', 'danca', 'escada', 'esforco'],
  gravidez: ['cardio', 'forca', 'danca', 'escada', 'esforco'],
};
const TEMPO = { curto: 15, normal: 45, livre: Infinity };
// Coisas que não se faz duas vezes no mesmo dia, venham da meta ou da missão de contexto
const UMA_POR_DIA = new Set(['treino', 'livro', 'boleto', 'mercado', 'cama', 'louca', 'delivery', 'sono']);

const sorte = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const dois = n => String(n).padStart(2, '0');
const diaLocal = d => `${d.getFullYear()}-${dois(d.getMonth() + 1)}-${dois(d.getDate())}`;
const dias = (a, b) => Math.round((Date.parse(b + 'T00:00:00Z') - Date.parse(a + 'T00:00:00Z')) / 864e5);
const periodoDe = h => h < 5 ? 'madrugada' : h < 12 ? 'manha' : h < 18 ? 'tarde' : 'noite';

export function contexto({ agora = new Date(), save = {}, clima = null } = {}) {
  const cfg = save.config ?? {}, dia = diaLocal(agora), hora = agora.getHours() + agora.getMinutes() / 60, periodo = periodoDe(hora);
  const base = clima ?? estimado(agora, cfg), c = { ...base, sensacao: base.sensacao ?? base.temp, uv: base.uv ?? uvEstimado(agora, cfg.lat ?? -15) };
  const real = c.fonte !== 'estimado', solForte = c.uv >= 8 && hora >= 10 && hora < 16;
  const alerta = !real ? null : c.tipo === 'tempestade' ? 'tempestade' : c.sensacao >= 35 ? 'calor' : c.sensacao <= 5 ? 'frio' : c.iqa > 100 ? 'ar' : solForte ? 'uv' : null;
  // O UV estimado é astronômico, então vale para segurar a saída mesmo sem rede
  const fora = !alerta && !solForte && !['chuva', 'tempestade', 'neve'].includes(c.tipo) && !(c.vento >= 50) && hora >= 6 && hora < 21;
  const feriado = FERIADOS[dia] ?? feriadosDe(agora.getFullYear()).find(f => f.dia === dia);
  return {
    agora, dia, hora, semana: agora.getDay(), mes: agora.getMonth() + 1, periodo, clima: c, fora, alerta,
    evento: eventoDe(dia, cfg), humor: HUMORES.includes(cfg.humor) ? cfg.humor : 'divertido',
    pagamento: ehPagamento(dia, cfg.pagamento), aniversario: ehAniversario(dia, cfg.aniversario), feriado: feriado?.nome ?? null,
  };
}

// Serve para missões e falas
export function cabe(q = {}, ctx) {
  const c = ctx.clima, dm = +ctx.dia.slice(8);
  if ((q.clima || q.tempMin !== undefined || q.tempMax !== undefined || q.ventoMin || q.alerta) && c.fonte === 'estimado') return false;
  if (q.clima && !q.clima.includes(c.tipo)) return false;
  if (q.clima?.includes('sol') && c.tipo === 'sol' && c.noite && !q.periodo?.includes('noite')) return false; // céu limpo à noite não é sol
  if (q.tempMin !== undefined && c.sensacao < q.tempMin || q.tempMax !== undefined && c.sensacao > q.tempMax) return false;
  if (q.alerta && !q.alerta.includes(ctx.alerta) || q.ventoMin && !(c.vento >= q.ventoMin)) return false;
  if (q.periodo && !q.periodo.includes(ctx.periodo) || q.hora && !(ctx.hora >= q.hora[0] && ctx.hora < q.hora[1])) return false;
  if (q.semana && (!q.semana.includes(ctx.semana) || ctx.feriado && q.semana.length === 5 && !q.semana.includes(6) && !q.semana.includes(0))) return false; // dia útil
  if (q.diaMes && (dm < q.diaMes[0] || dm > q.diaMes[1]) || q.mes && !q.mes.includes(ctx.mes)) return false;
  return !(q.evento && !q.evento.includes(ctx.evento) || q.pagamento && !ctx.pagamento);
}

function historico(ctx, save) {
  const feitas = new Map(), tagsHoje = new Set(), tagsPerto = new Set(); let ausencia = null;
  for (const e of save.eventos ?? []) {
    const d = dias(e.d, ctx.dia); if (!(d >= 0)) continue;
    if (e.t === 'ctx') feitas.set(e.m, Math.min(d, feitas.get(e.m) ?? Infinity));
    if (d === 0) tagsHoje.add(e.tag); if (d <= 1) tagsPerto.add(e.tag);
    ausencia = Math.min(ausencia ?? Infinity, d);
  }
  const ativas = (save.metas ?? []).filter(m => !m.estado || m.estado === 'ativa'), r = save.config?.restricoes ?? [];
  return { feitas, tagsHoje, tagsPerto, voltou: ausencia !== null && ausencia >= 4, cats: new Set(ativas.map(m => m.cat)), tagsMeta: new Set(ativas.map(m => m.tag ?? TAGMETA.get(m.ref))), semCorpo: r.some(x => !VETA[x]), veta: new Set(r.flatMap(x => VETA[x] ?? [])), tempo: TEMPO[save.config?.tempo] ?? TEMPO.normal, visto: save.visto?.ctx ?? {} };
}

function serve(m, ctx, h) {
  if (!cabe(m.quando, ctx) || m.min > h.tempo || m.fora && !ctx.fora || m.janela && ctx.alerta) return false;
  if (m.corpo && (h.semCorpo || h.veta.has(m.corpoTipo))) return false;
  // Calor, frio ou ar ruim: esforço nem dentro de casa
  if (m.corpo && ['calor', 'ar', 'frio'].includes(ctx.alerta) && !['alonga', 'passeio'].includes(m.corpoTipo)) return false;
  if (ctx.periodo === 'madrugada' && !m.quando.periodo?.includes('madrugada')) return false; // de madrugada só o que não acorda ninguém
  if (m.social && (ctx.hora < 7 || ctx.hora >= 22) || m.corpo && ctx.hora >= 21.5) return false;
  if (m.quando.apos && (!h.tagsPerto.has(m.quando.apos) || h.tagsHoje.has(m.quando.apos))) return false;
  if (m.soCats && !(m.cats ?? [m.cat]).some(c => h.cats.has(c)) || m.tipo === 'retorno' && !h.voltou) return false;
  if (m.tag === 'mercado' && ['natal', 'anonovo'].includes(ctx.evento)) return false; // tudo fechado
  if (UMA_POR_DIA.has(m.tag) && h.tagsHoje.has(m.tag)) return false;
  return (h.feitas.get(m.id) ?? Infinity) > Math.max(NAO_REPETE, m.pausa ?? 0);
}

function peso(m, ctx, h) {
  const q = m.quando; let p = 1;
  if (q.evento) p *= 7; if (q.pagamento) p *= 8; if (q.alerta) p *= 5; if (q.clima || q.ventoMin) p *= 3; if (q.tempMin !== undefined || q.tempMax !== undefined) p *= 3;
  if (q.semana) p *= q.semana.length < 3 ? 2.5 : 1.2; if (q.diaMes) p *= 2; if (q.mes) p *= 1.5; if (q.periodo) p *= q.periodo.length === 1 ? 1.6 : 1.1; if (q.hora) p *= 1.4; if (q.apos) p *= 2;
  if ((m.cats ?? [m.cat]).some(c => h.cats.has(c))) p *= 1.8;
  if (h.tagsMeta.has(m.tag)) p *= .6; // a meta já pede isso todo dia
  if (h.tagsHoje.has(m.tag)) p *= .3;
  const d = h.visto[m.id] ? dias(h.visto[m.id], ctx.dia) : 99; if (d > 0) p *= d <= 2 ? .1 : d <= 5 ? .35 : d <= 10 ? .7 : 1; else if (d === 0) p *= .05;
  return p;
}

// Sorteio com peso que não muda quando outra missão entra ou sai da lista
const melhor = (lista, ctx, h, semente) => { let top = null, nota = -1; for (const m of lista) { const n = sorte(semente + m.id) ** (1 / peso(m, ctx, h)); if (n > nota) { nota = n; top = m; } } return top; };
const dataEspecial = m => m.quando.pagamento || m.quando.evento && !m.quando.evento.includes('junina'); // o período junino dura semanas, entra só pelo peso
const estrela = m => m.tipo === 'retorno' || m.tipo === 'clima' || !!(m.quando.evento || m.quando.pagamento);

// O tempo de agora em uma palavra só: 'estimado', 'nuvens', 'sol.calor'... Fica guardado junto com as sugestões.
export function marcaClima({ clima: c, alerta }) {
  if (c.fonte === 'estimado') return 'estimado';
  return [c.tipo, c.sensacao >= 30 && 'calor', c.sensacao <= 14 && 'frio', c.vento >= 40 && 'vento', alerta === 'ar' && 'ar', alerta === 'uv' && 'uv'].filter(Boolean).join('.');
}
// Missão que fala da condição que chama atenção agora (dia ameno não exige nenhuma)
const falaDoTempo = ctx => {
  const marca = marcaClima(ctx).split('.');
  return m => m.tipo === 'clima' && marca.some(x => { const q = m.quando; return x === 'calor' ? q.tempMin >= 26 : x === 'frio' ? q.tempMax !== undefined : x === 'vento' ? q.ventoMin : x === 'ar' || x === 'uv' ? q.alerta?.includes(x) : ['chuva', 'tempestade', 'neve'].includes(x) && q.clima?.includes(x); });
};

function completa(ctx, save, n, fixas, fora, semente, pedeTempo = true) {
  const h = historico(ctx, save), tempo = falaDoTempo(ctx), saida = [...fixas], base = COMUNS().filter(m => !fora.has(m.id) && serve(m, ctx, h));
  while (saida.length < n) {
    const usadas = new Set(saida.map(m => m.id)), arLivre = saida.some(m => m.fora) || n === 1, corpo = saida.some(m => m.corpo), tipos = new Set(saida.map(m => m.tipo)), tags = new Set(saida.map(m => m.tag));
    const livres = base.filter(m => !usadas.has(m.id) && !(m.fora && arLivre)), variadas = livres.filter(m => !tipos.has(m.tipo) && !tags.has(m.tag) && !(m.corpo && corpo));
    let grupo = variadas.length ? variadas : livres.filter(m => !tags.has(m.tag)); if (!grupo.length) grupo = livres;
    // Volta, data especial e tempo marcante têm lugar garantido (o tempo passa na frente se só resta uma vaga);
    // sem nada disso, uma das três ainda conversa com o dia
    const datas = [m => m.tipo === 'retorno', dataEspecial], pedidos = !pedeTempo ? datas : n - saida.length === 1 ? [tempo, ...datas] : [...datas, tempo];
    for (const f of saida.some(estrela) ? pedidos : [...pedidos, estrela]) { if (saida.some(f)) continue; let e = grupo.filter(f); if (!e.length && f === tempo) e = livres.filter(f); if (e.length) { grupo = e; break; } }
    const m = melhor(grupo, ctx, h, semente); if (!m) break; saida.push(m);
  }
  return saida;
}

const guardada = (ctx, save) => { const s = save.visto?.sug; return s?.k === ctx.dia + ctx.periodo ? s : null; };
const guardadas = (ctx, save) => guardada(ctx, save)?.l ?? [];

// Até n missões. Depois de marcarSugestoes, as mesmas ficam na tela até o fim do período;
// só sai a que foi feita ou deixou de fazer sentido. Se o tempo mudou desde então (ou só agora a previsão
// chegou) e ele chama atenção, uma cede a vez para uma missão de clima.
export function sugestoes(ctx, save = {}, n = 3) {
  const h = historico(ctx, save), fixas = [];
  for (const id of guardadas(ctx, save)) { const m = missao(id); if (m && fixas.length < n && serve(m, ctx, h)) fixas.push(m); }
  const semente = `${ctx.dia}|${ctx.periodo}|`, antes = guardada(ctx, save), agora = marcaClima(ctx), tempo = falaDoTempo(ctx), virou = !antes || agora !== 'estimado' && antes.c !== agora;
  if (virou && fixas.length === n && !fixas.some(tempo)) {
    // Cede primeiro a do tempo que passou, depois a última comum; data especial e volta ficam
    const sai = fixas.find(m => m.tipo === 'clima') ?? fixas.findLast(m => m.tipo !== 'retorno' && !dataEspecial(m)), i = fixas.indexOf(sai);
    const nova = sai && completa(ctx, save, n, fixas.filter(m => m !== sai), new Set([sai.id]), semente)[n - 1];
    if (nova && tempo(nova)) fixas[i] = nova;
  }
  return completa(ctx, save, n, fixas, new Set(), semente, virou);
}

// Outra missão no lugar de idAtual, combinando com as que ficam. atuais: ids ou missões na tela.
export function trocar(ctx, save = {}, idAtual, atuais = []) {
  const ids = atuais.map(a => a.id ?? a), ficam = ids.filter(id => id !== idAtual).map(missao).filter(Boolean);
  const hoje = Object.entries(save.visto?.ctx ?? {}).filter(([, d]) => d === ctx.dia).map(([id]) => id), semente = `${ctx.dia}|${ctx.periodo}|troca|${idAtual}|`;
  for (const fora of [new Set([idAtual, ...ids, ...hoje]), new Set([idAtual, ...ids])]) { const nova = completa(ctx, save, ficam.length + 1, ficam, fora, semente)[ficam.length]; if (nova) return nova; }
  return null;
}

// Guarda o que está na tela (ids ou missões) e esquece o que tem mais de 30 dias
export function marcarSugestoes(save, ctx, atuais) {
  const v = save.visto ??= {}, ids = atuais.map(a => a.id ?? a); v.ctx ??= {};
  for (const id of ids) v.ctx[id] = ctx.dia; for (const id in v.ctx) if (dias(v.ctx[id], ctx.dia) > 30) delete v.ctx[id];
  v.sug = { k: ctx.dia + ctx.periodo, l: ids, c: marcaClima(ctx) }; return save;
}

// No máximo uma por dia, numa janela de 2 h que muda todo dia. save.visto.surpresa = ctx.dia dispensa a de hoje.
// ate: hora em que a janela fecha.
export function surpresa(ctx, save = {}) {
  const s = `${ctx.dia}|surpresa|`, sexta13 = ctx.semana === 5 && ctx.dia.endsWith('-13'), inicio = sexta13 ? 19 : 9 + Math.floor(sorte(s + 'hora') * 22) / 2;
  if (!sexta13 && sorte(s + 'tem') > .85 || ctx.hora < inicio || ctx.hora >= inicio + 2 || save.visto?.surpresa === ctx.dia) return null;
  // Sorteia com o que se sabia na abertura da janela, para a missão não mudar no meio nem virar outra depois de feita
  const antes = (save.eventos ?? []).filter(e => e.d < ctx.dia), h = { ...historico(ctx, { ...save, eventos: antes }), visto: {} }, abre = { ...ctx, hora: inicio, periodo: periodoDe(inicio) };
  const k = sorte(s + 'tipo'), tipo = k < .45 ? 'relampago' : k < .72 ? 'gentileza' : 'secreta', pode = t => doTipo(t).filter(m => serve(m, abre, h));
  let grupo = sexta13 ? [missao('sc-treze')].filter(Boolean) : pode(tipo); if (!grupo.length) grupo = pode('relampago');
  const m = melhor(grupo, abre, h, s);
  return m && serve(m, ctx, historico(ctx, save)) && !guardadas(ctx, save).includes(m.id) ? { ...m, ate: inicio + 2 } : null;
}

// Texto para o balão. n muda a escolha (por exemplo, número do toque); chame marcarFala com o texto mostrado.
export function fala(ctx, save = {}, gatilho = 'oi', n = 0) {
  const todas = textos.falas.filter(f => f.gatilho === gatilho && cabe(f.quando, ctx)), doHumor = todas.filter(f => f.h.includes(ctx.humor)), grupo = doHumor.length ? doHumor : todas;
  if (!grupo.length) return '';
  const vistas = (save.visto?.falas ?? []).slice(-15); let novas = grupo.filter(f => !vistas.includes(f.t));
  if (!novas.length) novas = [grupo.reduce((a, b) => vistas.lastIndexOf(b.t) < vistas.lastIndexOf(a.t) ? b : a)]; // a usada há mais tempo
  // Data especial e madrugada furam a fila; depois de usadas, voltam as falas comuns
  for (const f of [dataEspecial, x => ctx.periodo === 'madrugada' && (x.quando.periodo || x.quando.hora)]) { const e = novas.filter(x => x.quando && f(x)); if (e.length) { novas = e; break; } }
  const p = ({ quando: q, h }) => (q ? q.evento || q.pagamento ? 9 : q.clima || q.alerta || q.tempMin !== undefined || q.tempMax !== undefined ? 6 : 4 : 1) * (h.length < 3 ? 1.3 : 1);
  const s = `${ctx.dia}|${Math.floor(ctx.hora)}|${gatilho}|${n}|`; let top = novas[0], nota = -1;
  for (const f of novas) { const v = sorte(s + f.t) ** (1 / p(f)); if (v > nota) { nota = v; top = f; } }
  return top.t;
}
export function marcarFala(save, texto) { const v = save.visto ??= {}; v.falas = [...(v.falas ?? []).filter(t => t !== texto), texto].slice(-15); return save; }

// Como o personagem reage ao momento. Clima estimado não troca roupa.
export function animo(ctx) {
  const c = ctx.clima, real = c.fonte !== 'estimado', h = ctx.hora, cedo = ctx.periodo === 'manha' && h < 10;
  const roupa = real && ['chuva', 'tempestade'].includes(c.tipo) ? 'guardachuva' : real && c.sensacao <= 15 ? 'casaco' : real && c.tipo === 'sol' && !c.noite && h >= 8 && h < 18 ? 'oculos' : cedo ? 'cafe' : null;
  const festa = ctx.semana === 5 && h >= 17 || ['carnaval', 'aniversario'].includes(ctx.evento) || ctx.evento === 'anonovo' && h >= 20;
  return { roupa, anim: ctx.periodo === 'madrugada' ? 'boceja' : festa && h >= 9 ? 'danca' : h >= 21.5 ? 'boceja' : cedo ? 'cafe' : 'parado' };
}
