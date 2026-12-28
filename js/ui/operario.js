// Ateliê: pinta o boneco fora da linha da tela, para o mundo nunca engasgar. Quem conversa com ele é atelie.js.
import { QUADROS, RITMO, UMA, pronto } from '../boneco/index.js';
import { pegaPecas, abreExtras } from './vestuario.js';
import { quadroDe, Liso } from './quadro.js';
const gente = new Map(), conta = () => postMessage({ tabela: { QUADROS: { ...QUADROS }, RITMO: { ...RITMO }, UMA: [...UMA] } }); let tudo = pronto.catch(() => {}).then(conta);
onmessage = async ({ data: { k, quem, visual, equip, op, pacote } }) => {
  if (pacote) { tudo = tudo.then(() => abreExtras(pacote)).catch(() => {}).then(conta); return; }   // poses novas entram antes do próximo quadro
  try {
    await tudo; let b = gente.get(quem); if (!b) { if (gente.size > 14) gente.delete(gente.keys().next().value); gente.set(quem, b = pegaPecas(equip).then(p => new Liso(visual, p))); }
    const q = quadroDe(await b, op); postMessage({ k, q }, [q.p.buffer]);
  } catch (e) { gente.delete(quem); postMessage({ k, erro: String(e?.message || e) }); }
};
