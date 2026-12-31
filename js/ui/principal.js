
import { J, ROTAS, grava, vai, abre, $, ligaFx, fechaTopo, E, R, montaNav, erroGeral, atualizaClima, sinaliza, hoje, agora, visto, resumo, temNuvem, tem, usaDireitos, refaz, tarde, telaDeErro, quebrou, ficaNaCasa } from './app.js';
import { aviso } from './base.js';
import { temVolta, temProgresso } from '../nuvem/config.js';
import { liga } from './som.js';

ligaFx();
addEventListener('error', e => e.error && erroGeral(e.error)); addEventListener('unhandledrejection', e => erroGeral(e.reason));
for (const n of ['pointerdown', 'keydown']) addEventListener(n, liga, { passive: true }); addEventListener('keydown', e => { if (e.key === 'Escape') fechaTopo(); });
addEventListener('beforeinstallprompt', e => { e.preventDefault(); J.instala = e; });

let naBeira = false; const degrau = () => { naBeira = false; history.pushState({ j: 1 }, ''); }; history.replaceState({ b: 1 }, ''); degrau(); addEventListener('popstate', () => { if (!fechaTopo()) { if (J.tela === 'inicio' || !J.s?.nome || $('#abre')) { naBeira = true; return; } vai(ROTAS[J.tela]?.dentro || 'inicio'); } degrau(); });

for (const n of ['pointerdown', 'keydown']) addEventListener(n, () => naBeira && degrau(), { capture: true, passive: true });

let avisouRede = true; const rede = () => { if (navigator.onLine === false && avisouRede) { avisouRede = false; aviso('Sem internet. O jogo segue igual.', { icone: 'semnet', ms: 8000 }); } else if (navigator.onLine) avisouRede = true; }; addEventListener('offline', rede); addEventListener('online', rede);

 
const temConvite = s => /^#[cd]=/.test(s || ''), sessao = { le: k => { try { return sessionStorage.getItem(k) || ''; } catch { return ''; } }, poe: (k, v) => { try { sessionStorage.setItem(k, v); } catch {} } };
const doLink = temConvite(location.hash) ? location.hash : sessao.le('convite'), leConvite = async s => temConvite(s) ? (await tarde(() => import('./amigos.js'))).lerConvite(s) || CORTADO : null, CORTADO = {},
  recebe = c => c === CORTADO ? cortado() : c && abre('amigos', 'recebe', c), cortado = () => { sessao.poe('convite', ''); aviso('Esse convite veio cortado. Peça para mandarem de novo.', { tipo: 'ruim', icone: 'info', ms: 12000 }); }; if (temConvite(location.hash)) sessao.poe('convite', location.hash);
addEventListener('hashchange', async () => { if (!temConvite(location.hash)) return; const c = await leConvite(location.hash).catch(() => null); if (!c) return; history.replaceState(history.state, '', location.pathname + location.search); if (J.s?.nome || c === CORTADO) recebe(c); else location.reload(); });

 
const quando = (ok, faz) => { const f = setInterval(() => { if (ok()) { clearInterval(f); faz(); } }, 400); };
async function abreTudo() {
  const s = E.carregar(), sit = E.situacao(), href = location.href; if (s?.nome) grava(ficaNaCasa(s), true); else if (s) J.s = s; if (temNuvem()) await direitos();
  
  const conta = temVolta(href) || temProgresso(href) || /^#(i|depois)=/.test(location.hash) ? await import('./conta.js').then(m => m.antesDeTudo(href)).catch(e => { console.error(e); return null; }) : null;
  if (temConvite(location.hash)) history.replaceState(history.state, '', location.pathname + location.search);
  const convite = doLink ? await leConvite(doLink).catch(() => null) : null, chega = () => recebe(convite), jaAbriu = sessao.le('abriu') || J.s?.visto?.abriu === hoje();
  const porta = c => import('./comecar.js').then(m => m.abertura(c));
  if (!J.s?.nome) { await porta(convite === CORTADO ? null : convite); if (convite === CORTADO) chega(); else if (convite) quando(() => J.s?.nome && $('#tela-inicio'), () => setTimeout(chega, 800)); }
  else if (!J.s.metas.length && !J.s.eventos.length) { await import('./plano.js').then(m => m.escolheMetas()); quando(() => $('#tela-inicio'), chega); }   
  else if (!J.s.metas.length) { montaNav(); await vai('missoes', { nova: true }); chega(); }
  else if (jaAbriu) { await import('./inicio.js'); montaNav(); await vai('inicio', { chegou: !sessao.le('abriu') }); chega(); }
  else { await porta(); quando(() => $('#tela-inicio'), chega); }
  $('#carrega')?.remove(); import('./inicio.js').catch(() => {}); sessao.poe('abriu', '1'); sessao.poe('tentou', '');   
  if (J.s?.nome) { visto({ abriu: hoje() }); if (resumo().diasAtivos >= 3) setTimeout(() => sinaliza({ abriuSemNotificacao: !location.search.includes('aviso') }), 2500); }
  if (sit.recuperado === 'copia') aviso('Seu jogo tropeçou e voltou da cópia de segurança. Dê uma olhada.', { ms: 8000 }); if (sit.recuperado === 'perdido') aviso('Não consegui ler o jogo salvo. Tem uma cópia? Toque em Já tenho um jogo.', { ms: 9000, tipo: 'ruim' });
  rede(); await conta?.depois(); if (temNuvem()) import('./conta.js').then(m => m.ligaNuvem()).catch(e => console.warn(e));
}

const daRede = e => /import|fetch|load/i.test(e?.message || ''), subiu = () => $('#telas .tela, #abre, #cria, #plano');
if (!('volta' in document.documentElement.dataset)) abreTudo().catch(e => { if (!subiu() && daRede(e) && window.abreDeNovo?.()) return console.warn(e); $('#carrega')?.remove(); if (subiu()) return erroGeral(e); console.error(e); daRede(e) ? telaDeErro('tela-inicio', 'rede', (navigator.onLine === false ? 'Falta internet para abrir o jogo.' : 'A internet piscou.') + (J.s?.nome ? ' Seu progresso está salvo.' : ''), ['Tentar de novo', () => { sessao.poe('tentou', '1'); location.reload(); }]) : quebrou('inicio'); });

 
async function direitos() { try { const { loja } = await import('../nuvem/loja.js'); usaDireitos(p => loja.tem(p)); loja.aoMudar?.(() => refaz()); } catch (e) { console.warn(e); } }

const clima = () => J.s?.nome && atualizaClima(); setTimeout(clima, 600); setInterval(clima, 20 * 60e3); document.addEventListener('visibilitychange', () => { if (!document.hidden) clima(); });
E.aoMudarFora(n => { if (!n) return location.reload(); J.s = n; if ($('#telas .tela')) refaz(); });

setInterval(() => { const c = J.s?.config; if (!c?.lembretes) return; const hm = agora().toTimeString().slice(0, 5); for (const m of R.missoesHoje(J.s, hoje())) if (m.meta.lembrete === hm && !m.feita && (!m.longe || m.meta.freq.tipo === 'livre') && J.lem !== hm + m.meta.id) { J.lem = hm + m.meta.id; aviso(`Hora de: ${m.meta.nome}`, { icone: 'sino' }); try { if (document.hidden && Notification.permission === 'granted') new Notification('LIFE UP', { body: m.meta.nome, icon: 'icone.png' }); } catch {} } }, 20000);


const sossego = () => new Promise(ok => { if (navigator.serviceWorker.controller) return ok(); const t = performance.now(), v = setInterval(() => { if (performance.now() - t < 12000 && !performance.getEntriesByName('vivo:naTela').length) return; clearInterval(v); setTimeout(ok, 1500); }, 400); });
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) sossego().then(() => navigator.serviceWorker.register('sw.js')).then(() => navigator.serviceWorker.ready).then(r => {
  r.active.postMessage({ viu: performance.getEntriesByType('resource').map(e => e.name) });   
  navigator.serviceWorker.addEventListener('message', e => { if (e.data === 'nova') aviso('Tem versão nova do jogo.', { acao: 'Atualizar', faz: () => r.active.postMessage('troca'), ms: 9000 }); if (e.data === 'pronta') location.reload(); });
  let ult = 0; const v = () => { if (navigator.onLine && Date.now() - ult > 36e5) { ult = Date.now(); r.active.postMessage('confere'); } }; setTimeout(v, 6000); document.addEventListener('visibilitychange', () => !document.hidden && v());
}).catch(() => {});
document.documentElement.dataset.ligou = '';   
