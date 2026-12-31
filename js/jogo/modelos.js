

export const CATEGORIAS = [
  { id: 'saude', nome: 'Saúde', cor: '#ff627d' },
  { id: 'saber', nome: 'Conhecimento', cor: '#49d9ff' },
  { id: 'grana', nome: 'Finanças', cor: '#ffd54a' },
  { id: 'carreira', nome: 'Carreira', cor: '#8054ff' },
  { id: 'bem', nome: 'Bem-estar', cor: '#aeff58' },
  { id: 'viver', nome: 'Experiências', cor: '#ff9f5a' },
  { id: 'livre', nome: 'Do meu jeito', cor: '#fff7e8' },
];

const TODOS = [0, 1, 2, 3, 4, 5, 6], UTIL = [1, 2, 3, 4, 5];
const sem = vezes => ({ tipo: 'semana', vezes }), todoDia = { tipo: 'dias', dias: TODOS }, unica = { tipo: 'unica' }, livre = { tipo: 'livre' }, mes = vezes => ({ tipo: 'periodo', meses: 1, vezes }), ano = vezes => ({ tipo: 'periodo', meses: 12, vezes }), venc = dia => ({ tipo: 'venc', dia });
const meta = (id, cat, nome, missao, freq, total, unidade, dif, tag, xpNota, por = 1) => ({ id, cat, nome, missao, freq, total, unidade, por, dif, tag, ...(xpNota && { xpNota }) });


export const MODELOS = [
  meta('academia', 'saude', 'Academia', 'Ir à academia', sem(3), 150, 'treinos', 3, 'treino', 'Dia de descanso faz parte do treino.'),
  meta('caminhar', 'saude', 'Caminhar', 'Caminhar 20 minutos', sem(4), 180, 'caminhadas', 2, 'treino', 'Passeio com cachorro conta.'),
  meta('correr', 'saude', 'Correr', 'Correr no seu ritmo', sem(2), 90, 'corridas', 4, 'treino', 'Intercalar com caminhada vale igual.'),
  meta('esportes', 'saude', 'Praticar esportes', 'Praticar um esporte', sem(1), 45, 'partidas', 3, 'treino'),
  meta('dormir', 'saude', 'Dormir melhor', 'Levantar na mesma hora', sem(5), 240, 'manhãs', 2, 'sono', 'Noite ruim acontece. A próxima conta normal.'),
  meta('agua', 'saude', 'Beber água', 'Beber água', todoDia, 300, 'dias', 1, 'agua', 'Na sua medida. Orientação médica vem primeiro.'),
  meta('checkup', 'saude', 'Fazer check-up', 'Fazer o check-up do ano', ano(1), 1, 'check-up', 4, 'saude'),
  meta('livros', 'saber', 'Ler livros', 'Ler 10 páginas', todoDia, 3000, 'páginas', 2, 'livro', 'Uns quinze minutos por dia.', 10),
  meta('ingles', 'saber', 'Aprender inglês', 'Praticar inglês 15 minutos', sem(4), 180, 'práticas', 3, 'estudo'),
  meta('curso', 'saber', 'Fazer um curso', 'Assistir a uma aula', sem(2), 80, 'aulas', 3, 'estudo'),
  meta('habilidade', 'saber', 'Nova habilidade', 'Praticar 20 minutos', sem(2), 80, 'práticas', 3, 'estudo'),
  meta('boletos', 'grana', 'Pagar os boletos', 'Pagar os boletos do mês', venc(10), 12, 'meses', 2, 'boleto', 'Você escolhe o dia do vencimento.'),
  meta('economizar', 'grana', 'Economizar', 'Fechar o mês no plano', mes(1), 12, 'meses', 3, 'grana', 'O jogo nunca pergunta valores.'),
  meta('gastos', 'grana', 'Organizar gastos', 'Organizar os gastos do mês', mes(1), 12, 'meses', 2, 'grana'),
  meta('reserva', 'grana', 'Criar reserva', 'Guardar na reserva', mes(1), 12, 'depósitos', 3, 'grana', 'Qualquer valor conta. Só você sabe quanto.'),
  meta('divida', 'grana', 'Quitar dívida', 'Avançar no plano da dívida', mes(1), 12, 'passos', 4, 'grana', 'Negociar, pagar e anotar: tudo é passo.'),
  meta('projeto', 'carreira', 'Tocar um projeto', 'Avançar no projeto', sem(3), 120, 'sessões', 4, 'projeto'),
  meta('portfolio', 'carreira', 'Montar portfólio', 'Melhorar o portfólio', mes(2), 24, 'melhorias', 3, 'projeto'),
  meta('ferramenta', 'carreira', 'Dominar uma ferramenta', 'Praticar a ferramenta', sem(2), 70, 'práticas', 3, 'estudo'),
  meta('promocao', 'carreira', 'Buscar uma promoção', 'Registrar uma entrega', mes(2), 24, 'registros', 4, 'trabalho', 'Na hora da conversa, a lista fala por você.'),
  meta('meditar', 'bem', 'Meditar', 'Meditar por 5 minutos', sem(5), 220, 'sessões', 2, 'bem'),
  meta('familia', 'bem', 'Tempo com a família', 'Ficar com a família', sem(2), 90, 'momentos', 1, 'social', 'Família é quem você chama assim.'),
  meta('amigos', 'bem', 'Ver os amigos', 'Encontrar um amigo', mes(2), 24, 'encontros', 2, 'amizade'),
  meta('redes', 'bem', 'Menos redes sociais', 'Ficar 1 hora sem redes', sem(5), 220, 'pausas', 3, 'bem'),
  meta('descanso', 'bem', 'Descansar de verdade', 'Descansar sem tarefa', sem(1), 48, 'descansos', 1, 'sono'),
  meta('viajar', 'viver', 'Viajar', 'Fazer uma viagem', ano(2), 2, 'viagens', 5, 'lugar', 'Bate e volta conta.'),
  meta('lugares', 'viver', 'Conhecer lugares novos', 'Conhecer um lugar novo', mes(1), 12, 'lugares', 2, 'lugar'),
  meta('hobby', 'viver', 'Ter um hobby', 'Praticar o hobby', sem(2), 80, 'sessões', 2, 'hobby'),
  meta('cachorro', 'viver', 'Passear com o cachorro', 'Passear com o cachorro', livre, null, 'passeios', 2, 'pet', 'No ritmo de vocês dois.'),
  meta('primeira', 'viver', 'Algo pela primeira vez', 'Fazer algo inédito', mes(1), 12, 'estreias', 3, 'lugar'),
  meta('casa', 'livre', 'Cuidar da casa', 'Arrumar um canto da casa', sem(3), 140, 'arrumações', 2, 'casa'),
  meta('plantas', 'livre', 'Cuidar das plantas', 'Cuidar das plantas', sem(1), 45, 'cuidados', 1, 'planta'),
  meta('enrolada', 'livre', 'Resolver aquela pendência', 'Resolver a pendência', unica, 1, 'pendência', 4, 'pendencia'),
];



 

const ANTES = { economizar: 'Fechar a semana no plano', gastos: 'Anotar os gastos do dia', viajar: 'Adiantar a viagem' };
const ehPronta = (p, nome) => nome === p.missao || nome === ANTES[p.id];
 
const ERA = { economizar: ['semana', 1], gastos: ['semana', 5], reserva: ['semana', 1], divida: ['semana', 1], portfolio: ['semana', 1], promocao: ['semana', 1], viajar: ['semana', 1], lugares: ['semana', 1], primeira: ['semana', 1] };
export function acertaFrequencias(save) {
  if (!save || save.visto?.freq27) return save; const mexeu = new Set(save.eventos.map(e => e.m)), nomes = [];
  const metas = save.metas.map(m => { const p = ERA[m.ref] && MODELOS.find(x => x.id === m.ref); if (!p || !ehPronta(p, m.nome) || m.freq.tipo !== ERA[m.ref][0] || m.freq.vezes !== ERA[m.ref][1] || !['ativa', 'pausada'].includes(m.estado)) return m; nomes.push(p.nome); return { ...m, freq: p.freq, ...(!mexeu.has(m.id) && { nome: p.missao, total: p.total, unidade: p.unidade, dif: p.dif }) }; });
  return { ...save, metas, visto: { freq27: nomes.length ? 'novo' : 1, ...save.visto } };
}
export const nomeDaMeta = m => { const p = m && MODELOS.find(x => x.id === m.ref); return p && ehPronta(p, m.nome) ? p.nome : m?.nome ?? ''; };
 
export const acaoDaMeta = m => m.nome === nomeDaMeta(m) ? '' : m.nome;
 
export const nomeDoFeito = e => e.t === 'meta' && MODELOS.find(x => ehPronta(x, e.nome))?.nome || e.nome;

const porAno = f => ({ semana: (f.vezes || 1) * 52, dias: (f.dias?.length || 1) * 52, periodo: (f.vezes || 1) * 12 / (f.meses || 1), venc: 12 })[f.tipo] || 0;
 
export function totalNoRitmo(m, freq) {
  const p = MODELOS.find(x => x.id === m.ref), base = p?.total && porAno(p.freq), diz = f => { const r = p.total * porAno(f) / base, passo = r >= 50 ? 5 : 1; return Math.max(1, Math.round(r / passo) * passo); };
  return !base || !m.total || !porAno(m.freq) || !porAno(freq) || m.por > 1 || m.total !== diz(m.freq) ? m.total ?? null : diz(freq);
}
