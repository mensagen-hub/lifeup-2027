// Prova: a pessoa em tela cheia, uma fileira de peças e segurar o dedo para ver como era. Nada daqui vai para o save; ao sair, tudo volta.
import { J, K, ITEM, grava, ctxCena, vestido, petAtual, resumo } from './app.js';
import { h, $, troca, tela, aviso, vibra, calmo, folha, espera, confete, le, aoMudarTema } from './base.js';
import { ic } from './icones.js';
import { PACOTE, SLOTS } from '../arte/catalogo.js';
import { Palco } from './palco.js';
import { pegaPeca } from './vestuario.js';
import { fotoItem } from './foto.js';
import { som } from './som.js';
import { Tela } from '../mundo/tela.js';
import { arteCompleta, situacao, preco, suave, cenaLisa, palcoLiso, lisa, cobre, coracao, compra, vesteTudo, equipDo, repousa, deseja, desejado, CLUBE } from './loja.js';

const NOME = Object.fromEntries(SLOTS), GESTO = ['entrada', 'festa'], FORA = ['pet', 'cenario', 'moldura', 'pose', 'efeito', ...GESTO];
const ZERO = { nivel: 1, missoes: 0, treinos: 0, dias: 0, semana: 0, semanas: 0, chefes: 0, conquistas: 0, paradas: 0 }, CHEIO = { nivel: 50, missoes: 900, treinos: 160, dias: 365, semana: 7, semanas: 52, chefes: 12, conquistas: 40, paradas: 12 };
let aberta = null;
/** op: { item, aoFechar } */
export async function prova(id, op = {}) {
  if (aberta) return; const pac = PACOTE[id], arte = await arteCompleta(id); if (!arte) return aviso('Esse pacote ainda está em produção.'); if (aberta) return;
  const meuPet = petAtual(), cor = () => suave(pac), st = { pac: equipDo(id, {}), meu: {}, fora: new Set(), estagio: 1, pet: true, lugar: true, moldura: null, vez: null, antes: false };
  const c = aberta = cobre('prova', 'Provador: ' + pac.nome, () => { aberta = null; clearTimeout(seg); soltaTema(); p?.fim(); som('fecha'); op.aoFechar?.(); }), { el } = c, palco = h('div.palco'), cantos = h('div.cantos'), baixo = h('div.baixo'); el.append(palco, cantos, baixo); let p, seg = 0, segurou = false;
  const equip = () => { const e = { ...vestido() }; for (const [s, i] of Object.entries(st.pac)) if (!st.fora.has(s)) e[s] = i; for (const [s, i] of Object.entries(st.meu)) if (i) e[s] = i; else delete e[s]; return e; };
  const pet = () => st.pet ? { id: pac.pet, estagio: st.estagio } : meuPet, cena = () => st.lugar ? pac.cena : cenaLisa(palco, cor());
  const atualiza = () => { p.veste(J.s.visual, equip(), pet()); repousa(p, equip().pose); };

  /* ---------- a fileira: tocou, tirou; tocou de novo, voltou ---------- */
  const ligado = i => { const s = ITEM[i].slot; if (s === 'pet') return st.pet; if (s === 'cenario') return st.lugar; if (s === 'moldura') return !!st.moldura; return s in st.meu ? st.meu[s] === i : st.pac[s] === i ? !st.fora.has(s) : !(s in st.pac) || st.fora.has(s) ? vestido()[s] === i : false; };
  async function alterna(i) {
    const { slot: s, nome } = ITEM[i], era = ligado(i); som(era ? 'solta' : 'clique'); vibra(8); st.vez = i;
    if (s === 'pet') st.pet = !era; else if (s === 'cenario') st.lugar = !era; else if (s === 'moldura') st.moldura = era ? null : await pegaPeca(i); else if (pac.itens.includes(i)) { delete st.meu[s]; if (era) st.fora.add(s); else { st.fora.delete(s); st.pac[s] = i; } } else st.meu[s] = era ? null : i;
    if (c.acabou) return; atualiza(); if (s === 'cenario') p.vira(cena(), ctxCena()); if (s === 'moldura') emVolta(); if (!era && !FORA.includes(s)) p.faz('heroi', 1.2); if (!era && s === 'pet') p.animaPet('festa', 1.6); marca(); pintaDita(); le(`${nome}, ${era ? 'tirado' : 'vestido'}`);
  }
  function emVolta() { palco.querySelector('.volta')?.remove(); if (!st.moldura) return; const T = new Tela(Math.ceil(palco.clientWidth / 2), Math.ceil(palco.clientHeight / 2)); try { st.moldura.pinta(T, 0, 0, T.w, T.h, 0); } catch (e) { return console.warn(e); } const v = tela(T); v.classList.add('volta'); palco.append(v); }
  async function toca(q) { vibra(10); st.vez = q === 'nivel' ? null : st.pac[q]; pintaDita(); p.viraPara(0); p.tira = 0; if (q === 'entrada') { som('surpresa'); await p.entra(st.pac.entrada); } else if (q === 'festa') { som('compra'); p.eq = { ...p.eq, festa: st.pac.festa }; await p.comemora(); } else { som('nivel'); confete(40); await p.sobe(resumo().nivel + 1); } }
  const marca = () => { for (const b of baixo.querySelectorAll('.peca[data-id]')) b.setAttribute('aria-pressed', ligado(b.dataset.id)); };
  const peca = i => h('button.peca', { 'data-id': i, 'aria-pressed': ligado(i), 'aria-label': `${ITEM[i].nome}, ${NOME[ITEM[i].slot]}`, onclick: () => alterna(i) }, fotoItem(i, J.s.visual, { lado: 32 })), gesto = (q, nome) => h('button.peca', { 'aria-label': 'Ver: ' + nome, onclick: () => toca(q) }, h('span.sinal', ic(q === 'nivel' ? 'nivel' : 'play')));
  function fila() { const de = s => pac.itens.filter(i => ITEM[i].slot === s), tenho = J.s.inv.filter(i => ITEM[i] && !FORA.includes(ITEM[i].slot) && !pac.itens.includes(i)); return h('div.fila', { role: 'group', 'aria-label': 'Peças' }, pac.itens.filter(i => !FORA.includes(ITEM[i].slot)).map(peca), ['efeito', 'pose', 'pet', 'cenario', 'moldura'].flatMap(de).map(peca), st.pac.entrada && gesto('entrada', ITEM[st.pac.entrada].nome), st.pac.festa && gesto('festa', ITEM[st.pac.festa].nome), gesto('nivel', 'subir de nível'), tenho.length > 0 && h('span.t-mini', 'Do seu armário'), tenho.map(peca)); }

  /* ---------- uma linha só diz o que está em foco e o que dá para fazer com aquilo ---------- */
  const dita = h('div.dita'), pintaDita = () => {
    const i = st.vez, k = ITEM[i], foco = document.activeElement?.dataset?.foco, fav = k && J.s.favoritos?.includes(i); let lado = null;
    if (k?.slot === 'pet' && st.pet) return void (troca(dita, h('div.abas', { role: 'group', 'aria-label': 'Fase do pet' }, ['Filhote', 'Crescido', 'Adulto'].map((n, q) => h('button', { 'aria-pressed': st.estagio === q + 1, 'data-foco': n, onclick: () => { st.estagio = q + 1; som('gira'); atualiza(); p.animaPet('festa', 1.6); pintaDita(); } }, n)))), foco && dita.querySelector(`[data-foco="${foco}"]`)?.focus({ preventScroll: true }));
    if (k?.slot === 'cenario' && st.lugar) lado = h('button.botao.texto', { onclick: () => verCompleto() }, 'Ver completo'); else if (k && !['pet', 'cenario', 'moldura', ...GESTO].includes(k.slot)) lado = h('button.redondo', { 'aria-pressed': !!fav, 'data-foco': 'fav', 'aria-label': (fav ? 'Tirar dos favoritos: ' : 'Favoritar: ') + k.nome, onclick: () => { grava(K.favorita(J.s, i), true); som('carinho'); vibra(10); pintaDita(); } }, ic(fav ? 'coracaocheio' : 'coracao'));
    troca(dita, h('div', h('p.t-3', k?.nome || pac.nome), h('p.t-nota', k ? NOME[k.slot] : 'Segure a tela para ver como era.')), lado); if (foco) dita.querySelector(`[data-foco="${foco}"]`)?.focus({ preventScroll: true });
  };
  async function verCompleto() { if (el.classList.contains('so-cena')) return; som('surpresa'); el.classList.add('so-cena'); le('Assim ele fica no fim do ano'); const a = h('span.etiqueta.agora-antes', 'Assim ele fica no fim do ano'); palco.append(a); await p.vira(pac.cena, ctxCena(CHEIO)); if (c.acabou) return; const fim = () => { clearTimeout(r); c.aoVoltar = null; if (c.acabou) return; el.removeEventListener('click', fim); a.remove(); el.classList.remove('so-cena'); p.vira(cena(), ctxCena()); }, r = setTimeout(fim, 5000); c.aoVoltar = fim; setTimeout(() => c.aoVoltar && el.addEventListener('click', fim), 400); }

  /* ---------- segurar para comparar: no dedo, no mouse ou no botão ---------- */
  function compara(v) { if (st.antes === v || c.acabou) return; st.antes = v; palco.querySelector('.agora-antes')?.remove(); if (v) { vibra(8); p.veste(J.s.visual, vestido(), meuPet); repousa(p, vestido().pose); palco.append(h('span.etiqueta.agora-antes', 'Como era')); } else atualiza(); cantos.querySelector('[data-foco=comparar]').setAttribute('aria-pressed', v); le(v ? 'Como era antes' : 'Com o pacote'); }
  let x0, y0; palco.addEventListener('pointerdown', e => { if (e.button) return; segurou = false; [x0, y0] = [e.clientX, e.clientY]; clearTimeout(seg); seg = setTimeout(() => { segurou = true; compara(true); }, 320); }); palco.addEventListener('pointermove', e => { if (!segurou && Math.hypot(e.clientX - x0, e.clientY - y0) > 9) clearTimeout(seg); }); for (const n of ['pointerup', 'pointercancel', 'pointerleave']) palco.addEventListener(n, () => { clearTimeout(seg); if (segurou) compara(false); }); palco.addEventListener('contextmenu', e => e.preventDefault());

  const pintaCantos = () => { const foco = document.activeElement?.dataset?.foco; troca(cantos, h('button.redondo.cheio.antes', { 'aria-label': 'Sair do provador', onclick: () => c.fecha() }, ic('fechar')), h('button.redondo.cheio', { 'aria-label': 'Ver como era', 'aria-pressed': st.antes, 'data-foco': 'comparar', onclick: () => compara(!st.antes) }, ic('comparar')), h('button.redondo.cheio', { 'aria-label': 'Foto do provador', onclick: async e => { const b = e.currentTarget; b.disabled = true; await foto(); b.disabled = false; } }, ic('compartilhar')), coracao(id, pintaCantos)); if (foco) cantos.querySelector(`[data-foco="${foco}"]`)?.focus({ preventScroll: true }); };
  function pintaBaixo() {
    const s = situacao(id), bt = (cls, t, f) => h('button.botao.passo' + cls, { onclick: f }, t), sai = f => { c.fecha('mudo'); f(); }, nao = bt('', s.meu ? 'Voltar' : 'Agora não', () => c.fecha()), quer = () => desejado(id);
    const sim = s.meu || s.emprestado ? bt('.principal', 'Vestir assim', () => { const l = [...Object.values(equip()), st.pet && pac.pet, st.lugar && pac.cena].filter(Boolean); sai(() => vesteTudo(id, l)); }) : s.vende ? bt('.principal', id === CLUBE ? 'Assinar' : 'Desbloquear', () => sai(() => compra(id))) : bt('', quer() ? 'Na sua lista' : 'Quero este', e => { deseja(id); e.currentTarget.textContent = quer() ? 'Na sua lista' : 'Quero este'; pintaCantos(); });
    troca(baixo, dita, fila(), preco(id, s), h('div.dupla', nao, sim)); pintaDita();
  }

  /* ---------- foto: fundo liso, a pessoa e o nome. O lugar entra no estado inicial, porque progresso é particular ---------- */
  async function foto() {
    const W = 540, H = 676, faixa = 110, d = h('div', { style: `position:absolute;left:0;top:0;width:${W}px;height:${H - faixa}px;visibility:hidden;pointer-events:none` }); let q; $('#jogo').append(d);
    try {
      const k = cor(); q = new Palco(d, { cena: st.lugar ? pac.cena : lisa(k, { x: .46, pet: 60 }), ctx: ctxCena(ZERO), esc: 3, chao: 40, visual: J.s.visual, equip: equip(), pet: pet(), vivo: false }); q.base = p.base; await Promise.race([q.pronto, espera(6000)]); await espera(300); q.pinta(performance.now() / 1000); await document.fonts.ready;
      const g = h('canvas', { width: W * 2, height: H * 2 }), x = g.getContext('2d'), o = d.getBoundingClientRect(); x.scale(2, 2); x.fillStyle = k; x.fillRect(0, 0, W, H); x.imageSmoothingEnabled = false; x.save(); x.beginPath(); x.rect(0, 0, W, H - faixa); x.clip(); for (const v of d.querySelectorAll('canvas')) { const b = v.getBoundingClientRect(); if (b.width) x.drawImage(v, b.left - o.left, b.top - o.top, b.width, b.height); } x.restore();
      if (st.moldura) { const T = new Tela(W / 2, (H - faixa) / 2); st.moldura.pinta(T, 0, 0, T.w, T.h, 0); x.drawImage(tela(T), 0, 0, W, H - faixa); } x.fillStyle = k; x.fillRect(0, H - faixa, W, faixa); x.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--tinta').trim(); x.textAlign = 'center'; x.font = "800 36px 'Nunito Sans', sans-serif"; x.fillText(pac.nome, W / 2, H - 62); x.font = "600 18px 'Nunito Sans', sans-serif"; x.fillText('Provando no LIFE UP 2027', W / 2, H - 30);
      const blob = await new Promise(o => g.toBlob(o)), arq = new File([blob], `lifeup-prova-${id}.png`, { type: 'image/png' }), url = URL.createObjectURL(blob), pode = navigator.canShare?.({ files: [arq] }), baixa = () => { h('a', { href: url, download: arq.name }).click(); aviso('Imagem salva.'); };
      folha({ titulo: 'Foto do provador', corpo: h('img.foto-prova', { src: url, alt: `Seu personagem provando ${pac.nome}` }), aoFechar: () => setTimeout(() => URL.revokeObjectURL(url), 5000), acoes: [pode && h('button.botao.principal.largo', { onclick: async () => { try { await navigator.share({ files: [arq], text: `Provei o ${pac.nome} no LIFE UP 2027. O provador é de graça, o espelho é sincero.` }); } catch (e) { if (e.name !== 'AbortError') baixa(); } } }, ic('compartilhar'), 'Compartilhar'), h('button.botao.largo' + (pode ? '' : '.principal'), { onclick: baixa }, ic('baixar'), 'Baixar imagem')] });
    } catch (e) { console.error(e); aviso('A foto não saiu. Tente de novo.', { tipo: 'ruim' }); } finally { q?.fim(); d.remove(); }
  }

  /* ---------- abre ---------- */
  pintaCantos(); pintaBaixo(); palco.style.background = cor(); const soltaTema = aoMudarTema(() => { palco.style.background = cor(); if (!st.lugar) p.muda(cena(), ctxCena()); });
  if (op.item) { const s = ITEM[op.item].slot; st.vez = GESTO.includes(s) ? null : op.item; if (s in st.pac) st.pac[s] = op.item; if (s === 'moldura') st.moldura = await pegaPeca(op.item); } if (c.acabou) return;
  p = palcoLiso(palco, cor(), { cena: cena(), chao: 28, esc: undefined, topo: 28, equip: equip(), pet: pet(), gira: true, acessivel: true, toque(q) { if (segurou) return; vibra(8); if (q.eu) { som('oi'); p.faz(['danca', 'heroi', 'aceno', 'paz'][Math.random() * 4 | 0]); } else if (q.pet) som('carinho'); else { som('acende'); if (q.fala) aviso(q.fala, { ms: 2800 }); } } }); repousa(p, equip().pose); marca(); pintaDita(); emVolta(); som('folha');
  await Promise.race([p.pronto, espera(3000)]); if (c.acabou) return; const s = ITEM[op.item]?.slot; if (GESTO.includes(s)) toca(s); else if (s === 'pet') p.animaPet('festa', 2.4); else if (!op.item && !calmo() && st.pac.entrada) p.entra(st.pac.entrada);
  baixo.querySelector(`[data-id="${op.item}"]`)?.scrollIntoView({ inline: 'center', block: 'nearest' });
}
