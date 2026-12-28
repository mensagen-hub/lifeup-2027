// A porta de entrada. Criação e primeiro plano moram em criador.js e plano.js e chegam logo depois.
import { J, h, $, vai, montaNav, temNuvem, vestido, petAtual } from './app.js';
import { ic, aviso, calmo, vibra } from './base.js';
import { som, liga } from './som.js';
import { estilo } from './estilo.js';
import { Gente } from './gente.js';
import { logo } from './logo.js';
import { VISUAIS } from './visuais.js';
await estilo('comecar');

const criador = () => import('./criador.js');
/** Navegador de dentro de outro aplicativo? Só para decidir se vale carregar nuvem/navegador.js */
export const suspeito = () => /Instagram|FBAN|FBAV|FB_IAB|Barcelona|musical_ly|BytedanceWebview|TikTok|trill_|Snapchat|LinkedInApp|Twitter|Pinterest|MicroMessenger|; wv\)/i.test(navigator.userAgent) || /iPhone|iPad/.test(navigator.userAgent) && !/Safari\//.test(navigator.userAgent) && !navigator.standalone;
/** Troca de tela cheia: a antiga some por cima da nova, que já está pronta */
export async function passa(el, faz) { el.inert = true; await faz(); if (el.isConnected && !calmo()) await el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200, easing: 'ease-out', fill: 'forwards' }).finished.catch(() => {}); el.remove(); }
/** O céu liso: sol, uma nuvem, um morro e o chão, tudo em CSS */
export const ceu = () => h('div.ceu', { 'aria-hidden': 'true' }, h('i.sol'), h('i.nuvem'), h('i.morro'), h('i.chao'));

/** Abertura. convite = { perfil } de quem mandou o link. Quem já joga vê a própria gente e um botão só. */
export function abertura(convite) {
  const joga = !!J.s?.nome, amigo = !joga && convite?.perfil || null, nuvem = !joga && temNuvem(), vez = Math.random() * VISUAIS.length | 0; let saiu = false;
  $('#nav').hidden = true; $('#abre')?.remove();
  const jogar = h('button.botao.principal.largo.jogar', { onclick: () => { liga(); som('ficha'); vibra(14); joga ? sai(entra) : sai(() => criador().then(m => m.criar({ comeca: vez }))); } }, joga ? 'Continuar' : 'Jogar agora');
  const google = h('button.botao.largo.com-google', { onclick: async () => { som('clique'); google.setAttribute('aria-busy', 'true'); try { await (await import('./conta.js')).vaiAoGoogle(); } catch { aviso('O Google não respondeu. Dá para jogar agora e ligar depois.', { tipo: 'ruim' }); } google.removeAttribute('aria-busy'); } }, ic('google'), 'Continuar com Google');
  const jaTenho = h('button.botao.texto', { onclick: () => { som('clique'); nuvem ? import('./conta.js').then(m => m.entrar({ copia: importa, aoEntrar: depoisDaConta })) : importa(); } }, nuvem ? 'Já tenho uma conta' : 'Trazer meu jogo');
  const frase = joga ? `Bom te ver, ${J.s.nome.split(' ')[0]}.` : amigo ? `${amigo.nome} te chamou para jogar.` : 'Você se cuida. Ele cresce junto.', pe = h('div.pe-abre', jogar, nuvem && !suspeito() && google, !joga && jaTenho), cena = h('div.cena-abre', ceu()), cabeca = h('header', h('h1', logo({ largura: 180 })), h('p.t-3', { id: 'frase' }, frase));
  const el = h('main.cheia', { id: 'abre', tabIndex: -1, 'aria-label': 'LIFE UP 2027' }, cena, cabeca, pe); $('#jogo').append(el);
  if (suspeito()) import('../nuvem/navegador.js').then(({ navegador }) => { const n = navegador(); if (n.interno && !saiu) jogar.after(h('button.botao.largo.fora', { onclick: () => { som('clique'); import('./conta.js').then(m => m.abreFora()); } }, n.app ? `Guardar fora do ${n.app}` : 'Abrir no navegador')); else if (nuvem) jogar.after(google); }).catch(() => {});

  const v = VISUAIS[vez], p = new Gente(cena, { visual: joga ? J.s.visual : amigo ? amigo.visual : v.v, equip: joga ? vestido() : amigo?.equip || {}, x: .46, topo: () => cabeca.offsetTop + cabeca.offsetHeight + 4, pe: 52, gira: true, foto: !joga && !amigo && `arte/pronto-${vez}.png`, rotulo: amigo ? `${amigo.nome}, que te chamou` : joga ? 'Seu personagem' : 'Um personagem e a cachorrinha Upa',
    toque: a => { liga(); som(a.pet ? 'latido' : 'oi'); vibra(8); if (a.eu) p.faz(['aceno', 'pulo', 'danca', 'paz'][Math.random() * 4 | 0], 1.8); } });
  // o pet chega depois da pessoa: a primeira imagem útil não espera por ele
  p.pronto.then(() => { if (saiu) return; el.dataset.pronto = '1'; p.faz('aceno', 2); if (!joga || petAtual()) p.veste(joga ? J.s.visual : amigo ? amigo.visual : v.v, joga ? vestido() : amigo?.equip || {}, joga ? petAtual() : { id: 'caramelo', estagio: 2 }); if (!joga) setTimeout(() => { if (!saiu) criador(); }, 900); });
  function sai(faz) { if (saiu) return; saiu = true; passa(el, faz).finally(() => p.fim()); }
  const importa = () => importaArquivo(() => sai(entra));
  // entrou na conta por aqui: quem tem jogo guardado vai direto ao Início
  function depoisDaConta() { if (J.s?.nome) return sai(entra); aviso('Conta pronta. Só falta o personagem.'); sai(() => criador().then(m => m.criar({ comeca: vez }))); }
  el.focus({ preventScroll: true }); el.sai = sai; return { sai, depoisDaConta };
}
/** Fecha a abertura de fora (o progresso chegou da nuvem, por exemplo) e entra no jogo */
export const fechaAbertura = () => { const a = $('#abre'); if (a?.sai) a.sai(entra); else if (!$('#telas .tela')) entra(); };
export async function entra() { montaNav(); await vai('inicio', { chegou: true }); }

/** Abre um arquivo de cópia. ok() só roda se o progresso entrou no jogo. Nada é trocado sem a pessoa ver os dois lados. */
export function importaArquivo(ok) { const i = h('input', { type: 'file', accept: '.json,application/json', onchange: async () => { const f = i.files[0]; if (f) (await import('./conta.js')).recebeCopia(await f.text(), ok); } }); i.click(); }

// portas para o resto do jogo; o peso só vem no toque
export const criar = op => criador().then(m => m.criar(op));
export const escolheMetas = op => op?.extra ? import('./missoes.js').then(m => m.criaMeta()) : import('./plano.js').then(m => m.escolheMetas(op));
export const formMeta = (...a) => import('./missoes.js').then(m => m.formMeta(...a));
