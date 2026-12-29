
import { CARA, lin } from './motor.js'; import { Esqueleto } from './esqueleto.js'; import { Ator, AtorPet, ACOES, JEITO, vulto } from './anima.js'; import { V, Q } from './conta.js'; import { algarismos } from './numero.js'; import { debaixo, porCima, noCabelo, ajusta, espelha, caixa, boca, naRoupa, encosta, pega as naMao } from './molde.js';
export { ACOES };
const G = Math.PI / 180, LUGAR = { corpo: 'corpo', camiseta: 'tronco', moletom: 'tronco', capuz: 'tronco', short: 'pernas', tenis: 'pes', oculos: 'rosto', barba: 'barba', upa: 'bicho' }, CABECA = ['cabeca', 'massa', 'mecha_1', 'mecha_2', 'rabo_1', 'rabo_2', 'lado_e', 'lado_d', 'chapeu_1', 'chapeu_2'];
const MAO = ['e', 'd'].flatMap(s => ['mao_' + s, 'polegar_' + s, ...['indi', 'medi', 'anel'].flatMap(d => [d + '_' + s + '0', d + '_' + s + '1'])]);
const lugarDe = p => p.ficha.lugar || LUGAR[p.n.split('|')[0]] || 'cabelo';
const NO_CORPO = new Set(['tronco', 'pernas', 'pes', 'pescoco', 'pulso', 'costas', 'cabeca', 'rosto']); 
const mescla = (a, b, t) => a.map((x, i) => x + (b[i] - x) * t);


function preso(m, p, a, ix) { const q = Q.euler(...(a.giro || [0, 0, 0]).map(x => x * G)), k = a.escala || 1, kk = Array.isArray(k) ? [...k] : [k, k, k], pv = a.vestida ? [0, 0, 0] : p.ficha.pivo || (NO_CORPO.has(p.ficha.lugar) ? caixa(p).c : [0, 0, 0]); if (a.vira) kk[0] = -kk[0]; const anda = v => V.mais(Q.gira(q, v.map((x, i) => (x - pv[i]) * kk[i])), a.em), r = m.deriva(p, 'preso' + JSON.stringify([a.osso, a.em, a.giro, a.escala, a.vira, a.vestida]), anda, ix[a.osso] ?? ix.cabeca ?? 0, a.vira ? 1 : 0); if (p.ficha.areas && !r.andou) { r.andou = 1; r.ficha = { ...r.ficha, areas: Object.fromEntries(Object.entries(p.ficha.areas).map(([n, A]) => [n, area(A, q, kk, anda)])) }; } return r; }

function area(A, q, k, anda) { const peso = v => v.reduce((s, x, i) => s + Math.abs(x * k[i]), 0), eixo = v => { const g = Q.gira(q, v.map((x, i) => x * Math.sign(k[i]))), w = peso(v); return g.map(x => x / w); }; return { ...A, c: anda(A.c), u: eixo(A.u), v: eixo(A.v), n: Q.gira(q, A.n.map((x, i) => x * Math.sign(k[i]))), f: (A.f || .14) * peso(A.n) }; }
 
async function monta(m, pecas, ix, nomes) {
  const pega = f => f.catch(() => null), [ps, tx] = await Promise.all([Promise.all(pecas.map(x => pega(m.peca(x.m)))), Promise.all(pecas.map(x => x.e ? /^numero-\d+$/.test(x.e.n) ? m.campo(x.e.n, () => algarismos(x.e.n.slice(7))) : pega(m.imagem(`estampas/${x.e.n}.webp`)) : null))]);
  const its = []; pecas.forEach((x, i) => { let p = ps[i]; if (!p) return; const lu = lugarDe(p); if (x.j) p = ajusta(m, p, x.j, ix, lu); if (lu === 'mao' && !x.p && !x.j?.prende) p = preso(m, p, { osso: 'item_e', em: [0, 0, 0], vestida: 1 }, ix); its.push({ x, p, tx: tx[i], lu }); if (x.j?.lados === 'dois' && nomes) { const c = caixa(p); if (c.lo[0] > 0 || c.hi[0] < 0) its.push({ x, p: espelha(m, p, nomes), tx: tx[i], lu }); } });
  let cab = its.find(t => t.x.papel === 'cabelo'); const orig = cab?.p; for (const h of its.map(t => t.p.ficha.cabelo).filter(Boolean)) { if (!cab) break; if (h[0] === 'esconde') { its.splice(its.indexOf(cab), 1); cab = null; for (let i = its.length; i--;) if (its[i].x.papel === 'cabelo-junto') its.splice(i, 1); } else if (h[0] !== 'assenta') cab.p = debaixo(m, cab.p, h); }
  if (orig) for (const t of its) if (t.p.ficha.cabelo?.[0] === 'assenta') t.p = porCima(m, t.p, cab?.p || orig);
  const veste = l => its.find(t => t.lu === l && !t.x.p)?.p, roupa = () => [veste('tronco'), veste('pernas'), veste('corpo')]; for (const t of its) if (/^e-(tira|tiracolo|corrente|cordao)$/.test(t.x.m)) t.p = naRoupa(m, t.p, roupa(), ix); else if (t.x.p?.osso === 'pingente') t.x = { ...t.x, p: { ...t.x.p, em: encosta([veste('tronco')], ix, t.x.p.em) } }; 
  for (const t of its) if (t.x.p) { const a = t.x.p; t.p = preso(m, t.p, cab && a.osso === 'cabeca' && a.solto ? { ...a, em: noCabelo(cab.p, a.em) } : a, ix); }
  const na = its.find(t => (t.lu === 'mao' && !t.x.p && !t.x.j?.prende) || t.x.p?.osso === 'item_e'), mao = na && naMao(na.p, na.x.c);   
  const vs = its.map(({ x, p, tx }) => m.veste(p, x.c || {}, { acab: x.b, listra: x.l, relevo: x.r, marcas: x.mk, estampa: x.e && tx && { tx, areas: x.e.a, cores: x.e.c, repete: x.e.r, zonas: x.e.z } }));
  const co = vs.find(v => v.p.n.split('|')[0] === 'corpo'); if (co) co.cobre = coberto(vs, its, ix);
  return Object.assign(vs, { pega: mao && Math.max(...mao.r) < .092 ? mao : null });
}

function coberto(vs, its, ix) {
  let manga = 0, barra = 9; vs.forEach((v, i) => { const lu = its[i].lu, z = v.p.zonas, mostra = n => z.includes(n) && v.fora?.[z.indexOf(n)] !== 1; if (its[i].x.p) return; if (lu === 'tronco' && mostra('manga') && !/regata/.test(v.p.n)) manga = Math.max(manga, caixa(v.p, z.indexOf('manga')).hi[0]); if (lu === 'pernas' && !/saia/.test(v.p.n)) barra = Math.min(barra, ...z.filter(mostra).map(n => caixa(v.p, z.indexOf(n)).lo[2])); });
  const x = Math.floor((manga - .05) * 50) / 50, z = Math.ceil((barra + .03) * 50) / 50; if (x < .15 && z > .3) return null; const bl = vs.find((v, i) => its[i].lu === 'tronco' && !its[i].x.p && /^e-/.test(v.p.n)), pu = bl ? bl.p.zonas.indexOf('punho') : -1, bo = pu >= 0 && bl.fora?.[pu] !== 1 ? boca(bl.p, pu) : null;
  const br = [], pe = []; for (const l of ['e', 'd']) { for (const n of [0, 1, 2]) br.push(ix['braco_' + l + n]); for (const n of ['perna_' + l + 0, 'perna_' + l + 1, 'pe_' + l]) pe.push(ix[n]); } return { k: x + '/' + z + (bo ? bl.p.n : ''), bo, x, z, br, pe, peito: ix.peito };
}
class Figura {
  constructor(m) { this.m = m; this.itens = []; this.vez = 0; m.figuras.add(this); }
  poe(itens) { const k = itens.map(i => i.p.n + (i.fora ? i.fora.join('') : '') + (i.cobre ? i.cobre.k : '')).join(); this.itens = itens; if (k !== this.chave) { this.chave = k; this.fus = itens.length ? this.m.junta(itens, this.fus, this.esq.c0) : (this.m.soltaFus(this.fus), null); } }
  fim() { this.vez++; this.m.soltaFus(this.fus); this.fus = null; this.itens = []; this.chave = null; this.m.figuras.delete(this); }
}
export class Pessoa extends Figura {
  constructor(m, info, lugar = {}) { super(m); this.esq = new Esqueleto(info.pessoa, info.prop); m.pivo = this.esq.c0; this.nomes = info.pessoa.map(o => o[0]); this.ator = new Ator(this.esq, { p: lugar.p || [0, 0], giro: (lugar.giro || 0) * G }); this.cara = CARA; }
  async veste(r) { const vez = ++this.vez, its = await monta(this.m, r.pecas, this.esq.ix, this.nomes); if (vez !== this.vez) return false; this.receita = r; this.poe(its); this.ator.luva = r.pecas.some(x => /^(r-)?luva$/.test(x.m) && x.p?.osso !== 'item_e'); this.ator.segura = r.segura; this.ator.pega = r.segura ? its.pega : null; this.ator.postura = r.postura ?? 1; this.ator.pend = r.pend; this.molda(r); this.ator.vulto = vulto(its, this.esq); this.ator.carga = its.some(i => /costas|asa/.test(i.p.ficha.lugar || '')); return true; }
  molda(r) {
    const c = r.corpo || {}, f = r.rosto || {}, pt = c.peito || [1, 1, 1], ba = c.barriga || [1, 1, 1], qu = c.quadril || [1, 1, 1], br = c.braco || 1, pe = c.perna || 1, pq = 1 + (qu[0] - 1) * .8, L = f.larg || 1, e = this.esq;
    e.molda([[['peito'], [0, 0, .56], pt], [['barriga'], [0, 0, .43], ba], [['quadril'], [0, 0, .31], qu], [['braco_e0', 'braco_e1', 'braco_e2', 'braco_e3', 'braco_d0', 'braco_d1', 'braco_d2', 'braco_d3'], [0, 0, .60], [1, br, br]], [MAO, [0, 0, .60], [1, 1 + (br - 1) * .5, 1 + (br - 1) * .5]], [['perna_e0', 'perna_e1'], [.115, 0, .2], [pe, pe, 1]], [['perna_d0', 'perna_d1'], [-.115, 0, .2], [pe, pe, 1]], [CABECA, [0, .01, .70], [L, 1 + (L - 1) * .7, f.alt || 1]]], { braco_e0: [pt[0], 1, 1], braco_d0: [pt[0], 1, 1], perna_e0: [pq, 1, 1], perna_d0: [pq, 1, 1], costas_1: [1, pt[1], 1], asa_e: [1, pt[1], 1], asa_d: [1, pt[1], 1], pingente: [1, ba[1], 1] });
    this.ator.larg = [pt[0], ba[0], qu[0]]; this.ator.desce = r.bigode ? .013 : 0; const o = r.olho || {}, s = r.sobr || {}, b = r.boca || {}, x = r.expr || {}, rx = o.raio || [.0388, .058], pele = lin(r.pele || '#cb8c5e'), bo = lin(r.bochecha || '#dd7b59'), mask = CABECA.reduce((a, n) => a + (e.ix[n] < 24 ? 2 ** e.ix[n] : 0), 0), fecha = v => ({ ar: v ? 1 : 0, cv: v || .030 });
    this.cara = { ...CARA, ol: [rx[0] * 1.06, rx[1] * 1.06, .150, .957], ot: [(o.giro || 0) * G, o.palpebra || 0, o.cilio || 0, r.iris ? .8 : 0], sp: [s.meia || .0385, s.esp || .0140, s.curva ?? .012, s.falha || 0], pb: [0, 0, 0, x.boca ? Math.min(1.2, b.grosso || 1) : b.grosso || 1], ir: lin(r.iris || '#291b21'), pt: r.ponto ? mescla(lin(r.ponto), CARA.pt, .55) : CARA.pt, bo: b.rosada ? [pele[0] * .60 + .10, pele[1] * .30 + .014, pele[2] * .34 + .018] : CARA.bo, bl: pele.map((v, i) => { const y = pele[0] * .3 + pele[1] * .59 + pele[2] * .11, k = Math.min(1, Math.max(0, (.24 - y) / .14)), a = Math.min(1, Math.max(0, v + (bo[i] - v) / .55)); return a + (v * [1.7, 1.42, 1.25][i] - a) * k; }), fc: [f.topo || 1, (f.base || 1) * .945, 1 + ((f.bochecha || 1) - 1) * .9 - .012, mask], mk: (r.marcas || 0) | (b.faixa ? 4 : 0) };
    this.ator.fc = this.cara.fc; const d = s.desvio || [0, 0, 0], y = Array.isArray(x.sobr?.[0]) ? x.sobr : [x.sobr || [0, 0, 0], x.sobr || [0, 0, 0]], ol = x.olho || {}; this.ator.jeito = { ...JEITO, bo: x.boca || b.uB || JEITO.bo, ab: ol.abertura ?? ol.direito?.abertura ?? 1, ...fecha(ol.arco), ...(ol.esquerdo?.arco ? { wk: 1, cv: ol.esquerdo.arco } : {}), sx: [0, 1].flatMap(i => d.map((v, k) => v + y[i][k])), bl: x.bochecha ?? .55 };
  }
   
  async objeto() { const n = this.ator.fixo?.ob, m = this.mao ??= {}; if (n && !m[n]) { const p = await this.m.peca(n).catch(() => null); if (p) m[n] = this.m.veste(p); } }
  get desenho() { const it = this.ator.item && this.mao?.[this.ator.item]; return { esq: this.esq.M, itens: it ? [...this.itens, it] : this.itens, fus: this.fus, rosto: this.ator.rosto, cara: this.cara }; }
}
export class Bicho extends Figura {
  constructor(m, info, lugar = {}) { super(m); this.info = info; this.esq = new Esqueleto(info.upa); this.ator = new AtorPet(this.esq, { p: lugar.p || [0, 0], giro: (lugar.giro || 0) * G }); this.cara = CARA; }
  async veste(r) {
    const vez = ++this.vez, fi = (await this.m.peca(r.pecas[0].m)).ficha; if (vez !== this.vez) return false; const os = fi.ossos, ko = JSON.stringify(os || 0); if (ko !== this.ko) { this.ko = ko; const a = this.ator; this.esq = new Esqueleto(this.info.upa.map(o => os?.[o[0]] ? [o[0], o[1], os[o[0]], o[3]] : o)); this.ator = Object.assign(new AtorPet(this.esq, a.l), { calmo: a.calmo, dorme: a.dorme }); }
    const its = await monta(this.m, r.pecas, this.esq.ix); if (vez !== this.vez) return false; this.receita = r; const f = { ...fi.face, ...r.face }, mn = new Float32Array(24); this.ator.jeito(fi.jeito || r.pecas[0].m, f); (r.manchas || fi.manchas || []).slice(0, 6).forEach((k, i) => mn.set([k[0], k[1], k[2], k[3] + Math.round(k[4] * 100) + (k[5] ? 1000 : 0)], i * 4));
    this.cara = { ...CARA, ol: f.olho || [.0182, .027, .068, .335], ot: [(f.giro || 0) * G, f.palpebra || 0, f.cilio || 0, 0], pb: f.boca === null ? [0, 0, 0, 1] : f.boca ? [...f.boca.slice(0, 3), 1] : [.268, .034, .012, 1], bo: f.traco ? lin(f.traco) : CARA.bo, mn, pt: f.ponto ? lin(f.ponto) : CARA.pt }; this.esq.base.e = r.tam || 1; this.esq.molda((r.esc || []).map(([o, k]) => { const ns = [].concat(o); return [ns, this.esq.c0[this.esq.ix[ns[0]]] || [0, 0, 0], Array.isArray(k) ? k : [k, k, k]]; })); this.poe(its); return true;
  }
  get desenho() { return { esq: this.esq.M, itens: this.itens, fus: this.fus, rosto: this.ator.rosto, cara: this.cara, pet: 1 }; }
}
 
export class Vitrine extends Figura {
  constructor(m, info) { super(m); this.esq = new Esqueleto(info.pessoa); m.pivo ??= this.esq.c0;   this.nomes = info.pessoa.map(o => o[0]); const e = this.esq; e.base.p = [0, 0, 0]; e.zera(); e.tudo(); e.matrizes(); this.rosto = { ol: new Float32Array(8), sb: new Float32Array(8), og: new Float32Array(4), bc: new Float32Array(4), bd: new Float32Array(4) }; }
  async veste(r) { const vez = ++this.vez, its = await monta(this.m, r.pecas, this.esq.ix, this.nomes); if (vez !== this.vez) return false; this.pendura(r.slot === 'torso'); this.vira(r.vista || r.slot); this.poe(its); return its.length > 0; }
   
  pendura(sim) { this.caida = sim; const e = this.esq; e.zera(); if (sim) for (const [l, k] of [['e', 1], ['d', -1]]) [.42, .34, .2, .1].forEach((a, i) => e.gira(`braco_${l}${i}`, 0, a * k, 0)); e.tudo(); e.matrizes(); }
   
  vira(v) { this.empe = v === 'pulso'; this.virada = v === 'costas'; const e = this.esq; e.base.q = this.empe ? Q.eixo([0, 1, 0], -Math.PI / 2) : Q.eixo([0, 0, 1], this.virada ? Math.PI : 0); e.tudo(); e.matrizes(); }
   
  get caixa() { const lo = [9, 9, 9], hi = [-9, -9, -9]; for (const i of this.itens) for (const z of i.fora ? i.p.zonas.map((_, k) => k).filter(k => i.fora[k] !== 1) : [-1]) { const c = caixa(i.p, z); if (c.hi[2] === c.lo[2]) continue; for (let x = 0; x < 3; x++) { lo[x] = Math.min(lo[x], c.lo[x]); hi[x] = Math.max(hi[x], c.hi[x]); } } if (this.caida) { const m = Math.max(hi[0], -lo[0]) - .185; if (m > .06) { hi[0] = .235 + m * .62; lo[0] = -hi[0]; lo[2] = Math.min(lo[2], .55 - m * .86); } } if (this.empe) { const a = [...lo], b = [...hi]; lo[0] = -b[2]; hi[0] = -a[2]; lo[2] = a[0]; hi[2] = b[0]; } else if (this.virada) for (const x of [0, 1]) [lo[x], hi[x]] = [-hi[x], -lo[x]]; return { lo, hi, c: lo.map((v, x) => (v + hi[x]) / 2) }; }
  get desenho() { return { esq: this.esq.M, itens: this.itens, fus: this.fus, rosto: this.rosto, cara: CARA }; }
}
import { Ambiente } from './ambiente.js'; import { CASAS, VIDA } from './casas.js';
const coisasDaCena = c => Object.values(CASAS).find(x => x.coisas[c])?.coisas[c] || [];
 
export class Cena {
  constructor(m, info, horas, op = {}) { this.m = m; this.horas = horas; this.op = { em: [.030, -.037], giro: 14, petEm: [-.39, -.56], petGiro: 40, quarto: true, ...op }; this.p = new Pessoa(m, info, { p: this.op.em, giro: this.op.giro }); this.b = new Bicho(m, info, { p: this.op.petEm, giro: this.op.petGiro }); this.p.ator.vivo = true; this.temPet = false; this.descanso = 0; this.sujo = true; this.amb = new Ambiente(); }
  async pessoa(r) { const f = await this.p.veste(r); this.sujo = true; return f; }
  async pet(r) { if (!r) { this.temPet = false; this.b.ator.cam.length = 0; this.sujo = true; return; } if (await this.b.veste(r)) this.temPet = true; this.sujo = true; }
  async hora(n, chuva = 0, so = false, casa = this.casa) { const H = (!this.op.quarto && this.horas.solto || this.horas)[n], vez = this.vh = (this.vh || 0) + 1, r = so ? null : await this.m.luz(H, this.op.quarto ? 0 : 2, casa); if (vez !== this.vh) return; const de = this.casa === casa && this.H; this.casa = casa; if (this.moraEm !== casa) { this.moraEm = casa; this.amb.mora(VIDA[casa], coisasDaCena(casa)); } this.ator.noite = n === 'madrugada' ? 2 : n === 'noite' ? 1 : 0; this.ator.aurora = n === 'amanhecer'; { const j = coisasDaCena(casa).find(c => /janela|vista|varanda/.test(c.id)), q = j && j.em[0] + j.em[2] / 2; this.janela = !j ? 0 : q < 45 ? -1.55 : q > 60 ? 2.0 : 0; } this.chuva = chuva; if (so) { this.H = H; this.muda = null; return; } 
    if (de && de !== H && this.andando && !this.calmo) this.muda = { de, para: H, r, t: 0 }; else { this.muda = null; this.m.ilumina(H, r); } this.H = H; this.sujo = true; this.descanso = 0; if (!this.ator.noite) this.b.ator.dorme = false; }
  
  async retoma() { if (this.H) { const r = await this.m.luz(this.H, this.op.quarto ? 0 : 2, this.casa); this.muda = null; this.m.ilumina(this.H, r); } this.sujo = true; }
  get ator() { return this.p.ator; }
  set quieto(v) { this.calmo = this.p.ator.calmo = this.b.ator.calmo = v; }
  async faz(a) { if (this.soPet) { const b = this.b.ator; this.descanso = 0; if (b.dorme) { b.dorme = false; b.faz('acorda'); } else b.faz({ afago: 'carinho', festa: 'festa', movimento: 'corre' }[a] || 'toque'); this.sujo = true; return; } const i = ACOES[a]?.item, m = this.p.mao ??= {}, bi = this.b.ator, bicho = n => this.temPet && bi.faz(n);   if (i && !m[i]) { const p = await this.m.peca(i).catch(() => null); if (p) m[i] = this.m.veste(p); }   this.descanso = 0; for (const c of bi.cam) if (c.sai === undefined && (c.n === 'corre' || c.n === 'carinho')) c.sai = bi.t; if (bi.dorme) { bi.dorme = false; if (a !== 'espreguica' && a !== 'bocejo') bicho('acorda'); } else if (ACOES[a]?.som) setTimeout(() => bicho('festa'), 120); if (ACOES[a]?.pet) bicho(ACOES[a].pet); if (a === 'afago') setTimeout(() => bicho('carinho'), 520); this.ator.faz(a); this.sujo = true; }
  
  entra(a) { this.ator.jaFoi = 0; this.ator.faz(a); if (ACOES[a]?.pet && this.temPet) this.b.ator.faz(ACOES[a].pet); }
  get agindo() { return this.ator.agindo() || this.temPet && this.b.ator.agindo() || !!this.muda; }
  passo(dt) {
    if (this.muda) { const m = this.muda; m.t = Math.min(1, m.t + dt / .9); this.m.ilumina(mistura(m.de, m.para, m.t * m.t * (3 - 2 * m.t)), m.r); if (m.t >= 1) this.muda = null; } this.m.ts += this.calmo ? 0 : dt; if (!this.calmo) this.amb.passo(dt);
    const a = this.ator, p = this.temPet ? this.b.ator : null, B = this.b.ator, gz = (this.cam?.gz ?? 14) * G, dx = B.l.p[0] - a.l.p[0], dy = B.l.p[1] - a.l.p[1], di = Math.hypot(dx, dy) || 1, volta = v => Math.atan2(Math.sin(v), Math.cos(v)); this.descanso += dt; if (p) { p.passo(dt, { encara: !this.soPet && a.olha === 'pet', cam: volta(gz - p.l.giro), pessoa: this.soPet ? null : [Math.max(-.66, Math.min(.66, volta(Math.atan2(-dx, dy) - p.l.giro))), -.62] }); if (a.noite && this.descanso > (this.op.soneca ?? 11) && !p.dorme && !a.agindo()) p.dorme = true; }
    a.passo(dt, { pet: p, chama: p?.chama > 0, alvo: p && p.topo(), di, para: [dx / di, dy / di], ang: volta(Math.atan2(dx, -dy) - a.l.giro), cam: volta(gz - a.l.giro - (a.C?.giro || 0)), janela: this.janela && volta(this.janela - a.l.giro) });
  }
   
  get vel() { return Math.max(this.soPet ? 0 : this.ator.vel, this.temPet ? this.b.ator.vel || 0 : 0); }
  get esferas() { return esferas(this.soPet ? null : this.p.esq, this.temPet ? this.b.esq : null); }
  desenha(extra = {}) { const L = this.soPet ? [] : [this.p.desenho]; if (this.temPet && this.b.fus) L.push(this.b.desenho); this.m.quadro({ lista: L.filter(x => x.fus), esferas: this.esferas, fundo: this.op.quarto, chuva: this.chuva, amb: this.calmo ? null : this.amb, cam: this.cam, sombra: .95, ...(this.soPet && { semChao: true }), ...extra }); }
   
  toca(x, y) { const r = this.m.S.W / this.m.S.H, perto = (e, n, v, raio) => { const k = e.base.e, c = this.m.naTela(e.ponto(n, v)), t = this.m.naTela(V.mais(e.ponto(n, v), [0, 0, raio * k])); return Math.hypot((c[0] - x) * r, c[1] - y) < Math.abs(t[1] - c[1]) * 1.08; }, e = this.p.esq, p = this.b.esq; if (this.temPet && (perto(p, 'cabeca', [0, -.03, .34], .19) || perto(p, 'corpo', [0, 0, .12], .17))) return 'pet'; if (perto(e, 'cabeca', [0, 0, 1.03], .35)) return 'alto'; if (perto(e, 'peito', [0, 0, .50], .30) || perto(e, 'quadril', [0, 0, .20], .30)) return 'baixo'; return null; }
  fim() { this.p.fim(); this.b.fim(); }
}
export function esferas(e, p) { const o = [], b = (n, v, r, q = e) => { const s = q.s[q.ix[n]]; o.push(...q.ponto(n, v), r * (s[0] + s[1] + s[2]) / 3); }; if (e) { b('cabeca', [0, -.02, 1.02], .345); b('cabeca', [0, .03, 1.20], .27); b('peito', [0, 0, .56], .19); b('quadril', [0, 0, .40], .215); b('quadril', [0, 0, .28], .17); for (const [s, x] of [['e', 1], ['d', -1]]) { b(`braco_${s}1`, [.27 * x, 0, .60], .075); b(`braco_${s}3`, [.40 * x, 0, .60], .068); b('mao_' + s, [.55 * x, 0, .60], .068); b(`perna_${s}1`, [.115 * x, 0, .17], .068); b('pe_' + s, [.126 * x, -.150, .058], .096); b('pe_' + s, [.122 * x, -.01, .070], .088); } } if (p) { b('cabeca', [0, -.04, .325], .145, p); b('corpo', [0, .035, .11], .125, p); b('peito', [0, -.03, .18], .085, p); for (const x of [1, -1]) { b('pata_' + (x > 0 ? 'e' : 'd'), [.056 * x, -.10, .036], .038, p); b('corpo', [.112 * x, -.035, .036], .048, p); } } return new Float32Array(o); }
const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), mc = (a, b, t) => '#' + hx(a).map((x, i) => Math.round(x + (hx(b)[i] - x) * t).toString(16).padStart(2, '0')).join('');
function mistura(a, b, t) { const o = { luz: {} }; for (const k of new Set([...Object.keys(a.luz), ...Object.keys(b.luz)])) { const x = a.luz[k] || [b.luz[k][0], 0], y = b.luz[k] || [a.luz[k][0], 0]; o.luz[k] = [mc(x[0], y[0], t), x[1] + (y[1] - x[1]) * t]; } const S = ['sol_alto', 'sol_baixo', 'sol_tarde'], fica = S.find(x => b.luz[x]); if (fica) for (const s of S) if (s !== fica) delete o.luz[s]; for (const k of ['alto', 'baixo', 'morro']) o[k] = mc(a[k], b[k], t); for (const k of ['vista', 'exposicao', 'viva', 'contraste']) o[k] = (a[k] ?? 1) + ((b[k] ?? 1) - (a[k] ?? 1)) * t; return o; }
