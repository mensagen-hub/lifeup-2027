

import * as R from '../jogo/regras.js';
import { momentoDe, leveDe } from '../jogo/ciclo.js';
import { lista, maiuscula, extenso, masculino, daSemana, doPeriodo, NESTE } from './palavras.js';

export const L7 = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'], D7 = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
const DO = { 1: 'mês', 3: 'trimestre', 6: 'semestre', 12: 'ano' }, UMA = { 1: 'todo mês', 3: 'a cada trimestre', 6: 'a cada semestre', 12: '1 vez por ano' }, dia1 = d => d === 1 ? '1º' : String(d);
 
export function freqTexto(f) {
  if (f.tipo === 'semana') return f.vezes === 7 ? 'todo dia' : f.vezes === 1 ? '1 vez por semana' : `${f.vezes} vezes por semana`;
  if (f.tipo === 'dias') return f.dias.length === 7 ? 'todo dia' : lista(f.dias.toSorted((a, b) => (a + 6) % 7 - (b + 6) % 7).map(d => L7[d]));
  if (f.tipo === 'periodo') return f.vezes === 1 ? UMA[f.meses] : `${f.vezes} vezes por ${DO[f.meses]}`;
  if (f.tipo === 'venc') return f.dia === 31 ? 'no último dia do mês' : `todo dia ${dia1(f.dia)}`;
  return f.tipo === 'livre' ? 'quando der' : 'uma vez e pronto';
}
 
export const venceEm = (venc, dia) => venc === dia ? 'Vence hoje' : R.difDias(dia, venc) === 1 ? 'Vence amanhã' : `${venc < dia ? 'Era' : 'Vence'} dia ${dia1(+venc.slice(8))}${venc < dia ? '. Ainda dá' : ''}`;
 
export function doRitmo(m, dia) {
  const f = m.meta.freq, { feitas, alvo } = m.semana;
  if (f.tipo === 'venc') return m.feita || feitas ? 'Feita neste mês' : venceEm(m.venc || R.vencimento(f, dia), dia);
  if (f.tipo === 'periodo') return noPeriodo(f, feitas) || maiuscula(freqTexto(f));
  if (R.porSemana(f) && feitas) return daSemana(feitas, alvo);
  return maiuscula(freqTexto(f));
}
 
export const noPeriodo = (f, feitas) => !feitas || !['periodo', 'venc'].includes(f.tipo) ? '' : f.tipo === 'venc' ? 'Feita neste mês' : feitas > f.vezes ? `${maiuscula(extenso(feitas))} vezes ${NESTE[f.meses]}` : f.vezes === 1 ? `Feita ${NESTE[f.meses]}` : doPeriodo(feitas, f.vezes, f.meses);
 
export const feitasNoPeriodo = (freq, eventos, dia) => { const { de, ate } = R.periodoDe(freq, dia); return new Set(eventos.filter(e => e.d >= de && e.d <= ate).map(e => e.d)).size; };

 
const PEDACO = { 0: ['Primeira semana', 'semanas', 'Suas', 'esta semana', 'Nesta semana'], 1: ['Primeiro mês', 'meses', 'Seus', 'este mês', 'Neste mês'], 3: ['Primeiro trimestre', 'trimestres', 'Seus', 'este trimestre', 'Neste trimestre'], 6: ['Primeiro semestre', 'semestres', 'Seus', 'este semestre', 'Neste semestre'], 12: ['Primeiro ano', 'anos', 'Seus', 'este ano', 'Neste ano'] };
export function pedacos(freq, desde, dia, max = 10) {
  const n = R.porSemana(freq) || freq.tipo === 'unica' ? 0 : freq.tipo === 'periodo' ? freq.meses : 1, faixa = d => n ? R.periodoDe({ tipo: 'periodo', meses: n }, d) : R.semanaDe(d), l = []; let f = faixa(dia); const nasceu = faixa(desde).de;
  while (l.length < max && f.de >= nasceu) { l.unshift({ de: f.de, ate: f.ate }); f = faixa(R.somaDias(f.de, -1)); }
  const [primeiro, varios, seus, agora, nesta] = PEDACO[n], q = n ? masculino(l.length) : extenso(l.length); return { l, agora, nesta, varios, titulo: l.length === 1 ? primeiro : l.length < max ? `${seus} ${q} ${varios}` : `${maiuscula(q)} ${varios}` };
}

 
const D2 = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'], esc = t => t.replace(/([,;\\])/g, '\\$1'), liso = d => d.replaceAll('-', ''), BOM = 22;   
 
function espalha({ meses, vezes }) {
  const porMes = Math.max(1, Math.ceil(vezes / meses)), dias = Array.from({ length: porMes }, (_, k) => (BOM - Math.round(k * 28 / porMes) + 55) % 28 + 1).sort((a, b) => a - b), n = Math.min(vezes, meses), ms = [];
  for (let p = 0; p < 12; p += meses) for (let k = 0; k < n; k++) ms.push(p + Math.ceil((k + .5) * meses / n)); return { dias, ms };
}
 
export function regraDaAgenda(freq, dia) {
  if (freq.tipo === 'unica' || freq.tipo === 'livre') return null; const fim = `${R.anoDoJogo(R.somaDias(dia, 30))}-12-31`, ate = `;UNTIL=${liso(fim)}T235959`, acha = casa => { for (let i = 0, d = dia; i < 370 && d <= fim; d = R.somaDias(dia, ++i)) if (casa(d)) return d; };
  if (R.porSemana(freq)) { const dias = freq.tipo === 'dias' ? freq.dias : [1, 3, 5, 2, 4, 6, 0].slice(0, freq.vezes); return { ini: acha(d => dias.includes(R.diaSemana(d))), regra: `FREQ=WEEKLY;BYDAY=${dias.map(d => D2[d]).join(',')}${ate}` }; }
  
  if (freq.tipo === 'venc') { const l = Array.from({ length: freq.dia - 27 }, (_, i) => 28 + i); return { ini: acha(d => R.vencimento(freq, d) === d), regra: `FREQ=MONTHLY;BYMONTHDAY=${freq.dia < 29 ? freq.dia : freq.dia === 31 ? -1 : l.join(',') + ';BYSETPOS=-1'}${ate}` }; }
  const { dias, ms } = espalha(freq), noDia = d => dias.includes(+d.slice(8)), ini = acha(d => noDia(d) && ms.includes(+d.slice(5, 7)));
  return ini ? { ini, regra: `${ms.length === 12 ? 'FREQ=MONTHLY' : `FREQ=YEARLY;BYMONTH=${ms.join(',')}`};BYMONTHDAY=${dias.join(',')}${ate}` } : { ini: acha(noDia), regra: null };   
}
 
export function eventosDaAgenda(metas, dia) {
  return metas.filter(m => m.estado === 'ativa').map(m => {
    const q = regraDaAgenda(m.freq, dia); if (!q?.ini) return null; const conta = m.freq.tipo === 'venc', k = momentoDe(m), [H, Mi] = (m.lembrete || k?.hora || (conta ? '09:00' : '19:00')).split(':'), toca = antes => ['BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:LIFE UP', `TRIGGER:${antes}`, 'END:VALARM'];
    return ['BEGIN:VEVENT', `UID:${m.id}@lifeup2027`, `DTSTAMP:${liso(dia)}T000000Z`, `DTSTART:${liso(q.ini)}T${H}${Mi}00`, 'DURATION:PT15M', q.regra && `RRULE:${q.regra}`, `SUMMARY:${esc((k ? k.nome + ': ' : '') + m.nome)}`, `DESCRIPTION:${esc('Num dia difícil: ' + leveDe(m))}`, ...(conta ? toca('-P1D') : []), ...toca('PT0M'), 'END:VEVENT'].filter(Boolean).join('\r\n');
  }).filter(Boolean);
}
export const arquivoDaAgenda = eventos => ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//LIFE UP 2027//PT', ...eventos, 'END:VCALENDAR'].join('\r\n');
