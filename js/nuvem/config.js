// Endereço e chave PÚBLICA do servidor (servidor/README.md explica onde achar). Vazios: a nuvem fica desligada e nada dela aparece no jogo.
// A chave certa começa com sb_publishable_. Chave secreta nunca entra aqui: este arquivo é lido por qualquer pessoa.
export const NUVEM = { url: '', chave: '' };

const publica = c => { if (/^sb_publishable_/.test(c)) return true; try { return JSON.parse(atob(c.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))).role === 'anon'; } catch { return false; } };
export const ligada = () => /^https?:\/\/[^/\s]+$/.test(NUVEM.url) && publica(NUVEM.chave);
// Pequeno de propósito: a abertura pergunta aqui se precisa carregar o resto
export const temConta = () => { try { return ligada() && !!localStorage.getItem('lifeup2027:conta'); } catch { return false; } };
// O endereço traz volta de login (?code, #entrar), erro do Google ou progresso vindo de outro navegador (#v, #s)?
export const temVolta = (href = location.href) => { const u = new URL(href); return ligada() && (/^#entrar=/.test(u.hash) || ['code', 'error', 'error_description'].some(k => u.searchParams.has(k)) || /^#error=/.test(u.hash)); };
export const temProgresso = (href = location.href) => /^#[vs]=[\w.-]+/.test(new URL(href).hash);
