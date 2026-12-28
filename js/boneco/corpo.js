// O corpo: medidas, esqueleto, pele, mãos e rosto. Roupa em roupas.js e moldes.js, cabelo em cabelos.js.
import{rot,mul,gira,vai,filho,soma,menos,dot,cruz,norma,lerp,dobra,torno,tubo,mecha,placa,pano,base}from'./motor.js';
import{Mats}from'./materiais.js';
import{mescla as mistCor}from'./cor.js';
import{PELES,OLHOS_COR,CABELOS_COR,OLHOS,SOBRANCELHAS,BOCAS,CARAS,estreita,espelha,olha,larguraRosto,ROSTOS}from'./rosto.js';
const{sin,cos,abs,min,max,round,PI,sqrt}=Math;
export const NOMES_CORPO=['Esguio','Médio','Atlético','Forte','Curvilíneo','Robusto'];
// meias larguras de ombro, peito, cintura, quadril; raios de braço, perna e pescoço; fundo do peito, da cintura e do quadril; barriga para a frente
export const MEDIDAS=[
  {om:12.6,pe:11.6,ci:9.4,qu:10.6,br:3.3,pr:5.5,pes:4.5,zp:7.4,zc:6.6,zq:7.6,bar:0},
  {om:14.2,pe:12.8,ci:10.6,qu:11.4,br:3.8,pr:6.1,pes:5,zp:8,zc:7.4,zq:8.2,bar:0},
  {om:16.6,pe:15.2,ci:11.4,qu:11.8,br:4.8,pr:6.7,pes:5.8,zp:9,zc:7.8,zq:8.6,bar:0},
  {om:17.4,pe:16.4,ci:14,qu:13.2,br:5.3,pr:7.4,pes:6.3,zp:10,zc:9.6,zq:9.6,bar:.6},
  {om:13.4,pe:12.8,ci:10,qu:14.4,br:4,pr:7.5,pes:4.7,zp:8.8,zc:7.6,zq:9.8,bar:0},
  {om:17,pe:16.8,ci:18,qu:16,br:5.4,pr:8.1,pes:6.2,zp:10.8,zc:13,zq:11.6,bar:2.2}];
export const QUADRIL=47,OMBRO=20.4,PESCOCO=25;
const LADOS=[['E',-1],['D',1]],memo=new Map();
let guarda=0;
// número que resume uma lista de números, para reaproveitar malha parada
const resumo=(a,h)=>{for(let i=0;i<a.length;i++){const v=a[i];if(typeof v==='object')h=resumo(v,h+7);else h=Math.imul(h^(v*977+13.7)*64,16777619)^h>>>13;}return h;};
const fixo=(h,faz)=>{let g=memo.get(h);if(!g){if(++guarda>6000){memo.clear();guarda=0;}memo.set(h,g=faz());}return g;};

export class Corpo{
  constructor(v){this.v=v;this.M=new Mats();this.med=MEDIDAS[v.corpo];this.bal=[0,0,0];this.t=0;}
  // ---- ajudantes para quem faz roupa
  mat(cor,tipo,o){return this.M.m(cor,tipo,o);}
  escura(cor,tipo){return this.M.m(cor,tipo,{teto:1});}
  torno(b,aneis,o){const f=()=>torno(aneis,o),g=o.rel&&!o.k?f():fixo(resumo(aneis,resumo([o.lados||16,...(o.giro||[]),...(o.pos||[]),o.k||0],11)),f);return this.P.malha(g,b,o);}
  mecha(b,pts,r,ach,o){return this.P.malha(o.vivo?mecha(pts,r,ach,o):fixo(resumo(pts,resumo([r,ach||.6,o.lados||8,...(o.ref||[])],o.gota?resumo(o.gota,5):23)),()=>mecha(pts,r,ach,o)),b,o);}
  tubo(b,pts,perfil,o){const f=()=>tubo(pts,perfil,o);return this.P.malha(!b||o.rel&&!o.k?f():fixo(resumo(pts,resumo(perfil,resumo([o.lados||10,o.n||2,o.torce?1:0,...(o.ref||[]),o.k||0],31))),f),b,o);}
  bola(b,c,r,o,giro){return this.P.bola(b,c,r,o,giro&&rot(...giro));}
  placa(b,pts,e,o){return this.P.malha(fixo(resumo(pts,resumo([e,o.chanfro??.5,o.k||0],41)),()=>placa(pts,e,o)),b,o);}
  pano(b,f,nA,nL,o){return this.P.malha(pano(f,nA,nL),b,{ambos:1,...o});}
  // pano de um lado só: fora = 1 mostra quem olha para -z
  malhaPano(b,f,nA,nL,o){return this.P.malha(pano(o.fora?(u,v)=>f(u,v):(u,v)=>f(-u,v),nA,nL),b,o);}
  decalque(o){this.P.decalque(o);}
  // medida do corpo na altura y do tronco: [meia largura, meio fundo, quanto vai para a frente]
  em(y){
    const m=this.med,T=[[-7,m.qu*.9,m.zq*.92,0],[-2,m.qu,m.zq,0],[3,lerp(m.qu,m.ci,.55),lerp(m.zq,m.zc,.55),m.bar*.6],[8,m.ci,m.zc,m.bar],[13,lerp(m.ci,m.pe,.62),lerp(m.zc,m.zp,.6),m.bar*.7],[16.8,m.pe,m.zp,.3],[20,m.om-.2,m.zp*.92,0],[22.6,m.om*.74,m.zp*.78,-.4],[24.4,m.pes+2.4,m.pes+1.4,-.6],[26.4,m.pes+.6,m.pes,-.4]];
    if(y<=-7)return T[0].slice(1);for(let i=1;i<T.length;i++)if(y<=T[i][0]){const k=(y-T[i-1][0]) /(T[i][0]-T[i-1][0]);return[1,2,3].map(j=>lerp(T[i-1][j],T[i][j],k));}return T[9].slice(1);
  }
  // anéis do tronco de y0 a y1 com folga; caimento 1 = reto a partir do peito, 0 = colado
  aneis(y0,y1,folga=1,caimento=.5,barra=0){
    const r=[],pe=this.em(17),n=max(5,round((y1-y0) /3.2));
    for(let i=0;i<=n;i++){const y=lerp(y0,y1,i /n),a=this.em(y),k=y<17?caimento:0,f=folga*(y>21?max(.25,1-(y-21)*.2):1);const cs=y<9?2.5*min(1,(9-y) /4):0;r.push([y,lerp(a[0],max(a[0],pe[0]*.985),k)+max(f,folga?cs:0)+(y<6?barra*(6-y) /10:0),lerp(a[1],max(a[1],pe[1]),k)+max(f*.8,folga?cs+.3:0)+(y<6?barra*(6-y) /12:0),2.5,0,a[2]]);}
    return r;
  }
  ref(b=this.tronco){return[b.R[0],b.R[3],b.R[6]];}
  // caminho do braço (pulso, cotovelo, ombro) e da perna (tornozelo, joelho, quadril)
  viaBraco(k){const l=this.lado[k];return[l.pulso,l.cot,vai(this.tronco,[l.s*(this.med.om-2.6),OMBRO-1,0])];}
  viaPerna(k){const l=this.lado[k];return[soma(l.torn,[0,0,0]),l.joe,soma(l.quad,gira(this.quadril.R,[l.s*-.4,2.6,0]))];}

  // ---- esqueleto a partir da pose. x para fora, y para cima, z para a frente
  esqueleto(P,p,o={}){
    this.P=P;const m=this.med,G=rot(0,o.giro||0,0),larg=m.om /14.2,lp=max(1,(m.pr+m.qu*.5) /11.3),resp=p.resp||0;
    const raiz=this.raiz={R:G,p:o.pos||[0,0,0]},mundo=q=>vai(raiz,q),dir=q=>gira(G,q);
    this.quadril={R:mul(G,rot(...p.qr)),p:mundo([p.q[0],QUADRIL+p.q[1],p.q[2]])};
    const t=this.tronco=filho(this.quadril,[0,0,0],rot(...p.t)),pc=vai(t,[0,PESCOCO+resp*.7,-.6]);
    const pescoco=this.pescoco={R:mul(p.cl?t.R:G,rot(...p.c)),p:pc};this.cabeca=filho(pescoco,[0,21.4+(p.cy||0)+(ROSTOS[this.v.rosto][2]>1?.6:0),1.6]);
    this.lado={};
    for(const[k,s]of LADOS){
      const ob=p['o'+k]||[0,0,0],omb=vai(t,[s*(m.om-1.6+ob[0]),OMBRO+ob[1]+resp*.8,ob[2]]),am=p['m'+k];
      // alvo da mão: no tronco ('t'), no mundo do boneco ('m') ou na cabeça ('c')
      const ref=am[3]||'t',gordo=max(0,m.zc+m.bar-7.4),q=ref==='c'?vai(this.cabeca,[s*am[0],am[1],am[2]]):ref==='m'?mundo([s*am[0],am[1],am[2]]):vai(t,[s*am[0]*(abs(am[0])>6?larg:1),am[1],am[2]+(am[1]<16&&am[2]>4?gordo:0)]);
      const L=13.9,[cot,pulso]=dobra(omb,q,L,L-.4,gira(t.R,[s*p['c'+k][0],p['c'+k][1],p['c'+k][2]]));
      const f=p['p'+k],pe={R:mul(G,rot(f[3]||0,s*f[2],s*(f[5]||0))),p:mundo([s*f[0]*(f[4]>14?1:lp),f[4]||0,f[1]])},quad=vai(this.quadril,[s*m.qu*.52,-1.6,0]),torn=vai(pe,[0,9,-4.4]),je=p['j'+k]||[.28,0,1];
      const[joe,tn]=dobra(quad,torn,19.4,18.6,dir([s*je[0],je[1],je[2]]));if(tn!==torn)pe.p=soma(pe.p,menos(tn,torn));
      // mão: y para os dedos, x para o polegar
      let d=norma(menos(pulso,cot));const td=p['d'+k];if(td)d=norma(gira(ref==='m'?G:t.R,[s*td[0],td[1],td[2]]));const lt=p['v'+k],dl=dot(d,[t.R[1],t.R[4],t.R[7]]),a=abs(dl);
      const vr=lt?gira(t.R,[s*lt[0],lt[1],lt[2]]):soma(soma([0,1-a,0],gira(t.R,dl<0?[0,0,1]:[-s,0,0]),a*a),gira(t.R,[-s,0,0]),.15);
      const mao={R:base(d,vr),p:pulso};
      this.lado[k]={k,s,omb,cot,pulso,mao,palma:-s,quad,joe,torn:tn,pe,ante:{R:base(menos(cot,pulso),vr),p:pulso},forma:p['g'+k]||'solta'};
    }
    P.sombra(this.cabeca,[0,0,0],[17,17.5,17],['tronco','gola','mangaE','mangaD','bracoE','bracoD','pescoco','peito']);
    P.sombra(t,[0,6,m.bar],[m.ci+1.4,11,m.zc+1.6],['perna','pernaE','pernaD']);
    return this;
  }

  // ---- pele
  pele(o={}){
    const{P,v,med:m,tronco:t}=this,base=PELES[v.pele],p=this.mPele=this.mat(base,'pele'),tem=this.tem,vit=tem(13)&&this.mat(mistCor(base,'#fff2e8',v.pele>5?.62:.72),'pele'),man=vit&&((a,b)=>(u,w)=>(u-a)**2*5+(w-b)**2<.028||(u+a)**2*6+(w-b+.3)**2<.016?vit:p);
    this.mVit=vit;const pe={mat:p,g:'pele'};
    if(!o.semTronco)this.torno(t,this.aneis(-6,25,0,0).concat([[26.4,m.pes,m.pes-.4,2,0,-.4]]),{...pe,g:'peito',lados:18,nome:'peito',pinta:man&&man(.12,.8)});
    this.tubo(null,[vai(t,[0,21.4,-.8]),vai(this.cabeca,[0,-11,-1.6])],[[0,m.pes+1.4],[.4,m.pes],[1,m.pes]],{...pe,g:'pescoco',lados:12});
    for(const[k]of LADOS){
      const b=m.br,via=this.viaBraco(k),l=this.lado[k];
      if(!o.semBraco)this.tubo(null,via,[[0,b*.7],[.08,b*.76],[.3,b*1.02],[.42,b*.96],[.55,b*.98],[.75,b*1.14],[.92,b*1.12],[1,b*.7]],{...pe,g:'braco'+k,lados:12,ref:this.ref(),nome:'braco'+k,pinta:man&&man(.1,.62)});
      if(!o.semPerna&&!(tem(10)&&k==='D'))this.tubo(null,this.viaPerna(k),[[0,m.pr*.56],[.1,m.pr*.6],[.3,m.pr*.84],[.42,m.pr*.78],[.5,m.pr*.8],[.7,m.pr*1],[1,m.pr*1.08]],{...pe,g:'perna',lados:12,ref:this.ref(),li:1.3,pinta:man&&man(.08,.4)});
      if(!o.semPerna&&tem(10)&&k==='D'){const mt=this.mat('#b9c2dc','metal'),mz=this.mat('#25aeaa');this.tubo(null,this.viaPerna(k),[[.52,m.pr*.7],[.7,m.pr],[1,m.pr*1.08]],{...pe,g:'perna',lados:12,ref:this.ref()});this.tubo(null,this.viaPerna(k),[[.36,.1],[.38,m.pr*.74],[.5,m.pr*1.02],[.58,m.pr*1.08],[.6,.1]],{mat:mz,g:'protese',lados:12,ref:this.ref(),pinta:(u,w)=>w>.8?mt:undefined});this.tubo(null,[l.torn,soma(l.joe,[0,-2,0])],[[-.1,1.9],[1,2.2]],{mat:mt,g:'protese2',lados:8});}
      if(l.forma!=='some'&&!o['semMao'+k])this.mao(l,pe,o.luva);
    }
  }
  mao(l,pe,luva){
    const f=l.forma,q=l.palma,e=.9+this.med.br*.035,b=l.mao,o={...pe,...(luva!=null&&{mat:luva}),g:'mao'+l.k,forte:1.5,li:.7},V=a=>[a[0]*e,a[1]*e,a[2]*e*q],T=(pts,r,r2)=>this.tubo(b,pts.map(V),[[0,r*e],[.55,r*e],[.88,(r2||r*.9)*e],[1,.1]],{...o,lados:7});
    const palma=(r=[3.5,3.9,2.4])=>this.bola(b,V([0,3,0]),r.map(x=>x*e),o);
    if(f==='aberta'){palma();for(let i=0;i<4;i++)T([[2.5-i*1.65,5,.1],[3.3-i*2.2,8.4,.3],[3.9-i*2.6,11.2-(i===3?1.6:i===0?.6:0),.1]],1.3);T([[2.4,2,.6],[5.2,3.6,.8],[6.8,6.2,.8]],1.45);return;}
    if(f==='plano'){palma([3.5,3.9,2]);for(let i=0;i<4;i++)T([[2.5-i*1.65,5,0],[2.6-i*1.7,10.6-(i===3?1.4:0),.3]],1.25);T([[2.4,1.6,.5],[5.4,3,1],[6,6,1.4]],1.4);return;}
    if(f==='solta'){palma([3.3,3.7,2.4]);for(let i=3;i>=0;i--)T([[2.2-i*1.5,5,0],[2.2-i*1.45,7.6-(i===3?.6:0),.5],[1.8-i*1.3,9.4-(i===3?1:0),1.8]],1.35);T([[2.2,1.6,.6],[3.9,4.2,1.7],[3.6,6.6,2]],1.4);return;}
    // punho e parentes
    palma([3.5,3.6,2.9]);for(let i=0;i<4;i++){const solto=(f==='paz'&&i<2)||(f==='aponta'&&i===0)||(f==='rock'&&(i===0||i===3));if(solto)T(f==='paz'?[[1.7-i*2,5,0],[3.2-i*4.6,12,.2]]:[[2.4-i*1.6,5,0],[2.7-i*1.9,11.4,.1]],1.35);else T([[2.5-i*1.6,4.4,-.3],[2.5-i*1.6,8,.9],[2.3-i*1.5,4.6,3.3]],1.5,1.4);}
    if(f==='joia')T([[1.8,2.6,1],[4.6,3.8,1],[8.8,4,.6]],1.6);else T([[2.4,1.6,1.2],[4,4,2.8],[.6,5.8,4]],1.45);
  }
  // osso do objeto na mão: y sobe pelo polegar, origem no meio do punho
  pega(k='D'){const l=this.lado[k],R=l.mao.R,e=.9+this.med.br*.035;return{R:mul(R,[0,1,0,1,0,0,0,0,-1]),p:vai(l.mao,[0,5*e,1.4*e*l.palma])};}

  // ---- cabeça e rosto
  raioCab(y){y=max(-18,y);const r=this.v.rosto,w=y>17.6?.1:larguraRosto(r,y),t=(y+18) /36,top=y>9?sqrt(max(0,1-((y-9) /9.6)**2)):1;return[max(w*(y>13?top*1.12:1),.1),(y>9?17.2*top:y<-6?lerp(8.4,16.4,min(1,(y+18) /12)**.7):lerp(16.4,17.2,min(1,(y+6) /12))),y<-6?lerp(5,.6,min(1,(y+18) /12)):0,t];}
  cranio(){
    const{P,v}=this,h=this.cabeca,p=this.mPele,vit=this.mVit,queixo=-18-ROSTOS[v.rosto][2],A=[[queixo-.2,.1,.1,2,0,5]];
    for(const y of[-17.2,-15.6,-13,-10,-6,-1,4,9,13,16,17.8]){const r=this.raioCab(y),Y=y<-10?-10+(y+10)*(queixo+10) /-8:y;A.push([Y,r[0]*(y<-17?.8:1),r[1]*(y<-17?.8:1),y<-12?2.2:2.3,0,r[2]]);}A.push([18.6,.1,.1,2,0,0]);
    const cab=CABELOS_COR[v.corCabelo][1],b=v.barba,cor=PELES[v.pele],pelo=this.corPelo||cab,rb=v.cabelo===1&&!this.semRaspado,mr=rb&&this.mat(mistCor(cor,mistCor(pelo,'#1a1030',.2),.72),'cabelo'),msb=this.mat(mistCor(cor,mistCor(pelo,'#2a1440',.3),.34),'pele'),mb=this.mat(mistCor(pelo,'#1a1030',.08),'cabelo');
    const barba=b===1?msb:b===4||b>4&&b<7||b===8||b===3||b===9?mb:0;
    this.torno(h,A,{mat:p,g:'pele',nome:'rosto',lados:26,forte:3,pinta:(rb||barba||vit)&&((u,w,i)=>{
      const[x,y,z]=P.local(i,h),a=abs(x),fr=z>0;
      if(rb&&y>this.linhaCabelo(abs(u),1))return mr;
      if(barba&&fr&&z>-1){
        const boca=a<5.4&&y>-14&&y<-10,bg=a<6.6-(y+9.4)*-.4&&y>-11.4&&y<-8.8,lat=this.raioCab(max(-14,y))[0];
        if(b===1){if(y<1&&(a>lat-4-(y+6)*.1||y<-13.6||bg)&&!boca)return barba;}
        else if(b===3){if(a<5.4&&y<-13.6||bg||a>5&&a<6.6&&y<-9)return barba;}
        else if(b===8){if(bg||y<-14.6&&a<9||a<1.6&&y<-13.4)return barba;}
        else if(b===9){if(a>lat-3.4&&y>-13&&y<3&&z<13)return barba;}
        else if(y<3&&(y>-4?a>lat-2.6-(3-y)*.16:y>-8.6?a>lat-4-(-4-y)*.7:!boca||y<-13.8))return barba;
      }
      if(vit&&fr&&((x-9)**2+(y-2)**2*1.3<34||(x+5)**2*.7+(y+14)**2<13||(x+14)**2+(y+4)**2<8))return vit;
      return undefined;
    })});
    const L=this.raioCab(-3)[0];for(const s of[-1,1]){this.bola(h,[s*(L+.4),-3.4,-1.6],[2.5,4.3,3],{mat:p,g:'orelha'});this.decalque({osso:h,pos:[s*(L+1.6),-3.2,.8],n:norma([s,0,.5]),tan:[.6,0,-s*.8],sprite:['A','A','A'],mats:{A:this.mat(cor,'pele',{teto:2})},em:['orelha'],folga:4});}
    this.bola(h,[0,-5.8,16.8],[1.6,2.2,2.6],{mat:p,g:'pele',nome:'rosto',forte:9});
    if(b===5||b===6){const q=b===6?8:2.6,o={mat:mb,g:'pele',forte:2.2,li:.8,nome:'barba',trama:14};this.torno(h,[[queixo-q,.1,.1,2,0,9],[queixo-q+1,b===6?3.4:6,4,2.2,0,8.6],[queixo-1,b===6?8:9.4,7,2.3,0,7],[-14,this.raioCab(-14)[0]+1,11,2.3,0,4.6],[-11,this.raioCab(-11)[0]+.2,12,2.3,0,2.6]],{...o,lados:18});}
    if(b===2||b===7||b>2&&b<7||b===8)for(const s of[-1,1])this.mecha(h,b===7?[[0,-8.4,18.4],[s*5,-8.6,18],[s*9.6,-7,15.4]]:[[0,-8.6,18],[s*3.6,-8.8,17.8],[s*6.8,-11,15.8]],b===7?1.9:1.45,.7,{mat:mb,g:'pele',nome:'barba',forte:3});
    this.rosto(h);
  }
  // onde começa o cabelo: y em função de |u| (0 frente, .5 nuca)
  linhaCabelo(a,curto){return a<.13?8.6-a*6:a<.2?lerp(7.8,3,(a-.13) /.07):a<.26?(curto?-2:-4.4):a<.31?lerp(-1,-6,(a-.26) /.05):curto?-10:-12.5;}
  rosto(h){
    const{v}=this,ex=CARAS[this.ex]||{},cor=PELES[v.pele],esc=v.pele>5,iris=this.olhoCor||OLHOS_COR[v.corOlho][1],ch=c=>this.mat(c,'chapado'),R=h.R,sop=mistCor(mistCor(this.corPelo||CABELOS_COR[v.corCabelo][1],'#2a1440',.42),cor,esc?0:.06);
    const K='#2c1238',mt={K:ch(K),P:ch(mistCor(iris,'#1c0a2c',.78)),I:ch(mistCor(iris,'#2a1040',.22)),i:ch(mistCor(iris,'#ffe2a0',.34)),H:ch('#ffffff'),B:this.mat(['#8a78a8','#b8a8cc','#d8cce4','#fff9f2','#ffffff','#ffffff'],'normal',{lim:[-.6,-.2,.7,1]}),b:ch(mistCor('#c8b8d8',cor,.2)),s:this.mat(cor,'pele',{teto:2}),
      S:this.mat(sop,'normal',{teto:3}),M:ch(mistCor(cor,'#4a1030',esc?.74:.72)),L:ch(mistCor(cor,'#c8405c',esc?.5:.55)),l:ch(mistCor(cor,'#e8607a',.42)),D:ch('#fffaf0'),V:ch('#7a1f3a'),o:this.mat(cor,'pele',{teto:2}),R:this.mat(mistCor(cor,'#f0506a',esc?.26:.3),'pele'),n:this.mat(cor,'pele',{teto:2})};
    const dec=o=>this.decalque({osso:h,mats:mt,em:['pele'],so:'rosto',reto:1,folga:12,...o}),al=this.olhar||[0,0],tomba=ex.tomba||0;
    for(const s of[-1,1]){
      const n=norma([s*.4,0,.92]),nz=R[6]*n[0]+R[7]*n[1]+R[8]*n[2],w=max(3,min(9,round(9.6*max(0,nz))));let sp=(s>0&&ex.olhoD)||ex.olho||(this.pisca?CARAS.pisca.olho:olha(OLHOS[v.olho][1],(al[0]+(ex.olhar?.[0]||0))*-s,al[1]+(ex.olhar?.[1]||0)));
      if(this.pisca&&ex.olho&&ex.olho.some(l=>l.includes('P')))sp=CARAS.pisca.olho;
      sp=estreita(sp,w);if(s>0)sp=espelha(sp);const alt=4.4-sp.length /2;
      const lado=max(0,1-nz*1.15),ex2=s*(7.7+lado*4.4),ez=16-lado*5;dec({pos:[ex2,-1.9+alt,ez],n,sprite:sp,min:.26});
      let sb=SOBRANCELHAS[v.sobr][1];if(tomba)sb=inclina(sb,tomba);sb=estreita(sb,w);if(s>0)sb=espelha(sb);
      dec({pos:[ex2*1.01,6.6-sb.length*.4+(ex.sob||0)+(s>0?ex.sd||0:0),ez],n,sprite:sb,em:['pele','cabelo'],so:undefined,min:.26});
      if(!v.semBlush)dec({pos:[s*10.6,-7.6,14.6],n:norma([s*.56,-.1,.8]),sprite:['.RRR','RRR.'],min:.3});
      if(this.tem(12))dec({pos:[s*8.4,-6.8,15.6],n:norma([s*.46,-.1,.86]),sprite:['n..n.','.n..n','...n.'],min:.3});
    }
    if(this.tem(12))dec({pos:[0,-4.4,18],n:[0,0,1],sprite:['n..','..n']});
    dec({pos:[1.2,-7.6,17.4],n:[0,0,1],sprite:['.n','nn'],folga:14});
    const bo=ex.boca||BOCAS[v.boca][1];dec({pos:[.4,-10.2-bo.length /2*.9,15.6],n:norma([0,-.12,1]),sprite:bo,so:undefined,folga:14});
    for(const m of this.marcas||[])dec({...m,mats:{...mt,...m.mats}});
  }
  tem=i=>this.v.acess.includes(i);
}
const inclina=(s,d)=>{const H=s.length,g=Array.from({length:H+2},()=>Array(9).fill('.'));s.forEach((l,y)=>[...l].forEach((c,x)=>{if(c!=='.')g[y+round((d>0?x:8-x) /8*2)][x]=c;}));return g.map(l=>l.join(''));};
export{rot,mul,gira,vai,filho,soma,menos,norma,lerp,dot,cruz,base,mistCor};
Object.assign(Corpo.prototype,{
  clareia(cor,k){return mistCor(cor,'#fff3d8',k);},escurece(cor,k){return mistCor(cor,'#2a1450',k);},
});
Object.defineProperty(Corpo.prototype,'corPele',{get(){return PELES[this.v.pele];}});
