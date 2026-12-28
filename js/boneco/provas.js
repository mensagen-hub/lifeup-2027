// Itens antigos refeitos com os moldes novos. Mesmo id e mesmo lugar no corpo; servem de exemplo para os outros.
import * as m from './moldes.js';
const FLOR = ['.xx.xx.', 'xxxxxxx', '.xxxxx.', '..xxx..', '...x...'];
export const PROVAS = {
  bone90: { slot: 'cabeca', chapeu: 6, monta: m.bone({ cor: '#8054ff', frente: '#fff7e8', reta: 1, arte: FLOR, ca: '#ff627d' }) },
  corta90: { slot: 'torso', monta: m.blusa({ cor: '#49d9ff', meio: '#8054ff', meioY: 10, zip: '#fff7e8', gola: 'alta', golaAlta: 4, manga: 1, mangaCor: '#ff627d', barra: '#ff627d', punho: '#ff627d', folga: 2.4, caimento: .9, tipo: 'cetim' }) },
  tenis90: { slot: 'pes', monta: m.canoAlto({ cor: '#fff7e8', sola: '#fff3e2', detalhe: '#8054ff', bico: '#ff627d', cadarco: '#ff627d' }) },
  jaqcouro: { slot: 'torso', monta: m.jaquetaCouro({ cor: '#3a3348', aberta: '#efe6dc', botao: '#d8d4e8', arteCostas: 'chama', ca: '#ff8a3a', ca2: '#ffcf4a' }) },
  capastro: { slot: 'cabeca', touca: 4, monta: m.capacete({ vidro: 1, cor: '#f0ecf8', visor: '#49d9ff', antena: '#ff627d', led: '#ff627d' }) },
  katana: { slot: 'mao', pega: 1, anim: 'guarda', monta: m.katana({ cor: '#aeff58', tipo: 'neon' }) },
  manto: { slot: 'costas', monta: m.capa({ cor: '#8054ff', dentro: '#ff627d', barra: '#ffcf4a', tipoBarra: 'ouro', pelo: '#fff3e2' }) },
  jetpack: { slot: 'costas', vivo: 1, monta: [m.mochila({ cor: '#c9cde0', tipo: 'metal', bolso: 0, alca: '#6a7090', larg: 7, alto: 20 }), c => {
    const z = -c.em(12)[1] - 6; for (const s of [-1, 1]) { const b = { R: c.tronco.R, p: c.tronco.p }, x = s * 10; c.torno(b, [[-3, .1, .1], [-2.8, 5, 5], [0, 3.6, 3.6], [2, 5.4, 5.4], [18, 5.4, 5.4], [22, 3.4, 3.4], [23.4, .1, .1]], { mat: c.mat('#c9cde0', 'metal'), g: 'jato' + s, pos: [x, 0, z], pinta: (u, v) => v > .3 && v < .4 ? c.mat('#ff627d') : undefined });
      const f = 9 + Math.sin(c.t * 40 + s) * 3 + (c.quadro & 1) * 2; c.mecha(b, [[x, -3, z], [x, -3 - f * .5, z], [x + c.bal[0], -3 - f, z]], 4, 1, { mat: c.mat('#ff8a3a', 'energia'), g: 'fogo', vivo: 1 }); } }] },
};
