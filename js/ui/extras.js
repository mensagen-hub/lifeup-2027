// Pontes. As telas moram em medalhas.js, chefe.js, retro.js e ajustes.js; este arquivo só guarda os nomes que outras telas chamam.
export const abreChefe = (...a) => import('./chefe.js').then(m => m.abreChefe(...a));
export const conquistas = (...a) => import('./medalhas.js').then(m => m.conquistas(...a));
export const abreConquista = (...a) => import('./medalhas.js').then(m => m.abreConquista(...a));
export const resumos = (...a) => import('./retro.js').then(m => m.resumos(...a));
export const ajustes = (...a) => import('./ajustes.js').then(m => m.ajustes(...a));
export const cidade = (...a) => import('./ajustes.js').then(m => m.cidade(...a));
export const ferias = (...a) => import('./ajustes.js').then(m => m.ferias(...a));
