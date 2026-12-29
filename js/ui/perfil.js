
import { J, K, h, ic, abre, resumo, grava, temNuvem } from './app.js';
import { num as numero, aviso } from './base.js';
import { folha, botao } from './pecas.js';
import { eu, cartaz } from './galera.js';
import { jeito, maiuscula } from './palavras.js';
import { item, quemFala } from './looks.js';
import { som } from './som.js';
import { estilo } from './estilo.js';
await Promise.all([estilo('pecas'), estilo('turma'), estilo('eu')]);

const MES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'], plural = (n, um, varios) => n === 1 ? um : varios;
 
export function perfil() {
  const falhou = e => { console.error(e); aviso('Isso não abriu. Tente de novo.', { tipo: 'ruim' }); }, fato = (n, um, varios) => [numero(n), plural(n, um, varios)];
  const monta = () => {
    const r = resumo(), desde = MES[+String(J.s.criado || '').slice(5, 7) - 1];
    return { classe: '.tu-perfil', sob: `${maiuscula(jeito(r.nivel))}.${desde ? ` Em jogo desde ${desde}.` : ''}`, fatos: [[r.nivel, 'nível'], fato(r.diasAtivos, 'dia em jogo', 'dias em jogo'), fato(Object.keys(J.s.conquistas).length, 'medalha', 'medalhas'), fato(K.petsDaPessoa(J.s).length, 'pet', 'pets')],
      direita: h('button.redondo', { 'aria-label': 'Mais', onclick: () => { som('clique'); mais(); } }, ic('pontos')), pe: botao([ic('compartilhar'), 'Mostrar para alguém'], () => { som('clique'); abre('partilha', 'comp', 'personagem'); }) };
  }, j = cartaz(eu(), monta());
  async function mais() {
    let conta = 'Só neste aparelho'; if (temNuvem()) try { const m = await import('./conta.js'); conta = m.estadoNuvem().texto; } catch {}
    const ir = faz => () => { som('clique'); f.fecha('mudo'); setTimeout(faz, 200); }, f = folha({ titulo: 'Mais', quem: quemFala(), corpo: h('div', item('personagem', 'Mudar rosto', 'Pele, olhos, cabelo e corpo', ir(() => { j.fecha('mudo'); import('./comecar.js').then(m => m.criar({ editando: true })).catch(falhou); })), item('editar', 'Mudar nome', `Hoje é ${J.s.nome}`, ir(mudaNome)), item('recibo', 'Conta', conta, ir(() => temNuvem() ? import('./conta.js').then(m => m.abreConta()).catch(falhou) : abre('ajustes', 'ajustes'))), item('ajustes', 'Ajustes', 'Som, tema, avisos e cópia', ir(() => abre('ajustes', 'ajustes')))) });
  }
  function mudaNome() {
    const e = h('input', { value: J.s.nome, maxLength: 24, autocomplete: 'nickname', enterKeyHint: 'done', spellcheck: false, 'aria-label': 'Seu nome ou apelido', onkeydown: x => { if (x.key === 'Enter' && !x.isComposing) { x.preventDefault(); guarda(); } }, oninput: () => { e.parentNode.classList.remove('erro'); recado.textContent = e.value.length >= 24 ? 'Cabem até 24 letras.' : ONDE; } }), ONDE = 'Aparece na sua turma e no que você mostrar.', recado = h('span.recado', { role: 'status' }, ONDE);
    const guarda = () => { const n = e.value.trim().replace(/\s+/g, ' '); if (!n) { recado.textContent = 'Falta um nome. Pode ser apelido.'; e.parentNode.classList.add('erro'); return e.focus(); } som('carimbo'); f.fecha('mudo'); grava({ ...J.s, nome: n }); j.refaz(eu(), monta()); }, f = folha({ titulo: 'Como te chamam?', corpo: h('label.campo', e, recado), acoes: botao('Pronto', guarda), foco: 'input' }); e.select();
  }
  return j;
}
