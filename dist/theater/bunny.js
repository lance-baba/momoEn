// Bunny's nursery. The same cloud bed appears at both ends of the day.
window.momoScene=function(h,id){
 var T=h.T,root=h.root,group=h.group,ball=h.ball,box=h.box,tube=h.tube,shade=h.shade,
     pi=Math.PI,sin=Math.sin,cos=Math.cos,e=h.ease,night=id===2,play=id===1,
     cream=0xfff6df,gold=0xffbc38,peach=0xff7866,blue=0x6486e9,mint=0x50caba,ink=0x693f42,i,j;
 if(night) h.sky(0x232657,0x786cbe,0x7d87c2);
 else if(play) h.sky(0xffc88e,0xffedc7,0xffdbb2);
 else h.sky(0x86dffa,0xfff9d3,0xffdbb0);
 function shape(path){
   return new T.ExtrudeGeometry(path,{depth:.08,bevelThickness:.055,bevelSize:.055,bevelSegments:3,curveSegments:8});
 }
 var s=new T.Shape();
 for(i=0;i<10;i++){
   var a=i*pi/5,r=i%2?.54:1;
   s[i?'lineTo':'moveTo'](r*sin(a),r*cos(a));
 }
 s.closePath();
 var starGeo=shape(s);
 function star(p,x,y,z,size,c){
   var m=h.mesh(p,starGeo,c||gold,x,y,z);
   m.scale.setScalar(size);
   return m;
 }
 function puff(p,x,y,z,size,c){
   var g=group(p,x,y,z);
   ball(g,c,0,0,0,.98,.3,.28);
   ball(g,c,-.13,.19,0,.47,.48,.36);
   ball(g,c,.41,.09,0,.4,.36,.32);
   ball(g,c,-.59,.08,0,.31,.33,.29);
   g.scale.setScalar(size);
   return g;
 }
 function face(p,d,sleep){
   for(var k=-1;k<=1;k+=2){
     if(sleep) h.mesh(p,new T.TorusGeometry(.084,.022,6,14,pi),ink,k*.24,.02,d).rotation.z=pi;
     else ball(p,ink,k*.24,.03,d,.045,.076,.04);
     ball(p,0xff9170,k*.36,-.09,d-.024,.082,.048,.032);
   }
   h.mesh(p,new T.TorusGeometry(.084,.021,6,16,pi),ink,0,-.082,d+.025).rotation.z=pi;
 }
 var bx=night?-.66:-1.62,bz=-.63,quilt,light,cloud,rays,lucky,stars=[],dream=[];
 if(!play){
   for(i=-3;i<=3;i++){
     ball(root,night?(i%2?0x535592:0x6466ab):(i%2?0x88d7b9:0xafe3be),
       3.4*i,-.48,-6.25+(i%2)*.34,2.48,1.28+.41*cos(i*2),1.4);
   }
   light=group(root,2.01,3.62,-2.53);
   ball(light,night?0xffea98:0xffc42e,0,0,0,.72,.72,.39);
   face(light,.368,night);
   if(night){
     ball(light,0xffda7b,-.26,.4,.28,.117,.111,.04);
     ball(light,0xffda7b,-.44,.24,.28,.055,.055,.03);
     lucky=group(root,.48,4.26,-2.04);
     star(lucky,0,0,0,.37,0xffde47);
     var smile=group(lucky,0,0,.05); smile.scale.setScalar(.36); face(smile,.035,false);
     for(i=0;i<18;i++){
       var x=(i%2?-1:1)*(1.96+(i%9)*.66),y=2.12+((i*7)%13)*.22;
       if(x>0&&x<3&&y>2.52) continue;
       stars.push(star(root,x,y,-4.28,.09,0xffefbc));
     }
     for(i=0;i<3;i++) dream.push(star(root,0,0,1,.1,i===1?0xffa7b6:0xffef96));
   }else{
     rays=group(light);
     for(i=0;i<12;i++){
       a=i*pi/6;
       ball(rays,gold,.969*sin(a),.969*cos(a),0,.069,.147,.069).rotation.z=-a;
     }
     puff(root,-3.28,3.64,-4,.73,cream);
   }
   cloud=puff(root,0,3.5,-1.63,1.35,night?0xb3b8ef:0xfffdf3);
   var bed=group(root,bx,0,bz),wood=night?0xb87970:0xdf8a55;
   shade(bed,0,.012,0,2.19,1.55);
   for(i=-1;i<=1;i+=2){
     for(j=-1;j<=1;j+=2) tube(bed,wood,1.42*i,.27,.84*j,.12,.09,.53);
     ball(bed,gold,i*1.53,1.57,-.94,.13);
     tube(bed,wood,i*1.53,1,-.94,.1,.1,1.1);
   }
   box(bed,wood,0,.467,0,3.42,.29,2.2,.12);
   box(bed,wood,0,1.02,-.96,3.12,1.04,.23,.11);
   puff(bed,0,1.29,-.91,1.52,wood);
   box(bed,cream,0,.732,0,3.28,.36,2.14,.16);
   box(bed,night?0xbec6ff:0xffda9a,night?0:-.87,night?1.33:1.12,-.588,
      night?2.62:1.08,night?1.16:.66,.56,.236).rotation.z=.08;
   quilt=group(bed,0,0,.89);
   var qc=night?blue:mint;
   box(quilt,qc,0,.94,0,3.39,.57,.69,.21);
   box(quilt,night?0xa5b7ff:0x97edce,0,1.155,0,3.42,.21,.72,.1);
   for(i=-3;i<=3;i++){
     if(i%2) ball(quilt,cream,i*.425,.886,.345,.048,.048,.02);
     else star(quilt,i*.425,.886,.35,.098,0xffdd68);
   }
 }
 // A braided-edge oval rug and a wooden stacking toy.
 var rug=group(root,night?bx:play?0:.74,0,.97);
 function oval(c,y,w,d){
   tube(rug,c,0,y,0,w,w,.037).scale.z=d/w;
 }
 oval(night?0x605ba8:play?0xe96760:0xf29268,.022,2.94,1.55);
 oval(cream,.038,2.8,1.424);
 oval(night?0x8d8bdf:play?0xffa276:0xffc276,.056,2.68,1.31);
 var stack=group(root,play?2.44:2.73,0,-.87);
 shade(stack,0,.01,0,.8,.57);
 tube(stack,cream,0,.098,0,.516,.516,.176);
 for(i=0;i<4;i++){
   var radius=.49-.07*i;
   ball(stack,[blue,mint,gold,peach][i],0,.245+i*.19,0,radius,.157,radius);
 }
 ball(stack,cream,0,1.02,0,.164);
 if(play){
   var colors=[mint,peach,blue,gold];
   for(i=-7;i<=7;i++){
     var flag=group(root,i*.686,3.19+.028*i*i,-2.2);
     flag.rotation.z=.082*i;
     box(flag,cream,0,0,0,.71,.032,.035);
     h.mesh(flag,new T.ConeGeometry(.305,.423,3),colors[(i+8)%4],0,-.21,0).rotation.x=pi;
   }
   for(i=0;i<3;i++){
     var block=group(root,-2.44+.61*(i%2)+.25*(i===2),.328+.64*(i===2),-.89);
     block.rotation.y=.31-.24*i;
     box(block,colors[i],0,0,0,.64,.64,.64,.09);
     star(block,0,0,.32,.17,cream);
   }
   shade(root,-2.15,.01,-.89,1,.54);
 }
 var bunny=h.animal(root,'bunny',0,0,0,play?1.19:1),
     shadow=group(root),spark=group(root),heart;
 shade(shadow,0,0,0,.94,.54);
 for(i=-1;i<=1;i+=2){
   for(j=-1;j<=1;j++){
     a=j*.76;
     ball(spark,j===0?cream:gold,i*cos(a)*.83,sin(a)*.83,0,.057,.155,.046).rotation.z=pi/2+i*a;
   }
 }
 if(play){
   s=new T.Shape();
   s.moveTo(0,-.74);
   s.bezierCurveTo(-1.84,.38,-.63,1.19,0,.46);
   s.bezierCurveTo(.63,1.19,1.84,.38,0,-.74);
   heart=h.mesh(root,shape(s),0xff486a,0,1,1.86);
 }
 return function(n,t){
   var q=n+t,beat=sin(t*pi),sway=sin(t*2*pi),hold=e(t*3)*e((1-t)*4),
       x=0,y=.078,z=.9,stretch=1,jump=0,pitch=0,bedtime=false,
       p={tilt:.062*sway,wiggle:.16*sway,blink:e(1-Math.abs(t-.77)*13)};
   spark.visible=false;
   spark.position.set(0,0,0); spark.scale.setScalar(1);
   if(play){
     var bend=n===9?e(t*1.7):n===10?1-e(t*2):0,
         tall=n===8?e(t*2):n===9?1-bend:n===10?e(t*2):n===11?1-e(t*3):0;
     h.view(0,1.86,0,6.45,11);
     bunny.rotation.x=bend*.54;
     stretch+=.096*tall-.203*bend;
     p.reach=tall;
     heart.visible=n===2||n===11;
     heart.position.set(0,1,1.86); heart.scale.setScalar(1);
     if(heart.visible){
       p.hug=e((t-.15)*3.2)*(n===2?e((1-t)*4):1);
       p.blink=p.hug;
       p.tilt=.18*p.hug;
       heart.position.set(1.14+.28*t,2.1+t,1.7);
       heart.scale.setScalar(.38*p.hug);
     }else if(n===0||n===4){
       p.clap=e(1.35*Math.abs(sin(2*pi*t))-.23);
       spark.position.set(0,1.08,1.89);
       spark.visible=p.clap>.8;
       spark.scale.setScalar(.72*p.clap);
       stretch-=.041*p.clap;
     }else if(n===1||n===7){
       var phase=t*(n===7?3:2),fraction=phase%1,side=Math.floor(phase)%2?1:-1;
       p.tap=side*sin(fraction*pi);
       p.tilt=.11*p.tap;
       spark.position.set(.35*side,.28,1.61);
       spark.visible=fraction>.68;
       spark.scale.setScalar(.45*sin((fraction-.68)*pi/.32));
     }else if(n===3) p.reach=hold*(.89-.1*cos(4*pi*t));
     else if(n===5) p.ears=hold;
     else if(n===6){
       pitch=.38*hold;
       p.tap=hold;
       p.look=.23*sway;
     }
   }else if(night){
     h.view(0,2.48,0,7.52,12);
     var asleep=n===1?e(t*1.8):n===2?1:n===3?1-e(t*3):e((q-9)*1.65),
         snug=e((q-8)*1.24),shine=n===4?beat:n===3||n===7?.43*beat:0;
     x=bx; y=.91-.27*snug; z=bz;
     bedtime=true;
     p.blink=asleep;
     p.look=(1-asleep)*(1-snug)*.54;
     p.tilt=.05*sway+.22*asleep;
     p.wave=n===6||n===7?hold*(.8+.2*sway):0;
     pitch=-.19*(1-asleep);
     stretch+=.026*sin(pi*q)-.07*snug;
     quilt.scale.y=1.45+.34*snug+.022*sin(q*pi);
     quilt.position.y=.66*(1-quilt.scale.y);
     light.position.y=2.09+1.53*e(q)+.048*sway;
     light.rotation.z=-.13*(n===6?beat:0);
     lucky.scale.setScalar(1+.72*shine);
     lucky.rotation.z=.17*sway;
     cloud.visible=n===5;
     cloud.position.x=-6+12*t;
     for(i=0;i<stars.length;i++) stars[i].scale.setScalar(.087+.041*sin(i+q*pi));
     for(i=0;i<dream.length;i++){
       var u=(t+.333*i)%1;
       dream[i].position.set(-1.56-.65*u,2.71+1.39*u,.62);
       dream[i].scale.setScalar(.176*sin(u*pi)*asleep);
       dream[i].rotation.z=u;
     }
   }else{
     h.view(0,2.44,0,7.84,12);
     var out=e((q-4.13)/.73),step=e((q-5.12)/.74),big=e((q-6.06)/.88),
         look=n===2?hold:e((q-7)*2)*e((11.4-q)*2);
     jump=n===4?.91*4*out*(1-out):n===5?.49*4*step*(1-step):
       n===6?1.02*Math.abs(sin(2*pi*Math.min(1,Math.max(0,(t-.06)/.88)))):0;
     x=bx+.28+1.08*out+.54*step+.73*big;
     y=.91-.832*out+jump;
     z=bz+1.69*out;
     bedtime=out<.54;
     p.blink=n===0?1:n===1?1-e((t-.12)*2.1):p.blink;
     p.reach=n===1?.67*beat:n===10?hold:jump*.73;
     p.wiggle=n===3?sin(6*pi*t):.21*sway;
     p.look=.59*look;
     pitch=-.21*look;
     p.wave=n===7||n===11?e(t*5)*(.76-.24*cos(6*pi*t))*(n===7?e((1-t)*5):1):0;
     light.position.y=3.62+.058*sway;
     light.scale.setScalar(1+(n===10||n===2?.106*beat:0));
     rays.rotation.z=q*pi/9;
     cloud.visible=n===8||n===9;
     cloud.position.set(n===8?6.4-4.39*e(t):2.01-8.41*e(t),3.58+.08*beat,-1.63);
   }
   bunny.position.set(x,y,z);
   bunny.scale.y=(play?1.19:1)*stretch;
   bunny.pose(p);
   bunny.head.rotation.x=pitch;
   shadow.position.set(x,bedtime?.921:.084,z);
   shadow.scale.setScalar(1-.37*jump);
 };
};
