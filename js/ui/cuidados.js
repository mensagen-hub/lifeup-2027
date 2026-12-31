
import { J, hoje, alvoMeta } from './app.js';
import { h, cabeInteiro } from './base.js';
import { tom } from './pecas.js';
import { coisa } from './palco.js';
import { curto, extenso, maiuscula, minuscula, lista } from './palavras.js';
import { pequena, leveDe, valeHoje } from '../jogo/ciclo.js';
import { nomeDaMeta } from '../jogo/modelos.js';

 
export const CUIDADO = {
  'at-agua': { coisa: 'agua', nome: 'Água', fez: 'Bebeu água', curta: 'Um copo', outra: ['Só água mesmo', 'Um copo fora da meta'] },
  'at-exercicio': { coisa: 'mov', nome: 'Movimento', fez: 'Mexeu o corpo', curta: 'Do seu jeito', outra: ['Outro movimento', 'Caminhada, escada, dança na cozinha'] },
  'at-sono': { coisa: 'sono', nome: 'Sono', fez: 'Cuidou do sono', curta: 'Uma noite boa', outra: ['Outro cuidado com o sono', 'Cochilo, luz baixa, tela longe'] },
  'at-comida': { coisa: 'comida', nome: 'Alimentação', fez: 'Comeu com calma', curta: 'Com calma', outra: ['Outra refeição boa', 'Fruta, prato feito, comida da vó'] },
  'at-mente': { coisa: 'mente', nome: 'Mente', fez: 'Cuidou da mente', curta: 'Uma pausa', outra: ['Outra pausa', 'Respirar, conversar, ficar quieto'] },
  'at-cuidado': { coisa: 'cuidado', nome: 'Autocuidado', fez: 'Cuidou de você', curta: 'Um carinho', outra: ['Outro carinho', 'Banho longo, creme, corte de cabelo'] },
};

const TOM = { saude: 'cuidado', movimento: 'mov', sono: 'sono', comida: 'comida', mente: 'mente', cuidado: 'cuidado', pets: 'mov', casa: 'agua', familia: 'cuidado', amor: 'cuidado', filhos: 'comida', grana: 'comida', carreira: 'agua', estudos: 'sono', criar: 'mente', lazer: 'mov', natureza: 'comida', gentileza: 'cuidado', digital: 'agua', viver: 'mov', adulto: 'sono' };
export const tomDaArea = area => TOM[area] || 'mente', AREA_NOME = { saude: 'Saúde', movimento: 'Movimento', sono: 'Sono', comida: 'Comida', mente: 'Mente', cuidado: 'Autocuidado', pets: 'Meus pets', casa: 'Casa', familia: 'Família', amor: 'Relações', filhos: 'Filhos', grana: 'Finanças', carreira: 'Carreira', estudos: 'Estudos', criar: 'Criar', lazer: 'Lazer', natureza: 'Natureza', gentileza: 'Gentileza', digital: 'Vida digital', viver: 'Viver', adulto: 'Vida adulta' };
 
export const verDe = a => { const c = CUIDADO[a?.id ?? a]; return c ? { ...c, tom: c.coisa } : { coisa: a.coisa, tom: tomDaArea(a.area), nome: a.nome, area: AREA_NOME[a.area] || 'Do seu jeito', fez: a.feito, curta: '', outra: [a.nome, 'Do jeito que deu'], propria: true }; };
 
export const alvoDe = m => ({ ...alvoMeta(m), ...(pequena(J.s, hoje()) && { leve: true }) });
 
export const suave = () => pequena(J.s, hoje());
 
export const notaLeve = m => suave() ? `Versão leve: ${minuscula(leveDe(m))}` : '';
 
export const vale = m => valeHoje(J.s, hoje(), m);

const NS = 'http://www.w3.org/2000/svg', visto = () => { const s = document.createElementNS(NS, 'svg'), c = document.createElementNS(NS, 'circle'), p = document.createElementNS(NS, 'path'); s.setAttribute('viewBox', '0 0 16 16'); s.setAttribute('aria-hidden', 'true'); for (const k of ['cx', 'cy', 'r']) c.setAttribute(k, 8); p.setAttribute('d', 'M4.7 8.3l2.3 2.3 4.4-4.9'); s.append(c, p); return s; };
 
export function cartaoDeCuidado(a, at = {}) {
  const id = a.id ?? a, c = verDe(a), ico = h('span.coisa', coisa(c.coisa)), meta = h('span.meta'), xp = h('span.xp'), dito = h('span'), b = tom(h('button.cuidado' + (c.propria ? '.propria' : ''), { 'data-id': id, 'data-foco': id, 'aria-pressed': 'false', ...at }, ico, h('span.nome', c.nome), meta, h('span.paga', xp, h('span.ok', visto(), dito))), c.tom);
  const im = ico.querySelector('img'), veio = () => ico.classList.add('veio'); if (!im || im.complete && im.naturalWidth) veio(); else im.addEventListener('load', veio, { once: true });   
  return { id, c, b, ico, meta, xp, dito };
}
const LIGA = /^(a|à|o|ao|as|às|os|aos|de|da|do|das|dos|na|no|por|e|em|com|para|pra|uma?)$/i;
 
export function escreveNome(el, nome, ref, fim = '') {
  const cheio = curto(nomeDaMeta({ nome, ref })), entra = t => { el.textContent = t; return cabeInteiro(el); }; if (!el.clientWidth) { el.textContent = cheio + fim; return; }
  const seco = cheio.replace(/ (o|a|os|as|um|uma|uns|umas) /gi, ' '); if ([cheio + fim, seco + fim, cheio, seco].some(entra)) return;
  const corta = t => { const ps = t.split(' '); while (ps.length > 1) { ps.pop(); if (!LIGA.test(ps.at(-1)) && entra(ps.join(' ') + '…')) break; } return ps; }, peso = ps => ps.filter(p => !LIGA.test(p)).length, x = corta(cheio), y = corta(seco); const fica = (peso(y) > peso(x) ? y : x).join(' '); if (!entra(fica + '…')) el.textContent = fica;
}
 
export function escreveVarias(el, nomes) {
  const n = nomes.length ?? nomes, contas = maiuscula(extenso(n)) + ' metas'; if (!nomes.length) { el.textContent = contas; return; }   
  const L = nomes.map(curto), resto = L.length - 1; if (!el.clientWidth) { el.textContent = lista(L); return; }
  for (const t of [lista(L), `${L[0]} e mais ${resto}`, `${L[0]} +${resto}`, contas]) { el.textContent = t; if (cabeInteiro(el)) return; }
}
