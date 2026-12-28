// Guarda o save no aparelho, com cópia de segurança, e cuida do que vai e vem por link. Nada aqui usa servidor.
import { PADRAO, visualSeguro } from './visual.js';
import { diaDe, diaValido, somaDias, difDias, CATEGORIAS, CHEFES_MES, CONQUISTAS } from './regras.js';

export const CHAVE = 'lifeup2027', COPIA = 'lifeup2027-b', RUIM = 'lifeup2027-ruim';
const HUMORES = ['tranquilo', 'divertido', 'debochado', 'semfiltro'], TEMPOS = ['curto', 'normal', 'livre'];
const MAX = { save: 5e6, eventos: 20000, metas: 200, amigos: 50, desafios: 12, galera: 50, convite: 2400, visual: 700 };

export function idCurto(n = 10) {
  const b = crypto.getRandomValues(new Uint8Array(n)); return Array.from(b, x => 'abcdefghijkmnpqrstuvwxyz23456789'[x & 31]).join('');
}
export function novo(dia = diaDe(new Date())) {
  return {
    v: 1, id: idCurto(), criado: dia, nome: '', visual: {}, equip: {}, inv: [], metas: [], eventos: [], gasto: 0, bonus: [], conquistas: {}, chefes: {},
    config: { humor: 'divertido', som: true, vibra: true, menosMov: false, lembretes: false, cidade: null, lat: null, lon: null, aniversario: null, pagamento: null, restricoes: [], tempo: 'normal' },
    amigos: [], desafios: [], cenario: null, titulo: null, visto: {}, ferias: [], pets: {}, favoritos: [], desejos: [],
  };
}

/* ---- Saneamento: nada entra no jogo sem passar por aqui ---- */
const ehObj = o => !!o && typeof o === 'object' && !Array.isArray(o);
// sem controle e sem caracteres que invertem o texto
export const texto = (s, max, padrao = '') => typeof s === 'string' ? s.replace(/[\p{Cc}\u200b\u200e\u200f\u202a-\u202e\u2066-\u2069]/gu, '').trim().slice(0, max) : padrao;
const id = (s, max = 60) => typeof s === 'string' && s.length <= max && /^[\w:.-]+$/.test(s) && !PROIBIDAS.has(s) ? s : null;
const PROIBIDAS = new Set(['__proto__', 'constructor', 'prototype']);
const num = (n, a, b, padrao = a) => typeof n === 'number' && Number.isFinite(n) ? Math.min(b, Math.max(a, n)) : padrao;
const int = (n, a, b, padrao = a) => Math.round(num(n, a, b, padrao));
const dia = (s, padrao = null) => diaValido(s) ? s : padrao;
const dentre = (x, lista, padrao) => lista.includes(x) ? x : padrao;
const lista = (l, max, f) => Array.isArray(l) ? l.slice(0, max).map(f).filter(x => x !== null) : [];
const unicos = (l, k = x => x) => { const v = new Set(); return l.filter(x => !v.has(k(x)) && v.add(k(x))); };
const mapa = (o, max, f) => { const r = {}; if (ehObj(o)) for (const [k, v] of Object.entries(o).slice(0, max)) { const x = id(k) && f(v, k); if (x != null) r[k] = x; } return r; };

// só guarda campo conhecido e dentro do limite; o que faltar o desenho completa
const visualLimpo = v => { const r = {}, ok = visualSeguro(ehObj(v) ? v : {}); if (ehObj(v)) for (const k of Object.keys(PADRAO)) if (k in v && (k === 'acess' || v[k] === ok[k])) r[k] = ok[k]; return r; };
const equipLimpo = e => mapa(e, 16, v => id(v, 40));

function freqLimpa(f) {
  if (f?.tipo === 'dias') { const dias = unicos(lista(f.dias, 7, d => Number.isInteger(d) && d >= 0 && d < 7 ? d : null)).sort(); return dias.length ? { tipo: 'dias', dias } : { tipo: 'semana', vezes: 1 }; }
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
  const tag = id(e.tag, 20), z = dentre(e.z, ['relogio', 'repetida', 'limite'], null), q = num(e.q, 0, 1e5, 0);
  return { id: `${d}:${m}`, d, h: num(e.h, 0, 4e12, 0), t: e.t === 'ctx' ? 'ctx' : 'meta', m, nome: texto(e.nome, 80), xp: int(e.xp, 0, 120), mo: int(e.mo, 0, 20), c: dentre(e.c, CATEGORIAS, 'livre'), ...(tag && { tag }), ...(q && q !== 1 && { q }), ...(e.q === 0 && e.l === 1 && { q: 0 }), ...(e.l === 1 && { l: 1 }), ...(z && { z }) };
}
function configLimpa(c, p) {
  c = ehObj(c) ? c : {}; const bool = k => typeof c[k] === 'boolean' ? c[k] : p[k];
  const cidade = texto(c.cidade, 80) || null, geo = (n, lim) => typeof n === 'number' && Math.abs(n) <= lim ? n : null, lat = geo(c.lat, 90), lon = geo(c.lon, 180), par = lat !== null && lon !== null;
  return {
    humor: dentre(c.humor, HUMORES, p.humor), som: bool('som'), vibra: bool('vibra'), menosMov: bool('menosMov'), lembretes: bool('lembretes'), cidade, lat: par ? lat : null, lon: par ? lon : null,
    aniversario: typeof c.aniversario === 'string' && diaValido('2028-' + c.aniversario) ? c.aniversario : null, pagamento: Number.isInteger(c.pagamento) && c.pagamento >= 1 && c.pagamento <= 31 ? c.pagamento : null,
    restricoes: lista(c.restricoes, 20, r => texto(r, 40) || null), tempo: dentre(c.tempo, TEMPOS, p.tempo),
  };
}
const IDS_MOMENTO = ['livre', 'acordar', 'cafe', 'almoco', 'tarde', 'casa', 'jantar', 'dormir'];   // os de ciclo.js
const IDS_CONQUISTA = new Set(CONQUISTAS.map(q => q.id));

// Devolve um save íntegro ou null se aquilo não for um save
export function saneia(s) {
  if (!ehObj(s) || s.v !== 1 || !Array.isArray(s.eventos) || !Array.isArray(s.metas)) return null;
  const eventos = unicos(lista(s.eventos, MAX.eventos, eventoLimpo), e => e.id);
  const criado = dia(s.criado, eventos.reduce((a, e) => e.d < a ? e.d : a, eventos[0]?.d ?? diaDe(new Date()))), base = novo(criado);
  return {
    ...base, id: id(s.id, 24) ?? base.id, nome: texto(s.nome, 24), visual: visualLimpo(s.visual), equip: equipLimpo(s.equip), inv: unicos(lista(s.inv, 400, i => id(i, 40))),
    metas: unicos(lista(s.metas, MAX.metas, m => metaLimpa(m, criado)), m => m.id), eventos, gasto: int(s.gasto, 0, 1e6),
    bonus: unicos(lista(s.bonus, 5000, b => id(b?.id, 80) && dia(b.d) ? { id: b.id, d: b.d, mo: int(b.mo, 0, 1000), xp: int(b.xp, 0, 1000), motivo: texto(b.motivo, 110), ...(id(b.e, 80) && { e: b.e }) } : null), b => b.id),
    conquistas: mapa(s.conquistas, 200, (v, k) => IDS_CONQUISTA.has(k) ? dia(v) : null),
    chefes: mapa(s.chefes, 60, (x, k) => {
      if (!/^20\d\d-(0[1-9]|1[0-2])$/.test(k) || !ehObj(x)) return null;
      const vida = int(x.vida, 6, 60, 20); return { id: CHEFES_MES[+k.slice(5) - 1].id, vida, golpes: int(x.golpes, 0, vida), venceu: dia(x.venceu), ...(x.rev && { rev: int(x.rev, 1, 60) }) };
    }),
    config: configLimpa(s.config, base.config), amigos: unicos(lista(s.amigos, MAX.amigos, perfilLimpo), a => a.id), desafios: unicos(lista(s.desafios, MAX.desafios, desafioLimpo), d => d.id),
    cenario: id(s.cenario, 40), titulo: texto(s.titulo, 40) || null, visto: mapa(s.visto, 500, v => typeof v === 'string' ? texto(v, 90) : typeof v === 'boolean' ? v : typeof v === 'number' && Number.isFinite(v) ? v : Array.isArray(v) ? lista(v, 40, t => texto(t, 120) || null) : ehObj(v) ? mapa(v, 500, t => typeof t === 'string' ? texto(t, 60) : Array.isArray(t) ? lista(t, 40, u => id(u, 60)) : null) : null),
    pets: mapa(s.pets, 80, p => dia(p?.desde) ? { nome: texto(p.nome, 12), desde: p.desde } : null), favoritos: unicos(lista(s.favoritos, 200, i => id(i, 40))), desejos: unicos(lista(s.desejos, 40, i => id(i, 40))),
    ferias: lista(s.ferias, 60, f => dia(f?.de) && dia(f.ate) && f.de <= f.ate && difDias(f.de, f.ate) <= 120 ? { de: f.de, ate: f.ate } : null),
  };
}

/* ---- Aparelho ---- */
const memoria = new Map();
let modo = 'local', recuperado = null, ultimo = null;
function guarda() { try { return globalThis.localStorage ?? null; } catch { return null; } }
function le(k) { if (memoria.has(k)) return memoria.get(k); try { return guarda()?.getItem(k) ?? null; } catch { return null; } }
function escreve(k, v) { const g = guarda(); if (!g) throw new Error('bloqueado'); g.setItem(k, v); memoria.delete(k); }
const abre = t => { try { return saneia(JSON.parse(t)); } catch { return null; } };

// { modo:'local'|'memoria', recuperado: null|'copia'|'perdido' }: para a tela avisar a pessoa
export const situacao = () => ({ modo, recuperado });

export function carregar() {
  recuperado = null;
  const t = le(CHAVE), s = t && abre(t); if (s) return s;
  const c = abre(le(COPIA));
  if (t) { recuperado = c ? 'copia' : 'perdido'; try { escreve(RUIM, t); } catch {} }   // o arquivo ruim fica guardado para resgate manual
  return c;
}
export function salvar(save) {
  const t = JSON.stringify(save); let motivo;
  try {
    const antes = le(CHAVE);
    if (antes && antes !== t && (antes === ultimo || abre(antes))) try { escreve(COPIA, antes); } catch {}
    try { escreve(CHAVE, t); } catch (e) {
      const g = guarda(); if (!g) throw e;
      g.removeItem(RUIM); g.removeItem(COPIA); escreve(CHAVE, t);   // sem espaço: o save atual vale mais que a cópia
    }
    modo = 'local'; ultimo = t; return { ok: true };
  } catch (e) { motivo = /quota/i.test(e?.name + e?.message) ? 'cheio' : 'bloqueado'; }
  memoria.set(CHAVE, t); modo = 'memoria';
  return { ok: false, motivo };
}
export function apagar() { for (const k of [CHAVE, COPIA, RUIM, CHAVE + ':clima']) { memoria.delete(k); try { guarda()?.removeItem(k); } catch {} } }

// Outra aba salvou: f recebe o save dela (ou null, se apagou). Devolve a função que para de ouvir.
export function aoMudarFora(f) {
  const ouve = e => {
    if (e.key !== CHAVE && e.key !== null) return;
    if (!e.newValue) return f(null);
    const s = abre(e.newValue); if (s) f(s);
  };
  globalThis.addEventListener?.('storage', ouve); return () => globalThis.removeEventListener?.('storage', ouve);
}

export const exportar = (save = carregar()) => JSON.stringify({ app: 'LIFE UP 2027', save });
// Só confere e devolve; quem chama confirma com a pessoa antes de salvar()
export function importar(t) {
  if (typeof t !== 'string' || !t.trim()) return { ok: false, motivo: 'arquivo vazio' };
  if (t.length > MAX.save) return { ok: false, motivo: 'arquivo grande demais' };
  let o; try { o = JSON.parse(t); } catch { return { ok: false, motivo: 'não parece um arquivo do LIFE UP' }; }
  const s = saneia(ehObj(o) && 'save' in o ? o.save : o);
  return s ? { ok: true, save: s } : { ok: false, motivo: 'não parece um arquivo do LIFE UP' };
}

/* ---- Amigos por link ---- */
// Só o que pode ser visto por qualquer pessoa: nenhuma meta, evento, cidade ou data
export const perfilPublico = (save, resumo) => perfilLimpo({ id: save.id, nome: save.nome, visual: save.visual, equip: save.equip, nivel: resumo.nivel, semana: resumo.diasSemana });
function perfilLimpo(p) {
  if (!ehObj(p) || !id(p.id, 24)) return null;
  return { id: p.id, nome: texto(p.nome, 24) || 'Player 2', visual: visualLimpo(p.visual), equip: equipLimpo(p.equip), nivel: int(p.nivel, 1, 999), semana: int(p.semana, 0, 7) };
}
export function adicionaAmigo(save, perfil) {
  const p = perfilLimpo(perfil); if (!p || p.id === save.id) return save;
  // Link curto (o do QR) vem sem roupa: vale a que já se conhecia
  const vazio = o => !Object.keys(o || {}).length, junta = a => ({ ...p, ...(vazio(perfil.equip) && { equip: a.equip }), ...(vazio(perfil.visual) && { visual: a.visual }) });
  const amigos = save.amigos.some(a => a.id === p.id) ? save.amigos.map(a => a.id === p.id ? junta(a) : a) : [...save.amigos, p].slice(-MAX.amigos);
  return { ...save, amigos };
}

const b64 = t => { let s = ''; for (const b of new TextEncoder().encode(t)) s += String.fromCharCode(b); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
const deB64 = t => new TextDecoder('utf-8', { fatal: true }).decode(Uint8Array.from(atob(t.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)));

// { perfil, desafio?, n? }: n é quanto quem mandou já somou no desafio
export function codificaConvite({ perfil, desafio, n }) {
  const p = perfilLimpo(perfil), d = desafio && desafioLimpo(desafio);
  if (!p) return null;
  const corpo = { v: 1, p: [p.id, p.nome, p.nivel, p.semana, p.visual, p.equip], ...(d && { d: [d.id, d.nome, d.alvo, d.tag, d.de, d.ate], n: int(n, 0, maxParte(d)) }) };
  const t = b64(JSON.stringify(corpo));
  return t.length <= MAX.convite ? t : b64(JSON.stringify({ ...corpo, p: [p.id, p.nome, p.nivel, p.semana, {}, {}] }));
}
export function decodificaConvite(t) {
  if (typeof t !== 'string' || t.length < 10 || t.length > MAX.convite || !/^[\w-]+$/.test(t)) return null;
  let o; try { o = JSON.parse(deB64(t)); } catch { return null; }
  if (!ehObj(o) || o.v !== 1 || !Array.isArray(o.p) || o.p.length !== 6) return null;
  const [i, nome, nivel, semana, visual, equip] = o.p;
  if (typeof nome !== 'string' || !Number.isInteger(nivel) || !Number.isInteger(semana) || !ehObj(visual) || !ehObj(equip)) return null;
  const perfil = perfilLimpo({ id: i, nome, nivel, semana, visual, equip }); if (!perfil) return null;
  if (o.d === undefined) return { perfil };
  if (!Array.isArray(o.d) || o.d.length !== 6 || !Number.isInteger(o.n) || o.n < 0) return null;
  const [di, dn, alvo, tag, de, ate] = o.d, desafio = desafioLimpo({ id: di, nome: dn, alvo, tag, de, ate });
  return desafio && { perfil, desafio, n: Math.min(o.n, maxParte(desafio)) };
}

/* ---- Desafio da galera: cada um manda o próprio número, o jogo junta ---- */
const maxParte = d => (difDias(d.de, d.ate) + 1) * 10;
function desafioLimpo(d) {
  if (!ehObj(d) || !id(d.id, 24) || !dia(d.de) || !dia(d.ate) || d.ate < d.de || difDias(d.de, d.ate) > 366 || !Number.isInteger(d.alvo) || d.alvo < 1 || !texto(d.nome, 40)) return null;
  const r = { id: d.id, nome: texto(d.nome, 40), alvo: Math.min(d.alvo, 1e5), tag: id(d.tag, 20), de: d.de, ate: d.ate, partes: {} };
  r.partes = mapa(d.partes, MAX.galera, (p, k) => k.length <= 24 && ehObj(p) ? { nome: texto(p.nome, 24) || 'Player 2', n: int(p.n, 0, maxParte(r)) } : null);
  return r;
}
export const criaDesafio = ({ nome, alvo, tag = null, de, ate = somaDias(de, 29) }) => desafioLimpo({ id: idCurto(), nome, alvo, tag, de, ate });
export const minhaParte = (save, d) => Math.min(maxParte(d), save.eventos.filter(e => !e.z && e.d >= d.de && e.d <= d.ate && (!d.tag || e.tag === d.tag)).length);
// Link repetido ou antigo não soma de novo: vale o maior número de cada pessoa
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
// Recebe o que veio no link e devolve o save com amigo e desafio atualizados
export function aceitaConvite(save, convite) {
  if (!convite || convite.perfil.id === save.id) return save;
  let s = adicionaAmigo(save, convite.perfil); const { desafio, n, perfil } = convite;
  if (!desafio) return s;
  const meu = s.desafios.find(d => d.id === desafio.id), junto = juntaParte(meu ?? desafio, { id: perfil.id, nome: perfil.nome, n });
  return { ...s, desafios: meu ? s.desafios.map(d => d === meu ? junto : d) : [...s.desafios, junto].slice(-MAX.desafios) };
}
