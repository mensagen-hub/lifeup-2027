// O ciclo que ajuda a pessoa a continuar: momento, versão leve, próximo passo, semana leve, conversa da semana e achados. Puro, roda no Node.
// O porquê de cada regra está em docs/JOGABILIDADE.md. Nada aqui tira XP, nível ou item, e nada conta dias perdidos.
import * as R from './regras.js';
import { ACHADOS } from './achados.js';

/* ---- Momento do dia: "depois do café". de e ate são horas; passa de 24 na madrugada ---- */
export const MOMENTOS = [
  { id: 'acordar', nome: 'Quando acordo', hora: '07:30', de: 5, ate: 10 }, { id: 'cafe', nome: 'Depois do café', hora: '08:30', de: 6, ate: 11 }, { id: 'almoco', nome: 'Depois do almoço', hora: '13:00', de: 12, ate: 15 }, { id: 'tarde', nome: 'No meio da tarde', hora: '16:00', de: 14, ate: 18 },
  { id: 'casa', nome: 'Quando chego em casa', hora: '18:30', de: 17, ate: 21 }, { id: 'jantar', nome: 'Depois do jantar', hora: '20:00', de: 19, ate: 23 }, { id: 'dormir', nome: 'Antes de dormir', hora: '22:00', de: 21, ate: 27 },
];
// [momento, versão leve] de cada meta pronta. 'livre' = sem hora certa
const PRONTAS = {
  academia: ['casa', 'Alongar 5 minutos'], caminhar: ['tarde', 'Caminhar 5 minutos'], correr: ['livre', 'Andar no quarteirão'], esportes: ['livre', 'Brincar 10 minutos'], dormir: ['acordar', 'Abrir a janela ao acordar'], deitar: ['dormir', 'Largar a tela 10 minutos antes'], agua: ['almoco', 'Beber um copo'],
  livros: ['jantar', 'Ler uma página'], ingles: ['almoco', 'Aprender uma palavra'], curso: ['jantar', 'Ver 5 minutos da aula'], habilidade: ['jantar', 'Praticar 5 minutos'],
  economizar: ['livre', 'Escolher um gasto para adiar'], gastos: ['jantar', 'Anotar um gasto'], reserva: ['livre', 'Escolher o dia de guardar'], divida: ['livre', 'Olhar a próxima parcela'],
  projeto: ['jantar', 'Abrir o projeto por 5 minutos'], portfolio: ['livre', 'Escolher uma coisa para melhorar'], ferramenta: ['livre', 'Testar um comando'], promocao: ['livre', 'Anotar uma linha'],
  meditar: ['acordar', 'Respirar fundo três vezes'], familia: ['jantar', 'Perguntar como foi o dia'], redes: ['jantar', 'Ficar 10 minutos sem redes'], descanso: ['livre', 'Sentar 5 minutos sem nada'],
  viajar: ['livre', 'Ver o preço de uma passagem'], lugares: ['livre', 'Passar por uma rua nova'], hobby: ['jantar', 'Mexer nisso 5 minutos'], primeira: ['livre', 'Provar um sabor novo'], casa: ['livre', 'Guardar três coisas'], enrolada: ['livre', 'Dar o primeiro passo'],
};
// quem já tinha a meta de deitar no horário continua com a hora e a versão leve dela
const pronta = m => PRONTAS[(m.ref ?? m.id) === 'dormir' && /deitar/i.test(m.nome) ? 'deitar' : m.ref ?? m.id];
/** A meta tem uma versão leve com nome próprio? */
export const temLeve = m => !!(m.leve || pronta(m));
/** Como a meta fica num dia difícil */
export const leveDe = m => m.leve || pronta(m)?.[1] || 'Um pouquinho';
/** { id, nome, de, ate } ou null se a meta não tem hora certa */
export const momentoDe = m => { const id = m.momento || pronta(m)?.[0]; return MOMENTOS.find(x => x.id === id) ?? null; };

/* ---- Próximo passo: uma meta só, a que faz sentido agora ---- */
/** Metas que a pessoa tirou da frente hoje */
export const naoHoje = (save, dia) => save.visto.naoHoje?.d === dia ? save.visto.naoHoje.ids ?? [] : [];
/** Tira a meta da frente só hoje. Não conta como nada. */
export const hojeNao = (save, dia, id) => ({ ...save, visto: { ...save.visto, naoHoje: { d: dia, ids: [...new Set([...naoHoje(save, dia), id])].slice(-40) } } });
export function proximoPasso(save, dia, hora, ms = R.missoesHoje(save, dia)) {
  const fora = naoHoje(save, dia); let melhor = null, nota = 1e9; hora = hora < 5 ? hora + 24 : hora;
  for (const m of ms) {
    if (m.feita || fora.includes(m.meta.id)) continue; const k = momentoDe(m.meta);
    // na hora certa, já passou mas ainda vale, sem hora, ainda não chegou
    const n = (k ? hora >= k.de && hora < k.ate ? 0 : hora >= k.ate ? 1 : 4 : 2) + (m.opcional ? 2.5 : 0) + Math.min(1, m.semana.feitas / m.semana.alvo); if (n < nota) { nota = n; melhor = m; }
  }
  const k = melhor && momentoDe(melhor.meta); return melhor && { ...melhor, momento: k, leve: leveDe(melhor.meta), nomeLeve: temLeve(melhor.meta) ? leveDe(melhor.meta) : melhor.meta.nome, cedo: !!k && hora < k.de };   // cedo = a hora dela ainda não chegou
}

/* ---- Semana leve: quem volta depois de sumir recomeça pequeno ---- */
export const semanaLeve = (save, dia) => ({ ...save, visto: { ...save.visto, leveAte: R.somaDias(dia, 6) } });
export const estaLeve = (save, dia) => R.diaValido(save.visto.leveAte) && dia <= save.visto.leveAte && R.difDias(dia, save.visto.leveAte) < 7;
/** A meta aparece pequena? Na semana leve e na primeiríssima vez, para a primeira vitória caber em um minuto */
export const pequena = (save, dia) => !save.eventos.length || estaLeve(save, dia);

/* ---- Conversa da semana: olha a que passou e oferece no máximo um ajuste ---- */
const DE_NOVO = 28;   // dias até perguntar outra vez sobre a mesma meta
const COSTUME = 8;    // semanas cumpridas até perguntar se a meta virou costume
// só cresce o que faz sentido crescer, e com teto: treino precisa de descanso; dinheiro, sono e o que a pessoa escreveu ficam como ela combinou
const CRESCE = { livros: 7, ingles: 7, meditar: 7, curso: 5, habilidade: 5, ferramenta: 5, projeto: 5, hobby: 5, caminhar: 5, academia: 4 };
const alvoDe = f => f.tipo === 'dias' ? f.dias.length : f.vezes;
const vezesNa = (save, id, seg, leves) => { const s = new Set(), ate = R.somaDias(seg, 6); for (const e of save.eventos) if (e.m === id && e.d >= seg && e.d <= ate && (!leves || e.l)) s.add(e.d); return s.size; };
// as três horas em que a pessoa mais aparece no jogo, fora a que a meta já tem
function horasDela(save, meta) {
  const n = new Map(MOMENTOS.map(k => [k.id, 0])), atual = momentoDe(meta)?.id; for (const e of save.eventos.slice(-120)) { let x = new Date(e.h).getHours(); if (x < 5) x += 24; for (const k of MOMENTOS) if (x >= k.de && x < k.ate) n.set(k.id, n.get(k.id) + 1); }
  const top = MOMENTOS.filter(k => k.id !== atual).toSorted((a, b) => n.get(b.id) - n.get(a.id)).slice(0, 3); return MOMENTOS.filter(k => top.includes(k));
}
export function conversa(save, dia) {
  const esta = R.semanaDe(dia).de, seg = R.somaDias(esta, -7), dom = R.somaDias(esta, -1); if (save.visto.conversa === esta || R.difDias(save.criado, dom) < 2) return null;
  const evs = save.eventos.filter(e => e.d >= seg && e.d <= dom); if (!evs.length) return null;
  const conta = new Map(); for (const e of evs) { const c = conta.get(e.m) || conta.set(e.m, { id: e.m, nome: e.nome, tag: e.tag, cat: e.c, n: 0 }).get(e.m); c.n++; }
  const destaque = [...conta.values()].sort((a, b) => b.n - a.n)[0], folga = s => { for (let i = 0; i < 7; i++) if (R.emFerias(save, R.somaDias(s, i))) return true; return false; };
  const { leveAte, volta } = save.visto, suave = R.diaValido(leveAte) && leveAte >= seg && R.somaDias(leveAte, -6) <= dom || volta >= seg && volta <= dom;   // semana de volta ou combinada leve não se mede
  let sugestao = null, peso = 0; const fracas = [], rec = save.visto.recusou ?? {}, livre = k => !rec[k] || R.difDias(rec[k], dia) >= DE_NOVO, propoe = (p, s) => { if (p > peso) { peso = p; sugestao = s; } };
  const mede = folga(seg) || suave ? [] : save.metas.filter(m => m.estado === 'ativa' && m.criada <= seg);   // meta que nasceu no meio da semana ainda não tem semana para olhar
  for (const meta of mede) {
    if (meta.freq.tipo === 'unica') { if (R.difDias(meta.criada, dia) >= 28 && !vezesNa(save, meta.id, seg) && livre(meta.id)) propoe(.5, { meta, tipo: 'pausa', feitas: 0, alvo: 1 }); continue; }
    const alvo = alvoDe(meta.freq), feitas = vezesNa(save, meta.id, seg), base = { meta, feitas, alvo }; if (feitas / alvo < .5) fracas.push(meta.id); if (!livre(meta.id)) continue;
    // as últimas n semanas, da mais nova para a mais velha; semana de férias ou de antes da meta não serve
    const semanas = n => { const l = []; for (let i = 0; i < n; i++) { const s = R.somaDias(seg, -7 * i); if (meta.criada > s || folga(s)) return null; l.push({ n: vezesNa(save, meta.id, s), leves: vezesNa(save, meta.id, s, true) }); } return l; }, tres = semanas(3), oito = !rec['c-' + meta.id] && semanas(COSTUME);
    if (tres?.every(x => x.n && x.leves > x.n / 2) && temLeve(meta)) propoe(2.2, { ...base, tipo: 'tamanho', leve: leveDe(meta) });
    else if (alvo > 1 && feitas < 2 && feitas / alvo < .5 && !rec['h-' + meta.id]) propoe(3 - feitas / alvo, { ...base, tipo: 'hora', opcoes: horasDela(save, meta) });   // antes de cortar, outra hora do dia
    else if (alvo > 1 && feitas / alvo < .5) propoe(3 - feitas / alvo, { ...base, tipo: 'menos', freq: { tipo: 'semana', vezes: Math.max(1, Math.min(alvo - 1, feitas + 1)) } });
    else if (alvo === 1 && !feitas && semanas(2)?.[1].n === 0) propoe(1.5, { ...base, tipo: 'pausa' });
    else if (oito && oito.every(x => x.n >= alvo && x.leves <= x.n / 2)) propoe(2, { ...base, tipo: 'costume' });
    else if (meta.freq.tipo === 'semana' && alvo < (CRESCE[meta.ref] ?? 0) && tres?.every(x => x.n >= alvo && x.leves <= x.n / 2)) propoe(1, { ...base, tipo: 'mais', freq: { tipo: 'semana', vezes: alvo + 1 } });
  }
  // carregou demais: em vez de cortar uma por semana, oferece ficar com as três que mais andaram, cada uma medida pelo próprio combinado
  const ativas = save.metas.filter(m => m.estado === 'ativa' && m.freq.tipo !== 'unica'); if (ativas.length >= 5 && fracas.length >= 3 && livre('foco')) { const n = new Map(ativas.map(m => [m.id, Math.min(1, vezesNa(save, m.id, seg) / alvoDe(m.freq))])), fica = ativas.toSorted((a, b) => n.get(b.id) - n.get(a.id) || (a.criada < b.criada ? -1 : a.criada > b.criada ? 1 : 0)).slice(0, 3); sugestao = { tipo: 'foco', meta: { id: 'foco' }, fica, total: ativas.length }; }
  return { de: seg, ate: dom, dias: new Set(evs.map(e => e.d)).size, emJogo: Array.from({ length: 7 }, (_, i) => evs.some(e => e.d === R.somaDias(seg, i))), atividades: evs.length, destaque, sugestao };
}
export const conversou = (save, dia) => ({ ...save, visto: { ...save.visto, conversa: R.semanaDe(dia).de } });
// uma vez só: trocar a hora e perguntar se virou costume. Trocar a hora pede menos sossego: em duas semanas dá para saber se ajudou
export const recusa = (save, s, dia) => ({ ...save, visto: { ...save.visto, recusou: { ...save.visto.recusou, [s.meta.id]: s.tipo === 'hora' ? R.somaDias(dia, -14) : dia, ...(s.tipo === 'hora' && { ['h-' + s.meta.id]: dia }), ...(s.tipo === 'costume' && { ['c-' + s.meta.id]: dia }) } } });
/** Aplica o ajuste. Ao diminuir, o total do ano encolhe junto, só na parte que falta: o que foi feito fica. Em 'hora', s.momento é a escolha da pessoa. */
export function aceita(save, s, dia) {
  save = dia ? recusa(save, s, dia) : save;   // depois de um ajuste a meta ganha um mês de sossego
  if (s.tipo === 'foco') { const f = new Set(s.fica.map(m => m.id)); return { ...save, metas: save.metas.map(m => m.estado === 'ativa' && m.freq.tipo !== 'unica' && !f.has(m.id) ? { ...m, estado: 'pausada' } : m) }; }
  const q = save.eventos.reduce((a, e) => a + (e.m === s.meta.id ? e.q ?? 1 : 0), 0), total = (m, k) => m.total > q && { total: q + Math.max(1, Math.round((m.total - q) * k)) };
  const novo = { pausa: () => ({ estado: 'pausada' }), costume: () => ({ estado: 'pausada', costume: dia ?? s.meta.criada }), hora: () => ({ momento: s.momento ?? s.opcoes[0].id }), mais: () => ({ freq: s.freq }), menos: m => ({ freq: s.freq, ...total(m, s.freq.vezes / s.alvo) }),
    tamanho: m => ({ nome: s.leve, leve: 'Só começar', dif: Math.max(1, m.dif - 1), por: 1, ...(m.por !== 1 && total(m, 1 / m.por)) }) }[s.tipo];
  return { ...save, metas: save.metas.map(m => m.id === s.meta.id ? { ...m, ...novo(m) } : m) };
}

/* ---- Achados: o pet traz uma coisinha no dia seguinte a um dia em jogo. Espera quanto precisar ---- */
export const TOTAL_ACHADOS = ACHADOS.length;
// no começo um por dia, depois vai espaçando: o último sai com uns 200 dias em jogo
const precisa = i => i < 5 ? i + 1 : i < 15 ? 5 + 2 * (i - 4) : 25 + 7 * (i - 14);
const abertos = save => Math.min(TOTAL_ACHADOS, Math.max(0, Math.round(+save.visto.achados || 0))), emJogo = (save, antesDe) => { const s = new Set(); for (const e of save.eventos) if (e.d < antesDe) s.add(e.d); return s.size; };
// os oito primeiros são iguais para todos; o resto vem na ordem de cada pessoa
const PRIMEIROS = 8;
function ordem(save) {
  let h = 2166136261; for (const c of String(save.id)) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0; const l = ACHADOS.slice(PRIMEIROS);
  for (let i = l.length - 1; i > 0; i--) { h = Math.imul(h ^ h >>> 15, 2246822519) + 0x9e3779b9 >>> 0; const j = h % (i + 1); [l[i], l[j]] = [l[j], l[i]]; } return [...ACHADOS.slice(0, PRIMEIROS), ...l];
}
export function achadoNovo(save, dia) { const n = abertos(save); return n < TOTAL_ACHADOS && save.visto.achadoDia !== dia && emJogo(save, dia) >= precisa(n) ? ordem(save)[n] : null; }
export const guardaAchado = (save, dia) => achadoNovo(save, dia) ? { ...save, visto: { ...save.visto, achados: abertos(save) + 1, achadoDia: dia } } : save;
/** Os que a pessoa já tem, do primeiro ao último */
export const achados = save => ordem(save).slice(0, abertos(save));
/** Se ela não fizer mais nada hoje, amanhã tem achado? */
export const amanhaTem = (save, dia) => { const n = abertos(save); return n < TOTAL_ACHADOS && save.eventos.some(e => e.d === dia) && emJogo(save, R.somaDias(dia, 1)) >= precisa(n); };
