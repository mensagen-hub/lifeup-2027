
export { chamaDe } from '../jogo/estado.js';   
const NUM = ['nenhuma', 'uma', 'duas', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove', 'dez'];
export const maiuscula = t => t.charAt(0).toUpperCase() + t.slice(1), minuscula = t => t.charAt(0).toLowerCase() + t.slice(1);
 
export const extenso = n => NUM[n] ?? String(n);
 
export const lista = l => l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' e ' + l.at(-1);
 
export const daSemana = (feitas, alvo) => `${maiuscula(extenso(feitas))} de ${extenso(alvo)} nesta semana`;
 
export const NESTE = { 1: 'neste mês', 3: 'neste trimestre', 6: 'neste semestre', 12: 'neste ano' };
 
export const doPeriodo = (feitas, alvo, meses) => `${maiuscula(extenso(feitas))} de ${extenso(alvo)} ${NESTE[meses]}`;
 
export const masculino = n => extenso(n).replace('nenhuma', 'nenhum').replace('duas', 'dois').replace('uma', 'um');
const TORTOS = { ler: 'li', ver: 'vi', dar: 'dei', fazer: 'fiz', ir: 'fui', ter: 'tive', estar: 'estive', trazer: 'trouxe', dizer: 'disse', vir: 'vim', saber: 'soube', poder: 'pude', querer: 'quis', ser: 'fui', sair: 'saí', cair: 'caí', rever: 'revi', reler: 'reli', refazer: 'refiz', 'pôr': 'pus' };

const MEU = { seu: 'meu', sua: 'minha', seus: 'meus', suas: 'minhas' }, naMinhaBoca = t => t.replace(/(?<![\p{L}\p{N}])(seus?|suas?)(?![\p{L}\p{N}])(?!\s+\p{Lu})/gu, s => MEU[s]);
 
export function passado(frase) {
  const m = String(frase).trim().match(/^(Só |Não )?(\S+)(.*)$/); if (!m) return null; const [, antes = '', verbo, resto] = m, v = verbo.toLowerCase(), torto = TORTOS[v]; let p = torto;
  if (!p) { if (!/^[a-zà-ú]{2,}(ar|er|ir)$/.test(v)) return null; const r = v.slice(0, -2); p = v.endsWith('ar') ? r.endsWith('c') ? r.slice(0, -1) + 'quei' : r.endsWith('g') ? r + 'uei' : r.endsWith('ç') ? r.slice(0, -1) + 'cei' : r + 'ei' : r + 'i'; }
  return (antes ? antes + p : maiuscula(p)) + naMinhaBoca(resto);
}
 
export const curto = t => String(t).replace(/\bminutos\b/, 'min');
 
const JEITO = [[1, 'dando os primeiros passos'], [5, 'pegando o jeito'], [10, 'com o pé na estrada'], [15, 'firme no ritmo'], [20, 'na trilha'], [30, 'com chão percorrido'], [40, 'com história para contar'], [50, 'lá no alto'], [75, 'virando lenda'], [100, 'na história do jogo']];
export const jeito = nivel => (JEITO.findLast(j => j[0] <= nivel) || JEITO[0])[1];
 
export const DA_CASA = {
  quarto: 'Onde tudo começou. A planta sobreviveu.', quarto2: 'A capivara já escolheu o lado dela.', ape: 'Pequeno por dentro. A cidade toda lá fora.', cobertura: 'Café na cozinha, vento na varanda.',
  estudio: 'Tijolo, disco e uma parede que você pintou.', mata: 'A árvore chegou primeiro. A casa pediu licença.', cidade: 'Água morna e a cidade lá embaixo.', estacao: 'A casa acorda junto com você.', lenda: 'A plantinha do dia 1 virou goiabeira.',
};
