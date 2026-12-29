

import { J, R, E, registra, hoje, num as conta, sinaliza, temNuvem } from './app.js';
import { h, troca, ic, aviso, calmo, comFoco } from './base.js';
import { num, botao, palavra, linha, folha } from './pecas.js';
import { bicho, quemDemora } from './palco.js';
import { eu as euAqui, dias, vale, rosto, retrato, curtoNome, soma, gesso, petDe, semMeuLink } from './galera.js';
import { quandoMedir } from './recorte.js';
import { som } from './som.js';
import { estilo } from './estilo.js';
import { meuLink, mandaLink, zap, copiaLink } from './partilha.js';
await Promise.all([estilo('turma'), estilo('pecas')]);

const CONVITE = 'Tô jogando LIFE UP 2027, um jogo de hábitos: a gente bebe água, dorme, se mexe e o personagem sobe de nível. Entra comigo?';
const visita = () => import('./visita.js'), desafio = () => import('./desafio.js');

 
export function tabela() {
  const eu = euAqui(), L = [eu, ...J.s.amigos], xp = J.s.amigos.length > 0 && J.s.amigos.every(a => Number.isFinite(a.xpSemana)); if (xp) eu.xpSemana = R.semanal(J.s, hoje()).xp || 0;
  const l = L.map(a => ({ ...a, pontos: xp ? a.xpSemana : a.semana })).sort((a, b) => b.pontos - a.pontos || b.nivel - a.nivel || !!b.eu - !!a.eu);
  return { xp, L: l.map(a => ({ ...a, lugar: 1 + l.filter(b => b.pontos > a.pontos).length })) };
}
const nuvem = temNuvem() ? { conta: null, social: null } : null;

 
const POSE = ['vitoria', 'confiante', 'aceno'];

registra('amigos', el => {
  el.classList.add('turma'); let chave = '', viva = true, chaveL = '', olho = null;
  const chamar = palavra([ic('mais', 'p'), 'Chamar'], () => chama(), { 'data-foco': 'chamar' }), oQue = h('p.nota.tu-oque'), podio = h('div.tu-podio'), resto = h('div.tu-resto');
  el.append(h('div.miolo.tu-a', h('div.topo', h('h1.t1', 'Ranking'), chamar), oQue, podio), h('div.miolo.tu-b', resto));
  const ganho = (a, xp) => a.pontos ? xp ? `${conta(a.pontos)} XP` : dias(a.pontos) : 'de folga', abre = a => () => { som('clique'); visita().then(m => m.visita(a.eu ? null : a.id)); };
  const quanto = (a, xp) => a.pontos ? [num(conta(a.pontos)), xp ? ' XP' : a.pontos === 1 ? ' dia' : ' dias'] : 'de folga', bloco = n => h('span.tu-bloco', { 'aria-hidden': 'true' }, h('i.contato'), h('b', n));

  function degrau(a, n, so, xp) {
    if (!a) return h('button.tu-lugar.vago', { 'data-n': n + 1, 'data-lugar': n + 1, 'aria-label': 'Lugar vago. Chamar alguém', 'data-foco': 'vago' + n, onclick: () => chama() }, gesso(), bloco(n + 1), !so && h('span.tu-nome', h('span.nota', 'Lugar vago')));
    const f = retrato(a, { pose: POSE[n] }); f.classList.add('tu-pessoa'); quandoMedir(f, m => f.style.setProperty('--pe', m.pe.toFixed(3)));
    return h('button.tu-lugar' + (a.eu ? '.eu' : ''), { 'data-n': n + 1, 'data-lugar': a.lugar, 'data-foco': 'p' + a.id, 'aria-label': `${a.lugar}º lugar: ${a.eu ? 'você' : a.nome}, ${ganho(a, xp)}, nível ${a.nivel}`, onclick: abre(a) }, f, bloco(a.lugar), !so && h('span.tu-nome', h('b', a.eu ? 'Você' : curtoNome(a.nome)), h('span.nota', quanto(a, xp))));
  }
  function gente(a, L, xp) {
    const par = a.eu && a.pontos ? L.filter(b => !b.eu && b.pontos === a.pontos) : [], junto = par.length ? `, junto com ${curtoNome(par[0].nome)}${par.length > 1 ? ` e mais ${par.length - 1}` : ''}` : '';
    return h('li' + (a.eu ? '.eu' : ''), h('button.linha', { 'data-foco': 'l' + a.id, onclick: abre(a) }, h('span.tu-n', { 'aria-label': `${a.lugar}º` }, a.lugar), rosto(a), h('span.meio', h('span.t3', a.nome), h('span.nota', `Nível ${a.nivel}${junto}`)), h('span.tu-dias', quanto(a, xp))));
  }
   
  const onde = (a, xp) => h('div.tu-onde', h('button', { 'data-foco': 'onde', onclick: () => { som('clique'); const l = el.querySelector('.tu-gente .eu'); l?.scrollIntoView({ block: 'center', behavior: calmo() ? 'auto' : 'smooth' }); l?.querySelector('button').focus({ preventScroll: true }); } }, rosto(a), h('span', `Você está em ${a.lugar}º, ${a.pontos ? `com ${ganho(a, xp)}` : 'de folga nesta semana'}`), ic('seta')));
  function vigia() { olho?.disconnect(); olho = null; const l = el.querySelector('.tu-gente .eu'), b = el.querySelector('.tu-onde'); if (!l || !b) return; olho = new IntersectionObserver(v => { const x = v.at(-1), r = x.rootBounds; b.classList.toggle('some', x.isIntersecting); b.classList.toggle('acima', !x.isIntersecting && !!r && x.boundingClientRect.top < r.top); }, { root: el, rootMargin: '0px 0px -40px' }); olho.observe(l); }
  function pinta() {
    if (!viva) return; const { xp, L } = tabela(), so = L.length === 1, ds = J.s.desafios || [];
    if (!J.s.conquistas.galera && ds.some(d => E.progressoDesafio(d, J.s).venceu)) setTimeout(() => viva && !J.s.conquistas.galera && sinaliza({ desafioVencido: true }), 600);
    oQue.textContent = xp ? 'XP desta semana' : 'Dias em jogo nesta semana'; chamar.hidden = oQue.hidden = so; el.classList.toggle('so', so);
    const cara = a => [a.id, a.nome, a.visual, a.equip, a.pontos, a.nivel, a.lugar], k = JSON.stringify([xp, so, ...L.slice(0, 3).map(cara)]), devo = semMeuLink(), kl = JSON.stringify([xp, L.map(cara), ds, devo.map(a => a.id), nuvem?.conta?.presentes_novos, hoje()]);
    if (k !== chave) { chave = k; comFoco(() => troca(podio, h('i.disco', { 'aria-hidden': 'true' }), [1, 0, 2].map(n => degrau(L[n], n, so, xp)))); }
    if (kl === chaveL) return; chaveL = kl;
    const outros = ds.toReversed().sort((a, b) => (hoje() > a.ate) - (hoje() > b.ate)), pres = nuvem?.conta?.presentes_novos, novo = () => desafio().then(m => m.novoDesafio()), linhas = [
      ...devo.map(a => linha(`Falta o seu link para ${a.nome}`, { nota: `Só com ele ${a.nome} te vê no ranking.`, abre: () => { som('clique'); visita().then(m => m.devolve(a.id)); }, at: { 'data-foco': 'devo' + a.id }, fim: ic('seta') })),
      pres > 0 && linha(pres === 1 ? 'Chegou um presente' : `Chegaram ${pres} presentes`, { abre: () => presentes(), at: { 'data-foco': 'presentes' }, fim: ic('presente') })].filter(Boolean);
    comFoco(() => troca(resto,
      so && h('div.tu-so', h('h2.t1', 'O pódio é todo seu.'), h('p', 'Sobrou lugar para mais gente. Cada pessoa entra por um link, e suas metas ficam só com você.'), botao('Chamar alguém', () => chama(), '', { 'data-foco': 'chama' }), palavra('Recebi um link', cola, { 'data-foco': 'cola' })),
      linhas.length > 0 && h('ul.lista.tu-devo', linhas.map(x => h('li', x))),
      L.length > 3 && h('ol.lista.tu-gente', L.slice(3).map(a => gente(a, L, xp))),
      !so && h('p.nota.tu-pe-lista', 'Os números chegam com o link de cada pessoa.'),
      (outros.length > 0 || !so) && h('section.tu-juntos', h('div.topo', h('h2.t2', 'Somar juntos'), outros.length > 0 && palavra([ic('mais', 'p'), 'Desafio'], novo, { 'data-foco': 'novo', 'aria-label': 'Criar outro desafio' })), outros.length ? outros.map(doDesafio) : h('div.lista', linha('Criar um desafio', { nota: 'Todo mundo empurra o mesmo número. Ninguém fica em último.', abre: novo, at: { 'data-foco': 'novo' }, fim: ic('seta') }))),
      L.findIndex(a => a.eu) > 2 && onde(L.find(a => a.eu), xp))); vigia();
  }
  function doDesafio(d) {
    const p = E.progressoDesafio(d, J.s), falta = R.difDias(hoje(), d.ate);
    return h('section.cartao.tu-desafio', h('button', { 'data-foco': 'd' + d.id, onclick: () => { som('clique'); desafio().then(m => m.abreDesafio(d.id)); } }, h('span.tu-pontas', h('span.t3', d.nome), ic('seta')), soma(p), h('span.tu-pontas.nota', h('span', h('b', conta(p.feito)), ` de ${conta(p.alvo)} ${vale(d.tag, p.alvo)}`), h('span', p.venceu ? 'Conseguiram.' : falta < 0 ? 'O prazo acabou.' : falta === 0 ? 'Hoje é o último dia.' : `${falta === 1 ? 'Falta' : 'Faltam'} ${dias(falta)}`))));
  }

   
  async function chama() {
    som('clique'); const link = meuLink(), { desenhoQr } = await import('./qr.js'), foi = ok => { if (ok) sinaliza({ convidou: true }); }, q = desenhoQr(meuLink(null, true), 'Código do seu convite', innerWidth < 360 ? 150 : 172), cv = nuvem?.conta?.convites, pet = petDe(euAqui());
    const f = folha({ titulo: 'Chamar alguém', classe: 'tu-chamar', quem: pet ? bicho(pet) : retrato(euAqui(), { corte: 'busto', pose: 'aceno' }), corpo: [h('div.cartao.tu-qr', q, h('div', h('p.t3', q ? 'Quem está do seu lado aponta a câmera.' : 'Mande o link.'), h('p.nota', 'O convite leva seu nome, seu visual, seu nível e seus dias de jogo. Metas, nunca.'))), cv?.entraram > 0 && h('p.nota', cv.entraram === 1 ? 'Uma pessoa já entrou pelo seu convite.' : `${cv.entraram} pessoas já entraram pelo seu convite.`), nuvem?.conta && publico()],
      acoes: [h('a.botao', { href: zap(`${CONVITE} ${link}`), target: '_blank', rel: 'noopener', onclick: () => foi(true) }, ic('conversa'), 'Mandar no zap'), h('div.tu-saidas', palavra([ic('copiar', 'p'), 'Copiar o link'], async () => foi(await copiaLink(link))), navigator.share && palavra('Outro jeito', async () => foi(await mandaLink(CONVITE, link))), palavra('Recebi um link', () => { f.fecha('mudo'); cola(); }))] });
  }
  function publico() { const c = nuvem.conta, b = h('button.linha', { role: 'switch', 'aria-checked': String(!!c.publico), onclick: async () => { const v = b.getAttribute('aria-checked') !== 'true'; b.setAttribute('aria-checked', String(v)); try { await nuvem.social.mudarPerfil({ publico: v }); c.publico = v; } catch { b.setAttribute('aria-checked', String(!v)); aviso('Não mudou agora. Tente de novo.', { tipo: 'ruim' }); } } }, h('span.meio', h('span.t3', 'Perfil aberto'), h('span.nota', 'Quem tem seu link vê nome, nível e visual. Metas, nunca.')), h('span.chave', { 'aria-hidden': 'true' })); return b; }
  function cola() {
    const i = h('input', { placeholder: 'Cole o link aqui', autocomplete: 'off', autocapitalize: 'off', spellcheck: false, inputMode: 'url', 'aria-describedby': 'tu-erro', oninput: () => { campo.classList.remove('erro'); i.removeAttribute('aria-invalid'); recado.replaceChildren(); } }), recado = h('span.recado', { id: 'tu-erro', role: 'alert' }), campo = h('div.campo', h('label.sr', { htmlFor: 'tu-link' }, 'Link recebido'), i, recado), pet = petDe(euAqui()); i.id = 'tu-link';
    const entra = () => { const t = i.value.trim(), c = lerConvite(t); if (c) { f.fecha('mudo'); return recebe(c); } som('nao'); campo.classList.add('erro'); i.setAttribute('aria-invalid', 'true'); recado.replaceChildren(ic('info'), !t ? 'Cole aqui o link que mandaram para você.' : /#c=|lifeup|life-up/i.test(t) || !/^https?:/i.test(t) ? 'Esse link veio cortado. Peça para mandar de novo.' : 'Esse link é de outro lugar. O do jogo tem #c= no meio.'); i.focus(); };
    const f = folha({ titulo: 'Recebi um link', quem: pet ? bicho(pet) : retrato(euAqui(), { corte: 'busto', pose: 'curioso' }), corpo: campo, acoes: botao('Adicionar', entra), foco: 'input' }); i.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); entra(); } });
  }
  const presentes = () => visita().then(m => m.presentes(nuvem, () => { chaveL = ''; pinta(); }));
  if (nuvem) Promise.all([import('../nuvem/social.js'), import('../nuvem/conta.js')]).then(async ([s, c]) => { nuvem.social = s; if (!c.conta()) return; nuvem.conta = await c.minhaConta(); pinta(); }).catch(() => {});
  pinta(); const sossega = quemDemora(podio); return { refaz: pinta, fim() { viva = false; sossega(); olho?.disconnect(); } };
});
 
export const servidor = () => nuvem;

 
export const lerConvite = t => { const m = String(t).match(/#c=([\w-]+)/) || String(t).trim().match(/^([\w-]{10,})$/); return m && E.decodificaConvite(m[1]); };
export function recebe(c) {
  if (c.perfil.id === J.s.id) return aviso('Esse link é o seu mesmo. Mande para outra pessoa.');
  if (c.desafio && hoje() > c.desafio.ate) { c = { ...c, desafio: null }; aviso(`O desafio de ${c.perfil.nome} já terminou. A amizade segue valendo.`); }
  return visita().then(m => m.chegou(c));
}
