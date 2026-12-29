


import { J, E, R, C, h, ic, mudaConfig, muda, grava, hoje, resumo, contexto, atualizaClima, refaz, vai, temNuvem, petAtual, tarde } from './app.js';
import { troca, aviso, calmo, vibra, espera, prefs, usaTema } from './base.js';
import { folha, dentro, botao, palavra, selo } from './pecas.js';
import { ambiente, bicho, coisa, corpo } from './palco.js';
import { momentoDe, leveDe, semanaLeve, estaLeve } from '../jogo/ciclo.js';
import { lista } from './palavras.js';
import { som, liga } from './som.js';
import { estilo, fundoSimples, usaSimples } from './estilo.js';
await Promise.all([estilo('pecas'), estilo('conta')]);
const conta = () => tarde(() => import('./conta.js'));

const HUMOR = [['tranquilo', 'Tranquilo', 'Sem pressa. A gente vai.'], ['divertido', 'Divertido', 'Bora, que o sofá não paga boleto.'], ['debochado', 'Debochado', 'Chegou com cara de protagonista.'], ['semfiltro', 'Sem filtro', 'Pô, que bom que você veio. Bora?']];
const RES = [['joelho', 'Joelho', 'o joelho'], ['coluna', 'Coluna', 'a coluna'], ['cardio', 'Fôlego', 'o fôlego'], ['gravidez', 'Gravidez', 'a gravidez'], ['sem_exercicio', 'Sem exercício']], TEMPO = [['curto', 'Corrido'], ['normal', 'Normal'], ['livre', 'Folgado']];
const FERIAS = [[3, 'Três dias'], [7, 'Uma semana'], [15, '15 dias'], [30, 'Um mês']];
const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'], DIAS_DO_MES = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31], dois = n => String(n).padStart(2, '0');
const porExtenso = md => { const [m, d] = md.split('-').map(Number); return `${d === 1 ? '1º' : d} de ${MESES[m - 1]}`; }, curta = d => d.split('-').slice(1).reverse().map(Number).join('/');
 
const quem = () => { const p = petAtual(); return p && bicho(p); };

 
const meio = (t, nota) => h('span.meio', h('span.t3', t), h('span.nota', { hidden: !nota }, nota));
 
export function chave(titulo, { nota, ve, vira, k = titulo, icone } = {}) {
  const b = h('button.linha', { role: 'switch', 'data-foco': k, onclick: async () => { const r = vira(); b.pinta(); if (r?.then) { await r; b.pinta(); } } }, icone && ic(icone), meio(titulo, nota), h('span.chave', { 'aria-hidden': 'true' }));
  b.pinta = () => b.setAttribute('aria-checked', String(!!ve())); b.pinta(); return b;
}
 
export function linha(titulo, faz, { nota, valor, k = titulo, icone, vai = true } = {}) {
  const m = meio(titulo, nota), v = h('span.valor', { hidden: !valor }, valor), b = h('button.linha', { onclick: e => { som('clique'); return faz(e); }, 'data-foco': k }, icone && ic(icone), m, v, vai && ic('seta'));
  b.diz = o => { if ('titulo' in o) m.firstChild.textContent = o.titulo; if ('nota' in o) { m.lastChild.textContent = o.nota || ''; m.lastChild.hidden = !o.nota; } if ('valor' in o) { v.textContent = o.valor || ''; v.hidden = !o.valor; } }; return b;
}
 
export function umDe(rotulo, classe, opcoes, atual, escolhe, item = '') {
  const L = opcoes.map(([id, ...x]) => h('button' + item, { role: 'radio', 'data-v': id, 'data-foco': rotulo + id, onclick: () => poe(String(id)) }, x)), g = h('div' + classe, { role: 'radiogroup', 'aria-label': rotulo }, L);
  g.marca = v => { let tem = false; for (const b of L) { const on = b.dataset.v === String(v); tem ||= on; b.setAttribute('aria-checked', String(on)); b.tabIndex = on ? 0 : -1; } if (!tem && L[0]) L[0].tabIndex = 0; };
  const poe = (v, seta) => { g.marca(v); escolhe(v, seta); };
  g.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key], i = L.indexOf(document.activeElement); if (!d || i < 0) return; e.preventDefault(); let n = i; do n = (n + d + L.length) % L.length; while (L[n].hidden); L[n].focus(); poe(L[n].dataset.v, true); });
  g.marca(atual); return g;
}
 
const liga1 = (k, t, o = {}) => chave(t, { k, ...o, ve: () => J.s.config[k], vira: () => { const c = J.s.config; mudaConfig({ [k]: !c[k] }); if (k === 'som' && !c.som) { liga(); setTimeout(() => som('feito'), 60); } else som('clique'); if (k === 'vibra') vibra(18); if (k === 'lembretes' && !c.lembretes) pedeAviso(); } });

 
export function ajustes() {
  const c = () => J.s.config, cx = h('div.ajustes'); let nuvem = null, relogio, preso = null;   
  const grupo = (id, t, ...x) => h('section', { 'aria-labelledby': 'aj-' + id }, h('h2.aj-grupo', { id: 'aj-' + id }, t), h('div.lista', x));
  const fala = linha('Jeito de falar', () => falas(pinta), { icone: 'conversa' }), cid = linha('Cidade', () => cidade(pinta), { icone: 'mapa' }), dat = linha('Suas datas', () => datas(pinta), { icone: 'calendario' }), sug = linha('Sugestões', () => sugestoes(pinta, nuvem), { icone: 'alvo' }), des = linha('Dar um tempo', () => ferias(pinta), { k: 'ferias', icone: 'ferias' });
  const daConta = linha('Conta', () => conta().then(m => m.abreConta()), { k: 'conta', icone: 'nuvem' }), copia = linha('Cópia do jogo', () => copias(pinta, () => { j.fecha('mudo'); vai('inicio', { chegou: true }); }), { k: 'copia', icone: 'copiar' }), luz = linha('Aparência', () => aparencia(pinta), { icone: 'sol' }); daConta.classList.add('para-conta');
  const noIphone = /iPhone|iPad/.test(navigator.userAgent) && !navigator.standalone, instala = linha('Instalar no celular', () => instalar().then(pinta), { icone: 'baixar' }), lugarUso = h('div', { hidden: true }), apaga = linha('Apagar tudo', () => apagaTudo(!!nuvem && !nuvem.fora), { k: 'apagar', icone: 'lixeira', vai: false }); apaga.classList.add('aj-apaga');
  const r = resumo(), nome = h('h2.t2', { id: 'aj-guarda' }, J.s.nome);
  cx.append(h('section.aj-guarda', { 'aria-labelledby': 'aj-guarda' }, h('div.aj-eu', corpo(J.s.visual, null, { corte: 'busto' }), h('div', nome, h('p.nota', `Nível ${r.nivel}`, r.diasAtivos > 0 && `, ${r.diasAtivos === 1 ? 'um dia' : `${r.diasAtivos} dias`} em jogo`))), h('div.lista', daConta, copia, instala)),
    h('div.aj-resto', grupo('jogo', 'Seu jogo', fala, sug, dat, cid, linha('Lembretes na agenda', agenda, { nota: 'Tocam com o jogo fechado', icone: 'sino' }), c().lembretes && liga1('lembretes', 'Lembretes', { nota: 'Com o jogo aberto', icone: 'sino' })),
      grupo('tela', 'Tela e som', luz, liga1('som', 'Som', { icone: 'som' }), 'vibrate' in navigator && liga1('vibra', 'Vibração', { icone: 'vibra' }))),
    h('div.aj-pausa', grupo('pausa', 'Quando precisar', des, linha('Precisa conversar?', conversar, { nota: 'CVV, dia e noite, pelo 188', icone: 'telefone' }))),
    h('div.lista.aj-dados', lugarUso, linha('Privacidade', privacidade, { icone: 'escondido' }), apaga));
  function pinta() {
    if (!J.s) return; const g = c(), dia = hoje(), fer = J.s.ferias.find(f => f.de <= dia && dia <= f.ate), leves = g.restricoes.map(r => RES.find(x => x[0] === r)?.[2]).filter(Boolean);
    fala.diz({ valor: (HUMOR.find(x => x[0] === g.humor) || HUMOR[1])[1] }); cid.diz({ valor: g.cidade === 'sua região' ? 'Onde estou' : g.cidade || 'Desligada' }); luz.diz({ valor: TEMAS.find(x => x[0] === prefs.tema)?.[1] });
    dat.diz({ valor: [g.aniversario && porExtenso(g.aniversario), g.pagamento && 'dia ' + g.pagamento].filter(Boolean).join(' e ') });
    sug.diz({ valor: TEMPO.find(x => x[0] === g.tempo)?.[1], nota: g.restricoes.includes('sem_exercicio') ? 'Sem exercício' : leves.length ? 'Pegando leve com ' + lista(leves) : '' });
    des.diz(fer ? { titulo: 'Voltar das férias', valor: 'Até ' + curta(fer.ate), nota: 'Nada vence enquanto isso' } : { titulo: 'Dar um tempo', valor: estaLeve(J.s, dia) ? 'Semana leve' : '', nota: '' });
    daConta.hidden = !nuvem; if (nuvem) daConta.diz({ valor: nuvem.texto }); copia.diz({ valor: J.s.visto.copia ? 'Em ' + curta(J.s.visto.copia) : '' }); instala.hidden = !preso || !preso.interno && !J.instala && !noIphone; if (preso?.interno) instala.diz({ titulo: preso.app ? `Guardar fora do ${preso.app}` : 'Guardar no navegador' });
  }
  const j = dentro({ titulo: 'Ajustes', classe: 'aj-tela', corpo: cx, aoFechar: () => clearInterval(relogio) }); pinta(); aqui().then(n => { preso = n; pinta(); }).catch(() => {}); setTimeout(() => import('./conta.js').catch(() => {}), 500);
  if (temNuvem()) {
    const ve = async () => { const [m, { conta: eu }] = await Promise.all([import('./conta.js'), import('../nuvem/conta.js')]), e = m.estadoNuvem(); nuvem = { ...e, fora: !eu() }; if (cx.isConnected) pinta(); }; ve().catch(() => {}); relogio = setInterval(() => ve().catch(() => {}), 1500);
    import('../nuvem/uso.js').then(m => lugarUso.replaceWith(chave('Contagem anônima', { nota: 'Sem nome nem meta', icone: 'escondido', ve: m.usoLigado, vira: () => { m.desligaUso(m.usoLigado()); som('clique'); } }))).catch(() => {});
  } return j;
}

 
const TEMAS = [['auto', 'Automático', 'tarde', 'noite'], ['claro', 'Claro', 'manha'], ['escuro', 'Escuro', 'noite']];
const janela = (...horas) => h('span.aj-janela', { 'aria-hidden': 'true' }, horas.map(q => h('span', { 'data-hora': q }, ambiente('quarto', { hora: q }))));
function aparencia(depois) {
  const pede = matchMedia('(prefers-reduced-motion: reduce)').matches && !J.s.config.menosMov;
  return folha({ titulo: 'Com que luz?', corpo: [umDe('Aparência', '.aj-temas', TEMAS.map(([id, t, ...horas]) => [id, janela(...horas), h('span', t), selo()]), prefs.tema, v => { usaTema(v); som('clique'); depois?.(); }, '.opcao'), h('p.nota', 'No automático, a luz segue a hora do dia.'),
    h('div.lista', liga1('menosMov', 'Reduzir movimento', { nota: pede && 'Seu aparelho já pede assim' }), chave('Fundo simplificado', { nota: 'Para celular mais antigo', ve: fundoSimples, vira: () => { usaSimples(!fundoSimples()); som('clique'); refaz(); } }))] });
}

 
function copias(depois, voltou) {
  const f = folha({ titulo: 'Leve seu jogo com você', quem: coisa('ecobag'), corpo: h('p', 'Uma cópia guarda nível, metas e roupas num arquivo. Em outro aparelho, tudo volta como estava.'), acoes: [botao([ic('baixar'), 'Guardar uma cópia'], () => conta().then(m => { f.fecha(); m.guardaCopia(); depois?.(); }).catch(() => {})), botao('Trazer uma cópia', () => { som('clique'); conta().then(m => m.trazCopia(() => { f.fecha('mudo'); voltou(); })).catch(() => {}); }, '.segundo')] }); return f;
}
const aqui = () => import('../nuvem/navegador.js').then(m => m.navegador());
 
export async function instalar() { if ((await aqui()).interno) return (await conta()).abreFora(); if (!J.instala) return naTela(); J.instala.prompt(); await J.instala.userChoice; J.instala = null; }
 
function naTela() {
  const passo = (icone, ...t) => h('li', ic(icone), h('span', t)), b = t => h('b', t), pronta = () => J.s.visto.copia === hoje(), guarda = botao([ic('baixar'), 'Guardar uma cópia'], () => conta().then(m => { m.guardaCopia(); pinta(); }).catch(() => {}));
  const f = folha({ titulo: 'O jogo na tela do celular', quem: h('img.aj-icone', { src: 'icone-192.png', alt: '' }) }), pinta = () => f.troca({ corpo: h('div', h('p', 'O ícone abre um jogo novo, e a cópia leva o seu para lá.'), h('ol.aj-passos', h('li', pronta() ? selo() : ic('baixar'), h('span', pronta() ? 'Cópia guardada nos seus arquivos.' : 'Guarde uma cópia, no botão aqui embaixo.')), passo('compartilhar', 'Toque em ', b('Compartilhar'), ', na barra do navegador.'), passo('mais', 'Escolha ', b('Adicionar à Tela de Início'), '.'), passo('personagem', 'Abra pelo ícone, toque em ', b('Já tenho um jogo'), ' e escolha a cópia.'))), acoes: pronta() ? botao('Entendi', () => f.fecha()) : guarda });
  pinta(); return f;
}

 
async function privacidade() {
  try { const [r] = await Promise.all([fetch(new URL('../../privacidade.html', import.meta.url)), estilo('privacidade')]); if (!r.ok) throw Error(r.status); const texto = new DOMParser().parseFromString(await r.text(), 'text/html').querySelector('#texto'); texto.removeAttribute('id'); dentro({ titulo: 'Privacidade', classe: 'aj-tela', corpo: document.importNode(texto, true) }); }
  catch { aviso(navigator.onLine === false ? 'Sem internet para abrir isso agora.' : 'Isso não abriu. Tente de novo.', { tipo: 'ruim' }); }
}

 
function falas(depois) {
  const f = folha({ titulo: 'Como eu falo com você?', quem: quem(), corpo: umDe('Jeito de falar', '.aj-falas', HUMOR.map(([id, t, s]) => [id, h('span.meio', h('span.t3', t), h('span.nota', s)), selo()]), J.s.config.humor, async (id, seta) => { mudaConfig({ humor: id }); depois?.(); som('clique'); vibra(8); if (seta) return; await espera(calmo() ? 0 : 340); f.fecha(); }, '.opcao') }); return f;
}
 
function datas(depois) {
  const g = () => J.s.config, trecho = (t, vazio, faz, k) => h('button' + (t ? '' : '.vazia'), { 'data-foco': k, onclick: () => { som('clique'); faz(); } }, t || vazio), foca = q => setTimeout(() => f.el.querySelector(q)?.focus({ preventScroll: true }), 30);
  const frase = () => [h('p.nota', 'Rende missão especial no dia certo.'), h('p.aj-frase', 'Faço aniversário em ', trecho(g().aniversario && porExtenso(g().aniversario), 'que dia?', festa, 'aj-niver')), h('p.aj-frase', g().pagamento ? 'Recebo no ' : 'Recebo no dia ', trecho(g().pagamento && 'dia ' + g().pagamento, 'qual?', salario, 'aj-paga'))];
  const volta = (o, k) => { if (o) mudaConfig(o); depois?.(); f.troca({ titulo: 'Suas datas', corpo: frase(), acoes: botao('Pronto', () => f.fecha()) }); foca(`[data-foco=${k}]`); }, saidas = (tem, o, k) => h('div.aj-saidas', palavra('Voltar', () => { som('clique'); volta(null, k); }), tem && palavra('Tirar esta data', () => { som('clique'); volta(o, k); }));
  const escolheu = async (o, k) => { som('clique'); vibra(8); await espera(calmo() ? 0 : 260); if (f.el.isConnected) volta(o, k); }, numeros = n => Array.from({ length: n }, (_, i) => [i + 1, String(i + 1)]);
  function festa() {
    let [m, d] = (g().aniversario || '-').split('-').map(Number); const tinha = !!g().aniversario, pode = () => { [...dias.children].forEach((b, i) => { b.hidden = i >= (DIAS_DO_MES[m - 1] || 31); }); if (d > (DIAS_DO_MES[m - 1] || 31)) dias.marca(d = 0); }, fim = seta => m && d && !seta && escolheu({ aniversario: `${dois(m)}-${dois(d)}` }, 'aj-niver');
    const mes = umDe('Mês do aniversário', '.etiquetas.aj-meses', MESES.map((n, i) => [i + 1, h('span', { 'aria-hidden': 'true' }, n.slice(0, 3)), h('span.sr', n)]), m, (v, seta) => { m = +v; pode(); som('clique'); if (tinha && d) mudaConfig({ aniversario: `${dois(m)}-${dois(d)}` }); else fim(seta); }), dias = umDe('Dia do aniversário', '.aj-dias', numeros(31), d, (v, seta) => { d = +v; som('clique'); fim(seta); });
    f.troca({ titulo: 'Quando é a festa?', corpo: [mes, dias], acoes: saidas(g().aniversario, { aniversario: null }, 'aj-niver') }); pode(); foca('.aj-meses [tabindex="0"]');
  }
  function salario() { f.troca({ titulo: 'Quando cai o salário?', corpo: [umDe('Dia do salário', '.aj-dias', numeros(31), g().pagamento, (v, seta) => { if (seta) mudaConfig({ pagamento: +v }); else escolheu({ pagamento: +v }, 'aj-paga'); }), h('p.nota', 'Em mês curto, vale o último dia.')], acoes: saidas(g().pagamento, { pagamento: null }, 'aj-paga') }); foca('.aj-dias [tabindex="0"]'); }
  const f = folha({ titulo: 'Suas datas', quem: coisa('ac-bandeirinha'), corpo: frase(), acoes: botao('Pronto', () => f.fecha()), aoFechar: depois }); return f;
}
function sugestoes(depois, nuvem) {
  const g = J.s.config, muda1 = (e, id) => { const r = J.s.config.restricoes, on = r.includes(id); mudaConfig({ restricoes: on ? r.filter(x => x !== id) : [...r, id] }); e.currentTarget.setAttribute('aria-pressed', String(!on)); som('clique'); };
  const f = folha({ titulo: 'Sugestões do seu tamanho', quem: quem(), aoFechar: depois, corpo: h('div.aj-sug', h('h3.t3', 'Seu tempo anda'), umDe('Seu tempo', '.regua', TEMPO, g.tempo, v => { mudaConfig({ tempo: v }); som('clique'); }), h('h3.t3', { id: 'aj-leve' }, 'Pegar leve com'), h('div.etiquetas', { role: 'group', 'aria-labelledby': 'aj-leve' }, RES.map(([id, t]) => h('button', { 'aria-pressed': String(g.restricoes.includes(id)), onclick: e => muda1(e, id) }, t))),
    h('p.nota', nuvem && !nuvem.fora ? 'Só muda as sugestões. O jogo não substitui quem cuida da sua saúde.' : 'Fica só neste aparelho. O jogo não substitui quem cuida da sua saúde.')), acoes: botao('Pronto', () => f.fecha()) }); return f;
}

 
export function cidade(depois) {
  const c = J.s.config, cl = contexto().clima, agoraLa = !c.cidade ? '' : cl.fonte === 'estimado' ? `${c.cidade === 'sua região' ? 'O tempo daí' : c.cidade} não respondeu agora. Tento de novo daqui a pouco.` : `${c.cidade === 'sua região' ? 'Aí' : c.cidade}: ${Math.round(cl.temp)}°${Math.round(cl.sensacao) === Math.round(cl.temp) ? '' : `, sensação de ${Math.round(cl.sensacao)}°`}.`; let vez = 0, relogio;
  const privado = 'Daqui só saem a posição aproximada e a cidade que você digitar, para o Open-Meteo dizer o tempo.', recado = h('span.recado', { role: 'status' }, privado), i = h('input', { id: 'aj-cidade', placeholder: 'Nome da cidade', autocomplete: 'address-level2', enterKeyHint: 'search', 'aria-describedby': 'aj-recado' }), res = h('ul.aj-achou'), campo = h('div.campo', h('label', { htmlFor: 'aj-cidade' }, c.cidade ? 'Outra cidade' : 'Sua cidade'), i, recado); recado.id = 'aj-recado';
  const diz = (t, erro) => { recado.textContent = t; campo.classList.toggle('erro', !!erro); i.setAttribute('aria-invalid', String(!!erro)); }, livre = v => { daqui.hidden = sair.hidden = !v; };
  const poe = async (nome, lat, lon) => {
    mudaConfig({ cidade: nome, lat: Math.round(lat * 100) / 100, lon: Math.round(lon * 100) / 100 }); J.clima = null; refaz(); f.fecha(); som('feito'); vibra(12); aviso(nome === 'sua região' ? 'O céu daqui segue o daí.' : `O céu daqui segue o de ${nome}.`, { tipo: 'bom' });
    await atualizaClima(true); depois?.(); if (!J.clima || J.clima.fonte === 'estimado') aviso('Cidade salva. O tempo de lá não respondeu ainda.');
  };
  const busca = async () => {
    clearTimeout(relogio); const q = i.value.trim(), v = ++vez; if (q.length < 2) { troca(res); livre(true); return diz(privado); } if (navigator.onLine === false) return diz('Sem internet para procurar agora.', true); livre(false); diz('Procurando');
    let l = null; try { l = await C.buscaCidade(q); } catch {} if (v !== vez || !f.el.isConnected) return; if (!l) { troca(res); livre(true); return diz('O serviço do tempo não respondeu. Tente daqui a pouco.', true); } if (!l.length) { troca(res); livre(true); return diz('Não achei. Tente a cidade vizinha.', true); }
    diz(l.length === 1 ? 'É esta?' : 'Qual delas?'); troca(res, l.slice(0, 5).map(x => h('li', linha(x.cidade, () => poe(x.cidade, x.lat, x.lon), { nota: [x.estado, x.pais].filter(Boolean).join(', ') }))));
  };
  i.addEventListener('input', () => { clearTimeout(relogio); vez++; if (i.value.trim().length < 2) busca(); else relogio = setTimeout(busca, 500); }); i.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); busca(); } });
  const daqui = botao(c.cidade ? 'Usar onde estou agora' : 'Usar onde estou', () => {
    if (!navigator.geolocation) return diz('Este aparelho não informa o lugar. Escreva a cidade.', true); if (daqui.getAttribute('aria-busy')) return; daqui.setAttribute('aria-busy', 'true'); daqui.firstChild.textContent = 'Achando você'; const fim = () => { daqui.removeAttribute('aria-busy'); daqui.firstChild.textContent = 'Usar onde estou'; };
    navigator.geolocation.getCurrentPosition(p => { fim(); if (f.el.isConnected) poe('sua região', p.coords.latitude, p.coords.longitude); }, () => { fim(); diz('Sem acesso ao lugar. Escreva a cidade, funciona igual.', true); }, { timeout: 8000, maximumAge: 36e5 });
  });
  const sair = palavra(c.cidade ? 'Desligar o tempo' : 'Deixar desligado', () => { som('clique'); if (c.cidade) { mudaConfig({ cidade: null, lat: null, lon: null }); J.clima = null; refaz(); depois?.(); } f.fecha(); });
  const f = folha({ titulo: 'Se chover aí, chove aqui.', quem: coisa('ac-nuvem'), corpo: [agoraLa && h('p.aj-la', agoraLa), campo, res], acoes: [daqui, sair], aoFechar: () => { clearTimeout(relogio); vez++; } }); return f;
}

 
export function ferias(depois) {
  const d = hoje(), at = J.s.ferias.find(f => f.de <= d && d <= f.ate), antes = J.s.ferias, volta = o => ({ acao: 'Desfazer', faz: () => { muda(o); som('volta'); depois?.(); } }), leveAntes = { visto: { ...J.s.visto } };
  if (at) { muda({ ferias: antes.map(f => f === at ? { ...f, ate: R.somaDias(d, -1) } : f).filter(f => f.ate >= f.de) }); depois?.(); som('feito'); return aviso('Que bom ter você de volta.', volta({ ferias: antes })); }
  const leve = estaLeve(J.s, d), liga2 = n => { muda({ ferias: [...antes, { de: d, ate: R.somaDias(d, n - 1) }] }); f.fecha(); depois?.(); som('feito'); vibra(12); aviso('Férias ligadas. Vai descansar.', { tipo: 'bom', ...volta({ ferias: antes }) }); };
  const deLeve = () => { grava(leve ? { ...J.s, visto: { ...J.s.visto, leveAte: null } } : semanaLeve(J.s, d)); f.fecha(); depois?.(); som('feito'); aviso(leve ? 'De volta ao seu ritmo.' : 'Semana leve. Pouco já é bastante.', { tipo: 'bom', acao: 'Desfazer', faz: () => { grava({ ...J.s, visto: { ...J.s.visto, leveAte: leveAntes.visto.leveAte ?? null } }); som('volta'); depois?.(); } }); };
  const f = folha({ titulo: 'Dar um tempo', quem: coisa('ac-guardachuva'), corpo: [h('p.aj-antes', 'De férias, as metas param e o ritmo não cai.'), h('div.lista', FERIAS.map(([n, t]) => linha(t, () => liga2(n), { valor: 'até ' + curta(R.somaDias(d, n - 1)), vai: false })))], acoes: botao(leve ? 'Sair da semana leve' : 'Só pegar leve esta semana', deLeve, '.segundo') }); return f;
}
 
export const conversar = () => folha({ titulo: 'Precisa conversar?', corpo: h('div.aj-cvv', h('p', 'O CVV atende de graça, dia e noite, pelo telefone ', h('b', '188'), '. Também por chat e e-mail, em cvv.org.br.'), h('p', 'Se você está em perigo agora, ligue ', h('b', '192'), '.')), acoes: [h('a.botao', { href: 'tel:188' }, ic('telefone'), 'Ligar 188'), h('a.botao.segundo', { href: 'tel:192' }, ic('telefone'), 'Ligar 192')] });

 
function apagaTudo(naConta) {
  const p = petAtual()?.nome, apaga = async e => { e.currentTarget.setAttribute('aria-busy', 'true'); try { if (temNuvem()) await (await import('../nuvem/conta.js')).sair(); } catch {} await E.apagar(); location.reload(); };
  const f = folha({ titulo: 'Apagar tudo?', corpo: h('p', `${E.chamaDe(J.s.nome)}${p ? p === 'Upa' ? ', a Upa' : ', ' + p : ''}, o nível, as peças e as metas somem deste aparelho. ${naConta ? 'O que está na conta continua lá.' : 'Não dá para voltar.'}`), acoes: [botao('Melhor não', () => f.fecha()), botao('Apagar tudo', apaga, '.apaga'), palavra('Guardar uma cópia antes', () => { som('clique'); conta().then(m => { f.fecha(); m.guardaCopia(); }); })] }); return f;
}

 
async function pedeAviso() { try { if ('Notification' in window && Notification.permission === 'default') await Notification.requestPermission(); } catch {} }
 
export async function agenda() {
  const ms = J.s.metas.filter(m => m.estado === 'ativa' && m.freq.tipo !== 'unica'); if (!ms.length) return aviso('Falta uma meta para lembrar.'); const D = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'], esc = t => t.replace(/([,;\\])/g, '\\$1'), d0 = hoje().replace(/-/g, '');
  const ev = ms.map(m => { const dias = m.freq.tipo === 'dias' ? m.freq.dias : [1, 3, 5, 2, 4, 6, 0].slice(0, m.freq.vezes), ini = Array.from({ length: 7 }, (_, i) => R.somaDias(hoje(), i)).find(d => dias.includes(R.diaSemana(d))).replaceAll('-', ''), [H, Mi] = (m.lembrete || momentoDe(m)?.hora || '19:00').split(':'); return ['BEGIN:VEVENT', `UID:${m.id}@lifeup2027`, `DTSTAMP:${d0}T000000Z`, `DTSTART:${ini}T${H}${Mi}00`, 'DURATION:PT15M', `RRULE:FREQ=WEEKLY;BYDAY=${dias.map(d => D[d]).join(',')};UNTIL=20271231T235959`, `SUMMARY:${esc((momentoDe(m) ? momentoDe(m).nome + ': ' : '') + m.nome)}`, `DESCRIPTION:${esc('Num dia difícil: ' + leveDe(m))}`, 'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:LIFE UP', 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT'].join('\r\n'); });
  const m = await conta().catch(() => null); if (!m) return; m.baixa('lifeup-lembretes.ics', ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//LIFE UP 2027//PT', ...ev, 'END:VCALENDAR'].join('\r\n'), 'text/calendar'); aviso('Abra o arquivo para pôr na agenda. Mudou uma meta? É só repetir.', { ms: 9000 });
}
