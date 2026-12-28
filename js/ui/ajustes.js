// Ajustes: uma lista só, em grupos. O que tem mais de uma escolha abre a própria folha. ajustes(), cidade() e ferias() sobem por cima de qualquer tela.
import { J, E, R, C, h, folha, mudaConfig, muda, hoje, resumo, contexto, atualizaClima, refaz, vai, temNuvem } from './app.js';
import { troca, ic, aviso, pergunta, comFoco, prefs, usaTema } from './base.js';
import { momentoDe, leveDe, semanaLeve } from '../jogo/ciclo.js';
import { som, liga } from './som.js';
import { estilo, fundoSimples, usaSimples } from './estilo.js';
await estilo('conta');
const conta = () => import('./conta.js');

const HUMOR = [['tranquilo', 'Tranquilo', 'Sem pressa. A gente vai.'], ['divertido', 'Divertido', 'Bora, que o sofá não paga boleto.'], ['debochado', 'Debochado', 'Olha quem chegou com cara de protagonista.'], ['semfiltro', 'Sem filtro', 'Pô, que bom que você veio. Bora?']];
const RES = [['joelho', 'Joelho'], ['coluna', 'Coluna'], ['cardio', 'Fôlego'], ['gravidez', 'Gravidez'], ['sem_exercicio', 'Sem exercício']], TEMPO = [['curto', 'Corrido'], ['normal', 'Normal'], ['livre', 'Folgado']], TEMA = [['auto', 'Automático'], ['claro', 'Claro'], ['escuro', 'Escuro']];
const meio = (t, s) => h('span.meio', h('span.t-3', t), s && h('span.t-nota', s));
/** Linha com interruptor. A linha inteira responde ao toque */
export const chave = (t, s, on, faz, k = t) => h('button.item', { role: 'switch', 'aria-label': t, 'aria-checked': !!on, 'data-foco': k, onclick: faz }, meio(t, s), h('span.interruptor', { 'aria-hidden': 'true', 'aria-checked': !!on }));
export const linha = (t, { s, valor, faz, k = t, perigo, fim } = {}) => h('button.item' + (perigo ? '.erro' : ''), { onclick: faz, 'data-foco': k }, meio(t, s), valor && h('span.valor', valor), !perigo && !fim && ic('seta'));
const grupo = (t, ...x) => h('section.grupo', h('h3.t-nota', t), h('div.lista', ...x));

export function ajustes() {
  const cx = h('div.ajustes'), f = folha({ titulo: 'Ajustes', classe: 'alta', corpo: cx }), c = () => J.s.config; let nuvem = null, uso = null;
  const liga1 = (k, t, s) => chave(t, s, c()[k], () => { mudaConfig({ [k]: !c()[k] }); if (k === 'som' && c().som) { liga(); setTimeout(() => som('feito'), 60); } else som('clique'); if (k === 'lembretes' && c().lembretes) pedeAviso(); pinta(); }, k), humor = () => HUMOR.find(x => x[0] === c().humor) || HUMOR[1];
  function pinta() {
    const g = c(), em = R.emFerias(J.s, hoje()), n = g.restricoes.length; comFoco(() => troca(cx,
      nuvem && h('button.item.para-conta', { 'data-foco': 'conta', onclick: () => conta().then(m => m.abreConta()) }, ic('nuvem'), meio(nuvem.fora ? 'Guardar na conta' : 'Sua conta', nuvem.texto), ic('seta')),
      h('section.grupo', h('h3.t-nota', 'Aparência'), h('div.abas', { role: 'group', 'aria-label': 'Tema' }, TEMA.map(([id, t]) => h('button', { 'aria-pressed': prefs.tema === id, 'data-foco': 'tema' + id, onclick: () => { usaTema(id); som('clique'); pinta(); } }, t))),
        h('div.lista', chave('Fundo simplificado', '', fundoSimples(), () => { usaSimples(!fundoSimples()); som('clique'); refaz(); pinta(); }), liga1('menosMov', 'Reduzir movimento'))),
      grupo('Sons e avisos', liga1('som', 'Som'), liga1('vibra', 'Vibração'), c().lembretes && liga1('lembretes', 'Lembretes', 'Com o jogo aberto'), linha('Pôr lembretes na agenda', { s: 'Tocam com o jogo fechado', faz: agenda })),
      grupo('Seu jogo', linha('Jeito de falar', { valor: humor()[1], faz: () => falas(pinta) }), linha('Cidade', { valor: g.cidade || 'Desligada', faz: () => cidade(pinta) }), linha('Suas datas', { faz: () => datas(pinta) }), linha('Sugestões', { valor: n ? `${n} cuidado${n > 1 ? 's' : ''}` : TEMPO.find(x => x[0] === g.tempo)?.[1], faz: () => sugestoes(pinta, nuvem) }), linha(em ? 'Voltar das férias' : 'Dar um tempo', { s: em && 'Nada vence enquanto isso', faz: () => ferias(pinta), k: 'ferias' }), linha('Precisa conversar?', { s: 'CVV, dia e noite, pelo 188', faz: conversar })),
      grupo('Seu progresso', linha('Guardar cópia', { valor: J.s.visto.copia ? J.s.visto.copia.split('-').reverse().slice(0, 2).join('/') : '', faz: () => conta().then(m => { m.guardaCopia(); pinta(); }) }), linha('Trazer cópia', { faz: () => import('./comecar.js').then(m => m.importaArquivo(() => { f.fecha(); vai('inicio', { chegou: true }); })) }), repo() && linha('Atualizar placar no GitHub', { s: 'Só nome, visual e nível', faz: noGithub }), uso && chave('Contagem anônima', 'Sem nome nem meta', uso.usoLigado(), () => { uso.desligaUso(uso.usoLigado()); som('clique'); pinta(); }),
        J.instala && linha('Instalar no celular', { faz: async () => { J.instala.prompt(); await J.instala.userChoice; J.instala = null; pinta(); } }), !J.instala && /iPhone|iPad/.test(navigator.userAgent) && !navigator.standalone && linha('Instalar no celular', { faz: () => aviso('Toque em Compartilhar e em Adicionar à Tela de Início.', { ms: 8000 }) }), linha('Apagar tudo', { faz: apagaTudo, perigo: true }))));
  }
  pinta();
  if (temNuvem()) { const ve = () => conta().then(async m => { const { conta: quem } = await import('../nuvem/conta.js'), e = m.estadoNuvem(), fora = !quem(); if (nuvem?.texto === e.texto && nuvem.fora === fora) return; nuvem = { ...e, fora }; if (cx.isConnected) pinta(); }); import('../nuvem/uso.js').then(m => { uso = m; ve(); }); const r = setInterval(() => cx.isConnected ? ve() : clearInterval(r), 1500); } return f;
}
async function apagaTudo() { if (await pergunta('Apagar tudo?', 'Personagem, nível, itens e metas somem deste aparelho. Sem cópia ou conta, não tem volta.', 'Apagar tudo', 'Melhor não')) { try { if (temNuvem()) await (await import('../nuvem/conta.js')).sair(); } catch {} E.apagar(); location.reload(); } }

/* ---------- folhas de escolha ---------- */
function falas(depois) { const f = folha({ titulo: 'Como o jogo fala com você?', corpo: h('div.lista', HUMOR.map(([id, t, s]) => { const on = J.s.config.humor === id; return h('button.item', { 'aria-pressed': on, onclick: () => { mudaConfig({ humor: id }); som('clique'); f.fecha(); depois?.(); } }, meio(t, s), on && ic('check')); })) }); return f; }
function datas(depois) {
  const g = J.s.config; return folha({ titulo: 'Suas datas', aoFechar: depois, corpo: h('div.secao.larga', h('p', 'Rende missão especial no dia certo.'), h('label.campo', 'Aniversário', h('input', { id: 'aj-niver', type: 'date', value: g.aniversario ? '2028-' + g.aniversario : '', onchange: e => mudaConfig({ aniversario: e.target.value ? e.target.value.slice(5) : null }) })),
    h('label.campo', 'Dia do salário', h('select', { id: 'aj-paga', onchange: e => mudaConfig({ pagamento: +e.target.value || null }) }, h('option', { value: '' }, 'Não dizer'), Array.from({ length: 31 }, (_, i) => h('option', { value: i + 1, selected: g.pagamento === i + 1 }, 'Dia ' + (i + 1)))))) });
}
function sugestoes(depois, nuvem) {
  const cx = h('div.secao.larga'), pinta = () => { const g = J.s.config; comFoco(() => troca(cx, h('div.secao', h('h3.t-3', 'Seu tempo'), h('div.abas', { role: 'group', 'aria-label': 'Tempo para missões extras' }, TEMPO.map(([id, t]) => h('button', { 'aria-pressed': g.tempo === id, 'data-foco': 't' + id, onclick: () => { mudaConfig({ tempo: id }); som('clique'); pinta(); } }, t)))),
    h('div.secao', h('h3.t-3', 'Pegar leve com'), h('div.opcoes', { role: 'group', 'aria-label': 'Evitar esforço com' }, RES.map(([id, t]) => { const on = g.restricoes.includes(id); return h('button.opcao', { 'aria-pressed': on, 'data-foco': 'r' + id, onclick: () => { mudaConfig({ restricoes: on ? g.restricoes.filter(x => x !== id) : [...g.restricoes, id] }); som('clique'); pinta(); } }, t); }))), h('p.t-nota', nuvem && !nuvem.fora ? 'Só muda as sugestões. O jogo não substitui orientação de saúde.' : 'Fica só neste aparelho. O jogo não substitui orientação de saúde.'))); };
  const f = folha({ titulo: 'Sugestões', corpo: cx, aoFechar: depois }); pinta(); return f;
}

/* ---------- cidade: o clima da janela ---------- */
export function cidade(depois) {
  const c = J.s.config, i = h('input', { id: 'aj-cidade', placeholder: 'Belo Horizonte', autocomplete: 'address-level2', enterKeyHint: 'search', onkeydown: e => e.key === 'Enter' && busca() }), res = h('div.lista', { 'aria-live': 'polite' }), cl = contexto().clima;
  const poe = async (nome, lat, lon) => { mudaConfig({ cidade: nome, lat: Math.round(lat * 100) / 100, lon: Math.round(lon * 100) / 100 }); J.clima = null; refaz(); f.fecha(); depois?.(); som('feito'); aviso(nome === 'sua região' ? 'Pronto: o céu daqui segue o daí.' : `O céu daqui segue o de ${nome}.`, { tipo: 'bom' }); await atualizaClima(true); if (!J.clima || J.clima.fonte === 'estimado') aviso('Cidade salva. O clima não respondeu agora; tento de novo depois.'); };
  const busca = async () => { const q = i.value.trim(); if (q.length < 2) return i.focus(); troca(res, h('p', 'Procurando')); try { const l = await C.buscaCidade(q); if (!l) throw 0; troca(res, l.length ? l.slice(0, 5).map(x => linha(x.cidade, { s: [x.estado, x.pais].filter(Boolean).join(', '), fim: true, faz: () => poe(x.cidade, x.lat, x.lon) })) : h('p', 'Não achei. Tente a cidade vizinha.')); } catch { troca(res, h('p', 'O serviço de clima não respondeu. Tente mais tarde.')); } };
  const daqui = () => { if (!navigator.geolocation) return aviso('Este aparelho não informa o local. Digite a cidade.'); navigator.geolocation.getCurrentPosition(p => poe('sua região', p.coords.latitude, p.coords.longitude), () => aviso('Sem acesso ao local. Digite a cidade, funciona igual.'), { timeout: 8000, maximumAge: 36e5 }); };
  const f = folha({ titulo: 'Que tempo faz aí?', corpo: h('div.secao.larga', h('p', c.cidade ? cl.fonte === 'estimado' ? `${c.cidade} não respondeu agora.` : `${c.cidade}: ${Math.round(cl.temp)}°, sensação de ${Math.round(cl.sensacao)}°.` : 'Se chover aí, chove aqui.'), h('button.botao.principal.largo', { onclick: daqui }, 'Usar onde estou'), h('div.busca', h('label.campo', 'Ou diga a cidade', i), h('button.redondo', { 'aria-label': 'Procurar', onclick: busca }, ic('lupa'))), res, h('p.t-nota', 'Só a posição aproximada vai para o Open-Meteo, que informa o tempo.'), c.cidade && h('button.botao.texto', { onclick: () => { mudaConfig({ cidade: null, lat: null, lon: null }); J.clima = null; f.fecha(); refaz(); depois?.(); } }, 'Desligar o clima')) }); return f;
}

/* ---------- férias ---------- */
export function ferias(depois) {
  const d = hoje(), at = J.s.ferias.find(f => f.de <= d && d <= f.ate); if (at) { muda({ ferias: J.s.ferias.map(f => f === at ? { ...f, ate: R.somaDias(d, -1) } : f).filter(f => f.ate >= f.de) }); depois?.(); return aviso('Bem-vindo de volta. A mala desfaz depois.'); }
  const f = folha({ titulo: 'Dar um tempo', corpo: [h('p', 'Nas férias as metas param e o ritmo não cai.'), h('div.lista', [[3, '3 dias'], [7, 'Uma semana'], [15, '15 dias'], [30, 'Um mês']].map(([n, t]) => linha(`Férias: ${t.toLowerCase()}`, { fim: true, faz: () => { muda({ ferias: [...J.s.ferias, { de: d, ate: R.somaDias(d, n - 1) }] }); f.fecha(); depois?.(); som('feito'); aviso('Férias ligadas. Vai descansar.', { tipo: 'bom' }); } })), linha('Só pegar leve esta semana', { s: 'As metas aparecem na versão leve', fim: true, faz: () => { grava(semanaLeve(J.s, d)); f.fecha(); depois?.(); som('feito'); aviso('Semana leve ligada. Pouco já é bastante.', { tipo: 'bom' }); } }))] }); return f;
}
/** Um caminho para quem não está bem. Só um lugar fixo: o jogo não tenta adivinhar humor. */
export function conversar() { return folha({ titulo: 'Precisa conversar?', corpo: h('div.passo-dentro', h('p', 'O CVV atende de graça, 24 horas, pelo telefone 188. A conversa é sigilosa.'), h('p.t-nota', 'Se você está em perigo agora, ligue 192.')), acoes: h('a.botao.principal.largo', { href: 'tel:188' }, 'Ligar 188') }); }


/* ---------- lembretes e placar ---------- */
async function pedeAviso() { try { if ('Notification' in window && Notification.permission === 'default') await Notification.requestPermission(); } catch {} }
// agenda do celular toca mesmo com o jogo fechado
export async function agenda() {
  const ms = J.s.metas.filter(m => m.estado === 'ativa' && m.freq.tipo !== 'unica'); if (!ms.length) return aviso('Crie uma meta antes.'); const D = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'], esc = t => t.replace(/([,;\\])/g, '\\$1'), d0 = hoje().replace(/-/g, '');
  const ev = ms.map(m => { const dias = m.freq.tipo === 'dias' ? m.freq.dias : [1, 3, 5, 2, 4, 6, 0].slice(0, m.freq.vezes), ini = Array.from({ length: 7 }, (_, i) => R.somaDias(hoje(), i)).find(d => dias.includes(R.diaSemana(d))).replaceAll('-', ''), [H, Mi] = (m.lembrete || momentoDe(m)?.hora || '19:00').split(':'); return ['BEGIN:VEVENT', `UID:${m.id}@lifeup2027`, `DTSTAMP:${d0}T000000Z`, `DTSTART:${ini}T${H}${Mi}00`, 'DURATION:PT15M', `RRULE:FREQ=WEEKLY;BYDAY=${dias.map(d => D[d]).join(',')};UNTIL=20271231T235959`, `SUMMARY:${esc((momentoDe(m) ? momentoDe(m).nome + ': ' : '') + m.nome)}`, `DESCRIPTION:${esc('Num dia difícil: ' + leveDe(m))}`, 'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:LIFE UP', 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT'].join('\r\n'); });
  (await conta()).baixa('lifeup-lembretes.ics', ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//LIFE UP 2027//PT', ...ev, 'END:VCALENDAR'].join('\r\n'), 'text/calendar'); aviso('Abra o arquivo para pôr na agenda. Mudou uma meta? É só repetir.', { ms: 9000 });
}
// no GitHub Pages, o dono pode mandar o placar público (nome, visual e nível) para o repositório
const repo = () => { const m = location.hostname.match(/^([\w-]+)\.github\.io$/i); return m && `https://github.com/${m[1]}/${location.pathname.split('/')[1] || location.hostname}`; };
function noGithub() { const c = E.codificaConvite({ perfil: E.perfilPublico(J.s, resumo()) }), r = resumo(); open(`${repo()}/issues/new?title=${encodeURIComponent('Check-in nível ' + r.nivel)}&body=${encodeURIComponent('Toque em Create para atualizar o placar. O código leva só nome, visual e nível; metas não.\n\n`' + c + '`')}`, '_blank', 'noopener'); }
