// Personagem: a pessoa grande, girando no dedo, e embaixo as roupas, os pets e os cenários. Um toque veste.
// vai('personagem', { item: 'bone90' }) já abre com a peça no corpo. { aba: 'roupas' | 'pets' | 'cenarios', slot: 'pes' } escolhe onde começar.
// Um nível abaixo, em "Looks": visuais salvos, misturar coleções e o álbum.
import { J, R, K, ITEM, ITENS, registra, vai, grava, muda, visto, veste, ctxCena, vestido, cenaAtual, CENAS, tem, resumo, hoje, abre } from './app.js';
import { h, $, troca, ic, aviso, vibra, calmo, num, le, folha, explode, CORES, comFoco, letraGrande, temaAgora, corDoTopo } from './base.js';
import { Palco, retrato } from './palco.js';
import { pegaPeca } from './vestuario.js';
import { som } from './som.js';
import { estilo } from './estilo.js';
import { meu, comoGanha, proximas, doSlot, gruposUteis, grupoDe, paginas, figuraDe, vista, curto, petMostrado, emprestado, DO_CORPO, LUZ } from './armario.js';
import { abrePet, linhaPet } from './pets.js';
import { VENDA } from '../jogo/venda.js';
await estilo('eu');

const REACAO = { cabelo: 'joia', cabeca: 'heroi', olhos: 'cruzado', rosto: 'cruzado', pescoco: 'joia', torso: 'heroi', pernas: 'danca', pes: 'danca', pulso: 'joia', mao: 'mostra', costas: 'heroi', efeito: 'vitoria' };
const DIZ = {
  cabelo: ['Novo cabelo, mesmos boletos.', 'O espelho piscou primeiro.'], cabeca: ['Assentou direitinho.', 'Ninguém vê o cabelo de ontem.'], rosto: ['Mistério faz bem.'], olhos: ['O mundo ficou mais caro daqui.'], torso: ['Resolve pendência sozinha.', 'Serviu. Eu disse que servia.'], pernas: ['Essa dança já vem com a calça.', 'Bolso! Tem bolso!'], pes: ['Agora é só andar.', 'Já corri dois metros de emoção.'],
  mao: ['Não sei usar, mas segurei com confiança.', 'Combina com nada. Adorei.'], costas: ['Peso nas costas, só que bonito.'], efeito: ['Isso é brilho natural.'], lendario: ['A partir de agora eu cobro cachê.'], mix: ['Ninguém pediu. Ficou bom.', 'Moda é coragem.', 'Isso ou é tendência ou é multa.'],
};
const pick = l => l[Math.random() * l.length | 0];
// fundo liso de estúdio: uma cor suave e o chão que vira página, igual ao do Início
const cor = (g, n) => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
const ESTUDIO = { id: 'estudio-liso', nome: 'Fundo liso', chao: 30, texto: x => x.tema === 'escuro' ? 'claro' : 'escuro', luz: x => LUZ[x.tema] || LUZ.claro, nuvens: () => [], objetos: () => [], fundo(g, w, H, x) { g.fillStyle = cor(g, '--azul-fundo'); g.beginPath(); g.moveTo(0, 0); g.lineTo(w, 0); g.lineTo(w, H - 26); g.quadraticCurveTo(w / 2, H + 14, 0, H - 26); g.closePath(); g.fill(); } };
const ABAS = [['roupas', 'Roupas'], ['pets', 'Pets'], ['cenarios', 'Cenários']], ANTIGA = { vestir: 'roupas', cabides: 'roupas', album: 'roupas', trofeus: 'roupas' };
let ultima = { aba: 'roupas', grupo: 'cima' };

registra('armario', (el, op = {}) => {
  el.classList.add('eu'); let { aba, grupo } = ultima, sel = null, posta = {}, antes = null, frase = '', escolhendo = false, casa = null, todas = false, viva = true, chave = '', p = null;
  if (op.aba) { aba = ANTIGA[op.aba] || op.aba; if (['cabides', 'album'].includes(op.aba)) grupo = 'looks'; } const abreEm = s => { if (s === 'pet') aba = 'pets'; else if (s === 'cenario') aba = 'cenarios'; else { aba = 'roupas'; grupo = grupoDe(s) || 'cima'; } }; if (op.slot) abreEm(op.slot);
  const palco = h('div.eu-palco'), nome = h('div.eu-nome'), icones = h('div.eu-icones'), ver = h('button.redondo.eu-ver', { 'aria-label': 'Segure para ver como estava', hidden: true }, ic('comparar')), abas = h('div.abas', { role: 'tablist', 'aria-label': 'O que mudar' }), fixo = h('div.eu-fixo'), rol = h('div.eu-rola'), barra = h('div.eu-barra', { hidden: true, 'aria-live': 'polite' });
  const rosto = h('button.eu-rosto', { 'aria-label': 'Mudar rosto', onclick: () => { som('clique'); import('./comecar.js').then(m => m.criar({ editando: true })).catch(falhou); } }, ic('editar'), h('span', 'Mudar rosto'));
  palco.append(h('div.eu-alto', nome, icones), rosto, ver); el.append(palco, h('div.eu-abas', abas), fixo, rol, barra);
  const alt = () => { const t = $('#telas').clientHeight; palco.style.height = (t < 560 ? 252 : t < 700 ? 290 : Math.min(440, Math.max(360, Math.round(t * .49)))) + 'px'; }; alt(); addEventListener('resize', alt);
  p = new Palco(palco, { cena: aba === 'cenarios' ? cenaAtual() : ESTUDIO, ctx: ctxCena(), topo: letraGrande() ? 76 : 30, cheio: .9, chao: 30, visual: J.s.visual, equip: vestido(), pet: petMostrado(), gira: true, acessivel: true, toque });

  let cut = 0; function toque(q, X, Y) {
    if (q.eu) { cut++; som('oi'); vibra(8); p.faz(['aceno', 'paz', 'danca', 'joia', 'heroi', 'rock', 'vitoria', 'toca'][cut % 8]); }
    else if (q.pet) { som('carinho'); vibra(10); const g = $('#jogo').getBoundingClientRect(); explode([X - g.left, Y - g.top], CORES.carinho, 6, .45); }
    else if (q.fala) { som('clique'); aviso(q.fala, { ms: 2600 }); }
  }
  /* ---------- palco: o que está no corpo e o que está só em prova ---------- */
  // posta = o que ainda não é da pessoa e está só em prova, por lugar do corpo: dá para combinar várias, e nada disso vai para o save
  const olhado = () => { const i = ITEM[sel]; return i && !meu(i.id) ? i : null; }, emProva = () => Object.keys(posta).length > 0, guarda = () => ({ equip: { ...J.s.equip }, cenario: J.s.cenario }), mudou = () => antes && JSON.stringify(antes.equip) !== JSON.stringify(J.s.equip);
  function olha(forca) {
    const pr = olhado(), { pet: outro, cenario: _, ...veste1 } = posta, eq = { ...vestido(), ...veste1 }, pet = outro ? { id: outro, estagio: 1 } : petMostrado();
    const k = JSON.stringify([J.s.visual, eq, pet]); if (k !== chave || forca) { chave = k; p.veste(J.s.visual, eq, pet); } const i = ITEM[sel]; p.base = i?.slot === 'pose' && i.anim ? i.anim : 'parado';
    const c = aba === 'cenarios' ? casa || (pr?.slot === 'cenario' ? pr.id : cenaAtual()) : ESTUDIO; if (c !== p.id) p.vira(c, ctxCena()).then(tinta); ver.hidden = !mudou() && !emProva();
  }
  const tinta = () => { if (viva) corDoTopo(p.corTopo()); };
  async function reage(id, falta) {
    const i = ITEM[id]; if (['pose', 'cenario', 'moldura'].includes(i.slot)) return; if (i.slot === 'festa') { const q = await pegaPeca(id); return viva && (p.encena(q) || p.faz(q?.anim || 'festa', 2)); } if (i.slot === 'entrada') return p.entra(id); if (i.slot === 'pet') { p.animaPet('festa', 2.2); return p.faz('aceno', 1.4); }
    p.giro = i.slot === 'costas' ? 2.6 : 0; p.tira = performance.now() / 1000 + 1.6; p.faz(falta ? 'pensa' : REACAO[i.slot] || 'joia', 1.3);
  }
  /* ---------- um toque numa peça: a sua veste, a que falta entra em prova ---------- */
  function toca(id) {
    const i = ITEM[id]; casa = null; escolhendo = false; vibra(8);
    if (!meu(id)) { frase = ''; if (posta[i.slot] === id) { delete posta[i.slot]; sel = null; som('clique'); } else { posta[i.slot] = id; sel = id; som('surpresa'); reage(id, true); } return pinta(); }
    const tinha = posta[i.slot]; delete posta[i.slot];
    const usa = i.slot === 'cenario' ? cenaAtual() === id : vestido()[i.slot] === id; if (usa && sel === id && !tinha) { sel = null; som('clique'); return i.slot === 'pet' ? abrePet(id) : pinta(); } if (usa && i.slot === 'pet' && !tinha) { sel = id; som('clique'); return abrePet(id); }
    sel = id; frase = ''; if (!usa) { antes = guarda(); const r = veste(id); if (!r.ok) { som('nao'); return aviso('Essa peça não abriu agora.', { tipo: 'ruim' }); } som('compra'); reage(id); frase = pick(i.rar === 'lendario' ? DIZ.lendario : DIZ[i.slot] || ['']); le(`${i.nome} no corpo.`); if (!J.s.visto.segura && i.slot !== 'pet' && i.slot !== 'cenario') { visto({ segura: true }); frase = 'Segure o personagem para ver como estava.'; } } else som('clique'); pinta();
  }
  function tira(s) { antes = guarda(); delete posta[s]; som('volta'); sel = null; grava(R.desequipar(J.s, s).save); p.faz('relaxa', 1.2); }
  function troca1(eq, cenario) { antes = guarda(); sel = null; posta = {}; muda({ equip: eq, ...(cenario && { cenario }) }); som('compra'); p.faz('nivel', 1); p.depois('heroi', 1); }
  function compra(i, b) { const q = R.comprar(J.s, i.id); if (!q.ok) { som('nao'); vibra(30); return aviso(comoGanha(i).longo + ' Umas missões resolvem.'); } antes = guarda(); explode(b, undefined, 24, 1); grava(q.save, true); som('compra'); vibra([15, 30, 40]); frase = pick(['Comprei. Sem parcela.', 'Moeda foi feita para isso.']); delete posta[i.slot]; veste(i.id); p.comemora(undefined, 2); pinta(); }
  /* Comparar: enquanto segura, aparece o de antes. Soltou, volta, e dá para ficar com qualquer um dos dois. */
  let vendo = false, rel = 0; function espia(on) { if (on === vendo || on && !mudou() && !emProva()) return; vendo = on; el.classList.toggle('vendo', on); if (on) { vibra(10); som('gira'); const a = emProva() ? J.s.equip : antes.equip; p.veste(J.s.visual, Object.fromEntries(Object.entries(a).filter(([, i]) => meu(i))), petMostrado(a.pet)); barra.hidden = false; troca(barra, h('b.meio.t-3', 'Antes')); } else { if (!emProva()) { escolhendo = true; sel = null; } olha(true); pinta(); } }
  palco.addEventListener('pointerdown', e => { if (e.target.closest('.eu-alto, .eu-rosto') || e.button || !mudou() && !emProva()) return; const x = e.clientX, y = e.clientY, anda = v => { if (Math.hypot(v.clientX - x, v.clientY - y) > 9) solta(); }, solta = () => { clearTimeout(rel); palco.removeEventListener('pointermove', anda); for (const n of ['pointerup', 'pointercancel']) removeEventListener(n, solta); espia(false); }; clearTimeout(rel); rel = setTimeout(() => espia(true), e.target.closest('.eu-ver') ? 0 : 320); palco.addEventListener('pointermove', anda); for (const n of ['pointerup', 'pointercancel']) addEventListener(n, solta); });
  palco.addEventListener('contextmenu', e => e.preventDefault()); ver.onkeydown = e => { if ([' ', 'Enter'].includes(e.key) && !e.repeat) { e.preventDefault(); espia(true); } }; ver.onkeyup = e => { if ([' ', 'Enter'].includes(e.key)) { e.preventDefault(); espia(false); } }; ver.onblur = () => espia(false); ver.onclick = e => { if (!e.detail && !vendo) { espia(true); setTimeout(() => espia(false), 1600); } };   // leitor de tela só sabe clicar
  function fica(velho) { escolhendo = false; som('carimbo'); if (velho && antes) { const a = antes; antes = null; muda({ equip: a.equip, cenario: a.cenario }); } else antes = null; p.faz('joia', 1.2); pinta(); }

  /* ---------- barra da escolha: nome, uma frase e uma ação ---------- */
  function escolha() {
    const bt = (t, faz, c = '', at = {}) => h('button.botao.curto' + c, { onclick: faz, ...at }, t), meio = (t, s) => h('span.meio', h('b.t-3', t), s && h('span.t-nota', s));
    if (escolhendo && antes) return [h('b.meio.t-3', 'Qual fica?'), bt('O de antes', () => fica(true)), bt('Este', () => fica(false), '.principal')];
    if (casa) { const c = CENAS.find(x => x.id === casa); if (c.nivel <= resumo().nivel) return [meio(c.nome, 'É aqui que você mora agora.')]; return [meio(c.nome, c.nivel - resumo().nivel === 1 ? 'Abre no próximo nível.' : `Abre no nível ${c.nivel}.`), bt('Voltar', () => { casa = null; som('clique'); pinta(); })]; }
    const i = ITEM[sel]; if (!i || i.slot === 'pet' && meu(i.id)) return null;
    if (meu(i.id)) { const fav = J.s.favoritos?.includes(i.id); return [meio(i.nome, emprestado(i.id) ? VENDA ? 'Emprestada enquanto você assinar.' : 'Emprestada por enquanto.' : frase || null), h('button.redondo' + (fav ? '.amado' : ''), { 'aria-label': 'Favorito', 'aria-pressed': !!fav, 'data-foco': 'fav', onclick: () => { grava(K.favorita(J.s, i.id)); som(fav ? 'clique' : 'carinho'); vibra(10); } }, ic(fav ? 'coracaocheio' : 'coracao')), i.slot !== 'cenario' && bt('Tirar', () => tira(i.slot))]; }
    const g = comoGanha(i), chefe = g.tipo === 'chefe' && R.chefeDoMes(J.s, hoje()).id === i.via.id;
    return [meio(i.nome, g.longo), g.tipo === 'loja' ? bt([ic('moeda'), g.curto], e => compra(i, e.currentTarget), g.falta > 0 ? '' : '.principal', { 'aria-label': g.falta > 0 ? `Custa ${g.curto} moedas. ${g.longo}` : `Comprar por ${g.curto} moedas`, 'aria-disabled': g.falta > 0 }) : g.tipo === 'pacote' ? VENDA && bt('Ver coleção', () => vai('loja', { pacote: i.pacote })) : chefe ? bt('Enfrentar', () => abre('extras', 'abreChefe')) : g.tipo === 'conquista' ? bt('Ver medalha', () => abre('extras', 'abreConquista', i.via.id)) : null];
  }

  /* ---------- grade: figura solta, sem caixa. Fundo só na escolhida, visto verde no que está no corpo ---------- */
  const rotulo = i => { const g = comoGanha(i); return h('span.t-mini', g.tipo === 'loja' ? `${g.curto} moedas` : g.tipo === 'chefe' ? 'Em ' + g.curto.toLowerCase() : g.curto); };
  function peca(i, usa) { const m = meu(i.id), estado = usa ? 'no corpo' : m ? 'no armário' : comoGanha(i).longo; return h('li', h('button.peca' + (m ? '' : '.falta'), { 'aria-pressed': sel === i.id || posta[i.slot] === i.id, 'data-foco': 'n' + i.id, 'aria-label': `${i.nome}, ${estado}`, onclick: () => toca(i.id) }, figuraDe(i.id), !m && rotulo(i), usa && h('i.no-corpo', ic('check')))); }
  function roupas() {
    if (grupo === 'looks') return [...looks(), h('div.eu-proximas', daLoja())]; const L = grupo === 'favoritos' ? (J.s.favoritos || []).filter(i => meu(i) && DO_CORPO.concat('pose', 'festa', 'entrada', 'moldura').includes(ITEM[i].slot)).map(i => ITEM[i]) : doSlot(...gruposUteis().find(g => g[0] === grupo)[2]), eq = vestido(); return estante(L, i => peca(i, eq[i.slot] === i.id), 'ul.pecas');
  }
  const pets = () => { const at = vestido().pet; return estante(doSlot('pet'), i => peca(i, at === i.id), 'ul.pecas.bichos'); };
  /* primeiro o que é da pessoa; depois até 4 que estão perto; a lista inteira só para quem pedir */
  function estante(L, li, ul) {
    const tenho = L.filter(i => meu(i.id)), resto = L.filter(i => !meu(i.id)), jogando = proximas(resto, ul.includes('bichos') ? 3 : 4), perto = todas || !tenho.length && !jogando.length ? resto : jogando; return [tenho.length > 0 && h(ul, tenho.map(li)), ...depois(perto.map(li), resto.length, ul)];
  }
  // a Loja é uma linha entre o que é da pessoa e o que falta: o saldo e a porta
  const daLoja = () => h('button.eu-loja', { 'data-foco': 'loja', 'aria-label': `Ver a Loja. Você tem ${num(resumo().moedas)} moedas`, onclick: () => { som('clique'); vai('loja'); } }, ic('moeda'), h('b.numero', num(resumo().moedas)), h('span', 'Ver a Loja'), ic('seta'));
  const depois = (li, total, ul) => [(li.length > 0 || aba === 'roupas') && h('div.eu-proximas', li.length > 0 && h('h2.t-3', todas || li.length === total ? 'Para ganhar' : 'Próximas'), aba === 'roupas' && daLoja()), li.length > 0 && h(ul, li), total > li.length && h('button.botao.texto.largo', { 'data-foco': 'todas', onclick: () => { todas = true; som('clique'); pinta(); } }, `Ver todas (${total})`)];
  function cenarios() {
    const nv = resumo().nivel, at = cenaAtual(), cx = ctxCena(), li = (id, nome, ab, dito, faz) => h('li', h('button.lugarzinho' + (ab ? '' : '.falta'), { 'aria-pressed': (casa || sel || at) === id, 'data-foco': 'c' + id, 'aria-label': `${nome}, ${dito}`, onclick: faz }, vista(id, 150, 104, { hora: cx.hora, mes: cx.mes }), !ab && h('span.t-mini', `Nível ${CENAS.find(c => c.id === id).nivel}`), at === id && h('i.no-corpo', ic('check'))));
    const abertos = CENAS.filter(c => nv >= c.nivel), fechados = CENAS.filter(c => nv < c.nivel), umaCena = c => { const ab = nv >= c.nivel; return li(c.id, c.nome, ab, at === c.id ? 'é onde você mora' : ab ? 'mudar para cá' : `abre no nível ${c.nivel}`, () => { vibra(8); sel = null; if (!ab) { casa = casa === c.id ? null : c.id; som('surpresa'); return pinta(); } const era = casa; casa = era === c.id ? null : c.id; if (at !== c.id) { som('compra'); casa = c.id; muda({ cenario: c.id }); } else { som('clique'); pinta(); } }); }; return [h('ul.lugares', abertos.map(umaCena), ITENS.filter(i => i.slot === 'cenario' && meu(i.id)).map(i => li(i.id, i.nome, true, at === i.id ? 'é onde você mora' : 'mudar para cá', () => toca(i.id)))), ...depois((todas ? fechados : fechados.slice(0, 4)).map(umaCena), fechados.length, 'ul.lugares')];
  }

  /* ---------- Looks: o que ficou um nível abaixo ---------- */
  const leCab = n => { const c = J.s.visto['cabide' + n]; return c && typeof c === 'object' && !Array.isArray(c) ? c : null; }, dono = c => Object.fromEntries(Object.entries(c).filter(([s, id]) => s !== 'cenario' && ITEM[id] && meu(id))), poeCab = (n, c) => { const v = { ...J.s.visto }; if (c) v['cabide' + n] = c; else delete v['cabide' + n]; muda({ visto: v }); }, agora = () => ({ ...J.s.equip, ...(J.s.cenario && { cenario: J.s.cenario }) });
  function batiza(c) { const n = {}; for (const [s, id] of Object.entries(c)) { const i = ITEM[id]; if (i && DO_CORPO.includes(s)) n[i.pacote || i.colecao] = (n[i.pacote || i.colecao] || 0) + 1; } const k = Object.keys(n).sort((a, b) => n[b] - n[a])[0]; return k ? paginas().find(q => q.id === k)?.nome || 'Do meu jeito' : 'Básico'; }
  const igual = (a, b) => JSON.stringify(Object.entries(a).sort()) === JSON.stringify(Object.entries(b).sort());
  function looks() {
    return [h('ul.looks', [1, 2, 3].map(n => { const c = leCab(n), eq = c && dono(c), on = c && igual(eq, dono(J.s.equip)); return h('li', h('button.look', { 'aria-label': c ? `${on ? 'No corpo' : 'Vestir'}: look ${n}, ${batiza(c)}` : `Guardar o visual de agora no lugar ${n}`, 'aria-pressed': !!on, 'data-foco': 'look' + n, onclick: () => { if (!c) { poeCab(n, agora()); som('carimbo'); vibra(12); return aviso('Look guardado.'); } if (!on) troca1(eq, c.cenario && (CENAS.some(q => q.id === c.cenario && q.nivel <= resumo().nivel) || meu(c.cenario)) && c.cenario); } }, c ? retrato(J.s.visual, eq, { corte: [18, 14, 60, 142], esc: 1, luz: LUZ[temaAgora()] }) : h('span.vago', ic('mais')), h('span', c ? batiza(c) : 'Guardar este')), c && h('button.redondo.look-menu', { 'aria-label': `Mudar o look ${n}`, onclick: () => menuLook(n, c) }, ic('ajustes'))); })),
      h('div.lista', h('button.item', { onclick: mistura }, ic('dado'), h('span.meio', h('b.t-3', 'Misturar duas coleções')), ), h('button.item', { onclick: () => album() }, ic('cabide'), h('span.meio', h('b.t-3', 'Coleções')), ic('seta')))];
  }
  function menuLook(n, c) { const f = folha({ titulo: batiza(c), corpo: h('div.lista', h('button.item', { onclick: () => { f.fecha(); poeCab(n, agora()); som('carimbo'); aviso('Trocado pelo visual de agora.', { acao: 'Desfazer', faz: () => poeCab(n, c) }); } }, ic('trocar'), 'Guardar o visual de agora aqui'), h('button.item', { onclick: () => { f.fecha(); poeCab(n, null); som('volta'); aviso('Lugar vazio. As peças seguem no armário.', { acao: 'Desfazer', faz: () => poeCab(n, c) }); } }, ic('lixeira'), 'Esvaziar este lugar')) }); }
  function mistura() {
    const por = {}; for (const i of ITENS) if (DO_CORPO.includes(i.slot) && meu(i.id)) (por[i.pacote || i.colecao] ??= []).push(i); const nomes = Object.fromEntries(paginas().map(q => [q.id, q.nome])), l = Object.keys(por).filter(k => nomes[k]).sort(() => Math.random() - .5); if (!l.length) { som('nao'); return aviso('Ainda falta roupa para misturar.'); }
    const [a, b] = l, eq = { ...J.s.equip }, pool = [...por[a], ...(por[b] || [])].sort(() => Math.random() - .5); for (const s of DO_CORPO) { delete eq[s]; const i = pool.find(i => i.slot === s); if (i && !(s === 'mao' && Math.random() < .4) && !(s === 'cabelo' && eq.cabeca)) eq[s] = i.id; } if (eq.cabeca && eq.cabelo) delete eq.cabelo; troca1(eq); som('dado'); aviso(`${b ? `${nomes[a]} com ${nomes[b]}.` : `Tudo de ${nomes[a]}.`} ${pick(DIZ.mix)}`, { ms: 3600 });
  }
  function album(qual) {
    const P = paginas(), f = folha({ titulo: 'Coleções', corpo: null, classe: 'eu-album', acoes: [] }), tit = t => { f.el.querySelector('h2').textContent = t; };
    const lista = () => { tit('Coleções'); f.troca({ corpo: h('div.lista', P.map(q => { const n = q.itens.filter(i => meu(i.id)).length; return h('button.item', { 'data-foco': 'q' + q.id, onclick: () => { som('clique'); uma(q); } }, h('span.meio', h('b.t-3', q.nome)), h('span.t-nota.numero', n === q.itens.length ? 'Completa' : `${n} de ${q.itens.length}`), ic('seta')); })), acoes: null }); };
    const uma = q => { const tenho = q.itens.filter(i => meu(i.id)), vest = tenho.filter(i => DO_CORPO.includes(i.slot)), eq = vestido(); tit(q.nome); f.troca({ corpo: h('ul.pecas', q.itens.map(i => { const li = peca(i, eq[i.slot] === i.id); li.firstChild.addEventListener('click', () => { f.fecha(); abreEm(i.slot); pinta(true); mostraSel(); }); return li; })), acoes: [vest.length > 1 && h('button.botao.principal.largo', { onclick: () => { const e = { ...J.s.equip }, foi = new Set(); for (const s of DO_CORPO) delete e[s]; for (const i of vest) if (!foi.has(i.slot)) { foi.add(i.slot); e[i.slot] = i.id; } f.fecha(); troca1(e); } }, 'Vestir o conjunto'), VENDA && q.pacote && !tem(q.id) && h('button.botao.largo', { onclick: () => { f.fecha(); vai('loja', { pacote: q.id }); } }, 'Ver na loja'), h('button.botao.texto.largo', { onclick: () => { som('clique'); lista(); } }, 'Outras coleções')].filter(Boolean) }); f.corpo.scrollTop = 0; };
    const q = P.find(x => x.id === qual); q ? uma(q) : lista();
  }

  /* ---------- desenho ---------- */
  const falhou = e => { console.error(e); aviso('Isso não abriu. Tente de novo.', { tipo: 'ruim' }); };
  function alto() {
    const r = resumo(), b = (i, t, faz) => h('button.redondo', { 'aria-label': t, onclick: () => { som('clique'); faz(); } }, ic(i)); troca(nome, h('h1.t-2', J.s.nome.split(' ')[0]), h('p.t-nota', `Nível ${r.nivel}`));
    troca(icones, b('compartilhar', 'Compartilhar este visual', () => abre('partilha', 'comp', 'visual')), b('ajustes', 'Ajustes', () => abre('ajustes', 'ajustes')));
  }
  function pinta(volta) {
    if (!viva) return; if (olhado() && aba !== 'cenarios' && !proximas(doSlot(...(aba === 'pets' ? ['pet'] : gruposUteis().find(g => g[0] === grupo)?.[2] || [])).filter(i => !meu(i.id))).some(i => i.id === sel)) todas = true; const fav = (J.s.favoritos || []).some(meu), G = [['looks', 'Looks'], ...(fav ? [['favoritos', 'Favoritos']] : []), ...gruposUteis()]; if (!G.some(g => g[0] === grupo)) grupo = 'cima'; ultima = { aba, grupo }; const y = rol.scrollTop, limpa = trocaAba => { todas = false; sel = null; if (trocaAba) posta = {}; casa = null; escolhendo = false; frase = ''; };
    comFoco(() => {
      troca(abas, ABAS.map(([id, t]) => h('button', { role: 'tab', 'aria-selected': aba === id, tabIndex: aba === id ? 0 : -1, 'data-foco': 'a' + id, onclick: () => { if (aba === id) return; aba = id; limpa(true); som('clique'); pinta(true); }, onkeydown: e => { const v = { ArrowRight: 'nextSibling', ArrowLeft: 'previousSibling' }[e.key], x = v && e.currentTarget[v]; if (x) { x.click(); abas.querySelector('[aria-selected=true]')?.focus(); } } }, t)));
      const vx = fixo.querySelector('.grupos')?.scrollLeft, at = vestido().pet; troca(fixo, aba === 'roupas' ? h('div.grupos', { role: 'group', 'aria-label': 'Parte do corpo' }, G.map(([id, t]) => h('button', { 'aria-pressed': grupo === id, 'data-foco': 'g' + id, onclick: () => { if (grupo === id) return; grupo = id; limpa(); som('clique'); pinta(true); } }, t))) : aba === 'pets' && at ? linhaPet(at) : null);
      const v = fixo.querySelector('.grupos'), a = v?.querySelector('[aria-pressed=true]'); if (v) { v.scrollLeft = vx ?? 0; if (a && (a.offsetLeft < v.scrollLeft + 24 || a.offsetLeft + a.offsetWidth > v.scrollLeft + v.clientWidth - 24)) v.scrollLeft = a.offsetLeft - v.clientWidth / 2 + a.offsetWidth / 2; }
      troca(rol, [{ roupas, pets, cenarios }[aba]()].flat().filter(Boolean)); const b = escolha(); barra.hidden = !b; barra.classList.toggle('falta', !!(casa || olhado())); troca(barra, b || []);
    }); rol.scrollTop = volta ? 0 : y; rosto.hidden = aba !== 'roupas'; olha(); mostraSel(true);
  }
  function mostraSel(so) { const b = rol.querySelector('.peca[aria-pressed=true], .lugarzinho[aria-pressed=true]'); if (!b || !sel && !casa) return; const r = b.getBoundingClientRect(), q = rol.getBoundingClientRect(); if (r.bottom > q.bottom - 4) rol.scrollTop += r.bottom - q.bottom + 12; else if (r.top < q.top) rol.scrollTop -= q.top - r.top + 12; void so; }
  const refaz = () => { alto(); pinta(); };
  if (ITEM[op.item] && (VENDA || !ITEM[op.item].pacote || meu(op.item))) { abreEm(ITEM[op.item].slot); sel = op.item; if (!meu(sel)) posta[ITEM[sel].slot] = sel; } alto(); pinta(true); if (op.aba === 'album') album();
  p.pronto.then(() => { if (!viva) return; tinta(); if (sel && sel === op.item) reage(sel, !meu(sel)); });
  return { refaz, p, toca, album, fim() { viva = false; clearTimeout(rel); removeEventListener('resize', alt); p.fim(); } };
});
