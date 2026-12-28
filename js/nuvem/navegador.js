// Instagram, Facebook, TikTok e companhia abrem links num navegador próprio, onde o Google recusa o login e o progresso não conversa com o navegador de verdade.
// Aqui: reconhece esses navegadores, abre o jogo no do sistema e leva junto o que a pessoa já fez.
import { saneia } from '../jogo/estado.js';
import { ligada } from './config.js';
import { pede, b64url, deB64url } from './rede.js';

const APPS = [[/Instagram/i, 'Instagram'], [/Messenger(ForiOS|LiteForiOS)|Orca-Android|FBAN\/Messenger/i, 'Messenger'], [/FBAN|FBAV|FB_IAB|FBIOS/i, 'Facebook'], [/Barcelona/i, 'Threads'], [/WhatsApp/i, 'WhatsApp'], [/musical_ly|BytedanceWebview|TikTok|trill_/i, 'TikTok'],
  [/Snapchat/i, 'Snapchat'], [/LinkedInApp/i, 'LinkedIn'], [/Twitter/i, 'X'], [/Pinterest/i, 'Pinterest'], [/\bLine\//i, 'Line'], [/MicroMessenger/i, 'WeChat'], [/Discord/i, 'Discord'], [/Telegram/i, 'Telegram']];
// { interno, app, sistema:'android'|'ios'|'outro', google } : google diz se vale mostrar o botão do Google aqui dentro
export function navegador(ua = navigator.userAgent, { instalado = !!(globalThis.navigator?.standalone || globalThis.matchMedia?.('(display-mode: standalone)').matches), janela = globalThis } = {}) {
  const sistema = /Android/i.test(ua) ? 'android' : /iPhone|iPad|iPod/i.test(ua) ? 'ios' : 'outro';
  let app = APPS.find(([r]) => r.test(ua))?.[1] ?? null; if (!app && (janela.TelegramWebview || janela.TelegramWebviewProxy)) app = 'Telegram';
  const generico = sistema === 'android' ? /; wv\)/.test(ua) : sistema === 'ios' ? !/Safari\//.test(ua) : false, interno = !instalado && (!!app || generico);
  return { interno, app: interno ? app : null, sistema, google: !interno };
}

// Endereço que pede ao sistema para abrir no navegador de verdade. Precisa sair de um toque da pessoa.
export function linkDeFora(url, sistema = navegador().sistema) {
  if (sistema === 'android') { const u = new URL(url); return `intent://${u.host}${u.pathname}${u.search}${u.hash}#Intent;scheme=${u.protocol.slice(0, -1)};action=android.intent.action.VIEW;category=android.intent.category.BROWSABLE;S.browser_fallback_url=${encodeURIComponent(url)};end`; }
  if (sistema === 'ios') return url.replace(/^http/, 'x-safari-http');   // alguns aplicativos bloqueiam: a tela sempre mostra também o passo a passo e o copiar link
  return url;
}
const MENU = { Instagram: 'nos três pontinhos lá em cima', Facebook: 'nos três pontinhos do canto', Messenger: 'nos três pontinhos do canto', Threads: 'nos três pontinhos lá em cima', TikTok: 'nos três pontinhos lá em cima', LinkedIn: 'nos três pontinhos lá em cima', X: 'no botão de compartilhar', Snapchat: 'nos três pontinhos', Telegram: 'nos três pontinhos lá em cima' };
export function passoAPasso({ app, sistema } = navegador()) { return [`Toque ${MENU[app] ?? 'no menu do aplicativo'}.`, sistema === 'ios' ? 'Escolha "Abrir no navegador" ou "Abrir no Safari".' : 'Escolha "Abrir no navegador" ou "Abrir no Chrome".', 'O jogo abre do outro lado com o que você já fez.']; }

/* ---- Levar o progresso ---- */
const MAX_LINK = 3500, MAX_SAVE = 5e6;
async function passa(bytes, fluxo) {
  const l = new Blob([bytes]).stream().pipeThrough(fluxo).getReader(), p = []; let n = 0;
  for (;;) { const { done, value } = await l.read(); if (done) break; n += value.length; if (n > MAX_SAVE) { l.cancel(); throw Error('grande'); } p.push(value); }
  const r = new Uint8Array(n); let i = 0; for (const x of p) { r.set(x, i); i += x.length; } return r;
}
const aperta = async save => passa(new TextEncoder().encode(JSON.stringify(save)), new CompressionStream('deflate-raw')), solta = async b => saneia(JSON.parse(new TextDecoder().decode(await passa(b, new DecompressionStream('deflate-raw')))));

// Devolve { url, como:'servidor'|'link'|'sem-progresso', minutos? }.
// Pelo servidor: save cifrado aqui, chave só no link (o que vem depois de # não sai do navegador), uso único, dez minutos.
// Sem servidor e com save pequeno: vai dentro do próprio link; aí o link carrega as metas, e a tela avisa para não mandar a ninguém.
export async function levaProgresso(save, { endereco = location.origin + location.pathname, depois = null } = {}) {
  const fim = depois ? '&depois=' + depois : ''; if (!save?.nome) return { url: endereco + (depois ? '#depois=' + depois : ''), como: 'sem-progresso' };
  const dados = await aperta(save);
  if (ligada()) try {
    const k = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12)), chave = await crypto.subtle.importKey('raw', k, 'AES-GCM', false, ['encrypt']);
    const c = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, chave, dados)), tudo = new Uint8Array(12 + c.length); tudo.set(iv); tudo.set(c, 12);
    const codigo = await pede('/rest/v1/rpc/criar_travessia', { corpo: { dados: b64url(tudo) } }); return { url: `${endereco}#v=${codigo}.${b64url(k)}${fim}`, como: 'servidor', minutos: 10 };
  } catch {}
  const t = b64url(dados); return t.length <= MAX_LINK ? { url: `${endereco}#s=${t}${fim}`, como: 'link' } : { url: endereco + (depois ? '#depois=' + depois : ''), como: 'sem-progresso' };
}
// Do outro lado: nulo se o endereço não traz progresso; senão { ok, save, depois } ou { ok:false, motivo:'vencido'|'sem-internet'|'estragado' }.
// Quem chama compara com o save que já existir ali (comparar, de juncao.js) antes de gravar.
export async function recebeProgresso(href = location.href) {
  const h = new URLSearchParams(new URL(href).hash.slice(1)), v = h.get('v'), s = h.get('s'), depois = h.get('depois') === 'google' ? 'google' : null; if (!v && !s) return null;
  try {
    let dados;
    if (v) {
      const [codigo, k] = v.split('.'); let c; try { c = await pede('/rest/v1/rpc/pegar_travessia', { corpo: { codigo } }); } catch (e) { return { ok: false, depois, motivo: e.tipo === 'sem-internet' ? 'sem-internet' : 'vencido' }; }
      if (!c) return { ok: false, depois, motivo: 'vencido' }; const b = deB64url(c); dados = new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.subarray(0, 12) }, await crypto.subtle.importKey('raw', deB64url(k), 'AES-GCM', false, ['decrypt']), b.subarray(12)));
    } else dados = deB64url(s);
    const save = await solta(dados); return save ? { ok: true, save, depois } : { ok: false, depois, motivo: 'estragado' };
  } catch { return { ok: false, depois, motivo: 'estragado' }; }
}
