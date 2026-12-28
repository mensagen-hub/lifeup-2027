// Poses e animações: alvos; o corpo se dobra até eles.
// q quadril [x, y, z] (y soma na altura em pé) · qr, t, c giros do quadril, tronco e cabeça [x, y, z]
// mE, mD mão [x para fora, y, z, referência]: 't' tronco (padrão), 'm' mundo do boneco, 'c' cabeça · cE, cD para onde vai o cotovelo
// pE, pD pé [x para fora, z, giro para fora, ponta para baixo, altura, tomba] · jE, jD joelho · gE, gD forma da mão · dE, vE direção dos dedos e do polegar
// oE, oD ombro · ex expressão · olhar [x, y] · obj objeto da pose
const{sin,cos,abs,max,min,PI,round,floor}=Math,S=(q,n,k=1,f=0)=>sin((q /n*k+f)*2*PI);
const MOLA=k=>k<=0?0:k>=1?1:1-cos(k*PI*2.2)*Math.exp(-k*5.2)*(1-k),SUAVE=k=>k*k*(3-2*k),lerp=(a,b,k)=>a+(b-a)*k;
export const BASE={q:[1.4,0,0],qr:[0,.05,-.05],t:[.02,-.04,.07],c:[.03,.05,-.03],mE:[19,-3.4,2.4],mD:[18.6,-3,2.6],cE:[.8,-.2,-.9],cD:[.8,-.2,-.9],pE:[8.6,1.6,.42],pD:[7.6,-1,.3],gE:'solta',gD:'solta'};
const mv=(a,b,k)=>{if(a==null||b==null||typeof a!=='object')return k<.5?a??b:b??a;if((a[3]||b[3])&&typeof(a[3]??b[3])==='string'&&(a[3]||'t')!==(b[3]||'t'))return k<.5?a:b;const r=[];for(let i=0;i<max(a.length,b.length);i++)r[i]=typeof(a[i]??b[i])==='string'?a[i]??b[i]:lerp(a[i]??0,b[i]??0,k);return r;};
const mescla=(a,b,k)=>{const r={};for(const c in{...a,...b})r[c]=mv(a[c],b[c],k);return r;};
// quadros-chave: [[quadro, pose, curva], ...]; volta ao primeiro no fim se gira
function chaves(q,n,K,gira=1){let i=K.length-1;while(i>0&&K[i][0]>q)i--;const a=K[i],b=K[i+1]||(gira?[n+K[0][0],K[0][1],K[0][2]]:null);if(!b)return a[1];const k=(q-a[0]) /(b[0]-a[0]);return mescla(a[1],b[1],(b[2]||SUAVE)(k));}
const P=o=>({...BASE,...o}),esp=o=>{const r={...o};for(const k of'mcpgjdvo'){const e=k+'E',d=k+'D';if(o[e]||o[d]){r[e]=o[d];r[d]=o[e];if(!o[d])delete r[e];if(!o[e])delete r[d];}}for(const k of['qr','t','c'])if(o[k])r[k]=[o[k][0],-o[k][1],-o[k][2]];if(o.q)r.q=[-o.q[0],o.q[1],o.q[2]];return r;};
const soma=(p,d)=>{const r={...p};for(const k in d)r[k]=(p[k]||BASE[k]||[]).map((v,i)=>typeof v==='number'?v+(d[k][i]||0):v);return r;};
// ---- posições de referência
const CINT={mE:[14.4,5.4,3],cE:[1,.1,-.5],gE:'punho',dE:[-.8,-.35,.5],vE:[0,-.3,-1]},CINTD={mD:CINT.mE,cD:CINT.cE,gD:'punho',dD:CINT.dE,vD:CINT.vE};
const HEROI=P({q:[0,-1,0],qr:[0,0,0],t:[-.07,0,0],c:[-.1,.06,0],...CINT,...CINTD,pE:[11.6,1,.5],pD:[11.6,0,.5],ex:'confia'});
const PAZ=P({q:[-2,-.4,0],qr:[0,.1,.09],t:[0,.06,-.14],c:[.02,-.1,.16],...CINT,mD:[25.4,30,12],cD:[1,-.9,.1],gD:'paz',dD:[.1,1,.12],pD:[10.6,3,.5],pE:[7.6,-1,.3],ex:'piscadela'});
const VITORIA=P({q:[2,-.6,0],qr:[0,0,-.08],t:[-.06,0,.14],c:[-.12,0,-.1],...CINT,mD:[25,41,5],cD:[1,0,-.2],gD:'punho',dD:[.15,1,0],pE:[11,2,.5],pD:[8,-1,.3],ex:'riso'});
const CRUZ=P({q:[0,-.6,0],qr:[-.02,0,0],t:[-.06,0,0],c:[-.05,.1,.04],mE:[-6.6,11.4,12.6],mD:[-7,13.6,12.2],cE:[1,-.6,.4],cD:[1,-.6,.4],gE:'some',gD:'plano',dE:[-1,.12,-.1],dD:[-1,.1,-.2],vE:[0,1,0],vD:[0,1,0],pE:[10.4,1,.5],pD:[10.4,0,.5],ex:'confia'});
const APONTA=P({q:[-1.6,-1,1],qr:[0,.14,.06],t:[.08,.12,-.1],c:[.06,-.18,.08],...CINT,mD:[7.4,17,23],cD:[1,-.5,0],gD:'aponta',dD:[-.14,.04,1],vD:[-.2,1,0],pE:[8,-3,.4],pD:[10.4,6,.4],ex:'confia'});
const BOLSO=P({q:[2.6,-.6,0],qr:[0,.08,-.1],t:[-.05,-.06,.14],c:[.04,.16,-.1],mE:[13.4,-.6,5.4],mD:[13.6,-.6,5.2],cE:[1,0,-.7],cD:[1,0,-.7],gE:'some',gD:'some',pE:[11.4,4,.6],pD:[7,-1,.3]});
const SELFIE=P({q:[-2,-.6,0],qr:[0,.14,.1],t:[-.02,.16,-.16],c:[-.04,.2,.2],...CINT,mD:[24,28,17],cD:[1,-.7,0],gD:'plano',dD:[-.1,1,.1],vD:[.8,.1,.5],pE:[7.4,-1,.3],pD:[10.6,3,.5],ex:'sorri',olhar:[1,-1],obj:'celular'});
const SENTA={q:[0,-19,-5],qr:[-.04,0,0],t:[.05,0,0],c:[.02,.04,0],pE:[8.6,13,.22],pD:[8.6,13,.22],jE:[.12,.6,1],jD:[.12,.6,1]};
const NOAR={q:[0,15,0],qr:[-.06,0,0],t:[-.1,0,0],c:[-.16,0,0],mE:[30,36,4],mD:[30,38,4],cE:[1,-.4,0],cD:[1,-.4,0],gE:'aberta',gD:'aberta',pE:[11,-8,.4,.7,13],pD:[9,2,.3,.4,19],ex:'riso'};
const AGACHA={q:[0,-9,-2],qr:[.18,0,0],t:[.24,0,0],c:[-.16,0,0],mE:[19,3,-9],mD:[19,3,-9],cE:[.6,.3,-1],cD:[.6,.3,-1],gE:'punho',gD:'punho',pE:[10,1,.45],pD:[10,0,.45],jE:[.5,0,1],jD:[.5,0,1]};
const passo=(q,n,a,alto,lean=.05)=>{ // andar e correr: a = meio passo
  const w=S(q,n),pe=f=>{const k=((q /n+f)%1+1)%1,no=k<.5,z=no?lerp(a,-a,k*2):lerp(-a,a,SUAVE((k-.5)*2)),y=no?0:sin((k-.5)*2*PI)*alto;return[5.6,z,.12,no?(k>.36?(k-.36)*4:k<.1?-.24:0):(.7-(k-.5)*2)*.9,y+(no&&k>.36?(k-.36)*14:0)];};
  const r=a /11;return P({q:[0,-1+abs(cos(q /n*2*PI))*-1.4+1,0],qr:[lean,cos(q /n*2*PI)*-.16*r,w*.03],t:[lean,cos(q /n*2*PI)*.3*r,0],c:[.02,cos(q /n*2*PI)*-.1,-w*.03],mE:[16.4,1+3*r*abs(cos(q /n*2*PI)),-11*r*cos(q /n*2*PI)+3],mD:[16.4,1+3*r*abs(cos(q /n*2*PI)),11*r*cos(q /n*2*PI)+3],cE:[.5,-.2,-1],cD:[.5,-.2,-1],gE:'punho',gD:'punho',pE:pe(0),pD:pe(.5)});};

export const QUADROS={parado:8,aceno:6,festa:8,pulo:8,anda:8,nivel:8,mostra:6,danca:8,cafe:8,boceja:8,soneca:8,guardachuva:8,heroi:8,cruzado:8,paz:8,vitoria:8,aponta:8,bolso:8,selfie:8,triste:8,malha:8,le:8,
  sentado:8,trono:8,chao:8,deitado:8,danca2:16,danca3:16,barra:16,esteira:8,embaixadinha:12,gol:16,remada:12,manobra:16,digita:8,joga:8,medita:12,flutua:12,chute:12,reverencia:12,celular:8,entrada:12,some:12,surge:12,relaxa:24,guarda:8,golpe:10,voa:8,toca:8,joia:8,rock:8,pensa:8,agacha:8};
export const POSES=[['heroi','Herói'],['bolso','Mão no bolso'],['paz','Paz e amor'],['vitoria','Vitória'],['cruzado','Braços cruzados'],['aponta','É com você'],['selfie','Selfie']];
export const NOMES={parado:'Parado',relaxa:'Parado, com gestos',aceno:'Aceno',festa:'Festa',pulo:'Pulo',anda:'Andando',nivel:'Subiu de nível',mostra:'Mostrando',danca:'Dancinha',danca2:'Passinho',danca3:'Robô',cafe:'Café',boceja:'Bocejo',soneca:'Soneca',guardachuva:'Guarda-chuva',heroi:'Herói',cruzado:'Braços cruzados',paz:'Paz e amor',vitoria:'Vitória',aponta:'É com você',bolso:'Mão no bolso',selfie:'Selfie',triste:'Chateado',malha:'Rosca com halter',le:'Lendo',sentado:'Sentado',trono:'No trono',chao:'Sentado no chão',deitado:'Deitado',barra:'Levantando peso',esteira:'Correndo na esteira',embaixadinha:'Embaixadinha',gol:'Comemorando gol',remada:'Remando no skate',manobra:'Manobra',digita:'Digitando',joga:'No controle',medita:'Meditando',flutua:'Flutuando',chute:'Chute no ar',reverencia:'Reverência',celular:'No celular',entrada:'Chegando',some:'Sumindo em pixels',surge:'Aparecendo',guarda:'Em guarda',golpe:'Golpe',voa:'Voando',toca:'Tocando guitarra',joia:'Joinha',rock:'Rock',pensa:'Pensando',agacha:'Agachado'};

const vivo=(p,q,n,f=1)=>{const w=S(q,n);return{...soma(p,{c:[w*.012*f,0,0]}),resp:(w+1)*.5*f};};
const A={
  parado:(q,n)=>vivo(BASE,q,n),
  // parado longo: respira, olha para o lado, troca o peso
  relaxa:(q,n)=>{const B2=P({q:[-1.6,-.2,0],qr:[0,-.04,.05],t:[.02,.05,-.07],c:[.02,-.16,.05],pE:[7.6,-1,.3],pD:[8.8,2,.42],olhar:[-1,0]}),p=chaves(q,n,[[0,BASE],[7,BASE],[10,{...BASE,c:[.04,.3,-.02],olhar:[1,0]}],[14,B2],[20,B2]]);return{...p,resp:(S(q,8)+1)*.5};},
  aceno:(q,n)=>{const w=S(q,n);return P({q:[-1.4,0,0],qr:[0,.06,.05],t:[0,.02,-.1],c:[.02,-.06,.12+w*.03],mD:[28+w*2.6,35-abs(w),6],cD:[1,-.8,.1],gD:'aberta',dD:[.18+w*.34,1,.1],ex:'sorri',resp:.5});},
  festa:(q,n)=>{const k=abs(S(q,n)),w=S(q,n);return P({q:[w*2,k*7-2.4*(1-k),0],qr:[0,0,w*.06],t:[-.06,0,w*.08],c:[-.1,0,-w*.1],mE:[27,32+k*7,4],mD:[27,32+k*7,4],cE:[1,-.6,.1],cD:[1,-.6,.1],gE:'punho',gD:'punho',pE:[9.4,0,.4,k*.5,k*6*(w>0?1.4:.8)],pD:[9.4,0,.4,k*.5,k*6*(w>0?.8:1.4)],ex:'riso'});},
  pulo:(q,n)=>chaves(q,n,[[0,P({ex:'sorri'})],[1,P({...AGACHA,ex:'foco'})],[3,P(NOAR),k=>1-(1-k)**2],[4.4,P({...NOAR,q:[0,16,0],pE:[10,-5,.4,.6,15],pD:[9,0,.3,.5,18]})],[6,P({...AGACHA,q:[0,-7,-1],mE:[23,14,4],mD:[23,14,4],ex:'riso'}),k=>k*k],[7,P({q:[0,.6,0],ex:'riso'})]]),
  anda:(q,n)=>passo(q,n,9.4,4.4),
  nivel:(q,n)=>chaves(q,n,[[0,P({...AGACHA,q:[0,-5,-1],ex:'foco'})],[2,P({q:[0,3,0],t:[-.12,0,0],c:[-.2,0,0],mE:[27,41,4],mD:[27,42,4],gE:'punho',gD:'punho',pE:[10,0,.5,.3,2],pD:[10,0,.5,.3,2],ex:'riso'}),MOLA],[6,P({q:[0,0,0],t:[-.08,0,0],c:[-.14,0,0],mE:[27,37,4],mD:[27,38,4],gE:'punho',gD:'punho',pE:[10.4,0,.5],pD:[10.4,0,.5],ex:'riso'})]]),
  mostra:(q,n)=>vivo(P({q:[-1.6,-.4,0],qr:[0,.08,.07],t:[-.03,.04,-.12],c:[-.04,-.18,.1],mD:[20,29+S(q,n),9],cD:[1,-.8,0],gD:'plano',dD:[.9,.4,.2],vD:[0,.3,1],...CINT,ex:'sorri'}),q,n),
  danca:(q,n)=>{const w=S(q,n,1),k=abs(S(q,n,2)),a=w>0?1:0;const p=P({q:[4*w,-3+k*3,0],qr:[0,w*.16,-w*.12],t:[.02,-w*.2,w*.22],c:[.02,w*.1,-w*.14],ex:'riso',gE:'punho',gD:'punho',pE:[10,1,.5,w>.3?.4:0,w>.3?2:0],pD:[10,1,.5,w<-.3?.4:0,w<-.3?2:0],cE:[1,-.4,0],cD:[1,-.4,0]});p.mE=[lerp(12,28,a),lerp(12,34,a),9];p.mD=[lerp(28,12,a),lerp(34,12,a),9];return p;},
  cafe:(q,n)=>{const s=P({q:[2,-.4,0],c:[.05,-.08,.03],mD:[5,11.6,14],cD:[1,-.8,0],gD:'segura',dD:[-.7,.1,.7],vD:[0,1,0],ex:'sorri',obj:'caneca',mE:BOLSO.mE,gE:'some',cE:[1,0,-.7]}),b={...s,mD:[4.4,21.4,17],c:[-.12,-.04,0],dD:[-.5,.3,.6],vD:[0,1,-.5],ex:'dorme'};return chaves(q,n,[[0,s],[3,s],[5,b],[7,b]]);},
  soneca:(q,n)=>vivo(P({q:[1.6,-1.6,0],t:[.16,0,.06],c:[.36,.1,.14],mE:[18,-5,5],mD:[18,-5,5],ex:'dorme'}),q,n,1.6),
  heroi:(q,n)=>vivo(HEROI,q,n),
  cruzado:(q,n)=>vivo(CRUZ,q,n),
  aponta:(q,n)=>vivo(soma(APONTA,{mD:[0,0,max(0,S(q,n))*1.6]}),q,n),
  bolso:(q,n)=>vivo(BOLSO,q,n),
  selfie:(q,n)=>vivo(SELFIE,q,n),
  paz:(q,n)=>vivo(soma(PAZ,{mD:[0,S(q,n)*.8,0]}),q,n),
  vitoria:(q,n)=>vivo(soma(VITORIA,{mD:[0,S(q,n)*1.2,0],q:[0,max(0,S(q,n))*.8,0]}),q,n),
  triste:(q,n)=>vivo(P({q:[0,-1.4,0],t:[.16,0,0],c:[.3,.06,.05],mE:[17,-6,6],mD:[17,-6,6],pE:[6.6,0,.1],pD:[6.6,0,.1],ex:'triste'}),q,n),
  sentado:(q,n)=>vivo(P({...SENTA,mE:[11,1.6,15],mD:[11,1.6,15],cE:[1,0,-.6],cD:[1,0,-.6],gE:'plano',gD:'plano',dE:[-.2,-.2,1],dD:[-.2,-.2,1],vE:[-1,0,0],vD:[-1,0,0],resp:0}),q,n),
  celular:(q,n)=>vivo(P({...BOLSO,c:[.26,-.08,.05],mD:[9,12,17],cD:[1,-.9,0],gD:'plano',dD:[-.3,.85,.45],vD:[.9,.3,.3],obj:'celular',olhar:[0,1],ex:q>5?'feliz':null}),q,n),
  some:(q,n)=>({...HEROI,dissolve:q /(n-1)}),
  surge:(q,n)=>({...(q>n-5?VITORIA:HEROI),dissolve:1-min(1,q /(n-4))}),
};
// pose(anim, quadro) -> alvos completos
export function pose(anim,q=0){const n=QUADROS[anim]||8,f=A[anim]||A.parado;return f(((q%n)+n)%n,n);}
export const temPose=a=>a in A;
// a mão da frente que recebe objeto: poses sem mão livre seguram do jeito delas
export const seguraNa=(p,k='D')=>{
  const g='g'+k,f=p[g],r={...p,[g]:'segura'};if(f==='segura')return p;
  if(f==='some')Object.assign(r,{['m'+k]:[16,7,11],['c'+k]:[1,-.4,-.4]});else if((f||'solta')==='solta'&&p['m'+k][1]<0)Object.assign(r,{['m'+k]:[17,3,9],['c'+k]:[.7,-.4,-1]});
  r['d'+k]=[-.05,-.1,1];r['v'+k]=[.3,1,.24];return r; // objeto sempre em pé, inclinado para fora
};

// poses que chegam depois (posesraras.js)
export const junta=o=>Object.assign(A,o);
export{mescla,chaves,P,esp,soma,passo,vivo,S,SUAVE,MOLA,lerp,CINT,CINTD,BOLSO,NOAR,AGACHA,SENTA,VITORIA};
