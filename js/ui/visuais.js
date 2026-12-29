
const v = (pele, rosto, olho, corOlho, sobr, boca, barba, cabelo, corCabelo, corpo, camiseta, calca, tenis, acess, expr) => ({ pele, rosto, olho, corOlho, sobr, boca, barba, cabelo, corCabelo, corpo, camiseta, calca, tenis, acess, expr });

export const VISUAIS = [
  { v: v(3, 0, 0, 1, 0, 0, 0, 4, 2, 1, 5, 0, 0, [], 1), pose: 'frente', olho: [.52, .451], nome: 'Topete, jaqueta de time e jeans largo' },
  { v: v(7, 1, 2, 0, 0, 1, 0, 12, 1, 2, 8, 3, 0, [2], 2), pose: 'feliz', olho: [.515, .451], nome: 'Cachos, blusa rosa curta e calça cargo' },
  { v: v(2, 7, 3, 4, 2, 6, 5, 0, 8, 5, 9, 1, 4, [], 1), pose: 'relaxa', olho: [.53, .469, .96], nome: 'Careca de barba grisalha, xadrez aberta e bota' },
  { v: v(1, 9, 4, 1, 3, 0, 0, 16, 0, 0, 10, 6, 4, [2], 0), pose: 'joia', olho: [.485, .462], nome: 'Coque preto, camiseta de coração, saia e bota' },
  { v: v(0, 3, 1, 3, 1, 6, 0, 8, 6, 4, 7, 2, 7, [0, 12], 1), pose: 'aceno', olho: [.485, .448], nome: 'Chanel ruivo, óculos, sardas e moletom lilás' },
  { v: v(9, 2, 7, 0, 5, 7, 0, 14, 0, 3, 4, 5, 2, [7], 3), pose: 'heroi', olho: [.47, .441], nome: 'Tranças, regata 27, calção e aparelho auditivo' },
];
 
const FOTOS = new URL('../../arte/prontos/', import.meta.url).href;
export const fotoPronta = (i, qual = 'fila') => `${FOTOS}${qual}-${i}.webp`, CAPA = FOTOS + 'capa.webp', CAPA_NOITE = FOTOS + 'capa-noite.webp', GESSO = FOTOS + 'gesso.webp';
 
export const fotoParecida = (v, qual = 'palco') => { const i = VISUAIS.findIndex(x => ['pele', 'cabelo', 'corCabelo'].every(k => +x.v[k] === +(v?.[k] ?? -1))); return i < 0 ? null : fotoPronta(i, qual); };
export const NOMES = ['Turbo Soneca', 'Foguete de Chinelo', 'Raio de Pantufa', 'Furacão Zen', 'Lenda do Quase', 'Ninja do Boleto', 'Café Supremo', 'Modo Avião', 'Sol das Seis', 'Fera de Pijama', 'Pastel de Vento', 'Capivara Zen', 'Chinelo Veloz', 'Alarme das Cinco', 'Foguete a Lenha', 'Trovão Manso', 'Preguiça Braba', 'Fênix de Moletom', 'Vento de Domingo', 'Força do Pão', 'Cometa Atrasado', 'Glória do Cochilo', 'Faísca Mansa', 'Estrela do Sofá', 'Lua de Mochila'];
export const nomeSolto = fora => { let n; do n = NOMES[Math.random() * NOMES.length | 0]; while (n === fora); return n; };
