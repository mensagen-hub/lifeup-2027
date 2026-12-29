



import { juntar, fotografa, texto } from '../nuvem/juncao.js';

const MAX_ABAS = 8, MAX_LETRAS = 4e6;
export const marca = t => { let h = 5381; for (let i = 0; i < t.length; i++) h = (h * 33 ^ t.charCodeAt(i)) >>> 0; return t.length.toString(36) + '.' + h.toString(36); };
const cobre = (a, b) => Object.keys(b).every(k => (a[k] || 0) >= b[k]);
const une = (a, b) => { const r = { ...a }; for (const k in b) r[k] = Math.max(r[k] || 0, b[k]); return Object.fromEntries(Object.entries(r).slice(0, MAX_ABAS)); };
const leSelo = t => { try { const s = JSON.parse(t), v = {}; if (typeof s.m !== 'string' || !s.v || typeof s.v !== 'object') return null; for (const k of Object.keys(s.v).slice(0, MAX_ABAS)) if (/^\w{1,16}$/.test(k) && Number.isInteger(s.v[k]) && s.v[k] > 0) v[k] = s.v[k]; return { v, m: s.m }; } catch { return null; } };

 
export function junta(a, b, base = null) { if (JSON.stringify(a) > JSON.stringify(b)) [a, b] = [b, a]; return juntar(a, b, base && fotografa(base)); }

 
export function caderno(eu, abre) {
  let v = {}, n = 0, anda = [], selos = new Map(), meu = null, visto = null;   
  const lembra = t => { anda.push({ v, t }); let soma = 0; for (let i = anda.length; i--;) { soma += anda[i].t.length; if (i < anda.length - 2 && (soma > MAX_LETRAS || anda.length - i > 12)) { anda = anda.slice(i + 1); break; } } };
  const anota = t => { const s = leSelo(t); if (!s) return; selos.delete(s.m); selos.set(s.m, s.v); if (selos.size > 12) selos.delete(selos.keys().next().value); };
  return {
      anota,
    get meu() { return meu; }, get visto() { return visto; }, conhece: t => t === visto,
     
    leu(t, s, selo) { anota(selo); v = selos.get(marca(t)) || {}; visto = t; meu = s; anda = []; lembra(t); },
    esquece() { v = {}; anda = []; selos.clear(); meu = visto = null; },
     
    selo: t => JSON.stringify({ v: une({ [eu]: n + 1 }, v), m: marca(t) }),
     
    gravou(t, s, coube = true) { if (coube) visto = t; meu = s; n++; v = une({ [eu]: n }, v); lembra(t); },
     
    confere(t) { if (anda.some(x => x.t === t)) visto = t; },
     
    recebe(t, minha = meu, selo = null) {
      if (t === visto) return null; const fora = abre(t); if (!fora) return null; anota(selo); const dele = selos.get(marca(t)), antes = visto, nova = minha !== meu; visto = t;
      if (!minha || minha.id !== fora.id) { v = dele || {}; meu = fora; anda = []; lembra(t); return { save: fora, falta: false }; }   
      if (dele && cobre(v, dele)) return { save: minha, falta: texto(minha) !== texto(fora), igual: true };   
      if (dele && minha === meu && cobre(dele, v)) { v = une(dele, v); meu = fora; lembra(t); return { save: fora, falta: false }; }
      
      let base = null; if (dele) { for (let i = anda.length; i-- && !base;) if (cobre(dele, anda[i].v)) base = abre(anda[i].t); } else if (!selo && antes) base = abre(antes);
      const save = junta(minha, fora, base), tem = texto(save), falta = tem !== texto(fora), igual = tem === texto(minha);
      
      if (dele && !nova) v = une(dele, v); else v = une({ [eu]: ++n }, une(dele || {}, v)); meu = igual ? minha : falta ? save : fora; lembra(falta ? JSON.stringify(meu) : t); return { save: meu, falta, igual };
    },
  };
}
