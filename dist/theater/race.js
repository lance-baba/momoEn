// Science club • Mia and Leo
window.momoScene=function(h,id){
 var R=h.root,G=h.group,B=h.ball,Q=h.box,C=h.tube,O=h.ring,S=h.shade,
     pi=Math.PI,sin=Math.sin,cos=Math.cos,e=h.ease,test=id===527,race=id===528,
     ink=0x20344d,milk=0xfff8db,red=0xff414b,gold=0xffb41c,aqua=0x0bb9b1,
     wood=0xd28a51,pale=0xffdfa1,blue=0x4285e8,i,j;
 h.sky(0x79d5eb,0xe5fff8,0xffdfa9);
 function tile(p,c,x,y,z,w,d){return Q(p,c,x,y,z,w,.012,d)}
 var leo=h.kid(false),mia=h.kid(true);
 // Cabinet, books and chalk orbits
 function shelf(x){
  Q(R,wood,x,1,-5.5,3,2,.94,.09);
  Q(R,pale,x,2,-5.5,3.2,.15,1.13,.055);
  Q(R,0x91584b,x,1,-5,2.77,1.54,.07);
  for(var a=0;a<7;a++){
   var ht=.87+.16*(a*7%4);
   Q(R,[aqua,red,milk,gold,blue][a%5],x-1.13+a*.36,.24+ht/2,-4.85,.32,ht,.4,.035);
  }
  C(R,red,x,2.33,-5.47,.37,.264,.55);
  for(a=-1;a<=1;a++)B(R,a?0x43b595:0x78c569,x+a*.29,2.82,-5.47,.18,.47,.16).rotation.z=-a*.81;
 }
 function board(x){
  Q(R,wood,x,3.25,-5.93,5.43,3.23,.22,.09);
  Q(R,0x217373,x,3.25,-5.8,5.17,2.95,.09,.04);
  Q(R,pale,x,1.8,-5.69,5.53,.13,.32,.04);
  Q(R,milk,x+1.72,1.914,-5.55,.38,.09,.1,.03);
  for(var a=0;a<3;a++){
   var orbit=O(R,0xb2efe2,x,3.25,-5.72,1.14,.021);
   orbit.scale.y=.37;orbit.rotation.z=a*pi/3;
  }
  B(R,gold,x,3.25,-5.7,.155);
  for(a=-1;a<=1;a+=2){
   O(R,milk,x+a*1.8,3.25+.4*a,-5.71,.22,.023);
   B(R,0xffad88,x+a*1.47,3.25-.54*a,-5.71,.084);
  }
 }
 board(0);shelf(-4.45);shelf(4.45);
 if(race){
  board(9);shelf(13.45);
  tile(R,0x4db7be,4,.012,1,33,2.85);
  for(i=-1;i<=1;i+=2)tile(R,milk,4,.022,1+i*1.27,33,.057);
  for(i=-1;i<9;i++)tile(R,milk,i,.023,1,.45,.055);
  tile(R,milk,-.87,.023,1,.1,2.6);
  for(i=0;i<10;i++)for(j=0;j<2;j++)tile(R,(i+j)%2?ink:milk,9.73+j*.25,.023,-.125+i*.25,.25,.25);
  for(i=0;i<19;i++){
   var pennant=C(R,[red,gold,aqua,blue][i%4],i-5,4.55-.44*sin(pi*(i%9)/9),-3,.38,.006,.64);
   pennant.scale.z=.12;
  }
  Q(R,ink,-3.38,1.43,-.04,.11,2.84,.1);
  Q(R,ink,-3.38,2.68,-.04,.66,1.84,.36,.15);
  var lights=[];
  for(i=0;i<3;i++){
   B(R,0x42596e,-3.38,3.21-i*.53,.15,.21,.21,.11);
   lights.push(B(R,[red,gold,0x3eff87][i],-3.38,3.21-i*.53,.18,.22,.22,.13));
  }
  C(R,ink,9.86,1.67,-.36,.049,.049,3.34);
  B(R,gold,9.86,3.4,-.36,.113);
  for(i=0;i<4;i++)for(j=0;j<3;j++)Q(R,(i+j)%2?milk:ink,9.69-i*.31,3.138-j*.31,-.36,.311,.311,.042);
  var confetti=[];
  for(i=0;i<32;i++)confetti.push(Q(R,[red,gold,blue,milk,aqua][i%5],0,0,0,.11,.21,.033));
 }
 if(test){
  var chair=G(R,2.05,0,-2.68);
  S(chair,0,.01,0,1.44,1);
  Q(chair,gold,0,1.21,0,1.83,.23,1.65,.09);
  for(i=-1;i<=1;i+=2){
   Q(chair,wood,.69*i,.6,.62,.17,1.2,.17,.04);
   Q(chair,wood,.69*i,1.42,-.62,.17,2.84,.17,.04);
  }
  Q(chair,gold,0,2.55,-.62,1.87,.8,.24,.109);
  Q(chair,wood,0,2.55,-.49,.71,.13,.05,.024);
 }
 var car=G(R),wheels=[],air=G(car),rubber=G(air),jet=[],rim=[];
 S(car,0,.009,0,1.68,.89);
 Q(car,aqua,0,.498,0,2.35,.39,1.03,.137);
 Q(car,gold,0,.719,0,2.1,.12,.96,.056);
 Q(car,milk,1.142,.434,0,.17,.18,1.04,.07);
 B(car,milk,0,.494,.52,.16,.16,.02);
 B(car,red,0,.494,.54,.095,.095,.02);
 for(i=-1;i<=1;i+=2){
  B(car,gold,1.159,.611,.334*i,.073,.093,.088);
  for(j=-1;j<=1;j+=2){
   var w=G(car,i*.765,.369,j*.553);
   wheels.push(w);
   C(w,ink,0,0,0,.35,.35,.24).rotation.x=pi/2;
   O(w,ink,0,0,.084*j,.289,.069);
   B(w,gold,0,0,.134*j,.228,.228,.05);
   B(w,milk,0,0,.169*j,.126,.126,.051);
   B(w,red,0,.17,.174*j,.042);
   if(j>0)rim.push(O(w,0x78ffe0,0,0,.21,.412,.037));
  }
 }
 // Neck is pinned to the rear edge. The jet points along its local negative X.
 B(rubber,red,1.12,0,0,.958,.646,.65);
 C(rubber,red,.207,0,0,.356,.092,.464).rotation.z=-pi/2;
 B(rubber,0xffb8a9,1.35,.494,.385,.247,.061,.069).rotation.x=.7;
 C(air,0xc52441,-.08,0,0,.096,.11,.39).rotation.z=-pi/2;
 O(air,red,-.275,0,0,.118,.044).rotation.y=pi/2;
 C(air,ink,-.276,0,0,.09,.09,.014).rotation.z=pi/2;
 for(i=0;i<9;i++)jet.push(B(air,i%2?milk:0x83e5ff,0,0,0,.31,.054,.052));
 var guide=G(air);
 Q(guide,blue,-1.12,0,0,1.22,.087,.118,.035);
 C(guide,blue,-1.86,0,0,.01,.243,.46).rotation.z=pi/2;
 return function(n,t){
  var u=n+t,x=0,z=1.34,yaw=0,dist=0,fill=1,thrust=0,turn=0,
   ax=-.99,ay=1.397,az=0,pitch=0,lx=-2.18,mx=2.18,kz=-.47,
   focus=0,lg=0,mg=0,run=0,joy=0,zoom=0;
  function ramp(a,b){return e((u-a)/(b-a))}
  function hump(a,b,c){return ramp(a,b)-ramp(b,c)}
  guide.visible=false;
  if(race){
   z=1;
   for(i=0;i<3;i++)lights[i].visible=u>=2+.306*i&&u<3.2;
   // Acceleration under thrust followed by a long rolling stop.
   var v=Math.min(1,Math.max(0,u-3)),d=Math.min(1,Math.max(0,u-4));
   dist=.87*Math.pow(Math.min(1,Math.max(0,(u-2.76)/.24)),2)+
    7.25*v-.89*v*v+5.47*d-2.45*d*d+.22*ramp(5,6)+1.04*ramp(5.94,6.89);
   x=-2+dist;
   fill=1-.89*ramp(2.76,4.43);
   thrust=hump(2.75,2.94,4.38);
   guide.visible=u>1.08&&u<1.86;
   guide.scale.setScalar(.72*hump(1.08,1.3,1.86));
   lx=-.77+7.47*ramp(2.69,5.23);
   mx=1.3+10.08*ramp(2.79,4.91);
   kz=-1.24;focus=x;run=hump(2.54,3,5.35);
   joy=ramp(5.98,6.28);
   lg=.58*hump(0,.35,1)+.81*hump(1.94,2.63,3.2)+.53*hump(4.6,5.4,6.1)+joy;
   mg=.46*hump(.84,1.38,2.1)+.55*hump(4.8,5.46,6.2)+joy*.89;
   zoom=hump(3.84,5.38,6.89);
   h.view(-.87+dist*.86+.33*ramp(3,5),1.67-.67*zoom,.3+.65*zoom,8-3.03*zoom,16+8*zoom);
   for(i=0;i<confetti.length;i++){
    var f=confetti[i],age=(u-5.97)*(1.04+.065*(i%5));
    f.visible=age>0&&age<2;
    f.position.set(9.84+sin(i*23)*age*2.64,1.2+(5.8+i%4)*age-4.94*age*age,cos(i*3)*age+1);
    f.rotation.set(i+age*8,age*6,i-age*7);
   }
  }else if(test){
   var a=ramp(1.66,3.1),hit=hump(2.97,3.1,3.51),inspect=ramp(3.6,4.63),
       fix=ramp(7.05,7.83);
   // A sideways jet turns the chassis through a circular arc.
   yaw=1.34*a;dist=3.5*yaw;
   x=-2.1+3.5*sin(yaw)-.51*inspect;
   z=1.85-3.5*(1-cos(yaw))+1.24*inspect+.22*ramp(3.08,3.35);
   yaw*=1-.99*inspect;
   chair.rotation.x=-.138*hit;
   chair.position.z=-2.68-.17*ramp(3,3.24);
   turn=.64*(1-fix);
   az=.51*(1-fix);
   fill=1-.8*ramp(1.7,3.26)+.66*ramp(5.3,6.11);
   thrust=hump(1.64,1.91,3.26);
   lx=-2.67;mx=-.55+2.57*inspect;kz=-1.75;
   focus=x;lg=.62*hump(1,1.61,2)+.94*hump(2.59,3.1,4.1)+.66*hump(5,5.49,6);
   mg=.55*hump(0,.6,1)+.87*hump(1.85,2.7,3.75)+.72*hump(5.68,6.33,7.1);
   zoom=hump(3.6,4.57,8.57);
   var overhead=hump(5.51,6.71,8.31);
   guide.visible=u>=5.98;
   guide.scale.setScalar(.85*ramp(5.98,6.25));
   h.view(-.27+1.12*zoom-.82*overhead,1.48-.67*zoom,.06+.61*zoom,8.12-3.35*zoom,
    17+18*hump(1.42,2.77,4.51)+34*overhead);
  }else{
   var reveal=ramp(1.87,2.52),blow=hump(3.38,4.04,5.19),fly=ramp(4.95,6.91),mount=ramp(7.04,7.99);
   ax=-1.35-.19*blow+2.54*fly-2.18*mount;
   ay=1.73+.48*blow+.66*fly+.65*sin(pi*fly)-.993*mount;
   az=-.99+.99*mount;
   pitch=.21*blow+.26*sin(2*pi*fly)+.13*sin(17*u)*sin(pi*fly);
   fill=.25+.75*ramp(4,4.97)-.75*ramp(5.03,6.93)+.75*mount;
   thrust=hump(4.95,5.17,6.98);
   air.scale.setScalar(reveal);
   focus=(ax+fill)*reveal;
   lg=.54*hump(0,.5,1)+.66*hump(1.73,2.49,3.67)+.88*hump(3.51,4.1,5.65);
   mg=.42*hump(.92,1.48,2.06)+.7*hump(2.95,3.58,4.22)+.95*hump(5,5.65,7.75);
   h.view(0,1.76,0,7.78,14);
  }
  car.position.set(x,race ? .025 : 0,z);
  car.rotation.y=yaw;
  for(i=0;i<4;i++)wheels[i].rotation.z=-dist/.365;
  for(i=0;i<2;i++)rim[i].visible=test&&u>4.14&&u<5.66;
  air.position.set(ax,ay-.52*(1-fill)*(id===526?0:1),az);
  air.rotation.set(0,turn,pitch);
  rubber.scale.set(.35+.65*fill,fill,fill);
  for(i=0;i<jet.length;i++){
   var q=(u*3.53+i*.371)%1;
   jet[i].visible=thrust>.005;
   jet[i].scale.set(.31,.054,.052).multiplyScalar(sin(q*pi)*thrust);
   jet[i].position.set(-.34-q*1.85,q*(i%3-1)*.46,q*sin(5*i)*.332);
  }
  var speak=(test?n%2===1:n%2===0),talk=Math.min(1,t*8,(1-t)*8);
  leo(u,lx,kz,focus,speak?talk:0,lg,run,joy*.43*Math.abs(sin(7*u)));
  mia(u,mx,kz,focus,speak?0:talk,mg,run,joy*.5*Math.abs(cos(7*u)));
 };
};
