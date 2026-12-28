// O que a pessoa tem e o que cresce com ela: pets, pacotes, passe, favoritos e os números que mudam o cenário. Tudo puro.
import { diaValido, resumo, itemDe } from './regras.js';

/* ---- Pets: contam dias com missão feita desde que chegaram. Só cresce, nunca adoece nem some ---- */
export const ESTAGIOS = [0, 15, 60];
const diasDesde = (save, de) => { const s = new Set(); for (const e of save.eventos) if (e.d >= de) s.add(e.d); return s.size; };
export const petsDaPessoa = save => save.inv.filter(i => itemDe(i)?.slot === 'pet');
/** Registra a chegada de quem ainda não tem data. A Upa está aqui desde o primeiro dia. `extras` são pets de pacotes comprados. */
export function cuidaPets(save, dia, extras = []) {
  const pets = { ...save.pets }, equip = save.equip; let mudou = false;
  for (const id of new Set([...petsDaPessoa(save), ...extras])) if (!pets[id]) { pets[id] = { nome: '', desde: id === 'caramelo' ? save.criado : dia }; mudou = true; }
  // quem jogava antes de existir pet grátis encontra a Upa em casa, uma única vez
  if (!save.visto.upa) return { ...save, pets, equip: equip.pet || !save.inv.includes('caramelo') ? equip : { ...equip, pet: 'caramelo' }, visto: { ...save.visto, ...(save.inv.includes('caramelo') && { upa: true }) } };
  return mudou ? { ...save, pets } : save;
}
export function estadoPet(save, id) {
  const p = save.pets?.[id], dias = p ? diasDesde(save, p.desde) : 0, estagio = ESTAGIOS.findLastIndex(n => dias >= n) + 1, prox = ESTAGIOS[estagio] ?? null;
  return { nome: p?.nome || itemDe(id)?.nome?.split(',')[0] || 'Pet', dias, estagio, prox, falta: prox ? prox - dias : 0, pct: prox ? (dias - ESTAGIOS[estagio - 1]) / (prox - ESTAGIOS[estagio - 1]) : 1 };
}
export function batizaPet(save, id, nome) {
  nome = String(nome ?? '').replace(/[\p{Cc}\u200b-\u200f\u202a-\u202e\u2066-\u2069]/gu, '').trim().slice(0, 12); const p = save.pets?.[id];
  return p ? { ...save, pets: { ...save.pets, [id]: { ...p, nome } } } : save;
}

/* ---- Favoritos e lista de desejos ---- */
const vira = (l, x, max) => l.includes(x) ? l.filter(i => i !== x) : [...l, x].slice(-max);
export const favorita = (save, item) => ({ ...save, favoritos: vira(save.favoritos ?? [], item, 200) });
export const deseja = (save, pacote) => ({ ...save, desejos: vira(save.desejos ?? [], pacote, 40) });

/* ---- Pacotes: o direito vem do servidor (`tem(pacote)`), nunca do save ---- */
export const PASSO_PASSE = 8;
/** Dias ativos no ano da temporada; dia de antes da compra também conta */
export const paradas = (save, ano = 2027) => { const s = new Set(); for (const e of save.eventos) if (e.d.startsWith(ano + '-')) s.add(e.d); return { dias: s.size, abertas: Math.min(12, Math.floor(s.size / PASSO_PASSE)), falta: s.size >= 96 ? 0 : PASSO_PASSE - s.size % PASSO_PASSE }; };
/** A pessoa pode usar este item agora? */
export function podeUsar(save, item, tem = () => false) {
  item = typeof item === 'string' ? itemDe(item) : item; if (!item) return false;
  if (!item.pacote) return save.inv.includes(item.id);
  if (!(tem(item.pacote) || (item.pacote === 'passe-2027' && tem('player-zero')))) return false;
  const m = /^ps-(\d\d)-/.exec(item.id); return !m || paradas(save).abertas >= +m[1];
}
export function veste(save, item, tem) {
  item = typeof item === 'string' ? itemDe(item) : item;
  if (!item || !podeUsar(save, item, tem)) return { ok: false, save, motivo: 'ainda não é seu' };
  return { ok: true, save: item.slot === 'cenario' ? { ...save, cenario: item.id } : { ...save, equip: { ...save.equip, [item.slot]: item.id } } };
}
/** O que aparece de verdade: se um direito acabou, a peça some da tela e volta sozinha quando ele voltar */
export const visivel = (save, tem) => ({ equip: Object.fromEntries(Object.entries(save.equip).filter(([, id]) => podeUsar(save, id, tem))), cenario: save.cenario && (itemDe(save.cenario)?.pacote ? podeUsar(save, save.cenario, tem) : true) ? save.cenario : null });

/* ---- Números que o cenário e as peças leem ---- */
export function contadores(save, dia) {
  const r = resumo(save, dia), semanas = new Map(), treinos = new Set(), treinoSemana = new Set();
  for (const e of save.eventos) {
    const d = new Date(Date.UTC(+e.d.slice(0, 4), +e.d.slice(5, 7) - 1, +e.d.slice(8))), seg = new Date(d - ((d.getUTCDay() + 6) % 7) * 864e5).toISOString().slice(0, 10);
    let s = semanas.get(seg); if (!s) semanas.set(seg, s = new Set()); s.add(e.d); if (e.tag === 'treino') treinos.add(e.d);
  }
  return { nivel: r.nivel, titulo: r.titulo, missoes: r.missoes, treinos: treinos.size, dias: r.diasAtivos, semana: r.diasSemana, semanas: [...semanas.values()].filter(s => s.size >= 4).length, chefes: r.chefes, conquistas: Object.keys(save.conquistas).length, paradas: paradas(save).abertas, porTag: r.porTag };
}
export const diaOuNada = s => diaValido(s) ? s : null;
