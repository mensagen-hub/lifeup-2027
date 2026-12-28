// Conversa com o servidor: um fetch com prazo, erro que a tela entende e armazenamento que não quebra em modo anônimo.
import { NUVEM, ligada } from './config.js';

// tipo: desligada | sem-internet | sessao | limite | recusado | servidor
export class ErroNuvem extends Error { constructor(tipo, motivo = '', status = 0) { super(`${tipo}${motivo ? ': ' + motivo : ''}`); Object.assign(this, { tipo, motivo, status }); } }

const memoria = new Map(), loja = () => { try { return globalThis.localStorage ?? null; } catch { return null; } };
export const guarda = {
  le(k) { if (memoria.has(k)) return memoria.get(k); try { return JSON.parse(loja()?.getItem(k) ?? 'null'); } catch { return null; } },
  poe(k, v) { try { const g = loja(); if (!g) throw 0; g.setItem(k, JSON.stringify(v)); memoria.delete(k); } catch { memoria.set(k, v); } },
  tira(k) { memoria.delete(k); try { loja()?.removeItem(k); } catch {} },
};
// uma aba de cada vez; navegador sem Web Locks segue sem trava, e a versão do save segura o resto
export const trava = (nome, f) => globalThis.navigator?.locks?.request ? navigator.locks.request(nome, f) : f();
export const aleatorio = n => { const b = crypto.getRandomValues(new Uint8Array(n)); return Array.from(b, x => 'abcdefghijkmnpqrstuvwxyz23456789'[x & 31]).join(''); };
export const b64url = b => { let s = ''; for (let i = 0; i < b.length; i += 8192) s += String.fromCharCode(...b.subarray(i, i + 8192)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
export const deB64url = t => Uint8Array.from(atob(t.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));

export async function pede(caminho, { metodo = 'POST', corpo, acesso, cabecalhos, prazo = 15000, mesmoFechando } = {}) {
  if (!ligada()) throw new ErroNuvem('desligada');
  const c = new AbortController(), t = setTimeout(() => c.abort(), prazo); let r, texto;
  try {
    const body = corpo === undefined ? undefined : JSON.stringify(corpo);
    r = await fetch(NUVEM.url + caminho, { method: metodo, signal: c.signal, credentials: 'omit', referrerPolicy: 'no-referrer', keepalive: !!mesmoFechando && (body?.length ?? 0) < 60000,
      headers: { apikey: NUVEM.chave, ...(body !== undefined && { 'content-type': 'application/json' }), ...(acesso && { authorization: 'Bearer ' + acesso }), ...cabecalhos }, body });
    texto = await r.text();
  } catch { throw new ErroNuvem('sem-internet'); } finally { clearTimeout(t); }
  let o = null; try { o = texto ? JSON.parse(texto) : null; } catch {}
  if (r.ok) return o;
  const motivo = String(o?.error_code ?? o?.details ?? o?.message ?? o?.msg ?? o?.error_description ?? o?.erro ?? o?.error ?? '');
  throw new ErroNuvem(r.status === 429 || o?.message === 'limite' ? 'limite' : r.status === 401 || o?.code === '28000' ? 'sessao' : r.status >= 500 ? 'servidor' : 'recusado', motivo, r.status);
}
