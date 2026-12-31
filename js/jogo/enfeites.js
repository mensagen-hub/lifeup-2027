
 
export const ENFEITES = [
  { id: 'livros', nome: 'Livros', tags: ['livro', 'leitura', 'estudo'], de: [1, 12, 45, 130], como: 'Cresce com leitura e estudo' }, { id: 'plantas', nome: 'Plantas', tags: ['planta', 'natureza'], de: [1, 8, 28, 80], como: 'Cresce quando você cuida das plantas' },
  { id: 'cofrinho', nome: 'Cofrinho', tags: ['grana', 'boleto'], de: [1, 8, 24, 60], como: 'Enche quando você cuida do dinheiro' }, { id: 'lembrancas', nome: 'Lembranças', tags: ['lugar'], de: [1, 4, 12, 30], como: 'Chegam com passeios e viagens' },
  { id: 'trofeus', nome: 'Troféus', tags: ['treino'], de: [3, 25, 80, 180], como: 'Aparecem quando você se mexe' }, { id: 'hobby', nome: 'Hobby', tags: ['hobby'], de: [1, 10, 35, 100], como: 'Cresce com o que você faz por gosto' },
  { id: 'mural', nome: 'Mural', tags: ['familia', 'filhos', 'par', 'social', 'amizade'], de: [1, 10, 35, 100], como: 'Guarda momentos com gente querida' }, { id: 'pet', nome: 'Cantinho do pet', tags: ['pet'], de: [1, 15, 60, 160], como: 'Cresce quando você cuida de um bicho de verdade' },
];
export const NO_MAXIMO = 4;
 
export function acervo(save) {
  const n = {}, ult = {}; for (const e of save.eventos) if (e.tag && !e.z) { n[e.tag] = (n[e.tag] || 0) + 1; if (!(ult[e.tag] > e.d)) ult[e.tag] = e.d; } const fora = save.enfeites?.fora ?? [];
  return ENFEITES.map(x => { const q = x.tags.reduce((s, t) => s + (n[t] || 0), 0), est = x.de.filter(k => q >= k).length; return { ...x, n: q, est, falta: est < 4 ? x.de[est] - q : 0, ult: x.tags.reduce((a, t) => ult[t] > a ? ult[t] : a, ''), fora: fora.includes(x.id) }; });
}
 
export const enfeitesDe = save => acervo(save).filter(x => x.est && !x.fora).sort((a, b) => b.est - a.est || ENFEITES.findIndex(e => e.id === a.id) - ENFEITES.findIndex(e => e.id === b.id)).slice(0, NO_MAXIMO).map(({ id, est }) => ({ id, est }));
export const escondeEnfeite = (save, id) => { const f = save.enfeites?.fora ?? []; return { ...save, enfeites: { fora: f.includes(id) ? f.filter(x => x !== id) : [...f, id] } }; };
 
export const cresceu = (antes, agora) => { const a = acervo(antes); return acervo(agora).filter((x, i) => x.est > a[i].est).map(({ id, est, nome }) => ({ id, est, nome })); };
