// Missões e falas chegam um instante depois da abertura, para o jogo abrir leve.
// Quem precisa espera carregaTextos(); quem importa conteudo.js já recebe tudo na hora.
const T = { missoes: [], falas: [] };
export const textos = T;
export const guarda = (qual, lista) => { T[qual] = lista; };
let p = null;
export const carregaTextos = () => p ??= Promise.all([import('./missoes.js'), import('./falas.js')]).catch(e => { p = null; throw e; });
export const temTextos = () => T.missoes.length > 0 && T.falas.length > 0;
