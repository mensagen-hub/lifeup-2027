// Traz o estilo de uma tela junto com ela: await estilo('comecar') espera site/estilos/comecar.css
const postos = new Map();
export const estilo = nome => { let p = postos.get(nome); if (!p) postos.set(nome, p = new Promise(ok => { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = new URL(`../../estilos/${nome}.css`, import.meta.url).href; l.onload = l.onerror = () => ok(); document.head.append(l); })); return p; };

/* Fundo simplificado: preferência deste aparelho, como o tema. Põe .simples na raiz; quem desenha cena pergunta fundoSimples() */
const SIMPLES = 'lifeup2027:simples'; let simples = false; try { simples = localStorage.getItem(SIMPLES) === '1'; } catch {}
const poeSimples = () => document.documentElement.classList.toggle('simples', simples); poeSimples();
export const fundoSimples = () => simples;
export function usaSimples(v) { simples = !!v; try { simples ? localStorage.setItem(SIMPLES, '1') : localStorage.removeItem(SIMPLES); } catch {} poeSimples(); dispatchEvent(new CustomEvent('simples')); }
