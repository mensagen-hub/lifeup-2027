
import { J, ITEM, ITENS, muda, vestido, resumo, CENAS, tem, vai, petAtual } from './app.js';
import { h, troca, ic, aviso, vibra } from './base.js';
import { folha, dentro, botao, palavra, selo } from './pecas.js';
import { corpo as pessoa, bicho, coisa } from './palco.js';
import { som } from './som.js';
import { meu, paginas, curto, DO_CORPO } from './armario.js';
import { peca, figura, arara, comReserva } from './arara.js';
import { VENDA } from '../jogo/venda.js';

const LUGARES = [1, 2, 3], MIX = ['Ninguém pediu. Ficou bom.', 'Moda é coragem.', 'Isso ou é tendência ou é multa.'], pick = l => l[Math.random() * l.length | 0];
 
const le = n => { const c = J.s.visto['cabide' + n]; return c && typeof c === 'object' && !Array.isArray(c) ? c : null; }, dono = c => Object.fromEntries(Object.entries(c).filter(([s, id]) => s !== 'cenario' && ITEM[id] && meu(id))), agora = () => ({ ...J.s.equip, ...(J.s.cenario && { cenario: J.s.cenario }) });
const poe = (n, c) => { const v = { ...J.s.visto }; if (c) v['cabide' + n] = c; else delete v['cabide' + n]; muda({ visto: v }); };
const igual = (a, b) => JSON.stringify(Object.entries(a).filter(x => x[1]).sort()) === JSON.stringify(Object.entries(b).filter(x => x[1]).sort());
 
function batiza(c) { const n = {}; for (const [s, id] of Object.entries(c)) { const i = ITEM[id]; if (i && DO_CORPO.includes(s)) n[i.pacote || i.colecao] = (n[i.pacote || i.colecao] || 0) + 1; } const k = Object.keys(n).sort((a, b) => n[b] - n[a])[0]; return k ? paginas().find(q => q.id === k)?.nome || 'Do meu jeito' : 'Básico'; }
const nomeDe = n => { const c = le(n), t = batiza(c), igualAntes = LUGARES.filter(x => x < n && le(x) && batiza(le(x)) === t).length; return igualAntes ? `${t}, ${igualAntes + 1}` : t; };
export const quemFala = () => { const p = petAtual(); return p ? comReserva(bicho(p), 'pata') : null; };

export function looks(T) {
  let mix = null, chave = '';
  const guardada = () => LUGARES.find(n => le(n) && igual(dono(le(n)), dono(J.s.equip)));
  const cenaDe = c => c.cenario && (CENAS.some(q => q.id === c.cenario && q.nivel <= resumo().nivel) || meu(c.cenario)) && c.cenario;
   
  function mini(n, faz, on) { const c = le(n), espera = !c && !guardada() && LUGARES.find(x => !le(x)) === n; return h('li', h('button.opcao.eu-look' + (c || espera ? '' : '.vaga'), { 'aria-pressed': String(!!on), 'data-foco': 'look' + n, 'aria-label': c ? `Look ${nomeDe(n)}${on ? ', no corpo' : ''}` : espera ? 'A roupa de agora. Guardar' : `Lugar ${n} livre. Guardar a roupa de agora`, onclick: () => faz(n, c) }, (c || espera) && h('span.eu-look-foto', comReserva(pessoa(J.s.visual, dono(c || J.s.equip)), 'personagem')), h('span', c ? nomeDe(n) : espera ? 'O de agora' : 'Livre'), c && selo())); }
  function guarda(n, era) { poe(n, agora()); som('carimbo'); vibra(12); T.pinta(); aviso(era ? `Trocado. Agora é ${nomeDe(n)}.` : 'Look guardado.', { acao: 'Desfazer', faz: () => { poe(n, era || null); T.pinta(); } }); }
  async function usa(n, c) { if (!c) return guarda(n); vibra(8); if (guardada() === n) return som('clique'); if (await T.vesteTudo(dono(c), { cenario: cenaDe(c), gesto: 'aceno' })) T.pinta(); }
  function guardaAgora() {
    const n = LUGARES.find(x => !le(x)); if (n) return guarda(n); som('clique');
    const f = folha({ titulo: 'Trocar qual?', quem: quemFala(), corpo: h('ul.eu-looks', LUGARES.map(x => mini(x, (k, c) => { f.fecha(); guarda(k, c); }))) });
  }
  function esvazia() { som('clique'); const g = folha({ titulo: 'Esvaziar qual?', quem: quemFala(), corpo: [h('p.nota', 'As peças continuam no armário.'), h('ul.eu-looks', LUGARES.filter(le).map(x => mini(x, (n, c) => { g.fecha(); poe(n, null); som('volta'); T.pinta(); aviso('Lugar vazio.', { acao: 'Desfazer', faz: () => { poe(n, c); T.pinta(); } }); })))] }); }
   
  async function mistura() {
    const por = {}; for (const i of ITENS) if (DO_CORPO.includes(i.slot) && meu(i.id)) (por[i.pacote || i.colecao] ??= []).push(i); const nomes = Object.fromEntries(paginas().map(q => [q.id, q.nome])), l = Object.keys(por).filter(k => nomes[k]).sort(() => Math.random() - .5); if (!l.length) { som('nao'); return aviso('Ainda falta roupa para misturar.'); }
    const [a, b] = l, eq = { ...J.s.equip }, pool = [...por[a], ...(por[b] || [])].sort(() => Math.random() - .5); for (const s of DO_CORPO) { delete eq[s]; const i = pool.find(i => i.slot === s); if (i && !(s === 'mao' && Math.random() < .4)) eq[s] = i.id; } if (eq.cabeca && eq.cabelo) delete eq.cabelo;
    if (!await T.vesteTudo(eq, { quieto: true, gesto: pick(['danca', 'festa', 'aceno']) })) return; mix = { a: nomes[a], b: b && nomes[b], diz: pick(MIX) }; som('dado'); vibra([8, 30, 8]); chave = ''; T.pinta(); T.rola.scrollTop = 0;
  }
  function refaz() {
    const on = guardada(), k = JSON.stringify([mix, on, LUGARES.map(le), J.s.visual]); if (k === chave) return; chave = k;
    if (mix) { troca(T.barra, h('button.redondo.eu-volta', { 'aria-label': 'Voltar aos looks', 'data-foco': 'volta', onclick: () => { mix = null; som('clique'); T.pinta(); T.rola.scrollTop = 0; } }, ic('voltar')), h('div.meio', h('h2.t3', mix.b ? `${mix.a} com ${mix.b}` : `Tudo de ${mix.a}`), h('p.nota', mix.diz))); return void troca(T.rola, [h('div.eu-mix.lado', botao([ic('dado'), 'Outra'], mistura, '.segundo', { 'data-foco': 'outra' }), botao(on ? 'Guardado' : 'Guardar este', () => { if (on) return; mix = null; guardaAgora(); refaz(); }, on ? '.falta' : '', { 'data-foco': 'guarda', 'aria-disabled': String(!!on) })), h('ul.arara.eu-pecas', { 'aria-label': 'O que entrou' }, Object.values(vestido()).filter(id => ITEM[id] && DO_CORPO.includes(ITEM[id].slot)).map(id => h('li', h('div.opcao', h('span.pend-fig', figura(id)), h('span.pend-nome', curto(ITEM[id]))))))]); }
    troca(T.barra, h('h2.t2.meio', 'Seus looks'), LUGARES.some(le) && palavra('Esvaziar', esvazia, { 'data-foco': 'esvazia', 'aria-label': 'Esvaziar um lugar' }));
    troca(T.rola, h('ul.eu-looks', LUGARES.map(n => mini(n, usa, on === n))), !on && botao('Guardar o de agora', guardaAgora, '', { 'data-foco': 'guarda' }),
      h('div.lista', item(coisa('ac-carretel'), 'Misturar duas', 'Uma metade de cada coleção', () => { som('clique'); mistura(); }, { 'data-foco': 'mistura' }), item(coisa('md-guardaroupa30'), 'Coleções', 'Peças que nasceram juntas', () => { som('clique'); album(T); }, { 'data-foco': 'album' })));
  }
  return { refaz };
}
 
export const item = (figura, nome, nota, faz, at = {}) => h('button.linha.eu-item', { onclick: faz, ...at }, typeof figura === 'string' ? ic(figura) : h('span.coisa', figura), h('span.meio', h('span.t3', nome), nota && h('span.nota', nota)), ic('seta'));

 
const fila = (l, nome) => { const u = arara(l, nome); u.classList.add('fila'); return u; };
export function album(T, qual) {
  const cx = h('div.eu-colecoes'), eq = vestido(); let j;
  for (const q of paginas()) {
    const tenho = q.itens.filter(i => meu(i.id)), vest = tenho.filter(i => DO_CORPO.includes(i.slot)), L = [...tenho, ...q.itens.filter(i => !meu(i.id))];
    cx.append(h('section', { 'data-colecao': q.id }, h('h2.t2', q.nome), h('p.nota', tenho.length === q.itens.length ? 'Completa.' : tenho.length ? `Você tem ${tenho.length} de ${q.itens.length}.` : `${q.itens.length} ${q.itens.length === 1 ? 'peça' : 'peças'} para ganhar.`), fila(L.map(i => peca(i, { usa: eq[i.slot] === i.id, toca: id => { som('clique'); j.fecha('mudo'); T.toca(id); } })), q.nome),
      vest.length > 1 && botao('Vestir o conjunto', () => { const e = { ...J.s.equip }; for (const s of DO_CORPO) delete e[s]; for (const i of vest) e[i.slot] ??= i.id; j.fecha('mudo'); T.vesteTudo(e).then(ok => ok && T.pinta()); }, '.segundo.menor'), VENDA && q.pacote && !tem(q.id) && botao('Ver na loja', () => { j.fecha('mudo'); vai('loja', { pacote: q.id }); }, '.segundo.menor')));
  }
  j = dentro({ titulo: 'Coleções', corpo: cx, classe: 'eu-dentro' }); if (qual) cx.querySelector(`[data-colecao="${qual}"]`)?.scrollIntoView(); return j;
}
