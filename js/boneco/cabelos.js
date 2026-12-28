// Os 18 cabelos, presos na cabeça (osso h).
import{rot,filho,lerp}from'./motor.js';
import{mistCor}from'./corpo.js';
const{sin,cos,abs,min,max,PI,sqrt}=Math,G=PI /180;
const aco=(i,n=1)=>((sin(i*127.1+n*311.7)*43758.5453)%1+1)%1; // acaso fixo
// ponto na cabeça: ângulo em graus (0 frente, 90 lado direito de quem vê, 180 nuca), altura e distância da pele
const pt=(c,a,y,f=0)=>{const r=c.raioCab(min(17.4,y));return[sin(a*G)*(r[0]+f),y,cos(a*G)*(r[1]+f)+r[2]*.4];};
// casca justa ao crânio até a linha do cabelo
function calota(c,h,o={}){
  const e=o.lado??1.4,t=o.topo??2.4,linha=o.linha||(a=>c.linhaCabelo(a)),Y=[-15,-12.6,-10,-7,-4.4,-2,1,3.4,5.6,7.8,9.4,11.4,13.8,16,17.6],A=Y.map(y=>{const r=c.raioCab(y),k=max(0,min(1,(y-2) /14));return[y+k*k*t,r[0]+lerp(e,t,k*.7),r[1]+lerp(e,t,k*.7),2.2,0,r[2]*.5-(y<4?.5:0)];});
  A.push([17.9+t,8,8,2,0,-1],[18.8+t,.1,.1,2,0,-1]);
  c.torno(h,A,{mat:c.mCab,g:'cabelo',nome:'casco',lados:36,trama:o.trama??26,forte:3,k:'cal'+c.v.rosto+(o.k||c.v.cabelo),rel:(u,v,i)=>i>14||(Y[i]>linha(abs(u),u))?1:.84,pinta:o.pinta});
}
const PONTA=[[0,.3],[.12,.86],[.3,1],[.5,.8],[.75,.42],[1,.02]];
// a mecha fica deitada na superfície da cabeça: o eixo largo é o tangente
const M=(c,h,p,r,a=.6,x)=>{const m=p[p.length>3?2:1],l=Math.hypot(m[0],m[2])||1;return c.mecha(h,p,r,a,{mat:c.mCab,g:'cabelo',li:.5,forte:1.7,raiz:.3,lados:8,ref:l<6?[1,0,0]:[m[2] /l,0,-m[0] /l],...x});};
// fiada: mechas que descem lado a lado, coladas na cabeça. a0..a1 em graus
function fiada(c,h,n,a0,a1,y0,y1,r,o={}){for(let i=0;i<n;i++){const k=n>1?i /(n-1):.5,a=lerp(a0,a1,k),d=(aco(i,y0)-.5)*(o.solto??2),t=a+(o.vira||0)+(aco(i,3+y0)-.5)*8;M(c,h,[pt(c,a,y0,.2),pt(c,a+(o.vira||0)*.4,lerp(y0,y1,.45),(o.fora??1.6)),pt(c,t,y1+d,o.ponta??1)],r,o.ach??.5,o.x);}}
function lisa(c,h,y1,o={}){ // cortina de cabelo comprido, com repartido
  if(c.preso)y1=-23;const b=c.bal,n=o.onda||0,x={flex:[b[0]*1.6,abs(b[0])*.25+max(0,b[1])*.8,b[2]*1.6],raiz:.12};
  const des=(a,r,fim,fr)=>{const p0=pt(c,a,12,0),p1=pt(c,a,3,2.6),p2=pt(c,a,-10,2.4),k=p2[0],z=min(p2[2],fr?11.6:-6-abs(cos(a*G))*5),P=[p0,p1,p2];for(let j=1;j<=3;j++){const q=j /3,w=n?sin(j*2.3+a)*n:0;P.push([k*(1+q*.06)+(abs(k)>9?Math.sign(k)*w:w),lerp(-10,fim,q),z-(fr?0:q*1.5)+(n?cos(j*2.1+a)*n*.5:0)]);}M(c,h,P,r,.55,{...x,gota:n?[[0,.02],[.06,.7],[.25,1],[.45,.86],[.62,1.1],[.78,.84],[.9,.7],[1,.06]]:[[0,.02],[.06,.7],[.25,1],[.7,1.02],[.88,.8],[1,.1]],lados:8,vivo:0});};
  for(const[i,a]of[180,154,206,130,230,110,250].entries())des(a,6.2,y1+(i>2?2:0)+aco(i)*3,0);for(const s of[-1,1])if(o.frente!==0)des(s*78,o.gf||4.4,y1+9+(s>0?2:0),1);
}
const repartida=(c,h,x0=0,y=3)=>{for(const s of[-1,1]){M(c,h,[[x0,20,6],[x0+s*7,18.6,15.4],[s*16.4,y+4,12.6]],5.4,.42,{raiz:.4});M(c,h,[[x0,20.4,3],[x0+s*10,19,11],[s*19,y-4,7.4]],5.6,.42,{raiz:.4});M(c,h,[[x0,20.6,-1],[s*12,19.6,3],[s*19.4,0,0]],6,.42,{raiz:.4});}};
const cacho=(c,h,x,y,z,r,i=0)=>c.bola(h,[x,y,z],[r,r,r*.95],{mat:c.mCab,g:'cabelo',forte:1.1,li:.5,pinta:(u,v,j,P)=>{const X=P.base.nx[j],Y=P.base.ny[j]-.15,d=X*X+Y*Y;return d>.2&&d<.42&&(X*cos(i*2.4)+Y*sin(i*2.4))>-.28?c.mCabE:undefined;}});
const nuvem=(c,h,n,R,C,r,dentro)=>{for(let i=0;i<n;i++){const y=1-(i+.5) /n*2,q=sqrt(1-y*y),a=i*2.39996,x=cos(a)*q,z=sin(a)*q,X=C[0]+x*R[0],Y=C[1]+y*R[1],Z=C[2]+z*R[2];if(!dentro(X,Y,Z))continue;cacho(c,h,X,Y,Z,r+aco(i)*r*.22,i);}};
const nucaCurta=(c,h,r=4.4)=>{fiada(c,h,6,98,262,7,-10.6,r,{fora:1.2,ponta:.2,x:{raiz:.62}});fiada(c,h,6,86,274,17,1,r+1,{fora:1.8,x:{raiz:.66}});};

const DES={
  2(c,h){calota(c,h,{topo:2.6,lado:.9});nucaCurta(c,h,4.2); // curtinho: textura para a frente
    for(const[x,d]of[[-13,-3],[-8,1],[-2.6,-1],[3,2],[8.4,0],[13,2]])M(c,h,[[x*.5+1,21,3],[x*.9-1,21.4,14],[x+d*.6-1.6,9+abs(x)*-.16+abs(d)*.4,17.4-abs(x)*.34]],4.4,.5,{raiz:.3});
    for(const[x,z,X,Y,Z]of[[-9,5,-15,25,6],[-4,6,-7.6,27.4,9],[1.4,6,1,27,10],[6.6,5,9,26.6,8],[10.4,3,16,23.6,4],[-6,-3,-11,26,-5],[0,-3,1,27.4,-6],[6,-3,12,25.4,-6],[0,-9,0,23,-15]])M(c,h,[[x,16,z],[(x+X) /2,22.4,(z+Z) /2],[X,Y,Z]],4.8,.7);
    for(const s of[-1,1])M(c,h,[pt(c,s*74,8,.4),pt(c,s*78,2,1.2),pt(c,s*76,-4.6,.3)],2.8,.4);},
  3(c,h){calota(c,h,{topo:2.6,lado:.8});nucaCurta(c,h,4.6); // social: repartido de lado, penteado
    for(const[z,y,X,Y,Z,r]of[[9,17.6,14.6,7.4,13,4.6],[6,19.4,17,9,9,5],[2,20.4,18.4,8,4,5.4],[-3,20.8,18,8,-4,5.8]])M(c,h,[[-8,y,z],[2,y+5.4,z+5.4],[X,Y,Z]],r,.55,{raiz:.1});
    for(const[z,Y,Z]of[[8,5,11.4],[3,2,5.4],[-3,2,-2]])M(c,h,[[-7,18.6,z],[-14,16.4,z+2],[-17.8,Y,Z]],4.6,.45);},
  4(c,h){calota(c,h,{topo:2.4,lado:.6});fiada(c,h,5,104,256,3,-10.6,4.4,{fora:1.2,ponta:.2});fiada(c,h,6,86,274,12,-1,5,{fora:1.6}); // topete: sobe da testa e cai para trás
    c.bola(h,[0,17.4,5],[13.4,7.4,11],{mat:c.mCab,g:'cabelo',forte:9,trama:20});
    for(const[x,X,t]of[[11.4,15,21],[-11.6,-12.4,20.4],[6.6,10.6,24.4],[-6.4,-5.6,24],[0,3,26]])M(c,h,[[x,9.4,15.4-abs(x)*.3],[X,t-2,22.6-abs(x)*.56],[X*.8+3,t+1.6,8],[X*.5+3,19,-8]],6-abs(x)*.08,.8,{raiz:.1,gota:[[0,.3],[.1,.8],[.34,1.06],[.6,.9],[.85,.5],[1,.04]]});
    for(const s of[-1,1])M(c,h,[pt(c,s*60,10,.4),pt(c,s*90,9,2.4),pt(c,s*128,4,1.4)],4.4,.5);},
  5(c,h){calota(c,h,{topo:2,lado:1.4}); // espetado: pontas grandes jogadas para trás
    const f=(p,r,a=.8)=>M(c,h,p,r*1.08,a,{raiz:.3,forte:1.5,gota:PONTA});
    for(const s of[-1,1]){f([pt(c,s*150,0),pt(c,s*146,-7,4),pt(c,s*138,-17,7)],5);f([pt(c,s*110,0),pt(c,s*116,-4,5),[s*28,-13,-12]],5.4);f([pt(c,s*98,7),pt(c,s*106,5,7),[s*34,3,-13]],6);f([pt(c,s*80,12),[s*22,15,1],[s*33,20,-8]],6.4);f([[s*9,15,2],[s*17,25,2],[s*25,34,-8]],7);f([[s*5,15,-7],[s*11,25,-13],[s*18,30,-27]],7);f([pt(c,s*140,8),pt(c,s*142,8,8),[s*20,7,-26]],6);}
    f([[-2,16,4],[-4,29,4],[-11,40,-6]],7.4);f([[4,16,3],[6,30,2],[8,41,-10]],7.4);f([[0,15,-8],[0,25,-17],[-3,27,-32]],7);f([pt(c,180,4),pt(c,180,2,7),[0,-4,-28]],6);f([pt(c,180,-4),pt(c,180,-9,4),[1,-19,-21]],5);
    for(const[x,X,y,z]of[[-6,-15.6,3.6,12.6],[-3,-9.4,5,17.4],[1,-2.6,3.4,18.8],[4,4.6,5.4,18.6],[7,11,4.4,16.4],[9,17,1.6,10.4]])M(c,h,[[x*.5+1,20.4,5],[(x+X) /2,19.4,17],[X,y,z]],4.8,.5,{raiz:.34});},
  6(c,h){c.risca=1;calota(c,h,{topo:1.4,lado:-.9,linha:a=>a<.2?9.6:8.6}); // crespo com lateral na régua
    for(let i=0;i<46;i++){const y=i%23,q=sqrt((y+.5) /23),a=i*2.39996,x=cos(a)*q*14.6,z=sin(a)*q*13.6+.6,d=abs(x) /14.6;cacho(c,h,x,(i<23?21:16.8)-d*d*2-(z<-8?1:0),z,3.5,i);}for(let i=0;i<9;i++)cacho(c,h,-13+i*3.25,12.6-abs(i-4)*.1,16-((i-4) /4)**2*6,2.9,i);},
  7(c,h){calota(c,h,{topo:3,lado:2.2,linha:a=>a<.19?7:a<.27?-5:-11});fiada(c,h,8,78,282,8,-11,5.4,{fora:2.8,ponta:1.6});fiada(c,h,7,70,290,17,0,6.4,{fora:3.6,ponta:2.8}); // franja reta e cheia
    for(const[i,x]of[-15,-10,-5,0,5,10,15].entries())M(c,h,[[x*.3,22,3],[x*.9,19.4,17-abs(x)*.2],[x*1.04,4.2+(i&1)*1.2-abs(x)*.06,18.8-abs(x)*.42]],4.6,.46,{raiz:.4});},
  8(c,h){calota(c,h,{topo:3,lado:2.4,linha:a=>a<.16?8.4:a<.2?3:-13});const x={flex:[c.bal[0]*.8,0,c.bal[2]*.8],gota:[[0,.02],[.06,.7],[.3,1],[.7,1.08],[.9,.96],[1,.2]]}; // chanel na altura do queixo
    for(const[i,a]of[180,150,210,122,238,98,262].entries())M(c,h,[pt(c,a,13,.4),pt(c,a,2,4.4),pt(c,a,-9,5),pt(c,a,-17.6-(i&1),3.4)],6.4,.5,x);
    for(const s of[-1,1])M(c,h,[[s*4,20,6],[s*17,12,13],[s*19.4,-4,9.6],[s*16.6,-17.6,10.6]],5,.5,{...x,raiz:.3});
    for(const[a,X,y]of[[-3,-13.6,5.4],[0,-6,6.4],[3,2,6],[6,10,5.4],[8,15.4,3]])M(c,h,[[a,22,4],[(a+X) /2,20,17],[X,y,18.4-abs(X)*.4]],4.8,.44,{raiz:.42});},
  9(c,h){calota(c,h,{topo:2.6,lado:1.8,linha:a=>a<.17?9.6:-13});lisa(c,h,-40);repartida(c,h);},
  10(c,h){calota(c,h,{topo:3,lado:2.2,linha:a=>a<.17?9.6:-13});lisa(c,h,-36,{onda:2.8,gf:5.4});repartida(c,h,-3,4);},
  11(c,h){calota(c,h,{topo:1,lado:.6,linha:a=>a<.2?9:a<.28?1:-9});nuvem(c,h,92,[18.4,15.4,17.6],[0,9.4,-1.4],4.7,(x,y,z)=>y>(z>6?12.6-abs(x)*.12:z>-4?4:-7));for(const[x,y]of[[-12,10.6],[-7,13],[-2,11],[3,13],[8,11.4],[12.6,11]])cacho(c,h,x,y,17.8-abs(x)*.32,3.9,x);},
  12(c,h){calota(c,h,{topo:1.4,lado:1.4,linha:a=>a<.18?9.6:-13});nuvem(c,h,80,[18.6,14.6,17.6],[0,10,-1.6],4.8,(x,y,z)=>y>(z>6?13:z>0?6:-4));const b=c.bal; // cachos compridos
    for(let k=0;k<11;k++){const a=78+k*20.4,p=pt(c,a,-4,2.6),fr=k===0||k===10,n=fr?5:c.preso?4:7;for(let i=0;i<n;i++){const q=i /n;cacho(c,h,p[0]*(1+q*.12)+sin(i*1.7+k)*1.4+b[0]*q*1.6,4-i*5.8-(k&1)*2.6,(fr?9:min(p[2],-7))+cos(i*1.7+k)*1.3+b[2]*q*1.6,4.6-q*.5,i+k);}}for(const[x,y]of[[-13,8.6],[-8.4,12.4],[-3,14],[3,14],[8.4,12.4],[13,8.6]])cacho(c,h,x,y,17.4-abs(x)*.34,4,x);},
  13(c,h){c.bola(h,[0,9.4,-3],[22.6,19.6,20],{mat:c.mCab,g:'cabelo',forte:9,pinta:undefined});nuvem(c,h,170,[23.4,20.4,20.8],[0,9.6,-3],4.4,(x,y,z)=>y>(z>8?12.4-abs(x)*.16:z>-2?-3:-10));}, // black power
  14(c,h){calota(c,h,{topo:1.6,lado:1.2,linha:a=>a<.17?9.6:-12,pinta:(u,v,i,P)=>{const[x,y,z]=P.local(i,h);return abs(((x+60)%4.4)-2.2)>1.7&&y>9||y>9&&abs(((z+60)%6)-3)>2.6?c.mCabE:undefined;}});const b=c.bal; // tranças com argola
    for(let k=0;k<17;k++){const a=58+k*15.25,p=pt(c,a,9,1),q=pt(c,a,-4,2.8),fr=k<2||k>14,y1=fr?-26-aco(k)*4:(c.preso?-20:-34)-aco(k)*5,z1=fr?10.4:min(q[2],-8)-1,dour=c.mat('#ffcf4a','ouro'),g=[...Array(15)].map((_,i)=>[i /14,(i?i===14?.3:1.75:.5)+(i&1)*.42]);c.tubo(h,[pt(c,a*.8,16,.4),p,q,[q[0]*1.06,lerp(-4,y1,.5),lerp(q[2],z1,.8)],[q[0]*1.08+b[0],y1,z1+b[2]]],g,{mat:c.mCab,g:'cabelo',lados:6,li:.4,forte:1.2,flex:[b[0],0,b[2]],pinta:(u,v)=>v>.84&&v<.92&&k%3!==1?dour:(v*14%1)<.22?c.mCabE:undefined});}
    for(const s of[-1,1])for(let i=0;i<3;i++)M(c,h,[[s*1,20,7-i*4],[s*(8+i*2),19,13-i*4],[s*17.4,9-i,11-i*4]],2.6,.7,{raiz:.1});},
  15(c,h){calota(c,h,{topo:1.8,lado:1});const b=c.bal,li=c.mat(c.corLiga||'#ff627d');for(let i=0;i<9;i++){const a=-76+i*19;M(c,h,[pt(c,a,a>-60&&a<60?9.4:3,.2),pt(c,a*1.2,16,1.8),[4,18.6,-13]],4.4,.44,{raiz:0});}for(let i=0;i<5;i++){const a=110+i*35;M(c,h,[pt(c,a,-8,.4),pt(c,a,5,2),[4,17,-14]],5.4,.4,{raiz:0});}
    if(c.topo!==20)c.bola(h,[4.6,18.4,-16.4],[4,4,3],{mat:li,g:'liga'});for(const[dx,r,y]of[[-3,5.4,-14],[3,5.6,-17],[0,6.4,-20]])M(c,h,[[5,18,-17],[9+dx,21,-25],[12+dx,6,-27],[11+dx*1.3,y,-22]],r,.7,{flex:[b[0]*2.4,max(0,b[1])*2,b[2]*2],raiz:.1});},
  16(c,h){calota(c,h,{topo:1.6,lado:1});for(let i=0;i<9;i++){const a=-80+i*20;M(c,h,[pt(c,a,abs(a)<60?9.4:2,.2),pt(c,a,16,2),[0,21,-4]],4.6,.42,{raiz:0});}for(let i=0;i<6;i++)M(c,h,[pt(c,105+i*30,-8,.4),pt(c,105+i*30,7,2.2),[0,20.6,-7]],5.4,.4,{raiz:0}); // coque alto
    if(c.topo!==20)c.torno(h,[[-1.4,5.4,5.4],[0,6,6],[1.4,5.4,5.4]],{mat:c.mat(c.corLiga||'#ff627d'),g:'liga',pos:[0,21,-5],giro:[-.2,0,0]});const o={raiz:0,forte:1.2};c.bola(h,[0,28,-6.4],[8.4,7.4,8],{mat:c.mCab,g:'cabelo',forte:2});M(c,h,[[-6,24,0],[-2,31.4,3.4],[7,29,0]],4,.6,o);M(c,h,[[6,24,1],[9.4,29,-2],[2,35,-5]],4,.6,o);M(c,h,[[-3,34,-9],[-9.6,30,-4],[-5,23.6,1]],4,.6,o);for(const s of[-1,1])M(c,h,[[s*13,12,10],[s*19.6,4,9.4],[s*17,-8,10.6]],1.9,.6);},
  17(c,h){c.risca=1;for(let i=0;i<10;i++){const a=-46+i*23,r=17.6,y=3+cos(a*G)*15.4,z=-sin(a*G)*16.6,L=i<2?9:14-max(0,i-6)*2,dy=cos((a-10)*G),dz=-sin((a-10)*G);for(const s of[-1,1])M(c,h,[[s*2.4,y,z],[s*3,y+dy*L*.7,z+dz*L*.7-1],[s*.8+(i&1),y+dy*L*1.16+1,z+dz*L*1.16-5]],4.6,.9,{raiz:.1,forte:1.3,gota:PONTA});}M(c,h,[[1,19,12],[2,18,20.4],[-3,8,19]],4,.6);}, // moicano
};
export function cabelo(c){
  const v=c.v,n=c.nCabelo??v.cabelo;c.risca=n===6||n===17;if(!n||n===1&&!c.risca)return;const cor=c.corPelo,h=filho(c.cabeca,[0,0,0],rot(c.bal[2]*-.012,0,c.bal[0]*-.012));
  c.mCab=Array.isArray(cor)?c.mat(cor,c.tipoPelo||'cabelo'):c.mat(cor,c.tipoPelo||'cabelo');c.mCabE=c.mat(cor,c.tipoPelo||'cabelo',{teto:2});
  (DES[n]||DES[2])(c,h);if(![12,11,13].includes(n))c.P.sombra(c.cabeca,[0,11.4,4],[17.4,5.6,17],['pele']);
}
// altura do cabelo a partir do meio da cabeça; orelhas, chifres e auréola sobem com ele
export const TOPO=[19,19,27,30,32,41,24,24,24,24,24,30,30,35,22,25,36,35];
