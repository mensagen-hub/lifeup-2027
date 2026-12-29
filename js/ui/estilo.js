

const postos = new Map(), traz = nome => { let p = postos.get(nome); if (!p) postos.set(nome, p = new Promise(ok => { const pede = falta => { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = new URL(`../../estilos/${nome}.css`, import.meta.url).href; l.onload = () => ok(); l.onerror = () => { if (!falta) return ok(); l.remove(); setTimeout(pede, 800 + Math.random() * 1700, falta - 1); }; document.head.append(l); }; pede(2); })); return p; };
export const estilo = traz;

 
const SIMPLES = 'lifeup2027:simples'; let simples = false; try { simples = localStorage.getItem(SIMPLES) === '1'; } catch {}
const poeSimples = () => document.documentElement.classList.toggle('simples', simples); poeSimples();
export const fundoSimples = () => simples;
export function usaSimples(v) { simples = !!v; try { simples ? localStorage.setItem(SIMPLES, '1') : localStorage.removeItem(SIMPLES); } catch {} poeSimples(); dispatchEvent(new CustomEvent('simples')); }
