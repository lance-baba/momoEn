// Bunny's mornings and Duck's pond. All motion is sampled from the spoken cue.
window.momoScene=function(h,id){
 var R=h.root,G=h.group,B=h.ball,Q=h.box,C=h.tube,O=h.ring,P=h.prop,
     pi=Math.PI,sin=Math.sin,cos=Math.cos,abs=Math.abs,e=h.ease,
     red=0xf4434a,teal=0x168982,blue=0x3865c9,gold=0xffbd24,white=0xfff6dc,
     ink=0x352738,leaf=0x76bb3b,wood=0xab643c,water=0x52c6de,
     i,j,u,n,t,w,bob,run,draw;
 function at(a,b){return e((u-a)/((b||a+1)-a))}
 function during(a,b){return at(a,a+.45)-at(b,b+.45)}
 function arc(a,b){return sin(pi*at(a,b))}
 function prop(name,x,y,z,s,c){return P(name,R,x,y,z,s,c)}
 function animal(k,s){
  var a=h.animal(R,k,0,0,0,s);
  a.shadow=h.shade(R,0,.023,0,s,s*.63);a.size=s;
  return a
 }
 function act(a,x,y,z,look,step,reach,tilt,blink){
  a.position.set(x,y+.022*bob,z);a.shadow.position.set(x,.023,z);a.shadow.visible=a.visible;
  a.pose({blink:blink||Math.pow(Math.max(0,cos(4*u+x)),88),look:look||0,walk:run*(step||0),
   reach:reach||0,tilt:(tilt||0)+.055*w,wiggle:w*.38});
 }
 function shoe(c){
  var p=G(R);
  B(p,c,0,.16,.16,.275,.205,.41);C(p,c,0,.34,0,.245,.218,.37);
  C(p,white,0,.52,0,.272,.272,.092);C(p,ink,0,.57,0,.205,.205,.012);return p
 }
 function wear(p,a,k){
  var f=a.feet[k].position,s=a.size;
  p.position.set(a.position.x+s*f.x,a.position.y+s*(f.y-.17),a.position.z+s*f.z);p.scale.setScalar(s)
 }
 function bowl(x,y,z,c){
  var p=G(R,x,y,z);
  C(p,c,0,.23,0,.64,.41,.46);C(p,ink,0,.46,0,.57,.57,.01);
  O(p,white,0,.46,0,.616,.046).rotation.x=pi/2;return p
 }
 function pond(x,z,s){
  var p=G(R,x,0,z);p.scale.setScalar(s);
  B(p,water,0,.009,0,3.1,.028,1.85);
  for(var l=-1;l<=1;l+=2){
   B(p,0xbff9ef,1.7*l,.04,.83*l,.52,.012,.08);
   B(p,teal,-2*l,.04,l*.56,.46,.02,.35)
  }return p
 }
 function frog(){
  var p=G(R);
  B(p,leaf,0,.34,0,.44,.32,.34);B(p,white,0,.28,.22,.28,.21,.16);
  for(var l=-1;l<=1;l+=2){
   B(p,leaf,l*.23,.59,0,.19);B(p,ink,l*.23,.6,.16,.072);
   B(p,leaf,l*.27,.09,.09,.23,.09,.26)
  }return p
 }
 function cow(){
  var p=G(R);B(p,white,0,1,0,1,.64,.59);B(p,wood,-.44,1.16,.43,.38,.4,.18);
  B(p,white,.37,1.82,.18,.78,.72,.68);B(p,wood,.37,1.5,.77,.5,.31,.21);
  for(var l=-1;l<=1;l+=2){
   B(p,wood,.37+l*.75,2.14,.17,.28,.15,.17);
   C(p,gold,.37+l*.42,2.52,.14,.018,.13,.39);
   B(p,ink,.37+l*.31,1.94,.79,.075,.112,.075);
   B(p,ink,.37+l*.21,1.53,.96,.059);
   for(var k=-1;k<=1;k+=2)C(p,wood,.61*l,.32,.32*k,.165,.21,.63)
  }return p
 }
 function snail(){
  var p=G(R);
  B(p,0xffcf83,0,.14,0,.63,.14,.21);B(p,red,-.15,.47,0,.42);
  O(p,gold,-.15,.47,.34,.216,.046);B(p,gold,-.15,.47,.415,.065);
  B(p,0xffcf83,.44,.38,.04,.23,.3,.24);
  for(var l=-1;l<=1;l+=2){
   C(p,wood,.44+l*.12,.71,.1,.021,.023,.25);B(p,ink,.44+l*.12,.86,.1,.065)
  }return p
 }
 function bee(){
  var p=G(R);B(p,gold,0,0,0,.26,.19,.19);B(p,ink,0,0,0,.082,.197,.197);
  B(p,ink,-.151,.028,.144,.036);
  for(var l=-1;l<=1;l+=2)B(p,white,l*.113,.2,0,.089,.167,.07).rotation.z=-l*.64;
  return p
 }
 function ripple(){
  var p=O(R,0xd6fffb,0,.05,0,1,.025);p.rotation.x=pi/2;return p
 }
 var a=animal(id===540?'bird':id<544?'bunny':'duck',id===540?.62:1),
     m,cat,first,second,chair,ball,bowl1,food,cup,spoon,coat,rocks=[],dry,shadow,cloud,tree,
     baby,nest,wool,hat,duck,cow1,frog1,umbrella,drops=[],snail1,bee1,raft,fish,bubbles=[],
     bridge,third,flower,butterfly,basket,apple,bird,crumbs=[],moon,boat,bits=[],wave;
 if(id<539){
  h.sky(0x91dfdf,0xfff2c9,0xffcf92);
  prop('window',-1.8,1.52,-3,.94);prop('rug',0,0,.13,1.29,0x79c9bc)
 }else if(id===549){
  h.sky(0x1f2152,0x916fc0,0x38549b)
 }else{
  h.sky(id===542?0x7f9ac2:0x73d8ff,0xffefd1,id===544?water:0xb5dc75);
  prop('bush',-3.35,0,-3.3,1.25);prop('bush',3.38,0,-3.7,1.5);
  if(id!==542&&id!==539)prop('cloud',-2.2,3.63,-4,.73);
  if(id!==544&&id!==545)prop('flower',-2.84,0,-1.75,.93,red)
 }
 switch(+id){
 case 536:
  prop('bed',-1.95,0,-1.6,.9);chair=prop('chair',2.23,0,-1,1.13,red);
  ball=prop('ball',0,0,0,.8);cat=animal('cat',.77);
  first=shoe(blue);second=shoe(blue);var slipper=shoe(gold);slipper.scale.setScalar(1.75);
  draw=function(){
   var search=during(5,6),walk=at(15),peek=during(10,12),out=at(8),pull=at(12),put=at(14);
   act(a,-.72-.67*search-2.63*walk,.09+.83*abs(sin(2*pi*walk)),.28,.43-.95*search,walk?1:n===2?.82:0,arc(8),-.4*search);
   a.head.rotation.x=.48*search+.22*during(2,4);
   first.visible=n>=1;wear(first,a,0);first.position.y+=.79*(1-at(2));
   ball.visible=n>=6;ball.position.set(-1.9+2.74*at(6),.08,-1.5+2.91*at(6));
   cat.visible=n>=7;chair.rotation.z=.06*run*during(7,8);
   act(cat,2.2-.68*out+.18*run*peek,1.13*(1-out)+.81*arc(8)-.06*peek,-1+1.24*out,-.46,0,.52*arc(8),.18*w);
   cat.head.rotation.x=peek*.88;
   slipper.position.set(1.58+.21*run*peek,.07,1.15);slipper.rotation.z=peek*.24*w;
   second.visible=n>=12;wear(second,a,1);
   second.position.x+=(1-put)*1.71;second.position.y+=(1-put)*(.52+.52*pull)+.43*arc(14);
   second.position.z+=(1-put)*.57;
   h.view(0,1.62,0,7.64,16)
  };break;
 case 537:
  m=animal('bunny',1.17);prop('table',0,0,.77,.91);prop('chair',-1,.02,-.45,.77);
  bowl1=bowl(-.76,1.39,.96,teal);
  food=C(bowl1,0xffcf89,0,.47,0,.552,.552,.03);
  var banana=G(bowl1,0,.53,0);
  for(i=-1;i<=1;i++)C(banana,gold,.23*i,0,.12*i,.119,.119,.074);
  cup=G(R);C(cup,red,0,.34,0,.32,.28,.68);O(cup,red,.32,.36,0,.16,.054);
  spoon=G(R);B(spoon,0xc1d7eb,0,0,0,.153,.075,.23);C(spoon,0x859db9,0,.51,0,.049,.049,1);
  var note=G(R);B(note,blue,0,0,0,.15,.108,.09);Q(note,blue,.115,.23,0,.055,.45,.05);
  draw=function(){
   var hit=abs(sin(3*pi*t)),toCup=during(4,5)+during(8.45,9)+at(16.45),bite=arc(13,13.45)+arc(13.48,14);
   act(a,-1,.79,-.33,.28,0,.45*arc(9));
   act(m,1.26,.57,-.51,-.31,0,.33+.31*hit*during(7,8),.17*w);
   if(n===5||n===6)a.paws[1].position.set(.83,.72+.42*abs(sin((n-4)*pi*t)),1.03);
   bowl1.position.y=1.39+.87*(1-at(0));cup.visible=n>=3;cup.position.set(.48,1.39+.81*(1-at(3)),.87);
   banana.visible=n===12||n===13;food.visible=n<14;
   spoon.visible=n>=1;spoon.position.set(-.83+1.28*toCup+2.03*arc(13.48,14),
    1.88+.34*hit*(1-during(10,15))+.29*bite+1.53*arc(9,11),1.17-.74*bite);
   spoon.rotation.z=.67-.98*toCup+pi*2*at(9,11);
   note.visible=[2,4,6,7,8,15,16].indexOf(n)>=0;note.position.set(n===7?2.16:.14,2.72+t,1);note.rotation.z=.27*w;
   h.view(0,2.24,0,6.67,19)
  };break;
 case 538:
  m=animal('bunny',1.25);Q(R,wood,2.2,1.9,-2,2.16,3.8,.22,.105);B(R,gold,1.49,1.8,-1.81,.13);
  coat=G(R);C(coat,blue,0,.61,0,.54,.94,1.22);
  for(i=-1;i<=1;i+=2)Q(coat,teal,i*.52,.44,.67,.47,.49,.1,.04);
  for(i=0;i<3;i++)B(coat,gold,0,.26+i*.31,.94-.1*i,.066);
  dry=B(R,wood,0,0,0,.22,.44,.069);
  for(i=0;i<2;i++)rocks.push(B(R,0x737894,0,0,0,.2,.17,.16));
  first=shoe(red);
  draw=function(){
   var go=at(1),lift=at(8),x=-1.72+.56*at(2)+.55*at(5)+.68*at(9)+.42*at(12)+1.48*at(14);
   act(a,x,.08,.27,.27,[2,5,9,12,14].indexOf(n)>=0?1:0,during(10,11)*.43);
   act(m,4.93-2.89*at(7.5,8.45)+2*at(14),0,-.74,-.42,0,.39*during(8,10),.24*arc(11));
   coat.position.set(x*go+1.17*(1-go),.09+.52*lift,.29);coat.scale.y=1-.33*lift;
   dry.visible=n===3||n===4;dry.position.set(x-.58,.58+1.07*at(3),1.27);dry.rotation.z=.64+.38*run;
   for(i=0;i<2;i++){
    rocks[i].visible=n===6||n===7;rocks[i].position.set(x+.64+(i-.5)*(.37+.39*abs(run)),.54+1.06*at(6),1.23)
   }
   wear(first,a,1);first.scale.x=1+.17*run*lift;
   h.view(0,2,0,7.35,14)
  };break;
 case 539:
  m=animal('bunny',1.16);B(R,gold,-2.3,3.34,-2,.53);cloud=prop('cloud',0,2.79,-1.8,1.34);
  tree=prop('tree',2.32,0,-.81,1.09);
  shadow=G(R);
  B(shadow,teal,0,0,-.61,.58,.013,.65);B(shadow,teal,0,0,-1.56,.86,.013,.76);
  for(i=-1;i<=1;i+=2)B(shadow,teal,i*.45,0,-2.62,.21,.014,.8).rotation.y=-.17*i;
  draw=function(){
   var bend=arc(2)+arc(13),hop=arc(3)+arc(14),hide=during(9,10),x=-1.67+2.22*at(5)+2.37*hide;
   act(a,x,.93*hop,-.2-1.34*hide,.21,n===5?1:0,.61*(hop+arc(4)));
   a.head.rotation.x=.65*bend+.21;a.scale.y=1-.34*bend;
   shadow.position.set(x,.032,a.position.z+.51*hop);shadow.scale.set(1,.95,1-.39*bend);
   shadow.rotation.y=-.42;shadow.visible=u<7.7||u>10.45;
   cloud.position.x=-6+3.7*at(7)+8.23*at(10);
   act(m,-5+3.28*at(11,12),0,-1.13,.42,n===11?1:0,.48*arc(12));
   h.view(0,1.52,0,8,25)
  };break;
 case 540:
  prop('tree',1.91,0,-1.26,1.32);
  Q(R,wood,1.48,2.71,-.33,2.1,.22,1.6,.11);
  nest=bowl(1.51,2.74,.22,wood);baby=animal('chick',.46);m=animal('sheep',1);
  B(R,0x88899a,-1.77,.29,.74,.55,.31,.45);
  dry=B(R,wood,0,0,0,.44,.088,.23);wool=G(R);
  for(i=-1;i<=1;i++)B(wool,white,.25*i,0,0,.26);
  draw=function(){
   var down=at(3),up=at(11),sleep=at(12),rub=during(9,10);
   act(a,.14-1.66*down+2.44*at(7,10),3.07-2.83*down+3.26*up+.22*w,.54,.46,0,.51+.4*run);
   act(baby,1.48,3.09-.21*sleep,.24,-.28,0,0,.65*sleep,sleep);baby.shadow.visible=false;
   act(m,5.61-2.68*at(8)+.19*run*rub,0,-.55,-.38,n===8?1:0,0,.17*run*rub);
   dry.visible=n>=6;dry.position.set(-.28+.47*w*(1-at(6)),4.64*(1-at(6))+.1,.98);dry.rotation.z=.53*w*(1-at(6));
   wool.visible=n>=10;wool.position.set(1.96-.69*up,1.48+1.81*up,.04+.78*up);
   h.view(0,2.17,0,7.78,13)
  };break;
 case 541:
  prop('tree',-1,0,-2,.81);pond(1.25,1,.86);
  for(i=-2;i<=2;i++)Q(R,white,i*.5,.63,-1.45,.32,1.26,.15,.06);
  Q(R,wood,0,.65,-1.55,2.84,.2,.16);
  hat=G(R);C(hat,gold,0,0,0,1,1,.097);C(hat,gold,0,.24,0,.48,.63,.48);C(hat,red,0,.12,0,.62,.65,.14);
  cow1=cow();duck=animal('duck',.63);frog1=frog();
  draw=function(){
   var fly=at(3,5.5),off=at(6.32,7.65),dip=at(8),back=at(10),on=at(13),x=-2.53+3.71*fly+1.16*off-3.62*back-1.25*on;
   act(a,-2.53,0,.35,.36,0,.76*(arc(2)+during(12,13)));
   cow1.position.set(.81,0,-.44);cow1.rotation.z=.18*run*arc(6);
   act(duck,2.34+2.66*dip,.06-.49*arc(8),1.38,-.41);
   hat.position.set(x,2.16+.38*fly+2.1*arc(3,5.5)+1.83*arc(6.32,7.65)-1.1*off-.86*dip+.49*at(12)+1.09*on,1.44-.99*(1-fly+on));
   hat.rotation.z=.37*w*(fly-on)+pi*(dip-at(12));
   frog1.visible=n>=9;frog1.position.set(3.52*(1-at(9))+(x+1.25*on)*at(9)+3.74*at(11),.61+1.31*(arc(9)+arc(11))-.52*at(11),1.54);
   h.view(0,2.29,0,8.13,12)
  };break;
 case 542:
  prop('house',2.54,0,-2.26,1.05);pond(-1.12,.57,.55);
  first=shoe(red);second=shoe(red);bowl1=bowl(1.15,0,.93,blue);
  umbrella=G(R);C(umbrella,gold,0,0,0,.09,1.72,.66);C(umbrella,ink,.61,-1.48,0,.035,.035,2.29);
  for(i=-3;i<=3;i++)B(umbrella,i%2?gold:red,i*.46,-.32,.53,.27,.15,.15);
  for(i=0;i<25;i++)drops.push(B(R,0x2588e7,0,0,0,.052,.14,.052));
  wave=ripple();
  draw=function(){
   var open=at(2),x=-2.21+1.14*at(4)+1.52*at(6),flip=at(8),play=at(13);
   act(a,x,.054+.53*arc(4)+.29*abs(run)*during(5,6),.13,.19,n===4?1:0,.47*open*(1-play));
   wear(first,a,0);wear(second,a,1);
   umbrella.visible=n>=2&&n<13;umbrella.position.set(x,1.35+2.34*open+2.54*at(11),0);umbrella.scale.x=.1+.9*open;
   bowl1.rotation.z=pi*flip;bowl1.position.y=.49*flip+.69*arc(8)+.07*play*abs(run);
   wave.position.set(-1.12,.06,.54);wave.scale.setScalar(.31+.86*(u*2%1));wave.visible=n===4||n===5;
   if(n>=13)for(i=0;i<2;i++)a.paws[i].position.set(.46+.41*i,.54+.42*Math.max(0,run*(i?1:-1)),.91);
   for(i=0;i<drops.length;i++){
    var d=drops[i],phase=(i*.382+u*2.3-.72*at(10))%1;
    d.visible=n<2?i<=n:n<11||n===11&&i===0;
    if(n<2||n===11)d.position.set(n===11?1.15:x+(n?i-.5:0),5-at(n,n+.8)*(n===11?4.48:n?1.83:3.55),n?.31:.79);
    else{
     d.position.set(i<3?1.14+.19*(i-1):i*2.31%8-4,5.38*(1-phase),i<3?.9:i%3-.9);
     if(abs(d.position.x-x)<1.59*open&&d.position.y<umbrella.position.y-.14)d.visible=false
    }
   }
   h.view(0,2.08,0,7.87,14)
  };break;
 case 543:
  tree=prop('tree',.51,0,-1.57,.95);flower=prop('flower',2.79,0,.25,2.21,gold);
  B(R,0x808092,-.85,.26,.47,.55,.28,.51);snail1=snail();bee1=bee();
  raft=B(R,teal,0,0,0,.96,.09,.61);
  draw=function(){
   var ride=at(8.52,11),angle=2*pi*at(10),home=at(14),x=-2.53+.64*at(2)+1.88*at(3)-.96*at(6)+2.99*ride-4.21*home;
   act(a,x,1.31*arc(3)+.68*arc(9),.21-2.66*sin(angle/2),.51-.98*during(4,9),n>=8&&n<=10||n===14?1:0,.6*arc(7));
   raft.position.set(-.63-1.35*at(6)+2.99*ride-4.21*home,.11+.63*arc(9)+.67*arc(6),1.18-.72*sin(angle));
   snail1.position.set(-3.22+.79*at(2)+.45*at(8,8.52)+2.99*ride-4.21*home,.2*at(8,8.52)+.63*arc(9),1.18-.72*sin(angle));
   bee1.visible=n>=12;bee1.position.set(2.78-.57*at(12),1.41+.85*at(12)+.1*w,.51);bee1.scale.setScalar(1.28*at(12));
   h.view(0,1.78,0,8,17)
  };break;
 case 544:
  m=animal('duck',1.18);fish=G(R);B(fish,red,0,0,0,.51,.29,.23);B(fish,ink,-.28,.09,.19,.05);
  C(fish,gold,.57,0,0,.32,.03,.5).rotation.z=-pi/2;
  for(i=0;i<3;i++){
   var bubble=G(R);bubbles.push(bubble);
   O(bubble,white,0,0,0,.72,.027);B(bubble,white,-.4,.37,0,.116,.07,.08);
   if(!i){
    var sun=B(bubble,gold,.24,.31,0,.167),rainbow=G(bubble);
    for(j=0;j<4;j++)h.mesh(rainbow,new h.T.TorusGeometry(.41-j*.058,.031,6,24,pi),[red,gold,leaf,blue][j],0,-.38,0)
   }
  }
  for(i=0;i<2;i++)for(j=-1;j<=1;j++)O((i?a:m).eyes[j===1?1:0],gold,0,0,.048,.057,.014).name='gleam';
  draw=function(){
   var kiss=arc(11),pop=at(6.36,6.56),again=at(13);
   act(a,-1.57+.55*arc(6)+.78*kiss,.1*w,.04,.49+.41*kiss,0,.71*arc(6));
   act(m,1.59-.87*kiss,-.11*w,0,-.52-.49*kiss,0,0,.22*kiss);
   fish.position.set(4.62-5.19*at(1),.28+.1*w,2.23);
   bubbles[0].position.set(0,.56+2.19*(at(2)-pop+again)+.12*w,1);
   bubbles[0].scale.setScalar(at(2)-pop+again+.27*arc(6.31,6.56));sun.visible=n>=3;rainbow.visible=n>=4;
   for(i=1;i<=2;i++){
    bubbles[i].position.set(-.97+.61*i+(i===2?5*at(9):0),.41+1.92*at(8)+(i===1?4*at(9):0),1.85);
    bubbles[i].scale.setScalar(.54*at(8));a.eyes[i-1].getObjectByName('gleam').visible=m.eyes[i-1].getObjectByName('gleam').visible=n===14
   }
   h.view(0,1.43,0,6.98,20)
  };break;
 case 545:
  a.size=.66;a.scale.setScalar(.66);m=animal('duck',.61);third=animal('duck',.56);
  pond(0,.17,1.36);bridge=G(R);
  for(i=-4;i<=4;i++)Q(bridge,wood,i*.451,1-.039*i*i,0,.466,.19,1.29,.046).rotation.z=-i*.164;
  for(i=-1;i<=1;i+=2)C(bridge,wood,i*1.23,.4,0,.095,.14,.76);
  for(i=0;i<3;i++)B([a,m,third][i].head,[red,teal,gold][i],0,.69,.1,.35,.19,.34);
  draw=function(){
   var cross=at(11,12.78),again=at(14);
   function walk(p,x,jump,step,z){
    act(p,x,Math.max(0,1.11-.193*x*x)+jump,z,.45-.92*during(7,9),step,jump*.58)
   }
   walk(a,-1.65+4.73*at(2)-3.38*at(7)+3.65*cross-.51*again,0,n===2||n===7||n===11?1:0,0);
   walk(m,-2.89+4.91*at(3)-4.8*at(8)+4.31*cross,abs(sin(3*pi*at(3)))*.68,n===8||n===11?1:0,.06);
   walk(third,-3.57+1.22*at(3)+.85*at(10)+3.96*cross-3.2*again,.63*arc(12),n>=10?1:0,.78*(1-at(10))+.74*again);
   third.scale.y=.56-.17*during(4,9);third.head.rotation.x=.6*during(5,7);
   h.view(0,1.23,0,8.38,23)
  };break;
 case 546:
  pond(-1.73,.35,.88);frog1=frog();cow1=cow();m=animal('bunny',1);
  first=shoe(red);second=shoe(red);var sock=shoe(blue);
  draw=function(){
   var push=at(1),tryOn=arc(4),small=arc(6),here=at(9),fit=at(13),go=at(14);
   act(a,-2.84+1.66*push,.07,.29,.46,n===1?1:0,.38*arc(1),-.89*arc(7));
   frog1.position.set(4.83-3.77*at(3)-.61*tryOn+4*at(5),.1+.83*arc(3)+.26*tryOn,.95);
   cow1.position.set(5.24-3.63*at(5)-.57*small+4*at(8),.23*small,.43);
   act(m,4.93-3.24*here-1.96*go,1.13*arc(12),.78,-.43,n===9||n===14?1:0,.69*arc(12));
   wear(second,m,1);wear(sock,m,0);sock.visible=n<13;
   wear(first,m,0);first.position.x+=(-3.56+1.56*at(0)+2.36*push-1.4)*(1-fit);
   first.position.y=.09*(1-fit)+.67*arc(13)+fit*first.position.y;
   first.scale.setScalar(1.49-.49*fit);first.rotation.z=.31*w*(1-push);
   h.view(0,1.69,0,7.48,18)
  };break;
 case 547:
  pond(-2.71,-.48,.8);m=animal('bear',1.05);
  flower=prop('flower',0,0,.04,2.4,white);
  B(flower,teal,.21,.29,0,.28,.06,.15).rotation.z=.38;
  snail1=snail();snail1.scale.setScalar(.57);snail1.position.set(.46,0,.47);
  bee1=bee();butterfly=G(R);
  B(butterfly,ink,0,0,0,.047,.22,.068);
  for(i=-1;i<=1;i+=2){
   B(butterfly,0xf05a94,i*.17,.09,0,.163,.19,.08);
   B(butterfly,gold,i*.12,-.11,0,.107,.124,.07)
  }
  first=shoe(blue);second=shoe(blue);
  draw=function(){
   var home=at(8)-at(10),sniff=arc(2),sit=at(12);
   act(a,-1.6+.65*sniff-2.84*home,.09,.51,.51+.37*sniff,n===8||n===10?1:0,.56*arc(11),-.31*sniff,sniff);
   act(m,-7+1.04*at(8)+7.66*at(10),.05,-.46,.44-.94*at(10),n===10?1:0,.62*arc(14));
   m.scale.y=1.05-.21*sit;wear(first,m,0);wear(second,m,1);first.visible=second.visible=u>9.35;
   bee1.position.set(-.25-.44*arc(13),1.74+.13*w+.74*arc(13),.56);bee1.visible=n>=4;
   butterfly.position.set(.61,1.86+.064*bob,.21);butterfly.rotation.y=w*.64;butterfly.visible=n>=5;
   h.view(-5.27*home,1.42-.53*arc(6),0,6.41-1.65*during(4,7),16)
  };break;
 case 548:
  m=animal('bear',1.03);bird=animal('bird',.46);
  pond(-2.49,-.61,.84);prop('tree',2.41,0,-1.1,1.11);prop('tree',9.31,0,-1.78,1.31);
  C(R,wood,4.62,.36,-.71,.36,.36,2.21).rotation.z=pi/2;
  B(R,0x858598,6.83,.52,-.43,1.14,.56,.76);
  basket=bowl(0,0,0,wood);O(basket,wood,0,.56,0,.48,.063);
  apple=prop('apple',0,0,0,.76);
  var bread=B(R,0xe69638,0,0,0,.41,.19,.23);
  for(i=0;i<8;i++)crumbs.push(B(R,0xffb539,0,0,0,.115,.083,.105));
  draw=function(){
   var out=at(1)+1.69*at(3)+2.25*at(4)+2.71*at(5),back=at(12,14),x=out-7.65*back;
   var step=n===1||n>=3&&n<=5||n===12||n===13;
   act(a,x+.73,.04,.29,.46-.98*during(6,14),step?1:0,.64*arc(14));
   act(m,x-1.14,0,.33,.4-.82*during(12,14),step?1:0,.58*arc(14));
   basket.position.set(x-.37,.53-.49*during(6,11),1.27);
   apple.position.set(x-.36+.96*arc(6,6.48)-.75*arc(6.5,7),1+ .42*arc(6),1.19);apple.visible=n<7;
   bread.position.set(x+.13,1.06+.09*w,1.04);bread.visible=n<6;
   for(i=0;i<8;i++){
    var fall=at(3.67+.28*i,4.06+.28*i);
    crumbs[i].visible=u>=3.67+.28*i&&u<(i===7?9.65:7.7);
    crumbs[i].position.set(2.43+i*.68,1.04-.94*fall,1.83)
   }
   act(bird,7.26-9.61*back,.47+.36*w-.39*arc(9)+2.48*at(11)-1.06*at(14),1.87,.25-.67*back,0,.6+.53*run);
   bird.visible=n>=9;bird.shadow.visible=bird.visible;bird.head.rotation.x=arc(9);
   h.view(x,1.73,0,7.34,18)
  };break;
 case 549:
  m=animal('duck',1.09);moon=B(R,white,1.42,3.97,-3,.63);
  for(i=0;i<17;i++)B(R,white,(i*2.51%8)-4,2.36+(i*1.27%2.37),-4,.027+i%3*.019);
  prop('bush',-3.43,0,-3,1.31,0x254271);prop('bush',3.49,0,-3,1.18,0x254271);
  var reflection=B(R,white,0,.04,1.62,.77,.024,1.27),face=G(R);
  B(face,0x98add4,0,.05,0,.65,.02,.81);B(face,gold,0,.079,-.57,.29,.02,.22);
  for(i=-1;i<=1;i++)B(face,ink,.26*i,.079,-.21,.057,.02,.078);
  for(i=0;i<15;i++)bits.push(B(R,white,0,.05,0,.172,.024,.103));
  boat=prop('boat',0,0,0,.47,red);wave=ripple();
  draw=function(){
   var broken=at(4)-at(6),swim=at(3)-at(7),look=at(10)-at(13),x=-2.21+1.63*swim+.88*at(8);
   act(a,x,.07*w,-.17,.45,0,.49*arc(14));a.head.rotation.x=.31-.87*look;
   act(m,5.23-3.72*at(10),.05*bob,-.43,-.41,0,.79*arc(11));m.head.rotation.x=-.47*look;
   reflection.scale.x=.77*(1-broken);reflection.scale.z=1.27*(1-broken);
   wave.position.set(0,.081,1.62);wave.scale.setScalar(.83+broken+.09*w);
   for(i=0;i<bits.length;i++){
    bits[i].visible=broken>.02;bits[i].position.set(broken*1.25*sin(8*i+w*.32),.06,1.62+broken*1.49*cos(i*4.71+w*.33));bits[i].scale.x=.18*broken
   }
   boat.visible=n>=8;boat.position.set(-3.62+3.25*at(8)+2.78*at(9),.09+.06*w,1.88);boat.rotation.z=.12*w;
   face.position.set(x,.01,1.42);face.scale.setScalar(at(13));
   h.view(0,1.61+.43*look,0,8,22)
  };break;
 }
 return function(cue,progress){
  n=cue;t=progress;u=n+t;w=sin(u*pi*2);bob=cos(u*pi*2);run=sin(u*pi*4);draw()
 }
};
