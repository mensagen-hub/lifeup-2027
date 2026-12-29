
import { J, h, $, vai, montaNav, temNuvem, vestido, petAtual, tarde, E } from './app.js';
import { ic, aviso, calmo, vibra, espera } from './base.js';
import { horaAgora, escura } from './hora.js';
import { botao, palavra, folha, num } from './pecas.js';
import { som, liga } from './som.js';
import { estilo } from './estilo.js';
import { deitado } from './marca.js';
import { VISUAIS, CAPA, CAPA_NOITE, GESSO } from './visuais.js';
await estilo('comecar');

const criador = () => import('./criador.js'), palco = () => import('./palco.js');
 
export const suspeito = () => /Instagram|FBAN|FBAV|FB_IAB|Barcelona|musical_ly|BytedanceWebview|TikTok|trill_|Snapchat|LinkedInApp|Twitter|Pinterest|MicroMessenger|; wv\)/i.test(navigator.userAgent) || /iPhone|iPad/.test(navigator.userAgent) && !/Safari\//.test(navigator.userAgent) && !navigator.standalone;
 
export async function passa(el, faz) { el.inert = true; await faz(); if (el.isConnected && !calmo()) await el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200, easing: 'ease-out', fill: 'forwards' }).finished.catch(() => {}); el.remove(); }

 
const CARTAZ = { casa: { id: 'quarto', nivel: 5 }, coisas: [] };
const primeiro = E.chamaDe;
 
export function abertura(convite) {
  
  const joga = !!J.s?.nome && !!(J.s.metas.length || J.s.eventos.length), amigo = !joga && convite?.perfil || null, nuvem = !joga && temNuvem(), deFora = suspeito(), pet = joga ? petAtual() : amigo ? null : { id: 'caramelo', estagio: 2 }; let saiu = false, viva = null, furou = false;
  $('#nav').hidden = true; $('#abre')?.remove(); const noite = escura(horaAgora());
  const jogar = botao(joga ? 'Continuar' : amigo ? 'Criar o meu' : 'Jogar agora', () => { liga(); som('ficha'); vibra(14); joga ? sai(entra) : sai(comeca); }, '.jogar');
  const google = palavra('Entrar com Google', async () => { som('clique'); google.setAttribute('aria-busy', 'true'); try { await (await import('./conta.js')).vaiAoGoogle(); } catch (e) { aviso(e?.tipo === 'sem-internet' ? 'Sem internet agora. Dá para jogar e ligar a conta depois.' : 'O Google não respondeu. Dá para jogar agora e ligar depois.', { tipo: 'ruim' }); } google.removeAttribute('aria-busy'); });
  const jaTenho = palavra('Já tenho um jogo', () => { som('clique'); nuvem ? import('./conta.js').then(m => m.entrar({ copia: () => m.trazCopia(() => sai(entra)), aoEntrar: depoisDaConta })) : copiaAqui(() => sai(entra)); }), outras = h('div.en-saidas', nuvem && !deFora && google, !joga && jaTenho);
  
  const marca = h(amigo || joga ? 'div.en-marca.menor' : 'h1.en-marca', deitado({ comAno: false }), num('2027'));
  const frase = amigo ? h('h1.cartaz', h('b', primeiro(amigo.nome)), ' te chamou para o jogo de cuidar de você.') : joga ? h('h1.cartaz', { id: 'frase' }, 'Bom te ver, ', h('b', `${primeiro(J.s.nome)}.`)) : h('p.t1.en-lema', { id: 'frase' }, h('b', 'O jogo de cuidar de você.'));
  const elenco = h('div.en-elenco'), el = h('main.en-cartaz' + (amigo ? '.en-convite' : ''), { id: 'abre', tabIndex: -1, 'aria-label': 'LIFE UP 2027' }, h('header', marca, frase, !joga && h('p.en-nota', IDEIA), amigo && h('p.en-nota' + (convite.desafio ? '' : '.en-nivel'), { id: 'frase' }, chamado(convite))), elenco, h('div.pe', jogar, outras)); $('#jogo').append(el);
  if (deFora) import('../nuvem/navegador.js').then(({ navegador }) => { const n = navegador(); if (n.interno && !saiu) outras.prepend(palavra(n.app ? `Guardar fora do ${n.app}` : 'Abrir no navegador', () => { som('clique'); import('./conta.js').then(m => m.abreFora()); }, { className: 'palavra fora' })); else if (nuvem) outras.prepend(google); }).catch(() => {});

  
  const pronta = () => { el.dataset.pronto = '1'; }, img = !joga && !amigo ? h('img.quarto', { src: noite ? CAPA_NOITE : CAPA, alt: '', width: 780, height: 860, fetchPriority: 'high', draggable: false }) : null, foto = img && h('div.mundo.en-foto', h('div.vivo', img));
  if (amigo) elenco.append(h('span.disco', { 'aria-hidden': 'true' }), h('img.en-gesso', { src: GESSO, alt: 'Você, ainda sem pintura', width: 780, height: 860, draggable: false })); if (foto) { img.style.opacity = 0;   elenco.append(foto); img.decode().catch(() => { furou = !img.naturalWidth; if (furou) viva?.troca({ coberta: false }); }).then(() => { img.style.opacity = ''; pronta(); adianta(); }); }
  const mostra = async () => {
    const P = await palco(); if (saiu) return; const quem = amigo ? { visual: amigo.visual, equip: amigo.equip || {}, camera: 'corpo', quarto: false, hora: 'manha' } : joga ? { visual: J.s.visual, equip: vestido(), hora: horaAgora(), coisas: [] } : { visual: VISUAIS[0].v, equip: {}, hora: noite ? 'noite' : 'manha', ...CARTAZ,   ...(!document.documentElement.classList.contains('simples') && { camera: 'corpo' }) };
    viva = P.cena(elenco, { ...quem, pet, nome: joga ? primeiro(J.s.nome) : '', nomePet: pet?.nome, coberta: !!foto && !furou, toque: a => { liga(); som(a.pet ? 'latido' : 'oi'); vibra(8); viva.faz(a.pet ? 'afago' : ['aceno', 'festa', 'danca', 'cocegas'][Math.random() * 4 | 0]); } });
    const [eu, dela] = ['.eu', '.pet'].map(q => viva.el.querySelector(q)); if (!joga) { eu.setAttribute('aria-label', amigo ? `${amigo.nome}, que te chamou` : 'Um personagem do jogo'); dela.setAttribute('aria-label', 'A cachorrinha Upa'); }
    if (foto) { viva.el.classList.add('en-espera'); elenco.append(foto); } viva.aoVivo.then(async deu => {
      
      if (deu && foto) { while (viva.el.dataset.tem !== 'vivo' && !saiu) await espera(40); if (saiu || calmo()) return; viva.faz('aceno'); await espera(520); viva.el.classList.remove('en-espera'); await foto.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 240, easing: 'ease-out', fill: 'forwards' }).finished.catch(() => {}); return foto.remove(); }
      if (saiu) return; if (deu) viva.faz('aceno'); if (!foto) pronta(); });
  };
  mostra().catch(e => { console.error(e); pronta(); }); setTimeout(adianta, 1600);

   
  function adianta() { if (!joga && !saiu) criador().catch(() => {}); }
  
  function sai(faz) { if (saiu) return; saiu = true; viva?.pausa(true); passa(el, faz).then(() => viva?.fim(), () => { saiu = false; el.inert = false; viva?.pausa(false); }); }
  const comeca = () => tarde(criador).then(m => m.criar({ comeca: 0 }));
  
  function depoisDaConta() { if (J.s?.nome) return sai(entra); aviso('Conta pronta. Falta o personagem.'); sai(comeca); }
  el.focus({ preventScroll: true }); el.sai = sai; return { sai, depoisDaConta };
}

const IDEIA = 'Um jogo de hábitos: beba água, durma, se mexa. Seu personagem cresce junto.';

const chamado = ({ perfil: a, desafio: d }) => d ? `Para fazer junto: ${d.nome}.` : `${primeiro(a.nome)} já está no nível ${a.nivel}.`;

function copiaAqui(ok) { const conta = import('./conta.js'); conta.catch(() => {}); const f = folha({ titulo: 'Já tenho um jogo', corpo: h('p', 'A cópia que você guardou começa com ', h('b.en-arquivo', 'lifeup-2027'), ' e traz tudo de volta.'), acoes: botao([ic('copiar'), 'Escolher a cópia'], () => { f.fecha(); conta.then(m => m.trazCopia(ok)).catch(() => aviso('A cópia não abriu. Tente de novo com internet.', { tipo: 'ruim' })); }) }); }
 
export const fechaAbertura = () => { const a = $('#abre'); if (a?.sai) a.sai(entra); else if (!$('#telas .tela')) entra(); };
export async function entra() { montaNav(); await vai('inicio', { chegou: true }); }


export const criar = op => criador().then(m => m.criar(op));
export const escolheMetas = op => op?.extra ? import('./missoes.js').then(m => m.criaMeta()) : import('./plano.js').then(m => m.escolheMetas(op));
export const formMeta = (...a) => import('./missoes.js').then(m => m.formMeta(...a));
