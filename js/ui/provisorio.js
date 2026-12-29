
const raiz = new URL('../../arte/provisorio/', import.meta.url).href, de = p => `${raiz}${p}.webp`;
 
export const coisa = id => de('coisas/' + id);
 
export const GESTOS = {
  aceno: ['mexe', 900], festa: ['pula', 1300], danca: ['balanca', 1500], bocejo: ['derrete', 1600], cocegas: ['mexe', 900], afago: ['derrete', 900],
  agua: ['pula', 1300, 'agua'], comida: ['pula', 1300, 'comida'], mov: ['pula', 1300, 'mov', true], sono: ['derrete', 1600, 'sono', true], mente: ['flutua', 1500, 'mente', true], cuidado: ['balanca', 1500, 'cuidado', true],
};
 
export const LUGAR = { eu: [35.5, 19, 33.5, 60.5], pet: [23.5, 58, 15.5, 25] };

