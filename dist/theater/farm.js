// Chick's farm and Cat's bedtime stories, lessons 556–567
window.momoScene=function(h,id){
 var R=h.root,G=h.group,B=h.ball,Q=h.box,C=h.tube,O=h.ring,P=h.prop,A=h.animal,S=h.shade,
  sin=Math.sin,cos=Math.cos,pi=Math.PI,abs=Math.abs,u,n,t,i,j,update;
 var cream=0xfff4d9,gold=0xffbf1d,red=0xeb5447,green=0x399961,blue=0x378cde,
  pink=0xff859a,wood=0xb7653d,ink=0x283450,sky=0x95dcf5,lilac=0x716aca;
 id=+id;
 function step(a,d){return h.ease((u-a)/(d||.84))}
 function during(a,b){return step(a,.42)-step(b,.42)}
 function pulse(a,d){return sin(pi*step(a,d))}
 function show(o,a,b){o.visible=u>=a&&u<(b||99)}
 function at(o,x,y,z){o.position.set(x,y,z);return o}
 function actor(kind,size){
  var o=A(R,kind,0,0,0,size);
  o.shadow=S(R,0,.019,0,size*1.19,size*.68);return o
 }
 function act(o,x,y,z,turn,walk,pose){
  var q=pose||{},v=u*14+x;
  q.walk=sin(v)*walk;q.wiggle=sin(v*.44)*.52;
  if(q.blink==null)q.blink=Math.pow(Math.max(0,cos(u*3.7+x)),100);
  q.tilt=(q.tilt||0)+.068*sin(u*5+x);
  o.pose(q);o.rotation.y=turn;
  at(o,x,y+.09*abs(q.walk)+.023*(1+sin(v*.4)),z);
  o.shadow.visible=o.visible&&y<.6;at(o.shadow,x,.019,z)
 }
 function star(p,x,y,z,r){
  var shape=new h.T.Shape();
  for(var k=0;k<10;k++){
   var a=k*pi/5,d=r*(k%2?.49:1);shape[k?'lineTo':'moveTo'](sin(a)*d,cos(a)*d)
  }
  shape.closePath();return h.mesh(p,new h.T.ShapeGeometry(shape),gold,x,y,z)
 }
 function rays(){
  var o=G(R);
  for(var k=-1;k<=1;k++)Q(o,gold,.4*cos(.76*k),.4*sin(.76*k),0,.35,.085,.09,.04).rotation.z=.76*k;
  return o
 }
 function cup(p,c){
  var o=G(p);C(o,c,0,.27,0,.3,.24,.54);C(o,blue,0,.545,0,.26,.26,.01);O(o,c,.28,.29,0,.15,.05);return o
 }
 function cow(){
  var o=actor('dog',1.05);
  o.head.children[0].material=B(o.head,cream,-.44,.24,.53,.3,.28,.09).material;
  B(o.head,ink,.36,.25,.553,.27,.28,.085);
  B(o.head,pink,0,-.22,.724,.41,.21,.14);
  for(var k=-1;k<=1;k+=2){
   C(o.head,gold,k*.57,.69,0,.025,.146,.4).rotation.z=-k*.33;
   B(o.head,wood,.16*k,-.2,.856,.045)
  }
  return o
 }
 function hat(){
  var o=G(R);C(o,pink,0,.06,0,.82,.82,.12);C(o,red,0,.28,0,.44,.59,.47);
  P('flower',o,.26,-.28,.51,.9,gold);return o
 }
 function bed(x){
  var o=P('bed',R,x,0,0,1,lilac);S(R,x,.015,0,3,1.6);return o
 }
 function book(){
  var o=G(R);
  for(var k=-1;k<=1;k+=2){
   Q(o,red,.53*k,0,0,1.1,1.26,.14,.06);
   Q(o,cream,.52*k,0,.08,1.01,1.16,.07,.035)
  }
  return o
 }
 var hero=actor(id<561?'chick':'cat',.89),sound=rays(),tree,sun,moon,dad,mom,duck,pig,sheep,ox,boat,bird,bear,blanket,food,light,pages,cloud,chair,cap;
 sound.visible=false;
 if(id<=561){
  h.sky(sky,0xfff3bc,0xa9d96c);
  tree=P('tree',R,3.39,0,-2.35,1.12,id===560?0xe48738:0x4ba578);
  for(i=-1;i<=1;i+=2){
   B(R,0x72bd74,3*i,0,-5.4,5.2,1.98,1.2);
   Q(R,cream,0,.82+i*.34,-3.4,17,.19,.14,.05);
   P('flower',R,i*3.46,0,1.48,.78,i<0?red:pink)
  }
  for(i=-5;i<=5;i++)Q(R,cream,1.47*i,.83,-3.29,.24,1.66,.18,.08);
  sun=B(R,gold,-2,4,-5,.62);
  moon=B(R,cream,-2,3.8,-5,.49);moon.visible=false;
 }else{
  var night=id>=564;
  h.sky(sky,cream,night?0x9f8bc2:0xffd79d);
  Q(R,night?0x52568c:0x93dada,0,7,-3.6,36,14,.3);
  Q(R,cream,0,.21,-3.39,36,.42,.12);
  P('rug',R,0,0,.5,1.46,night?0x6875bf:0xf1836a);
  if(night){
   for(i=0;i<12;i++)star(R,((i*7)%12-5.5)*.8,3.12+.46*(i%4),-3.37,.086);
  }else P('window',R,-1.66,2,-3.37,.98)
 }
 switch(id){
 case 556:
  dad=actor('chick',1.08);
  for(i=-1;i<=1;i++)B(dad.head,red,.18*i,.75,.1,.156,.31-.08*abs(i),.15);
  ox=cow();sheep=actor('sheep',.66);pig=actor('pig',.68);duck=actor('duck',.63);
  B(R,0x948798,0,.16,.87,.94,.47,.67);
  var beak=hero.head.children[hero.head.children.length-1];
  update=function(){
   var dawn=during(4,5)+step(15,1.8),climb=step(6),call=during(3,5),chorus=during(14,15);
   h.sky(dawn>.47?sky:0x202958,dawn>.47?0xffdd90:0x786aaa,dawn>.47?0xb9de6e:0x497e79);
   sun.position.y=1.03+2.96*dawn;moon.position.y=3.86-3*dawn;moon.visible=dawn<.84;
   act(hero,-1.39+1.39*climb,.61*climb+.61*pulse(6),.87,.47*sin(u*2)*during(2,3)-.48*during(10,12),pulse(6),{reach:pulse(7)+.6*chorus,wave:pulse(18)});
   for(i=0;i<2;i++)hero.eyes[i].scale.y=.07+.93*step(1+.47*i,.34);
   beak.position.y=-.194-.12*(pulse(7.6)+pulse(8)+chorus*abs(sin(10*u)));
   act(dad,-2.65,1.24*call,-2.58,.32,0,{blink:1-call-step(17),tilt:-.53*(1-call-step(17)),reach:.67*call,wave:pulse(17)});
   var friends=[ox,sheep,pig,duck];
   for(i=0;i<4;i++){
    var o=friends[i],a=[10,12,12.37,13][i],k=step(a,.56),x=[-2.67,1.07,2.65,-1.57][i];
    show(o,a);act(o,x+(x<0?-4:4)*(1-k),.18*abs(sin(8*u))*chorus,[-.15,-1.12,.12,1.43][i],x>0?-.5:.5,1-k,{wave:.69*abs(sin(u*6)),blink:i===3?1-k:0})
   }
   show(sound,8,8.8);if(n>=11&&n<15)sound.visible=true;
   at(sound,n===11?-1.81:n===12?1.76:n===13?-.93:.69,n===11?1.66:n===12?1.52:n===13?1.12:2.05,1.65);
   sound.scale.setScalar(.45+.53*abs(sin(11*u)))
  };break;
 case 557:
  mom=actor('chick',1.16);
  for(i=-1;i<=1;i+=2)O(mom.head,ink,.34*i,.03,.715,.22,.03);
  var seed=B(R,wood,0,0,0,.13,.2,.11),hole=B(R,0x714328,0,.04,.74,.53,.04,.41),
   soil=B(R,0xa76035,0,.07,.74,.67,.26,.51),plant=G(R,0,.16,.74),bloom=G(plant,0,3.47,0),mug=cup(R,red),drops=[];
  C(plant,green,0,1.74,0,.063,.092,3.48);
  for(i=-1;i<=1;i+=2)B(plant,green,i*.37,1.78+i*.32,0,.51,.18,.18).rotation.z=i*.54;
  for(i=0;i<12;i++)B(bloom,gold,.57*sin(i*pi/6),.57*cos(i*pi/6),0,.21,.44,.13).rotation.z=-i*pi/6;
  B(bloom,wood,0,0,.12,.49,.49,.17);
  blanket=Q(R,pink,0,0,0,1.39,.89,.19,.09);
  food=G(R,-.71,.05,1.49);C(food,blue,0,.18,0,.41,.24,.36);
  for(i=0;i<6;i++){
   B(food,gold,.23*sin(i),.36,.2*cos(i),.115);
   drops.push(B(R,0x308bd8,0,0,0,.046,.088,.046))
  }
  update=function(){
   var cover=step(6),pour=during(11,11.7),grow=step(13,.8)*.13+.87*step(14.75,1.98),run=pulse(4)+pulse(10);
   act(mom,1.64,.01,-.13,-.51,0,{reach:.5*pulse(0),wave:pulse(5)+pulse(9),clap:pulse(16)});
   act(hero,-1.34-2.8*run,.02,.26,.55,run,{clap:during(.5,3)+during(4.45,6)+during(10.35,12),tilt:.29*pulse(2)});
   hero.head.rotation.x=.51*during(2,12)-.47*step(15);
   show(seed,0,6.4);at(seed,.98-1.95*step(0)+.97*step(3),1.11-.94*step(3)+.48*pulse(0),.91);
   hole.scale.setScalar(step(2));soil.scale.setScalar(cover);
   show(blanket,4.4,6);at(blanket,hero.position.x+.37,.79,1.11);
   show(food,7,10);food.position.y=.06+.71*(1-step(7));
   show(mug,10,12);at(mug,hero.position.x+.76,.8,1);mug.rotation.z=-1.32*pour;
   for(i=0;i<6;i++){drops[i].visible=pour>.39;at(drops[i],-.11+.14*sin(i),.22+.62*((i*.17-u*2)%1+1),1)}
   plant.scale.set(.35+.65*grow,grow,.35+.65*grow);bloom.scale.setScalar(step(16));
   sun.position.x=-2.18+2.83*pulse(12)
  };break;
 case 558:
  duck=actor('duck',.75);pig=actor('pig',.77);
  var mud=G(R),rain=[],prints=[],boots=[],bro=actor('chick',.43),farmer=h.kid(false);
  for(i=0;i<23;i++)rain.push(B(R,blue,(i*5%23-11)*.35,0,1.89,.024,.146,.024));
  B(mud,0xae704e,0,.011,.68,4.92,.09,2.44);
  for(i=0;i<4;i++)for(j=0;j<5;j++){
   var mark=G(mud,-2.59+1.13*j,.112,-.7+i*.94+.12*(j%2));prints.push(mark);
   if(i===0)for(var k=-1;k<=1;k++)B(mark,wood,.06*k,0,0,.041,.017,.192).rotation.y=.54*k;
   if(i===1)for(k=-1;k<=1;k++)B(mark,0x76422e,k*.113,0,0,.136,.02,.256).rotation.y=.58*k;
   if(i===2)for(k=-1;k<=1;k+=2)B(mark,0x76422e,.089*k,0,0,.131,.019,.215).rotation.y=-k*.59;
   if(i===3){B(mark,0x613527,.15,0,0,.36,.021,.26);B(mark,0x613527,-.24,0,0,.23,.019,.207)}
  }
  var barn=P('house',R,2.1,0,-2.65,1.2);
  for(i=0;i<2;i++){
   farmer.feet[i].children[2].visible=false;
   var boot=G(R,i*1.32-.51,0,.76);boots.push(boot);
   C(boot,gold,0,.71,0,.48,.39,1.31);C(boot,ink,0,1.38,0,.435,.435,.02);
   B(boot,gold,-.18,.34,.29,.55,.35,.53);Q(boot,wood,-.14,.11,.22,1.04,.19,1.09,.09)
  }
  update=function(){
   var inside=n>=11,go=step(8,2.9);
   for(i=0;i<rain.length;i++){rain[i].visible=n===0;rain[i].position.y=5.27*(1-(u*2.42+i*.33)%1)}
   h.view(0,inside?1.8:1.22,0,8,inside?14:31);
   tree.position.x=3.35-6.41*go;barn.visible=n>=8;mud.visible=!inside;
   for(i=0;i<20;i++)prints[i].visible=u>=[1,3,5,6][Math.floor(i/5)]+(i%5)*(i>=15?.43:.16);
   act(hero,-2.7+4.91*step(1)-4.43*go,.11,inside?.22:-1.19+1.44*step(6),n<2||inside?.54:-.65,pulse(1)+pulse(9),{wave:pulse(14)});
   duck.visible=n>=3&&!inside;pig.visible=n>=5&&!inside;
   act(duck,-3+3.55*step(3)-4*go,.11,-.46,.62,pulse(3)+pulse(9));
   act(pig,-3+5.86*step(5)-2.18*go,.11,1.1,.81,pulse(5)+pulse(9));
   boots[0].visible=boots[1].visible=inside;boots[1].rotation.z=.08*sin(21*u)*during(12,13);
   bro.visible=n>=13;act(bro,.81,.35+.91*step(13)+.39*pulse(13),.79,-.37,0,{wave:pulse(15)});
   farmer.model.visible=n>=16;farmer(u,5.1-2.42*step(16),-.28,0,1,.56,pulse(16),0)
  };break;
 case 559:
  duck=actor('duck',.76);pig=actor('pig',.74);ox=cow();sheep=actor('sheep',.68);
  var table=P('table',R,0,0,.49,.77),pears=[],plates=[],melon=B(R,green,0,0,0,.56,.48,.46),milk=G(R);
  C(milk,cream,0,.4,0,.22,.24,.78);C(milk,cream,0,.84,0,.12,.22,.16);C(milk,red,0,.96,0,.135,.135,.11);
  chair=P('chair',R,2.22,0,1.05);
  blanket=Q(R,red,0,.073,.84,5.38,.09,2.29,.044);
  for(i=-1;i<=1;i+=2){
   plates.push(C(R,cream,0,0,0,.48,.39,.088));
   var pear=G(R);pears.push(pear);B(pear,0xc2dc45,0,.23,0,.23);B(pear,0xc2dc45,0,.42,0,.15,.21,.15);
   C(pear,wood,0,.64,0,.031,.031,.16);
  }
  food=G(R);C(food,cream,0,0,0,.54,.49,.09);
  for(i=-1;i<=1;i++)P('apple',food,i*.29,.05,0,.42);
  update=function(){
   var spread=step(12),lower=step(13),slide=step(6),arrival=step(15);
   h.view(0,1.88,0,8.5,20);
   table.position.x=-7*spread;chair.position.x=2.22+5*spread;
   blanket.scale.x=.12+.88*spread;blanket.visible=n>=11;
   blanket.position.y=.08+1.22*(1-spread);blanket.rotation.x=(1-spread)*1.44;
   act(hero,-1.43-.79*spread,0,-.47,.42,pulse(12),{wave:pulse(11)+pulse(16)});
   duck.visible=n>=2;act(duck,5.2-3.87*step(2)-2.09*spread,0,-.39,-.36,pulse(2)+pulse(12));
   pig.visible=n>=4;act(pig,-4.9+4.9*step(4)+.78*spread,0,-.71,0,pulse(4),{clap:pulse(5)});
   ox.visible=n>=7;act(ox,5.34-2.52*step(7)-.47*spread,0,-.76,-.44,pulse(7));
   sheep.visible=food.visible=n>=15;act(sheep,-5+1.99*arrival,0,1.02,.4,pulse(15));at(food,sheep.position.x+.55,.79,1.66);
   for(i=0;i<2;i++){
    var x=(i*2-1)*(1.01-.35*slide+.9*lower),y=1.22-1.05*lower;
    show(plates[i],1+i*.42);at(plates[i],x,y+.52*pulse(1+i*.42,.45),.88);
    show(pears[i],2);at(pears[i],x+(duck.position.x-x)*(1-step(3)),y+.05+.42*pulse(3),.88)
   }
   show(melon,5);at(melon,0,1.73-1.13*step(14),.48+.86*spread);
   show(milk,7);at(milk,ox.position.x-.55+.51*step(9)-1.43*lower,1.38-.36*step(9)-.89*lower+.39*pulse(9),1.1)
  };break;
 case 560:
  var turtle=G(R),leaves=[];
  B(turtle,0x367342,0,.46,0,.72,.49,.53);B(turtle,0x93ce4f,-.61,.57,.31,.38);
  for(i=-1;i<=1;i+=2){
   B(turtle,ink,-.65+i*.136,.66,.655,.049,.066,.04);
   B(turtle,green,i*.4,.14,.24,.21,.13,.21)
  }
  for(i=0;i<28;i++)leaves.push(B(R,[red,gold,0xe9831b,0xc94f22][i%4],0,0,0,.38,.16,.25));
  update=function(){
   var walk=step(6,1.83),brush=step(14),jump=step(3)-step(5),end=step(16.3,.7);
   at(turtle,.16+2.33*walk,.07*abs(sin(14*u))*pulse(6,2),.56);turtle.visible=n>=10;turtle.position.x-=.53*step(10);
   act(hero,-2+2.15*jump+2.13*step(8)-2.27*brush+2.09*end,2.45*(pulse(3)+pulse(16.3,.7))+.47*(jump+end),.41,.52,pulse(3)+pulse(5)+pulse(8),{reach:pulse(3)+pulse(16.3,.7),wave:pulse(13)});
   for(i=0;i<28;i++){
    var f=i/28,k=step(.87+1.22*f,.58),off=step(10+i*.075),sway=.07*sin(23*u+i)*during(9,10);
    at(leaves[i],(1-k)*3*sin(i)+k*(.14+2.33*walk*(1-brush)+cos(i*4)*(.95-.71*f)+sway),
     .14+1.83*f*k*(1-.59*jump-.73*off*(1-brush)-.59*end)+.6*pulse(3.65+i*.01,.62),
     .96+.38*sin(i*4)+.32*off);
    leaves[i].rotation.z=.56*sin(i)+sway*4
   }
  };break;
 case 561:
  bird=actor('bird',.57);sheep=actor('sheep',.9);bear=actor('bear',1.04);
  var scarf=[];
  for(i=0;i<23;i++)scarf.push(B(R,i%6===1?sky:blue,0,0,0,.205,.162,.165));
  update=function(){
   var home=step(17),give=step(13),share=step(15,1.7),fly=step(1,1.63),lift=step(3);
   sun.position.y=3.6-2.77*step(0,12);moon.visible=n>=16;moon.position.set(2.2,1+2.8*step(16),-5);
   if(n>=16)h.sky(ink,0x8773a2,0x61867a);else h.sky(0xfda572,0xffde93,0xaac96d);
   tree.position.x=3.6-1.49*step(4)-7*step(7);
   act(hero,-1.62+.81*share+home,0,.42,.32,pulse(4)+pulse(7)+pulse(17),{clap:lift-give,wave:pulse(5)});
   bird.visible=n<8;act(bird,tree.position.x-.56,2.09+.18*pulse(6),-1.41,-.6,0,{reach:pulse(6)});
   sheep.visible=n>=7&&n<11;act(sheep,5-3.23*step(7)+4*step(10),0,-.91,-.5,pulse(7)+pulse(10),{wave:pulse(9)});
   bear.visible=n>=10;act(bear,5-3.62*step(10)-.41*share+home+.052*sin(34*u)*during(11,13),0,.42,-.36,pulse(10)+pulse(17),{clap:during(11,13),wave:pulse(15)});
   for(i=0;i<23;i++){
    var f=i/22,x=hero.position.x+2.98*(1-fly)+2.96*(f-.5)+give*(bear.position.x-hero.position.x)-share*.94;
    at(scarf[i],x,4-3.66*fly+.57*lift+.12*give+.19*sin(f*6+6*u)*(1-share)-.15*share*sin(f*pi),-2+3.19*fly)
   }
   tree.rotation.z=.04*sin(5*u)
  };break;
 case 562:
  mom=actor('cat',1.11);
  var tub=G(R,0,0,.99),water=C(tub,0x72dff4,0,1,0,2.33,2.33,.09),frog=G(R);
  C(tub,blue,0,.53,0,2.45,2.1,1.05).scale.z=.46;water.scale.z=.45;
  O(tub,sky,0,1.04,0,2.41,.092).rotation.x=pi/2;tub.children[2].scale.y=.46;
  boat=G(R);C(boat,gold,0,0,0,1,.69,.43).scale.z=.53;
  duck=A(R,'duck',0,0,0,.33);B(frog,green,0,.35,0,.32);
  for(i=-1;i<=1;i+=2){
   B(frog,0x85ca46,.16*i,.62,.11,.133);B(frog,ink,.16*i,.64,.22,.049);
   B(frog,green,.2*i,.09,.07,.14,.1,.16)
  }
  blanket=Q(R,pink,0,0,0,1.58,.65,.14,.06);
  update=function(){
   var tip=step(6)*.49+2.65*step(7)-pi*step(10),sail=step(3),spill=step(7),dry=step(15),back=sin(7*u)*during(13,14);
   act(hero,-2.08,.01,-.51,.45,0,{reach:pulse(3)+pulse(10)+pulse(15)});
   act(mom,2.36+3*during(2,14),0,-.66,-.45,pulse(14),{clap:step(14)});
   water.position.y=.53+.52*step(0);water.scale.x=.93+.07*step(0);water.scale.z=.45*water.scale.x;
   at(boat,-1.2+2.22*sail-step(7)+back,1.26+.62*(1-step(1))+.04*sin(8*u),1.06);boat.rotation.z=-tip;
   show(boat,1);show(duck,2);show(frog,4);
   at(duck,boat.position.x+.39-.86*step(7)-1.34*dry,1.37+1.34*(1-step(2))-.97*spill+.73*step(9)+.24*step(11)+.58*dry,1.14);
   duck.rotation.y=-.79*step(11);
   at(frog,2.2-1.27*step(5)+.49*spill-step(12)+back-1.36*dry,1.1+.27*step(5)+.93*pulse(5)-.13*spill+.13*step(12)+.58*dry,1.16);
   frog.rotation.z=pi*(spill-step(12));frog.rotation.y=.71*step(12);
   show(blanket,14);at(blanket,2.28-3.67*dry,1.58,1.52)
  };break;
 case 563:
  var mattress=bed(-.6),basket=P('box',R,-.5,1.17,0,.62),shirt=G(R),socks=G(R),pj=G(R),stars=[];
  chair=P('chair',R,2.61,0,-1.21);
  P('box',R,-2.75,0,1.54,.52,pink);mom=actor('cat',1.06);cap=hat();
  Q(shirt,blue,0,0,0,1.43,1.67,.21,.09);Q(shirt,blue,0,.56,0,2.32,.54,.21,.09);
  for(i=-2;i<=2;i++)Q(shirt,cream,0,.31*i,.11,1.43,.115,.03);
  for(i=-1;i<=1;i+=2){
   Q(socks,cream,.23*i,0,0,.29,.63,.23,.09);B(socks,pink,.23*i+.07,-.29,.03,.219,.16,.13)
  }
  Q(pj,lilac,0,0,0,1.18,1.07,.22,.1);
  for(i=0;i<6;i++)stars.push(star(pj,(i%2?1:-1)*.31,.32-.31*Math.floor(i/2),.13,.135));
  update=function(){
   var wear=step(15),lift=step(13);
   act(hero,1.35-.63*wear,0,1.36,-.37+.37*wear,0,{clap:during(2,11),wave:pulse(12)});
   mom.visible=n>=14;act(mom,5-2.43*step(14),0,.37,-.61,pulse(14),{clap:pulse(15)});
   show(shirt,2);at(shirt,.31-1.19*step(4),2.25-.33*step(4),1.72-2.18*step(4));shirt.rotation.x=-1.51*step(4);
   show(socks,5);at(socks,.29-3*step(7),2.03-1.54*step(7),1.67);
   show(cap,8);at(cap,.18+2.44*step(10),2.23-1.22*step(10),1.58-2.59*step(10));
   mattress.children[mattress.children.length-1].position.y=1.11+1.67*lift;
   show(pj,13.28);at(pj,-2.05+2.77*wear,1.62-.96*wear,.52+1.49*wear);
   pj.scale.setScalar(1-.19*wear);
   for(i=0;i<6;i++)stars[i].scale.setScalar(1+.65*pulse(15+i*.23,.3))
  };break;
 case 564:
  var bedroom=G(R),outside=G(R),door=G(outside,-.45,0,-1.86),bell=G(outside,1.66,2.91,-.67);
  bedroom.add(bed(0));pages=book();var bike=P('bike',pages,0,-.34,.18,.49);
  dad=actor('cat',1.14);light=P('lamp',R,2.7,0,0);
  Q(outside,ink,1.02,1.84,-2,3.14,3.73,.17);
  Q(door,wood,1.52,1.84,0,3.04,3.68,.18,.08);B(door,gold,2.73,1.63,.17,.13);
  tree=P('tree',outside,2.53,0,-1.31,1.05);
  C(bell,cream,0,-.44,0,.025,.025,.91);C(bell,0xbad1ed,0,-1.12,0,.16,.38,.56);B(bell,gold,0,-1.43,0,.11);
  update=function(){
   var room=n<6||n>=14,ring=n===2||n===4||n===9||n===16;
   bedroom.visible=pages.visible=room;outside.visible=!room;
   act(hero,room?-.71:-2.48,room?1.18:0,.16,room?0:.62,0,{tilt:ring?.36:0,clap:room?1:0});
   hero.head.rotation.x=.49*pulse(10)-.31*pulse(11);
   dad.visible=n>=5&&n<14;act(dad,-.62,0,.12,.56,0,{wave:pulse(7)+pulse(13)});dad.head.rotation.x=-.44*pulse(10);
   light.visible=n===5;light.scale.setScalar(1+step(5));
   at(pages,-.64,1.79,1.04);pages.scale.x=.5+.5*(during(1,4)+step(14));
   bike.visible=n>=1&&n<4||n>=14;bike.position.x=-.33+.72*step(15);bike.position.y=-.22-.26*step(15);
   door.rotation.y=-1.57*step(7);tree.visible=bell.visible=u>7.53;
   tree.rotation.z=.084*sin(5*u);bell.rotation.z=(ring?.61:.22)*sin(10*u);
   sound.visible=ring;at(sound,room?.48:2.13,room?2.3:1.71,1.24);sound.scale.setScalar(.83+.28*sin(14*u))
  };break;
 case 565:
  bed(-1.33);chair=P('chair',R,2.55,0,-.43);
  mom=actor('cat',1);for(i=-1;i<=1;i+=2)O(mom.head,ink,.34*i,.04,.72,.21,.03);
  var phone=G(R),toys=[];
  for(i=0;i<2;i++){
   var receiver=i?G(mom.head,-.76,-.06,.49):phone;
   Q(receiver,red,0,0,0,.28,.91,.26,.11);
   for(j=-1;j<=1;j+=2)B(receiver,red,0,j*.41,0,.21,.18,.19)
  }
  for(i=0;i<3;i++)toys.push(actor(['bear','bird','dog'][i],.39));
  cap=hat();boat=P('boat',R,0,3.31,0,.62,gold);
  update=function(){
   act(hero,-1.61,1.19,-.22,.28,0,{wave:1-during(6,12),clap:during(6,12),tilt:.26*pulse(14)});
   act(mom,2.51,1.01*step(11)+.13*pulse(11),.02,-.47,0,{blink:pulse(11),wave:pulse(15)});
   show(cap,2,3);at(cap,-1+2*t,3.69+.6*sin(pi*t),.13);cap.rotation.z=t*3;
   show(boat,3,4);boat.rotation.z=.15*sin(7*u);
   for(i=0;i<3;i++){
    var a=6+2*i,k=during(a,a+1.9);
    act(toys[i],(-2.72+1.18*i)*(1-k)-1.45*k,1.16-(i?0:1.15*step(4))+k*(i?.45:1.59),.76+.67*k,.12,0,{wave:k*abs(sin(11*u))})
   }
   var hold=during(6,12);at(phone,-.88-.12*hold,2.52-.41*hold,.42+1.21*hold);phone.rotation.z=-.3+.44*hold
  };break;
 case 566:
  bed(-1.37);dad=actor('cat',1.08);
  Q(R,ink,1.3,3.05,-3.19,4.24,2.92,.21,.09);
  Q(R,wood,1.3,1.55,-2.79,4.57,.2,.99,.09);
  moon=B(R,cream,1.52,3.48,-2.89,.59,.59,.08);
  cloud=P('cloud',R,0,2.86,-2.41,1.59,0x767f97);
  P('house',R,.42,1.67,-2.88,.34);P('tree',R,2.69,1.67,-2.83,.39);
  light=P('lamp',R,0,0,0,.91);pages=book();boat=P('boat',pages,-.5,-.42,.2,.36,red);
  B(boat,0x9999b1,.52,1.82,0,.52);
  for(i=-1;i<=1;i+=2)B(boat,pink,.52+.37*i,2.21,0,.23);
  var glow=B(R,0xffdf79,0,0,0,.52,.48,.47);
  update=function(){
   var move=step(2)-step(12,1.49),put=step(8),kiss=pulse(15);
   cloud.visible=move>.23;cloud.position.x=1.51+(1-move)*(n<12?5:-5);moon.visible=move<.93;
   act(hero,-1.47,1.2,0,.36,0,{wave:pulse(1)+pulse(14),blink:step(15)});
   hero.head.rotation.x=-.37+.56*during(10,14);
   dad.visible=n>=7;act(dad,5.2-3.88*step(7)-.42*step(10)-.91*kiss,0,.12,-.61,pulse(7),{wave:pulse(8)});
   dad.rotation.z=.44*kiss;
   show(light,7);at(light,dad.position.x*(1-put)-.6+1.01*put,1+.65*put,.92-3.42*put);
   show(glow,7,15);at(glow,light.position.x,light.position.y+1.03,light.position.z-.11);
   show(pages,10,15);at(pages,-.53,1.68,1.12);boat.position.x=-.52+1.07*step(11);boat.rotation.z=.1*sin(6*u)
  };break;
 case 567:
  bed(-1.04);
  var clock=P('clock',R,-2.45,2.64,-3.22),baby=actor('cat',.53),shoes=[],tea=cup(R,cream);
  var gray=new h.T.MeshLambertMaterial({color:0x9795ac});
  baby.traverse(function(o){if(o.material&&o.material.color.getHex()===0xff9b42)o.material=gray});
  dad=actor('cat',1);mom=actor('cat',.98);
  Q(R,wood,2.38,2.82,-2.26,2.19,.15,.72,.066);
  for(i=-1;i<=1;i+=2)shoes.push(Q(R,pink,2.33+i*.34,0,.84,.54,.33,.85,.15));
  tree=P('tree',R,2.6,0,-2.73);Q(R,ink,2.37,2.8,-3.17,2.59,2.93,.16);
  blanket=Q(R,lilac,0,0,0,1.64,1.57,.38,.17);
  update=function(){
   act(hero,-1.89,1.21,0,.39,0,{blink:during(1,10)+step(15),tilt:.3*pulse(11)});
   hero.head.rotation.x=.4*step(11);
   show(dad,2,4);act(dad,2.37,0,-.53,-.37,0,{reach:step(2)});
   show(tea,2,4);at(tea,1.72+.56*step(2),.94+1.96*step(2),-.03-2*step(2));
   show(mom,4,6);act(mom,2.38,0,0,-.31,0,{walk:1,tilt:pulse(4)*.32});
   for(i=0;i<2;i++){show(shoes[i],4,6);shoes[i].position.y=.17+.57*(1-step(5+i*.48,.42))}
   clock.hand.rotation.z=-Math.floor(3*u)*pi/6;tree.visible=n>=8;tree.rotation.z=.12*sin(u*6);
   act(baby,-.41,1.16+.033*sin(u*11),.28,-.28,0,{blink:1,tilt:.28});
   at(blanket,-.41,1.89-1.23*step(12),1.12);sound.visible=n===3||n===5||n===7||n===14;
   at(sound,n===7?-1.75:n===14?.21:2.91,n===7?3.43:n===14?2.09:n===3?3.1:.59,1.29);
   sound.scale.setScalar(.62+.27*sin(14*u))
  };break;
 }
 return function(index,time){n=index;t=time;u=n+t;update()}
};
