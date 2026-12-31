
import { J, h, ic, hoje, grava, petAtual, sinaliza, tarde } from './app.js';
import { troca, vibra, le, calmo, noVoltar } from './base.js';
import { chip } from './pecas.js';
import * as V from '../jogo/vinculo.js';
import { som } from './som.js';
import { estilo } from './estilo.js';

 
const DIZ = {
  comer: { '': ['{e} limpou o pote.', 'Crocante. {e} aprova.'], gato: ['{e} comeu com classe.', '{e} deixou um grão. Princípios.'] },
  beber: { '': ['Molhou até o chão.', '{e} bebeu tudo.'], gato: ['{e} bebeu sem molhar o bigode.', 'Um gole por vez. Fino.'] },
  carinho: { '': ['{e} derreteu.', 'Mais um pouquinho, pediu {e}.'], cao: ['A perninha não para.', '{e} virou a barriga.'], gato: ['Motorzinho ligado.', '{e} permitiu. Que honra.'] },
  banho: { '': ['{e} saiu cheirando a novela.', 'Tem espuma até no teto.'], gato: ['{e} vai lembrar disso.', 'Limpo, cheiroso e ofendido.'] },
  escovar: { '': ['{e} ficou um brilho só.', 'Penteado de capa de revista.'], gato: ['Deu para fazer outro gato.', '{e} aprovou o penteado.'] },
  bolinha: { '': ['{e} trouxe de volta!', 'De novo? De novo.'], gato: ['Caçada concluída.', '{e} fingiu que nem queria.'] },
  brincar: { '': ['{e} ganhou. De novo.', 'Você deixou {e} vencer, né?'], gato: ['Bote perfeito.', '{e} venceu por pontos.'] },
  dormir: { '': ['Shhh. {e} sonha com você.', '{e} apagou em três segundos.'], gato: ['Décima soneca do dia.', '{e} encerrou o expediente.'] },
  passear: { '': ['Uma volta e muitas histórias.', '{e} farejou tudo.'], gato: ['{e} inspecionou a casa.', 'Ronda feita. Tudo em ordem.'] },
  foto: { '': ['Olha o passarinho!', '{e} nasceu para isso.'] },
  sentar: { '': ['{e} sentou! Olha isso.'], gato: ['{e} sentou. Coincidência?'] }, pata: { '': ['Prazer em conhecer, {e}.', 'Aperto de pata firme.'] }, girar: { '': ['{e} deu uma pirueta!'] }, deitar: { '': ['{e} deitou e gostou.'] }, rolar: { '': ['Rolou bonito!'] }, pular: { '': ['Que salto!'] }, equilibrar: { '': ['Nem respira. Quase. Foi!'] }, dancar: { '': ['{e} tem ritmo.', 'A pista é de {e}.'] },
};
const OI = { cao: ['{e} já pegou a bolinha.', 'O rabo de {e} não para.'], gato: ['{e} te deu um minuto.', '{e} chegou. Sinta-se escolhido.'], bicho: ['{e} quer brincar.', '{e} veio correndo.'] };
const SOM = { cao: 'latido', gato: 'miau', bicho: 'carinho' }, TOCA = { comer: 'feito', beber: 'agua', banho: 'agua', dormir: 'carinho', foto: 'clique' };

 
export async function brincar({ onde, p, diz, aoFechar }) {
  await estilo('brincar'); const pet = petAtual(); if (!pet) return null; const id = pet.id, esp = V.especie(id), nome = () => petAtual()?.nome || pet.nome; let truques = false, ocupado = false, vivo = true, ult = '';
  const titulo = h('h2.t2', { tabIndex: -1 }), nivel = h('span.br-nivel'), barra = h('i'), corpo = h('div.br-grade'), painel = h('section.brincar', { role: 'dialog', 'aria-label': `Brincar com ${nome()}` }, h('header', h('div.br-quem', titulo, nivel, h('span.br-barra', { 'aria-hidden': 'true' }, barra)), h('button.redondo', { 'aria-label': 'Fechar', 'data-foco': 'br-fecha', onclick: () => { som('clique'); fecha(); } }, ic('fechar'))), corpo), foco = document.activeElement;
  const frase = k => { const L = [...(DIZ[k]?.[esp] ?? []), ...(DIZ[k]?.[''] ?? [])].filter(t => t !== ult); ult = L[Math.floor(Math.random() * L.length)] ?? ''; return (ult || '{e} gostou.').replaceAll('{e}', nome()); };
  function pinta() {
    const v = V.vinculo(J.s, id), foco = corpo.contains(document.activeElement) && document.activeElement.dataset.foco; troca(titulo, h('button.br-nome', { 'data-foco': 'br-nome', 'aria-label': `${nome()}. Mudar o nome`, onclick: () => { som('clique'); tarde(() => import('./pets.js')).then(m => m.mudaNome(id, () => { if (vivo) { pinta(); diz(`${nome()}. Combinou.`, 4200); } }), () => {}); } }, h('span', nome()), ic('editar', 'p'))); nivel.textContent = `${v.titulo}, vínculo ${v.nivel}`; barra.style.transform = `scaleX(${Math.max(.03, v.pct)})`;
    const tecla = (k, n, icone, faz, at = {}) => h('button.br-acao', { 'data-foco': 'br-' + k, onclick: faz, ...at }, h('span.br-ico', ic(icone)), h('span', n));
    corpo.classList.toggle('truques', truques); if (truques) { const prox = V.TRUQUES.find(t => t.nivel > v.nivel); troca(corpo, tecla('volta', 'Voltar', 'voltar', () => { som('clique'); truques = false; pinta(); corpo.querySelector('[data-foco=br-truque]')?.focus({ preventScroll: true }); }), V.TRUQUES.filter(t => t.nivel <= v.nivel).map(t => tecla('t-' + t.id, t.nome, v.truques.includes(t.id) ? 'estrela' : 'mais', () => faz('truque:' + t.id, t.id))), prox && h('p.br-prox', h('b', prox.nome), ` no vínculo ${prox.nivel}`)); }
    else troca(corpo, V.ACOES.map(a => tecla(a.id, a.nome, a.ic, a.id === 'truque' ? () => { som('clique'); truques = true; pinta(); corpo.querySelector('button')?.focus({ preventScroll: true }); } : () => faz(a.id, a.id))), tecla('coisas', 'Coisas', 'caixa', () => { som('clique'); tarde(() => import('./cantinho.js')).then(m => m.cantinho(id, () => { if (vivo) pinta(); }), () => {}); }));
    if (foco) corpo.querySelector(`[data-foco="${foco}"]`)?.focus({ preventScroll: true });
  }
  async function faz(acao, gesto) {
    if (ocupado) return; ocupado = true; vibra(8); const r = V.brinca(J.s, id, acao, hoje()), antes = barra.style.transform; if (r.save !== J.s) grava(r.save, true);
    som(TOCA[gesto] || SOM[esp]); const fim = p.bicho ? p.bicho(gesto, { usa: V.vinculo(J.s, id).usa }) : (p.faz('afago'), null);
    if (r.subiu) { const t = V.tituloDoVinculo(r.subiu), novo = r.novos[0]; som('medalha'); vibra([10, 30, 10]); const x = `Vínculo ${r.subiu}! ${novo ? `${novo.nome}${novo.que === 'truque' ? ', truque novo.' : ' chegou.'}` : `${t}.`}`; diz([x, `Vínculo ${r.subiu}!`], 6500, novo?.que === 'pertence' ? [['Usar', () => { grava(V.poePertence(J.s, id, novo.tipo, novo.id)); som('compra'); }, 'br-usar']] : []); if (V.TITULOS.some(k => k[0] === r.subiu)) sinaliza({ vinculo: r.subiu }); }
    else if (r.foto) diz([`${r.foto.nome} no álbum.`, 'Foto nova no álbum.'], 6000, [['Ver', () => tarde(() => import('./cantinho.js')).then(m => m.cantinho(id, () => {}, 'fotos'), () => {}), 'br-foto']]); else { const conta = acao === 'foto' ? 'pet' : r.estreia && acao.startsWith('truque:') ? 'truque' : ''; diz(frase(gesto), conta ? 6000 : 4600, conta ? [['Mostrar', () => tarde(() => import('./partilha.js')).then(m => m.comp(conta, { pet: { id }, truque: gesto }), () => {}), 'br-mostra', 'Mostrar para alguém']] : []); }
    if (r.estreia || r.subiu >= 20) sinaliza({}); pinta(); if (r.ganhou && !calmo()) { barra.style.transform = antes; void barra.offsetWidth; barra.style.transform = `scaleX(${Math.max(.03, V.vinculo(J.s, id).pct)})`; painel.classList.remove('ganhou'); void painel.offsetWidth; painel.classList.add('ganhou'); }
    
    await Promise.race([Promise.resolve(fim).catch(() => {}), new Promise(ok => setTimeout(ok, 700))]); ocupado = false;
  }
  function fecha(calado) { if (!vivo) return; vivo = false; solta(); painel.inert = true; painel.classList.add('saindo'); onde.classList.remove('brincando'); for (const e of onde.children) if (e !== painel) e.inert = false; setTimeout(() => painel.remove(), calmo() ? 0 : 240); if (!calado && foco?.isConnected) foco.focus({ preventScroll: true }); aoFechar?.(); }
  painel.addEventListener('keydown', e => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); fecha(); } });
  const solta = noVoltar(() => fecha()); for (const e of onde.children) e.inert = true; onde.classList.add('brincando'); onde.append(painel); pinta(); diz(OI[esp][Math.floor(Math.random() * 2)].replaceAll('{e}', nome()), 5200); titulo.focus({ preventScroll: true }); le(`Brincar com ${nome()}. ${nivel.textContent}.`); return { fecha, el: painel, pinta };
}
