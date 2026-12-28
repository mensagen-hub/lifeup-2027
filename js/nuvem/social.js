// Amigos com servidor: convite que conta de verdade, presente, desafio com placar e perfil público.
// O link antigo (#c=...) continua valendo sem conta; #i=CODIGO soma a ele quem convidou.
import { texto } from '../jogo/estado.js';
import { rpc, rpcAberta, conta } from './conta.js';
import { guarda } from './rede.js';

const CONVITE = 'lifeup2027:convite', bom = c => typeof c === 'string' && /^[a-z2-9]{6,12}$/i.test(c.trim());
export const linkConvite = (endereco, codigo) => `${endereco}#i=${codigo}`;
// Guarda o código de quem chamou até a pessoa criar a conta. Pode juntar com o convite antigo: #c=...&i=...
export function lerCodigo(hash) { const c = new URLSearchParams(String(hash).replace(/^#/, '')).get('i'); if (!bom(c)) return null; guarda.poe(CONVITE, c.toLowerCase()); return c.toLowerCase(); }
// Chame depois de entrar na conta. ok:true ou motivo: codigo | proprio | ja_usou | conta_antiga | circular | cheio
export async function usaConviteGuardado() { const c = guarda.le(CONVITE); if (!c || !conta()) return null; const r = await rpc('usar_convite', { codigo: c }); guarda.tira(CONVITE); return r; }

export const presentear = (codigo, tipo, recado = null) => rpc('presentear', { codigo, tipo, recado });   // motivo: codigo | proprio | presente | ja_mandou
export const meusPresentes = (ver = false) => rpc('meus_presentes', { ver });                             // [{ id, tipo, nome, recado, criado, visto, de:{nome,codigo}|null }]
export const bloquear = (codigo, bloqueia = true) => rpc('bloquear', { codigo, bloqueia });
export const PRESENTES = ['cafe', 'pastel', 'ficha', 'planta', 'trofeu', 'fita', 'meia', 'abraco'], RECADOS = ['parabens', 'forca', 'saudade', 'bora', 'obrigado', 'orgulho', 'feliz2027'];
// Nome ofensivo ou perfil falso. A resposta é a mesma se a pessoa já tinha denunciado; passou de 5 por dia, o erro é do tipo limite. ok:true ou motivo: codigo | proprio | motivo
export const MOTIVOS_DENUNCIA = ['nome_ofensivo', 'se_passa_por_alguem', 'assedio', 'golpe', 'outro'], denunciar = (codigo, motivo) => rpc('denunciar', { codigo, motivo });

export const criarDesafio = ({ nome, alvo, tag = null, de, ate }) => rpc('criar_desafio', { nome, alvo, tag, de, ate });
export const entrarDesafio = codigo => rpc('entrar_desafio', { codigo });                                 // motivo: codigo | acabou | cheio
export const sairDesafio = codigo => rpc('sair_desafio', { codigo });
export const meusDesafios = () => rpc('meus_desafios');
// Põe o placar do servidor dentro dos desafios do save, no formato que as telas já usam. O id é o código do link.
export function aplicaDesafios(save, lista) {
  const novos = new Map(lista.map(d => [d.id, { id: d.id, nome: d.nome, alvo: d.alvo, tag: d.tag, de: d.de, ate: d.ate, partes: Object.fromEntries(Object.entries(d.partes).filter(([, p]) => !p.eu).map(([k, p]) => [k, { nome: texto(p.nome, 24) || 'Player 2', n: p.n }])) }]));
  return { ...save, desafios: [...save.desafios.map(d => { const n = novos.get(d.id); novos.delete(d.id); return n ?? d; }), ...novos.values()].slice(-12) };
}

export const perfilPublico = codigo => rpcAberta('perfil_publico', { codigo });                           // nulo se não existe ou não é público
export const mudarPerfil = ({ publico = null, aceita_presentes = null }) => rpc('mudar_perfil', { publico, aceita_presentes });
export const novidades = () => rpcAberta('novidades');                                                    // { campanhas, eventos, mensagens, missoes, ajustes }
// Recompensa dada pelo servidor vira item do armário. mapa: { 'amigo-real': 'id-do-item' }
export const aplicaRecompensas = (save, recompensas, mapa) => { const n = recompensas.map(r => mapa[r]).filter(i => i && !save.inv.includes(i)); return n.length ? { ...save, inv: [...save.inv, ...n] } : save; };
