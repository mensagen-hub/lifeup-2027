

import { h, ic } from './base.js';
import { num } from './pecas.js';
import { coisa } from './palco.js';
import { estilo } from './estilo.js';
await estilo('estante');

 
const MEDALHA = {
  primeiro: ['sono', 'ic:play', 'md-start'], livros5: ['comida', 'ic:livro', 'md-rato'], dias7: ['agua', '#7', 'md-etiqueta'], nivel10: ['agua', '#10', 'md-flamula'], chefe1: ['mov', 'ic:raio', 'md-luva'], guardaroupa10: ['cuidado', 'ic:cabide', 'md-cabide'],
  ritmo3: ['mente', '#3', 'md-ritmo3'], semanaperfeita: ['gema', 'ic:calendario', 'md-semanaperfeita'], monstro30: ['mov', 'ic:exercicio', 'md-monstro30'], projeto2027: ['agua', 'ic:bandeira', 'md-projeto2027'], lendavoltou: ['cuidado', 'ic:sol', 'md-lendavoltou'],
  dias30: ['agua', '#30', 'md-dias30'], dias100: ['mente', '#100', 'md-dias100'], dias200: ['sono', '#200', 'md-dias200'], dias300: ['gema', '#300', 'md-dias300'], nivel25: ['comida', '#25', 'md-nivel25'], nivel50: ['mov', '#50', 'md-nivel50'], nivel75: ['sono', '#75', 'md-nivel75'], nivel100: ['sono', '#100', 'md-nivel100'],
  metadeprimeira: ['comida', 'ic:alvo', 'md-metadeprimeira'], tresmetas: ['mente', 'ic:alvo', 'md-tresmetas'], chefe3: ['mov', '#3', 'md-chefe3'], chefe6: ['mov', '#6', 'md-chefe6'], chefe12: ['mov', '#12', 'md-chefe12'], guardaroupa30: ['cuidado', 'ic:cabide', 'md-guardaroupa30'], colecao: ['cuidado', 'ic:camiseta', 'md-colecao'],
  amigo1: ['agua', 'ic:amigos', 'md-amigo1'], galera: ['comida', 'ic:gente', 'md-galera'], compartilhou: ['cuidado', 'ic:compartilhar', 'md-compartilhou'], madrugador: ['gema', 'ic:sol', 'md-madrugador'], coruja: ['sono', 'ic:lua', 'md-coruja'], chuva: ['agua', 'ic:chuva', 'md-chuva'], calorao: ['mov', 'ic:sol', 'md-calorao'],
  cpf: ['comida', 'ic:conta', 'md-cpf'], boletos: ['mente', 'ic:recibo', 'md-boletos'], serasa: ['agua', '#12', 'md-serasa'], inimigodelivery: ['mov', '#20', 'md-inimigodelivery'], airfryer: ['comida', 'ic:comida', 'md-airfryer'], adulto: ['mente', 'ic:casa', 'md-adulto'], exprocrastinador: ['cuidado', 'ic:raio', 'md-exprocrastinador'],
  atletasemana: ['mov', 'ic:tenis', 'md-atletasemana'], fiscal: ['comida', 'ic:grana', 'md-fiscal'], clt: ['sono', 'ic:carreira', 'md-clt'], edredom: ['sono', 'ic:sono', 'md-edredom'], milionario: ['mente', 'ic:estrela', 'md-milionario'], patrimonio: ['mov', 'ic:exercicio', 'md-patrimonio'], ceo: ['agua', 'ic:coroa', 'md-ceo'],
  paidepet: ['comida', 'ic:pata', 'md-paidepet'], melhoramigo: ['cuidado', 'ic:pata', 'md-melhoramigo'], caramelos: ['gema', 'ic:pata', 'md-caramelos'], jardinagem: ['comida', 'ic:evolucao', 'md-jardinagem'], casaemordem: ['agua', 'ic:casa', 'md-casaemordem'], chefdecozinha: ['mov', 'ic:comida', 'md-chefdecozinha'], leitor: ['mente', 'ic:livro', 'md-leitor'],
  familia: ['agua', 'ic:gente', 'md-familia'], coracao: ['cuidado', 'ic:coracao', 'md-coracao'], explorador: ['comida', 'ic:mapa', 'md-explorador'], guardiao: ['comida', 'ic:evolucao', 'md-guardiao'], sofa: ['mov', 'ic:exercicio', 'md-sofa'], segunda: ['sono', 'ic:calendario', 'md-segunda'], autocuidado: ['cuidado', 'ic:cuidado', 'md-autocuidado'],
  semnotificacao: ['cuidado', 'ic:coracao', 'md-semnotificacao'], cutucada: ['cuidado', 'ic:vibra', 'md-cutucada'], segredoquarto: ['mente', 'ic:lupa', 'md-segredoquarto'], meianoite: ['sono', 'ic:relogio', 'md-meianoite'],
};
export const temArte = id => !!MEDALHA[id]?.[2];
 
const VOA = new Set(['nivel10', 'nivel25', 'nivel50', 'nivel75', 'nivel100', 'guardaroupa10', 'dias7', 'ac-folha', 'ac-bolha', 'ac-bandeirinha', 'ac-chave', 'ac-pena', 'ac-tsuru', 'ac-nuvem', 'ac-laranja', 'ac-lua', 'ac-guardachuva', 'ac-colher', 'ac-coxinha']);


export function medalha(id, { falta, secreta, grande, alt } = {}) {
  const [cor, o, arte] = MEDALHA[id] || ['gema', 'ic:medalha'], traco = falta && secreta ? 'ic:ajuda' : arte || o;
  const e = h('span.ev-medalha.es-medalha' + (falta ? '.falta' : '') + (grande ? '.grande' : '') + (VOA.has(id) && !(falta && secreta) ? '.voa' : ''), alt ? { role: 'img', 'aria-label': alt } : { 'aria-hidden': 'true' }, traco[0] === '#' ? num(traco.slice(1), traco.length > 3 ? '.longo' : '') : traco.startsWith('ic:') ? ic(traco.slice(3)) : coisa(traco)); if (!falta) e.style.setProperty('--c', `var(--${cor === 'gema' ? 'ouro' : cor})`); return e;
}
 
export const achado = (id, op) => { const e = coisa(id === 'ac-vagalume' ? 'pote' : id, op); if (VOA.has(id)) e.classList.add('voa'); return e; };
