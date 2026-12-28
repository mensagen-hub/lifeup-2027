// Moldes do dia a dia: opções -> monta(c), que desenha no corpo c.
// cor: '#rrggbb'. tipo: material (veja materiais.js). Guia com fotos: docs/BONECO.md.
import{vai,soma,menos,norma,lerp,filho,rot,gira,caminho,dot}from'./motor.js';
const{sin,cos,abs,min,max,PI,floor,round}=Math,DOIS=[['E',-1],['D',1]];
export const ARTES={raio:['...xxxx','..xxxx.','..xxx..','.xxxxxx','xxxxxx.','...xxx.','..xxx..','..xx...','.xx....','.x.....'],coracao:['.xx..xx.','xyyxxxxx','xyxxxxxx','xxxxxxxx','.xxxxxx.','..xxxx..','...xx...'],sol:['...xxxx...','.xxxxxxxx.','.xxxxxxxx.','xxxxxxxxxx','..........','xxxxxxxxxx','..........','.xxxxxxxx.']};
const DT=[[.08,.1,.3,.21,-.03],[-.1,.05,-.32,.17,-.03],[.16,.24,.33,.31,-.02],[.3,.74,.2,.6,.02],[-.3,.74,-.2,.62,-.02]],DM=[[-.3,.5,.12,.46,.04],[-.24,.41,.16,.38,-.03],[.1,.62,.34,.58,.02],[-.2,.2,.2,.17,.02]],DP=[[-.2,.5,.22,.47,.03],[-.24,.4,.12,.36,.02],[-.24,.16,.22,.13,.02],[.02,.24,.3,.2,.02],[-.1,.86,.22,.93,.02],[-.26,.08,.14,.06,.012]];
const jeans='brim',tom=(c,cor,tipo,o)=>c.mat(cor,tipo,o);

// gola redonda em volta do pescoço: raio, altura na frente e atrás, grossura
export const colar=(c,o)=>{const p=[],m=c.med;for(let i=0;i<=12;i++){const a=i /12*2*PI,k=(cos(a)+1) /2;p.push([sin(a)*(m.pes+(o.r??2)),lerp(o.tras??25.4,o.frente??22.6,k)-1,cos(a)*(m.pes+(o.rz??o.r??2))-.4+k*(o.avanca??1.8)]);}const f=o.forma||(()=>[1,1]);return c.tubo(c.tronco,p,[...Array(15)].map((_,i)=>{const q=f(abs(i /7-1));return[i /14,(o.gros??1.3)*q[0],(o.alto??1.3)*q[1]];}),{mat:o.mat,g:o.g||'gola',lados:8,ref:[0,1,0],pinta:o.pinta});};

export function mangas(c,o){
  const m=c.med,comp=o.manga??.4;if(!comp)return;const f=o.mangaFolga??o.folga??1,mt=o.mm,r=m.br*1.06+f*.9+.5,v0=comp>=1?.02:1-comp,dentro=tom(c,o.mangaCor||o.cor,o.tipo,{teto:1});
  for(const[k]of DOIS){if(o.so&&o.so!==k)continue;
    const longa=comp>=.95,pu=longa&&o.punho,mp=pu&&(o.punho===true?mt:tom(c,o.punho)),perf=[[v0,.1],[v0+.002,r*(longa?.74:1.12)+(o.boca||0)]];
    if(pu)perf.push([v0+.03,r*.82],[v0+.075,r*.82],[v0+.09,r*.9],[v0+.15,r*1.16+f*.2]);else if(longa)perf.push([v0+.04,r*.84+(o.boca||0)*.9],[v0+.15,r*.94+(o.boca||0)*.7]);
    for(const[v,a]of[[.3,1.08],[.4,.98],[.48,1.04],[.62,1.02],[.76,1.02],[.88,.96],[.96,.76],[1,.4]])if(v>v0+(longa?.18:.06))perf.push([v,r*a+(o.boca||0)*max(0,.5-v)+(o.ombreira||0)*(v>.7&&v<.99?1:0)]);
    const g=o.gomos,vp=pu?.095:0;c.tubo(null,c.viaBraco(k),g?perf.flatMap((p,i)=>i<5||i===perf.length-1?[p]:[[p[0]-.035,p[1]*.9],p]):perf,{mat:mt,g:'manga'+k,nome:'manga',lados:14,ref:c.ref(),li:.9,dobras:o.lisa||g?null:o.dobrasManga||DM.map(d=>longa?d:[d[0],(d[1]-v0) /comp,d[2],(d[3]-v0) /comp,d[4]]).filter(d=>d[1]>.08),pinta:(u,v,i,P)=>v<.004?dentro:pu&&v<vp?(abs(sin(u*44))<.3?tom(c,o.punho===true?o.mangaCor||o.cor:o.punho,'normal',{teto:2}):mp):o.debrum&&v<(longa?.06:.12)?tom(c,o.debrum):o.pintaManga?.(u,v,k,c,i,P)});
  }
}
export const blusa=(o={})=>c=>{
  o={cor:'#4a4f6b',folga:1,caimento:.6,compr:-4,manga:.4,gola:'careca',...o};const m=c.med,t=c.tronco,mt=tom(c,o.cor,o.tipo,o.om),mm=o.mm=o.mangaCor?tom(c,o.mangaCor,o.tipo):mt,y0=o.compr,y1=23.6,esc=tom(c,o.cor,o.tipo,{teto:2}),fundo=tom(c,o.cor,o.tipo,{teto:1});
  const A=c.aneis(y0,y1,o.folga,o.caimento,o.barra?0:o.rodada||0),H=y1-y0,ab=o.aberta&&(o.larg??.062),lis=o.listra&&tom(c,o.listra,o.tipo),xa=o.xadrez&&tom(c,o.xadrez),lad=o.lados&&tom(c,o.lados),zi=o.zip&&tom(c,o.zip),br=o.barra&&(o.barra===true?mt:tom(c,o.barra)),brE=o.barra&&tom(c,o.barra===true?o.cor:o.barra,'normal',{teto:2}),meio=o.meio&&tom(c,o.meio);
  if(o.barra){const b=c.em(y0+1);A[0][1]=max(b[0]+.8,A[0][1]*.9);A[0][2]=max(b[1]+.8,A[0][2]*.9);A.splice(1,0,[y0+2.4,A[0][1]+.2,A[0][2]+.2,2.5,0,A[0][5]],[y0+3.4,A[1][1]+.4,A[1][2]+.4,2.5,0,A[1][5]]);}
  if(o.gomos)for(let i=A.length-1;i>0;i--){const a=A[i],b=A[i-1];if(a[0]<22)A.splice(i,0,[lerp(a[0],b[0],.5),lerp(a[1],b[1],.5)-.1,lerp(a[2],b[2],.5)-.1,2.5,0,b[5]]),a[1]+=o.gomos,a[2]+=o.gomos;}
  if(o.gola==='regata'){for(const a of A)if(a[0]>13){a[1]=min(a[1],lerp(m.pe+o.folga,m.pes+4.6,min(1,(a[0]-13) /7)));}}
  A.unshift([y0-.02,.1,.1,2,0,0]);const vb=o.barra?3 /H:0,decote=o.gola==='v'?7.4:0,vermelho=ab?null:c.mPele;
  c.torno(t,A,{mat:mt,g:'tronco',nome:'roupa',lados:ab?32:22,flex:o.solta===false?null:[c.bal[0]*.35,0,c.bal[2]*.35],flexV:1,dobras:o.lisa||o.gomos?null:o.dobras||(ab?[DT[2],[-.16,.1,-.34,.2,-.03],DT[3],DT[4]]:DT),
    rel:ab?(u,v)=>abs(u)<ab-.012?.7:1:null,k:ab?'ab'+ab:0,pinta:(u,v,i,P)=>{const y=y0+v*H,a=abs(u);
      if(v<.001)return fundo;
      if(ab&&a<ab+.016)return zi||esc;
      if(decote&&a<.25){const[X,Y]=P.local(i,t);if(Y>23.4-decote+abs(X)*1.25&&P.base.z[i])return Y>24.4-decote+abs(X)*1.25?vermelho:esc;}
      const q=o.pinta?.(u,v,c,i,P,y);if(q!==undefined&&q!==null)return q;
      if(br&&v<vb)return zi&&a<.012?zi:abs(sin(u*70))<.3?brE:br;
      if(zi&&!ab&&a<.014&&v<.97)return zi;
      if(o.botao&&!ab&&a<.012)return v<.95?esc:undefined;
      if(lad&&a>.19&&a<.31)return lad;
      if(lis&&((y+40)%5)<2&&y<20.5)return lis;
      if(xa){const X=sin(u*2*PI)*m.pe,h=(y+40)%6.5<2,w=((X+40)%6.5)<2;if(h||w)return h&&w?tom(c,o.xadrez,'normal',{teto:2}):xa;}
      if(meio&&y<(o.meioY??12))return meio;
      if(o.faixaP&&y>11&&y<15.5)return tom(c,o.faixaP);}});
  if(ab){const ic=o.aberta===true?'#efe6dc':o.aberta,im=tom(c,ic,o.tipoDentro);c.torno(t,c.aneis(min(y0+1,-3),23.4,.5,.4),{mat:im,g:'dentro',lados:18,dobras:[[-.06,.2,.05,.26,0],[.05,.5,-.04,.56,0]]});if(!['lapela','polo','alta','capuz'].includes(o.gola)||o.golaDentro)colar(c,{mat:tom(c,ic),r:1.5,frente:22.4,gros:1});}
  mangas(c,o);
  const g=o.gola,mg=o.golaCor?tom(c,o.golaCor,o.tipoGola):mt;
  if(g==='careca')colar(c,{mat:o.golaCor?mg:esc,r:2.4,rz:2,frente:23.2,tras:25.6,gros:1,alto:1.1});
  if(g==='regata'&&o.golaCor)colar(c,{mat:mg,r:3.4,rz:2,frente:19.6,gros:.8,alto:.9});
  if(g==='alta'){const dz=o.golaAlta||5;c.torno(t,[[21,m.pes+4.6,m.pes+3.4,2.2,0,-.2],[24,m.pes+3,m.pes+2.8,2.2,0,0],[22.5+dz,m.pes+3.1,m.pes+3,2.2,0,.2],[23+dz,m.pes+2.4,m.pes+2.4,2.2,0,.2],[23,m.pes+1.2,m.pes+1.2,2.2,0,.2]],{mat:mg,g:'gola',lados:18,pinta:(u,v)=>(o.zip&&abs(u)<.03)?zi:v>.9?tom(c,o.golaCor||o.cor,o.tipo,{teto:1}):undefined});}
  if(g==='polo'||g==='lapela')gola(c,{mat:mg,pe:g==='lapela'?11:4.6,larg:g==='lapela'?5.4:4.4,abre:ab?3.4:1.4});
  if(g==='capuz')capuzCaido(c,{mat:o.capuzCor?tom(c,o.capuzCor,o.tipo):mg,dentro:tom(c,o.forro||o.capuzCor||o.cor,'normal',{teto:2}),cordao:o.cordao});
  if(o.botao)for(let i=0;i<4;i++)c.decalque({osso:t,pos:[ab?m.pe*.42:0,17.4-i*5,11],sprite:['A'],mats:{A:tom(c,o.botao,'chapado')},em:['tronco'],so:'roupa',folga:12});
  const bz=o.bolsoFrente;if(bz)c.decalque({osso:t,pos:[0,1.6,10+m.bar],sprite:['..AAAAAAAAA..','.A.........A.','A...........A','A...........A','A...........A'],mats:{A:tom(c,o.cor,o.tipo,{teto:1})},em:['tronco'],so:'roupa',folga:12});
  if(o.bolsoPeito)c.decalque({osso:t,pos:[m.pe*.46,14,10],sprite:['AAAAA','A...A','A...A','.AAA.'],mats:{A:esc},em:['tronco'],so:'roupa',folga:12});
  if(o.arte)estampa(c,o.arte,o.ca||'#ffcf4a',{y:o.arteY,x:ab?m.pe*.5:0,ca2:o.ca2,tipo:o.tipoArte});if(o.arteCostas)estampa(c,o.arteCostas,o.caCostas||o.ca||'#ffcf4a',{costas:1,ca2:o.ca2,tipo:o.tipoArte});
};
// desenho em letras (x cor, y clara, z escura, ou {letra: cor}) no peito ou nas costas
export const estampa=(c,s,cor,o={})=>{s=ARTES[s]||s;const w=max(...s.map(l=>l.length)),cores=typeof cor==='object'?cor:{x:cor,y:o.ca2||'#fff7e8',z:o.ca2||cor};c.decalque({osso:c.tronco,pos:[o.x||0,o.y??12.4,o.costas?-9:9.4+c.med.bar*.6],n:[0,0,o.costas?-1:1],tan:[o.costas?-1:1,0,0],sprite:s.map(l=>l.padEnd(w,'.')),mats:Object.fromEntries(Object.entries(cores).map(([k,v])=>[k,tom(c,v,o.tipo||'normal',o.tipo?null:{teto:3})])),em:['tronco',...(o.em||[])],so:o.em?undefined:'roupa',folga:14});};
// colarinho e lapela
export const gola=(c,o)=>{const m=c.med,z=c.em(20)[1];for(const s of[-1,1])c.tubo(c.tronco,[[0,26.4,-m.pes-1.6],[s*(m.pes+2.4),26,-1],[s*(o.abre+2.6),23,z*.72+1.6],[s*(o.abre+(o.pe>8?1.6:2)),22.4-o.pe,z+2.2+(o.folga||0)]],[[0,1.6,1.4],[.3,2,1],[.62,o.larg*.42,.7],[.8,o.larg*.5,.6],[.94,o.larg*.3,.5],[1,.1,.1]],{mat:o.mat,g:'gola',lados:8,ref:[s,-.6,.2]});};
export const capuzCaido=(c,o)=>{colar(c,{mat:o.mat,r:4,rz:3.6,frente:21.4,tras:24.6,gros:2.6,alto:2.3,avanca:1.6,forma:k=>[.62+.55*k,.75+.4*k],pinta:(u,v)=>u>.12&&u<.36?o.dentro:undefined});c.mecha(c.tronco,[[0,25,-6],[0,21,-12.4],[0,13,-10.8]],8,.42,{mat:o.mat,g:'gola',ref:[1,0,0]});if(o.cordao!==0)for(const s of[-1,1])c.decalque({osso:c.tronco,pos:[s*3.4,s<0?16.8:17.6,10],sprite:s<0?['A','A','A','A','B']:['A','A','A','B'],mats:{A:c.mat(o.cordao||'#fff7e8','normal',{teto:4}),B:c.mat('#ffcf4a','chapado')},em:['tronco','gola'],reto:1,folga:10});};

// ---------- pernas
export const calca=(o={})=>c=>{
  o={cor:'#3f64a8',larga:1,compr:1,cos:5,...o};const m=c.med,q=c.quadril,mt=tom(c,o.cor,o.tipo||(o.jeans?jeans:'normal'),o.om),esc=tom(c,o.cor,o.tipo,{teto:1}),mb=o.barra&&tom(c,o.barra),fa=o.faixa&&tom(c,o.faixa,o.tipoFaixa),f=o.larga,v0=o.compr>=1?-.06:1-o.compr,cl=o.jeans&&tom(c,o.costura||'#e0a860','normal',{teto:4}),claro=o.jeans&&tom(c,c.clareia(o.cor,.16),jeans);
  const w=c.em(o.cos),h=c.em(-2);c.torno(q,[[-9.4,m.qu*.5,m.zq*.7,2.2],[-6.4,h[0]*.98+f*.3,h[1]+.5],[-1,h[0]+.7,h[1]+.9,2.5,0,h[2]],[o.cos-1.6,w[0]+.8,w[1]+.8,2.5,0,w[2]],[o.cos,w[0]+.9,w[1]+.9,2.5,0,w[2]],[o.cos+.1,.1,.1,2]],{mat:mt,g:'perna',nome:'bacia',lados:20,forte:3,pinta:(u,v)=>o.cinto&&v>.84?(abs(u)<.035?tom(c,'#ffcf4a','metal'):tom(c,o.cinto,'couro')):v>.84&&(o.elastico||o.punho)?(abs(sin(u*60))<.35?tom(c,o.cor,o.tipo,{teto:2}):undefined):v>.8&&v<.86&&o.jeans?esc:abs(u)<.008&&v>.3?esc:undefined});
  for(const[k,s]of DOIS){
    if(o.so&&o.so!==k)continue;const r=v=>m.pr*(.86+v*.26),P=[[v0-.001,.1]],ponta=o.compr>=1;const R=(v,a,b=0)=>P.push([v,r(max(0,v))*a+f*b,(r(max(0,v))*a+f*b)*1.02]);
    if(o.punho&&ponta){R(v0,.74);R(v0+.06,.76);R(v0+.075,.84,.3);R(v0+.13,1.06,.8);}else if(ponta){R(v0,.94,.9+(o.sino||0));R(v0+.03,1.02,1+(o.sino||0));R(v0+.08,.96,.9+(o.sino||0)*.8);R(v0+.13,1,.94+(o.sino||0)*.5);}else{R(v0,1.06,.9);R(v0+.04,1.04,.9);}
    for(const[v,a,b]of[[.18,.92,.8],[.3,1,.8],[.42,.96,.7],[.5,1.02,.7],[.62,.98,.6],[.78,1,.5],[.92,1.02,.3],[1,.9,.1]])if(v>v0+.1)R(v,a,b);
    const H=1-v0,D=(o.dobras||DP).map(d=>[d[0],(d[1]-v0) /H,d[2],(d[3]-v0) /H,d[4],d[5]]).filter(d=>d[1]>.05&&d[3]>.05);
    c.tubo(null,c.viaPerna(k),P,{mat:mt,g:'perna',nome:'perna'+k,lados:16,ref:c.ref(q),li:1.1,forte:2.4,flex:ponta?null:[c.bal[0]*.3,0,c.bal[2]*.3],flexV:1,dobras:o.lisa?null:D,pinta:(u,v,i,Pp)=>{
      const V=v0+v*H;if(v<.002)return esc;const z=o.pinta?.(u,V,k,c,i,Pp);if(z!=null)return z;if(mb&&v<.055)return mb;if(o.punho&&ponta&&V<v0+.07)return abs(sin(u*40))<.3?tom(c,o.cor,o.tipo,{teto:2}):undefined;
      if(o.dobra&&v<.07)return v>.055?esc:claro||tom(c,c.clareia(o.cor,.3));if(fa&&abs(u*s-.25)<(o.faixaLarg||.035))return fa;if(o.joelho&&V>.4&&V<.58&&abs(u)<.16)return tom(c,o.joelho,o.tipoJoelho);
      if(o.rasgo&&abs(u-s*.02)<.1&&(V>.45&&V<.5||V>.53&&V<.56))return(floor(u*90)&3)?c.mPele:tom(c,'#f4ead8');
      if(cl&&abs(u*s-.25)<.012&&(floor(v*60)&1))return cl;if(claro&&abs(u)<.11&&V>.46&&V<.82&&(u+.11)*(V-.46)>0&&abs(u)<.11-abs(V-.64)*.4)return claro;
      if(o.jeans&&V>.83&&abs(u-s*(.1+(V-.83)*.5))<.014)return esc;if(o.vinco&&abs(u)<.012)return tom(c,c.clareia(o.cor,.22));}});
    if(o.bolso){const l=c.lado[k],p=c.viaPerna(k),a=caminho(p,.62),b=caminho(p,.84);c.tubo(null,[a,b],[[0,.1],[.04,3.8],[.7,4],[.74,4.6],[.97,4.6],[1,.1]].map(x=>[x[0],x[1],x[1]*.62]),{mat:mt,g:'bolso'+k,lados:8,n:3.6,ref:gira(q.R,[0,0,1]),pinta:(u,v)=>abs(v-.72)<.03?esc:undefined,flex:gira(q.R,[s*0,0,0])});c.bolsoFora=1;}
  }
};
export const saia=(o={})=>c=>{
  o={cor:'#8a3f8f',compr:-18,rodada:1,cos:6,...o};const m=c.med,q=c.quadril,mt=tom(c,o.cor,o.tipo),esc=tom(c,o.cor,o.tipo,{teto:2}),h=c.em(-1),w=c.em(o.cos),n=o.pregas??14;let lx=0,lz=0;
  for(const[k]of DOIS)for(const v of[.55,.75]){const p=caminho(c.viaPerna(k),v),d=menos(p,q.p),X=dot(d,[q.R[0],q.R[3],q.R[6]]),Y=dot(d,[q.R[1],q.R[4],q.R[7]]),Z=dot(d,[q.R[2],q.R[5],q.R[8]]);if(Y>o.compr-3){lx=max(lx,abs(X)+m.pr);lz=max(lz,abs(Z)+m.pr);}}
  const bx=max(h[0]+1.6+o.rodada*-o.compr*.22,lx+1),bz=max(h[1]+1.6+o.rodada*-o.compr*.18,min(lz+1,18)),A=[[o.compr-.02,.1,.1,2],[o.compr,bx,bz,2.3],[lerp(o.compr,-1,.4),lerp(bx,h[0]+1.4,.4),lerp(bz,h[1]+1.4,.4),2.3],[-1,h[0]+1.5,h[1]+1.5],[3,lerp(h[0],w[0],.6)+1.2,lerp(h[1],w[1],.6)+1.2,2.4,0,w[2]*.6],[o.cos,w[0]+1,w[1]+1,2.4,0,w[2]]];
  c.torno(q,A,{mat:mt,g:'saia',lados:n?28:20,rel:n?(u,v)=>1+.045*(1-v)*sin(u*2*PI*n):null,k:n?'pr'+n:0,flex:[c.bal[0]*.8,0,c.bal[2]*.8],flexV:1,pinta:(u,v,i,P)=>v<.002?tom(c,o.cor,o.tipo,{teto:1}):o.pinta?.(u,v,c,i,P)??(v>.9?(o.cinto?tom(c,o.cinto):esc):o.barra&&v<.1?tom(c,o.barra):o.barra2&&v>.14&&v<.19?tom(c,o.barra2):n&&v<.82&&(((u*n%1)+1)%1)<.13?esc:undefined)});
};
// ---------- pés. Osso no chão, z para o bico
const SOLA=(h,x=0)=>[[0,6.6+x,12.6+x,2.7,0,1.8],[.5,7.5+x,13.8+x,2.7,0,2],[h*.55,7.8+x,14.2+x,2.7,0,2.2],[h-.5,7.7+x,14.1+x,2.7,0,2.2],[h,7+x,13.3+x,2.7,0,2],[h+.1,.1,.1,2]],PE=a=>a.map(r=>[r[0],r[1]*1.12,r[2]*1.08,r[3],0,(r[5]||0)*1.08+.2]);
export const tenis=(o={})=>c=>{
  o={cor:'#f2ece4',sola:'#fff3e2',detalhe:null,alto:0,plat:0,...o};const e=.96+c.med.br*.012,mt=tom(c,o.cor,o.tipo),ms=tom(c,o.sola,o.tipoSola),md=tom(c,o.detalhe||c.escurece(o.cor,.32),o.tipoDetalhe),mb=o.bico&&tom(c,o.bico,o.tipo),mc=tom(c,o.cadarco||'#fff7e8','normal',{teto:4}),ri=tom(c,o.risca||(o.sola===o.cor?c.escurece(o.cor,.2):c.escurece(o.sola,.24))),h=4+o.plat,a=o.alto;
  for(const[k,s]of DOIS){
    if(o.so&&o.so!==k)continue;const b={...c.lado[k].pe},g='tenis'+k;c.torno(b,SOLA(h,o.solado||0),{mat:ms,g:g+'s',lados:22,pinta:(u,v)=>o.pintaSola?.(u,v,c,k)??(v>.3&&v<.62?(o.ar&&abs(u)>.3?tom(c,o.ar,'neon'):abs(u)<.4&&(floor(u*40+40)&1)||v>.46?undefined:ri):undefined)});
    const top=a>0?h+11+(a-1)*4:h+7.4;
    c.torno(b,[[h-.8,6,11.8,2.6,0,1.5],[h+1,6.3,11.6,2.5,0,1.2],[h+2.8,6.1,10,2.4,0,.2],[h+4.6,5.6,7.8,2.3,0,-1.6],[h+6.6,5.3,6.2,2.2,0,-3.2],...(a>0?[[h+9,5.2,5.7,2.2,0,-3.8]]:[]),[top-.4,5.6,6,2.2,0,-4],[top,4.8,5.2,2.2,0,-4],[top-1.4,3.6,4,2,0,-4]].map(r=>[r[0],r[1]*e*1.12,r[2]*1.08,r[3],0,r[5]*1.08+.2]),{mat:mt,g,lados:20,li:1.4,pinta:(u,v,i,P)=>{const q=abs(u),z=o.pinta?.(u,v,c,k,i,P);if(z!=null)return z;if(v>.97)return tom(c,o.cor,o.tipo,{teto:1});if(o.liso)return v>.86?md:undefined;if(q>.4&&v>.08)return md;if(v>.84)return a>0&&v>.9?undefined:md;if(o.marca!==0&&q>.17&&q<.36){const x=(q-.17) /.19,y=(v-.1) /.5;if(y>0&&y<1&&(abs(x-y*.8-.06)<.14||y>.62&&abs(x-.62)<.4-(y-.62)*1.1))return md;}}});
    c.torno(b,[[h-.6,6.3,4.6,2.4,0,9.4],[h+.8,6.2,4.6,2.3,0,9.2],[h+2,5,3.8,2.2,0,8.6],[h+2.9,2.6,2,2,0,8],[h+3.1,.1,.1,2,0,8]].map(r=>[r[0],r[1]*e*1.12,r[2]*1.08,r[3],0,r[5]*1.08+.2]),{mat:mb||mt,g:mb?g+'b':g,li:.5});
    if(!o.liso){c.torno(b,[[h+2.4,3,3.4,2.2,0,3.8],[h+6,3.2,2,2.2,0,1.8],[top+.6,3.4,1.6,2.2,0,1.6-(a>0?.6:0)],[top+1.6,2.4,.9,2,0,1.2],[top+1.7,.1,.1,2,0,1.2]],{mat:o.lingua?tom(c,o.lingua):mt,g:g+'l',lados:10});for(let i=0;i<(a>0?4:2);i++)c.decalque({osso:b,pos:[0,h+3.8+i*2.2,6-i*1.4],n:[0,.5,.85],sprite:['AAAAAA'],mats:{A:mc},em:[g,g+'l'],folga:6,reto:1});}
  }
};
export const bota=(o={})=>c=>{
  o={cor:'#7a4a2e',sola:'#3c2430',cano:10,tipo:'couro',...o};const mt=tom(c,o.cor,o.tipo),ms=tom(c,o.sola,o.tipoSola),md=tom(c,o.detalhe||c.escurece(o.cor,.2),o.tipoDetalhe||o.tipo),h=3.8+(o.plat||0),pr=c.med.pr;
  for(const[k]of DOIS){const b=c.lado[k].pe,l=c.lado[k],g='tenis'+k;c.torno(b,SOLA(h,.1),{mat:ms,g:g+'s',lados:22,pinta:(u,v)=>o.pintaSola?.(u,v,c,k)??(v<.4&&(floor(u*26+40)&1)?tom(c,o.sola,o.tipoSola,{teto:1}):undefined)});
    c.torno(b,PE([[h-.6,6.2,11.8,2.6,0,1.6],[h+2,6.4,11.4,2.4,0,1.4],[h+4.4,5.8,9,2.3,0,-.2],[h+7,5.4,6.4,2.2,0,-2.8],[h+9.4,5.2,5.6,2.1,0,-4]]),{mat:mt,g,lados:20,li:1,pinta:(u,v)=>o.bico&&v<.5&&abs(u)<.16?md:v<.08?md:undefined});
    const n=o.cano /38,rc=pr*(.86+n*.3)+1.9;c.tubo(null,c.viaPerna(k),[[-.08,5.6],[0,6],[n*.3,6.2],[n*.7,rc-.2],[n*.94,rc+.3+(o.boca||0)],[n,rc+(o.boca||0)],[n+.002,.1]],{mat:mt,g,nome:'cano',lados:16,ref:c.ref(),li:1,forte:3,dobras:[[-.24,.3,.2,.26,.03],[-.16,.42,.28,.4,.02]],pinta:(u,v)=>v>.985?tom(c,o.cor,o.tipo,{teto:1}):o.debrum&&v>.86?tom(c,o.debrum,o.tipoDebrum):o.cadarco&&abs(u)<.1&&(floor(v*13)&1)?tom(c,o.cadarco):o.fivela&&abs(v-.55)<.06?(abs(u)<.06?tom(c,'#ffcf4a','ouro'):md):o.pinta?.(u,v,c,k)});}
};
export const peNu=c=>{for(const[k,s]of DOIS){if(c.tem(10)&&k==='D'){c.torno(c.lado[k].pe,[[1.6,4,9,2.6,0,1],[3,4.4,9.4,2.6,0,1.2],[5,3.6,7,2.4,0,-.4],[9,2.4,2.6,2,0,-4]],{mat:c.mat('#4a4f6b'),g:'pe'+k,lados:16});continue;}c.torno(c.lado[k].pe,[[1.4,4.6,9.6,2.6,0,1.2],[2.6,5.2,10.4,2.5,0,1.5],[4.4,4.8,9,2.3,0,.8],[6.8,4.1,5.6,2.2,0,-2],[9.4,3.5,3.8,2.1,0,-4],[12,3.4,3.6,2,0,-4.4]],{mat:c.mPele,g:'pe'+k,lados:18});for(let i=0;i<4;i++)c.decalque({osso:c.lado[k].pe,pos:[-2.6+i*1.8,2.6,11],sprite:['A','A'],mats:{A:c.mat(c.corPele,'pele',{teto:1})},em:['pe'+k],reto:1,folga:6});}};
export const chinelo=(o={})=>c=>{peNu(c);const ms=tom(c,o.sola||'#2a5fb0'),mt=tom(c,o.cor||'#3f8fd8');for(const[k]of DOIS){const b=c.lado[k].pe;c.torno(b,[[0,5.4,11.4,2.7,0,1.4],[.5,6,12,2.7,0,1.4],[1.6,6,12,2.7,0,1.4],[2,5.4,11.4,2.7,0,1.4],[2.1,.1,.1,2]],{mat:ms,g:'tenis'+k,lados:20});if(o.slide)c.tubo(b,[[-5.6,1.6,3],[0,9,3.6],[5.6,1.6,3]],[[0,4,1],[.5,4.4,1],[1,4,1]],{mat:mt,g:'tira'+k,ref:[0,0,1],lados:8});else for(const s of[-1,1])c.tubo(b,[[0,4,9],[s*3.4,6.4,4],[s*5.4,2,-2]],[[0,1.1],[.5,1.3],[1,1.1]],{mat:mt,g:'tira'+k,lados:6});}};

// ---------- roupa do criador antigo e itens antigos {roupa: {...}} -> moldes novos
export const antigaBlusa=r=>blusa({cor:r.c,mangaCor:r.mc,manga:r.manga===0?0:r.manga===2?1:r.manga===3?.6:.42,gola:r.gola||(r.v?'v':r.manga===0?'regata':'careca'),golaCor:r.golaC,listra:r.listra,xadrez:r.xadrez,aberta:r.aberta,compr:r.curta?6:r.longa?-10:-4.4,folga:1+max(0,(r.folga||0)-.8)*.9,caimento:r.curta?.5:r.folga>1?.8:.55,arte:r.arte,ca:r.ca,zip:r.zip,barra:r.barra,punho:r.punhoC||(r.barra&&r.manga===2?r.barra:r.gola==='capuz'||r.zip),botao:r.botao,meio:r.meio,meioY:r.meioY&&24-r.meioY,lados:r.lados,faixaP:r.faixaP,lisa:r.lisa,bolsoFrente:r.gola==='capuz',pintaManga:r.listraM&&((u,v,k,c)=>abs(abs(u)-.25)<.05?c.mat(r.listraM):undefined)});
export const antigaCalca=r=>r.saia?saia({cor:r.c}):calca({cor:r.c,jeans:r.jeans,larga:(r.larga??.6)+(r.bolso?.5:0),compr:r.comp===1?.56:r.comp===0?.4:1,punho:r.punho,bolso:r.bolso,faixa:r.faixa});
export const antigoTenis=r=>r.chinelo?chinelo({cor:r.c,sola:r.s}):r.alto===2?bota({cor:r.c,sola:r.s,tipo:r.luz?'normal':'couro',debrum:r.d,tipoDebrum:r.luz&&'neon',pintaSola:r.luz&&((u,v,c)=>v>.4&&v<.75?c.mat(r.luz,'neon'):undefined)}):tenis({cor:r.c,sola:r.s||'#fff3e2',detalhe:r.d,alto:r.alto||0,liso:r.n==='Slip-on',bico:r.alto||r.n==='Skate'?r.s:null});
