



import { MEDE, NEUTRA } from './medidas.js'; export { MEDE };
const TOPO = `#version 300 es
precision highp float;
`, SOL_NA_JANELA = .30;
export const IDS = ['plantas', 'livros', 'trofeus', 'lembrancas', 'pet', 'cofrinho', 'hobby', 'mural'];
 
const FUNDO = [.96, -.10, 0, .80], BEIRA = [.70, -.76, 0, .62], QUINA = [.90, -.48, 0, .64], FRENTE = [.31, -.80, 0, .50], CAVALETE = [.96, -.10, 0, .85], COM_FILTRO = [[.87, -.56, 0, .62], [.66, -.77, 0, .60], [.99, -.28, 0, .60], FRENTE], CANTO = [.93, -.72, 0, .50], ANTES = [.64, -.78, 0, .56];
export const LUGARES = {
  'quarto-01': { l: [FUNDO, BEIRA, QUINA, FRENTE], m: [.14, 1, 1.15, 1] },
  'quarto-05': { l: [FUNDO, BEIRA, QUINA, FRENTE], m: [.10, 1, 1.03, 1] },
  'quarto-10': { l: COM_FILTRO, m: [.10, 1, 1.03, 1] },
  'quarto-30': { l: COM_FILTRO, m: [.87, -.54, 0, .72] },
  quarto2: { l: [[1.0, -.20, 0, .70], BEIRA, [.86, -.54, 0, .60], FRENTE], m: [.98, -.18, 0, .80] },
  ape: { l: [[.98, .04, 0, .75], ANTES, CANTO, FRENTE], m: [.98, .04, 0, .80] },
  cobertura: { l: [FUNDO, BEIRA, QUINA, FRENTE], m: CAVALETE },
  estudio: { l: [[1.0, -.12, 0, .62], ANTES, CANTO, FRENTE], m: [.64, -.76, 0, .64] },
  mata: { l: [[.74, -.22, 0, .68], [.30, -.82, 0, .50], [-.80, -.42, 0, .60], [.58, -.80, 0, .52]], m: [.74, -.22, 0, .74] },
  cidade: { l: [[.34, .72, 0, .95], [.40, -.80, 0, .60], [-.80, -.42, 0, .60], [.14, -.84, 0, .50]], m: [.34, .72, 0, 1] },
  estacao: { l: [[.98, -.02, 0, .80], [.93, -.70, 0, .55], FRENTE, [-.80, -.40, 0, .60]], m: [.12, 1, 1.03, 1] },
  lenda: { l: [[.62, -.10, 0, .80], [.32, -.78, 0, .55], [-.78, -.42, 0, .60], [.62, -.62, 0, .50]], m: [.62, -.04, 0, .85] },
};
export const NOMES = {
  livros: ['Folhear um livro', 'Folhear um livro', 'Olhar a estantezinha', 'Olhar a estantezinha'], plantas: ['Regar o brotinho', 'Regar a plantinha', 'Cheirar as flores', 'Cheirar as flores'], cofrinho: ['Balançar o cofrinho', 'Balançar o cofrinho', 'Contar as moedas', 'Contar as moedas'],
  lembrancas: ['Olhar os postais', 'Abrir a mala', 'Girar o globo', 'Girar o globo'], trofeus: ['Polir a medalha', 'Polir os troféus', 'Polir os troféus', 'Polir os troféus'], hobby: ['Mexer nas tintas', 'Mexer nas tintas', 'Bater o pandeiro', 'Tocar o violão'], mural: ['Olhar o mural', 'Olhar o mural', 'Olhar o mural', 'Olhar o mural'], pet: ['Ver o retrato do pet', 'Ver o retrato do pet', 'Espiar a casinha', 'Espiar a casinha'],
};
export const FALAS = {
  livros: ['Só mais um capítulo. Famosas últimas palavras.', 'Cada um desses já morou na sua cabeça.'], plantas: ['Folha nova. Você nem viu crescer.', 'Ela gosta de água e de conversa fiada.'], cofrinho: ['Faz tlim. Som bom.', 'De moeda em moeda ele engorda feliz.'],
  lembrancas: ['Tem areia aí dentro até hoje.', 'O mundo é grande. A mala também.'], trofeus: ['Brilha mais quando você passa.', 'Esse aí deu trabalho. Valeu.'], hobby: ['Bagunça boa é bagunça de quem se diverte.', 'Desafinar também faz parte.'],
  mural: ['Olha essa turma. Saiu todo mundo piscando.', 'Dia bom merece alfinete.'], pet: ['Ele fez pose sozinho. Juro.', 'O dono da casa é ele. Você só paga as contas.'],
};
const RAD = Math.PI / 180, S28 = Math.sin(28 * RAD), C28 = Math.cos(28 * RAD), S16 = Math.sin(16 * RAD), C16 = Math.cos(16 * RAD), DIREITA = [C28, S28, 0], CIMA = [-S28 * S16, C28 * S16, C16], TRAS = [S28 * C16, -C28 * C16, S16], ALTO = .72, DIST = 8.44, MEIA = Math.tan(11 * RAD), PROP = 780 / 860, vez = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
 
export const naImagem = p => { const q = [p[0], p[1], p[2] - ALTO], d = DIST - vez(q, TRAS), k = 1 / (2 * d * MEIA); return [50 + 100 * vez(q, DIREITA) * k / PROP, 50 - 100 * vez(q, CIMA) * k, 100 * k]; };
const caixaDe = (p, [x, y, w, h], e) => { const [a, b, m] = naImagem(p), k = m * e; return [a + x * k / PROP, b - (y + h) * k, w * k / PROP, h * k]; };
 
export const limpa = l => { const foi = new Set(); return (Array.isArray(l) ? l : []).filter(e => e && IDS.includes(e.id) && !foi.has(e.id) && foi.add(e.id)).slice(0, 4).map(e => ({ id: e.id, est: Math.min(4, Math.max(1, Math.round(+e.est) || 1)), novo: !!e.novo })); };
 
export function arruma(cena, lista) {
  const L = LUGARES[cena] || LUGARES['quarto-01'], l = limpa(lista), livres = L.l.map(q => q), pega = q => livres.splice(livres.indexOf(q), 1)[0], parede = L.m[1] >= .99, o = [];
  if (l.some(e => e.id === 'mural')) { o.push([l.find(e => e.id === 'mural'), L.m]); if (!parede) pega(livres.reduce((a, b) => Math.hypot(a[0] - L.m[0], a[1] - L.m[1]) <= Math.hypot(b[0] - L.m[0], b[1] - L.m[1]) ? a : b)); }
  const pet = l.find(e => e.id === 'pet'), dele = livres.find(q => q[0] < 0); if (pet && dele) o.push([pet, pega(dele)]);
  for (const id of IDS) { const e = l.find(x => x.id === id); if (e && !o.some(([x]) => x === e)) o.push([e, livres.shift()]); }
  return o.map(([e, [x, y, z, k]]) => { const n = `${e.id === 'mural' && !parede ? 'muralc' : e.id}-${e.est}`, p = [x, y, z], m = MEDE[n]; return { ...e, n, p, k, em: caixaDe(p, m, k), alvo: caixaDe(p, m.slice(4), k) }; }).sort((a, b) => b.p[1] - a.p[1]);
}
 
export const coisas = (cena, lista) => arruma(cena, lista).map(e => ({ id: 'enf-' + e.id, nome: NOMES[e.id][e.est - 1], em: e.alvo, alvo: e.alvo, fala: FALAS[e.id] }));
 
const FILTRO = { noite: 'brightness(.58) saturate(.86) sepia(.10)', madrugada: 'brightness(.50) saturate(.80) hue-rotate(8deg)', amanhecer: 'brightness(.94) sepia(.10)', porsol: 'brightness(.90) sepia(.18) saturate(1.05)', chuva: 'brightness(.84) saturate(.86)', nublado: 'brightness(.92) saturate(.92)' };
 
export const figuras = (cena, lista, hora, base, naCena) => arruma(cena, lista).map(e => { const i = new Image(); i.className = 'enfeite'; i.alt = ''; i.draggable = false; i.src = `${base}../enfeites/${e.n}.webp`; i.style.cssText = `position:absolute;height:auto;pointer-events:none;${naCena(e.em)};filter:${FILTRO[hora] || 'none'}`; i.addEventListener('error', () => i.remove()); return i; });
 
const V_ENF = TOPO + `uniform vec4 uR; uniform vec4 uM; out vec2 u,m; void main(){ vec2 q=vec2(gl_VertexID&1,gl_VertexID>>1); u=vec2(q.x,1.-q.y); m=uM.xy+q*uM.zw; gl_Position=vec4(uR.xy+q*uR.zw,0.,1.); }`;
const F_ENF = tom => TOPO + `in vec2 u,m; out vec4 c; uniform sampler2D uF,uN; uniform vec3 uH[27],uP,uLp[4],uLc[4],uLn,uSd,uSc; uniform vec3 uT; uniform float uNe[9],uK; uniform vec4 uBr;` + tom + `
vec3 sh(int o,vec3 n){ return uH[o]+uH[o+1]*n.y+uH[o+2]*n.z+uH[o+3]*n.x+uH[o+4]*n.x*n.y+uH[o+5]*n.y*n.z+uH[o+6]*(3.*n.z*n.z-1.)+uH[o+7]*n.x*n.z+uH[o+8]*(n.x*n.x-n.y*n.y); }
const mat3 R=mat3(${[DIREITA, CIMA, TRAS].flat().map(x => x.toFixed(6)).join()});
float estrela(vec2 d,float r){ d/=r; vec2 a=abs(d); return smoothstep(1.,.0,length(d))*.35+smoothstep(.16,.0,a.x*a.y*9.+dot(d,d)*.16); }
void main(){
  if(uBr.x>0.){ float t=uBr.x,s=0.; for(int i=0;i<7;i++){ float e=float(i),h=fract(sin(e*41.7+2.1)*917.3),a=e*.8976+h; vec2 q=vec2(cos(a)*uBr.y*(.75+.45*t),uBr.z*(.5+.62*sin(a))+.10*t); float k=clamp(t*1.5-h*.45,0.,1.); s=max(s,estrela(m-q,.050+.045*h)*sin(k*3.1416)); } c=vec4(vec3(1.,.93,.66)*s,s*.55); return; }
  vec4 t=texture(uF,u); if(t.a<.004) discard; vec3 v=vec3(texture(uN,u).rg*2.-1.,0.); v.z=sqrt(max(1.-dot(v.xy,v.xy),.02)); v=normalize(v); vec3 n=R*v,P=uP+R[0]*m.x*uK+vec3(0.,0.,1.0403)*max(m.y,0.)*uK;
  float ne=uNe[0]+uNe[1]*v.x+uNe[2]*v.y+uNe[3]*v.z+uNe[4]*v.x*v.y+uNe[5]*v.y*v.z+uNe[6]*v.x*v.z+uNe[7]*(v.x*v.x-v.y*v.y)+uNe[8]*(3.*v.z*v.z-1.);
  vec3 E=max(P.z<.52?mix(sh(0,n),sh(9,n),clamp((P.z-.12)/.4,0.,1.)):mix(sh(9,n),sh(18,n),clamp((P.z-.52)/.53,0.,1.)),0.);
  for(int i=0;i<4;i++){ if(i==2) continue; vec3 L=uLp[i]-P; float d2=dot(L,L); L/=sqrt(d2); vec3 I=uLc[i]/(i==3?max(d2,.10):d2); if(i==0) I*=max(dot(-L,uLn),0.); if(i==1) I*=.40; E+=I*max((dot(n,L)+.12)/1.12,0.); }
  E+=uSc*max((dot(n,uSd)+.06)/1.06,0.);
  vec3 a=t.rgb; a=mix(a/12.92,pow((a+.055)/1.055,vec3(2.4)),step(vec3(.04045),a)); c=vec4(curva(srgb(revela(a*E*.3183/max(ne,.12)*uT)))*t.a,t.a);
}`;
const vistos = new Set(), DURA = .95;   
export class Enfeites {
  constructor(m) { this.m = m; this.l = []; this.casa = null; this.vez = 0; this.versao = 0; }
   
  async poe(casa, lista, calmo) {
    const n = ++this.vez, m = this.m, l = (await Promise.all(arruma(casa, lista).map(async e => { try { const [f, r] = await Promise.all([m.imagem(`../enfeites/${e.n}.webp`), m.imagem(`../enfeites/${e.n}-n.webp`)]); return { ...e, f, r, t: 1 }; } catch (x) { return null; } }))).filter(Boolean); if (n !== this.vez) return false;
    for (const e of l) if (e.novo && !vistos.has(e.n)) { vistos.add(e.n); if (!calmo) e.t = -.25; } this.falta = l.length < limpa(lista).length; this.l = l; this.casa = casa; this.versao++; return true;
  }
   
  toca(id) { for (const e of this.l) if ('enf-' + e.id === id && e.t >= 1) { e.t = 0; e.seco = true; } }
  get mexe() { return this.l.some(e => e.t < 1); }
  passo(dt) { let foi = false; for (const e of this.l) if (e.t < 1) { e.t = Math.min(1, e.t + dt / DURA); foi = true; } if (foi) this.versao++; return foi; }
   
  pinta(m) {
    if (!this.l.length) return; const g = m.g; m.prog.enf ??= m.compila(V_ENF, F_ENF(m.tom), 'enf'); const u = m.usa('enf'), fora = this.casa === 'mata' || this.casa === 'cidade' || this.casa === 'lenda'; g.enable(g.BLEND); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA); g.bindVertexArray(m.vazio);
    g.uniform3fv(u.uH, m.Hp); g.uniform3fv(u.uLp, m.Lp); g.uniform3fv(u.uLc, m.Lc); g.uniform3fv(u.uLn, m.lN); g.uniform4fv(u.uRv, m.rv); g.uniform3fv(u.uSd, m.sD); g.uniform3fv(u.uSc, m.sC.map(x => x * (fora ? 1 : SOL_NA_JANELA)));
    for (const e of this.l) {
      const M = MEDE[e.n], P = m.PV, [x, y, z] = e.p, w = P[3] * x + P[7] * y + P[11] * z + P[15], cx = (P[0] * x + P[4] * y + P[8] * z + P[12]) / w, cy = (P[1] * x + P[5] * y + P[9] * z + P[13]) / w, t = Math.max(0, e.t), some = e.t < 0 ? 0 : 1, mola = e.t >= 1 ? 0 : Math.exp(-t * 4.2) * Math.sin(t * 15), sx = e.k * (1 - .16 * mola) * m.Pr[0] / w, sy = e.k * (1 + .26 * mola) * m.Pr[5] / w, sobe = e.t < 1 && e.p[1] < .99 ? Math.max(0, Math.sin(Math.min(1, t * 2.4) * Math.PI)) * .055 * m.Pr[5] / w : 0; if (!some) continue;
      const poe = ([a, b, c, d]) => { g.uniform4f(u.uR, cx + a * sx, cy + b * sy + sobe, c * sx, d * sy); g.uniform4f(u.uM, a, b, c, d); g.drawArrays(g.TRIANGLE_STRIP, 0, 4); };
      m.liga(0, e.f, u.uF); m.liga(1, e.r, u.uN); g.uniform1fv(u.uNe, NEUTRA[e.p[1] >= .99 ? 'parede' : 'chao']); g.uniform3f(u.uP, x, y, z); g.uniform1f(u.uK, e.k); g.uniform3fv(u.uT, (fora ? [-.16, -.16, -.16] : e.p[1] >= .99 ? [.62, .30, .02] : [.10, -.02, -.12]).map(x => 1 + x * (m.no || 0)));   g.uniform4f(u.uBr, 0, 0, 0, 0); poe(M);
      if (e.t < 1 && !e.seco) { const [a, b, c, d] = M.slice(4); g.uniform4f(u.uBr, Math.max(.001, t), c * .62, d, 0); const f = .16; poe([a - f, b - f * .4, c + 2 * f, d + 2 * f]); }
    }
    g.disable(g.BLEND); g.bindVertexArray(null);
  }
}
