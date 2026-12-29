

export const PELES = ['#fbdcc6', '#f6caa6', '#ecb88e', '#dda274', '#cb8c5e', '#b5764a', '#a0603e', '#8a5138', '#704030', '#59332a'];
export const CORES_CABELO = [['Preto', '#231f21'], ['Castanho-escuro', '#54332a'], ['Castanho', '#7d4b30'], ['Castanho-claro', '#a87142'], ['Loiro', '#e6b352'], ['Platinado', '#efe3c4'], ['Ruivo', '#c9552b'], ['Acaju', '#8c2f38'], ['Grisalho', '#c3c5d2'], ['Azul', '#3f7be0'], ['Rosa', '#f06aa8'], ['Verde', '#3fae78']];
export const CORES_OLHO = [['Castanho', '#7a4426'], ['Preto', '#33263a'], ['Mel', '#c17f2a'], ['Verde', '#3f9a5a'], ['Azul', '#3a86d8'], ['Cinza', '#7f8fa6'], ['Violeta', '#8054ff'], ['Âmbar', '#e0a020']];
const L = t => t.split(', ');
export const NOMES = {
  rosto: L('Oval, Redondo, Quadrado, Coração, Alongado, Diamante, Marcado, Cheio, Fino, Suave'), olho: L('Amendoado, Redondo, Grande, Sereno, Puxado, Caído, Monólido, Marcante, Delicado, Pequeno'),
  sobr: L('Natural, Fina, Grossa, Reta, Arqueada, Intensa, Falhada, Curta'), boca: L('Leve sorriso, Sorriso aberto, Serena, De lado, Cheia, Fechada, Contente, Dentinhos'),
  barba: L('Sem barba, Por fazer, Bigode, Cavanhaque, Curta, Cheia, Longa, Bigodão, Âncora, Costeletas'), expr: L('Tranquilo, Sorriso, Radiante, Confiante, Surpreso, Piscadinha'),
  cabelo: L('Careca, Raspado, Curtinho, Social, Topete, Espetado, Crespo na régua, Franja, Chanel, Longo liso, Longo ondulado, Cachos, Cachos longos, Black power, Tranças, Rabo de cavalo, Coque, Moicano'), corpo: L('Esguio, Médio, Atlético, Forte, Curvilíneo, Robusto'),
  camiseta: L('Grafite, Branca, Listrada, Raio, Regata, Jaqueta de time, Polo, Moletom canguru, Cropped, Xadrez, Coração, Pôr do sol'), calca: L('Jeans, Jeans preto, Moletom, Cargo, Bermuda, Short, Saia, Jogger'), tenis: L('Branco, Preto, Corrida, Cano alto, Bota, Chinelo, Slip-on, Skate'),
  acess: L('Óculos redondos, Óculos quadrados, Argolas, Piercing, Corrente, Relógio, Pulseiras, Aparelho auditivo, Faixa na testa, Bolsa transversal, Prótese na perna, Tatuagem, Sardas, Vitiligo'),
};
 
export const FAZ_PARTE = [7, 10, 13, 12], DETALHES = [0, 1, 2, 4, 5, 6, 8, 9, 3, 11];

 
const LISO = { rosto: 0, olho: 0, sobr: 0, boca: 0, barba: 0, cabelo: 0, corpo: 1, camiseta: 1, calca: 5, tenis: 0, expr: 0, acess: [] };
const de = (v, ...campos) => ({ ...LISO, ...Object.fromEntries(['pele', 'corOlho', 'corCabelo', ...campos].map(c => [c, v[c]])) }), cara = (v, n) => ({ v: { ...v, acess: v.acess.filter(i => i > 1 && i !== 8), ...n }, corte: 'busto', r: [1.26, .12, .015] });   

const formato = (v, i) => ({ v: { ...LISO, pele: v.pele, corCabelo: v.corCabelo, corOlho: v.corOlho, olho: v.olho, sobr: v.sobr, boca: v.boca, cabelo: 1, rosto: i }, corte: 'rosto', r: [1.12, .087, .045] });
const SOZINHA = { 2: { corte: 'rosto', r: [2.3, .55, .30] }, 3: { corte: 'rosto', r: [3.4, .40, .34] }, 8: { corte: 'rosto', r: [1.12, .02, 0] }, 10: { corte: 'corpo', r: [2.3, .26, .87] }, 11: { corte: 'corpo', r: [2.6, .5, .64], camiseta: 4 }, 12: { corte: 'rosto', r: [1.75, .24, .25] }, 13: { corte: 'rosto', r: [1.2, .06, .1] } };
const detalhe = (v, i) => { const s = SOZINHA[i]; return s ? { v: { ...de(v, 'rosto', 'olho', 'sobr', 'boca'), ...([2, 8].includes(i) && { cabelo: Math.min(v.cabelo, 3) }), ...(s.camiseta && { camiseta: s.camiseta }), acess: [i] }, corte: s.corte, r: s.r } : { peca: `c:acess:${i}` }; };
export const PARTES = {
  pele: { nome: 'Pele', grupos: [{ jeito: 'cor', campo: 'pele', titulo: 'Tom de pele', em: 5, cores: PELES.map((c, i) => ['Tom de pele ' + (i + 1), c]), calada: true }, { jeito: 'opcao', campo: 'rosto', titulo: 'Formato', em: 4, alto: .84, nua: true, foto: formato }] },
  olhos: { nome: 'Olhos', grupos: [{ jeito: 'iris', campo: 'corOlho', titulo: 'Cor', cores: CORES_OLHO }, { jeito: 'traco', campo: 'olho', titulo: 'Formato', em: 3, nua: true, foto: (v, i) => ({ v: { ...de(v, 'sobr'), olho: i }, corte: 'rosto', r: [2.2, .30, .32] }) }] },
  sobr: { nome: 'Sobrancelha', grupos: [{ jeito: 'traco', campo: 'sobr', titulo: 'Desenho', em: 3, nua: true, foto: (v, i) => ({ v: { ...de(v, 'olho'), sobr: i }, corte: 'rosto', r: [2.2, .30, .26] }) }] },
  boca: { nome: 'Boca', grupos: [{ jeito: 'traco', campo: 'boca', titulo: 'Desenho', em: 3, nua: true, foto: (v, i) => ({ v: { ...de(v), boca: i }, corte: 'rosto', r: [3.4, .38, .45] }) }] },
  barba: { nome: 'Barba', grupos: [{ jeito: 'opcao', quadrado: true, campo: 'barba', titulo: 'Desenho', em: 4, nua: true, foto: (v, i) => ({ v: { ...de(v, 'olho', 'sobr', 'boca'), barba: i }, corte: 'rosto', r: [1.12, .087, .1] }) }] },
  expr: { nome: 'Expressão', grupos: [{ jeito: 'opcao', campo: 'expr', titulo: 'Jeito de sempre', em: 3, foto: (v, i) => cara(v, { expr: i }) }] },
  cabelo: { nome: 'Cabelo', grupos: [{ jeito: 'cor', campo: 'corCabelo', titulo: 'Cor', cores: CORES_CABELO }, { jeito: 'opcao', campo: 'cabelo', titulo: 'Corte', em: 3, foto: (v, i) => ({ ...cara(v, { cabelo: i, camiseta: 1 }), corte: 'cabeca', r: undefined }) }] },
  corpo: { nome: 'Corpo', grupos: [{ jeito: 'fileira', campo: 'corpo', titulo: 'Tipo de corpo', nua: true, foto: (v, i) => ({ v: { ...de(v), corpo: i, camiseta: 4 }, corte: 'corpo', r: [1.55, .19, .425] }) }, { jeito: 'soma', quais: FAZ_PARTE, titulo: 'Também faz parte de mim', em: 4, foto: detalhe }] },
  camiseta: { nome: 'Em cima', grupos: [{ jeito: 'opcao', campo: 'camiseta', titulo: 'Em cima', em: 3, foto: (v, i) => ({ peca: `c:camiseta:${i}` }) }] },
  calca: { nome: 'Embaixo', grupos: [{ jeito: 'opcao', campo: 'calca', titulo: 'Embaixo', em: 3, foto: (v, i) => ({ peca: `c:calca:${i}` }) }] },
  tenis: { nome: 'Calçado', grupos: [{ jeito: 'opcao', campo: 'tenis', titulo: 'Calçado', em: 3, foto: (v, i) => ({ peca: `c:tenis:${i}` }) }] },
  acess: { nome: 'Detalhes', grupos: [{ jeito: 'soma', quais: DETALHES, titulo: 'Detalhes', nota: 'pode usar mais de um', em: 3, foto: detalhe }] },
};

 
export const ordem = g => g.quais || NOMES[g.campo].map((_, i) => i), nomeDaFileira = g => 'fileira-' + (g.campo || (g.quais === FAZ_PARTE ? 'parte' : 'acess')), fileira = g => new URL(`../../arte/prontos/${nomeDaFileira(g)}.webp`, import.meta.url).href;
 
export const COMBINA = [['Domingo', { camiseta: 2, calca: 4, tenis: 5 }], ['Rolê', { camiseta: 5, calca: 0, tenis: 1 }], ['Treino', { camiseta: 4, calca: 5, tenis: 2, acess: [8] }], ['Show', { camiseta: 10, calca: 1, tenis: 7, acess: [4] }], ['Trabalho', { camiseta: 6, calca: 1, tenis: 1, acess: [5] }], ['Preguiça', { camiseta: 7, calca: 2, tenis: 6 }], ['Verão', { camiseta: 8, calca: 6, tenis: 0, acess: [2] }], ['Trilha', { camiseta: 9, calca: 3, tenis: 4, acess: [9] }], ['Fim de tarde', { camiseta: 11, calca: 4, tenis: 0, acess: [6] }]];
const TROCA = [2, 4, 5, 6, 8, 9];
export const veste = (v, c) => ({ ...v, camiseta: c.camiseta, calca: c.calca, tenis: c.tenis, acess: [...v.acess.filter(i => !TROCA.includes(i)), ...(c.acess || [])] });

 
export function sorteia(r = Math.random) {
  const n = k => Math.floor(r() * k), um = l => l[n(l.length)], pele = n(10), natural = pele > 6 ? [0, 0, 0, 1, 1, 2] : pele > 3 ? [0, 0, 1, 1, 2, 3, 8] : [0, 1, 2, 2, 3, 4, 5, 6, 7, 8], v = { pele, rosto: n(10), olho: n(10), corOlho: r() < .8 ? um(pele > 6 ? [0, 0, 1, 2] : [0, 0, 1, 2, 3, 4, 5]) : n(8), sobr: n(8), boca: um([0, 0, 1, 2, 3, 6, 6, 7]), barba: r() < .3 ? 1 + n(9) : 0, cabelo: n(18), corCabelo: r() < .82 ? um(natural) : um([9, 10, 11, 7]), corpo: n(6), camiseta: 0, calca: 0, tenis: 0, acess: [], expr: um([0, 1, 1, 2, 3]) };
  if (r() < .3) v.acess.push(n(2)); if (pele < 4 && r() < .2) v.acess.push(12); return r() < .75 ? veste(v, um(COMBINA)[1]) : { ...v, camiseta: n(12), calca: n(8), tenis: n(8) };
}
