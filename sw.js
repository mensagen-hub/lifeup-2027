// Abre sem internet. Cada versão do jogo fica inteira em um cofre próprio: nunca mistura arquivos de versões diferentes.
const BASE = 'lifeup-', META = 'lifeup-meta', CASA = self.registration.scope, LISTA = new URL('arquivos.json', CASA).href;
const nota = async k => (await (await caches.open(META)).match(k))?.text(), versao = () => nota('versao'), espera = ms => new Promise(ok => setTimeout(ok, ms));
/* ---------- baixar ---------- */
// o que chega tem de ser o que a lista promete (seis letras do sha256): logo depois de publicar, a rede de distribuição ainda entrega um ou outro arquivo velho, e ele ficaria guardado com a marca do novo, versão após versão. O segundo pedido leva a marca no endereço, para não cair na mesma cópia; se ainda não bate, esta versão fica para a próxima abertura
const conta = async b => btoa(String.fromCharCode(...new Uint8Array(await crypto.subtle.digest('SHA-256', b)).subarray(0, 6))).slice(0, 6).replace(/\+/g, '-').replace(/\//g, '_');
// servidor cheio não melhora com insistência: cada falha espera mais que a anterior, com sorteio para a multidão não voltar junta. Com a marca para conferir, o que o navegador acabou de baixar para a tela serve e não é pedido outra vez
const VEZES = 3, JUNTOS = 6, PAUSA = 2000;
async function baixa(u, m, vezes = VEZES) {
  for (let i = 0, outro = false; ; ) {
    let q = null; try { q = await fetch(outro ? u + '?' + m : u, { cache: outro ? 'reload' : m ? 'default' : 'no-cache', priority: 'low' }); } catch { }
    if (q?.ok) { if (!m) return q; const b = await q.arrayBuffer().catch(() => null); if (b && await conta(b) === m) return new Response(b, { headers: q.headers }); if (b) { if (outro) throw Error('trocado: ' + u); outro = true; continue; } }
    else if (q && q.status >= 400 && q.status < 500 && ![408, 425, 429].includes(q.status)) throw Error(q.status + ' ' + u);
    if (i >= vezes) throw Error('não veio: ' + u); await espera(Math.max(PAUSA * 2 ** i++ * (.5 + Math.random()), Math.min(60, +q?.headers.get('retry-after') || 0) * 1000));
  }
}
/** Seis de cada vez. Três arquivos seguidos que não vieram nem insistindo: o servidor não está dando conta, e o resto fica para a próxima. Devolve os que faltaram */
async function emFila(l, faz) { const falta = []; let i = 0, ruins = 0; await Promise.all(Array.from({ length: JUNTOS }, async () => { while (i < l.length) { const x = l[i++]; if (ruins > 2) { falta.push(x); continue; } try { await faz(x); ruins = 0; } catch { ruins++; falta.push(x); } } })); return falta; }
/* ---------- guardar ---------- */
// sem o prazo de dez minutos do servidor: com ele, quem atualiza e reabre logo recebe da memória do navegador módulos da versão velha no meio da nova. x-marca: o que está guardado já foi conferido, e diz o que é
const limpo = (q, m) => new Response(q.body, { headers: { 'content-type': q.headers.get('content-type') || '', 'cache-control': 'no-cache', ...(m && { 'x-marca': m }) } }), ja = async (c, u, m) => { const r = await c.match(u); return r && (!m || r.headers.get('x-marca') === m) ? r : null; };
const abreLista = ({ arquivos, marcas, essencial = arquivos.length, chefes = [] }) => ({ essencial, chefes, arquivos: arquivos.map((a, i) => ({ a, i, u: new URL(a, CASA).href, m: marcas?.slice(i * 6, i * 6 + 6) })) });
// a primeira visita guarda só o que abre o jogo inteiro, perto de 2 MB: programa, estilos, figuras de todo dia e o chefe deste mês (e o do próximo, na última semana). Chefe de outro mês, medalha, achado e fileira do ateliê entram quando aparecem na tela, ou quando a pessoa volta (resto)
const FIGURA = /\.(webp|png)$/, ARTE = /^arte\/(provisorio|prontos)\//, poupa = () => !!self.navigator?.connection?.saveData;   // quem ligou a economia de dados no aparelho guarda só o que abre o jogo: objeto e foto pronta, só quando aparecem
const doMes = (a, chefes) => [0, 7].some(d => a.startsWith(`arte/provisorio/coisas/chefe-${chefes[new Date(Date.now() + d * 864e5).getMonth()]}`));
// o motor do boneco em três dimensões não serve para quem não tem 3D: js/vivo/index.js pergunta ao aparelho e deixa a resposta anotada aqui. Se um dia ele passar a ter, o motor entra quando for pedido
const MOTOR = /^js\/vivo\/(?!index|cofre|versao|casas)/, aToa = async a => MOTOR.test(a) && !!await nota('sem3d');
let ocupado = null; const umSo = f => ocupado ??= f().finally(() => { ocupado = null; });
async function guarda() {
  const r = await fetch(LISTA, { cache: 'no-store' }); if (!r.ok) throw Error('lista'); const j = await r.clone().json(), v = j.versao, c = await caches.open(BASE + v); if (await versao() === v && await c.match(LISTA)) return false;
  // o que não mudou é copiado do que já está no aparelho, até de uma versão que ficou pela metade: atualizar baixa só o que mudou, e quem caiu no meio continua de onde parou
  const { arquivos, essencial, chefes } = abreLista(j), outros = await Promise.all((await caches.keys()).filter(k => k.startsWith(BASE) && k !== META && k !== BASE + v).map(k => caches.open(k))), leve = poupa(); await c.put(LISTA, r);
  const falta = await emFila([...arquivos].sort((x, y) => FIGURA.test(x.a) - FIGURA.test(y.a)), async ({ a, i, u, m }) => {
    if (m && await ja(c, u, m)) return; if (m) for (const o of outros) { const tem = await ja(o, u, m); if (tem) return c.put(u, limpo(tem, m)); }
    if (await aToa(a)) return; if (i < essencial ? !leve || !ARTE.test(a) : !leve && doMes(a, chefes)) await c.put(u, limpo(await baixa(u, m), m));
  }); const p = falta.find(x => !FIGURA.test(x.a)); if (p) throw Error('falta ' + p.a);   // figura que não veio entra depois, quando aparecer. Programa pela metade não entra nunca
  await (await caches.open(META)).put('proxima', new Response(v)); return true;
}
/** A segunda parte, para quem voltou: o que falta na versão mais nova que está aqui. Nunca na primeira visita, nunca com economia de dados */
async function resto() { if (poupa() || !await nota('voltou')) return; const v = await nota('proxima') || await versao(), c = v && await caches.open(BASE + v), l = await (await c?.match(LISTA))?.json(); if (l?.marcas) await emFila(abreLista(l).arquivos, async ({ a, u, m }) => { if (!await ja(c, u, m) && !await aToa(a)) await c.put(u, limpo(await baixa(u, m), m)); }); }
/** Está na lista e ainda não está no cofre: vem do servidor, conferido, e fica. Se o servidor já é de outra versão, aparece mas não fica. Não veio: um objeto da mesma família no lugar, nunca o quadradinho de imagem quebrada */
const FAMILIA = [[/\/(chefe|md)-/, 'trofeu'], [/\/ac-/, 'pote'], [/\/tv-/, 'tv'], [/\/praia-/, 'mov']];
async function aparece(c, u) {
  const l = await (await c.match(LISTA))?.json(), i = l?.marcas ? l.arquivos.indexOf(u.slice(CASA.length)) : -1; if (i < 0) return; const m = l.marcas.slice(i * 6, i * 6 + 6);
  try { const r = limpo(await baixa(u, m, self.navigator?.onLine === false ? 0 : 1), m); await c.put(u, r.clone()).catch(() => { }); return r; } catch (e) { const f = !e.message.startsWith('trocado') && FAMILIA.find(([q]) => q.test(u)); return f ? c.match(new URL(`arte/provisorio/coisas/${f[1]}.webp`, CASA).href) : undefined; }
}
/* ---------- trocar ---------- */
// a versão baixada só entra quando o jogo é aberto de novo
async function assume() { const m = await caches.open(META), p = await nota('proxima'); if (!p) return; await m.put('versao', new Response(p)); await m.delete('proxima'); for (const k of await caches.keys()) if (k.startsWith(BASE) && k !== META && k !== BASE + p) await caches.delete(k); return p; }
// quando a versão troca, a das outras janelas acabou de sair do aparelho: elas recarregam junto, para nenhuma misturar módulo novo com o velho que já está nela
const janelas = () => self.clients.matchAll({ type: 'window', includeUncontrolled: true }), oculta = c => c.visibilityState === 'hidden', avisa = (l, m = 'pronta') => l.forEach(c => c.postMessage(m));
self.addEventListener('install', e => e.waitUntil(umSo(guarda).then(() => self.skipWaiting())));
// este arquivo mudou com o jogo aberto: a versão da tela continua inteira no cofre até ela reabrir ou tocar em Atualizar. Trocar aqui deixava a página velha pedindo telas novas, e nenhuma abria
self.addEventListener('activate', e => e.waitUntil((async () => { const l = await janelas(); if (!l.length || !await versao()) await assume(); else if (await nota('proxima')) avisa(l, 'nova'); await self.clients.claim(); })()));
self.addEventListener('message', e => {
  // duas janelas perguntando juntas valem por uma pergunta só, então a resposta vai para todas
  if (e.data === 'confere') e.waitUntil(umSo(() => guarda().then(async n => { if (n) avisa(await janelas(), 'nova'); }).catch(() => { }).then(resto).catch(() => { })));
  if (e.data === 'troca') e.waitUntil(assume().then(async p => { if (p) avisa((await janelas()).filter(c => c.id !== e.source?.id)); e.source?.postMessage('pronta'); }));
  // o que a primeira visita mostrou antes de este arquivo chegar: já foi baixado, só falta guardar
  if (e.data?.viu) e.waitUntil((async () => { const v = await versao(), c = v && await caches.open(BASE + v); if (c) for (const u of new Set(e.data.viu)) if (typeof u === 'string' && u.startsWith(CASA) && FIGURA.test(u) && !await c.match(u)) await aparece(c, u); })().catch(() => { }));
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || !u.href.startsWith(CASA) || u.href === LISTA || u.href.startsWith(CASA + 'painel/')) return;
  e.respondWith((async () => {
    const nav = e.request.mode === 'navigate', k = u.origin + u.pathname; if (nav) {
      if (!await nota('voltou')) await (await caches.open(META)).put('voltou', new Response('1')).catch(() => { });
      // com outra janela à vista, a versão espera. Uma só na lista é quase sempre a própria, recarregando; se depois de um instante ela ainda está lá, era outra, e recarrega também
      const l = await self.clients.matchAll({ type: 'window' }); if (l.length < 2 || l.every(oculta)) await assume().then(p => { if (!p) return; avisa(l.filter(oculta)); const v = new Set(l.filter(c => !oculta(c)).map(c => c.id)); if (v.size) e.waitUntil(espera(1500).then(janelas).then(l => avisa(l.filter(c => v.has(c.id))))); }).catch(() => { });
    }
    const v = await versao(), c = v && await caches.open(BASE + v); return (c && (await c.match(k) || await (!nav ? aparece(c, k) : [CASA, CASA + 'index.html'].includes(k) && c.match(CASA) /* endereço errado vai ao servidor, que tem a página dele (404.html) */))) || fetch(e.request);
  })());
});
self.addEventListener('notificationclick', e => { e.notification.close(); e.waitUntil(self.clients.matchAll({ type: 'window' }).then(l => l[0] ? l[0].focus() : self.clients.openWindow('./?aviso'))); });
