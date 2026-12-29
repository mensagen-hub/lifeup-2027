
import { J, R, E, K, grava, muda, visto, refaz, hoje, sinaliza } from './app.js';
import { h, ic, aviso } from './base.js';
import { botao, palavra, linha, folha } from './pecas.js';
import { jeito } from './palavras.js';
import { eu, vale, cartaz, certeza } from './galera.js';
import { servidor } from './turma.js';
import { som } from './som.js';
import { estilo } from './estilo.js';
import { meuLink, mandaLink, comp } from './partilha.js';
await Promise.all([estilo('turma'), estilo('pecas')]);

const OI = ['Passei aqui só para dizer que meu personagem está de olho no seu.', 'Seu personagem mandou avisar que está com saudade de XP.', 'Fiz a minha de hoje e lembrei de você.', 'Vim entregar um incentivo. Assina aqui.'];
const oi = a => { const f = OI[Math.random() * OI.length | 0]; return mandaLink(`${a.nome}, ${f[0].toLowerCase()}${f.slice(1)}`, meuLink()); };
const esquece = () => { try { sessionStorage.removeItem('convite'); } catch {} };

const nivel = p => [p.nivel, 'nível'], naSemana = p => [p.semana, p.semana === 1 ? 'dia na semana' : 'dias na semana'];

 
export function visita(id) {
  if (!id) { const p = eu(), pets = K.petsDaPessoa(J.s).length, md = Object.keys(J.s.conquistas).length; return cartaz(p, { sob: 'É assim que a turma vê você.', fatos: [nivel(p), naSemana(p), [md, md === 1 ? 'medalha' : 'medalhas'], pets > 0 && [pets, pets === 1 ? 'pet' : 'pets']], pe: botao('Mostrar para alguém', () => comp('visual')) }); }
  const a = J.s.amigos.find(x => x.id === id); if (!a) return; const nuvem = servidor(), ja = J.s.desafios.filter(d => hoje() <= d.ate && d.partes[a.id]?.n > 0).at(-1), n = ja?.partes[a.id].n;
  const j = cartaz(a, { sob: `Está ${jeito(a.nivel)}.`, direita: h('button.redondo.tu-mais', { 'aria-label': 'Mais', onclick: () => { som('clique'); mais(); } }, ic('pontos')), fatos: [nivel(a), naSemana(a), ja && [n, `${vale(ja.tag, n)} no desafio`]], pe: botao('Mandar um oi', () => oi(a)) });
  function mais() {
    const f = folha({ titulo: a.nome, corpo: h('ul.lista', [
      a.codigo && nuvem?.conta && linha('Mandar um presente', { abre: () => { f.fecha('mudo'); presenteia(a, nuvem); }, fim: ic('presente') }),
      linha('Tirar da turma', { nota: `${a.nome} não recebe nenhum aviso.`, abre: async () => { f.fecha('mudo'); if (await certeza('Tirar da turma?', `${a.nome} não recebe nenhum aviso.`, 'Tirar da turma')) { j.fecha(); muda({ amigos: J.s.amigos.filter(x => x.id !== a.id) }); } }, fim: ic('sair') }),
      
      a.codigo && nuvem?.social && linha('Denunciar este perfil', { abre: () => { f.fecha('mudo'); denuncia(a, nuvem); }, fim: ic('info') })].filter(Boolean).map(x => h('li', x))) });
  }
  return j;
}

 
const MOTIVO = { nome_ofensivo: 'Nome ofensivo', se_passa_por_alguem: 'Se passa por alguém', assedio: 'Assédio', golpe: 'Golpe', outro: 'Outro motivo' };
function denuncia(a, nuvem) { const f = folha({ titulo: 'O que aconteceu?', corpo: h('ul.lista', nuvem.social.MOTIVOS_DENUNCIA.map(m => h('li', linha(MOTIVO[m] || m, { abre: async () => { f.fecha(); try { await nuvem.social.denunciar(a.codigo, m); aviso('Recebido. Valeu por avisar.'); } catch (e) { aviso(e.tipo === 'limite' ? 'Já chegaram seus avisos de hoje.' : 'Não foi agora. Tente de novo.', { tipo: 'ruim' }); } } })))) }); }
const MIMO = { cafe: 'Café', pastel: 'Pastel', ficha: 'Ficha', planta: 'Planta', trofeu: 'Troféu', fita: 'Fita', meia: 'Meia', abraco: 'Abraço' }, RECADO = { parabens: 'Parabéns.', forca: 'Força aí.', saudade: 'Saudade de você.', bora: 'Bora?', obrigado: 'Valeu demais.', orgulho: 'Que orgulho.', feliz2027: 'Feliz 2027.' };
export function presenteia(a, nuvem) { const f = folha({ titulo: `Para ${a.nome}`, corpo: h('div.etiquetas', nuvem.social.PRESENTES.map(t => h('button', { onclick: async () => { f.fecha(); try { const r = await nuvem.social.presentear(a.codigo, t); aviso(r?.ok === false ? r.motivo === 'ja_mandou' ? 'Hoje já foi um. Amanhã tem mais.' : 'Esse presente não saiu.' : `${MIMO[t]} a caminho.`); } catch { aviso('Não foi agora. Tente de novo.', { tipo: 'ruim' }); } } }, MIMO[t] || t))) }); }
export async function presentes(nuvem, aoFechar) { try { const L = await nuvem.social.meusPresentes(true); nuvem.conta.presentes_novos = 0; const f = folha({ titulo: 'Presentes', corpo: L.length ? h('ul.lista', L.slice(0, 20).map(p => h('li', linha(MIMO[p.tipo] || p.nome, { nota: [p.de?.nome && `De ${p.de.nome}.`, RECADO[p.recado]].filter(Boolean).join(' '), fim: p.de?.codigo && palavra('Retribuir', () => { f.fecha('mudo'); presenteia(p.de, nuvem); }) })))) : h('p', 'Nenhum presente por aqui.'), aoFechar }); } catch { aviso('Os presentes não abriram agora.', { tipo: 'ruim' }); } }

 
const devolvido = id => { const { [id]: _, ...resto } = J.s.visto.devolver || {}; visto({ devolver: resto }); refaz(); };
const manda = async id => { const d = J.s.desafios.find(x => x.id === J.s.visto.devolver?.[id]), ok = await mandaLink('Entrei! Esse é o meu link:', meuLink(d)); if (ok) devolvido(id); return ok; };
 
export function devolve(id, { chegando, aoFechar } = {}) {
  const a = J.s.amigos.find(x => x.id === id); if (!a) return; const d = J.s.desafios.find(x => x.id === J.s.visto.devolver?.[id]);
  const f = folha({ titulo: chegando ? `${a.nome} entrou na sua turma.` : `Falta o seu link para ${a.nome}`, corpo: h('p', `Agora mande o seu, para ${a.nome} te ver também.${d ? ` É ele que soma o que você faz no ${d.nome}.` : ''}`), acoes: [botao('Devolver o link', async e => { const b = e.currentTarget; b.setAttribute('aria-busy', 'true'); const ok = await manda(id); b.removeAttribute('aria-busy'); if (ok) f.fecha(); }), palavra('Já mandei', () => { som('clique'); devolvido(id); f.fecha(); })], aoFechar: () => { if (chegando) sinaliza({ amigo: true }); aoFechar?.(); } }); return f;
}

 
export function chegou(c) {
  const a = c.perfil, ja = J.s.amigos.some(x => x.id === a.id), d = c.desafio, falta = d && R.difDias(hoje(), d.ate);
  const novo = d && !J.s.desafios.some(x => x.id === d.id), aceita = () => {
    let s = E.aceitaConvite(J.s, c); const falta = !ja || novo; if (falta) s = { ...s, visto: { ...s.visto, devolver: { ...s.visto.devolver, [a.id]: d?.id || 's' } } }; grava(s); som('feito'); j.fecha();
    if (falta) devolve(a.id, { chegando: true }); else { aviso('Tudo em dia com a sua turma.', 'Devolver link', () => manda(a.id)); sinaliza({ amigo: true }); } };
  const noDesafio = de => /^desafio/i.test(d.nome) ? `${de} ${d.nome}` : `${de} desafio ${d.nome}`;
  const j = cartaz(a.visual && Object.keys(a.visual).length ? a : { ...a, ...J.s.amigos.find(x => x.id === a.id), nivel: a.nivel, semana: a.semana, nome: a.nome }, { aoFechar: esquece, sob: ja ? d ? `Mandou novidades ${noDesafio('do')}.` : 'Mandou novidades.' : d ? `Quer você ${noDesafio('no')}.` : 'Quer jogar com você.',
    fatos: d ? [[c.n, `de ${d.alvo} ${vale(d.tag, d.alvo)}`], nivel(a), [falta, falta === 1 ? 'dia de prazo' : 'dias de prazo']] : [nivel(a), naSemana(a)],
    pe: [botao(ja ? 'Atualizar' : 'Bora', aceita), palavra('Agora não', () => j.fecha())] });
  return j;
}
