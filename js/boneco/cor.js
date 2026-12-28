// Cor do boneco: uma cor vira rampa de 6 tons [linha, sombra funda, sombra, base, luz, brilho] com matiz que esfria
// na sombra e esquenta na luz (OKLCH), e LUT de luz da cena.
const lin=c=>c<=.04045?c /12.92:((c+.055) /1.055)**2.4,gam=c=>c<=.0031308?c*12.92:1.055*c**(1 /2.4)-.055;
export const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
export const u32=(r,g,b)=>((255<<24)|(b<<16)|(g<<8)|r)>>>0;
export const mist=(a,b,k)=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,a[2]+(b[2]-a[2])*k];
export const paraHex=c=>'#'+c.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
export const mescla=(a,b,k)=>paraHex(mist(hex(a),hex(b),k));
export function paraLch(c){
  const r=lin(c[0] /255),g=lin(c[1] /255),b=lin(c[2] /255);
  const l=Math.cbrt(.4122214708*r+.5363325363*g+.0514459929*b),m=Math.cbrt(.2119034982*r+.6806995451*g+.1073969566*b),s=Math.cbrt(.0883024619*r+.2817188376*g+.6299787005*b);
  const A=1.9779984951*l-2.428592205*m+.4505937099*s,B=.0259040371*l+.7827717662*m-.808675766*s;
  return[.2104542553*l+.793617785*m-.0040720468*s,Math.hypot(A,B),(Math.atan2(B,A)*180 /Math.PI+360)%360];
}
export function deLch(L,C,H){
  for(let k=0;;k++){
    const a=C*Math.cos(H*Math.PI /180),b=C*Math.sin(H*Math.PI /180);
    const l=(L+.3963377774*a+.2158037573*b)**3,m=(L-.1055613458*a-.0638541728*b)**3,s=(L-.0894841775*a-1.291485548*b)**3;
    const v=[4.0767416621*l-3.3077115913*m+.2309699292*s,-1.2684380046*l+2.6097574011*m-.3413193965*s,-.0041960863*l-.7034186147*m+1.707614701*s];
    if(k>24||v.every(x=>x>=-.001&&x<=1.001))return v.map(x=>Math.round(255*Math.min(1,Math.max(0,gam(Math.max(0,x))))));
    C*=.92;
  }
}
const rumo=(h,alvo,k)=>{const d=(((alvo-h)%360+540)%360)-180;return h+Math.max(-26,Math.min(26,d*k));};
export function rampa(base,o={}){
  const b=hex(base),[L,C,H]=paraLch(b),c=o.contraste??1,frio=292,q=H>200&&H<310?0:1;
  const neg=L<.42&&C<.06?1.5:1,t=(dl,dc,k,al)=>deLch(Math.min(.985,Math.max(.13,L+dl*c)),Math.max(0,C*dc),rumo(H,al,k)),e=.45+L*.6;
  return[deLch(Math.max(.2,Math.min(.34,L*.42)),Math.min(.13,Math.max(.07,C*.8)),rumo(H,frio,.55)),t(-.25*e,1.02,.38,frio),t(-.145*e,1.06,.24,frio),b,t(.07+(1-L)*.03,.97*neg,neg>1?.1:.12*q,neg>1?285:90),t(.15+(1-L)*.06,.72*neg*neg,neg>1?.1:.06+.16*q,neg>1?285:90)];
}
// Luz da cena (contrato em docs/DIRECAO.md) -> tabela de cor por material e tom.
const norm=c=>{const m=Math.max(1,...c);return c.map(v=>v /m);};
export function prepara(luz){
  if(luz._p)return luz._p;
  const am=hex(luz.ambiente||'#b0a4e0'),ch=luz.chave||{},kc=hex(ch.cor||'#fff4e0'),an=norm(am),kn=norm(kc),fa=.66+.34*Math.max(...am) /255,fk=Math.max(.6,Math.min(1.2,ch.forca??1));
  const S=an.map(v=>(1+(v-1)*.8)*fa),K=kn.map(v=>(1+(v-1)*.72)*(.3+.7*fk)),memo=new WeakMap();
  const rot=o=>o&&{cor:hex(o.cor),dir:unit(o.dir||[1,.3,-.3]),forca:o.forca??1};
  const p={dir:unit(ch.dir||[-.55,.72,.6]),aro:rot(luz.aro),aro2:rot(luz.aro2),pontos:(luz.pontos||[]).map(q=>({...q,cor:hex(q.cor)})),tab(m){
    let g=memo.get(m);if(g&&g.length===m.length*8)return g;g=new Uint32Array(m.length*8);memo.set(m,g);
    m.forEach((a,i)=>a.r.forEach((c,f)=>{const k=[.1,.08,.3,.8,1,1.06,1,1][f],n=a.luz?[1,1,1]:[0,1,2].map(j=>S[j]+(K[j]-S[j])*k);g[i*8+f]=u32(Math.min(255,c[0]*n[0]),Math.min(255,c[1]*n[1]),Math.min(255,c[2]*n[2]));}));
    return g;
  }};
  Object.defineProperty(luz,'_p',{value:p,enumerable:false});return p;
}
export const unit=a=>{const l=Math.hypot(...a)||1;return a.map(v=>v /l);};
export const ESTUDIO={ambiente:'#a99be0',chave:{cor:'#fff3e2',dir:[-.55,.72,.6],forca:1},aro:{cor:'#ffcf4a',dir:[.9,.3,-.25]}};
