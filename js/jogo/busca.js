

import { BANCO } from './banco.js';

const lista = s => s.split(' '), liso = s => String(s ?? '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const VAZIAS = new Set(lista('a o e as os um uma uns umas de do da dos das d em no na nos nas num numa ao aos para pra pro pras pros por pelo pela com sem que ou se me eu voce ele ela eles elas meu minha meus minhas seu sua seus suas dele dela nosso nossa esse essa este esta isso aquele aquela aquilo la aqui ali ja so mais muito muita bem todo toda tudo hoje ontem agora depois antes ate noite manha tarde dia dias hora horas minuto minutos min litro litros copos vez vezes pouco pouquinho finalmente enfim algum alguma algo ne tipo ainda tambem ser foram era'));

const FORMAS = `fazer fiz faz fazendo faco fez fizemos feito|dar dei dou dando deu demos|ir fui vou indo fomos|ver vi vendo vejo assisti assistir assistindo|ler li lendo leio lido leitura|sair sai saindo saio saimos|por pus coloquei colocar botei botar colocando pondo|ter tive tenho tem|estar estou to tava estava tou|dizer disse digo dizendo|comer comi comendo como comemos|beber bebi bebendo|pedir pedi pedindo peco|ouvir ouvi ouvindo escutei escutar|subir subi subindo|passear passeio passeei passeando passeamos passeios|usar usei usando uso|pagar paguei pago pagando paga|jogar joguei jogando jogo jogos jogamos|dormir dormi dormindo durmo|varrer varri varrendo varrida|levar levei levando`;
const SINONIMOS = `cachorro dog dogs doguinho doguinha doguin cachorra cachorrinho cachorrinha cachorros catioro catiorinho cao caes cadela cadelinha auau vira-lata|gato gata gatinho gatinha gatos felino felina bichano bichana miau gatos|pet bicho bichinho bichos pets|avo vo vovo vozinha vozinho avos|mae mamae mainha mamis|pai papai painho|faculdade facul univ universidade|trabalho trampo servico job firma empresa|zap zapzap whats wpp whatsapp|dinheiro grana dindin dinheirinho din|veterinario vet veterinaria|bicicleta bike bici magrela|celular cel celu smartphone|computador pc notebook note compu|namorado namorada namo mozao crush noivo noiva|mercado supermercado mercadinho mercearia super|louca loca loucas|agua aguinha|aniversario niver|ioga yoga|terapia psicologo psicologa psi|filho filha filhos filhas filhinho filhinha filhao|crianca criancas criancada pequenos|lixo lixinho|alimentar alimentei alimentando|academia gym acad|ingles english|curriculo cv|apartamento ape apto|amigo amiga amigos amigas migo miga parca|violao viola`;
const DE = new Map([FORMAS, SINONIMOS].flatMap(t => t.split('|').flatMap(g => { const l = lista(g); return l.map(p => [p, l[0]]); })));

const LEVES = { fazer: .06, dar: .06, ir: .06, ter: .06, por: .06, levar: .1, ficar: .1, tomar: .15, passar: .15, tirar: .15, ver: .15, colocar: .06, estar: .8 };

const ONDE = new Set(lista('casa sala quart cozinh rua'));
const DIMINUTIVO_NAO = /^(cozinh|vizinh|caminh|galinh|farinh|sobrinh|carrinh|passarinh|parquinh|campainh|linh|mesadinh)/;

const NAO_E_ERRO = new Set(lista('planeta casaco cavalo carrasco plano pranto festal costa posto morta torta bolsa coroa salto malha palco'));
const NEGA = new Set(lista('nao nunca nem quase esqueci esquecer faltei deixei desisti'));

 
function radical(p) {
  p = DE.get(p) ?? p; if (p in LEVES || p.length < 4 || p === 'caos'  ) return p;
  p = p.replace(/oes$/, 'ao').replace(/([aeiu])ns$/, '$1m').replace(/([aeiou]|[rlz]e)s$/, '$1'); p = DE.get(p) ?? p;
  if (!DIMINUTIVO_NAO.test(p)) p = p.replace(/^(.{3,}?)z?inh[oa]$/, '$1a');
  const q = p.length < 5 ? p : p.replace(/^(.{3,}?)(ando|endo|indo|amos|emos|imos|aram|eram|iram|ei|ou|eu|iu|ar|er|ir|[aeio])$/, '$1');
  const r = q === p ? p : q.replace(/qu$/, 'c').replace(/gu$/, 'g'); return MESMO.get(r) ?? r;
}

const MESMO = new Map([['fic', 'ficar'], ['tom', 'tomar'], ['pass', 'passar'], ['tir', 'tirar'], ['organiz', 'arrum'], ['ajeit', 'arrum'], ['faxin', 'limp']]);
const palavras = t => liso(t).replace(/guarda.roupas?\b/g, 'armario').split(/[^a-z0-9]+/).filter(p => p && !VAZIAS.has(p) && !/^\d+$/.test(p));

 
function quase(a, b) {
  if (a === b) return true; const d = a.length - b.length; if (Math.abs(d) > 1 || a[0] !== b[0]) return false;
  let i = 0; while (i < a.length && a[i] === b[i]) i++;
  return d > 0 ? a.slice(i + 1) === b.slice(i) : d < 0 ? a.slice(i) === b.slice(i + 1) : a.slice(i + 1) === b.slice(i + 1) || (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2));
}

 
const som = p => p.replace(/ch|sh/g, 'x').replace(/s?c(?=[ei])|ss|z/g, 's').replace(/qu(?=[ei])|c|q/g, 'k').replace(/h/g, '').replace(/y/g, 'i').replace(/w/g, 'v').replace(/(.)\1/g, '$1');

const DE_ALGUEM = { pets: 'cachorro gato pet racao coleira petisco passaro peixe coelho hamster veterinario petshop areia tosa pelo focinho', familia: 'familia mae pai avo irmao irma tio tia primo prima sogro sogra parente', filhos: 'filho filha crianca bebe', amor: 'amor namorado namorada marido esposa mulher par casal encontro crush' };
const ficha = a => {
  const r = new Map(), brutas = new Map(), poe = (t, n) => { for (const p of palavras(t)) { const x = radical(p); if ((r.get(x) ?? 0) < n) r.set(x, n); brutas.set(p, x); } };
  poe(a.nome, 1); poe(a.feito, 1); poe(a.busca, .85); return { a, r, brutas, nome: [...new Set(palavras(a.nome).map(radical))] };
};
let indice = null;
function monta() {
  const fichas = BANCO.map(ficha), em = new Map(); for (const f of fichas) for (const x of f.r.keys()) em.set(x, (em.get(x) || 0) + 1);
  return { fichas, em, brutas: new Map(fichas.flatMap(f => [...f.brutas])) };
}
 
const peso = (x, em) => LEVES[x] ?? (em.has(x) ? (1 - .62 * Math.log(em.get(x)) / Math.log(60)) * (ONDE.has(x) ? .6 : 1) : 1);

 
export function procura(texto, { minhas = [], n = 8 } = {}) {
  const ps = palavras(texto); if (!ps.length) return []; indice ??= monta();
  const suas = minhas.map(ficha), em = suas.length ? new Map(indice.em) : indice.em, brutas = suas.length ? new Map(indice.brutas) : indice.brutas;
  for (const f of suas) { for (const x of f.r.keys()) if (!em.has(x)) em.set(x, 1); for (const [p, x] of f.brutas) brutas.set(p, x); }
  
  const qs = []; ps.forEach((p, i) => {
    const x = radical(p), alt = new Map(); if (em.has(x) || x in LEVES) alt.set(x, 1);
    if (!alt.size && p.length >= 4 && !NAO_E_ERRO.has(p)) { const o = som(p), c = radical(p.replace(/ss/g, 'c')); if (p.includes('ss') && em.has(c)) alt.set(c, .9);   for (const [b, y] of brutas) if (b.length >= 4 && som(b) === o) alt.set(y, .9); const d = [...DE].find(([b]) => b.length >= 4 && som(b) === o)?.[1]; if (d) alt.set(radical(d), .9); }
    if (!alt.size && p.length >= 5 && !NAO_E_ERRO.has(p)) for (const [b, y] of brutas) if (b.length >= 5 && !(y in LEVES) && quase(p, b)) alt.set(y, .8);
    if (i === ps.length - 1 && p.length >= 2 && (!alt.size || ps.length === 1)) for (const [b, y] of brutas) if (b.startsWith(p) && !alt.has(y)) alt.set(y, .6);
    if (!qs.some(q => q.x === x)) qs.push({ x, alt, w: alt.size && !alt.has(x) ? Math.max(...[...alt.keys()].map(y => peso(y, em))) : peso(x, em) });
  });
  const total = qs.reduce((s, q) => s + q.w, 0), nega = liso(texto).split(/[^a-z]+/).filter(p => NEGA.has(p));
  const l = [...indice.fichas, ...suas].map((f, i) => {
    let soma = 0, forte = 0; const achou = new Set();
    for (const q of qs) { let m = 0, qual; for (const [y, c] of q.alt) { const v = c * (f.r.get(y) ?? 0); if (v > m) { m = v; qual = y; } } if (!m) continue; soma += q.w * m; achou.add(qual); if (!(qual in LEVES) && m >= .65) forte = Math.max(forte, f.r.get(qual)); }
    const nome = f.nome.reduce((s, x) => s + peso(x, em), 0) || 1, cobre = soma / total, doNome = f.nome.reduce((s, x) => s + (achou.has(x) ? peso(x, em) : 0), 0) / nome;
    return { f, i, cobre, forte, doNome, nota: [...achou].some(x => !(x in LEVES)) || (qs.length === 1 && soma) ? Math.min(1, cobre * .8 + doNome * .2) : 0 };
  }).filter(r => r.nota > .2).sort((a, b) => b.nota - a.nota || a.i - b.i);
  const cita = new Set(qs.flatMap(q => [...q.alt.keys()])), sozinha = r => { const L = DE_ALGUEM[r.f.a.area]; return !L || r.doNome > .9 || palavras(L).some(p => cita.has(radical(p))); };
  if (l[0] && !sozinha(l[0])) { const i = l.findIndex(r => sozinha(r) && r.cobre >= l[0].cobre * .75 && r.nota >= l[0].nota * .6); if (i > 0) { const [r] = l.splice(i, 1); r.nota = Math.min(1, l[0].nota + .02); l.unshift(r); } }
  
  if (l[0] && qs.length > 1) { const com = r => { const L = DE_ALGUEM[r.f.a.area]; return L && palavras(L).some(p => { const x = radical(p); return cita.has(x) && r.f.r.has(x); }); }; if (!com(l[0])) { const i = l.findIndex(r => com(r) && r.cobre >= l[0].cobre && r.cobre > .5); if (i > 0) { const [r] = l.splice(i, 1); r.nota = Math.min(1, l[0].nota + .02); l.unshift(r); } } }
  const [p, s] = l, certo = !!p && p.forte > 0 && p.cobre >= .62 && (qs.length > 1 || p.forte === 1 || [...qs[0].alt].some(([y, c]) => c === 1 && em.get(y) === 1)) && p.nota - (s?.nota ?? 0) > .015 && nega.every(x => p.f.r.has(x));
  return l.slice(0, n).map((r, i) => ({ a: r.f.a, nota: r.nota, certo: certo && !i }));
}
 
export const reconhece = texto => { const [r] = procura(texto, { n: 1 }); return r?.certo ? r.a : null; };
