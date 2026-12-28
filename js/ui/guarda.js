// O que sobrou da loja antiga: miniatura e caminho para um item. As telas são eu.js e loja.js.
import { J, R, vai, veste } from './app.js';
import { fotoItem } from './foto.js';
export { comoGanha } from './armario.js';
export const preco = i => i.via.tipo === 'loja' ? R.PRECO[i.rar] : 0;
export const miniItem = (i, esc = 2, lado = 44) => fotoItem(i.id, J.s.visual, { lado, esc });
export const vesteJa = id => veste(id).ok;
export const abreItem = id => vai('armario', { item: id });
