

const TEMA = 'lifeup2027:tema', ULTIMA = 'lifeup2027:hora', MOLHADO = new Set(['chuva', 'tempestade', 'neve']), raiz = document.documentElement, ouvem = new Set();
export const HORAS = ['amanhecer', 'manha', 'tarde', 'porsol', 'noite', 'madrugada', 'chuva', 'nublado'];
export const escura = nome => nome === 'noite' || nome === 'madrugada';
 
export function horaDe({ hora = 12, clima: c = {} } = {}) {
  if (hora < 5) return 'madrugada'; if (hora >= 18) return 'noite'; if (c.fonte && c.fonte !== 'estimado' || !c.fonte && c.tipo) { if (MOLHADO.has(c.tipo)) return 'chuva'; if (['nuvens', 'neblina'].includes(c.tipo)) return 'nublado'; }
  return hora < 7 ? 'amanhecer' : hora < 12 ? 'manha' : hora < 17 ? 'tarde' : 'porsol';
}
 
export let tema = (() => { try { const t = localStorage.getItem(TEMA); return t === 'claro' || t === 'escuro' ? t : 'auto'; } catch { return 'auto'; } })();
let agora = HORAS.includes(raiz.dataset.hora) ? raiz.dataset.hora : 'manha', doDia = agora, rel;
 
export const horaAgora = () => agora;
 
export function poeHora(nome = doDia, devagar) {
  doDia = nome; const n = tema === 'claro' ? 'manha' : tema === 'escuro' ? 'noite' : nome, mudou = n !== agora, virou = escura(n) !== escura(agora) || !raiz.dataset.tema; agora = n;
  if (mudou && devagar && !virou) { raiz.classList.add('virando'); clearTimeout(rel); rel = setTimeout(() => raiz.classList.remove('virando'), 2100); }
  raiz.dataset.hora = n; raiz.dataset.tema = escura(n) ? 'escuro' : 'claro'; try { localStorage.setItem(ULTIMA, doDia + '|' + Date.now()); } catch {}
  if (mudou || virou) for (const f of ouvem) f(raiz.dataset.tema, n); return n;
}
export function escolheTema(t = 'auto') { tema = t; try { t === 'auto' ? localStorage.removeItem(TEMA) : localStorage.setItem(TEMA, t); } catch {} poeHora(); }
 
export const aoMudarHora = f => { ouvem.add(f); return () => ouvem.delete(f); };
