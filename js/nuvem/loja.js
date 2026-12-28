// Loja: catálogo, Pix, direitos. Quem decide preço, desconto, vaga e entrega é o servidor; aqui só se pede, espera e mostra.
// As telas usam `loja` (pronta, ligada à conta). criaLoja({ url, chave, sessao, ... }) existe para os testes:
// `sessao(renova)` devolve { token, id } de quem entrou, ou null.
import { NUVEM } from './config.js';
import { conta as quemEntrou, acesso, aoMudarConta } from './conta.js';

const COFRE = 'lifeup2027:loja', FIM = new Set(['pago', 'expirado', 'cancelado', 'estornado', 'analise', 'contestado']);

/** Frase pronta para cada recusa. */
export const RECADOS = {
  sem_conta: 'Entre na sua conta para comprar. Assim a compra é sua em qualquer aparelho.', sem_internet: 'Sem internet agora. Nada foi cobrado.', tente_de_novo: 'Deu um tropeço aqui. Tente de novo em instantes.',
  vendas_fechadas: 'A loja ainda não abriu. Dá para provar tudo de graça.', indisponivel: 'Este ainda não está à venda.', esgotado: 'Acabou. Todas as vagas têm dono.', reservado: 'As últimas vagas estão reservadas para quem está pagando agora. Tente de novo em meia hora.',
  ja_tem: 'Já está no armário.', muitos_abertos: 'Você tem vários Pix esperando. Pague ou cancele um deles.', limite: 'Muitas tentativas seguidas. Espere um pouco.', provedor_fora: 'O Pix não respondeu. Tente de novo: você não vai pagar duas vezes.',
  cupom_invalido: 'Esse cupom não vale para esta compra.', cupom_usado: 'Você já usou esse cupom.', cupom_esgotado: 'Esse cupom acabou.',
  codigo_nao_achado: 'Não achei quem tem esse código, ou a pessoa não recebe presentes.', presente_para_si: 'Esse código é o seu.', sem_presente: 'O clube não dá para presentear.', fora_do_prazo: 'O prazo de 7 dias para desistir já passou.', valor_invalido: 'Escolha um valor de R$ 1 a R$ 1.000.',
};
export class ErroLoja extends Error { constructor(codigo) { super(RECADOS[codigo] ?? RECADOS.tente_de_novo); this.codigo = codigo; } }
export const reais = c => (c / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

export function criaLoja({ url, chave, sessao, busca = (...a) => fetch(...a), cofre = (() => { try { return globalThis.localStorage; } catch { return null; } })(), agora = () => Date.now(), espera = (f, ms) => { const t = setTimeout(f, ms); return () => clearTimeout(t); }, pagina = globalThis.document }) {
  const base = String(url ?? '').replace(/\/$/, ''), le = () => { try { const d = JSON.parse(cofre.getItem(COFRE)); return d && typeof d === 'object' ? d : {}; } catch { return {}; } };
  const poe = d => { try { cofre.setItem(COFRE, JSON.stringify({ ...le(), ...d })); } catch { /* sem espaço: segue sem cópia local */ } };
  const quem = async renova => { try { return (await sessao?.(renova)) ?? null; } catch (e) { if (e?.tipo === 'sessao') return null; throw new ErroLoja(e?.tipo === 'sem-internet' ? 'sem_internet' : 'tente_de_novo'); } };

  async function pede(caminho, corpo, { conta = true, metodo = 'POST' } = {}) {
    if (!base || !chave) throw new ErroLoja('vendas_fechadas'); let r, d = null;
    for (const renova of [false, true]) {
      const eu = conta ? await quem(renova) : null; if (conta && !eu?.token) throw new ErroLoja('sem_conta');
      try { r = await busca(base + caminho, { method: metodo, headers: { apikey: chave, 'content-type': 'application/json', ...(eu ? { authorization: 'Bearer ' + eu.token } : {}) }, body: metodo === 'POST' ? JSON.stringify(corpo ?? {}) : undefined }); d = await r.json().catch(() => null); } catch { throw new ErroLoja('sem_internet'); }
      if (r.status !== 401 || !conta) break; // crachá vencido: renova e tenta mais uma vez
    }
    if (!r.ok) throw new ErroLoja(typeof d?.erro === 'string' ? d.erro : r.status === 401 ? 'sem_conta' : r.status === 429 ? 'limite' : 'tente_de_novo'); return d;
  }

  /** { produtos, aberto, apoio, clube, velho }. Guarda por 10 min; sem internet devolve a cópia com `velho: true` e tudo fechado para compra. */
  async function catalogo({ fresco = false } = {}) {
    const c = le().catalogo; if (!fresco && c && agora() - c.em < 6e5 && agora() >= c.em) return { ...c.dados, velho: false };
    try {
      const [a, b] = await Promise.all([pede('/rest/v1/rpc/catalogo', {}, { conta: false }), pede('/functions/v1/pedido', null, { conta: false, metodo: 'GET' }).catch(() => ({ aberto: false, apoio: false }))]);
      const dados = { produtos: a.produtos, aberto: !!b.aberto, apoio: !!b.apoio, teste: b.ambiente === 'teste', clube: a.clube ?? null }; // clube: { produto, ate } do pacote emprestado no mês
      poe({ catalogo: { em: agora(), dados } }); return { ...dados, velho: false };
    } catch (e) { if (c) return { ...c.dados, aberto: false, apoio: false, velho: true }; throw e; }
  }

  // A chave de cada tentativa fica guardada até o servidor responder: se a internet cair no meio, tocar de novo acha o mesmo Pix.
  async function abre(funcao, corpo) {
    const eu = await quem(); if (!eu) throw new ErroLoja('sem_conta'); const marca = [eu.id, funcao, corpo.acao, corpo.produto, corpo.valor_centavos, corpo.cupom, corpo.presente].join('|'), t = le().tentativas ?? {};
    const k = t[marca] ?? crypto.randomUUID(); if (!t[marca]) poe({ tentativas: { ...t, [marca]: k } });
    const larga = () => { const n = { ...(le().tentativas ?? {}) }; delete n[marca]; poe({ tentativas: n }); };
    try { const r = await pede('/functions/v1/' + funcao, { ...corpo, chave: k }); larga(); return r; } catch (e) { if (!['sem_internet', 'tente_de_novo', 'provedor_fora', 'limite'].includes(e.codigo)) larga(); throw e; }
  }
  const limpo = v => String(v ?? '').trim() || undefined;

  /** Recibo do pedido: { id, estado, copia_cola, valor_centavos, expira_em, ... }. `presente` é o código de quem vai receber. */
  const criar = ({ produto, cupom, presente }) => abre('pedido', { acao: 'criar', produto, cupom: limpo(cupom)?.toUpperCase(), presente: limpo(presente) });
  const presentear = (produto, codigo, cupom) => limpo(codigo) ? criar({ produto, cupom, presente: codigo }) : Promise.reject(new ErroLoja('codigo_nao_achado'));
  const apoiar = valor => abre('pedido', { acao: 'apoiar', valor_centavos: valor });
  const cupom = (produto, codigo) => pede('/functions/v1/pedido', { acao: 'cupom', produto, cupom: limpo(codigo) ?? '' });
  const estado = id => pede('/functions/v1/pedido', { acao: 'estado', id });
  const cancelar = id => pede('/functions/v1/pedido', { acao: 'cancelar', id });
  /** Direito de arrependimento: devolve o dinheiro e tira o que a compra deu. */
  const desistir = async id => { const r = await pede('/functions/v1/pedido', { acao: 'desistir', id }); await sincroniza().catch(() => {}); return r; };

  /** Acompanha um Pix: pergunta em 3 s, depois cada vez mais devagar até 30 s. Para no fim, no vencimento, com `parar()` ou com a tela escondida (e volta com ela). */
  function acompanha(pedido, aoMudar) {
    let n = 0, vivo = true, solta = null, ultimo = pedido.estado, indo = false; const limite = Date.parse(pedido.expira_em) + 12e4;
    const parar = () => { vivo = false; solta?.(); pagina?.removeEventListener?.('visibilitychange', volta); };
    const marca = () => { solta?.(); if (vivo && !pagina?.hidden) solta = espera(olha, Math.min(3e4, 3000 * 1.35 ** n++)); };
    async function olha() {
      if (!vivo || indo) return; indo = true; let r = null; try { r = await estado(pedido.id); } catch (e) { if (['sem_conta', 'pedido_nao_achado'].includes(e.codigo)) { parar(); aoMudar({ ...pedido, estado: ultimo }, e); } } indo = false; if (!vivo) return;
      if (r && r.estado !== ultimo) { ultimo = r.estado; if (r.estado === 'pago') { n = 0; await sincroniza().catch(() => {}); } if (!vivo) return; if (FIM.has(r.estado)) parar(); aoMudar(r, null); }
      if (vivo && agora() > limite) { parar(); return aoMudar({ ...pedido, estado: 'expirado' }, null); } marca();
    }
    const volta = () => { if (!pagina.hidden) { n = 0; olha(); } else solta?.(); }; pagina?.addEventListener?.('visibilitychange', volta);
    if (FIM.has(ultimo)) parar(); else marca(); return { parar, olhar: () => { n = 0; return olha(); } };
  }

  /** Busca no servidor o que é da pessoa e guarda para jogar sem internet. */
  async function sincroniza() { const eu = await quem(), d = await pede('/rest/v1/rpc/minhas_compras', {}); poe({ minhas: { de: eu.id, em: agora(), ...d } }); return d; }
  /** Procura Pix pago que ainda não chegou e atualiza os direitos. */
  async function restaurar() { await pede('/functions/v1/pedido', { acao: 'restaurar' }).catch(e => { if (e.codigo !== 'vendas_fechadas') throw e; }); return sincroniza(); }

  /** O que vale agora, da cópia local (serve sem internet). O que é do clube vence na data; o que é para sempre, não. */
  function direitos(pessoa) { const m = le().minhas; return m && (!pessoa || m.de === pessoa) ? (m.direitos ?? []).filter(d => !d.ate || Date.parse(d.ate) > agora()) : []; }
  const tem = (item, pessoa) => direitos(pessoa).some(d => d.produto === item);
  const minhas = () => le().minhas ?? null;
  /** Ao sair da conta: some com as compras deste aparelho, não do servidor. */
  const esquece = () => poe({ minhas: null, tentativas: {} });

  const clube = {
    estado: () => pede('/functions/v1/assinatura', { acao: 'estado' }), renovar: codigo => abre('assinatura', { acao: 'renovar', cupom: limpo(codigo)?.toUpperCase() }),
    parar: () => pede('/functions/v1/assinatura', { acao: 'cancelar' }), retomar: () => pede('/functions/v1/assinatura', { acao: 'retomar' }),
  };
  const mural = mostrar => pede('/rest/v1/rpc/fundador_mural', { p_mostrar: !!mostrar });
  return { catalogo, criar, presentear, apoiar, cupom, estado, acompanha, cancelar, desistir, sincroniza, restaurar, direitos, tem, minhas, esquece, clube, mural };
}

export const loja = criaLoja({ url: NUVEM.url, chave: NUVEM.chave, sessao: async renova => { const c = quemEntrou(); return c && { id: c.id, token: await acesso(renova) }; } });
// Entrou: traz o que é da pessoa. Saiu de propósito: as compras somem do aparelho (continuam no servidor). Sessão vencida não apaga nada.
aoMudarConta(m => { if (m === 'saiu') loja.esquece(); else if (m === 'entrou') { if (loja.minhas()?.de !== quemEntrou()?.id) loja.esquece(); loja.sincroniza().catch(() => {}); } });
