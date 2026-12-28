// Início: a pessoa no mundo dela e uma pergunta só, com seis respostas de um toque. O resto mora em Outra atividade (outra.js).
import { J, grava, visto, registra, h, ic, contexto, ctxCena, resumo, hoje, R, M, K, ITEM, num, conclui, sinais, alvoMeta, alvoHoje, premios, sinaliza, vai, abre, cenaAtual, vestido, petAtual, aoMudar, temJanela } from './app.js';
import { troca, figura, vibra, aviso, le, calmo, corDoTopo, letraGrande } from './base.js';
import { painel, foraDoPainel, avulsa, figuraDe } from '../jogo/atalhos.js';
import { proximoPasso, pequena, naoHoje, achadoNovo, amanhaTem, conversa } from '../jogo/ciclo.js';
import { carregaTextos, temTextos } from '../jogo/textos.js';
import { Palco } from './palco.js';
import { som } from './som.js';

/** Uma fala do momento, marcada como já dita. cabe = tamanho máximo. '' se os textos ainda não chegaram */
export function fala(gatilho, n = 0, cabe = 999) { if (!temTextos()) return ''; const c = contexto(); let t = ''; for (let i = 0; i < 14 && (!t || t.length > cabe); i++) t = M.fala(c, J.s, gatilho, n + i); if (!t || t.length > cabe) return ''; visto({ falas: [...(J.s.visto.falas || []), t].slice(-20) }); return t; }
const RESERVA = { madrugada: 'Ainda de pé? Eu também.', manha: 'Um passo de cada vez hoje.', tarde: 'Dia bom pra cuidar de você.', noite: 'O que deu, deu. E valeu.' }, OI = { madrugada: 'Boa madrugada', manha: 'Bom dia', tarde: 'Boa tarde', noite: 'Boa noite' };
const outra = () => import('./outra.js'), folhas = () => import('./passo.js');

registra('inicio', (el, op = {}) => {
  let ctx = contexto(), ocupada = false, cutucou = 0, falando = false, mexeu = {}, ult = Date.now(), relF, relN, vale = true, ms = [], seis = [], px = null, papo = null, mexido = false, fila = [], relR;
  /* ---------- montagem: tudo nasce uma vez e só muda de estado ---------- */
  const oi = h('h1.t-1'), frase = h('p.frase'), rot = h('span'), barra = h('i'), nivel = h('button.nivel', { onclick: () => { som('clique'); vai('armario'); } }, rot, h('span.barra', barra)), grande = letraGrande(), alto = [h('div.ola', oi, frase), nivel], cena = h('section.inicio-cena', { 'aria-label': 'Seu personagem' }, !grande && alto);
  const atos = painel(J.s, hoje(), []).map(a => h('button.atalho', { 'data-foco': a.id, onclick: () => toca(a.id) }, h('span.base', figura(a.figura), ic('check')), h('span', a.nome))), mais = h('small.t-mini'), bt = h('button.outra', { 'data-foco': 'outra', onclick: () => { som('clique'); outra().then(m => m.outraAtividade(faz)); } }, ic('mais'), 'Outra atividade', mais);
  // o próximo passo: a meta que faz sentido agora, com o botão de marcar à mão
  const pFig = h('span.passo-fig'), pNome = h('span.t-3'), pNota = h('span.t-nota'), pMarca = h('button.marcar', { 'data-foco': 'passo-marca', onclick: () => px && pMarca.getAttribute('aria-pressed') !== 'true' && faz(alvoPasso(), null, pMarca) }, ic('check')), passo = h('div.passo', { hidden: true }, h('button.meio', { 'data-foco': 'passo', onclick: () => { som('clique'); ult = Date.now(); const q = px; folhas().then(m => m.abrePasso(q, faz)); } }, pFig, h('span', pNota, pNome)), pMarca), alvoPasso = () => ({ ...alvoMeta(px.meta), ...(pequena(J.s, hoje()) && { leve: true }) });
  const pede = h('h2.t-2'); el.append(...(grande ? [h('header.alto', alto)] : []), cena, h('section.fazer', passo, pede, h('div.atalhos', atos), bt));
  const p = new Palco(cena, { cena: cenaAtual(), ctx: ctxCena(), topo: grande ? 12 : innerHeight < 620 ? 62 : 65, ...(innerHeight < 620 && !grande && { chao: 22 }), cheio: innerHeight < 720 || devicePixelRatio < 1.5 ? .72 : .56, visual: J.s.visual, equip: vestido(), pet: petAtual(), gira: true, acessivel: true, toque }), topo = () => corDoTopo(p.corTopo()); p.aoMontar = topo;

  /* ---------- mundo ---------- */
  function mundo() {
    if (ocupada) return; ctx = contexto(); p.muda(cenaAtual(), ctxCena()); const a = p.animo = M.animo(ctx), eq = { ...vestido() };
    if (a.roupa === 'oculos' && !eq.rosto && ITEM.oculossol) eq.rosto = 'oculossol'; if (a.roupa === 'casaco' && !eq.torso && ITEM.moletom) eq.torso = 'moletom';
    const g = JSON.stringify([J.s.visual, eq, petAtual()]); if (g !== p.quemE) { p.quemE = g; p.veste(J.s.visual, eq, petAtual()); }
  }
  const cabe = () => cena.clientHeight < 360 ? 36 : 66;
  /** Uma linha só, embaixo da saudação: fala, novidade ou resposta ao toque. ms = tempo até voltar ao normal */
  function diz(t, tempo = 5200) { if (!t || !el.isConnected) return; clearTimeout(relF); falando = true; troca(frase, h('span', { role: 'status' }, t)); relF = setTimeout(linha, tempo); }
  let dela = ''; function linha() { if (!el.isConnected) return; clearTimeout(relF); falando = false; const n = novidade(); troca(frase, n ? h('button', { 'data-foco': 'novidade', onclick: () => { som('clique'); n.faz(); } }, n.texto, ic('seta')) : h('span', dela ||= !J.s.eventos.length ? px?.cedo ? 'Já fez algo por você hoje? Vale.' : 'Comece pequeno. Já vale.' : fala(R.emFerias(J.s, hoje()) ? 'semmissao' : 'oi', 0, cabe()) || RESERVA[ctx.periodo])); }
  // o que merece um toque entra no lugar da frase, um por vez: medalha, surpresa, chefe quase no chão, prêmio quase na mão
  function novidade() {
    const dia = hoje(); if (achadoNovo(J.s, dia)) return { texto: `${petAtual()?.nome || 'Seu pet'} achou uma coisa`, faz: () => folhas().then(m => m.mostraAchado()) }; if (papo) return { texto: 'Como foi sua semana?', faz: () => folhas().then(m => { if (papo) m.conversaDaSemana(papo); papo = null; }) }; const novas = J.s.visto.novas || [], q = novas.length && R.CONQUISTAS.find(x => x.id === novas.at(-1)); if (q) return { texto: novas.length > 1 ? `${novas.length} medalhas novas` : `Medalha: ${q.nome}`, faz: () => abre('medalhas', 'conquistas') };
    if (!J.s.visto.agenda && J.s.metas.length && resumo().diasAtivos >= 2) return { texto: 'Quer um lembrete?', faz: () => folhas().then(m => m.lembrete()) };
    if (R.emFerias(J.s, dia)) return { texto: 'De férias, com razão', faz: () => abre('ajustes', 'ferias') };
    const sp = temTextos() && M.surpresa(ctx, J.s); if (sp && !J.s.eventos.some(e => e.id === `${dia}:${sp.id}`) && J.s.visto.naoSp !== dia + sp.id) return { texto: 'Uma ideia só de hoje', faz: () => outra().then(m => m.outraAtividade(faz)) };
    const c = R.chefeDoMes(J.s, dia), vida = c.vida - c.golpes; if (!c.venceu && vida > 0 && vida <= 3) return { texto: vida === 1 ? 'Falta um golpe pro chefe' : `Faltam ${vida} golpes pro chefe`, faz: () => abre('chefe', 'abreChefe') };
    const x = R.proximaRecompensa(J.s); if (x?.item && x.pct >= .92 && J.s.visto.premio !== x.item.id) return { texto: 'Tem peça quase sua', faz: () => { visto({ premio: x.item.id }); vai('armario', { item: x.item.id }); } }; return null;
  }

  /* ---------- toque na cena ---------- */
  function toque(q) {
    ult = Date.now(); if (q.eu) {
      cutucou++; vibra(8); som('oi'); const a = cutucou === 20 ? 'Vinte. Vou precisar de um crachá.' : cutucou % 6 === 0 ? 'Ei! Já entendi, já entendi.' : null;
      p.faz(a ? 'pulo' : q.alto ? ['joia', 'aceno', 'pensa'][cutucou % 3] : ['aceno', 'danca', 'paz', 'heroi', 'festa', 'toca'][cutucou % 6], undefined, a ? 'surpresa' : undefined); diz(a || fala('toque', cutucou, cabe())); if (cutucou === 20) sinaliza({ cutucada: 20 });
    } else if (q.pet) { som(/gat|fita/.test(q.pet) ? 'miau' : /caramelo|supino/.test(q.pet) ? 'latido' : 'carinho'); vibra(10); }
    else if (q.id) {
      som('acende'); vibra(6); mexeu = q.id === mexeu.id ? { id: q.id, n: mexeu.n + 1 } : { id: q.id, n: 1 }; if (!J.s.visto['cena:' + q.id]) visto({ ['cena:' + q.id]: hoje() });
      // o segredo do quarto: insistir cinco vezes na mesma coisa
      if (mexeu.n === 5 && /^quarto/.test(cenaAtual()) && !J.s.conquistas?.segredoquarto) { diz('Tinha dois reais aqui atrás!'); sinaliza({ achouSegredo: true, cena: cenaAtual() }); } else diz(q.fala);
    }
  }

  /* ---------- concluir ---------- */
  function toca(id) {
    const a = seis.find(x => x.id === id), b = atos[seis.indexOf(a)]; if (ocupada && a.estado === 'feito') return; if (a.estado === 'feito' || a.pendentes.length > 1) { som('clique'); outra().then(m => a.estado === 'feito' ? m.detalhe(a, faz) : m.qualDelas(a, faz)); return; }
    faz(a.pendentes.length ? alvoHoje(a.pendentes[0].meta) : avulsa(a), b);
  }
  /** Conclui e mostra: verde, reação, barra. Devolve o que as regras responderam. */
  function faz(alvo, b, marca) {
    ult = Date.now(); const antes = resumo(), nome = alvo.nome || J.s.metas.find(m => m.id === alvo.id)?.nome, r = conclui({ ...alvo, sinais: sinais() });
    if (!r.evento || r.motivo) { ocupada || monta(); aviso(r.motivo === 'repetida' ? 'Essa já está na conta de hoje.' : 'Essa não deu para registrar agora.', { tipo: 'ruim' }); return r; }
    // quem anota o dia todo de uma vez toca rápido: tudo entra na hora e a reação é uma só, no fim
    fila.push(r); const dep = resumo(), xpJa = r.ganhos.xp, xp = fila.reduce((n, x) => n + x.ganhos.xp, 0), subiu = fila.some(x => x.subiu.length), tudo = fila.some(x => x.ganhos.diaCompleto), tag = r.evento.tag; if (marca) marca.setAttribute('aria-pressed', 'true'); pinta(!!marca || pMarca.getAttribute('aria-pressed') === 'true'); ocupada = true; som('feito'); vibra([14, 40, 10]);
    le(`${nome}: feito.${xpJa ? ` Mais ${xpJa} pontos.` : ''}`);
    // uma coisa de cada vez: o verde, a barra, e então a pessoa (ou o prêmio, que tem a própria festa)
    setTimeout(() => { if (!el.isConnected) return; barra.style.width = (subiu ? 100 : dep.pct * 100) + '%'; if (xpJa) { som(dep.moedas > antes.moedas ? 'moeda' : 'xp'); rot.textContent = `+${num(xp)} XP`; clearTimeout(relN); relN = setTimeout(() => el.isConnected && placar(), 2200); } if (tudo) som('completo'); }, 260);
    clearTimeout(relR); relR = setTimeout(() => {
      const rs = fila; fila = []; ocupada = false; if (!el.isConnected) return; pinta(); const pr = rs.flatMap(x => x.recompensas), ns = rs.flatMap(x => x.subiu), mf = rs.find(x => x.metaFeita)?.metaFeita; if (pr.length || ns.length || mf) { premios(pr, ns, mf); return; } if (chegaPet()) return;
      if (tag === 'treino' && !p.eq.festa) { p.faz('malha', 1.6); p.depois('vitoria', 1.3); } else if (tag === 'livro' && !p.eq.festa) { p.faz('le', 1.8, 'sorri'); p.depois('joia', 1); } else p.comemora(tudo ? 'danca2' : undefined, tudo ? 2.8 : 1.9);
      const t = tudo ? 'diacompleto' : r.ganhos.retorno ? 'retorno' : { boleto: 'boleto', treino: 'treino', livro: 'livro' }[tag] || 'feito'; const fim = !px && amanhaTem(J.s, hoje()); diz(r.evento.q === 0 ? 'Primeiro passo dado. O resto espera.' : fim ? `Por hoje está ótimo. ${petAtual()?.nome || 'Seu pet'} já saiu para achar algo.` : fala(t, 0, cabe()) || 'Anotado. Boa!', fim ? 9000 : 5200);
    }, 880); return r;
  }

  // a primeira vitória traz companhia: a Upa segue a pessoa até em casa, uma vez na vida
  function chegaPet() {
    if (J.s.visto.upa || !J.s.eventos.length || !J.s.inv.includes('caramelo')) return false; grava(K.cuidaPets(J.s, hoje()), true); mundo(); p.faz('festa', 2); setTimeout(() => vale && folhas().then(m => vale && m.chegou()), calmo() ? 0 : 900); return true;
  }

  /* ---------- estado na tela ---------- */
  function placar() { const r = resumo(); rot.textContent = `Nível ${r.nivel}`; barra.style.width = Math.max(3, r.pct * 100) + '%'; nivel.setAttribute('aria-label', `Nível ${r.nivel}, ${r.titulo}. Faltam ${num(r.falta)} pontos. Ver personagem`); }
  function pinta(espera) {
    const fora = naoHoje(J.s, hoje()); ms = R.missoesHoje(J.s, hoje()); if (!espera) pintaPasso(); seis = painel(J.s, hoje(), ms.filter(m => !fora.includes(m.meta.id))); seis.forEach((a, i) => { const b = atos[i]; b.setAttribute('aria-pressed', a.estado === 'feito'); b.classList.toggle('parte', a.estado === 'parte'); b.setAttribute('aria-label', a.nome + (a.estado === 'feito' ? ', feito. Ver detalhes' : a.pendentes.length === 1 ? ': ' + a.pendentes[0].meta.nome : a.pendentes.length ? `: ${a.pendentes.length} metas` : '')); });
    const n = foraDoPainel(ms).filter(m => !m.feita && m.meta.id !== px?.meta.id && !fora.includes(m.meta.id)).length; mais.textContent = n ? `mais ${n} ${n === 1 ? 'meta' : 'metas'}` : ''; pede.textContent = !px && seis.every(a => a.estado === 'feito') ? 'Por hoje está ótimo' : 'O que você fez por você hoje?'; mais.hidden = !n;
  }
  function pintaPasso() {
    const dia = hoje(), antes = px?.meta.id; px = proximoPasso(J.s, dia, ctx.hora, ms); passo.hidden = !px; if (!px) return; const leve = pequena(J.s, dia), nome = leve ? px.nomeLeve : px.meta.nome;
    pMarca.setAttribute('aria-pressed', 'false'); pMarca.setAttribute('aria-label', 'Concluir: ' + nome); troca(pFig, figura(figuraDe(px.meta))); pNome.textContent = nome; pNota.textContent = !J.s.eventos.length ? px.cedo ? `Mais tarde: ${px.momento.nome[0].toLowerCase() + px.momento.nome.slice(1)}` : 'Comece por aqui' : leve ? 'Semana leve' : px.momento?.nome || (px.meta.freq.tipo === 'semana' && px.semana.feitas ? `${px.semana.feitas} de ${px.semana.alvo} na semana` : 'Hoje'); if (antes && antes !== px.meta.id && !calmo()) passo.animate([{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: 260, easing: 'ease-out' });
  }
  function monta() { if (!el.isConnected || ocupada) return; ctx = contexto(); oi.textContent = `${OI[ctx.periodo]}, ${J.s.nome.split(' ')[0]}!`; placar(); pinta(); }

  /* ---------- começo ---------- */
  for (const n of ['pointerdown', 'keydown']) el.addEventListener(n, () => { mexido = true; }, { once: true, passive: true }); const cuidado = K.cuidaPets(J.s, hoje()); if (cuidado !== J.s) grava(cuidado, true); mundo(); monta(); const ret = R.modoRetorno(J.s, hoje());
  Promise.race([carregaTextos().catch(() => {}), new Promise(ok => setTimeout(ok, 900))]).then(() => { if (!vale || falando) return; const t = ret && fala('retorno', 0, cabe()); t ? diz(t, 7000) : linha(); });
  // uma vez por volta e uma vez por semana, depois que a cena assentou: como voltar, ou como foi a semana
  papo = !ret && !R.emFerias(J.s, hoje()) && conversa(J.s, hoje()); if (ret && J.s.visto.volta !== hoje() || papo) setTimeout(() => { if (vale && !temJanela() && !ocupada && !mexido && !document.querySelector('#abre,#cria,#plano,.festa')) folhas().then(m => { if (vale && !temJanela()) if (ret) return m.deVolta(); m.conversaDaSemana(papo); papo = null; }); }, 1600);   // se a pessoa já está mexendo, a folha não atropela: vira uma linha na saudação
  p.pronto.then(() => { if (!vale) return; if (ret) p.faz('aceno', 2); else if (op.chegou) { if (p.eq.entrada || !J.s.eventos.length) p.entra().then(() => vale && !p.fila.length && p.faz('aceno', 1.6)); else { if (!calmo()) p.cv.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: 'ease-out' }); p.faz('aceno', 1.6); } } setTimeout(() => { if (!vale) return; p.aquece(['festa', 'vitoria', 'malha', 'aceno', 'joia']); outra(); import('./festa.js').catch(() => {}); }, 2500); });
  p.aoGesto = () => { if (Date.now() - ult > 80000) { p.faz('soneca', 8); return; } const a = p.animo?.anim; if (['cafe', 'boceja'].includes(a) && Math.random() < .5) p.faz(a, a === 'cafe' ? 4 : 2); };
  const d0 = hoje(); let per = ctx.periodo; const rel = setInterval(() => { if (document.hidden) return; const c = contexto(); if (hoje() !== d0 || c.periodo !== per) { per = c.periodo; if (!temJanela()) vai('inicio', { seco: true }); } else mundo(); }, 60000), tira = aoMudar(q => { if (q === 'clima') mundo(); });
  return { refaz() { mundo(); monta(); if (!falando) linha(); if (!document.querySelector('.festa')) chegaPet(); }, diz, p, fim() { vale = false; if (fila.length) { const rs = fila; fila = []; clearTimeout(relR); const pr = rs.flatMap(x => x.recompensas), ns = rs.flatMap(x => x.subiu), mf = rs.find(x => x.metaFeita)?.metaFeita; if (pr.length || ns.length || mf) setTimeout(() => premios(pr, ns, mf), 300); } clearInterval(rel); clearTimeout(relF); clearTimeout(relN); tira(); p.fim(); } };
});
