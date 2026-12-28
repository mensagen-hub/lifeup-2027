// Ranking: só gente que a pessoa conhece. Cada link leva nome, visual, nível e dias em jogo; metas nunca. A rota continua se chamando `amigos`.
// Pontos: XP da semana quando todo mundo da lista trouxer (a.xpSemana). Hoje o link traz dias em jogo e nível, então é isso que aparece, e a tela diz o que é.
import { J, R, E, registra, grava, muda, hoje, resumo, num, sinaliza, temNuvem } from './app.js';
import { h, troca, ic, folha, aviso, pergunta, vibra, comFoco } from './base.js';
import { retrato } from './palco.js';
import { Gente } from './gente.js';
import { som } from './som.js';
import { estilo } from './estilo.js';
import { meuLink, mandaLink, comp, zap, copiaLink } from './partilha.js';
await estilo('turma');

const VALE = { '': 'missões', treino: 'treinos', livro: 'leituras', casa: 'tarefas de casa', social: 'encontros' };
const OI = ['Passei aqui só para dizer que meu personagem está de olho no seu.', 'Seu personagem mandou avisar que está com saudade de XP.', 'Fiz a minha de hoje e lembrei de você.', 'Vim entregar um incentivo. Assina aqui.'];
const CONVITE = 'Tô jogando LIFE UP 2027: a gente faz as coisas da vida e o personagem sobe de nível. Entra comigo?';
const dias = n => `${n} ${n === 1 ? 'dia' : 'dias'}`, cara = a => h('span.cara', retrato(a.visual, a.equip, { corte: [24, 38, 48, 48], esc: 1 }));

/** Todo mundo em ordem: [{ eu, id, nome, visual, equip, nivel, pontos, ... }] e o que os pontos são */
export function tabela() {
  const r = resumo(), eu = { eu: true, id: J.s.id, nome: J.s.nome, visual: J.s.visual, equip: J.s.equip, nivel: r.nivel, semana: r.diasSemana }, L = [eu, ...J.s.amigos], xp = J.s.amigos.length > 0 && J.s.amigos.every(a => Number.isFinite(a.xpSemana)); if (xp) eu.xpSemana = R.semanal(J.s, hoje()).xp || 0;
  return { xp, L: L.map(a => ({ ...a, pontos: xp ? a.xpSemana : a.semana })).sort((a, b) => b.pontos - a.pontos || b.nivel - a.nivel || !!b.eu - !!a.eu) };
}
const nuvem = temNuvem() ? { conta: null, social: null } : null;

registra('amigos', el => {
  el.classList.add('turma'); let gente = [], chave = '', viva = true; const topo = h('div.linha.pontas'), podio = h('div.podio'), resto = h('div.turma-resto'); el.append(h('div.pagina', topo, podio, resto));
  function pinta() {
    if (!viva) return; const { xp, L } = tabela(), so = L.length === 1, ds = J.s.desafios || [], quem = a => a.eu ? 'Você' : a.nome.split(' ')[0];
    if (!J.s.conquistas.galera && ds.some(d => E.progressoDesafio(d, J.s).venceu)) setTimeout(() => viva && !J.s.conquistas.galera && sinaliza({ desafioVencido: true }), 600);
    troca(topo, h('div', h('h1.t-1', 'Ranking'), h('p.t-nota', xp ? 'XP desta semana' : 'Dias em jogo nesta semana')), L.length > 3 && h('button.redondo', { 'aria-label': 'Chamar alguém', onclick: chama }, ic('mais')));
    const pontos = a => xp ? `${num(a.pontos)} XP` : dias(a.pontos), k = JSON.stringify(L.slice(0, 3).map(a => [a.id, a.nome, a.visual, a.equip, a.pontos])); if (k !== chave) {
      chave = k; for (const g of gente) g.fim(); gente = []; const lugar = [1, 0, 2].map(n => { const a = L[n]; if (!a) return h('div.lugar.livre', { 'data-n': n + 1, 'aria-hidden': 'true' }, h('span.base')); const boneco = h('span.boneco'), b = h('button.lugar' + (a.eu ? '.eu' : ''), { 'data-n': n + 1, 'data-foco': 'p' + a.id, 'aria-label': `${n + 1}º lugar: ${quem(a)}, ${pontos(a)}, nível ${a.nivel}`, onclick: () => { som('clique'); a.eu ? g.faz(['aceno', 'paz', 'joia'][Math.random() * 3 | 0]) : visita(a.id); } }, boneco, h('span.base', h('b.t-2', n + 1), h('span', quem(a)), h('span.t-nota.numero', pontos(a)))), g = new Gente(boneco, { visual: a.visual, equip: a.equip, topo: 6, pe: 5, maior: 1.5, rotulo: quem(a) }); g.cv.setAttribute('aria-hidden', 'true'); g.cv.removeAttribute('role'); gente.push(g); if (!n) g.pronto.then(() => viva && g.faz('paz', 1.6)); return b; }); troca(podio, lugar);
    }
    comFoco(() => troca(resto,
      so ? h('div.vazio', h('h2.t-2', 'O pódio é todo seu'), h('p', 'Fica melhor com companhia. Suas metas ficam só com você.'), h('button.botao.principal', { onclick: chama }, 'Chamar alguém'), h('button.botao.texto', { onclick: cola }, 'Recebi um link'))
        : L.length < 4 ? h('button.botao.principal.largo.turma-chama', { onclick: chama }, 'Chamar mais gente') : h('ol.lista.turma-lista', { start: 4 }, L.slice(3).map((a, i, _, n = i + 3) => h('li' + (a.eu ? '.eu' : ''), h(a.eu ? 'div.item' : 'button.item', a.eu ? {} : { 'data-foco': 'l' + a.id, onclick: () => { som('clique'); visita(a.id); } }, h('b.posicao.numero', { 'aria-label': `${n + 1}º` }, n + 1), cara(a), h('span.meio', h('b.t-3', a.eu ? 'Você' : a.nome), h('span.t-nota', `Nível ${a.nivel}`)), h('b.numero', pontos(a)))))),
      h('div.lista.turma-mais', ds.map(linhaDesafio), nuvem?.conta?.presentes_novos > 0 && h('button.item', { onclick: presentes }, h('span.meio', h('b.t-3', nuvem.conta.presentes_novos === 1 ? 'Chegou um presente' : `Chegaram ${nuvem.conta.presentes_novos} presentes`)), ic('seta')), !so && !ds.length && h('button.item', { onclick: novoDesafio }, h('span.meio', h('b.t-3', 'Criar um desafio'), h('span.t-nota', 'Todo mundo soma para o mesmo número.')), ic('seta')), !so && ds.length > 0 && h('button.botao.texto', { onclick: novoDesafio }, 'Criar outro desafio')),
      !so && h('p.t-nota.centro', 'Os números chegam com o link de cada pessoa.')));
  }
  function linhaDesafio(d) { const p = E.progressoDesafio(d, J.s); return h('button.item', { 'data-foco': 'd' + d.id, onclick: () => { som('clique'); abreDesafio(d.id); } }, h('span.meio', h('b.t-3', d.nome), h('span.t-nota', p.venceu ? 'Conseguiram!' : hoje() > d.ate ? 'Acabou o prazo. Valeu cada um.' : `${num(p.feito)} de ${num(p.alvo)} ${VALE[d.tag || ''] || 'missões'}`), h('span.barra', { 'aria-hidden': 'true' }, h('i', { style: `width:${Math.round(p.pct * 100)}%` }))), ic('seta')); }

  /* ---------- chamar gente ---------- */
  async function chama() {
    som('clique'); const link = meuLink(), { qr } = await import('./qr.js'), m = qr(link), foi = ok => { if (ok) sinaliza({ convidou: true }); }; let q = null; if (m) { const n = m.length + 6; q = h('canvas.pixel.qr', { width: n, height: n, role: 'img', 'aria-label': 'QR code do seu convite' }); const x = q.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, n, n); x.fillStyle = '#202334'; m.forEach((l, j) => l.forEach((v, i) => v && x.fillRect(i + 3, j + 3, 1, 1))); }
    const cv = nuvem?.conta?.convites, f = folha({ titulo: 'Chamar alguém', corpo: h('div.convite', q, h('p.t-nota', q ? 'É só apontar a câmera. Ou mande o link.' : 'Mande o link. Ele leva seu nome e seu visual.'), cv?.entraram > 0 && h('p.t-nota', cv.entraram === 1 ? 'Uma pessoa já entrou pelo seu convite.' : `${cv.entraram} pessoas já entraram pelo seu convite.`), nuvem?.conta && publico()), acoes: [h('button.botao.principal.largo', { onclick: async () => foi(await mandaLink(CONVITE, link)) }, ic('compartilhar'), 'Mandar o link'), h('div.duas', h('a.botao', { href: zap(`${CONVITE} ${link}`), target: '_blank', rel: 'noopener', onclick: () => foi(true) }, 'WhatsApp'), h('button.botao', { onclick: async () => foi(await copiaLink(link)) }, 'Copiar')), h('button.botao.texto.largo', { onclick: () => { f.fecha(); cola(); } }, 'Recebi um link')] });
  }
  function publico() { const c = nuvem.conta, b = h('button.interruptor', { role: 'switch', 'aria-checked': !!c.publico, 'aria-label': 'Perfil público', onclick: async () => { const v = b.getAttribute('aria-checked') !== 'true'; b.setAttribute('aria-checked', v); try { await nuvem.social.mudarPerfil({ publico: v }); c.publico = v; } catch { b.setAttribute('aria-checked', !v); aviso('Não mudou agora. Tente de novo.', { tipo: 'ruim' }); } } }); return h('div.item', h('span.meio', h('b.t-3', 'Perfil público'), h('span.t-nota', 'Quem tem seu código vê nome, visual e nível.')), b); }
  function cola() {
    const i = h('input.solto', { placeholder: 'Cole o link aqui', 'aria-label': 'Link recebido', autocomplete: 'off', oninput: () => { erro.hidden = true; } }), erro = h('p.turma-erro', { role: 'alert', hidden: true }, 'Esse link não é do jogo ou veio cortado.'), entra = () => { const c = lerConvite(i.value); if (!c) { som('nao'); erro.hidden = false; return i.focus(); } f.fecha(); recebe(c); };
    const f = folha({ titulo: 'Recebi um link', corpo: h('div.secao', i, erro), acoes: h('button.botao.principal.largo', { onclick: entra }, 'Adicionar'), foco: 'input' }); i.onkeydown = e => { if (e.key === 'Enter') entra(); };
  }

  /* ---------- desafio: todo mundo soma, ninguém fica em último ---------- */
  function novoDesafio() {
    som('clique'); const T = [['treino', 'Treinos', 50], ['livro', 'Leituras', 40], ['casa', 'Casa', 40], ['', 'Qualquer missão', 100]]; let t = T[0], prazo = 30, alvo = t[2]; const nome = h('input.solto', { maxLength: 40, value: 'Desafio da galera', 'aria-label': 'Nome do desafio' }), cx = h('div.convida-campos'), op = (L, v, faz) => h('div.opcoes', L.map(([k, n]) => h('button.opcao', { 'aria-pressed': k === v, onclick: () => { som('clique'); faz(k); pinta2(); } }, n)));
    const pinta2 = () => comFoco(() => troca(cx, h('div.secao', h('p.t-3', 'O que vale'), op(T, t[0], k => { t = T.find(x => x[0] === k); alvo = t[2]; })), h('div.secao', h('p.t-3', 'Juntos, quantos?'), h('div.conta-passo', h('button.redondo.cheio', { 'aria-label': 'Menos dez', onclick: () => { alvo = Math.max(10, alvo - 10); pinta2(); } }, ic('menos')), h('output.numerao', { 'aria-live': 'polite' }, alvo), h('button.redondo.cheio', { 'aria-label': 'Mais dez', onclick: () => { alvo = Math.min(1000, alvo + 10); pinta2(); } }, ic('mais')))), h('div.secao', h('p.t-3', 'Em quanto tempo'), op([[7, '7 dias'], [30, '30 dias'], [90, '90 dias']], prazo, k => { prazo = k; })))); pinta2();
    const f = folha({ titulo: 'Novo desafio', corpo: h('div.convida-campos', nome, cx), acoes: h('button.botao.principal.largo', { onclick: () => { const d = E.criaDesafio({ nome: nome.value.trim() || 'Desafio da galera', alvo, tag: t[0] || null, de: hoje(), ate: R.somaDias(hoje(), prazo - 1) }); if (!d) return aviso('Confira o nome do desafio.'); muda({ desafios: [...(J.s.desafios || []), d].slice(-12) }); som('feito'); f.fecha(); abreDesafio(d.id); } }, 'Criar') });
  }
  function abreDesafio(id) {
    const d = J.s.desafios.find(x => x.id === id); if (!d) return; const p = E.progressoDesafio(d, J.s), falta = R.difDias(hoje(), d.ate), so = p.pessoas.length < 2;
    const f = folha({ titulo: d.nome, corpo: h('div.desafio', h('p', h('span.numerao', num(p.feito)), ` de ${num(p.alvo)} ${VALE[d.tag || ''] || 'missões'}`), h('span.barra', { 'aria-hidden': 'true' }, h('i', { style: `width:${Math.round(p.pct * 100)}%` })), h('p.t-nota', p.venceu ? 'Conseguiram. Tem gente que nem acredita.' : falta < 0 ? 'Acabou o prazo. Valeu cada um.' : falta === 0 ? 'Hoje é o último dia.' : `Faltam ${dias(falta)}. Cada pessoa manda o próprio link para somar.`), !so && h('ul.lista', p.pessoas.slice(0, 12).map(q => h('li.item', h('span.meio', q.eu ? 'Você' : q.nome), h('b.numero', num(q.n))))), h('div.linha.centro', h('button.botao.texto.curto', { onclick: () => comp('desafio', { desafio: { nome: d.nome, ...p }, link: meuLink(d), linkQr: meuLink(d, true) }) }, 'Fazer um cartão'), h('button.botao.texto.curto', { onclick: async () => { if (await pergunta('Sair do desafio?', 'Ele some daqui. Seu XP continua seu.', 'Sair')) { f.fecha(); muda({ desafios: J.s.desafios.filter(x => x.id !== d.id) }); } } }, 'Sair'))), acoes: h('button.botao.principal.largo', { onclick: () => mandaLink(so ? `Criei o "${d.nome}" no LIFE UP 2027. Entra e me devolve o seu link.` : `"${d.nome}" no LIFE UP 2027: já somamos ${p.feito} de ${p.alvo}. Entra e me devolve o seu link.`, meuLink(d)) }, ic('compartilhar'), so ? 'Chamar a galera' : 'Mandar o placar') });
  }

  /* ---------- perfil de quem está na turma ---------- */
  const oi = a => { const f = OI[Math.random() * OI.length | 0]; return mandaLink(`${a.nome}, ${f[0].toLowerCase()}${f.slice(1)}`, meuLink()); };
  function visita(id) {
    const a = J.s.amigos.find(x => x.id === id); if (!a) return; const caixa = h('div.perfil-boneco'), sai = async () => { if (await pergunta('Tirar da turma?', `${a.nome} não recebe nenhum aviso.`, 'Tirar')) { f.fecha(); muda({ amigos: J.s.amigos.filter(x => x.id !== a.id) }); } }; let g;
    const f = folha({ titulo: a.nome, corpo: [caixa, h('p.centro.perfil-frase', h('b', `Nível ${a.nivel}`), `, ${R.tituloDe(a.nivel).toLowerCase()}. ${a.semana ? `${dias(a.semana)} em jogo na semana.` : 'Semana de descanso.'}`), h('details.perfil-mais', h('summary.t-nota', 'Mais opções'), h('div.lista', a.codigo && nuvem?.conta && h('button.item', { onclick: () => presenteia(a) }, 'Mandar um presente'), h('button.item', { onclick: sai }, 'Tirar da turma'), a.codigo && nuvem?.social && h('button.item', { onclick: () => denuncia(a) }, 'Denunciar este perfil')))], acoes: h('button.botao.principal.largo', { onclick: () => oi(a) }, 'Mandar um oi'), aoFechar: () => g.fim() });
    g = new Gente(caixa, { visual: a.visual, equip: a.equip, topo: 8, pe: 14, maior: 2, gira: true, rotulo: a.nome, toque: () => { vibra(8); g.faz('joia'); } }); g.pronto.then(() => g.faz('aceno', 1.8));
  }
  const MOTIVO = { nome_ofensivo: 'Nome ofensivo', se_passa_por_alguem: 'Se passa por alguém', assedio: 'Assédio', golpe: 'Golpe', outro: 'Outro motivo' };
  // sem servidor não há a quem avisar: aí o perfil só oferece tirar da turma
  function denuncia(a) {
    const f = folha({ titulo: 'O que aconteceu?', corpo: h('div.lista', nuvem.social.MOTIVOS_DENUNCIA.map(m => h('button.item', { onclick: async () => { f.fecha(); try { await nuvem.social.denunciar(a.codigo, m); aviso('Recebido. Obrigado por avisar.'); } catch (e) { aviso(e.tipo === 'limite' ? 'Já chegaram seus avisos de hoje.' : 'Não foi agora. Tente de novo.', { tipo: 'ruim' }); } } }, MOTIVO[m] || m))) });
  }
  const MIMO = { cafe: 'Café', pastel: 'Pastel', ficha: 'Ficha', planta: 'Planta', trofeu: 'Troféu', fita: 'Fita', meia: 'Meia', abraco: 'Abraço' }, RECADO = { parabens: 'Parabéns!', forca: 'Força aí!', saudade: 'Saudade de você.', bora: 'Bora?', obrigado: 'Obrigado!', orgulho: 'Que orgulho.', feliz2027: 'Feliz 2027!' };
  function presenteia(a) { const f = folha({ titulo: `Para ${a.nome}`, corpo: h('div.opcoes', nuvem.social.PRESENTES.map(t => h('button.opcao', { onclick: async () => { f.fecha(); try { const r = await nuvem.social.presentear(a.codigo, t); aviso(r?.ok === false ? r.motivo === 'ja_mandou' ? 'Hoje já foi um. Amanhã tem mais.' : 'Esse presente não saiu.' : `${MIMO[t]} a caminho.`); } catch { aviso('Não foi agora. Tente de novo.', { tipo: 'ruim' }); } } }, MIMO[t] || t))) }); }
  async function presentes() { try { const L = await nuvem.social.meusPresentes(true); nuvem.conta.presentes_novos = 0; const f = folha({ titulo: 'Presentes', corpo: h('ul.lista', L.slice(0, 20).map(p => h('li.item', h('span.meio', h('b.t-3', MIMO[p.tipo] || p.nome), h('span.t-nota', [p.de?.nome && `De ${p.de.nome}.`, RECADO[p.recado]].filter(Boolean).join(' '))), p.de?.codigo && h('button.botao.curto', { onclick: () => { f.fecha(); presenteia(p.de); } }, 'Retribuir')))), aoFechar: pinta }); } catch { aviso('Os presentes não abriram agora.', { tipo: 'ruim' }); } }
  if (nuvem) Promise.all([import('../nuvem/social.js'), import('../nuvem/conta.js')]).then(async ([s, c]) => { nuvem.social = s; if (!c.conta()) return; nuvem.conta = await c.minhaConta(); pinta(); }).catch(() => {});
  pinta(); return { refaz: pinta, fim() { viva = false; for (const g of gente) g.fim(); } };
});

/* ---------- link que chega ---------- */
const esquece = () => { try { sessionStorage.removeItem('convite'); } catch {} };
export const lerConvite = t => { const m = String(t).match(/#c=([\w-]+)/) || String(t).trim().match(/^([\w-]{10,})$/); return m && E.decodificaConvite(m[1]); };
export function recebe(c) {
  if (c.perfil.id === J.s.id) return aviso('Esse link é o seu mesmo. Mande para outra pessoa.');
  if (c.desafio && hoje() > c.desafio.ate) { c = { ...c, desafio: null }; aviso(`O desafio de ${c.perfil.nome} já terminou. A amizade segue valendo.`); }
  const a = c.perfil, ja = J.s.amigos.some(x => x.id === a.id), caixa = h('div.perfil-boneco'); let g;
  const f = folha({ titulo: ja ? `${a.nome} mandou novidades` : `${a.nome} quer jogar com você`, corpo: [caixa, h('p.centro.perfil-frase', c.desafio ? `"${c.desafio.nome}": juntos, ${num(c.desafio.alvo)} ${VALE[c.desafio.tag || ''] || 'missões'}. ${a.nome} já fez ${num(c.n)}.` : `Nível ${a.nivel}, ${R.tituloDe(a.nivel).toLowerCase()}.`)], aoFechar: () => { esquece(); g.fim(); }, acoes: [h('button.botao.principal.largo', { onclick: () => {
    grava(E.aceitaConvite(J.s, c)); som('feito'); f.fecha(); aviso(ja ? 'Tudo em dia com a sua turma.' : `${a.nome} entrou na sua turma.`, 'Devolver link', () => mandaLink('Entrei! Esse é o meu link:', meuLink(c.desafio && J.s.desafios.find(d => d.id === c.desafio.id)))); sinaliza({ amigo: true });
  } }, ja ? 'Atualizar' : 'Bora'), h('button.botao.texto.largo', { onclick: () => f.fecha() }, 'Agora não')] });
  g = new Gente(caixa, { visual: a.visual, equip: a.equip, topo: 8, pe: 14, maior: 2, gira: true, rotulo: a.nome }); g.pronto.then(() => g.faz('aceno', 2.4));
}
