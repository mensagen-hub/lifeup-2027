





export const MAX = 12, TIPOS = ['', 'folha', 'pano', 'flutua', 'agua', 'queda', 'vapor', 'luz', 'nuvem', 'passa', 'vagalume', 'pulo'];
const PASSO = [0, 1.15, 1.0, .55, 1, 1, .17, 1.7, .012, .045, .5, 1];     
export class Ambiente {
  constructor() { this.t = 0; this.fixas = []; this.z = []; this.n = 0; this.dado = new Float32Array(MAX * 8); }
   
  mora(vida = [], coisas = []) { this.coisas = coisas; this.fixas = vida.slice(0, MAX - 1).map(([tipo, x, y, l, a, f = 1, id], i) => ({ k: TIPOS.indexOf(tipo), c: [(x + l / 2) / 100, (y + a / 2) / 100, l / 200, a / 200], f, id, fase: i * 2.4 + (tipo === 'nuvem' ? .38 - i * 2.05 : 0), sopro: 0 })); this.z = [...this.fixas]; this.arruma(); }
   
  toca(id) { const l = this.z.filter(z => z.id === id && z.k < 4); if (l.length) for (const z of l) z.sopro = 1; else { const c = this.coisas?.find(c => c.id === id); if (!c || this.z.length >= MAX) return; const [x, y, w, h] = c.em; this.z.push({ k: 11, c: [(x + w / 2) / 100, (y + h / 2) / 100, w / 200 * 1.15, h / 200 * 1.1], f: 0, fase: 0, sopro: 1 }); } this.arruma(); }
   
  passo(dt) { this.t += dt; let mexe = false; for (const z of this.z) if (z.sopro) { z.sopro = z.sopro < .02 ? 0 : z.sopro * Math.exp(-dt * (z.k === 11 ? 5.5 : 2.2)); mexe = true; } if (this.z.length > this.fixas.length) this.z = this.z.filter(z => z.k !== 11 || z.sopro); this.arruma(); return mexe; }
  arruma() { const d = this.dado; this.n = this.z.length; this.z.forEach((z, i) => d.set([...z.c, z.k, z.k === 11 ? z.sopro : z.f * (1 + z.sopro * 2.6), (this.t * PASSO[z.k] + z.fase) % 6283, z.sopro], i * 8)); }
}
export const GLSL = `uniform int uNz; uniform vec4 uZ[${MAX * 2}]; uniform float uNo; // zonas; uNo = quanto é noite
float amb_n(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*4375.5); }
float amb_gota(vec2 d,vec2 r){ d/=r; return smoothstep(1.,.15,dot(d,d)); }
// q = onde ler o fundo (muda), pi = quanto a luminária respira, ag = brilho de água, so = por cima (premultiplicado), at = por trás
void ambiente(inout vec2 q,out float pi,out float ag,out vec4 so,out vec4 at){ pi=1.; ag=0.; so=at=vec4(0.); vec2 o=q,m=vec2(0.);
  for(int i=0;i<uNz;i++){ vec4 A=uZ[i*2],B=uZ[i*2+1]; vec2 d=(o-A.xy)/A.zw; if(max(abs(d.x),abs(d.y))>1.) continue; int k=int(B.x); float f=B.y,t=B.z;
    if(k<4){ float s=sin(t)*.72+sin(t*1.71+1.3)*.28, b=smoothstep(1.,.55,abs(d.x))*smoothstep(1.,.86,abs(d.y));
      if(k==1){ float h=(1.-d.y)*.5; m+=vec2(.0085*h*h*(s+.35*sin(t*2.3+d.x*2.5-d.y)),.0022*h*sin(t*1.4+d.x*3.))*f*b; }
      else if(k==2){ float h=(1.+d.y)*.5; m.x+=.0090*h*h*(s+.3*sin(t*1.9+d.y*2.))*f*b; }
      else m+=vec2(.0022*sin(t*.63+.8),.0085*s)*f*smoothstep(1.,.62,length(d)); }
    else if(k==4){ vec2 p=(o-A.xy)*vec2(95.,170.); float s=sin(p.x+t*1.1+1.5*sin(p.y*.55+t*.6))+sin(p.y*1.2-t*.9+1.7*sin(p.x*.6-t*.5)); ag+=smoothstep(1.15,1.9,s)*.55*f*smoothstep(1.,.8,length(d*d)); vec3 z=textureLod(uL1,o,0.).rgb; z*=z; m+=vec2(.0010*sin(p.y*.8+t*1.7),0.)*f*smoothstep(1.,.8,length(d*d))*smoothstep(.015,.09,min(z.b,z.g)-z.r); }
    else if(k==5){ vec2 p=vec2(d.x*4.2,o.y*38.-t*5.2); ag+=smoothstep(.25,.95,sin(p.x*2.6+sin(p.y*.35)*.7)*sin(p.y+2.*sin(p.x*1.9)))*.60*f; }
    else if(k==6){ float h=(1.-d.y)*.5; for(int j=0;j<2;j++){ float e=float(j),c=(.30*h+.05)*sin(h*5.6-t*7.+e*2.7)+.12*h+(e-.5)*.10*h,w=mix(.13,.44,h)*(1.-.3*e),z=(d.x-c)/w; float a=exp(-z*z*1.9)*smoothstep(0.,.16,h)*pow(1.-h,1.5)*(.62+.38*sin(h*7.-t*9.+e*2.2))*smoothstep(1.,.55,abs(d.x))*.40*f; so.a+=a*(1.-so.a); } }
    else if(k==7) pi+=f*(.16*sin(t)+.08*sin(t*2.7+1.))*smoothstep(1.,.2,length(d));
    else if(k==8){ float u=fract(t*1.5),L=A.w*1.30,w=0.,l=0.; bool ceu=A.z>.28; float x=ceu?(mix(max(.012,A.x-A.z)+L,min(.988,A.x+A.z)-L,u)-A.x)/A.z:fract(t)*2.6-1.3, some=ceu?smoothstep(0.,.17,u)*smoothstep(1.,.83,u):smoothstep(1.,.90,abs(d.x))*smoothstep(1.25,.70,abs(x))*smoothstep(.01,.09,o.x)*smoothstep(.99,.91,o.x); vec2 c=d-vec2(x,sin(t*40.)*.05); c.x*=A.z/A.w; if(abs(c.x)>1.3||abs(c.y)>.88) continue; for(int j=0;j<5;j++){ vec4 P=j==0?vec4(.02,-.14,.74,.70):j==1?vec4(-.66,.20,.50,.42):j==2?vec4(.72,.16,.56,.48):j==3?vec4(-.30,.24,.56,.42):vec4(.36,.30,.56,.36); vec2 e=(c-P.xy)/P.zw; float h=1.-dot(e,e); if(h>0.){ h=sqrt(h); float y=clamp(.52-e.x*.22-e.y*.50,0.,1.); l=mix(l,y,smoothstep(-.12,.12,h-w)*step(.001,h)); w=max(w,h); } } at=max(at,vec4(0.,0.,l,smoothstep(.0,.30,w)*.94*f*some)); }
    else if(k==9){ for(int j=0;j<2;j++){ float e=float(j),x=fract(t*(1.-.3*e)+e*.47)*2.4-1.2; if(e>.5) x=-x; float a=amb_gota((d-vec2(x,e*.7-.35))*A.zw,vec2(.0068,.0038)); at.r=max(at.r,a*f); at.g=max(at.g,a*e*f); at.a=max(at.a,a*f); } }
    else if(k==10){ if(uNo<.02) continue; for(int j=0;j<5;j++){ float e=float(j),u=amb_n(vec2(e,3.)); vec2 c=vec2(sin(t*(.5+u*.4)+e*2.4),sin(t*(.7+u*.3)+e*4.1))*.42+vec2(amb_n(vec2(e,1.))-.5,amb_n(vec2(e,2.))-.5)*.95; vec2 z=(d-c)*A.zw; float l=length(z*vec2(1.,1.1)); if(l>.034) continue; float a=(exp(-l*l*70000.)+.38*exp(-l*l*4200.)*smoothstep(.034,.02,l))*(.35+.65*sin(t*(2.+u)+e*2.)*sin(t*(2.+u)+e*2.))*uNo*f; so.rgb+=vec3(1.,.86,.36)*a; } }
    else { float h=(1.-d.y)*.5,w=smoothstep(1.,.72,abs(d.x))*smoothstep(1.,.80,-d.y); float e=f*sin((1.-f)*9.+1.2)*.055; m+=vec2(d.x*A.z*e*.8,h*A.w*2.*e)*w; } }
  q=o+m; }
`;
