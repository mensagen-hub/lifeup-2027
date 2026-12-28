// Ajude o Dev a sobreviver. Pix parado (dados/apoio.json) nunca sabe se caiu: agradece a intenção e não confirma nada.
// Com o servidor aberto para apoio, o Pix vem de lá e a confirmação também.
import { ctxCena } from './app.js';
import { h, aviso, vibra, folha, confete } from './base.js';
import { ic } from './icones.js';
import { som } from './som.js';
import { Palco } from './palco.js';
import { papelPix, copia, hora, diz, ocupado } from './pagamento.js';
import { reais, buscaDados, lojaDaNuvem, dadosJa } from './loja.js';
import { carregaApoio, pixApoio, valorLivre } from '../pix/apoio.js';
import { qr } from './qr.js';

const TEXTO = 'Você está tentando cumprir suas metas de 2027. Eu estou tentando pagar os servidores e os boletos. Se estiver curtindo o jogo, fortalece o Dev aqui.';
const VALORES = [[490, 'mantém o Dev acordado'], [990, 'alimenta o Dev'], [2990, 'garante a pizza'], [4990, 'financia novas aventuras']];
let aberta = false;

export async function abreApoio() {
  if (aberta) return; aberta = true; let fim = false, segue = null, conf = null, servidor = false, p; const st = { valor: 990, livre: false, texto: '', erro: '' }, f = folha({ titulo: 'Ajude o Dev a sobreviver', corpo: h('p', TEXTO), acoes: h('span'), classe: 'apoio', aoFechar: () => { fim = true; aberta = false; segue?.parar(); p?.fim(); som('fecha'); } });
  const [c] = await Promise.all([carregaApoio(), buscaDados().catch(() => {})]); if (fim) return; conf = c; servidor = !!dadosJa().apoio; import('../nuvem/uso.js').then(m => m.registra('apoio_abriu')).catch(() => {});
  const dev = h('div.dev'), campo = () => f.corpo.querySelector('input'), poe = (corpo, acoes) => f.troca({ corpo: h('div.compra', corpo), acoes });

  function escolhe() {
    const ha = conf || servidor, [n, faz] = VALORES.find(v => v[0] === st.valor), opcao = (nome, on, foco, faz, rotulo) => h('button.opcao', { 'aria-pressed': on, 'data-foco': foco, 'aria-label': rotulo, onclick: () => { som('ficha'); vibra(8); faz(); escolhe(); if (st.livre) campo()?.focus(); } }, nome);
    poe([dev, h('p', TEXTO), h('div.secao', h('div.quantias', { role: 'group', 'aria-label': 'Quanto' }, VALORES.map(([n, t]) => opcao(reais(n), !st.livre && st.valor === n, 'v' + n, () => { st.valor = n; st.livre = false; }, `${reais(n)} ${t}`)), opcao('Hoje eu tô generoso', st.livre, 'livre', () => { st.livre = true; })),
      st.livre ? h('div', h('label.campo', 'Quanto, em reais', h('input', { inputMode: 'decimal', value: st.texto, placeholder: '20,00', autocomplete: 'off', maxLength: 9, 'aria-invalid': !!st.erro, oninput: e => { st.texto = e.target.value; st.erro = ''; } })), st.erro && h('p.t-nota.erro', { role: 'alert' }, st.erro)) : h('p.t-3.quantia', { role: 'status' }, `${reais(n)} ${faz}.`)),
      h('p.t-nota', ha ? 'Apoiar não dá vantagem no jogo. Menor de 18? Só com a pessoa responsável.' : 'A chave Pix ainda não chegou. O Dev abriu a vaquinha antes da conta. Clássico.')],
    ha ? h('button.botao.principal.largo', { onclick: e => gera(e.currentTarget) }, 'Fazer o Pix') : h('button.botao.principal.largo', { onclick: () => { som('carinho'); vibra(10); aviso('Apoio moral recebido. Esse eu sei confirmar.'); } }, 'Mandar apoio moral'));
    p ??= new Palco(dev, { cena: 'dev', ctx: ctxCena(), semPersonagem: true, pet: null, acessivel: true, toque(q) { vibra(8); som('acende'); if (q.fala) aviso(q.fala, { ms: 2800 }); } });
  }
  const gera = b => ocupado(b, async () => {
    const v = st.livre ? valorLivre(st.texto) : st.valor; if (!v) { st.erro = 'Escolha um valor de R$ 1 a R$ 1.000.'; som('nao'); escolhe(); return campo()?.focus(); }
    const loja = servidor && await lojaDaNuvem(), quem = loja && (await import('../nuvem/conta.js')).conta();
    if (quem) try { const r = await loja.apoiar(v); if (fim) return; mostra({ copiaCola: r.copia_cola, matriz: qr(r.copia_cola), valor: v, ate: r.expira_em }); segue = loja.acompanha(r, x => { if (fim) return; if (x.estado === 'pago') caiu(v); else if (x.estado === 'expirado') { aviso('Esse Pix venceu. Nada foi cobrado.'); escolhe(); } }); return; } catch (e) { if (!conf) { aviso(diz(e), { tipo: 'ruim' }); return; } }
    else if (!conf) return import('./conta.js').then(m => m.entrar({ aoEntrar: escolhe })); const x = pixApoio(conf, v); if (!x) return aviso('O código não saiu. Tente outro valor.', { tipo: 'ruim' }); mostra(x);
  });
  function mostra(x) {
    som('surpresa'); poe([h('p.numerao.centro', reais(x.valor)), papelPix(x.matriz, Math.min(296, f.el.clientWidth - 48), `QR code do Pix de ${reais(x.valor)}`), x.ate ? h('p.espera-pix', { role: 'status' }, h('i'), `Caiu, eu aviso. Vale até as ${hora(x.ate)}.`) : h('p.t-nota.centro', `Confira o nome no banco: ${x.beneficiario}. Este Pix não avisa o jogo quando cai, então o obrigado vai adiantado.`), h('details', h('summary.t-nota', 'Ver o código'), h('p.t-nota', { tabIndex: 0 }, x.copiaCola))],
      [h('button.botao.principal.largo', { onclick: e => copia(x.copiaCola, e.currentTarget) }, ic('copiar'), 'Copiar código Pix'), h('button.botao.texto', { onclick: () => { segue?.parar(); segue = null; escolhe(); } }, 'Trocar o valor')]); f.corpo.scrollTop = 0; if (!f.el.contains(document.activeElement)) f.el.focus({ preventScroll: true });
  }
  function caiu(v) { const fez = VALORES.find(x => x[0] === v)?.[1]; segue = null; som('completo'); vibra([20, 40, 80]); confete(60); poe([dev, h('p.t-2', 'O Dev está vivo'), h('p', { role: 'status' }, `Seu Pix de ${reais(v)} caiu${fez ? ` e ${fez}` : ''}. O servidor agradece. Eu também, mas ele primeiro.`)], h('button.botao.principal.largo', { onclick: () => f.fecha() }, 'De nada')); }
  escolhe();
}
