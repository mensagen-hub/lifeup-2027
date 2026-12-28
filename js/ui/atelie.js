// Pede quadros do boneco ao operário e guarda os prontos. Sem operário (navegador antigo), pinta aqui mesmo, um por vez.
import { doCorpo, pegaPecas, aoAbrirPacote } from './vestuario.js';
const prontos = new Map(), pedidos = new Map(), nomes = new Map(), luzes = new WeakMap(); let espera = [], voando = 0, op = null, local = null, acordou = false, nLuz = 0, nQuem = 0;
export let TABELA = { QUADROS: { parado: 8 }, RITMO: { parado: 6 }, UMA: [] };
const ouvintes = new Set(); let abre; export const temTabela = new Promise(ok => { abre = ok; });
const TETO = 700, pacotes = new Set(); aoAbrirPacote(p => { pacotes.add(p); if (acordou) op?.postMessage({ pacote: p }); });
let B = null, pB = null; export const carregaBoneco = () => pB ??= import('../boneco/index.js').then(async m => { await m.pronto?.catch(() => {}); return B = m; }); export const bonecoJa = () => B;
function vaiLocal() { if (local) return; local = true; op?.terminate(); op = null; voando = 0; espera = [...pedidos.values()]; carregaBoneco().then(m => { TABELA = { QUADROS: m.QUADROS, RITMO: m.RITMO, get UMA() { return [...m.UMA]; } }; abre(); anda(); }); }
function liga() {
  if (op || local) return; let vivo = false;
  try {
    op = new Worker(new URL('./operario.js', import.meta.url), { type: 'module' }); op.onerror = () => { if (!vivo) vaiLocal(); }; setTimeout(() => { if (!vivo) vaiLocal(); }, 9000);
    op.onmessage = ({ data: d }) => { vivo = true; if (local) return; if (d.tabela) {   // o primeiro aviso é o "acordei": pedido mandado antes dele pode se perder, e a fila travava
        TABELA = d.tabela; abre(); if (!acordou) { acordou = true; for (const p of pacotes) op.postMessage({ pacote: p }); anda(); } return; } voando--; if (d.erro) { falhou(d.k, d.erro); if (++ruins > 8 && !boas) return vaiLocal(); } else { boas++; chega(d.k, d.q); } anda(); };
  } catch { vaiLocal(); }
}
// Quadro que deu erro: tenta de novo daqui a pouco, até três vezes. Nunca guarda o vazio de primeira, senão a pessoa some até fechar o jogo.
let ruins = 0, boas = 0; const tombos = new Map();
function falhou(k, erro) { const n = (tombos.get(k) || 0) + 1; tombos.set(k, n); if (n < 2) console.warn('boneco', k, erro); if (n > 3) return chega(k, null); setTimeout(() => pedidos.delete(k), 700 * n); }
function chega(k, q) { pedidos.delete(k); prontos.set(k, q || null); if (prontos.size > TETO) prontos.delete(prontos.keys().next().value); for (const f of ouvintes) f(); }
const gente = new Map();
function anda() {
  if (local) { if (!B || !espera.length || anda.marcado) return; anda.marcado = true; setTimeout(async () => { anda.marcado = false; const p = espera.shift(); if (!p) return; const { quadroDe, Liso } = await import('./quadro.js'); let b = gente.get(p.quem); if (!b) { b = new Liso(p.visual, await pegaPecas(p.equip)); if (gente.size > 8) gente.clear(); gente.set(p.quem, b); } try { chega(p.k, quadroDe(b, p.op)); } catch (e) { gente.delete(p.quem); falhou(p.k, e); } anda(); }, 8); return; }
  if (!acordou) return; while (voando < 3 && espera.length) { const p = espera.shift(); voando++; op.postMessage(p); }
}
/** Número curto de quem está vestido assim. Só o que muda o corpo conta. */
export function quem(visual, equip) { const eq = doCorpo(equip), k = JSON.stringify([visual, eq]); let n = nomes.get(k); if (!n) { if (nomes.size > 300) nomes.clear(); nomes.set(k, n = { id: 'g' + ++nQuem, visual, equip: eq }); } return n; }
const daLuz = l => { let n = luzes.get(l); if (!n) luzes.set(l, n = ++nLuz); return n; };
/** Devolve o quadro pronto ou null; se faltar, encomenda. urgente = passa na frente da fila. */
export function quadro(g, o, urgente = true) {
  const giro = Math.round((o.giro || 0) * 5.0930) / 5.0930, k = `${g.id}|${o.anim}|${o.de || 0}|${o.quadro}|${giro.toFixed(2)}|${o.luz ? daLuz(o.luz) : 0}|${o.ex || ''}|${o.pisca ? 1 : 0}|${o.olhar || ''}|${o.vira || 0}|${o.gole || 0}|${o.t || 0}`;
  if (prontos.has(k)) { const q = prontos.get(k); prontos.delete(k); prontos.set(k, q); return q; }
  if (!pedidos.has(k)) { liga(); const p = { k, quem: g.id, visual: g.visual, equip: g.equip, op: { anim: o.anim, quadro: o.quadro, de: o.de, giro, luz: o.luz, ex: o.ex, pisca: o.pisca, olhar: o.olhar, vira: o.vira, gole: o.gole, t: o.t } }; pedidos.set(k, p); urgente ? espera.unshift(p) : espera.push(p); if (espera.length > 40) for (const v of espera.splice(30)) pedidos.delete(v.k); anda(); }
  return null;
}
/** Em quantos passos dividir a animação para trocar 12 vezes por segundo sem mudar a duração. undefined = já é rápida ou é parada */
export const passos = anim => { const n = TABELA.QUADROS[anim] || 8, r = TABELA.RITMO[anim] || 10, de = Math.round(n / r * 12); return de > n && de <= 48 ? de : undefined; };
/** Adianta a animação inteira para ela não engasgar no começo. */
export function adianta(g, o) { const n = o.de || TABELA.QUADROS[o.anim] || 8; for (let q = 0; q < n; q++) quadro(g, { ...o, quadro: q }, false); }
/** Nas folgas: só pede o próximo quadro quando a fila está vazia, então nunca atrapalha o que está na tela. O desenho é no operário, por isso não usa o aquece() da página. */
export function aquece(g, lista) { const f = lista.flatMap(o => Array.from({ length: o.de || TABELA.QUADROS[o.anim] || 8 }, (_, q) => ({ ...o, quadro: q }))), r = setInterval(() => { if (!f.length) return clearInterval(r); if (!espera.length && voando < 1) quadro(g, f.shift(), false); }, 60); return () => clearInterval(r); }
export const aoChegar = f => { ouvintes.add(f); return () => ouvintes.delete(f); };
