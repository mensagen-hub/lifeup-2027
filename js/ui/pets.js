
import { J, K, R, ITEM, grava, muda, veste, vestido, resumo } from './app.js';
import { h, ic, troca, vibra, explode, CORES, aviso, le } from './base.js';
import { folha, botao, chip, selo } from './pecas.js';
import { cena, bicho as figura, veste3d, chegaram } from './palco.js';
import { petMostrado, estagioMostrado, meu, doSlot, comoGanha } from './armario.js';
import { caminho, rotulo, LUZ, comReserva, moeda, arara } from './arara.js';
import { item } from './looks.js';
import * as V from '../jogo/vinculo.js';
import { som } from './som.js';

const bicho = d => comReserva(figura(d), 'pata');
export const TAMANHO = ['Filhote', 'Jovem', 'Grande'];
 
export const proximo = p => p.prox ? `Cresce com mais ${p.falta} ${p.falta === 1 ? 'dia' : 'dias'} em jogo` : 'Já cresceu tudo. Agora é só alegria.';
const mostrado = id => meu(id) ? petMostrado(id) : { id, estagio: 1, nome: ITEM[id].nome.split(',')[0] };

const SEM_BICHO = 'Esse bicho precisa de internet na primeira vez.';
export function pets(T) {
  const L = doSlot('pet'), meus = () => L.filter(i => meu(i.id)); let sel = T.item && ITEM[T.item]?.slot === 'pet' ? T.item : vestido().pet || meus()[0]?.id || L[0].id, chave = '', desenhada = ''; T.item = null;
  const lugar = h('div.eu-pet'), palco = h('div.eu-pet-cena', lugar); T.palco.append(palco);
  
  const parado = () => { const b = h('button.eu-retrato', { onclick: () => carinho() }), poe = o => { if (o.pet) { b.setAttribute('aria-label', `${o.nomePet}, seu pet`); troca(b, bicho(o.pet)); } }; lugar.append(b); poe({ pet: mostrado(sel), nomePet: mostrado(sel).nome }); return { troca: poe, faz() {}, fim() {} }; };
  const p = !veste3d() ? parado() : cena(lugar, { quarto: false, camera: 'pet', visual: J.s.visual, pet: mostrado(sel), nomePet: mostrado(sel).nome, hora: LUZ, toque: () => carinho() });
  function carinho() { if (!meu(sel)) { som('clique'); return p.faz('aceno'); } som('carinho'); vibra(10); p.faz('afago'); pula(); explode(lugar, CORES.carinho, 12, .7); le(`${mostrado(sel).nome} gostou.`); }
  
  const pula = (jeito = 'pula') => { lugar.classList.remove('pula', 'salta'); void lugar.offsetWidth; lugar.classList.add(jeito); }, festeja = () => { pula('salta'); p.faz('afago'); };
  let pedido = 0; async function escolhe(id) { const vez = ++pedido; vibra(8); if (sel === id && (!meu(id) || vestido().pet === id)) return carinho(); if (!await chegaram(id, T.rola.querySelector(`[data-peca="${id}"]`), SEM_BICHO) || vez !== pedido || !T.viva) return; sel = id; if (meu(id) && vestido().pet !== id) { som('compra'); veste(id); le(`${mostrado(id).nome} vai com você.`); } else som(meu(id) ? 'clique' : 'surpresa'); T.pinta(); festeja(); }
  async function compra(i, b) { if (!await chegaram(i.id, b, SEM_BICHO) || !T.viva || meu(i.id)) return; const q = R.comprar(J.s, i.id); if (!q.ok) { som('nao'); return aviso(comoGanha(i).longo); } explode(b, undefined, 24, 1); grava(q.save, true); som('compra'); vibra([15, 30, 40]); veste(i.id); chave = desenhada = ''; T.pinta(); festeja(); }
  function mais() {
    const id = sel, real = K.estadoPet(J.s, id), leva = vestido().pet === id; let f; const e = faz => () => { som('clique'); f.fecha('mudo'); setTimeout(faz, 200); };
    f = folha({ titulo: mostrado(id).nome, quem: bicho(mostrado(id)), corpo: h('div.lista', item('editar', 'Mudar o nome', null, e(() => mudaNome(id, () => T.pinta()))), item('presente', 'Coisas e álbum', `${V.tituloDoVinculo(V.vinculo(J.s, id).nivel)}, vínculo ${V.vinculo(J.s, id).nivel}`, e(() => import('./cantinho.js').then(m => m.cantinho(id, () => T.pinta())))), item('estrela', 'Aprontar', 'O bicho escolhe a arte', e(() => { som('miau'); festeja(); })),
      real.estagio > 1 && item('evolucao', 'Mostrar como', `Agora: ${TAMANHO[estagioMostrado(id) - 1].toLowerCase()}`, e(() => tamanho(id, real.estagio))), leva ? item('casa', 'Deixar em casa', 'Some do quarto até você chamar', e(() => { grava(R.desequipar(J.s, 'pet').save); som('volta'); T.pinta(); })) : item('pata', 'Levar junto', 'Aparece no quarto e no seu perfil', e(() => escolhe(id)))) });
  }
  function tamanho(id, ate) {
    const f = folha({ titulo: 'Mostrar como', corpo: h('ul.eu-looks', TAMANHO.slice(0, ate).map((n, k) => h('li', h('button.opcao', { 'aria-pressed': String(estagioMostrado(id) === k + 1), onclick: () => { const m = { ...J.s.visto.estagioPet }; if (k + 1 === ate) delete m[id]; else m[id] = String(k + 1); f.fecha('mudo'); som('compra'); muda({ visto: { ...J.s.visto, estagioPet: m } }); festeja(); } }, h('span.pend-fig', bicho({ id, estagio: k + 1 })), h('span', n), selo())))) });
  }
  function refaz() {
    const i = ITEM[sel], m = meu(sel), d = mostrado(sel), fora = m && vestido().pet !== sel, r = resumo(), k = JSON.stringify([sel, m, d, fora, r.moedas, vestido().pet]);
    palco.dataset.pet = sel; if (k === chave) return; chave = k; p.troca({ pet: d, nomePet: d.nome, hora: LUZ, visual: J.s.visual }); troca(T.lado, m && !fora && chip([ic('coracao'), 'Carinho'], carinho, '', { 'data-foco': 'carinho', 'aria-label': `Fazer carinho em ${d.nome}` }));
    const real = m && K.estadoPet(J.s, sel), g = !m && comoGanha(i), falta = g && (g.tipo === 'nivel' ? `${g.longo.replace(/\.$/, '')}. Você está no ${r.nivel}.` : g.longo), cabe = g && g.tipo === 'loja' && g.falta <= 0;
    troca(T.barra, h('div.meio', h('h2.t2', d.nome), h('p.nota', m ? fora ? 'Ficou em casa hoje.' : proximo(real) : falta)), fora && botao('Levar junto', () => escolhe(sel), '.menor', { 'data-foco': 'junto' }), cabe && botao(['Levar', h('span.eu-preco', moeda(), g.curto)], e => compra(i, e.currentTarget), '.menor', { 'data-foco': 'junto', 'aria-label': `Levar por ${g.curto} moedas` }),
      m && h('button.redondo', { 'aria-label': `Mais de ${d.nome}`, 'data-foco': 'mais', onclick: () => { som('clique'); mais(); } }, ic('pontos')), m && real.prox && h('span.barra.verde.seca', { 'aria-hidden': 'true', style: `--p:${Math.round(real.pct * 100)}` }, h('span.trilho', h('i'))));
    const kl = JSON.stringify([L.map(x => [meu(x.id), meu(x.id) && mostrado(x.id)])]); if (kl !== desenhada) { desenhada = kl; const y = T.rola.scrollTop, ord = [...meus(), ...L.filter(x => !meu(x.id))]; troca(T.rola, arara(ord.map(x => h('button.opcao.pend' + (meu(x.id) ? '' : '.trancada'), { 'data-peca': x.id, 'data-foco': 'n' + x.id, onclick: () => escolhe(x.id) }, h('span.pend-fig', bicho(mostrado(x.id))), h('span.pend-nome', mostrado(x.id).nome), meu(x.id) ? h('small') : caminho(x), selo())), 'Pets')); T.rola.firstChild.classList.add('eu-bichos'); T.rola.scrollTop = y; }
    for (const b of T.rola.querySelectorAll('.opcao')) { const x = ITEM[b.dataset.peca], u = vestido().pet === x.id; b.setAttribute('aria-pressed', String(sel === x.id)); b.classList.toggle('prova', sel === x.id && !u); b.setAttribute('aria-label', meu(x.id) ? `${mostrado(x.id).nome}${u ? ', vai com você' : ', em casa'}` : rotulo(x)); if (meu(x.id)) b.querySelector('small').textContent = u ? 'Vai com você' : 'Em casa'; }
  }
  return { refaz, fim() { p.fim(); palco.remove(); } };
}
 
export function mudaNome(id, depois) {
  const e = h('input', { value: petMostrado(id).nome, maxLength: 12, autocomplete: 'off', enterKeyHint: 'done', 'aria-label': 'Nome do pet', onkeydown: x => { if (x.key === 'Enter' && !x.isComposing) { x.preventDefault(); guarda(); } } }), guarda = () => { const n = e.value.trim(); if (!n) return e.focus(); som('carimbo'); f.fecha('mudo'); grava(K.batizaPet(J.s, id, n)); depois?.(); };
  const f = folha({ titulo: 'Como ele se chama?', quem: bicho(petMostrado(id)), corpo: h('label.campo', e), acoes: botao('Pronto', guarda), foco: 'input' }); e.select(); return f;
}
