// Rail, baggage reclaim and ferry terminal.
window.momoScene=function(h,id){
 var R=h.root,G=h.group,B=h.box,C=h.tube,O=h.ball,P=h.prop,L=h.label,
     sin=Math.sin,pi=Math.PI,navy=0x173a5a,sea=0x009d99,red=0xf85143,
     gold=0xffba28,white=0xfff9e7,grey=0xb9cdd7,green=0x35bc61,i;
 id=+id;
 function at(u,a,b){return h.ease((u-a)/(b-a))}
 function pulse(u,a,b){return sin(pi*at(u,a,b))}
 function show(obj,k){obj.visible=k>.001;obj.scale.setScalar(Math.max(.001,k))}
 function sign(p,x,y,z,w,d,str,bg,fg){
  var g=G(p,x,y,z);
  B(g,bg||navy,0,0,0,w,d,.17,.08);
  L(g,str,0,0,.09,w-.14,d-.14,bg||navy,fg||white);
  return g
 }
 function traveler(mia){
  var pose=h.kid(mia),body=pose.body;
  function move(u,x,z,focus,talk,gesture,walk,sit){
   pose(u*2,x,z,focus,talk,gesture,walk,(sit||0)*.18);
   if(sit){
    pose.feet[0].rotation.x=pose.feet[1].rotation.x=-1.4*sit;
    body.rotation.y*=1-.8*sit
   }
  }
  move.body=body;move.head=pose.head;move.left=pose.arms[0];move.right=pose.arms[1];
  return move
 }
 function phone(p){
  var g=G(p);
  B(g,navy,0,0,0,.44,.79,.13,.06);
  B(g,0x76e3fe,0,.03,.07,.37,.61,.02,.01);
  O(g,white,0,-.33,.07,.03);
  return g
 }
 function bench(p,x){
  B(p,navy,x,.4,0,.63,.8,.65,.1);
  B(p,sea,x,.79,0,1.6,.32,1.29,.15);
  B(p,sea,x,1.6,-.57,1.62,1.82,.33,.16);
  B(p,white,x,2.29,-.39,1.02,.49,.1,.05)
 }
 function platform(){
  for(var j=-1;j<2;j+=2)B(R,white,0,.005,j*1.8,42,.012,.1);
  B(R,gold,0,.01,-1.55,42,.015,.23)
 }
 h.sky(0x72cbff,0xfff8cf,0xd4e2e4);
 var a=traveler(true);
 if(id===11){
  platform();
  var passing=G(R),car=G(R),page=G(a.body,-.37,1.62,.88),mobile=phone(a.body),
      msg=sign(R,1.35,3.42,1,2.98,.79,'Almost there!',sea),
      alarm=P('clock',R,1.48,2.3,1,1);
  P('book',page,.38,-.5,0,.76,red);
  var leaf=G(page);
  B(leaf,red,-.36,0,0,.72,.98,.1,.05);
  B(leaf,white,-.36,0,.07,.67,.92,.065,.025);
  var paper=B(page,white,.38,0,.108,.67,.92,.045,.02);
  for(i=0;i<4;i++)B(leaf,navy,-.36,.26-i*.16,.11,.47,.035,.01);
  page.rotation.x=-.34;
  var stop=sign(passing,1.85,2.77,-3.6,3.2,1.04,'Oak Park',navy,gold);
  sign(passing,12,2.77,-3.6,3.25,1.04,'Hill Road');
  for(i=-1;i<=3;i++){
   P('tree',passing,-2.7+i*5,0,-5,.83);
   P('bush',passing,-1+i*5,0,-4.8,.83);
   if(i===0||i===2)C(passing,navy,1.85+i*5.07,1.22,-3.65,.08,.08,2.44)
  }
  B(car,sea,0,.62,-1.2,9,1.21,.35,.16);
  B(car,white,0,1.15,-1.19,9,.23,.44,.11);
  B(car,sea,0,4.56,-1.2,9,.49,.58,.22);
  for(i=-1;i<=1;i++)B(car,sea,i*4.3-(i?0:2.62),2.73,-1.24,.29,3.69,.35,.12);
  bench(car,-.67);bench(car,-3.4);
  var train=P('train',R,0,0,-2.5,1.7,red);
  train.rotation.y=pi;
  var clock=P('clock',R,-2.37,2.15,0,1);
  C(clock,navy,0,-1.08,-.06,.06,.06,2.16);
  sign(clock,0,-.38,0,1.92,.6,'10 min',navy,gold);
  return function(n,t){
   var u=n+t,stand=at(u,.91,1.32),board=at(u,3.05,3.84),exit=at(u,7,7.69),
       sit=1-stand+board-exit,walk=pulse(u,1,1.91)+pulse(u,3,3.89)+pulse(u,7,7.86),
       read=1-at(u,.85,1.15),hold=read+at(u,3.77,4.27)-at(u,4.7,5.08)+at(u,11,11.54),
       text=at(u,8.89,9.38)-at(u,11.43,11.92),look=at(u,4.76,5.39)-at(u,7.7,8.2),
       x=-.67+2.04*(at(u,1.15,1.91)-board)+.54*exit;
   h.view(0,2.07,0,7.95-.95*at(u,7.75,9),11);
   passing.position.x=4.1-14.26*at(u,-.4,1)+10.16*at(u,4.51,6.12);
   stop.scale.setScalar(1+.14*pulse(u,6,6.84));
   car.position.x=11*(at(u,1.44,2)-at(u,2.5,3.33)+at(u,7.48,8.24));
   car.position.z=-1.9*pulse(u,1.24,3.78)-2.1*at(u,7.24,7.81);
   train.position.x=10-21*at(u,1.86,3.1);
   train.visible=u>1.86&&u<3.1;
   clock.hand.rotation.z=pi/3;show(clock,at(u,7.8,8.31));
   a(u,x,1.17*(1-sit),x+2.3*look+sin(t*6)*pulse(u,7,8)*3-2*pulse(u,8,9),0,.68*pulse(u,6,7),walk,sit);
   a.head.rotation.x+=.34*hold+.22*text-.14*look;
   a.head.rotation.y=.66*look;
   show(page,hold);leaf.visible=paper.visible=read>.001;leaf.rotation.y=2.99*(1-read);
   page.position.x=-.03*read-.38*(1-read);
   for(i=0;i<2;i++){
    var arm=i?a.right:a.left;
    arm.rotation.x-=1.46*hold+text*(i?1.75:1.49+.24*sin(24*u));
    arm.rotation.z+=(i?-1:1)*(.51*hold+.62*text)
   }
   mobile.position.set(.25,1.6+.04*sin(12*u),.84);show(mobile,text);
   show(msg,at(u,9.63,10.12)-at(u,10.76,11));
   show(alarm,at(u,11,11.36));alarm.rotation.z=.14*sin(31*u)
  }
 }
 var b=traveler(false);
 function chat(u,x,walk,up,extra){
  var n=Math.floor(u),f=u-n,speaking=pulse(f,0,1),left=n%2===0;
  h.view(x,2.24,0,8.42-.27*speaking,11);
  a(u,x-1.42,.96,x+.31+walk,left?speaking:0,left?.51*speaking:0,walk);
  b(u,x+1.42,.84,x-.31+2.45*walk,left?0:speaking,left?0:.57*speaking,walk);
  a.head.rotation.x-=up*.35;b.head.rotation.x-=extra*.35;
 }
 if(id===72){
  platform();
  var board=G(R,0,4,-1.6),ticket=sign(a.body,.86,1.46,.63,1.23,.82,'6',white,navy),
      express=P('train',R,0,0,-4,1.81,0x2756a5),
      horn=G(board,-3,0,0),waves=[],signal=G(R,3.21,0,-1.6);
  B(R,sea,3,4.96,-2.05,24,.3,1.12,.14);
  for(i=-1;i<4;i++)B(R,navy,3+i*5,2.44,-2.59,.22,4.89,.22,.07);
  sign(board,-.57,0,0,3.08,.98,'Brighton');
  var six=sign(board,1.58,0,0,1,.98,'6',gold,navy),
      nine=sign(board,1.58,0,0,1,.98,'9',sea),
      time=sign(board,0,-1,0,2.13,.8,'12 min',sea);
  C(horn,grey,0,0,0,.43,.16,.82).rotation.z=1.57;
  C(horn,navy,-.4,0,0,.35,.35,.06).rotation.z=1.57;
  for(i=0;i<3;i++)waves.push(h.ring(horn,red,0,-.58,0,.34,.056));
  C(signal,navy,0,1,0,.085,.085,2);
  B(signal,navy,0,2.3,0,.93,1.7,.3,.15);
  var lamp=O(signal,red,0,2.62,.19,.31);
  O(signal,0x197365,0,1.94,.19,.31);
  var lift=G(R,5.4,0,-2.1);
  B(lift,navy,0,1.87,0,2.79,3.74,.39,.14);
  for(i=-1;i<=1;i+=2)B(lift,grey,i*.59,1.7,.24,1.15,3.31,.1,.04);
  sign(lift,0,4.04,0,2,.72,'LIFT',sea);
  sign(R,9.1,4,-1.8,3.69,1.08,'Brighton   9',navy,gold);
  P('bag',R,-2.96,0,.78,1,red);
  return function(n,t){
   var u=n+t,x=8.98*at(u,7,10.6),walk=pulse(u,7,10.6),
       change=at(u,4.09,4.87),check=pulse(u,5,6.08);
   chat(u,x,walk,pulse(u,.86,2.36)+pulse(u,5.98,7)+pulse(u,9,10.55),pulse(u,3,4.6)+pulse(u,8,10.8));
   board.position.x=3.55*at(u,7.63,8.23)-3.55*at(u,8.86,9.64);
   board.position.z=-1.6+1.1*at(u,7,8);
   show(time,at(u,7.85,8.22)-at(u,8.84,9.08));
   show(six,1-change);show(nine,change+.19*pulse(u,6,7));
   show(ticket,check);a.right.rotation.x-=1.28*check;
   a.left.rotation.z-=1.55*pulse(u,2,3);
   express.position.x=-9+19*at(u,1.18,3.3)-1.1*at(u,10.3,12);
   if(u>9)express.position.x=17-8*at(u,10,11.95);
   horn.rotation.z=.14*sin(u*27)*pulse(u,1,3);
   for(i=0;i<3;i++){
    var k=(u*1.74+i/3)%1;
    waves[i].position.y=-.46-k*.81;
    show(waves[i],pulse(u,.8,3.1)*sin(pi*k))
   }
   lamp.scale.setScalar(.3+.12*pulse(u,3,4)*sin(24*u))
  }
 }
 if(id===73){
  h.sky(0x78c3eb,0xd1f2ff,0xbcd7dd);
  B(R,navy,0,.49,-2.19,8.6,.94,1.98,.47);
  B(R,gold,0,.77,-2.19,8.6,.12,1.97,.06);
  var belt=[],cases=[],desk=G(R,6,0,-1.83);
  for(i=0;i<20;i++)belt.push(B(R,0x60819c,0,.99,-2.2,.382,.09,1.67,.041));
  for(i=0;i<2;i++)cases.push(P('bag',R,0,1.04,-2.12,1.17,i?gold:red));
  for(i=-1;i<3;i++){
   P('window',R,i*3.5,1.28,-4.26,1.1);
   B(R,white,i*3.5,4.67,-4.31,.09,1.51,.09)
  }
  sign(R,0,3.86,-3.66,3.21,1.01,'Belt  3');
  B(desk,sea,0,.76,0,3.67,1.52,1.64,.24);
  B(desk,white,0,1.56,0,3.94,.17,1.79,.08);
  sign(desk,0,4,-1.72,4.19,.9,'Oversized bags');
  P('bag',desk,1.13,1.65,0,1.47,red);
  var sample=G(R),strap=h.ring(sample,navy,.58,.67,0,.46,.048),
      passport=G(a.body,.91,1.4,.67),receipt=sign(passport,.22,0,.14,1.05,.53,'BAG  03',white,navy),
      call=phone(b.body);
  P('bag',sample,0,0,0,1,green);
  B(passport,navy,0,0,0,.83,1.09,.17,.08);
  h.ring(passport,gold,0,.23,.095,.18,.027);
  receipt.rotation.z=.15;
  return function(n,t){
   var u=n+t,x=6*at(u,5.69,7.37),scan=pulse(u,.64,2.02),
       slip=at(u,10.74,11.22)-at(u,11.88,12.43),ring=at(u,12,12.46);
   chat(u,x,pulse(u,5.69,7.37),scan+.72*pulse(u,6,7.18),pulse(u,1,2));
   a.head.rotation.y=scan*sin(u*6)*1.18;
   for(i=0;i<20;i++)belt[i].position.x=(i*.4+u*2)%8-4;
   for(i=0;i<2;i++){
    cases[i].position.x=-1+i*2.45+u*1.97;
    show(cases[i],1.17*(1-at(u,.51+i*.33,.93+i*.33)));
    cases[i].position.y=1.04+.59*at(u,.55+i*.33,1+i*.33)
   }
   sample.position.set(x+.09,.99+.69*at(u,5.75,7.3)-.75*pulse(u,5,6),-.99-.82*at(u,5.75,7.3));
   sample.rotation.z=-.19*pulse(u,2,3)+.52*pulse(u,5,6);
   sample.rotation.y=.48*sin(u*3.2);
   show(sample,1.11*at(u,2,2.42));
   strap.scale.set(.1+.67*(at(u,3,3.62)-at(u,4.36,4.88)+pulse(u,5,6)),1.18,1);
   strap.visible=u>3&&u<6;
   show(passport,slip);show(receipt,at(u,11.16,11.68));a.right.rotation.x-=1.41*slip;
   show(call,ring);call.position.set(-.89,2.3,.28);call.rotation.z=.21;
   b.left.rotation.z-=2.35*ring
  }
 }
 h.sky(0x67c8fa,0xfff0c6,0x2cb9d8);
 // Pier, channel and striped lighthouse.
 for(i=0;i<16;i++)B(R,i%2?0xf3ba75:0xf5c789,i*.73-5.48,-.05,2,.71,.126,5.25,.05);
 for(i=-1;i<=1;i+=2){
  C(R,navy,i*3.55,.52,-.39,.16,.16,1.04);
  C(R,white,i*3.55,1.03,-.39,.18,.18,.17)
 }
 var isle=G(R,2.77,0,-5.6),ferry=P('boat',R,-1,0,-3.2,1.55,red),
     fog=[],foam=[],mist=new h.T.MeshBasicMaterial({color:0xeff6fa,transparent:true,opacity:.6,depthWrite:false});
 O(isle,0x57bc7a,0,.04,0,1.92,.59,1.06);
 for(i=0;i<4;i++)C(isle,i%2?white:red,0,.77+i*.52,0,.47-i*.051,.52-i*.051,.54);
 C(isle,navy,0,2.61,0,.51,.51,.17);
 C(isle,gold,0,2.94,0,.32,.32,.55);
 C(isle,red,0,3.4,0,.033,.55,.43);
 var beam=O(isle,0xfff579,0,2.93,.27,.21);
 for(i=0;i<9;i++){
  fog.push(O(R,mist,(i%3)*2.66-2.66,1.4+.89*Math.floor(i/3),-1.5+i*.05,2.34,.81,.3));
  foam.push(O(R,0x99edff,(i%5)*2-4,.02,-1.15-i*.58,.54,.034,.12))
 }
 var early=sign(R,-1.21,3.95,-1,3.5,.93,'08:00   Island'),
     off=sign(R,-1.21,3.95,-1,3.5,.93,'Cancelled',red),
     noon=sign(R,-1.21,3.95,-1,3.5,.93,'12:00   Island',sea),
     stay=sign(R,-1.21,3.95,-1,3.5,.93,'4 hours',navy,gold),
     back=sign(R,-1.21,3.95,-1,3.5,.93,'Return  16:00'),
     bus=P('bus',R,0,0,-.35,.81),lunch=G(a.body,.77,1.67,.61);
 for(i=0;i<4;i++)B(lunch,[0xffad48,green,red,0xffce75][i],0,i*.109,0,.79,i===0||i===3?.16:.09,.55,.077);
 return function(n,t){
  var u=n+t,cloud=at(u,.74,1.6)-.55*at(u,2,3)+.46*at(u,3,3.82)-.91*at(u,4.24,6)+.79*at(u,10.76,11.77),
      eat=pulse(u,8,9),point=pulse(u,6,7.6),check=pulse(u,9,11);
  chat(u,0,0,point+check,pulse(u,3,4)+check);
  a.head.rotation.y=.61*point;
  ferry.position.set(-2.28+1.41*at(u,0,4)+1.47*at(u,7.72,10.64),.12+.071*sin(8*u),-3.37);
  ferry.rotation.z=.042*sin(6*u);
  beam.scale.setScalar(.19+.1*sin(u*12)+.16*point);
  mist.opacity=.51*cloud;
  for(i=0;i<9;i++){
   fog[i].position.x=i%3*2.66-2.66+sin(u*1.82+i)*.69;
   fog[i].visible=cloud>.005;
   foam[i].position.x=i%5*2-4+.35*sin(u*5+i)
  }
  bus.position.x=-7+14*at(u,1.82,3.08);
  bus.visible=u>1.82&&u<3.08;
  show(early,1-at(u,4.29,4.66));show(off,at(u,4.46,4.85)-at(u,5.3,5.64));
  show(noon,at(u,5.47,5.9)-at(u,6.66,7));show(stay,at(u,6.91,7.22)-at(u,8.53,8.92));
  show(back,at(u,8.85,9.29));back.rotation.z=.083*sin(u*14)*pulse(u,10,11);
  show(lunch,eat);a.right.rotation.x-=1.59*eat;
  lunch.position.set(.77-.48*eat,1.37+.45*eat,.77)
 }
}
