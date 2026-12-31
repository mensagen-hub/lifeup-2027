


import { retrospecto, semanal, somaDias, difDias, resumo, CONQUISTAS } from './regras.js';
import { vinculo, TRUQUES } from './vinculo.js';
import { estadoPet } from './colecao.js';
import { MODELOS, nomeDaMeta } from './modelos.js';

 
export const TIPOS = ['pet', 'semana', 'truque', 'companheiro', 'casa', 'antes', 'medalha', 'meta'];
 
const RESERVADAS = new Set(['cpf', 'boletos', 'serasa', 'fiscal', 'milionario', 'adulto', 'monstro30', 'patrimonio', 'atletasemana', 'sofa', 'familia', 'edredom']);
const CALADAS = new Set(['saude', 'grana', 'bem']), CALA = new Set(['treino', 'saude', 'sono', 'grana', 'boleto', 'familia', 'filhos', 'par', 'social']);

 
export function nomeAberto(m) {
  const p = m && m.privada === false && !CALADAS.has(m.cat) && MODELOS.find(x => x.id === m.ref); return p && !CALADAS.has(p.cat) && !CALA.has(m.tag ?? p.tag) && nomeDaMeta(m) === p.nome ? p.nome : '';
}
const doPet = (save, id) => { const e = estadoPet(save, id), v = vinculo(save, id); return { id, nome: e.nome, estagio: e.estagio, dias: e.dias, nivel: v.nivel, titulo: v.titulo }; };

const DADO = {
   
  pet(save, dia, { pet }) {
    if (!pet) return null; const hoje = save.eventos.filter(e => e.d === dia), p = save.pets?.[pet];
    return { ...doPet(save, pet), mim: hoje.some(e => e.tag !== 'pet' || e.j), dele: p?.d === dia && !!p.h?.length || hoje.some(e => e.tag === 'pet'), xp: hoje.length ? retrospecto(save, dia, dia).xp : 0 };
  },
  semana(save, dia) {
    const r = semanal(save, dia); if (!r.diasAtivos) return null; const foi = new Set(save.eventos.map(e => e.d));
    return { n: r.diasAtivos, xp: r.xp, dias: Array.from({ length: 7 }, (_, i) => { const d = somaDias(r.de, i); return { foi: foi.has(d), hoje: d === dia, vem: d > dia }; }) };
  },
  truque(save, dia, { pet, truque }) {
    const t = (pet && save.pets?.[pet]?.t || []).filter(x => TRUQUES.some(q => q.id === x)), qual = t.includes(truque) ? truque : t.at(-1); return qual ? { ...doPet(save, pet), qual, n: t.length, de: TRUQUES.length } : null;
  },
   
  companheiro(save, dia, { pet }) { if (!pet || !save.pets?.[pet]) return null; const p = doPet(save, pet); return p.estagio > 1 || p.nivel >= 5 ? p : null; },
   
  casa(save, dia, { etapas = [], casa }) { return etapas.length > 1 ? { etapas, nome: casa || '', nivel: resumo(save, dia).nivel } : null; },
  antes(save, dia, { etapas = [] }) { const n = difDias(save.criado, dia) + 1; return etapas.length > 1 && n > 1 ? { de: etapas[0], ate: etapas.at(-1), dias: n } : null; },
  medalha(save, dia, { conquista, figura = () => true }) {
    const q = conquista?.id ? CONQUISTAS.find(x => x.id === conquista.id) : CONQUISTAS.filter(x => save.conquistas[x.id] && !RESERVADAS.has(x.id) && figura(x.id)).sort((a, b) => save.conquistas[a.id] < save.conquistas[b.id] ? 1 : -1)[0]; return q ? { id: q.id, nome: q.nome, frase: q.frase } : null;
  },
  meta(save, dia, { meta }) {
    const ult = m => save.eventos.reduce((a, e) => e.m === m.id && e.d > a ? e.d : a, ''), m = meta ?? save.metas.filter(x => x.estado === 'feita').map(x => [ult(x), x]).sort((a, b) => a[0] < b[0] ? 1 : -1)[0]?.[1]; return m ? { nome: nomeAberto(m), cat: CALADAS.has(m.cat) ? 'livre' : m.cat } : null;
  },
};
 
export const cartoesDe = (save, dia, x = {}) => Object.fromEntries(TIPOS.map(t => [t, DADO[t](save, dia, x)]).filter(c => c[1]));

const APRENDEU = {
  sentar: ['sentar', 'Sentar eu já sabia. Levantar é que são elas.'], pata: ['dar a pata', 'Negócio fechado. Não teve nem contrato.'], girar: ['girar', 'Deu tontura só de olhar.'], deitar: ['deitar', 'Nesse eu também tenho talento.'],
  rolar: ['rolar', 'O tapete que lute.'], pular: ['pular alto', 'O teto pediu distância.'], equilibrar: ['se equilibrar', 'Mais equilíbrio que a minha agenda.'], dancar: ['dançar', 'A festa agora tem quem puxe.'],
};
const DA_META = { saber: 'Vou citar isso em toda conversa.', carreira: 'Atualizei o currículo e o ego.', viver: 'Tem foto, tem testemunha e tem recibo.', livre: 'Era só uma ideia no bloco de notas.' };
const NUM = ['', 'Um dia', 'Dois dias', 'Três dias', 'Quatro dias', 'Cinco dias', 'Seis dias', 'Sete dias'];
 
export const FALA = {
  pet: p => ({ chama: 'Eu e meu pet', ...(p.mim && p.dele ? { frase: 'Hoje eu cuidei de mim e do meu melhor amigo.', realce: 'e do meu melhor amigo.' } : p.mim ? { frase: 'Hoje eu cuidei de mim, com meu melhor amigo do lado.', realce: 'com meu melhor amigo do lado.' } : p.dele ? { frase: 'Hoje o dia foi do meu melhor amigo.', realce: 'do meu melhor amigo.' } : { frase: 'Eu e o meu melhor amigo.', realce: 'o meu melhor amigo.' }), nota: 'Se cuidar dá XP.' }),
  semana: s => ({ chama: 'Minha semana', frase: `${NUM[s.n]} por mim nesta semana.`, nota: s.n === 7 ? 'Semana inteira. Printem.' : s.n < 3 ? 'Começar era a parte difícil.' : 'O sofá não quis comentar.' }),
  truque: t => ({ chama: 'Truque novo', frase: `${t.nome} aprendeu a ${APRENDEU[t.qual][0]}.`, realce: `${APRENDEU[t.qual][0]}.`, nota: APRENDEU[t.qual][1] }),
  companheiro: p => ({ chama: 'Meu pet cresceu', frase: p.estagio > 1 ? 'Olha só quem cresceu.' : `De Companheiro a ${p.titulo}.`, realce: p.estagio > 1 ? 'quem cresceu.' : `${p.titulo}.`, nota: p.dias > 1 ? `${p.dias} dias de jogo do meu lado.` : 'Firme e forte do meu lado.' }),
  casa: () => ({ chama: 'Minha casa', frase: 'Minha casa cresceu junto comigo.', realce: 'junto comigo.', nota: 'Tijolo por tijolo, hábito por hábito.' }),
  antes: a => ({ chama: 'Antes e depois', ...(a.de.id === a.ate.id ? { frase: 'Mesmo quarto. Outra história.', realce: 'Outra história.' } : { frase: 'Mesma pessoa. Outro endereço.', realce: 'Outro endereço.' }), nota: `${a.dias} dias entre uma foto e outra.` }),
  medalha: q => ({ chama: 'Minha medalha', frase: q.frase, nota: q.nome }),
  meta: m => ({ chama: 'Meta concluída', frase: m.nome ? `Meta concluída: ${m.nome}.` : 'Concluí uma meta secreta.', nota: m.nome ? DA_META[m.cat] || DA_META.livre : 'Nem adianta perguntar.' }),
};
