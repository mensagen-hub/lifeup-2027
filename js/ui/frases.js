



 
export const POR_HORA = {
  madrugada: ['Ainda de pé? Eu também.', 'Madrugada. O mundo está no mudo.', 'Dormir também conta, viu?'],
  amanhecer: ['O sol e você. Mais ninguém acordou.', 'Acordou antes do despertador. Raro.', 'Só você e os passarinhos.', 'Dia novo, ainda na embalagem.'],
  manha: ['Uma pequena vitória de cada vez.', 'Um passo de cada vez hoje.', 'Começa pelo mais fácil. Pode.', 'O dia está novinho.'],
  tarde: ['Dia bom pra cuidar de você.', 'Ainda dá tempo de sobra.', 'Meia hora sua já muda a tarde.', 'Um copo de água abre o placar.'],
  porsol: ['O dia ainda tem um capítulo.', 'Fim de tarde também conta.', 'Dá tempo de uma. Só uma.'],
  noite: ['O chefão de hoje é o travesseiro.', 'Noite calma. Escolhe só uma.', 'Um cuidado antes de dormir?', 'Dia longo? Pouco já vale.'],
  chuva: ['Chove lá fora. Aqui dentro, só vantagem.', 'Chuva boa pra cuidar de dentro.', 'Chuva: desculpa perfeita pra pausa.', 'Som de chuva. Cuidado de graça.'],
  nublado: ['Tempo fechado, você não.', 'Sem sol hoje. Você resolve.', 'Dia cinza, meia colorida.'],
};
 
export const POR_CONTA = {
  1: ['Um já foi. O resto é bônus.', 'Placar aberto.', 'Começou. O difícil já passou.'],
  2: ['Dois cuidados. Pegou o ritmo.', 'Dois já foram. Sem pressa.', 'Dois a zero pra você.'],
  3: ['Três cuidados hoje. Já é bastante.', 'Metade do dia é sua.', 'Três. Dá pra se gabar.'],
  4: ['Quatro cuidados hoje. Já é bastante.', 'Quatro. O sofá está preocupado.', 'Quatro. Que fase boa.'],
  5: ['Cinco de seis. Olha só você.', 'Falta um. Se der, deu.', 'Cinco! Eu contaria pra todo mundo.'],
  6: ['Seu eu do futuro agradece.', 'O dia inteiro seu.', 'Seis de seis. Vai descansar.', 'Hoje rendeu. Pode sentar.'],
};
export const LEVE = ['Semana leve. Pouco já conta inteiro.', 'Semana leve. Sem pressa nenhuma.', 'Devagar também chega.'];
export const PRIMEIRA = ['Toque no que você já fez hoje.'];
 
export const PLANTA_NA_CHUVA = 'Choveu. A planta ficou toda prosa.';
 
export const FEZ = {
  'at-agua': ['Água. O básico que funciona.', 'Gole dado. O rim agradece.', 'Copo vazio, corpo cheio.', 'Água feita. Que simples.', 'Gole de placa.', 'Sede: zero.'],
  'at-exercicio': ['Corpo em movimento. Boa.', 'O sofá vai pedir notícias.', 'Mexeu, valeu.', 'Suor pago à vista.', 'Suou, contou.'],
  'at-sono': ['O travesseiro ganhou essa.', 'Sono cuidado. Chique.', 'Descanso também é treino.', 'Bons sonhos, sem culpa.', 'Soninho honesto.', 'Dormiu, rendeu.'],
  'at-comida': ['Comeu com calma. Que luxo.', 'Prato honesto. Ponto seu.', 'Garfada certa.', 'Isso tinha gosto de casa.', 'Prato raspado.'],
  'at-mente': ['Cabeça arejada. Muito bem.', 'Mente cuidada, sem pressa.', 'Abas da cabeça: fechadas.', 'Pausa feita. Respirou?', 'Cuca fresca.', 'Cabeça leve.'],
  'at-cuidado': ['Você cuidou de você. Bonito.', 'Carinho em dia. Tá certo.', 'Espelho aprovou.', 'Mimo merecido.'],
  '': ['Anotado. Boa!', 'Contou. Do jeito que deu.', 'Mais uma na conta.', 'Essa valeu.', 'Pendência? Que pendência?', 'Chora, procrastinação.', 'A lista perdeu a pose.', 'Feito, e sem reunião.', 'Já foi. Pode se achar.', 'Carimbado, sem segunda via.', 'Fez e nem postou? Raridade.', 'Feito com estilo.', 'Feito e pago.', 'Olha que fase.'],
};
 
export const VEZES = 3, roda = (id, seu) => { const [a, b, ...resto] = (id && FEZ[id]) || []; return [a, b, seu, ...resto, ...FEZ['']].filter(Boolean); };
 
export const ESTREIA = 'Primeiro passo dado. Boa!';
 
export const FORA_DA_META = nome => [`Contou como ${nome}. A meta espera você.`, 'Contou. A meta espera você.', 'Contou assim mesmo.'];
 
export const SEM_XP = { cedo: ['Contou. O XP dela volta depois.', 'Contou, por você.'], junto: ['Contou junto com o cuidado de hoje.', 'Contou junto.'], limite: ['Por você. Extra, só amanhã.', 'Por você, dessa vez.'], relogio: ['Contou sem XP: o relógio mudou.', 'Sem XP: o relógio mudou.'] };
export const OS_SEIS = 'Os seis. Que dia.', FECHOU = ['Tudo de hoje, feito.', 'O resto é sobremesa.', 'Fechou o dia inteiro.', 'Lista vazia. Tirei print.', 'Passa a régua. Fechou.'];   
export const JA = ['Já está na conta de hoje.', 'Essa já valeu hoje.', 'Já contou hoje.'];
export const VOLTOU = ['Que bom ter você de volta.', 'Olha quem chegou. Senta aí.'];

 
export function escolhe(lista, ditas = [], cabe = 999) {
  const serve = typeof cabe === 'function' ? cabe : t => t.length <= cabe, L = lista.filter(serve); if (!L.length) return '';
  return L.find(t => !ditas.includes(t)) ?? L.reduce((a, b) => ditas.lastIndexOf(b) < ditas.lastIndexOf(a) ? b : a);
}
 
export function doMomento(e) {
  if (!e.eventos) return PRIMEIRA; if (e.feitos >= 6) return POR_CONTA[6]; if (e.leve && e.feitos < 3) return LEVE;
  if (e.feitos && !(e.tarde && e.feitos < 3)) return POR_CONTA[e.feitos]; if (e.hora === 'chuva' && e.planta) return [PLANTA_NA_CHUVA, ...POR_HORA.chuva]; return POR_HORA[e.hora] || POR_HORA.manha;
}
 
export const chaveDoMomento = e => [e.dia, e.hora, e.feitos, e.leve ? 'l' : '', e.eventos ? '' : 'p'].join('|');
