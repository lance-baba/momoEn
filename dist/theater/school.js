// School days
window.momoScene=function(h,id){
 var R=h.root,G=h.group,B=h.ball,Q=h.box,C=h.tube,O=h.ring,S=h.shade,
     P=h.prop,L=h.label,E=h.ease,pi=Math.PI,sin=Math.sin,cos=Math.cos,
     red=0xf65042,gold=0xffbc20,navy=0x244362,white=0xfffce8,wood=0xb96a40,
     aqua=0x179b95,blue=0x3385ea,leaf=0x62b846,i,j;
 var mia=h.kid(true),leo=h.kid(false);
 function beam(p,c,x,y,a,b,z,w){
  var line=Q(p,c,(x+a)/2,(y+b)/2,z,Math.hypot(a-x,b-y),w,w,w/2);
  line.rotation.z=Math.atan2(b-y,a-x);return line
 }
 function rays(p,x,y,z,c){
  var g=G(p,x,y,z);
  for(var k=-1;k<=1;k+=2)for(var l=-1;l<=1;l+=2)
   beam(g,c,k*.52,l*.09,k*.81,l*.28,0,.083);
  return g
 }
 function room(){
  h.sky(0x8fdbeb,white,0xffd198);
  Q(R,0xffe9b9,0,4,-5,45,8,.2);
  Q(R,0x81d5c0,0,.8,-4.85,45,1.6,.12);
  Q(R,aqua,0,1.6,-4.8,45,.09,.2);
 }
 if(id==6){
  room();
  for(i=-1;i<=1;i+=2)P('window',R,i*3.44,1.8,-4.71,1.04);
  var bell=G(R,0,3.98,-4.37);
  Q(R,navy,0,3.9,-4.64,.91,.75,.18,.12);
  B(bell,red,0,0,0,.44,.44,.23);B(bell,gold,0,0,.23,.1);
  beam(bell,navy,.14,-.29,.51,-.21,.09,.07);
  B(bell,gold,.51,-.21,.09,.094);
  var sound=rays(R,0,3.98,-4.2,gold);
  P('rug',R,0,0,.05,1.65,0x61c7bf);
  var stand=G(R,0,1.96,.54);
  for(i=-1;i<=1;i+=2)beam(stand,wood,i*1.12,-1.94,i*.46,1.13,-.19,.15);
  Q(stand,wood,0,0,-.11,2.94,2.22,.16,.09);
  Q(stand,white,0,0,0,2.76,2.06,.06,.025);
  Q(stand,wood,0,-1.08,.08,3.1,.12,.48,.05);
  Q(stand,navy,0,1.01,.05,.48,.22,.1,.04);
  B(stand,gold,-.92,.6,.055,.24,.24,.014);
  B(stand,0xa1d875,0,-.73,.053,1.31,.21,.014);
  // Trace the ridgeline, snowcap, then the pine with the very tip of the pencil.
  var path=[[-1.16,-.7],[-.25,.81],[.67,-.7],[-1.16,-.7],
   [-.61,.22],[-.41,.12],[-.23,.3],[-.06,.15],[.11,.23],
   [.83,-.8],[.83,-.36],[.44,-.46],[.67,-.09],[.55,-.09],[.83,.45],[1.11,-.09],[.99,-.09],[1.22,-.46],[.83,-.36]];
  var strokes=[];
  for(i=1;i<path.length;i++){
   var a=path[i-1],b=path[i],g=G(stand,a[0],a[1],.085);
   g.rotation.z=Math.atan2(b[1]-a[1],b[0]-a[0]);
   Q(g,i<4?navy:i<9?blue:i===10?wood:aqua,.5,0,0,1,.057,.035);
   g.len=Math.hypot(b[0]-a[0],b[1]-a[1]);strokes.push(g)
  }
  var tip=G(R);P('pencil',tip,0,-1.6,0,1,gold);
  return function(n,t){
   var u=n+t,pass=E((u-1)/.95)-E(u-10),draw=E((u-3)*2)-E((u-8)*1.8),
       speech=E(8*t)*E(8-8*t),ask=[1,0,1,1,0,1,0,1,1,0,1,1][n]*speech;
   h.view(0,2.14-.17*draw,0,7.6-2.48*draw,9-5*draw);
   mia(u,-2.46,0,0,ask,.79*ask,0,.2*sin(pi*t)*(n===8));
   leo(u,2.46,0,0,speech-ask,.88*(speech-ask),0,0);
   var progress=3*E(u-3)+5*E(u-5)+10*E(u-7),px=0,py=0;
   for(var k=0;k<strokes.length;k++){
    var s=Math.min(1,Math.max(0,progress-k)),l=strokes[k];
    l.visible=s>0&&k!==3&&k!==8;l.scale.x=s*l.len;
    if(progress>=k){px=path[k][0]+s*(path[k+1][0]-path[k][0]);py=path[k][1]+s*(path[k+1][1]-path[k][1])}
   }
   var lift=sin(pi*pass);
   tip.position.set((1-draw)*(1-2*pass)*1.83+draw*px,
     (1-draw)*(2.59+1.04*lift)+draw*(1.96+py),.96+lift-.30*draw);
   tip.rotation.set(-.59*draw,0,.19*(1-2*pass)*(1-draw)-1.08*draw);
   sound.visible=n===9;sound.scale.setScalar(1+.14*sin(23*u));
   bell.rotation.z=n===9?.36*sin(29*t):0
  }
 }
 if(id==7){
  h.sky(0x76d9f4,0xfffaca,0xa4dc70);
  var outside=G(R),inside=G(R);
  Q(outside,0xffdfa3,7,0,.2,54,.018,3);
  Q(outside,0xffdfa3,15,0,-2,3,.021,4);
  for(i=0;i<6;i++)P('cloud',outside,-3+4.8*i,4.3+i%2,-5,.71);
  for(i=-1;i<5;i++)P('tree',outside,3.6*i-1.4,0,-5,.89);
  var swings=[];
  for(i=0;i<2;i++){
   var swing=G(outside,4.24+1.56*i,3.17,-2.53);swings.push(swing);
   for(j=-1;j<=1;j+=2)C(swing,navy,j*.45,-1.13,0,.035,.035,2.26);
   Q(swing,i?gold:aqua,0,-2.26,0,1.14,.14,.64,.06);
   for(j=-1;j<=1;j+=2)C(outside,red,3.14+i*3.72,1.58,-2.53+j*.46,.085,.085,3.29).rotation.x=-j*.28
  }
  Q(outside,red,5,3.21,-2.53,4.15,.18,.18,.08);
  P('ball',outside,2.3,.01,-1.68,.91);
  function building(x,roof,title){
   Q(outside,0xffd48c,x,1.76,-4,4.67,3.52,2,.14);
   Q(outside,roof,x,3.65,-4,5.07,.58,2.37,.15);
   Q(outside,roof,x,3.99,-4,4.12,.25,2.11,.09);
   Q(outside,navy,x,1.05,-2.98,1.44,2.1,.15,.06);
   for(var k=-1;k<=1;k+=2){
    Q(outside,white,x+k*1.54,1.39,-2.96,1.06,1.38,.1,.04);
    Q(outside,0x7cd6ed,x+k*1.54,1.39,-2.89,.87,1.18,.06);
    B(outside,gold,x+k*.17,1,-2.89,.08)
   }
   L(outside,title,x,2.77,-2.83,3.41,.87,white,navy)
  }
  building(9.89,blue,'GYM');building(15,red,'LIBRARY');
  P('bush',outside,12.54,0,-2.25,.69);
  Q(inside,0xffedc8,0,4,-4,50,8,.2);
  for(i=-1;i<=1;i+=2)P('shelf',inside,3*i,0,-3.4,1.16);
  P('window',inside,0,1.77,-3.7,.89);
  P('table',inside,0,0,.85,.93);
  var book=G(inside);
  Q(book,navy,0,0,0,1.82,2,.19,.07);
  Q(book,white,0,0,.1,1.69,1.87,.03);
  L(book,'TRAINS',0,.62,.13,1.54,.46,blue,white);
  var engine=P('train',book,0,-.69,.23,.47,red);
  var steam=[];
  for(i=0;i<3;i++)steam.push(B(book,0xbdd5dd,0,0,.33,.083));
  return function(n,t){
   var u=n+t,walk=E((u-1)/2.5),past=E((u-3.6)/1.6),last=E((u-6)/1.64),
       x=4.8*walk+4.92*past+5.28*last,turn=E((u-7.5)*1.62),
       speed=Math.min(1,4*(walk*(1-walk)+past*(1-past)+last*(1-last))),
       say=E(7*t)*E(7-7*t),ask=[1,0,0,1,0,1,0,0,1,0,1,0][n]*say;
   outside.visible=n<9;inside.visible=n>=9;
   if(n<9){
    for(var k=0;k<2;k++)swings[k].rotation.x=.39*sin(4*u+k*2);
    h.view(x,2.26+.37*turn,0,8.2-2.5*turn,10);
    mia(u,x-1.31+.49*turn,.62-2.61*turn,x+1,ask,.7*ask,speed,0);
    leo(u,x+1.31-.49*turn,.62-2.61*turn,x-1+4*speed,say-ask,.88*(say-ask),speed,0);
    mia.model.rotation.y=2.49*turn;leo.model.rotation.y=3.72*turn;
    mia.model.scale.setScalar(.76);leo.model.scale.setScalar(.76)
   }else{
    var show=E(u-10),offer=E(u-11);
    h.view(0,2,0,7.51-1.81*show,10);
    mia.model.rotation.y=leo.model.rotation.y=0;
    mia.model.scale.setScalar(1);leo.model.scale.setScalar(1);
    mia(u,-2,0,0,ask,ask,0,0);leo(u,2,0,0,say-ask,say-ask,0,0);
    book.position.set(.77-.45*show-.63*offer,1.58+.93*show,1.16+.35*show);
    book.rotation.x=-pi/2*(1-show);book.rotation.z=.08*sin(u*4);
    engine.position.x=.07*sin(5*u);
    for(k=0;k<3;k++){
     var v=(u*1.7+k/3)%1;steam[k].position.set(.52-.41*v,.08+.32*v,.33);steam[k].scale.setScalar(.091*sin(pi*v))
    }
   }
  }
 }
 // Pepper's red tag and the call home.
 h.sky(0x7ed8f3,0xfff6cd,0xa6db77);
 Q(R,0xffdfa2,0,0,1,50,.018,4.9);
 P('house',R,-2.23,0,-3.22,1.36);
 for(i=-1;i<=1;i+=2){
  P('tree',R,i*5,0,-3.8,1.16);
  P('bush',R,i*3.91,0,-1.87,.82);
  P('cloud',R,i*3.81,4.41,-5,.8);
  P('flower',R,i*2.98,0,-1.64,.91)
 }
 for(i=0;i<13;i++)Q(R,white,.33+i*.41,.58,-2.15,.33,1.18,.11,.06);
 Q(R,white,2.8,.68,-2.23,5.5,.18,.11);
 var dog=h.animal(R,'dog',0,0,0,.8),shadow=S(R,0,.019,0,1,.59);
 var tag=G(dog,0,.71,.64);
 Q(dog,red,0,.89,.44,1,.1,.18,.05);
 O(tag,gold,0,.18,0,.097,.026);
 Q(tag,red,0,0,0,.81,.39,.09,.12);
 L(tag,'PEPPER',0,.059,.05,.63,.165,red,white);
 L(tag,'555-0142',0,-.083,.05,.52,.127,red,white);
 var clock=P('clock',R,0,3.31,-1,1);
 var hand=clock.hand;
 function phone(){
  var p=G(R);
  Q(p,navy,0,0,0,.46,.89,.15,.09);
  Q(p,0x5be2c1,0,.04,.081,.38,.65,.023,.05);
  B(p,white,0,-.359,.085,.044);
  return p
 }
 var call=phone(),answer=phone(),voice=rays(R,2.41,2.34,1,gold);
 var bowl=G(R,.41,0,1.6);
 C(bowl,red,0,.17,0,.52,.64,.33);
 C(bowl,0x41cafa,0,.346,0,.46,.46,.02);
 O(bowl,white,0,.342,0,.5,.047).rotation.x=pi/2;
 var ripple=O(bowl,white,0,.363,0,.24,.014);ripple.rotation.x=pi/2;
 return function(n,t){
  var u=n+t,home=E(u),inspect=E(u-1)*E((2-u)*4),detail=E((u-3.45)*1.4)*E((5-u)*3),
      close=inspect+detail,preview=E((u-2)*1.54)*E((3-u)*5),talk=E((u-5)*3)*E((7-u)*2),
      approach=E(u-9),run=E(u-10),leave=E(u-11),drink=E(4*(u-7))*E(4*(8-u)),
      sit=E((u-8)*2)*E((10-u)*3),bounce=sin(pi*run),
      mx=-4.3+2.47*home,ox=4.93-2.71*(preview+talk+approach)+3*leave,
      x=-6.28+5.97*E(u-.12)+.53*drink-.53*sit+1.97*run+2.56*leave,
      z=.71+.73*run-.78*leave,walk=sin(15*u)*(4*E(u-.12)*(1-E(u-.12))+4*run*(1-run)+4*leave*(1-leave)),
      ears=sin(11*u);
  h.view((-4.7*(1-home))*(1-close)+x*close,2.16-1.48*close,1,8-6.15*close,10-9*close);
  mia(u,mx,.24,0,talk,.73*talk+drink*.54+leave*(1+.16*ears),4*home*(1-home),0);
  leo(u,ox,.15,leave>0?ox+1:ox-1.5,talk+sin(pi*approach),talk*.78+.58*run*(1-leave),
   4*(preview*(1-preview)+approach*(1-approach)+leave*(1-leave)),0);
  leo.model.visible=preview+talk+approach>0;
  leo.arms[0].rotation.x-=1.6*run*(1-leave);
  leo.arms[1].rotation.x-=1.6*run*(1-leave);
  leo.arms[1].rotation.z+=.97*talk;mia.arms[0].rotation.z-=.97*talk;
  dog.position.set(x,.03+.1*Math.abs(walk)+.74*bounce+.32*run*(1-leave),z);
  dog.scale.set(.8,.8-.13*sit,.8);
  dog.rotation.y=.75*(1-home)+.6*approach+.28*leave;
  dog.pose({walk:walk,look:-.32*talk+.38*approach-.44*run,tilt:.18*sin(4*u)*(1-close)+.2*sin(approach*pi),
   blink:Math.pow(Math.max(0,cos(4*u)),120),wiggle:ears*(.24+.69*approach),hug:run*(1-leave),reach:.49*bounce});
  dog.head.rotation.x=.81*drink-.22*approach;
  tag.rotation.z=.08*walk;
  shadow.position.set(x,.019,z);
  clock.visible=n===2;hand.rotation.z=-2*pi*E(t*1.7);
  voice.visible=n===9&&approach>.72;voice.scale.setScalar(.89+.12*ears);
  call.visible=answer.visible=talk>0;
  call.position.set(mx-.43,1.19+1.16*talk,.97);call.rotation.z=.24;
  answer.position.set(ox+.41,1.19+1.14*talk,.97);answer.rotation.z=-.24;
  bowl.visible=n>=7;bowl.scale.setScalar(E((u-7)*5));
  ripple.scale.setScalar(.75+.59*sin(14*u))
 }
};
