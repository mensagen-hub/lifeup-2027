


export const NIVEL_MAX = 30, POR_DIA = 5;
export const pontosDo = n => 3 * (n - 1) + (n - 1) ** 2;
export function nivelDoVinculo(v = 0) { let n = 1; while (n < NIVEL_MAX && v >= pontosDo(n + 1)) n++; return n; }
export const TITULOS = [[1, 'Companheiro'], [5, 'Amigão'], [10, 'Parceiro de aventuras'], [20, 'Melhor amigo'], [30, 'Inseparáveis']];
export const tituloDoVinculo = n => TITULOS.findLast(t => t[0] <= n)[1];

 
export const ACOES = [
  { id: 'comer', nome: 'Alimentar', ic: 'pote' }, { id: 'beber', nome: 'Dar água', ic: 'agua' }, { id: 'carinho', nome: 'Carinho', ic: 'coracao' }, { id: 'bolinha', nome: 'Bolinha', ic: 'bola' },
  { id: 'brincar', nome: 'Brincar', ic: 'corda' }, { id: 'truque', nome: 'Truques', ic: 'estrela' }, { id: 'escovar', nome: 'Escovar', ic: 'escova' }, { id: 'banho', nome: 'Banho', ic: 'banho' },
  { id: 'passear', nome: 'Passear', ic: 'pata' }, { id: 'dormir', nome: 'Dormir', ic: 'lua' }, { id: 'foto', nome: 'Foto', ic: 'camera' },
];
export const TRUQUES = [['sentar', 'Sentar', 1], ['pata', 'Dar a pata', 2], ['girar', 'Girar', 4], ['deitar', 'Deitar', 6], ['rolar', 'Rolar', 9], ['pular', 'Pular alto', 12], ['equilibrar', 'Equilibrar', 16], ['dancar', 'Dançar', 22]].map(([id, nome, nivel]) => ({ id, nome, nivel }));
export const PERTENCES = [
  ['pq-bola', 'brinquedo', 'Bolinha', 1], ['pp-ceramica', 'pote', 'Pote de barro', 1], ['pb-almofada', 'cama', 'Almofada', 1], ['pc-azul', 'coleira', 'Coleira azul', 2], ['pq-corda', 'brinquedo', 'Cordinha', 3], ['pp-listra', 'pote', 'Pote listrado', 4], ['pb-cesta', 'cama', 'Cestinha', 5],
  ['pc-bandana', 'coleira', 'Bandana', 6], ['pq-osso', 'brinquedo', 'Ossinho', 7], ['pc-sino', 'coleira', 'Coleira de sino', 8], ['pq-peixinho', 'brinquedo', 'Peixinho', 9], ['pb-nuvem', 'cama', 'Cama nuvem', 10], ['pc-gravatinha', 'coleira', 'Gravatinha', 11], ['pp-pata', 'pote', 'Pote de patinha', 13],
  ['pc-goiaba', 'coleira', 'Coleira goiaba', 14], ['pq-pelucia', 'brinquedo', 'Pelúcia', 15], ['pb-sofazinho', 'cama', 'Sofazinho', 18], ['pb-casinha', 'cama', 'Casinha', 20], ['pc-flor', 'coleira', 'Colar de flor', 24],
].map(([id, tipo, nome, nivel]) => ({ id, tipo, nome, nivel }));
 
export const FOTOS = [['oi', 'Primeira foto', 1], ['lingua', 'De língua para fora', 3], ['lado', 'O melhor lado', 5], ['banho', 'Pós-banho', 8], ['soneca', 'Flagra na soneca', 10], ['heroi', 'Pose de herói', 14], ['dupla', 'Nós dois', 20], ['album', 'Capa do álbum', 30]].map(([id, nome, nivel]) => ({ id, nome, nivel }));

 
const ESPECIE = { caramelo: 'cao', 'br-upa': 'cao', 'cl-upa': 'cao', 'pet-upa100': 'cao', gatinho: 'gato', 'nt-fita': 'gato' };
export const especie = id => ESPECIE[id] ?? 'bicho';

export function vinculo(save, id) {
  const p = save.pets?.[id], v = p?.v ?? 0, nivel = nivelDoVinculo(v), de = pontosDo(nivel), ate = nivel < NIVEL_MAX ? pontosDo(nivel + 1) : null;
  return { v, nivel, titulo: tituloDoVinculo(nivel), falta: ate ? ate - v : 0, pct: ate ? (v - de) / (ate - de) : 1, usa: p?.usa ?? {}, fotos: p?.fotos ?? [], truques: p?.t ?? [], prox: proximoPresente(nivel) };
}
const TUDO = [...PERTENCES.map(x => ({ ...x, que: 'pertence' })), ...TRUQUES.map(x => ({ ...x, que: 'truque' })), ...FOTOS.map(x => ({ ...x, que: 'foto' }))].sort((a, b) => a.nivel - b.nivel);
 
export const proximoPresente = nivel => TUDO.find(x => x.nivel > nivel) ?? null;
export const abertos = (nivel, tipo) => PERTENCES.filter(x => x.nivel <= nivel && (!tipo || x.tipo === tipo));

 
export function brinca(save, id, acao, dia) {
  const p = save.pets?.[id], nada = { save, ganhou: 0, subiu: 0, novos: [], ja: false }; if (!p) return nada; const [a, qual] = acao.split(':'), antes = nivelDoVinculo(p.v);
  if (a === 'truque' ? !TRUQUES.some(t => t.id === qual && t.nivel <= antes) : !ACOES.some(x => x.id === a)) return nada;
  const h = p.d === dia ? p.h ?? [] : [], ja = h.includes(a), rende = !ja && h.length < POR_DIA, ganhou = rende ? h.length ? 2 : 3 : 0, v = (p.v ?? 0) + ganhou, nivel = nivelDoVinculo(v);
  const t = a === 'truque' && !p.t?.includes(qual) ? [...(p.t ?? []), qual] : p.t, foto = a === 'foto' && FOTOS.find(f => f.nivel <= nivel && !p.fotos?.includes(f.id)); if (!rende && !foto && t === p.t) return { ...nada, ja: true };
  const novo = { ...p, ...(v && { v }), d: dia, h: rende ? [...h, a] : h, ...(t && { t }), ...(foto && { fotos: [...(p.fotos ?? []), foto.id] }) };
  return { save: { ...save, pets: { ...save.pets, [id]: novo } }, ganhou, subiu: nivel > antes ? nivel : 0, novos: nivel > antes ? TUDO.filter(x => x.nivel > antes && x.nivel <= nivel && x.que !== 'foto') : [], ja, foto: foto || null, estreia: t !== p.t };
}
 
export function poePertence(save, id, tipo, peca) {
  const p = save.pets?.[id]; if (!p || peca && !PERTENCES.some(x => x.id === peca && x.tipo === tipo && x.nivel <= nivelDoVinculo(p.v))) return save; const usa = { ...p.usa }; if (peca) usa[tipo] = peca; else delete usa[tipo];
  const { usa: _, ...r } = p; return { ...save, pets: { ...save.pets, [id]: Object.keys(usa).length ? { ...r, usa } : r } };
}
