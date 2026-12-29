

import { NUVEM } from './config.js';
import { pede, guarda, trava, aleatorio, b64url, ErroNuvem } from './rede.js';

const SESSAO = 'lifeup2027:conta', ENTRADA = 'lifeup2027:entrar', APARELHO = 'lifeup2027:aparelho';
const ouvintes = new Set(), avisa = m => { for (const f of ouvintes) f(m); };

export const aoMudarConta = f => { ouvintes.add(f); return () => ouvintes.delete(f); };
export const conta = () => { const s = guarda.le(SESSAO); return s?.id ? { id: s.id, email: s.email } : null; };
export const aparelho = () => { let a = guarda.le(APARELHO); if (typeof a !== 'string') guarda.poe(APARELHO, a = aleatorio(16)); return a; };

export const enderecoDoJogo = (href = location.href) => { const u = new URL(href); return u.origin + u.pathname.replace(/index\.html$/, ''); };

function guardaSessao(r) {
  if (!r?.access_token || !r.refresh_token || !r.user?.id) throw new ErroNuvem('servidor', 'sessao');
  const antes = conta()?.id;
  guarda.poe(SESSAO, { id: r.user.id, email: r.user.email ?? '', acesso: r.access_token, renova: r.refresh_token, vence: Date.now() + (r.expires_in ?? 3600) * 1000 });
  if (antes !== r.user.id) avisa('entrou');
}
function esquece(motivo) { if (!guarda.le(SESSAO)) return; guarda.tira(SESSAO); avisa(motivo); }

 
const sha = async t => b64url(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t))));

async function preparaEntrada(voltar) {
  const v = b64url(crypto.getRandomValues(new Uint8Array(48)));
  guarda.poe(ENTRADA, [{ v, voltar: voltar ?? null, em: Date.now() }, ...(guarda.le(ENTRADA) ?? []).filter(e => Date.now() - e.em < 36e5)].slice(0, 3));
  return { code_challenge: await sha(v), code_challenge_method: 's256' };
}

async function alcanca() {
  if (globalThis.navigator?.onLine === false) throw new ErroNuvem('sem-internet'); const c = new AbortController(), t = setTimeout(() => c.abort(), 8000);
  try { await fetch(NUVEM.url + '/auth/v1/health', { mode: 'no-cors', cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer', signal: c.signal }); } catch { throw new ErroNuvem('sem-internet'); } finally { clearTimeout(t); }
}

export async function entraComGoogle({ voltar, abre = u => location.assign(u), endereco = enderecoDoJogo() } = {}) {
  await alcanca(); const u = new URL(NUVEM.url + '/auth/v1/authorize'); for (const [k, v] of Object.entries({ provider: 'google', redirect_to: endereco, ...await preparaEntrada(voltar) })) u.searchParams.set(k, v);
  return abre(u.href);
}
const emailBom = e => typeof e === 'string' && e.length < 255 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e.trim());

export async function pedeCodigo(email, { voltar, endereco = enderecoDoJogo() } = {}) {
  if (!emailBom(email)) return { ok: false, motivo: 'email' };
  try { await pede('/auth/v1/otp?redirect_to=' + encodeURIComponent(endereco), { corpo: { email: email.trim().toLowerCase(), create_user: true, ...await preparaEntrada(voltar) } }); return { ok: true }; } catch (e) { return falha(e); }
}
export async function entraComCodigo(email, codigo) {
  codigo = String(codigo).replace(/\D/g, ''); if (codigo.length !== 6 || !emailBom(email)) return { ok: false, motivo: 'codigo' };
  try { guardaSessao(await pede('/auth/v1/verify', { corpo: { type: 'email', email: email.trim().toLowerCase(), token: codigo } })); return { ok: true, voltar: usaEntrada() }; } catch (e) { return falha(e); }
}
const usaEntrada = () => { const e = guarda.le(ENTRADA)?.[0]; guarda.tira(ENTRADA); return e?.voltar ?? null; };

const falha = e => ({ ok: false, motivo: !(e instanceof ErroNuvem) ? 'servidor' : /otp_expired|flow_state_not_found|flow_state_expired|bad_code_verifier|validation_failed/.test(e.motivo) ? 'codigo' : e.tipo === 'recusado' && /email/.test(e.motivo) ? 'email' : ['sem-internet', 'limite'].includes(e.tipo) ? e.tipo : e.tipo === 'recusado' ? 'codigo' : 'servidor' });


export async function retorno(href = location.href) {
  const u = new URL(href), q = u.searchParams, h = new URLSearchParams(u.hash.slice(1)), codigo = q.get('code'), link = h.get('entrar'), erro = q.get('error') ?? h.get('error');
  if (!codigo && !link && !erro) return null;
  if (erro) { const voltar = guarda.le(ENTRADA)?.[0]?.voltar ?? null; return { ok: false, voltar, motivo: /otp_expired/.test(q.get('error_code') ?? h.get('error_code') ?? '') ? 'codigo' : 'cancelou' }; }
  try {
    if (link) { guardaSessao(await pede('/auth/v1/verify', { corpo: { type: 'email', token_hash: link } })); return { ok: true, voltar: usaEntrada() }; }
    const tentativas = guarda.le(ENTRADA) ?? []; let ult; if (!tentativas.length) return { ok: false, voltar: null, motivo: 'outro-navegador' };
    for (const e of tentativas) try { guardaSessao(await pede('/auth/v1/token?grant_type=pkce', { corpo: { auth_code: codigo, code_verifier: e.v } })); guarda.tira(ENTRADA); return { ok: true, voltar: e.voltar }; } catch (x) { ult = x; if (x.tipo !== 'recusado') break; }
    return { ...falha(ult), voltar: tentativas[0].voltar };
  } catch (e) { return { ...falha(e), voltar: null }; }
}

export const semVolta = (href = location.href) => { const u = new URL(href); for (const k of ['code', 'error', 'error_code', 'error_description', 'sb']) u.searchParams.delete(k); if (/^#(entrar|error|v|s)=/.test(u.hash)) u.hash = ''; return u.pathname + u.search + u.hash; };

 
export async function acesso(forca) {
  let s = guarda.le(SESSAO); if (!s) throw new ErroNuvem('sessao');
  if (!forca && s.vence - Date.now() > 60000) return s.acesso;
  const velho = s.acesso;
  return trava('lifeup-conta', async () => {
    s = guarda.le(SESSAO); if (!s) throw new ErroNuvem('sessao');
    if (s.acesso !== velho && s.vence - Date.now() > 60000) return s.acesso;                      
    try { guardaSessao(await pede('/auth/v1/token?grant_type=refresh_token', { corpo: { refresh_token: s.renova } })); return guarda.le(SESSAO).acesso; }
    catch (e) { if (['recusado', 'sessao'].includes(e.tipo)) { esquece('expirou'); throw new ErroNuvem('sessao'); } throw e; }   
  });
}
export async function comConta(caminho, op) {
  try { return await pede(caminho, { ...op, acesso: await acesso() }); }
  catch (e) { if (e.status !== 401) { if (e.tipo === 'sessao') esquece('expirou'); throw e; } return pede(caminho, { ...op, acesso: await acesso(true) }); }
}
export const rpc = (nome, corpo = {}, op) => comConta('/rest/v1/rpc/' + nome, { corpo, ...op });
export const funcao = (nome, corpo = {}, op) => comConta('/functions/v1/' + nome, { corpo, prazo: 45000, ...op });
export const rpcAberta = (nome, corpo = {}, op) => pede('/rest/v1/rpc/' + nome, { corpo, ...op });


export const minhaConta = () => rpc('minha_conta', { aparelho: aparelho() });
export async function sair({ todosOsAparelhos } = {}) {
  try { await comConta('/auth/v1/logout?scope=' + (todosOsAparelhos ? 'global' : 'local')); } catch {}   
  esquece('saiu'); return { ok: true };
}

export const exportarDados = () => rpc('exportar_dados', {}, { prazo: 40000 });

export async function excluirConta() { const r = await rpc('excluir_conta', { confirma: 'EXCLUIR' }, { prazo: 40000 }); if (r?.ok) esquece('saiu'); return r; }
