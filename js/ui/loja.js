

import { J, R, ITEM, ITENS, registra, vai, grava, veste, vestido, resumo, aoMudar, hoje, agora } from './app.js';
import { h, ic, troca, aviso, vibra, explode, num as numero, le, comFoco } from './base.js';
import { folha, botao, palavra, chip } from './pecas.js';
import { cena, corpo, veste3d, pronta, chegaram } from './palco.js';
import { som } from './som.js';
import { estilo } from './estilo.js';
import { petMostrado, meu, comoGanha } from './armario.js';
import { figura, peca, saldo, moeda, preco, base, luz, gessoAte, LUZ, raridade, sinal } from './arara.js';
import { brilho } from './brilho.js';
import { noMeio, pousada } from './recorte.js';
import { GESSO } from './visuais.js';
import { extenso } from './palavras.js';
import { paraJuntar } from '../jogo/atalhos.js';
import { VENDA } from '../jogo/venda.js';
 
const NAO_VEIO = () => navigator.onLine === false ? 'Essa peça precisa de internet na primeira vez.' : 'Essa peça está demorando a chegar.';
await Promise.all([estilo('pecas'), estilo('arara'), estilo('loja')]);

const TIPOS = [['roupas', 'camiseta', 'Roupas', ['torso', 'pernas', 'pes']], ['cabeca', 'bone', 'Cabeça', ['cabelo', 'cabeca', 'rosto', 'olhos']], ['extras', 'carreira', 'Acessórios', ['pescoco', 'pulso', 'costas', 'mao', 'efeito']], ['pets', 'pata', 'Pets', ['pet']], ['poses', 'camera', 'Poses', ['festa', 'pose', 'entrada', 'moldura']]];
const custa = i => R.PRECO[i.rar], TUDO = ITENS.filter(i => !i.pacote && i.via.tipo === 'loja'), venda = () => TUDO.filter(i => !meu(i.id));
const semana = () => Math.floor((Date.now() - 4 * 864e5) / 6048e5), sorte = (i, k) => (k * 37 + semana() * 11) % 101; let filtro = 'roupas';
 
const daSemana = () => venda().filter(i => !['costas', 'pet', 'festa', 'pose', 'efeito', 'entrada', 'moldura'].includes(i.slot)).map((i, k) => [sorte(i, k), i]).sort((a, b) => a[0] - b[0])[0]?.[1] || venda()[0];
 
const comEla = i => { const e = { ...vestido(), ...(i.slot !== 'pet' && { [i.slot]: i.id }) }; if (i.slot === 'cabelo') delete e.cabeca; return e; };

 
const ONDE = { pet: 'Já vai com você. Mora no seu quarto.', pose: 'É sua. Você já está nela.', festa: 'É sua. Aparece quando você comemora.', entrada: 'É sua. Aparece quando você chega.', moldura: 'É sua. Já está na sua foto.' };

 
const promessa = i => {
  const { falta, hoje: n, dias } = paraJuntar(J.s, hoje(), agora(), custa(i)); if (n) return `${n < 4 ? 'Quase. ' : ''}Mais ${n === 1 ? 'uma atividade' : `${extenso(n)} atividades`} hoje e a mais simples é sua.`;
  return `${falta === 1 ? 'Falta uma moeda' : `Faltam ${numero(falta)} moedas`} para a mais simples. Coisa de ${dias === 1 ? 'mais um dia' : `${extenso(dias).replace('duas', 'dois')} dias`}.`;
};

registra('loja', (el, op = {}) => {
  if (VENDA && op.aba !== 'moedas' && !op.item) { let v, fim = false; import('./vitrine.js').then(m => { if (!fim) v = m.abreVitrine(el, op); }).catch(e => { console.error(e); aviso('A loja não abriu. Tente de novo.', { tipo: 'ruim' }); }); return { refaz: () => v?.refaz(), pausa: x => v?.pausa?.(x), aba: (...a) => v?.aba(...a), fim() { fim = true; v?.fim(); } }; }
  el.classList.add('lj'); let F = null, viva = true, chave = '', nova = null;   
 
  const topo = h('div.topo'), montra = h('div.lj-montra'), estantes = h('div.lj-estantes'); el.append(h('div.lj-topo', topo), h('div.lj-miolo', montra, estantes));

   
  function cartao(i, junta) {
    const m = meu(i.id), falta = custa(i) - resumo().moedas, dizFalta = `${falta === 1 ? 'Falta' : 'Faltam'} ${numero(falta)}`;
    return h('li', peca(i, { toca: prova, classe: '.lj-peca', at: { 'aria-pressed': null, 'data-foco': 'p' + i.id, 'aria-label': `${i.nome}. ${raridade(i)}. ${m ? 'É sua' : `${custa(i)} moedas${falta > 0 ? `. ${dizFalta}` : ''}`}` }, pe: () => m ? h('small.lj-sua', ic('check'), 'É sua') : junta ? h('small.preco.lj-preco', moeda(), dizFalta) : preco(custa(i), '.lj-preco') }));
  }
  const grade = (L, nome, junta) => h('ul.arara.lj-prat' + (junta ? '.lj-junta' : ''), { 'aria-label': nome }, L.map(i => cartao(i, junta))), estante = (titulo, L, nota, junta) => h('section', h('h2.t2', titulo), nota && h('p.nota', nota), grade(L, titulo, junta));

   
  function prova(id) {
    const i = ITEM[id]; if (!i || F) return; nova = null; som('clique'); vibra(8); const pet = i.slot === 'pet', moldura = i.slot === 'moldura', so = pet ? { pet: { id, estagio: 1 }, camera: 'pet' } : { pet: null, camera: 'mesaCorpo' };
    const com = () => comEla(i), limpo = e => { const { pet: _, ...r } = e; return r; }, lugar = h('div.lj-gente' + (pet ? '.com-pet' : '.folga.so'), { 'aria-hidden': 'true', 'data-veste': id }), caixa = h('div.lj-provador', luz(), !moldura && base(), moldura ? figura(id) : lugar);
    let c = null, sem = false, naoVeio = false; const vivo = veste3d(), veste1 = () => { if (!vivo && !moldura) { const a = sem ? vestido()[i.slot] : id; lugar.dataset.veste = sem ? '' : id; return troca(lugar, a && !['festa', 'pose', 'entrada'].includes(i.slot)   ? pousada(figura(a), !ITEM[a].pacote && a) : noMeio(corpo(J.s.visual), .96, 1, { pousa: true })); } if (!c) { lugar.dataset.veste = sem ? '' : id; return; } const e = limpo(sem ? vestido() : com()); c.troca({ equip: e, repouso: sem ? null : e.pose || 'solto', ...(pet && { pet: sem ? petMostrado() || { id, estagio: 1 } : { id, estagio: 1 } }) }); lugar.dataset.veste = sem ? '' : id; lugar.querySelector('.brilho')?.remove(); if (!sem && i.slot === 'efeito') lugar.append(brilho(id)); };
    const pe = h('div.lj-pe'); F = folha({ titulo: i.nome, corpo: pe, classe: 'lj-folha', aoFechar() { F = null; soltaSaldo(); olho.disconnect(); c?.fim(); el.classList.remove('provando'); pinta(); } }); el.classList.add('provando'); const eu = F; F.raiz.prepend(caixa); F.raiz.classList.add('lj-veu'); const olho = new ResizeObserver(() => { caixa.style.bottom = Math.min(eu.el.offsetHeight + 44, innerHeight * .62) + 'px'; }); olho.observe(eu.el);
    
    let veio = null; const sobe = () => { if (moldura || c) return; if (naoVeio && pet) return void troca(lugar, figura(id)); if (pet) troca(lugar); const ja = veio === true && !sem; c = cena(lugar, { quarto: false, visual: J.s.visual, equip: limpo(ja ? com() : vestido()), repouso: ja ? com().pose || 'solto' : null, hora: LUZ, ...so }); if (!pet) gessoAte(lugar, c); else if (sem) veste1(); lugar.dataset.veste = ja ? id : ''; if (ja && i.slot === 'efeito') lugar.append(brilho(id)); c.pronto.then(() => { if (F === eu && (i.slot === 'festa' || pet)) c.faz(pet ? 'afago' : 'festa'); }); };
    const busca = async () => { const faltou = naoVeio; veio = await pronta(id); if (F !== eu) return; naoVeio = !veio; if (naoVeio) sem = true; else if (faltou) sem = false;     if (c) veste1(); else sobe(); linhas(); le(naoVeio ? NAO_VEIO() : `${i.nome}, vestida para provar.`); };
    if (!vivo) { lugar.classList.add('so-peca'); lugar.dataset.slot = i.slot; veste1(); } else if (!moldura) { busca(); setTimeout(() => F === eu && sobe(), 200); }
    const linhas = () => {
      const m = meu(id), usa = vestido()[i.slot] === id, falta = custa(i) - resumo().moedas, g = comoGanha(i), compara = !naoVeio && !moldura && !(pet && !petMostrado()) && !usa && chip([ic('comparar'), 'Antes'], () => { sem = !sem; som('gira'); veste1(); linhas(); le(sem ? 'Como estava antes.' : `Com ${i.nome}.`); }, '.palavra', { 'data-foco': 'antes', 'aria-pressed': String(sem), 'aria-label': 'Ver como estava antes' }), olhando = () => palavra('Só estava olhando', () => { som('fecha'); eu.fecha(); }, { 'data-foco': 'olhando' });
      if (naoVeio) return void comFoco(() => troca(pe, h('p.lj-diz', { role: 'status' }, `${NAO_VEIO()} Nada foi cobrado.`), botao('Tentar de novo', async e => { const b = e.currentTarget; som('clique'); b.setAttribute('aria-busy', 'true'); await busca(); b.removeAttribute('aria-busy'); }, '', { 'data-foco': 'leva' }), olhando()));
      comFoco(() => troca(pe, h('div.lj-linha', h('p.lj-diz', m ? usa ? 'É sua, e está com você.' : 'É sua. Está no armário.' : i.via.tipo !== 'loja' ? g.longo : falta > 0 ? `${raridade(i)}. Custa ${numero(custa(i))} moedas e você tem ${numero(resumo().moedas)}.` : `${raridade(i)}. ${falta === 0 ? 'Dá certinho.' : `Sobram ${numero(-falta)}.`}`), compara),
        m ? botao(usa ? 'Tirar' : pet ? 'Levar junto' : 'Vestir', async e => { if (!usa && !await chegaram(id, e.currentTarget)) return; if (usa) { grava(R.desequipar(J.s, i.slot).save); som('volta'); } else { veste(id); som('compra'); } eu.fecha(); }, usa ? '.segundo' : '', { 'data-foco': 'leva' }) : i.via.tipo !== 'loja' ? h('p.botao.falta', sinal(g.tipo), g.curto) : falta > 0 ? h('p.botao.falta', falta === 1 ? 'Falta ' : 'Faltam ', numero(falta), falta === 1 ? ' moeda' : ' moedas') : botao(['Levar', h('span.eu-preco', moeda(), numero(custa(i)))], e => leva(e.currentTarget), '', { 'data-foco': 'leva', 'aria-label': `Levar por ${numero(custa(i))} moedas` }),
        olhando()));
    };
    
    let tinha = resumo().moedas; const soltaSaldo = aoMudar(() => { const tem = resumo().moedas; if (F === eu && tem !== tinha && !meu(id)) linhas(); tinha = tem; });
    const leva = async b => { if (!await chegaram(id, b) || F !== eu || meu(id)) return; const q = R.comprar(J.s, id); if (!q.ok) { som('nao'); return aviso(q.motivo); } explode(b, undefined, 30, 1.1); sem = false; grava(q.save, true); veste(id); som('compra'); vibra([15, 30, 40]); veste1(); c?.faz(pet ? 'afago' : 'festa'); nova = id;
      const t0 = performance.now(), calma = f => e => { if (e.timeStamp - t0 > 500) f(); };   
      comFoco(() => troca(pe, h('p.lj-diz', { role: 'status' }, ONDE[i.slot] || 'É sua. Já está no corpo.'), botao('Ver em você', calma(() => { som('clique'); eu.fecha('mudo'); vai('personagem', { item: id }); }), '', { 'data-foco': 'leva' }), palavra('Seguir na loja', calma(() => { som('fecha'); eu.fecha(); }), { 'data-foco': 'olhando' }))); };
    linhas(); if (!vivo || moldura) le(`${i.nome}, vestida para provar.`);
  }

   
  function pinta() {
    if (!viva) return; const r = resumo(), k = JSON.stringify([r.moedas, J.s.inv.length, J.s.visual, vestido(), filtro, nova]); if (k === chave) return; chave = k;
    const V = venda(), cabe = V.filter(i => custa(i) <= r.moedas).sort((a, b) => sorte(a, TUDO.indexOf(a)) - sorte(b, TUDO.indexOf(b))), longe = V.filter(i => custa(i) > r.moedas).sort((a, b) => custa(a) - custa(b) || sorte(a, TUDO.indexOf(a)) - sorte(b, TUDO.indexOf(b))), d = daSemana(), outros = l => l.filter(i => i !== d);
    comFoco(() => {
      troca(topo, h('button.redondo', { 'aria-label': 'Voltar para Personagem', 'data-foco': 'volta', onclick: () => { som('clique'); vai('armario'); } }, ic('voltar')), h('h1.t2', 'Loja'), saldo(r.moedas));
      const n = nova && ITEM[nova]; if (montra.dataset.de !== k) { montra.dataset.de = k; const { pet, ...eq } = d && !n ? comEla(d) : vestido(), palco = (...f) => h('span.lj-modelo', { 'aria-hidden': 'true', ...((n || d) && { 'data-veste': (n || d).id }) }, base(), ...f), gente = () => corpo(J.s.visual, eq, { pose: 'solto' }); troca(montra, luz(), n ? h('button.lj-chamada', { 'data-foco': 'semana', 'aria-label': `${n.nome}, agora é sua. Ver em você`, onclick: () => { som('clique'); vai('personagem', { item: n.id }); } }, palco(n.slot === 'pet' || !veste3d() ? h('span.lj-so', { 'data-slot': n.slot }, pousada(figura(n.id), !veste3d() && !n.pacote && n.id)) : gente()), h('span.lj-da', h('span.nota', n.slot === 'pet' ? 'Vai com você' : 'Agora é sua'), h('span.t1', n.nome), h('span.botao.menor', 'Ver em você'))) : d ? h('button.lj-chamada', { 'data-peca': d.id, 'data-foco': 'semana', 'aria-label': `Da semana: ${d.nome}, ${custa(d)} moedas. Provar`, onclick: () => prova(d.id) }, palco(veste3d() ? [h('img.lj-gesso', { src: GESSO, alt: '', width: 780, height: 860, decoding: 'async' }), gente()] : h('span.lj-so', { 'data-slot': d.slot }, pousada(figura(d.id), !d.pacote && d.id))), h('span.lj-da', h('span.nota', 'Da semana'), h('span.t1', d.nome), preco(custa(d), '.lj-preco'), h('span.botao.menor', 'Provar'))) : h('div.lj-chamada', palco(gente()), h('span.lj-da', h('span.t1', 'Você já tem tudo daqui.'), h('span.nota', 'O armário agradece.')))); }
      const grupo = TIPOS.find(t => t[0] === filtro), doTipo = TUDO.filter(i => grupo[3].includes(i.slot)).sort((a, b) => meu(a.id) - meu(b.id) || custa(a) - custa(b));
      troca(estantes, outros(cabe).length > 0 && estante('Cabe no bolso', outros(cabe).slice(0, 6)), longe.length > 0 && estante('Vale juntar', outros(longe).slice(0, 6), !cabe.length && promessa(longe[0]), true),
        h('section', h('h2.t2', 'A loja inteira'), h('div.tipos.lj-tipos', { role: 'group', 'aria-label': 'Mostrar' }, TIPOS.map(([id, icone, nome]) => h('button', { 'aria-pressed': String(filtro === id), 'data-foco': 't' + id, onclick: () => { if (filtro === id) return; filtro = id; som('clique'); vibra(6); pinta(); } }, h('span.tipo', ic(icone)), h('span', nome)))), grade(doTipo, grupo[2])),
        h('p.nota.lj-fim', 'Moeda se ganha jogando.'), VENDA && palavra('Coleções completas', () => vai('loja', { aba: 'pacotes' })));
    });
  }
  pinta(); if (op.item && ITEM[op.item] && (VENDA || !ITEM[op.item].pacote)) prova(op.item);
  return { refaz() { if (!F) pinta(); }, prova, fim() { viva = false; F?.fecha('mudo'); } };
});
