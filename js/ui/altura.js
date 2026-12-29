
import * as R from '../jogo/regras.js';

 
export function diasDosNiveis(save) {
  const dias = new Map([[1, save.eventos.reduce((a, e) => e.d < a ? e.d : a, save.criado)]]), nivel = R.resumo(save).nivel, falta = [];
  for (const b of save.bonus) { const m = /^nivel:(\d+)$/.exec(b.id); if (m && +m[1] <= nivel) dias.set(+m[1], b.d); }
  for (let n = 2; n <= nivel; n++) if (!dias.has(n)) falta.push(n);
  if (falta.length) { const l = [...save.eventos, ...save.bonus].map(e => [e.d, e.xp || 0]).sort((a, b) => a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0); let xp = 0, i = 0; for (const [d, x] of l) { xp += x; while (i < falta.length && xp >= R.xpNivel(falta[i])) dias.set(falta[i++], d); } }
  return dias;
}


export function riscos(save, quantos = 4) {
  const n = R.resumo(save).nivel, dias = diasDosNiveis(save), alto = Math.max(n, 3), l = [], ja = new Set();
  for (let k = alto; k > Math.max(0, alto - Math.max(3, Math.min(quantos, alto))); k--) {
    if (k > n) { l.push({ nivel: k, vem: true, dia: null, medalha: null }); continue; } const de = dias.get(k) ?? save.criado, ate = dias.get(k + 1);
    const q = k < n ? R.CONQUISTAS.filter(q => { const d = save.conquistas[q.id]; return d && !ja.has(q.id) && d >= de && (k === 1 && d <= ate || d < ate || d === ate && d === de); }).sort((a, b) => (b.id === 'nivel' + k) - (a.id === 'nivel' + k) || b.xp - a.xp)[0] : null; if (q) ja.add(q.id); l.push({ nivel: k, dia: de, medalha: q?.id ?? null, hoje: k === n });
  }
  return l;
}
 
export function lugares(l, baixa) { const vem = l.findIndex(r => r.hoje), [topo, passo] = [[baixa ? 11 : 9, l.length > 3 ? 23 : 27], [9, 20], baixa ? [7, 15] : [8, 15]][vem]; return l.map((_, i) => topo + i * passo); }
 
export function diaDoFim(save, m) { const ev = save.eventos.filter(e => e.m === m.id).sort((a, b) => a.d < b.d ? -1 : a.d > b.d ? 1 : 0); if (m.freq.tipo === 'unica') return ev.at(-1)?.d ?? null; let q = 0; if (m.total) for (const e of ev) if ((q += e.q ?? 1) >= m.total) return e.d; return null; }
