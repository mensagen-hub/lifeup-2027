// Os seis visuais prontos e os nomes de brincadeira. v segue os índices do boneco.
const v = (pele, rosto, olho, corOlho, sobr, boca, barba, cabelo, corCabelo, corpo, camiseta, calca, tenis, acess, expr) => ({ pele, rosto, olho, corOlho, sobr, boca, barba, cabelo, corCabelo, corpo, camiseta, calca, tenis, acess, expr });
export const VISUAIS = [
  { v: v(7, 1, 2, 0, 0, 1, 0, 13, 0, 2, 11, 0, 3, [2], 1), pose: 'aceno', nome: 'Black power e camiseta de pôr do sol' },
  { v: v(5, 5, 8, 1, 4, 0, 3, 17, 9, 3, 4, 3, 7, [11], 0), pose: 'rock', nome: 'Moicano azul e regata' },
  { v: v(1, 0, 4, 6, 3, 0, 0, 8, 10, 0, 3, 6, 4, [8], 3), pose: 'paz', nome: 'Chanel rosa, saia e bota' },
  { v: v(2, 6, 3, 4, 0, 2, 6, 2, 8, 5, 2, 4, 5, [1], 1), pose: 'relaxa', nome: 'Grisalho de óculos, bermuda e chinelo' },
  { v: v(3, 3, 5, 3, 1, 6, 0, 11, 6, 5, 8, 3, 0, [12], 2), pose: 'joia', nome: 'Cachos ruivos, sardas e cropped' },
  { v: v(9, 8, 7, 0, 5, 3, 0, 14, 0, 3, 5, 7, 2, [4], 3), pose: 'heroi', nome: 'Tranças, corrente e raglan' },
];
export const NOMES = ['Turbo Soneca', 'Raio de Pantufa', 'Furacão Zen', 'Lenda do Quase', 'Ninja do Boleto', 'Café Supremo', 'Modo Avião', 'Sol das Seis', 'Fera de Pijama', 'Pastel de Vento', 'Capivara Zen', 'Chinelo Veloz', 'Alarme das Cinco', 'Foguete a Lenha', 'Trovão Manso', 'Preguiça Braba', 'Fênix de Moletom', 'Vento de Domingo', 'Força do Pão', 'Cometa Atrasado', 'Glória do Cochilo', 'Faísca Mansa', 'Estrela do Sofá', 'Lua de Mochila'];
export const nomeSolto = fora => { let n; do n = NOMES[Math.random() * NOMES.length | 0]; while (n === fora); return n; };
