
import { PADRAO, visualSeguro } from './visual.js';
import { diaDe, diaValido, somaDias, difDias, CATEGORIAS, CHEFES_MES, CONQUISTAS, VIDA_MAX } from './regras.js';
import { caderno } from './abas.js';

export const CHAVE = 'lifeup2027', COPIA = 'lifeup2027-b', RUIM = 'lifeup2027-ruim', SELO = 'lifeup2027:selo';
const HUMORES = ['tranquilo', 'divertido', 'debochado', 'semfiltro'], TEMPOS = ['curto', 'normal', 'livre'];
const MAX = { save: 5e6, eventos: 20000, metas: 200, amigos: 50, desafios: 12, galera: 50, convite: 2400, visual: 700 };

export function idCurto(n = 10) {
  const b = crypto.getRandomValues(new Uint8Array(n)); return Array.from(b, x => 'abcdefghijkmnpqrstuvwxyz23456789'[x & 31]).join('');
}
export function novo(dia = diaDe(new Date())) {
  return {
    v: 1, id: idCurto(), criado: dia, nome: '', visual: {}, equip: {}, inv: [], metas: [], eventos: [], gasto: 0, bonus: [], conquistas: {}, chefes: {},
    config: { humor: 'divertido', som: true, vibra: true, menosMov: false, lembretes: false, cidade: null, lat: null, lon: null, aniversario: null, pagamento: null, restricoes: [], tempo: 'normal' },
    amigos: [], desafios: [], cenario: null, titulo: null, visto: { mudou27: 1, freq27: 1 }, ferias: [], pets: {}, favoritos: [], desejos: [],
  };
}

 
const ehObj = o => !!o && typeof o === 'object' && !Array.isArray(o);

export const texto = (s, max, padrao = '') => typeof s === 'string' ? s.replace(/[\p{Cc}\u200b\u200e\u200f\u202a-\u202e\u2066-\u2069]/gu, '').trim().slice(0, max) : padrao;
const id = (s, max = 60) => typeof s === 'string' && s.length <= max && /^[\w:.-]+$/.test(s) && !PROIBIDAS.has(s) ? s : null;
const PROIBIDAS = new Set(['__proto__', 'constructor', 'prototype']);
const num = (n, a, b, padrao = a) => typeof n === 'number' && Number.isFinite(n) ? Math.min(b, Math.max(a, n)) : padrao;
const int = (n, a, b, padrao = a) => Math.round(num(n, a, b, padrao));
const dia = (s, padrao = null) => diaValido(s) ? s : padrao;
const dentre = (x, lista, padrao) => lista.includes(x) ? x : padrao;
const lista = (l, max, f) => Array.isArray(l) ? l.slice(0, max).map(f).filter(x => x !== null) : [];
const unicos = (l, k = x => x) => { const v = new Set(); return l.filter(x => !v.has(k(x)) && v.add(k(x))); };

const cabem = l => { let sobra = l.length - MAX.metas; return sobra > 0 ? l.filter(m => m.estado === 'ativa' || m.estado === 'pausada' || sobra-- <= 0).slice(0, MAX.metas) : l; };
const mapa = (o, max, f) => { const r = {}; if (ehObj(o)) for (const [k, v] of Object.entries(o).slice(0, max)) { const x = id(k) && f(v, k); if (x != null) r[k] = x; } return r; };


const visualLimpo = v => { const r = {}, ok = visualSeguro(ehObj(v) ? v : {}); if (ehObj(v)) for (const k of Object.keys(PADRAO)) if (k in v && (k === 'acess' || v[k] === ok[k])) r[k] = ok[k]; return r; };
const equipLimpo = e => mapa(e, 16, v => id(v, 40));

function freqLimpa(f) {
  if (f?.tipo === 'dias') { const dias = unicos(lista(f.dias, 7, d => Number.isInteger(d) && d >= 0 && d < 7 ? d : null)).sort(); return dias.length ? { tipo: 'dias', dias } : { tipo: 'semana', vezes: 1 }; }
  if (f?.tipo === 'periodo') return { tipo: 'periodo', meses: dentre(f.meses, [1, 3, 6, 12], 1), vezes: int(f.vezes, 1, 20, 1) };
  if (f?.tipo === 'venc') return { tipo: 'venc', dia: int(f.dia, 1, 31, 10) }; if (f?.tipo === 'livre') return { tipo: 'livre' };
  return f?.tipo === 'semana' ? { tipo: 'semana', vezes: int(f.vezes, 1, 7, 3) } : { tipo: 'unica' };
}
function metaLimpa(m, criado) {
  const nome = texto(m?.nome, 80); if (!nome || !id(m.id)) return null;
  const total = num(m.total, 0, 1e6, 0), tag = id(m.tag, 20), leve = texto(m.leve, 40), momento = dentre(m.momento, IDS_MOMENTO, null);
  return {
    id: m.id, nome, cat: dentre(m.cat, CATEGORIAS, 'livre'), ref: id(m.ref), freq: freqLimpa(m.freq), total: total > 0 ? total : null, unidade: texto(m.unidade, 24),
    por: num(m.por, 0, 1e5, 1) || 1, prazo: dia(m.prazo), dif: int(m.dif, 1, 5, 2), privada: m.privada !== false, estado: dentre(m.estado, ['ativa', 'pausada', 'arquivada', 'feita'], 'ativa'),
    criada: dia(m.criada, criado), lembrete: /^([01]\d|2[0-3]):[0-5]\d$/.test(m.lembrete) ? m.lembrete : null, ...(tag && { tag }), ...(leve && { leve }), ...(momento && { momento }), ...(dia(m.costume) && { costume: dia(m.costume) }), ...(m.etapa != null && { etapa: typeof m.etapa === 'number' ? int(m.etapa, 0, 1e4) : texto(m.etapa, 80) }),
  };
}
function eventoLimpo(e) {
  const d = dia(e?.d), m = id(e?.m); if (!d || !m) return null;
  const tag = id(e.tag, 20), z = dentre(e.z, ['relogio', 'repetida', 'limite', 'cedo', 'junto'], null), j = id(e.j, 40), q = num(e.q, 0, 1e5, 0);
  return { id: `${d}:${m}`, d, h: num(e.h, 0, 4e12, 0), t: e.t === 'ctx' ? 'ctx' : 'meta', m, nome: texto(e.nome, 80), xp: int(e.xp, 0, 120), mo: int(e.mo, 0, 20), c: dentre(e.c, CATEGORIAS, 'livre'), ...(tag && { tag }), ...(q && q !== 1 && { q }), ...(e.q === 0 && e.l === 1 && { q: 0 }), ...(e.l === 1 && { l: 1 }), ...(z && { z }), ...(e.s === 1 && { s: 1 }), ...(j && { j }) };
}

function atividadeLimpa(a) {
  const nome = texto(a?.nome, 60), i = id(a?.id, 60); if (!nome || !i) return null; const t = id(a.tag, 20), j = id(a.tambem, 40), g = id(a.gesto, 20), feito = texto(a.feito, 60), f = int(a.folga, 1, 340, 1);
  return { id: i, nome, ...(feito && { feito }), area: id(a.area, 20) ?? 'adulto', ic: id(a.ic, 20) ?? 'livre', coisa: id(a.coisa, 40) ?? 'area-livre', cat: dentre(a.cat, CATEGORIAS, 'livre'), xp: int(a.xp, 5, 30, 10), ...(f > 1 && { folga: f }), ...(t && { tag: t }), ...(j && { tambem: j }), ...(g && { gesto: g }) };
}
const CASA_FABRICA = /^at-(agua|exercicio|sono|comida|mente|cuidado)$/;
 
function atalhosLimpos(l) { const r = unicos(lista(l, 6, a => typeof a === 'string' ? CASA_FABRICA.test(a) ? a : null : atividadeLimpa(a)), a => a.id ?? a); return r.length === 6 && r.some(a => a.id) ? r : null; }
const VIDA = ['cao', 'gato', 'pet', 'planta', 'filhos', 'par', 'carro', 'instrumento', 'trabalho', 'estudo'];
const petLimpo = p => { if (!dia(p?.desde)) return null; const u = mapa(p.usa, 4, (v, k) => ['coleira', 'cama', 'pote', 'brinquedo'].includes(k) ? id(v, 40) : null), h = unicos(lista(p.h, 20, x => id(x, 20))), f = unicos(lista(p.fotos, 40, x => id(x, 20))), v = int(p.v, 0, 1e5); return { nome: texto(p.nome, 12), desde: p.desde, ...(v && { v }), ...(dia(p.d) && { d: p.d, h }), ...(Object.keys(u).length && { usa: u }), ...(f.length && { fotos: f }), ...(Array.isArray(p.t) && p.t.length && { t: unicos(lista(p.t, 20, x => id(x, 20))) }) }; };
function configLimpa(c, p) {
  c = ehObj(c) ? c : {}; const bool = k => typeof c[k] === 'boolean' ? c[k] : p[k];
  const cidade = texto(c.cidade, 80) || null, geo = (n, lim) => typeof n === 'number' && Math.abs(n) <= lim ? n : null, lat = geo(c.lat, 90), lon = geo(c.lon, 180), par = lat !== null && lon !== null;
  return {
    humor: dentre(c.humor, HUMORES, p.humor), som: bool('som'), vibra: bool('vibra'), menosMov: bool('menosMov'), lembretes: bool('lembretes'), cidade, lat: par ? lat : null, lon: par ? lon : null,
    aniversario: typeof c.aniversario === 'string' && diaValido('2028-' + c.aniversario) ? c.aniversario : null, pagamento: Number.isInteger(c.pagamento) && c.pagamento >= 1 && c.pagamento <= 31 ? c.pagamento : null,
    restricoes: lista(c.restricoes, 20, r => texto(r, 40) || null), tempo: dentre(c.tempo, TEMPOS, p.tempo), ...(Array.isArray(c.vida) && { vida: unicos(lista(c.vida, 12, v => dentre(v, VIDA, null))) }),
  };
}
const IDS_MOMENTO = ['livre', 'acordar', 'cafe', 'almoco', 'tarde', 'casa', 'jantar', 'dormir'];   
const IDS_CONQUISTA = new Set(CONQUISTAS.map(q => q.id));


export function saneia(s) {
  if (!ehObj(s) || s.v !== 1 || !Array.isArray(s.eventos) || !Array.isArray(s.metas)) return null;
  const eventos = unicos(lista(s.eventos, MAX.eventos, eventoLimpo), e => e.id);
  const criado = dia(s.criado, eventos.reduce((a, e) => e.d < a ? e.d : a, eventos[0]?.d ?? diaDe(new Date()))), base = novo(criado);
  return {
    ...base, id: id(s.id, 24) ?? base.id, nome: texto(s.nome, 24), visual: visualLimpo(s.visual), equip: equipLimpo(s.equip), inv: unicos(lista(s.inv, 400, i => id(i, 40))),
    metas: cabem(unicos(lista(s.metas, 2000, m => metaLimpa(m, criado)), m => m.id)), eventos, gasto: int(s.gasto, 0, 1e6),
    bonus: unicos(lista(s.bonus, 5000, b => id(b?.id, 80) && dia(b.d) ? { id: b.id, d: b.d, mo: int(b.mo, 0, 1000), xp: int(b.xp, 0, 1000), motivo: texto(b.motivo, 110), ...(id(b.e, 80) && { e: b.e }) } : null), b => b.id),
    conquistas: mapa(s.conquistas, 200, (v, k) => IDS_CONQUISTA.has(k) ? dia(v) : null),
    chefes: mapa(s.chefes, 60, (x, k) => {
      if (!/^20\d\d-(0[1-9]|1[0-2])$/.test(k) || !ehObj(x)) return null;
      const vida = int(x.vida, 6, VIDA_MAX, 20); return { id: CHEFES_MES[+k.slice(5) - 1].id, vida, golpes: int(x.golpes, 0, vida), venceu: dia(x.venceu), ...(x.rev && { rev: int(x.rev, 1, 60) }) };
    }),
    config: configLimpa(s.config, base.config), amigos: unicos(lista(s.amigos, MAX.amigos, perfilLimpo), a => a.id), desafios: unicos(lista(s.desafios, MAX.desafios, desafioLimpo), d => d.id),
    cenario: id(s.cenario, 40), titulo: texto(s.titulo, 40) || null, visto: mapa(s.visto, 500, v => typeof v === 'string' ? texto(v, 90) : typeof v === 'boolean' ? v : typeof v === 'number' && Number.isFinite(v) ? v : Array.isArray(v) ? lista(v, 40, t => texto(t, 120) || null) : ehObj(v) ? mapa(v, 500, t => typeof t === 'string' ? texto(t, 60) : Array.isArray(t) ? lista(t, 40, u => id(u, 60)) : null) : null),
    pets: mapa(s.pets, 80, petLimpo), favoritos: unicos(lista(s.favoritos, 200, i => id(i, 40))), desejos: unicos(lista(s.desejos, 40, i => id(i, 40))),
    ...(atalhosLimpos(s.atalhos) && { atalhos: atalhosLimpos(s.atalhos) }), ...(Array.isArray(s.prefere) && s.prefere.length && { prefere: unicos(lista(s.prefere, 60, atividadeLimpa), a => a.id) }), ...(Array.isArray(s.minhas) && s.minhas.length && { minhas: unicos(lista(s.minhas, 60, atividadeLimpa), a => a.id) }),
    ...(ehObj(s.enfeites) && { enfeites: { fora: unicos(lista(s.enfeites.fora, 12, i => id(i, 20))) } }),
    ferias: lista(s.ferias, 60, f => dia(f?.de) && dia(f.ate) && f.de <= f.ate && difDias(f.de, f.ate) <= 120 ? { de: f.de, ate: f.ate } : null),
  };
}

 
const memoria = new Map();
let modo = 'local', recuperado = null, ultimo = null;
function guarda() { try { return globalThis.localStorage ?? null; } catch { return null; } }
function le(k) { if (memoria.has(k)) return memoria.get(k); try { return guarda()?.getItem(k) ?? null; } catch { return null; } }
function escreve(k, v) { const g = guarda(); if (!g) throw new Error('bloqueado'); g.setItem(k, v); memoria.delete(k); }
const abre = t => { try { return saneia(JSON.parse(t)); } catch { return null; } };
const cru = k => { try { return guarda()?.getItem(k) ?? null; } catch { return null; } }, aba = caderno('a' + idCurto(6), abre);   


export const situacao = () => ({ modo, recuperado });

export function carregar() { const s = leSave(); if (s && !memoria.has(CHAVE)) { const t = cru(CHAVE); if (t && !recuperado) aba.leu(t, s, cru(SELO)); } return s; }
function leSave() {
  descarrega(); recuperado = null;
  const t = le(CHAVE), s = t && abre(t); if (s) return s;
  const c = abre(le(COPIA));
  if (t) { recuperado = c ? 'copia' : 'perdido'; try { escreve(RUIM, t); } catch {} }   
  return c;
}
 
export function salvar(save) {
  espera = null; const la = cru(CHAVE), j = deFora(la, save) ? aba.recebe(la, save, cru(SELO)) : null; if (j && !j.igual) return { ...poeSave(j.save), save: j.save };
  return poeSave(save);
}
const deFora = (la, save) => !!la && aba.visto !== null && !aba.conhece(la) && aba.meu?.id === save.id;   



let espera = null, mudouFora = null, ligou = false;   
 
export function guardar(save, aoFalhar) {
  if (deFora(cru(CHAVE), save)) { const r = salvar(save); if (!r.ok) aoFalhar?.(r.motivo); return r; }
  if (!ligou) { ligou = true; globalThis.addEventListener?.('pagehide', descarrega); globalThis.document?.addEventListener('visibilitychange', () => document.hidden && descarrega()); }
  if (!espera) { setTimeout(descarrega, 250); globalThis.requestAnimationFrame?.(() => setTimeout(descarrega)); }   
  espera = { save, aoFalhar }; return { ok: true };
}
 
export function descarrega() {
  if (!espera) return; const { save, aoFalhar } = espera, r = salvar(save); if (!r.ok) aoFalhar?.(r.motivo); if (r.save) mudouFora?.(r.save);
}
function poeSave(save) {
  const t = JSON.stringify(save); let motivo; const novo = t !== cru(CHAVE), selo = novo && aba.selo(t);
  try {
    const antes = le(CHAVE);
    if (antes && antes !== t && (antes === ultimo || abre(antes))) try { escreve(COPIA, antes); } catch {}
    if (novo) try { escreve(SELO, selo); } catch {}   
    try { escreve(CHAVE, t); } catch (e) {
      const g = guarda(); if (!g) throw e;
      g.removeItem(RUIM); g.removeItem(COPIA); escreve(CHAVE, t);   
    }
    modo = 'local'; ultimo = t; if (novo) aba.gravou(t, save); else if (aba.visto === null) aba.leu(t, save, cru(SELO)); return { ok: true };
  } catch (e) { motivo = /quota/i.test(e?.name + e?.message) ? 'cheio' : 'bloqueado'; }
  memoria.set(CHAVE, t); modo = 'memoria'; aba.gravou(t, save, false);
  return { ok: false, motivo };
}


const FICA = ['conta', 'entrar', 'nuvem', 'nuvem-p', 'dono', 'aparelho', 'loja', 'antes', 'tema', 'simples'].map(k => CHAVE + ':' + k), SESSAO = ['convite', 'abriu', 'plano-metas'];
export function apagar({ conta = false } = {}) {
  espera = null;   
  const chaves = g => { const l = []; for (let i = 0; i < (g?.length || 0); i++) l.push(g.key(i)); return l; }, minha = k => k?.startsWith(CHAVE) && !(conta && FICA.includes(k)); memoria.clear();
  try { const g = guarda(); for (const k of new Set([CHAVE, COPIA, RUIM, ...chaves(g)])) if (minha(k)) g?.removeItem(k); } catch {}
  try { const g = globalThis.sessionStorage; for (const k of new Set([...SESSAO, ...chaves(g)])) if (SESSAO.includes(k) || minha(k)) g?.removeItem(k); } catch {}
  ultimo = null; aba.esquece(); return fotosFora().catch(() => {});
}

async function fotosFora() { for (const n of await globalThis.caches?.keys?.() ?? []) if (n.startsWith('vivo-')) { const c = await caches.open(n); for (const r of await c.keys()) { const p = new URL(r.url).pathname; if (p.startsWith('/vivo/') && p !== '/vivo/indice') await c.delete(r); } } }



const TETO = 12; let regravou = [];
export function aoMudarFora(f) {
  mudouFora = f; const ouve = e => {
    if (e.key === SELO) return aba.anota(e.newValue);
    if (e.key !== CHAVE && e.key !== null) return;
    if (!e.newValue) { espera = null; return f(null); }
    descarrega();   
    
    let r = aba.recebe(e.newValue, undefined, cru(SELO)); const la = cru(CHAVE); if (la && la !== e.newValue && !aba.conhece(la)) { const m = aba.recebe(la, undefined, cru(SELO)); if (m) r = { ...m, igual: m.igual && (!r || r.igual) }; } if (!r) return;
    if (r.falta) { const t = JSON.stringify(r.save), agora = performance.now(); if (la !== t) { regravou = regravou.filter(x => agora - x < 5000); if (regravou.length < TETO) { regravou.push(agora); poeSave(r.save); } } }
    aba.confere(cru(CHAVE)); if (!r.igual) f(r.save);
  };
  globalThis.addEventListener?.('storage', ouve); return () => globalThis.removeEventListener?.('storage', ouve);
}

export const exportar = (save = leSave()) => JSON.stringify({ app: 'LIFE UP 2027', save });

export function importar(t) {
  if (typeof t !== 'string' || !t.trim()) return { ok: false, motivo: 'arquivo vazio' };
  if (t.length > MAX.save) return { ok: false, motivo: 'arquivo grande demais' };
  let o; try { o = JSON.parse(t); } catch { return { ok: false, motivo: 'não parece um arquivo do LIFE UP' }; }
  const s = saneia(ehObj(o) && 'save' in o ? o.save : o);
  return s ? { ok: true, save: s } : { ok: false, motivo: 'não parece um arquivo do LIFE UP' };
}

 

const TRATO = /^(seu|sr|sra|srta|senhor|senhora|dona|dna|d(?=\.)|dom|dr|dra|doutor|doutora|prof|profa|professor|professora|tia|tio|titia|titio|vó|vô|vo|vovó|vovô|vovo|mãe|pai|madrinha|padrinho|padre|pastor|pastora|irmã|irmão|frei|mestre|mestra|o|a|os|as)\.?$/i, LIGACAO = /^(d[aeo]s?|e)$/i;
 
export function chamaDe(nome) {
  const p = String(nome ?? '').trim().split(/\s+/); let i = 0; while (i < p.length - 1 && TRATO.test(p[i])) { i++; while (i < p.length - 1 && LIGACAO.test(p[i])) i++; }
  return p.slice(0, i + 1).join(' ');
}

 

export const perfilPublico = (save, resumo) => perfilLimpo({ id: save.id, nome: chamaDe(save.nome), visual: save.visual, equip: save.equip, nivel: resumo.nivel, semana: resumo.diasSemana });
function perfilLimpo(p) {
  if (!ehObj(p) || !id(p.id, 24)) return null;
  return { id: p.id, nome: texto(p.nome, 24) || 'Player 2', visual: visualLimpo(p.visual), equip: equipLimpo(p.equip), nivel: int(p.nivel, 1, 999), semana: int(p.semana, 0, 7) };
}
export function adicionaAmigo(save, perfil) {
  const p = perfilLimpo(perfil); if (!p || p.id === save.id) return save;
  
  const vazio = o => !Object.keys(o || {}).length, junta = a => ({ ...p, ...(vazio(perfil.equip) && { equip: a.equip }), ...(vazio(perfil.visual) && { visual: a.visual }) });
  const amigos = save.amigos.some(a => a.id === p.id) ? save.amigos.map(a => a.id === p.id ? junta(a) : a) : [...save.amigos, p].slice(-MAX.amigos);
  return { ...save, amigos };
}

const b64 = t => { let s = ''; for (const b of new TextEncoder().encode(t)) s += String.fromCharCode(b); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
const deB64 = t => new TextDecoder('utf-8', { fatal: true }).decode(Uint8Array.from(atob(t.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)));


const APARENCIA = ['pele', 'rosto', 'olho', 'corOlho', 'sobr', 'boca', 'barba', 'cabelo', 'corCabelo', 'corpo', 'camiseta', 'calca', 'tenis', 'expr'];

const LUGARES = ['cabelo', 'cabeca', 'olhos', 'rosto', 'pescoco', 'torso', 'pernas', 'pes', 'pulso', 'mao', 'costas', 'efeito', 'pet', 'pose', 'entrada', 'festa', 'moldura', 'cenario'];
const poeAparencia = v => { const s = visualSeguro(v); return APARENCIA.map(k => s[k].toString(36)).join('') + (s.acess.length ? '.' + s.acess.map(n => n.toString(36)).join('') : ''); };
const leAparencia = t => { const m = typeof t === 'string' && /^([0-9a-z]{1,40})(?:\.([0-9a-z]{1,20}))?$/.exec(t); return m ? { ...Object.fromEntries(APARENCIA.slice(0, m[1].length).map((k, i) => [k, parseInt(m[1][i], 36)])), acess: [...m[2] ?? ''].map(c => parseInt(c, 36)) } : null; };


export function codificaConvite({ perfil, desafio, n }) {
  const p = perfilLimpo(perfil), d = desafio && desafioLimpo(desafio);
  if (!p) return null;
  const sabe = ([k]) => LUGARES.includes(k), roupa = Object.entries(p.equip), r = roupa.filter(sabe).map(([k, i]) => LUGARES.indexOf(k).toString(36) + i).join(' ');
  const corpo = { v: 1, p: [p.id, p.nome, p.nivel, p.semana, {}, Object.fromEntries(roupa.filter(e => !sabe(e)))], a: poeAparencia(p.visual), ...(r && { r }), ...(d && { d: [d.id, d.nome, d.alvo, d.tag, d.de, d.ate], n: int(n, 0, maxParte(d)) }) };
  const t = b64(JSON.stringify(corpo));
  return t.length <= MAX.convite ? t : b64(JSON.stringify({ ...corpo, r: undefined, p: [...corpo.p.slice(0, 5), {}] }));
}
export function decodificaConvite(t) {
  if (typeof t !== 'string' || t.length < 10 || t.length > MAX.convite || !/^[\w-]+$/.test(t)) return null;
  let o; try { o = JSON.parse(deB64(t)); } catch { return null; }
  if (!ehObj(o) || o.v !== 1 || !Array.isArray(o.p) || o.p.length !== 6) return null;
  const [i, nome, nivel, semana, dele] = o.p, visual = leAparencia(o.a) ?? dele; let equip = o.p[5]; if (typeof o.r === 'string' && ehObj(equip)) for (const x of o.r.split(' ', 16)) { const k = LUGARES[parseInt(x[0], 36)]; if (k) equip = { ...equip, [k]: x.slice(1) }; }
  if (typeof nome !== 'string' || !Number.isInteger(nivel) || !Number.isInteger(semana) || !ehObj(visual) || !ehObj(equip)) return null;
  const perfil = perfilLimpo({ id: i, nome, nivel, semana, visual, equip }); if (!perfil) return null;
  if (o.d === undefined) return { perfil };
  if (!Array.isArray(o.d) || o.d.length !== 6 || !Number.isInteger(o.n) || o.n < 0) return null;
  const [di, dn, alvo, tag, de, ate] = o.d, desafio = desafioLimpo({ id: di, nome: dn, alvo, tag, de, ate });
  return desafio && { perfil, desafio, n: Math.min(o.n, maxParte(desafio)) };
}

 
const maxParte = d => (difDias(d.de, d.ate) + 1) * 10;
function desafioLimpo(d) {
  if (!ehObj(d) || !id(d.id, 24) || !dia(d.de) || !dia(d.ate) || d.ate < d.de || difDias(d.de, d.ate) > 366 || !Number.isInteger(d.alvo) || d.alvo < 1 || !texto(d.nome, 40)) return null;
  const r = { id: d.id, nome: texto(d.nome, 40), alvo: Math.min(d.alvo, 1e5), tag: id(d.tag, 20), de: d.de, ate: d.ate, partes: {} };
  r.partes = mapa(d.partes, MAX.galera, (p, k) => k.length <= 24 && ehObj(p) ? { nome: texto(p.nome, 24) || 'Player 2', n: int(p.n, 0, maxParte(r)) } : null);
  return r;
}
export const criaDesafio = ({ nome, alvo, tag = null, de, ate = somaDias(de, 29) }) => desafioLimpo({ id: idCurto(), nome, alvo, tag, de, ate });
export const minhaParte = (save, d) => Math.min(maxParte(d), save.eventos.filter(e => !e.z && e.d >= d.de && e.d <= d.ate && (!d.tag || e.tag === d.tag)).length);

export function juntaParte(d, { id: quem, nome, n }) {
  if (!id(quem, 24) || !Number.isInteger(n) || n < 0 || (!Object.hasOwn(d.partes, quem) && Object.keys(d.partes).length >= MAX.galera)) return d;
  return { ...d, partes: { ...d.partes, [quem]: { nome: texto(nome, 24) || 'Player 2', n: Math.min(maxParte(d), Math.max(n, d.partes[quem]?.n ?? 0)) } } };
}
export function progressoDesafio(d, save) {
  const partes = Object.entries(d.partes).filter(([k]) => k !== save?.id).map(([k, p]) => ({ id: k, ...p }));
  if (save) partes.push({ id: save.id, nome: save.nome, n: minhaParte(save, d), eu: true });
  const feito = partes.reduce((a, p) => a + p.n, 0);
  return { feito, alvo: d.alvo, pct: Math.min(1, feito / d.alvo), venceu: feito >= d.alvo, pessoas: partes.sort((a, b) => b.n - a.n) };
}

export function aceitaConvite(save, convite) {
  if (!convite || convite.perfil.id === save.id) return save;
  let s = adicionaAmigo(save, convite.perfil); const { desafio, n, perfil } = convite;
  if (!desafio) return s;
  const meu = s.desafios.find(d => d.id === desafio.id), junto = juntaParte(meu ?? desafio, { id: perfil.id, nome: perfil.nome, n });
  return { ...s, desafios: meu ? s.desafios.map(d => d === meu ? junto : d) : [...s.desafios, junto].slice(-MAX.desafios) };
}
