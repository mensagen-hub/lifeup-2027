// Formato do visual guardado no save: que campos existem e até onde vai cada um. Sem desenho, para abrir leve.
// Os números acompanham boneco/index.js; tests/visual.test.mjs avisa se um lado mudar sozinho.
export const PADRAO = { pele: 3, rosto: 0, olho: 0, corOlho: 0, sobr: 0, boca: 0, barba: 0, cabelo: 2, corCabelo: 2, corpo: 1, camiseta: 3, calca: 0, tenis: 0, acess: [], expr: 0 };
export const LIMITES = { pele: 10, rosto: 10, olho: 10, corOlho: 8, sobr: 8, boca: 8, barba: 10, cabelo: 18, corCabelo: 12, corpo: 6, camiseta: 12, calca: 8, tenis: 8, expr: 6 };
export const ACESSORIOS = 14;
/** Qualquer visual vindo de fora vira um que existe */
export function visualSeguro(v) {
  const r = { ...PADRAO, ...v }; for (const [k, n] of Object.entries(LIMITES)) if (!Number.isInteger(r[k]) || r[k] < 0 || r[k] >= n) r[k] = PADRAO[k] ?? 0;
  r.acess = Array.isArray(r.acess) ? [...new Set(r.acess)].filter(i => Number.isInteger(i) && i >= 0 && i < ACESSORIOS) : []; return r;
}
