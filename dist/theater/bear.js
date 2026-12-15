// Bear's railway. All timings are measured in narration cues.
window.momoScene=function(h,id){
 var R=h.root,G=h.group,B=h.ball,Q=h.box,C=h.tube,A=h.animal,P=h.prop,S=h.shade,O=h.ring,
     pi=Math.PI,s=Math.sin,c=Math.cos,abs=Math.abs,e=h.ease,i,j,u,
     red=0xfa4146,blue=0x3385ef,gold=0xffbb2a,sea=0x21bdb0,milk=0xfff4db,ink=0x353653,pink=0xff87a1,wood=0xc57a47;
 function f(a,d){return e((u-a)/(d||.8))}
 function span(a,b,d){return f(a,d)-f(b,d)}
 function jump(a,d){return s(pi*f(a,d))}
 function pose(a,x,y,z,look,walk,q){
  q=q||{};var step=(walk||0)*s(16*u);
  a.position.set(x,y+.055*abs(step)+.016*s(6*u+x),z);
  a.rotation.y=look*.67;
  q.look=look*.33+.05*s(u*4+x);q.walk=step;
  q.tilt=q.tilt||.065*s(5*u+x);q.wiggle=q.wiggle||.22*s(7*u);
  q.blink=q.blink||Math.pow(Math.max(0,c(u*3.8+x)),85);a.pose(q)
 }
 function glasses(a){
  for(var k=-1;k<=1;k+=2)O(a.head,ink,k*.34,.04,.726,.215,.029);
  Q(a.head,ink,0,.07,.74,.25,.044,.045)
 }
 function cap(a,col){
  B(a.head,col,0,.64,0,.64,.27,.55);B(a.head,col,0,.61,.46,.55,.065,.37);
  B(a.head,gold,0,.91,0,.085)
 }
 function room(){
  h.sky(0xffba87,0xffefc7,0xffd69d);
  Q(R,0x94dfd1,0,3,-4,40,6,.2);Q(R,milk,0,.18,-3.83,40,.36,.24,.06);
  Q(R,milk,0,6,-3.86,40,.18,.17)
 }
 function basket(p,x,y,z){
  var g=G(p,x,y,z);O(g,wood,0,.43,0,.57,.057);
  C(g,0xe89d49,0,.27,0,.66,.49,.54);
  for(var k=0;k<3;k++)C(g,k===2?wood:gold,0,.18+k*.18,0,.59+k*.05,.59+k*.05,.06);
  return g
 }
 if(id===550||id===551){
  room();
  var snack=id===551,train=G(R),cars=[],friends=[],pieces=[],xs=[2,0,-1.62,-3.24],
      bear=A(train,'bear',0,0,0,.65),bun=A(train,'bunny',0,0,0,.56);
  cap(bear,blue);
  P('window',R,snack?-2:0,2,-3.7,1.24);
  P('clock',R,snack?2.7:3.65,3.1,-3.62,.82);
  for(i=0;i<4;i++){
   var cart=G(train,xs[i]),w=i?1.47:2.24,col=[red,blue,sea,pink][i];
   cars.push(cart);S(cart,0,.01,0,w*.84,1);
   Q(cart,wood,0,.14,0,w,.16,1.28,.05);
   for(j=-1;j<=1;j+=2){
    Q(cart,col,0,.49,.62*j,w,.74,.09,.042);
    Q(cart,col,j*(w-.1)/2,.49,0,.1,.74,1.23,.035);
    Q(cart,milk,0,.84,.62*j,w,.058,.106,.02);
    B(cart,ink,j*w*.32,.18,.68,.18,.18,.06);
    B(cart,gold,j*w*.32,.18,.735,.085,.085,.03)
   }
   Q(cart,0xffdb85,0,.51,.68,.26,.55,.025);
   if(i)friends.push(A(train,['','duck','dog','cat'][i],0,0,0,.63))
  }
  if(!snack){
   P('rug',R,0,0,0,2.2);P('ball',cars[2],-.46,.56,.33,.55);
   B(cars[3],milk,0,.73,.03,.67,.15,.49);
   var thought=G(R,-2.46,2.4,0);B(thought,milk,0,.68,0,1.17,.91,.31);
   P('house',thought,0,.06,.3,.36);P('box',thought,.52,.06,.76,.4,blue);
   return function(n,t){
    u=n+t;
    var climb=f(1),hop=f(3),join=f(4.21),move=f(4,.55),wig=span(7,7.76,.2)*s(18*u),
        duck=f(6)-f(8.57,.45)+f(9,.97),back=f(10),sit=f(11),go=f(17,1.1);
    train.position.x=go*3.4;
    pose(bear,.06+1.94*climb+.49*move+.05*wig,.21*climb+1.23*jump(1)+.13*jump(2),0,-.52+.99*(1-climb)+.95*f(16.8),jump(1),{wave:n===2||n===15||n===17?.8+.2*s(15*u):0,tilt:.18*wig});
    pose(bun,-6+6.6*hop+.86*join,.2*join+abs(s(3*pi*hop))*.48+1.22*jump(4.21),.16*(1-join),.6-.99*f(5.6),jump(3),{tilt:-.18*wig,wave:n===3||n===16?.86:0});
    cars[1].position.x=-7+5.59*f(9,.97)+1.41*back;
    pose(friends[0],-7+6.91*duck-1.01*(f(9,.97)-back)-.88*(back-sit),.21*sit+1.25*jump(11),-.18*(1-sit),.5,abs(s(pi*duck))+jump(10),{wave:n===8?.95:0,tilt:.15*s(u*13)*(1-sit)});
    thought.scale.setScalar(span(8,8.72,.27));
    for(i=2;i<4;i++){
     var arrive=f(10+i);cars[i].position.x=xs[i]-6*(1-arrive);
     pose(friends[i-1],cars[i].position.x,.22+.19*jump(10+i),0,.42,0,{wave:n===10+i?.86:0})
    }
    var wide=f(11.68,2.25),near=span(4.8,5.7,.28);
    h.view(1.1+.92*near-1.19*wide-.84*span(6,12.3)+go*2,1.36,0,5.6-2*near+2.65*wide,12+15*(1-climb))
   }
  }
  var grandma=A(R,'bear',0,0,0,1.08),fruit=P('apple',R,0,0,0,.88),tray=G(R),picnic=basket(R,2.35,.02,1.34);
  glasses(grandma);B(grandma.head,milk,0,.72,-.19,.49,.4,.39);
  C(tray,blue,0,0,0,1.16,1.01,.12);C(tray,milk,0,.07,0,1.13,1.13,.04);
  for(i=0;i<5;i++){
   var slice=G(R);pieces.push(slice);
   B(slice,red,0,0,0,.19,.145,.105);B(slice,milk,0,.042,.026,.185,.122,.104)
  }
  var marks=G(train,2.52,.7,.9);
  for(i=0;i<3;i++)Q(marks,gold,.27+i*.12,.09*s(i*3),0,.05,.2,.05,.024).rotation.z=.3-i*.3;
  return function(n,t){
   u=n+t;
   var enter=f(0),reach=span(1,2.7),lift=f(1.5),ask=f(7),cut=f(7.75,.26),serve=f(8),
       home=f(13),gx=8-4.03*ask+4*cut-4.08*serve,px=3.15-2.75*f(8.12)-.36*f(10)-1.64*f(11)-1.15*f(12)+4.7*home+5*f(13.76);
   train.position.x=-8*(1-enter);
   pose(grandma,gx,0,.13,-.58,jump(7)+jump(8),{reach:.41*serve,wave:n===16?.55+.18*s(12*u):0});
   pose(bear,2.5,.21+.16*reach,0,.61*ask,0,{clap:n===3?.95:0,reach:reach*.58,wave:n===7?.8:0});
   pose(bun,1.42,.21,0,.25,0,{clap:n===4?1:0});
   for(i=0;i<3;i++)pose(friends[i],xs[i+1],.22,0,.33,0,{clap:n===(i?5:4)?1:0});
   marks.scale.setScalar(n===3?.8+.28*s(23*u):0);
   picnic.position.x=2.35+6*f(7.52,.47);
   fruit.visible=u<7.92;
   fruit.position.set(2.35+.73*ask+4*cut,.18+.81*lift+.38*ask,1.34-.41*ask);
   tray.visible=u>=8;tray.position.set(px+5*(1-serve),.61,1.44);
   for(i=0;i<5;i++){
    var a=[10,11,12,12.4,13][i],r=f(a,.56),bite=f(15+[.13,.26,.39,.52,0][i],.4),x=[1.42,0,-1.62,-3.24,2.5][i],who=[bun,friends[0],friends[1],friends[2],bear][i];
    pieces[i].visible=u>=8;pieces[i].scale.setScalar(1-bite);
    pieces[i].position.set((tray.position.x+(i-2)*.42)*(1-r)+r*(x+.11),.82+.16*r+.72*jump(a,.56)+.18*bite,1.49-.8*r);
    who.head.rotation.x=.2*jump(a,.56)+.31*jump(15+[.13,.26,.39,.52,0][i],.4)
   }
   var close=span(1,3.57,.43)+span(6,7.65,.36),detail=span(8.8,9.7,.3);
   h.view(.19+2.22*close-2.1*span(5,5.7,.3)+.5*detail,1.26,detail*1.5,9.17-5.69*close-5.63*detail-4.77*span(5,5.7,.3),15+19*detail)
  }
 }
 if(id===552){
  h.sky(0x66c9ff,0xfff7cf,0xffdc9e);
  for(i=-1;i<=1;i+=2){
   P('tree',R,5*i,0,-5,1.15);P('cloud',R,3*i,4.5,-6,.8);
   Q(R,ink,0,.04,-2.1+i*.55,40,.08,.1);
   Q(R,wood,1.37+i,.39,.2,.14,.78,.76,.06);
   Q(R,wood,1.37+i,1,-.22,.13,1.71,.14,.05)
  }
  Q(R,0xf69c42,1.37,.71,.24,2.74,.17,1,.07);
  Q(R,0xffab50,1.37,1.45,-.24,2.74,.5,.12,.05);
  S(R,1.37,.02,.2,1.98,.92);
  var engine=P('train',R,0,0,0,1.32,red),bus=P('bus',R,0,0,0,1.09),bike=P('bike',R,0,0,0,.88),
      bear=A(R,'bear',0,0,0,.89),toy=A(R,'bear',0,0,0,.39),pig=A(R,'pig',0,0,0,.8),sheep=A(R,'sheep',0,0,0,.81),bun=A(R,'bunny',0,0,0,.75);
  basket(bike,-.94,1.07,0).scale.setScalar(.72);
  B(toy,red,0,.98,.21,.73,.18,.53);Q(toy,red,.29,.7,.64,.31,.75,.13,.06).rotation.z=.28;
  P('clock',R,3.4,2.1,-3,.91);Q(R,ink,3.4,1,-3.2,.14,3,.14);
  return function(n,t){
   u=n+t;
   var stop=f(10),hop=f(11,.39),run=f(11.35,.63),hug=f(13),both=f(14),x=1.62-1.25*f(5)+.24*both,
       busIn=f(6,.55),ride=f(8),zoom=span(1,2.76,.42)+span(3.97,4.77,.24);
   engine.position.set(1+11*f(0)-14*stop+12*f(11.6),.08,-2.1);
   bus.position.set(-9+7*busIn+12*f(7.68),.08,-2.1);
   bike.position.set(-9+7.04*ride+13*f(9.8),.05,-1.38);
   pose(pig,-8.73+7*busIn-7*f(7.57),.6*(1-f(6.53,.42))+.35*jump(6.53,.42),-1.4+1.92*f(6.53,.42),.6,jump(6.6),{wave:n===7?.8:0,tilt:.18*s(15*u)});
   pose(sheep,bike.position.x,.68-.65*f(8.76,.32),-1.45+1.74*f(8.76,.32),.57,jump(8),{wave:n===9?.88:0});
   pose(bear,.75-.46*f(1)+.42*f(5)+.15*both,.78,.36,-.58+1.18*span(1,5.48)+1.04*f(11),0,{wave:n===0?.75+.22*s(18*u):0,hug:both,blink:both,tilt:-.23*both});
   pose(bun,-9+6.02*stop+.65*hop+3.7*run+.72*f(12)-.25*both,1.16*(1-hop)+.93*jump(11,.39)+.15*abs(s(4*pi*run))+.77*f(12)+.85*jump(12),-2.03+3.2*hop-.84*f(12),.56-.98*f(12),jump(11.35,.63),{hug:hug,blink:span(13,15),tilt:.23*both});
   toy.position.set(1.83+.19*hug-.53*both,.81+.2*hug,.42+.65*hug);toy.rotation.z=.15*hug;
   h.view(x+.54*zoom-.95*span(6,11.58),1.65-.39*zoom,0,6.9-4.64*zoom-2.38*f(12),12)
  }
 }
 if(id===553){
  room();P('window',R,-1,1.85,-3.76,1.1);
  P('chair',R,-3.3,.02,-1,.98);P('table',R,1.63,0,-1.79,.92);
  P('rug',R,0,0,0,1.31);
  for(i=0;i<2;i++){
   var rail=O(R,wood,0,.063,0,3+i*.4,.044);rail.rotation.x=pi/2;rail.scale.y=.67
  }
  var loco=G(R),wheels=[],loops=[],blocks=[],bear=A(R,'bear',0,0,0,.83),dad=A(R,'bear',0,0,0,1.1),cat=A(R,'cat',0,0,0,.68),yarn=G(R),thread=G(R);
  cap(dad,sea);B(yarn,red,0,0,0,.41);
  for(i=-2;i<3;i++)O(yarn,0xff7877,0,0,0,.402,.021).rotation.y=.54*i;
  Q(loco,red,0,.36,0,1.66,.25,.68,.07);Q(loco,blue,-.47,.68,0,.59,.67,.64,.08);
  Q(loco,milk,-.47,.77,.33,.36,.28,.04,.04);Q(loco,red,-.47,1.04,0,.81,.12,.79,.05);
  C(loco,gold,.29,.59,0,.26,.26,.93).rotation.z=pi/2;C(loco,red,.55,.91,0,.17,.1,.3);
  for(i=-1;i<=1;i++){
   var wheel=G(loco,.55*i,.235,.369);wheels.push(wheel);
   C(wheel,ink,0,0,0,.22,.22,.11).rotation.x=pi/2;
   Q(wheel,milk,0,0,.061,.06,.38,.028,.014);B(wheel,gold,0,0,.08,.092,.092,.04);
   loops.push(O(thread,red,0,0,i*.032,.154+i*.018,.021));
   blocks.push(Q(R,[blue,gold,sea][i+1],0,.27,0,.45,.45,.45,.045))
  }
  var tail=Q(R,red,0,0,0,1,.029,.032);
  return function(n,t){
   u=n+t;
   var phase=-pi-2.5+2.5*f(0,1)+pi*f(1,1)+6.28*f(15,1),x=3.2*s(phase),z=2.14*c(phase),flip=f(7)-f(12.7),low=span(3,6.8),pull=f(11,1),arrive=f(13);
   loco.position.set(x-.16*jump(4),.083+1.14*flip+.26*jump(7),z);loco.rotation.set(0,phase,pi*flip,'YXZ');
   for(i=0;i<3;i++){
    wheels[i].rotation.z=-phase*12-(i===2?0:6.28*f(8+i*.46,.44))-12*f(12);
    blocks[i].position.set(-1.36-i*.49-2.47*f(6+i*.16,.52),.29+.36*jump(6+i*.16,.52),2.01+.32*(i%2));
    loops[i].scale.setScalar(1-f(11+i*.28,.36))
   }
   thread.visible=u>=7.73&&u<12;thread.position.set(-.55-.34*pull,1+.25*pull,2.64);
   tail.visible=u>=10&&u<14.9;
   tail.position.set(-.78-1.15*pull,1.02+.19*pull-.71*arrive,2.64);tail.scale.x=.5+1.65*pull;tail.rotation.z=-.24+.66*arrive;
   pose(bear,1.44-.97*low-.57*jump(4),.08+.49*low,.47+.85*low,-.54,0,{reach:.61*jump(4),wave:n===14?.82:0});
   bear.rotation.x=1.16*low;bear.head.rotation.x=-1.05*low+.16;
   pose(dad,-7+5.16*f(10.69)-5*f(12.46),.03,1.37,.45,jump(10.69),{clap:.77*jump(11)});
   pose(cat,-7+4.16*arrive,.02,1.36,.41,jump(13),{tilt:.26*s(6*u)});
   yarn.position.set(-7+4.48*arrive,.42,2.63);yarn.rotation.z=-9*arrive;
   var focus=span(2,14.64,.36),close=span(7,10.63,.49)+span(12,12.71,.3);
   h.view(-.67*focus+.49*close+.61*x,1.16-.23*close,z*focus,8.7-2.64*focus-3.54*close,27-16*focus)
  }
 }
 if(id===554){
  h.sky(0x55c6fb,0xfff5d2,0xffda92);
  var cab=G(R),land=G(R),boats=G(R),waves=[],shell=G(R),stone=B(R,0x749abe,0,0,0,.29,.19,.21),bag=G(R),
      bear=A(R,'bear',0,0,0,.85),grand=A(R,'bear',0,0,0,1.03);
  glasses(grand);cap(grand,0x73608a);
  Q(cab,red,0,.51,-1.36,24,1.02,.25);
  Q(cab,red,0,5.31,-1.36,24,1.79,.25);
  Q(cab,milk,0,1.03,-1.36,24,.16,.5);
  for(i=-1;i<=1;i+=2){
   Q(cab,red,3.27*i,2.5,-1.36,.44,4,.25,.12);
   Q(cab,blue,1.24*i,.38,0,2.29,.77,1.25,.17);
   Q(cab,blue,1.24*i,1.03,-.53,2.29,1.28,.32,.15);
   P('cloud',R,i*3,3.72,-6,.73);
   P('boat',boats,i*2,0,-4.43,i===1?.92:1.13,i===1?gold:red)
  }
  for(i=0;i<6;i++)P(i%2?'house':'tree',land,i*2.84,0,-4.3,.8);
  Q(R,0x37c6df,0,.03,-5.42,35,.14,7);
  for(i=0;i<3;i++){
   var surf=G(R);waves.push(surf);
   Q(surf,0x61dddd,0,.085,-1.7,29,.1,3.4);
   for(j=-6;j<=6;j++)B(surf,milk,j,.128,.16*s(j*2),.88,.066,.33)
  }
  for(i=-3;i<=3;i++)B(shell,i===1||i===-1?pink:milk,.101*i,.05-.026*i*i,0,.115,.36,.13).rotation.z=-i*.26;
  B(shell,0xffbc97,0,-.26,0,.16,.11,.11);
  C(bag,0xe38e35,0,.41,0,.55,.44,.79);C(bag,ink,0,.808,0,.48,.48,.02);
  O(bag,wood,0,.78,-.33,.39,.052);B(bag,gold,0,.39,.49,.23,.23,.065);
  S(bag,0,.01,0,.8,.48);
  return function(n,t){
   u=n+t;
   var beach=n>=4&&n<14,seat=beach?0:.79*(1-f(15)),stoop=jump(5)+jump(7),hold=f(10)-f(12),ear=f(12),find=f(7),drop=f(8),pick=f(5),put=f(6),dream=f(15);
   cab.visible=!beach;cab.position.y=-6*dream;land.position.x=4-3*u-9*f(2.6);
   boats.position.set(8-8*f(2.72)-1.1*s(u*.8),.16+.09*s(5*u),0);
   for(i=0;i<3;i++)waves[i].position.z=-2.29+.85*s(4*u+i*1.7)+.44*i+.97*span(9,12)+dream;
   pose(bear,-.93,seat-.1*stoop,0,.36,0,{blink:f(14),clap:.5*hold,reach:.31*hold,wave:.58*ear});
   bear.rotation.x=.52*stoop;bear.head.rotation.x=.28*stoop-.19*span(2,4);
   pose(grand,1.09-.28*span(12,13.55),seat,0,-.52,0,{reach:.66*span(12,13.55),tilt:.17*span(12,13.55)});
   bag.position.set(-1.86+.36*hold,seat+.29*hold,.87);bag.scale.x=1+.39*hold;
   stone.visible=beach&&u<6.82;stone.position.set(-.45-.34*pick-1.07*put,.19+.99*pick+.53*jump(6)-.7*put,1.04);
   shell.visible=u>=6.69&&(u<8.76||u>=12);
   shell.position.set(-.41-.34*find-1.11*drop+1.72*ear+1.12*jump(12),.25+.97*find+.49*jump(8)-.67*drop+.86*ear+.55*jump(12)+seat,.99-.76*ear);
   shell.rotation.z=.13*s(5*u)-.46*ear;
   var near=span(.86,1.63,.33)+span(5,8.69,.47)+span(10,11.59,.45)+f(12.61)-dream;
   h.view(-.91*near,1.56+.51*seat-.48*near,0,7.45-3.5*near,11+8*near)
  }
 }
 h.sky(0x171447,0x685aa3,0x675784);
 var bed=G(R),roomSet=G(R),moon=G(R),bear=A(bed,'bear',0,0,0,.87),bun=A(bed,'bunny',0,0,0,.41),
     dog=A(bed,'dog',0,0,0,.47),mama=A(R,'bear',0,0,0,1.21),stars=[],cloud=P('cloud',R,0,0,0,1.34),
     cover=G(bed),yawn=B(bear.head,ink,0,-.35,.7,.09,.12,.042);
 P('bed',bed,0,0,0,1.18);P('lamp',roomSet,-3.08,.98,-.4,.84);
 Q(roomSet,wood,-3.08,.5,-.4,1.11,1,1,.12);
 for(i=-1;i<=1;i+=2){
  Q(roomSet,milk,1.24+1.91*i,3.18,-2.96,.15,3,.16);
  Q(roomSet,milk,1.24,3.18+1.5*i,-2.96,3.96,.16,.19);
  B(bed,ink,i*1.51,.36,1.11,.36,.36,.11);B(bed,gold,i*1.51,.36,1.23,.18,.18,.044);
  B(moon,ink,.34*i,.11,.94,.059,.089,.05);B(moon,pink,.52*i,-.1,.83,.12,.064,.046)
 }
 B(moon,0xffdd72,0,0,0,1);
 h.mesh(moon,new h.T.TorusGeometry(.21,.032,6,16,pi),ink,0,-.04,.992).rotation.z=pi;
 for(i=0;i<24;i++){
  var star=G(R);stars.push(star);
  for(j=0;j<5;j++)B(star,0xffdb64,.16*s(j*2*pi/5),.16*c(j*2*pi/5),0,.1,.2,.1).rotation.z=-j*2*pi/5
 }
 Q(cover,0x5086eb,0,0,0,4.22,1.04,.54,.24);Q(cover,0x93dafa,0,.44,.025,4.28,.25,.55,.115);
 for(i=-3;i<=3;i++)B(cover,milk,.54*i,-.08,.267,.077,.077,.027);
 return function(n,t){
  u=n+t;
  var fly=span(3,13,1),lift=f(1),close=span(10.86,11.73,.31)+f(12.65),tuck=f(14),snore=n===9?.06*s(11*u):0,
      yaw=jump(11),approach=span(9.69,13),near=span(4,5.62,.39)+span(7,7.62,.32)+span(9,9.61,.3)+span(11,11.66,.32);
  roomSet.position.y=-8*fly;bed.position.y=fly*(.37+.13*s(4*u));bed.rotation.z=.035*s(4*u)*fly;
  cloud.position.set(9-7.21*f(7.62)-12*f(9),1.28,-1.95);
  moon.position.set(2.41-.64*approach,3.56+.11*s(u*2),-4);moon.scale.setScalar(.49+.83*approach);
  for(i=0;i<24;i++){
   stars[i].position.set(i?((i*7.43+24-1.29*u)%16)-8:.39-8*f(7),i?1.41+i*2.87%5:3.42,-5);
   stars[i].scale.setScalar(i?.19+.12*s(i+u*5):.49+.74*span(6,7)+.12*s(6*u))
  }
  pose(bear,-.36,1.06-.38*close,0,.32-.6*span(4,5),0,{wave:.88*span(2.43,3.66),blink:close,tilt:.21*close});
  bear.head.rotation.x=-.24*(fly+yaw);yawn.scale.y=.135*yaw;
  pose(bun,-1.56,1.21-.08*f(7),.09,.3,0,{blink:f(6.58),tilt:.21});
  pose(dog,1.28,1.29+snore-.04*f(9),.14,-.25,0,{blink:f(5),tilt:-.52+snore});
  cover.position.set(.15,.69+.51*lift+.12*tuck,1.22);cover.scale.x=.73+.27*tuck;
  pose(mama,6-4.19*span(13.48,15),0,-.96,-.59,jump(13.48),{reach:.32*jump(14)});
  mama.rotation.x=.43*jump(14);
  h.view(-1.24*span(4,4.65,.35)+1.2*span(5,5.62,.36)-1.32*span(7,7.62,.32)+1.21*span(9,9.61,.3),2.27-.26*near,0,7.64-3.91*near+.56*f(15),9)
 }
}
