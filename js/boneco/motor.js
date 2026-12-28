// Motor: formas simples -> G-buffer (peça, material, normal, profundidade) -> pixel art. JS puro, sem DOM.
// x direita, y cima, z para quem olha. 1 unidade = 1 pixel. v cresce da base para a ponta; u = 0 é a frente.
import{u32,prepara}from'./cor.js';
const{sin,cos,abs,sqrt,PI,max,min,floor,ceil,round}=Math;

// ---------- contas (matriz 3x3 por linhas; osso = {R, p})
export const rot=(rx=0,ry=0,rz=0)=>{const a=cos(rx),b=sin(rx),c=cos(ry),d=sin(ry),e=cos(rz),f=sin(rz);return[c*e+d*b*f,-c*f+d*b*e,d*a,a*f,a*e,-b,-d*e+c*b*f,d*f+c*b*e,c*a];};
export const mul=(A,B)=>{const r=[];for(let i=0;i<9;i+=3)for(let j=0;j<3;j++)r.push(A[i]*B[j]+A[i+1]*B[3+j]+A[i+2]*B[6+j]);return r;};
export const gira=(R,p)=>[R[0]*p[0]+R[1]*p[1]+R[2]*p[2],R[3]*p[0]+R[4]*p[1]+R[5]*p[2],R[6]*p[0]+R[7]*p[1]+R[8]*p[2]];
export const vai=(o,q)=>{const g=gira(o.R,q);return[g[0]+o.p[0],g[1]+o.p[1],g[2]+o.p[2]];};
export const filho=(o,off,R)=>({R:R?mul(o.R,R):o.R,p:vai(o,off)});
export const soma=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k];
export const menos=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]];
export const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
export const cruz=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
export const norma=a=>{const l=sqrt(dot(a,a))||1;return[a[0] /l,a[1] /l,a[2] /l];};
export const lerp=(a,b,k)=>a+(b-a)*k;
export const meio=(a,b,k=.5)=>[lerp(a[0],b[0],k),lerp(a[1],b[1],k),lerp(a[2],b[2],k)];
// base com y na direção d e x o mais perto possível de ref
export const base=(d,ref)=>{const y=norma(d),x=norma(soma(ref,y,-dot(ref,y))),z=cruz(x,y);return[x[0],y[0],z[0],x[1],y[1],z[1],x[2],y[2],z[2]];};
// junta do meio entre dois ossos (cotovelo, joelho)
export function dobra(a,b,l1,l2,polo){
  let d=menos(b,a),L=sqrt(dot(d,d));const m=(l1+l2)*.999;if(L>m){b=soma(a,d,m /L);d=menos(b,a);L=m;}
  const u=norma(d),x=(l1*l1-l2*l2+L*L) /(2*L||1),h=sqrt(max(0,l1*l1-x*x)),p=norma(soma(polo,u,-dot(polo,u)));
  return[soma(soma(a,u,x),p,h),b];
}

// ---------- malhas por anéis: grade nA x (nL+1)
const nova=(nA,nL)=>({P:new Float32Array(nA*(nL+1)*3),N:new Float32Array(nA*(nL+1)*3),nA,nL});
export function normais(g,aberta){
  const{P,N,nA,nL}=g,w=nL+1;
  for(let i=0;i<nA;i++)for(let j=0;j<=nL;j++){
    const k=(i*w+j)*3,jl=(i*w+(j?j-1:aberta?0:nL-1))*3,jr=(i*w+(j<nL?j+1:aberta?nL:1))*3,id=(max(0,i-1)*w+j)*3,iu=(min(nA-1,i+1)*w+j)*3;
    const ax=P[jr]-P[jl],ay=P[jr+1]-P[jl+1],az=P[jr+2]-P[jl+2],bx=P[iu]-P[id],by=P[iu+1]-P[id+1],bz=P[iu+2]-P[id+2];
    let nx=ay*bz-az*by,ny=az*bx-ax*bz,nz=ax*by-ay*bx,l=sqrt(nx*nx+ny*ny+nz*nz);
    if(l<1e-4||(!aberta&&abs(ax)+abs(ay)+abs(az)<.05)){const c=(i?nA-2:1)*w*3;let mx=0,my=0,mz=0;for(let q=0;q<nL;q++){mx+=P[c+q*3];my+=P[c+q*3+1];mz+=P[c+q*3+2];}nx=P[k]-mx /nL;ny=P[k+1]-my /nL;nz=P[k+2]-mz /nL;l=sqrt(nx*nx+ny*ny+nz*nz)||1;}
    N[k]=nx /l;N[k+1]=ny /l;N[k+2]=nz /l;
  }
  return g;
}
const CS={};const seno=nL=>CS[nL]??=Array.from({length:nL+1},(_,j)=>{const a=(j /nL-.5)*2*PI;return[sin(a),cos(a)];});
function anel(g,i,c,ex,ez,rx,rz,n,rel,v){
  (g.V??=[])[i]=v;const nL=g.nL,w=nL+1,e=2 /n,T=seno(nL);
  for(let j=0;j<=nL;j++){
    const[s,k]=T[j],m=rel?rel(j /nL-.5,v,i):1,X=(n===2?s:(s<0?-1:1)*abs(s)**e)*rx*m,Z=(n===2?k:(k<0?-1:1)*abs(k)**e)*rz*m,q=(i*w+j)*3;
    g.P[q]=c[0]+ex[0]*X+ez[0]*Z;g.P[q+1]=c[1]+ex[1]*X+ez[1]*Z;g.P[q+2]=c[2]+ex[2]*X+ez[2]*Z;
  }
}
// torno: anéis empilhados em y. anel = [y, rx, rz, n = 2.4, ox = 0, oz = 0]
export function torno(A,o={}){
  const nL=o.lados||16,g=nova(A.length,nL),y0=A[0][0],y1=A[A.length-1][0]-y0||1;
  A.forEach((a,i)=>anel(g,i,[a[4]||0,a[0],a[5]||0],[1,0,0],[0,0,1],max(.01,a[1]),max(.01,a[2]),a[3]||2.4,o.rel,(a[0]-y0) /y1));normais(g);
  if(o.giro||o.pos){const R=rot(...(o.giro||[])),p=o.pos||[0,0,0];for(let k=0;k<g.P.length;k+=3){const a=gira(R,[g.P[k],g.P[k+1],g.P[k+2]]),b=gira(R,[g.N[k],g.N[k+1],g.N[k+2]]);for(let q=0;q<3;q++){g.P[k+q]=a[q]+p[q];g.N[k+q]=b[q];}}}
  return g;
}
// caminho suave: 3 pontos (membro) ou n pontos (catmull)
export const caminho=(p,t)=>{
  if(p.length===2)return meio(p[0],p[1],t);
  if(p.length===3){const a=(1-t)*(1-t),b=2*t*(1-t),c=t*t;return[0,1,2].map(i=>{const m=p[1][i]+.6*(p[1][i]-(p[0][i]+p[2][i]) /2);return p[0][i]*a+m*b+p[2][i]*c;});}
  const n=p.length-1,f=min(n-1e-6,max(0,t*n)),i=floor(f),k=f-i,q=j=>p[max(0,min(n,j))],A=q(i-1),B=q(i),C=q(i+1),D=q(i+2);
  return[0,1,2].map(d=>.5*(2*B[d]+(C[d]-A[d])*k+(2*A[d]-5*B[d]+4*C[d]-D[d])*k*k+(3*B[d]-A[d]-3*C[d]+D[d])*k*k*k));
};
// tubo: caminho + perfil [[v, rx, rz = rx, avanço], ...]. ref = para onde aponta o eixo x da seção
export function tubo(pts,perfil,o={}){
  const v0=perfil[0][0],dv=perfil[perfil.length-1][0]-v0||1,nA=perfil.length,nL=o.lados||10,n=o.n||2,g=nova(nA,nL);let ref=o.ref||[1,0,0];
  for(let i=0;i<nA;i++){
    const a=perfil[i],v=a[0],c=caminho(pts,v),T=norma(menos(caminho(pts,min(1,v+.03)),caminho(pts,max(0,v-.03)))),ex=norma(soma(ref,T,-dot(ref,T)));if(o.torce)ref=ex;
    anel(g,i,a[3]?soma(c,T,a[3]):c,ex,cruz(ex,T),max(.01,a[1]),max(.01,a[2]??a[1]),n,o.rel,(v-v0) /dv);
  }
  return normais(g);
}
const GOTA=[[0,.02],[.03,.72],[.2,1],[.45,.96],[.68,.74],[.86,.42],[1,.06]];
// mecha: gota achatada que afina na ponta (cabelo, orelha, pena, chama)
export const mecha=(pts,r,ach=.6,o={})=>tubo(pts,(o.gota||GOTA).map(([v,k])=>[v,r*k,r*k*ach]),{lados:8,...o});
// pano: grade aberta por função f(u, v) -> [x, y, z]; u de -.5 a .5
export function pano(f,nA,nL){const g=nova(nA,nL);for(let i=0;i<nA;i++)for(let j=0;j<=nL;j++)g.P.set(f(j /nL-.5,i /(nA-1)),(i*(nL+1)+j)*3);return normais(g,1);}
// placa: contorno 2D [[x, y], ...] (anti-horário) com espessura e chanfro
export function placa(pts,e=1,o={}){
  const n=pts.length,cx=pts.reduce((s,p)=>s+p[0],0) /n,cy=pts.reduce((s,p)=>s+p[1],0) /n,ch=o.chanfro??.5,tri=[],id=[...Array(n).keys()],ar=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(c[0]-a[0])*(b[1]-a[1]);
  if(pts.reduce((s,p,i)=>{const q=pts[(i+1)%n];return s+p[0]*q[1]-q[0]*p[1];},0)<0)return placa(pts.slice().reverse(),e,o);
  for(let gd=0;id.length>2&&gd<999;gd++){const m=id.length,i=gd%m,a=id[(i+m-1)%m],b=id[i],c=id[(i+1)%m];if(ar(pts[a],pts[b],pts[c])<=1e-6){if(m===3)break;if(abs(ar(pts[a],pts[b],pts[c]))<1e-6)id.splice(i,1);continue;}if(id.some(k=>k!==a&&k!==b&&k!==c&&ar(pts[a],pts[b],pts[k])>=0&&ar(pts[b],pts[c],pts[k])>=0&&ar(pts[c],pts[a],pts[k])>=0))continue;tri.push([a,b,c]);id.splice(i,1);}
  const P=[],N=[],T=[],z=o.z||(()=>0),pv=(x,y,w,nx,ny,nz)=>{P.push(x,y,w);const l=Math.hypot(nx,ny,nz)||1;N.push(nx /l,ny /l,nz /l);return P.length /3-1;};
  const F=pts.map(([x,y])=>{const dx=x-cx,dy=y-cy,l=Math.hypot(dx,dy)||1;return pv(x,y,z(x,y)+e /2,dx /l*ch,dy /l*ch,1);}),K=pts.map(([x,y])=>{const dx=x-cx,dy=y-cy,l=Math.hypot(dx,dy)||1;return pv(x,y,z(x,y)-e /2,dx /l*ch,dy /l*ch,-1);});
  for(const[a,b,c]of tri){T.push(F[a],F[b],F[c]);T.push(K[a],K[c],K[b]);}
  for(let i=0;i<n;i++){const j=(i+1)%n,[x,y]=pts[i],[X,Y]=pts[j],nx=Y-y,ny=x-X,a=pv(x,y,z(x,y)+e /2,nx,ny,.2),b=pv(X,Y,z(X,Y)+e /2,nx,ny,.2),c=pv(X,Y,z(X,Y)-e /2,nx,ny,-.2),d=pv(x,y,z(x,y)-e /2,nx,ny,-.2);T.push(a,d,c,a,c,b);}
  const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]),x0=min(...xs),y0=min(...ys),W=max(...xs)-x0||1,H=max(...ys)-y0||1;const UV=new Float32Array(P.length /3*2);for(let i=0;i<P.length /3;i++){UV[i*2]=(P[i*3]-x0) /W-.5;UV[i*2+1]=(P[i*3+1]-y0) /H;}
  return{P:new Float32Array(P),N:new Float32Array(N),T,UV};
}

// ---------- palco
const camada=n=>({z:new Float32Array(n),id:new Uint16Array(n),mat:new Uint16Array(n),nx:new Float32Array(n),ny:new Float32Array(n),nz:new Float32Array(n),u:new Float32Array(n),v:new Float32Array(n)});
const V8=[1,-1,0,0,1,1,-1,-1],W8=[0,0,1,-1,1,-1,1,-1];
let vx=new Float32Array(2048),vy=new Float32Array(2048),vz=new Float32Array(2048),vn=new Float32Array(6144);
export class Palco{
  constructor(w,h,ox,oy){
    const n=w*h;Object.assign(this,{w,h,ox,oy,inc:.15,esc:1,base:camada(n),faixa:new Uint8Array(n),f2:new Uint8Array(n),linha:new Uint8Array(n),cor:new Uint32Array(n)});
    this.base.z.fill(-1e9);this.x0=this.y0=1e9;this.x1=this.y1=-1;this.c=this.base;
  }
  limpa(){ // só a área suja
    const{w,h}=this,B=this.base,G=this.vidro,X0=max(0,this.x0-2),X1=min(w,this.x1+3);
    for(let y=max(0,this.y0-2);y<min(h,this.y1+3);y++){const a=y*w+X0,b=y*w+X1;B.id.fill(0,a,b);B.z.fill(-1e9,a,b);this.cor.fill(0,a,b);if(G){G.id.fill(0,a,b);G.z.fill(-1e9,a,b);}}
    this.x0=this.y0=1e9;this.x1=this.y1=-1;this.pecas=[null];this.ocl=[];this.dec=[];this.temVidro=0;this.c=B;this.cp=cos(this.inc);this.sp=sin(this.inc);return this;
  }
  tela(p){return[this.ox+p[0]*this.esc,this.oy-(p[1]*this.cp-p[2]*this.sp)*this.esc,(p[1]*this.sp+p[2]*this.cp)*this.esc];}
  _alvo(o){ // vidro vai para outra camada
    if(o.vidro){this.vidro??=(()=>{const c=camada(this.w*this.h);c.z.fill(-1e9);return c;})();this.c=this.vidro;this.temVidro=1;}else this.c=this.base;
    this.pecas.push({g:o.g,mat:o.mat,nome:o.nome,pinta:o.pinta,trama:o.trama,dobras:o.dobras,dt:o.dt,semLinha:o.semLinha,raiz:o.raiz,forte:o.forte,li:o.li,vidro:o.vidro,brilho:o.brilho,oc:null});
    return this.pecas.length-1;
  }
  // desenha malha; b = osso (nada = já no mundo). o = {mat, g, pinta, ambos, li, forte, flex:[x,y,z], dobras, nome}
  malha(g,b,o){
    if(this.filtro&&!this.filtro(o.g,o))return 0;
    const id=this._alvo(o),{P,N,nA,nL}=g,n=P.length /3,{ox,oy,cp,sp,esc}=this,R=b&&b.R,p=b&&b.p,fx=o.flex,w=nL+1,cab=o.g==='cabelo'&&R,ap=cab&&this.aperta,tc=cab&&this.touca;
    if(n>vx.length){vx=new Float32Array(n);vy=new Float32Array(n);vz=new Float32Array(n);vn=new Float32Array(n*3);}
    for(let i=0,k=0;i<n;i++,k+=3){
      let x=P[k],y=P[k+1],z=P[k+2],a=N[k],c=N[k+1],d=N[k+2];
      if(ap&&y>ap[0]){const k=1-min(1,(y-ap[0]) /3)*ap[1];x*=k;z*=k;y=ap[0]+(y-ap[0])*.45;}
      if(ap&&y>ap[0]){const C=this.casco,k=(x /C[0])**2+(y /C[1])**2+(z /C[2])**2;if(k>1){const q=1 /sqrt(k);x*=q;y*=q;z*=q;}}
      if(tc){const k=(x /tc[0])**2+(y /tc[1])**2+(z /tc[2])**2;if(k>1){const q=1 /sqrt(k);x*=q;y*=q;z*=q;}}
      if(R){const X=R[0]*x+R[1]*y+R[2]*z+p[0],Y=R[3]*x+R[4]*y+R[5]*z+p[1];z=R[6]*x+R[7]*y+R[8]*z+p[2];x=X;y=Y;const A=R[0]*a+R[1]*c+R[2]*d,C=R[3]*a+R[4]*c+R[5]*d;d=R[6]*a+R[7]*c+R[8]*d;a=A;c=C;}
      if(fx){const r=i /w|0;let t=g.V?g.V[r]:r /(nA-1);if(o.flexV)t=1-t;t*=t;x+=fx[0]*t;y+=fx[1]*t;z+=fx[2]*t;}
      vx[i]=ox+x*esc;vy[i]=oy-(y*cp-z*sp)*esc;vz[i]=(y*sp+z*cp)*esc;vn[k]=a;vn[k+1]=c;vn[k+2]=d;
    }
    if(g.T){const T=g.T,U=g.UV;for(let i=0;i<T.length;i+=3){const a=T[i],q=T[i+1],c=T[i+2];this.tri(a,q,c,U[a*2],U[a*2+1],U[q*2],U[q*2+1],U[c*2],U[c*2+1],id,o.ambos);}return id;}
    const du=1 /nL,V=g.V;
    for(let i=0;i<nA-1;i++){const v=V?V[i]:i /(nA-1),v1=V?V[i+1]:(i+1) /(nA-1);for(let j=0;j<nL;j++){const a=i*w+j,b1=a+1,c=a+w,d=c+1,u=j*du-.5;this.tri(a,b1,d,u,v,u+du,v,u+du,v1,id,o.ambos);this.tri(a,d,c,u,v,u+du,v1,u,v1,id,o.ambos);}}
    return id;
  }
  tri(a,b,c,ua,va,ub,vb,uc,vc,id,ambos){
    const{w,h}=this,C=this.c,xa=vx[a],ya=vy[a],xb=vx[b],yb=vy[b],xc=vx[c],yc=vy[c],ar=(xb-xa)*(yc-ya)-(xc-xa)*(yb-ya);
    if(ar>=-1e-6&&!(ambos&&ar>1e-6))return;
    const x0=max(0,ceil(min(xa,xb,xc)-.5)),x1=min(w-1,floor(max(xa,xb,xc)-.5)),y0=max(0,ceil(min(ya,yb,yc)-.5)),y1=min(h-1,floor(max(ya,yb,yc)-.5));if(x0>x1||y0>y1)return;
    if(x0<this.x0)this.x0=x0;if(x1>this.x1)this.x1=x1;if(y0<this.y0)this.y0=y0;if(y1>this.y1)this.y1=y1;
    const k=1 /ar,A=a*3,B=b*3,D=c*3,sg=ar>0?-1:1,Z=C.z;
    const bx=(yc-ya)*k,by=-(xc-xa)*k,cx=-(yb-ya)*k,cy=(xb-xa)*k;
    for(let y=y0;y<=y1;y++){const py=y+.5-ya;for(let x=x0,i=y*w+x0;x<=x1;x++,i++){
      const px=x+.5-xa,wb=px*bx+py*by,wc=px*cx+py*cy,wa=1-wb-wc;if(wa<-1e-5||wb<-1e-5||wc<-1e-5)continue;
      const z=wa*vz[a]+wb*vz[b]+wc*vz[c];if(z<=Z[i])continue;Z[i]=z;C.id[i]=id;
      C.nx[i]=sg*(wa*vn[A]+wb*vn[B]+wc*vn[D]);C.ny[i]=sg*(wa*vn[A+1]+wb*vn[B+1]+wc*vn[D+1]);C.nz[i]=sg*(wa*vn[A+2]+wb*vn[B+2]+wc*vn[D+2]);C.u[i]=wa*ua+wb*ub+wc*uc;C.v[i]=wa*va+wb*vb+wc*vc;
    }}
  }
  // elipsoide exato por pixel. u = volta, v = altura
  bola(b,c,r,o,R2){
    if(this.filtro&&!this.filtro(o.g,o))return 0;
    if(this.aperta&&o.g==='cabelo'&&c[1]>this.aperta[0]+1)return 0;
    if(this.touca&&o.g==='cabelo'){if(r[0]>9)return 0;const T=this.touca,l=sqrt((c[0] /T[0])**2+(c[1] /T[1])**2+(c[2] /T[2])**2),m=1-r[0] /T[0];if(l>m)c=c.map(x=>x*m /l);}
    const id=this._alvo(o),C=this.c,R=R2?mul(b.R,R2):b.R,p=this.tela(vai(b,c)),{cp,sp,w,h,esc}=this,Q=[0,0,0,0,0,0];
    for(let k=0;k<3;k++){const a=R[k],Y=R[3+k],Z=R[6+k],q=-(Y*cp-Z*sp),d=Y*sp+Z*cp,f=1 /(r[k]*r[k]*esc*esc);Q[0]+=a*a*f;Q[1]+=q*q*f;Q[2]+=d*d*f;Q[3]+=a*q*f;Q[4]+=a*d*f;Q[5]+=q*d*f;}
    const m=max(...r)*esc+1,x0=max(0,floor(p[0]-m)),x1=min(w-1,ceil(p[0]+m)),y0=max(0,floor(p[1]-m)),y1=min(h-1,ceil(p[1]+m));if(x0>x1||y0>y1)return id;
    if(x0<this.x0)this.x0=x0;if(x1>this.x1)this.x1=x1;if(y0<this.y0)this.y0=y0;if(y1>this.y1)this.y1=y1;
    for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
      const dx=x+.5-p[0],dy=y+.5-p[1],B=Q[4]*dx+Q[5]*dy,D=B*B-Q[2]*(Q[0]*dx*dx+2*Q[3]*dx*dy+Q[1]*dy*dy-1);if(D<0)continue;
      const dz=(-B+sqrt(D)) /Q[2],z=p[2]+dz,i=y*w+x;if(z<=C.z[i])continue;
      const X=Q[0]*dx+Q[3]*dy+Q[4]*dz,Yt=Q[3]*dx+Q[1]*dy+Q[5]*dz,Zt=Q[4]*dx+Q[5]*dy+Q[2]*dz,Y=-Yt*cp+Zt*sp,ZZ=Yt*sp+Zt*cp,l=1 /sqrt(X*X+Y*Y+ZZ*ZZ),nx=X*l,ny=Y*l,nz=ZZ*l;
      C.z[i]=z;C.id[i]=id;C.nx[i]=nx;C.ny[i]=ny;C.nz[i]=nz;C.u[i]=Math.atan2(nx*R[0]+ny*R[3]+nz*R[6],nx*R[2]+ny*R[5]+nz*R[8]) /6.2832;C.v[i]=(nx*R[1]+ny*R[4]+nz*R[7]+1) /2;
    }
    return id;
  }
  // ponto do pixel i no espaço do osso b
  local(i,b){const x=i%this.w,y=i /this.w|0,X=(x+.5-this.ox) /this.esc,ys=(this.oy-y-.5) /this.esc,zz=this.base.z[i] /this.esc,Y=ys*this.cp+zz*this.sp,Z=-ys*this.sp+zz*this.cp,a=X-b.p[0],c=Y-b.p[1],d=Z-b.p[2],R=b.R;return[R[0]*a+R[3]*c+R[6]*d,R[1]*a+R[4]*c+R[7]*d,R[2]*a+R[5]*c+R[8]*d];}
  sombra(b,c,r,grupos){this.ocl.push({p:vai(b,c),R:b.R,r,grupos});} // elipsoide que faz sombra nos grupos
  // decalque desenhado em letras e encaixado na grade: {osso, pos, n, tan, sprite, mats, em:[grupos], so:nome, reto, larg}
  decalque(o){this.dec.push(o);}
  _decalca(){
    const{w,h}=this,B=this.base;
    for(const o of this.dec){
      const s=o.sprite,H=s.length,W=s[0].length,p=this.tela(vai(o.osso,o.pos)),n=gira(o.osso.R,o.n||[0,0,1]);if(n[1]*this.sp+n[2]*this.cp<(o.min??.22))continue;
      const t=gira(o.osso.R,o.tan||[1,0,0]),b=gira(o.osso.R,o.bit||[0,1,0]),e=(o.esc||1)*(this.esc<1?this.esc:1);let tx=t[0],ty=-(t[1]*this.cp-t[2]*this.sp),bx=-b[0],by=b[1]*this.cp-b[2]*this.sp;
      if(o.larg){tx=1;}const lw=max(1,round(W*e*abs(tx)));tx=(tx<0?-1:1)*lw /W;by=(o.reto||abs(by)>.9?1:by)*e;if(e<1)by=max(1,round(H*e)) /H;if(o.reto||abs(ty*W)<1.6)ty=0;if(o.reto||abs(bx*H)<1.6)bx=0;
      const det=tx*by-bx*ty;if(abs(det)<.05)continue;const cx=round(p[0]-(tx*W+bx*H) /2),cy=round(p[1]-(ty*W+by*H) /2),m=ceil(max(W,H)*max(1,e))+2,mx=round(p[0]),my=round(p[1]);
      for(let y=max(0,my-m);y<=min(h-1,my+m);y++)for(let x=max(0,mx-m);x<=min(w-1,mx+m);x++){
        const dx=x+.5-cx,dy=y+.5-cy,q=(dx*by-bx*dy) /det,r=(tx*dy-ty*dx) /det;if(q<0||r<0||q>=W||r>=H)continue;const c=s[r|0][q|0];if(c==='.')continue;
        const i=y*w+x,id=B.id[i];if(!id)continue;const pc=this.pecas[id];if((o.em&&!o.em.includes(pc.g))||(o.so&&pc.nome!==o.so)||abs(B.z[i]-p[2])>(o.folga||7))continue;B.mat[i]=o.mats[c];
      }
    }
  }
  pinta(luz,mats,t=0){
    const{w,h,faixa,f2,linha,cor,pecas,cp,sp,ox,oy,esc}=this,{id,z,mat,nx,ny,nz,u,v}=this.base,C=prepara(luz),L=C.dir;
    const x0=max(1,this.x0-1),x1=min(w-2,this.x1+1),y0=max(1,this.y0-1),y1=min(h-2,this.y1+1);
    for(let y=y0;y<=y1;y++)for(let i=y*w+x0,e=y*w+x1;i<=e;i++){linha[i]=0;const k=id[i];if(k){const p=pecas[k];mat[i]=p.pinta?p.pinta(u[i],v[i],i,this)??p.mat:p.mat;}}
    this._decalca();const tab=C.tab(mats);
    const oc=this.ocl.map(o=>{const R=o.R,l=[0,1,2].map(k=>(R[k]*L[0]+R[3+k]*L[1]+R[6+k]*L[2]) /o.r[k]);return{...o,l,a:dot(l,l)};});
    for(const p of pecas)if(p)p.oc=oc.filter(o=>o.grupos.includes(p.g));
    for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
      const i=y*w+x;if(!id[i])continue;const m=mats[mat[i]],p=pecas[id[i]];let d=nx[i]*L[0]+ny[i]*L[1]+nz[i]*L[2],s=0;
      if(d>0&&p.oc.length){const X=(x+.5-ox) /esc,ys=(oy-y-.5) /esc,zz=z[i] /esc,Y=ys*cp+zz*sp,Z=-ys*sp+zz*cp;for(const o of p.oc){const a=X-o.p[0],b=Y-o.p[1],c=Z-o.p[2],R=o.R,q0=(R[0]*a+R[3]*b+R[6]*c) /o.r[0],q1=(R[1]*a+R[4]*b+R[7]*c) /o.r[1],q2=(R[2]*a+R[5]*b+R[8]*c) /o.r[2],B=q0*o.l[0]+q1*o.l[1]+q2*o.l[2];if(B<0&&B*B-o.a*(q0*q0+q1*q1+q2*q2-1)>0){s=1;break;}}}
      const T=m.lim||LIM;let f;
      if(m.plano)f=3;else{
        if(p.trama&&d>T[1])d+=(abs((u[i]*p.trama%1+1)%1-.5)-.25)*.3; // beira da luz em pinceladas
        f=d<T[0]?1:d<T[1]?2:d<T[2]?3:d<T[3]?4:5;if(s)f=min(f,2);
        if(p.dobras)f=max(1,f-vinco(p.dobras,u,v,id,i,w));if(p.dt)f=max(1,min(5,f+p.dt));if(m.teto&&f>m.teto)f=m.teto;
      }
      faixa[i]=f;
    }
    // pixel solto vira a média dos vizinhos da mesma peça
    for(let y=y0;y<=y1;y++)for(let i=y*w+x0,e=y*w+x1;i<=e;i++)f2[i]=faixa[i];
    for(let y=y0;y<=y1;y++)for(let i=y*w+x0,e=y*w+x1;i<=e;i++){const k=id[i];if(!k)continue;const f=f2[i];if((id[i-1]===k&&f2[i-1]===f?1:0)+(id[i+1]===k&&f2[i+1]===f?1:0)+(id[i-w]===k&&f2[i-w]===f?1:0)+(id[i+w]===k&&f2[i+w]===f?1:0)>1)continue;const g=pecas[k].g;let ig=0,n=0,sm=0;for(let q=0;q<8;q++){const j=i+V8[q]+W8[q]*w;if(id[j]&&pecas[id[j]].g===g){n++;sm+=f2[j];if(f2[j]===f)ig+=q<4?1:.5;}}if(n>2&&ig<1.5)faixa[i]=round(sm /n);}
    // linhas de dentro: quem está atrás escurece
    for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const i=y*w+x,a=id[i];if(!a)continue;const p=pecas[a];if(p.semLinha)continue;let l=0;
      for(let q=0;q<4;q++){const j=i+V8[q]+W8[q]*w,b=id[j];if(!b)continue;const dz=z[j]-z[i];if(b===a){if(dz>5)l=2;continue;}const o=pecas[b];if(o.semLinha)continue;
        if(o.g!==p.g){if(dz>1.1)l=2;else if(dz>-.2&&(q===0||q===2))l=max(l,1);}else if(o.raiz&&v[j]<o.raiz){if(dz>.6)l=max(l,1);}else if(dz>(p.forte??1.6))l=2;else if(p.li&&dz>p.li)l=max(l,1);}
      linha[i]=l;}
    const A1=C.aro,A2=C.aro2,pts=C.pontos,aro=(A,i)=>{const k=nx[i]*A.dir[0]+ny[i]*A.dir[1]+nz[i]*A.dir[2];return k>.22;},c1=A1&&u32(...A1.cor),c2=A2&&u32(...A2.cor);
    for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
      const i=y*w+x;
      if(!id[i]){let k=-1,zb=-1e9;for(let q=0;q<4;q++){const j=i+V8[q]+W8[q]*w;if(id[j]&&z[j]>zb){zb=z[j];k=j;}}if(k<0)continue;const m=mats[mat[k]];
        cor[i]=m.luz?tab[mat[k]*8+1]:A1&&aro(A1,k)?c1:A2&&aro(A2,k)?c2:tab[mat[k]*8];continue;}
      const M=mat[i],m=mats[M],p=pecas[id[i]];let f=faixa[i];
      if(m.fx)f=m.teto?min(m.teto,m.fx(nx[i],ny[i],nz[i],u[i],v[i],f,t,x,y,m)):m.fx(nx[i],ny[i],nz[i],u[i],v[i],f,t,x,y,m);
      if(linha[i]===2&&!m.luz){cor[i]=tab[M*8];continue;}if(linha[i]===1&&!m.luz)f=max(1,min(2,f-1));
      let c=tab[M*8+f];
      if(!m.luz){
        const e=(A,B)=>{const dx=A.dir[0]>0?1:-1;if(!aro(A,i))return 0;const j=i+dx;return!id[j]||!id[i-w]&&A.dir[1]>.3?2:z[i]-z[j]>8&&pecas[id[j]].g!==p.g?1:0;};
        const a=A1&&e(A1),b=!a&&A2&&e(A2);if(a===2)c=m.semAro?c:mistura(c,A1.cor,.3);else if(a)c=mistura(c,A1.cor,.7);else if(b===1)c=mistura(c,A2.cor,.6);
        for(const l of pts){const X=(x+.5-ox) /esc,ys=(oy-y-.5) /esc,zz=z[i] /esc,a=l.x-X,b=l.y-(ys*cp+zz*sp),e=l.z-(-ys*sp+zz*cp),D=sqrt(a*a+b*b+e*e),k=(a*nx[i]+b*ny[i]+e*nz[i]) /D*max(0,1-D /l.raio)*(l.forca||1.4),q=k>.6?.42:k>.32?.27:k>.12?.14:0;if(q)c=mistura(m.fx?c:tab[M*8+min(5,f+1)],l.cor,q);}
      }
      cor[i]=c;
    }
    if(this.temVidro)this._vidro(C,mats,x0,x1,y0,y1,t);
    return cor;
  }
  _vidro(C,mats,x0,x1,y0,y1,t){
    const{w,cor,pecas}=this,V=this.vidro,bz=this.base.z;for(const p of pecas)if(p?.vidro&&p.pinta)for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const i=y*w+x;if(pecas[V.id[i]]===p)V.mat[i]=p.pinta(V.u[i],V.v[i],i,this)??p.mat;}const tab=C.tab(mats);
    for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const i=y*w+x,k=V.id[i];if(!k||V.z[i]<bz[i])continue;const p=pecas[k],M=p.pinta?V.mat[i]:p.mat,m=mats[M];if(M<0)continue;
      let beira=0;for(let q=0;q<4;q++){const j=i+V8[q]+W8[q]*w;if(!V.id[j])beira=1;}
      const d=V.nx[i]*C.dir[0]+V.ny[i]*C.dir[1]+V.nz[i]*C.dir[2],fr=1-abs(V.nz[i]),risco=(x+y*2+400|0)%26,br=p.brilho!==0&&d>.25&&(risco<3||risco>4&&risco<6);
      const f=m.fx?m.fx(V.nx[i],V.ny[i],V.nz[i],V.u[i],V.v[i],3,t,x,y):d>.8?5:d>.3?4:3,c=tab[M*8+(beira?(d>.2?5:1):f)],a=beira?.9:br?.75:min(.95,(p.vidro===1?.28:p.vidro)+fr*.3),B=br?[255,255,255]:[c&255,c>>8&255,c>>16&255];
      cor[i]=cor[i]?mistura(cor[i],B,a):beira||br||fr>.35||p.vidro>.5||(x+y&1)?u32(...B):0;}
  }
}
const LIM=[-.45,.08,.54,.88];
// dobra desenhada: [u0, v0, u1, v1, barriga, força]. 
function vinco(D,U,V,id,i,w){
  let r=0;const u=U[i],v=V[i],a=id[i];
  for(const d of D){
    const alto=abs(d[3]-d[1])>abs(d[2]-d[0])*2.2,s=alto?(v-d[1]) /(d[3]-d[1]):(u-d[0]) /(d[2]-d[0]);if(s<0||s>1)continue;const k=alto?1:w;
    for(let e=1;e<3;e++){const j=i+k*(e===1?1:-1);if(id[j]!==a)continue;if(e===2&&(s<.25||s>.7))continue;
      const f=(q,p)=>alto?d[0]+(d[2]-d[0])*((p-d[1]) /(d[3]-d[1]))+(d[4]||0)*4*s*(1-s)-q:d[1]+(d[3]-d[1])*((q-d[0]) /(d[2]-d[0]))+(d[4]||0)*4*s*(1-s)-p;
      if((f(u,v)>0)!==(f(U[j],V[j])>0))r=max(r,e===1?d[5]||1:1);}
  }
  return r;
}
export const mistura=(c,b,k)=>{const r=c&255,g=c>>>8&255,a=c>>>16&255;return u32(r+(b[0]-r)*k,g+(b[1]-g)*k,a+(b[2]-a)*k);};
