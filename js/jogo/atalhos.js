// Os seis atalhos do Início e a regra deles. Puro, roda no Node. Nunca trocar um id: 'at-agua' vira evento no save.
import { MODELOS } from './modelos.js';
import * as R from './regras.js';

/** id: evento avulso do dia. feito: como a atividade avulsa é contada. O XP é o menor que existe. */
export const ATALHOS = [
  { id: 'at-agua', nome: 'Água', figura: 'agua', tag: 'agua', cat: 'saude', feito: 'Bebi água' },
  { id: 'at-exercicio', nome: 'Exercício', figura: 'exercicio', tag: 'treino', cat: 'saude', feito: 'Mexi o corpo' },
  { id: 'at-sono', nome: 'Sono', figura: 'sono', tag: 'sono', cat: 'saude', feito: 'Cuidei do sono' },
  { id: 'at-comida', nome: 'Alimentação', figura: 'comida', tag: 'comida', cat: 'saude', feito: 'Comi com calma' },
  { id: 'at-mente', nome: 'Mente', figura: 'mente', tag: 'bem', cat: 'bem', feito: 'Cuidei da mente' },
  { id: 'at-cuidado', nome: 'Autocuidado', figura: 'cuidado', tag: 'cuidado', cat: 'bem', feito: 'Cuidei de mim' },
];
/** Prontas da folha Outra atividade, uma por área */
export const PRONTAS = [
  { id: 'av-ler', nome: 'Ler um pouco', figura: 'livro', tag: 'livro', cat: 'saber' }, { id: 'av-estudar', nome: 'Estudar', figura: 'saber', tag: 'estudo', cat: 'saber' },
  { id: 'av-projeto', nome: 'Avançar num projeto', figura: 'carreira', tag: 'projeto', cat: 'carreira' }, { id: 'av-grana', nome: 'Olhar as contas', figura: 'grana', tag: 'grana', cat: 'grana' },
  { id: 'av-casa', nome: 'Arrumar um canto da casa', figura: 'casa', tag: 'casa', cat: 'livre' }, { id: 'av-gente', nome: 'Falar com alguém querido', figura: 'gente', tag: 'social', cat: 'bem' },
  { id: 'av-sair', nome: 'Sair um pouco', figura: 'viver', tag: 'lugar', cat: 'viver' }, { id: 'av-hobby', nome: 'Curtir um hobby', figura: 'musica', tag: 'hobby', cat: 'viver' },
];
const XP = 5, DA_TAG = { agua: 'at-agua', treino: 'at-exercicio', sono: 'at-sono', comida: 'at-comida', cozinha: 'at-comida', delivery: 'at-comida', bem: 'at-mente', cuidado: 'at-cuidado' };
// meta escrita à mão não tem tag: o nome costuma entregar
const PELO_NOME = [[/\bagua|hidrat/, 'at-agua'], [/academia|corr(er|ida)|trein|caminh|pilates|\byoga\b|\bioga\b|pedal|bicicleta|\bnad(ar|o)\b|along|danc/, 'at-exercicio'], [/dormi|\bsono\b|deitar|levantar|acordar/, 'at-sono'], [/fruta|verdura|legume|salada|cozinh|marmita|\bcomer\b|refei|almoc|cafe da manha/, 'at-comida'], [/medit|terapia|respira|sem (redes|celular)|\bdiario\b/, 'at-mente'], [/skincare|pele|cabelo|dentista|unha|autocuidado|cuidar de mim/, 'at-cuidado']];
const liso = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''), tagDe = m => m.tag ?? MODELOS.find(x => x.id === m.ref)?.tag;
/** A qual atalho uma meta pertence; null = mora em Outra atividade */
export function atalhoDa(meta) { const t = tagDe(meta); if (t) return DA_TAG[t] ?? null; const n = liso(meta.nome); return PELO_NOME.find(([q]) => q.test(n))?.[1] ?? null; }
const FIGURA = { livro: 'livro', treino: 'exercicio', agua: 'agua', sono: 'sono', cozinha: 'comida', comida: 'comida', delivery: 'comida', mercado: 'comida', casa: 'casa', louca: 'casa', cama: 'casa', boleto: 'conta', pendencia: 'conta', grana: 'grana', social: 'gente', gentileza: 'gente', hobby: 'musica', lugar: 'viver', cuidado: 'cuidado', bem: 'mente' };
/** Nome da figura de icones.js para uma meta, missão ou evento */
export const figuraDe = m => FIGURA[tagDe(m)] || ATALHOS.find(a => a.id === (m.nome && !tagDe(m) && atalhoDa(m)))?.figura || m.cat || m.c || 'livre';

/** Estado dos seis no dia: [{ ...atalho, pendentes: [missão do dia], feitos: [evento], estado: 'livre' | 'parte' | 'feito' }] */
export function painel(save, dia, ms = R.missoesHoje(save, dia)) {
  const evs = save.eventos.filter(e => e.d === dia), doEv = e => { const m = e.t === 'meta' && save.metas.find(x => x.id === e.m); return m ? atalhoDa(m) : ATALHOS.some(a => a.id === e.m) ? e.m : DA_TAG[e.tag] ?? null; };
  return ATALHOS.map(a => { const pendentes = ms.filter(m => !m.feita && atalhoDa(m.meta) === a.id), feitos = evs.filter(e => doEv(e) === a.id); return { ...a, pendentes, feitos, estado: !feitos.length ? 'livre' : pendentes.some(m => !m.opcional) ? 'parte' : 'feito' }; });
}
/** Metas de hoje que não têm atalho */
export const foraDoPainel = ms => ms.filter(m => !atalhoDa(m.meta));
/** Alvo de R.concluir para um atalho ou atividade pronta. Vale uma vez por dia, dentro do limite de avulsas. */
export const avulsa = a => ({ t: 'ctx', id: a.id, nome: a.feito || a.nome, xp: XP, tag: a.tag, cat: a.cat });
/** A que a pessoa escreveu: o mesmo nome é a mesma atividade */
export function escrita(nome) { const n = String(nome).trim().replace(/\s+/g, ' ').slice(0, 60); let h = 5381; for (const c of liso(n)) h = Math.imul(h, 33) + c.charCodeAt(0) >>> 0; return n && { t: 'ctx', id: 'eu-' + h.toString(36), nome: n, xp: XP, cat: 'livre' }; }
