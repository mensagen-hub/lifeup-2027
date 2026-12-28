// Leva o save para a conta e traz de volta. O aparelho continua sendo o dono do jogo: sem internet nada muda para quem joga,
// e o que ficou para trás sobe quando a rede volta. O servidor recusa versão velha; aqui os dois saves são juntados, nunca trocados em silêncio.
import { novo, saneia } from '../jogo/estado.js';
import { conta as contaAtual, comConta, rpc, aparelho, aoMudarConta } from './conta.js';
import { guarda, trava } from './rede.js';
import { juntar, comparar, fotografa, iguais, paraNuvem, temProgressoDeVerdade, mudouDesde, cartao, lido, comListas } from './juncao.js';

const ELO = 'lifeup2027:nuvem', PENDE = 'lifeup2027:nuvem-p', ANTES = 'lifeup2027:antes', DONO = 'lifeup2027:dono';   // DONO: última conta que este aparelho usou
const CALMA = 4000, FOLGA = 45000, TENTA = [15000, 30000, 60000, 120000, 300000, 600000];

// ler(): save vivo. gravar(save): põe no jogo e no aparelho (a chamada de mudou() que isso causar é ignorada).
// aoMudar({ fase, em, comparacao, erro }): desligada | em-dia | pendente | enviando | sem-internet | perguntar | erro
// juntou(save): opcional, avisa que veio progresso de outro aparelho
export function criaSincronia({ ler, gravar, aoMudar = () => {}, juntou = () => {}, servidor, relogio = () => Date.now(), agenda = (f, ms) => { const t = setTimeout(f, ms); return () => clearTimeout(t); } }) {
  const sv = servidor ?? {
    conta: contaAtual, salvar: (dados, versao_base, op) => rpc('salvar', { dados, versao_base, aparelho: aparelho() }, { prazo: 30000, ...op }),
    versao: async () => (await comConta('/rest/v1/saves?select=versao', { metodo: 'GET' }))?.[0]?.versao ?? 0,
    baixar: async () => (await comConta('/rest/v1/saves?select=versao,dados,aparelho,atualizado', { metodo: 'GET', prazo: 30000 }))?.[0] ?? null,
  };
  let est = { fase: 'desligada', em: null, comparacao: null, erro: null }, mexeu = 0, aplicando = false, cancela = null, ultimo = 0, falhas = 0, correndo = null, denovo = false, doServidor = null, parou = true;
  const muda = o => { est = { ...est, erro: null, ...o }; aoMudar(est); return est; };
  const elo = () => { const e = guarda.le(ELO), c = sv.conta(); return e && c && e.pessoa === c.id ? e : null; };
  const amarra = (versao, save) => { guarda.poe(ELO, { pessoa: sv.conta().id, versao, base: fotografa(save), em: relogio() }); guarda.poe(DONO, sv.conta().id); };
  const aplica = s => { aplicando = true; try { gravar(saneia(s)); } finally { aplicando = false; } };
  const marca = ms => { cancela?.(); cancela = agenda(() => { cancela = null; sincroniza(); }, ms); };

  // Envia e, se outro aparelho chegou antes, junta e tenta de novo
  async function envia(versao, base, op) {
    for (let i = 0; i < 6; i++) {
      const antes = mexeu, meu = ler(), r = await sv.salvar(paraNuvem(meu), versao, op);
      if (r.ok) { amarra(r.versao, meu); if (mexeu === antes) guarda.tira(PENDE); return; }
      const dele = lido(r.dados); if (!dele) throw Object.assign(Error('save'), { tipo: 'recusado', motivo: 'save da conta ilegível' });
      const agora = ler(), novo = juntar(agora, dele, base); aplica(novo); juntou(novo); versao = r.versao; base = fotografa(dele);
      if (iguais(novo, dele)) { amarra(versao, novo); guarda.tira(PENDE); return; }
    }
    throw Object.assign(Error('disputa'), { tipo: 'servidor' });
  }
  async function passo(op) {
    if (!sv.conta()) { doServidor = null; return muda({ fase: 'desligada', comparacao: null }); }
    if (est.fase === 'perguntar' && doServidor?.pessoa === sv.conta().id) return est;       // espera a pessoa escolher
    const save = ler(); if (!save) return muda({ fase: 'em-dia' });
    // Save zerado num aparelho que já tinha progresso é acidente ou recomeço, nunca "desfiz tudo": volta a tratar como aparelho novo
    let e = elo(); if (e?.base?.eventos.length && !temProgressoDeVerdade(save)) { e = null; guarda.tira(PENDE); } muda({ fase: 'enviando' });
    if (e) {
      if (guarda.le(PENDE) || mudouDesde(e.base, save)) await envia(e.versao, e.base, op);
      else if (await sv.versao() !== e.versao) {
        const d = await sv.baixar(), dele = d && lido(d.dados);
        if (!d) await envia(0, null, op);
        else if (dele) { const novo = juntar(ler(), dele, e.base); aplica(novo); juntou(novo); amarra(d.versao, dele); if (!iguais(novo, dele)) { guarda.poe(PENDE, 1); await envia(d.versao, fotografa(dele), op); } }
      }
    } else {                                                                              // primeira vez desta conta neste aparelho
      const d = await sv.baixar(), dele = d && lido(d.dados);
      if (d && !dele) throw Object.assign(Error('save'), { tipo: 'recusado', motivo: 'save da conta ilegível' });
      const dono = guarda.le(DONO);                                                        // aparelho emprestado: o progresso daqui é de outra conta, então pergunta sempre
      if (dono && dono !== sv.conta().id && temProgressoDeVerdade(ler())) { doServidor = { pessoa: sv.conta().id, versao: d?.versao ?? 0, save: dele }; return muda({ fase: 'perguntar', comparacao: { situacao: 'outra-conta', recomendado: 'conta', aparelho: cartao(ler()), conta: dele && cartao(dele, d.atualizado, d.aparelho), junto: null } }); }
      const c = comparar(ler(), dele, { atualizado: d?.atualizado, deOnde: d?.aparelho });
      if (c.situacao === 'perguntar') { doServidor = { pessoa: sv.conta().id, versao: d.versao, save: dele }; return muda({ fase: 'perguntar', comparacao: c }); }
      if (dele && ['igual', 'so-conta', 'conta-tem-tudo'].includes(c.situacao)) { if (c.situacao !== 'igual') { const meu = ler(), fica = comListas(dele, meu); if (temProgressoDeVerdade(meu)) guarda.poe(ANTES, meu); aplica(fica); juntou(fica); if (!iguais(fica, dele)) { guarda.poe(PENDE, 1); return envia(d.versao, fotografa(dele), op).then(emDia); } } amarra(d.versao, dele); guarda.tira(PENDE); }
      else { if (dele) aplica(comListas(ler(), dele)); await envia(d?.versao ?? 0, null, op); }
    }
    return emDia();
  }
  const emDia = () => muda({ fase: guarda.le(PENDE) ? 'pendente' : 'em-dia', em: relogio(), comparacao: null });
  function sincroniza(op) {
    if (parou) return Promise.resolve(est);
    if (correndo) { denovo = true; return correndo; }
    cancela?.(); cancela = null; ultimo = relogio();
    return correndo = trava('lifeup-nuvem', () => passo(op)).then(r => { falhas = 0; if (guarda.le(PENDE) && est.fase !== 'perguntar') marca(FOLGA); return r; }, x => {
      if (x.tipo === 'sessao') return muda({ fase: 'desligada', erro: 'sessao' });
      if (x.tipo === 'recusado') return muda({ fase: 'erro', erro: x.motivo || 'recusado' });          // insistir não resolve: tenta de novo quando o save mudar
      marca(TENTA[Math.min(falhas++, TENTA.length - 1)]); return muda({ fase: x.tipo === 'sem-internet' ? 'sem-internet' : 'erro', erro: x.tipo ?? String(x.message) });
    }).finally(() => { correndo = null; if (denovo) { denovo = false; marca(CALMA); } });
  }
  const voltou = () => { falhas = 0; sincroniza(); }, visivel = () => { if (globalThis.document?.hidden) { if (guarda.le(PENDE) && est.fase !== 'perguntar') sincroniza({ mesmoFechando: true }); } else if (relogio() - ultimo > FOLGA) sincroniza(); };
  let solta = () => {};
  return {
    estado: () => est,
    // Liga os ouvintes e faz a primeira conversa. Pode ser chamada mesmo sem conta: acorda sozinha quando a pessoa entrar.
    comeca() {
      if (!parou) return sincroniza(); parou = false;
      const f = aoMudarConta(m => { if (m === 'entrou') { doServidor = null; est.fase = 'enviando'; sincroniza(); } else { cancela?.(); doServidor = null; if (m === 'saiu') { guarda.tira(ELO); guarda.tira(PENDE); } muda({ fase: 'desligada', comparacao: null, erro: m === 'expirou' ? 'sessao' : null }); } });
      globalThis.addEventListener?.('online', voltou); globalThis.document?.addEventListener('visibilitychange', visivel);
      solta = () => { f(); globalThis.removeEventListener?.('online', voltou); globalThis.document?.removeEventListener('visibilitychange', visivel); };
      return sincroniza();
    },
    para() { parou = true; cancela?.(); cancela = null; solta(); },
    // Chame a cada gravação do jogo. É barato: só marca e agenda.
    mudou() {
      if (aplicando || parou || !sv.conta()) return; mexeu++; guarda.poe(PENDE, 1); if (est.fase === 'perguntar') return;
      if (est.fase !== 'enviando' && est.fase !== 'pendente') muda({ fase: est.fase === 'sem-internet' ? 'sem-internet' : 'pendente' });
      if (!correndo && !(falhas && cancela)) marca(Math.max(CALMA, FOLGA - (relogio() - ultimo)));
    },
    agora: () => sincroniza(),
    // escolha: 'juntar' (recomendado) | 'aparelho' | 'conta'. O lado que não ficou é guardado: o da conta no histórico, o do aparelho em saveDeAntes().
    async escolhe(escolha) {
      if (est.fase !== 'perguntar' || !doServidor) return est; const { versao, save } = doServidor, meu = ler();
      if (escolha !== 'aparelho') guarda.poe(ANTES, meu);
      if (escolha === 'conta' && !save) { aplica(novo()); guarda.poe(DONO, sv.conta().id); guarda.tira(PENDE); doServidor = null; return muda({ fase: 'em-dia', comparacao: null }); }   // conta nova: começa do zero
      if (!save) { doServidor = null; est.fase = 'pendente'; guarda.poe(DONO, sv.conta().id); return sincroniza(); }
      if (escolha === 'conta') { aplica(save); amarra(versao, save); guarda.tira(PENDE); doServidor = null; return muda({ fase: 'em-dia', em: relogio(), comparacao: null }); }
      if (escolha === 'juntar') aplica(juntar(meu, save));
      // sobe já contando a versão da conta como vista; se outro aparelho mexeu no meio, envia() junta de novo
      amarra(versao, save); guarda.poe(PENDE, 1); if (escolha === 'aparelho') { const e = guarda.le(ELO); guarda.poe(ELO, { ...e, base: null }); }
      doServidor = null; est.fase = 'pendente'; return sincroniza();
    },
    saveDeAntes: () => { const s = guarda.le(ANTES); return s && saneia(s); },
    historico: () => comConta('/rest/v1/saves_historico?select=versao,aparelho,atualizado&order=versao.desc', { metodo: 'GET' }),
    async voltaPara(versao) { const r = await rpc('voltar_save', { versao }); const s = r?.ok && lido(r.dados); if (!s) return { ok: false, motivo: r?.motivo ?? 'versao' }; guarda.poe(ANTES, ler()); aplica(s); amarra(r.versao, s); guarda.tira(PENDE); muda({ fase: 'em-dia', em: relogio() }); return { ok: true }; },
  };
}
