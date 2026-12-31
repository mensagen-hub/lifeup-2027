
import { BANCO, AREAS } from './banco.js';
import { difDias } from './regras.js';
export { BANCO, AREAS };
const AREA = new Map(AREAS.map(a => [a.id, a])), ID = new Map(BANCO.map(a => [a.id, a]));
export const areaDe = id => AREA.get(id) ?? AREA.get('adulto');
 
export const pronta = a => { const q = areaDe(a.area); return { ...a, coisa: a.coisa ?? q.coisa, cat: a.cat ?? q.c, folga: a.cada ?? a.folga ?? 1 }; };
export const doBanco = id => ID.has(id) ? pronta(ID.get(id)) : null;

 
export function vidaDe(save) { const v = new Set(save.config?.vida ?? []); for (const e of save.eventos) for (const p of ID.get(e.m)?.pede ?? []) v.add(p); if (['cao', 'gato'].some(x => v.has(x))) v.add('pet'); if (save.metas.some(m => m.cat === 'carreira')) v.add('trabalho'); if (save.metas.some(m => m.cat === 'saber')) v.add('estudo'); return v; }
const temVida = (a, v) => !a.pede || a.pede.some(p => v.has(p)), ANIMAL = ['cao', 'gato', 'pet'];
 
export const daCasa = (a, save) => { const v = save.config?.vida; if (a.id === 'bk-pet-comida' && v && !v.includes('pet') && v.some(p => p === 'cao' || p === 'gato')) return false;     return !a.pede || !v || !a.pede.some(p => ANIMAL.includes(p)) || a.pede.some(p => vidaDe(save).has(p)); };

const DE_NOITE = new Set(['sono', 'mente', 'cuidado', 'lazer', 'digital']);   
const cabeNaHora = (q, h) => !q || (q[0] <= q[1] ? h >= q[0] && h < q[1] : h >= q[0] || h < q[1]), tempoDe = c => ['chuva', 'tempestade'].includes(c?.tipo) ? 'chuva' : ['sol', 'limpo'].includes(c?.tipo) ? 'sol' : c?.tipo;
 
export function combina(a, ctx) { const q = a.quando; if (!q) return (ctx.hora < 6 || ctx.hora >= 22) && (!DE_NOITE.has(a.area) || a.xp > 10) ? 0 : 1; if (!cabeNaHora(q.horas, ctx.hora) || q.dias && !q.dias.includes(ctx.semana) || q.clima && !q.clima.includes(tempoDe(ctx.clima)) || q.meses && !q.meses.includes(ctx.mes)) return 0; return 1 + ['horas', 'dias', 'clima', 'meses'].filter(k => q[k]).length; }
const sorte = t => { let h = 2166136261; for (const c of t) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0; return (Math.imul(h ^ h >>> 15, 2246822519) >>> 0) / 4294967296; };
 
const vezDe = (id, dia) => (Math.floor(sorte(id) * 7) + difDias('2027-01-01', dia)) % 7 === 0;
const AO_AR = new Set(['natureza', 'movimento', 'viver']);

 
export function paraHoje(save, ctx, n = 3, menos = []) {
  const v = vidaDe(save), ult = new Map(), vezes = {}, fora = new Set(menos), gosta = new Set((save.prefere ?? []).map(a => a.id)); for (const e of save.eventos) { ult.set(e.m, e.d); const a = ID.get(e.m); if (a) vezes[a.area] = (vezes[a.area] || 0) + 1; }
  const hojeTags = new Set(save.eventos.filter(e => e.d === ctx.dia).map(e => e.tag)), l = [];
  for (const a of BANCO) {
    if (fora.has(a.id) || !temVida(a, v)) continue; const c = combina(a, ctx); if (!c) continue; if (ctx.fora === false && AO_AR.has(a.area) && a.quando?.clima?.[0] !== 'chuva' && !['bk-alongar', 'bk-dancar', 'bk-yoga', 'bk-treinocasa'].includes(a.id)) continue;
    const u = ult.get(a.id); if (u && difDias(u, ctx.dia) < Math.max(3, a.cada)) continue; if (hojeTags.has(a.tag)) continue;
    l.push([c * .55 + (gosta.has(a.id) ? .5 : 0) + Math.min(.4, (vezes[a.area] || 0) * .05) + (a.pede ? .25 : 0) - (a.xp >= 30 ? .25 : 0) + (vezDe(a.id, ctx.dia) ? 1.8 : 0) + sorte(ctx.dia + a.id) * .8, a]);
  }
  l.sort((a, b) => b[0] - a[0]); const area = new Set(), sai = []; for (const [, a] of l) if (sai.length < n && !area.has(a.area)) { area.add(a.area); sai.push(a); } for (const [, a] of l) if (sai.length < n && !sai.includes(a)) sai.push(a); return sai.map(pronta);
}
 
export function convite(a, save, ctx) {
  const t = tempoDe(ctx.clima), h = ctx.hora, s = ctx.semana, ult = save.eventos.findLast(e => e.m === a.id), d = sorte(ctx.dia + a.area) < .5, q = a.quando;
  if (t === 'chuva' && (q?.clima?.includes('chuva') || !AO_AR.has(a.area))) return d ? 'Chovendo? Essa dá para fazer em casa.' : 'Dia de chuva, dia de ficar dentro.';
  if (t === 'sol' && h >= 7 && h < 18 && (q?.clima?.includes('sol') || AO_AR.has(a.area))) return 'Solzinho lá fora. Que tal?';
  if (s === 0 && ['familia', 'filhos', 'amor'].includes(a.area)) return 'Domingo combina com isso.'; if (s === 5 && h >= 12 && ['adulto', 'grana', 'carreira', 'digital'].includes(a.area)) return 'Sextou. Bora resolver essa pendência?'; if (s === 1 && h < 12) return 'Segunda leve começa assim.';
  if (ult && a.folga > 5 && difDias(ult.d, ctx.dia) > a.folga * 1.5) return 'Faz um tempinho, né?'; if (a.area === 'casa') return d ? 'Seu cantinho agradece.' : 'Um pedacinho da casa por dia.'; if (['familia', 'amor', 'gentileza'].includes(a.area)) return 'Hoje é um bom dia para lembrar de alguém.';
  if (['mente', 'cuidado', 'sono'].includes(a.area)) return h >= 20 ? 'Antes de dormir, só para você.' : 'Que tal cinco minutos para você?'; if (a.area === 'pets') return 'Seu bicho vai adorar.'; return h < 11 ? 'Para começar o dia bem.' : 'Que tal agora?';
}
 
export function recentes(save, n = 6) { const r = [], ja = new Set(), minhas = new Map([...(save.minhas ?? []), ...(save.prefere ?? [])].map(a => [a.id, a])); for (let i = save.eventos.length - 1; i >= 0 && r.length < n; i--) { const e = save.eventos[i]; if (e.t !== 'ctx' || ja.has(e.m)) continue; ja.add(e.m); const a = doBanco(e.m) ?? minhas.get(e.m); if (a) r.push(a); } return r; }
 
export function areasDela(save) { const n = {}, v = vidaDe(save); for (const e of save.eventos) { const a = ID.get(e.m); if (a) n[a.area] = (n[a.area] || 0) + 1; } for (const [p, a] of [['pet', 'pets'], ['filhos', 'filhos'], ['par', 'amor'], ['planta', 'natureza'], ['trabalho', 'carreira'], ['estudo', 'estudos']]) if (v.has(p)) n[a] = (n[a] || 0) + 1.5; const ABRE = ['pets', 'casa', 'familia', 'lazer', 'grana', 'viver', 'adulto', 'natureza', 'criar']; return AREAS.map((a, i) => [n[a.id] || 0, ABRE.includes(a.id) ? ABRE.indexOf(a.id) : 20 + i, a]).sort((a, b) => b[0] - a[0] || a[1] - b[1]).map(x => x[2]); }
export const daArea = (id, save, ctx) => BANCO.filter(a => a.area === id && daCasa(a, save)).map((a, i) => [combina(a, ctx) > 1 ? 0 : 1, i, a]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(x => pronta(x[2]));

 
const OBJETO = { cama: 'cama', caminha: 'pet', espreguicadeira: 'cama', rede: 'cama', sofa: 'cama', planta: 'planta', espada: 'planta', cacto: 'planta', palmeira: 'planta', folhagem: 'planta', jardineira: 'planta', jardim: 'planta', goiabeira: 'planta', arvore: 'planta', estante2: 'livros', livros: 'livros', prateleira: 'livros', parede: 'mural', mural: 'mural', computador: 'computador', cofrinho: 'cofrinho', geladeira: 'geladeira', cozinha: 'geladeira', cafeteira: 'geladeira', filtro: 'agua', espelho: 'espelho', tenis: 'tenis', bicicleta: 'tenis', skate: 'tenis', piscina: 'tenis', violao: 'violao', som: 'violao', caixote: 'violao', porta: 'porta', casa: 'porta', sala: 'porta', janela: 'porta', janelao: 'porta', trofeus: 'tenis', lembrancas: 'porta', plantas: 'planta', hobby: 'violao', pet: 'pet' };
const FIXOS = { agua: ['bk-agua'], mural: BANCO.filter(a => ['familia', 'amor'].includes(a.area)).slice(0, 6).map(a => a.id) };
 
export function doObjeto(objeto, save, ctx, n = 4) {
  const o = OBJETO[objeto]; if (!o) return []; const feitas = new Set(save.eventos.filter(e => e.d === ctx.dia).map(e => e.m)), v = vidaDe(save), l = FIXOS[o] ? FIXOS[o].map(i => ID.get(i)) : BANCO.filter(a => a.obj === o); if (o === 'pet' && !v.has('pet')) return [];
  return l.filter(a => a && (o === 'planta' || daCasa(a, save) && (!a.pede || !a.pede.some(p => ['filhos', 'par'].includes(p)) || temVida(a, v)))).map((a, i) => [feitas.has(a.id) ? 9 : combina(a, ctx) ? 2 - combina(a, ctx) : 4, i, a]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).slice(0, n).map(x => pronta(x[2]));
}
