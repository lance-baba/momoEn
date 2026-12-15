// The campus radio club
window.momoScene=function(h,id){
 var T=h.T,R=h.root,g=h.group,b=h.ball,q=h.box,c=h.tube,r=h.ring,s=h.shade,
     pi=Math.PI,sin=Math.sin,cos=Math.cos,e=h.ease,
     ink=0x223956,blue=0x24738a,mint=0x60d9c7,red=0xff5848,yellow=0xffba37,
     ivory=0xfff6d9,oak=0xc16b43,wood=0xf9b96b,white=0xffffff,i,j,a;
 h.sky(0x67ccef,0xfff9d4,0xffdfa3);
 function disc(p,color,x,y,z,radius,depth){
   var m=c(p,color,x,y,z,radius,radius,depth);m.rotation.x=pi/2;return m;
 }
 var room=g(R),yard=g(R),back=g(R,0,0,-3);
 // Library bookcases flank the big window.
 q(room,wood,0,.95,-2.65,8.7,1.9,.48,.12);
 q(room,ivory,0,1.94,-2.52,8.9,.17,.8,.06);
 q(room,ivory,0,3.43,-2.8,.13,3,.16);
 q(room,ivory,0,4.87,-2.8,5.8,.18,.22,.05);
 var covers=[red,mint,ivory,blue,yellow,0x9467ad];
 for(i=-1;i<=1;i+=2){
   var shelf=g(room,i*3.55,0,-2.6);
   q(shelf,oak,0,2.41,0,2.22,4.82,.5,.12);
   for(j=0;j<3;j++){
     q(shelf,wood,0,1.18+j*1.2,.48,2.2,.16,.76,.04);
     for(var l=0;l<6;l++){
       var ht=.66+.085*((l*3+j+2*i+5)%5);
       q(shelf,covers[(l+j*2+i+1)%6],-.84+.321*l,1.26+1.2*j+ht/2,.5,.29,ht,.49,.03);
     }
   }
   q(shelf,wood,0,4.8,.15,2.38,.22,.95,.07);
   var tree=g(back,i*2.91,0,-1.4);
   c(tree,oak,0,1,0,.14,.24,2);
   b(tree,0x5ebf80,0,2.3,0,1.11,1.51,1);
   b(tree,0x98d562,-i*.73,2,.2,.79,1,.69);
   b(tree,0x469e79,i*.9,1.78,.27,.96,1.04,.92);
   s(tree,0,.01,0,1.38,.75);
   b(back,white,i*2,4.1,-2,1.13,.29,.28);
   b(back,white,i*2.23,4.32,-2,.56,.39,.28);
 }
 q(yard,0xffce86,0,1.34,-3.7,9,2.68,.7,.07);
 q(yard,red,0,2.65,-3.7,9.25,.36,1,.09);
 for(i=-3;i<=3;i++)q(yard,blue,i*1.17,1.42,-3.29,.76,1.62,.12,.08);
 q(yard,ivory,0,2.23,-3.12,2.05,4.46,.63,.05);
 q(yard,blue,0,1.08,-2.78,1.31,2.16,.11,.05);
 c(yard,red,0,4.83,-3.12,.04,1.6,.93);
 q(yard,0xace07a,0,.01,-.8,18,.05,9);
 q(yard,0xffdfa3,0,.045,.5,6.9,.035,6.7);
 var clock=g(R,0,3.88,-2.34);
 disc(clock,blue,0,0,0,.81,.24);
 disc(clock,ivory,0,0,.14,.71,.07);
 for(i=0;i<12;i++){
   a=i*pi/6;
   q(clock,ink,.59*sin(a),.59*cos(a),.19,.048,i%3?.07:.15,.03).rotation.z=-a;
 }
 var hand=g(clock);
 q(clock,ink,0,.17,.22,.105,.4,.05,.02);
 q(hand,red,0,.22,.26,.062,.56,.04,.015);
 disc(clock,yellow,0,0,.31,.087,.07);
 var birds=[];
 for(i=0;i<2;i++){
   var bird=g(R);
   b(bird,0x388eed,0,0,0,.34,.29,.27);
   b(bird,ivory,.02,-.08,.1,.27,.21,.18);
   b(bird,0x388eed,.16,.2,0,.24);
   b(bird,ink,.24,.25,.208,.045);
   b(bird,yellow,.405,.16,.06,.125,.067,.09);
   var wing=b(bird,0x184eae,-.16,.035,.21,.21,.105,.07);
   birds.push([bird,wing]);
 }
 var mia=h.kid(true),leo=h.kid(false);
 var desk=g(R,0,0,.72);
 s(desk,0,.085,0,2.64,1.19);
 for(i=-1;i<=1;i+=2)q(desk,oak,i*1.72,.75,0,.34,1.48,1.24,.09);
 q(desk,blue,0,.99,.14,3.52,.68,.34,.07);
 q(desk,wood,0,1.44,0,4.46,.27,1.93,.105);
 var radio=g(desk,0,1.58,0),meter=[];
 // Recording console with a ribbon microphone.
 q(radio,blue,0,.46,0,2.41,.92,1.08,.16);
 q(radio,ink,-.23,.46,.54,1.62,.62,.07,.045);
 for(i=0;i<13;i++)meter.push(q(radio,i===9?yellow:mint,-.9+i*.112,.46,.59,.067,.3,.04,.016));
 disc(radio,ivory,.85,.39,.57,.21,.12);
 disc(radio,red,.85,.75,.57,.088,.1);
 c(radio,ink,0,1.12,0,.08,.09,.5);
 q(radio,yellow,0,1.69,0,.75,1.08,.62,.29);
 for(i=-2;i<=2;i++)q(radio,ink,0,1.71+.134*i,.309,.53-.023*i*i,.066,.052,.024);
 var lab=g(desk,0,1.58,0),fan=g(lab,1.09,0,-.26);
 s(fan,0,.009,0,.76,.45);
 b(fan,blue,0,.09,0,.65,.125,.43);
 c(fan,blue,0,.57,0,.12,.17,.95);
 var cage=g(fan,0,1.49,0),rotor=g(cage);
 cage.rotation.y=-.76;
 disc(cage,red,0,0,-.21,.34,.39);
 r(cage,blue,0,0,0,.88,.072);
 r(cage,blue,0,0,.18,.86,.036);
 for(i=0;i<4;i++){
   var blade=g(rotor);blade.rotation.z=i*pi/2;
   b(blade,0x30b7bb,.08,.48,0,.22,.365,.065).rotation.z=-.39;
   q(cage,ivory,0,0,.19,.028,1.73,.028).rotation.z=i*pi/4;
 }
 disc(cage,yellow,0,0,.215,.206,.15);
 var bottle=g(lab),bs=g(lab);s(bs,0,.01,0,.53,.38);
 c(bottle,0x1fa488,0,.475,0,.343,.345,.86);
 b(bottle,mint,0,.885,0,.343,.255,.343);
 c(bottle,mint,0,1.195,0,.155,.17,.51);
 c(bottle,0x198878,0,.077,0,.345,.315,.13);
 c(bottle,0xffedab,0,.501,0,.35,.35,.44);
 disc(bottle,red,0,.5,.35,.118,.032);
 b(bottle,ivory,-.17,.869,.282,.045,.123,.029);
 c(bottle,ink,0,1.451,0,.151,.151,.01);
 r(bottle,0x33b899,0,1.451,0,.158,.04).rotation.x=pi/2;
 var wind=[],notes=[];
 for(i=0;i<3;i++){
   wind.push(q(lab,0x38c9ff,0,1.56+i*.155,.22,.5,.054,.055,.025));
   var note=g(R);
   b(note,ink,0,0,0,.134,.098,.07).rotation.z=.31;
   q(note,ink,.103,.17,0,.054,.38,.06,.02);
   q(note,ink,.175,.326,0,.19,.082,.06,.023).rotation.z=-.31;
   notes.push(note);
 }
 return function(n,t){
   var k=(id-529)*8+n,u=k+t,out=k>=7&&k<=9,test=k>=13&&k<=21,
       spin=k===13?e((t-.18)*2.8):1,
       away=k===18?e((t-.12)*1.4):k===19?1:k===20?1-e((t-.12)*1.4):0,
       sound=k===1||k===3||k===11||(test&&spin>.62&&away<.23),
       active=[0,1,0,1,0,1,0,1,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0][k];
   clock.position.z=out?-1.32:-2.34;
   room.visible=!out;yard.visible=out;
   lab.visible=test;radio.visible=!test;
   hand.rotation.z=k===7?.54-.43*t:k===8?.11*(1-e(t*4)):k===3||k===12?.55*(1-e(t*1.8)):0;
   for(i=0;i<2;i++){
     var actor=i?leo:mia,dir=i?-1:1,talk=i===active,
         joy=(k===11||k===15||k===19||k===21||k===23)&&talk?sin(pi*t):0,
         listen=k===1||k===8||k===17||k===19,
         moving=!i&&(k===18||k===20)?sin(pi*t):0;
     actor(u,-dir*2.77,.43,listen?0:dir*.35,talk?sin(pi*t):0,
       moving||joy*.6||((k===23||k===6||k===13||k===4)&&talk?sin(pi*t):0),0,.145*joy);
     var pair=birds[i];
     pair[0].visible=k===2&&!i||out;
     pair[0].position.set(dir*(-1.68+.19*sin(3*u)),(out?2.73:2.31)+.23*Math.abs(sin(7*u)),-1.78);
     pair[0].scale.x=dir;
     pair[1].rotation.z=-.37+.62*sin(u*16);
   }
   for(i=0;i<meter.length;i++)meter[i].scale.y=sound&&i===9?1.77:.18+.88*Math.abs(sin(u*13+i*7.5)*cos(i+u*5));
   rotor.rotation.z=-17*(k===13?Math.max(0,t-.18)*spin:u-13.18);
   bottle.position.set(-.58-away*1.13,.32*sin(pi*away),.19+away*.45);
   bottle.rotation.z=.145*sin(pi*away);
   bs.position.x=bottle.position.x;bs.position.z=bottle.position.z;
   for(i=0;i<3;i++){
     var v=(u*2.2+i/3)%1,m=wind[i];
     m.visible=spin>.1;m.position.x=.63-v*1.77;
     m.scale.x=1.29*spin*sin(pi*v);
     v=(u*1.37+i/3)%1;m=notes[i];m.visible=sound;
     m.position.set((test?-.61:-.46)-.81*v+.08*sin(7*v),(test?3.32:3.45)+v*.98,1.19);
     m.scale.setScalar(Math.min(1,5*v,5*(1-v)));
     m.rotation.z=.18*sin(v*7);
   }
 };
};
