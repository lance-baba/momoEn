// Little Tree Post Office and Ben's restaurant. Cue ranges are half-open.
window.momoScene=function(h,id){
 var R=h.root,G=h.group,B=h.ball,Q=h.box,C=h.tube,O=h.ring,P=h.prop,L=h.label,
  red=0xe64443,blue=0x348ccc,gold=0xffbd24,milk=0xfff5da,ink=0x233954,leaf=0x80c644,
  green=0x198677,wood=0xac613e,pink=0xff8399,lilac=0xb071e5,pi=Math.PI,sin=Math.sin,
  n,t,u,i,tracks=[],pip,ben,dot,bea,duck,mouse,fred,mail,door,table,bed,cart,bike,pot,food,note;
 h.sky(0x68d2ef,0xfff2cd,id<574?0xbde48d:0xffdb9c);
 function tick(fn){tracks.push(fn)}
 function show(o,a,b){
  tick(function(){o.visible=u>=a&&(b==null||u<b)});return o
 }
 function shot(a,b,x,y,z){return show(G(R,x,y,z),a,b)}
 function move(a,d){return h.ease((u-a)/(d||1))}
 function arc(a,d){return sin(pi*move(a,d))}
 function pop(o,a){tick(function(){o.scale.setScalar(move(a,.43)+.14*arc(a,.5))});return o}
 function actor(kind,x,s,a,b,z,y){
  var p=shot(a||0,b,x,y||0,z||0),m=p.m=h.animal(p,kind,0,0,0,s);
  h.shade(p,0,.014,0,s,s*.58);
  tick(function(){
   var f=u*5+x;
   m.position.y=.035*(1+sin(f));
   m.pose({look:(x<0?1:-1)*.34,tilt:.095*sin(f*.53),blink:Math.pow(Math.max(0,sin(f*.76)),90),
    wiggle:sin(f),wave:.44*arc(n)*(n%2==(x<0?0:1))})
  });return p
 }
 function bird(a,b,x,y){var p=actor('bird',x,.59,a,b,0,y);tick(function(){p.position.y=y+.12*sin(8*u)});return p}
 function bee(a,b){
  var p=shot(a,b,2,2,0);
  B(p,gold,0,0,0,.58,.44,.44);B(p,ink,.27,0,0,.13,.425,.4);
  for(var j=-1;j<=1;j+=2){
   B(p,milk,j*.2,.47,0,.22,.38,.12).rotation.z=-j*.53;
   B(p,ink,j*.17-.1,.04,.411,.05,.075,.04)
  }
  tick(function(){p.position.y=2+.15*sin(8*u);p.rotation.z=.13*sin(10*u)});return p
 }
 function frog(a,b){
  var p=shot(a,b,1.92,0,0);
  B(p,leaf,0,.57,0,.6,.58,.5);B(p,milk,0,.52,.33,.43,.45,.24);
  B(p,leaf,0,1.24,0,.9,.56,.62);
  for(var j=-1;j<=1;j+=2){
   B(p,leaf,j*.42,1.64,0,.35);B(p,milk,j*.42,1.65,.14,.285);
   B(p,ink,j*.42,1.66,.38,.115);
   B(p,green,.55*j,.17,.2,.42,.16,.36)
  }
  B(p,ink,0,1.12,.61,.23,.054,.035);
  tick(function(){p.position.y=1.65*arc(a)+.13*Math.abs(sin(6*u));p.rotation.z=.09*sin(5*u)});return p
 }
 function snail(a,x){
  var p=shot(a,null,x,0,1);
  B(p,gold,0,.21,0,.87,.21,.29);B(p,wood,.21,.64,0,.54,.54,.34);
  O(p,gold,.21,.64,.29,.29,.054);
  B(p,gold,-.54,.47,0,.31,.38,.28);
  for(var j=-1;j<=1;j+=2){
   C(p,gold,-.54+j*.15,.91,0,.04,.04,.41);
   B(p,milk,-.54+j*.15,1.12,0,.14);B(p,ink,-.55+j*.15,1.12,.12,.064)
  }
  tick(function(){p.rotation.z=.07*sin(5*u)});return p
 }
 function mice(p,x,y,s){
  var m=G(p,x,y,.12);m.scale.setScalar(s);
  B(m,blue,0,.29,0,.32);B(m,0xb1a2a2,0,.74,0,.48,.43,.39);
  for(var j=-1;j<=1;j+=2){
   B(m,pink,j*.34,1.03,0,.23,.23,.12);B(m,ink,j*.17,.76,.37,.055)
  }
  B(m,ink,0,.63,.4,.082);return m
 }
 function basket(p,x,y,z){
  var b=G(p,x,y,z);
  C(b,0xe59742,0,.26,0,.68,.52,.52);C(b,wood,0,.5,0,.708,.71,.09);O(b,wood,0,.52,0,.54,.053);return b
 }
 function cycle(a,b){
  var p=shot(a,b,0,0,1);
  P('bike',p,0,0,0,1,gold);Q(p,blue,-.35,1.35,0,.51,.15,.27,.07);
  basket(p,.98,1,0).scale.setScalar(.78);mice(p,-.35,1.37,.73);return p
 }
 function wagon(a,b,color){
  var p=shot(a,b,0,0,.84);
  Q(p,color,0,.63,0,2.58,.46,1.45,.11);
  for(var j=-1;j<=1;j+=2){
   B(p,ink,j*.82,.34,.68,.345,.345,.17);B(p,gold,j*.82,.34,.85,.135,.135,.04)
  }
  Q(p,ink,1.61,.94,0,1.22,.092,.09).rotation.z=.65;return p
 }
 function umbrella(p,x,y){
  C(p,ink,x,y-.86,0,.043,.043,1.81);C(p,red,x,y,0,.11,1.48,.58);
  for(var j=-2;j<=2;j++)B(p,j%2?milk:red,x+j*.56,y-.28,.14,.33,.15,.56)
 }
 function envelope(a,b,x,y,w){
  var p=shot(a,b,x,y,1.35);
  Q(p,milk,0,0,0,1.63,1.05,.086,.042);
  for(var j=-1;j<=1;j+=2)Q(p,0xe39e61,j*.38,.19,.048,.92,.042,.02).rotation.z=j*.56;
  B(p,red,0,-.05,.061,.136,.136,.044);
  if(w)L(p,w,0,-.307,.082,1.4,.31,milk,ink);
  tick(function(){p.rotation.z=.082*sin(4*u)});return p
 }
 function office(b){
  var p=shot(0,b,0,0,-3.1);
  C(p,wood,0,2,0,1.69,2.15,4.4);
  for(var j=-1;j<=1;j++)B(p,j?green:leaf,1.55*j,4.69,0,1.86,1.38,1.77);
  Q(p,green,0,1.29,2,2.06,2.63,.28,.14);
  Q(p,ink,0,1.67,2.15,1.12,.176,.06,.03);B(p,gold,.71,1.1,2.19,.125);
  L(p,'Little Tree Post Office',0,3.08,2.17,4.17,.61,wood,milk);
  return p
 }
 function pond(a,b){
  var p=shot(a,b);
  P('house',p,1.8,0,-3.6,1,green);
  B(p,0x58c7e4,.67,.012,.3,2.9,.06,1.78);B(p,leaf,1.88,.08,.39,1.15,.05,.77)
 }
 function flowers(a,b,color){
  var p=shot(a,b,1.6,0,1);
  for(var j=-2;j<=2;j++)P('flower',p,.47*j,0,.15*(j%2),1+.21*(j%2),color)
 }
 function bowl(p,x,y,z,s){
  var q=G(p,x,y,z);q.scale.setScalar(s);
  C(q,blue,0,.29,0,.71,.4,.58);C(q,milk,0,.57,0,.74,.74,.09);
  q.soup=C(q,0xff9826,0,.621,0,.64,.64,.022);
  for(var j=-1;j<=1;j++)steam(q,j);
  return q
 }
 function steam(p,j){
  var v=B(p,milk,j*.29,.9,0,.06,.17,.06);
  tick(function(){var f=(u*1.77+j*.33+1)%1;v.position.set(.3*j+.05*sin(7*f),.73+f*.67,0);v.scale.y=.17*sin(pi*f)})
 }
 function carrot(p,x,y){
  var q=G(p,x,y,.18);
  C(q,0xff7317,0,0,0,.23,.026,.92);
  for(var j=-1;j<=1;j++)B(q,green,j*.09,.57,0,.079,.24,.067).rotation.z=-j*.46;
  q.rotation.z=-.47;return q
 }
 function roll(p,x,y,z){
  var q=G(p,x,y,z);
  B(q,0xdc8231,0,.224,0,.414,.24,.34);
  for(var j=-1;j<=1;j++)B(q,milk,j*.169,.39,.089,.036,.082,.145).rotation.z=-.38*j;
  return q
 }
 function pie(p,x,y,z){
  C(p,wood,x,y+.16,z,.66,.52,.31);C(p,gold,x,y+.33,z,.65,.65,.099);
  for(var j=-1;j<=1;j++)B(p,wood,x+j*.22,y+.38,z,.047,.035,.18)
 }
 function furniture(a,b){
  var p=shot(a,b,0,0,.91);
  P('table',p,0,0,0,.755);return G(p,0,1.15,0)
 }
 function bell(p,x,y){
  var q=G(p,x,y,0);
  C(q,gold,0,.27,0,.16,.35,.48);B(q,wood,0,.6,0,.115);
  tick(function(){q.rotation.z=arc(n)*sin(18*t)*.4});return q
 }
 for(i=-1;i<=1;i+=2){
  P('tree',R,i*3.78,0,-4.49,1.08);P('bush',R,i*4.11,0,-2.1,1.25);
  P('flower',R,i*3.66,0,1.21,.81,i<0?gold:red)
 }
 if(id<574){
  pip=actor('bunny',-2.26,1,0,id===571?13:null);
  var bag=show(G(pip.m,-.38,.56,.64),id===568?5:0,id===573?0:null);
  Q(bag,wood,0,0,0,.86,.67,.38,.11);Q(bag,gold,0,.11,.2,.78,.27,.054,.024);
  Q(bag,wood,.2,.49,-.17,.105,1.16,.079).rotation.z=-.47
 }else{
  ben=actor('bear',-2.28,1.22,0,id===579?2:null);
  var hat=G(ben.m.head,0,.79,0);
  Q(hat,milk,0,0,0,1.1,.51,.88,.17);
  for(i=-1;i<=1;i++)B(hat,milk,i*.395,.32,0,.37,.38,.49);
  if(id!==576){
   var cafe=shot(0,({577:5,578:8,579:4})[id],0,0,-3.1);
   Q(cafe,0xffcc8a,0,2.2,0,7.62,4.4,.35,.13);
   P('window',cafe,0,1.38,.24,1.06,green);
   for(i=-6;i<=6;i++)Q(cafe,i%2?milk:red,i*.6,4.26,.5,.61,.48,1.18,.12).rotation.x=.29
  }
 }
 switch(id){
 case 568:
  door=office(13);
  var desk=shot(2,5,0,0,.77);
  P('box',desk,.15,0,0,.89);P('pencil',desk,.4,.59,0,.87).rotation.z=-.39;
  for(i=0;i<4;i++)Q(desk,milk,-.15,.69+i*.079,.2,1,.079,.54);
  dot=bird(6,null,2,1);mail=envelope(7,16,0,1.59);
  pond(13);fred=frog(14);
  B(shot(16),milk,-2.51,4,-3,.46);
  L(shot(11,13),'♪',1,2.59,1,.54,.58,blue);
  L(shot(16),'♫',.14,3,0,.88,.78,green);
  tick(function(){
   if(n===1)pip.m.paws[1].position.set(1.02+.19*sin(19*t),1.44,.26);
   if(n===9)pip.m.pose({ears:.94});
   pip.position.x=-2.26+.52*arc(1)+1.12*arc(13);
   if(n===13)pip.m.pose({walk:sin(19*t)});
   dot.position.x=2+2.64*(1-move(6))-2.1*move(12);
   dot.visible=n>=6&&(n<13||n===16);
   dot.m.scale.setScalar(.59+.15*arc(12));
   mail.position.x=.85-1.86*move(12)+2.28*move(14);
   if(n===16)h.sky(0x223b70,0x957ebd,0x589f92);else h.sky(0x68d2ef,0xfff2cd,0xbde48d)
  });break;
 case 569:
  pond(0,8);duck=actor('duck',2,.79,0,1);frog(4,5);
  actor('duck',-.2,.67,4,5,-1);umbrella(pip,-.34,3.72);
  B(bag,ink,0,-.23,.208,.082,.078,.02);
  var rain=shot(0,11);
  for(i=0;i<28;i++)Q(rain,0x54a9de,0,0,0,.034,.27,.034).rotation.z=-.23;
  mail=envelope(2,13,.08,1.79);
  for(i=-1;i<=1;i++)B(mail,blue,i*.307,.02,.13,.332,.31-.09*i*i,.039);
  P('flower',mail,0,-.56,-.126,1.17).rotation.y=pi;
  bea=bee(8,12);flowers(8,12,red);P('window',shot(12),2,.49,-1,.95);
  actor('duck',2,.91,12);
  Q(shot(11,13),0xd89757,.08,1,1.57,1.85,1.19,.36,.13);
  var coat=shot(13,null,1,1.19,1.58);
  Q(coat,gold,0,0,0,1.16,.93,.59,.22);Q(coat,red,0,.13,.29,1,.11,.04);
  tick(function(){
   rain.children.forEach(function(v,j){v.position.set((j*3.61)%8-4,5-((u*9+j*1.77)%5),1.87)});
   mail.rotation.y=pi*move(6);mail.position.y=1.79-.78*move(11);
   coat.position.set(1-3.64*move(13),1.19-.59*move(13),1.58-.87*move(13));
   if(n===8)pip.m.pose({walk:sin(u*17)})
  });break;
 case 570:
  office(5);ben=actor('bear',2.43,1.03,3);cart=wagon(3,10,red);
  var gift=shot(0,11,0,1.14,1);
  Q(gift,0xe98955,0,0,0,2.5,2.26,1.54,.12);
  var tie=G(gift);
  Q(tie,gold,0,0,0,.32,2.31,1.57);Q(tie,gold,0,.21,0,2.54,.25,1.58);
  for(i=-1;i<=1;i++)O(tie,gold,i*.24,1.19,0,.23,.055);
  L(tie,'Happy birthday, Mouse!',0,.32,.81,2.32,.43,milk,red);
  var steps=shot(5,10,0,0,-1.7);
  for(i=0;i<4;i++)Q(steps,wood,1.38+i*.48,.22*(i+1),0,.5,.44*(i+1),1);
  Q(steps,ink,2.65,.42,.54,.69,.84,.09,.045);
  mouse=mice(shot(10,11),1.55,0,.76);bike=cycle(11);
  var riders=shot(13);for(i=0;i<6;i++)mice(riders,.57+i%3*.38,1.32+Math.floor(i/3)*.32,.397);
  L(shot(8,9),'♪',.9,3.26,1,.48,.55,red);
  tick(function(){
   cart.position.x=5-5*move(3);ben.position.x=2.43+2*(1-move(3));
   gift.position.set(.12*arc(2),1.14+.84*(move(4)-move(5))+.48*arc(4)+.63*arc(7),1);
   gift.rotation.z=1.33*sin(2*pi*move(7));tie.scale.setScalar(1-move(10));
   gift.scale.setScalar(1-move(10.58,.42));
   if(n===14){
    pip.m.pose({walk:sin(22*t)});ben.m.pose({walk:sin(22*t)})
   }
   bike.position.x=.68*sin(2*pi*move(14));
   riders.position.x=bike.position.x
  });break;
 case 571:
  office(6);
  var squirrel=actor('bear',2,.84,0,12);
  B(squirrel.m,0xc16d31,1,.84,-.33,.5,.94,.39).rotation.z=-.35;
  mail=envelope(0,13,0,1.15);
  B(shot(3,6),gold,0,4,0,.82);
  var melon=shot(4,6,0,2.48,.82);
  B(melon,green,0,0,0,.86,.54,.29);B(melon,red,0,.09,.08,.76,.48,.25);
  for(i=-1;i<=1;i++)B(melon,ink,i*.28,.12,.34,.045,.086,.02);
  flowers(7,13,lilac);bea=bee(6,9);bea.scale.setScalar(.49);
  var petals=shot(9,11,0,.33,1.67);
  for(i=-2;i<=2;i++)B(petals,lilac,i*.15,.06*(i%2),0,.11,.17,.06).rotation.z=-i*.52;
  B(show(G(petals),10),pink,0,-.08,-.08,.43,.38,.18);
  L(shot(11,12),'Close your eyes',0,1.16,1.55,1.62,.37,milk,ink);
  bird(12,13,1.77,1.24);P('bed',shot(13),-.64,0,0,1);
  actor('bear',-.92,.86,13,null,0,1.03);flowers(13,null,lilac);
  var snow=shot(14);
  for(i=0;i<21;i++)B(snow,milk,(i*3.13)%8-4,0,-1,.069);
  tick(function(){
   bea.position.set(-3.6+5.3*move(6),2-.99*move(7),.81);
   if(n===8)squirrel.m.pose({blink:1,tilt:.25});
   if(n===5)pip.m.pose({look:.45*sin(16*t)});
   petals.position.y=.33+.84*move(10);petals.scale.setScalar(1-move(10.64,.36));
   snow.children.forEach(function(o,j){o.position.y=5-(u*2+j*1.6)%5})
  });break;
 case 572:
  office(13);bird(4,7,2,1);
  P('lamp',shot(7,13),2.63,0,0,1.34);P('window',shot(13),.7,.94,-1.1,1.27);
  var leaves=[];
  for(i=0;i<4;i++){
   var l=shot([0,2,2.5,8][i]);leaves.push(l);
   B(l,leaf,0,0,0,.413,.39,.074);L(l,'♥',0,0,.084,.46,.44,leaf,green)
  }
  for(i=0;i<5;i++)B(shot(5,6),leaf,i*.48-.86,3.81,1,.095,.53,.057).rotation.z=.37;
  var slug=snail(9,1.35);
  B(shot(9,13),0xd8faff,1.2,.065,.5,1.06,.035,.27);
  note=envelope(14,null,-.87,.91,'Thank you!');
  var pencil=P('pencil',shot(14),-.74,.82,1.61,.87);
  tick(function(){
   leaves.forEach(function(o,j){
    var f=move(13);
    o.position.set(-.55+j*.87+f*.08,.52+f*.63+(j?0:1.23*arc(1)),.91-f*1.48-(j===3?1.75*(1-move(8)):0));
    o.scale.setScalar(1+(j?0:1.53*arc(1)))
   });
   slug.position.x=2.51-1.4*move(9);
   pencil.rotation.z=-.45+.34*sin(16*t);
   if(n>=7&&n<13)h.sky(0x273874,0x967ec2,0x80be93);else h.sky(0x68d2ef,0xfff2cd,0xbde48d)
  });break;
 case 573:
  office(1);L(shot(0,1),'CLOSED',0,2,0,1.67,.53,red);
  bed=P('bed',shot(1,4),-1.28,0,0,.89);P('window',shot(1,4),1.91,1,-1,1);
  bird(1,4,1.94,1.4);pond(4,7);frog(5,7);bike=cycle(6,8);bee(8,10);flowers(8,11,red);
  envelope(2,4,.54,1.89,'Pond');envelope(5,6,0,1.63,'Bell');envelope(8,10,0,1.6,'Turn around');
  C(show(G(pip.m.head),4),gold,0,.56,0,1,1,.14);
  for(i=1;i<=3;i++)L(shot(10+(i-1)/3,10+i/3),''+i,0,2,1,1,1,green);
  var picnic=shot(11);basket(picnic,0,0,.5);P('apple',picnic,-.26,.43,.56,.75);
  roll(picnic,.33,.43,.49);pie(picnic,0,0,1.77);
  frog(11);bird(11,null,.45,2.14);snail(11,1.63);
  tick(function(){
   pip.position.y=n>=1&&n<4?.94:0;
   pip.rotation.y=2*pi*move(10);bike.position.x=-1+4.5*move(6,2);
   if(n===4||n===7)pip.m.pose({walk:sin(18*u)});
   picnic.scale.setScalar(move(11,.54))
  });break;
 case 574:case 579:
  var first=id===574,start=6,end=10;
  table=furniture(first?0:4,first?null:10);
  pip=actor('bunny',2.28,.87,first?3:2);
  if(first){
   for(i=0;i<4;i++)P('chair',shot(0,3),i*1.5-2.25,0,-1,.8,green);
   bell(table,-1.06,0);
   C(shot(1,2),milk,.42,1.24,.92,.51,.51,.1);
   bowl(shot(1,2),-.36,1.25,.94,.69);
   basket(shot(2,6),0,1.16,.89);
   var chair=P('chair',shot(12),-.62,0,1.89,.85,green);
   tick(function(){chair.position.x=.67-2.04*move(12)});
   for(i=-1;i<=1;i++)bowl(shot(10,11),i*.73,1.17,1,.49);
   bowl(shot(11),0,1.17,1,.98);
   actor('chick',.95,.68,8,11,-.89)
  }else{
   L(shot(1,4),'Closed today',0,2.06,.18,2.63,.61,red);
   actor('bear',-2.28,1.22,10);
   bird(10,null,-.07,2.76);furniture(11);
   var serving=bowl(shot(11,13),0,1.19,.95,.95);
   var spoon=shot(11,13,-.19,1.86,1.33);
   B(spoon,milk,0,0,0,.22,.11,.19);Q(spoon,ink,-.44,.16,0,.78,.069,.08).rotation.z=-.36;
   note=shot(13,null,0,2,1.5);
   Q(note,milk,0,0,0,2.22,1.69,.08,.04);
   C(note,blue,0,.27,.11,.57,.29,.48).scale.z=.24;
   L(note,'More, please!',0,-.42,.11,2,.48,milk,ink);
   tick(function(){
    ben.m.pose({hug:1,blink:.82,tilt:.27});
    spoon.position.set(-.19-1.34*arc(12),1.86+.13*arc(12),1.33);
    note.rotation.y=pi*2*move(13,.54)
   })
  }
  duck=actor('duck',first?-.91:-2,.82,first?7:4,10,-1);
  var cow=actor('pig',first?.55:-.51,.96,first?8:5,first?9:7,-1.62);
  cow.m.head.children[0].material=B(cow.m.head,milk,.12,.25,-.32,.11).material;
  B(cow.m.head,ink,.39,.37,.41,.274,.22,.19);
  for(i=-1;i<=1;i+=2)C(cow.m.head,gold,i*.43,.77,0,.032,.13,.35);
  pot=bowl(shot(start,end),0,1.17,.88,1.34);
  var stir=show(G(pot),first?9:6,10);
  Q(stir,wood,0,.98,0,.077,1.32,.09);
  tick(function(){stir.rotation.z=.46*sin(u*8)});
  var veg=carrot(shot(first?2:9,first?7:10),0,2.21);
  tick(function(){veg.position.y=2.21+.81*arc(first?6:9)-.64*move(first?6:9)});
  for(i=0;i<2;i++)B(shot(5,7),0xd09551,.51+i*.54,2.07,1.11,.29,.23,.21);
  B(shot(first?7:4,first?8:6),milk,-.83,2.08,1.11,.33,.42,.32);
  C(shot(first?8:5,first?9:6),milk,.34,2.45,1.17,.17,.27,.74);
  if(first)B(shot(8,9),gold,.95,2.25,1.18,.18,.42,.21).rotation.z=-.32;
  break;
 case 575:
  var menu=shot(0,null,0,2.36,.82);
  Q(menu,wood,0,0,0,2.84,3.52,.16,.08);Q(menu,milk,0,0,.09,2.61,3.26,.063,.031);
  L(menu,'MENU',0,1.23,.14,2.37,.55,red);
  ['Apple pie','Hot soup','Bread'].forEach(function(word,j){
   show(L(menu,word,0,.57-j*.66,.15,2.35,.48,milk,ink),0,5)
  });
  bowl(show(G(menu),5),-.61,.08,.46,.63);
  Q(show(G(menu),6),0xd98134,.6,.41,.26,.89,.73,.19,.095);
  Q(show(G(menu),6),gold,.6,.41,.38,.39,.33,.09,.04);
  P('apple',show(G(menu),7),-.61,-1.22,.49,.98);
  pie(show(G(menu),13),.59,-1.12,.56);menu.children[menu.children.length-1].scale.setScalar(.71);
  actor('pig',3,.87,2,null,-.85);
  var pig=actor('pig',2,.66,2,null,1.24);
  var brush=shot(4,14,-.8,1.86,1.66);
  C(brush,wood,0,0,0,.059,.065,1.16);B(brush,red,0,.66,0,.14,.23,.13);
  pie(shot(9,12),1.02,.45,1.98);P('apple',shot(12),1.44,.58,1.88,.87);
  tick(function(){
   menu.rotation.z=pi*(move(2)-move(3));
   brush.position.set(-1.39+2.56*move(12)+.26*sin(11*u),1.88+.38*sin(6*u),1.66);
   brush.rotation.z=-.62+1.22*move(12);
   brush.visible=n>=4&&(n<=7||n>=12&&n<14);
   if(n===8)pig.m.paws[0].position.set(-1.22,1.76,.45)
  });break;
 case 576:
  var tower=G(R,-1.76,0,-1.86);
  Q(tower,0xffaf73,0,3.1,0,4,6.2,.52,.18);
  P('window',tower,0,.51,.39,.93);P('window',tower,0,3.62,.39,.97);
  var giraffe=G(R,1.93,0,0);
  for(i=-1;i<=1;i+=2){
   C(giraffe,gold,i*.46,1.21,0,.213,.16,2.42);C(giraffe,wood,i*.46,.14,0,.187,.21,.28)
  }
  B(giraffe,gold,0,2.29,0,.97,.64,.57);C(giraffe,gold,-.47,3.5,0,.29,.41,2.83);
  for(i=0;i<5;i++)B(giraffe,wood,-.48+.12*(i%2),2.81+i*.38,.29,.16,.149,.068);
  var face=G(giraffe,-.63,4.97,0);
  B(face,gold,0,0,0,.74,.67,.54);B(face,0xffd199,-.38,-.28,.36,.62,.38,.4);
  for(i=-1;i<=1;i+=2){
   C(face,wood,i*.26,.71,0,.051,.061,.46);B(face,wood,i*.26,.96,0,.117);
   B(face,gold,i*.65,.46,0,.14,.33,.1).rotation.z=-i*.84;
   B(face,ink,i*.265-.14,.14,.506,.077,.117,.05)
  }
  P('chair',shot(3,5),0,0,.55,1,green);furniture(6,10);
  Q(shot(10),wood,-.89,3.68,.31,3.41,.18,1.55,.08);
  var plate=shot(10,null,-.63,3.79,.84);
  C(plate,milk,0,0,0,.96,.96,.1);
  food=show(G(plate),11);
  P('apple',food,-.62,.05,0,.62);P('apple',food,-.21,.05,0,.53);
  for(i=0;i<6;i++)B(food,lilac,.19+(i%3)*.18,.15+Math.floor(i/3)*.19,.15,.13);
  Q(food,0xf29941,0,.28,-.29,1.93,.42,.24,.09).rotation.z=.15;
  bird(8,null,-.06,4.51);
  tick(function(){
   face.rotation.z=.145*sin(4*u)+.19;
   ben.position.y=3.32*move(10);ben.m.scale.setScalar(1.08-.29*move(10));
   if(n===10)ben.m.pose({walk:sin(t*22)});
   h.view(-.32*move(8,2),2.02+1.11*move(1)+1.44*move(8,2),0,7.9+.92*move(1)-2.63*move(8,2),8)
  });break;
 case 577:
  table=furniture(0,5);furniture(9);
  var tray=G(R,0,1.25,1.02);
  C(tray,milk,0,0,0,1.18,1.18,.1).scale.z=.68;
  for(i=0;i<6;i++)show(roll(tray,(i%3-1)*.72,.057+Math.floor(i/3)*.23,.35-Math.floor(i/3)*.68),i*.11,i===5?1:null);
  bird(2,5,2.33,.68);
  var trail=shot(3,7);
  for(i=-1;i<=1;i+=2)Q(trail,wood,1.65,.061,2+.41*i,4.31,.022,.082).rotation.y=-.2;
  P('chair',shot(4,5),2.11,0,0,.69);
  cart=wagon(5,9,blue);roll(cart,0,.86,0).scale.setScalar(1.76);
  for(i=0;i<4;i++)mice(shot(7,9),1.41+i*.48,0,1-.13*i);
  note=envelope(9,11,0,1.25,'One roll, please.');
  var cup=shot(9,null,1.95,1.2,1);
  C(cup,blue,0,.32,0,.52,.39,.64);O(cup,blue,.49,.37,0,.227,.062);
  var coin=C(cup,gold,0,.7,0,.22,.22,.059);coin.rotation.x=1;
  tick(function(){
   tray.visible=n<5||n>=9;tray.position.y=1.25+1.56*move(9);
   cup.rotation.z=n===11?.36*sin(20*t):0;
   coin.position.set(.26*sin(14*u),.67+.39*arc(11),.24*Math.cos(14*u));
   h.view(.93*arc(11),1.74,0,7-2.65*arc(11),20)
  });break;
 case 578:
  var penny=actor('chick',2.23,1,0);
  B(penny.m.head,ink,0,.26,-.02,.92,.65,.69);
  B(penny.m,ink,0,.69,-.07,.67,.65,.54);
  B(penny.m,milk,0,.57,.23,.49,.46,.37);
  furniture(1,5);B(shot(2,4),gold,2.31,3.18,0,.56);
  var cake=shot(1,null,0,1.23,.96);
  C(cake,milk,0,0,0,.98,.98,.09);C(cake,pink,0,.43,0,.84,.84,.79);
  C(cake,milk,0,.71,0,.855,.855,.175);
  B(cake,red,0,1,0,.25,.31,.25);
  for(i=-1;i<=1;i++)B(cake,green,i*.11,1.26,0,.13,.08,.09);
  var drip=B(show(G(cake),3,5),pink,0,.51,.86,.089,.195,.082);
  duck=actor('duck',2,.85,5,9);pip=actor('bunny',.79,.76,6,9,-1.41);dot=bird(7,10,-.91,2.68);
  var cooler=shot(5,11,0,.32,.94);
  P('box',cooler,0,0,0,1.07,blue);
  for(i=0;i<6;i++)Q(cooler,0xc6f5ff,(i%3-1)*.58,.46,Math.floor(i/3)*.62-.32,.53,.53,.53,.08);
  Q(show(G(cooler),6),milk,0,.49,0,2.22,.47,1.79,.11);
  Q(show(G(cooler),6),green,0,.98,0,2.22,.41,1.79,.1);
  var lid=show(G(cooler,0,1.44,0),7);
  Q(lid,blue,0,0,0,2.29,.26,1.86,.11);umbrella(lid,.14,1.47);
  for(i=0;i<5;i++){
   var cut=show(G(cake),12);cut.rotation.y=2*pi*i/5;Q(cut,red,0,.43,.429,.029,.81,.86)
  }
  tick(function(){
   penny.visible=n===0||n>=9;
   drip.position.y=.63-.55*move(3);
   cake.position.y=1.23+.98*arc(5)-.53*move(5)+.84*move(10);
   lid.position.x=4*move(10);lid.position.y=1.44+1.16*arc(10);
   if(n===8){ben.m.pose({walk:sin(18*t)});duck.m.pose({walk:sin(18*t)})}
   h.view(0,2.15,0,8-3.56*arc(11),16+13*arc(12))
  });break
 }
 return function(index,time){
  n=index;t=time;u=n+Math.min(.99999,t);
  for(var j=0;j<tracks.length;j++)tracks[j]()
 }
};
