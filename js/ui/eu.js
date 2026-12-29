



import { J, R, K, E, ITEM, registra, vai, grava, muda, visto, veste, vestido, resumo, hoje, abre } from './app.js';
import { h, troca, ic, aviso, vibra, calmo, le, explode, CORES, comFoco } from './base.js';
import { folha, palavra, botao, chip } from './pecas.js';
import { cena, chegaram, veste3d, igualNaFoto } from './palco.js';
import { som } from './som.js';
import { estilo } from './estilo.js';
import { meu, emprestado, comoGanha, vitrine, doSlot, grupoDe, petMostrado, DO_CORPO, gruposUteis } from './armario.js';
import { peca, acerta, arara, figura, base, luz, gessoAte, saldo, moeda, LUZ, raridade, deSempre, livres, pecaLivre, acertaLivre, ROUPA } from './arara.js';
import { brilho } from './brilho.js';
import { VENDA } from '../jogo/venda.js';
import { looks, album } from './looks.js';
import { pets } from './pets.js';
import { cenarios } from './casa.js';
await Promise.all([estilo('pecas'), estilo('arara'), estilo('eu')]);

const ABAS = [['roupas', 'Roupas'], ['looks', 'Looks'], ['pets', 'Pets'], ['cenarios', 'Cenários']], ANTIGA = { vestir: 'roupas', cabides: 'looks', album: 'looks', trofeus: 'roupas' };
const ICONE = { favoritos: 'coracao', cima: 'camiseta', baixo: 'calca', pes: 'tenis', cabeca: 'bone', cabelo: 'tesoura', rosto: 'oculos', mao: 'relogio', costas: 'carreira', brilho: 'raio', pose: 'camera', moldura: 'foto' }, FILA = ['favoritos', 'cima', 'baixo', 'pes', 'cabeca', 'cabelo', 'rosto', 'mao', 'costas', 'brilho', 'pose', 'moldura'];
const REACAO = { cabelo: 'oi', cabeca: 'oi', olhos: 'oi', rosto: 'oi', pescoco: 'oi', torso: 'festa', pernas: 'danca', pes: 'danca', pulso: 'oi', mao: 'surpresa', costas: 'surpresa', efeito: 'festa' };
const DIZ = {
  cabelo: ['Novo cabelo, mesmos boletos.', 'O espelho piscou primeiro.'], cabeca: ['Assentou direitinho.', 'Ninguém vê o cabelo de ontem.'], rosto: ['Mistério faz bem.'], olhos: ['O mundo ficou mais caro daqui.'], torso: ['Resolve pendência sozinha.', 'Serviu. Eu disse que servia.'], pernas: ['Essa dança já vem com a calça.', 'Bolso! Tem bolso!'], pes: ['Agora é só andar.', 'Já corri dois metros de emoção.'],
  mao: ['Não sei usar, mas segurei com confiança.', 'Combina com nada. Adorei.'], costas: ['Peso nas costas, só que bonito.'], efeito: ['Isso é brilho natural.'], lendario: ['A partir de agora eu cobro cachê.'],
};
const pick = l => l[Math.random() * l.length | 0], nomes = o => Object.values(o).filter(Boolean).join(' '), livre = () => Object.fromEntries(ROUPA.map(c => [c, J.s.visual[c]])); let ultima = { aba: 'roupas', grupo: 'cima' };

registra('armario', (el, op = {}) => {
  el.classList.add('eu'); let { aba, grupo } = ultima, sel = null, prova = {}, antes = null, vendo = false, frase = '', viva = true, F = null, agora = null, ordem = null;
  const abreEm = s => { if (s === 'pet') aba = 'pets'; else if (s === 'cenario') aba = 'cenarios'; else { aba = 'roupas'; grupo = grupoDe(s) || 'cima'; } }; if (op.aba) aba = ANTIGA[op.aba] || op.aba; if (op.slot) abreEm(op.slot);
  const topo = h('div.topo'), palco = h('section.eu-palco', { 'aria-label': 'Você' }), lado = h('div.eu-lado'), abas = h('div.regua.eu-abas', { role: 'tablist', 'aria-label': 'O que mudar' }), acima = h('div.eu-acima'), rola = h('div.eu-rola'), corpo = h('div.eu-corpo', { role: 'tabpanel' }, acima, rola);
  const pessoa = h('div.eu-pessoa' + (veste3d() ? '.folga' : '')), naMao = h('span.eu-namao', { 'aria-hidden': 'true' }), parecido = h('p.eu-parecido', 'Neste aparelho o desenho é só parecido.'); palco.append(luz(), base(), pessoa, naMao, lado); el.append(h('div.eu-a', h('div.eu-topo', topo), palco), h('div.eu-b', abas, parecido, corpo));

   
  const emProva = () => Object.keys(prova).length > 0, mudou = () => !!antes && (nomes(antes.equip) !== nomes(J.s.equip) || ROUPA.some(c => antes.livre[c] !== J.s.visual[c])), donos = e => Object.fromEntries(Object.entries(e).filter(([, i]) => meu(i)));
  let chave = '', pego = null, virou = false, ultGesto = 0; const p = cena(pessoa, { quarto: false, ...(veste3d() && { camera: 'mesaCorpo' }), ...noCorpo(), nome: E.chamaDe(J.s.nome), nomePet: petMostrado()?.nome, toque }); gessoAte(pessoa, p, () => setTimeout(() => { if (viva && !sel && !pessoa.hidden && performance.now() - ultGesto > 3000) p.faz('aceno'); }, 500));   
  function noCorpo() {
    const eq = vendo ? donos(emProva() ? J.s.equip : antes.equip) : { ...vestido(), ...prova }, idPet = eq.pet, pet = idPet ? prova.pet === idPet && !vendo ? { id: idPet, estagio: 1 } : petMostrado(idPet) : null; delete eq.pet; if (!vendo && prova.cabelo && !prova.cabeca) delete eq.cabeca;   
    return { visual: vendo && !emProva() ? { ...J.s.visual, ...antes.livre } : J.s.visual, equip: eq, pet, hora: LUZ, repouso: eq.pose || (emProva() && !vendo ? 'solto' : null) };
  }
   
  function mostra() {
    const c = noCorpo(), k = JSON.stringify(c); if (k === chave) return; chave = k; p.troca({ ...c, nomePet: c.pet?.nome }); parecido.hidden = igualNaFoto(c.visual, c.equip); palco.dataset.veste = nomes(c.equip) + (c.pet ? ' ' + c.pet.id : ''); pessoa.classList.toggle('so', !c.pet);
    if (pessoa.querySelector('.brilho')?.dataset.efeito !== c.equip.efeito) { pessoa.querySelector('.brilho')?.remove(); if (c.equip.efeito) pessoa.append(brilho(c.equip.efeito)); }
    const v = !vendo && ITEM[sel], m = v && !['pet', 'cenario'].includes(v.slot) && c.equip[v.slot] === sel; troca(naMao, m ? figura(sel) : !vendo && !sel && pego && !c.equip[pego.slot] && pego.fig());   
  }
  const faz = g => { ultGesto = performance.now(); p.faz(g); };
  let toques = 0; function toque(q) {
    if (virou) return; if (q.pet) { som('carinho'); vibra(10); faz('afago'); return explode(p.el.querySelector('.pet'), CORES.carinho, 7, .5); } if (performance.now() - ultGesto < 500) return; vibra(8); som('oi'); faz(q.alto ? ['aceno', 'cocegas', 'danca'][toques++ % 3] : 'cocegas');
  }
   
  let x0 = null; pessoa.addEventListener('pointerdown', e => { if (e.button) return; x0 = e.clientX; virou = false; });
  const move = e => { if (x0 === null) return; const d = e.clientX - x0; if (!virou && Math.abs(d) < 10) return; virou = true; p.gira?.(d / 70); }, larga = () => { if (x0 === null) return; x0 = null; if (virou) { p.gira?.(0, true); setTimeout(() => { virou = false; }, 60); } };
  addEventListener('pointermove', move); for (const n of ['pointerup', 'pointercancel']) addEventListener(n, larga);

   
  function reage(id, falta) { const s = ITEM[id].slot; if (['pose', 'cenario', 'moldura', 'pet'].includes(s)) return; if (s === 'entrada') return faz('oi'); if (s === 'festa') return faz('festa'); if (!falta) faz(REACAO[s] || 'oi'); }
  let pedida = 0; async function toca(id) {
    const i = ITEM[id], vez = ++pedida; vibra(8); viu(id); const sai = prova[i.slot] === id || vestido()[i.slot] === id && !prova[i.slot]; if (!sai && !await chegaram(id, (F?.g || rola).querySelector(`[data-peca="${id}"]`)) || vez !== pedida || !viva) return;   
    vendo = false; const eraProva = prova[i.slot];
    if (!meu(id)) { frase = ''; if (eraProva === id) return tiraProva(i.slot); prova = { ...prova, [i.slot]: id }; sel = id; som('surpresa'); le(`${i.nome}, só no provador. ${comoGanha(i).longo}`); pinta(); return reage(id, true); }
    const p1 = { ...prova }; delete p1[i.slot]; prova = p1; if (vestido()[i.slot] === id && !eraProva) { antes = foto(); sel = null; som('volta'); le(`${i.nome}, tirada.`); return void grava(R.desequipar(J.s, i.slot).save); }
    sel = id; antes = foto(); const r = veste(id); if (!r.ok) { som('nao'); return aviso('Essa peça não abriu agora.', { tipo: 'ruim' }); } som('compra'); frase = pick(i.rar === 'lendario' ? DIZ.lendario : DIZ[i.slot] || ['']); le(`${i.nome} no corpo.`); pinta(); reage(id);
  }
  const foto = () => ({ equip: { ...J.s.equip }, livre: livre(), cenario: J.s.cenario });
  function tiraProva(s) { const n = { ...prova }; delete n[s]; prova = n; vendo = false; sel = Object.values(n).at(-1) || null; som('volta'); pinta(); }
   
  async function vesteTudo(eq, { cenario, gesto = 'festa', quieto } = {}) { if (!await chegaram(Object.values(eq), null, 'Uma dessas peças precisa de internet na primeira vez.') || !viva) return false; antes = foto(); sel = null; prova = {}; vendo = false; muda({ equip: eq, ...(cenario && { cenario }) }); if (!quieto) som('compra'); faz(gesto); return true; }
  async function compra(i, b) {
    if (!await chegaram(i.id, b) || !viva || meu(i.id)) return; const q = R.comprar(J.s, i.id); if (!q.ok) { som('nao'); vibra(30); return aviso(comoGanha(i).longo + ' Umas metas resolvem.'); } antes = foto(); explode(b, undefined, 24, 1); grava(q.save, true); som('compra'); vibra([15, 30, 40]); const n = { ...prova }; delete n[i.slot]; prova = n; frase = 'É sua. Já está no corpo.'; sel = i.id; ordem = null; veste(i.id); pinta(); faz('festa'); le(`${i.nome} é sua.`);
  }
   
  function espia(on) { if (on === vendo || on && !mudou() && !emProva()) return; vendo = on; vibra(10); som('gira'); el.classList.toggle('vendo', on); le(on ? 'Como estava antes.' : 'De volta ao de agora.'); mostra(); barra(); ladinho(); }
  function ficaAntes() { const a = antes; vendo = false; antes = null; sel = pego = null; el.classList.remove('vendo'); som('carimbo'); muda({ equip: a.equip, visual: { ...J.s.visual, ...a.livre }, cenario: a.cenario }); faz('aceno'); }
  let ligou = false; const comparar = () => {
    const b = chip([ic('comparar'), 'Antes'], e => { if (e.detail && ligou) { ligou = false; return; } espia(!vendo); }, '.palavra.eu-antes', { 'aria-pressed': String(vendo), 'aria-label': 'Ver como estava antes', 'data-foco': 'antes' });
    b.addEventListener('pointerdown', e => { ligou = !e.button && !vendo; if (!ligou) return; const t = performance.now(); espia(true); const solta = () => { for (const n of ['pointerup', 'pointercancel']) removeEventListener(n, solta); if (performance.now() - t > 420) espia(false); }; for (const n of ['pointerup', 'pointercancel']) addEventListener(n, solta); }); b.addEventListener('contextmenu', e => e.preventDefault()); return b;
  };
   
  function ladinho() {
    if (!['roupas', 'looks'].includes(aba)) return; const t = mudou() || emProva() ? 'antes' : 'rosto'; if (lado.dataset.tem === t) { lado.querySelector('.eu-antes')?.setAttribute('aria-pressed', String(vendo)); return; }
    lado.dataset.tem = t; troca(lado, t === 'antes' ? comparar() : chip('Mudar rosto', mudaRosto, '.palavra', { 'data-foco': 'rosto' }));
  }

   
  if (!J.s.visto.pecas) visto({ pecas: Object.fromEntries(J.s.inv.map(i => [i, 's'])) }); const vistas = new Set(), nova = id => meu(id) && !J.s.visto.pecas?.[id] && !vistas.has(id), viu = id => { if (nova(id)) vistas.add(id); };
  const guardaVistas = () => { const n = [...vistas].filter(i => !J.s.visto.pecas?.[i]); if (n.length) visto({ pecas: { ...J.s.visto.pecas, ...Object.fromEntries(n.map(i => [i, 's'])) } }); };

   
  const favoritas = () => (J.s.favoritos || []).filter(i => meu(i) && DO_CORPO.concat('pose', 'festa', 'entrada', 'moldura').includes(ITEM[i]?.slot)).map(i => ITEM[i]);
  const grupos = () => { const g = [...(favoritas().length ? [['favoritos', 'Favoritas', []]] : []), ...gruposUteis()]; return FILA.map(id => g.find(x => x[0] === id)).filter(Boolean); }, doGrupo = id => id === 'favoritos' ? favoritas() : doSlot(...grupos().find(g => g[0] === id)[2]);
  const est = i => { const u = !vendo && !prova[i.slot] && vestido()[i.slot] === i.id; return { usa: u, prova: prova[i.slot] === i.id, nova: nova(i.id) }; };
   
  function naArara() {
    const L = doGrupo(grupo); if (ordem?.g !== grupo) { const eq = vestido(), peso = i => eq[i.slot] === i.id ? 0 : nova(i.id) ? 1 : 2, t = L.filter(i => meu(i.id)).sort((a, b) => peso(a) - peso(b)), resto = L.filter(i => !meu(i.id)), lv = livres(grupo), n = t.length + lv.length, faltam = t.length || n > 1 ? [4, 3, 2].find(k => (n + k) % 3 === 0) : 9 - n, perto = vitrine(resto, faltam), f = [...perto, ...resto.filter(i => !perto.includes(i))].slice(0, faltam); ordem = { g: grupo, livres: lv, l: [...t, ...f].map(i => i.id) }; }
    for (const id of [sel, ...Object.values(prova)]) if (id && !ordem.l.includes(id) && L.some(i => i.id === id)) ordem.l.push(id); return ordem.l.map(i => ITEM[i]).filter(i => L.includes(i));
  }
  const semNada = () => { const s = deSempre(grupo)?.slot; return !!s && !vestido()[s] && !prova[s]; };
  const usaLivre = n => semNada() && deSempre(grupo).n === n;
   
  function tocaLivre(n) {
    const { slot, campo, nome } = deSempre(grupo, n), igual = deSempre(grupo).n === n; vibra(8); if (usaLivre(n)) { som('oi'); return faz('aceno'); } if (igual && !vestido()[slot]) return tiraProva(slot);
    const q = { ...prova }; delete q[slot]; prova = q; vendo = false; antes = foto(); sel = null; pego = igual ? null : deSempre(grupo, n); som(igual ? 'volta' : 'compra'); le(`${nome}${igual ? ', de sempre,' : ''} no corpo.`); const s = R.desequipar(J.s, slot).save; grava(igual ? s : { ...s, visual: { ...s.visual, [campo]: n } }); if (!igual) faz(REACAO[slot] || 'oi');
  }
   
  const cartoes = (L, lv = livres(grupo)) => { const c = n => pecaLivre(grupo, n, { toca: tocaLivre, usa: usaLivre(n) }), k = L.findIndex(i => !meu(i.id)), dela = k < 0 ? L.length : k, p1 = i => peca(i, { toca, ...est(i) }); return [...lv.slice(0, 1).map(c), ...L.slice(0, dela).map(p1), ...lv.slice(1).map(c), ...L.slice(dela).map(p1)]; };
   
  function coracao(cx) {
    for (const li of cx.querySelectorAll('li')) { const b = li.querySelector('[data-peca]'), id = b?.dataset.peca; if (!id || !meu(id)) continue; const fav = !!J.s.favoritos?.includes(id), jeito = est(ITEM[id]).usa ? 'botao' : fav ? 'marca' : '', v = li.querySelector('.eu-gosta'); if (v && v.dataset.jeito === jeito) { v.setAttribute('aria-pressed', String(fav)); if (v.dataset.fav !== String(fav)) { v.dataset.fav = String(fav); troca(v, ic(fav ? 'coracaocheio' : 'coracao')); } continue; } v?.remove(); if (!jeito) continue;
      li.append(jeito === 'marca' ? h('span.eu-gosta', { 'aria-hidden': 'true', 'data-jeito': jeito, 'data-fav': 'true' }, ic('coracaocheio')) : h('button.eu-gosta', { 'aria-label': 'Favorita', 'aria-pressed': String(fav), 'data-jeito': jeito, 'data-fav': String(fav), 'data-foco': 'fav', onclick: e => { const era = J.s.favoritos?.includes(id); som(era ? 'clique' : 'carinho'); vibra(10); if (!era) explode(e.currentTarget, CORES.carinho, 7, .5); grava(K.favorita(J.s, id)); } }, ic(fav ? 'coracaocheio' : 'coracao'))); }
  }
  let desenhada = '', trilho = null, pe = null, caixa = null;
  function roupas() {
    const G = grupos(); if (!G.some(g => g[0] === grupo)) grupo = 'cima'; const L = naArara(), k = grupo + (grupo === 'cabelo' ? J.s.visual.cabelo : ordem.livres) + L.map(i => i.id + meu(i.id)).join(); if (!pe) { pe = h('div.eu-barra'); caixa = h('div.tipos.eu-tipos', { role: 'group', 'aria-label': 'Parte do corpo' }); troca(acima, caixa, pe); desenhada = ''; }
    if (k !== desenhada || !trilho?.isConnected) { const mesma = desenhada.startsWith(grupo) && trilho, y = mesma ? rola.scrollTop : 0; if (trilho && !mesma) for (const b of trilho.querySelectorAll('[data-peca]')) viu(b.dataset.peca); desenhada = k; trilho = arara(cartoes(L, ordem.livres), G.find(g => g[0] === grupo)[1]); troca(rola, trilho); rola.scrollTop = y; }
    tipos(caixa); atualiza(trilho); alcanca(); if (F) grade(); barra();
  }
  function atualiza(cx) { for (const b of cx.querySelectorAll('.pend')) if (b.dataset.livre) acertaLivre(b, usaLivre(+b.dataset.livre.split(':')[1])); else acerta(b, ITEM[b.dataset.peca], est(ITEM[b.dataset.peca])); coracao(cx); }
  function tipos(cx) {
    const G = grupos(); if (cx.childElementCount !== G.length) troca(cx, G.map(([id, t]) => h('button', { 'data-id': id, 'data-foco': 'g' + id, onclick: () => { if (grupo === id) return; grupo = id; sel = Object.values(prova).find(x => grupoDe(ITEM[x].slot) === id) || null; frase = ''; som('clique'); pinta(); } }, h('span.tipo', ic(ICONE[id])), h('span', t)))); cx.style.setProperty('--meia', Math.ceil(G.length / 2));
    for (const b of cx.children) { const id = b.dataset.id, on = id === grupo, n = !on && doGrupo(id).some(i => nova(i.id)); b.setAttribute('aria-pressed', String(on)); b.querySelector('.eu-ponto')?.remove(); if (n) b.firstChild.append(h('i.eu-ponto', h('span.sr', ', tem peça nova'))); if (on && cx.dataset.em !== id) { cx.dataset.em = id; const a = b.offsetLeft - cx.offsetLeft; if (a < cx.scrollLeft + 8 || a + b.offsetWidth > cx.scrollLeft + cx.clientWidth - 8) cx.scrollTo({ left: a - cx.clientWidth / 2 + b.offsetWidth / 2, behavior: calmo() ? 'auto' : 'smooth' }); } }
  }
   
  function alcanca() { const b = sel && trilho.querySelector(`[data-peca="${sel}"]`); if (!b || trilho.dataset.em === sel) return; trilho.dataset.em = sel; const r = rola.getBoundingClientRect(), q = b.getBoundingClientRect(), d = q.top < r.top || q.bottom > r.bottom ? q.top - r.top - 6 : 0; if (d && r.height > 60) rola.scrollBy({ top: d, behavior: calmo() || !viva ? 'auto' : 'smooth' }); }
   
  function barra() { if (aba !== 'roupas' || !pe) return; pe.classList.toggle('no-provador', !!(sel && prova[ITEM[sel].slot] === sel)); comFoco(() => { troca(pe, linhaDaPeca()); if (F) { const l = sel && linhaDaPeca(); troca(F.pe, l); F.pe.parentNode.hidden = !l; } }); }
  function linhaDaPeca() {
    const meio = (t, s) => h('div.meio', h('h2.t3', t), s && h('p.nota', s)); if (vendo) return [meio('Como estava', emProva() ? 'É a sua roupa de hoje.' : null), !emProva() && palavra('Ficar assim', ficaAntes, { 'data-foco': 'fica' })];
    const lv = livres(grupo).length, total = doGrupo(grupo).length + lv, tenho = doGrupo(grupo).filter(x => meu(x.id)).length + lv, ver = palavra('Ver todas', () => { som('clique'); todas(); }, { 'aria-label': `Ver todas, ${total}`, 'data-foco': 'todas' }), i = ITEM[sel];
    if (!i || !doLugar(i)) return [h('h2.t3.meio', h('span.eu-grupo', grupos().find(g => g[0] === grupo)?.[1] || ''), h('span.eu-conta', grupo === 'favoritos' ? `${tenho} de que você gosta` : tenho ? `${tenho} no armário` : 'Nada no armário ainda')), !F && ver];
    if (meu(i.id)) return [meio(i.nome, frase || (emprestado(i.id) ? 'Emprestada por enquanto.' : `${raridade(i)}.`)), !F && ver];
    const g = comoGanha(i), chefe = g.tipo === 'chefe' && R.chefeDoMes(J.s, hoje()).id === i.via.id, at = { 'data-foco': 'ganha' }; return [meio(i.nome, g.tipo === 'loja' && g.falta <= 0 ? 'Só no provador.' : `Só no provador. ${g.longo}`), chefe ? palavra('Enfrentar', () => abre('extras', 'abreChefe'), at) : g.tipo === 'conquista' ? palavra('Ver medalha', () => abre('extras', 'abreConquista', i.via.id), at) : g.tipo === 'pacote' && VENDA ? palavra('Ver coleção', () => vai('loja', { pacote: i.pacote }), at) : g.tipo === 'loja' && g.falta <= 0 && botao(['Levar', h('span.eu-preco', moeda(), g.curto)], e => compra(i, e.currentTarget), '.menor', { 'data-foco': 'leva', 'aria-label': `Levar por ${g.curto} moedas` }), h('button.redondo', { 'aria-label': `Tirar ${i.nome}`, 'data-foco': 'tira', onclick: () => tiraProva(i.slot) }, ic('fechar'))];
  }
  const doLugar = i => grupo === 'favoritos' || grupoDe(i.slot) === grupo;
   
  function todas() {
    const t = h('div.tipos.eu-tipos', { role: 'group', 'aria-label': 'Parte do corpo' }), g = h('ul.arara.eu-grade'), b = h('div.eu-barra'); el.classList.add('aberto');
    F = { f: folha({ titulo: grupos().find(x => x[0] === grupo)[1], corpo: [t, g], acoes: b, classe: 'eu-todas', aoFechar() { F = null; el.classList.remove('aberto'); ordem = null; desenhada = ''; pinta(); } }), t, g, pe: b, em: '' }; pinta();
  }
  function grade() { const L = doGrupo(grupo), k = grupo + L.map(i => i.id + meu(i.id)).join(); tipos(F.t); if (k !== F.em) { const y = F.em.startsWith(grupo) ? F.f.corpo.scrollTop : 0; F.em = k; F.f.troca({ titulo: grupos().find(x => x[0] === grupo)[1] }); troca(F.g, cartoes(L).map(b => h('li', b))); F.f.corpo.scrollTop = y; } atualiza(F.g); }

   
  const mudaRosto = () => { som('clique'); import('./comecar.js').then(m => m.criar({ editando: true })).catch(falhou); }, falhou = e => { console.error(e); aviso('Isso não abriu. Tente de novo.', { tipo: 'ruim' }); };
  const T = { el, palco, pessoa, lado, acima, rola, corpo, faz, barra: null, pinta, vesteTudo, abreEm, get antes() { return antes; }, toca(id) { abreEm(ITEM[id].slot); limpa(); ordem = null; muda1(); toca(id); }, falhou, get viva() { return viva; } };
  function alto() {
    const b = (i, t, f) => h('button.redondo', { 'aria-label': t, 'data-foco': i, onclick: () => { som('clique'); f(); } }, ic(i)), nome = E.chamaDe(J.s.nome);
    comFoco(() => troca(topo, h('h1.t1', h('button.eu-nome', { 'data-foco': 'nome', 'aria-label': `${nome}. Ver seu perfil`, onclick: () => { som('clique'); import('./perfil.js').then(m => m.perfil()).catch(falhou); } }, h('span', nome), ic('seta'))), saldo(resumo().moedas, () => { som('clique'); vai('loja'); }), b('compartilhar', 'Mostrar para alguém', () => abre('partilha', 'comp', 'visual')), b('ajustes', 'Ajustes', () => abre('ajustes', 'ajustes'))));
  }
  const limpa = () => { sel = pego = null; prova = {}; vendo = false; antes = null; frase = ''; el.classList.remove('vendo'); };
   
  function muda1() { agora?.fim?.(); agora = null; pe = null; trilho = null; F?.f.fecha('mudo'); F = null; el.classList.remove('aberto'); el.dataset.aba = aba; troca(acima); troca(rola); rola.scrollTop = 0; troca(lado); delete lado.dataset.tem; if (aba !== 'roupas') acima.append(T.barra = h('div.eu-barra')); pessoa.hidden = naMao.hidden = !['roupas', 'looks'].includes(aba); agora = aba === 'roupas' ? { refaz: roupas } : { looks, pets, cenarios }[aba](T); }
  function pinta() {
    if (!viva) return; ultima = { aba, grupo }; corpo.setAttribute('aria-label', ABAS.find(a => a[0] === aba)[1]); comFoco(() => { if (!abas.childElementCount) troca(abas, ABAS.map(([id, t]) => h('button', { role: 'tab', 'data-id': id, 'data-foco': 'a' + id, onclick: () => { if (aba === id) return; aba = id; limpa(); ordem = null; som('clique'); muda1(); pinta(); }, onkeydown: e => { const v = { ArrowRight: 'nextSibling', ArrowLeft: 'previousSibling' }[e.key], x = v && e.currentTarget[v]; if (x) { x.click(); x.focus(); } } }, t))); for (const b of abas.children) { const on = b.dataset.id === aba; b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1; } alto(); agora.refaz(); }); mostra(); ladinho();
  }
  if (ITEM[op.item] && (VENDA || !ITEM[op.item].pacote || meu(op.item))) { abreEm(ITEM[op.item].slot); if (meu(op.item) || ['pet', 'cenario'].includes(ITEM[op.item].slot)) sel = op.item; T.item = op.item; } muda1(); pinta(); if (T.item && !sel) toca(T.item); if (op.aba === 'album') album(T);
  if (sel && meu(sel) && aba === 'roupas') p.pronto.then(() => { if (viva) reage(sel); });
  return { refaz: pinta, p, toca: T.toca, album: q => album(T, q), fim() { viva = false; for (const b of [...(trilho?.querySelectorAll('[data-peca]') || [])]) viu(b.dataset.peca); guardaVistas(); agora?.fim?.(); F?.f.fecha('mudo'); removeEventListener('pointermove', move); for (const n of ['pointerup', 'pointercancel']) removeEventListener(n, larga); p.fim(); } };
});
