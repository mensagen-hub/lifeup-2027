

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
const sem = vezes => ({ tipo: 'semana', vezes }), todoDia = { tipo: 'dias', dias: TODOS }, unica = { tipo: 'unica' };
const meta = (id, cat, nome, missao, freq, total, unidade, dif, tag, xpNota, por = 1) => ({ id, cat, nome, missao, freq, total, unidade, por, dif, tag, ...(xpNota && { xpNota }) });


export const MODELOS = [
  meta('academia', 'saude', 'Academia', 'Ir à academia', sem(3), 150, 'treinos', 3, 'treino', 'Dia de descanso faz parte do treino.'),
  meta('caminhar', 'saude', 'Caminhar', 'Caminhar 20 minutos', sem(4), 180, 'caminhadas', 2, 'treino', 'Passeio com cachorro conta.'),
  meta('correr', 'saude', 'Correr', 'Correr no seu ritmo', sem(2), 90, 'corridas', 4, 'treino', 'Intercalar com caminhada vale igual.'),
  meta('esportes', 'saude', 'Praticar esportes', 'Praticar um esporte', sem(1), 45, 'partidas', 3, 'treino'),
  meta('dormir', 'saude', 'Dormir melhor', 'Levantar na mesma hora', sem(5), 240, 'manhãs', 2, 'sono', 'Noite ruim acontece. A próxima conta normal.'),
  meta('agua', 'saude', 'Beber água', 'Beber água', todoDia, 300, 'dias', 1, 'agua', 'Na sua medida. Orientação médica vem primeiro.'),
  meta('livros', 'saber', 'Ler livros', 'Ler 10 páginas', sem(5), 2400, 'páginas', 2, 'livro', 'Dá uns dez livros no ano, sem correria.', 10),
  meta('ingles', 'saber', 'Aprender inglês', 'Praticar inglês 15 minutos', sem(4), 180, 'práticas', 3, 'estudo'),
  meta('curso', 'saber', 'Fazer um curso', 'Assistir a uma aula', sem(2), 80, 'aulas', 3, 'estudo'),
  meta('habilidade', 'saber', 'Nova habilidade', 'Praticar 20 minutos', sem(2), 80, 'práticas', 3, 'estudo'),
  meta('economizar', 'grana', 'Economizar', 'Fechar a semana no plano', sem(1), 44, 'semanas', 3, 'grana', 'O jogo nunca pergunta valores.'),
  meta('gastos', 'grana', 'Organizar gastos', 'Anotar os gastos do dia', sem(5), 220, 'dias', 2, 'grana'),
  meta('reserva', 'grana', 'Criar reserva', 'Guardar na reserva', sem(1), 40, 'depósitos', 3, 'grana', 'Qualquer valor conta. Só você sabe quanto.'),
  meta('divida', 'grana', 'Quitar dívida', 'Avançar no plano da dívida', sem(1), 40, 'passos', 4, 'grana', 'Negociar, pagar e anotar: tudo é passo.'),
  meta('projeto', 'carreira', 'Tocar um projeto', 'Avançar no projeto', sem(3), 120, 'sessões', 4, 'projeto'),
  meta('portfolio', 'carreira', 'Montar portfólio', 'Melhorar o portfólio', sem(1), 40, 'melhorias', 3, 'projeto'),
  meta('ferramenta', 'carreira', 'Dominar uma ferramenta', 'Praticar a ferramenta', sem(2), 70, 'práticas', 3, 'estudo'),
  meta('promocao', 'carreira', 'Buscar uma promoção', 'Registrar uma entrega', sem(1), 40, 'registros', 4, 'trabalho', 'Na hora da conversa, a lista fala por você.'),
  meta('meditar', 'bem', 'Meditar', 'Meditar por 5 minutos', sem(5), 220, 'sessões', 2, 'bem'),
  meta('familia', 'bem', 'Tempo com a família', 'Ficar com a família', sem(2), 90, 'momentos', 1, 'social', 'Família é quem você chama assim.'),
  meta('redes', 'bem', 'Menos redes sociais', 'Ficar 1 hora sem redes', sem(5), 220, 'pausas', 3, 'bem'),
  meta('descanso', 'bem', 'Descansar de verdade', 'Descansar sem tarefa', sem(1), 48, 'descansos', 1, 'sono'),
  meta('viajar', 'viver', 'Viajar', 'Adiantar a viagem', sem(1), 20, 'passos', 3, 'lugar', 'Pesquisar, reservar e ir. Bate e volta conta.'),
  meta('lugares', 'viver', 'Conhecer lugares novos', 'Conhecer um lugar novo', sem(1), 24, 'lugares', 2, 'lugar'),
  meta('hobby', 'viver', 'Ter um hobby', 'Praticar o hobby', sem(2), 80, 'sessões', 2, 'hobby'),
  meta('primeira', 'viver', 'Algo pela primeira vez', 'Fazer algo inédito', sem(1), 12, 'estreias', 3, 'lugar'),
  meta('casa', 'livre', 'Cuidar da casa', 'Arrumar um canto da casa', sem(3), 140, 'arrumações', 2, 'casa'),
  meta('enrolada', 'livre', 'Resolver aquela pendência', 'Resolver a pendência', unica, 1, 'pendência', 4, 'pendencia'),
];



 
export const nomeDaMeta = m => { const p = m && MODELOS.find(x => x.id === m.ref); return p && m.nome === p.missao ? p.nome : m?.nome ?? ''; };
 
export const acaoDaMeta = m => m.nome === nomeDaMeta(m) ? '' : m.nome;
 
export const nomeDoFeito = e => e.t === 'meta' && MODELOS.find(x => x.missao === e.nome)?.nome || e.nome;
