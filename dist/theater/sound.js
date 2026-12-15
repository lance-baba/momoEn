// The campus radio club returns. All motion is keyed to the current line.
window.momoScene=function(h,id){
 var R=h.root,g=h.group,b=h.ball,q=h.box,c=h.tube,r=h.ring,p=h.prop,e=h.ease,
     mia=h.kid(true),leo=h.kid(false),pi=Math.PI,sin=Math.sin,abs=Math.abs,
     ink=0x203951,cream=0xfff8dc,red=0xfb5049,gold=0xffb526,blue=0x2879be,
     teal=0x088884,mint=0x68ecd2,wood=0xf1ae64,i,j;
 function disc(parent,color,x,y,z,size,d){
   var obj=c(parent,color,x,y,z,size,size,d);obj.rotation.x=pi/2;return obj;
 }
 function mic(parent,x,y,z,color){
   var a=g(parent,x,y,z);
   c(a,ink,0,.05,0,.34,.37,.1);
   c(a,ink,0,.34,0,.07,.07,.56);
   q(a,color,0,.97,0,.67,.97,.56,.26);
   for(var k=-2;k<=2;k++)q(a,ink,0,.99+.126*k,.27,.49-.024*k*k,.059,.04,.019);
   return a;
 }
 function pulse(t,start,duration){return sin(pi*e((t-start)/duration))}
 function sign(parent,text,x,y,z,w,color){
   var a=g(parent,x,y,z);
   h.label(a,text,0,0,0,w,.63,color||ink,cream);
   return a;
 }
 function park(parent){
   for(var k=-1;k<=1;k+=2){
     p('cloud',parent,k*3,4.3,-5,1);
     p('bush',parent,k*3.7,0,-4,1.42);
     p('tree',parent,k*6,0,-5,1.16);
   }
 }
 if(+id===534){
   h.sky(0x70d3fc,0xfff5d5,0xffdb99);
   var room=g(R),court=g(R),desk=g(room),channels=[],bars=[],lights=[];
   park(room);
   p('shelf',room,-3.9,0,-2.5,1.36);
   q(room,wood,1.4,.94,-2.4,7.1,1.88,.45,.06);
   q(room,cream,1.4,1.94,-2.4,7.4,.16,.87,.06);
   q(room,cream,1.4,4.83,-2.4,7.4,.16,.38,.06);
   for(i=-1;i<=1;i++){
     q(room,cream,1.36+2.17*i,3.36,-2.4,.18,2.91,.33);
     if(i<=0)q(room,0x98dbed,.27+i*2.17,3.36,-2.57,2.16,2.91,.08);
   }
   // The open casement and the second microphone share a sill.
   var frame=g(room,3.52,1.98,-2.38);frame.rotation.y=-1;
   for(i=0;i<2;i++){
     q(frame,cream,-2*i,1.38,0,.11,2.76,.12);
     q(frame,cream,-1,2.76*i,0,2,.11,.12);
   }
   sign(room,'ON AIR',.15,4.29,-2,1.86,red);
   p('table',desk,0,0,.57,1.04);
   mic(desk,-1.27,1.59,.7,gold);
   mic(room,1.74,2.02,-2.29,blue);
   q(desk,teal,.44,2,.71,2.4,.86,1.09,.13);
   for(i=0;i<2;i++){
     var row=g(desk,.4,2.18-i*.365,1.27);
     channels.push(row);
     q(row,ink,0,0,0,1.87,.32,.045,.04);
     lights.push(disc(row,i?blue:gold,-.76,0,.04,.112,.05));
     for(j=0;j<14;j++)bars.push(q(row,i?mint:gold,-.54+j*.1,0,.04,.06,.246,.04,.012));
   }
   var whisper=sign(room,'Try again',0,3.44,1.25,2.42);
   var thump=r(room,gold,.48,2.03,1.43,.45,.045);
   var bottle=g(room,0,2.43,.68);
   c(bottle,teal,0,.39,0,.24,.24,.78);
   b(bottle,mint,0,.78,0,.24,.18,.24);
   c(bottle,teal,0,.99,0,.12,.12,.43);
   c(bottle,cream,0,.43,0,.25,.25,.32);
   // A cut to the court below shows the source of both sounds.
   park(court);
   q(court,0xe99159,0,-.061,0,18,.14,11);
   q(court,cream,0,.016,-2.45,14,.015,.09);
   r(court,cream,1,.021,-.46,1.51,.045).rotation.x=pi/2;
   var goal=g(court,1.32,0,-1.12);
   c(goal,teal,0,1.94,-.65,.098,.14,3.88);
   q(goal,cream,0,3.79,-.46,2.33,1.62,.16,.1);
   q(goal,red,0,3.73,-.36,1.15,.9,.04);
   q(goal,cream,0,3.73,-.33,1,.75,.045);
   for(i=0;i<8;i++){
     var strand=g(goal,0,3.22,.28);strand.rotation.y=i*pi/4;
     c(strand,cream,.436,-.32,0,.024,.024,.68).rotation.z=-.32;
   }
   r(goal,cream,0,2.59,.28,.33,.036).rotation.x=pi/2;
   r(goal,red,0,3.24,.28,.56,.068).rotation.x=pi/2;
   var brother=h.kid(false),ball=g(court),shadow=g(court);
   brother.model.scale.setScalar(.65);
   b(brother.head,red,0,.67,0,.86,.44,.78);b(brother.head,red,0,.55,.62,.71,.082,.48);
   b(ball,0xff8521,0,0,0,.313);
   for(i=-1;i<=1;i++)r(ball,ink,0,0,0,.312,.014).rotation.y=i*.96;
   r(ball,ink,0,0,0,.312,.014).rotation.x=pi/2;
   h.shade(shadow,0,.034,0,.46,.33);
   var again=sign(court,'Try again!',-.95,3.17,0,2.41),
       time=sign(court,'4:00',-.87,3.56,0,1.46,teal),
       earlier=sign(court,'3:30',-2.69,4.12,1.2,1.56,blue),
       impact=r(court,gold,0,.05,0,.54,.056);
   impact.rotation.x=pi/2;
   return function(n,t){
     var outside=n>=15&&n<=22||n>=25,u=n+t,talk=sin(t*pi),a=n%2,
         playback=n===2||n===4||n===6||n===7||n===12||n===13||n===23,
         beat=pulse(t,.11,.24),voice=e((t-.32)*6)*e((1-t)*7),
         shooting=n===17||n===25||n===26,win=n===26,
         f=shooting?e((t-.06)*1.83):0,joy=win?pulse(t,.67,.33):0;
     room.visible=!outside;court.visible=brother.model.visible=outside;
     mia(u,outside?-2.83:-2.68,outside?1.23:.43,n===10||n===14?1.75:0,a?0:talk,a?joy:talk*.71,0,.19*joy);
     leo(u,2.75,outside?1.23:.39,n===17?-1:0,a?talk:0,a?talk*.66:joy,0,.18*joy);
     for(i=0;i<2;i++){
       var solo=n===12+i,level=(n===13-i||n===24&&i)?0:playback?(beat+voice)*(i?.98:.2):.44;
       lights[i].scale.setScalar(solo?1.2:n===13-i?.42:1);
       for(j=0;j<14;j++)bars[i*14+j].scale.y=.05+level*abs(sin(u*15+j*4.7));
     }
     whisper.visible=playback&&voice>.01;
     whisper.scale.setScalar(voice*(n===12?.56:1));
     thump.visible=playback&&beat>.04;thump.scale.setScalar(beat*1.38);
     bottle.visible=n===8;bottle.rotation.z=.16*sin(t*14);
     brother(u,-.96,-.69,1.35,n===18||n===19||n===21?talk:0,shooting?pulse(t,0,.58):n===21?talk:joy,0,shooting?.29*pulse(t,0,.39)+.26*joy:0);
     again.visible=n===18||n===19;time.visible=n===21||n===22;earlier.visible=n===22;
     // Miss short, rebound toward the shooter, then sink the last attempt.
     var rebound=e((t-.61)/.23),x=-.48+f*(win?1.8:1.24)-(win?0:.98)*rebound,
         y=1.06+2.53*f+5.21*f*(1-f)-3.25*rebound+.58*pulse(t,.84,.32);
     if(!shooting){
       x=-.44;y=n===18||n===19?.34+.61*abs(Math.cos(pi*u*2)):1.03;
     }
     if(shooting){
       brother.arms[0].rotation.x=brother.arms[1].rotation.x=-1.4-1.04*pulse(t,0,.58);
       brother.arms[0].rotation.z=.23;brother.arms[1].rotation.z=-.23;
     }
     ball.visible=n>=17;ball.position.set(x,y,-.84);ball.rotation.z=-9*u;
     shadow.visible=ball.visible;shadow.position.set(x,0,-.84);
     impact.visible=shooting&&t>.84;impact.position.x=x;impact.position.z=-.84;
     impact.scale.setScalar(.42+e((t-.84)*7));
   };
 }
 h.sky(0x63caff,0xfff3cf,0x8bcf78);
 park(R);
 var school=g(R,-4.34,0,-2.92),speakers=[],waves=[],lamps=[],arrivals=[];
 q(school,0xf7c679,0,2.3,0,4.64,4.6,1,.08);
 q(school,red,0,4.56,0,4.95,.39,1.35,.09);
 q(school,cream,0,1.61,.55,2.94,3.22,.32,.08);
 for(i=-1;i<=1;i+=2){
   q(school,teal,i*.639,1.47,.79,1.24,2.94,.25,.04);
   q(school,0x96e0f6,i*.639,1.99,.93,.96,1.43,.05,.025);
   b(school,gold,i*.21,1.1,.98,.09);
 }
 p('tree',R,5.27,0,-4.44,1.21);
 q(R,0xf7c679,.55,1.31,-4.5,4.81,2.62,1,.07);
 q(R,teal,.55,2.62,-4.5,5.08,.24,1.27,.07);
 sign(R,'GYM',.55,2.09,-3.93,1.5,blue);
 for(i=0;i<5;i++)q(R,blue,-1+i*.79,1.06,-3.95,.59,.93,.13,.03);
 // The white line marks equal distance from the two PA cabinets.
 q(R,0xe6805c,0,0,.19,26,.025,3.62);
 for(i=-1;i<=1;i++)q(R,cream,0,.02,.19+i*1.72,26,.015,.061);
 q(R,cream,0,.023,.19,.091,.015,3.53);
 for(i=0;i<2;i++){
   var dir=i?1:-1,sp=g(R,4.22*dir,3.97,-.73);
   speakers.push(sp);
   q(sp,ink,0,0,0,1.39,1.51,.68,.14);
   disc(sp,cream,0,0,.35,.54,.1);
   disc(sp,0x47617b,0,0,.43,.449,.1);
   disc(sp,ink,0,0,.5,.264,.09);
   lamps.push(disc(sp,mint,.49,.546,.36,.082,.05));
   var wave=g(R);
   for(j=0;j<3;j++)r(wave,i?gold:mint,0,0,0,.22+j*.2,.054);
   waves.push(wave);
   arrivals.push(sign(R,i?'2':'1',0,0,0,.66,i?red:teal));
 }
 var drum=g(R,0,0,1.32),stick=g(drum,-.66,1.32,0);
 c(drum,red,0,.5,0,.73,.73,.93);
 for(i=0;i<2;i++)c(drum,cream,0,.1+i*.84,0,.78,.78,.14);
 for(i=-2;i<=2;i++)q(drum,gold,.26*i,.5,Math.sqrt(.54-.0676*i*i),.057,.83,.073).rotation.z=i%2?.32:-.32;
 c(stick,wood,0,.48,0,.05,.05,.96);
 b(stick,gold,0,.94,0,.15);
 var coach=h.kid(false);
 coach.model.scale.setScalar(.83);
 b(coach.head,teal,0,.74,0,.89,.42,.82);
 b(coach.head,teal,0,.65,.63,.95,.095,.63);
 disc(coach.body,gold,0,1.23,.56,.21,.12);
 var clock=sign(R,'20 min',0,4.32,0,2.08,red),
     echo=sign(R,'Leo',0,0,0,1.25,blue),
     off=sign(R,'OFF',4.22,4.01,-.16,1.13,red),
     mobile=mic(R,0,0,0,gold),bounce=g(R);
 for(i=0;i<2;i++)r(bounce,cream,0,0,0,.28+.2*i,.05);
 return function(n,t){
   var u=n+t,talk=sin(pi*t),a=1-n%2,
       split=e((u-3.36)/1.32),middle=e((u-19)*1.08),
       grass=e((u-24)*1.09),span=1.26+2.72*split-2.86*middle,
       z=.46+2.93*grass,run=4*(split*(1-split)+middle*(1-middle)+grass*(1-grass)),
       mute=n===13&&t>.61||n>=14&&n<20,
       test=n===2||n===9||n===10||n>=14&&n<=18||n>=20&&n<=21||n===26,
       hit=n===7||n===8||test,
       focus=n===11?0:n===12||n===13?4:n===15?-4:null;
   h.view(0,2.18-.43*grass,.4+1.7*grass,11.12,15+6*grass);
   mia(u,-span,z,focus===null?0:focus,a?0:talk,a?0:talk*.72,run,0);
   leo(u,span,z,focus===null?0:focus,a?talk:0,a?talk*.73:0,run,n===18?.16*talk:0);
   coach.model.visible=n===13||n===20;
   coach(u,2.06,-1.55,4,0,talk,0,0);
   clock.visible=n===6;
   off.visible=mute;
   mobile.visible=n>=22;mobile.position.set(0,1.13+.15*abs(sin(14*u))*run,z+.3);
   drum.visible=n>=7&&n<=10||n>=14&&n<=18;
   stick.rotation.z=-.66-(hit?1.08*pulse(t,0,.35):0);
   bounce.visible=n===11;
   bounce.position.set(3.62-3.02*sin(pi*t),3.05+.31*sin(2*pi*t),-.56-2.96*sin(pi*t));
   echo.visible=n===2||n===26;
   echo.position.set(span-.76,3.94+.17*sin(t*12),z+.32);
   echo.scale.setScalar(n===2?pulse(t,.07,.4)+pulse(t,.53,.42):pulse(t,.07,.87));
   for(i=0;i<2;i++){
     var source=i?4.22:-4.22,enabled=!i||!mute,
         target=n===9?-span:middle||n===26?0:span,
         delay=.14+.07*abs(source-target),x=(t-.17)/delay,
         flash=pulse(t,.17+delay-.08,.24),wave=waves[i],
         count=arrivals[n===10?1-i:i];
     lamps[i].visible=enabled;
     speakers[i].scale.setScalar(1+(enabled&&test?.14*pulse(t,.05,.25):0));
     wave.visible=test&&enabled&&x>0&&x<1&&!(n===9&&i);
     wave.position.set(source+(target-source)*x,3.97-.61*x,-.12+(z+.42)*x);
     wave.scale.setScalar(1-.54*x*abs(source-target)/8.2);
     count.visible=n===10||n===9&&!i||n===14&&!i||n===20&&!i;
     count.position.set(target+(n===10?(i?-.41:.41):0),3.78,z+.45);
     count.scale.setScalar(e((t-.17-delay+.065)*17)+.21*flash);

   }
 };
};
