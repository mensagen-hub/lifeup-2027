// Boneco do LIFE UP. Porta de entrada: personagem(), boneco(), miniatura(). Guia: docs/BONECO.md.
import{Grade}from'../arte/nucleo.js';
import{Palco,rot,vai}from'./motor.js';
import{ESTUDIO,hex,u32}from'./cor.js';
import{Corpo,NOMES_CORPO,MEDIDAS}from'./corpo.js';
import{CABELOS_COR,EXPR}from'./rosto.js';
import{cabelo,TOPO}from'./cabelos.js';
import{pose,seguraNa,QUADROS,POSES,NOMES,temPose,junta}from'./poses.js';
import*as R from'./roupas.js';
const{floor,round,min,max,abs,PI}=Math;
export const L=96,A=156,PES=[48,152];
export const PADRAO={pele:3,rosto:0,olho:0,corOlho:0,sobr:0,boca:0,barba:0,cabelo:2,corCabelo:2,corpo:1,camiseta:3,calca:0,tenis:0,acess:[],expr:0};
export const LIMITES={pele:10,rosto:10,olho:10,corOlho:8,sobr:8,boca:8,barba:10,cabelo:18,corCabelo:12,corpo:6,camiseta:12,calca:8,tenis:8,expr:6};
export const CORPOS=NOMES_CORPO.map((n,i)=>[n,MEDIDAS[i]]);
export const CAMISETAS=[
  {n:'Básica grafite',c:'#4a4f6b'},{n:'Básica branca',c:'#efe6dc',v:1},{n:'Listrada',c:'#efe6dc',listra:'#3a5fc0'},{n:'Raio',c:'#30265f',arte:'raio',ca:'#ffd54a'},{n:'Regata',c:'#e9643f',manga:0},
  {n:'Raglan',c:'#f3ead8',mc:'#d23f57'},{n:'Polo',c:'#1f8a7a',gola:'polo'},{n:'Manga longa',c:'#7c6ae0',manga:2,v:1},{n:'Cropped',c:'#ff8fb0',curta:1},{n:'Xadrez',c:'#b83a48',xadrez:'#5e1c3a',aberta:'#efe6dc',manga:2,folga:1.4},{n:'Coração 8-bit',c:'#2a2f4a',arte:'coracao',ca:'#ff627d'},{n:'Pôr do sol',c:'#174a6e',arte:'sol',ca:'#ffb14a'}];
export const CALCAS=[{n:'Jeans',c:'#3f64a8',jeans:1},{n:'Jeans preto',c:'#3a3a55',jeans:1},{n:'Moletom',c:'#8b8fa8',punho:1},{n:'Cargo',c:'#7b7a4c',bolso:1},{n:'Bermuda',c:'#c79a62',comp:1},{n:'Short esportivo',c:'#2c2f52',comp:0,faixa:'#aeff58'},{n:'Saia',c:'#8a3f8f',saia:1},{n:'Jogger',c:'#2f5a52',punho:1,faixa:'#fff7e8'}];
export const TENIS=[{n:'Branco',c:'#f2ece4',s:'#d8cfdc'},{n:'Preto',c:'#3a3850',s:'#f2ece4'},{n:'Corrida',c:'#ff6a3d',s:'#fff7e8',d:'#ffd54a'},{n:'Cano alto',c:'#d23f57',s:'#fff7e8',alto:1,d:'#fff7e8'},{n:'Bota',c:'#7a4a2e',s:'#3c2430',alto:2},{n:'Chinelo',c:'#3f8fd8',s:'#2a5fb0',chinelo:1},{n:'Slip-on',c:'#4a9a86',s:'#f2ece4'},{n:'Skate',c:'#5a4aa8',s:'#f2ece4',d:'#49d9ff'}];
export const ACESSORIOS=['Óculos redondos','Óculos quadrados','Argolas','Piercing','Corrente','Relógio','Pulseiras','Aparelho auditivo','Faixa na testa','Bolsa transversal','Prótese na perna','Tatuagem','Sardas','Vitiligo'];
// qualquer visual vindo de fora vira um que existe
export function visualSeguro(v){const r={...PADRAO,...v};for(const[k,n]of Object.entries(LIMITES))if(!Number.isInteger(r[k])||r[k]<0||r[k]>=n)r[k]=PADRAO[k]??0;r.acess=Array.isArray(r.acess)?[...new Set(r.acess)].filter(i=>Number.isInteger(i)&&i>=0&&i<ACESSORIOS.length):[];return r;}

const ORDEM=['corpo','costas','pernas','pes','torso','pescoco','pulso','olhos','rosto','cabeca','mao','efeito'],RITMO={parado:6,relaxa:6,bolso:6,cruzado:6,heroi:6,soneca:4,deitado:4,medita:6,flutua:7,trono:5,sentado:5,chao:5,le:4,celular:5,triste:5,embaixadinha:13,esteira:14,anda:11,digita:12,danca:9,danca2:10,danca3:8,golpe:14,chute:13,gol:12,manobra:13,entrada:12,cafe:5,boceja:5};
const UMA=new Set(['pulo','entrada','some','surge','chute','golpe','reverencia','gol','manobra','nivel']); // boas para tocar uma vez só
const ids=new WeakMap();let prox=1;const marca=o=>{if(!o)return 0;let i=ids.get(o);if(!i)ids.set(o,i=prox++);return i;};
const palcos={};const palco=(w,h,x,y)=>palcos[w+'|'+h+'|'+x+'|'+y]??=new Palco(w,h,x,y);

// O resto vem de extras.js. Node já espera; no navegador, use await pronto.
let X=null;
export const pronto=import('./extras.js').then(m=>{X=m;junta(m.RARAS);});
if(typeof document==='undefined')await pronto;

export class Boneco extends Corpo{
  // equip = {slot: item}; item = {slot, monta(c, op), ...} (docs/BONECO.md)
  constructor(visual,equip={}){super(visualSeguro(visual));this.eq=equip;this.guarda=new Map();this.usa=i=>Object.values(this.eq).filter(Boolean).some(x=>x[i]);}
  veste(visual,equip){if(visual){this.v=visualSeguro(visual);this.med=MEDIDAS[this.v.corpo];}if(equip)this.eq=equip;this.guarda.clear();return this;}
  // monta tudo no palco P. op: {anim, quadro, giro, ex, pisca, olhar, t, vento, pos}
  desenha(P,op={}){
    const v=this.v,eq=this.eq,it=ORDEM.map(s=>eq[s]).filter(Boolean),q=op.quadro|0,n=QUADROS[op.anim]||8;let p=op.pose||pose(op.anim,q),a=op.pose?op.pose:pose(op.anim,UMA.has(op.anim)&&q%n===0?q:q-1);
    if(eq.mao?.pega&&!p.obj)p=seguraNa(p,eq.mao.mao||'D');if(op.solta)p={...p,gD:op.solta};
    const cb=z=>[z.q[0]-(z.qr[2]+z.t[2])*26,z.q[1]+(z.pE[4]>3&&z.pD[4]>3?1:0),z.q[2]+(z.qr[0]+z.t[0])*26],k=cb(p),l=cb(a),V=op.vento||[0,0,0],lim=x=>max(-7,min(7,x)),g=(op.giro||0)+(p.vira||0),bx=(l[0]-k[0])*.8+(op.vira||0)*9,bz=(l[2]-k[2])*.8;
    this.bal=[lim(bx+V[0]),lim((l[1]-k[1])*.7+V[1]),lim(bz+V[2])];this.t=op.t||0;this.quadro=q;this.anim=op.anim;this.ex=op.ex||p.ex||EXPR[v.expr]||'';this.pisca=op.pisca;this.olhar=op.olhar||p.olhar;this.P=P;
    this.corPelo=CABELOS_COR[v.corCabelo][1];this.nCabelo=null;this.tipoPelo=null;this.corLiga=null;this.olhoCor=null;this.marcas=null;this.bolsoFora=0;this.preso=eq.costas?.monta&&!eq.costas.solto;
    const cab=eq.cabelo;if(cab){const f=cab.fio||cab;if(f.cabelo!=null)this.nCabelo=f.cabelo;if(f.cor)this.corPelo=f.cor;else if(f.rampaCabelo)this.corPelo=f.rampaCabelo[2];this.tipoPelo=f.tipo;if(f.liga)this.corLiga=f.liga;}
    for(const i of it){if(i.olho)this.olhoCor=i.olho;if(i.marcas)this.marcas=(this.marcas||[]).concat(typeof i.marcas==='function'?i.marcas(this):i.marcas);}
    const tira=new Set(it.flatMap(i=>i.tira||[])),chapeu=it.find(i=>i.chapeu!=null),fecha=it.some(i=>i.fecha);this.chapeu=chapeu?.chapeu??null;P.aperta=this.chapeu!=null?[this.chapeu,.34]:p.obj==='guardachuva'?[19,.3]:null;const tc=it.find(i=>i.touca!=null);{const f=tc&&+tc.touca,r=this.raioCab(-2);P.casco=[r[0]+.8,p.obj==='guardachuva'?26:19.8,r[1]+.8];P.touca=tc?[r[0]+f,19.6+f,r[1]+f]:null;}
    const nc=this.nCabelo??v.cabelo;this.topo=chapeu||tc?20:TOPO[nc];this.semRaspado=0;const vr=v.cabelo;if(nc===6||nc===17||nc===1)v.cabelo=1;else if(vr===1)this.semRaspado=1;
    this.esqueleto(P,p,{giro:g,pos:[(p.dx||0),0,0],...(op.pos&&{pos:op.pos})});this.folgaRoupa=0;
    const ts=v.camiseta,luva=it.find(i=>i.luva)?.luva;this.pele({luva:luva&&this.mat(luva.cor,luva.tipo),semTronco:tira.has('pele'),semPerna:tira.has('pernas')&&tira.has('pele')});this.cranio();v.cabelo=vr;
    const faz=(slot,base)=>{const i=eq[slot];if(i?.monta)roda(i.monta,this,op);else if(!tira.has(slot))base(i?.roupa);};
    faz('pernas',r=>R.antigaCalca(r||CALCAS[v.calca])(this));faz('pes',r=>R.antigoTenis(r||TENIS[v.tenis])(this));faz('torso',r=>R.antigaBlusa(r||CAMISETAS[ts])(this));
    for(const s of ORDEM)if(!['pernas','pes','torso'].includes(s)&&eq[s]?.monta)roda(eq[s].monta,this,op);
    X?.miudos(this,eq);if(!fecha&&!tira.has('cabelo')){if(cab?.monta){this.mCab=this.mat(this.corPelo,this.tipoPelo||'cabelo');this.mCabE=this.mat(this.corPelo,this.tipoPelo||'cabelo',{teto:2});roda(cab.monta,this,op);}else cabelo(this);}
    if(p.obj&&!(eq.mao?.pega&&['caneca','celular'].includes(p.obj))&&op.obj!==0)X?.OBJ[p.obj](this,this.pega('D'),p);
    return p;
  }
  // desenha um quadro numa imagem nova w x h com os pés em (x, y)
  quadroEm(w,h,x,y,op={},cru){const P=palco(w,h,x,y-2);P.esc=op.esc||1;P.limpa();const p=this.desenha(P,op);const c=P.pinta(op.luz||ESTUDIO,this.M.l,op.t||0);P.aperta=P.touca=null;if(cru&&!p.dissolve)return apara({w,h,p:c},P);const g=new Grade(w,h);g.p.set(c);if(p.dissolve)dissolve(g,p.dissolve,op.corDissolve);return cru?apara(g):g;}
  // pinta em qualquer imagem {w, h, p}, com os pés em (x, y). Use t (segundos) ou quadro.
  pinta(im,x,y,op={}){
    op=this.tempo(op);const vivo=this.usa('vivo')?floor((op.t||0)*12)%240:0,k=[op.anim,op.quadro,round((op.giro||0)*64),marca(op.luz),op.ex,op.pisca?1:0,op.olhar,op.vento&&op.vento.map(v=>round(v*2)),round((op.vira||0)*8),X?1:0,op.pose?marca(op.pose):0,vivo,op.solta].join('|');let g=this.guarda.get(k);
    if(!g){g=this.quadroEm(232,236,116,196,op,1);if(this.guarda.size>(op.eco?60:160))this.guarda.delete(this.guarda.keys().next().value);this.guarda.set(k,g);}
    x=round(x);y=round(y);for(const i of Object.values(this.eq))i?.atras?.(im,x,y,op.t||0,this,op);cola(im,g,x-116+g.x,y-196+g.y,op);for(const i of Object.values(this.eq))i?.frente?.length>2&&i.frente(im,x,y,op.t||0,this,op);return this;
  }
  // t -> quadro, piscada e gesto. eco = modo econômico (metade dos quadros, 8 giros)
  tempo(op){op={anim:'parado',...op};if(typeof op.pose==='string'){op.anim=op.pose;op.pose=null;}if(!temPose(op.anim))op.anim='parado';const n=QUADROS[op.anim];if(op.quadro==null){const q=floor((op.t||0)*(op.ritmo||RITMO[op.anim]||10));op.quadro=op.uma?min(n-1,q):q%n;}if(op.pisca==null&&op.t!=null){const t=op.t;op.pisca=t%3.7<.15||t%9.1>8.96;}if(op.eco){op.quadro&=~1;op.giro=round((op.giro||0)*4 /PI)*PI /4;}return op;}
  duracao(anim){return(QUADROS[anim]||8) /(RITMO[anim]||10);}
}
const roda=(m,c,op)=>{if(Array.isArray(m))for(const f of m)roda(f,c,op);else m(c,op);};
const apara=(g,P)=>{let a=g.w,b=0,c=g.h,d=0,[X,Y,Z,W]=P?[max(0,P.x0-2),max(0,P.y0-2),min(a,P.x1+3),min(c,P.y1+3)]:[0,0,a,c];for(let y=Y;y<W;y++)for(let x=X;x<Z;x++)if(g.p[y*g.w+x]){if(x<a)a=x;if(x>b)b=x;if(y<c)c=y;if(y>d)d=y;}if(b<a)return{w:0,h:0,x:0,y:0,p:new Uint32Array(0)};const w=b-a+1,h=d-c+1,p=new Uint32Array(w*h);for(let y=0;y<h;y++)p.set(g.p.subarray((y+c)*g.w+a,(y+c)*g.w+a+w),y*w);return{w,h,x:a,y:c,p};};
function cola(im,g,X,Y,op){const y0=max(0,-Y),y1=min(g.h,im.h-Y),x0=max(0,-X),x1=min(g.w,im.w-X),al=op.alfa;for(let y=y0;y<y1;y++)for(let x=x0,i=y*g.w+x0,j=(y+Y)*im.w+X+x0;x<x1;x++,i++,j++){const v=g.p[i];if(v)im.p[j]=v;}}
// some em blocos que sobem; k de 0 (inteiro) a 1 (sumiu)
export function dissolve(g,k,cor='#ffcf4a'){const s=g.p.slice(),{w,h}=g,c=u32(...hex(cor)),b=u32(255,255,255),T=(x,y)=>{const X=x>>1,Y=y>>1;let q=Math.imul(X*73856093^Y*19349663,2654435761)>>>0;return(q%1000) /1000*.45+(1-y /h)*.55;};g.p.fill(0);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const v=s[y*w+x];if(!v)continue;const d=k*1.25-T(x,y);if(d<0)g.p[y*w+x]=d>-.05?b:d>-.1?c:v;else if(d<.3&&((x>>1)*7+(y>>1)*3)%4===0){const Y=round(y-d*90);if(Y>=0)g.p[Y*w+x]=d>.16?c:v;}}return g;}

const guardados=new Map();
// quadro no tamanho antigo: 96x156, pés em (48, 152), objeto Grade. op: {anim, quadro, ex, pisca, luz, giro}
export function personagem(visual,equip={},op={}){const k=JSON.stringify(visual)+Object.entries(equip||{}).map(([s,i])=>s+marca(i)).join();let b=guardados.get(k);if(!b){if(guardados.size>40)guardados.delete(guardados.keys().next().value);guardados.set(k,b=new Boneco(visual,equip||{}));}op={anim:'parado',giro:.2,...op};if(typeof op.pose==='string'){op.anim=op.pose;op.pose=null;}if(!temPose(op.anim))op.anim='parado';return b.quadroEm(L,A,PES[0],PES[1],op);}
export const boneco=(visual,equip)=>new Boneco(visual,equip);
// recorte da peça para a loja e o armário. lado 44 ou 60
const FOCO={cabelo:[0,101,1.05,.35],cabeca:[0,104,1.05,.35],rosto:[0,97,1.3,.3],olhos:[0,97,1.3,.3],torso:[0,62,1,.35],pernas:[0,30,1,.35],pes:[0,8,1.35,.7],costas:[0,62,.8,PI-.5],mao:[8,58,.74,.35],pescoco:[0,74,1.5,.3],pulso:[0,52,.9,.4],corpo:[0,60,.5,.35],efeito:[0,60,.5,.3],pose:[0,62,.47,.3],festa:[0,62,.47,.3],entrada:[0,62,.47,.3]};
export function miniatura(item,visual={},lado=60,op={}){const f={...FOCO[item.slot]||FOCO.corpo},m=item.mini||{},x=m.x??f[0],y=m.y??f[1],e=(m.esc??f[2])*lado /60,anim=m.anim||item.anim||'parado',b=new Boneco(visual,{[item.slot]:item.monta||item.roupa||item.fio||item.cabelo!=null?item:null}),g=b.quadroEm(lado,lado,round(lado /2-x*e),round(lado /2+y*e*.99),{anim,quadro:m.quadro??2,giro:m.giro??f[3],esc:e,luz:op.luz,t:op.t||0});return g;}

// combinações com curadoria: o dado sempre veste bem
const LOOKS=[[0,0,0],[1,1,3],[2,0,1],[3,0,0],[3,3,3],[4,3,2],[5,1,1],[6,4,0],[7,1,0],[8,0,3],[9,1,4],[9,0,1],[10,2,7],[11,3,0],[2,4,7],[6,0,6],[10,7,2],[1,5,2],[0,6,3],[8,6,0],[5,7,3],[7,3,4],[3,2,7],[11,0,2]];
const OLHO_BOM=[0,0,1,2,3,4,5,6,7,8,9],CAB_BOM=[2,2,3,4,5,5,6,7,8,9,10,11,12,13,14,15,16,17,1];
export function sorteia(r=Math.random){
  const um=n=>floor(r()*n),v={},tira=l=>l[um(l.length)];for(const[k,n]of Object.entries(LIMITES))v[k]=um(n);[v.camiseta,v.calca,v.tenis]=tira(LOOKS);v.cabelo=tira(CAB_BOM);v.olho=tira(OLHO_BOM);v.sobr=tira([0,0,0,1,2,3,4,7,5,6]);v.boca=tira([0,0,1,2,3,4,6,7]);v.corpo=tira([0,1,1,2,3,4,4,5,5]);
  const fem=[7,8,9,10,12,14,15,16].includes(v.cabelo);v.barba=fem||r()<.55?0:tira([1,1,2,3,4,4,5,6,8]);if(v.pele>6&&[3,7].includes(v.cabelo)&&r()<.7)v.cabelo=tira([6,11,13,14,12,17]);
  v.corCabelo=r()<.8?um(v.pele>5?3:7):tira([7,9,10,11,5,8]);if(v.pele>5)v.corOlho=tira([0,0,1,2,7]);v.expr=tira([0,0,1,3]);v.acess=[];const mimo=r();if(mimo<.55)v.acess.push(tira([0,1,2,4,5,6,8,12,13,7,10,9,11,3]));if(mimo<.18){const o=tira([2,4,5,12]);if(!v.acess.includes(o))v.acess.push(o);}return v;
}
export{QUADROS,POSES,NOMES,RITMO,UMA,EXPR,ESTUDIO,pose,Corpo,Palco};
export{PELES,CABELOS_COR,OLHOS_COR,ROSTOS,OLHOS,SOBRANCELHAS,BOCAS,BARBAS,CABELOS,EXPRESSOES}from'./rosto.js';
