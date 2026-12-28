// Entrada do jogo: liga a casca, lê o save e abre a primeira tela.
import { J, grava, vai, abre, h, $, ligaFx, fechaTopo, E, R, montaNav, erroGeral, atualizaClima, sinaliza, hoje, agora, visto, resumo, temNuvem, tem, usaDireitos, refaz, tarde } from './app.js';
import { aviso } from './base.js';
import { temVolta, temProgresso } from '../nuvem/config.js';
import { liga } from './som.js';

ligaFx();
addEventListener('error', e => e.error && erroGeral(e.error)); addEventListener('unhandledrejection', e => erroGeral(e.reason));
for (const n of ['pointerdown', 'keydown']) addEventListener(n, liga, { passive: true }); addEventListener('keydown', e => { if (e.key === 'Escape') fechaTopo(); });
addEventListener('beforeinstallprompt', e => { e.preventDefault(); J.instala = e; });
// voltar do celular: fecha a folha de cima, depois leva ao Início, depois sai
history.replaceState({ b: 1 }, ''); history.pushState({ j: 1 }, ''); addEventListener('popstate', () => { if (!fechaTopo()) { if (J.tela === 'inicio' || !J.s?.nome) return; vai('inicio'); } history.pushState({ j: 1 }, ''); });
// sem internet o jogo segue inteiro; só avisa uma vez
let avisouRede = navigator.onLine !== false; const rede = () => { if (navigator.onLine === false && avisouRede) { avisouRede = false; aviso('Sem internet. O jogo segue por aqui mesmo.', { icone: 'nuvem-fora', ms: 4000 }); } else if (navigator.onLine) avisouRede = true; }; addEventListener('offline', rede); addEventListener('online', rede);

/* ---------- convite no endereço (#c=...) ---------- */
const temConvite = s => /^#[cd]=/.test(s || ''), sessao = { le: k => { try { return sessionStorage.getItem(k) || ''; } catch { return ''; } }, poe: (k, v) => { try { sessionStorage.setItem(k, v); } catch {} } };
const doLink = temConvite(location.hash) ? location.hash : sessao.le('convite'), leConvite = async s => temConvite(s) ? (await tarde(() => import('./amigos.js'))).lerConvite(s) : null, recebe = c => c && abre('amigos', 'recebe', c); if (temConvite(location.hash)) sessao.poe('convite', location.hash);
addEventListener('hashchange', async () => { if (!temConvite(location.hash)) return; const c = await leConvite(location.hash).catch(() => null); if (!c) return; history.replaceState(history.state, '', location.pathname + location.search); if (J.s?.nome) recebe(c); else location.reload(); });

/* ---------- abertura ---------- */
const quando = (ok, faz) => { const f = setInterval(() => { if (ok()) { clearInterval(f); faz(); } }, 400); };
async function abreTudo() {
  const s = E.carregar(), sit = E.situacao(), href = location.href; if (s?.nome) grava(s, true); else if (s) J.s = s; if (temNuvem()) await direitos();
  // volta do Google, progresso de outro navegador ou convite da nuvem: a conta lê o endereço antes de ele ser limpo
  const conta = temVolta(href) || temProgresso(href) || /^#(i|depois)=/.test(location.hash) ? await import('./conta.js').then(m => m.antesDeTudo(href)).catch(e => { console.error(e); return null; }) : null;
  if (temConvite(location.hash)) history.replaceState(history.state, '', location.pathname + location.search);
  const convite = doLink ? await leConvite(doLink).catch(() => null) : null, chega = () => recebe(convite), jaAbriu = sessao.le('abriu') || J.s?.visto?.abriu === hoje();
  const porta = c => import('./comecar.js').then(m => m.abertura(c));
  if (!J.s?.nome) { await porta(convite); if (convite) quando(() => J.s?.nome && $('#tela-inicio'), () => setTimeout(chega, 800)); }
  else if (!J.s.metas.length && !J.s.eventos.length) { await import('./plano.js').then(m => m.escolheMetas()); quando(() => $('#tela-inicio'), chega); }   // parou no meio da entrada: volta para onde estava
  else if (!J.s.metas.length) { montaNav(); vai('missoes', { nova: true }); }
  else if (jaAbriu) { await import('./inicio.js'); montaNav(); await vai('inicio', { chegou: !sessao.le('abriu') }); chega(); }
  else { await porta(); quando(() => $('#tela-inicio'), chega); }
  $('#carrega')?.remove(); import('./inicio.js').catch(() => {}); sessao.poe('abriu', '1');   // da abertura ao Início sem espera
  if (J.s?.nome) { visto({ abriu: hoje() }); if (resumo().diasAtivos >= 3) setTimeout(() => sinaliza({ abriuSemNotificacao: !location.search.includes('aviso') }), 2500); }
  if (sit.recuperado === 'copia') aviso('O arquivo principal falhou e usei a cópia de segurança. Confira se está tudo aí.', { ms: 8000 }); if (sit.recuperado === 'perdido') aviso('Não consegui ler o progresso salvo. Se você tem uma cópia, traga pelos Ajustes.', { ms: 9000, tipo: 'ruim' });
  await conta?.depois(); if (temNuvem()) import('./conta.js').then(m => m.ligaNuvem()).catch(e => console.warn(e));
}
abreTudo().catch(e => { $('#carrega')?.remove(); erroGeral(e); });

/* ---------- conta: só existe quando há servidor configurado ---------- */
async function direitos() { try { const { loja } = await import('../nuvem/loja.js'); usaDireitos(p => loja.tem(p)); loja.aoMudar?.(() => refaz()); } catch (e) { console.warn(e); } }

const clima = () => J.s?.nome && atualizaClima(); setTimeout(clima, 600); setInterval(clima, 20 * 60e3); document.addEventListener('visibilitychange', () => { if (!document.hidden) clima(); });
E.aoMudarFora(n => { if (!n) return location.reload(); J.s = n; if ($('#telas .tela')) refaz(); });
// lembretes com o jogo aberto
setInterval(() => { const c = J.s?.config; if (!c?.lembretes) return; const hm = agora().toTimeString().slice(0, 5); for (const m of R.missoesHoje(J.s, hoje())) if (m.meta.lembrete === hm && !m.feita && J.lem !== hm + m.meta.id) { J.lem = hm + m.meta.id; aviso(`Hora de: ${m.meta.nome}`, { icone: 'sino' }); try { if (document.hidden && Notification.permission === 'granted') new Notification('LIFE UP', { body: m.meta.nome, icon: 'icone.png' }); } catch {} } }, 20000);
// a versão nova baixa inteira por trás e só troca quando a pessoa quiser ou na próxima abertura
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) navigator.serviceWorker.register('sw.js').then(() => navigator.serviceWorker.ready).then(r => {
  navigator.serviceWorker.addEventListener('message', e => { if (e.data === 'nova') aviso('Tem versão nova do jogo.', { acao: 'Atualizar', faz: () => r.active.postMessage('troca'), ms: 9000 }); if (e.data === 'pronta') location.reload(); });
  let ult = 0; const v = () => { if (navigator.onLine && Date.now() - ult > 36e5) { ult = Date.now(); r.active.postMessage('confere'); } }; setTimeout(v, 6000); document.addEventListener('visibilitychange', () => !document.hidden && v());
}).catch(() => {});

window.LIFEUP = J;
