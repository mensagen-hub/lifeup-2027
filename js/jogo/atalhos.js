
import { MODELOS, nomeDaMeta } from './modelos.js';
import * as R from './regras.js';
import { pequena, valeHoje, temLeve, leveDe } from './ciclo.js';

 
export const ATALHOS = [
  { id: 'at-agua', nome: 'Água', figura: 'agua', tag: 'agua', cat: 'saude', feito: 'Bebi água' },
  { id: 'at-exercicio', nome: 'Exercício', figura: 'exercicio', tag: 'treino', cat: 'saude', feito: 'Mexi o corpo' },
  { id: 'at-sono', nome: 'Sono', figura: 'sono', tag: 'sono', cat: 'saude', feito: 'Cuidei do sono' },
  { id: 'at-comida', nome: 'Alimentação', figura: 'comida', tag: 'comida', cat: 'saude', feito: 'Comi com calma' },
  { id: 'at-mente', nome: 'Mente', figura: 'mente', tag: 'bem', cat: 'bem', feito: 'Cuidei da mente' },
  { id: 'at-cuidado', nome: 'Autocuidado', figura: 'cuidado', tag: 'cuidado', cat: 'bem', feito: 'Cuidei de mim' },
];
 
export const PRONTAS = [
  { id: 'av-ler', nome: 'Ler um pouco', figura: 'livro', tag: 'livro', cat: 'saber' }, { id: 'av-estudar', nome: 'Estudar', figura: 'saber', tag: 'estudo', cat: 'saber' },
  { id: 'av-projeto', nome: 'Avançar num projeto', figura: 'carreira', tag: 'projeto', cat: 'carreira' }, { id: 'av-grana', nome: 'Olhar as contas', figura: 'grana', tag: 'grana', cat: 'grana' },
  { id: 'av-casa', nome: 'Arrumar um canto da casa', figura: 'casa', tag: 'casa', cat: 'livre' }, { id: 'av-gente', nome: 'Falar com alguém querido', figura: 'gente', tag: 'social', cat: 'bem' },
  { id: 'av-sair', nome: 'Sair um pouco', figura: 'viver', tag: 'lugar', cat: 'viver' }, { id: 'av-hobby', nome: 'Curtir um hobby', figura: 'musica', tag: 'hobby', cat: 'viver' },
];
 
export const guardada = a => ({ id: a.id, nome: a.nome, feito: a.feito || a.nome, area: a.area, ic: a.ic, coisa: a.coisa, cat: a.cat, xp: a.xp || 10, ...(a.folga > 1 && { folga: a.folga }), ...(a.tag && { tag: a.tag }), ...(a.tambem && { tambem: a.tambem }), ...(a.gesto && { gesto: a.gesto }) });
 
export const seisDe = save => save.atalhos?.length === 6 ? save.atalhos.map(a => typeof a === 'string' ? ATALHOS.find(x => x.id === a) : { ...a, casa: true }) : ATALHOS;
export const fixa = (save, lugar, a) => { const l = (save.atalhos ?? ATALHOS.map(x => x.id)).slice(), id = a.id, ja = l.findIndex(x => (x.id ?? x) === id), novo = /^at-/.test(id) ? id : guardada(a); if (ja >= 0) { [l[ja], l[lugar]] = [l[lugar], l[ja]]; } else l[lugar] = novo; const { atalhos: _, ...s } = save; return l.every((x, i) => x === ATALHOS[i].id) ? s : { ...s, atalhos: l }; };
export const deFabrica = save => { const { atalhos: _, ...s } = save; return s; };
const semEla = (l, id) => (l ?? []).filter(x => x.id !== id);
export const prefere = (save, a) => { const tem = save.prefere?.some(x => x.id === a.id), l = semEla(save.prefere, a.id); return { ...save, prefere: tem ? l : [...l, guardada(a)].slice(-60) }; };
export const guardaMinha = (save, a) => ({ ...save, minhas: [...semEla(save.minhas, a.id), guardada(a)].slice(-60) });
export const tiraMinha = (save, id) => ({ ...save, minhas: semEla(save.minhas, id), prefere: semEla(save.prefere, id) });
const XP = 5, DA_TAG = { agua: 'at-agua', treino: 'at-exercicio', sono: 'at-sono', comida: 'at-comida', cozinha: 'at-comida', delivery: 'at-comida', bem: 'at-mente', cuidado: 'at-cuidado' };

const PELO_NOME = [[/\bagua|hidrat/, 'at-agua'], [/academia|corr(er|ida)|trein|caminh|pilates|\byoga\b|\bioga\b|pedal|bicicleta|\bnad(ar|o)\b|along|danc/, 'at-exercicio'], [/dormi|\bsono\b|deitar|levantar|acordar/, 'at-sono'], [/fruta|verdura|legume|salada|cozinh|marmita|\bcomer\b|refei|almoc|cafe da manha/, 'at-comida'], [/medit|terapia|respira|sem (redes|celular)|\bdiario\b/, 'at-mente'], [/skincare|pele|cabelo|dentista|unha|autocuidado|cuidar de mim/, 'at-cuidado']];
const liso = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''), tagDe = m => m.tag ?? MODELOS.find(x => x.id === m.ref)?.tag;
 
export function atalhoDa(meta) { const t = tagDe(meta); if (t) return DA_TAG[t] ?? null; const n = liso(meta.nome); return PELO_NOME.find(([q]) => q.test(n))?.[1] ?? null; }
const FIGURA = { livro: 'livro', treino: 'exercicio', agua: 'agua', sono: 'sono', cozinha: 'comida', comida: 'comida', delivery: 'comida', mercado: 'comida', casa: 'casa', louca: 'casa', cama: 'casa', boleto: 'conta', pendencia: 'conta', grana: 'grana', social: 'gente', gentileza: 'gente', hobby: 'musica', lugar: 'viver', cuidado: 'cuidado', bem: 'mente' };
 
export const figuraDe = m => FIGURA[tagDe(m)] || ATALHOS.find(a => a.id === (m.nome && !tagDe(m) && atalhoDa(m)))?.figura || m.cat || m.c || 'livre';

 
export function painel(save, dia, ms = R.missoesHoje(save, dia)) {
  const L = seisDe(save), evs = save.eventos.filter(e => e.d === dia), doEv = e => { if (['limite', 'cedo', 'junto'].includes(e.z) && !L.some(a => a.id === e.m)) return null;   const m = e.t === 'meta' && save.metas.find(x => x.id === e.m); return m ? atalhoDa(m) : L.some(a => a.id === e.m) ? e.m : ATALHOS.some(a => a.id === e.m) ? e.m : DA_TAG[e.tag] ?? null; };
  return L.map(a => { const pendentes = ms.filter(m => !m.feita && !m.longe && atalhoDa(m.meta) === a.id), feitos = evs.filter(e => doEv(e) === a.id || e.j === a.id && !e.z); return { ...a, pendentes, feitos, estado: !feitos.length ? 'livre' : pendentes.some(m => !m.opcional) ? 'parte' : 'feito' }; });
}


export function oferta(save, dia, a, ontem = false) {
  const abertas = a.pendentes.filter(m => !a.feitos.length || !m.opcional), m = abertas[0] ?? null, leve = m ? !ontem && pequena(save, dia) : !!a.feitos.at(-1)?.l;
  return { abertas, m, leve, xp: !m ? R.valorCtx(save, dia, avulsa(a)).xp : ontem ? m.xp : valeHoje(save, dia, m) };
}
 
export const nomeLeve = meta => { const nome = nomeDaMeta(meta), l = temLeve(meta) ? leveDe(meta) : ''; return l !== nome && l.split(' ')[0] === nome.split(' ')[0] ? l : ''; };
 
export const foraDoPainel = (ms, save) => { const L = save ? new Set(seisDe(save).map(a => a.id)) : null; return ms.filter(m => { const a = atalhoDa(m.meta); return !m.longe && (!a || !!L && !L.has(a)); }); };
 
export function fechou(save, dia, ms = R.missoesHoje(save, dia)) { return !painel(save, dia, ms).every(a => a.feitos.length) ? '' : ms.every(m => m.opcional || m.feita) ? 'tudo' : 'seis'; }


export function paraJuntar(save, dia, agora, preco) {
  const tem = s => R.resumo(s).moedas, falta = Math.max(0, preco - tem(save)); if (!falta) return { falta, hoje: 0, dias: 0 };
  let s = save, n = 0; const faz = alvo => { const r = R.concluir(s, dia, agora, alvo); if (!r.evento || r.motivo || r.ganhos.aviso) return false; s = r.save; n++; return tem(s) >= preco; };
  
  const ms = R.missoesHoje(save, dia), metas = l => l.filter(m => !m.feita).map(m => ({ t: 'meta', id: m.meta.id, leve: pequena(save, dia) }));
  for (const alvo of [...painel(save, dia, ms).flatMap(a => a.pendentes.length ? metas(a.pendentes) : a.feitos.length ? [] : [avulsa(a)]), ...metas(foraDoPainel(ms, save))]) if (faz(alvo)) return { falta, hoje: n, dias: 0 };
  
  const mo = new Map(); for (const e of save.eventos) if (e.d < dia) mo.set(e.d, (mo.get(e.d) || 0) + e.mo); for (const b of save.bonus) if (mo.has(b.d)) mo.set(b.d, mo.get(b.d) + b.mo);
  const ult = [...mo].sort((a, b) => a[0] < b[0] ? 1 : -1).slice(0, 14), comum = R.BONUS_DO_DIA.mo + s.eventos.filter(e => e.d === dia).reduce((q, e) => q + e.mo, 0), porDia = ult.length > 2 ? ult.reduce((q, x) => q + x[1], 0) / ult.length : comum;
  return { falta, hoje: null, dias: Math.max(1, Math.ceil((preco - tem(s)) / Math.max(1, porDia))) };
}
 
export const avulsa = a => ({ t: 'ctx', id: a.id, nome: a.feito || a.nome, xp: a.xp || XP, tag: a.tag, cat: a.cat, ...(a.casa && { casa: true }), ...(a.folga > 1 && { folga: a.folga }), ...(a.tambem && { tambem: a.tambem }) });
 
export function escrita(nome) { const n = String(nome).trim().replace(/\s+/g, ' ').slice(0, 60); let h = 5381; for (const c of liso(n)) h = Math.imul(h, 33) + c.charCodeAt(0) >>> 0; return n && { t: 'ctx', id: 'eu-' + h.toString(36), nome: n, xp: XP, cat: 'livre' }; }
