// Materiais: uma cor + um tipo viram rampa, limiares de luz e efeito por pixel.
// fx(nx, ny, nz, u, v, tom, t) devolve o tom de 0 a 7.
import{rampa,hex,mist,deLch,paraLch}from'./cor.js';
const{abs,sin,floor}=Math,fixa=l=>l.map(hex);
const reflexo=(nx,ny,nz,u,v,f)=>{const k=ny*1.05+nx*-.3+.06;return k>.82?5:k>.5?4:k>.16?3:k>-.04?1:k>-.42?2:k>-.7?3:2;};
const OURO=['#5a2413','#94501c','#cd8426','#f3b53a','#ffdb6b','#fff8d2'];
export const luzes=c=>{const b=hex(c),[L,C,H]=paraLch(b);return[deLch(L*.5,C*.9,H),deLch(L*.72,C,H),deLch(L*.88,C,H),b,mist(b,[255,255,255],.45),[255,255,255]];};
export const TIPOS={
  normal:c=>({r:rampa(c)}),
  pele:c=>({r:rampa(c,{contraste:1.02}),lim:[-.7,-.22,.66,.97]}),
  cabelo:c=>({r:rampa(c,{contraste:1.12}),lim:[-.3,.2,.62,.9]}),
  brim:c=>({r:rampa(c,{contraste:1.05}),lim:[-.5,.05,.56,.97]}),
  couro:c=>({r:rampa(c,{contraste:1.35}),lim:[-.3,.28,.7,.86]}),
  cetim:c=>({r:rampa(c,{contraste:1.3}),fx:(nx,ny,nz,u,v,f)=>f<2?f:(k=>k>.9?5:k>.5?4:k>.05?3:2)(sin(nx*5-ny*3+v*4))}),
  metal:c=>({r:rampa(c,{contraste:1.5}),fx:reflexo}),
  ouro:c=>({r:c&&c!=='ouro'?rampa(c,{contraste:1.5}):fixa(OURO),fx:reflexo}),
  neon:c=>({r:luzes(c),luz:1,fx:(nx,ny,nz)=>nz>.7?4:nz>.25?3:2}),
  chapado:c=>({r:luzes(c),luz:1,fx:()=>3}),
  vidro:c=>({r:rampa(c,{contraste:1.2})}),
};
export class Mats{
  constructor(){this.l=[];this.k=new Map();}
  // cor '#rrggbb' ou lista de 6 a 8 cores; tipo de TIPOS; o = {teto: tom máximo, contraste, lim, semAro, n, nv}
  m(cor,tipo='normal',o){
    const k=cor+'|'+tipo+(o?JSON.stringify(o):'');let i=this.k.get(k);if(i!==undefined)return i;
    const m=Array.isArray(cor)?{r:fixa(cor),...(TIPOS[tipo]&&tipo!=='normal'?{...TIPOS[tipo](cor[3]),r:fixa(cor)}:{})}:(TIPOS[tipo]||TIPOS.normal)(cor);
    if(o){if(o.contraste)m.r=rampa(cor,o);Object.assign(m,o);}i=this.l.push({r:m.r,lim:m.lim,fx:m.fx,luz:m.luz,teto:m.teto,semAro:m.semAro,plano:m.plano,n:m.n,nv:m.nv})-1;this.k.set(k,i);return i;
  }
}

export{fixa};
