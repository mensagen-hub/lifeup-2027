// Rosto. Índices iguais aos do criador antigo: não mudar a ordem.
export const PELES=['#fbdcc6','#f6caa6','#ecb88e','#dda274','#cb8c5e','#b5764a','#a0603e','#8a5138','#704030','#59332a'];
export const CABELOS_COR=[['Preto','#2d2a3e'],['Castanho-escuro','#54332a'],['Castanho','#7d4b30'],['Castanho-claro','#a87142'],['Loiro','#e6b352'],['Platinado','#efe3c4'],['Ruivo','#c9552b'],['Acaju','#8c2f38'],['Grisalho','#9a9bb0'],['Azul','#3f7be0'],['Rosa','#f06aa8'],['Verde','#3fae78']];
export const OLHOS_COR=[['Castanho','#7a4426'],['Preto','#33263a'],['Mel','#c17f2a'],['Verde','#3f9a5a'],['Azul','#3a86d8'],['Cinza','#7f8fa6'],['Violeta','#8054ff'],['Âmbar','#e0a020']];
export const CABELOS=['Careca','Raspado','Curtinho','Social','Topete','Espetado','Crespo na régua','Franja','Chanel','Longo liso','Longo ondulado','Cachos','Cachos longos','Black power','Tranças','Rabo de cavalo','Coque','Moicano'];
export const BARBAS=['Sem barba','Por fazer','Bigode','Cavanhaque','Curta','Cheia','Longa','Bigodão','Âncora','Costeletas'];
export const EXPRESSOES=['Tranquilo','Sorriso','Radiante','Confiante','Surpreso','Piscadinha'];
export const EXPR=['','sorri','riso','confia','surpresa','piscadela'];
// meia largura em alturas marcadas: topo, testa, têmpora, maçã, mandíbula, queixo; e quanto o queixo desce
export const ROSTOS=[
  ['Oval',[9,13,14,13.4,10.8,5.4],0],['Redondo',[10,13.8,14.8,14.8,12.8,7.4],-.6],['Quadrado',[10.4,13.6,14,14,13.6,9.8],0],['Coração',[10,14.4,14.8,12.8,8.6,3.2],.4],['Alongado',[8.4,12,12.8,12.4,10.6,6],1.4],
  ['Diamante',[7.4,11.8,14,14.8,9.4,3.6],.4],['Marcado',[9.4,13,13.6,13,13.2,6],.8],['Cheio',[9.4,13.4,14.8,15.8,15,8.8],-.2],['Fino',[8.4,12.2,13,11.6,8.4,4],.8],['Suave',[9.4,13.2,14,13.8,11.4,6],-.2]];

// Olho da esquerda de quem vê (canto de fora à esquerda). K cílio, B branco, b branco na sombra, P pupila, I íris, i íris clara, H brilho, s dobra
export const OLHOS=[
  ['Amendoado',['...KKKKK.','.KKKKKKKK','KKbPPPPbK','K.BHHPPB.','..BHHPPB.','..BIPPIB.','..sIiiIs.','...ssss..']],
  ['Redondo',['..KKKKK..','.KKKKKKK.','KKbPPPbKK','KBPHHPPBK','.BPHHPPB.','.BPPPPPB.','.BIIPIIB.','.sBIiIBs.','..sssss..']],
  ['Grande',['..KKKKKK.','.KKKKKKKK','KKPPPPPPK','KBPHHPPPB','.BPHHPPPB','.BPPPPPPB','.BIPPPPIB','.sIIiiHIs','..IiiiiI.','...ssss..']],
  ['Sereno',['.........','..sssss..','.KKKKKKK.','KKKKKKKKK','K.BHHPPB.','..BIPPIB.','..sIiiIs.','...ssss..']],
  ['Puxado',['KK.......','.KKKKK...','..KKKKKKK','..BHHPPbK','..BHHPPB.','..sIPPIB.','...IiiIs.','...ssss..']],
  ['Caído',['....KKKK.','..KKKKKKK','.KKbPPPbK','KKBHHPPB.','K.BHHPPB.','..BIPPIB.','..sIiiIs.','...ssss..']],
  ['Monólido',['.........','...KKKKK.','.KKKKKKKK','KKBHPPPB.','..BHPPPB.','..sIiiIs.','...ssss..']],
  ['Marcante',['..KKKKKK.','.KKKKKKKK','KKKPPPPKK','KKBHHPPBK','.KBHHPPB.','.KBIPPIB.','..KIiiIK.','...KKKK..']],
  ['Delicado',['K..KKKK..','.KKKKKKK.','KKBPPPPBK','..BHHPPB.','K.BHHPPB.','..BIPPIB.','..BIiiIB.','...ssss..']],
  ['Pequeno',['.........','..KKKKK..','.KKKKKKK.','..BHPPB..','..BIPIB..','..sIiIs..','...sss...']]];
export const SOBRANCELHAS=[
  ['Natural',['..SSSSS..','.SSSSSSSS','SS.......']],['Fina',['..SSSSSS.','SS.......']],['Grossa',['.SSSSSSS.','SSSSSSSSS','SSSSSSSSS','S........']],['Reta',['SSSSSSSSS','.SSSSSSSS']],
  ['Arqueada',['..SSS....','.SSSSSS..','SS....SSS']],['Intensa',['.SSS.....','SSSSSSS..','..SSSSSSS','.....SSSS']],['Falhada',['..S.SSSS.','.SS.SSSSS','SS.......']],['Curta',['...SSSSS.','..SSSSSS.']]];
// M linha, L lábio, l lábio claro, D dente, V dentro, o sombra sob o lábio
export const BOCAS=[
  ['Leve sorriso',['M.......M','.MMMMMMM.','...ooo...']],['Sorriso aberto',['MMMMMMMMM','MDDDDDDDM','.MDDDDDM.','..MMMMM..']],['Serena',['..MMMMM..','...lll...','...ooo...']],['De lado',['.......MM','.MMMMMM..','...oo....']],
  ['Cheia',['..LL.LL..','.MMMMMMM.','..LlllL..','...ooo...']],['Fechada',['..MMMMM..','.........','...ooo...']],['Contente',['MM.....MM','.MMMMMMM.','...lll...']],['Dentinhos',['MMMMMMMMM','.MDDMDDM.','..MMMMM..']]];
// expressões que trocam olho, sobrancelha (altura e inclinação) e boca
const FELIZ=['.........','.........','..KKKKK..','.KKKKKKK.','KK.....KK','K.......K'],FECHA=['.........','.........','.........','.........','K.......K','KKKKKKKKK','.sKKKKKs.'],SONO=['.........','.........','.sssssss.','KKKKKKKKK','.KIPPPIK.','..BIiIB..'],SUSTO=['..KKKKK..','.KBBBBBK.','KBBBBBBBK','KBBPPPBBK','KBBPHPBBK','KBBPPPBBK','.BBBBBBB.','..BBBBB..'],FORTE=['.........','KK.......','KKKKKK...','.KKKKKKKK','..BHHPPKK','..BIPPIB.','...IiiI..'];
const RISO=['MMMMMMMMMMM','MDDDDDDDDDM','MDDDDDDDDDM','.MVVVVVVVM.','..MVLLLVM..','...MMMMM...'],CONFIA=['.........MM','.MMMMMMMDM.','...MDDDDM..','....MMMM...'],O=['..MMM..','.MVVVM.','.MVVVM.','.MVLVM.','..MMM..'],BOCEJA=['..MMMMM..','.MVVVVVM.','.MVVVVVM.','.MVVVVVM.','.MVLLLVM.','..MMMMM..'],TRISTE=['..MMMMM..','.M.....M.'],BICO=['..MM..','.MLLM.','..MM..'],SOPRA=['.MM.','MVVM','.MM.'],FORCA=['MMMMMMMMM','MDMDDMDDM','MMMMMMMMM'],LINGUA=['MMMMMMMMMMM','MDDDDDDDDDM','.MVVLLLVVM.','..MMLLLMM..','....LLL....','....LLL....'];
export const CARAS={
  sorri:{boca:BOCAS[1][1],sob:0},riso:{olho:FELIZ,boca:RISO,sob:1.4},feliz:{olho:FELIZ,boca:BOCAS[6][1],sob:1},confia:{boca:CONFIA,sob:-.6,sd:1.6,tomba:1},surpresa:{olho:SUSTO,boca:O,sob:2.4},piscadela:{olhoD:FELIZ,boca:CONFIA,sob:0,sd:-1},
  pisca:{olho:FECHA},dorme:{olho:FECHA,boca:BOCAS[2][1],sob:-1},sono:{olho:SONO,boca:BOCAS[5][1],sob:.4},boceja:{olho:FELIZ,boca:BOCEJA,sob:1.6},triste:{boca:TRISTE,sob:.6,tomba:-1,olhar:[0,1]},bico:{boca:BICO,sob:.6},sopra:{boca:SOPRA,sob:.6},
  forca:{olho:FORTE,boca:FORCA,sob:-1.6,tomba:1},brava:{olho:FORTE,boca:TRISTE,sob:-1.6,tomba:1},lingua:{olho:FELIZ,boca:LINGUA,sob:1.6},foco:{olho:FORTE,boca:BOCAS[5][1],sob:-1.2,tomba:1},grito:{olho:FELIZ,boca:['.MMMMMMMMM.','MDDDDDDDDDM','MVVVVVVVVVM','MVVVVVVVVVM','MVVLLLLLVVM','.MVLLLLLVM.','..MMMMMMM..'],sob:2},
};
const SAI=[4,6,2,7,1,5,3],memo=new Map(); // colunas que somem quando o olho vira de lado
export function estreita(s,w){const k=s.join()+w;let r=memo.get(k);if(!r){const f=SAI.slice(0,Math.max(0,9-w));memo.set(k,r=s.map(l=>[...l].filter((_,i)=>!f.includes(i)).join('')));}return r;}
export const espelha=s=>{const k='e'+s.join();let r=memo.get(k);if(!r)memo.set(k,r=s.map(l=>[...l].reverse().join('')).map(l=>l.replace(/PPHH/g,'HHPP').replace(/PPPH/g,'HPPP').replace(/PPH/g,'HPP')));return r;};
// pupila olhando para o lado
export function olha(s,dx,dy){if(!dx&&!dy)return s;const k=s.join()+dx+dy;let r=memo.get(k);if(!r){const g=s.map(l=>[...l].map(c=>'PHIi'.includes(c)?'B':c));s.forEach((l,y)=>[...l].forEach((c,x)=>{if('PHIi'.includes(c)&&'Bb'.includes(g[y+dy]?.[x+dx]))g[y+dy][x+dx]=c;}));memo.set(k,r=g.map(l=>l.join('')));}return r;}
// meia largura do crânio (com h de 18 no topo a -18 no queixo)
const ALT=[0,5,12,20,26,31];
export function larguraRosto(r,y){const L=ROSTOS[r][1],q=(18-y)*32 /36;if(q<=0)return L[0]*.4;for(let i=1;i<6;i++)if(q<=ALT[i]){let t=(q-ALT[i-1]) /(ALT[i]-ALT[i-1]);t=i===1?Math.sqrt(t):i===5?t*t*.55+t*.45:t;return(L[i-1]+(L[i]-L[i-1])*t)*1.17;}return L[5]*1.17;}
