// Junta dois saves sem perder nada. Tudo aqui é puro: recebe saves saneados e devolve um novo.
// Conclusão é única por dia:id, então a mesma missão marcada em dois aparelhos conta uma vez só.
import { saneia } from '../jogo/estado.js';
import { resumo, itemDe, precoDe, CHEFES_MES } from '../jogo/regras.js';

/* ---- Comparar conteúdo ---- */
const ordena = x => Array.isArray(x) ? x.map(ordena) : x && typeof x === 'object' ? Object.fromEntries(Object.keys(x).sort().filter(k => x[k] !== undefined).map(k => [k, ordena(x[k])])) : x;
export const texto = x => JSON.stringify(ordena(x));   // o banco devolve as chaves em outra ordem
const marca = x => { let h = 5381; const t = texto(x); for (let i = 0; i < t.length; i++) h = (h * 33 ^ t.charCodeAt(i)) >>> 0; return h.toString(36); };
const par = ([a, b], op) => a == null ? b : b == null ? a : op(a, b);
const maior = l => par(l, (a, b) => a > b ? a : b), menor = l => par(l, (a, b) => a < b ? a : b);
// Campos que o save ganhou depois. Quem não tem o campo não conhece o assunto: isso nunca quer dizer que a pessoa apagou.
const NOVOS = ['pets', 'favoritos', 'desejos'];
// Lê o que veio da conta deixando de fora o campo que não existia lá (o saneia preencheria com vazio)
export const lido = bruto => { const s = saneia(bruto); if (s) for (const k of NOVOS) if (!(k in bruto)) delete s[k]; return s; };

const ultimoToque = s => { let h = 0; for (const e of s.eventos) if (e.h > h) h = e.h; return h; };

// O que sobe para o servidor: posição vira quarteirão grande (uns 10 km), que é o que o clima precisa
export const paraNuvem = s => { const c = s.config, r = n => typeof n === 'number' ? Math.round(n * 10) / 10 : n; return { ...s, config: { ...c, lat: r(c.lat), lon: r(c.lon) } }; };
export const iguais = (a, b) => texto(paraNuvem(a)) === texto(paraNuvem(b));

/* ---- Fotografia da última versão combinada: diz quem mudou o quê desde então ---- */
const SOLTOS = ['nome', 'visual', 'equip', 'cenario', 'titulo', 'config'];
export function fotografa(save) {
  const s = paraNuvem(save), ids = l => l.map(x => x.id);
  return { eventos: ids(s.eventos), bonus: ids(s.bonus), inv: s.inv, amigos: ids(s.amigos), desafios: ids(s.desafios), conquistas: Object.keys(s.conquistas), favoritos: s.favoritos, desejos: s.desejos, pets: s.pets, chefes: Object.fromEntries(Object.entries(s.chefes).map(([k, x]) => [k, !!x.venceu])),
    metas: Object.fromEntries(s.metas.map(m => [m.id, marca(m)])), gasto: s.gasto, soltos: Object.fromEntries(SOLTOS.map(k => [k, marca(s[k])])), resto: marca([s.visto, s.ferias, s.amigos, s.desafios]) };
}
export const mudouDesde = (base, save) => !base || texto(base) !== texto(fotografa(save));

const APAGOU_DEMAIS = 5;   // desfazer some com uma ou duas missões; mais que isso é acidente, e acidente não apaga nada
const FORCA = { arquivada: 0, pausada: 1, ativa: 2, feita: 3 };

// a e b: saves. base: fotografa() da última versão que os dois viram (opcional).
// Com base, o que um lado desfez ou apagou de propósito continua desfeito; sem base, vale a união.
export function juntar(a, b, base = null) {
  const recente = ultimoToque(a) >= ultimoToque(b) ? a : b, outro = recente === a ? b : a;
  if (base) { const ea = new Set(a.eventos.map(e => e.id)), eb = new Set(b.eventos.map(e => e.id)); if (base.eventos.filter(i => !ea.has(i) || !eb.has(i)).length > APAGOU_DEMAIS) base = null; }
  const b_ = k => new Set(base?.[k] ?? []);
  // união por chave; quem estava na base e sumiu de um lado foi apagado lá
  const une = (la, lb, chave, antigos, escolhe) => {
    const ma = new Map(la.map(x => [chave(x), x])), mb = new Map(lb.map(x => [chave(x), x])), r = [];
    for (const k of new Set([...ma.keys(), ...mb.keys()])) { const x = ma.get(k), y = mb.get(k); if (x !== undefined && y !== undefined) r.push(escolhe(x, y, k)); else if (!antigos.has(k)) r.push(x ?? y); }
    return r;
  };
  const uneMapa = (ma, mb, antigos, escolhe) => Object.fromEntries(une(Object.entries(ma), Object.entries(mb), e => e[0], antigos, (x, y) => [x[0], escolhe(x[1], y[1], x[0])]));
  const id = x => x.id, solto = k => base && marca(paraNuvem(a)[k]) === base.soltos[k] ? b[k] : base && marca(paraNuvem(b)[k]) === base.soltos[k] ? a[k] : recente[k];

  const eventos = une(a.eventos, b.eventos, id, b_('eventos'), (x, y) => x.xp !== y.xp ? (x.xp > y.xp ? x : y) : x.h <= y.h ? x : y).sort((x, y) => x.h - y.h || (x.id < y.id ? -1 : 1));
  let bonus = une(a.bonus, b.bonus, id, b_('bonus'), (x, y) => ({ ...(x.xp >= y.xp ? x : y), xp: Math.max(x.xp, y.xp), mo: Math.max(x.mo, y.mo) }));
  const metas = une(a.metas, b.metas, id, new Set(Object.keys(base?.metas ?? {})), (x, y, k) => {
    const h = base?.metas?.[k]; if (h && marca(x) === h) return y; if (h && marca(y) === h) return x;
    if ((x.estado === 'feita') !== (y.estado === 'feita')) return x.estado === 'feita' ? x : y;
    const novo = recente === a ? x : y; return texto(x) === texto(y) || FORCA[novo.estado] ? novo : x;
  });
  const inv = une(a.inv, b.inv, x => x, b_('inv'), x => x), conquistas = uneMapa(a.conquistas, b.conquistas, b_('conquistas'), (x, y) => menor([x, y]));

  // Chefe: os golpes dos dois lados caem no mesmo chefe. Quem já venceu em um lado, venceu.
  const golpes = mes => { const dias = new Map(); for (const e of eventos) if (e.d.startsWith(mes)) { const d = dias.get(e.d) ?? dias.set(e.d, { m: 0, c: 0 }).get(e.d); if (e.t === 'ctx') { if (e.z !== 'limite') d.c = 1; } else if (!e.z) d.m++; } const comp = new Set(bonus.map(x => x.id)); let n = 0; for (const [d, x] of dias) n += Math.min(6, x.m) + x.c + comp.has('completo:' + d); return n; };
  const desfeito = m => base?.chefes?.[m] && (!a.chefes[m]?.venceu || !b.chefes[m]?.venceu);
  const chefes = uneMapa(a.chefes, b.chefes, new Set(), (x, y, mes) => {
    const v = desfeito(mes) ? null : menor([x.venceu, y.venceu]), vence = x.venceu ? x : y, vida = v ? vence.vida : Math.min(x.vida, y.vida);
    return { ...(v ? vence : x), vida, venceu: v, golpes: v ? vence.golpes : Math.min(vida, Math.max(golpes(mes), desfeito(mes) ? 0 : Math.max(x.golpes, y.golpes))) };
  });
  // Os dois lados juntos derrubaram o chefe que nenhum derrubou sozinho: o prêmio é o mesmo das regras
  for (const [mes, x] of Object.entries(chefes)) if (!x.venceu && x.golpes >= x.vida && !x.rev) {
    const ult = eventos.filter(e => e.d.startsWith(mes)).reduce((m, e) => e.d > m ? e.d : m, ''); if (!ult) continue;
    chefes[mes] = { ...x, venceu: ult }; if (!bonus.some(q => q.id === 'chefe:' + mes)) bonus = [...bonus, { id: 'chefe:' + mes, d: ult, mo: 80, xp: 100, motivo: `Venceu: ${CHEFES_MES[+mes.slice(5) - 1].nome}` }];
  }

  // Moedas: cada compra sai uma vez. Se as duas pontas gastaram o mesmo dinheiro em itens diferentes, a pessoa fica com os dois e saldo zero, nunca com dívida.
  const preco = i => { const x = itemDe(i); return !x ? null : x.via?.tipo === 'loja' ? precoDe(x) ?? 0 : 0; }, antes = b_('inv');
  const repetidos = a.inv.filter(i => b.inv.includes(i) && !antes.has(i)).map(preco), soma = repetidos.includes(null) ? null : repetidos.reduce((x, y) => x + y, 0);
  const ganhou = eventos.reduce((n, e) => n + e.mo, 0) + bonus.reduce((n, x) => n + x.mo, 0), maiorGasto = Math.max(a.gasto, b.gasto);
  const gasto = Math.min(soma === null ? maiorGasto : Math.max(maiorGasto, a.gasto + b.gasto - (base?.gasto ?? 0) - soma), Math.max(ganhou, maiorGasto));

  const amigos = une(a.amigos, b.amigos, id, b_('amigos'), (x, y) => x.nivel !== y.nivel ? (x.nivel > y.nivel ? x : y) : recente === a ? x : y);
  const desafios = une(a.desafios, b.desafios, id, b_('desafios'), (x, y) => ({ ...x, partes: uneMapa(x.partes, y.partes, new Set(), (p, q) => p.n >= q.n ? p : q) }));
  const visto = uneMapa(outro.visto, recente.visto, new Set(), (x, y) => Array.isArray(x) && Array.isArray(y) ? [...new Set([...x, ...y])] : x && y && typeof x === 'object' && typeof y === 'object' ? { ...x, ...y } : y);
  // Pet é para sempre: vale a adoção mais antiga e o nome do lado que mudou (ou do mais recente). Listas se unem, respeitando o que foi tirado de propósito.
  const juntos = { pets: uneMapa(recente.pets ?? {}, outro.pets ?? {}, new Set(), (x, y, k) => { const h = base?.pets?.[k]?.nome; return { nome: (h !== undefined && x.nome === h ? y.nome : x.nome) || y.nome || x.nome, desde: menor([x.desde, y.desde]) }; }) };
  for (const k of ['favoritos', 'desejos']) juntos[k] = a[k] && b[k] ? une(recente[k], outro[k], x => x, b_(k), x => x) : a[k] ?? b[k] ?? [];
  const cfg = solto('config'), outraCfg = cfg === a.config ? b.config : a.config;
  return saneia({
    ...recente, ...juntos, id: b.id, criado: menor([a.criado, b.criado]), nome: solto('nome') || outro.nome, visual: Object.keys(solto('visual')).length ? solto('visual') : outro.visual, equip: solto('equip'), cenario: solto('cenario') ?? outro.cenario, titulo: solto('titulo') ?? outro.titulo,
    config: { ...cfg, ...(cfg.lat == null && { cidade: outraCfg.cidade, lat: outraCfg.lat, lon: outraCfg.lon }), aniversario: cfg.aniversario ?? outraCfg.aniversario, pagamento: cfg.pagamento ?? outraCfg.pagamento },
    eventos, bonus: bonus.sort((x, y) => x.d < y.d ? -1 : x.d > y.d ? 1 : x.id < y.id ? -1 : 1), metas, inv, conquistas, chefes, gasto, amigos, desafios, visto, ferias: [...new Map([...a.ferias, ...b.ferias].map(f => [f.de + f.ate, f])).values()].sort((x, y) => x.de < y.de ? -1 : 1),
  });
}
// Um lado tem todo o progresso: as listas soltas do outro entram sem precisar perguntar
export function comListas(s, outro) { const r = { ...s }; for (const k of ['favoritos', 'desejos']) r[k] = [...new Set([...s[k] ?? [], ...outro[k] ?? []])]; return r; }

/* ---- Para a tela que pergunta ---- */
export const temProgressoDeVerdade = s => !!s && (s.eventos.length > 0 || s.metas.length > 0);
export const cartao = (s, quando, onde) => { const r = resumo(s); let ult = null; for (const e of s.eventos) if (!ult || e.d > ult) ult = e.d;
  return { nome: s.nome, visual: s.visual, equip: s.equip, nivel: r.nivel, titulo: r.titulo, xp: r.xp, moedas: r.moedas, missoes: r.missoes, diasAtivos: r.diasAtivos, metas: s.metas.length, itens: s.inv.filter(i => itemDe(i)?.via?.tipo !== 'inicial').length, conquistas: Object.keys(s.conquistas).length, chefes: r.chefes, ultimoDia: ult, atualizado: quando ?? null, aparelho: onde ?? null }; };
const contem = (a, b) => { const e = new Set(a.eventos.map(x => x.id)), m = new Set(a.metas.map(x => x.id)), i = new Set(a.inv); return b.eventos.every(x => e.has(x.id)) && b.metas.every(x => m.has(x.id)) && b.inv.every(x => i.has(x)) && a.gasto >= b.gasto && Object.keys(b.conquistas).every(q => a.conquistas[q]) && Object.keys(b.pets ?? {}).every(k => a.pets?.[k]); };

// situacao: 'igual' | 'so-aparelho' | 'so-conta' | 'aparelho-tem-tudo' | 'conta-tem-tudo' | 'perguntar'
// Só 'perguntar' pede tela. Nela: aparelho, conta e junto são cartões prontos; junto.save é o resultado de juntar.
export function comparar(aparelho, conta, { atualizado, deOnde } = {}) {
  const la = temProgressoDeVerdade(aparelho), lb = temProgressoDeVerdade(conta), r = situacao => ({ situacao, recomendado: 'juntar' });
  if (!la) return r(lb || conta ? 'so-conta' : 'so-aparelho'); if (!lb) return r('so-aparelho');
  if (iguais(aparelho, conta)) return r('igual'); if (contem(aparelho, conta)) return r('aparelho-tem-tudo'); if (contem(conta, aparelho)) return r('conta-tem-tudo');
  const save = juntar(aparelho, conta);
  return { ...r('perguntar'), aparelho: cartao(aparelho, null, null), conta: cartao(conta, atualizado, deOnde), junto: { ...cartao(save), save } };
}
