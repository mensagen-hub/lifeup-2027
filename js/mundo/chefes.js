// Os doze chefes do mês. Vilões do cotidiano, 184x160, pés em (92, 146), luz das seis vindo da direita.
// chefe(id, anim, quadro) -> imagem. Tudo é vetor até a última hora: gira e estica sem borrar.
import { mistura, borda, une, MAT, TINTA } from './tela.js';
import { Mesa, olho, boca, mao, traco2, gota, zz, estrela, txt, letrona, PRETO, PAPEL, OUROM } from './categorias.js';

const {sin,cos,PI,abs,round,max,min}=Math,V=(a,b,k)=>a+(b-a)*k,OURO = '#ffcf4a', CLARO = '#fff6ea';
const {mar:MAR,uva:UVA,brasa:BRASA,giz:GIZ,sol:SOL,ceu:CEU,pau:PAU,folha:FOLHA,barro:BARRO,creme:CREME,rosa:ROSA,lata:LATA,caramelo:CARA}=MAT;
// braço em curva do ombro até a mão; b = quanto dobra
const braco=(o,R,[a,b],[c,d],k=6,r=4,e={})=>{const L=Math.hypot(c-a,d-b)||1;return o.tubo(R,[[a,b],[(a+c)/2-(d-b)/L*k,(b+d)/2+(c-a)/L*k],[c,d]],r,r*.86,{s:2,l:1,...e});};
const sapato=(o,R,x,y,s=-1,w=12)=>{o.p(R,[[x-s*4,y-8,1],[x+s*3,y-8],[x+s*w*.7,y-5],[x+s*w,y-1],[x+s*w,y+1,1],[x-s*5,y+1,1]],{s:2,l:1});o.r(TINTA,min(x-s*5,x+s*w),y,w+5,1.6);};
const impacto=(o,x,y,r,c=OURO)=>{const p=k=>Array.from({length:16},(_,i)=>{const R=(i&1?r*.5:r*(i%4?.85:1.15))*k;return [x+sin(i*PI/8+.2)*R,y-cos(i*PI/8+.2)*R];});o.f(TINTA,p(1.16),0,1).f(c,p(1),0,1).f('#ffffff', p(.55),0,1);};
const FUMO={k:'#7a68a8', z:'#a99ad0', s:'#c9bdea', b:'#f2ecff', l:'#ffffff', h:'#ffffff'},nuvem=(o,x,y,r,k,g=0)=>{ // cheia (k < .5) é uma massa só; depois vira bolinhas
  if (r<9){for (const [a,b,c] of k>.55?[[-.8,.3,.45],[.7,-.2,.5],[.1,-1,.3]]:[[-.6,.2,.7],[.6,.1,.75],[0,-.45,.8]]) o.e(FUMO,x+a*r,y+b*r,r*c,r*c*.9,{c:0,s:1,l:1});return;}
  const m=[];for (let i=0;i<7;i++){const a=i*.9+g,d=r*(.6+k*.8),R=max(1.6,r*(.52+(i*5+g*3)%3*.08-k*.5));m.push([x+cos(a)*d,y+sin(a)*d*.7,R]);}
  if (k<.5) o.faz(FUMO,une(o.oval(x,y,r*.8,r*.65),...m.map(([a,b,c])=>o.oval(a,b,c))),{c:0,s:4,l:2,d:[[[x-r*.5,y+r*.1],[x-r*.1,y+r*.35],[x+r*.3,y+r*.1]]]});else for (const [a,b,c] of m) o.e(FUMO,a,b,c,c,{c:0,s:1,l:1});};
const confete=(o,q,n=22,y1=90)=>{const M=o.M;o.solto=()=>{o.M=M;for (let i=0;i<n;i++){const [x,y]=o.q([6+(i*47)%118,4+((i*31+q*5)%y1)]);o.t.ret(x,y,i%2?2:3,i%2?3:2,['#fb5b52', OURO,'#25aeaa','#f07cb4','#8f6cc4', CLARO][i%6]);}};};
// os dois olhos: [x, y, rx, ry, inclinação, íris]; com dor viram xis
const par=(o,P,E,...l)=>{for (const [x,y,a,b,inc,r=E.r] of l) P.dor>.5?olho(o,x,y,a-1,a-1,{t:'x'}):olho(o,x,y,a,b,{...E,inc,r});};
const quique=q=>[0,0,0,0,-7,-2,0,0][q];

/* ---------- os doze ---------- */
const D={
  // papel comprido de topete enrolado, código de barras no lugar dos dentes e um carimbo do tamanho da raiva
  boleto(o,P){
    const {r,atk,dor,q}=P;
    if (P.anim ==='derrota' && q>3){ // bolinha de papel paga; a segunda via chora atrás
      const s=q%2;o.com({x:98,y:116,dy:-s},()=>{o.p(PAPEL,[[86,82,1],[104,80,1],[110,84],[109,112,1],[105,109,1],[101,113,1],[97,109,1],[93,113,1],[89,109,1],[86,112,1]],{s:3});o.r('#fb5b52', 88,84,20,4);txt(o,'2ª', 93,90,'#cc3450');olho(o,93,99,4,3,{t:'feliz'});olho(o,103,99,4,3,{t:'feliz'});boca(o,98,105,4,5,{c:-2,d:'', ln:0});});gota(o,87,98+s*5,2);gota(o,110,102-s*3,2);
      o.com({x:50,y:116,dy:quique(q)},()=>{o.p(PAPEL,[[22,96,1],[28,80,1],[38,74],[50,70,1],[62,74,1],[74,78],[82,92,1],[80,106,1],[70,116],[40,117],[26,110,1]],{s:8,z:4,l:4,d:[[[28,80],[40,88],[36,100]],[[50,70],[54,80],[68,82]],[[82,92],[70,96],[72,108]],[[26,110],[38,106],[44,116]]]});
        olho(o,42,92,8,8,{t:'espiral', g:q*1.5,i:'#cc3450'});olho(o,63,92,7,8,{t:'espiral', g:q*1.5,i:'#cc3450'});traco2(o,TINTA,[[42,108],[47,105],[52,108],[57,105],[62,108]]);
        o.com({x:48,y:78,a:-.22},()=>{o.p({...FOLHA,b:'#ffffff', s:'#e0f6d0', l:'#ffffff', k:'#1f7a5a'},[[26,62],[74,62],[74,79],[26,79]],{reta:1,s:0,l:0});o.r('#1f8a66', 28,64,44,1).r('#1f8a66', 28,76,44,1);});for (const [i,c] of [...'PAGO'].entries()) txt(o,c,32+i*9,72-i*2,'#1f8a66', {forte:1});});return;
    }
    const cai=P.anim ==='derrota'? q:0,bate=max(0,atk),sobe=max(0,-atk);
    for (const s of [-1,1]){o.tubo(PRETO,[[64+s*13,94],[64+s*14,104],[64+s*14,111]],3.4,3);sapato(o,BRASA,64+s*14,115,s<0?-1:1,13);}
    o.com({x:64,y:98,a:-.04+sobe*.11-bate*.12+dor*.1,sx:1-cai*.05,sy:1+r*.012-cai*.13},()=>{
      const X=V(105,30,bate)+sobe*2,Y=V(40+r,82,bate)-sobe*6,carimbo=()=>{braco(o,PRETO,bate?[84,72]:[87,66],[X,Y+4],bate?-5:-5,4.6);o.e(GIZ,X,Y+4,5,5,{s:1});o.com({x:X,y:Y,a:.12+r*.03+sobe*.3-bate*3.1,dx:X-104,dy:Y-38,x:104,y:38},()=>{o.tubo(PAU,[[106,44],[106,22]],3.6,4.4,{s:2});o.e(PAU,106,46,6,5.4,{h:1});o.p(PAU,[[90,14,1],[122,14,1],[119,23],[93,23]],{s:3,l:2});o.p(BRASA,[[88,6,1],[124,6,1],[124,14,1],[88,14,1]],{reta:1,s:2});mao(o,GIZ,104,38,7,0,.1);});};
      if (!bate) carimbo();
      o.p(PAPEL,[[38,24,1],[90,20,1],[92,48],[89,74],[93,99,1],[88,95,1],[83,100,1],[78,95,1],[73,101,1],[68,96,1],[63,101,1],[58,96,1],[53,101,1],[48,96,1],[43,101,1],[38,96,1],[34,100,1],[38,74],[35,48]],{s:7,l:3,z:3});
      // topete: a folha enrola para a frente
      o.p(PAPEL,[[34,31],[30,22],[33,13],[38,11,1],[90,3,1],[98,8],[98,18],[92,23,1],[38,31,1]],{s:6,z:3,l:3});o.e({...PAPEL,b:'#d3c0de', s:'#a98fc0'},91,13,8,10,{s:3,l:2,c:0});o.l(PAPEL.k,[[92,12],[95,9],[97,13],[92,18],[87,13],[90,6],[97,5]]);o.l(PAPEL.z,[[39,17],[58,13],[78,10]]).l(PAPEL.z,[[39,23],[58,19],[78,16]]);
      const E={i:'#fb5b52', R:PAPEL,r:4,v:[-2+P.olhar*2,1],cima:P.pisca||.36,baixo:.12};
      if (dor>.5||cai) for (const [x,y] of [[51,43],[76,42]]) olho(o,x,y,8,8,{t:cai>1 ?'espiral':'x', g:q});else {olho(o,51,43,9,8,{...E,inc:.4});olho(o,76,42,9,8,{...E,inc:-.4});}
      const u=dor*5+sobe*2;o.tubo(PRETO,[[40,32-u],[52,34-u],[60,39-u*1.8]],2,2.8,{s:0,l:1,c:0});o.tubo(PRETO,[[89,30-u],[76,33-u],[67,38-u*1.8]],2,2.8,{s:0,l:1,c:0});
      const ab=dor||bate||P.ri?1:0,m=o.forma([[42,57-ab,1],[63,61-ab*3],[86,54-ab,1],[83,69+ab*3],[63,75+ab*4],[45,70+ab*3]]);o.t.pinta(m,CLARO);[2,1,1,3,1,1,3,1,1,2,1,3,2,1,1,1,3,1,1].reduce((x,w,i)=>{o.r(TINTA,x,48,w,34,m);return x+w+(i%4===1?2:1.15);},43);if (ab) o.b('#4a0f3c', 63,67,17,5,m).b('#ff6f86', 64,71,9,3,m);o.t.pinta(borda(m,o.w),TINTA);
      o.r('#d3c0de', 43,81,15,1).r('#d3c0de', 43,84,13,1).r('#d3c0de', 43,87,14,1).r('#fb5b52', 71,79,17,10).r('#ffb0a0', 71,79,17,1);txt(o,'R$', 74,81,'#ffffff', {forte:1});
      o.p(BRASA,[[60,75,1],[68,75,1],[66,80],[70,93],[64,99,1],[58,93],[61,80]],{s:2,l:1});
      const hy=52+r-sobe*6;braco(o,PRETO,[38,68],[17,hy+7],-7,4.6);o.e(GIZ,17,hy+6,5,4,{s:1});mao(o,GIZ,16,hy,6.4,dor?1:2,-.5-sobe*.3+(P.ri?sin(q*1.6)*.3:0));if (bate) carimbo();
    });
    if (bate>.6) for (const [x,y,a] of [[4,104,-.9],[-2,113,-1.5],[52,101,.8],[57,112,1.4]]) o.f(TINTA,[[x-3,y-3],[x+sin(a)*14,y-cos(a)*14,1],[x+4,y+3]],0,1).f(OURO,[[x-1,y-1],[x+sin(a)*11,y-cos(a)*11,1],[x+2,y+2]],0,1);
  },
  // manto, coroa torta, cetro de clipe e a caneca que nunca esvazia. A cabeça é a folhinha: SEG
  segunda(o,P){
    const {r,atk,dor,q}=P,bate=max(0,atk),sobe=max(0,-atk),M={k:'#1c2050', z:'#2b2f74', s:'#3c48a0', b:'#5570cc', l:'#86a6ee', h:'#cde3f8'},fim=P.anim ==='derrota' && q>3;
    const coroa=(x,y,a)=>o.com({x:62,y:18,a,dx:x-62,dy:y-18},()=>{o.p(OUROM,[[42,19,1],[38,3,1],[48,10,1],[53,-3,1],[61,7,1],[70,-4,1],[75,9,1],[86,2,1],[82,19,1],[62,22]],{s:3,l:2});for (const [X,Y,c] of [[38,3,'#fb5b52'],[53,-3,'#25aeaa'],[70,-4,'#fb5b52'],[86,2,'#25aeaa']]) o.b(TINTA,X,Y,3.2,3.2).b(c,X,Y,2.2,2.2).r('#ffffff', X,Y-1.5,1.3,1.3);o.r('#a8502f', 44,15,36,1);});
    const caneca=(x,y,a,cheia)=>o.com({x:20,y:60,a,dx:x-20,dy:y-60},()=>{o.tubo(GIZ,[[10,54],[1,55],[2,66],[11,67]],2.4,2.4,{s:1});o.p(GIZ,[[8,46,1],[32,46,1],[31,70],[27,74],[13,74],[9,70]],{s:5,l:3});o.b(TINTA,20,46,13,3.4).b(cheia ?'#7a4a34':'#bda3cb', 20,46,11.5,2.3);if (cheia) o.b('#c67c5c', 22,45.6,6,1.1);o.f('#fb5b52', [[20,56],[24,53],[27,57],[20,66,1],[13,57],[16,53]]);});
    const cabeca=(dia,cara)=>{
      o.p({...PAPEL,b:'#c9b4dc', s:'#a98fc0'},[[84,20,1],[91,25,1],[92,61,1],[86,67,1]],{reta:1,s:0});o.p(PAPEL,[[36,22,1],[86,19,1],[87,67,1],[70,66,1],[40,69,1]],{reta:1,s:4,l:2});const R={...BRASA};o.p(R,[[35,19,1],[87,16,1],[87,39,1],[36,42,1]],{reta:1,s:3,l:2,c:1});letrona(o,dia,41,dia ==='SEG'? 26:28,'#97214a', {forte:1});letrona(o,dia,41,dia ==='SEG'? 25:27,'#fff6ea', {forte:1});
      for (const x of dia ==='SEG'? [45,61,77]:[43,80]) o.tubo(LATA,[[x,21],[x-1,13],[x+3,13]],1.8,1.8,{s:1,c:0});cara();
    };
    if (fim){ // virou sábado: o império desmancha feliz
      const j=quique(q);o.com({x:64,y:116,dy:j*.5},()=>{o.p(M,[[16,116],[20,104],[34,96],[44,86],[66,82],[88,88],[98,98],[112,106],[116,116],[64,118]],{s:6,z:3,l:4,d:[[[44,88],[40,104],[32,114]],[[84,88],[90,102],[98,114]]]});o.tubo(GIZ,[[18,114],[40,108],[64,111],[90,108],[114,114]],4.5,4.5,{s:2});for (const x of [26,40,54,70,86,100]) o.r(TINTA,x,109+abs(x-64)*.06,2,3);});
      o.com({x:64,y:70,a:.1+sin(q*2)*.06,dy:24+j,dx:0},()=>{cabeca('SÁB', ()=>{olho(o,51,49,6,7,{t:'feliz'});olho(o,75,48,6,7,{t:'feliz'});boca(o,63,55,12,10,{c:3,n:5,a:3});o.b('#ff9f9a', 44,56,3.4,2).b('#ff9f9a', 81,55,3.4,2);});o.p(MAR,[[52,16,1],[62,-8,1],[74,15,1]],{s:3,L:[[[60,-4],[66,4],[64,8],[57,4]],[[56,12],[70,8],[72,14],[56,17]]]});o.b(TINTA,62,-8,4,4).b(OURO,62,-8,3,3);});coroa(104,104,.9);caneca(12,102,-1.4,0);confete(o,q,30,100);return;
    }
    const cai=P.anim ==='derrota'? q:0;
    // cetro
    const S=()=>o.com({x:104,y:70,a:.1+r*.02-bate*.1+dor*.3},()=>{o.tubo(OUROM,[[104,112],[104,40]],2.4,2.4,{s:1});const c=[[100,38],[100,16],[104,10],[109,10],[113,16],[113,34],[110,39],[106,38],[104,34],[104,20],[108,17],[109,21],[109,32]];o.tubo(OUROM,c,2,2,{s:1,l:1});});
    S();
    o.p(M,[[42,66],[64,62],[86,66],[98,84],[108,116,1],[84,113],[64,117],[42,113],[16,116,1],[28,86]],{s:8,z:4,l:5,d:[[[40,78],[34,96],[30,112]],[[88,78],[94,96],[98,112]]]});
    // forro e terno por baixo do manto
    o.p(PRETO,[[52,66,1],[76,66,1],[82,115,1],[46,115,1]],{s:3,l:0,c:0});o.p(GIZ,[[56,66,1],[72,66,1],[64,88,1]],{s:2,c:0});o.p(BRASA,[[61,70,1],[67,70,1],[66,74],[69,90],[64,96,1],[59,90],[62,74]],{s:2});o.f('#ffffff', [[70,90],[80,90],[80,104],[70,104]],0,1).r('#25aeaa', 72,92,4,5).r('#8a6aa0', 72,99,7,1).r('#8a6aa0', 72,101,5,1).l(OURO,[[68,68],[73,80],[75,90]]);
    for (const s of [-1,1]) sapato(o,PRETO,64+s*9,116,s,10);
    // arminho
    for (const s of [-1,1]){o.tubo(GIZ,[[64+s*8,68],[64+s*13,84],[64+s*18,114]],4.6,5,{s:2});for (let i=0;i<4;i++) o.r(TINTA,63+s*(10+i*2.6),76+i*10,2,4);}
    o.tubo(GIZ,[[34,74],[46,68],[64,72],[82,68],[94,74]],7,7,{s:3});for (const [x,y] of [[36,71],[44,74],[54,69],[72,73],[82,67],[90,74]]) o.r(TINTA,x,y,2,4);
    o.com({x:64,y:66,a:-.03-sobe*.06+dor*.12-bate*.06,dy:r*.8+cai*2},()=>{cabeca('SEG', ()=>o.com({dy:2},()=>{
      const E={i:'#5570cc', R:{...PAPEL,b:'#d9c6ea', l:'#efe2f6', s:'#b8a0d0'},v:[-1.5+P.olhar*2,.5],cima:P.pisca||(sobe?.5:.42),baixo:.1};par(o,P,E,[50,49,7.6,6.4,.2],[75,48,7.6,6.4,-.2]);
      o.tubo(PRETO,[[40,42-dor*3],[50,41-dor*3],[58,45-dor*6]],1.6,2.2,{s:0,l:0,c:0});o.tubo(PRETO,[[85,41-dor*3],[75,40-dor*3],[67,44-dor*6]],1.6,2.2,{s:0,l:0,c:0});
      if (dor||bate||P.ri) boca(o,63,58,11,9,{c:dor?-2:1,n:6,a:3});else boca(o,62,60,12,5,{c:-2.5,n:6,a:5,ln:0});
    }));coroa(62+dor*5,14-dor*6,.09+dor*.3);});
    // braços: a caneca vai e volta
    const mx=V(20,22,bate)+sobe*10,my=V(72+r,92,bate)-sobe*16,a=-bate*1.7+sobe*.5;mao(o,GIZ,104,74+r,6.6,0,.1);o.tubo(M,[[88,76],[96,84],[103,80+r]],6,5.6,{s:2});o.tubo(GIZ,[[101,80+r],[105,79+r]],4,4,{s:1,c:0});
    o.tubo(M,[[40,78],[32,86-sobe*6],[mx+14,my+10]],6.4,5.8,{s:2});o.e(GIZ,mx+10,my+8,5,5,{s:2});caneca(mx,my-4,a,bate<.5);mao(o,GIZ,mx+6,my+3,6.4,0,-.2);
    if (!bate&&!dor) for (const [x,k] of [[14,0],[22,1]]) o.l('#ffffff', [0,1,2,3,4].map(i=>[x+mx-20+sin(i*1.3+P.t+k)*1.8,my-23-i*3.4]));
    if (bate>.25){const k=1-bate,C={k:'#4b1f3c', z:'#5e3030', s:'#7a4a34', b:'#a4683e', l:'#d99a5c', h:'#ffffff'},h=bate*15;o.p(C,[[-6,117,1],[-5,112-h*.3],[-7,104-h*.5,1],[1,110-h*.4],[2,98-h*.8,1],[9,108-h*.4],[14,104-h*.9,1],[19,108-h*.3],[28,104-h*.5,1],[30,110],[38,108-h*.2,1],[42,117,1]],{s:3,l:2});for (const [x,y,z] of [[-4,90,3],[8,82,2.2],[24,86,2.6]]) o.e(C,x,y-h*.5+12+k*20,z,z,{s:1,c:0});}
  },
  // o carrinho é a boca, as caixas são a cabeça, a língua termina em etiqueta de desconto
  carrinho(o,P){
    const {r,atk,dor,q}=P,bate=max(0,atk),sobe=max(0,-atk),K=CARA,fim=P.anim ==='derrota' && q>3;
    const roda=(x,y,g=0)=>{o.e(PRETO,x,y,7.5,7.5,{s:2});o.e(LATA,x,y,4,4,{s:1,c:0});for (let i=0;i<3;i++) o.l(TINTA,[[x-cos(g+i*1.05)*3,y-sin(g+i*1.05)*3],[x+cos(g+i*1.05)*3,y+sin(g+i*1.05)*3]]);};
    const caixa=(cara,ab)=>{ // caixa principal com abas de papelão que fazem de orelha
      o.p(K,[[24,20,1],[10,12,1],[12,5,1],[32,12,1]],{s:3});o.p(K,[[76,12,1],[92,2,1],[97,8,1],[82,20,1]],{s:3});o.p({...K,b:'#ffc777', l:'#ffe7b0', s:'#ee9f4c'},[[24,20,1],[40,13,1],[84,12,1],[76,20,1]],{reta:1,s:0});o.p({...K,b:'#c56a35', s:'#94452f'},[[76,20,1],[84,12,1],[86,40,1],[77,50,1]],{reta:1,s:0,l:2});o.p(K,[[22,20,1],[77,19,1],[78,51,1],[25,52,1]],{reta:1,s:6,l:3});
      o.r('#ffe7b0', 45,20,9,9).r('#ffc777', 45,27,9,2);cara();
    };
    const cesto=()=>{ // grade
      o.p({...MAT.lata,b:'#8f7cc0', s:'#6b5596', l:'#b6b2dc'},[[12,60,1],[104,54,1],[92,90,1],[28,92,1]],{reta:1,s:6,z:3,l:3});const m=o.forma([[15,63],[100,58],[90,87],[30,89]],1);o.t.pinta(m,'#3a1f66');for (let i=0;i<11;i++){const a=12+i*9.2,b=28+i*6.4;for (const [c,d] of [['#6b5596', 1],['#dedcf4', 0]]) o.l(c,[[a+d,60-i*.5],[b+d,90]],m);} for (const y of [69,77,85]) o.l('#6b5596', [[14,y+1],[104,y-3]],m).l('#dedcf4', [[14,y],[104,y-4]],m);
      o.tubo(BRASA,[[10,59],[104,53]],3,3,{s:1});o.p(SOL,[[62,66,1],[88,64,1],[87,80,1],[63,82,1]],{reta:1,s:2});txt(o,'-90%', 64,69,'#97214a');
    };
    const dentes=(y0,y1,x0,x1,n,h)=>{for (let i=0;i<n;i++){const a=V(x0,x1,i/n),b=V(x0,x1,(i+1)/n),ya=V(y0,y1,i/n),yb=V(y0,y1,(i+1)/n),H=i%2?h*.7:h;o.p(PAPEL,[[a,ya,1],[b,yb,1],[(a+b)/2,(ya+yb)/2+H,1]],{reta:1,s:1,l:1,c:0,k:TINTA});}};
    const pes=g=>{for (const [x,y] of [[36,108],[88,108]]){o.tubo(LATA,[[x+4,97],[x,y-3]],2.6,2.2,{s:1});roda(x,y,g);}};
    if (fim){ // capotou; as compras fugiram e a etiqueta virou bandeira branca
      const g=q*.9;o.com({x:78,y:80,a:2.86,dy:12,dx:2,sx:.86,sy:.86},()=>{o.tubo(BRASA,[[100,56],[112,44],[118,42]],3,3,{s:1});cesto();for (const [x,y] of [[36,106],[84,106]]){o.tubo(LATA,[[x+4,90],[x,y-3]],2.6,2.2,{s:1});roda(x,y,g);}});
      o.com({x:46,y:100,a:-.12,dy:quique(q)*.6},()=>o.com({x:50,y:50,sx:.9,sy:.9,dx:-10,dy:62},()=>caixa(()=>{olho(o,40,32,8,8,{v:[3,2],r:3,i:'#fb5b52'});olho(o,62,32,9,9,{v:[-3,2],r:3,i:'#fb5b52'});traco2(o,TINTA,[[42,47],[47,44],[52,46],[57,43],[62,46]]);})));
      o.p(ROSA,[[104,104,1],[122,102,1],[122,116,1],[105,116,1]],{reta:1,s:3});o.r(OURO,111,103,4,13);o.e(BARRO,6,110,7,6.4,{s:2});o.l(FOLHA.b,[[6,104],[9,100]]);for (let i=0;i<3;i++) estrela(o,28+cos(q*.8+i*2.1)*26+8,52+sin(q*.8+i*2.1)*6,4);return;
    }
    const ab=P.ri?.3+abs(sin(q*.8))*.5:max(.18+r*.03,bate*1.1,dor*.8)-sobe*.1,vx=-bate*6+sobe*5;
    o.com({x:64,y:108,dx:vx,a:-bate*.06+sobe*.06},()=>{
      for (const [x,y] of [[50,103],[98,102]]){o.tubo(LATA,[[x+2,92],[x,y-3]],2.2,2,{s:1});o.e(PRETO,x,y,6,6,{s:2});}
      o.tubo(BRASA,[[100,58],[110,40],[114,36]],3.4,3.4,{s:1});o.tubo(BRASA,[[106,33],[122,40]],4,4,{s:2});
      // goela
      o.f('#3a0a38', [[16,60,1],[24,46-ab*16],[80,36-ab*4],[98,56,1],[60,66]]);
      o.com({x:88,y:52,a:ab*.36,dy:-2-r*.6},()=>{
        o.p(MAR,[[74,16,1],[102,17,1],[101,50,1],[74,52,1]],{reta:1,s:4,l:3});o.r(OURO,86,17,5,34).r('#fff6bf', 89,17,1,34);o.p(OUROM,[[88,16],[80,6],[76,13],[88,17],[101,12],[96,5]],{s:2});
        caixa(()=>{
          const E={i:'#fb5b52', R:K,r:4.4,v:[-3+P.olhar*3-bate,1],cima:P.pisca||.2,baixo:0};par(o,P,E,[37,33,9,9,.35],[62,32,11,10.5,-.35,5]);
          o.tubo(K,[[26,22-dor*4],[36,23-dor*4],[45,28-dor*8]],2.6,3,{s:1,c:0});o.tubo(K,[[74,19-dor*4],[62,21-dor*4],[52,27-dor*8]],2.6,3,{s:1,c:0});
        });dentes(51,50,25,78,7,9+bate*3);
      });
      // língua com etiqueta
      const lx=V(8,2,bate),ly=V(84+r*2,70,bate);o.tubo({...BRASA,b:'#ff6f86', l:'#ffacb0', s:'#c22d58'},[[62,58],[36,50-bate*4],[16,57-bate*4],[lx+2,ly-12]],7,6,{s:3,l:2});o.com({x:lx,y:ly,a:-bate*.5+sin(P.t)*.08},()=>{o.p(SOL,[[lx-7,ly-6,1],[lx,ly-13,1],[lx+9,ly-6,1],[lx+9,ly+15,1],[lx-7,ly+15,1]],{reta:1,s:2,l:2});o.b(TINTA,lx+1,ly-7,1.6,1.6);o.b('#97214a', lx-2,ly,2,2).b('#97214a', lx+5,ly+9,2,2);traco2(o,'#97214a', [[lx+5,ly-1],[lx-2,ly+9]]);});
      cesto();o.com({},()=>{for (let i=0;i<8;i++){const x=16+i*10.5;if (x>22&&x<34&&!bate) continue;o.p(PAPEL,[[x,58-i*.7,1],[x+9,57.4-i*.7,1],[x+4.5,47-i*.7+(i%2)*2,1]],{reta:1,s:1,l:1,c:0,k:TINTA});} o.tubo(BRASA,[[10,59],[104,53]],3,3,{s:1,c:0});});
      pes(P.t*.5-bate*3+sobe*2);
    });
    if (bate>.6) for (const [y,w] of [[86,16],[96,22],[106,12]]) o.r(CLARO,116,y,w,1.6);
  },
  // lençol de lista: flutua, assombra e desenrola tudo o que você ficou de fazer
  pendencias(o,P){
    const {r,atk,dor,q}=P,bate=max(0,atk),sobe=max(0,-atk),F={k:'#1f4a78', z:'#4f8fb0', s:'#8accd0', b:'#d6f6e6', l:'#ffffff', h:'#ffffff'},t=P.t,fim=P.anim ==='derrota' && q>3;
    const nota=(x,y,a,c,ok,s=1)=>o.com({x,y,a,sx:s,sy:s},()=>{const C={k:'#6b3a5c', z:mistura(c,'#6b3a8c', .4),s:mistura(c,'#6b3a8c', .22),b:c,l:mistura(c,'#ffffff', .5),h:'#ffffff'};o.p(C,[[x-7,y-7,1],[x+7,y-7,1],[x+7,y+4,1],[x+3,y+8,1],[x-7,y+8,1]],{reta:1,s:2,l:1});if (ok) traco2(o,'#1f8a66', [[x-4,y],[x-1,y+3],[x+4,y-3]]);else o.r('#6b3a5c', x-4,y-3,8,1).r('#6b3a5c', x-4,y,6,1).r('#6b3a5c', x-4,y+3,4,1);});
    if (fim){ // resolvido: sobe em paz, com auréola e o comprovante em três vias
      const k=q-4,y=74-k*6;o.f('#fff3c4', [[44,-8],[84,-8],[108,117],[20,117]],0,1);o.f('#ffffff', [[54,-8],[74,-8],[88,117],[40,117]],0,1);o.b('#ffe07a', 64,114,44,4);nota(26,108,-.3,'#ffe07a', 1);nota(44,112,.2,'#ffaccd', 1,.9);nota(98,109,.25,'#8fe0f0', 1);nota(84,113,-.15,'#ffe07a', 1,.8);
      o.com({x:64,y,dy:0},()=>{for (const s of [-1,1]) o.p(GIZ,[[64+s*16,y],[64+s*26,y-16-(k%2)*4],[64+s*42,y-18-(k%2)*6,1],[64+s*38,y-8],[64+s*34,y-2],[64+s*28,y+6]],{s:3});o.p(F,[[64,y-26],[80,y-20],[85,y-2],[84,y+16],[78,y+24],[70,y+18],[62,y+30],[54,y+19],[46,y+24],[43,y+10],[44,y-10],[50,y-22]],{s:6,z:2,l:4});olho(o,55,y-7,5,6,{t:'feliz'});olho(o,73,y-7,5,6,{t:'feliz'});boca(o,64,y+1,6,5,{c:2,d:''});o.b('#ff9f9a', 49,y,3,1.8).b('#ff9f9a', 79,y,3,1.8);for (const i of [2,1,0]) o.p(PAPEL,[[58+i*4,y+10-i*3,1],[74+i*4,y+9-i*3,1],[75+i*4,y+28-i*3,1],[59+i*4,y+29-i*3,1]],{reta:1,s:1,l:1,c:i?0:1});traco2(o,'#1f8a66', [[61,y+20],[65,y+24],[71,y+15]]);o.e(F,57,y+16,4,4,{s:1});o.e(F,77,y+15,4,4,{s:1});});
      const h=[];for (let i=0;i<=12;i++) h.push([64+cos(i*PI/6)*13,y-34+sin(i*PI/6)*3.4]);o.tubo(OUROM,h,2,2,{s:0,l:1,c:0});for (const [x,z] of [[30,30],[100,46],[92,16],[36,70]]) o.brilho('#ffffff', x,z+(q%2)*4,2);return;
    }
    const fl=r*1.8-2,e=1+bate*.08-sobe*.08-(P.anim ==='derrota'? q*.05:0),g=V(0,1,bate);
    o.b('#4b3a9c', 66,115,30-r*2,3);// sombra no chão: ele não encosta
    o.com({x:64,y:100,dy:fl,sx:e,sy:e,a:-.05-bate*.1+sobe*.1+dor*.12},()=>{
      const L=dor?-12:0,cauda=sin(t)*4;
      // lista comprida saindo da mão de trás
      o.p(PAPEL,[[96,58,1],[112,56,1],[114,82],[110-cauda*.4,100],[116,112],[126,113,1],[122,118],[108,117],[99,104],[97,80]],{s:3,l:2,c:0});for (let i=0;i<5;i++){o.r('#fb5b52', 101,66+i*8,3,3).r('#ffffff', 102,67+i*8,1,1).r('#a98fc0', 106,67+i*8,5,1);}
      o.tubo(F,[[84,58],[96,60-g*26+sobe*6],[104,52-g*40+sobe*12]],9,6,{s:4,l:2});mao(o,F,105,49-g*42+sobe*12,5.6,bate||dor?1:0,.3);
      // corpo
      o.p(F,[[62,4],[82,9],[93,28],[94,54],[92,76],[100,92+cauda],[96,106+cauda,1],[86,97],[78,110-cauda,1],[68,98],[58,113+cauda,1],[49,98],[38,106-cauda,1],[32,90],[35,70],[32,46],[36,22],[46,8]],{s:9,z:4,l:5,d:[[[46,74],[44,88],[48,98]],[[68,78],[66,90],[68,98]],[[84,74],[86,86],[86,96]]]});
      for (const y of [68,75]) o.l(F.s,[[42,y],[60,y+2],[84,y-1]]);
      // cara: olheira funda e boca de quem lembrou agora
      const vx=-2+P.olhar*3;for (const [x,y,rx,ry,a] of [[47,32,9,11,1],[73,30,11,13,-1]]){if (dor>.5){olho(o,x,y,rx,ry,{t:'x'});continue;} o.b(F.z,x,y+2,rx+2.4,ry+2);o.b('#1c1040', x,y,rx,ry);if (P.pisca){o.b(F.b,x,y-1,rx+2,ry+1);traco2(o,TINTA,[[x-rx,y+1],[x,y+6],[x+rx,y+1]]);} else {o.b('#ffcf4a', x+vx,y+2-bate*2,4-sobe*1.5,4.6-sobe*1.5).b('#fff6bf', x+vx+1,y+.6-bate*2,1.8,1.8);} traco2(o,F.k,[[x-rx,y-ry-3+a*(bate?3:-3)],[x,y-ry-5],[x+rx,y-ry-3-a*(bate?3:-3)]]);}
      const by=48,bh=13+bate*7+dor*2-sobe*7+r*.8;o.t.pinta(o.forma([[52,by+3],[60,by-1],[68,by+2],[71,by+bh*.6],[61,by+bh+3],[51,by+bh*.6]]),'#1c1040');o.b('#c22d58', 61,by+bh*.85,6,bh*.28).b('#ff6f86', 62,by+bh*.92,4.6,bh*.2);
      nota(44,84,-.22,'#ffe07a');nota(82,70,.2,'#ffaccd');nota(66,88,.06,'#8fe0f0', 0,.9);o.com({x:74,y:10,a:.5},()=>nota(76,10,0,'#ffe07a', 0,.9));
      // braço da frente
      o.tubo(F,[[40,60],[26,64-g*24+sobe*8],[16,54-g*32+sobe*14+r]],9.5,6,{s:4,l:2});mao(o,F,14,50-g*34+sobe*14+r,6,1,bate?-.2:-.5+(P.ri?sin(q*1.5)*.3:0));
    });
  },
  // edredom de gola alta, cabeça de travesseiro, cartola e chá. Abre a capa como quem abre a cama
  edredom(o,P){
    const {r,atk,dor,q}=P,bate=max(0,atk),sobe=max(0,-atk),Q={k:'#6a1a58', z:'#a03884', s:'#d05aa4', b:'#f58cbe', l:'#ffbcd8', h:'#ffe6f0'},N={k:'#1c1040', z:'#241650', s:'#34206c', b:'#4a3192', l:'#6b4ba6', h:'#c0a0e0'},T={...GIZ,b:'#fff2ea', s:'#d9c0dc', z:'#b89ac8'};
    const costura=(m,x0,y0,x1,y1,e=14,inc=0)=>{for (let k=-10;k<20;k++){o.l(Q.s,[[x0+k*e,y0],[x0+k*e+(y1-y0)*.8+inc,y1]],m).l(Q.s,[[x0+k*e,y0],[x0+k*e-(y1-y0)*.8+inc,y1]],m);}};
    const cabeca=cara=>{o.p(T,[[40,28,1],[50,22],[64,20],[78,21],[89,26,1],[86,40],[89,57,1],[76,61],[62,60],[50,62],[38,59,1],[42,44]],{s:5,z:2,l:3});for (const [a,b] of [[43,31],[85,30],[84,55],[42,57]]) o.l(T.z,[[a-2,b],[a+3,b]]);cara();};
    const cartola=()=>o.com({x:72,y:20,a:.2},()=>{o.p(N,[[58,20,1],[57,0,1],[70,-3],[84,0,1],[82,20,1]],{s:4,l:3});o.r(OURO,58,13,25,4).r('#fff6bf', 72,13,10,1);o.p(N,[[48,20],[70,16],[92,20],[90,25],[70,23],[50,25]],{s:1,l:2});o.b('#ffe07a', 72,6,4,4).b(N.b,74,5,3.4,3.4);});
    if (P.anim ==='derrota' && q>3){ // dobrado, passado e guardado, com laço
      const j=quique(q);o.com({x:64,y:116,sy:1-j*.01,dy:j*.4},()=>{
        for (let i=0;i<4;i++){const y=107-i*11;const m=o.p(i&1?{...Q,b:'#ffbcd8', s:'#f07cb4', z:'#d05aa4'}:Q,[[20+i,y-4,1],[24,y-6],[102,y-6],[108-i,y-2],[109-i,y+5],[104,y+9],[24,y+9],[18+i,y+5]],{s:4,l:2});o.l(Q.z,[[24,y+3],[96,y+3],[103,y],[98,y-3]],m);}
        o.r('#ffcf4a', 58,64,11,52).r('#fff0a8', 66,64,2,52).r('#e08a2c', 58,64,2,52);
      });
      o.com({x:64,y:66,dy:4+j,sx:1.05,sy:.86,a:-.06},()=>{cabeca(()=>{olho(o,53,42,6,6,{t:'fecha'});olho(o,74,41,6,6,{t:'fecha'});o.b('#ff9f9a', 47,50,5,2.6).b('#ff9f9a', 82,49,5,2.6);traco2(o,TINTA,[[59,53],[64,51],[69,53]]);o.tubo(N,[[52,49],[58,47],[63,49]],.8,2,{s:0,l:0,c:0});o.tubo(N,[[76,48],[70,46],[65,49]],.8,2,{s:0,l:0,c:0});});cartola();});
      o.p(OUROM,[[63,104],[50,95],[47,104],[51,111]],{s:3});o.p(OUROM,[[64,104],[78,95],[81,104],[76,111]],{s:3});o.e(OUROM,63.5,104,4,4,{s:1});for (let i=0;i<5;i++){const x=8+i*27,y=(q*6+i*23)%70+6;o.p(GIZ,[[x,y],[x+6,y-3,1],[x+9,y-4],[x+6,y+2],[x+1,y+3]],{s:1,l:0,c:0});} return;
    }
    const ab=max(bate,dor*.35),W=sin(P.t)*1.2,cai=P.anim ==='derrota'? q:0;
    o.com({x:64,y:116,sy:1-cai*.08,sx:1+cai*.04+sobe*-.08},()=>{
      // capa por trás: ao atacar vira uma boca de estrelas
      const ax=V(16,-8,ab)+sobe*10,bx=V(110,134,ab)-sobe*10,ay=V(84,34,ab),m=o.p(ab>.3?N:Q,[[52,58],[30,60-ab*18],[ax,ay],[ax-2+ab*6,104],[12-ab*4,116,1],[40,113],[64,117],[90,113],[116+ab*4,116,1],[bx+2-ab*6,104],[bx,ay],[98,60-ab*18],[76,58]],{s:8,z:4,l:5});
      if (ab>.3){for (const [x,y] of [[10,60],[22,84],[6,92],[30,100],[106,62],[118,82],[96,98],[122,100],[26,62],[100,80]]) o.brilho('#ffe07a', x,y,(x+q)%3?1:2);o.tubo(Q,[[52,60],[30,58-ab*18],[ax,ay],[ax-2,104],[10,115]],5,6,{s:3});o.tubo(Q,[[76,60],[98,58-ab*18],[bx,ay],[bx+2,104],[118,115]],5,6,{s:3});}
      else {costura(m,40,58,60,118);for (const [x,y] of [[30,79],[97,79],[22,98],[106,98]]) o.b(Q.h,x,y,2,2).b(Q.z,x,y+1,1,1);}
      // corpo na frente
      const b=o.p({...N,b:'#6b4ba6', s:'#4a3192', l:'#8f6cc4'},[[48,62],[80,62],[84,84],[82,114],[64,117],[46,114],[43,84]],{s:5,l:3});for (const y of [74,86,98]) o.b(OURO,64,y,2.4,2.4).b('#fff6bf', 65,y-1,1,1);
      if (ab<=.3){const f=o.p(Q,[[50,60],[40,64],[30,84],[26,114,1],[48,117],[55,100],[60,80]],{s:6,l:3});costura(f,40,58,60,118);const g=o.p(Q,[[78,60],[88,64],[98,84],[102,114,1],[80,117],[73,100],[68,80]],{s:5,l:4});costura(g,40,58,60,118);}
      // gola
      for (const s of [-1,1]) o.p(s<0?Q:{...Q,b:'#ffa6cc'},[[64+s*3,76,1],[64+s*22,70],[64+s*37,54],[64+s*42,24-ab*6,1],[64+s*29,30],[64+s*17,46],[64+s*6,58]],{s:4,l:3});
      o.com({x:64,y:60,dy:r*.9-ab*3+sobe*4,a:-.05+dor*.15},()=>{
        cabeca(()=>{
          const E={i:'#8f6cc4', R:{...T,b:'#e4cfe6', s:'#c9aed2', l:'#ffffff'},v:[-1.5+P.olhar*2,1],cima:P.pisca||(bate?.15:.5),baixo:0};par(o,P,E,[53,39,7,7,.12],[74,38,7,7,-.12]);
          o.tubo(N,[[44,30-dor*2],[52,28-ab*2],[59,31]],1,1.6,{s:0,l:0,c:0});o.tubo(N,[[83,26-dor*2],[75,26-ab*2],[68,30]],1,1.6,{s:0,l:0,c:0});
          // monóculo no olho direito
          const mx=74,my=38+dor*12,a=[];for (let i=0;i<=14;i++) a.push([mx+cos(i*PI/7)*9.4,my+sin(i*PI/7)*9.4]);o.tubo(OUROM,a,1.5,1.5,{s:0,l:1,c:0});o.l(OURO,[[82,my+6],[86,my+18],[80,my+28]]);
          if (bate>.4||P.ri||dor) boca(o,62,50,9,bate?11:7,{c:dor?-2:2,d:'presa', n:6,a:4});else {traco2(o,TINTA,[[57,54],[63,55],[69,52]]);}
          o.tubo(N,[[47,46-(bate?2:0)],[50,50],[57,49],[63,48]],.9,2.2,{s:0,l:1,c:0});o.tubo(N,[[81,49-(bate?2:0)],[77,52],[70,49],[64,48]],.9,2.2,{s:0,l:1,c:0});
        });cartola();
      });
      // mão com a xícara, mindinho em pé
      if (ab<=.3){const X=28,Y=80+r*1.4-sobe*6;o.tubo({...N,b:'#6b4ba6', s:'#4a3192', l:'#8f6cc4'},[[60,78],[44,90],[30,Y+5]],5.5,5,{s:2});o.tubo(T,[[25,Y],[20,Y-9]],1.8,1.8,{s:0,l:0});o.p(MAR,[[5,Y-12,1],[23,Y-12,1],[21,Y-2],[16,Y+1],[11,Y+1],[7,Y-2]],{s:2});o.b(TINTA,14,Y-12,9.4,2.4).b('#c67c5c', 14,Y-12,8,1.4);o.p(GIZ,[[2,Y+1],[14,Y+3],[26,Y+1],[20,Y+5],[8,Y+5]],{s:1});mao(o,GIZ,27,Y+1,5.6,0,-.3);for (const x of [10,16]) o.l('#ffffff', [0,1,2,3].map(i=>[x+sin(i*1.4+P.t)*1.6,Y-17-i*3]));}
      else {mao(o,GIZ,ax+4,ay,6,1,-.8);mao(o,GIZ,bx-4,ay,6,1,.8,-1);}
    });
  },
  // ampulheta de jaleco: a mão mostra os cinco, o relógio de bolso hipnotiza
  cincominutos(o,P){
    const {r,atk,dor,q}=P,bate=max(0,atk),sobe=max(0,-atk),VD={k:'#1f5a78', z:'#5fb0c4', s:'#93d6de', b:'#c9f2f0', l:'#ffffff', h:'#ffffff'},A={k:'#9a5a2c', z:'#c87a34', s:'#e8a03c', b:'#ffd05a', l:'#ffe89a', h:'#ffffff'},J={...GIZ,k:'#4f4478', z:'#8f8fc0', s:'#c0c4e4', b:'#f4f2ff'},LU={k:'#143058', z:'#175073', s:'#1b8f96', b:'#2fc4b8', l:'#84ead0', h:'#d8fff0'},fim=P.anim ==='derrota' && q>3;
    const vidro=(nivel,cara,rosto=1)=>{
      o.p(VD,[[36,14,1],[92,14,1],[94,28],[90,44],[78,58],[69,65,1],[59,65,1],[50,58],[38,44],[34,28]],{s:5,l:3});const m=o.forma([[38,16,1],[90,16,1],[91,28],[88,43],[76,56],[66,66,1],[62,66,1],[52,56],[40,43],[37,28]]);
      if (nivel>0){o.t.pinta(o.forma([[30,62-nivel*18,1],[48,58-nivel*18],[64,60-nivel*16],[82,57-nivel*18],[98,62-nivel*18,1],[98,70,1],[30,70,1]]),A.b,m);o.t.pinta(o.forma([[30,50,1],[44,54],[56,68],[30,70,1]]),A.s,m);}
      o.f('#ffffff', [[84,20],[88,22],[88,34],[85,40],[83,32]]).r('#ffffff', 80,18,4,3);if (rosto) cara();
    };
    const tampa=(y,w)=>{o.p(PAU,[[64-w,y,1],[64+w,y,1],[64+w,y+8,1],[64-w,y+8,1]],{reta:1,s:2,l:2});o.r(PAU.l,64-w+5,y+3,14,1).r(PAU.s,64+6,y+5,16,1);};
    const oculos=()=>{for (const x of [52,76]){const a=[];for (let i=0;i<=14;i++) a.push([x+cos(i*PI/7)*10,31+sin(i*PI/7)*9.4]);o.tubo(PRETO,a,1.4,1.4,{s:0,l:1,c:0});} o.l(TINTA,[[61,30],[64,28],[67,30]]);};
    const touca=()=>{o.p(LU,[[38,8],[48,-2],[64,-5],[80,-2],[90,8],[84,12],[44,12]],{s:4,l:3});o.e(LATA,64,4,8,8,{s:3,l:2});o.b('#dff6fa', 64,4,4.6,4.6).r('#ffffff', 65,1,2,2);};
    if (fim){ // o médico virou paciente: maca, termômetro e alta assinada
      const g=q*1.2,j=quique(q)*.3;for (const x of [22,104]){o.l(TINTA,[[x,98],[x,110]]).l(LATA.b,[[x+1,98],[x+1,110]]);o.e(PRETO,x,111,5,5,{s:1});o.b(LATA.b,x,111,1.8,1.8);} o.p(LATA,[[8,93,1],[120,93,1],[120,99,1],[8,99,1]],{reta:1,s:1,l:1});o.p(GIZ,[[6,84],[30,80],[118,83],[121,88],[118,94,1],[8,94,1]],{s:3});o.p(MAR,[[4,78],[16,70],[22,74],[22,88],[10,92]],{s:3});
      o.com({x:64,y:60,a:-PI/2+.05,dx:0,dy:2+j,sx:.8,sy:.8},()=>{o.p(VD,[[59,65,1],[69,65,1],[80,74],[90,90],[92,104,1],[36,104,1],[38,90],[48,74]],{s:4});o.p(A,[[84,74],[90,90],[92,103,1],[70,103,1],[74,84]],{s:3,l:0,c:0});vidro(0,()=>0,0);tampa(6,34);tampa(103,34);});
      o.com({x:40,y:62,dx:2,dy:2+j},()=>{olho(o,38,50,7,7,{t:'espiral', g});olho(o,38,71,7,7,{t:'espiral', g:-g});traco2(o,TINTA,[[52,56],[55,61],[52,66]]);o.tubo(GIZ,[[54,61],[70,50]],1.8,1.8,{s:0});o.l('#fb5b52', [[57,59],[69,51]]);});zz(o,84,30-q%2*2,7,'#8f6cc4');zz(o,96,14-q%2*2,9,'#c0a0e0');
      o.com({x:100,y:78,a:.12},()=>{o.p(PAPEL,[[86,62,1],[116,62,1],[116,90,1],[86,90,1]],{reta:1,s:2});o.r('#25aeaa', 87,63,28,3);});txt(o,'ALTA', 91,70,'#1b8f96', {forte:0});o.l('#6b4ba6', [[92,85],[96,81],[99,86],[103,81],[110,84]]);return;
    }
    const cai=P.anim ==='derrota'? q:0,sw=P.anim ==='ataca'? sobe*.7-bate*.5:sin(P.t)*.45;
    for (const s of [-1,1]){o.tubo(LU,[[64+s*14,108],[64+s*15,112]],4,4,{s:1});sapato(o,MAR,64+s*15,116,s,11);}
    o.com({x:64,y:110,a:-.03+sobe*.08-bate*.06+dor*.1+cai*.03,sy:1+r*.008},()=>{
      for (const x of [33,95]){o.tubo(PAU,[[x,12],[x,106]],2.6,2.6,{s:2});for (const y of [30,58,86]) o.e(PAU,x,y,4,3,{s:1,c:0});}
      // braço de trás com o relógio de bolso
      const hx=V(108,58,bate)-sobe*2,hy=V(62,48,bate)+sobe*-14+r;if (bate<.5){braco(o,J,[84,78],[hx,hy+6],7,5.4);}
      // bulbo de baixo e jaleco
      o.p(VD,[[59,63,1],[69,63,1],[80,72],[90,88],[93,106,1],[35,106,1],[38,88],[48,72]],{s:4,l:3});const m=o.forma([[40,105,1],[54,92+r],[64,84+r],[74,92+r],[88,105,1]]);o.t.pinta(m,A.b);o.f(A.s,[[38,106],[54,94],[60,106]],m).f(A.l,[[64,85],[74,93],[80,100],[70,96]],m);if (!cai) o.r(A.b,63,62,2,26);
      o.p(J,[[56,64],[46,70],[34,86],[28,108,1],[54,109,1],[57,90],[60,72]],{s:5,l:2});o.p(J,[[72,64],[82,70],[94,86],[100,108,1],[74,109,1],[71,90],[68,72]],{s:4,l:3});o.r('#8f8fc0', 80,86,11,1).r('#fb5b52', 83,80,2,7).r('#5e83cb', 87,81,2,6);for (const y of [80,92]) o.b(J.z,56,y,1.4,1.4);
      tampa(103,36);
      // cabeça de vidro
      o.com({x:64,y:64,a:-.04+dor*.1,dy:r*.5},()=>{
        vidro(cai?max(.2,1.1-cai*.3):1,()=>{
          const S={k:'#1f5a78', z:'#5fb0c4', s:'#93d6de', b:'#a8e2e4', l:'#dffafa'},E={i:'#2fc4b8', R:S,v:[-1.5+P.olhar*2,1.5],cima:P.pisca||(bate?.18:.52),baixo:bate?0:.1};if (dor>.5){olho(o,52,31,6.4,6.4,{t:'x'});olho(o,76,31,6.4,6.4,{t:'x'});} else if (bate){olho(o,52,31,8,7.6,{t:'espiral', g:q,i:'#c2407a'});olho(o,76,31,8,7.6,{t:'espiral', g:-q,i:'#c2407a'});} else {olho(o,52,31,8,7.6,E);olho(o,76,31,8,7.6,E);} oculos();
          // bigodão branco e sorriso de quem já receitou
          o.p(GIZ,[[64,41],[54,39],[42,42],[38,37,1],[40,47],[52,50],[64,46],[76,50],[88,47],[90,37,1],[86,42],[74,39]],{s:3,l:2});if (bate||dor||P.ri) boca(o,64,51,8,7,{c:dor?-1:2,n:4});else o.t.pinta(o.forma([[57,50],[64,52],[72,49],[66,56]]),'#4a0f3c');
        });tampa(6,36);touca();
      });
      // estetoscópio
      o.tubo(PRETO,[[53,66],[50,78],[57,88],[64,90]],1.5,1.5,{s:0,l:1});o.tubo(PRETO,[[75,66],[78,78],[71,88],[64,90]],1.5,1.5,{s:0,l:1});o.e(LATA,64,93,4.4,4.4,{s:1,h:1});
      if (bate>=.5) braco(o,J,[84,78],[hx+6,hy+4],10,5.4);
      const px=hx+sin(sw)*30,py=hy+cos(sw)*30;o.l(TINTA,[[hx,hy],[px,py]]).l(OURO,[[hx+1,hy],[px+1,py]]);o.e(OUROM,px,py+4,9,9,{s:2});o.b(CLARO,px,py+4,6.2,6.2);traco2(o,TINTA,[[px,py-1],[px,py+4],[px+3,py+4]],1);mao(o,LU,hx,hy,6.4,0,bate?-.5:.2);
      if (bate>.5) for (const [R,c] of [[14,'#f07cb4'],[21,'#ffcf4a']]){const a=[];for (let i=0;i<=20;i++) a.push([px+cos(i*PI/10+q)*R,py+4+sin(i*PI/10+q)*R]);o.tubo({k:TINTA,z:c,s:c,b:c,l:c},a,1.7,1.7,{s:0,l:0,c:0});}
      // cinco dedos
      const y=50+r*1.4+sobe*10+bate*10;braco(o,J,[42,78],[18,y+10],-8,5.4);o.tubo(LU,[[22,y+12],[17,y+8]],4.6,5,{s:1});mao(o,LU,15,y,8,1,-.15+(bate?0:sin(P.t)*.12));
    });
  },
  // despertador com chifre, asa e rabo. Os ponteiros são as sobrancelhas: 10h10 é bravo, 8h20 é triste
  soneca(o,P){
    const {r,atk,dor,q}=P,bate=max(0,atk),sobe=max(0,-atk),fim=P.anim ==='derrota' && q>3,A={k:'#3a1258', z:'#5a1f7a', s:'#7a2f9a', b:'#a04cc0', l:'#d088e0', h:'#ffffff'},CH={...CREME,k:'#6a3a4a', z:'#b98468', s:'#e2b98f', b:'#fff0d4'},tr=bate>.5?(q%2?2:-2):0;
    const ponteiro=(x,y,a,n)=>o.com({x,y,a},()=>{o.tubo(PRETO,[[x,y],[x,y-n]],2,2.2,{s:0,l:1,c:0});o.p(PRETO,[[x-5,y-n+2,1],[x,y-n-8,1],[x+5,y-n+2,1]],{reta:1,s:0,l:1,c:0});});
    const sino=(s,sac)=>o.com({x:64+s*26,y:34,a:s*.62+sac},()=>{const x=64+s*26;o.tubo(CH,[[x+s*2,18],[x+s*8,8],[x+s*3,-6]],t=>5-t*4.2,1,{s:2,l:1});o.p(OUROM,[[x-17,34,1],[x-15,22],[x,14],[x+15,22],[x+17,34,1],[x,37]],{s:5,z:2,l:3});o.r('#ffffff', x+6,21,3,4);});
    const relogio=cara=>{
      o.e(BRASA,64,66,36,36,{s:7,z:3,l:4});const R={k:'#7a2a3a', z:'#d9b48c', s:'#f0d4a8', b:'#fff2d4', l:'#ffffff', h:'#ffffff'};o.e(R,63,67,28,28,{s:0,l:0,c:0,S:[[[34,40],[64,36],[92,44],[88,50],[64,44],[42,54],[38,76],[32,70]]]});
      for (let i=0;i<12;i++){const a=i*PI/6,c=i%3?1:2;o.r('#97214a', 63+sin(a)*24.5-c/2,67-cos(a)*24.5-c/2,c,c);} cara();
    };
    if (fim){ // desligado: a mola saltou, 8h20 na cara e um cobertor por piedade
      const j=quique(q);for (const [x,s] of [[14,1],[112,-1]]) o.com({x,y:110,a:s*2.2},()=>{o.p(OUROM,[[x-13,114,1],[x-11,104],[x,98],[x+11,104],[x+13,114,1]],{s:4,l:2});o.tubo(CH,[[x,100],[x+5,92],[x+2,84]],t=>4-t*3.2,1,{s:1});});
      const mola=[];for (let i=0;i<=40;i++) mola.push([74+sin(i*.9)*7+i*.5,52-i*.95+cos(i*.9)*2.5]);o.tubo(LATA,mola,1.6,1.6,{s:0,l:1,c:0});o.e(BRASA,96,12+(q%2)*2,5,5,{s:2});
      o.com({x:64,y:100,dy:6+j,a:-.16,sy:.94},()=>relogio(()=>{ponteiro(63,66,-1.95,14);ponteiro(63,66,1.95,14);olho(o,50,60,7,7,{t:'fecha'});olho(o,76,60,7,7,{t:'fecha'});boca(o,63,80,7,6,{c:-2,d:''});o.e(PRETO,63,66,3,3,{s:0,c:0});o.l('#97214a', [[82,44,1],[77,50,1],[82,54,1],[78,60,1]]);}));
      const m=o.p(MAR,[[18,117,1],[22,100],[40,92],[64,95],[88,91],[106,100],[110,117,1]],{s:5,l:3});for (let x=20;x<112;x+=14) for (const y of [102,112]) o.b('#c2f3c9', x+(y&4),y,2,2,m);const z=q%2*3;zz(o,14,60-z,8,'#c0a0e0');zz(o,26,40-z,11,'#ece6fb');zz(o,14,18-z,7,'#8f6cc4');return;
    }
    const pulo=P.anim ==='ataca'? [0,4,5,-9,-5,-9,-3,0][q]:abs(r)*-.8,w=sin(P.t)*.18+bate*.4-sobe*.4,cai=P.anim ==='derrota'? q:0;
    // rabo
    o.tubo(BRASA,[[88,96],[112,104],[122,90],[114,76+r*2],[122,64+r*2]],3,2.2,{s:2});o.p(BRASA,[[114,68+r*2,1],[124,50+r*2,1],[131,68+r*2,1],[123,65+r*2]],{s:2});
    o.com({x:64,y:116,dy:pulo,sy:1+sobe*-.06,a:tr*.015},()=>{
      for (const s of [-1,1]) o.com({x:64+s*30,y:62,a:s*(w-.1)},()=>{const X=x=>64+s*x;o.p(A,[[X(28),66,1],[X(38),48],[X(56),30,1],[X(58),46],[X(70),52,1],[X(62),62],[X(66),76,1],[X(54),74],[X(46),86,1],[X(40),78],[X(30),80,1]],{s:4,l:2,d:[[[X(56),32],[X(48),56],[X(47),82]],[[X(56),32],[X(56),54],[X(64),74]]]});});
      for (const s of [-1,1]){o.tubo(BRASA,[[64+s*18,94],[64+s*23,106],[64+s*25,111]],4.6,4,{s:2});o.p(OUROM,[[64+s*20,107],[64+s*32,107],[64+s*38,114],[64+s*36,117,1],[64+s*18,117,1]],{s:2});}
      // martelinho e botão
      const sac=tr*.08;o.tubo(LATA,[[64,36],[64+tr*2,20]],2,2,{s:0});o.e(LATA,64+tr*2.4,16,6,5,{s:2});sino(-1,sac);sino(1,sac);o.p(MAR,[[52,32,1],[54,25,1],[74,25,1],[76,32,1]],{s:1});
      relogio(()=>{
        const E={i:'#fb5b52', R:{k:'#7a2a3a', s:'#e0b48c', b:'#f0cf9e', l:'#ffe6c0'},r:4.4,v:[-2+P.olhar*3,1],cima:P.pisca||.12,baixo:bate?0:.1};if (dor>.5){olho(o,50,66,8,8,{t:cai>1 ?'espiral':'x', g:q});olho(o,77,66,8,8,{t:cai>1 ?'espiral':'x', g:q});} else {olho(o,50,66,8.4,9,{...E,inc:.3});olho(o,77,66,8.4,9,{...E,inc:-.3});}
        boca(o,63,80-bate,15+bate,10+bate*4-sobe*4,{c:5-dor*8,d:'presa', n:7,a:5,b:1});
        const a=dor?1.8:1.14-sobe*.12+r*.03+tr*.05;ponteiro(63,59,-a,16);ponteiro(63,59,a,13);o.e(PRETO,63,59,3.4,3.4,{s:0,c:0});
      });
    });
    if (bate>.5) for (const s of [-1,1]) for (const [d,n] of [[0,9],[7,13]]){const a=[];for (let i=-3;i<=3;i++) a.push([64+s*(56+d)-s*abs(i)*1.5,26+i*n/3]);o.tubo({k:TINTA,b:OURO,s:OURO,l:OURO,z:OURO},a,1.8,1.8,{s:0,l:0,c:0});}
  },
  // dragão deitado de lado, cabeça na mão, chinelo no rabo. O fogo cabe num isqueiro
  preguica(o,P){
    const {r,atk,dor,q}=P,bate=max(0,atk),sobe=max(0,-atk),G={k:'#174a4e', z:'#1f6a68', s:'#2c8c78', b:'#4cbc84', l:'#a0e47c', h:'#e4f8a8'},B={k:'#7a5a3a', z:'#c89858', s:'#ecc684', b:'#fff0bc', l:'#ffffff', h:'#ffffff'},L={k:'#6a2436', z:'#a83c3e', s:'#e06a3c', b:'#ff9a4c', l:'#ffd07a', h:'#ffffff'},fim=P.anim ==='derrota' && q>3;
    const chinelo=(x,y,a)=>o.com({x,y,a},()=>{o.p(MAR,[[x-5,y-12],[x+5,y-12],[x+6,y],[x+5,y+11],[x-5,y+11],[x-6,y]],{s:2,l:2});o.l('#fff6ea', [[x-5,y+1],[x,y-6],[x+5,y+1]]).l('#fff6ea', [[x-5,y+2],[x,y-5],[x+5,y+2]]);});
    const cabeca=(o2={})=>{ // de três quartos, focinho à esquerda; caixa por volta de (18..72, 26..76)
      for (const [x,y,a] of [[52,34,-.1],[66,38,.35]]) o.com({x,y,a},()=>o.tubo(B,[[x,y],[x+4,y-10],[x+1,y-19]],t=>4.6-t*3.6,1,{s:2,l:1}));
      o.p(L,[[72,46],[86,38,1],[82,50],[90,56,1],[78,60]],{s:3,l:2});
      o.p(G,[[14,56],[18,46],[32,42],[40,32],[56,28],[72,36],[77,52],[70,68],[50,75],[26,74],[14,68]],{s:6,z:2,l:4});o.p(B,[[13,60],[22,63],[40,64],[52,66],[46,74],[28,76],[15,70]],{s:3,l:0,c:0,k:G.z});
      o.b(G.k,18,51,2,1.6).b(G.k,28,48,2.2,1.6);o.b(G.l,60,34,3,1.6).b(G.l,68,42,2,2);
      const e=o2.e || 'lerdo', E={i:'#ff9a4c', R:G,r:4,v:[-2+P.olhar*2,2],cima:P.pisca||.56,baixo:.12,inc:-.05};if (e ==='x'){olho(o,38,44,6.5,6.5,{t:'x'});olho(o,58,45,7,7,{t:'x'});} else if (e ==='fecha' || e ==='feliz'){olho(o,38,45,6.5,6,{t:e});olho(o,58,46,7,6,{t:e});} else if (e ==='acordou'){olho(o,38,43,7.4,8,{i:'#ff9a4c', r:3.4,v:[-1,0]});olho(o,58,44,8.4,9,{i:'#ff9a4c', r:3.6,v:[-1,0]});} else {olho(o,38,43,7.4,7.4,E);olho(o,58,44,8.4,8.4,E);}
      if (o2.boca) o2.boca();else {traco2(o,G.k,[[14,62],[26,65],[42,66],[54,62],[58,57]]);o.p(B,[[28,65,1],[33,66,1],[30,71,1]],{reta:1,s:0,l:0,c:0,k:G.k});}
    };
    const fumo=(x,y,k)=>nuvem(o,x,y,6+k*3,k);
    if (fim){ // barriga para cima, no melhor chão da vida
      const s=q%2,j=quique(q);o.p(G,[[96,108],[112,110],[124,104],[126,92],[132,98],[130,112],[116,118],[96,117]],{s:3});for (const [x,a] of [[60,-.3],[92,.3]]) o.com({x,y:84,a:a+s*.06},()=>{o.tubo(G,[[x,92],[x+2,70]],8,6.5,{s:3});o.e(B,x+2,64,7,6,{s:2});});
      o.com({x:78,y:116,sy:1+s*.03,dy:j*.3},()=>{o.p(G,[[38,116],[40,98],[56,84],[80,80],[102,88],[112,104],[108,117],[60,118]],{s:6,l:3});const m=o.p(B,[[48,100],[60,87],[80,82],[100,90],[106,102],[84,107],[60,106]],{s:4,l:3,c:0});for (const x of [62,76,90]) o.l(B.s,[[x,82],[x-3,96],[x,108]],m);});
      o.com({x:44,y:52,a:.1,dy:27+j*.3,dx:-8},()=>o.com({x:44,y:52,sx:.9,sy:-.86},()=>cabeca({e:'fecha', boca:()=>{o.t.pinta(o.forma([[16,62],[30,65],[50,66],[40,72],[24,71]]),'#4a0f3c');o.p({...ROSA,b:'#ff6f86'},[[22,66],[32,67],[30,54],[25,50],[20,56]],{s:2,c:0});}})));chinelo(118,74+s,.5);
      o.p(ROSA,[[82,66-s*6],[74,58-s*8],[72,66-s*5],[82,70-s*6],[91,66-s*5],[90,58-s*8]],{s:1,c:0});o.r(TINTA,81,64-s*6,2,8);zz(o,12,58-s*3,8,'#fff6ea');zz(o,24,38-s*3,11,'#fff0a8');return;
    }
    const cai=P.anim ==='derrota'? q:0;
    // rabo com chinelo pendurado
    const by=r*2;o.tubo(G,[[104,104],[124,104],[134,86],[128,66+by],[119,52+by]],t=>9-t*6,1,{s:3,l:2});o.p(L,[[121,58+by],[109,48+by,1],[118,34+by,1],[127,48+by]],{s:2}); 
    const pend=()=>o.com({x:116,y:46+by,a:r*.12},()=>chinelo(116,56+by,.2));
    o.com({x:80,y:116,sy:1+r*.014-cai*.06,sx:1+sobe*.02},()=>{
      // asa murcha
      o.p(L,[[78,66,1],[86,48-dor*14-bate*6],[99,40-dor*16-bate*8,1],[99,54],[107,63,1],[100,70],[99,82,1],[90,76]],{s:5,l:3,d:[[[98,42-dor*16-bate*8],[92,60],[97,80]]]});
      o.p(G,[[38,116,1],[42,96],[52,78],[70,66],[92,66],[110,80],[118,100],[114,116,1],[76,118]],{s:8,z:3,l:4});for (const [x,y,a] of [[78,64,.1],[92,66,.45],[105,76,.85]]) o.com({x,y,a},()=>o.p(L,[[x-6,y+3,1],[x+1,y-9,1],[x+7,y+3,1]],{s:2,l:1,c:0}));
      const m=o.p(B,[[34,116,1],[40,100],[54,88],[74,88],[88,98],[92,116,1]],{s:5,l:3,c:0,k:G.z});for (const y of [97,105]) o.l(B.s,[[36,y],[62,y-5],[94,y+2]],m);
      o.p(G,[[78,116,1],[80,98],[94,86],[108,92],[114,106],[110,116,1]],{s:5,l:3});o.p(G,[[66,117,1],[64,108],[76,103],[96,106],[100,117,1]],{s:3});for (const x of [66,73,80]) o.p(B,[[x-3,117,1],[x-2,111],[x+2,111],[x+3,117,1]],{s:1,l:0,c:0});
      // braço que segura a cabeça
      const hb=-sobe*7-dor*6+r*.7;o.tubo(G,[[62,84],[54,104],[40,108]],8,7,{s:3});o.tubo(G,[[40,108],[42,94],[46,76+hb]],7,6,{s:3,l:2}); 
      o.com({x:60,y:70,dy:hb+2+cai*4,dx:sobe*5-bate*4,a:sobe*.16-bate*.1+dor*.12},()=>cabeca({e:dor>.5 ?'x':sobe>.6||bate ?'acordou':0,boca:dor>.5?()=>boca(o,32,62,13,10,{c:1,d:''}):bate>.4?()=>boca(o,28,61,12,12,{c:0,d:''}):sobe>.4?()=>{o.e(G,30,64,14,9,{s:3});traco2(o,G.k,[[20,64],[26,65]]);}:P.ri?()=>boca(o,34,61,14,10,{c:3,d:'presa', n:5,a:3}):0}));
      if (!sobe&&!bate&&!dor) o.e(G,48,77+hb,8,5,{s:2}),[0,1,2].map(i=>o.l(G.z,[[44+i*4,74+hb],[44+i*4,79+hb]]));
    });
    pend();if (bate>.2){const k=bate,x=6,y=70;o.f(TINTA,[[x+9,y+4],[x-1,y+5],[x-8*k,y-3],[x-6,y-16*k,1],[x+3,y-9],[x+9,y-4]]).f('#fb5b52', [[x+8,y+3],[x,y+3],[x-6*k,y-3],[x-5,y-13*k,1],[x+3,y-7],[x+8,y-3]]).f(OURO,[[x+7,y+2],[x,y+2],[x-2,y-7*k,1],[x+6,y-2]]);}
    else if (P.anim ==='ataca' && q>5) fumo(8,62,.5);else if (!sobe&&!dor){const k=(q+1)/8;fumo(12-k*5,44-k*16,k*.8);}
  },
  // polvo de panelão: três olhos, frigideira de capacete, tentáculos armados de talher
  louca(o,P){
    const {r,atk,dor,q}=P,bate=max(0,atk),sobe=max(0,-atk),t=P.t,C={k:'#1a2466', z:'#2f3f9a', s:'#4560c8', b:'#6a90ee', l:'#a8ccff', h:'#eaf6ff'},V_={k:'#7a2a6a', z:'#c0508c', s:'#e878a8', b:'#ffa6c4', l:'#ffd6e2', h:'#ffffff'},PN={...LATA,k:'#2c2558', z:'#5a5290', s:'#8a86b8', b:'#c4c4e4', l:'#f0f0ff'},fim=P.anim ==='derrota' && q>3;
    const tent=(p,r0,vira=1)=>{o.tubo(C,p,r0,2.4,{s:3,l:2});const n=p.length-1;for (let i=0;i<n*3;i++){const k=(i+.5)/3,a=p[k | 0],b=p[min(n,(k | 0)+1)],f=k%1,d=Math.hypot(b[0]-a[0],b[1]-a[1])||1,R=V(r0,2.4,k/n),x=V(a[0],b[0],f)-(b[1]-a[1])/d*R*.45*vira,y=V(a[1],b[1],f)+(b[0]-a[0])/d*R*.45*vira;if (R>2.8) o.b(V_.z,x,y,R*.42,R*.42).b(V_.b,x,y-.4,R*.28,R*.28);}};
    const prato=(x,y,w,sujo)=>{o.p(GIZ,[[x-w,y-1],[x,y-3],[x+w,y-1],[x+w*.7,y+4],[x-w*.7,y+4]],{s:2,l:1});if (sujo) o.p(BRASA,[[x+w*.2,y-2],[x+w*.6,y-2],[x+w*.5,y+5],[x+w*.4,y+1],[x+w*.3,y+3]],{s:0,c:0});};
    const espuma=(x,y,w)=>{for (let i=0;i<6;i++) o.e({k:'#8a9ad8', z:'#a8b8ea', s:'#c8d8f8', b:'#f4faff', l:'#ffffff'},x+(i/5-.5)*w*2,y+(i%2)*3-2,5+(i*7)%3,5+(i*5)%3,{s:2,l:0,c:0});};
    const panela=(x,y,w,h)=>{for (const s of [-1,1]) o.tubo(PN,[[x+s*w,y+8],[x+s*(w+9),y+8],[x+s*(w+9),y+17],[x+s*w,y+17]],2.6,2.6,{s:1});o.p(PN,[[x-w,y,1],[x+w,y,1],[x+w-2,y+h-4],[x+w-7,y+h,1],[x-w+7,y+h,1],[x-w+2,y+h-4]],{s:8,z:3,l:5});o.r('#ffffff', x+w-11,y+7,3,h-14).r(PN.s,x-w+3,y+h-6,w*2-6,1);o.p(PN,[[x-w-2,y-2,1],[x+w+2,y-2,1],[x+w+2,y+4,1],[x-w-2,y+4,1]],{reta:1,s:1,l:1});};
    if (fim){ // louça lavada. Ele virou enfeite de caneca
      const s=q%2,j=quique(q);for (let i=0;i<6;i++) prato(28,110-i*6,23);o.p(SOL,[[14,68,1],[42,66,1],[43,75,1],[15,77,1]],{reta:1,s:2});o.p(FOLHA,[[14,63,1],[42,61,1],[42,67,1],[14,69,1]],{reta:1,s:1,l:1});for (const [x,y] of [[20,72],[28,73],[36,71]]) o.r(SOL.z,x,y,2,1);o.p({...PN},[[90,116,1],[88,70,1],[126,70,1],[124,116,1]],{s:6,l:4,reta:1});o.p(PN,[[84,66,1],[130,66,1],[130,72,1],[84,72,1]],{reta:1,s:1});o.e(PRETO,107,62,5,4,{s:1});o.r('#ffffff', 116,78,3,30);
      o.com({x:66,y:116,dy:j},()=>{o.com({x:80,y:92,a:s*.25-.1},()=>{tent([[76,96],[84,84],[80,72]],4);o.tubo(LATA,[[80,74],[80,48]],1.4,1.4,{s:0});o.p(GIZ,[[80,48,1],[98,52],[97,62],[80,62,1]],{s:2});});o.p(C,[[52,98],[52,84],[62,76],[74,78],[80,88],[80,98]],{s:4,l:3});olho(o,60,88,4.6,5,{v:[0,1.4],r:3,i:'#ffcf4a'});olho(o,72,88,4.6,5,{v:[0,1.4],r:3,i:'#ffcf4a'});olho(o,66,80,2.4,2.6,{r:1.5});o.tubo(ROSA,[[84,100],[92,101],[91,110],[83,110]],2.2,2.2,{s:1});o.p(ROSA,[[48,94,1],[84,94,1],[83,116,1],[49,116,1]],{s:4,l:3});traco2(o,'#6a1a58', [[60,106],[66,103],[72,106]]);o.b('#6a1a58', 57,100,1.4,1.6).b('#6a1a58', 75,100,1.4,1.6);});
      for (const [x,y,k] of [[12,60,3],[48,84,2],[124,60,3],[100,92,2],[40,40,2]]) if ((x+q)%3) o.brilho('#ffffff', x,y,k);for (const [x,y,z] of [[60,50,4],[54,30,3],[72,20,5]]){o.b(TINTA,x,y-s*3,z+1,z+1).b('#8fd4f4', x,y-s*3,z,z).b('#e8faff', x+1,y-1-s*3,z*.5,z*.5);} return;
    }
    const cai=P.anim ==='derrota'? q:0,on=i=>sin(t+i*1.3)*3;
    // tentáculos de trás, armados
    const gx=110+sobe*4-bate*2,gy=34+on(0)-bate*6,px=V(17,4,bate)+sobe*10,py=V(28+on(2),92,bate)-sobe*20-dor*6;
    const garfo=()=>{tent([[84,78],[108,78],[116,58],[gx,gy+12]],9,1);o.com({x:gx,y:gy,a:.22+on(1)*.02+bate*.4},()=>{o.tubo(LATA,[[gx,gy+18],[gx,gy-8]],2,2,{s:1});o.p(LATA,[[gx-7,gy-8,1],[gx+7,gy-8,1],[gx+4,gy+1],[gx-4,gy+1]],{s:2});for (const k of [-6,0,6]) o.tubo(LATA,[[gx+k*.9,gy-8],[gx+k*.9,gy-20]],1.6,1.3,{s:0,l:1});});};
    garfo();
    const pratao=()=>{tent(bate>.3?[[44,78],[26,60],[10,66],[px+6,py-8]]:[[44,78],[20,78+on(2)*.5],[px-7,py+28],[px,py+12]],9,-1);o.com({x:px,y:py,a:-.3+on(3)*.03-bate*.5,dx:px-18,dy:py-26,x:18,y:26},()=>{o.e(GIZ,18,26,14,14,{s:4,l:2});o.b('#d9c6ee', 18,26,9.4,9.4).b('#fff6ff', 18.6,25.4,8.4,8.4);o.p(BRASA,[[14,20],[24,21],[25,29],[20,31],[18,38],[15,30],[11,27]],{s:2,l:1,c:0});});};
    if (bate<=.3) pratao();
    // cabeça
    o.com({x:64,y:84,dy:r*1.2+sobe*5-bate*3+cai*5,a:-.04+dor*.12-bate*.08,sx:1+sobe*.05},()=>{
      o.p(C,[[36,84],[34,62],[28,44],[36,24],[54,13],[76,14],[94,26],[100,46],[93,64],[92,84],[64,90]],{s:8,z:3,l:5});o.b(C.l,84,34,5,4).b(C.l,90,46,2.4,3).b(C.s,42,40,3,2.4).b(C.s,38,50,2,2);
      const E={i:'#ffcf4a', R:C,v:[-2+P.olhar*3,1],cima:P.pisca||.22,baixo:.08};if (dor>.5){olho(o,46,54,8,8,{t:'x'});olho(o,80,53,8,8,{t:'x'});olho(o,63,37,6,6,{t:'x'});} else {olho(o,46,54,9,9,{...E,inc:.38});olho(o,80,53,10,10,{...E,inc:-.38});olho(o,63,36,6.4,7,{...E,v:[P.olhar*-3+1,0],cima:P.olhar?.1:.2});}
      boca(o,63,68,15,10+bate*4-sobe*3,{c:dor?-3:3,d:'presa', n:6,a:5,b:bate?1:0});
      // frigideira de capacete
      o.com({x:60,y:18,a:-.2+dor*.3},()=>{o.tubo(PAU,[[88,14],[112,8]],3.4,4,{s:2});o.p(PRETO,[[32,14,1],[90,12,1],[84,24],[62,28],[38,25]],{s:3,l:2});o.b(TINTA,61,13,29,5).b(PRETO.b,61,13,27,3.6);o.e({...GIZ,k:'#bda3cb', b:'#ffffff'},58,11,14,5,{s:2,c:0});o.e(OUROM,60,8,6.4,5,{s:2,l:1});});
    });
    panela(64,82,38,35);espuma(62,80,30);
    // tentáculos da frente derramam pela borda
    tent([[40,82],[28,92],[34,108],[22,114],[10,109+on(4)*.5]],7.4,-1);tent([[88,82],[98,94],[92,108],[104,114],[118,108+on(5)*.5]],7.4);tent([[62,82],[58,96],[66,106],[60,112]],6.4,-1);
    if (bate>.3){if (bate>.6) impacto(o,4,104,19);pratao();if (bate>.6) for (const [x,y] of [[24,84],[-6,74],[28,102],[16,72]]) o.p(GIZ,[[x-3,y,1],[x+1,y-4,1],[x+4,y+2,1]],{s:1,l:0,c:0});}
    for (let i=0;i<3;i++){const k=((q+i*3)%8)/8,x=34+i*26+sin(k*6)*3,y=74-k*44;if (!bate&&!dor&&i!==1) o.b(TINTA,x+(i?24:-8),y,4,4).b('#8fd4f4', x+(i?24:-8),y,3,3).b('#ffffff', x+(i?25:-7),y-1,1,1);}
  },
  // montanha de pelo com três olhos, um pé de meia e um plano. A borboleta sempre ganha
  procrastinacao(o,P){
    const {r,atk,dor,q}=P,bate=max(0,atk),sobe=max(0,-atk),F={k:'#2a1748', z:'#4a2f86', s:'#6b4bb4', b:'#9a74dc', l:'#c8a4f6', h:'#eadcff'},F2={...F,b:'#7d57c2', s:'#5a3a9c', z:'#40287a', l:'#a884e0'},fim=P.anim ==='derrota' && q>3,t=P.t;
    const pelo=(R,base,n,L,e)=>{ // contorno arrepiado: cada ponto vira um tufo
      const c=o.T?base:base,p=[];let cx=0,cy=0;for (const a of c){cx+=a[0]/c.length;cy+=a[1]/c.length;} c.forEach((a,i)=>{const b=c[(i+1)%c.length];for (let k=0;k<n;k++){const f=k/n,x=V(a[0],b[0],f),y=V(a[1],b[1],f),d=Math.hypot(x-cx,y-cy)||1,g=L*(.7+((i*7+k*5)%4)*.16);p.push([x,y],[V(x,V(a[0],b[0],f+1/n),.5)+(x-cx)/d*g,V(y,V(a[1],b[1],f+1/n),.5)+(y-cy)/d*g+L*.5,1]);}});return o.p(R,p,e);
    };
    const tufo=(x,y,c=F.s,e=4)=>o.l(c,[[x,y],[x+1.5,y+e],[x+4,y+e*.4]]);
    const bx=16+sin(t)*14,by=14+cos(t*2)*5,borboleta=(x,y,ab)=>{const B={...SOL,k:'#7a3226'};for (const s of [-1,1]){o.p(s<0?B:{...B,b:'#ffe07a'},[[x,y],[x+s*8*ab,y-7],[x+s*10*ab,y-1],[x+s*6*ab,y+1],[x+s*7*ab,y+6],[x+s*2,y+5]],{s:1,l:1,c:0});} o.r(TINTA,x-.7,y-3,2,8);};
    if (fim){ // poça de pelo; a agenda abriu na segunda e a borboleta pousou
      const s=q%2,j=quique(q);o.com({x:64,y:116,sy:1+s*.02,dy:j*.3},()=>{
        pelo(F,[[8,112],[20,102],[40,94],[62,90],[86,94],[108,102],[120,112],[64,116]],3,6,{s:6,z:3,l:4});for (const [x,y] of [[24,106],[40,101],[92,101],[104,108],[70,110],[50,111]]) tufo(x,y);olho(o,44,98,9,9,{i:'#25aeaa', v:[2,-3]});olho(o,66,94,11,11,{i:'#25aeaa', v:[1,-4]});olho(o,86,100,6,6,{i:'#25aeaa', v:[-1,-2]});traco2(o,TINTA,[[52,112],[62,109],[72,112]]);
        o.p(PAPEL,[[92,88,1],[110,82,1],[126,88,1],[124,110,1],[109,104,1],[92,110,1]],{s:3,reta:1});o.l(PAPEL.z,[[110,83],[109,104]]);o.r('#fb5b52', 94,91,13,3).r('#fb5b52', 112,90,11,3);for (let i=0;i<3;i++) o.r('#b79cc8', 95,97+i*3,9,1).r('#b79cc8', 113,96+i*3,8,1);
      });borboleta(66,76+j*.3,s?1:.5);o.tubo(BRASA,[[8,96],[6,84],[16,78],[26,84],[26,96]],2.6,2.6,{s:1});o.e(BRASA,8,98,6,8,{s:2});o.e(BRASA,27,98,6,8,{s:2});for (const [x,y] of [[104,60],[114,68],[98,70]]) o.e(CREME,x,y+s*2,3.4,3,{s:1});return;
    }
    const cai=P.anim ==='derrota'? q:0,dist=P.anim ==='ataca' && q>3,mira=P.anim ==='ataca'? (dist?[3,-4]:[-2,2]):[(bx-52)/11,-2+cos(t*2)];
    // pés: uma meia e um chinelo
    o.p({...BRASA},[[42,104,1],[54,104,1],[54,117,1],[32,117,1],[32,111],[42,110]],{s:3});o.r('#fff6ea', 43,105,11,3);o.p(F2,[[72,106],[86,106],[94,112],[92,117,1],[70,117,1]],{s:2});o.tubo(MAR,[[72,113],[80,107],[90,113]],2,2,{s:0});o.r(MAR.k,68,116,28,3).r(MAR.b,69,116,26,1);
    o.com({x:64,y:112,sy:1+r*.014-cai*.1,sx:1+cai*.06+sobe*-.03-r*.008,a:-.02+dor*.1-bate*.05},()=>{
      // braço de trás com pipoca
      const hy=V(84,26,sobe)+r-bate*30*(dist?.3:1),hx=V(108,114,sobe);o.tubo(F2,[[90,58],[106,66-sobe*10],[hx,hy-4]],9,7,{s:3});
      const bal=()=>{for (let i=0;i<8;i++) o.e(CREME,hx-9+(i*5)%19,hy-14-(i*3)%7,4,3.6,{s:1,c:0});o.p(GIZ,[[hx-12,hy-11,1],[hx+12,hy-11,1],[hx+9,hy+11,1],[hx-9,hy+11,1]],{reta:1,s:3});for (const x of [-7,1,8]) o.f('#fb5b52', [[hx+x-2,hy-10],[hx+x+2,hy-10],[hx+x*.8+1.6,hy+10],[hx+x*.8-1.6,hy+10]],0,1);};bal();if (sobe>.4||(bate&&!dist)) for (const [x,y] of [[-14,-24],[6,-30],[16,-20]]) o.e(CREME,hx+x,hy+y,3.4,3,{s:1});mao(o,F2,hx-7,hy+3,7,0,-.3);
      pelo(F,[[30,104],[28,78],[32,54],[38,34],[50,20],[66,15],[82,22],[92,38],[96,60],[100,82],[98,104],[64,110]],3,7,{s:9,z:4,l:6});
      for (const [x,y] of [[36,86],[46,96],[60,92],[76,98],[88,88],[84,74],[40,72],[70,84],[54,104],[88,100],[44,30],[78,30]]) tufo(x,y,(x+y)%3?F.s:F.l);
      // fone de ouvido
      o.tubo(BRASA,[[33,44],[38,20],[62,8+r*.3],[86,18],[95,42]],3,3,{s:1,l:1});o.e(BRASA,32,47,7,11,{s:3});o.e(BRASA,97,45,7,11,{s:2,l:2});o.e(PRETO,30,47,3,7,{s:0,c:0});
      // olhos: cada um interessado numa coisa
      const E={i:'#25aeaa', R:F2,v:mira,cima:P.pisca||(dist?0:bate||sobe?.16:.3)};if (dor>.5){olho(o,50,44,10,10,{t:'x'});olho(o,74,42,11,11,{t:'x'});olho(o,62,26,5,5,{t:'x'});} else {olho(o,50,44,10,10,{...E,r:4,inc:dist?0:bate||sobe?.4:-.1});olho(o,75,42,12.5,12,{...E,r:5,inc:dist?0:bate||sobe?-.4:.06,cima:P.pisca||(E.cima?E.cima+.12:0)});olho(o,61,27,6,6,{...E,r:2.6,cima:P.pisca?0:.1,v:[P.olhar*3-1,1]});}
      if (dist){o.t.pinta(o.oval(62,67,5,5),TINTA);o.b('#c22d58', 62,69,3,2);} else boca(o,62,62-sobe*2,19,13+(bate+sobe)*6,{c:dor?-4:bate||sobe?-2:4,d:'presa', n:5,a:6,b:bate||sobe?1:0,lx:3});
      // braço da frente arrasta; no golpe sobe e esquece no caminho
      const fx=V(20,12,sobe)+bate*4,fy=V(94+r*1.5,30,sobe)-bate*(dist?44:8);o.tubo(F,[[36,58],[20,68-sobe*14-bate*(dist?6:0)],[fx,fy-4]],10,7.6,{s:4,l:2});for (const y of [66,76]) if (!sobe&&!bate) tufo(20,y+2);if (!sobe&&!bate&&!dor){o.p(PRETO,[[fx-7,fy+2,1],[fx+1,fy-2,1],[fx+8,fy+16,1],[fx,fy+20,1]],{reta:1,s:1,l:1});for (let i=0;i<3;i++) o.r(i ?'#c0a0e0':'#fb5b52', fx-2+i*2,fy+5+i*4,3,2);} mao(o,F,fx,fy,8,sobe||bate||dor?1:0,-.1);
    });
    if (!dor) dist?borboleta(96-(q-4)*3,6+(q%2)*4,q%2?1:.5):P.anim !== 'ataca' && borboleta(bx,by,q%2?1:.5);
  },
  // serpente de feed infinito com cabeça de celular e um polegar só, enorme
  scroll(o,P){
    const {r,atk,dor,q}=P,bate=max(0,atk),sobe=max(0,-atk),t=P.t,C={k:'#1c1040', z:'#241650', s:'#33206e', b:'#4a3192', l:'#7d57c2', h:'#c0a0e0'},PL={k:'#6b2a4a', z:'#b8506a', s:'#e8808a', b:'#ffb09c', l:'#ffd8c0', h:'#ffffff'},CART=['#ff6f9c','#ffcf4a','#4fd4e0','#f07cb4','#7ae0b0','#ff9a5c'],fim=P.anim ==='derrota' && q>3;
    const nota=(x,y,n)=>{o.e(BRASA,x,y,7.6,6.6,{s:2,l:1});txt(o,n,x-5,y-3,'#ffffff');};
    const coracao=(x,y,k,c = '#fb5b52')=>{const p=e=>[[x,y+6*k+e,1],[x-6*k-e,y-1*k],[x-5*k-e,y-5*k-e],[x-1.5*k,y-5*k-e],[x,y-3*k,1],[x+1.5*k,y-5*k-e],[x+5*k+e,y-5*k-e],[x+6*k+e,y-1*k]];o.f(TINTA,p(1.3)).f(c,p(0)).r('#ffffff', x+2*k,y-4*k,1.5,1.5);};
    // tira do feed: fundo escuro com postagens que andam por dentro
    const feed=(p,R,anda,n=7)=>{const m=o.tubo(C,p,R,R,{s:4,l:2}),Q=p.length-1;for (let i=0;i<n;i++){const k=((i+anda)%n)/n*Q,a=p[min(Q-1,k | 0)],b=p[min(Q,(k | 0)+1)],f=k%1,x=V(a[0],b[0],f),y=V(a[1],b[1],f),g=Math.atan2(b[1]-a[1],b[0]-a[0]);o.com({x,y,a:g},()=>{const c=CART[i%6],w=R*.62;o.r(c,x-5,y-w,10,w*2,m).r(mistura(c,'#ffffff', .5),x-5,y-w,10,1.4,m).r(mistura(c,'#3a1468', .35),x-5,y+w-2,10,2,m);if (i%3===0) o.f('#ffffff', [[x-2,y-3],[x+3,y],[x-2,y+3]],m,1);else if (i%3===1) o.r('#ffffff', x-3,y-2,6,1,m).r('#ffffff', x-3,y+1,4,1,m);else o.b('#ffffff', x,y,2,2,m);});}};
    const aparelho=tela=>{o.p({...C,b:'#4a3192', s:'#33206e'},[[40,8,1],[85,6],[90,13],[92,68],[87,76],[44,78,1]],{s:0,l:2});o.p({...PRETO},[[34,14],[35,8],[41,6,1],[80,5,1],[86,7],[87,13,1],[87,69,1],[86,75],[81,77,1],[42,78,1],[36,77],[35,71,1]],{s:3,l:2});const m=o.forma([[39,12,1],[83,11,1],[83,68,1],[40,70,1]],1);tela(m);o.t.pinta(borda(m,o.w),TINTA);o.r(PRETO.h,56,8,10,1.4);};
    if (fim){ // bateria no fim, tela trincada, e o feed enfim termina
      const s=q%2,j=quique(q);feed([[2,104],[30,108],[60,104],[92,109],[122,104]],9,0,9);o.p(GIZ,[[102,86,1],[130,82,1],[131,98,1],[103,101,1]],{reta:1,s:2});txt(o,'FIM', 107,89,'#97214a', {forte:1});o.r(TINTA,116,100,2,14);
      o.com({x:62,y:70,a:-.36,dy:18+j,sx:.9,sy:.9},()=>aparelho(m=>{o.t.pinta(m,'#241650');o.f('#33206e', [[40,70],[84,30],[84,70]],m,1);olho(o,51,31,6,6,{t:'x', c:'#8fb2e6'});olho(o,72,30,6,6,{t:'x', c:'#8fb2e6'});o.r('#8fb2e6', 49,44,24,12,m).r('#241650', 51,46,20,8,m).r('#8fb2e6', 73,47,2,6,m);if (s) o.r('#fb5b52', 52,47,4,6,m);traco2(o,'#8fb2e6', [[54,65],[61,61],[68,65]]);for (const p of [[[83,14],[70,22,1],[74,30,1],[60,38,1]],[[70,22,1],[58,16,1]],[[74,30,1],[84,36,1]]]) o.l('#dff6fa', p,m);}));
      o.com({x:16,y:104,a:-.9},()=>{o.tubo(PL,[[12,110],[14,92],[12,76]],7.5,7,{s:3});o.p({...PL,b:'#ffe0d4', s:'#f0b0a8'},[[8,82],[9,74],[15,74],[17,82],[13,85]],{s:1,l:1,c:0});});coracao(112,66-s*3,.8,'#8279b4');return;
    }
    const cai=P.anim ==='derrota'? q:0,an=q*.875/1;
    // corpo em espiral
    feed([[104,78],[116,88],[112,104],[90,109],[60,108],[30,108],[14,98]],10,an,7);
    const hx=64+sobe*7-bate*9,hy=48+r*1.2+sobe*6+cai*5;
    feed([[14,98],[18,84],[40,80],[66,86],[92,84],[98,70],[84,56],[hx,hy+24]],9.6,an,7);
    o.tubo(C,[[104,80],[118,74],[126,62+r*2],[122,52+r*2]],6,2,{s:2,l:1});nota(122,47+r*2,'99');
    // cabeça
    o.com({x:64,y:76,dx:hx-64,dy:hy-48,a:-.08+sobe*.16-bate*.16+dor*.14+sin(t)*.02},()=>aparelho(m=>{
      o.t.pinta(m,'#2b1a8a');o.f('#5a2fb0', [[39,34],[84,26],[84,48],[39,54]],m,1).f('#c2407a', [[39,52],[84,46],[84,60],[39,64]],m,1).f('#ff8f66', [[39,62],[84,58],[84,72],[39,72]],m,1);
      const g=q*.785*(bate?3:1),an_=(x,y,R)=>{o.b(TINTA,x,y,R+1.4,R+1.4,m).b('#eafcff', x,y,R,R,m);for (let k=R-1.5,i=0;k>1;k-=2.6,i++) o.b(i&1 ?'#eafcff':['#25c4d8','#f04c9c'][(x>60) ^ 0],x+cos(g+i)*(R-k)*.22+P.olhar,y+sin(g+i)*(R-k)*.22,k,k,m);o.b(TINTA,x+P.olhar*1.5-1,y,2.2,2.4,m);};
      if (dor>.5){olho(o,51,32,7,7,{t:'x', c:'#eafcff'});olho(o,72,31,7,7,{t:'x', c:'#eafcff'});for (let i=0;i<5;i++) o.r(['#4fd4e0','#f04c9c'][i%2],40+(i*13+q*7)%30,16+i*11,16,2,m);} else if (P.pisca){olho(o,51,33,8,7,{t:'fecha', c:'#eafcff'});olho(o,72,32,8,7,{t:'fecha', c:'#eafcff'});} else {an_(51,32,8.4);an_(72,31,9.4);traco2(o,'#eafcff', [[42,20+sobe],[51,20],[58,25]],2);traco2(o,'#eafcff', [[82,18+sobe],[72,18],[65,24]],2);}
      boca(o,61,50,16,10+bate*5,{c:dor?-3:5,d:'reto', n:7,a:4});
    }));
    // o polegar: arrasta para cima, sem fim
    const vai=P.anim ==='parado' || P.ri?[0,-2,-6,-9,-6,-3,-1,0][q]:0,x=14-bate*6+sobe*6,y=62+vai-sobe*24+bate*14;o.tubo(C,[[34,86],[20,90],[x+2,y+20]],8,8,{s:3});o.com({x,y:y+14,a:-.12-bate*.5+sobe*.4+vai*.02},()=>{o.p(PL,[[x-9,y+22],[x-11,y+10],[x-8,y-2],[x-9,y-14],[x-5,y-22],[x+3,y-22],[x+7,y-13],[x+7,y-1],[x+14,y+4],[x+15,y+16],[x+9,y+24]],{s:4,l:2});o.p({...PL,b:'#ffe6da', s:'#f4bcb0'},[[x-5,y-10],[x-4,y-18],[x+2,y-18],[x+3,y-10],[x-1,y-7]],{s:1,l:1,c:0});for (const i of [0,1,2]) o.l(PL.z,[[x+6,y+6+i*5],[x+14,y+6+i*5]]);o.l(PL.z,[[x-7,y+1],[x,y+2]]);});
    if (!dor&&!sobe&&!bate) for (let i=0;i<3;i++){const k=((q+i*2.7)%8)/8;coracao(20+i*7+sin(k*7+i)*4,34-k*30,.55+(i%2)*.25,CART[(i*2)%6]);}
    if (bate>.5) for (const [a,b] of [[-6,24],[2,18]]) o.r(CLARO,a,b+8,1.6,18);
  },
  // saco de papel coroado de batata frita, bigode de macarrão, chega de motinho em quarenta minutos
  delivery(o,P){
    const {r,atk,dor,q}=P,bate=max(0,atk),sobe=max(0,-atk),t=P.t,S={k:'#5a2a30', z:'#96603a', s:'#c08a4c', b:'#e8b46c', l:'#ffdc9c', h:'#fff6d8'},fim=P.anim ==='derrota' && q>3,FR={k:'#8a4a1c', z:'#d08a2c', s:'#f0b03a', b:'#ffd85c', l:'#fff2a8'};
    const roda=(x,y,g)=>{o.e(PRETO,x,y,13,13,{s:3,l:2});o.e(LATA,x,y,7,7,{s:2,c:0});for (let i=0;i<3;i++) o.l('#54478a', [[x-cos(g+i*1.05)*6,y-sin(g+i*1.05)*6],[x+cos(g+i*1.05)*6,y+sin(g+i*1.05)*6]]);o.b(TINTA,x,y,1.6,1.6);};
    const coroa=()=>{[[-15,-10,-.25],[-9,-16,-.12],[-3,-12,0],[3,-18,.06],[9,-13,.12],[15,-10,.3],[-6,-8,-.05],[6,-8,.1]].forEach(([x,h,a])=>o.com({x:62+x,y:22,a},()=>o.p(FR,[[60+x,22,1],[60+x,22+h-4,1],[65+x,22+h-5,1],[65+x,22,1]],{reta:1,s:1,l:1,c:1})));o.p(BRASA,[[42,14,1],[49,19],[56,14,1],[62,20],[69,13,1],[75,18],[83,12,1],[81,30,1],[44,32,1]],{s:3,l:2});o.p(OUROM,[[62,21],[66,25],[62,29],[58,25]],{s:1,c:0});};
    const saco=cara=>{o.p({...S,b:'#c08a4c', s:'#96603a'},[[84,28,1],[92,33,1],[91,74,1],[84,80,1]],{reta:1,s:0,l:2});o.p(S,[[38,30,1],[43,26,1],[48,30,1],[54,26,1],[60,30,1],[66,26,1],[72,30,1],[78,26,1],[85,29,1],[86,54],[85,80,1],[40,81,1],[38,54]],{s:6,z:2,l:3});o.l(S.s,[[42,70],[52,64],[46,54]]).l(S.s,[[80,74],[74,66]]);cara();};
    const pizza=(x,y,a)=>o.com({x,y,a},()=>{o.p(FR,[[x-14,y-12,1],[x+14,y-12,1],[x,y+20,1]],{s:3,l:2});o.p({...PAU,b:'#e0924c', l:'#ffc777'},[[x-16,y-11],[x-12,y-17],[x+12,y-17],[x+16,y-11],[x+10,y-9],[x-10,y-9]],{s:2});for (const [a1,b] of [[-5,-3],[5,-1],[0,8]]) o.e(BRASA,x+a1,y+b,3.4,3.2,{s:1,l:1,c:0});});
    if (fim){ // pedido cancelado: saco murcho, refri no chão, cupom de bandeira branca
      const s=q%2,j=quique(q);o.f(TINTA,[[-4,113],[14,106],[52,109],[70,106],[84,113],[60,119],[10,119]]).f('#7a3a4a', [[-2,113],[14,108],[52,110],[70,108],[82,113],[60,117],[10,117]]).f('#b86a5c', [[10,112],[30,110],[46,112],[28,114]]);roda(116,103,q);o.p(BRASA,[[92,116,1],[90,104],[98,96],[108,98],[110,116,1]],{s:4});
      o.com({x:8,y:104,a:-1.45},()=>{o.p(GIZ,[[0,90,1],[18,90,1],[15,116,1],[3,116,1]],{reta:1,s:3});o.p(BRASA,[[-1,86,1],[19,86,1],[19,91,1],[-1,91,1]],{reta:1,s:1});o.tubo(BRASA,[[10,86],[11,74],[18,71]],1.6,1.6,{s:0});});
      o.com({x:62,y:116,dy:j,sy:.8,sx:1.06,a:.05},()=>{o.com({y:80,sy:1,dy:37},()=>{saco(()=>{olho(o,51,48,8,8,{i:'#c67c5c', R:S,cima:.4,inc:-.35,v:[0,2]});olho(o,73,48,8,8,{i:'#c67c5c', R:S,cima:.4,inc:.35,v:[0,2]});boca(o,62,68,9,6,{c:-4,d:''});o.tubo(FR,[[62,60],[52,60],[46,68],[44,76]],2.4,1.4,{s:1,c:0});o.tubo(FR,[[62,60],[73,60],[80,68],[81,76]],2.4,1.4,{s:1,c:0});o.f(S.z,[[42,80],[46,72],[58,76],[70,72],[82,80]]);});o.com({x:62,y:30,a:.42,dx:9,dy:-3},coroa);});});
      o.com({x:98,y:92,a:.16+s*.1},()=>{o.tubo(PAU,[[98,96],[98,50]],1.8,1.8,{s:1});o.p(GIZ,[[98,50,1],[126,50,1],[124,68,1],[98,67,1]],{s:2});});txt(o,'PAZ', 107+s,59+s,'#cc3450');for (const [x,y,a] of [[24,100,.4],[78,112,1.2],[40,112,-1]]) o.com({x,y,a},()=>o.p(FR,[[x-2,y-7,1],[x+2,y-7,1],[x+2,y+6,1],[x-2,y+6,1]],{reta:1,s:1,l:1}));return;
    }
    const cai=P.anim ==='derrota'? q:0,g=-t*(bate?3:1)-bate*4,tre=P.anim ==='parado'? (q%2)*.8:0;
    o.com({x:100,y:112,a:bate*.34-sobe*.05+dor*.05,dx:bate*4,dy:0},()=>{
      // baú, capa e traseira
      o.p({...MAR},[[92,48-tre,1],[124,46-tre,1],[126,76-tre,1],[94,79-tre,1]],{reta:1,s:5,z:2,l:3});o.r(MAR.h,96,52-tre,26,2);o.t.mapa(...o.q([105,57-tre]).map(round),['....K....','...KKK...','..KKKKK..','.KKKKKKK.','...KKK...','...KKK...','...KKK...'],{K:'#fff6ea'});
      roda(104,104,g);o.p(BRASA,[[74,88],[86,80,1],[122,80,1],[126,88],[116,94],[104,90],[92,96],[86,106,1],[40,107,1],[38,100,1],[70,99]],{s:4,z:2,l:3});o.tubo(LATA,[[96,110],[112,110],[126,107]],3,3.6,{s:1});o.p(PRETO,[[70,84],[76,78],[106,78],[108,83],[90,86]],{s:2});
      o.com({x:26,y:104},()=>{o.tubo(LATA,[[26,104],[32,88]],2.6,2.6,{s:1});roda(24,104,g);o.p(BRASA,[[10,98],[14,90],[26,87],[38,92],[40,99],[28,95]],{s:2,l:2});});
      // rei
      o.com({x:66,y:82,a:-.03-bate*.1+sobe*.12+dor*.16,dy:-tre+r*.5+cai*2,sy:1-cai*.04},()=>{
        const v=sin(t)*3;o.p({...BRASA,b:'#c22d58', s:'#97214a', z:'#64183e', l:'#fb5b7a'},[[80,50,1],[98,50+v],[116,42-v-bate*8],[128,48+v-bate*12,1],[120,60],[124,70-v,1],[104,74],[84,80,1]],{s:5,l:3});
        o.com({dy:2},()=>saco(()=>{
          const E={i:'#c25a2c', R:S,v:[-2+P.olhar*3,1],cima:P.pisca||(bate?.1:.3),baixo:.06};par(o,P,E,[50,46,8,8,.25],[73,45,9,8.6,-.25]);
          o.tubo(PAU,[[40,38-dor*3],[50,34-dor*3],[57,39-dor*5]],1.6,2.6,{s:0,l:1,c:0});o.tubo(PAU,[[84,35-dor*3],[74,32-dor*3],[66,38-dor*5]],1.6,2.6,{s:0,l:1,c:0});
          boca(o,62,62,13,9+bate*4,{c:dor?-3:3,n:5,a:3});
          o.tubo(FR,[[62,59],[50,57],[40,62],[34,57-bate*4]],3.6,1.4,{s:1,c:1});o.tubo(FR,[[62,59],[74,56],[84,61],[90,55-bate*4]],3.6,1.4,{s:1,c:1});
        }));o.com({x:62,y:30,a:-.06+dor*.3,dy:1-dor*6-tre},coroa);
      });
      // perna, guidão e braços
      o.tubo(PRETO,[[70,82],[54,86],[52,98]],6,4.6,{s:2});sapato(o,GIZ,50,105,-1,11);
      o.p(BRASA,[[34,100,1],[28,84],[30,70],[38,66],[42,76],[44,100,1]],{s:4,l:2});o.e(LATA,28,72,5,6,{s:1});o.b('#fff6bf', 26,72,3,4);o.tubo(LATA,[[36,70],[41,65],[47,68]],2,2,{s:0});o.tubo(LATA,[[36,66],[32,54]],1.4,1.4,{s:0});o.e(LATA,31,51,5,4,{s:1});
      o.tubo(S,[[86,72],[68,84],[48,74]],5,4.4,{s:2});mao(o,GIZ,45,71,6,0,.1);
      const x=V(12,0,bate)+sobe*12,y=V(40+r*1.4,52,bate)-sobe*16;o.tubo(S,[[42,72],[26,68],[x+4,y+20]],5,4.4,{s:2});pizza(x,y,-.14-bate*.9+sobe*.5);mao(o,GIZ,x+3+bate*8,y+15-bate*4,6,0,-.1);
    });
    if (!dor) for (let i=0;i<2+(bate?2:0);i++){const k=((q+i*4)%8)/8;nuvem(o,min(134,130+k*4),108-k*12-i,4+k*3+bate*2,k*.8);}
  },
};

// cor de destaque e degradê do fundo, de cima para baixo
export const CHEFES_ARTE = {
  boleto: { cor: '#fb5b52', fundo: ['#4b3a9c', '#9450b0', '#ff8f66'] }, segunda: { cor: '#8f6cc4', fundo: ['#2b3a7c', '#6a46ad', '#ee6f82'] },
  carrinho: { cor: '#ffb45c', fundo: ['#4b3a9c', '#c65a9e', '#ffb45c'] }, pendencias: { cor: '#66d6b8', fundo: ['#1c2358', '#4b3a9c', '#25aeaa'] },
  edredom: { cor: '#f07cb4', fundo: ['#2a1748', '#54309a', '#c65a9e'] }, cincominutos: { cor: '#25aeaa', fundo: ['#3a2563', '#6a46ad', '#ffb45c'] },
  soneca: { cor: '#ffcf4a', fundo: ['#3a1a5c', '#97214a', '#ff8f66'] }, preguica: { cor: '#3fae84', fundo: ['#4b3a9c', '#ee6f82', '#ffd670'] },
  louca: { cor: '#8fb2e6', fundo: ['#1c2358', '#175073', '#66d6b8'] }, procrastinacao: { cor: '#c0a0e0', fundo: ['#3a2563', '#9450b0', '#ffb45c'] },
  scroll: { cor: '#66d6f0', fundo: ['#1c1040', '#54309a', '#f07cb4'] }, delivery: { cor: '#ff8f66', fundo: ['#6a46ad', '#ee6f82', '#ffd670'] },
};
// imagem de 184x160; os pés pisam em PES
export const PES = [92, 146];
export const QUADROS = { parado: 8, apanha: 6, ataca: 8, derrota: 8, provoca: 8, comemora: 8 };
const ATK = [-.45, -1, -.9, 1, .92, .7, .3, 0], DOR = [1, 1, .8, .5, .2, 0];
function pose(anim, q) {
  const t = q / 8 * 2 * PI, P = { anim, q, t, r: 0, atk: 0, dor: 0, olhar: 0, pisca: 0, sx: 1, sy: 1, a: 0, dx: 0, dy: 0 };
  if (anim === 'apanha') Object.assign(P, { dor: DOR[q], dx: [2, 3, 2, -1, -1, 0][q], a: [.1, .12, .05, -.03, -.01, 0][q], sx: [1.1, .96, .98, 1.02, 1, 1][q], sy: [.88, 1.03, 1.02, .98, 1, 1][q], luz: !q });
  else if (anim === 'ataca') Object.assign(P, { atk: ATK[q], sx: [1.02, 1.05, 1.04, .95, 1.03, 1.01, 1, 1][q], sy: [.98, .93, .94, 1.05, .96, .99, 1, 1][q], dx: [1, 2, 2, -5, -5, -3, -1, 0][q] });
  else if (anim === 'derrota') Object.assign(P, { dor: q < 4 ? 1 : 0, dx: q < 4 ? [1, -3, 0, -2][q] : 0, a: q < 4 ? [.08, -.09, .13, -.2][q] : 0, dy: q === 3 ? 3 : 0, luz: !q });
  else { P.r = sin(t) * 1.3; P.pisca = q === 5 ? 1 : 0; P.olhar = [0, 0, 0, 1, 1, 0, 0, 0][q]; P.sy = 1 + sin(t) * .014; }
  // provoca gargalha; comemora pula quando o mês acaba e ele escapa
  if (anim === 'provoca') { const h = abs(sin(q * PI / 2)); Object.assign(P, { ri: 1, pisca: 0, r: h * 1.5, a: -.05 + [0, .02, 0, -.02, -.03, -.02, 0, .01][q], sy: 1 - h * .035, sx: 1 + h * .02 }); }
  if (anim === 'comemora') { const h = [0, 0, 1, .7, 0, 0, 1, .7][q], b = q % 4 === 1 || q % 4 === 0; Object.assign(P, { ri: 1, pisca: 0, dy: -h * 6, a: (q < 4 ? -1 : 1) * h * .07, sy: b ? .94 : 1.03, sx: b ? 1.04 : .98 }); }
  return P;
}
export function chefe(id, anim = 'parado', quadro = 0) {
  if (!QUADROS[anim]) anim = 'parado'; const n = QUADROS[anim], q = anim === 'derrota' ? max(0, min(quadro, n - 1)) : ((quadro % n) + n) % n, P = pose(anim, q), o = new Mesa(184, 160);
  o.com({ x: 64, y: 116, a: P.a, sx: P.sx, sy: P.sy, dx: P.dx + 28, dy: P.dy + 30 }, () => { (D[id] || D.boleto)(o, P); if (anim === 'derrota' && q > 3 && q < 6) for (const [x, y, r, g] of [[12, 104, 13, 0], [38, 98, 20, 1], [70, 104, 15, 2], [96, 97, 20, .5], [120, 105, 12, 1.4]]) nuvem(o, x, y - (q - 4) * 8, r, (q - 4) * .5 + .15, g); });
  const t = o.fecha(); o.solto?.(); if (P.luz) for (let i = 0; i < t.p.length; i++) if (t.p[i]) t.p[i] = mistura(t.p[i], '#fff4dc', .6); return t;
}
