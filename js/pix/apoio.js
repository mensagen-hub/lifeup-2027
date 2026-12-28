// Apoio ao Dev por Pix estático. Sem chave em dados/apoio.json, devolve null e a tela não mostra QR.
// O jogo não tem como saber se este Pix caiu: agradeça a intenção, nunca confirme o recebimento.
import { brcode, leChave } from './brcode.js';
import { qr } from '../ui/qr.js';

export function configApoio(d) {
  const k = leChave(d?.chave); if (!k || !String(d.beneficiario ?? '').trim() || !String(d.cidade ?? '').trim()) return null;
  const sug = (Array.isArray(d.sugestoes) ? d.sugestoes : []).filter(v => Number.isSafeInteger(v) && v > 0);
  return { chave: k.chave, tipo: k.tipo, beneficiario: String(d.beneficiario).trim(), cidade: String(d.cidade).trim(), mensagem: String(d.mensagem ?? ''), sugestoes: sug };
}
export async function carregaApoio(busca = fetch) {
  try { const r = await busca('dados/apoio.json'); return r.ok ? configApoio(await r.json()) : null; } catch { return null; }
}
/** { copiaCola, matriz, beneficiario, valor }: a matriz é a do qr.js (true = escuro). Deixe 4 módulos claros em volta. `valor` em centavos ou null. */
export function pixApoio(config, valor = null) {
  if (!config) return null; const copiaCola = brcode({ ...config, valor }), matriz = qr(copiaCola); return matriz && { copiaCola, matriz, beneficiario: config.beneficiario, valor };
}
/** "12,50", "R$ 12" ou "1.200,00" em centavos, ou null. Aceita de R$ 1,00 a R$ 1.000,00. */
export function valorLivre(texto) {
  const t = String(texto ?? '').replace(/R\$|\s/g, ''); if (!/^(?:\d{1,3}(?:\.\d{3})+|\d+)(?:,\d{1,2})?$|^\d+\.\d{1,2}$/.test(t)) return null;
  const n = /^\d+\.\d{1,2}$/.test(t) ? t : t.replace(/\./g, '').replace(',', '.'), v = Math.round(Number(n) * 100); return v >= 100 && v <= 100000 ? v : null;
}
